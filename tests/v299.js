'use strict';
// Tes V2.9.9: tutorial awal, pencarian global (pemain/klub/negara/
// kompetisi, katalog lazy-load), indikator autosave (guard UI),
// sim cepat 1/4 pekan + berhenti pada keputusan penting, migrasi
// save lama. Jalankan: node tests/v299.js
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
['utils', 'data-clubs', 'data-expansion', 'data-indonesia-tiers', 'data-real',
 'icons', 'data-world', 'data-lower', 'data-southamerica', 'data-liga4', 'data-fifa','data-league-rules',
 'generate', 'engine', 'state', 'live', 'manager', 'crud', 'world',
 'commercial', 'academy', 'transfer', 'national', 'media', 'continental',
 'storage', 'feedback'].forEach((m) => require('../js/' + m + '.js'));
['sa-spl', 'us-mls', 'es-laliga', 'en-premier'].forEach((l) =>
  require('../data/players/' + l + '.js'));

const MG = globalThis.MG;
const root = path.join(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');
let passed = 0;
function test(name, fn) { fn(); passed++; console.log('ok -', name); }
const career = (clubId, seed) =>
  MG.newCareer({ manager: 'Bos', clubId: clubId || 'persib', seed });

test('tutorial: karier baru tampil, 5 langkah, lewati/selesai tersimpan', () => {
  const s = career('persib', 2991);
  assert.equal(MG.TUTORIAL_STEPS.length, 5);
  assert.deepEqual(MG.TUTORIAL_STEPS.map((x) => x.id),
    ['mode', 'lineup', 'pekan', 'transfer', 'klub']);
  assert.ok(MG.TUTORIAL_STEPS.every((x) => x.title && x.body && x.screen));
  assert.equal(MG.tutorialShouldShow(s), true, 'karier baru belum lihat');
  MG.completeTutorial(s, true);
  assert.equal(MG.tutorialShouldShow(s), false);
  assert.equal(s.tutorial.skipped, true);
  const s2 = career('persib', 2992);
  MG.completeTutorial(s2, false);
  assert.equal(s2.tutorial.seen, true);
  assert.equal(s2.tutorial.skipped, false);
});

test('pencarian global: Messi/Ronaldo katalog dari karier Indonesia', () => {
  const s = career('persib', 2993);
  const clubsBefore = Object.keys(s.clubs).length;
  const mes = MG.globalSearch(s, 'messi');
  const hit = mes.players.find((x) => x.name === 'Lionel Messi');
  assert.ok(hit, 'Messi ketemu global');
  assert.equal(hit.clubName, 'Inter Miami CF');
  assert.equal(hit.catalog, true);
  const ron = MG.globalSearch(s, 'cristiano ronaldo');
  assert.ok(ron.players.some((x) => x.name === 'Cristiano Ronaldo' &&
    x.clubName === 'Al Nassr'), 'Ronaldo ketemu global');
  assert.ok(!s.clubs['us-inter-miami-cf'],
    'pencarian tidak menginstansiasi Inter Miami ke save');
  assert.equal(Object.keys(s.clubs).length, clubsBefore,
    'jumlah klub aktif tidak berubah oleh pencarian');
  console.log('  Messi:', hit.clubName, 'rating', hit.rating,
    '| total hasil "messi":', mes.total);
});

test('pencarian global: klub, negara, kompetisi berkelompok', () => {
  const s = career('persib', 2994);
  const club = MG.globalSearch(s, 'persib');
  assert.ok(club.clubs.some((x) => x.clubId === 'persib' && x.isOwn));
  assert.ok(club.players.length > 0 || club.clubs.length > 0);
  const own = MG.globalSearch(s,
    s.clubs[s.userClubId].squad[0].name.split(' ').pop());
  assert.ok(own.players.length > 0, 'pemain aktif ketemu');
  const country = MG.globalSearch(s, 'spanyol');
  assert.ok(country.countries.some((x) => x.countryId === 'ES'));
  assert.ok(country.competitions.some((x) => x.countryId === 'ES'),
    'kompetisi Spanyol ikut tampil');
  const ucl = MG.globalSearch(s, 'ucl');
  assert.ok(ucl.competitions.some((x) => x.compKey === 'ucl' &&
    x.view === 'comp:ucl'), 'UCL ketemu');
  const fa = MG.globalSearch(s, 'piala fa');
  assert.ok(fa.competitions.some((x) => x.countryId === 'EN' &&
    x.kind === 'cup'), 'Piala FA ketemu: ' +
    fa.competitions.map((x) => x.name).join(', '));
  const empty = MG.globalSearch(s, 'zzzzqqqq');
  assert.equal(empty.total, 0);
  assert.equal(MG.globalSearch(s, 'x').total, 0, 'query 1 huruf kosong');
});

test('sim cepat 1 pekan: hasil, keuangan, matchday maju tepat 1', () => {
  const s = career('persib', 2995);
  const md0 = s.matchdayIndex;
  const sum = MG.fastSim(s, 1);
  assert.equal(sum.played, 1);
  assert.equal(s.matchdayIndex, md0 + 1);
  assert.equal(sum.results.length, 1);
  assert.equal(typeof sum.balanceDelta, 'number');
  assert.equal(sum.balanceAfter, s.balance);
  assert.ok(Array.isArray(sum.news) && Array.isArray(sum.injuries));
  console.log('  sim 1 pekan:', sum.results[0].bye ? sum.results[0].label
    : sum.results[0].homeName + ' ' + sum.results[0].homeGoals + '-' +
      sum.results[0].awayGoals + ' ' + sum.results[0].awayName,
    '| saldo delta', MG.fmtRp(sum.balanceDelta));
});

test('sim cepat 4 pekan: maju sampai 4, ringkasan lengkap', () => {
  const s = career('persib', 2996);
  // Bersihkan pemblokir awal agar sim panjang bisa jalan penuh.
  s.jobOffers = []; if (s.national) s.national.offers = [];
  MG.ensureTransferState(s);
  s.transferMarket.negotiations = s.transferMarket.negotiations
    .filter((n) => n.status !== 'active');
  s.pendingOffer = null;
  s.clubs[s.userClubId].squad.forEach((p) => {
    if (p.contract <= 1) p.contract = 2;
  });
  const md0 = s.matchdayIndex;
  const sum = MG.fastSim(s, 4);
  assert.ok(sum.played >= 1 && sum.played <= 4);
  assert.equal(s.matchdayIndex, md0 + sum.played);
  if (!sum.stopped) assert.equal(sum.played, 4, 'tanpa pemblokir = 4 pekan');
  console.log('  sim 4 pekan: jalan', sum.played,
    sum.stopped ? '| berhenti: ' + sum.stopped.label : '| penuh',
    '| berita baru', sum.newsCount, '| cedera baru', sum.injuries.length);
});

test('sim cepat berhenti: undangan timnas & tawaran transfer', () => {
  const s = career('persib', 2997);
  s.national = s.national || {};
  s.national.offers = [{ teamId: 'IDN' }];
  const md0 = s.matchdayIndex;
  const sum = MG.fastSim(s, 4);
  assert.equal(sum.played, 0, 'tidak jalan sebelum keputusan');
  assert.equal(s.matchdayIndex, md0);
  assert.equal(sum.stopped.type, 'national-offer');
  assert.equal(sum.stopped.screen, 'timnas');

  const s2 = career('persib', 2998);
  s2.jobOffers = []; if (s2.national) s2.national.offers = [];
  s2.pendingOffer = { playerId: 'x', playerName: 'Pemain Uji',
    buyerId: 'persija', buyerName: 'Persija', fee: 1e9 };
  MG.ensureTransferState(s2);
  const blockers = MG.fastSimBlockers(s2);
  assert.ok(blockers.some((b) => b.type === 'negotiation' ||
    b.type === 'offer'), 'tawaran transfer jadi pemblokir');
});

test('kontrak inti kritis terdeteksi, kontrak pelapis tidak', () => {
  const s = career('persib', 2999);
  const squad = s.clubs[s.userClubId].squad;
  squad.forEach((p) => { p.contract = 3; });
  const star = squad.slice().sort((a, b) => b.rating - a.rating)[0];
  star.contract = 1;
  let blockers = MG.fastSimBlockers(s);
  assert.ok(blockers.some((b) => b.type === 'contract' &&
    b.label.includes(star.name)), 'kontrak bintang kritis');
  star.contract = 3;
  const bench = squad.slice().sort((a, b) => a.rating - b.rating)[0];
  bench.contract = 1;
  blockers = MG.fastSimBlockers(s);
  assert.ok(!blockers.some((b) => b.type === 'contract'),
    'kontrak pemain pelapis tidak menghentikan sim');
});

test('migrasi save lama: tutorial tidak memaksa, berita sekali, idempoten', () => {
  const s = career('persib', 3000);
  const data = JSON.parse(JSON.stringify(s));
  delete data.tutorial; delete data.uxV299;
  MG.migrateSaveData(data);
  assert.equal(data.tutorial.seen, true, 'save lama dianggap sudah paham');
  assert.equal(MG.tutorialShouldShow(data), false);
  assert.ok(data.news.some((n) =>
    JSON.stringify(n).includes('V2.9.9')), 'berita migrasi');
  MG.migrateSaveData(data);
  assert.equal(data.news.filter((n) =>
    JSON.stringify(n).includes('Tutorial, pencarian global')).length, 1,
    'berita V2.9.9 tepat sekali');
});

test('guard UI tutorial/pencarian/autosave/sim + versi v41', () => {
  const ui = read('js/ui.js');
  ['Tutorial 1 Menit', 'tutorial-open', 'tutorial-skip', 'Pencarian Global',
   'global-search-open', 'global-q', 'globalSearchModal', 'Sim 1 Pekan',
   'Sim 4 Pekan', 'fast-sim', 'Ringkasan Sim Cepat', 'autosave-pill',
   'saveStatusHtml', 'Menyimpan', 'Gagal menyimpan'].forEach((t) =>
    assert.ok(ui.includes(t), 'UI memuat ' + t));
  const css = read('css/style.css');
  ['.autosave-pill', '.tutorial-dot', '.global-row', '.fast-sim-actions']
    .forEach((t) => assert.ok(css.includes(t), 'CSS memuat ' + t));
  const index = read('index.html');
  assert.ok((index.match(/20261230-52/g) || []).length >= 20,
    'cache-bust 39 di semua aset');
  assert.match(read('sw.js'), /manajer-garuda-v3-49/);
  assert.match(read('js/generate.js'), /DATA_VERSION = '20261230-52'/);
  assert.match(read('.github/workflows/validate.yml'), /tests\/ci-run\.js/);
});

console.log('\nV2.9.9: ' + passed + ' tes lolos.');
