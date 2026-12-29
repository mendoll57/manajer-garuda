// pwa.js — registrasi service worker + update otomatis anti-nyangkut.
// V3.2.1: register SEGERA (bukan menunggu window load), worker yang
// sudah waiting langsung diaktifkan, updatefound -> SKIP_WAITING
// otomatis (tanpa menunggu klik toast), controllerchange reload
// sekali dengan penjaga sessionStorage anti-loop. Save tidak terpengaruh.
(function () {
  'use strict';
  if (!('serviceWorker' in navigator) || !location.protocol.startsWith('http')) return;
  var hadController = !!navigator.serviceWorker.controller;
  var reloaded = false;
  function reloadOnce() {
    if (reloaded) return;
    var now = Date.now(), last = 0;
    try {
      last = Number(sessionStorage.getItem('mg-sw-reload-at') || 0);
      // Anti-loop: reload update maksimal sekali per 15 detik. Bila
      // controller berganti lagi setelah itu (rilis berikutnya), reload
      // tetap boleh.
      if (now - last < 15000) return;
      sessionStorage.setItem('mg-sw-reload-at', String(now));
    } catch (e) { /* sessionStorage bisa diblokir; flag lokal cukup */ }
    reloaded = true;
    location.reload();
  }
  navigator.serviceWorker.addEventListener('controllerchange', function () {
    // Hanya reload bila halaman ini sebelumnya dikendalikan SW lama
    // (update), bukan instalasi pertama.
    if (hadController) reloadOnce();
  });
  navigator.serviceWorker.addEventListener('message', function (e) {
    if (e.data && e.data.type === 'SW_UPDATED' && hadController) reloadOnce();
  });
  function activate(worker) {
    if (worker) worker.postMessage({ type: 'SKIP_WAITING' });
  }
  function watch(reg) {
    if (reg.waiting && navigator.serviceWorker.controller) activate(reg.waiting);
    reg.addEventListener('updatefound', function () {
      var worker = reg.installing;
      if (!worker) return;
      worker.addEventListener('statechange', function () {
        if (worker.state === 'installed' && navigator.serviceWorker.controller) {
          // Update otomatis: aktifkan sekarang; controllerchange yang
          // memicu reload sekali. Toast hanya pemberitahuan.
          activate(worker);
          if (document.body) {
            var t = document.createElement('div');
            t.className = 'toast';
            t.textContent = 'Versi baru Manajer Garuda — memperbarui…';
            document.body.appendChild(t);
            setTimeout(function () { t.remove(); }, 6000);
          }
        }
      });
    });
  }
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' })
    .then(function (reg) {
      watch(reg);
      if (reg.update) reg.update().catch(function () {});
      // Cek update lagi saat tab kembali terlihat (PWA dibuka lagi).
      document.addEventListener('visibilitychange', function () {
        if (document.visibilityState === 'visible' && reg.update)
          reg.update().catch(function () {});
      });
    })
    .catch(function () { /* offline cache bersifat progressive enhancement */ });
})();
