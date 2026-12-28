'use strict';
// Tes V2.4.2: (1) tidak ada font-size <10px di CSS/JS/index (ambang
// dilonggarkan V2.6.3 atas permintaan user; kolom form tetap 16px),
// (2) lapisan storage IndexedDB + migrasi save lama dari localStorage,
// (3) kompaksi atribut/skill saat simpan + expand saat muat (roundtrip),
// (4) ukuran save sebelum/sesudah kompaksi.
// Jalankan: node tests/v242.js
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
require('../js/utils.js');
require('../js/data-clubs.js');
require('../js/data-expansion.js');
require('../js/data-indonesia-tiers.js');
require('../js/data-real.js');
require('../js/icons.js');
require('../js/data-world.js');
require('../js/data-lower.js');
require('../js/data-liga4.js');
require('../data/players/id-liga4.js');
require('../js/generate.js');
require('../js/engine.js');
require('../js/state.js');
require('../js/live.js');
require('../js/manager.js');
require('../js/crud.js');
require('../js/world.js');
require('../js/commercial.js');
require('../js/storage.js');

const MG = globalThis.MG;
const root = path.join(__dirname, '..');
let passed = 0;
const queue = [];
function test(name, fn) { queue.push([name, fn]); }

// ---------- 1. Guard font minimum (V2.6.3: lantai keterbacaan 10px) ----------
test('tidak ada font-size <10px di css/index/js (aturan V2.6.3)', () => {
  const files = ['css/style.css', 'index.html']
    .concat(fs.readdirSync(path.join(root, 'js')).filter(f => f.endsWith('.js')).map(f => 'js/' + f));
  const offenders = [];
  for (const f of files) {
    const src = fs.readFileSync(path.join(root, f), 'utf8');
    const patterns = [
      /font-size\s*:\s*(\d+(?:\.\d+)?)px/g,
      /--fs-[a-z]+\s*:\s*(\d+(?:\.\d+)?)px/g,
      /font-size="(\d+(?:\.\d+)?)"/g
    ];
    for (const re of patterns) {
      let m;
      while ((m = re.exec(src))) {
        if (parseFloat(m[1]) < 10) offenders.push(f + ': ' + m[0]);
      }
    }
  }
  assert.deepEqual(offenders, []);
});

// ---------- Mock localStorage + IndexedDB ----------
function mockLocalStorage(opts) {
  opts = opts || {};
  const map = new Map(Object.entries(opts.seed || {}));
  return {
    _map: map,
    getItem: k => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => {
      if (opts.failSet) { const e = new Error('quota'); e.name = 'QuotaExceededError'; throw e; }
      map.set(k, String(v));
    },
    removeItem: k => map.delete(k)
  };
}
function mockIndexedDB(opts) {
  opts = opts || {};
  const stores = new Map(Object.entries(opts.seed || {})); // slot -> record
  function makeReq(fn) {
    const r = {};
    queueMicrotask(() => {
      try { r.result = fn(); if (r.onsuccess) r.onsuccess(); }
      catch (e) { r.error = e; if (r.onerror) r.onerror(); }
    });
    return r;
  }
  const db = {
    objectStoreNames: { contains: () => true },
    createObjectStore: () => ({}),
    transaction: () => {
      const tx = {};
      tx.objectStore = () => ({
        get: k => makeReq(() => stores.get(k)),
        put: rec => makeReq(() => {
          if (opts.failPut) throw new Error('idb put gagal');
          stores.set(rec.slot, rec);
          queueMicrotask(() => tx.oncomplete && tx.oncomplete());
        }),
        delete: k => makeReq(() => {
          stores.delete(k);
          queueMicrotask(() => tx.oncomplete && tx.oncomplete());
        })
      });
      return tx;
    }
  };
  return {
    _stores: stores,
    open: () => {
      const r = { result: db };
      queueMicrotask(() => {
        if (opts.failOpen) { r.error = new Error('idb open gagal'); if (r.onerror) r.onerror(); return; }
        if (r.onsuccess) r.onsuccess();
      });
      return r;
    }
  };
}
const oldSave = JSON.stringify({ manager: 'Bos Lama', userClubId: 'persija', season: 2027, sacked: false });

