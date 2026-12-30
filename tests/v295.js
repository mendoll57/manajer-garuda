'use strict';
// Tes V2.9.5: sistem dinamis — nilai pasar & gaji dari menit/statistik,
// target dewan dinamis per kompetisi, skema Tim A/B/C per kompetisi,
// kondisi pemain dinamis + ikon status, substitusi dinamis + rekomendasi
// live, fix pratinjau jadwal kontinental, migrasi save lama, guard versi.
// Jalankan: node tests/v295.js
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
function career(clubId, seed) {
  return MG.newCareer({ manager: 'Bos', difficulty: 'normal', gameMode: 'normal',
    clubId, seed: seed || 295 });
}

test('faktor performa: inti produktif naik, jarang main turun, awal musim netral', () => {
  const base = { name: 'Tes', pos: 'ST', age: 25, rating: 80, potential: 84,
    contract: 3, apps: 0, goals: 0, assists: 0, minutes: 0, cleanSheets: 0,
    ratingSum: 0, fitness: 95, morale: 70, form: 70, injury: 0 };
  assert.equal(MG.performanceFactor(base, 0), 1, 'awal musim faktor 1');
  assert.equal(MG.performanceFactor(base, 2), 1, 'belum cukup laga faktor 1');
  const star = Object.assign({}, base, { apps: 18, minutes: 1620, goals: 14,
    assists: 6, ratingSum: 18 * 7.6 });
  const bench = Object.assign({}, base, { apps: 3, minutes: 120, goals: 0,
    assists: 0, ratingSum: 3 * 6.4 });
  const fStar = MG.performanceFactor(star, 20);
  const fBench = MG.performanceFactor(bench, 20);
  assert.ok(fStar > 1.25, 'inti produktif faktor naik: ' + fStar);
  assert.ok(fBench < 0.85, 'jarang main faktor turun: ' + fBench);
  const club = MG.clubData('en-arsenal');
  assert.ok(MG.dynamicMarketValue(star, club, 20) >
    MG.dynamicMarketValue(bench, club, 20) * 1.4, 'nilai dinamis terpisah jelas');
  // Kiper clean sheet ikut dinilai.
  const gkGood = Object.assign({}, base, { pos: 'GK', apps: 18, minutes: 1620,
    cleanSheets: 10, ratingSum: 18 * 7.4 });
  const gkBad = Object.assign({}, base, { pos: 'GK', apps: 18, minutes: 1620,
    cleanSheets: 2, ratingSum: 18 * 6.5 });
  assert.ok(MG.performanceFactor(gkGood, 20) > MG.performanceFactor(gkBad, 20),
    'clean sheet menaikkan faktor kiper');
  // Wonderkid yang benar-benar main naik ekstra.
  const kid = Object.assign({}, base, { age: 19, rating: 76, potential: 90,
    apps: 15, minutes: 1200, goals: 6, assists: 4, ratingSum: 15 * 7.2 });
  const kidBench = Object.assign({}, kid, { apps: 2, minutes: 60, goals: 0,
    assists: 0, ratingSum: 2 * 6.5 });
  assert.ok(MG.performanceFactor(kid, 20) > 1.1, 'wonderkid main naik');
  assert.ok(MG.performanceFactor(kidBench, 20) < 0.85, 'wonderkid cadangan turun');
  console.log('  faktor bintang', fStar, 'cadangan', fBench);
});

