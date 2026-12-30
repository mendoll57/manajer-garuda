'use strict';
// Tes V2.9.8: jelajah klasemen/cup/super cup semua negara (simulasi
// latar bergerak, juara + promosi/degradasi latar konsisten, bracket
// kontinental per babak termasuk TBD), super cup negara user sebagai
// fixture, migrasi save lama, save ringkas. Jalankan: node tests/v298.js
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

test('katalog kompetisi: semua negara punya liga/cup/super cup', () => {
  const s = career('persib', 2981);
  assert.equal(MG.COUNTRIES.length, 24);
  MG.COUNTRIES.forEach((c) => {
    const comps = MG.worldCountryComps(s, c.id);
    assert.ok(comps.some((x) => x.kind === 'league'), c.id + ' liga');
    assert.ok(comps.some((x) => x.kind === 'cup'), c.id + ' cup');
    assert.ok(comps.some((x) => x.kind === 'supercup'), c.id + ' super cup');
  });
  ['EN', 'PT', 'JP', 'MY', 'TH'].forEach((c) => {
    assert.ok(MG.worldCountryComps(s, c).some((x) => x.kind === 'leaguecup'),
      c + ' piala liga');
  });
  assert.ok(!MG.worldCountryComps(s, 'ES').some((x) => x.kind === 'leaguecup'),
    'Spanyol tanpa piala liga (format nyata)');
  const wc = s.worldComp;
  assert.equal(Object.keys(wc.leagues).length, MG.LEAGUES.length - 1,
    'semua liga katalog kecuali liga user disimulasikan latar');
  assert.equal(Object.keys(wc.cups).length, 23, 'cup negara lain');
  assert.equal(Object.keys(wc.superCups).length, 24, 'super cup semua negara');
  console.log('  liga latar:', Object.keys(wc.leagues).length,
    '| cup:', Object.keys(wc.cups).length,
    '| piala liga:', Object.keys(wc.leagueCups).length);
});

test('klasemen 3 negara lain bergerak + top skor/assist', () => {
  const s = career('persib', 2982);
  const before = {};
  ['EN', 'ES', 'BR'].forEach((c) => {
    const t = MG.worldLeagueTable(s, MG.tier1LeagueOf(c).id);
    before[c] = t.map((x) => x.pts).join(',');
    assert.ok(t.every((x) => x.p === 0), c + ' awal musim 0 main');
  });
  MG.advanceWorldComp(s, MG.rng(s), 0.5);
  ['EN', 'ES', 'BR'].forEach((c) => {
    const league = MG.tier1LeagueOf(c);
    const t = MG.worldLeagueTable(s, league.id);
    assert.ok(t[0].p > 10, c + ' sudah main ' + t[0].p);
    assert.notEqual(t.map((x) => x.pts).join(','), before[c],
      c + ' klasemen berubah');
    assert.ok(t[0].pts >= t[t.length - 1].pts, c + ' urutan poin');
    const entry = s.worldComp.leagues[league.id];
    assert.ok(entry.last.length > 0, c + ' hasil pekan terakhir');
    assert.ok(entry.scorers.length > 0 && entry.scorers[0][2] > 0,
      c + ' top skor latar');
    console.log(' ', c, 'pemimpin', MG.clubData(t[0].id).name, t[0].pts,
      'poin, top skor', entry.scorers[0][0], entry.scorers[0][2], 'gol');
  });
  // Liga 4 grup tetap terbaca per grup.
  const l4 = MG.worldLeagueTable(s, 'id-liga4', 'b');
  assert.ok(l4.length >= 12 && l4[0].p > 0, 'Liga 4 grup B bergerak');
});

