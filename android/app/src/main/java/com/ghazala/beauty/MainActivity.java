package com.ghazala.beauty;

import android.Manifest;
import android.annotation.SuppressLint;
import android.app.Activity;
import android.app.AlertDialog;
import android.app.DownloadManager;
import android.content.ActivityNotFoundException;
import android.content.BroadcastReceiver;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.content.pm.ApplicationInfo;
import android.content.pm.PackageManager;
import android.content.pm.ResolveInfo;
import android.database.Cursor;
import android.graphics.drawable.Drawable;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.os.Handler;
import android.os.Looper;
import android.provider.OpenableColumns;
import android.provider.Settings;
import android.util.Base64;
import android.view.Gravity;
import android.view.View;
import android.view.ViewGroup;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.TextView;
import android.widget.Toast;

import androidx.core.content.FileProvider;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class MainActivity extends Activity {

    static final String HOME = "https://zeus1m1.github.io/ghazala/";
    static final String HOST = "zeus1m1.github.io";
    static final String NATIVE = "https://ghazala.native/";
    static final String[] WA = {"com.whatsapp.w4b", "com.whatsapp"};
    static final int REQ_FILE = 11, REQ_PERM = 12;

    WebView web;
    ValueCallback<Uri[]> fileCb;
    final Handler ui = new Handler(Looper.getMainLooper());

    // ملف جاي من الواتساب، ينتظر الصفحة تاخذه
    byte[] shared;
    String sharedName = "", sharedMime = "";

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        Notify.channels(this);
        web = new WebView(this);
        web.setBackgroundColor(0xFF8E1C3F);
        setContentView(web);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setMediaPlaybackRequiresUserGesture(true);
        s.setSupportMultipleWindows(false);
        s.setJavaScriptCanOpenWindowsAutomatically(false);
        s.setTextZoom(100);
        s.setUserAgentString(s.getUserAgentString() + " GhazalaAndroid/" + BuildConfig.VERSION_CODE);
        web.addJavascriptInterface(new Bridge(), "GhazalaAndroid");
        web.setWebViewClient(new Client());
        web.setWebChromeClient(new Chrome());
        web.setDownloadListener((url, ua, cd, mime, len) -> openOut(url));

        String start = startUrl(getIntent());
        if (b != null) web.restoreState(b);
        if (b == null || web.getUrl() == null) web.loadUrl(start != null ? start : HOME + "#home");
        Push.init(this);
    }

    @Override
    protected void onSaveInstanceState(Bundle out) {
        super.onSaveInstanceState(out);
        web.saveState(out);
    }

    @Override
    protected void onNewIntent(Intent i) {
        super.onNewIntent(i);
        setIntent(i);
        String u = startUrl(i);
        if (u != null) web.loadUrl(u);
        else if (shared != null) js("window.gzNative&&gzNative('file')");
    }

    /** يقرا شنو فتح التطبيق: ملف مشارك، رابط ربط، أو إشعار */
    String startUrl(Intent i) {
        if (i == null) return null;
        String a = i.getAction();
        Uri data = i.getData();
        if (Intent.ACTION_VIEW.equals(a) && data != null && "ghazala".equals(data.getScheme())) {
            String c = data.getQueryParameter("c");
            if (c != null && c.matches("[A-Za-z0-9_\\-+/=]+")) return HOME + "#connect=" + c;
            return HOME + "#home";
        }
        if (Intent.ACTION_SEND.equals(a)) {
            Uri u = i.getParcelableExtra(Intent.EXTRA_STREAM);
            if (u != null) takeFile(u, i.getType());
            return null;
        }
        if (Intent.ACTION_VIEW.equals(a) && data != null && "content".equals(data.getScheme())) {
            takeFile(data, i.getType());
            return null;
        }
        String link = i.getStringExtra("link");
        if (link != null && link.startsWith(HOME)) return link;
        return null;
    }

    void takeFile(Uri u, String type) {
        try (InputStream in = getContentResolver().openInputStream(u)) {
            ByteArrayOutputStream bo = new ByteArrayOutputStream();
            byte[] buf = new byte[65536];
            int n;
            while ((n = in.read(buf)) > 0) bo.write(buf, 0, n);
            shared = bo.toByteArray();
            sharedName = nameOf(u);
            sharedMime = type != null ? type : "application/octet-stream";
        } catch (Exception e) {
            toast("ما گدرت أقرا الملف المشارك.");
        }
    }

    String nameOf(Uri u) {
        try (Cursor c = getContentResolver().query(u, new String[]{OpenableColumns.DISPLAY_NAME}, null, null, null)) {
            if (c != null && c.moveToFirst()) {
                String n = c.getString(0);
                if (n != null) return n;
            }
        } catch (Exception ignored) {
        }
        String p = u.getLastPathSegment();
        return p != null ? p : "file";
    }

    void js(String code) {
        ui.post(() -> web.evaluateJavascript(code, null));
    }

    void toast(String t) {
        ui.post(() -> Toast.makeText(this, t, Toast.LENGTH_LONG).show());
    }

    @Override
    public void onBackPressed() {
        if (web.canGoBack()) web.goBack();
        else super.onBackPressed();
    }

    /** أي رابط برّه التطبيق ينفتح بتطبيقه (واتساب، كروم، اتصال) */
    void openOut(String url) {
        try {
            Intent i;
            if (url.startsWith("intent:")) i = Intent.parseUri(url, Intent.URI_INTENT_SCHEME);
            else i = new Intent(Intent.ACTION_VIEW, Uri.parse(url));
            i.addCategory(Intent.CATEGORY_BROWSABLE);
            i.setComponent(null);
            i.setSelector(null);
            i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            startActivity(i);
        } catch (Exception e) {
            toast("ما گدرت أفتح الرابط.");
        }
    }

    class Client extends WebViewClient {
        @Override
        public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
            Uri u = r.getUrl();
            if ("https".equals(u.getScheme()) && HOST.equals(u.getHost()) && u.getPath() != null && u.getPath().startsWith("/ghazala"))
                return false;
            openOut(u.toString());
            return true;
        }

        @Override
        public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
            String u = r.getUrl().toString();
            if (!u.startsWith(NATIVE)) return null;
            Map<String, String> h = new HashMap<>();
            h.put("Access-Control-Allow-Origin", "*");
            h.put("Cache-Control", "no-store");
            if (u.startsWith(NATIVE + "shared") && shared != null) {
                byte[] d = shared;
                shared = null;
                return new WebResourceResponse(sharedMime, null, 200, "OK", h, new ByteArrayInputStream(d));
            }
            return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", h, new ByteArrayInputStream(new byte[0]));
        }
    }

    class Chrome extends WebChromeClient {
        @Override
        public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) {
            if (fileCb != null) fileCb.onReceiveValue(null);
            fileCb = cb;
            String accept = String.join(",", p.getAcceptTypes()).toLowerCase();
            Intent i = new Intent(Intent.ACTION_GET_CONTENT);
            i.addCategory(Intent.CATEGORY_OPENABLE);
            if (accept.contains("image")) i.setType("image/*");
            else {
                i.setType("*/*");
                List<String> m = new ArrayList<>();
                if (accept.contains("xls")) {
                    m.add("application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
                    m.add("application/vnd.ms-excel");
                    m.add("application/octet-stream");
                }
                if (accept.contains("pdf")) m.add("application/pdf");
                if (!m.isEmpty()) i.putExtra(Intent.EXTRA_MIME_TYPES, m.toArray(new String[0]));
            }
            try {
                startActivityForResult(Intent.createChooser(i, "اختيار ملف"), REQ_FILE);
            } catch (ActivityNotFoundException e) {
                fileCb = null;
                return false;
            }
            return true;
        }
    }

    @Override
    protected void onActivityResult(int req, int res, Intent data) {
        super.onActivityResult(req, res, data);
        if (req == REQ_FILE && fileCb != null) {
            Uri[] r = null;
            if (res == RESULT_OK && data != null) {
                if (data.getClipData() != null) {
                    ClipData c = data.getClipData();
                    r = new Uri[c.getItemCount()];
                    for (int k = 0; k < r.length; k++) r[k] = c.getItemAt(k).getUri();
                } else if (data.getData() != null) r = new Uri[]{data.getData()};
            }
            fileCb.onReceiveValue(r);
            fileCb = null;
        }
    }

    @Override
    public void onRequestPermissionsResult(int req, String[] perms, int[] res) {
        super.onRequestPermissionsResult(req, perms, res);
        if (req == REQ_PERM) js("window.gzNative&&gzNative('perm','" + Notify.state(this) + "')");
    }

    // ---------------- الواتساب ----------------

    static class WaApp {
        String pkg;
        CharSequence label;
        Drawable icon;
    }

    List<WaApp> waApps() {
        PackageManager pm = getPackageManager();
        List<WaApp> out = new ArrayList<>();
        for (String p : WA) {
            try {
                ApplicationInfo ai = pm.getApplicationInfo(p, 0);
                if (!ai.enabled) continue;
                WaApp w = new WaApp();
                w.pkg = p;
                w.label = pm.getApplicationLabel(ai);
                w.icon = pm.getApplicationIcon(ai);
                out.add(w);
            } catch (PackageManager.NameNotFoundException ignored) {
            }
        }
        return out;
    }

    File writeShare(byte[] bytes, String name) throws Exception {
        File dir = new File(getCacheDir(), "share");
        dir.mkdirs();
        File[] old = dir.listFiles();
        if (old != null) for (File f : old) if (System.currentTimeMillis() - f.lastModified() > 3600_000L) f.delete();
        String safe = name.replaceAll("[\\\\/:*?\"<>|]", "_");
        File f = new File(dir, safe);
        try (FileOutputStream o = new FileOutputStream(f)) {
            o.write(bytes);
        }
        return f;
    }

    /** يبني رسالة الواتساب: الصورة + النص، وتنفتح محادثة الرقم مباشرة */
    Intent waIntent(Uri img, String phone, String text) {
        Intent i = new Intent(Intent.ACTION_SEND);
        i.setType("image/jpeg");
        i.putExtra(Intent.EXTRA_STREAM, img);
        i.putExtra(Intent.EXTRA_TEXT, text);
        if (phone != null && !phone.isEmpty()) i.putExtra("jid", phone + "@s.whatsapp.net");
        i.setClipData(ClipData.newRawUri("", img));
        i.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
        return i;
    }

    void sendWa(byte[] jpg, String name, String phone, String text, String mode) {
        Uri img;
        try {
            img = FileProvider.getUriForFile(this, getPackageName() + ".files", writeShare(jpg, name));
        } catch (Exception e) {
            toast("ما گدرت أجهز صورة الفاتورة.");
            return;
        }
        copy(text);
        List<WaApp> apps = waApps();
        if ("sheet".equals(mode) || apps.isEmpty()) {
            waSheet(img, phone, text, apps.isEmpty());
            return;
        }
        if (apps.size() == 1) {
            launchWa(apps.get(0).pkg, img, phone, text);
            return;
        }
        // أكثر من واتساب: يختار بضغطة وحدة
        LinearLayout box = new LinearLayout(this);
        box.setOrientation(LinearLayout.VERTICAL);
        int pad = dp(8);
        box.setPadding(pad, pad, pad, pad);
        AlertDialog[] dlg = new AlertDialog[1];
        for (WaApp w : apps) {
            LinearLayout row = new LinearLayout(this);
            row.setOrientation(LinearLayout.HORIZONTAL);
            row.setGravity(Gravity.CENTER_VERTICAL);
            row.setPadding(dp(16), dp(14), dp(16), dp(14));
            row.setLayoutDirection(View.LAYOUT_DIRECTION_RTL);
            ImageView iv = new ImageView(this);
            iv.setImageDrawable(w.icon);
            row.addView(iv, new LinearLayout.LayoutParams(dp(44), dp(44)));
            TextView tv = new TextView(this);
            tv.setText(w.label);
            tv.setTextSize(18);
            tv.setPadding(dp(14), 0, dp(14), 0);
            row.addView(tv, new LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1));
            row.setBackgroundResource(android.R.drawable.list_selector_background);
            row.setOnClickListener(x -> {
                dlg[0].dismiss();
                launchWa(w.pkg, img, phone, text);
            });
            box.addView(row);
        }
        TextView more = new TextView(this);
        more.setText("ما لگيت الواتساب اللي تريده؟ اختار من قائمة المشاركة");
        more.setTextSize(14);
        more.setTextColor(0xFF8E1C3F);
        more.setGravity(Gravity.CENTER);
        more.setPadding(dp(16), dp(14), dp(16), dp(10));
        more.setOnClickListener(x -> {
            dlg[0].dismiss();
            waSheet(img, phone, text, false);
        });
        box.addView(more);
        dlg[0] = new AlertDialog.Builder(this).setTitle("من أي واتساب تدزها؟").setView(box).setNegativeButton("إلغاء", null).create();
        dlg[0].show();
    }

    void launchWa(String pkg, Uri img, String phone, String text) {
        Intent i = waIntent(img, phone, text);
        i.setPackage(pkg);
        try {
            startActivity(i);
        } catch (Exception e) {
            waSheet(img, phone, text, false);
        }
    }

    /** قائمة المشاركة مال الموبايل بس بتطبيقات الواتساب (تطلع النسخة المكررة Dual هم) */
    void waSheet(Uri img, String phone, String text, boolean none) {
        Intent i = waIntent(img, phone, text);
        Intent ch = Intent.createChooser(i, "دز الفاتورة بالواتساب");
        if (!none && Build.VERSION.SDK_INT >= 24) {
            List<ComponentName> ex = new ArrayList<>();
            for (ResolveInfo ri : getPackageManager().queryIntentActivities(i, 0)) {
                String p = ri.activityInfo.packageName;
                if (!p.startsWith("com.whatsapp")) ex.add(new ComponentName(p, ri.activityInfo.name));
            }
            if (!ex.isEmpty()) ch.putExtra(Intent.EXTRA_EXCLUDE_COMPONENTS, ex.toArray(new ComponentName[0]));
        }
        try {
            startActivity(ch);
        } catch (Exception e) {
            toast("ما لگيت الواتساب على هالموبايل.");
        }
    }

    void shareAny(byte[] bytes, String name, String mime, String text) {
        try {
            Uri u = FileProvider.getUriForFile(this, getPackageName() + ".files", writeShare(bytes, name));
            Intent i = new Intent(Intent.ACTION_SEND);
            i.setType(mime);
            i.putExtra(Intent.EXTRA_STREAM, u);
            if (text != null && !text.isEmpty()) i.putExtra(Intent.EXTRA_TEXT, text);
            i.setClipData(ClipData.newRawUri("", u));
            i.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
            startActivity(Intent.createChooser(i, name));
        } catch (Exception e) {
            toast("ما گدرت أشارك الملف.");
        }
    }

    void copy(String t) {
        try {
            ClipboardManager cm = (ClipboardManager) getSystemService(CLIPBOARD_SERVICE);
            cm.setPrimaryClip(ClipData.newPlainText("رسالة الفاتورة", t));
        } catch (Exception ignored) {
        }
    }

    int dp(int v) {
        return Math.round(v * getResources().getDisplayMetrics().density);
    }

    // ---------------- التحديث ----------------

    long dlId = -1;
    BroadcastReceiver dlDone;

    void update(String url) {
        if (!url.startsWith(HOME + "app/") && !url.startsWith("https://github.com/Zeus1M1/ghazala/releases/")) return;
        if (Build.VERSION.SDK_INT >= 26 && !getPackageManager().canRequestPackageInstalls()) {
            toast("اسمح لغزالة بيوتي تنصّب التحديثات، وارجع اضغط تنزيل مرة ثانية.");
            try {
                startActivity(new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES, Uri.parse("package:" + getPackageName())));
            } catch (Exception e) {
                openOut(url);
            }
            return;
        }
        try {
            File dir = getExternalFilesDir("apk");
            if (dir == null) throw new Exception("no dir");
            File f = new File(dir, "ghazala.apk");
            if (f.exists()) f.delete();
            DownloadManager dm = (DownloadManager) getSystemService(DOWNLOAD_SERVICE);
            DownloadManager.Request r = new DownloadManager.Request(Uri.parse(url));
            r.setTitle("غزالة بيوتي: نسخة جديدة");
            r.setMimeType("application/vnd.android.package-archive");
            r.setDestinationUri(Uri.fromFile(f));
            r.setNotificationVisibility(DownloadManager.Request.VISIBILITY_VISIBLE);
            dlId = dm.enqueue(r);
            if (dlDone == null) {
                dlDone = new BroadcastReceiver() {
                    @Override
                    public void onReceive(Context c, Intent i) {
                        if (i.getLongExtra(DownloadManager.EXTRA_DOWNLOAD_ID, -2) != dlId) return;
                        install(f);
                    }
                };
                IntentFilter flt = new IntentFilter(DownloadManager.ACTION_DOWNLOAD_COMPLETE);
                if (Build.VERSION.SDK_INT >= 33) registerReceiver(dlDone, flt, Context.RECEIVER_EXPORTED);
                else registerReceiver(dlDone, flt);
            }
            toast("دا ينزل التحديث… ينفتح التنصيب لوحده من يخلص.");
        } catch (Exception e) {
            openOut(url);
        }
    }

    void install(File f) {
        if (!f.exists() || f.length() < 100_000) {
            toast("التنزيل ما كمل. جرب مرة ثانية.");
            return;
        }
        Uri u = FileProvider.getUriForFile(this, getPackageName() + ".files", f);
        Intent i = new Intent(Intent.ACTION_VIEW);
        i.setDataAndType(u, "application/vnd.android.package-archive");
        i.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK);
        try {
            startActivity(i);
        } catch (Exception e) {
            toast("ما گدرت أفتح التنصيب.");
        }
    }

    @Override
    protected void onDestroy() {
        if (dlDone != null) try {
            unregisterReceiver(dlDone);
        } catch (Exception ignored) {
        }
        super.onDestroy();
    }

    // ---------------- الجسر مال الصفحة ----------------

    class Bridge {
        @JavascriptInterface
        public int version() {
            return BuildConfig.VERSION_CODE;
        }

        @JavascriptInterface
        public String waApps() {
            JSONArray a = new JSONArray();
            for (WaApp w : MainActivity.this.waApps()) {
                try {
                    a.put(new JSONObject().put("pkg", w.pkg).put("label", String.valueOf(w.label)));
                } catch (Exception ignored) {
                }
            }
            return a.toString();
        }

        /** mode: "auto" يختار هو، "sheet" قائمة المشاركة */
        @JavascriptInterface
        public void sendWa(String b64, String name, String phone, String text, String mode) {
            byte[] d = Base64.decode(b64, Base64.DEFAULT);
            String ph = phone == null ? "" : phone.replaceAll("\\D", "");
            ui.post(() -> MainActivity.this.sendWa(d, name, ph, text, mode));
        }

        @JavascriptInterface
        public void shareFile(String b64, String name, String mime, String text) {
            byte[] d = Base64.decode(b64, Base64.DEFAULT);
            ui.post(() -> shareAny(d, name, mime, text));
        }

        @JavascriptInterface
        public void copy(String t) {
            ui.post(() -> MainActivity.this.copy(t));
        }

        @JavascriptInterface
        public void openUrl(String url) {
            if (url != null && (url.startsWith("https://") || url.startsWith("whatsapp:") || url.startsWith("tel:")))
                ui.post(() -> openOut(url));
        }

        @JavascriptInterface
        public boolean hasFile() {
            return shared != null;
        }

        @JavascriptInterface
        public String fileName() {
            return sharedName;
        }

        @JavascriptInterface
        public String notifyState() {
            return Notify.state(MainActivity.this);
        }

        @JavascriptInterface
        public void askNotify() {
            ui.post(() -> {
                if (Build.VERSION.SDK_INT >= 33 && !"granted".equals(Notify.state(MainActivity.this)))
                    requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, REQ_PERM);
                else js("window.gzNative&&gzNative('perm','" + Notify.state(MainActivity.this) + "')");
            });
        }

        @JavascriptInterface
        public void notify(String title, String body, String tag, String link) {
            Notify.show(MainActivity.this, title, body, tag, link);
        }

        @JavascriptInterface
        public boolean pushReady() {
            return Push.ready(MainActivity.this);
        }

        /** يطلب رمز Firebase، والجواب يرجع بـ gzNative('fcm', token) */
        @JavascriptInterface
        public void fcmToken() {
            Push.token(MainActivity.this, t -> js("window.gzNative&&gzNative('fcm'," + JSONObject.quote(t == null ? "" : t) + ")"));
        }

        @JavascriptInterface
        public void update(String url) {
            ui.post(() -> MainActivity.this.update(url));
        }

        @JavascriptInterface
        public void batterySettings() {
            ui.post(() -> {
                try {
                    startActivity(new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.parse("package:" + getPackageName())));
                } catch (Exception ignored) {
                }
            });
        }
    }
}
