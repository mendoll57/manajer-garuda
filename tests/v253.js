'use strict';
// Tes V2.5.3 (Fase E): Timnas Indonesia playable.
// Tawaran federasi, pemanggilan skuad, FIFA matchday di sela musim klub,
// Kualifikasi Piala Dunia bertahap, Piala Asia, Piala AFF, ranking,
// caps/gol, efek kembali ke klub, pecat/mundur timnas, migrasi save
// lama, siklus turnamen multi-musim, guard file.
// Jalankan: node tests/v253.js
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
require('../js/data-southamerica.js');
require('../js/data-liga4.js');
require('../js/generate.js');
require('../js/engine.js');
require('../js/state.js');
require('../js/live.js');
require('../js/manager.js');
require('../js/crud.js');
require('../js/world.js');
require('../js/commercial.js');
require('../js/academy.js');
require('../js/transfer.js');
require('../js/national.js');
require('../js/storage.js');

const MG = globalThis.MG;
const root = path.join(__dirname, '..');
let passed = 0;
function test(name, fn) { fn(); passed++; console.log('ok -', name); }
function career(seed, opts) {
  opts = Object.assign({}, opts || {});
  const wantNational = !!opts.nationalTeam; delete opts.nationalTeam;
  const s = MG.newCareer(Object.assign({ manager: 'Bos', difficulty: 'normal',
    gameMode: 'normal', clubId: 'persija', seed: seed || 253 }, opts));
  // V2.8.2: kursi Garuda tidak dari awal karier; simulasi tawaran
  // federasi di tengah karier (rating cukup + sudah 6 pekan liga).
  if (wantNational) {
    s.managerProfile.rating = 70; s.matchdayIndex = 8;
    MG.offerNationalJob(s, false); MG.acceptNationalJob(s);
  }
  return s;
}
function playAllNational(state) {
  let guard = 0, reports = [];
  while (MG.nextNationalFixture(state) && guard++ < 20) {
    const r = MG.playNationalFixture(state);
    assert.ok(r && r.res, 'laporan laga timnas');
    reports.push(r);
  }
  return reports;
}
function boostSquad(state, delta) {
  MG.nationalPool(state).forEach((e) => {
    e.player.rating = Math.max(40, Math.min(95, e.player.rating + delta));
    e.player.potential = Math.max(e.player.rating, e.player.potential);
  });
}

test('tawaran federasi berbasis rating: terima, tolak, mundur tanpa ganggu klub', () => {
  const s = career(2531);
  assert.equal(s.national.coach, false, 'belum pelatih timnas');
  assert.equal(MG.offerNationalJob(s, false), null, 'rating awal belum cukup untuk tawaran');
  s.managerProfile.rating = 70;
  assert.equal(MG.offerNationalJob(s, false), null,
    'rating cukup tapi belum 6 pekan: belum ditawari (tidak di awal)');
  s.matchdayIndex = 8;
  const offer = MG.offerNationalJob(s, false);
  assert.ok(offer && /rating/.test(offer.reason), 'tawaran muncul dengan alasan rating');
  assert.ok(s.news.some((n) => n.cat === 'timnas'), 'berita kategori Timnas');
  const declined = MG.declineNationalJob(s);
  assert.ok(declined.ok && !s.national.offer, 'tawaran bisa ditolak');
  assert.equal(MG.offerNationalJob(s, false), null, 'tidak ditawari lagi musim yang sama');
  MG.offerNationalJob(s, true);
  const accepted = MG.acceptNationalJob(s);
  assert.ok(accepted.ok && s.national.coach, 'tawaran diterima, rangkap jabatan');
  assert.equal(s.userClubId, 'persija', 'klub tetap sama');
  const resigned = MG.resignNational(s);
  assert.ok(resigned.ok && !s.national.coach && !s.sacked, 'mundur timnas tidak mengganggu klub');
  // V2.8.2: opsi sejak karier baru sudah dihapus; helper mensimulasikan
  // tawaran tengah karier.
  const s2 = career(2532, { nationalTeam: true });
  assert.ok(s2.national.coach, 'latih timnas lewat tawaran tengah karier');
  const s3 = MG.newCareer({ manager: 'Bos', difficulty: 'normal', gameMode: 'normal',
    clubId: 'persija', seed: 25321, nationalTeam: true });
  assert.equal(s3.national.coach, false, 'newCareer mengabaikan opsi timnas di awal');
});

