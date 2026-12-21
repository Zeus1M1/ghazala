package com.ghazala.beauty;

import android.content.Context;

import com.google.firebase.FirebaseApp;
import com.google.firebase.messaging.FirebaseMessaging;

/** إشعارات Firebase من الشيت. تشتغل بس إذا التطبيق انبنى ويا google-services.json */
class Push {
    interface Cb { void done(String token); }

    static void init(Context c) {
        try { FirebaseApp.initializeApp(c); } catch (Exception ignored) { }
    }

    static boolean ready(Context c) {
        try { return !FirebaseApp.getApps(c).isEmpty(); } catch (Exception e) { return false; }
    }

    static void token(Context c, Cb cb) {
        if (!ready(c)) { cb.done(""); return; }
        try {
            FirebaseMessaging.getInstance().getToken().addOnCompleteListener(t -> cb.done(t.isSuccessful() ? t.getResult() : ""));
        } catch (Exception e) { cb.done(""); }
    }
}
