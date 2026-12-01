// Klupa service worker: the app shell works offline; data lives in localStorage.
const CACHE = 'klupa-v3';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Network first for the page (so updates arrive), cache first for everything else (fonts, icons).
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  // Firebase (login, database) and other services talk to the network directly; only the app, fonts and the Firebase library are cached.
  const own = req.url.startsWith(self.location.origin), lib = /fonts\.g|gstatic\.com\/firebasejs/.test(req.url);
  if (!own && !lib) return;
  if (req.mode === 'navigate') {
    // no-cache: always ask GitHub whether there is a newer version (the browser may otherwise reuse a copy up to 10 minutes old)
    e.respondWith(fetch(req, { cache: 'no-cache' }).then(r => {
      const copy = r.clone(); caches.open(CACHE).then(c => c.put('./index.html', copy)); return r;
    }).catch(() => caches.match('./index.html')));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
    if (r.ok) {
      const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy));
    }
    return r;
  })));
});
