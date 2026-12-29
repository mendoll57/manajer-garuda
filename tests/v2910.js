'use strict';
// Tes V2.9.10: lemari trofi + riwayat karier visual, ikon kondisi
// konsisten (guard UI), Penghargaan gabung Karier, berita rutin jadi
// ringkasan mingguan, pilihan berefek nol dihapus, migrasi save lama.
// Jalankan: node tests/v2910.js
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
const career = (clubId, seed) =>
  MG.newCareer({ manager: 'Bos', clubId: clubId || 'persib', seed });

test('lemari trofi: juara, runner-up, individu, klub, timnas, statistik', () => {
  const s = career('persib', 29101);
  s.managerProfile.matches = 40; s.managerProfile.wins = 20;
  s.managerProfile.draws = 10; s.managerProfile.losses = 10;
  s.managerProfile.points = 70; s.managerProfile.promotions = 1;
  s.history = [
    { season: 2025, userClubId: 'persib', position: 2, targetPos: 3,
      champion: 'persija', cupWinner: 'persib', cupName: 'Piala Indonesia',
      aseanWinner: null, continentalWinners: { 'acl-elite': 'persib' },
      superCupWinner: 'persib', superCupName: 'Piala Presiden',
      leagueName: 'Super League', promoted: [], relegated: [],
      awards: [
        { id: 'golden_boot', season: 2025, winnerName: 'Striker Persib',
          clubId: 'persib', value: '21 gol' },
        { id: 'player_of_season', season: 2025, winnerName: 'Pemain Lain',
          clubId: 'persija', value: '80 rating' }
      ] },
    { season: 2024, userClubId: 'psim', position: 1, targetPos: 5,
      champion: 'psim', cupWinner: 'persib', cupName: 'Piala Indonesia',
      continentalWinners: {}, leagueName: 'Championship',
      promoted: ['psim'], relegated: [], awards: [] }
  ];
  s.managerProfile.history = [
    { season: 2025, clubId: 'persib', clubName: 'Persib Bandung',
      position: 2, targetPos: 3, ratingAfter: 68 },
    { season: 2024, clubId: 'psim', clubName: 'PSIM Yogyakarta',
      position: 1, targetPos: 5, ratingAfter: 62 }
  ];
  s.awards = [
    { id: 'young_player', season: 2026, winnerName: 'Wonderkid Persib',
      clubId: 'persib', value: '9 gol' }
  ];
  s.national.history = [
    { season: 2025, comp: 'aff', compLabel: 'Piala AFF', teamId: 'IDN',
      champion: 'IDN', summary: 'JUARA PIALA AFF!' },
    { season: 2024, comp: 'asian', compLabel: 'Piala Asia', teamId: 'IDN',
      runnerUp: 'IDN', summary: 'Runner-up Piala Asia.' }
  ];
  const cab = MG.careerCabinet(s);
  const names = cab.trophies.map((x) => x.season + ' ' + x.name);
  assert.ok(names.includes('2025 Piala Indonesia'), names.join(', '));
  assert.ok(names.includes('2025 ACL Elite'), 'kontinental masuk lemari');
  assert.ok(names.includes('2025 Piala Presiden'), 'super cup masuk lemari');
  assert.ok(names.includes('2024 Championship'), 'juara liga klub lama');
  assert.ok(names.includes('2025 Piala AFF'), 'trofi timnas');
  assert.ok(cab.runnerUps.some((x) => x.season === 2025 &&
    x.name === 'Super League'), 'peringkat 2 = runner-up liga');
  assert.ok(cab.runnerUps.some((x) => x.name === 'Piala Asia'),
    'runner-up timnas');
  assert.equal(cab.individual.length, 2,
    'hanya penghargaan pemain klub user, bukan pemain klub lain');
  assert.ok(cab.individual.some((x) => x.winnerName === 'Wonderkid Persib'));
  assert.equal(cab.stats.winPct, 50);
  assert.equal(cab.stats.ppg, 1.75);
  assert.equal(cab.stats.clubs, 2, 'Persib (termasuk musim berjalan) + PSIM');
  assert.equal(cab.timeline[0].season, 2026, 'linimasa terbaru dulu');
  assert.ok(cab.timeline.some((r) => r.season === 2025 &&
    r.trophies.length >= 3 && r.national.length === 1));
  console.log('  trofi:', cab.stats.trophies, '| runner-up:',
    cab.stats.runnerUps, '| individu:', cab.stats.individual);
});

