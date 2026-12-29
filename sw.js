// sw.js — service worker Manajer Garuda: cache offline app shell + update flow.
// V2.3 fix stale UI: skipWaiting + clients.claim segera, network-first untuk
// index.html/navigasi (cache hanya fallback offline), cache-first untuk aset
// lain (logo/bendera/data pemain di-runtime-cache, tidak di-precache semua).
// Naikkan versi CACHE setiap rilis.
var CACHE = 'manajer-garuda-v3-42';
var ASSETS = [
  '.', 'index.html', 'manifest.webmanifest', 'icon.svg', 'css/style.css',
  'js/utils.js', 'js/i18n.js', 'js/data-clubs.js', 'js/data-expansion.js',
  'js/data-indonesia-tiers.js', 'js/data-real.js', 'js/icons.js',
  'js/data-world.js', 'js/data-lower.js', 'js/data-southamerica.js', 'js/data-liga4.js', 'js/generate.js', 'js/engine.js', 'js/state.js', 'js/crud.js',
  'js/world.js', 'js/live.js', 'js/manager.js', 'js/commercial.js', 'js/academy.js', 'js/transfer.js', 'js/national.js', 'js/media.js', 'js/continental.js', 'js/storage.js', 'js/feedback.js', 'js/ui.js', 'js/pwa.js',
  'assets/flags/id.png', 'assets/flags/my.png', 'assets/flags/th.png', 'assets/flags/vn.png', 'assets/flags/sg.png', 'assets/flags/ph.png', 'assets/flags/jp.png', 'assets/flags/kr.png', 'assets/flags/sa.png', 'assets/flags/au.png', 'assets/flags/en.png', 'assets/flags/es.png', 'assets/flags/it.png', 'assets/flags/de.png', 'assets/flags/fr.png', 'assets/flags/nl.png', 'assets/flags/pt.png', 'assets/flags/be.png', 'assets/flags/br.png', 'assets/flags/ar.png', 'assets/flags/uy.png', 'assets/flags/cl.png', 'assets/flags/co.png', 'assets/flags/us.png'
];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) { return c.addAll(ASSETS); })
      .then(function () { return self.skipWaiting(); })
  );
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
  var url = new URL(e.request.url);
  var isIndex = e.request.mode === 'navigate' ||
    url.pathname === '/' || /\/index\.html$/.test(url.pathname) ||
    /manajer-garuda\/?$/.test(url.pathname);
  if (isIndex) {
    // Network-first: pengguna lama langsung dapat UI terbaru; offline -> cache.
    e.respondWith(
      fetch(e.request).then(function (res) {
        if (res.ok && url.origin === self.location.origin) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put('index.html', copy); });
        }
        return res;
      }).catch(function () {
        return caches.match('index.html', { ignoreSearch: true });
      })
    );
    return;
  }
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then(function (cached) {
      var network = fetch(e.request).then(function (res) {
        if (res.ok && url.origin === self.location.origin) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
        }
        return res;
      }).catch(function () { return cached; });
      // Cache-first untuk aset (instan + offline), refresh di latar.
      return cached || network;
    })
  );
});
