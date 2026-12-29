'use strict';
// Tes V2.9.4: kompetisi kontinental penuh semua wilayah (UCL/UEL/UECL,
// ACL Elite/Two, ASEAN Club Championship, Libertadores/Sudamericana,
// Concacaf, CWC), kualifikasi posisi liga + juara bertahan + juara
// piala, koefisien dinamis mengubah slot, audit promosi/degradasi
// semua piramida, migrasi save lama di tengah musim, dropdown
// kompetisi + halaman per kompetisi, guard versi.
// Jalankan: node tests/v294.js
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
    clubId, seed: seed || 294 });
}

test('definisi & slot awal: 10 kompetisi, total peserta tetap, tanpa dobel', () => {
  assert.deepEqual(MG.CONTINENTAL_KEYS.slice().sort(),
    ['acc', 'acl-elite', 'acl-two', 'concacaf', 'cwc', 'lib', 'suda', 'ucl', 'uecl', 'uel']);
  const ranked = {};
  MG.COUNTRIES.forEach((c) => { ranked[c.id] = MG.strengthRankedTier1(c.id); });
  const alloc = MG.continentalAllocate(null, ranked);
  const sizes = { ucl: 24, uel: 16, uecl: 8, 'acl-elite': 16, 'acl-two': 16,
    acc: 12, lib: 32, suda: 32, concacaf: 16 };
  Object.keys(sizes).forEach((k) => {
    assert.equal(alloc.qualifiers[k].length, sizes[k], k + ' peserta');
    assert.equal(new Set(alloc.qualifiers[k]).size, sizes[k], k + ' tanpa dobel');
  });
  const all = Object.keys(sizes).flatMap((k) => alloc.qualifiers[k]);
  assert.equal(new Set(all).size, all.length, 'tidak ada klub di dua kompetisi regional');
  // Slot awal per negara (koefisien awal).
  assert.deepEqual(MG.continentalSlotsForCountry(null, 'EN'), { ucl: 4, uel: 2, uecl: 1 });
  assert.deepEqual(MG.continentalSlotsForCountry(null, 'BE'), { ucl: 1, uel: 2, uecl: 1 });
  assert.deepEqual(MG.continentalSlotsForCountry(null, 'ID'),
    { 'acl-elite': 1, 'acl-two': 2, acc: 1 });
  assert.deepEqual(MG.continentalSlotsForCountry(null, 'SG'),
    { 'acl-elite': 0, 'acl-two': 1, acc: 2 });
  assert.deepEqual(MG.continentalSlotsForCountry(null, 'BR'), { lib: 8, suda: 7 });
  assert.deepEqual(MG.continentalSlotsForCountry(null, 'US'), { concacaf: 16 });
  // Zona posisi mengikuti slot.
  assert.equal(MG.continentalZone('EN', 4), 'ucl');
  assert.equal(MG.continentalZone('EN', 5), 'uel');
  assert.equal(MG.continentalZone('EN', 7), 'uecl');
  assert.equal(MG.continentalZone('EN', 8), null);
  assert.equal(MG.continentalZone('ID', 1), 'acl-elite');
  assert.equal(MG.continentalZone('ID', 4), 'acc');
  assert.equal(MG.continentalZone('US', 16), 'concacaf');
});

test('klub user lolos = jadwal kontinental nyata (Eropa/Asia/ASEAN/Amerika)', () => {
  const arsenal = career('en-arsenal', 2941);
  assert.ok(arsenal.continental.userComps.includes('ucl'), 'Arsenal di UCL');
  assert.ok(arsenal.fixtures.filter((f) => f.type === 'kontinental').length >= 14,
    '14 ronde tengah pekan UCL di kalender');
  const uclGroup = arsenal.continental.comps.ucl.groups
    .find((g) => g.clubs.includes('en-arsenal'));
  assert.ok(uclGroup && uclGroup.clubs.length === 4, 'grup UCL Arsenal isi 4');
  assert.ok(arsenal.news.some((n) => /Liga Champions/.test(n.title)), 'berita undian UCL');

  const persija = career('persija', 2942);
  assert.ok(persija.continental.userComps.includes('acl-two'), 'Persija di ACL Two');
  assert.equal(persija.fixtures.filter((f) => f.type === 'kontinental').length, 15);

  const miami = career('us-inter-miami-cf', 2943);
  assert.ok(miami.continental.userComps.includes('concacaf'), 'Inter Miami di Concacaf');
  assert.ok(miami.fixtures.filter((f) => f.type === 'kontinental').length >= 14);

  const flamengo = career('br-flamengo', 2944);
  assert.ok(flamengo.continental.userComps.includes('lib'), 'Flamengo di Libertadores');
});

