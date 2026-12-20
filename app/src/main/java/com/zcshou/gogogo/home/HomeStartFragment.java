package com.acooldog.toolbox.home;

import android.content.Intent;
import android.os.Bundle;
import android.view.View;
import android.view.inputmethod.EditorInfo;
import android.widget.EditText;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;
import androidx.fragment.app.Fragment;

import com.acooldog.toolbox.R;
import com.acooldog.toolbox.RouteActivity;
import com.acooldog.toolbox.RouteCreateActivity;
import com.acooldog.toolbox.RouteRunActivity;

public class HomeStartFragment extends Fragment {
    public HomeStartFragment() {
        super(R.layout.fragment_home_start);
    }

    public static HomeStartFragment newInstance() {
        return new HomeStartFragment();
    }

    @Override
    public void onViewCreated(@NonNull View view, @Nullable Bundle savedInstanceState) {
        super.onViewCreated(view, savedInstanceState);
        EditText city = view.findViewById(R.id.campus_city);
        EditText school = view.findViewById(R.id.campus_school);
        View search = view.findViewById(R.id.open_campus_routes);
        school.setOnEditorActionListener((field, action, event) ->
                action == EditorInfo.IME_ACTION_SEARCH && search.performClick());
        search.setOnClickListener(v -> {
            for (EditText field : new EditText[]{city, school}) {
                if (field.getText().toString().trim().isEmpty()) {
                    field.setError(field.getHint());
                    field.requestFocus();
                    return;
                }
            }
            Intent intent = new Intent(requireContext(), RouteCreateActivity.class)
                    .putExtra(RouteCreateActivity.EXTRA_CAMPUS_SEARCH, true)
                    .putExtra(RouteCreateActivity.EXTRA_CITY, city.getText().toString().trim())
                    .putExtra(RouteCreateActivity.EXTRA_SCHOOL, school.getText().toString().trim());
            startActivity(intent);
        });
        bindCard(view, R.id.card_route_create, RouteCreateActivity.class);
        bindCard(view, R.id.card_route_library, RouteActivity.class);
        bindCard(view, R.id.card_route_run, RouteRunActivity.class);
    }

    private void bindCard(View root, int id, Class<?> activity) {
        root.findViewById(id).setOnClickListener(v -> startActivity(new Intent(requireContext(), activity)));
    }
}
