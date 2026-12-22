// LiftLab service worker: caches the app so it opens and logs offline.
// Bump VERSION on every release so phones pick up the new files in one go.
const VERSION = "liftlab-2026-12-22c";
const SHELL = [
  "./",
  "index.html",
  "app.js",
  "coach.js",
  "evidence.json",
  "manifest.webmanifest",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/maskable-512.png",
  "fonts/fonts.css",
  "fonts/barlow-400-latin.woff2",
  "fonts/barlow-400-latin-ext.woff2",
  "fonts/barlow-500-latin.woff2",
  "fonts/barlow-500-latin-ext.woff2",
  "fonts/barlow-600-latin.woff2",
  "fonts/barlow-600-latin-ext.woff2",
  "fonts/barlow-condensed-600-latin.woff2",
  "fonts/barlow-condensed-600-latin-ext.woff2",
  "fonts/barlow-condensed-700-latin.woff2",
  "fonts/barlow-condensed-700-latin-ext.woff2",
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches
      .open(VERSION)
      .then((c) =>
        c.addAll(SHELL.map((u) => new Request(u, { cache: "reload" }))),
      )
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((k) => k !== VERSION).map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  // Only the app's own files. The coach's API calls (LM Studio, Anthropic) always go straight to the network.
  if (url.origin !== self.location.origin) return;
  if (req.mode === "navigate") {
    e.respondWith(
      caches
        .match("index.html", { cacheName: VERSION })
        .then((r) => r || fetch(req)),
    );
    return;
  }
  e.respondWith(
    caches
      .match(req, { cacheName: VERSION, ignoreSearch: true })
      .then((r) => r || fetch(req)),
  );
});