test('semua kompetisi latar selesai: juara, bracket, top skor/assist/kartu/CS', () => {
  const s = career('persija', 2945);
  MG.finishContinentalBackground(s, MG.rng(s));
  MG.CONTINENTAL_KEYS.forEach((key) => {
    const comp = s.continental.comps[key];
    assert.ok(comp.winner, key + ' ada juara');
    assert.equal(comp.finished, true, key + ' selesai');
    const final = comp.ties.find((t) => t.stage === 'Final');
    assert.ok(final && final.winner === comp.winner, key + ' final menentukan juara');
    assert.ok(MG.continentalLeaders(comp, 'goals', 5).length > 0, key + ' top skor ada');
    assert.ok(MG.continentalLeaders(comp, 'assists', 5).length > 0, key + ' top assist ada');
    assert.ok(MG.continentalLeaders(comp, 'yellow', 5).length > 0, key + ' kartu ada');
    assert.ok(MG.continentalLeaders(comp, 'cleanSheets', 5).length > 0, key + ' clean sheet ada');
    comp.groups.forEach((g) => assert.equal(g.results.length,
      key === 'acc' ? 15 : 12,
      key + ' ' + g.name + ' laga grup sesuai format'));
  });
  // CWC peserta = 8 klub berbeda.
  assert.equal(new Set(s.continental.comps.cwc.participants).size, 8);
  console.log('  juara:', MG.CONTINENTAL_KEYS.map((k) =>
    MG.CONTINENTAL_DEFS[k].short + '=' + MG.clubData(s.continental.comps[k].winner).name).join(', '));
});

test('koefisien dinamis: peringkat bergerak mengubah slot musim depan', () => {
  const s = career('en-arsenal', 2946);
  const before = MG.coefficientTable(s, 'europe');
  assert.equal(before[0].country, 'EN');
  assert.equal(before[7].country, 'BE');
  assert.equal(before[7].slots.ucl, 1, 'Belgia awal 1 slot UCL');
  // Belgia melesat, Inggris anjlok: template slot bertukar.
  s.continentalCoef.europe.BE = 120;
  s.continentalCoef.europe.EN = 40;
  const after = MG.coefficientTable(s, 'europe');
  assert.equal(after[0].country, 'BE');
  assert.equal(after[0].slots.ucl, 4, 'Belgia naik jadi 4 slot UCL');
  assert.equal(after[7].country, 'EN');
  assert.equal(after[7].slots.ucl, 1, 'Inggris turun jadi 1 slot UCL');
  const zones = MG.standingsZones('BE', 1, 16, s);
  assert.equal(zones.zones.filter((z) => z && z.key === 'ucl').length, 4,
    'zona klasemen mengikuti koefisien state');
  // computeContinentalNext: kualifikasi ukuran tetap + juara bertahan +
  // juara piala domestik masuk tier terendah wilayahnya.
  const s2 = career('persija', 2947);
  MG.finishContinentalBackground(s2, MG.rng(s2));
  const weakID = MG.strengthRankedTier1('ID')[10];
  s2.cup.winner = weakID;
  const next = MG.computeContinentalNext(s2, MG.rng(s2));
  assert.equal(next.forSeason, s2.season + 1);
  assert.equal(next.qualifiers.ucl.length, 24);
  assert.equal(next.qualifiers['acl-elite'].length, 16);
  assert.equal(next.qualifiers.acc.length, 12);
  assert.equal(next.qualifiers.cwc.length, 8, 'CWC dari juara kontinental');
  assert.ok(next.qualifiers.acc.includes(weakID) ||
    next.qualifiers['acl-two'].includes(weakID) ||
    next.qualifiers['acl-elite'].includes(weakID),
    'juara piala domestik lolos kontinental');
  const uclWinner = s2.continental.comps.ucl.winner;
  assert.ok(next.qualifiers.ucl.includes(uclWinner), 'juara UCL bertahan lolos lagi');
  assert.ok(s2.news.some((n) => /Koefisien/.test(n.title)), 'berita koefisien');
});

