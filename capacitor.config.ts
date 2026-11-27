import type { CapacitorConfig } from '@capacitor/cli';

/**
 * MacFarlane's Lantern — Capacitor Android 16 (API Level 36) Configuration
 * Version: v0.5.2-Alpha · Offline-First Zero-Trust Secure WebView
 *
 * Keeps semantic DOM + ARIA live regions exposed natively to Android TalkBack
 * while isolating execution strictly to https://localhost with zero network permissions.
 */
const config: CapacitorConfig = {
  appId: 'com.saiphhouse.macfarlaneslantern',
  appName: "MacFarlane's Lantern",
  webDir: 'dist',
  backgroundColor: '#0b162a',
  server: {
    androidScheme: 'https',
    hostname: 'localhost',
    cleartext: false,
  },
  android: {
    backgroundColor: '#0b162a',
    allowMixedContent: false,
    captureInput: true,
    webContentsDebuggingEnabled: false,
  },
  plugins: {
    Keyboard: {
      resize: 'body',
      resizeOnFullScreen: true,
    },
    SplashScreen: {
      launchAutoHide: true,
      backgroundColor: '#0b162a',
      showSpinner: false,
    },
  },
};

export default config;
