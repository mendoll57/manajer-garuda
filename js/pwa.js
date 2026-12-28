// pwa.js — registrasi service worker + toast pembaruan (progressive enhancement).
(function () {
  'use strict';
  if (!('serviceWorker' in navigator) || !location.protocol.startsWith('http')) return;
  var hadController = !!navigator.serviceWorker.controller;
  var reloaded = false;
  navigator.serviceWorker.addEventListener('controllerchange', function () {
    if (reloaded || !hadController) return; reloaded = true;
    // SW baru mengambil alih (skipWaiting+claim): muat ulang sekali agar UI
    // tidak nyangkut di versi lama. Save di localStorage tidak terpengaruh.
    location.reload();
  });
  window.addEventListener('load', function () {
    navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(function (reg) {
      if (reg.update) reg.update().catch(function () {});
      reg.addEventListener('updatefound', function () {
        var worker = reg.installing;
        if (!worker) return;
        worker.addEventListener('statechange', function () {
          if (worker.state === 'installed' && navigator.serviceWorker.controller) {
            var t = document.createElement('div');
            t.className = 'toast';
            t.innerHTML = 'Versi baru Manajer Garuda tersedia. ' +
              '<button class="btn small" style="width:auto;margin-left:8px">Perbarui</button>';
            document.body.appendChild(t);
            t.querySelector('button').addEventListener('click', function () {
              worker.postMessage('SKIP_WAITING');
              location.reload();
            });
            setTimeout(function () { t.remove(); }, 12000);
          }
        });
      });
    }).catch(function () { /* offline cache bersifat progressive enhancement */ });
  });
})();
