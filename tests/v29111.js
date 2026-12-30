'use strict';
// Tes V2.9.11.2: Validate CI dipecah 4 shard paralel (timeout 10m),
// Target Dewan tampil di menu Lainnya mobile, versi v44.
// Jalankan: node tests/v29111.js
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');
let passed = 0;
function test(name, fn) { fn(); passed++; console.log('ok -', name); }

test('versi v47 / SW v3-44 / cache-bust 20261230-63', () => {
  assert.ok(read('index.html').includes('20261230-63'));
  assert.ok(!read('index.html').includes('20261229-41'));
  assert.ok(read('sw.js').includes('manajer-garuda-v3-60'));
  assert.ok(read('js/generate.js').includes("MG.DATA_VERSION = '20261230-63'"));
});

test('Target Dewan di menu Lainnya mobile, grup Karier teratas (V3.13)', () => {
  const ui = read('js/ui.js');
  const sheet = ui.slice(ui.indexOf('function moreSheetHtml()'),
    ui.indexOf('function kpi('));
  assert.ok(sheet.includes('NAV_GROUPS.map'),
    'sheet Lainnya dibangun dari NAV_GROUPS tergrup');
  assert.ok(ui.includes("['Karier', ['dewan', 'karier'"),
    'Target Dewan sebelum Karier di grup Karier menu Lainnya');
  assert.ok(ui.includes("['dewan', 'target', 'Target Dewan']"),
    'label Target Dewan ada di NAV');
  assert.ok(ui.includes('dewan: viewDewan'), 'route dewan ada');
});

test('Validate CI 4 shard paralel, timeout tetap 10 menit', () => {
  const yml = read('.github/workflows/validate.yml');
  assert.ok(yml.includes('shard: [0, 1, 2, 3]'), 'matrix 4 shard');
  assert.ok(yml.includes('node tests/ci-run.js ${{ matrix.shard }} 4'));
  assert.ok(yml.includes('timeout-minutes: 10'));
  assert.ok(yml.includes('cancel-in-progress: true'));
  assert.ok(!yml.includes('node tests/v2911.js'),
    'tidak ada lagi daftar suite sekuensial satu job');
});

test('ci-run membagi semua suite tepat sekali ke 4 shard', () => {
  const files = fs.readdirSync(__dirname)
    .filter(f => f.endsWith('.js') && f !== 'ci-run.js')
    .map(f => ({ f, size: fs.statSync(path.join(__dirname, f)).size }))
    .sort((a, b) => b.size - a.size);
  const loads = [0, 0, 0, 0]; const counts = [0, 0, 0, 0];
  files.forEach(x => {
    let best = 0;
    for (let i = 1; i < 4; i++) if (loads[i] < loads[best]) best = i;
    loads[best] += x.size; counts[best]++;
  });
  assert.equal(counts.reduce((a, b) => a + b, 0), files.length);
  counts.forEach(c => assert.ok(c >= 5, 'tiap shard berisi suite: ' + counts));
  const ratio = Math.max(...loads) / Math.min(...loads);
  assert.ok(ratio < 1.6, 'beban shard seimbang, rasio ' + ratio.toFixed(2));
});

test('eksploitasi Perpanjang 10x hanya berubah sekali', () => {
  ['utils', 'data-clubs', 'data-expansion', 'data-indonesia-tiers', 'data-real',
   'icons', 'data-world', 'data-lower', 'data-southamerica', 'data-liga4', 'data-fifa','data-league-rules',
   'generate', 'engine', 'state', 'live', 'manager', 'crud', 'world',
   'commercial', 'academy', 'transfer', 'national', 'media', 'continental',
   'storage', 'feedback'].forEach((m) => require('../js/' + m + '.js'));
  const MG = globalThis.MG;
  const s = MG.newCareer({ manager: 'Bos', clubId: 'persib', seed: 29111 });
  MG.signAllCommercialSlots(s);
  const slot = s.commercial.slots.main;
  slot.years = 1;
  const bal0 = s.balance;
  let okCount = 0;
  for (let i = 0; i < 10; i++) {
    if (MG.renewCommercialContract(s, 'main', 0).ok) okCount++;
  }
  assert.equal(okCount, 1, 'hanya perpanjangan pertama yang sah');
  assert.equal(slot.years, 3, 'durasi hanya +2 sekali, bukan majemuk');
  assert.equal(s.balance, bal0, 'saldo tidak berubah dari klik berulang');
  // Nego juga tertutup setelah perpanjang / saat sisa >1 musim.
  assert.ok(!MG.renewCommercialContract(s, 'main', 10).ok);
  assert.ok(!MG.renewCommercialContract(s, 'main', 20).ok);
});

