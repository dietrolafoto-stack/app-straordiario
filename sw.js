const cacheName = 'v1';
const assets = ['./', './index.html', './manifest.json', './icona.png'];

// Installa il Service Worker e salva i file in cache
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(cacheName).then(cache => cache.addAll(assets))
  );
});

// Gestisce le richieste: se sei offline, usa la cache
self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(res => res || fetch(e.request))
  );
});
