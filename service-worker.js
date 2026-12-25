const CACHE_NAME = "green-frames-v5";

const APP_FILES = [
  "./",
  "./index.html",
  "./styles.css",
  "./catalogue.js",
  "./script.js",
  "./assets/categories/fruit-trees.jpg",
  "./assets/categories/palm-trees.jpg",
  "./assets/categories/avenue-trees.jpg",
  "./assets/categories/flowering-plants.jpg",
  "./assets/categories/ground-covers.jpg",
  "./assets/categories/indoor-plants.jpg",
  "./assets/categories/water-plants.jpg",
  "./assets/categories/imported-plants.jpg",
  "./assets/categories/bamboo-trees.jpg",
  "./assets/categories/landscaping-foliage.jpg"
];

// Pre-cache the app shell so it remains available offline.
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(APP_FILES))
  );
  self.skipWaiting();
});

// Activate the new version and remove older Green Frames caches.
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys
          .filter(key => key.startsWith("green-frames-") && key !== CACHE_NAME)
          .map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

// Prefer the latest hosted files; use the cache when offline.
self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith((async () => {
    try {
      const freshRequest = new Request(request, { cache: "no-store" });
      const response = await fetch(freshRequest);

      if (response && response.ok) {
        const cache = await caches.open(CACHE_NAME);
        await cache.put(request, response.clone());
      }
      return response;
    } catch (error) {
      const cached = await caches.match(request);
      if (cached) return cached;

      if (request.mode === "navigate") {
        const appShell = await caches.match("./index.html");
        if (appShell) return appShell;
      }
      return Response.error();
    }
  })());
});