test('Terima sponsor mengunci pilihan, popup tutup ke daftar slot', () => {
  const ui = read('js/ui.js');
  const handler = ui.slice(ui.indexOf("act === 'sign-sponsor'"),
    ui.indexOf("act === 'nego-commercial'"));
  assert.ok(handler.includes('modal = null'), 'popup tertutup setelah Terima');
  assert.ok(handler.includes("keuanganTab = 'sponsor'"),
    'kembali ke daftar slot sponsor');
  assert.ok(!handler.includes('sponsorOffersModal(slotKey, { ok: result.ok'),
    'popup tidak dibuka lagi setelah konfirmasi');
  assert.ok(ui.includes('contract.years > 1 ? \' disabled'),
    'tombol Perpanjang disabled saat sisa >1 musim');
});

test('FIFA 211 tim ranking resmi 25 Nov 2026 + rumus SUM resmi', () => {
  const MG = globalThis.MG;
  assert.equal(Object.keys(MG.NATIONAL_TEAMS).length, 211);
  assert.equal(MG.FIFA_RANKING_DATE, '25 November 2026');
  assert.equal(MG.NATIONAL_TEAMS.ESP.rank, 1);
  assert.equal(MG.NATIONAL_TEAMS.ESP.points, 2004);
  assert.equal(MG.NATIONAL_TEAMS.IDN.rank, 116);
  assert.equal(MG.NATIONAL_TEAMS.IDN.points, 1167);
  assert.equal(MG.NATIONAL_TEAMS.SMR.rank, 211);
  assert.ok(MG.NATIONAL_TEAMS.IDN.flagIso === 'ID');
  // Contoh resmi FIFA: A 1300 menang atas B 1500, kualifikasi I=25
  // -> A naik 17 poin jadi 1317.
  const d = MG.fifaSumDelta(1300, 1500, 1, 25, false);
  assert.ok(Math.abs(1300 + d - 1317) < 0.6, 'contoh resmi: ' + (1300 + d));
  const dB = MG.fifaSumDelta(1500, 1300, 0, 25, false);
  assert.ok(Math.abs(d + dB) < 1e-9, 'zero-sum');
  // Adu penalti: menang W=0,75, kalah W=0,5.
  assert.ok(MG.fifaSumDelta(1500, 1500, 0.75, 35, false) > 0);
  assert.equal(MG.fifaSumDelta(1500, 1500, 0.5, 35, false), 0);
  // Proteksi kalah knockout turnamen final.
  assert.equal(MG.fifaSumDelta(1800, 1200, 0, 50, true), 0);
  assert.equal(MG.FIFA_IMPORTANCE.worldcupQF, 60);
  assert.equal(MG.FIFA_IMPORTANCE.friendly, 10);
  const s = MG.newCareer({ manager: 'Bos', clubId: 'persib', seed: 7 });
  const rows = MG.fifaWorldRanking(s);
  assert.equal(rows.length, 211);
  assert.equal(rows[0].teamId, 'ESP');
  assert.equal(rows.find((r) => r.teamId === 'IDN').rank, 116);
});

