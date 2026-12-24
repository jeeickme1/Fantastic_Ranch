package de.sonnenbach.fantasticranch;

import android.app.Activity;
import android.os.Bundle;
import android.webkit.*;
import java.io.IOException;

public final class Ranch extends Activity {
    private WebView game;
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
