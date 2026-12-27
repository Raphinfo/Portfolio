const CACHE_NAME = 'ordibench-studio-v1';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon.svg',
  './icon-192.png',
  './icon-512.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_ASSETS))
      .catch(() => {})
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  const data = event.data;
  if (!data) return;

  // Apply waiting update cleanly when the user clicks "Mettre à jour maintenant"
  if (data.type === 'SKIP_WAITING') {
    self.skipWaiting();
    return;
  }

  // On-demand full offline precaching triggered by InstallAppPlugin
  if (data.type === 'PRECACHE_ALL') {
    const urls = Array.isArray(data.urls) ? data.urls : CORE_ASSETS;
    const replyPort = event.ports && event.ports[0];

    event.waitUntil(
      caches
        .open(CACHE_NAME)
        .then(async (cache) => {
          let cachedCount = 0;
          for (const url of urls) {
            try {
              const res = await fetch(url, { cache: 'reload' });
              if (res.ok) {
                await cache.put(url, res.clone());
                cachedCount += 1;
              }
            } catch {
              // Skip unreachable URLs without failing entire precache
            }
          }
          if (replyPort) {
            replyPort.postMessage({ ok: true, cachedCount, total: urls.length });
          }
        })
        .catch(() => {
          if (replyPort) {
            replyPort.postMessage({ ok: false, cachedCount: 0, total: urls.length });
          }
        })
    );
  }
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Network-first for API endpoints (live FX / market check)
  if (url.pathname.startsWith('/api/')) {
    event.respondWith(
      fetch(req).catch(() =>
        new Response(JSON.stringify({ ok: false, offline: true }), {
          status: 503,
          headers: { 'Content-Type': 'application/json' },
        })
      )
    );
    return;
  }

  // Cache-first with background update for compiled assets, images & icons
  const isStaticAsset =
    url.pathname.includes('/assets/') ||
    url.pathname.includes('/parts/') ||
    url.pathname.endsWith('.svg') ||
    url.pathname.endsWith('.jpg') ||
    url.pathname.endsWith('.png') ||
    url.pathname.endsWith('.webmanifest');

  if (isStaticAsset) {
    event.respondWith(
      caches.match(req).then((cached) => {
        const networkFetch = fetch(req)
          .then((res) => {
            if (res.ok) {
              const copy = res.clone();
              caches.open(CACHE_NAME).then((c) => c.put(req, copy));
            }
            return res;
          })
          .catch(() => cached);
        return cached || networkFetch;
      })
    );
    return;
  }

  // Network-first with offline cache fallback for navigation & JS chunks
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req).then((c) => c || caches.match('./index.html')))
  );
});
