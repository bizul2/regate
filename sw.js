// Garde le jeu disponible hors réseau.
const CACHE = 'regate-v34';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon-180.png', 'icon-512.png', 'apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

// Réseau d'abord (pour recevoir les mises à jour), copie gardée si le réseau ne répond pas en 2,5 s.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  const req = url.origin === location.origin ? new Request(url.href, { cache: 'no-cache', credentials: 'same-origin' }) : e.request;
  const cached = () => caches.match(e.request, { ignoreSearch: true }).then(r => r || (url.origin === location.origin ? caches.match('index.html') : undefined));
  const net = fetch(req).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; }
    return cached().then(c => c || r);
  });
  const slow = new Promise(res => setTimeout(res, 2500)).then(cached);
  e.respondWith(
    Promise.race([net.catch(() => null), slow.then(c => c || net)])
      .then(r => r || cached())
      .catch(() => cached())
  );
});
