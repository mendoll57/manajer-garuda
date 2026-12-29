'use strict';
// Tes V2.6.0: Copa Libertadores & Sudamericana playable — kualifikasi per
// negara, undian grup, grup kandang-tandang, playoff peringkat 3
// Libertadores, knockout dua leg sampai juara, hadiah dibayar, dunia
// latar untuk klub di luar Amerika Selatan, migrasi save lama, ekonomi
// semusim klub Brasil + kontinental, guard file/cache/SW/UI/font.
// Jalankan: node tests/v260.js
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
let passed = 0;
function test(name, fn) { fn(); passed++; console.log('ok -', name); }
function career(clubId, seed) {
  return MG.newCareer({ manager: 'Bos', difficulty: 'normal', gameMode: 'normal',
    clubId, seed: seed || 260 });
}
function playSeason(s) {
  let guard = 0;
  while (!s.seasonOver && guard++ < 220) MG.playNextMatchday(s);
  assert.ok(s.seasonOver, 'musim selesai');
}

test('kualifikasi: jatah per negara 32 + 32, zona posisi akurat', () => {
  const ranked = {};
  MG.SA_COUNTRIES.forEach((c) => { ranked[c] = MG.strengthRankedSA(c); });
  const qual = MG.continentalQualifiers(ranked);
  assert.equal(qual.lib.length, 32, 'Libertadores 32 klub');
  assert.equal(qual.suda.length, 32, 'Sudamericana 32 klub');
  assert.equal(new Set(qual.lib.concat(qual.suda)).size, 64, 'tidak ada klub dobel');
  assert.equal(qual.byCountry.BR.lib.length, 8);
  assert.equal(qual.byCountry.AR.lib.length, 8);
  assert.equal(qual.byCountry.CO.lib.length, 6);
  assert.equal(qual.byCountry.UY.suda.length, 6);
  assert.equal(qual.byCountry.CL.suda.length, 6);
  assert.equal(MG.continentalZone('BR', 8), 'lib');
  assert.equal(MG.continentalZone('BR', 9), 'suda');
  assert.equal(MG.continentalZone('BR', 15), 'suda');
  assert.equal(MG.continentalZone('BR', 16), null);
  assert.equal(MG.continentalZone('UY', 5), 'lib');
  assert.equal(MG.continentalZone('UY', 11), 'suda');
  assert.equal(MG.continentalZone('ID', 1), 'acl-elite', 'Indonesia zona ACL Elite V2.9.4');
  // Semua peserta dari tier-1 negaranya.
  qual.lib.concat(qual.suda).forEach((id) => {
    const club = MG.clubData(id);
    assert.ok(MG.SA_COUNTRIES.includes(club.country), id + ' Amerika Selatan');
    assert.equal(club.tier, 1, id + ' tier-1');
  });
});

test('undian grup: 8 grup isi 4, sesama negara dihindari', () => {
  const s = career('br-flamengo', 2601);
  for (const key of ['lib', 'suda']) {
    const comp = s.continental[key];
    assert.equal(comp.groups.length, 8, key + ' 8 grup');
    let conflicts = 0;
    const seen = new Set();
    comp.groups.forEach((g) => {
      assert.equal(g.clubs.length, 4, g.name + ' isi 4');
      const countries = g.clubs.map((id) => MG.clubData(id).country);
      conflicts += countries.length - new Set(countries).size;
      g.clubs.forEach((id) => { assert.ok(!seen.has(id), id + ' tidak dobel'); seen.add(id); });
    });
    assert.equal(seen.size, 32);
    assert.ok(conflicts <= 2, key + ' konflik sesama negara minimal: ' + conflicts);
  }
  assert.ok(s.continental.userComps.includes('lib'), 'Flamengo (terkuat Brasil) lolos Libertadores');
  assert.ok(s.fixtures.filter((f) => f.type === 'kontinental').length >= 14,
    '14 ronde kontinental + CWC tengah pekan tersisip di kalender');
  assert.ok(s.news.some((n) => /Copa Libertadores: .* di Grup/.test(n.title)), 'berita undian');
  assert.ok(s.financeLog.some((f) => /Hadiah partisipasi/.test(f.label)), 'hadiah partisipasi dibayar');
});

test('klub Sudamericana: lolos tier kedua, kalender kontinental ada', () => {
  const sudaClub = MG.strengthRankedSA('BR')[8]; // peringkat 9 Brasil
  const s = career(sudaClub, 2602);
  assert.ok(s.continental.userComps.includes('suda'), sudaClub + ' di Sudamericana');
  assert.ok(s.fixtures.filter((f) => f.type === 'kontinental').length >= 14);
  const group = s.continental.suda.groups.find((g) => g.clubs.includes(sudaClub));
  assert.ok(group, 'klub user ada di grup Sudamericana');
});

