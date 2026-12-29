'use strict';
// Tes V2.6.2: Piala Dunia dimainkan (32 tim adaptasi berlabel, grup +
// knockout, playoff antarkonfederasi, dunia latar bila tidak lolos,
// migrasi save lama) + format Apertura/Clausura Argentina/Uruguay/
// Kolombia (juara tiap turnamen, Final Liga, tabel tahunan, antrean
// kualifikasi kontinental, promosi/degradasi, ekonomi, guard file).
// Jalankan: node tests/v262.js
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
function career(clubId, seed, opts) {
  opts = Object.assign({}, opts || {});
  const wantNational = !!opts.nationalTeam; delete opts.nationalTeam;
  const s = MG.newCareer(Object.assign({ manager: 'Bos', difficulty: 'normal',
    gameMode: 'normal', clubId, seed: seed || 262 }, opts));
  if (wantNational) { // V2.8.2: tawaran federasi tengah karier
    s.managerProfile.rating = 70; s.matchdayIndex = 8;
    MG.offerNationalJob(s, false); MG.acceptNationalJob(s);
  }
  return s;
}
function playSeason(s) {
  let guard = 0;
  while (!s.seasonOver && guard++ < 220) MG.playNextMatchday(s);
  assert.ok(s.seasonOver, 'musim selesai tanpa macet');
}
function boostGaruda(s, delta) {
  MG.nationalPool(s).forEach((e) => {
    e.player.rating = Math.max(40, Math.min(96, e.player.rating + delta));
    e.player.potential = Math.max(e.player.rating, e.player.potential);
  });
}
function jumpToDeterminationSeason(s, qualified) {
  s.season = 2029;
  s.national.seasonPlanned = null;
  s.national.fixtures = [];
  s.national.wcqStage3 = true;
  s.national.worldCupQualified = !!qualified;
  MG.ensureNational(s);
  return s;
}

test('peserta Piala Dunia: 32 tim, jatah konfederasi, undian grup wajar', () => {
  const s = career('persija', 2621, { nationalTeam: true });
  const rng = MG.rng(s);
  const participants = MG.worldCupParticipants(rng, true);
  assert.equal(participants.length, 32, '32 peserta');
  assert.equal(new Set(participants).size, 32, 'tidak ada tim dobel');
  assert.ok(participants.includes('IDN'), 'Indonesia ikut bila lolos');
  const byConfed = {};
  participants.forEach((id) => {
    const c = MG.nationalTeam(id).confed;
    byConfed[c] = (byConfed[c] || 0) + 1;
  });
  assert.deepEqual(byConfed, { UEFA: 13, CONMEBOL: 6, CAF: 5, AFC: 5, CONCACAF: 3 },
    'jatah konfederasi sesuai label adaptasi');
  const noIdn = MG.worldCupParticipants(MG.rng(s), false);
  assert.equal(noIdn.length, 32);
  assert.ok(!noIdn.includes('IDN'), 'tanpa Indonesia bila tidak lolos');
  // Kekuatan elite dunia di atas Garuda, berjenjang masuk akal.
  assert.ok(MG.nationalTeam('ARG').strength >= 88);
  assert.ok(MG.nationalTeam('FRA').strength >= 87);
  assert.ok(MG.nationalTeam('BRA').strength >= 86);
  assert.ok(MG.nationalTeam('IDN').strength < MG.nationalTeam('JPN').strength);
  jumpToDeterminationSeason(s, true);
  const wc = s.national.worldCup;
  assert.ok(wc && wc.groups.length === 8, '8 grup');
  wc.groups.forEach((g) => {
    assert.equal(g.teams.length, 4, g.name + ' isi 4');
    const confeds = g.teams.map((id) => MG.nationalTeam(id).confed);
    assert.ok(confeds.filter((c) => c === 'UEFA').length <= 2, g.name + ' UEFA maks 2');
    ['CONMEBOL', 'CAF', 'AFC', 'CONCACAF'].forEach((c) => {
      assert.ok(confeds.filter((x) => x === c).length <= 1, g.name + ' ' + c + ' maks 1');
    });
  });
});

