// Bodyloop service worker: offline app shell + cached fonts
const CACHE = 'bodyloop-v1.6.2';
const SHELL = ['./', 'index.html', 'app.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png',
  'img/cd-fold.jpg', 'img/cd-knees.jpg', 'img/cd-squat.jpg', 'img/cd-hip90.jpg', 'img/cd-lunge.jpg', 'img/cd-frog.jpg', 'img/cd-cossack.jpg'];
function fetchWithTimeout(req, ms) {
  if (typeof AbortController === 'undefined') return fetch(req, { cache: 'no-cache' });
  const ac = new AbortController();
  const id = setTimeout(() => ac.abort(), ms);
  return fetch(req, { cache: 'no-cache', signal: ac.signal }).finally(() => clearTimeout(id));
}
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(SHELL.map(u => fetch(new Request(u, { cache: 'no-cache' })).then(r => { if (r && r.ok) return c.put(u, r); })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    // network first with ETag revalidation and 2s timeout so lie-fi falls back quickly to cache
    e.respondWith(fetchWithTimeout(req, 2000).then(r => {
      if (r && r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return r;
    }).catch(() => caches.match(req).then(r => r || (req.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
  } else if (url.hostname.endsWith('fonts.googleapis.com') || url.hostname.endsWith('fonts.gstatic.com')) {
    e.respondWith(caches.match(req).then(r => r || fetch(req).then(res => {
      if (res && (res.ok || res.type === 'opaque')) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => Response.error())));
  }
});
