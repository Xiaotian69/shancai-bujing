package com.acooldog.toolbox.home;

import android.content.ActivityNotFoundException;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.view.View;
import android.widget.Toast;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;
import androidx.fragment.app.Fragment;

import com.acooldog.toolbox.R;

public class HomeMineFragment extends Fragment {
    public interface Actions {
        void onCheckUpdateClicked();
        void onSettingsClicked();
        void onUsageTipsClicked();
        void onDeveloperOptionsClicked();
    }

    public HomeMineFragment() {
        super(R.layout.fragment_home_mine);
    }

    public static HomeMineFragment newInstance() {
        return new HomeMineFragment();
    }

    @Override
    public void onViewCreated(@NonNull View view, @Nullable Bundle savedInstanceState) {
        super.onViewCreated(view, savedInstanceState);
        view.findViewById(R.id.contact_qq).setOnClickListener(v ->
                copyNumber(R.string.campus_contact_qq_number, R.string.campus_contact_qq_copied));
        view.findViewById(R.id.contact_email).setOnClickListener(v ->
                openLink(Intent.ACTION_SENDTO, R.string.campus_contact_mailto, R.string.campus_open_email_failed));
        view.findViewById(R.id.contact_recharge).setOnClickListener(v ->
                openLink(Intent.ACTION_VIEW, R.string.campus_ai_url, R.string.campus_open_link_failed));
        view.findViewById(R.id.project_campus_sign).setOnClickListener(v ->
                openLink(Intent.ACTION_VIEW, R.string.campus_sign_url, R.string.campus_open_link_failed));
        view.findViewById(R.id.contact_group).setOnClickListener(v ->
                copyNumber(R.string.campus_group_number, R.string.campus_group_copied));

        Actions actions = (Actions) requireActivity();
        view.findViewById(R.id.card_update_check).setOnClickListener(v -> actions.onCheckUpdateClicked());
        view.findViewById(R.id.card_settings).setOnClickListener(v -> actions.onSettingsClicked());
        view.findViewById(R.id.card_operation_tips).setOnClickListener(v -> actions.onUsageTipsClicked());
        view.findViewById(R.id.card_dev).setOnClickListener(v -> actions.onDeveloperOptionsClicked());
    }

    private void copyNumber(int number, int feedback) {
        ClipboardManager clipboard = requireContext().getSystemService(ClipboardManager.class);
        if (clipboard != null) {
            clipboard.setPrimaryClip(ClipData.newPlainText("QQ", getString(number)));
            Toast.makeText(requireContext(), feedback, Toast.LENGTH_SHORT).show();
        }
    }

    private void openLink(String action, int address, int errorMessage) {
        try {
            startActivity(new Intent(action, Uri.parse(getString(address))));
        } catch (ActivityNotFoundException ignored) {
            Toast.makeText(requireContext(), errorMessage, Toast.LENGTH_SHORT).show();
        }
    }
}
