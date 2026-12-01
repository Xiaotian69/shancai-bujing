package com.acooldog.toolbox.home;

import android.content.Intent;
import android.os.Bundle;
import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;
import androidx.fragment.app.Fragment;

import com.acooldog.toolbox.BuildConfig;
import com.acooldog.toolbox.CampusRoutesActivity;
import com.acooldog.toolbox.R;
import com.acooldog.toolbox.RouteActivity;
import com.acooldog.toolbox.RouteCreateActivity;
import com.acooldog.toolbox.RouteRunActivity;

public class HomeStartFragment extends Fragment {
    public static HomeStartFragment newInstance() {
        return new HomeStartFragment();
    }

    @Nullable
    @Override
    public View onCreateView(@NonNull LayoutInflater inflater, @Nullable ViewGroup container, @Nullable Bundle savedInstanceState) {
        return inflater.inflate(R.layout.fragment_home_start, container, false);
    }

    @Override
    public void onViewCreated(@NonNull View view, @Nullable Bundle savedInstanceState) {
        super.onViewCreated(view, savedInstanceState);
        bindCard(view, R.id.card_campus_routes, CampusRoutesActivity.class);
        bindCard(view, R.id.open_campus_routes, CampusRoutesActivity.class);
        bindCard(view, R.id.card_route_run, RouteRunActivity.class);
        bindCard(view, R.id.card_route_library, RouteActivity.class);
        view.findViewById(R.id.card_route_create).setOnClickListener(item -> openDraw());
    }

    private void openDraw() {
        Class<?> screen = BuildConfig.MAPS_API_KEY.trim().isEmpty() ? CampusRoutesActivity.class : RouteCreateActivity.class;
        Intent intent = new Intent(requireContext(), screen);
        if (screen == CampusRoutesActivity.class) {
            intent.putExtra(CampusRoutesActivity.EXTRA_MANUAL, true);
        }
        startActivity(intent);
    }

    private void bindCard(View root, int viewId, Class<?> activityClass) {
        root.findViewById(viewId).setOnClickListener(view -> startActivity(new Intent(requireContext(), activityClass)));
    }
}
