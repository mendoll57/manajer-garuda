'use strict';
// Tes V2.9.7: sponsor berkartu, katalog 313 brand parodi 17 industri,
// penawaran masuk berkala mengikuti reputasi, perpanjang/nego naik/
// ganti sponsor, review prestasi akhir musim, migrasi save lama aman,
// ekonomi sehat. Jalankan: node tests/v297.js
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
const career = (clubId, seed) => MG.newCareer({ manager: 'Bos', clubId, seed });

test('katalog: 313 brand parodi, 17 industri, pool semua negara', () => {
  const brands = MG.SPONSOR_BRANDS;
  assert.ok(brands.length >= 300, 'brand >=300: ' + brands.length);
  assert.equal(new Set(brands.map((b) => b.name)).size, brands.length, 'nama unik');
  const cats = new Set(brands.map((b) => b.category));
  assert.ok(cats.size >= 17, 'industri >=17: ' + [...cats].join(','));
  ['kesehatan', 'asuransi', 'properti', 'ritel', 'media', 'logistik', 'kosmetik']
    .forEach((c) => assert.ok(cats.has(c), 'industri baru ' + c));
  const codes = new Set(brands.map((b) => b.originCode).filter(Boolean));
  MG.COUNTRIES.forEach((c) => assert.ok(codes.has(c.id), 'pool negara ' + c.id));
  MG.COUNTRIES.forEach((c) => {
    const n = brands.filter((b) => b.originCode === c.id).length;
    assert.ok(n >= 4, 'pool ' + c.id + ' cukup dalam: ' + n);
  });
  ['global', 'regional', 'nasional', 'lokal'].forEach((t) =>
    assert.ok(brands.filter((b) => b.tier === t).length >= 25, 'tier ' + t));
  console.log('  brand:', brands.length, '| industri:', cats.size);
});

test('ringkasan + reputasi: total, slot aktif/kosong, penawaran masuk', () => {
  const s = career('persib', 2971);
  MG.signAllCommercialSlots(s);
  const sum = MG.commercialSummary(s);
  assert.equal(sum.activeSlots, 6);
  assert.equal(sum.emptySlots, 0);
  assert.ok(sum.totalPerSeason > 0);
  assert.ok(sum.reputation >= 5 && sum.reputation <= 98);
  assert.ok(sum.reputationLabel);
  const small = career('idn-l4-ps-mojokerto-putra', 2972);
  const elite = career('en-arsenal', 2973);
  assert.ok(MG.commercialReputation(elite) > MG.commercialReputation(small),
    'reputasi elite > klub kecil: ' + MG.commercialReputation(elite) +
    ' vs ' + MG.commercialReputation(small));
  console.log('  reputasi Persib', sum.reputation, '| Arsenal',
    MG.commercialReputation(elite), '| PSMP', MG.commercialReputation(small),
    '| total Persib', MG.fmtRp(sum.totalPerSeason));
});

test('penawaran berkala: slot kosong segar, aktif sisa 1 musim dibuka perpanjang', () => {
  const s = career('persija', 2974);
  MG.signAllCommercialSlots(s);
  const c = MG.ensureCommercial(s);
  c.slots.sleeve = null; c.offers.sleeve = [];
  c.slots.main.years = 1; delete c.slots.main.renewalOfferedSeason;
  s.matchdayIndex = 6;
  const res = MG.refreshCommercialOffers(s);
  assert.ok(res.ok && res.refreshed >= 1, 'slot kosong diperbarui');
  assert.ok(c.offers.sleeve.length >= 3 &&
    c.offers.sleeve.every((o) => o.status === 'offered' && o.incoming),
    'tawaran masuk segar berlabel');
  assert.equal(c.slots.main.renewalOfferedSeason, s.season,
    'sponsor sisa 1 musim membuka perpanjang');
  assert.ok(s.news.some((n) => JSON.stringify(n).includes('Penawaran sponsor')),
    'berita penawaran masuk');
  // Nilai tawaran mengikuti reputasi: reputasi dipaksa tinggi vs rendah.
  const hi = career('en-arsenal', 2975);
  const lo = career('idn-l4-ps-mojokerto-putra', 2975);
  MG.refreshCommercialOffers(hi, { silent: true });
  MG.refreshCommercialOffers(lo, { silent: true });
  const hiBest = Math.max(...hi.commercial.offers.main.map((o) => o.baseValue));
  const loBest = Math.max(...lo.commercial.offers.main.map((o) => o.baseValue));
  assert.ok(hiBest > loBest * 3, 'tawaran elite jauh lebih besar');
});

