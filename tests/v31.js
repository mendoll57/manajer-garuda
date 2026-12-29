'use strict';
// Tes V3.1 keuangan pribadi + aset manajer + logo sponsor prosedural.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');
let passed = 0;
function test(name, fn) { fn(); passed++; console.log('ok -', name); }

['utils', 'i18n', 'data-clubs', 'data-expansion', 'data-indonesia-tiers',
 'data-real', 'icons', 'data-world', 'data-lower', 'data-southamerica',
 'data-liga4', 'data-fifa', 'data-league-rules', 'generate', 'engine',
 'state', 'live', 'manager', 'crud', 'world', 'commercial', 'academy',
 'transfer', 'national', 'media', 'continental', 'storage', 'feedback'
].forEach((m) => require('../js/' + m + '.js'));
const MG = globalThis.MG;
const ui = read('js/ui.js');
const css = read('css/style.css');

test('versi v48 / SW v3-45 / cache-bust 20261230-51', () => {
  assert.ok(read('index.html').includes('js/ui.js?v=20261230-51'));
  assert.ok(read('sw.js').includes('manajer-garuda-v3-48'));
  assert.ok(read('js/generate.js').includes("MG.DATA_VERSION = '20261230-51'"));
  assert.ok(ui.includes('Versi 3.2.2'));
});

test('saldo pribadi terpisah kas klub + migrasi tabungan awal', () => {
  const s = MG.newCareer({ manager: 'Bos Aset', clubId: 'persib',
    gameMode: 'normal', seed: 31001,
    identity: { licenseTier: 'c', nationalityCode: 'IDN',
      avatar: { preset: 'klasik' } } });
  const pf = MG.ensurePersonalFinance(s);
  const salary = s.managerIdentity.contract.salary;
  assert.ok(salary > 0);
  assert.equal(pf.balance, Math.round(salary * 3 / 1e6) * 1e6);
  assert.ok(pf.balance < MG.assetPrice(s, 'klub') / 10,
    'gaji awal jauh dari harga mendirikan klub');
  const clubBefore = s.balance;
  const buy = MG.buyPersonalAsset(s, 'motor');
  assert.equal(buy.ok, true, buy.msg);
  assert.equal(s.balance, clubBefore, 'beli aset tidak menyentuh kas klub');
  assert.equal(pf.balance, Math.round(salary * 3 / 1e6) * 1e6 - 28e6);
  // Save lama tanpa personalFinance bermigrasi tanpa reset.
  const old = JSON.parse(JSON.stringify(s));
  delete old.personalFinance;
  const migrated = MG.migrateSaveData(old);
  assert.ok(migrated.personalFinance.balance > 0);
  assert.equal(migrated.manager, 'Bos Aset');
});

test('gaji bulanan kas klub -> pribadi, idempoten', () => {
  const s = MG.newCareer({ manager: 'Bos Gaji', clubId: 'persib',
    gameMode: 'normal', seed: 31002 });
  const pf = MG.ensurePersonalFinance(s);
  s.matchdayIndex = 4;
  const clubBefore = s.balance;
  const personalBefore = pf.balance;
  const salary = s.managerIdentity.contract.salary;
  const tick = MG.personalMonthlyTick(s);
  assert.equal(tick.salary, salary);
  assert.equal(s.balance, clubBefore - salary);
  assert.ok(pf.balance >= personalBefore + salary - 1e6);
  assert.equal(MG.personalMonthlyTick(s), null, 'tidak dobel per bulan');
  assert.ok(pf.log.some((x) => x.label.includes('Gaji pelatih')));
  assert.ok(read('js/state.js').includes('MG.personalMonthlyTick(state)'));
});

