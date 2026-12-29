// ambil dari internet dulu, pakai simpanan kalau offline
const NAMA = 'xiolirik-v4';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(
    fetch(r).then(res => {
      if (res.ok) { const salinan = res.clone(); caches.open(NAMA).then(c => c.put(r, salinan)); }
      return res;
    }).catch(() => caches.match(r))
  );
});