test('cup + piala liga + super cup latar sampai juara', () => {
  const s = career('persib', 2983);
  MG.advanceWorldComp(s, MG.rng(s), 1);
  ['EN', 'ES', 'JP'].forEach((c) => {
    const cup = s.worldComp.cups[c];
    assert.ok(cup.winner, c + ' cup ada juara');
    assert.deepEqual(cup.stages.map((x) => x.ties.length), [8, 4, 2, 1],
      c + ' bracket cup lengkap');
    assert.equal(cup.stages[3].ties[0][5], cup.winner);
  });
  assert.ok(s.worldComp.leagueCups.EN.winner, 'EFL Cup ada juara');
  const superPlayed = Object.values(s.worldComp.superCups)
    .filter((x) => x.played && x.winner).length;
  assert.equal(superPlayed, 24, 'semua super cup selesai');
  console.log('  juara FA Cup:', MG.clubData(s.worldComp.cups.EN.winner).name,
    '| EFL Cup:', MG.clubData(s.worldComp.leagueCups.EN.winner).name,
    '| Community Shield:',
    MG.clubData(s.worldComp.superCups.EN.winner).name);
});

test('finish: juara semua negara + promosi/degradasi latar konsisten', () => {
  const s = career('persib', 2984);
  const prev = MG.finishWorldComp(s, MG.rng(s));
  MG.COUNTRIES.forEach((c) => {
    assert.ok(prev.champions[c.id].league, c.id + ' juara liga');
    if (c.id !== s.countryId)
      assert.ok(prev.champions[c.id].cup, c.id + ' juara cup');
    // Cup negara user dimainkan di kalender user; di tes standalone ini
    // belum dimainkan jadi juaranya jujur null, bukan dikarang.
    assert.ok(prev.champions[c.id].superCup, c.id + ' juara super cup');
  });
  // Inggris (bukan negara user): pool musim depan bertukar 3 klub,
  // ukuran tetap, tanpa dobel, reserve tidak promosi.
  const en1 = prev.pools.EN[1], en2 = prev.pools.EN[2];
  assert.equal(en1.length, 20); assert.equal(en2.length, 24);
  assert.equal(en1.filter((id) => en2.includes(id)).length, 0, 'tanpa dobel');
  const catalog1 = MG.clubsInLeague(MG.tier1LeagueOf('EN').id)
    .map((c) => c.id);
  const promoted = en1.filter((id) => !catalog1.includes(id));
  assert.equal(promoted.length, 3, '3 promosi latar Inggris');
  promoted.forEach((id) => assert.ok(!MG.clubData(id).reserve,
    'reserve tidak promosi: ' + id));
  // Peringkat latar = tabel latar (bukan undian kekuatan).
  const ranked = MG.worldRankedCountry(s, 'EN');
  assert.equal(ranked[0], prev.champions.EN.league,
    'juara = pemimpin tabel latar');
  console.log('  juara Inggris:', MG.clubData(prev.champions.EN.league).name,
    '| promosi:', promoted.map((id) => MG.clubData(id).name).join(', '));
});

test('super cup negara user: fixture pembuka dimainkan', () => {
  const s = career('en-arsenal', 2985);
  assert.equal(s.fixtures[0].type, 'supercup');
  assert.match(s.fixtures[0].label, /Community Shield/);
  const report = MG.playNextMatchday(s);
  assert.ok(report, 'laga super cup menghasilkan laporan');
  const sup = s.worldComp.superCups.EN;
  assert.ok(sup.played && sup.winner, 'hasil super cup tercatat');
  assert.equal(s.results[0].type, 'supercup');
  console.log('  Community Shield:', MG.clubData(sup.homeId).name, sup.hg +
    '-' + sup.ag, MG.clubData(sup.awayId).name,
    '| juara', MG.clubData(sup.winner).name);
});

test('bracket kontinental per babak: TBD sebelum grup selesai', () => {
  const s = career('en-arsenal', 2986);
  const ucl = MG.continentalBracket(s, 'ucl');
  assert.deepEqual(ucl.map((x) => x.stage),
    ['16 Besar', 'Perempat Final', 'Semifinal', 'Final']);
  assert.deepEqual(ucl.map((x) => x.tbd), [8, 4, 2, 1],
    'slot TBD jujur sebelum undian knockout');
  const suda = MG.continentalBracket(s, 'suda');
  assert.equal(suda[0].stage, 'Playoff');
  assert.equal(suda[0].tbd, 8);
  const cwc = MG.continentalBracket(s, 'cwc');
  assert.deepEqual(cwc.map((x) => x.stage),
    ['Perempat Final', 'Semifinal', 'Final']);
  const uecl = MG.continentalBracket(s, 'uecl');
  assert.deepEqual(uecl.map((x) => x.stage), ['Semifinal', 'Final']);
});