test('katalog bertingkat motor..klub, harga real-life', () => {
  const ids = MG.ASSET_CATALOG.map((x) => x.id);
  assert.deepEqual(ids, ['motor','mobil','sawah','kost','ruko',
    'akademi','saham','klub']);
  const s = MG.newCareer({ manager: 'Bos Harga', clubId: 'persib',
    gameMode: 'normal', seed: 31003 });
  assert.ok(MG.assetPrice(s, 'motor') < 100e6);
  assert.ok(MG.assetPrice(s, 'mobil') > 200e6);
  assert.ok(MG.assetPrice(s, 'kost') > 1e9);
  assert.ok(MG.assetPrice(s, 'akademi') > 10e9);
  assert.ok(MG.assetPrice(s, 'klub') > 50e9);
  const share5 = MG.assetPrice(s, 'saham',
    { clubId: 'persib', sharePct: 5 });
  const share10 = MG.assetPrice(s, 'saham',
    { clubId: 'persib', sharePct: 10 });
  assert.ok(share5 > 0 && Math.abs(share10 - share5 * 2) < 2);
  assert.ok(MG.clubValuation(s, 'persib') > 1e9);
});

test('beli/jual aset, batas, saham maks 49%, klub sendiri nama+warna', () => {
  const s = MG.newCareer({ manager: 'Bos Kaya', clubId: 'persib',
    gameMode: 'sandbox', seed: 31004 });
  const pf = MG.ensurePersonalFinance(s);
  pf.balance = 500e9;
  assert.equal(MG.buyPersonalAsset(s, 'sawah').ok, true);
  assert.equal(MG.buyPersonalAsset(s, 'kost').ok, true);
  assert.equal(MG.buyPersonalAsset(s, 'akademi').ok, true);
  const share = MG.buyPersonalAsset(s, 'saham',
    { clubId: 'persib', sharePct: 25 });
  assert.equal(share.ok, true, share.msg);
  assert.equal(share.asset.sharePct, 25);
  assert.equal(MG.buyPersonalAsset(s, 'saham',
    { clubId: 'persib', sharePct: 25 }).ok, false, 'maks 49%');
  const own = MG.buyPersonalAsset(s, 'klub',
    { name: 'Mojokerto Garuda FC', color: '#b91c1c' });
  assert.equal(own.ok, true, own.msg);
  assert.equal(own.asset.name, 'Mojokerto Garuda FC');
  assert.equal(own.asset.color, '#b91c1c');
  assert.ok(own.asset.tier.includes('Tier bawah'));
  assert.equal(MG.buyPersonalAsset(s, 'klub').ok, false, 'maks 1 klub');
  const before = pf.balance;
  const sell = MG.sellPersonalAsset(s, pf.assets[0].id);
  assert.equal(sell.ok, true);
  assert.ok(pf.balance > before);
  assert.ok(sell.proceeds < 650e6, 'biaya transaksi 3% anti infinite');
});

test('pasif, depresiasi/apresiasi, bonus trofi, saham ikut performa', () => {
  const s = MG.newCareer({ manager: 'Bos Pasif', clubId: 'persib',
    gameMode: 'normal', seed: 31005 });
  const pf = MG.ensurePersonalFinance(s);
  pf.balance = 100e9;
  MG.buyPersonalAsset(s, 'mobil');
  MG.buyPersonalAsset(s, 'kost');
  MG.buyPersonalAsset(s, 'saham', { clubId: 'persib', sharePct: 10 });
  assert.ok(MG.personalMonthlyNet(s) > 0, 'kost+dividen > perawatan');
  const mobilBefore = pf.assets[0].value;
  const kostBefore = pf.assets[1].value;
  const shareBefore = pf.assets[2].value;
  const balanceBefore = pf.balance;
  const end = MG.personalSeasonEnd(s,
    { position: 1, honours: [{}, {}] });
  assert.ok(end.bonus > 0, 'bonus trofi masuk pribadi');
  assert.ok(pf.balance > balanceBefore);
  assert.ok(pf.assets[0].value < mobilBefore, 'mobil depresiasi');
  assert.ok(pf.assets[1].value > kostBefore, 'kost apresiasi');
  assert.ok(pf.assets[2].value > shareBefore,
    'saham naik saat klub juara');
});