// ---------- 2. Migrasi & fallback storage ----------
test('migrasi localStorage -> IndexedDB, key lama dibersihkan setelah verifikasi', async () => {
  const ls = mockLocalStorage({ seed: { 'manajer-garuda-save-v1': oldSave, 'manajer-garuda-save-slot3': oldSave } });
  const idb = mockIndexedDB();
  const store = MG.createSaveStore({ indexedDB: idb, localStorage: ls });
  const info = await store.init();
  assert.equal(info.backend, 'indexeddb');
  assert.deepEqual(info.migrated, [1, 3]);
  assert.equal(ls.getItem('manajer-garuda-save-v1'), null);
  assert.equal(ls.getItem('manajer-garuda-save-slot3'), null);
  assert.equal(await store.loadRaw(1), oldSave);
  const list = await store.list();
  assert.equal(list[0].manager, 'Bos Lama');
  assert.equal(list[0].clubId, 'persija');
  assert.equal(list[1].empty, true);
  assert.equal(list[2].season, 2027);
});

test('IndexedDB yang sudah terisi menang atas localStorage basi', async () => {
  const newer = JSON.stringify({ manager: 'Bos Baru', userClubId: 'persib', season: 2028 });
  const ls = mockLocalStorage({ seed: { 'manajer-garuda-save-v1': oldSave } });
  const idb = mockIndexedDB({ seed: { '1': { slot: '1', raw: newer } } });
  const store = MG.createSaveStore({ indexedDB: idb, localStorage: ls });
  await store.init();
  assert.equal(await store.loadRaw(1), newer);
  assert.equal(ls.getItem('manajer-garuda-save-v1'), null);
});

test('tanpa IndexedDB: fallback localStorage tetap save/load/list/hapus', async () => {
  const ls = mockLocalStorage();
  const store = MG.createSaveStore({ indexedDB: null, localStorage: ls });
  const info = await store.init();
  assert.equal(info.backend, 'localstorage');
  await store.saveRaw(2, oldSave);
  assert.equal(await store.loadRaw(2), oldSave);
  assert.equal((await store.list())[1].manager, 'Bos Lama');
  await store.remove(2);
  assert.equal(await store.loadRaw(2), null);
});

test('IndexedDB gagal dibuka: fallback localStorage, save lama tetap terbaca', async () => {
  const ls = mockLocalStorage({ seed: { 'manajer-garuda-save-v1': oldSave } });
  const store = MG.createSaveStore({ indexedDB: mockIndexedDB({ failOpen: true }), localStorage: ls });
  const info = await store.init();
  assert.equal(info.backend, 'localstorage');
  assert.equal(await store.loadRaw(1), oldSave);
});

test('put IndexedDB gagal -> jatuh ke localStorage; keduanya gagal -> reject', async () => {
  const ls = mockLocalStorage();
  const store = MG.createSaveStore({ indexedDB: mockIndexedDB({ failPut: true }), localStorage: ls });
  await store.init();
  await store.saveRaw(1, oldSave);
  assert.equal(ls.getItem('manajer-garuda-save-v1'), oldSave);

  const lsFail = mockLocalStorage({ failSet: true });
  const store2 = MG.createSaveStore({ indexedDB: mockIndexedDB({ failPut: true }), localStorage: lsFail });
  await store2.init();
  await assert.rejects(() => store2.saveRaw(1, oldSave));
});