test('audit promosi/degradasi semua piramida + pool invariant multi-musim', () => {
  // Peta piramida katalog.
  assert.deepEqual(MG.pyramidAudit('ID'),
    [{ from: 1, to: 2, spots: 3 }, { from: 2, to: 3, spots: 3 }, { from: 3, to: 4, spots: 4 }]);
  ['EN', 'ES', 'IT', 'DE', 'FR', 'NL', 'PT', 'BE'].forEach((c) =>
    assert.deepEqual(MG.pyramidAudit(c), [{ from: 1, to: 2, spots: 3 }], c));
  assert.deepEqual(MG.pyramidAudit('BR'), [{ from: 1, to: 2, spots: 4 }]);
  assert.deepEqual(MG.pyramidAudit('AR'), [{ from: 1, to: 2, spots: 2 }]);
  ['MY', 'TH', 'VN', 'SG', 'PH', 'JP', 'KR', 'SA', 'AU', 'UY', 'CL', 'CO', 'US']
    .forEach((c) => assert.deepEqual(MG.pyramidAudit(c), [], c + ' satu liga katalog'));
  // Tim B/Jong tidak promosi.
  const jongTable = [{ id: 'nl-jong-ajax' }, { id: 'nl-jong-psv' },
    ...MG.clubsInLeague('nl-eerste').filter((c) => !c.reserve).slice(0, 5)
      .map((c) => ({ id: c.id }))];
  const promoted = MG.promotedFromTable(jongTable, 3);
  assert.equal(promoted.length, 3);
  assert.ok(promoted.every((id) => !MG.clubData(id).reserve), 'reserve tidak promosi');
  // Indonesia: semua batas bertukar, ukuran pool tetap, tanpa dobel.
  const id = career('persija', 2948);
  for (let season = 0; season < 3; season++) {
    MG.nextSeason(id);
    const sizes = [1, 2, 3, 4].map((t) => id.divisionPools[t].length);
    assert.deepEqual(sizes, [18, 18, 24, 59], 'pool ID tetap musim ' + season);
    const all = [1, 2, 3, 4].flatMap((t) => id.divisionPools[t]);
    assert.equal(new Set(all).size, all.length, 'tanpa klub dobel/hilang');
    assert.ok(id.divisionPools[id.division].includes(id.userClubId) ||
      id.division === 4, 'klub user di pool divisinya');
    assert.equal(id.pyramidMoves[1].up.length, 3);
    assert.equal(id.pyramidMoves[2].down.length, 3);
    assert.equal(id.pyramidMoves[3].up.length, 4, '4 juara grup Liga 4 promosi');
    assert.equal(id.pyramidMoves[3].down.length, 4);
  }
  // Piramida asing: Inggris/Brasil/Argentina pool tetap + reserve aman.
  [['en-arsenal', [20, 24]], ['br-flamengo', [20, 20]], ['ar-boca-juniors', [30, 36]]]
    .forEach(([clubId, sizes]) => {
      const s = career(clubId, 2949);
      MG.nextSeason(s);
      assert.deepEqual([s.divisionPools[1].length, s.divisionPools[2].length], sizes,
        clubId + ' pool tetap');
      const all = s.divisionPools[1].concat(s.divisionPools[2]);
      assert.equal(new Set(all).size, all.length, clubId + ' tanpa dobel');
      assert.ok(s.divisionPools[1].every((id) => !MG.clubData(id).reserve),
        clubId + ' tidak ada tim reserve di tier 1');
    });
});

