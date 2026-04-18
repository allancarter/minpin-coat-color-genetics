// Min Pin Genetics — Service Worker
// Cache name includes version so updating it forces a cache refresh
const CACHE_NAME = 'minpin-genetics-v1';

// All files to cache on install
const PRECACHE_URLS = [
  '.',
  'index.html',
  'manifest.json',
  'icon-192.png',
  'icon-512.png',
  // Google Fonts — cached on first load; app falls back to system fonts offline
  'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Mono:wght@400;500&display=swap',
];

// Install: pre-cache all core assets
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      // Cache core files; fonts may fail in some environments — that's OK
      return cache.addAll(['index.html', 'manifest.json', 'icon-192.png', 'icon-512.png'])
        .then(() => {
          // Attempt fonts separately so failure doesn't block install
          return cache.add('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Mono:wght@400;500&display=swap')
            .catch(() => {});
        });
    }).then(() => self.skipWaiting())
  );
});

// Activate: delete old caches
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames =>
      Promise.all(
        cacheNames
          .filter(name => name !== CACHE_NAME)
          .map(name => caches.delete(name))
      )
    ).then(() => self.clients.claim())
  );
});

// Fetch: cache-first, fall back to network
self.addEventListener('fetch', event => {
  // Only handle GET requests
  if (event.request.method !== 'GET') return;

  event.respondWith(
    caches.match(event.request).then(cachedResponse => {
      if (cachedResponse) {
        // Serve from cache; update cache in background (stale-while-revalidate)
        fetch(event.request)
          .then(networkResponse => {
            if (networkResponse && networkResponse.status === 200) {
              caches.open(CACHE_NAME).then(cache =>
                cache.put(event.request, networkResponse.clone())
              );
            }
          })
          .catch(() => {}); // Silently fail if offline
        return cachedResponse;
      }

      // Not in cache — fetch from network and cache it
      return fetch(event.request).then(networkResponse => {
        if (!networkResponse || networkResponse.status !== 200) {
          return networkResponse;
        }
        const responseToCache = networkResponse.clone();
        caches.open(CACHE_NAME).then(cache =>
          cache.put(event.request, responseToCache)
        );
        return networkResponse;
      }).catch(() => {
        // Offline and not cached — return the main page as fallback
        return caches.match('index.html');
      });
    })
  );
});
