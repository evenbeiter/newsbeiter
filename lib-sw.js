/* 제4의 벽離線快取：有網路時取最新版，沒網路時用快取 */
const CACHE = 'dokseo-v2';
const PAGE = new URL('lib.html', self.location).href;

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.add(PAGE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || e.request.url.split(/[?#]/)[0] !== PAGE) return;
  e.respondWith(
    fetch(e.request)
      .then(r => {
        if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(PAGE, copy)); }
        return r;
      })
      .catch(() => caches.match(PAGE))
  );
});
