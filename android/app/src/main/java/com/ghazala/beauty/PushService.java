package com.ghazala.beauty;

import com.google.firebase.messaging.FirebaseMessagingService;
import com.google.firebase.messaging.RemoteMessage;

import java.util.Map;

/** يستلم إشعار الشيت (data فقط) ويطلعه */
public class PushService extends FirebaseMessagingService {
    @Override
    public void onMessageReceived(RemoteMessage m) {
        Map<String, String> d = m.getData();
        String title = d.get("title"), body = d.get("body");
        if (m.getNotification() != null) {
            if (title == null) title = m.getNotification().getTitle();
            if (body == null) body = m.getNotification().getBody();
        }
        Notify.show(this, title, body, d.get("tag"), d.get("link"));
    }

    @Override
    public void onNewToken(String t) {
        getSharedPreferences("gz", MODE_PRIVATE).edit().putString("newToken", t).apply();
    }
}
