/**
 * PARSA Refreshments — Progressive Web App Service Worker
 * Safely precaches local same-origin shell assets and keeps Firebase/Auth/ImgBB network-native.
 */

const CACHE_NAME = "parsa-pwa-v12";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./menu.html",
  "./catering.html",
  "./cart.html",
  "./thank-you.html",
  "./order-status.html",
  "./product.html",
  "./contact.html",
  "./profile.html",
  "./blogs/index.html",
  "./blogs/post.html",
  "./blogs/blog-makhan-jalebi.html",
  "./blogs/blog-crispy-samosas.html",
  "./blogs/blog-rainy-day-pakoray.html",
  "./areas/jinnah-garden.html",
  "./areas/soan-garden.html",
  "./areas/pwd.html",
  "./areas/naval-anchorage.html",
  "./areas/gulberg-green.html",
  "./css/app.css",
  "./js/firebase-config.js",
  "./js/store.js",
  "./js/ui.js",
  "./js/catalog-page.js",
  "./site.webmanifest",
  "./assets/icons/android-chrome-192x192.png",
  "./assets/icons/android-chrome-512x512.png",
  "./assets/images/brand/parsa-logo.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await Promise.allSettled(
        CORE_ASSETS.map(async (assetUrl) => {
          try {
            const req = new Request(assetUrl, { cache: "reload" });
            const res = await fetch(req);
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

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((res) => {
          if (res && res.ok && res.type === "basic") {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return res;
        })
        .catch(async () => {
          const cached = await caches.match(request, { ignoreSearch: true });
          return cached || (await caches.match("./index.html"));
        })
    );
    return;
  }

  event.respondWith(
    fetch(request)
      .then((res) => {
        if (res && res.ok && res.type === "basic") {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        }
        return res;
      })
      .catch(() => caches.match(request, { ignoreSearch: true }))
  );
});
