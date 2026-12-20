package com.felmxgordon.solfejdefteri;

import android.app.Activity;
import android.os.Bundle;
import android.view.View;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

/**
 * Solfej Defteri: GitHub Pages'teki güncel sürümü açar (haftalık güncellemeler
 * otomatik gelir). İnternet yoksa APK içindeki kayıtlı kopyayı açar.
 */
public class MainActivity extends Activity {

    private static final String ONLINE_URL =
            "https://felmxgordon.github.io/Nota-Av-/solfej-defteri/?app=android";
    private static final String OFFLINE_URL = "file:///android_asset/index.html?app=android";

    private WebView web;
    private boolean usedFallback = false;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        web = new WebView(this);
        setContentView(web);

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(true);
        s.setCacheMode(WebSettings.LOAD_DEFAULT);
        s.setTextZoom(100);

        web.setWebChromeClient(new WebChromeClient());
        web.setWebViewClient(new WebViewClient() {
            @Override
            public void onReceivedError(WebView view, WebResourceRequest req, WebResourceError err) {
                if (req.isForMainFrame() && !usedFallback) {
                    usedFallback = true;
                    view.loadUrl(OFFLINE_URL);
                }
            }
        });

        web.setFocusable(true);
        web.setFocusableInTouchMode(true);
        web.setScrollBarStyle(View.SCROLLBARS_INSIDE_OVERLAY);
        web.requestFocus();

        if (savedInstanceState != null) {
            web.restoreState(savedInstanceState);
        } else {
            web.loadUrl(ONLINE_URL);
        }
    }

    @Override
    protected void onSaveInstanceState(Bundle outState) {
        super.onSaveInstanceState(outState);
        web.saveState(outState);
    }

    /** Geri tuşu: önce uygulamanın ana sayfasına döner, oradaysa uygulamadan çıkar. */
    @Override
    @SuppressWarnings("deprecation")
    public void onBackPressed() {
        web.evaluateJavascript("(window.sdBack && window.sdBack()) ? 'yes' : 'no'", value -> {
            if (value == null || !value.contains("yes")) {
                MainActivity.super.onBackPressed();
            }
        });
    }

    @Override
    protected void onPause() {
        super.onPause();
        web.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        web.onResume();
    }
}
