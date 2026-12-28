// storage.js — lapisan penyimpanan save Manajer Garuda (V2.4.2).
//
// Masalah lama: save utuh (2–3,5 MB) ditulis ke localStorage yang
// kuotanya ~5 MB per origin, sehingga slot kedua / save Liga 4 memicu
// QuotaExceededError dan toast "Penyimpanan gagal" di tiap klik.
//
// Solusi: IndexedDB sebagai penyimpanan utama (kuota jauh lebih besar),
// 3 slot tetap, format isi slot tetap string JSON yang sama seperti
// sebelumnya. Save lama di localStorage dimigrasi otomatis saat init
// (diverifikasi dulu, baru key lama dibersihkan). localStorage hanya
// fallback bila IndexedDB tidak tersedia/gagal dibuka.
//
// Selain itu state dirampingkan saat disimpan: atribut pemain (38 kunci
// katalog) dan skill staff (22 kunci) disimpan sebagai array nilai
// sesuai urutan katalog, bukan objek berulang. Saat dimuat, array
// dikembangkan lagi menjadi objek persis seperti semula. Save lama
// format objek tetap terbaca; ekspor JSON tetap format penuh.
(function () {
  'use strict';
  var MG = (typeof window !== 'undefined' ? window : globalThis).MG =
    (typeof window !== 'undefined' ? window : globalThis).MG || {};

  var SLOT_KEYS = {
    1: 'manajer-garuda-save-v1',
    2: 'manajer-garuda-save-slot2',
    3: 'manajer-garuda-save-slot3'
  };
  MG.SAVE_SLOT_KEYS = SLOT_KEYS;

  function attrKeys() {
    var groups = MG.PLAYER_ATTRIBUTE_GROUPS || {}, keys = [];
    Object.keys(groups).forEach(function (g) { keys = keys.concat(groups[g]); });
    return keys;
  }
  function skillKeys() { return (MG.STAFF_SKILL_CATALOG || []).slice(); }

  function isPlainObject(v) { return !!v && typeof v === 'object' && !Array.isArray(v); }
  function keysSubset(obj, catalog) {
    return Object.keys(obj).every(function (k) { return catalog.indexOf(k) >= 0; });
  }

  // Objek -> array nilai urutan katalog (null = tidak ada). Kunci di luar
  // katalog membuat objek dibiarkan apa adanya (tidak ada data hilang).
  function compactMap(obj, catalog) {
    if (!isPlainObject(obj) || !catalog.length || !keysSubset(obj, catalog)) return obj;
    return catalog.map(function (k) { return obj[k] == null ? null : obj[k]; });
  }
  function expandMap(arr, catalog) {
    if (!Array.isArray(arr) || !catalog.length) return arr;
    var obj = {};
    arr.forEach(function (v, i) { if (v != null && catalog[i]) obj[catalog[i]] = v; });
    return obj;
  }

  function walk(node, fn, depth) {
    if (!node || typeof node !== 'object' || depth > 8) return;
    fn(node);
    if (Array.isArray(node)) node.forEach(function (v) { walk(v, fn, depth + 1); });
    else Object.keys(node).forEach(function (k) { walk(node[k], fn, depth + 1); });
  }

  // Salinan state yang dirampingkan untuk disimpan (state aktif tidak diubah).
  MG.compactStateForSave = function (state) {
    if (!state || typeof state !== 'object') return state;
    var clone = JSON.parse(JSON.stringify(state));
    var ak = attrKeys(), sk = skillKeys();
    walk(clone, function (node) {
      if (isPlainObject(node.attributes)) node.attributes = compactMap(node.attributes, ak);
      if (isPlainObject(node.skills)) node.skills = compactMap(node.skills, sk);
    }, 0);
    return clone;
  };

  // Kebalikan compactStateForSave; aman untuk save lama format objek.
  MG.expandStateFromSave = function (data) {
    if (!data || typeof data !== 'object') return data;
    var ak = attrKeys(), sk = skillKeys();
    walk(data, function (node) {
      if (Array.isArray(node.attributes)) node.attributes = expandMap(node.attributes, ak);
      if (Array.isArray(node.skills)) node.skills = expandMap(node.skills, sk);
    }, 0);
    return data;
  };

  function slotMeta(slot, raw) {
    if (!raw) return { slot: slot, empty: true };
    try {
      var d = JSON.parse(raw);
      return { slot: slot, empty: false, manager: d.manager, clubId: d.userClubId,
               season: d.season, sacked: !!d.sacked };
    } catch (e) { return { slot: slot, empty: false, corrupted: true }; }
  }
  MG.saveSlotMeta = slotMeta;

  // Pabrik store agar bisa diuji di Node dengan mock IndexedDB/localStorage.
  MG.createSaveStore = function (env) {
    env = env || {};
    var idb = env.indexedDB || null;
    var ls = env.localStorage || null;
    var dbName = env.dbName || 'manajer-garuda';
    var storeName = env.storeName || 'saves';
    var db = null;
    var backend = 'localstorage';

    function lsGet(slot) { try { return ls ? ls.getItem(SLOT_KEYS[slot]) : null; } catch (e) { return null; } }
    function lsSet(slot, raw) { if (!ls) throw new Error('localStorage tidak tersedia'); ls.setItem(SLOT_KEYS[slot], raw); }
    function lsRemove(slot) { try { if (ls) ls.removeItem(SLOT_KEYS[slot]); } catch (e) {} }

    function reqPromise(req) {
      return new Promise(function (resolve, reject) {
        req.onsuccess = function () { resolve(req.result); };
        req.onerror = function () { reject(req.error || new Error('IndexedDB error')); };
      });
    }
    function txDone(tx) {
      return new Promise(function (resolve, reject) {
        tx.oncomplete = function () { resolve(); };
        tx.onerror = function () { reject(tx.error || new Error('IndexedDB tx error')); };
        tx.onabort = function () { reject(tx.error || new Error('IndexedDB tx abort')); };
      });
    }
    function idbGet(slot) {
      var tx = db.transaction(storeName, 'readonly');
      return reqPromise(tx.objectStore(storeName).get(String(slot))).then(function (rec) {
        return rec ? rec.raw : null;
      });
    }
    function idbPut(slot, raw) {
      var tx = db.transaction(storeName, 'readwrite');
      var req = tx.objectStore(storeName).put({ slot: String(slot), raw: raw, savedAt: Date.now() });
      return Promise.race([txDone(tx), reqPromise(req).then(function () { return txDone(tx); })]);
    }
    function idbDelete(slot) {
      var tx = db.transaction(storeName, 'readwrite');
      var req = tx.objectStore(storeName).delete(String(slot));
      return Promise.race([txDone(tx), reqPromise(req).then(function () { return txDone(tx); })]);
    }
    function openDb() {
      return new Promise(function (resolve, reject) {
        var req;
        try { req = idb.open(dbName, 1); } catch (e) { reject(e); return; }
        req.onupgradeneeded = function () {
          var d = req.result;
          if (!d.objectStoreNames.contains(storeName)) d.createObjectStore(storeName, { keyPath: 'slot' });
        };
        req.onsuccess = function () { resolve(req.result); };
        req.onerror = function () { reject(req.error || new Error('IndexedDB open error')); };
        req.onblocked = function () { reject(new Error('IndexedDB blocked')); };
      });
    }

    // Migrasi localStorage -> IndexedDB. Key lama hanya dihapus setelah
    // salinan di IndexedDB terverifikasi sama persis.
    function migrateSlot(slot) {
      var lsRaw = lsGet(slot);
      return idbGet(slot).then(function (idbRaw) {
        if (idbRaw) {
          if (lsRaw) lsRemove(slot); // sudah termigrasi sebelumnya; IDB sumber kebenaran
          return false;
        }
        if (!lsRaw) return false;
        return idbPut(slot, lsRaw)
          .then(function () { return idbGet(slot); })
          .then(function (verify) {
            if (verify === lsRaw) { lsRemove(slot); return true; }
            return false; // verifikasi gagal: key lama dipertahankan
          })
          .catch(function () { return false; });
      });
    }

    return {
      backend: function () { return backend; },
      init: function () {
        if (!idb) { backend = 'localstorage'; return Promise.resolve({ backend: backend, migrated: [] }); }
        return openDb().then(function (opened) {
          db = opened; backend = 'indexeddb';
          var migrated = [];
          var chain = Promise.resolve();
          [1, 2, 3].forEach(function (slot) {
            chain = chain.then(function () {
              return migrateSlot(slot).then(function (did) { if (did) migrated.push(slot); });
            });
          });
          return chain.then(function () { return { backend: backend, migrated: migrated }; });
        }).catch(function () {
          db = null; backend = 'localstorage';
          return { backend: backend, migrated: [] };
        });
      },
      loadRaw: function (slot) {
        if (backend !== 'indexeddb' || !db) return Promise.resolve(lsGet(slot));
        return idbGet(slot).then(function (raw) {
          return raw != null ? raw : lsGet(slot); // jaring pengaman migrasi gagal
        }).catch(function () { return lsGet(slot); });
      },
      saveRaw: function (slot, raw) {
        if (backend !== 'indexeddb' || !db) {
          return Promise.resolve().then(function () { lsSet(slot, raw); });
        }
        return idbPut(slot, raw).catch(function (err) {
          // IndexedDB gagal di tengah jalan: coba localStorage, dan hanya
          // lempar error bila keduanya gagal.
          try { lsSet(slot, raw); } catch (e) { throw err; }
        });
      },
      remove: function (slot) {
        lsRemove(slot);
        if (backend !== 'indexeddb' || !db) return Promise.resolve();
        return idbDelete(slot).catch(function () {});
      },
      list: function () {
        var self = this;
        return Promise.all([1, 2, 3].map(function (slot) {
          return self.loadRaw(slot).then(function (raw) { return slotMeta(slot, raw); });
        }));
      }
    };
  };
})();