test('lolos Piala Dunia: turnamen dimainkan sampai juara, caps & hadiah', () => {
  const s = jumpToDeterminationSeason(career('persija', 2622, { nationalTeam: true }), true);
  const wc = s.national.worldCup;
  assert.ok(wc.indonesiaQualified && !wc.background, 'mode playable');
  const wcFixtures = s.national.fixtures.filter((f) => f.comp === 'worldcup');
  assert.equal(wcFixtures.length, 3, '3 laga grup Indonesia terjadwal');
  assert.ok(s.news.some((n) => /Undian Piala Dunia/.test(n.title)), 'berita undian');
  boostGaruda(s, 18);
  MG.autoPickNationalSquad(s);
  const balanceBefore = s.balance;
  let guard = 0, played = 0;
  while (MG.nextNationalFixture(s) && guard++ < 25) {
    const f = MG.nextNationalFixture(s);
    const report = MG.playNationalFixture(s);
    assert.ok(report && report.res, 'laporan laga ' + f.label);
    if (f.comp === 'worldcup') played++;
  }
  assert.ok(played >= 3, 'laga Piala Dunia dimainkan: ' + played);
  MG.finishWorldCup(s);
  assert.ok(wc.finished && wc.champion, 'ada juara Piala Dunia');
  assert.ok(wc.ties.some((t) => t.stage === 'Final' && t.played), 'final dimainkan');
  assert.ok(s.national.history.some((h) => h.comp === 'worldcup'), 'riwayat Piala Dunia');
  const caps = Object.values(s.national.caps).reduce((n, c) => n + c.caps, 0);
  assert.ok(caps >= 33, 'caps berlanjut di Piala Dunia: ' + caps);
  assert.ok(s.financeLog.some((f) => /Piala Dunia/.test(f.label)),
    'bonus federasi Piala Dunia masuk log keuangan');
  // V2.8.3: stream RNG karier berubah (marketplace staff 4 kandidat/peran),
  // saldo net selama turnamen bisa turun oleh beban rutin; yang dibuktikan
  // adalah bonus federasinya sendiri positif masuk kas.
  const wcBonus = s.financeLog.filter((f) => /Piala Dunia/.test(f.label))
    .reduce((a, f) => a + f.amount, 0);
  assert.ok(wcBonus > 0, 'bonus Piala Dunia positif masuk kas: ' + wcBonus);
  assert.ok(Number.isFinite(s.balance) && s.balance >= balanceBefore);
  console.log('  Piala Dunia: juara', MG.nationalTeam(wc.champion).name,
    '| Indonesia terhenti di', wc.indonesiaStage, '| laga dimainkan', played);
});

test('tidak lolos: Piala Dunia dunia latar sampai juara, bisa dilihat', () => {
  const s = career('persija', 2623, {});
  s.season = 2029;
  s.national.seasonPlanned = null;
  s.national.fixtures = [];
  s.national.wcqStage3 = false;
  MG.ensureNational(s);
  const wc = s.national.worldCup;
  assert.ok(wc && wc.background && !wc.indonesiaQualified, 'mode dunia latar');
  assert.ok(!wc.participants.includes('IDN'));
  assert.equal(s.national.fixtures.filter((f) => f.comp === 'worldcup').length, 0,
    'tidak ada fixture Indonesia');
  MG.finishWorldCup(s);
  assert.ok(wc.finished && wc.champion, 'juara latar ditentukan');
  assert.ok(s.news.some((n) => /juara Piala Dunia/.test(n.title)), 'berita juara');
  assert.match(MG.worldCupStatus(s), /juara/, 'status bisa ditampilkan di UI');
  wc.groups.forEach((g, gi) => {
    const table = MG.worldCupGroupTable(s, gi);
    assert.ok(table.every((t) => t.p === 3), g.name + ' grup lengkap');
  });
});

