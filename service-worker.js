const CACHE_NAME = 'floral-v1';
// Use relative paths for GitHub Pages subfolders
const assets = [
  './',
  './index.html',
  './about.html',
  './collections.html',
  './cart.html',
  './contact.html',
  './offline.html',
  './app.js',
  './manifest.json'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(assets);
    })
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request).catch(() => caches.match('./offline.html'));
    })
  );
});