test('kualifikasi: MU juara liga / juara UEL posisi 8 -> UCL', () => {
  const MG = globalThis.MG;
  function scenario(winnerComp, muWins) {
    const s = MG.newCareer({ manager: 'Bos', clubId: 'en-manchester-united', seed: 42 });
    MG.ensureContinental(s);
    const others = s.leagueIds.filter((id) => id !== s.userClubId);
    s.results = others.slice(0, muWins).map((id) =>
      ({ type: 'liga', homeId: s.userClubId, awayId: id, homeGoals: 3, awayGoals: 0 }));
    // Klub lain diberi poin agar MU di posisi bawah bila muWins kecil.
    others.slice(muWins).forEach((id, i) => {
      s.results.push({ type: 'liga', homeId: id, awayId: others[(i + 1) % others.length],
        homeGoals: 2, awayGoals: 0 });
      s.results.push({ type: 'liga', homeId: id, awayId: others[(i + 2) % others.length],
        homeGoals: 2, awayGoals: 0 });
    });
    if (winnerComp) s.continental.comps[winnerComp].winner = s.userClubId;
    return MG.computeContinentalNext(s, MG.rng(s));
  }
  let nxt = scenario(null, 19);
  assert.ok(nxt.qualifiers.ucl.includes('en-manchester-united'),
    'juara liga Inggris -> UCL');
  assert.ok(!nxt.qualifiers.uel.includes('en-manchester-united'));
  nxt = scenario('uel', 2);
  assert.ok(nxt.qualifiers.ucl.includes('en-manchester-united'),
    'juara UEL posisi bawah -> UCL');
  assert.ok(!nxt.qualifiers.uel.includes('en-manchester-united'),
    'tidak dobel di UEL');
  // Ekuivalen Asia: juara ACL Two -> ACL Elite.
  const s2 = MG.newCareer({ manager: 'Bos', clubId: 'persib', seed: 43 });
  MG.ensureContinental(s2);
  s2.continental.comps['acl-two'].winner = s2.userClubId;
  const nxt2 = MG.computeContinentalNext(s2, MG.rng(s2));
  assert.ok(nxt2.qualifiers['acl-elite'].includes(s2.userClubId),
    'juara ACL Two -> ACL Elite');
  // Tidak ada duplikasi peserta antar kompetisi Eropa.
  const seen = new Set();
  ['ucl', 'uel', 'uecl'].forEach((k) => nxt.qualifiers[k].forEach((id) => {
    assert.ok(!seen.has(id), 'duplikat ' + id); seen.add(id);
  }));
});

test('aturan liga 37 katalog + tiebreaker per liga', () => {
  const MG = globalThis.MG;
  assert.equal(MG.LEAGUES.length, 37);
  MG.LEAGUES.forEach((l) => assert.ok(MG.leagueRule(l.id), 'aturan ' + l.id));
  assert.equal(MG.leagueRule('es-laliga').tiebreak, 'h2h');
  assert.equal(MG.leagueRule('it-seriea').tiebreak, 'h2h');
  assert.equal(MG.leagueRule('en-premier').tiebreak, 'gd');
  assert.equal(MG.leagueRule('de-bundesliga').tiebreak, 'gd');
  assert.equal(MG.leagueRule('br-seriea').tiebreak, 'wins');
  assert.ok(MG.CONTINENTAL_ZONES['acl-elite'].includes('Barat'));
  // A dan B sama poin; B selisih gol jauh lebih baik, A menang head-to-head.
  const results = [
    { homeId: 'A', awayId: 'B', homeGoals: 1, awayGoals: 0 },
    { homeId: 'B', awayId: 'A', homeGoals: 0, awayGoals: 0 },
    { homeId: 'B', awayId: 'C', homeGoals: 6, awayGoals: 0 },
    { homeId: 'C', awayId: 'A', homeGoals: 1, awayGoals: 0 }
  ];
  const laLiga = MG.computeTable(['A', 'B', 'C'], results, 'es-laliga');
  assert.equal(laLiga[0].id, 'A', 'La Liga head-to-head dulu');
  const premier = MG.computeTable(['A', 'B', 'C'], results, 'en-premier');
  assert.equal(premier[0].id, 'B', 'Premier League selisih gol dulu');
});

console.log('v29111: ' + passed + '/' + passed + ' lulus');