test('gaji dinamis: tuntutan mengikuti menit/performa, jarang main mau turun', () => {
  const s = career('persija', 2951);
  const squad = s.clubs[s.userClubId].squad;
  // Simulasikan 20 laga tim: satu inti produktif, satu cadangan mati.
  squad.forEach((p) => { p.minutes = 1500; p.apps = 18; });
  const star = squad.filter((p) => p.pos === 'FW' || p.pos === 'ST')
    .sort((a, b) => b.rating - a.rating)[0] || squad[5];
  star.goals = 12; star.assists = 5; star.ratingSum = 18 * 7.5;
  const bench = squad[squad.length - 1];
  bench.minutes = 90; bench.apps = 2; bench.goals = 0; bench.assists = 0;
  bench.ratingSum = 2 * 6.3; bench.unhappy = true;
  const tm = MG.teamMatchesPlayed(squad);
  assert.ok(tm >= 16, 'laga tim terdeteksi ' + tm);
  assert.ok(MG.wagePerformanceFactor(star, tm) > 1.05, 'bintang minta naik');
  assert.ok(MG.wagePerformanceFactor(bench, tm) < 0.92, 'cadangan mau turun');
  const demandStar = MG.wageDemandFor(s, star, 'persib');
  const demandBench = MG.wageDemandFor(s, bench, 'persib');
  assert.ok(demandStar > star.wage, 'tuntutan bintang di atas gaji kini');
  assert.ok(demandBench < bench.wage * 1.05,
    'tuntutan cadangan tidak melonjak: ' + demandBench + ' vs gaji ' + bench.wage);
  // Perpanjangan kontrak cadangan: kenaikan kecil / bisa turun.
  bench.contract = 1;
  const wageBefore = bench.wage;
  const ext = MG.extendContract(s, bench.id);
  assert.ok(ext.ok, ext.msg);
  assert.ok(bench.wage <= wageBefore * 1.05,
    'perpanjangan cadangan tidak mahal: ' + wageBefore + ' -> ' + bench.wage);
  console.log('  tuntutan bintang x' + (demandStar / star.wage).toFixed(2) +
    ', cadangan x' + (demandBench / wageBefore).toFixed(2));
});

test('target dewan dinamis: juara dari target 7 naik, anjlok turun realistis', () => {
  const s = career('en-arsenal', 2952);
  assert.ok(s.board.targets && s.board.targets.liga && s.board.targets.piala,
    'target per kompetisi ada sejak karier baru');
  assert.ok(s.board.targets.kontinental.some((c) => c.comp === 'ucl'),
    'target UCL ada untuk Arsenal');
  // Contoh user: finis 1 dari target awal 7.
  const up = MG.computeBoardTargets(s, { position: 1, targetPos: 7 });
  assert.equal(up.liga.pos, 1, 'target musim depan juara lagi');
  const ucl = up.kontinental.find((c) => c.comp === 'ucl');
  assert.ok(ucl && ['Perempat Final', 'Semifinal'].includes(ucl.stage),
    'target UCL perempat/semifinal: ' + (ucl && ucl.stage));
  // Anjlok jauh dari target: target dilonggarkan.
  const down = MG.computeBoardTargets(s, { position: 15, targetPos: 4 });
  assert.ok(down.liga.pos >= 10, 'target turun realistis: ' + down.liga.pos);
  // Dana minus melonggarkan, dana sehat mengetatkan (di luar juara).
  const s2 = career('persija', 2953);
  const rich = MG.computeBoardTargets(s2, { position: 6, targetPos: 6 });
  s2.balance = -1e9;
  const broke = MG.computeBoardTargets(s2, { position: 6, targetPos: 6 });
  assert.ok(broke.liga.pos > rich.liga.pos,
    'kas minus target lebih longgar: ' + rich.liga.pos + ' -> ' + broke.liga.pos);
  console.log('  juara-dari-7:', MG.boardTargetsText(
    { board: { targets: up, targetPos: 1 } }));
});

test('skema Tim A/B/C: pemetaan kompetisi + XI sendiri per skema', () => {
  const s = career('persija', 2954);
  assert.equal(s.schemeByComp.liga, 'A');
  assert.equal(s.schemeByComp.piala, 'B');
  assert.equal(s.schemeByComp.kontinental, 'A');
  assert.equal(MG.schemeForMatch(s, { type: 'piala' }, {}), 'B');
  assert.equal(MG.schemeForMatch(s, { type: 'liga' }, {}), 'A');
  assert.equal(MG.schemeForMatch(s, { type: 'kontinental' }, { comp: 'acl-two' }), 'A');
  MG.setSchemeForComp(s, 'acl-two', 'C');
  assert.equal(MG.schemeForMatch(s, { type: 'kontinental' }, { comp: 'acl-two' }), 'C',
    'kompetisi spesifik bisa dipetakan sendiri');
  // Susun Tim B berbeda dari Tim A lewat dropdown logic (posisi cocok).
  const squad = s.clubs[s.userClubId].squad;
  const slots = MG.formationSlotsForState(s);
  const stIdx = slots.findIndex((x) => ['ST', 'CF', 'SS', 'LW', 'RW'].includes(x));
  const fit = MG.playersForSlot(squad, slots[stIdx]);
  assert.ok(fit.length >= 2, 'ada pilihan pemain posisi ' + slots[stIdx]);
  const pickB = fit[fit.length - 1];
  const res = MG.setLineupPlayer(s, stIdx, pickB.id, 'B');
  assert.ok(res.ok, res.msg);
  assert.equal(s.teamSchemes.B.lineup[stIdx], pickB.id, 'override masuk Tim B');
  assert.notEqual(s.teamSchemes.A.lineup[stIdx], pickB.id, 'Tim A tidak ikut berubah');
  // Pemain posisi asing tetap ditolak di skema mana pun (V2.9.2).
  const gk = squad.find((p) => p.pos === 'GK');
  const bad = MG.setLineupPlayer(s, stIdx, gk.id, 'B');
  assert.ok(!bad.ok, 'kiper tidak bisa jadi penyerang Tim B');
  // Laga piala memakai Tim B: pemain pilihan B benar-benar starter.
  let guard = 0, cupReport = null;
  while (!s.seasonOver && guard++ < 80) {
    const md = s.fixtures[s.matchdayIndex];
    const report = MG.playNextMatchday(s);
    if (md && md.type === 'piala' && report) { cupReport = report; break; }
  }
  assert.ok(cupReport, 'laga piala dimainkan');
  const userSide = cupReport.match.homeId === s.userClubId ? 'H' : 'A';
  assert.ok(cupReport.res.startXi[userSide].includes(pickB.id) ||
    pickB.injury > 0 || pickB.suspension > 0,
    'starter piala dari Tim B (' + pickB.name + ')');
});