test('pool Indonesia, auto-pick valid, panggil/coret, cedera tidak bisa dipanggil', () => {
  const s = career(2533, { nationalTeam: true });
  const pool = MG.nationalPool(s);
  assert.ok(pool.length > 500, 'pool besar dari database: ' + pool.length);
  assert.ok(pool.every((e) => e.player.nat === 'IDN' || e.player.nat === 'ID'),
    'semua pool berkewarganegaraan Indonesia');
  assert.ok(pool.some((e) => e.abroad), 'pemain Indonesia di klub luar negeri ikut pool');
  assert.ok(pool[0].player.rating >= pool[10].player.rating, 'pool terurut rating/form');
  MG.autoPickNationalSquad(s);
  const valid = MG.nationalSquadValid(s);
  assert.ok(valid.ok, 'auto-pick valid: ' + valid.problems.join(','));
  assert.ok(valid.size >= 23 && valid.size <= 26);
  assert.ok(valid.counts.GK >= 2 && valid.counts.DF >= 6 && valid.counts.MF >= 6 && valid.counts.FW >= 3);
  const ids = s.national.squad.slice();
  assert.equal(new Set(ids).size, ids.length, 'tidak ada pemain dobel di skuad');
  // Coret lalu panggil lagi.
  const first = ids[0];
  assert.ok(MG.toggleNationalCallup(s, first).ok);
  assert.ok(!s.national.squad.includes(first), 'pemain tercoret');
  assert.ok(MG.toggleNationalCallup(s, first).ok);
  assert.ok(s.national.squad.includes(first), 'pemain dipanggil lagi');
  // Cedera ditolak.
  const injured = pool.find((e) => !s.national.squad.includes(e.player.id));
  injured.player.injury = 3;
  const res = MG.toggleNationalCallup(s, injured.player.id);
  assert.ok(!res.ok && /cedera/.test(res.msg), 'pemain cedera tidak bisa dipanggil');
  // Filter posisi bekerja.
  assert.ok(MG.nationalPool(s, { pos: 'GK' }).every((e) => e.player.pos === 'GK'));
});

test('laga timnas: caps/gol tercatat, ranking berubah, pemain kembali lelah', () => {
  const s = career(2534, { nationalTeam: true });
  MG.autoPickNationalSquad(s);
  boostSquad(s, 12); // paksa menang untuk uji ranking naik
  const next = MG.nextNationalFixture(s);
  next.opponentId = 'TLS'; next.opponentName = 'Timor Leste';
  next.homeId = 'IDN'; next.awayId = 'TLS';
  const fitnessBefore = {};
  MG.nationalSquadEntries(s).forEach((e) => { fitnessBefore[e.player.id] = e.player.fitness; });
  const pointsBefore = s.national.points;
  const report = MG.playNationalFixture(s);
  assert.ok(report.national && report.res.events.length > 0, 'mesin live match dipakai');
  assert.ok(report.summary.homeGoals > report.summary.awayGoals, 'Garuda menang uji coba');
  assert.ok(s.national.points > pointsBefore, 'poin ranking naik setelah menang');
  const caps = Object.values(s.national.caps);
  assert.ok(caps.reduce((n, c) => n + c.caps, 0) >= 11, 'caps tercatat untuk yang bermain');
  assert.ok(caps.reduce((n, c) => n + c.goals, 0) >= 1, 'gol timnas tercatat');
  const tired = MG.nationalSquadEntries(s)
    .filter((e) => e.player.fitness < fitnessBefore[e.player.id]);
  assert.ok(tired.length >= 11, 'pemain kembali ke klub dengan kebugaran menurun');
  assert.ok(s.news.some((n) => n.cat === 'timnas' && /Indonesia/.test(n.title)), 'berita hasil timnas'); // V2.9.6 judul memakai nama tim
});

test('semusim klub penuh: FIFA matchday jalan, grup Kualifikasi PD selesai', () => {
  const s = career(2535, { nationalTeam: true });
  MG.autoPickNationalSquad(s);
  let guard = 0;
  while (!s.seasonOver && guard++ < 90) MG.playNextMatchday(s);
  assert.ok(s.seasonOver, 'musim klub selesai tanpa rusak oleh timnas');
  assert.equal(s.national.results.filter((r) => r.season === 2026).length, 8,
    '8 jendela internasional dimainkan');
  const table = MG.nationalGroupTable(s, 'wcq2');
  assert.equal(table.length, 4);
  assert.ok(table.every((t) => t.p === 6), 'grup Putaran 2 kandang-tandang lengkap');
  const pos = table.findIndex((t) => t.id === 'IDN') + 1;
  assert.equal(s.national.wcqStage3, pos <= 2, 'lolos Putaran 3 konsisten dengan posisi grup');
  assert.ok(s.national.history.some((h) => h.comp === 'wcq2'), 'riwayat kualifikasi tersimpan');
  assert.ok(s.national.ranking >= 8 && s.national.ranking <= 205, 'ranking masuk akal');
});

test('Piala Asia dan Piala AFF mencapai knockout', () => {
  // Piala Asia (musim siklus 2027), skuad diperkuat agar lolos grup.
  const s = career(2536, { nationalTeam: true });
  s.season = 2027; s.national.seasonPlanned = null; s.national.fixtures = [];
  MG.ensureNational(s);
  boostSquad(s, 14);
  MG.autoPickNationalSquad(s);
  playAllNational(s);
  assert.ok(s.national.results.some((r) => r.comp === 'asian' && /Perempat Final/.test(r.stage)),
    'Piala Asia mencapai perempat final');
  assert.ok(s.national.history.some((h) => h.comp === 'asian'), 'Piala Asia selesai tercatat');
  // Piala AFF (musim siklus 2028).
  const s2 = career(2537, { nationalTeam: true });
  s2.season = 2028; s2.national.seasonPlanned = null; s2.national.fixtures = [];
  s2.national.wcqStage3 = false;
  MG.ensureNational(s2);
  boostSquad(s2, 14);
  MG.autoPickNationalSquad(s2);
  playAllNational(s2);
  assert.ok(s2.national.results.some((r) => r.comp === 'aff' && /Semifinal/.test(r.stage)),
    'Piala AFF mencapai semifinal');
  assert.ok(s2.national.history.some((h) => h.comp === 'aff'), 'Piala AFF selesai tercatat');
});

