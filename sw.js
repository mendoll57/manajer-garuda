// sw.js — service worker Manajer Garuda: cache offline app shell + update flow.
// Naikkan versi CACHE setiap rilis agar pengguna mendapat toast pembaruan.
var CACHE = 'manajer-garuda-v3-4';
var ASSETS = [
  '.', 'index.html', 'manifest.webmanifest', 'icon.svg', 'css/style.css',
  'js/utils.js', 'js/data-clubs.js', 'js/data-expansion.js',
  'js/data-indonesia-tiers.js', 'js/data-real.js', 'js/icons.js',
  'js/data-world.js', 'js/generate.js', 'js/engine.js', 'js/state.js', 'js/crud.js',
  'js/world.js', 'js/live.js', 'js/manager.js', 'js/ui.js', 'js/pwa.js'
];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(ASSETS); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys()
      .then(function (keys) {
        return Promise.all(keys.filter(function (k) { return k !== CACHE; })
          .map(function (k) { return caches.delete(k); }));
      })
      .then(function () { return self.clients.claim(); })
  );
});
self.addEventListener('message', function (e) {
  if (e.data === 'SKIP_WAITING') self.skipWaiting();
});
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then(function (cached) {
      var network = fetch(e.request).then(function (res) {
        if (res.ok && new URL(e.request.url).origin === self.location.origin) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
        }
        return res;
      }).catch(function () { return cached; });
      // Cache-first untuk app shell (instan + offline), refresh di latar.
      return cached || network;
    })
  );
});
