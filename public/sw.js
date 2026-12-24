const CACHE_NAME = 'movie-arena-pwa-v18-20261223';
const STATIC_ICONS = [
  '/manifest.json?v=5',
  '/movie_arena_icon.webp',
  '/movie_arena_192.png?v=5',
  '/movie_arena_512.png?v=5',
  '/movie_arena_maskable.png?v=5',
  '/apple-touch-icon.png?v=5',
  '/favicon-64.png?v=5'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) =>
        Promise.all(
          STATIC_ICONS.map((asset) =>
            cache.add(new Request(asset, { cache: 'reload' })).catch(() => null)
          )
        )
      )
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => {
        const hadOldCache = keys.some((key) => key !== CACHE_NAME && key.startsWith('movie-arena-pwa-'));
        return Promise.all(
          keys.map((key) => {
            if (key !== CACHE_NAME) {
              return caches.delete(key);
            }
            return Promise.resolve(false);
          })
        ).then(() => hadOldCache);
      })
      .then(async (hadOldCache) => {
        await self.clients.claim();
        if (hadOldCache) {
          const clients = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
          for (const client of clients) {
            try {
              client.postMessage({ type: 'SW_UPDATED', cacheVersion: CACHE_NAME });
            } catch {
              // Ignore disconnected client
            }
          }
        }
      })
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
  if (event.data && event.data.type === 'PURGE_CACHES') {
    event.waitUntil(
      caches.keys().then((keys) => Promise.all(keys.map((k) => caches.delete(k))))
    );
  }
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  if (req.cache === 'only-if-cached' && req.mode !== 'same-origin') return;

  let url;
  try {
    url = new URL(req.url);
  } catch {
    return;
  }

  if (url.origin !== self.location.origin) return;

  // Never intercept API calls, version checks, streams, Vite modules, or SW script itself
  if (
    url.pathname.startsWith('/api/') ||
    url.pathname === '/sw.js' ||
    url.pathname === '/version.json' ||
    url.pathname.startsWith('/@vite') ||
    url.pathname.startsWith('/src/') ||
    url.pathname.startsWith('/node_modules/') ||
    url.pathname.endsWith('.m3u8') ||
    url.pathname.endsWith('.ts')
  ) {
    return;
  }

  // Always pass browser navigation requests directly using original Request object (preserves mode:'navigate', credentials, and redirects)
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req).catch(async () => {
        const cachedShell = await caches.match('/') || await caches.match('/index.html');
        if (cachedShell) return cachedShell;
        return new Response(
          '<!doctype html><html><body style="margin:0;background:#07080d;color:#f4f4f5;font-family:system-ui,sans-serif;display:flex;align-items:center;justify-content:center;min-height:100vh;text-align:center;padding:24px;"><div><h2 style="color:#38bdf8;margin:0 0 8px">Movie Arena</h2><p style="color:#a1a1aa;font-size:14px;margin:0 0 16px">You appear to be offline. Reconnect to load live cinema & sports.</p><button onclick="location.reload()" style="background:#38bdf8;color:#082f49;border:none;padding:10px 20px;border-radius:10px;font-weight:700;cursor:pointer;">Retry Connection</button></div></body></html>',
          {
            status: 200,
            headers: { 'Content-Type': 'text/html; charset=utf-8' }
          }
        );
      })
    );
    return;
  }

  // Always fetch fresh manifest.json so PWA identity updates immediately
  if (url.pathname === '/manifest.json') {
    event.respondWith(
      fetch(req, { cache: 'no-store' }).catch(async () => {
        const cached = await caches.match('/manifest.json', { ignoreSearch: true });
        return cached || Response.error();
      })
    );
    return;
  }

  // Cache static icon/image/font assets network-first; let hashed JS/CSS chunks hit network directly
  const isCacheableAsset =
    STATIC_ICONS.some((icon) => url.pathname + url.search === icon || url.pathname === icon.split('?')[0]) ||
    /\.(png|jpg|jpeg|webp|svg|ico|woff2?)$/i.test(url.pathname);

  if (!isCacheableAsset) {
    return;
  }

  event.respondWith(
    fetch(req)
      .then((networkResponse) => {
        if (networkResponse && networkResponse.status === 200 && networkResponse.type === 'basic') {
          const responseToCache = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(req, responseToCache);
          });
        }
        return networkResponse;
      })
      .catch(async () => {
        const cachedResponse = await caches.match(req);
        return cachedResponse || Response.error();
      })
  );
});