test('klub Indonesia kini main kontinental Asia; Lib/Suda latar tetap juara', () => {
  const s = career('persija', 2603);
  // V2.9.4: Persija (peringkat kekuatan 2 Indonesia) lolos ACL Two.
  assert.ok(s.continental.userComps.includes('acl-two'), 'Persija di ACL Two');
  assert.equal(s.fixtures.filter((f) => f.type === 'kontinental').length, 15,
    'jadwal kontinental tengah pekan ada');
  assert.ok(!s.clubs['br-flamengo'], 'peserta latar tidak diinstansiasi (save ramping)');
  MG.finishContinentalBackground(s, MG.rng(s));
  assert.ok(s.continental.lib.winner, 'juara Libertadores latar tercatat');
  assert.ok(s.continental.suda.winner, 'juara Sudamericana latar tercatat');
  const playoff = s.continental.suda.ties.filter((t) => t.stage === 'Playoff');
  assert.equal(playoff.length, 8, '8 tie playoff peringkat 3 Libertadores vs runner-up Sudamericana');
  assert.ok(playoff.every((t) => t.winner), 'semua playoff ada pemenang');
  const r16 = s.continental.suda.ties.filter((t) => t.stage === '16 Besar');
  assert.equal(r16.length, 8, '16 besar Sudamericana terbentuk');
  assert.ok(s.news.some((n) => /juara Copa Libertadores/.test((n.title || '') + ' ' + (n.body || ''))),
    'berita ringkas juara latar');
});

test('juara bertahan dapat jatah Libertadores musim depan', () => {
  const s = career('persija', 2604);
  const weakUY = MG.strengthRankedSA('UY')[15];
  const weakCL = MG.strengthRankedSA('CL')[15];
  s.continental.lib.winner = weakUY;
  s.continental.suda.winner = weakCL;
  const next = MG.computeContinentalNext(s, MG.rng(s));
  assert.equal(next.forSeason, s.season + 1);
  assert.equal(next.lib.length, 32);
  assert.equal(next.suda.length, 32);
  assert.equal(new Set(next.lib.concat(next.suda)).size, 64, 'tetap tanpa dobel');
  assert.ok(next.lib.includes(weakUY), 'juara Libertadores bertahan lolos lagi');
  assert.ok(next.lib.includes(weakCL), 'juara Sudamericana naik ke Libertadores');
});

test('migrasi save lama: kontinental di-seed musim berjalan (V2.9.4)', () => {
  const s = career('br-flamengo', 2605);
  const snapshot = JSON.parse(JSON.stringify(s));
  delete snapshot.continental;
  delete snapshot.continentalNext;
  delete snapshot.continentalCoef;
  const migrated = MG.migrateSaveData(snapshot);
  assert.equal(migrated.continental.pending, false, 'turnamen musim berjalan di-seed');
  assert.ok(migrated.continental.comps.ucl, 'semua kompetisi ada');
  assert.ok(migrated.news.some((n) => /Kompetisi kontinental kini dimainkan/.test(n.title)),
    'berita penjelasan migrasi');
  assert.equal(migrated.clubs['br-flamengo'].squad.length,
    s.clubs['br-flamengo'].squad.length, 'tidak ada pemain hilang');
  assert.ok(migrated.continental.userComps.includes('lib'), 'Flamengo lolos Libertadores');
  MG.nextSeason(migrated);
  assert.equal(migrated.continental.pending, false, 'turnamen jalan musim berikutnya');
  assert.ok(migrated.fixtures.filter((f) => f.type === 'kontinental').length >= 14);
});

