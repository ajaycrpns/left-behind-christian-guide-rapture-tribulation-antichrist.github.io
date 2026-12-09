/*
 * Offline-First Service Worker for KJV Prophecy Tracker & 66-Book Bible
 * Pre-caches the application shell so all 8 study modes work offline after
 * initial load; the full 31,102-verse KJV dataset (kjv-verses.json) is
 * cached the first time Bible Mode fetches it, or on demand via the
 * CACHE_ALL_OFFLINE message from the 📲 Offline Ready button.
 *
 * Updates are message-driven: this worker waits in the `waiting` state
 * until the page sends { type: "SKIP_WAITING" } (user clicked the
 * "New version available" toast), so a running page is never swapped
 * out from under the reader mid-study.
 *
 * Bump CACHE_NAME whenever the shell assets change (index.html, styles,
 * scripts, icons) so old caches are purged on activate.
 */
const CACHE_NAME = "kjv-prophecy-tracker-v7";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./manifest.json",
  "./icon.svg",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-maskable-512.png",
  "./apple-touch-icon.png",
  "./scripts/01-tracker-core.js",
  "./scripts/02-pack.js",
  "./scripts/03-pack.js",
  "./scripts/04-pack.js",
  "./scripts/05-pack.js",
  "./scripts/06-pack.js",
  "./scripts/07-pack.js",
  "./scripts/08-pack.js",
  "./scripts/09-pack.js",
  "./scripts/10-pack.js",
  "./scripts/11-app.js",
  "./scripts/12-features.js"
];
/* Fetched lazily by Bible Mode; also cached on explicit request. */
const VERSE_ASSET = "./kjv-verses.json?v=31102-conc";

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async cache => {
      for (const asset of CORE_ASSETS) {
        try {
          await cache.add(asset);
        } catch (_) {
          // Continue installing even if an optional asset fails
        }
      }
      // No skipWaiting() here: activation waits for the page's
      // SKIP_WAITING message so updates are user-initiated.
    })
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key => key !== CACHE_NAME)
          .map(oldKey => caches.delete(oldKey))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // For kjv-verses.json: cache-first (it is large and immutable between
  // data releases); fetch and cache on first use when absent.
  if (url.pathname.endsWith("/kjv-verses.json") || url.pathname === "kjv-verses.json") {
    event.respondWith(
      caches.open(CACHE_NAME).then(async cache => {
        const cached =
          (await cache.match(req)) ||
          (await cache.match(VERSE_ASSET)) ||
          (await cache.match("./kjv-verses.json"));
        if (cached) {
          return cached;
        }
        const netRes = await fetch(req);
        if (netRes && netRes.ok) {
          cache.put(req, netRes.clone());
        }
        return netRes;
      })
    );
    return;
  }

  // For HTML navigation & app shell: stale-while-revalidate — return the
  // cached copy immediately and update the cache in the background, so
  // readers get instant loads and still pick up new deploys.
  event.respondWith(
    caches.open(CACHE_NAME).then(async cache => {
      // Share-target navigations arrive as `./?text=…`: match ignoring the
      // query so they hit the precached shell, and never cache query-string
      // responses or each unique share would duplicate the shell entry.
      const isNavigate = req.mode === "navigate";
      const cached = (await cache.match(req)) ||
        (isNavigate ? await cache.match(req, { ignoreSearch: true }) : null);
      const fetchPromise = fetch(req)
        .then(netRes => {
          if (netRes && netRes.ok && !url.search) {
            cache.put(req, netRes.clone());
          }
          return netRes;
        })
        .catch(() => null);

      if (cached) {
        // Update in background while returning cached copy immediately
        event.waitUntil(fetchPromise);
        return cached;
      }

      const netRes = await fetchPromise;
      if (netRes) return netRes;

      if (req.mode === "navigate") {
        const fallbackHtml = (await cache.match("./index.html")) || (await cache.match("./"));
        if (fallbackHtml) return fallbackHtml;
      }
      return new Response("Offline — resource not cached", {
        status: 503,
        headers: { "Content-Type": "text/plain; charset=utf-8" }
      });
    })
  );
});

self.addEventListener("message", event => {
  const data = event.data || {};

  // The page asked which shell is live (Web Share Target boot uses this
  // when opening a shared reference while offline).
  if (data.type === "CACHE_INFO") {
    if (event.source && typeof event.source.postMessage === "function") {
      event.source.postMessage({ type: "CACHE_INFO", cache: CACHE_NAME });
    }
    return;
  }

  // The page asked the waiting worker to take over (update toast clicked).
  if (data.type === "SKIP_WAITING") {
    self.skipWaiting();
    return;
  }

  // Cache the shell plus the full KJV dataset for offline study.
  if (data.type === "CACHE_ALL_OFFLINE") {
    event.waitUntil(
      caches.open(CACHE_NAME).then(async cache => {
        for (const asset of [...CORE_ASSETS, VERSE_ASSET]) {
          const existing = await cache.match(asset);
          if (!existing) {
            try {
              await cache.add(asset);
            } catch (_) {}
          }
        }
        if (event.source && typeof event.source.postMessage === "function") {
          event.source.postMessage({ type: "OFFLINE_CACHE_READY", cacheName: CACHE_NAME });
        }
      })
    );
  }
});
