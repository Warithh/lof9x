// lof9x service worker v6: pages always come from the network first, so a new design is seen at once.
const CACHE_NAME = "lof9x-v10-2026-12-26";
const SHELL = ["./", "./en/", "./assets/site.css?v=8", "./assets/site.js?v=8", "./assets/fonts/rubik-arabic-wght-normal.woff2", "./assets/fonts/rubik-latin-wght-normal.woff2", "./assets/portrait-800.webp", "./manifest.webmanifest"];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(SHELL)).catch(() => {}));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))));
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  const isPage = req.mode === "navigate" || (req.headers.get("accept") || "").includes("text/html");
  if (isPage) {
    event.respondWith(fetch(req).then((res) => {
      const copy = res.clone(); caches.open(CACHE_NAME).then((c) => c.put(req, copy)); return res;
    }).catch(() => caches.match(req).then((r) => r || caches.match("./"))));
    return;
  }
  event.respondWith(caches.match(req).then((cached) => {
    const net = fetch(req).then((res) => { const copy = res.clone(); caches.open(CACHE_NAME).then((c) => c.put(req, copy)); return res; }).catch(() => cached);
    return cached || net;
  }));
});
