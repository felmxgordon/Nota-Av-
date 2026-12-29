// Solfej Defteri: internet varken her zaman en yeni sürüm, yokken kayıtlı sürüm.
var CACHE = "solfej-defteri-v22b";
var FILES = ["./", "index.html", "manifest.webmanifest", "icon-180.png?v=22", "icon-192.png?v=22", "icon-512.png?v=22"];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return Promise.all(FILES.map(function (f) {
      return fetch(f, { cache: "reload" }).then(function (r) { if (r.ok) return c.put(f, r); });
    }));
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf("solfej-defteri-") === 0 && k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  var isPage = e.request.mode === "navigate" || /\/(index\.html)?(\?.*)?$/.test(new URL(e.request.url).pathname);
  if (isPage) {
    // Önce internetten (önbelleği atlayarak), olmazsa kayıtlı sürüm
    e.respondWith(fetch(e.request, { cache: "no-store" }).then(function (r) {
      var copy = r.clone();
      caches.open(CACHE).then(function (c) { c.put("index.html", copy); });
      return r;
    }).catch(function () { return caches.match("index.html"); }));
    return;
  }
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(function (hit) {
    return hit || fetch(e.request);
  }));
});
