'use strict';
// Tes V2.7: lengkapi data Liga 4 (logo asli 39→51/59, skuad asli
// 13→17/59 dari Wikipedia; sisanya dummy/generated BERLABEL) +
// kalibrasi nilai pasar (kurva landai, bintang top terjangkau klub
// elite, liga kecil murah, migrasi save lama, transfer AI jalan).
// Jalankan: node tests/v27.js
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
['utils', 'data-clubs', 'data-expansion', 'data-indonesia-tiers', 'data-real',
 'icons', 'data-world', 'data-lower', 'data-southamerica', 'data-liga4', 'data-fifa','data-league-rules',
 'generate', 'engine', 'state', 'live', 'manager', 'crud', 'world',
 'commercial', 'academy', 'transfer', 'national', 'media', 'continental',
 'storage', 'feedback'].forEach((m) => require('../js/' + m + '.js'));
require('../data/players/id-liga4.js');

const MG = globalThis.MG;
const root = path.join(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');
let passed = 0;
function test(name, fn) { fn(); passed++; console.log('ok -', name); }
const B = 1e9;

test('Liga 4: logo asli 51/59, 8 dummy berlabel prosedural', () => {
  const clubs = MG.CLUBS_L4_PLAYABLE;
  assert.equal(clubs.length, 59);
  const real = clubs.filter((c) => c.logoType === 'wikipedia-nonfree');
  const dummy = clubs.filter((c) => c.logoType === 'procedural');
  assert.equal(real.length, 51, 'logo asli naik 39→51');
  assert.equal(dummy.length, 8, '8 dummy tersisa berlabel');
  real.forEach((c) => assert.ok(
    fs.existsSync(path.join(root, 'assets/logos', c.id + '.png')),
    'berkas logo ada: ' + c.id));
  ['idn-l4-kmp-bumara', 'idn-l4-harin', 'idn-l4-persic-cilegon',
   'idn-l4-mitra-surabaya', 'idn-l4-persipu', 'idn-l4-cimahi-united',
   'idn-l4-perslutim-east-luwu', 'idn-l4-sylva-kalteng',
   'idn-l4-kartanegara', 'idn-l4-putra-plaosan-martapura',
   'idn-l4-perseftim-east-flores', 'idn-l4-siwalima'].forEach((id) => {
    const c = clubs.find((x) => x.id === id);
    assert.equal(c.logoType, 'wikipedia-nonfree', id + ' logo asli V2.7');
  });
});

test('Liga 4: skuad asli 17/59 (417 pemain), 42 generated berlabel', () => {
  const clubs = MG.CLUBS_L4_PLAYABLE;
  const data = MG.REAL_SQUADS_BY_LEAGUE['id-liga4'];
  const real = clubs.filter((c) => c.playerData === 'real-squad');
  assert.equal(real.length, 17, 'skuad asli naik 13→17');
  assert.equal(clubs.filter((c) => c.playerData === 'generated').length, 42);
  real.forEach((c) => assert.ok(data[c.id] && data[c.id].length >= 12,
    c.id + ' punya data skuad >=12'));
  const total = Object.values(data).reduce((a, s) => a + s.length, 0);
  assert.equal(total, 417, '337→417 pemain asli');
  // Skuad baru V2.7 dari template Wikipedia (nama asli, bukan karangan).
  assert.equal(data['idn-l4-persebi-boyolali'].length, 25);
  assert.equal(data['idn-l4-ps-mojokerto-putra'].length, 17);
  assert.equal(data['idn-l4-mangiwang'].length, 24);
  assert.equal(data['idn-l4-ps-kwarta-deli-serdang'].length, 14);
  assert.ok(data['idn-l4-ps-mojokerto-putra'].some((p) => p[0] === 'Riki Kambuaya'),
    'PSMP berisi pemain asli Wikipedia');
  Object.values(data).flat().forEach((p) => {
    assert.ok(p[0] && !/[{}[\]|]/.test(p[0]), 'nama bersih: ' + p[0]);
    assert.ok(['GK', 'DF', 'MF', 'FW'].includes(p[1]), 'posisi valid');
  });
});

test('kurva nilai: monoton, landai, bintang top dalam rentang', () => {
  const elite = { financeScale: 9 };
  const mk = (rating, age) => ({ rating, age: age || 25, potential: rating, contract: 3 });
  let prev = 0;
  for (let r = 55; r <= 92; r++) {
    const v = MG.marketValueFor(mk(r), elite);
    assert.ok(v > prev, 'monoton naik di rating ' + r);
    prev = v;
  }
  const v90 = MG.marketValueFor(mk(90), elite);
  // V2.9.3: kebijakan harga baru atas koreksi user — elite dunia
  // ratusan miliar mengikuti pasar nyata (bukan Rp20M, tidak wajib
  // triliunan). Rentang lama V2.7 (120-260M) diganti sadar.
  assert.ok(v90 > 350 * B && v90 < 800 * B,
    'bintang 90 elite Rp' + (v90 / B).toFixed(0) + 'M (kebijakan V2.9.3)');
  const v85 = MG.marketValueFor(mk(85), { financeScale: 7 });
  assert.ok(v85 > 40 * B && v85 < 130 * B, '85 Brasil Rp' + (v85 / B).toFixed(0) + 'M');
  const v75 = MG.marketValueFor(mk(75), { financeScale: 1 });
  assert.ok(v75 > 4 * B && v75 < 14 * B, '75 Indonesia Rp' + (v75 / B).toFixed(1) + 'M');
  const v62 = MG.marketValueFor(mk(62, 27), { financeScale: 0.08 });
  assert.ok(v62 > 80e6 && v62 < 600e6, '62 Liga 4 Rp' + (v62 / 1e6).toFixed(0) + 'jt');
  // Umur & potensial & kontrak berpengaruh masuk akal.
  assert.ok(MG.valueFor(mk(80, 24)) > MG.valueFor(mk(80, 33)), 'muda lebih mahal');
  assert.ok(MG.valueFor({ rating: 72, age: 20, potential: 88, contract: 3 }) >
            MG.valueFor(mk(72, 20)), 'potensial menaikkan nilai');
  assert.ok(MG.valueFor({ rating: 80, age: 25, potential: 80, contract: 1 }) <
            MG.valueFor({ rating: 80, age: 25, potential: 80, contract: 4 }),
    'kontrak pendek lebih murah');
});

test('bintang top terjangkau: budget AI elite & saldo karier elite', () => {
  const s = MG.newCareer({ manager: 'Bos', difficulty: 'normal',
    gameMode: 'normal', clubId: 'en-arsenal', seed: 2701 });
  const star = { rating: 90, age: 25, potential: 92, contract: 3 };
  const asking = MG.transferAskingPrice(s, 'en-arsenal', Object.assign(
    { id: 'x', name: 'Bintang', pos: 'FW', wage: 1e9, loyalty: 50,
      value: MG.marketValueFor(star, MG.clubData('en-arsenal')) }, star), 'en-chelsea', {});
  // V2.9.3: harga minta bintang 90 Premier League ratusan miliar
  // (kebijakan baru); saldo awal Arsenal menutup sebagian besar dan
  // sisanya usaha (jual pemain/cicilan), bukan belanja impulsif.
  assert.ok(asking > 400 * B && asking < 1200 * B,
    'harga minta bintang 90 Rp' + (asking / B).toFixed(0) + 'M');
  assert.ok(s.balance > asking * 0.5, 'saldo awal Arsenal Rp' + (s.balance / B).toFixed(0) +
    'M sepadan harga bintang top');
  const budget = MG.aiTransferBudget(s, 'en-chelsea');
  assert.ok(budget > 60 * B, 'budget AI elite Rp' + (budget / B).toFixed(0) + 'M nyata');
});

test('migrasi save lama: nilai eksponensial dihitung ulang, saldo utuh', () => {
  const s = MG.newCareer({ manager: 'Bos', difficulty: 'normal',
    gameMode: 'normal', clubId: 'persija', seed: 2702 });
  const p = s.clubs[s.userClubId].squad[0];
  p.rating = 90; p.potential = 90; p.age = 25;
  p.value = 48e12; p.releaseClause = 96e12; // nilai meledak formula lama
  delete s.valueV27;
  const balanceBefore = s.balance;
  const migrated = MG.migrateSaveData(JSON.parse(JSON.stringify(s)));
  const mp = migrated.clubs[migrated.userClubId].squad.find((x) => x.id === p.id);
  assert.ok(migrated.valueV27, 'flag valueV27');
  assert.ok(mp.value < 300 * B, 'nilai turun ke Rp' + (mp.value / B).toFixed(0) + 'M');
  assert.ok(mp.releaseClause >= mp.value * 1.2 && mp.releaseClause <= mp.value * 3,
    'klausul rilis wajar');
  assert.equal(migrated.balance, balanceBefore, 'saldo tidak disentuh migrasi');
  const again = MG.migrateSaveData(JSON.parse(JSON.stringify(migrated)));
  assert.equal(again.clubs[again.userClubId].squad.find((x) => x.id === p.id).value,
    mp.value, 'migrasi idempoten');
});

test('transfer AI semusim: tidak macet, budget tidak negatif meledak', () => {
  const s = MG.newCareer({ manager: 'Bos', difficulty: 'normal',
    gameMode: 'normal', clubId: 'persija', seed: 2703 });
  let guard = 0;
  while (!s.seasonOver && guard++ < 220) MG.playNextMatchday(s);
  assert.ok(s.seasonOver, 'musim selesai');
  const budgets = Object.values(s.transferMarket.aiBudgets || {});
  budgets.forEach((b) => assert.ok(b > -50 * B, 'budget AI tidak minus meledak'));
  const values = Object.values(s.clubs).flatMap((c) => c.squad.map((p) => p.value));
  assert.ok(Math.max(...values) < 500 * B,
    'nilai maks liga Rp' + (Math.max(...values) / B).toFixed(1) + 'M masuk akal');
});

test('karier Liga 4 klub skuad baru: pemain asli terinstansiasi', () => {
  const s = MG.newCareer({ manager: 'Bos', difficulty: 'normal',
    gameMode: 'normal', clubId: 'idn-l4-ps-mojokerto-putra', seed: 2704 });
  const squad = s.clubs[s.userClubId].squad;
  assert.ok(squad.some((p) => p.name === 'Riki Kambuaya' && p.real),
    'Riki Kambuaya asli di skuad PSMP');
  assert.ok(squad.filter((p) => p.pos === 'GK').length >= 2, 'GK cukup (fill)');
  assert.ok(s.balance > 0, 'saldo awal positif');
});

test('guard file V2.7: cache-bust 23, SW v3-20, zip & workflow', () => {
  assert.match(read('index.html'), /js\/generate\.js\?v=20261229-49/);
  assert.match(read('sw.js'), /manajer-garuda-v3-46/);
  assert.ok(fs.existsSync(path.join(root, 'v27-assets.zip')), 'v27-assets.zip ada');
  assert.match(read('.github/workflows/validate.yml'), /v27-assets\.zip/);
  assert.match(read('.github/workflows/validate.yml'), /tests\/ci-run\.js/);
  assert.match(read('.github/workflows/deploy.yml'), /v27-assets\.zip/);
});

console.log('\nv27: ' + passed + '/' + passed + ' lulus');