test('federasi memecat pelatih timnas tanpa memecat dari klub', () => {
  const s = career(2538, { nationalTeam: true });
  MG.autoPickNationalSquad(s);
  boostSquad(s, -25); // skuad lemah melawan elite
  const next = MG.nextNationalFixture(s);
  next.opponentId = 'JPN'; next.opponentName = 'Jepang';
  next.homeId = 'JPN'; next.awayId = 'IDN'; next.comp = 'wcq2';
  s.national.federationConfidence = 8;
  s.national.pressure = 6;
  MG.playNationalFixture(s);
  assert.equal(s.national.coach, false, 'dipecat federasi setelah tekanan berkelanjutan');
  assert.equal(s.sacked, false, 'pekerjaan klub tidak hilang');
  assert.ok(s.news.some((n) => n.cat === 'timnas' && /memecat/.test(n.title)), 'berita pemecatan');
});

test('migrasi save lama: struktur timnas muncul, skuad klub utuh, tawaran bisa datang', () => {
  const s = career(2539);
  const squadBefore = Object.values(s.clubs).reduce((n, c) => n + c.squad.length, 0);
  s.managerProfile.rating = 70; s.matchdayIndex = 10; // karier sudah berjalan
  delete s.national;
  const raw = JSON.parse(JSON.stringify(MG.compactStateForSave(s)));
  const migrated = MG.migrateSaveData(MG.expandStateFromSave(raw));
  assert.ok(migrated && migrated.national, 'struktur timnas termigrasi');
  assert.ok(migrated.national.fixtures.length >= 8, 'jadwal siklus musim berjalan dibuat');
  assert.ok(migrated.national.offer, 'tawaran federasi muncul di karier berjalan (rating 70)');
  const squadAfter = Object.values(migrated.clubs).reduce((n, c) => n + c.squad.length, 0);
  assert.equal(squadAfter, squadBefore, 'tidak ada pemain klub hilang/dobel');
});

test('siklus turnamen 4 musim berjalan end-to-end', () => {
  const s = career(2540, { nationalTeam: true });
  boostSquad(s, 10);
  for (let season = 2026; season <= 2029; season++) {
    assert.equal(s.season, season);
    MG.autoPickNationalSquad(s);
    const reports = playAllNational(s);
    assert.ok(reports.length >= 5, 'musim ' + season + ' laga timnas dimainkan: ' + reports.length);
    if (season < 2029) MG.nextSeason(s);
  }
  const comps = s.national.history.map((h) => h.comp);
  assert.ok(comps.includes('wcq2'), 'Kualifikasi Putaran 2 tercatat');
  assert.ok(comps.includes('asian') || comps.includes('acq'), 'Piala Asia/kualifikasinya tercatat');
  assert.ok(comps.includes('aff'), 'Piala AFF tercatat');
  const totalCaps = Object.values(s.national.caps).reduce((n, c) => n + c.caps, 0);
  assert.ok(totalCaps >= 100, 'caps terakumulasi lintas musim: ' + totalCaps);
  assert.ok(s.national.results.length >= 20, 'hasil timnas terakumulasi');
});

test('guard file fase E: script, cache-bust 23, SW v3-20, UI timnas', () => {
  const index = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const sw = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
  const ui = fs.readFileSync(path.join(root, 'js/ui.js'), 'utf8');
  const validate = fs.readFileSync(path.join(root, '.github/workflows/validate.yml'), 'utf8');
  assert.match(index, /js\/national\.js\?v=20261229-47/, 'national.js dimuat cache-bust 23');
  assert.match(sw, /manajer-garuda-v3-44/, 'SW v3-20');
  assert.match(sw, /js\/national\.js/, 'national.js di precache SW');
  assert.match(ui, /\['timnas', 'flag', 'Timnas'\]/, 'menu Timnas di nav');
  assert.match(ui, /function viewTimnas/, 'layar Timnas ada');
  assert.match(ui, /\['timnas','Timnas'\]/, 'filter berita Timnas');
  assert.match(validate, /tests\/ci-run\.js/, 'validate menjalankan v253');
  assert.ok(!/font-size:\s*[0-9]px/.test(
    fs.readFileSync(path.join(root, 'css/style.css'), 'utf8')), 'tidak ada font <10px (aturan V2.6.3)');
});

console.log('\nv253: ' + passed + '/' + passed + ' lulus');
