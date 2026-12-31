/**
 * PARSA Refreshments — Progressive Web App Service Worker
 * Safely precaches local same-origin shell assets and keeps Firebase/Auth/ImgBB network-native.
 */

const CACHE_NAME = "parsa-pwa-v13";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./menu.html",
  "./product.html",
  "./cart.html",
  "./css/app.css",
  "./js/firebase-config.js",
  "./js/store.js",
  "./js/ui.js",
  "./assets/images/brand/parsa-logo.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await Promise.allSettled(
        CORE_ASSETS.map(async (assetUrl) => {
          try {
            const res = await fetch(assetUrl);
            if (res && res.ok && res.type === "basic") {
              await cache.put(assetUrl, res.clone());
            }
          } catch (_) {
            // Skip transient errors cleanly so install always succeeds
          }
        })
      );
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key.startsWith("parsa-pwa-") && key !== CACHE_NAME)
          .map((oldKey) => caches.delete(oldKey))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  let url;
  try {
    url = new URL(request.url);
  } catch (_) {
    return;
  }

  // Never intercept cross-origin APIs (Firebase, Google Auth, ImgBB, Analytics) or /__/ auth handlers
  if (url.origin !== self.location.origin || url.pathname.startsWith("/__/")) {
    return;
  }

  // HTML navigations: network-first with fast 2.5s timeout fallback to cache (never hang 30s!)
  if (request.mode === "navigate") {
    event.respondWith(
      (async () => {
        const cached = await caches.match(request, { ignoreSearch: true });
        try {
          const networkPromise = fetch(request).then((res) => {
            if (res && res.ok && res.type === "basic") {
              const copy = res.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
            }
            return res;
          });
          if (!cached) return await networkPromise;
          const timeoutPromise = new Promise((_, reject) =>
            setTimeout(() => reject(new Error("nav_timeout")), 2500)
          );
          return await Promise.race([networkPromise, timeoutPromise]);
        } catch (_) {
          return cached || (await caches.match("./index.html"));
        }
      })()
    );
    return;
  }

  // Static same-origin assets (CSS, JS, images): stale-while-revalidate (instant from cache!)
  event.respondWith(
    (async () => {
      const cached = await caches.match(request, { ignoreSearch: false }) ||
                     await caches.match(request, { ignoreSearch: true });
      const fetchPromise = fetch(request)
        .then((res) => {
          if (res && res.ok && res.type === "basic") {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return res;
        })
        .catch(() => null);
      if (cached) return cached;
      return (await fetchPromise) || Response.error();
    })()
  );
});
