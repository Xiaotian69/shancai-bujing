package com.acooldog.toolbox;

import android.annotation.SuppressLint;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.view.View;
import android.webkit.WebResourceRequest;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;

import androidx.annotation.Nullable;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowInsetsCompat;

import com.acooldog.toolbox.route.domain.model.RoutePoint;
import com.acooldog.toolbox.route.presentation.RouteModule;
import com.acooldog.toolbox.utils.MapUtils;
import com.google.android.material.appbar.MaterialToolbar;
import com.google.android.material.dialog.MaterialAlertDialogBuilder;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.io.IOException;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public class CampusRoutesActivity extends BaseActivity {
    public static final String EXTRA_MANUAL = "manual_campus_drawing";
    private static final String LOCAL_MAP = "file:///android_asset/campus/index.html";
    private static final int MAX_POINTS = 500;

    private final ExecutorService writer = Executors.newSingleThreadExecutor();
    private WebView map;
    private View saveButton;
    private boolean saving;

    @Override
    @SuppressLint("SetJavaScriptEnabled")
    protected void onCreate(@Nullable Bundle state) {
        super.onCreate(state);
        setContentView(R.layout.activity_campus_routes);
        View root = findViewById(R.id.campus_routes_root);
        ViewCompat.setOnApplyWindowInsetsListener(root, (view, insets) -> {
            androidx.core.graphics.Insets bars = insets.getInsets(WindowInsetsCompat.Type.systemBars());
            view.setPadding(bars.left, bars.top, bars.right, bars.bottom);
            return insets;
        });
        boolean manual = getIntent().getBooleanExtra(EXTRA_MANUAL, false);
        MaterialToolbar toolbar = findViewById(R.id.campus_routes_toolbar);
        toolbar.setTitle(manual ? R.string.campus_manual_title : R.string.campus_route_title);
        toolbar.setNavigationOnClickListener(view -> finish());
        saveButton = findViewById(R.id.campus_save_route);
        map = findViewById(R.id.campus_route_map);
        map.getSettings().setJavaScriptEnabled(true);
        map.getSettings().setAllowFileAccess(false);
        map.getSettings().setAllowContentAccess(false);
        map.getSettings().setBlockNetworkLoads(true);
        map.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri uri = request.getUrl();
                if (request.isForMainFrame() && request.hasGesture() && "https".equals(uri.getScheme())) {
                    try {
                        startActivity(new Intent(Intent.ACTION_VIEW, uri));
                    } catch (ActivityNotFoundException ignored) {
                        Toast.makeText(CampusRoutesActivity.this, R.string.campus_open_link_failed, Toast.LENGTH_SHORT).show();
                    }
                }
                return true;
            }
        });
        map.loadUrl(LOCAL_MAP + (manual ? "#manual" : ""));
        saveButton.setOnClickListener(view -> readRoute(manual));
    }

    private void readRoute(boolean manual) {
        if (map.getUrl() == null || !map.getUrl().equals(LOCAL_MAP + (manual ? "#manual" : ""))) {
            Toast.makeText(this, R.string.campus_map_loading, Toast.LENGTH_SHORT).show();
            return;
        }
        saveButton.setEnabled(false);
        map.evaluateJavascript("window.campusRouteSelection ? window.campusRouteSelection() : null", raw -> {
            if (isFinishing() || isDestroyed()) return;
            if (raw == null || "null".equals(raw)) {
                saveButton.setEnabled(true);
                Toast.makeText(this, manual ? R.string.campus_manual_need_points : R.string.campus_route_need_points,
                        Toast.LENGTH_SHORT).show();
                return;
            }
            try {
                JSONObject selection = new JSONObject(raw);
                String campus = selection.getString("campus");
                boolean north = "yingze".equals(campus);
                if (!north && !"wucheng".equals(campus)) throw new JSONException("Unknown campus");
                String mode = selection.getString("mode");
                if (manual ? !"manual".equals(mode) : !("track".equals(mode) || "pair".equals(mode))) {
                    throw new JSONException("Unexpected selection mode");
                }
                if (!manual) {
                    String prefix = north ? "yz-" : "wc-";
                    String first = selection.getString("first");
                    String second = selection.getString("second");
                    if (first.equals(second) || !first.startsWith(prefix) || !second.startsWith(prefix)) {
                        throw new JSONException("Landmarks must belong to the active campus");
                    }
                }
                List<RoutePoint> points = parsePoints(selection.getJSONArray("coordinates"), north, !manual);
                String campusName = getString(north ? R.string.campus_north_label : R.string.campus_south_label);
                String description = manual ? getString(R.string.campus_manual_title)
                        : selection.getString("firstName") + " → " + selection.getString("secondName")
                            + ("track".equals(mode) ? getString(R.string.campus_track_suffix) : "");
                confirmSave(getString(R.string.campus_saved_route_name, campusName, description), points);
            } catch (JSONException e) {
                saveButton.setEnabled(true);
                Toast.makeText(this, R.string.campus_route_invalid, Toast.LENGTH_SHORT).show();
            }
        });
    }

    private static List<RoutePoint> parsePoints(JSONArray coordinates, boolean north, boolean requireClosed)
            throws JSONException {
        int count = coordinates.length();
        if (count < 2 || count > MAX_POINTS) throw new JSONException("Invalid point count");
        double minLon = north ? 112.545 : 112.577;
        double maxLon = north ? 112.552 : 112.589;
        double minLat = north ? 37.837 : 37.782;
        double maxLat = north ? 37.843 : 37.794;
        List<RoutePoint> points = new ArrayList<>(count);
        for (int index = 0; index < count; index++) {
            JSONArray point = coordinates.getJSONArray(index);
            if (point.length() != 2) throw new JSONException("Coordinate must contain longitude and latitude");
            double lon = point.getDouble(0);
            double lat = point.getDouble(1);
            if (!(lon >= minLon && lon <= maxLon && lat >= minLat && lat <= maxLat)) {
                throw new JSONException("Coordinate is outside the active campus");
            }
            double[] bd = MapUtils.wgs2bd09(lon, lat);
            points.add(new RoutePoint(bd[0], bd[1], lon, lat, 0));
        }
        RoutePoint first = points.get(0);
        RoutePoint last = points.get(points.size() - 1);
        if (requireClosed && (count < 3 || first.getWgsLatitude() != last.getWgsLatitude()
                || first.getWgsLongitude() != last.getWgsLongitude())) {
            throw new JSONException("Generated route is not closed");
        }
        return points;
    }

    private void confirmSave(String name, List<RoutePoint> points) {
        new MaterialAlertDialogBuilder(this)
                .setTitle(R.string.campus_save_title)
                .setMessage(name)
                .setNegativeButton(android.R.string.cancel, null)
                .setPositiveButton(R.string.campus_save, (dialog, which) -> saveRoute(name, points))
                .setOnDismissListener(dialog -> {
                    if (!saving) {
                        saveButton.setEnabled(true);
                    }
                })
                .show();
    }

    private void saveRoute(String name, List<RoutePoint> points) {
        saving = true;
        writer.execute(() -> {
            try {
                RouteModule.from(getApplicationContext()).saveRouteUseCase().execute(name, points);
                runOnUiThread(() -> {
                    if (!isFinishing() && !isDestroyed()) {
                        saving = false;
                        saveButton.setEnabled(true);
                        Toast.makeText(this, R.string.campus_save_done, Toast.LENGTH_SHORT).show();
                        startActivity(new Intent(this, RouteActivity.class));
                    }
                });
            } catch (IOException | IllegalArgumentException e) {
                runOnUiThread(() -> {
                    if (!isFinishing() && !isDestroyed()) {
                        saving = false;
                        saveButton.setEnabled(true);
                        Toast.makeText(this, R.string.campus_save_failed, Toast.LENGTH_SHORT).show();
                    }
                });
            }
        });
    }

    @Override
    protected void onDestroy() {
        writer.shutdown();
        if (map != null) {
            ((android.view.ViewGroup) map.getParent()).removeView(map);
            map.destroy();
        }
        super.onDestroy();
    }
}
