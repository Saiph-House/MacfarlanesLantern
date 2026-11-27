# MacFarlane's Lantern — Capacitor Android 16 (API Level 36) Release Guide

This workspace is pre-configured as an **offline-first Capacitor Android 16 (API Level 36)** application (`com.saiphhouse.macfarlaneslantern`) targeting phones, foldables, tablets, Chromebooks, and desktop Android environments at the **$1.18 USD** one-time Google Play Store price point.

## 1. Zero-Trust Offline Architecture

- **Application ID:** `com.saiphhouse.macfarlaneslantern`
- **Target / Compile SDK:** Android 16 (`API Level 36`)
- **Minimum SDK:** Android 8.0 (`API Level 26`)
- **WebView Security:** `https://localhost`, `cleartext: false`, `allowMixedContent: false`, `webContentsDebuggingEnabled: false`, `networkSecurityConfig` blocking cleartext.
- **Permissions:** Zero `INTERNET` or `ACCESS_NETWORK_STATE` permissions declared in `android/app/src/main/AndroidManifest.xml`.
- **Persistence:** Offline-only dual mirror (`localStorage` + `IndexedDB` via `src/platform/capacitorBridge.ts`) with manual JSON save export/import in the Accessibility dialog.
- **Accessibility:** Full WCAG 2.2 Level AA & Section 508 compliance, TalkBack focus-trapped modals with inert backgrounds, 48dp minimum touch targets, live 100%–200% font magnification (plus Android system `fontScale` sync in `MainActivity.java`), edge-to-edge safe-area insets, and Android hardware Back-button routing via `@capacitor/app`.

## 2. Sync & Build Signed Android App Bundle (`.aab`)

On a workstation with **Node.js 20+**, **JDK 21**, and **Android Studio (SDK 36)** installed:

1. Install dependencies and sync the compiled Vite bundle into the Android project:
   ```bash
   npm install
   npm run cap:sync
   ```
2. Copy the signing template and point it to your offline Play Store upload keystore (gitignored):
   ```bash
   cp android/keystore.properties.example android/keystore.properties
   ```
   Fill in `storeFile`, `storePassword`, `keyAlias`, and `keyPassword` inside `android/keystore.properties`.
3. Generate the signed Play Store release bundle (`.aab`):
   ```bash
   npm run android:aab
   ```
   Or open in Android Studio with `npm run cap:open` and select **Build → Generate Signed App Bundle / APK → Android App Bundle (`.aab`)**.
4. Release artifact output:
   `android/app/build/outputs/bundle/release/app-release.aab`

## 3. Adaptive Icon Assets

Pre-generated Play Store and adaptive icon assets live in `public/`:
- `public/pwa-512x512.png` — Google Play Store 512×512 hi-res icon
- `public/pwa-maskable-512x512.png` — Android Adaptive Icon safe-zone foreground

In Android Studio, use **File → New → Image Asset** to populate `mipmap-*` adaptive launcher icons from `public/pwa-maskable-512x512.png` with background `#0b162a`.

## 4. Google Play Console Submission Checklist

- **Pricing:** `$1.18 USD` one-time paid app (~$1.00 USD net after 15% Play small developer fee). Zero ads, zero IAP, zero DRM.
- **Data Safety:** Declare **No user data collected or shared**.
- **Form Factors:** Phones, foldables, tablets, and Chromebooks (`resizeableActivity="true"`, `touchscreen` optional, `gamepad` & `pc` optional).
- **Accessibility Testing:** Verify TalkBack swipe navigation, Switch Access, 200% Android display font scaling, and hardware Back gesture before publishing to Closed Testing.