// ---------- 3. Kompaksi roundtrip + ukuran ----------
for (const clubId of ['persija', 'idn-l4-ps-mojokerto-putra']) {
  test('kompaksi roundtrip + ukuran save ' + clubId, () => {
    const state = MG.newCareer({ manager: 'Bos', difficulty: 'normal', clubId, seed: 20261226 });
    const before = JSON.stringify(state).length;
    const compact = MG.compactStateForSave(state);
    const after = JSON.stringify(compact).length;
    console.log('    ukuran ' + clubId + ': ' + (before / 1048576).toFixed(2) + ' MB -> ' +
      (after / 1048576).toFixed(2) + ' MB (' + Math.round((1 - after / before) * 100) + '% lebih kecil)');
    assert.ok(after < before * 0.75, 'kompaksi harus memangkas >25%');
    // state aktif tidak ikut berubah
    const sampleBefore = state.clubs[clubId].squad[0];
    assert.equal(typeof sampleBefore.attributes, 'object');
    assert.ok(!Array.isArray(sampleBefore.attributes));
    // expand mengembalikan persis
    const restored = MG.expandStateFromSave(JSON.parse(JSON.stringify(compact)));
    assert.deepEqual(restored.clubs[clubId].squad[0].attributes, sampleBefore.attributes);
    assert.deepEqual(restored.staff.headcoach.skills, state.staff.headcoach.skills);
    assert.equal(restored.manager, state.manager);
    assert.equal(Object.keys(restored.clubs).length, Object.keys(state.clubs).length);
  });
}

test('save lama format objek tetap terbaca expand (kompatibel)', () => {
  const legacy = { manager: 'Bos', clubs: { x: { squad: [{ name: 'A', attributes: { finishing: 70, pace: 80 } }] } },
                   staff: { headcoach: { skills: { leadership: 55 } } } };
  const out = MG.expandStateFromSave(JSON.parse(JSON.stringify(legacy)));
  assert.deepEqual(out.clubs.x.squad[0].attributes, { finishing: 70, pace: 80 });
  assert.deepEqual(out.staff.headcoach.skills, { leadership: 55 });
});

test('atribut kunci non-katalog tidak dikompaksi (tidak ada data hilang)', () => {
  const state = { clubs: { x: { squad: [{ name: 'A', attributes: { finishing: 70, kunciAneh: 99 } }] } } };
  const compact = MG.compactStateForSave(state);
  assert.deepEqual(compact.clubs.x.squad[0].attributes, { finishing: 70, kunciAneh: 99 });
});

// ---------- 4. Slot komersial, tiket, merch ----------
test('slot komersial: 6 slot, negosiasi, termin, migrasi sponsor lama', () => {
  const st = MG.newCareer({ manager: 'Bos', clubId: 'idn-l4-ps-mojokerto-putra', seed: 777 });
  const com = MG.ensureCommercial(st);
  assert.equal(MG.COMMERCIAL_SLOTS.length, 6);
  assert.equal(MG.emptyCommercialSlots(st).length, 6);
  // Liga 4 tetap dapat penawaran kecil realistis, bukan nol/besar.
  const mainOffer = com.offers.main[0];
  assert.ok(mainOffer.baseValue > 100e6 && mainOffer.baseValue < 2e9, 'main Liga4: ' + mainOffer.baseValue);
  // Negosiasi di luar rentang ditolak, di dalam rentang diterima.
  assert.equal(MG.signCommercialOffer(st, 'main', mainOffer.id, mainOffer.baseValue * 2).ok, false);
  assert.equal(MG.signCommercialOffer(st, 'main', mainOffer.id, Math.round(mainOffer.baseValue * 1.1)).ok, true);
  assert.equal(st.sponsor.name, mainOffer.name, 'state.sponsor tersinkron');
  const total = MG.signAllCommercialSlots(st);
  assert.ok(total > mainOffer.baseValue, 'total slot > slot utama saja');
  assert.equal(MG.emptyCommercialSlots(st).length, 0);
  // Termin: mainkan sampai termin pertama cair.
  const before = st.balance;
  for (let i = 0; i < 12 && !st.seasonOver; i++) MG.playNextMatchday(st);
  assert.ok(st.financeLog.some(f => /Termin Sponsor Utama/.test(f.label)), 'termin sponsor cair');
  assert.ok(st.financeLog.some(f => /Termin hak siar/.test(f.label)), 'termin TV cair');
  // Migrasi save lama: sponsor aktif + tiket lama.
  const legacy = MG.newCareer({ manager: 'Bos', clubId: 'persija', seed: 778 });
  delete legacy.commercial; delete legacy.economyV242;
  legacy.sponsor = { name: 'Sponsor Lama', years: 2, perSeason: 5e9, bonus: 1e8, target: 'Finis 10 besar', paidThisSeason: 0, status: 'active' };
  legacy.ticketPrice = 75000;
  const migrated = MG.migrateSaveData(JSON.parse(JSON.stringify(legacy)));
  assert.equal(migrated.commercial.slots.main.name, 'Sponsor Lama');
  assert.equal(migrated.commercial.ticketPrices.liga, 75000);
  assert.ok(migrated.commercial.offers.sleeve.length > 0, 'slot lain dapat penawaran');
});

