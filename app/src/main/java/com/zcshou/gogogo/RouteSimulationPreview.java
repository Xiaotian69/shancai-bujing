package com.acooldog.toolbox;

import android.annotation.SuppressLint;
import android.content.Context;
import android.webkit.WebResourceRequest;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import androidx.annotation.Nullable;

import com.acooldog.toolbox.route.domain.model.RouteDefinition;
import com.acooldog.toolbox.route.domain.model.RoutePoint;

import org.json.JSONArray;

import java.util.Arrays;

final class RouteSimulationPreview extends WebView {
    private static final String ASSET_URL = "file:///android_asset/campus/index.html#preview";
    private JSONArray route = new JSONArray();
    private JSONArray position;
    private boolean ready;

    @SuppressLint("SetJavaScriptEnabled")
    RouteSimulationPreview(Context context) {
        super(context);
        getSettings().setJavaScriptEnabled(true);
        getSettings().setAllowFileAccess(false);
        getSettings().setAllowContentAccess(false);
        getSettings().setBlockNetworkLoads(true);
        setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                return true;
            }

            @Override
            public void onPageFinished(WebView view, String url) {
                if (ASSET_URL.equals(url)) {
                    ready = true;
                    updateRoute();
                    updatePosition();
                }
            }
        });
        loadUrl(ASSET_URL);
    }

    void showRoute(@Nullable RouteDefinition definition) {
        route = new JSONArray();
        position = null;
        if (definition != null && !definition.shouldMaskMapForSimulation()) {
            for (RoutePoint point : definition.getPoints()) {
                JSONArray coordinates = coordinatesOf(point);
                if (coordinates != null) {
                    route.put(coordinates);
                }
            }
        }
        updateRoute();
    }

    void showPosition(@Nullable RoutePoint point) {
        if (route.length() == 0) {
            return;
        }
        position = coordinatesOf(point);
        updatePosition();
    }

    private static JSONArray coordinatesOf(@Nullable RoutePoint point) {
        if (point == null || !Double.isFinite(point.getWgsLongitude()) || !Double.isFinite(point.getWgsLatitude())) {
            return null;
        }
        return new JSONArray(Arrays.asList(point.getWgsLongitude(), point.getWgsLatitude()));
    }

    private void updateRoute() {
        if (ready) {
            evaluateJavascript("window.campusSimulationPreview.route(" + route + ")", null);
        }
    }

    private void updatePosition() {
        if (ready && position != null) {
            evaluateJavascript("window.campusSimulationPreview.position(" + position + ")", null);
        }
    }
}
