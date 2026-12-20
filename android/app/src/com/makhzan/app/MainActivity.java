package com.makhzan.app;

import android.Manifest;
import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.ClipData;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.pdf.PdfDocument;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.print.PrintAttributes;
import android.print.PrintManager;
import android.os.Vibrator;
import android.util.Base64;
import android.view.View;
import android.view.Window;
import android.webkit.JavascriptInterface;
import android.webkit.PermissionRequest;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.Toast;

import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.nio.charset.Charset;
import java.util.HashMap;
import java.util.Map;

public class MainActivity extends Activity {
    private static final String HOST = "app.makhzan.local";
    private static final String START_URL = "https://" + HOST + "/index.html";
    private static final int REQ_FILE = 11;
    private static final int REQ_SAVE = 12;
    private static final int REQ_CAMERA = 13;

    private WebView web;
    private FrameLayout root;
    private final Handler handler = new Handler();
    private WebView pdfWeb;
    private String pdfName, pdfAction;
    private int pdfPages;
    private boolean pdfDone;
    private ValueCallback<Uri[]> fileCallback;
    private PermissionRequest pendingPermission;
    private byte[] pendingSave;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        WebView.enableSlowWholeDocumentDraw();
        root = new FrameLayout(this);
        web = new WebView(this);
        web.setBackgroundColor(Color.parseColor("#F3F5F7"));
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        root.addView(web, new FrameLayout.LayoutParams(FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT));
        setContentView(root);

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setTextZoom(100);
        s.setSupportZoom(false);