test('tiket per kompetisi, tiket musiman, strategi merch', () => {
  const st = MG.newCareer({ manager: 'Bos', clubId: 'persija', seed: 779 });
  MG.setTicketPrices(st, { liga: 60000, piala: 50000, kontinental: 90000 });
  assert.equal(MG.ticketPriceFor(st, 'liga'), 60000);
  assert.equal(MG.ticketPriceFor(st, 'piala'), 50000);
  assert.equal(MG.ticketPriceFor(st, 'asean'), 90000);
  const balBefore = st.balance;
  const sold = MG.sellSeasonTickets(st);
  assert.equal(sold.ok, true);
  assert.ok(st.balance > balBefore, 'tiket musiman pemasukan di muka');
  assert.equal(MG.sellSeasonTickets(st).ok, false, 'tidak bisa jual dua kali');
  const baseMult = MG.merchMultiplier(st);
  MG.setMerchStrategy(st, 'premium');
  assert.notEqual(MG.merchMultiplier(st), baseMult);
  // Apparel aktif menaikkan merch.
  MG.signAllCommercialSlots(st);
  const withApparel = MG.merchMultiplier(st);
  st.commercial.slots.apparel = null;
  assert.ok(withApparel > MG.merchMultiplier(st), 'apparel menaikkan merch');
});

// ---------- 5. Balance ekonomi representatif ----------
test('ekonomi: musim pasif slot terisi tidak berakhir minus dalam', () => {
  const pickMid = leagueId => MG.clubsInLeague(leagueId).slice()
    .sort((a, b) => b.strength - a.strength)[Math.floor(MG.clubsInLeague(leagueId).length / 2)].id;
  const cases = [
    ['persija', 'ID1 besar'], [pickMid('id-championship'), 'ID2'],
    [pickMid('id-nusantara'), 'ID3'], ['idn-l4-ps-mojokerto-putra', 'Liga4 PSMP'],
    ['en-arsenal', 'Arsenal'], [pickMid('en-championship'), 'EN div2'],
    [pickMid('th-thai1'), 'ASEAN']
  ];
  for (const [clubId, label] of cases) {
    const st = MG.newCareer({ manager: 'Bos', difficulty: 'normal', clubId, seed: 20261226 });
    MG.signAllCommercialSlots(st);
    const wage = MG.monthlyWageBill(st, clubId);
    let min = st.balance, guard = 0;
    while (!st.seasonOver && guard++ < 80) {
      st.confidence = Math.max(st.confidence, 60); st.warnings = 0;
      MG.playNextMatchday(st);
      if (st.balance < min) min = st.balance;
    }
    console.log('    ' + label + ' ' + MG.clubData(clubId).name + ': akhir Rp' +
      (st.balance / 1e9).toFixed(2) + ' M, terendah Rp' + (min / 1e9).toFixed(2) + ' M');
    assert.ok(st.seasonOver, label + ' musim selesai');
    assert.ok(st.balance > -2 * wage, label + ' tidak minus dalam di akhir: ' + st.balance);
    assert.ok(min > -6 * wage, label + ' tidak spiral minus: ' + min);
  }
});

