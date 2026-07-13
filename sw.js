const CACHE = 'clotildes-v1';
const ASSETS = ['.', 'index.html', 'src/styles.css', 'src/app.js', 'src/firebase-config.js', 'manifest.webmanifest'];
self.addEventListener('install', (event) => event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(ASSETS))));
self.addEventListener('fetch', (event) => event.respondWith(caches.match(event.request).then((cached) => cached || fetch(event.request))));