test('playoff antarkonfederasi: lawan non-Asia, menang = lolos + turnamen dibuat', () => {
  const s = career('persija', 2624, { nationalTeam: true });
  s.season = 2029;
  s.national.seasonPlanned = 2029;
  s.national.fixtures = [];
  s.national.wcqStage3 = true;
  s.national.worldCupQualified = false;
  s.national.worldCup = null;
  // Grup Putaran 3 rekayasa: Indonesia terkunci peringkat 3 apa pun
  // hasil laga terakhirnya.
  const group = ['JPN', 'KOR', 'IDN', 'IRQ', 'OMA', 'CHN'];
  const rounds = MG.roundRobin(group, 1);
  const groupFixtures = [];
  rounds.forEach((round, r) => round.forEach((m) => {
    groupFixtures.push({ round: r, homeId: m[0], awayId: m[1], played: true,
      homeGoals: 0, awayGoals: 0 });
  }));
  // Skor: JPN & KOR menang terus, IDN menang atas tim bawah, kalah dari atas.
  groupFixtures.forEach((g) => {
    const rank = (id) => group.indexOf(id);
    if (rank(g.homeId) < rank(g.awayId)) { g.homeGoals = 3; g.awayGoals = 0; }
    else { g.homeGoals = 0; g.awayGoals = 3; }
  });
  const lastIdn = groupFixtures.filter((g) => g.homeId === 'IDN' || g.awayId === 'IDN').pop();
  lastIdn.played = false; lastIdn.homeGoals = null; lastIdn.awayGoals = null;
  s.national.comps.wcq3 = { comp: 'wcq3', season: 2029, group, legs: 1,
    groupFixtures, stage: 'Grup', finished: false, qualified: null,
    champion: null, knockoutResults: [], pendingFixtures: [] };
  const oppId = lastIdn.homeId === 'IDN' ? lastIdn.awayId : lastIdn.homeId;
  s.national.fixtures.push({
    id: 'nf-test-wcq3', season: 2029, slot: 2, dueMd: 11, comp: 'wcq3',
    stage: 'Grup — laga 5', label: 'Kualifikasi Piala Dunia AFC — Putaran 3 — Grup',
    homeId: lastIdn.homeId, awayId: lastIdn.awayId, opponentId: oppId,
    opponentName: MG.nationalTeam(oppId).name, neutral: false, knockout: false,
    groupRound: lastIdn.round, played: false, result: null
  });
  boostGaruda(s, 10);
  MG.autoPickNationalSquad(s);
  MG.playNationalFixture(s, 'nf-test-wcq3');
  const playoff = s.national.fixtures.find((f) => /Playoff/.test(f.stage) && !f.played);
  assert.ok(playoff, 'playoff terjadwal dari peringkat 3-4');
  assert.notEqual(MG.nationalTeam(playoff.opponentId).confed, 'AFC',
    'lawan playoff antarkonfederasi: ' + playoff.opponentName);
  boostGaruda(s, 14);
  MG.autoPickNationalSquad(s);
  MG.playNationalFixture(s, playoff.id);
  assert.ok(s.national.worldCupQualified, 'menang playoff = lolos Piala Dunia');
  assert.ok(s.national.worldCup && s.national.worldCup.indonesiaQualified,
    'turnamen Piala Dunia playable dibuat');
  assert.equal(s.national.fixtures.filter((f) => f.comp === 'worldcup' && !f.played).length, 3,
    'laga grup Piala Dunia terjadwal');
});

test('migrasi save lama: Piala Dunia muncul, Apertura tidak retroaktif', () => {
  // Save lama musim penentuan sudah lolos, belum ada objek Piala Dunia.
  const s = jumpToDeterminationSeason(career('persija', 2625, { nationalTeam: true }), true);
  delete s.national.worldCup;
  s.national.fixtures = s.national.fixtures.filter((f) => f.comp !== 'worldcup');
  const raw = JSON.parse(JSON.stringify(MG.compactStateForSave(s)));
  const migrated = MG.migrateSaveData(MG.expandStateFromSave(raw));
  assert.ok(migrated.national.worldCup, 'turnamen Piala Dunia termigrasi');
  assert.ok(migrated.national.worldCup.indonesiaQualified);
  assert.equal(migrated.national.fixtures.filter((f) => f.comp === 'worldcup').length, 3);
  // Save lama Argentina di tengah musim: format lama sampai musim selesai.
  const ar = career('ar-river-plate', 2626);
  delete ar.splitSeason;
  ar.fixtures = ar.fixtures.filter((f) => f.type !== 'final-liga');
  ar.fixtures.forEach((f) => { if (f.type === 'liga') f.phase = null; });
  const rawAr = JSON.parse(JSON.stringify(MG.compactStateForSave(ar)));
  const migAr = MG.migrateSaveData(MG.expandStateFromSave(rawAr));
  assert.ok(!MG.splitSeasonActive(migAr), 'musim berjalan tidak dirombak retroaktif');
  assert.equal(migAr.fixtures.filter((f) => f.type === 'final-liga').length, 0);
  MG.nextSeason(migAr);
  assert.ok(MG.splitSeasonActive(migAr), 'Apertura/Clausura mulai musim berikutnya');
  assert.equal(migAr.fixtures.filter((f) => f.type === 'final-liga').length, 1);
});

