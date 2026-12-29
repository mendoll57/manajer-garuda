'use strict';
// Tes V3.2.1 hotfix service worker update + kontrak akademi 1-5 musim.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.join(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');
let passed = 0;
function test(name, fn) { return Promise.resolve().then(fn).then(() => {
  passed++; console.log('ok -', name);
}); }
['utils','i18n','data-clubs','data-expansion','data-indonesia-tiers',
 'data-real','icons','data-world','data-lower','data-southamerica',
 'data-liga4','data-fifa','data-league-rules','generate','engine','state',
 'live','manager','crud','world','commercial','academy','transfer',
 'national','media','continental','storage','feedback'
].forEach((m) => require('../js/' + m + '.js'));
const MG = globalThis.MG;

// --- Simulasi SW lama (cache v3-46 berisi UI 3.1) -> SW baru v3-47 ---
function makeSwWorld() {
  const stores = new Map();
  stores.set('manajer-garuda-v3-46', new Map([
    ['index.html', 'INDEX-3.1'],
    ['js/ui.js?v=20261229-48', 'UI-3.1'],
    ['js/ui.js', 'UI-3.1'],
  ]));
  const calls = { skipWaiting: 0, claim: 0, deleted: [], messages: [],
    fetchOpts: [] };
  let online = true;
  const cacheApi = (name) => ({
    put: (key, res) => {
      const k = typeof key === 'string' ? key : key.url;
      stores.get(name).set(k, res.body);
      return Promise.resolve();
    },
    match: (key) => {
      const k = typeof key === 'string' ? key : key.url;
      const body = stores.get(name).get(k);
      return Promise.resolve(body ? { ok: true, body } : undefined);
    },
  });
  const caches = {
    open: (name) => {
      if (!stores.has(name)) stores.set(name, new Map());
      return Promise.resolve(cacheApi(name));
    },
    keys: () => Promise.resolve([...stores.keys()]),
    delete: (name) => { calls.deleted.push(name);
      return Promise.resolve(stores.delete(name)); },
    match: (key, opts) => {
      const raw = typeof key === 'string' ? key : key.url;
      for (const store of stores.values()) {
        if (store.has(raw)) return Promise.resolve({ ok: true, body: store.get(raw) });
        if (opts && opts.ignoreSearch) {
          const bare = raw.split('?')[0];
          for (const [k, v] of store) if (k.split('?')[0] === bare)
            return Promise.resolve({ ok: true, body: v });
        }
      }
      return Promise.resolve(undefined);
    },
  };
  class FakeRequest {
    constructor(url, opts) {
      if (url instanceof FakeRequest) {
        this.url = url.url; this.mode = url.mode; this.method = url.method;
      } else {
        this.url = new URL(url, 'https://mendoll57.github.io/manajer-garuda/').href;
        this.mode = 'cors'; this.method = 'GET';
      }
      this.cache = opts && opts.cache;
    }
  }
  const fetchMock = (req) => {
    const url = typeof req === 'string' ? req : req.url;
    calls.fetchOpts.push({ url, cache: req && req.cache });
    if (!online) return Promise.reject(new Error('offline'));
    if (url.includes('flags/us.png'))
      return Promise.resolve({ ok: false, status: 404, body: '',
        clone() { return this; } });
    const body = 'NEW:' + url;
    return Promise.resolve({ ok: true, status: 200, body,
      clone() { return { ok: true, status: 200, body }; } });
  };
  const listeners = {};
  const self = {
    location: { origin: 'https://mendoll57.github.io' },
    addEventListener: (type, fn) => { listeners[type] = fn; },
    skipWaiting: () => { calls.skipWaiting++; return Promise.resolve(); },
    clients: {
      claim: () => { calls.claim++; return Promise.resolve(); },
      matchAll: () => Promise.resolve([
        { postMessage: (m) => calls.messages.push(m) }]),
    },
  };
  const sandbox = { self, caches, fetch: fetchMock, Request: FakeRequest,
    URL, Promise, Error, console };
  vm.createContext(sandbox);
  vm.runInContext(read('sw.js'), sandbox);
  async function fire(type, event) {
    let waited = Promise.resolve();
    const waits = [];
    event.waitUntil = (p) => { waits.push(Promise.resolve(p)); };
    listeners[type](event);
    await Promise.all(waits);
    return event;
  }
  return { stores, calls, listeners, fire, FakeRequest,
    setOnline: (v) => { online = v; } };
}

