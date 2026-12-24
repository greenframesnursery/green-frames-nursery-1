const CACHE_NAME = "green-frames-v2";

const APP_FILES = [
  "./",
  "./index.html",
  "./styles.css",
  "./catalogue.js",
  "./script.js"
];

// Install the updated app files
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(APP_FILES);
    })
  );

  self.skipWaiting();
});

// Activate new service worker and remove old caches
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => {
        return Promise.all(
          keys
            .filter(key =>
              key.startsWith("green-frames-") &&
              key !== CACHE_NAME
            )
            .map(key => caches.delete(key))
        );
      })
      .then(() => self.clients.claim())
  );
});

// Fetch latest website files
self.addEventListener("fetch", event => {
  const request = event.request;

  if (request.method !== "GET") return;

  const url = new URL(request.url);

  if (url.origin !== self.location.origin) return;

  event.respondWith(
    (async () => {
      try {
        const freshRequest = new Request(request, {
          cache: "no-store"
        });

        const response = await fetch(freshRequest);

        if (response && response.ok) {
          const cache = await caches.open(CACHE_NAME);
          await cache.put(request, response.clone());
        }

        return response;

      } catch (error) {

        const cached = await caches.match(request);

        if (cached) {
          return cached;
        }

        if (request.mode === "navigate") {
          const appShell = await caches.match("./index.html");

          if (appShell) {
            return appShell;
          }
        }

        return Response.error();
      }
    })()
  );
});
