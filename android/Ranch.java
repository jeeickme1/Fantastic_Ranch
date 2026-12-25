package de.sonnenbach.fantasticranch;

import android.app.Activity;
import android.content.Intent;
import android.os.Bundle;
import android.webkit.*;
import java.io.IOException;

public final class Ranch extends Activity {
    private WebView game;
    // Android's document picker grants access only to the file the player chooses.
    private static final int OPEN = 31, CREATE = 32;
    private ValueCallback<android.net.Uri[]> selection;
    private String pendingSave;

    private void files() {
        game.setWebChromeClient(new WebChromeClient() {
            @Override public boolean onShowFileChooser(WebView view,
                    ValueCallback<android.net.Uri[]> callback, FileChooserParams params) {
                if (selection != null) return false;
                selection = callback;
                try {
                    startActivityForResult(document(Intent.ACTION_OPEN_DOCUMENT), OPEN);
                } catch (android.content.ActivityNotFoundException e) {
                    selection = null;
                    message("Dateiauswahl fehlt.");
                    return false;
                }
                return true;
            }
        });
        game.addJavascriptInterface(new Object() {
            @JavascriptInterface public void write(String json) {
                runOnUiThread(() -> {
                    if (pendingSave != null || !(ROOT + "index.html").equals(game.getUrl())) return;
                    pendingSave = json;
                    try {
                        startActivityForResult(document(Intent.ACTION_CREATE_DOCUMENT)
                            .putExtra(Intent.EXTRA_TITLE, "Sonnenbach.json"), CREATE);
                    } catch (android.content.ActivityNotFoundException e) {
                        pendingSave = null;
                        message("Dateiauswahl fehlt.");
                    }
                });
            }
        }, "RanchFiles");
    }
    private Intent document(String action) {
        return new Intent(action).addCategory(Intent.CATEGORY_OPENABLE).setType("application/json");
    }
    private void message(String text) {
        android.widget.Toast.makeText(this, text, android.widget.Toast.LENGTH_LONG).show();
    }
    @Override protected void onActivityResult(int request, int result, Intent data) {
        super.onActivityResult(request, result, data);
        android.net.Uri uri = result == RESULT_OK && data != null ? data.getData() : null;
        if (uri != null && !"content".equals(uri.getScheme())) uri = null;
        final android.net.Uri file = uri;
        if (request == OPEN && selection != null) {
            selection.onReceiveValue(file == null ? null : new android.net.Uri[]{file});
            selection = null;
        }
        if (request != CREATE) return;
        final String json = pendingSave;
        pendingSave = null;
        if (file == null) return;
        if (json == null) {
            message("Bitte sichere die Datei erneut.");
            return;
        }
        new Thread(() -> {
            try {
                try (java.io.OutputStream out = getContentResolver().openOutputStream(file, "wt")) {
                    if (out == null) throw new IOException();
                    out.write(json.getBytes(java.nio.charset.StandardCharsets.UTF_8));
                }
                runOnUiThread(() -> message("Hof als Datei gesichert."));
            } catch (IOException | RuntimeException e) {
                runOnUiThread(() -> message("Datei konnte nicht gespeichert werden."));
            }
        }).start();
    }
    private static final String ROOT = "https://appassets.androidplatform.net/";

    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        game = new WebView(this);
        android.widget.FrameLayout frame = new android.widget.FrameLayout(this);
        frame.addView(game);
        frame.setOnApplyWindowInsetsListener((view, inset) -> {
            view.setPadding(inset.getSystemWindowInsetLeft(), inset.getSystemWindowInsetTop(),
                            inset.getSystemWindowInsetRight(), inset.getSystemWindowInsetBottom());
            return inset.consumeSystemWindowInsets();
        });
        WebSettings settings = game.getSettings();
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setDomStorageEnabled(true);
        settings.setJavaScriptEnabled(true);
        game.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest req) {
                return true;
            }
            @Override public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest req) {
                String url = req.getUrl().toString();
                if (!url.startsWith(ROOT)) return null;
                String path = url.substring(ROOT.length());
                String type = path.endsWith(".js") ? "application/javascript" :
                    path.endsWith(".css") ? "text/css" : path.endsWith(".webp") ? "image/webp" :
                    path.endsWith(".woff2") ? "font/woff2" : "text/html";
                try {
                    return new WebResourceResponse(type, null, getAssets().open(path));
                } catch (IOException e) { return null; }
            }
        });
        files();
        setContentView(frame);
        game.loadUrl(ROOT + "index.html");
    }
    @Override protected void onPause() { game.onPause(); super.onPause(); }
    @Override protected void onResume() { super.onResume(); game.onResume(); }
    @Override public void onBackPressed() {
        game.evaluateJavascript("window.backGame && backGame()", value -> {
            if (!"true".equals(value)) moveTaskToBack(true);
        });
    }
}