test('kondisi dinamis: kelelahan menghukum performa + risiko, istirahat pulih', () => {
  const fresh = { name: 'Segar', pos: 'CMF', rating: 78, morale: 70, form: 70,
    fitness: 96, workload: 0.5, age: 26, injury: 0, suspension: 0 };
  const tired = Object.assign({}, fresh, { name: 'Lelah', fitness: 45, workload: 3.6 });
  assert.ok(MG.effRating(fresh, 'CMF') - MG.effRating(tired, 'CMF') > 5,
    'kelelahan menurunkan rating efektif nyata');
  assert.equal(MG.playerCondition(tired).key, 'kelelahan');
  assert.equal(MG.playerCondition(fresh).key, 'prima');
  assert.equal(MG.playerCondition(Object.assign({}, fresh, { injury: 2 })).key, 'cedera');
  assert.equal(MG.playerCondition(Object.assign({}, fresh,
    { fitness: 85, form: 60, morale: 35 })).key, 'moral-rendah');
  // Sim: pemain yang terus main workload naik, yang diistirahatkan pulih.
  const s = career('persija', 2955);
  for (let i = 0; i < 10 && !s.seasonOver; i++) MG.playNextMatchday(s);
  const squad = s.clubs[s.userClubId].squad;
  const most = squad.slice().sort((a, b) => b.minutes - a.minutes)[0];
  const least = squad.filter((p) => p.injury <= 0 && p.rating < 70)
    .sort((a, b) => a.minutes - b.minutes)[0];
  assert.ok(most.minutes > least.minutes, 'menit menyebar tidak rata alami');
  assert.ok(most.ratingSum > 0 && most.apps >= 5, 'rating per laga tercatat');
  assert.ok(squad.some((p) => (p.cleanSheets || 0) > 0) ||
    s.results.filter((r) => r.homeId === s.userClubId ||
      r.awayId === s.userClubId)
      .every((r) => (r.homeId === s.userClubId ? r.awayGoals : r.homeGoals) > 0),
    'clean sheet tercatat bila ada laga tanpa kebobolan');
  const fitBefore = least.fitness;
  least.lastPlayedMd = s.matchdayIndex - 5;
  MG.weeklyProcess(s, MG.rng(s));
  assert.ok(least.fitness >= fitBefore, 'istirahat memulihkan kebugaran');
  console.log('  menit terbanyak', most.name, most.minutes,
    'tersedikit', least.name, least.minutes);
});