test('Argentina semusim: Apertura/Clausura, final, degradasi, antrean Lib, ekonomi', () => {
  const s = career('ar-river-plate', 2627);
  assert.ok(MG.splitSeasonActive(s), 'format split aktif');
  assert.equal(s.fixtures.filter((f) => f.phase === 'apertura').length, 15);
  assert.equal(s.fixtures.filter((f) => f.phase === 'clausura').length, 14);
  assert.equal(s.fixtures.filter((f) => f.type === 'final-liga').length, 1);
  MG.signAllCommercialSlots(s);
  if (MG.sellSeasonTickets) MG.sellSeasonTickets(s);
  const start = s.balance;
  playSeason(s);
  const split = s.splitSeason;
  assert.ok(split.aperturaChampion && split.clausuraChampion, 'juara tiap turnamen ada');
  assert.ok(split.champion, 'juara musim dari Final Liga / sapu bersih');
  assert.ok(split.champion === split.aperturaChampion ||
    split.champion === split.clausuraChampion, 'juara musim adalah juara turnamen');
  assert.equal(s.seasonSummary.champion, split.champion, 'ringkasan musim memakai juara final');
  assert.equal(s.seasonSummary.aperturaChampion, split.aperturaChampion);
  assert.equal(s.seasonSummary.relegated.length, 2, 'degradasi Argentina 2 dari tabel tahunan');
  const ranking = MG.splitSeasonRanking(s);
  assert.equal(ranking[0], split.aperturaChampion, 'juara Apertura antre pertama');
  assert.ok(ranking.slice(0, 2).includes(split.clausuraChampion),
    'juara Clausura antre depan');
  assert.ok(s.continentalNext.lib.includes(split.aperturaChampion),
    'juara Apertura lolos Libertadores');
  assert.ok(s.continentalNext.lib.includes(split.clausuraChampion),
    'juara Clausura lolos Libertadores');
  const tables = MG.splitSeasonTables(s);
  assert.ok(tables.annual.every((t) => t.p === 29), 'tabel tahunan 29 laga');
  assert.ok(tables.apertura.every((t) => t.p === 15), 'Apertura 15 laga');
  console.log('  Argentina: Apertura', MG.clubData(split.aperturaChampion).name,
    '| Clausura', MG.clubData(split.clausuraChampion).name,
    '| juara', MG.clubData(split.champion).name,
    '| ekonomi', MG.fmtRp(start), '->', MG.fmtRp(s.balance));
  assert.ok(s.balance > 0, 'ekonomi tetap positif dengan slot terisi');
  MG.nextSeason(s);
  assert.ok(MG.splitSeasonActive(s), 'format split berlanjut musim depan');
  assert.equal(s.leagueIds.length, 30, 'piramida Argentina utuh');
});

test('Uruguay & Kolombia semusim selesai; Brasil/Chile tetap format biasa', () => {
  for (const clubId of ['uy-penarol', 'co-atletico-nacional']) {
    const s = career(clubId, 2628);
    assert.ok(MG.splitSeasonActive(s), clubId + ' split aktif');
    MG.signAllCommercialSlots(s);
    if (MG.sellSeasonTickets) MG.sellSeasonTickets(s);
    const start = s.balance;
    playSeason(s);
    assert.ok(s.splitSeason.aperturaChampion && s.splitSeason.clausuraChampion,
      clubId + ' juara turnamen ada');
    assert.ok(s.splitSeason.champion, clubId + ' juara musim ada');
    assert.ok(s.continentalNext.lib.includes(s.splitSeason.aperturaChampion),
      clubId + ' juara Apertura ke Libertadores');
    console.log(' ', clubId, 'juara', MG.clubData(s.splitSeason.champion).name,
      '| ekonomi', MG.fmtRp(start), '->', MG.fmtRp(s.balance));
    assert.ok(s.balance > 0, clubId + ' ekonomi positif dengan slot terisi');
    MG.nextSeason(s);
    assert.ok(MG.splitSeasonActive(s), clubId + ' split musim depan');
  }
  for (const clubId of ['br-flamengo', 'cl-colo-colo']) {
    const s = career(clubId, 2629);
    assert.ok(!s.splitSeason, clubId + ' format liga biasa');
    assert.equal(s.fixtures.filter((f) => f.type === 'final-liga').length, 0);
  }
});

test('guard file V2.6.2: cache-bust 23, SW v3-20, UI Piala Dunia & split, font', () => {
  const index = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const sw = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
  const ui = fs.readFileSync(path.join(root, 'js/ui.js'), 'utf8');
  const national = fs.readFileSync(path.join(root, 'js/national.js'), 'utf8');
  const validate = fs.readFileSync(path.join(root, '.github/workflows/validate.yml'), 'utf8');
  assert.match(index, /js\/national\.js\?v=20261230-50/, 'cache-bust 23');
  assert.match(sw, /manajer-garuda-v3-47/, 'SW v3-20');
  assert.match(ui, /function worldCupHtml/, 'UI Piala Dunia ada');
  assert.match(ui, /function splitSeasonHtml/, 'UI Apertura/Clausura ada');
  assert.match(national, /WORLD_CUP_SLOTS/, 'jatah konfederasi terdokumentasi di kode');
  assert.match(validate, /tests\/ci-run\.js/, 'validate menjalankan v262');
  assert.ok(!/font-size:\s*[0-9]px/.test(
    fs.readFileSync(path.join(root, 'css/style.css'), 'utf8')), 'tidak ada font <10px (aturan V2.6.3)');
});

console.log('\nv262: ' + passed + '/' + passed + ' lulus');
