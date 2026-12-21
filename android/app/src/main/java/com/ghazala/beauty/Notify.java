package com.ghazala.beauty;

import android.Manifest;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.os.Build;

/** إشعارات الموبايل (قربت تخلص المادة، إشعار التجربة) */
class Notify {
    static void channels(Context c) {
        if (Build.VERSION.SDK_INT < 26) return;
        NotificationManager nm = c.getSystemService(NotificationManager.class);
        NotificationChannel ch = new NotificationChannel("low", "تنبيهات المخزن", NotificationManager.IMPORTANCE_HIGH);
        ch.setDescription("من مادة تنزل تحت حدها");
        nm.createNotificationChannel(ch);
    }

    static String state(Context c) {
        NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
        if (Build.VERSION.SDK_INT >= 33 && c.checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED)
            return "default";
        if (Build.VERSION.SDK_INT >= 24 && !nm.areNotificationsEnabled()) return "denied";
        return "granted";
    }

    static void show(Context c, String title, String body, String tag, String link) {
        if (!"granted".equals(state(c))) return;
        channels(c);
        Intent open = new Intent(c, MainActivity.class);
        open.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
        String l = link != null && link.startsWith(MainActivity.HOME) ? link : MainActivity.HOME + "#stock";
        open.putExtra("link", l);
        int id = tag == null || tag.isEmpty() ? (int) (System.currentTimeMillis() & 0xfffffff) : tag.hashCode();
        PendingIntent pi = PendingIntent.getActivity(c, id, open, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        Notification.Builder b = Build.VERSION.SDK_INT >= 26 ? new Notification.Builder(c, "low") : new Notification.Builder(c);
        b.setSmallIcon(R.drawable.ic_stat)
                .setContentTitle(title == null || title.isEmpty() ? "غزالة بيوتي" : title)
                .setContentText(body == null ? "" : body)
                .setStyle(new Notification.BigTextStyle().bigText(body == null ? "" : body))
                .setColor(0xFF8E1C3F)
                .setAutoCancel(true)
                .setContentIntent(pi);
        if (Build.VERSION.SDK_INT < 26) b.setPriority(Notification.PRIORITY_HIGH);
        ((NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE)).notify(id, b.build());
    }
}