test('bracket UCL lengkap sampai final setelah musim latar selesai', () => {
  const s = career('persib', 2987);
  MG.finishContinentalBackground(s, MG.rng(s));
  const ucl = MG.continentalBracket(s, 'ucl');
  assert.deepEqual(ucl.map((x) => x.ties.length), [8, 4, 2, 1]);
  assert.ok(ucl.every((x) => x.tbd === 0), 'tidak ada TBD tersisa');
  assert.ok(ucl[3].ties[0].winner, 'final ada pemenang');
  assert.equal(ucl[3].ties[0].winner, s.continental.comps.ucl.winner);
  console.log('  juara UCL latar:',
    MG.clubData(s.continental.comps.ucl.winner).name);
});

test('bracket piala domestik user per babak', () => {
  const s = career('persib', 2988);
  const bracket = MG.userCupBracket(s);
  assert.deepEqual(bracket.map((x) => x.stage),
    ['16 Besar', 'Perempat Final', 'Semifinal', 'Final']);
  assert.deepEqual(bracket.map((x) => x.tbd), [8, 4, 2, 1]);
});

test('migrasi save lama: klasemen latar terisi progres saat ini', () => {
  const s = career('persib', 2989);
  for (let i = 0; i < 12; i++) MG.playNextMatchday(s);
  const data = JSON.parse(JSON.stringify(s));
  delete data.worldComp; delete data.worldCompPrev; delete data.worldCompV298;
  MG.migrateSaveData(data);
  assert.ok(data.worldComp, 'worldComp dibuat migrasi');
  const en = MG.worldLeagueTable(data, MG.tier1LeagueOf('EN').id);
  assert.ok(en[0].p > 0, 'klasemen Inggris terisi, main ' + en[0].p);
  assert.ok(data.news.some((n) => JSON.stringify(n).includes('V2.9.8')),
    'berita migrasi sekali');
  const playedBefore = en[0].p;
  MG.migrateSaveData(data);
  const en2 = MG.worldLeagueTable(data, MG.tier1LeagueOf('EN').id);
  assert.equal(en2[0].p, playedBefore, 'migrasi idempoten');
  assert.equal(data.news.filter((n) =>
    JSON.stringify(n).includes('Klasemen & cup semua negara')).length, 1,
    'berita migrasi V2.9.8 tepat sekali');
});

test('save ringkas: worldComp di bawah 250KB', () => {
  const s = career('persib', 2990);
  MG.advanceWorldComp(s, MG.rng(s), 1);
  const kb = Math.round(JSON.stringify(s.worldComp).length / 1024);
  assert.ok(kb < 250, 'worldComp ' + kb + 'KB');
  console.log('  ukuran worldComp semusim:', kb + 'KB');
});

test('guard UI jelajah + bracket + versi v41', () => {
  const ui = read('js/ui.js');
  ['Jelajah Negara (Klasemen, Cup, Super Cup)', 'jelajah-country',
   'jelajah-comp', 'bracket-tab', 'Belum diundi', 'simulasi latar',
   'userCupBracketHtml', 'continentalBracket'].forEach((t) =>
    assert.ok(ui.includes(t), 'UI memuat ' + t));
  assert.ok(!ui.includes('Klasemen penuh liga ini tidak disimulasikan'),
    'teks lama liga lain tidak disimulasikan sudah hilang');
  const index = read('index.html');
  assert.ok((index.match(/20261230-58/g) || []).length >= 20,
    'cache-bust 39 di semua aset');
  assert.match(read('sw.js'), /manajer-garuda-v3-55/);
  assert.match(read('js/generate.js'), /DATA_VERSION = '20261230-58'/);
  assert.match(read('.github/workflows/validate.yml'), /tests\/ci-run\.js/);
});

console.log('\nV2.9.8: ' + passed + ' tes lolos.');