(async () => {
  await test('versi v50 / SW v3-47 / cache-bust 20261230-51', () => {
    const index = read('index.html');
    assert.ok((index.match(/20261230-51/g) || []).length >= 20);
    assert.ok(!index.includes('20261229-49'));
    assert.ok(read('sw.js').includes("CACHE = 'manajer-garuda-v3-48'"));
    assert.ok(read('sw.js').includes("VERSION = '20261230-51'"));
    assert.equal(MG.DATA_VERSION, '20261230-51');
    assert.ok(read('js/ui.js').includes('Versi 3.2.2'));
    // Semua script index ikut precache SW (tidak ada yang tertinggal).
    const sw = read('sw.js');
    [...index.matchAll(/src="(js\/[^"?]+)/g)].forEach((m) =>
      assert.ok(sw.includes("'" + m[1] + "'"), m[1] + ' di precache'));
    assert.ok(sw.includes('js/data-fifa.js'));
    assert.ok(sw.includes('js/data-league-rules.js'));
  });

  await test('SW lama->baru: install tahan 1 aset gagal, skipWaiting+claim+cleanup', async () => {
    const w = makeSwWorld();
    await w.fire('install', {});
    assert.equal(w.calls.skipWaiting, 1, 'skipWaiting walau flags/us 404');
    const precacheFetches = w.calls.fetchOpts.filter((f) => f.cache === 'reload');
    assert.ok(precacheFetches.length >= 50,
      'precache cache:reload lewati HTTP cache: ' + precacheFetches.length);
    assert.ok(w.stores.get('manajer-garuda-v3-48')
      .has('https://mendoll57.github.io/manajer-garuda/js/ui.js?v=20261230-51') ||
      [...w.stores.get('manajer-garuda-v3-48').keys()]
        .some((k) => k.includes('js/ui.js?v=20261230-51')),
      'ui.js versi baru ter-precache dengan query persis');
    await w.fire('activate', {});
    assert.deepEqual(w.calls.deleted, ['manajer-garuda-v3-46']);
    assert.equal(w.calls.claim, 1);
    assert.equal(w.calls.messages[0].type, 'SW_UPDATED');
    assert.equal(w.calls.messages[0].version, '20261230-51');
  });

  await test('fetch shell network-first seversi, offline fallback cache baru', async () => {
    const w = makeSwWorld();
    await w.fire('install', {});
    await w.fire('activate', {});
    // Online: index + ui.js selalu dari network (bukan cache lama).
    for (const [url, mode] of [
      ['https://mendoll57.github.io/manajer-garuda/', 'navigate'],
      ['https://mendoll57.github.io/manajer-garuda/js/ui.js?v=20261230-51', 'cors'],
    ]) {
      let response;
      const req = new w.FakeRequest(url); req.mode = mode;
      await w.fire('fetch', { request: req,
        respondWith: (p) => { response = p; } });
      const res = await response;
      assert.ok(String(res.body).startsWith('NEW:'), url + ' -> ' + res.body);
      assert.notEqual(res.body, 'UI-3.1');
    }
    // Offline: fallback cache versi baru, bukan UI lama.
    w.setOnline(false);
    let response;
    const req = new w.FakeRequest(
      'https://mendoll57.github.io/manajer-garuda/js/ui.js?v=20261230-51');
    await w.fire('fetch', { request: req,
      respondWith: (p) => { response = p; } });
    const res = await response;
    assert.ok(res && String(res.body).includes('20261230-51'),
      'offline ui.js v50: ' + (res && res.body));
  });

  await test('pwa.js register segera, waiting diaktifkan, reload anti-loop', () => {
    const pwa = read('js/pwa.js');
    assert.ok(!pwa.includes("addEventListener('load'"),
      'tidak menunggu window load');
    assert.ok(pwa.includes('reg.waiting'), 'waiting worker diaktifkan');
    assert.ok(pwa.includes('updatefound'));
    assert.ok(pwa.includes('SKIP_WAITING'));
    assert.ok(pwa.includes('controllerchange'));
    assert.ok(pwa.includes('mg-sw-reload-at'), 'penjaga anti-loop');
    assert.ok(pwa.includes('visibilitychange'), 'cek update saat tab terlihat');
    assert.ok(pwa.includes("updateViaCache: 'none'"));
  });

  await test('kontrak akademi 1-5 musim nego seperti senior', () => {
    const s = MG.newCareer({ manager: 'Bos Akademi', clubId: 'persib',
      seed: 32101 });
    const ac = MG.ensureAcademy(s);
    const kids = ac.u19.concat(ac.u23);
    assert.ok(kids.length >= 5);
    // Tawaran jauh di bawah tuntutan: ditolak/counter, tidak diterapkan.
    const p0 = kids[0]; p0.contract = 1;
    const before0 = p0.contract;
    const low = MG.negotiateContractExtension(s, p0.id,
      { years: 3, wageOffer: Math.max(500e3, Math.round(p0.wage * 0.4 / 500e3) * 500e3), round: 1 });
    assert.ok(['counter', 'rejected'].includes(low.status), low.msg);
    assert.equal(p0.contract, before0, 'counter/tolak tidak menerapkan');
    // Counter dekat tuntutan lalu terima counter -> deal.
    const p1 = kids[1]; p1.contract = 1;
    const demand1 = MG.contractExtensionDemand(s, p1, 4);
    assert.equal(demand1.agentFee, 0, 'akademi tanpa fee agen');
    const near = MG.negotiateContractExtension(s, p1.id,
      { years: 4, wageOffer: Math.round(demand1.wage * 0.95 / 500e3) * 500e3, round: 1 });
    assert.ok(['counter', 'accepted'].includes(near.status), near.msg);
    if (near.status === 'counter') {
      const deal = MG.negotiateContractExtension(s, p1.id,
        { years: near.counter.years, wageOffer: near.counter.wageOffer, round: 2 });
      assert.equal(deal.status, 'accepted', deal.msg);
    }
    assert.equal(p1.contract, 1 + 4);
    // Semua durasi 1-5 bisa deal pada gaji tuntutan.
    [1, 2, 3, 4, 5].forEach((years, i) => {
      const p = kids[2 + i]; if (!p) return;
      p.contract = 1;
      const d = MG.contractExtensionDemand(s, p, years);
      const res = MG.extendAcademyContract(s, p.id,
        { years, wageOffer: d.wage, round: 1 });
      assert.equal(res.status, 'accepted', years + ' musim: ' + res.msg);
      assert.equal(p.contract, 1 + years);
      assert.equal(p.wage % 500e3, 0, 'gaji akademi bulat 500rb');
    });
    // Jalur lama tanpa opts tetap +2 musim; kontrak aman ditolak.
    const pOld = kids[kids.length - 1]; pOld.contract = 1;
    const old = MG.extendAcademyContract(s, pOld.id);
    assert.equal(old.status, 'accepted', old.msg);
    assert.equal(pOld.contract, 3);
    const safe = MG.extendAcademyContract(s, pOld.id, { years: 5 });
    assert.equal(safe.ok, false, 'kontrak >2 musim tidak bisa diperpanjang');
    // UI akademi masuk negosiasi yang sama (bukan fallback +2 saja).
    const ui = read('js/ui.js');
    assert.ok(ui.includes('if (MG.negotiateContractExtension) {'));
    assert.ok(!ui.includes('!d.academy'));
  });

  console.log('\nv321: ' + passed + ' tes lulus');
})().catch((e) => { console.error(e); process.exit(1); });
