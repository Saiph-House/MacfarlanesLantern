package com.saiphhouse.macfarlaneslantern;

import android.os.Bundle;
import android.webkit.WebSettings;
import android.webkit.WebView;
import androidx.activity.EdgeToEdge;
import com.getcapacitor.BridgeActivity;

/**
 * MacFarlane's Lantern — Android 16 (API Level 36) BridgeActivity
 * Zero-Trust Offline WebView with TalkBack, Android system fontScale, and Edge-to-Edge support.
 */
public class MainActivity extends BridgeActivity {
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        EdgeToEdge.enable(this);
        super.onCreate(savedInstanceState);

        if (this.bridge != null && this.bridge.getWebView() != null) {
            WebView webView = this.bridge.getWebView();
            WebSettings settings = webView.getSettings();

            // Zero-Trust offline WebView hardening
            settings.setAllowFileAccess(false);
            settings.setAllowContentAccess(false);
            settings.setGeolocationEnabled(false);

            // Offline localStorage & IndexedDB persistence for saves
            settings.setDomStorageEnabled(true);
            settings.setDatabaseEnabled(true);

            // Sync Android system font scale (up to 200%+) into the WebView cleanly
            float systemFontScale = getResources().getConfiguration().fontScale;
            int clampedZoom = Math.max(100, Math.min(200, Math.round(systemFontScale * 100f)));
            settings.setTextZoom(clampedZoom);
        }
    }
}