test('perpanjang aman + nego naik deterministik', () => {
  const s = career('persib', 2976);
  MG.signAllCommercialSlots(s);
  Object.values(s.commercial.slots).forEach((c) => { if (c) c.years = 1; });
  const before = { ...s.commercial.slots.main };
  const res = MG.renewCommercialContract(s, 'main', 0);
  assert.ok(res.ok && res.outcome === 'extended', res.msg);
  assert.equal(s.commercial.slots.main.years, before.years + 2);
  assert.ok(s.commercial.slots.main.perSeason >= before.perSeason * 0.94);
  // Nego naik di beberapa slot: hasil salah satu outcome sah, kontrak utuh.
  ['sleeve', 'back', 'apparel', 'stadium', 'academy'].forEach((key) => {
    const r = MG.renewCommercialContract(s, key, 10);
    assert.ok(r.ok, key + ': ' + r.msg);
    assert.ok(['accepted', 'counter', 'refused'].includes(r.outcome));
    assert.equal(s.commercial.slots[key].status, 'active',
      'kontrak tetap aktif apa pun hasil nego ' + key);
  });
  const bad = MG.renewCommercialContract(s, 'main', 0);
  assert.ok(!bad.ok, 'V2.9.11.1 perpanjang berulang ditolak anti-eksploitasi');
});

test('ganti sponsor aktif: kompensasi putus kontrak, saldo cukup dijaga', () => {
  const s = career('persija', 2977);
  MG.signAllCommercialSlots(s);
  const old = s.commercial.slots.main;
  old.years = 3;
  MG.refreshCommercialOffers(s, { silent: true });
  // Slot aktif tidak dapat tawaran segar dari refresh; buat tawaran manual
  // dari katalog lewat slot kosong lalu pindahkan untuk uji ganti.
  s.commercial.slots.sleeve = null;
  MG.refreshCommercialOffers(s, { silent: true });
  const offer = s.commercial.offers.sleeve[0];
  s.commercial.offers.main = [offer];
  const balBefore = s.balance;
  const res = MG.replaceCommercialContract(s, 'main', offer.id, 'standar');
  assert.ok(res.ok, res.msg);
  assert.notEqual(s.commercial.slots.main.name, old.name);
  assert.ok(res.fee > 0, 'kompensasi dibayar sisa kontrak >1 musim');
  assert.equal(s.balance, balBefore - res.fee);
  // Saldo tidak cukup: ganti ditolak, sponsor lama tetap.
  const cur = s.commercial.slots.main;
  cur.years = 3;
  s.balance = 0;
  s.commercial.slots.back = null;
  MG.refreshCommercialOffers(s, { silent: true });
  const offer2 = s.commercial.offers.back[0];
  s.commercial.offers.main = [offer2];
  const res2 = MG.replaceCommercialContract(s, 'main', offer2.id, 'standar');
  assert.ok(!res2.ok, 'ditolak bila saldo kurang');
  assert.equal(s.commercial.slots.main.name, cur.name, 'sponsor lama utuh');
});

test('review prestasi: finis 3 besar naik, zona bawah turun/batal', () => {
  const up = career('persib', 2978);
  MG.signAllCommercialSlots(up);
  const beforeUp = up.commercial.slots.main.perSeason;
  MG.commercialSeasonEnd(up, 1);
  assert.ok(up.commercial.slots.main.perSeason > beforeUp, 'nilai naik finis 1');
  assert.equal(up.commercial.slots.main.performanceReview, 'naik');

  let turun = 0, batal = 0;
  const down = career('persib', 2980);
  MG.signAllCommercialSlots(down);
  const baseContract = { ...down.commercial.slots.main };
  for (let seed = 2980; seed < 2992; seed++) {
    down.seed = seed;
    down.commercial.slots.main = { ...baseContract, years: 3 };
    const before = down.commercial.slots.main.perSeason;
    MG.commercialSeasonEnd(down, down.leagueIds.length);
    if (!down.commercial.slots.main) batal++;
    else if (down.commercial.slots.main.perSeason < before) turun++;
  }
  assert.ok(turun + batal >= 10, 'zona bawah selalu turun/batal: turun ' +
    turun + ' batal ' + batal);
  console.log('  review bawah 12 sim: turun', turun, 'batal', batal);
});