test('runner-up lama tidak dikarang bila final tidak tercatat', () => {
  const s = career('persib', 29102);
  s.history = [{ season: 2025, userClubId: 'persib', position: 3,
    champion: 'persija', cupWinner: 'persija', cupName: 'Piala Indonesia',
    continentalWinners: { ucl: 'real-madrid' }, awards: [] }];
  s.managerProfile.history = [{ season: 2025, clubId: 'persib',
    clubName: 'Persib Bandung', position: 3, targetPos: 2, ratingAfter: 60 }];
  const cab = MG.careerCabinet(s);
  assert.equal(cab.runnerUps.length, 0,
    'tidak ada bukti final/peringkat 2, tidak boleh mengarang');
});

test('akhir musim mencatat honours/runner-up terstruktur + 1 berita penghargaan', () => {
  const s = career('persib', 29103);
  s.cup.winner = 'persib';
  s.asean.winner = 'persija';
  s.asean.results = [{ homeId: 'persib', awayId: 'persija',
    homeGoals: 0, awayGoals: 1 }];
  MG.endSeason(s, MG.rng(s));
  const sum = s.seasonSummary;
  assert.ok(sum.honours.some((x) => x.key === 'piala'),
    'juara piala tercatat: ' + JSON.stringify(sum.honours));
  assert.ok(sum.runnerUps.some((x) => x.key === 'asean'),
    'runner-up ASEAN dari final tercatat');
  assert.equal(sum.userClubId, 'persib');
  const awardNews = MG.filterNews(s, 'semua')
    .filter((n) => /Penghargaan musim/.test(n.title));
  assert.equal(awardNews.length, 1, 'satu berita penghargaan, bukan empat');
  assert.equal(awardNews[0].importance, 'penting');
  assert.ok(MG.careerCabinet(s).trophies
    .some((x) => x.name === 'Piala Indonesia'));
});

test('berita rutin jadi satu ringkasan mingguan, penting tetap langsung', () => {
  const s = career('persib', 29104);
  s.news = [];
  MG.addNews(s, { cat: 'akademi', kind: 'info',
    title: 'Intake akademi tiba', body: 'Tiga prospek masuk U19.' });
  MG.addNews(s, { cat: 'dunia', kind: 'info',
    title: 'Kabar liga lain', body: 'Pemimpin klasemen berubah.' });
  MG.addNews(s, { cat: 'klub', kind: 'good',
    title: 'Fasilitas latihan selesai', body: 'Level naik.' });
  assert.equal(MG.filterNews(s, 'semua').length, 0,
    'rutin belum tampil satu-satu');
  assert.equal(MG.pendingDigestNews(s).length, 3);
  assert.equal(MG.newsUnreadCount(s), 0, 'antrean tidak menggelembungkan unread');
  MG.addNews(s, { cat: 'transfer', kind: 'offer',
    title: 'Tawaran masuk untuk bintangmu', body: 'Segera putuskan.' });
  MG.addNews(s, 'JUARA Piala Indonesia! Hadiah masuk kas.', 'good');
  const visible = MG.filterNews(s, 'semua');
  assert.equal(visible.length, 2, 'tawaran + juara langsung tampil');
  assert.ok(visible.every((n) => n.importance === 'penting'));
  const digest = MG.flushWeeklyNewsDigest(s, 'pekan uji');
  assert.ok(digest && digest.cat === 'ringkasan');
  assert.equal(digest.digestItems.length, 3);
  assert.deepEqual(digest.digestCats.sort(), ['akademi', 'dunia', 'klub']);
  assert.equal(MG.pendingDigestNews(s).length, 0);
  assert.equal(MG.flushWeeklyNewsDigest(s), null, 'flush idempoten, tidak dobel');
  assert.equal(MG.filterNews(s, 'ringkasan').length, 1);
  assert.equal(MG.filterNews(s, 'akademi').length, 1,
    'filter kategori menemukan ringkasan berisi kategori itu');
  assert.ok(JSON.stringify(digest).includes('Intake akademi tiba'),
    'isi rutin tidak hilang');
});

test('weeklyProcess menerbitkan ringkasan sekali, tengah pekan tidak', () => {
  const s = career('persib', 29105);
  s.news = [];
  MG.addNews(s, { cat: 'scout', kind: 'info', title: 'Laporan scout rutin',
    body: 'Tidak ada temuan besar.' });
  s._continentalMidweek = true;
  MG.weeklyProcess(s, MG.rng(s));
  delete s._continentalMidweek;
  assert.equal(MG.filterNews(s, 'ringkasan').length, 0,
    'tengah pekan kontinental tidak menerbitkan ringkasan');
  MG.weeklyProcess(s, MG.rng(s));
  assert.equal(MG.filterNews(s, 'ringkasan').length, 1,
    'pekan liga menerbitkan satu ringkasan');
});

