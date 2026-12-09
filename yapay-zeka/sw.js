// YZ Akademi: internet varken en yeni sürüm, yokken kayıtlı sürüm.
var CACHE = "yz-akademi-v2";
var FILES = ["./", "index.html", "app.js", "lessons1.js", "lessons2.js", "extras.js", "asistan.js", "guncel.json", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return Promise.all(FILES.map(function (f) {
      return fetch(f, { cache: "reload" }).then(function (r) { if (r.ok) return c.put(f, r); }).catch(function () {});
    }));
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf("yz-akademi-") === 0 && k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  var url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  // Önce internet (önbelleği atlayarak), olmazsa kayıtlı sürüm
  var key = url.pathname.replace(/^.*\//, "") || "index.html";
  if (e.request.mode === "navigate") key = "index.html";
  e.respondWith(fetch(e.request, { cache: "no-store" }).then(function (r) {
    if (r.ok) { var copy = r.clone(); caches.open(CACHE).then(function (c) { c.put(key, copy); }); }
    return r;
  }).catch(function () {
    return caches.match(key).then(function (hit) { return hit || caches.match(e.request, { ignoreSearch: true }); });
  }));
});
