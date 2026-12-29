// HX Stomp Rehberi: her şey cihazda saklanır, internetsiz ve sahnede zayıf bağlantıda beklemeden açılır.
// Uygulama değişince SURUM'u artır: yeni sürüm arka planda iner, bir sonraki açılışta görünür.
const SURUM = "hx-stomp-v1";
const DOSYA = ["./", "index.html", "stil.css", "font.css", "modeller.js", "tonlar.js", "kilavuz.js", "uygulama.js", "manifest.webmanifest",
  "icon-64.png", "icon-180.png", "icon-192.png", "icon-512.png",
  "font/saira.woff2", "font/saira-ext.woff2", "font/instrument-sans.woff2", "font/instrument-sans-ext.woff2"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(SURUM).then(c => c.addAll(DOSYA.map(f => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith("hx-stomp-") && x !== SURUM).map(x => caches.delete(x)))).then(() => self.clients.claim()));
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
