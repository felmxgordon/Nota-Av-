// Tone Hammer V2 Kılavuzu: her şey cihazda saklanır, internetsiz ve sahnede zayıf bağlantıda beklemeden açılır.
// Uygulama değişince SURUM'u artır: yeni sürüm arka planda iner, bir sonraki açılışta görünür.
const SURUM = "tone-hammer-v1";
const DOSYA = ["./", "index.html", "manifest.webmanifest", "icon-64.png", "controls.js", "sounds.js", "guide.js", "engine.js", "app.js", "icon-180.png", "icon-192.png", "icon-512.png", "sofia-latin.woff2", "sofia-ext.woff2", "sofiaxc-latin.woff2", "sofiaxc-ext.woff2"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(SURUM).then(c => c.addAll(DOSYA.map(f => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith("tone-hammer-") && x !== SURUM).map(x => caches.delete(x)))).then(() => self.clients.claim()));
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
