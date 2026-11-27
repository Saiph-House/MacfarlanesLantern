# MacFarlane's Lantern — R8 / ProGuard Rules for Capacitor Android Release (.aab)
-keep class com.getcapacitor.** { *; }
-keepclassmembers class * {
    @android.webkit.JavascriptInterface <methods>;
}
-keepclassmembers class * {
    @com.getcapacitor.PluginMethod <methods>;
}
-keep class com.saiphhouse.macfarlaneslantern.** { *; }