test('substitusi dinamis: alasan kondisi/skor, maks 5, AI juga masuk akal', () => {
  const s = career('en-arsenal', 2956);
  let totalSubs = 0, withReason = 0, aiSubs = 0, matches = 0;
  for (let i = 0; i < 24 && !s.seasonOver; i++) {
    const report = MG.playNextMatchday(s);
    if (!report) continue;
    matches++;
    const perSide = { H: 0, A: 0 };
    report.res.subs.forEach((sb) => {
      totalSubs++; perSide[sb.side]++;
      if (sb.reason) withReason++;
      const userSide = report.match.homeId === s.userClubId ? 'H' : 'A';
      if (sb.side !== userSide) aiSubs++;
      assert.ok(sb.minute >= 46 && sb.minute <= 82, 'menit sub wajar');
    });
    assert.ok(perSide.H <= 5 && perSide.A <= 5, 'maks 5 pergantian per tim');
  }
  assert.ok(matches >= 15 && totalSubs > 40, 'substitusi terjadi: ' + totalSubs);
  assert.equal(withReason, totalSubs, 'semua sub punya alasan dinamis');
  assert.ok(aiSubs > 15, 'AI lawan juga substitusi: ' + aiSubs);
  console.log('  sub total', totalSubs, 'AI', aiSubs, 'dari', matches, 'laga user');
});

test('jadwal kontinental: fixture grup tampil sebelum dimainkan (fix gap)', () => {
  const s = career('en-arsenal', 2957);
  const contMds = s.fixtures.filter((f) => f.type === 'kontinental');
  assert.ok(contMds.length >= 14, 'entri kontinental ada');
  const groupMds = contMds.filter((f) => f.contRound != null && f.contRound < 6);
  assert.ok(groupMds.length >= 6, 'ronde grup ada');
  groupMds.forEach((md) => {
    assert.equal(md.matches.length, 0, 'matches memang baru dibuat saat dimainkan');
    const preview = MG.continentalSchedulePreview(s, md);
    assert.ok(preview && preview.matches.length === 1,
      'pratinjau laga user ronde ' + md.contRound + ': ' + JSON.stringify(preview));
    const m = preview.matches[0];
    assert.ok(m.homeId === s.userClubId || m.awayId === s.userClubId);
    assert.equal(m.comp, 'ucl');
  });
  // Knockout belum diundi: catatan jujur, bukan pasangan karangan.
  const koMd = contMds.find((f) => f.contRound === 10);
  const koPreview = MG.continentalSchedulePreview(s, koMd);
  assert.ok(koPreview && (koPreview.matches.length === 1 || koPreview.note),
    'knockout: pasangan nyata atau catatan belum diundi');
  // Save lama awal musim (Persija ACL Two) juga tampil.
  const p = career('persija', 2958);
  const pMd = p.fixtures.find((f) => f.type === 'kontinental' && f.contRound === 0);
  const pPreview = MG.continentalSchedulePreview(p, pMd);
  assert.ok(pPreview && pPreview.matches.length === 1,
    'Persija fixture grup kontinental tampil: ' + JSON.stringify(pPreview));
  console.log('  contoh UCL:', MG.clubData(
    MG.continentalSchedulePreview(s, groupMds[0]).matches[0].homeId).name, 'vs',
    MG.clubData(MG.continentalSchedulePreview(s, groupMds[0]).matches[0].awayId).name);
});

test('migrasi save lama: skema/target/field kondisi, idempoten, target liga tetap', () => {
  const s = career('persija', 2959);
  for (let i = 0; i < 8; i++) MG.playNextMatchday(s);
  const snapshot = JSON.parse(JSON.stringify(s));
  delete snapshot.teamSchemes; delete snapshot.schemeByComp;
  delete snapshot.subInstruction;
  snapshot.board.targets = null;
  const oldTarget = snapshot.board.targetPos;
  snapshot.lineupOverride = { 9: snapshot.clubs[snapshot.userClubId].squad[9].id };
  snapshot.clubs[snapshot.userClubId].squad.forEach((p) => {
    delete p.cleanSheets; delete p.ratingSum; delete p.workload;
    delete p.valueTrendPct;
  });
  const migrated = MG.migrateSaveData(snapshot);
  assert.ok(migrated.teamSchemes.A && migrated.teamSchemes.B && migrated.teamSchemes.C);
  assert.equal(migrated.schemeByComp.piala, 'B');
  assert.deepEqual(migrated.teamSchemes.A.lineup, snapshot.lineupOverride,
    'lineup lama jadi Tim A');
  assert.ok(migrated.board.targets && migrated.board.targets.piala);
  assert.equal(migrated.board.targetPos, oldTarget,
    'target liga musim berjalan tidak diubah diam-diam');
  assert.ok(migrated.clubs[migrated.userClubId].squad
    .every((p) => p.cleanSheets != null && p.workload != null));
  const newsBefore = migrated.news.filter((n) =>
    /Target dewan per kompetisi/.test(n.title)).length;
  const again = MG.migrateSaveData(JSON.parse(JSON.stringify(migrated)));
  assert.equal(again.news.filter((n) =>
    /Target dewan per kompetisi/.test(n.title)).length, newsBefore,
    'berita migrasi tidak beranak');
  // Save hasil migrasi tetap bisa main.
  assert.ok(MG.playNextMatchday(again) !== undefined);
});

