package cc.xiaotianer.campusrun;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.WindowInsets;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.Toast;

import java.io.ByteArrayInputStream;
import java.io.IOException;

/** Local-only planner. The only outward actions are picking a map and opening 乐跑. */
public final class MainActivity extends Activity {
    private static final String ORIGIN = "https://appassets.androidplatform.net/";
    private static final String LEPAO = "com.lptiyu.tanke";
    private static final int PICK_MAP = 51;
    private ValueCallback<Uri[]> pendingMap;
    private WebView browser;

    @Override
    @SuppressLint("SetJavaScriptEnabled")
    @SuppressWarnings("deprecation") // API 30–34 only. Newer Android enforces edge-to-edge.
    public void onCreate(Bundle state) {
        super.onCreate(state);
        FrameLayout root = new FrameLayout(this);
        if (Build.VERSION.SDK_INT >= 30) {
            if (Build.VERSION.SDK_INT < 35) getWindow().setDecorFitsSystemWindows(false);
            root.setOnApplyWindowInsetsListener((v, insets) -> {
                android.graphics.Insets b = insets.getInsets(WindowInsets.Type.systemBars()
                        | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
                v.setPadding(b.left, b.top, b.right, b.bottom);
                return WindowInsets.CONSUMED;
            });
        }
        browser = new WebView(this);
        root.addView(browser);
        setContentView(root);
        WebSettings settings = browser.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        settings.setBlockNetworkLoads(true);
        settings.setUserAgentString(settings.getUserAgentString() + " CampusRunAndroid/" + BuildConfig.VERSION_NAME);
        browser.setWebViewClient(new WebViewClient() {
            @Override public WebResourceResponse shouldInterceptRequest(WebView page, WebResourceRequest request) {
                String url = request.getUrl().toString();
                String resource = url.startsWith(ORIGIN) ? url.substring(ORIGIN.length()) : "";
                if ("index.html".equals(resource) || "style.css".equals(resource)
                        || "planner.js".equals(resource) || "app.js".equals(resource)) {
                    String mime = resource.endsWith(".html") ? "text/html"
                            : resource.endsWith(".css") ? "text/css" : "text/javascript";
                    try {
                        return new WebResourceResponse(mime, "UTF-8", getAssets().open(resource));
                    } catch (IOException ignored) { /* Fall through to a local error. */ }
                }
                return new WebResourceResponse("text/plain", "UTF-8", 404, "Not found",
                        null, new ByteArrayInputStream(new byte[0]));
            }

            @Override public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                if (request.isForMainFrame() && request.hasGesture()
                        && "campusrun://open-lepao".equals(request.getUrl().toString())) {
                    openLepao();
                }
                return true;
            }
        });
        browser.setWebChromeClient(new WebChromeClient() {
            @Override public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> callback,
                                                       FileChooserParams params) {
                finishPicker(null);
                pendingMap = callback;
                Intent picker = new Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE);
                picker.setType("image/*");
                picker.putExtra(Intent.EXTRA_MIME_TYPES, new String[]{"image/png","image/jpeg","image/webp"});
                try {
                    startActivityForResult(Intent.createChooser(picker, getString(R.string.choose_image)), PICK_MAP);
                } catch (ActivityNotFoundException ex) {
                    finishPicker(null);
                    Toast.makeText(MainActivity.this, R.string.missing_picker, Toast.LENGTH_LONG).show();
                }
                return true;
            }
        });
        browser.loadUrl(ORIGIN + "index.html");
    }

    private void openLepao() {
        Intent intent = getPackageManager().getLaunchIntentForPackage(LEPAO);
        if (intent != null) {
            try {
                startActivity(intent);
                return;
            } catch (ActivityNotFoundException | SecurityException ignored) { /* Show the hint below. */ }
        }
        Toast.makeText(this, R.string.missing_lp, Toast.LENGTH_LONG).show();
    }

    @Override protected void onActivityResult(int code, int result, Intent data) {
        super.onActivityResult(code, result, data);
        if (code != PICK_MAP) return;
        Uri pick = result == RESULT_OK && data != null ? data.getData() : null;
        finishPicker(pick != null && "content".equals(pick.getScheme()) ? new Uri[]{pick} : null);
    }

    private void finishPicker(Uri[] selection) {
        if (pendingMap == null) return;
        pendingMap.onReceiveValue(selection);
        pendingMap = null;
    }

    @Override protected void onDestroy() {
        finishPicker(null);
        if (browser != null) {
            ((FrameLayout)browser.getParent()).removeView(browser);
            browser.destroy();
        }
        super.onDestroy();
    }
}