test('migrasi save lama tengah musim: seed + jadwal sisa + idempoten', () => {
  const s = career('en-arsenal', 2950);
  for (let i = 0; i < 12 && !s.seasonOver; i++) MG.playNextMatchday(s);
  const snapshot = JSON.parse(JSON.stringify(s));
  delete snapshot.continental;
  delete snapshot.continentalNext;
  delete snapshot.continentalCoef;
  snapshot.fixtures = snapshot.fixtures.filter((f) => f.type !== 'kontinental');
  const migrated = MG.migrateSaveData(snapshot);
  assert.ok(migrated.continental.comps.ucl, 'UCL ter-seed di save lama');
  assert.ok(migrated.continental.userComps.length >= 1, 'klub user lolos salah satu');
  assert.ok(migrated.fixtures.some((f) => f.type === 'kontinental' &&
    migrated.fixtures.indexOf(f) >= migrated.matchdayIndex),
    'sisa ronde kontinental disisipkan ke jadwal');
  assert.ok(migrated.news.some((n) => /Kompetisi kontinental kini dimainkan/.test(n.title)));
  const newsCount = migrated.news.length;
  const again = MG.migrateSaveData(JSON.parse(JSON.stringify(migrated)));
  assert.equal(again.news.filter((n) =>
    /Kompetisi kontinental kini dimainkan/.test(n.title)).length, 1,
    'migrasi idempoten, berita tidak beranak');
  assert.ok(newsCount > 0);
});

test('semusim Inggris + kontinental: juara semua, ekonomi, jadwal musim depan', () => {
  const s = career('en-arsenal', 2951);
  MG.signAllCommercialSlots(s);
  if (MG.sellSeasonTickets) MG.sellSeasonTickets(s);
  const start = s.balance;
  let guard = 0;
  while (!s.seasonOver && guard++ < 280) MG.playNextMatchday(s);
  assert.ok(s.seasonOver, 'musim selesai');
  MG.CONTINENTAL_KEYS.forEach((key) => {
    assert.ok(s.continental.comps[key].winner, key + ' juara tercatat');
    assert.ok(s.seasonSummary.continentalWinners[key], key + ' di ringkasan musim');
  });
  console.log('  ekonomi Arsenal + UCL/CWC', MG.fmtRp(start), '->', MG.fmtRp(s.balance),
    '| posisi', s.seasonSummary.position,
    '| lolos musim depan:', s.seasonSummary.continentalNextComps.join(',') || '-');
  assert.ok(s.balance > 0, 'ekonomi tetap positif');
  MG.nextSeason(s);
  if (s.seasonSummary === null && s.continental.userComps.length) {
    assert.ok(s.fixtures.filter((f) => f.type === 'kontinental').length >= 14,
      'lolos kontinental = jadwal musim depan benar-benar ada');
  }
});

test('guard UI/file V2.9.4: dropdown, koefisien, statistik, versi v34', () => {
  const ui = read('js/ui.js'), css = read('css/style.css');
  ['kompetisi-sel', 'kompetisiDropdownHtml', 'coefficientHtml', 'compLeadersHtml',
   'Top Skor', 'Top Assist', 'Clean Sheet', 'Bracket ', 'CONTINENTAL_KEYS']
    .forEach((x) => assert.ok(ui.includes(x), 'ui ada ' + x));
  assert.ok(!ui.includes('dunia latar (klub Anda tidak lolos)'),
    'label latar lama hilang');
  assert.ok(css.includes('.comp-stats') && css.includes('.comp-select'), 'css kompetisi');
  assert.match(read('index.html'), /js\/continental\.js\?v=20261230-53/);
  assert.match(read('sw.js'), /manajer-garuda-v3-50/);
  assert.match(read('js/generate.js'), /DATA_VERSION = '20261230-53'/);
  assert.match(read('.github/workflows/validate.yml'), /tests\/ci-run\.js/);
  assert.match(read('README.md'), /V2\.9\.4/);
});

console.log('\nv294: ' + passed + ' tes lulus');