test('sim semusim: rotasi menyebar menit, MV bergerak, target musim depan, ekonomi', () => {
  const s = career('en-arsenal', 2960);
  MG.signAllCommercialSlots(s);
  if (MG.sellSeasonTickets) MG.sellSeasonTickets(s);
  const startBalance = s.balance;
  const startValues = {};
  s.clubs[s.userClubId].squad.forEach((p) => { startValues[p.id] = p.value; });
  let guard = 0;
  while (!s.seasonOver && guard++ < 300) MG.playNextMatchday(s);
  assert.ok(s.seasonOver, 'musim selesai');
  const squad = s.clubs[s.userClubId].squad;
  const played = squad.filter((p) => p.minutes > 0);
  const totalMinutes = squad.reduce((sum, p) => sum + p.minutes, 0);
  const topShare = Math.max.apply(null, squad.map((p) => p.minutes)) /
    Math.max(1, totalMinutes);
  assert.ok(played.length >= 18, 'rotasi: ' + played.length + ' pemain dapat menit');
  assert.ok(topShare < 0.14, 'menit tidak menumpuk satu pemain: ' + topShare.toFixed(3));
  const movers = squad.filter((p) => startValues[p.id] &&
    Math.abs(p.value / startValues[p.id] - 1) > 0.08);
  assert.ok(movers.length >= 5, 'nilai pasar bergerak nyata: ' + movers.length + ' pemain');
  assert.ok(s.seasonSummary.compTargets && s.seasonSummary.compTargets.length >= 2,
    'evaluasi target kompetisi tercatat: ' +
    JSON.stringify(s.seasonSummary.compTargets));
  assert.ok(Number.isFinite(s.balance), 'ekonomi tidak NaN');
  console.log('  finis', s.seasonSummary.position, 'target', s.seasonSummary.targetPos,
    '| pemain dapat menit', played.length, '| MV bergerak', movers.length,
    '| saldo', Math.round(startBalance / 1e9), '->', Math.round(s.balance / 1e9), 'M');
  MG.nextSeason(s);
  assert.ok(s.board.targets && s.board.targets.liga.pos >= 1,
    'target musim depan terpasang');
  assert.ok(s.news.some((n) => /Target dewan musim/.test(n.title)),
    'target diumumkan berita awal musim');
  assert.ok(s.clubs[s.userClubId].squad.every((p) => p.minutes === 0 &&
    p.assists === 0 && p.ratingSum === 0), 'statistik musim direset bersih');
  console.log('  target musim depan:', MG.boardTargetsText(s));
});

test('UI: skema tim, ikon kondisi, rekomendasi live, nol form angka baru', () => {
  const ui = read('js/ui.js');
  assert.match(ui, /Skema Tim/);
  assert.match(ui, /data-scheme-comp/);
  assert.match(ui, /scheme-edit/);
  assert.match(ui, /conditionBadge/);
  assert.match(ui, /Rekomendasi Asisten: Pergantian Pemain/);
  assert.match(ui, /live-sub-accept/);
  assert.match(ui, /live-sub-ignore/);
  assert.match(ui, /continentalSchedulePreview/);
  assert.match(ui, /Target per Kompetisi/);
  assert.equal((ui.match(/type="number"/g) || []).length, 1, 'input angka hanya Editor V3.11');
  const css = read('css/style.css');
  assert.match(css, /cond-badge/);
  assert.match(css, /--btn-h:48px/);
});

test('versi V2.9.5: cache-bust 20261230-63, SW v3-32, validate timeout+step', () => {
  const index = read('index.html');
  assert.ok((index.match(/20261230-63/g) || []).length >= 20);
  assert.match(read('sw.js'), /manajer-garuda-v3-60/);
  assert.match(read('js/generate.js'), /DATA_VERSION = '20261230-63'/);
  const validate = read('.github/workflows/validate.yml');
  assert.match(validate, /timeout-minutes: 10/);
  assert.match(validate, /tests\/ci-run\.js/);
});

console.log('\nV2.9.5: ' + passed + ' tes lulus.');
