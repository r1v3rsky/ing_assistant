self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then((res) => {
      const kopya = res.clone();
      if (res.ok || res.type === 'opaque')
        e.waitUntil(caches.open('altyazi').then((c) => c.put(e.request, kopya)));
      return res;
    }).catch(() => caches.match(e.request))
  );
});