test('pilihan berefek nol dihapus: fokus staff + latihan', () => {
  const s = career('persib', 29106);
  MG.STAFF_ROLES.forEach((role) => {
    assert.ok(!MG.STAFF_FOCUS[role.key].some((o) => o.key === 'seimbang'),
      role.key + ' tanpa seimbang');
    assert.ok(MG.STAFF_FOCUS[role.key].length >= 2);
  });
  s.staffFocus = { commercial: 'seimbang' };
  assert.equal(MG.staffFocusOf(s, 'commercial'),
    MG.STAFF_FOCUS.commercial[0].key, 'save lama jatuh ke fokus berefek');
  s.trainingFocus = 'seimbang';
  assert.equal(MG.trainingFocusOf(s), 'taktik');
  assert.ok(!MG.TRAINING_FOCUS_KEYS.includes('seimbang'));
  const ui = read('js/ui.js');
  assert.ok(!ui.includes("['seimbang','Seimbang'],['pemuda'"),
    'dropdown latihan tanpa Seimbang');
});

test('migrasi save lama: arsip utuh, fokus dipindah, berita sekali', () => {
  const s = career('persib', 29107);
  const data = JSON.parse(JSON.stringify(s));
  delete data.uxV2910;
  data.trainingFocus = 'seimbang';
  data.staffFocus = { commercial: 'seimbang', scout: 'seimbang' };
  data.news = [{ id: 'lama1', cat: 'akademi', kind: 'info',
    title: 'Berita rutin lama', body: 'Arsip lama.', season: 2026, md: 3,
    read: false, importance: 'rutin' }];
  const migrated = MG.migrateSaveData(data);
  assert.equal(migrated.trainingFocus, 'taktik');
  assert.notEqual(migrated.staffFocus.commercial, 'seimbang');
  assert.ok(MG.filterNews(migrated, 'semua')
    .some((n) => n.title === 'Berita rutin lama'),
    'arsip rutin lama tidak dihapus/digabung paksa');
  const migNews = migrated.news.filter((n) => /V2\.9\.10/.test(n.title));
  assert.equal(migNews.length, 1);
  assert.equal(migNews[0].importance, 'penting');
  const again = MG.migrateSaveData(JSON.parse(JSON.stringify(migrated)));
  assert.equal(again.news.filter((n) => /V2\.9\.10/.test(n.title)).length, 1,
    'migrasi idempoten');
});

test('guard UI: menu Penghargaan hilang, lemari di Karier, badge kondisi terpusat', () => {
  const ui = read('js/ui.js');
  assert.ok(!ui.includes("['penghargaan', 'award', 'Penghargaan']"),
    'menu Penghargaan terpisah dihapus');
  assert.ok(!ui.includes('function viewPenghargaan'),
    'halaman Penghargaan duplikat dihapus');
  assert.ok(ui.includes('penghargaan: viewKarier'),
    'tautan lama mendarat di Karier');
  assert.ok(ui.includes('Lemari Trofi') && ui.includes('Riwayat Karier Visual'));
  assert.ok(ui.includes('Arsip Penghargaan Liga'));
  assert.ok(ui.includes('saleBadges(p, { preview: !!opts.preview })'),
    'pratinjau katalog tanpa kondisi karangan');
  assert.ok((ui.match(/saleBadges\(/g) || []).length >= 10,
    'badge kondisi lewat saleBadges di banyak daftar');
  assert.ok(!ui.includes("html += achievementsHtml();\n    if (state.history.length)"),
    'Pencapaian/Sejarah tidak lagi duplikat di Kompetisi');
  const css = read('css/style.css');
  assert.ok(css.includes('.trophy-shelf') && css.includes('.career-timeline'));
});

test('versi v47 / SW v3-44 / cache-bust 20261230-52', () => {
  assert.ok(read('index.html').includes('20261230-52'));
  assert.ok(!read('index.html').includes('20261229-40'));
  assert.ok(read('sw.js').includes('manajer-garuda-v3-49'));
  assert.ok(read('js/generate.js').includes("DATA_VERSION = '20261230-52'"));
  assert.ok(read('.github/workflows/validate.yml').includes('tests/ci-run.js'));
});

console.log('\nV2.9.10: ' + passed + '/' + passed + ' tes lulus');