test('migrasi save lama: sponsor aktif tidak hilang, berita sekali, idempoten', () => {
  const s = career('persib', 2993);
  MG.signAllCommercialSlots(s);
  const names = MG.COMMERCIAL_SLOTS.map((d) => s.commercial.slots[d.key].name);
  const raw = JSON.parse(JSON.stringify(s));
  delete raw.sponsorV297;
  delete raw.commercial.lastOfferRefreshMd;
  const migrated = MG.migrateSaveData(raw);
  assert.deepEqual(
    MG.COMMERCIAL_SLOTS.map((d) => migrated.commercial.slots[d.key].name), names,
    'semua sponsor aktif utuh');
  assert.ok(migrated.sponsorV297);
  const newsCount = migrated.news.filter((n) =>
    JSON.stringify(n).includes('V2.9.7')).length;
  const again = MG.migrateSaveData(JSON.parse(JSON.stringify(migrated)));
  assert.equal(again.news.filter((n) =>
    JSON.stringify(n).includes('V2.9.7')).length, newsCount,
    'berita migrasi tidak dobel');
});

test('UI sponsor: kartu slot berbatas, ringkasan, penawaran terpisah, button', () => {
  const ui = read('js/ui.js');
  const css = read('css/style.css');
  // V2.9.11: penawaran pindah ke popup (sponsor-offers), bukan list
  // di bawah halaman (focus-sponsor lama dihapus).
  ['sponsor-slot-card', 'sponsor-incoming-card', 'sponsor-summary',
   'Penawaran Sponsor', 'Lihat Penawaran', 'Perpanjang', 'Ganti (',
   'sponsor-offers', 'sponsorOffersModal', 'renew-commercial',
   'replaceCommercialContract',
   'sponsor-logo', 'Sisa kontrak'].forEach((needle) =>
    assert.ok(ui.includes(needle), 'UI ada: ' + needle));
  assert.ok(!ui.includes("html += '<h3>' + esc(def.label)"),
    'teks slot menumpuk lama hilang');
  assert.ok(!ui.includes('focus-sponsor') &&
    !ui.includes('sponsor-incoming-title'),
    'list penawaran tersembunyi di bawah halaman dihapus (V2.9.11)');
  ['.sponsor-slot-card', '.sponsor-incoming-card', '.sponsor-summary',
   '.sponsor-actions .btn'].forEach((needle) =>
    assert.ok(css.includes(needle), 'CSS ada: ' + needle));
  assert.ok(css.includes('--btn-h:48px'), 'button seragam 48px');
  assert.ok(!/type="number"/.test(ui.slice(ui.indexOf('Slot Komersial'),
    ui.indexOf('Tiket &amp; Merchandise'))), 'tanpa form angka sponsor');
});

test('ekonomi sim: semusim sponsor penuh saldo sehat, penawaran berkala jalan', () => {
  const s = career('persib', 2994);
  MG.signAllCommercialSlots(s);
  const total = MG.commercialPerSeason(s);
  assert.ok(total > 0);
  const bal0 = s.balance;
  let guard = 0;
  while (!s.seasonOver && guard++ < 80) MG.playNextMatchday(s);
  console.log('  Persib semusim: komersial', MG.fmtRp(total),
    '| saldo', MG.fmtRp(bal0), '->', MG.fmtRp(s.balance),
    '| refresh terakhir md', s.commercial.lastOfferRefreshMd);
  assert.ok(s.balance > bal0 - total, 'saldo tidak runtuh oleh sistem sponsor');
  assert.ok(s.commercial.lastOfferRefreshMd >= 6,
    'penawaran berkala benar-benar jalan di weeklyProcess');
});

test('guard versi v47 / SW v3-44 / validate', () => {
  assert.ok(read('index.html').includes('?v=20261230-52'));
  assert.ok(!read('index.html').includes('20261229-36'));
  assert.ok(read('sw.js').includes('manajer-garuda-v3-49'));
  assert.equal(MG.DATA_VERSION, '20261230-52');
  assert.ok(read('.github/workflows/validate.yml').includes('tests/ci-run.js'));
});

console.log('\nV2.9.7: ' + passed + ' tes lolos.');