test('sim ekonomi multi-musim: tumbuh wajar, bukan infinite money', () => {
  const s = MG.newCareer({ manager: 'Bos Sim', clubId: 'persib',
    gameMode: 'normal', seed: 31006 });
  const pf = MG.ensurePersonalFinance(s);
  const startWorth = MG.personalNetWorth(s);
  let boughtKost = false;
  for (let season = 0; season < 10; season++) {
    for (let month = 1; month <= 10; month++) {
      s.season = 2026 + season;
      s.matchdayIndex = month * 4;
      pf.lastSalaryKey = null;
      MG.personalMonthlyTick(s);
      if (!boughtKost && pf.balance >= MG.assetPrice(s, 'kost')) {
        assert.equal(MG.buyPersonalAsset(s, 'kost').ok, true);
        boughtKost = true;
      }
    }
    MG.personalSeasonEnd(s, { position: 3, honours: [] });
  }
  const worth = MG.personalNetWorth(s);
  assert.ok(boughtKost, 'kost terbeli dari gaji dalam 10 musim');
  assert.ok(worth > startWorth, 'kekayaan tumbuh');
  assert.ok(worth < 85e9,
    '10 musim gaji+pasif belum bisa mendirikan klub: ' + worth);
  assert.ok(pf.totalSalary > 0 && pf.totalPassive !== 0);
});

test('logo sponsor: 313 brand unik, simbol industri + wordmark', () => {
  assert.equal(MG.SPONSOR_BRANDS.length, 313);
  const sigs = new Set();
  MG.SPONSOR_BRANDS.forEach((b) => {
    const svg = MG.sponsorLogoSVG(b);
    assert.ok(svg.includes('<svg') && svg.includes('sponsor-logo-svg'));
    assert.ok(svg.includes('Logo '), 'aria logo ' + b.name);
    // Wordmark nama lengkap (bukan inisial): kata pertama nama tampil.
    assert.ok(svg.includes(b.name.split(/\s+/)[0]),
      'wordmark ' + b.name);
    sigs.add(JSON.stringify(MG.sponsorLogoSignature(b)));
  });
  assert.equal(sigs.size, 313, 'semua signature logo unik');
  const cats = new Set(MG.SPONSOR_BRANDS.map((b) => b.category));
  assert.equal(cats.size, 17);
  assert.ok(!ui.includes('sponsorInitials'), 'inisial sponsor dihapus');
  assert.ok(ui.includes('sponsorLogoHtml(o.name, o.category)'),
    'logo di popup penawaran');
  assert.ok(ui.includes('sponsorLogoHtml(contract.name, contract.category)'),
    'logo di slot aktif');
  assert.ok(ui.includes('jersey-preview'), 'logo di jersey preview');
  assert.ok(css.includes('.sponsor-logo-svg'));
});

test('UI aset di Karier: konfirmasi uang, button seragam, tanpa angka mentah', () => {
  assert.ok(ui.includes('function personalAssetsHtml(mode)'));
  assert.ok(ui.includes('boardContractOfferHtml()'));
  assert.ok(ui.includes("act === 'asset-buy'"));
  assert.ok(ui.includes("act === 'asset-sell'"));
  assert.ok(ui.includes("moneyConfirm('Beli ' + assetItem.label"));
  assert.ok(ui.includes('asset-share-club') &&
    ui.includes('asset-share-pct'));
  assert.ok(ui.includes('asset-club-name') &&
    ui.includes('asset-club-color'));
  assert.ok(css.includes('.asset-buy{width:100%'));
  const fn = ui.slice(ui.indexOf('function personalAssetsHtml(mode)'),
    ui.indexOf('function viewKarier()'));
  assert.ok(!fn.includes('type="number"'), 'tanpa form angka mentah');
});

test('gap V3.0.1: splash Lanjutkan slot+manajer+klub penuh, EN berita kartu', () => {
  assert.ok(ui.includes("' Lanjutkan Slot ' + x.slot"));
  assert.ok(ui.includes('esc(displayName(x.manager'));
  assert.ok(ui.includes('club(x.clubId).name'),
    'nama klub penuh bukan singkatan');
  MG.setLanguage('en');
  const out = MG.translateText('Kartu pelatih V3.0 aktif — Versi 3.2.2 — ' +
    'Keuangan Pribadi & Aset — Saham Klub');
  assert.ok(out.includes('Coach card V3.0 is active'), out);
  assert.ok(out.includes('Version 3.2.2'), out);
  assert.ok(out.includes('Personal Finance & Assets'), out);
  assert.ok(out.includes('Club Shares'), out);
  MG.setLanguage('id');
});

console.log('v31: ' + passed + '/' + passed + ' lulus');
