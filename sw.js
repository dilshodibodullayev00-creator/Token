const CACHE_NAME = 'signal-skaner-v1';
const APP_SHELL = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)).catch(()=>{})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// App-shell (HTML/CSS/JS/icons): cache-first so the app opens instantly, even offline.
// Live API calls (dexscreener/gopluslabs/rugcheck/anthropic) always go to network —
// this tool's core function needs live data and is never meaningfully usable offline.
self.addEventListener('fetch', (event) => {
  const url = event.request.url;
  const isLiveApi = url.includes('dexscreener.com') ||
                     url.includes('gopluslabs.io') ||
                     url.includes('rugcheck.xyz') ||
                     url.includes('anthropic.com') ||
                     url.includes('pump.fun');
  if (isLiveApi || event.request.method !== 'GET') return;

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((resp) => {
        const copy = resp.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy)).catch(()=>{});
        return resp;
      }).catch(() => cached);
    })
  );
});