test('semusim Brasil + kontinental: grup, knockout dua leg, juara, hadiah, ekonomi', () => {
  const s = career('br-flamengo', 2606);
  MG.signAllCommercialSlots(s);
  if (MG.sellSeasonTickets) MG.sellSeasonTickets(s);
  const start = s.balance;
  playSeason(s);
  const cont = s.continental;
  // Fase grup lengkap kandang-tandang: tiap grup 12 laga.
  for (const key of ['lib', 'suda']) {
    cont[key].groups.forEach((g) => assert.equal(g.results.length, 12,
      key + ' ' + g.name + ' 12 laga grup'));
    assert.ok(cont[key].winner, key + ' ada juara');
    assert.equal(cont[key].finished, true);
    const final = cont[key].ties.find((t) => t.stage === 'Final');
    assert.ok(final && final.neutral && final.winner === cont[key].winner,
      key + ' final netral menentukan juara');
    // Knockout dua leg: agregat konsisten dengan pemenang.
    cont[key].ties.filter((t) => t.stage === 'Perempat Final').forEach((t) => {
      assert.ok(t.leg1 && t.leg2, 'dua leg dimainkan');
      assert.ok(t.winner === t.teamA || t.winner === t.teamB);
      if (t.aggA !== t.aggB) assert.equal(t.winner, t.aggA > t.aggB ? t.teamA : t.teamB);
      else assert.ok(t.penalties, 'agregat imbang ditentukan penalti');
    });
  }
  assert.equal(s.seasonSummary.libWinner, cont.lib.winner, 'juara tercatat di ringkasan musim');
  assert.equal(s.seasonSummary.sudaWinner, cont.suda.winner);
  assert.ok(s.continentalNext && s.continentalNext.forSeason === s.season + 1,
    'jatah musim depan dihitung dari posisi liga');
  const prizeLogs = s.financeLog.filter((f) => /Libertadores|Sudamericana/.test(f.label));
  assert.ok(prizeLogs.length >= 1, 'hadiah kontinental masuk log keuangan');
  console.log('  ekonomi Flamengo + kontinental', MG.fmtRp(start), '->', MG.fmtRp(s.balance),
    '| juara Lib:', MG.clubData(cont.lib.winner).name,
    '| juara Suda:', MG.clubData(cont.suda.winner).name,
    '| tahap user:', cont.lib.userStage || cont.suda.userStage);
  assert.ok(s.balance > 0, 'ekonomi tetap positif dengan slot komersial terisi');
  // Musim berikutnya kualifikasi dari posisi liga, bukan kekuatan.
  MG.nextSeason(s);
  assert.match(s.continental.source, /posisi liga/);
  assert.ok(s.fixtures.filter((f) => f.type === 'kontinental').length >=
    (s.continental.userComps.length ? 14 : 0));
});

test('hadiah Libertadores jauh lebih besar dari Sudamericana', () => {
  const s = career('br-flamengo', 2607);
  const libWin = MG.continentalPrize(s, 'lib', 'juara');
  const sudaWin = MG.continentalPrize(s, 'suda', 'juara');
  assert.ok(libWin > sudaWin * 2.5, 'Libertadores >> Sudamericana');
  assert.ok(MG.continentalPrize(s, 'lib', 'semifinal') > MG.continentalPrize(s, 'lib', '16'),
    'makin jauh makin besar');
  assert.equal(MG.ticketPriceFor(s, 'kontinental'),
    MG.ensureCommercial(s).ticketPrices.kontinental, 'tiket kontinental memakai slot existing');
});

test('guard file V2.6.0: script, cache-bust 23, SW v3-20, UI kontinental', () => {
  const index = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const sw = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
  const ui = fs.readFileSync(path.join(root, 'js/ui.js'), 'utf8');
  const css = fs.readFileSync(path.join(root, 'css/style.css'), 'utf8');
  assert.match(index, /js\/continental\.js\?v=20261230-50/, 'continental.js dimuat cache-bust 23');
  assert.ok(!/20261228-19/.test(index), 'tidak ada cache-bust lama');
  assert.match(sw, /manajer-garuda-v3-47/, 'SW v3-20');
  assert.match(sw, /js\/continental\.js/, 'continental.js di precache SW');
  // V2.8.1: kartu kontinental dirender per tab (user di Kompetisi
  // Saya, non-user di Kompetisi Lain) lewat loop ['lib','suda'].
  assert.match(ui, /CONTINENTAL_KEYS/, 'dropdown semua kompetisi kontinental');
  assert.match(ui, /continentalCompHtml\(kompetisiView\.slice\(5\)\)/, 'halaman per kompetisi');
  assert.match(ui, /cont\.userComps\.forEach/, 'kompetisi user di halaman utama');
  // V2.8.1: label zona kini dari MG.standingsZones (state.js) +
  // legenda marker di ui.js.
  const stateJs = fs.readFileSync(path.join(root, 'js/state.js'), 'utf8');
  assert.match(stateJs, /Copa Libertadores \(dimainkan\)/, 'label zona kualifikasi di klasemen');
  assert.match(ui, /zone-legend/, 'legenda zona di klasemen');
  assert.match(ui, /nextContinentalFixture/, 'strip perhatian laga kontinental');
  assert.ok(!/font-size:\s*[0-9]px/.test(css), 'tidak ada font CSS <10px (aturan V2.6.3)');
});

console.log('\nv260: ' + passed + ' tes lulus');