        web.setWebViewClient(new AssetClient());

        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams params) {
                if (fileCallback != null) fileCallback.onReceiveValue(null);
                fileCallback = cb;
                Intent intent = params.createIntent();
                intent.addCategory(Intent.CATEGORY_OPENABLE);
                try {
                    startActivityForResult(Intent.createChooser(intent, "اختر ملفاً"), REQ_FILE);
                } catch (ActivityNotFoundException e) {
                    fileCallback = null;
                    return false;
                }
                return true;
            }

            @Override
            public void onPermissionRequest(final PermissionRequest request) {
                runOnUiThread(new Runnable() {
                    @Override
                    public void run() {
                        boolean wantsCamera = false;
                        for (String r : request.getResources()) {
                            if (PermissionRequest.RESOURCE_VIDEO_CAPTURE.equals(r)) wantsCamera = true;
                        }
                        if (!wantsCamera) { request.deny(); return; }
                        if (hasCamera()) {
                            request.grant(new String[]{PermissionRequest.RESOURCE_VIDEO_CAPTURE});
                        } else {
                            pendingPermission = request;
                            requestPermissions(new String[]{Manifest.permission.CAMERA}, REQ_CAMERA);
                        }
                    }
                });
            }
        });

        web.addJavascriptInterface(new Bridge(), "AndroidBridge");

        if (savedInstanceState != null) {
            web.restoreState(savedInstanceState);
        } else {
            web.loadUrl(START_URL);
        }
    }

    private class AssetClient extends WebViewClient {
        @Override
        public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
            Uri u = request.getUrl();
            if (!HOST.equals(u.getHost())) return null;
            return serveAsset(u.getPath());
        }

        @Override
        public boolean shouldOverrideUrlLoading(WebView view, String url) {
            Uri u = Uri.parse(url);
            if (HOST.equals(u.getHost())) return false;
            if (view != web) return true;
            try {
                startActivity(new Intent(Intent.ACTION_VIEW, u));
            } catch (ActivityNotFoundException e) {
                toast("لا يوجد تطبيق لفتح الرابط");
            }
            return true;
        }
    }

    /* ------------------------------------------------------------ PDF */
    private void startPdf(String html, String name, int pages, String action) {
        cleanupPdf();
        pdfName = name.endsWith(".pdf") ? name : name + ".pdf";
        pdfAction = action;
        pdfPages = Math.max(1, pages);
        pdfDone = false;
        float d = getResources().getDisplayMetrics().density;
        int w = Math.round(595 * d);
        int h = Math.round(842 * d * pdfPages);
        pdfWeb = new WebView(this);
        WebSettings s = pdfWeb.getSettings();
        s.setJavaScriptEnabled(true);
        s.setTextZoom(100);
        s.setAllowFileAccess(false);
        pdfWeb.setBackgroundColor(Color.WHITE);
        pdfWeb.setVerticalScrollBarEnabled(false);
        pdfWeb.setHorizontalScrollBarEnabled(false);
        pdfWeb.setWebViewClient(new AssetClient());
        pdfWeb.addJavascriptInterface(new PdfBridge(), "AndroidPdf");
        root.addView(pdfWeb, 0, new FrameLayout.LayoutParams(w, h));
        pdfWeb.loadDataWithBaseURL("https://" + HOST + "/", html, "text/html", "UTF-8", null);
        handler.postDelayed(new Runnable() {
            @Override
            public void run() { renderPdf(); }
        }, 6000);
    }

    public class PdfBridge {
        @JavascriptInterface
        public void ready() {
            handler.postDelayed(new Runnable() {
                @Override
                public void run() { renderPdf(); }
            }, 200);
        }
    }

    private void renderPdf() {
        if (pdfWeb == null || pdfDone) return;
        pdfDone = true;
        if ("print".equals(pdfAction)) {
            try {
                PrintManager pm = (PrintManager) getSystemService(PRINT_SERVICE);
                PrintAttributes attrs = new PrintAttributes.Builder()
                        .setMediaSize(PrintAttributes.MediaSize.ISO_A4)
                        .setMinMargins(PrintAttributes.Margins.NO_MARGINS).build();
                pm.print(pdfName.replace(".pdf", ""), pdfWeb.createPrintDocumentAdapter(pdfName), attrs);
                js("window.App && App.onPdfDone(true)");
            } catch (Throwable e) {
                js("window.App && App.onPdfDone(false)");
            }
            return; // keep pdfWeb alive while the print job runs
        }
        File file;
        try {
            float d = getResources().getDisplayMetrics().density;
            PdfDocument doc = new PdfDocument();
            for (int i = 0; i < pdfPages; i++) {
                PdfDocument.Page page = doc.startPage(new PdfDocument.PageInfo.Builder(595, 842, i + 1).create());
                Canvas c = page.getCanvas();
                c.scale(1f / d, 1f / d);
                c.translate(0, -i * 842f * d);
                pdfWeb.draw(c);
                doc.finishPage(page);
            }
            File dir = new File(getCacheDir(), "pdf");
            if (!dir.exists()) dir.mkdirs();
            File[] old = dir.listFiles();
            if (old != null) for (File o : old) o.delete();
            file = new File(dir, pdfName.replaceAll("[\\/:*?\"<>|]", "-"));
            FileOutputStream fo = new FileOutputStream(file);
            doc.writeTo(fo);
            fo.close();
            doc.close();
        } catch (Throwable e) {
            cleanupPdf();
            js("window.App && App.onPdfDone(false)");
            return;
        }
        cleanupPdf();
        js("window.App && App.onPdfDone(true)");
        try {
            if ("save".equals(pdfAction)) {
                pendingSave = readAll(file);
                Intent i = new Intent(Intent.ACTION_CREATE_DOCUMENT);
                i.addCategory(Intent.CATEGORY_OPENABLE);
                i.setType("application/pdf");
                i.putExtra(Intent.EXTRA_TITLE, file.getName());
                startActivityForResult(i, REQ_SAVE);
            } else {
                Uri uri = Uri.parse("content://" + getPackageName() + ".files/" + Uri.encode(file.getName()));
                Intent i = new Intent(Intent.ACTION_SEND);
                i.setType("application/pdf");
                i.putExtra(Intent.EXTRA_STREAM, uri);
                i.putExtra(Intent.EXTRA_SUBJECT, file.getName());
                i.setClipData(ClipData.newRawUri(file.getName(), uri));
                i.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                Intent chooser = Intent.createChooser(i, "مشاركة PDF");
                chooser.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                startActivity(chooser);
            }
        } catch (Throwable e) {
            toast("تعذر فتح المشاركة");
        }
    }

    private static byte[] readAll(File f) throws java.io.IOException {
        FileInputStream in = new FileInputStream(f);
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        byte[] buf = new byte[8192];
        int n;
        while ((n = in.read(buf)) > 0) out.write(buf, 0, n);
        in.close();
        return out.toByteArray();
    }

    private void cleanupPdf() {
        if (pdfWeb != null) {
            root.removeView(pdfWeb);
            pdfWeb.destroy();
            pdfWeb = null;
        }
    }

    private boolean hasCamera() {
        return Build.VERSION.SDK_INT < 23
                || checkSelfPermission(Manifest.permission.CAMERA) == PackageManager.PERMISSION_GRANTED;
    }

    private WebResourceResponse serveAsset(String path) {
        if (path == null || path.equals("/") || path.isEmpty()) path = "/index.html";
        if (path.contains("..")) return notFound();
        try {
            InputStream in = getAssets().open("www" + path);
            WebResourceResponse r = new WebResourceResponse(mimeOf(path), "UTF-8", in);
            Map<String, String> h = new HashMap<String, String>();
            h.put("Cache-Control", "no-cache");
            h.put("Access-Control-Allow-Origin", "*");
            r.setResponseHeaders(h);
            return r;
        } catch (Exception e) {
            return notFound();
        }
    }

    private WebResourceResponse notFound() {
        return new WebResourceResponse("text/plain", "UTF-8", 404, "Not Found", new HashMap<String, String>(), null);
    }

    private static String mimeOf(String p) {
        p = p.toLowerCase();
        if (p.endsWith(".html")) return "text/html";
        if (p.endsWith(".js")) return "application/javascript";
        if (p.endsWith(".css")) return "text/css";
        if (p.endsWith(".json")) return "application/json";
        if (p.endsWith(".svg")) return "image/svg+xml";
        if (p.endsWith(".png")) return "image/png";
        if (p.endsWith(".jpg") || p.endsWith(".jpeg")) return "image/jpeg";
        if (p.endsWith(".woff2")) return "font/woff2";
        if (p.endsWith(".woff")) return "font/woff";
        if (p.endsWith(".mp3")) return "audio/mpeg";
        return "application/octet-stream";
    }

    private void toast(String msg) {
        Toast.makeText(this, msg, Toast.LENGTH_SHORT).show();
    }

    private void js(final String code) {
        runOnUiThread(new Runnable() {
            @Override
            public void run() { web.evaluateJavascript(code, null); }
        });
    }

    @Override
    public void onRequestPermissionsResult(int requestCode, String[] permissions, int[] results) {
        if (requestCode == REQ_CAMERA && pendingPermission != null) {
            if (results.length > 0 && results[0] == PackageManager.PERMISSION_GRANTED) {
                pendingPermission.grant(new String[]{PermissionRequest.RESOURCE_VIDEO_CAPTURE});
            } else {
                pendingPermission.deny();
                toast("يلزم السماح بالكاميرا لمسح الباركود");
            }
            pendingPermission = null;
        }
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        if (requestCode == REQ_FILE) {
            if (fileCallback != null) {
                fileCallback.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(resultCode, data));
                fileCallback = null;
            }
            return;
        }
        if (requestCode == REQ_SAVE) {
            boolean ok = false;
            if (resultCode == RESULT_OK && data != null && data.getData() != null && pendingSave != null) {
                OutputStream out = null;
                try {
                    out = getContentResolver().openOutputStream(data.getData(), "wt");
                    out.write(pendingSave);
                    out.flush();
                    ok = true;
                } catch (Exception e) {
                    ok = false;
                } finally {
                    try { if (out != null) out.close(); } catch (Exception ignored) { }
                }
            }
            pendingSave = null;
            js("window.App && App.onFileSaved(" + ok + ", " + (resultCode == RESULT_OK) + ")");
            return;
        }
        super.onActivityResult(requestCode, resultCode, data);
    }

    @Override
    public void onBackPressed() {
        web.evaluateJavascript("(window.App && App.handleBack) ? App.handleBack() : false", new ValueCallback<String>() {
            @Override
            public void onReceiveValue(String value) {
                if (!"true".equals(value)) moveTaskToBack(true);
            }
        });
    }

    @Override
    protected void onSaveInstanceState(Bundle outState) {
        super.onSaveInstanceState(outState);
        web.saveState(outState);
    }

    @Override
    protected void onPause() {
        super.onPause();
        web.onPause();
        web.evaluateJavascript("window.App && App.onPause && App.onPause()", null);
    }

    @Override
    protected void onResume() {
        super.onResume();
        web.onResume();
    }

    @Override
    protected void onDestroy() {
        cleanupPdf();
        if (web != null) web.destroy();
        super.onDestroy();
    }

    public class Bridge {
        @JavascriptInterface
        public void saveFile(final String name, final String mime, final String content, final boolean base64) {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    try {
                        pendingSave = base64 ? Base64.decode(content, Base64.DEFAULT)
                                : content.getBytes(Charset.forName("UTF-8"));
                        Intent i = new Intent(Intent.ACTION_CREATE_DOCUMENT);
                        i.addCategory(Intent.CATEGORY_OPENABLE);
                        i.setType(mime);
                        i.putExtra(Intent.EXTRA_TITLE, name);
                        startActivityForResult(i, REQ_SAVE);
                    } catch (Exception e) {
                        pendingSave = null;
                        js("window.App && App.onFileSaved(false, true)");
                    }
                }
            });
        }

        @JavascriptInterface
        public void shareText(final String title, final String text) {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    Intent i = new Intent(Intent.ACTION_SEND);
                    i.setType("text/plain");
                    i.putExtra(Intent.EXTRA_SUBJECT, title);
                    i.putExtra(Intent.EXTRA_TEXT, text);
                    startActivity(Intent.createChooser(i, title));
                }
            });
        }

        @JavascriptInterface
        public void toast(final String msg) {
            runOnUiThread(new Runnable() {
                @Override
                public void run() { MainActivity.this.toast(msg); }
            });
        }

        @JavascriptInterface
        public void vibrate(int ms) {
            try {
                Vibrator v = (Vibrator) getSystemService(VIBRATOR_SERVICE);
                if (v == null) return;
                v.vibrate(ms);
            } catch (Throwable ignored) { }
        }

        @JavascriptInterface
        public void setBars(final String statusColor, final String navColor, final boolean dark) {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    try {
                        Window w = getWindow();
                        View d = w.getDecorView();
                        int flags = d.getSystemUiVisibility();
                        if (Build.VERSION.SDK_INT >= 23) {
                            w.setStatusBarColor(Color.parseColor(statusColor));
                            if (dark) flags &= ~View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR;
                            else flags |= View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR;
                        } else {
                            w.setStatusBarColor(Color.parseColor(dark ? statusColor : "#0F766E"));
                        }
                        if (Build.VERSION.SDK_INT >= 26) {
                            w.setNavigationBarColor(Color.parseColor(navColor));
                            int LIGHT_NAV = 0x10; // View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR (API 26)
                            if (dark) flags &= ~LIGHT_NAV; else flags |= LIGHT_NAV;
                        } else {
                            w.setNavigationBarColor(Color.BLACK);
                        }
                        d.setSystemUiVisibility(flags);
                        web.setBackgroundColor(Color.parseColor(statusColor));
                    } catch (Exception ignored) { }
                }
            });
        }

        @JavascriptInterface
        public void makePdf(final String html, final String name, final int pages, final String action) {
            runOnUiThread(new Runnable() {
                @Override
                public void run() { startPdf(html, name, pages, action); }
            });
        }

        @JavascriptInterface
        public String version() {
            return "1.2.0";
        }

        @JavascriptInterface
        public void exit() {
            runOnUiThread(new Runnable() {
                @Override
                public void run() { finish(); }
            });
        }
    }
}
