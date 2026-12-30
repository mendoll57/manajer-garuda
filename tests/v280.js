'use strict';
// Tes V2.8.0: sponsor variatif (katalog brand plesetan lokal/nasional/
// regional/global per negara), negosiasi tombol persen + dropdown
// paket tanpa form angka manual, save lama aman, ekonomi tetap masuk
// akal. Jalankan: node tests/v280.js
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
['utils', 'data-clubs', 'data-expansion', 'data-indonesia-tiers', 'data-real',
 'icons', 'data-world', 'data-lower', 'data-southamerica', 'data-liga4', 'data-fifa','data-league-rules',
 'generate', 'engine', 'state', 'live', 'manager', 'crud', 'world',
 'commercial', 'academy', 'transfer', 'national', 'media', 'continental',
 'storage', 'feedback'].forEach((m) => require('../js/' + m + '.js'));

const MG = globalThis.MG;
const root = path.join(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');
let passed = 0;
function test(name, fn) { fn(); passed++; console.log('ok -', name); }
const B = 1e9;
const allOffers = (st) => Object.values(MG.ensureCommercial(st).offers).flat()
  .filter((o) => o.status === 'offered');

test('katalog: banyak brand plesetan, kategori/tier/negara lengkap, tanpa nama asli persis', () => {
  const brands = MG.SPONSOR_BRANDS;
  assert.ok(brands.length >= 120, 'brand >=120: ' + brands.length);
  assert.equal(new Set(brands.map((b) => b.name)).size, brands.length, 'nama unik');
  const cats = new Set(brands.map((b) => b.category));
  ['apparel', 'minuman', 'otomotif', 'bank/fintech', 'telekomunikasi',
   'maskapai', 'e-commerce', 'energi', 'makanan', 'game/tech']
    .forEach((c) => assert.ok(cats.has(c), 'kategori ' + c));
  ['lokal', 'nasional', 'regional', 'global']
    .forEach((t) => assert.ok(brands.some((b) => b.tier === t), 'tier ' + t));
  const codes = new Set(brands.map((b) => b.originCode).filter(Boolean));
  MG.COUNTRIES.forEach((c) => assert.ok(codes.has(c.id),
    'pool lokal/nasional untuk ' + c.id));
  const realNames = ['Nike', 'Adidas', 'Puma', 'Coca-Cola', 'Pepsi', 'Samsung',
    'Toyota', 'Honda', 'Emirates', 'Qatar Airways', 'Etihad', 'Heineken',
    'Red Bull', 'Visa', 'Mastercard', 'Spotify', 'Netflix', 'Amazon',
    'Shopee', 'Tokopedia', 'Gojek', 'Grab', 'Telkomsel', 'Indomie', 'Aqua',
    'Pertamina', 'Garuda Indonesia', 'Volkswagen', 'Mercedes', 'Allianz',
    'Santander', 'Vodafone', 'Turkish Airlines', 'Castore', 'Macron',
    'Kappa', 'Umbro', 'New Balance', 'Asics', 'Mizuno', 'Petrobras',
    'Mercado Libre', 'Quilmes', 'Claro', 'Movistar', 'LATAM', 'Avianca',
    'Falabella', 'BCA', 'Mandiri', 'Hyundai', 'Google', 'Microsoft', 'Sony'];
  const names = new Set(brands.map((b) => b.name));
  realNames.forEach((n) => assert.ok(!names.has(n), 'bukan nama asli persis: ' + n));
  brands.forEach((b) => {
    assert.ok(b.mult >= 0.8 && b.mult <= 1.45, 'mult wajar ' + b.name);
    assert.ok(b.years >= 1 && b.years <= 3, 'durasi wajar ' + b.name);
  });
});

test('pool per kelas klub: kecil dominan lokal, elite dominan lintas negara', () => {
  const psmp = MG.newCareer({ manager: 'Bos', clubId: 'idn-l4-ps-mojokerto-putra', seed: 2801 });
  assert.equal(MG.commercialClubProfile(psmp).kelas, 'kecil');
  const psmpOffers = allOffers(psmp);
  const home = psmpOffers.filter((o) => o.tier === 'lokal' || o.tier === 'nasional');
  assert.ok(home.length / psmpOffers.length >= 0.7,
    'PSMP dominan lokal/nasional: ' + home.length + '/' + psmpOffers.length);
  assert.ok(home.every((o) => o.originCode === 'ID'), 'brand rumah PSMP asal Indonesia');
  MG.COMMERCIAL_SLOTS.forEach((def) => {
    const cross = psmp.commercial.offers[def.key]
      .filter((o) => o.tier === 'regional' || o.tier === 'global');
    assert.ok(cross.length <= 1, 'slot ' + def.key + ' maks 1 lintas negara');
  });

  const persija = MG.newCareer({ manager: 'Bos', clubId: 'persija', seed: 2802 });
  const main = MG.ensureCommercial(persija).offers.main;
  assert.ok(main.some((o) => o.tier === 'lokal' || o.tier === 'nasional'),
    'Persija tetap dapat sponsor negara sendiri');
  assert.ok(main.some((o) => o.tier === 'regional' || o.tier === 'global'),
    'Persija juga dapat sponsor lintas negara');
  assert.ok(new Set(main.map((o) => o.category)).size >= 4, 'kategori main beragam');

  const arsenal = MG.newCareer({ manager: 'Bos', clubId: 'en-arsenal', seed: 2803 });
  assert.equal(MG.commercialClubProfile(arsenal).kelas, 'elite');
  const arsOffers = allOffers(arsenal);
  const cross = arsOffers.filter((o) => o.tier === 'regional' || o.tier === 'global');
  assert.ok(cross.length / arsOffers.length >= 0.7,
    'Arsenal dominan regional/global: ' + cross.length + '/' + arsOffers.length);
  assert.ok(arsenal.commercial.offers.main
    .some((o) => o.tier === 'nasional' || o.tier === 'regional'),
    'Arsenal tetap ada jangkar nasional/regional');
  // Slot apparel hanya brand apparel; label asal selalu ada.
  [psmp, persija, arsenal].forEach((st) => {
    st.commercial.offers.apparel.forEach((o) =>
      assert.equal(o.category, 'apparel', 'apparel slot: ' + o.name));
    allOffers(st).forEach((o) => {
      assert.ok(o.tier && o.origin && o.category, 'label lengkap ' + o.name);
      assert.ok(o.currentValue === o.baseValue && o.negoRound === 0);
    });
  });
});

test('UI: tidak ada form angka manual sponsor, ada dropdown paket + tombol nego/tolak', () => {
  const ui = read('js/ui.js');
  assert.ok(!ui.includes('com-offer-'), 'input manual com-offer hilang');
  assert.ok(!ui.includes('sponsor-offer-'), 'input manual sponsor-offer hilang');
  assert.ok(ui.includes('com-pack-'), 'dropdown paket ada');
  assert.ok(ui.includes('<select id="com-pack-'), 'paket berupa select');
  assert.ok(ui.includes('nego-commercial'), 'tombol nego ada');
  assert.ok(ui.includes('[10, 20, 30]'), 'nego +10/+20/+30%');
  assert.ok(ui.includes('reject-commercial'), 'tombol tolak ada');
  assert.ok(ui.includes('sign-commercial'), 'tombol terima paket ada');
  assert.ok(ui.includes('Risiko nego jujur'), 'risiko nego ditampilkan');
});

test('negosiasi persen: odds jujur, deterministik, counter/accept/walk wajar', () => {
  const st = MG.newCareer({ manager: 'Bos', clubId: 'persija', seed: 2804 });
  const offer = MG.ensureCommercial(st).offers.main[0];
  [10, 20, 30].forEach((pct) => {
    const odds = MG.commercialNegoOdds(st, offer, pct);
    assert.equal(odds.accept + odds.counter + odds.walk, 100, 'odds total 100');
  });
  assert.ok(MG.commercialNegoOdds(st, offer, 30).walk >
    MG.commercialNegoOdds(st, offer, 10).walk, 'nego besar lebih berisiko pergi');
  assert.ok(MG.commercialNegoOdds(st, offer, 10).accept >
    MG.commercialNegoOdds(st, offer, 30).accept, 'nego kecil lebih mudah diterima');

  // Deterministik: state+seed sama -> hasil sama.
  const clone = () => {
    const s = MG.newCareer({ manager: 'Bos', clubId: 'persija', seed: 2804 });
    return [s, MG.ensureCommercial(s).offers.main[0]];
  };
  const [s1, o1] = clone(); const [s2, o2] = clone();
  const r1 = MG.negotiateCommercialOffer(s1, 'main', o1.id, 20);
  const r2 = MG.negotiateCommercialOffer(s2, 'main', o2.id, 20);
  assert.equal(r1.outcome, r2.outcome); assert.equal(r1.value, r2.value);

  // Distribusi outcome dari banyak seed (reset tawaran yang sama).
  const outcomes = {};
  for (let seed = 1; seed <= 90; seed++) {
    st.seed = seed * 7919;
    offer.status = 'offered'; offer.negoRound = 0;
    offer.currentValue = offer.baseValue; offer.bonus = offer.bonusBase;
    const before = offer.currentValue;
    const r = MG.negotiateCommercialOffer(st, 'main', offer.id, 30);
    assert.ok(r.ok, 'nego jalan seed ' + seed);
    outcomes[r.outcome] = (outcomes[r.outcome] || 0) + 1;
    if (r.outcome === 'accepted') assert.ok(r.value > before, 'accept menaikkan nilai');
    if (r.outcome === 'counter') assert.ok(r.value > before &&
      r.value < Math.round(before * 1.3), 'counter di tengah');
    assert.ok(offer.currentValue <= Math.round(offer.baseValue * 1.3), 'tidak lewat cap 130%');
    if (r.outcome === 'walked') assert.equal(offer.status, 'rejected');
  }
  assert.ok(Object.keys(outcomes).length >= 2,
    'outcome bervariasi: ' + JSON.stringify(outcomes));

  // Mentok ronde + tolak manual.
  offer.status = 'offered'; offer.negoRound = MG.COMMERCIAL_NEGO_MAX_ROUNDS;
  offer.currentValue = offer.baseValue;
  assert.equal(MG.negotiateCommercialOffer(st, 'main', offer.id, 10).ok, false);
  assert.equal(MG.rejectCommercialOffer(st, 'main', offer.id).ok, true);
  assert.equal(offer.status, 'declined');
});

test('paket dropdown: nilai/durasi/bonus beda dan bisa ditandatangani', () => {
  const st = MG.newCareer({ manager: 'Bos', clubId: 'persija', seed: 2805 });
  const offer = MG.ensureCommercial(st).offers.main[0];
  const packs = MG.commercialPackages(st, 'main', offer);
  assert.deepEqual(packs.map((p) => p.key), ['standar', 'panjang', 'pendek', 'bonus']);
  const byKey = Object.fromEntries(packs.map((p) => [p.key, p]));
  assert.equal(byKey.panjang.years, offer.years + 1);
  assert.ok(byKey.panjang.perSeason < byKey.standar.perSeason, 'panjang lebih murah/musim');
  assert.ok(byKey.pendek.perSeason > byKey.standar.perSeason, 'pendek lebih mahal/musim');
  assert.ok(byKey.bonus.bonus > byKey.standar.bonus, 'paket bonus lebih besar');
  packs.forEach((p) => assert.ok(p.perSeason <= Math.round(offer.baseValue * 1.3)));
  const res = MG.signCommercialOffer(st, 'main', offer.id, null, 'panjang');
  assert.equal(res.ok, true);
  assert.equal(st.commercial.slots.main.years, byKey.panjang.years);
  assert.equal(st.commercial.slots.main.perSeason, byKey.panjang.perSeason);
  assert.equal(st.commercial.slots.main.tier, offer.tier, 'meta brand ikut kontrak');
  assert.equal(st.sponsor.name, offer.name, 'legacy sponsor tersinkron');
});

test('save lama: sponsor aktif utuh, tawaran format lama diganti katalog baru', () => {
  const legacy = MG.newCareer({ manager: 'Bos', clubId: 'persija', seed: 2806 });
  legacy.commercial.slots.main = { slot: 'main', name: 'Sponsor Lama', years: 2,
    perSeason: 5 * B, bonus: 1e8, target: 'Finis 10 besar',
    paidThisSeason: 1e9, status: 'active' };
  legacy.commercial.offers.sleeve = [{ id: 'lama-1', slot: 'sleeve', name: 'Brand Lama',
    years: 2, baseValue: 1 * B, bonus: 1e8, target: 'Finis 10 besar', status: 'offered' }];
  const migrated = MG.migrateSaveData(JSON.parse(JSON.stringify(legacy)));
  const com = MG.ensureCommercial(migrated);
  assert.equal(com.slots.main.name, 'Sponsor Lama', 'kontrak aktif tidak hilang');
  assert.equal(com.slots.main.perSeason, 5 * B);
  assert.equal(com.slots.main.paidThisSeason, 1e9);
  assert.ok(com.offers.sleeve.length >= 4 && com.offers.sleeve.every((o) => o.tier),
    'tawaran lama diganti brand bertier');
});

test('ekonomi representatif: musim pasif slot terisi tetap tidak minus dalam', () => {
  for (const clubId of ['persija', 'idn-l4-ps-mojokerto-putra', 'en-arsenal']) {
    const st = MG.newCareer({ manager: 'Bos', difficulty: 'normal', clubId, seed: 2807 });
    const total = MG.signAllCommercialSlots(st);
    assert.ok(total > 0, clubId + ' komersial terisi');
    const wage = MG.monthlyWageBill(st, clubId);
    let min = st.balance, guard = 0;
    while (!st.seasonOver && guard++ < 80) {
      st.confidence = Math.max(st.confidence, 60); st.warnings = 0;
      MG.playNextMatchday(st);
      if (st.balance < min) min = st.balance;
    }
    console.log('    ' + MG.clubData(clubId).name + ': komersial Rp' + (total / B).toFixed(2) +
      ' M/musim, akhir Rp' + (st.balance / B).toFixed(2) + ' M');
    assert.ok(st.seasonOver, clubId + ' musim selesai');
    assert.ok(st.balance > -2 * wage, clubId + ' tidak minus dalam: ' + st.balance);
    assert.ok(min > -6 * wage, clubId + ' tidak spiral minus: ' + min);
  }
});

test('guard file V2.8.0: cache-bust 24, SW v3-21, workflow', () => {
  assert.match(read('index.html'), /js\/commercial\.js\?v=20261230-62/);
  assert.match(read('sw.js'), /manajer-garuda-v3-59/);
  assert.match(read('.github/workflows/validate.yml'), /tests\/ci-run\.js/);
});

console.log('\nv280: ' + passed + '/' + passed + ' lulus');
