// sw.js — service worker Manajer Garuda: update PWA anti-nyangkut.
// V3.2.1 akar masalah returning user tetap versi lama:
// 1) precache lama memakai cache.addAll() atomik + HTTP cache, sehingga
//    satu aset gagal/stale bisa menggagalkan install atau meracuni cache
//    baru dengan file lama; sekarang tiap aset di-fetch cache:'reload'
//    satu-satu dan skipWaiting tetap jalan walau sebagian gagal.
// 2) fetch lama cache-first + ignoreSearch untuk JS/CSS, sehingga index
//    baru (?v=baru) dipasangkan dengan JS lama dari cache; sekarang app
//    shell network-first dan query versi dicocokkan persis.
// 3) precache sekarang memuat SEMUA script index (termasuk data-fifa dan
//    data-league-rules) dengan query versi yang sama persis.
// Naikkan VERSION + CACHE setiap rilis.
var VERSION = '20261230-52';
var CACHE = 'manajer-garuda-v3-49';
var SHELL = [
  'index.html', 'manifest.webmanifest', 'icon.svg', 'css/style.css',
  'js/utils.js', 'js/i18n.js', 'js/data-clubs.js', 'js/data-expansion.js',
  'js/data-indonesia-tiers.js', 'js/data-real.js', 'js/icons.js',
  'js/data-world.js', 'js/data-lower.js', 'js/data-southamerica.js',
  'js/data-liga4.js', 'js/generate.js', 'js/engine.js', 'js/state.js',
  'js/crud.js', 'js/world.js', 'js/live.js', 'js/avatar-openpeeps.js', 'js/manager.js',
  'js/commercial.js', 'js/academy.js', 'js/transfer.js',
  'js/data-fifa.js', 'js/data-league-rules.js', 'js/national.js',
  'js/media.js', 'js/continental.js', 'js/storage.js', 'js/feedback.js',
  'js/ui.js', 'js/pwa.js'
];
var FLAGS = [
  'assets/flags/id.png', 'assets/flags/my.png', 'assets/flags/th.png', 'assets/flags/vn.png', 'assets/flags/sg.png', 'assets/flags/ph.png', 'assets/flags/jp.png', 'assets/flags/kr.png', 'assets/flags/sa.png', 'assets/flags/au.png', 'assets/flags/en.png', 'assets/flags/es.png', 'assets/flags/it.png', 'assets/flags/de.png', 'assets/flags/fr.png', 'assets/flags/nl.png', 'assets/flags/pt.png', 'assets/flags/be.png', 'assets/flags/br.png', 'assets/flags/ar.png', 'assets/flags/uy.png', 'assets/flags/cl.png', 'assets/flags/co.png', 'assets/flags/us.png'
];
var ASSETS = SHELL.map(function (p) {
  return p === 'index.html' || p === 'manifest.webmanifest' || p === 'icon.svg'
    ? p : p + '?v=' + VERSION;
}).concat(FLAGS);

function precache() {
  return caches.open(CACHE).then(function (cache) {
    return Promise.all(ASSETS.map(function (url) {
      // cache:'reload' melewati HTTP cache GitHub Pages (max-age) agar
      // cache versi baru tidak terisi file versi lama.
      return fetch(new Request(url, { cache: 'reload' }))
        .then(function (res) {
          if (!res.ok) throw new Error(url + ' ' + res.status);
          return cache.put(url, res);
        })
        .catch(function () { /* satu aset gagal tidak memblokir update */ });
    }));
  });
}

self.addEventListener('install', function (e) {
  // skipWaiting SELALU, walau precache sebagian gagal: SW baru harus
  // mengambil alih, aset yang kurang diambil network-first saat fetch.
  e.waitUntil(precache().catch(function () {}).then(function () {
    return self.skipWaiting();
  }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys()
      .then(function (keys) {
        return Promise.all(keys.filter(function (k) { return k !== CACHE; })
          .map(function (k) { return caches.delete(k); }));
      })
      .then(function () { return self.clients.claim(); })
      .then(function () { return self.clients.matchAll({ type: 'window' }); })
      .then(function (clients) {
        clients.forEach(function (client) {
          client.postMessage({ type: 'SW_UPDATED', version: VERSION });
        });
      })
  );
});

self.addEventListener('message', function (e) {
  if (e.data === 'SKIP_WAITING' ||
      (e.data && e.data.type === 'SKIP_WAITING')) self.skipWaiting();
  if (e.data && e.data.type === 'GET_VERSION' && e.ports && e.ports[0])
    e.ports[0].postMessage({ type: 'SW_VERSION', version: VERSION });
});

function isShell(url, request) {
  return request.mode === 'navigate' ||
    /\/(index\.html)?$/.test(url.pathname) ||
    /\.(?:js|css|webmanifest)$/.test(url.pathname);
}

self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  var url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;
  if (isShell(url, e.request)) {
    // Network-first app shell: index + JS/CSS selalu seversi. Query
    // dicocokkan persis (tanpa ignoreSearch) agar ?v=baru tidak pernah
    // dilayani file ?v=lama. Offline -> cache versi ini.
    e.respondWith(
      fetch(new Request(e.request, { cache: 'no-store' })).then(function (res) {
        if (res.ok) {
          var copy = res.clone();
          var key = e.request.mode === 'navigate' ? 'index.html' : e.request;
          e.waitUntil(caches.open(CACHE).then(function (c) {
            return c.put(key, copy);
          }).catch(function () {}));
        }
        return res;
      }).catch(function () {
        return caches.match(
          e.request.mode === 'navigate' ? 'index.html' : e.request)
          .then(function (hit) {
            return hit || caches.match('index.html');
          });
      })
    );
    return;
  }
  // Aset lain (logo/bendera/data): cache-first + refresh latar.
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then(function (cached) {
      var network = fetch(e.request).then(function (res) {
        if (res.ok) {
          var copy = res.clone();
          e.waitUntil(caches.open(CACHE).then(function (c) {
            return c.put(e.request, copy);
          }).catch(function () {}));
        }
        return res;
      }).catch(function () { return cached; });
      return cached || network;
    })
  );
});
