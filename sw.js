// Offline file for Nursing Runner.
// When you change icons, the privacy page or this file, change VERSION (v1 -> v2) so phones refresh their saved copy.
// index.html is always fetched fresh when the phone is online, so game updates reach players on their next open.
const VERSION = "v1";
const CACHE = "nursing-runner-" + VERSION;
const FILES = ["./", "index.html", "privacy.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-180.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== location.origin) return; // never touch other sites (e.g. analytics)
  const isPage = r.mode === "navigate" || /\/(index\.html)?$/.test(u.pathname);
  if (isPage) {
    // pages: online first, saved copy when offline
    e.respondWith(
      fetch(r).then(res => { const c = res.clone(); caches.open(CACHE).then(x => x.put(r, c)); return res; })
        .catch(() => caches.match(r).then(h => h || caches.match("index.html")))
    );
    return;
  }
  // other files: saved copy first
  e.respondWith(
    caches.match(r).then(h => h || fetch(r).then(res => { const c = res.clone(); caches.open(CACHE).then(x => x.put(r, c)); return res; }))
  );
});