// ---------- 6. Kepercayaan dewan ----------
test('confidence: target realistis, ekspektasi lawan, patience benar arah', () => {
  const weak = MG.newCareer({ manager: 'Bos', clubId: 'idn-l4-ps-mojokerto-putra', seed: 780 });
  assert.ok(weak.board.targetPos > 2, 'klub Liga4 lemah target bukan 2 besar: ' + weak.board.targetPos);
  const st = MG.newCareer({ manager: 'Bos', clubId: 'persija', seed: 781 });
  const oppId = st.leagueIds.find(id => id !== st.userClubId);
  const match = { homeId: st.userClubId, awayId: oppId };
  st.clubs[st.userClubId].elo = 1500; st.clubs[oppId].elo = 1750; // lawan kuat
  const winStrong = MG.matchConfidenceDelta(st, match, { homeGoals: 2, awayGoals: 0, type: 'liga' }).delta;
  const lossStrong = MG.matchConfidenceDelta(st, match, { homeGoals: 0, awayGoals: 2, type: 'liga' }).delta;
  st.clubs[oppId].elo = 1250; // lawan lemah
  const winWeak = MG.matchConfidenceDelta(st, match, { homeGoals: 2, awayGoals: 0, type: 'liga' }).delta;
  const lossWeak = MG.matchConfidenceDelta(st, match, { homeGoals: 0, awayGoals: 2, type: 'liga' }).delta;
  assert.ok(winStrong > winWeak && winWeak > 0, 'menang vs kuat naik lebih banyak');
  assert.ok(lossStrong > lossWeak && lossWeak < 0, 'kalah vs kuat turun lebih sedikit');
  // Rentetan menang memulihkan secara nyata.
  st.confidence = 35; st.warnings = 1;
  for (let i = 0; i < 5; i++) MG.applyConfidence(st, 3, 'Menang');
  assert.ok(st.confidence >= 50, '5 kemenangan memulihkan: ' + st.confidence);
  assert.equal(st.warnings, 0, 'peringatan reset saat pulih');
  // Patience: mudah turun lebih kecil daripada sulit.
  const easy = MG.newCareer({ manager: 'Bos', difficulty: 'mudah', clubId: 'persija', seed: 782 });
  const hard = MG.newCareer({ manager: 'Bos', difficulty: 'sulit', clubId: 'persija', seed: 782 });
  easy.confidence = 70; hard.confidence = 70;
  MG.applyConfidence(easy, -4, 'Kalah'); MG.applyConfidence(hard, -4, 'Kalah');
  assert.ok(easy.confidence > hard.confidence, 'mudah lebih sabar: ' + easy.confidence + ' vs ' + hard.confidence);
});

test('confidence: klub papan tengah musim normal tidak terpecat default', () => {
  const mid = MG.clubsInLeague('id-super').slice().sort((a, b) => b.strength - a.strength)[9];
  const st = MG.newCareer({ manager: 'Bos', difficulty: 'normal', clubId: mid.id, seed: 20261226 });
  MG.signAllCommercialSlots(st);
  let guard = 0;
  while (!st.seasonOver && guard++ < 80) MG.playNextMatchday(st);
  console.log('    papan tengah ' + mid.name + ': confidence akhir ' + Math.round(st.confidence) + ', sacked=' + st.sacked);
  assert.equal(st.sacked, false);
  assert.ok(st.seasonOver);
});

(async () => {
  for (const [name, fn] of queue) { await fn(); passed++; console.log('ok -', name); }
  console.log('\nv242: ' + passed + '/' + queue.length + ' lulus');
})().catch(e => { console.error(e); process.exit(1); });
