const CACHE_NAME = 'barcode-offline-v1';
const assets = [
  './',
  './index.html',
  'https://unpkg.com/html5-qrcode'
];

// Simpan file ke cache saat aplikasi dibuka pertama kali
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(assets);
    })
  );
});

// Ambil file dari cache jika sedang offline
self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(response => {
      return response || fetch(e.request);
    })
  );
});
