// ============================================================================
// Service Worker — App 100% Offline + Caché Automática de Tiles de Mapa (OSM)
// ============================================================================

const APP_CACHE = "jd-travel-app-v1";
const TILE_CACHE = "jd-travel-tiles-v1";
const MAX_TILES = 700;

const APP_SHELL = [
  "./",
  "./index.html",
  "./jeddah.html",
  "./dubai.html",
  "./css/styles.css",
  "./js/data.js",
  "./js/app.js",
  "./vendor/leaflet/leaflet.css",
  "./vendor/leaflet/leaflet.js",
  "./manifest.json",
  "./icons/icon.svg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(APP_CACHE).then((cache) => cache.addAll(APP_SHELL))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k !== APP_CACHE && k !== TILE_CACHE)
          .map((k) => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);

  // 1. OpenStreetMap map tiles: Cache-First (saves mobile data & works offline!)
  if (url.hostname.endsWith("tile.openstreetmap.org")) {
    event.respondWith(
      caches.open(TILE_CACHE).then(async (cache) => {
        const cached = await cache.match(req);
        if (cached) return cached;

        try {
          const networkRes = await fetch(req);
          if (networkRes && (networkRes.ok || networkRes.type === "opaque")) {
            cache.put(req, networkRes.clone());
            trimTileCache(cache);
          }
          return networkRes;
        } catch {
          // Offline and tile not cached: return transparent 1x1 PNG so map stays clean
          return new Response(
            Uint8Array.from([
              137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13, 73, 72, 68, 82, 0, 0,
              0, 1, 0, 0, 0, 1, 8, 6, 0, 0, 0, 31, 21, 196, 137, 0, 0, 0, 10, 73,
              68, 65, 84, 120, 156, 99, 0, 1, 0, 0, 5, 0, 1, 13, 10, 45, 180, 0,
              0, 0, 0, 73, 69, 78, 68, 174, 66, 96, 130
            ]),
            { headers: { "Content-Type": "image/png" } }
          );
        }
      })
    );
    return;
  }

  // 2. App shell & local assets: Cache-First with background refresh when online
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.match(req, { ignoreSearch: true }).then((cached) => {
        const networkFetch = fetch(req)
          .then((res) => {
            if (res && res.ok) {
              caches.open(APP_CACHE).then((c) => c.put(req, res.clone()));
            }
            return res;
          })
          .catch(() => cached);

        return cached || networkFetch;
      })
    );
  }
});

async function trimTileCache(cache) {
  const keys = await cache.keys();
  if (keys.length > MAX_TILES) {
    const excess = keys.length - MAX_TILES;
    for (let i = 0; i < excess; i++) {
      await cache.delete(keys[i]);
    }
  }
}
