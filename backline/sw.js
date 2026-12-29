// Backline: her şey cihazda saklanır, internetsiz ve sahnede zayıf bağlantıda beklemeden açılır.
// Uygulama değişince SURUM'u artır: yeni sürüm arka planda iner, bir sonraki açılışta görünür.
const SURUM = "backline-v1";
const DOSYA = ["./", "font.css", "font/geist-latin-400-normal.woff2", "font/geist-latin-500-normal.woff2", "font/geist-latin-600-normal.woff2", "font/geist-latin-700-normal.woff2", "font/geist-latin-ext-400-normal.woff2", "font/geist-latin-ext-500-normal.woff2", "font/geist-latin-ext-600-normal.woff2", "font/geist-latin-ext-700-normal.woff2", "icon-180.png", "icon-192.png", "icon-512.png", "icon-64.png", "index.html", "js/akort.js", "js/baslat.js", "js/bloklar.js", "js/cab.js", "js/demo.js", "js/depo.js", "js/gorunumler.js", "js/isci.js", "js/motor-wasm.js", "js/nam.js", "js/ses.js", "js/tonlar.js", "js/uygulama.js", "manifest.webmanifest", "stil.css"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(SURUM).then(c => c.addAll(DOSYA.map(f => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith("backline-") && x !== SURUM).map(x => caches.delete(x)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(SURUM).then(async c => {
    const hit = await c.match(e.request.mode === "navigate" ? "index.html" : e.request, { ignoreSearch: true });
    if (hit) return hit;
    const r = await fetch(e.request);
    if (r.ok) c.put(e.request, r.clone());
    return r;
  }));
});
