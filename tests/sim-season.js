'use strict';
// Uji simulasi musim penuh (dirujuk README): node tests/sim-season.js
// Karier seed tetap dimainkan sampai akhir musim; assert invarian dasar.
const assert = require('node:assert/strict');
require('../js/utils.js');
require('../js/data-clubs.js');
require('../js/data-expansion.js');
require('../js/data-indonesia-tiers.js');
require('../js/generate.js');
require('../js/engine.js');
require('../js/state.js');
require('../js/crud.js');
require('../js/world.js');
require('../js/commercial.js');

const MG = globalThis.MG;

for (const [clubId, seed] of [['persija', 20261226], ['persib', 12345], [MG.CLUBS_L2[0].id, 999]]) {
  const state = MG.newCareer({ manager: 'Bos Tes', difficulty: 'normal', clubId, seed });
  let guard = 0;
  while (!state.seasonOver && guard++ < 80) MG.playNextMatchday(state);
  assert.ok(state.seasonOver, clubId + ': musim harus selesai');
  const league = state.results.filter((r) => r.type === 'liga');
  const table = MG.computeTable(state.leagueIds, league);
  assert.ok(table.every((t) => t.p === (state.leagueIds.length - 1) * 2),
    clubId + ': semua klub main double round-robin penuh');
  const goals = league.reduce((sum, r) => sum + r.homeGoals + r.awayGoals, 0);
  const perMatch = goals / league.length;
  assert.ok(perMatch > 1.6 && perMatch < 4.2, clubId + ': gol/laga wajar, dapat ' + perMatch.toFixed(2));
  assert.ok(state.cup.winner, clubId + ': Piala Indonesia ada juara');
  assert.ok(Array.isArray(state.awards), clubId + ': penghargaan tercatat');
  assert.ok(Number.isFinite(state.balance), clubId + ': saldo valid');
  console.log('ok - musim penuh', clubId, '| gol/laga', perMatch.toFixed(2),
    '| juara liga', MG.clubData(table[0].id).name,
    '| posisi user', table.findIndex((t) => t.id === clubId) + 1,
    '| saldo', MG.fmtRp(state.balance));
}

// Musim berikutnya bisa dimulai dari state akhir musim.
{
  const state = MG.newCareer({ manager: 'Bos Tes', difficulty: 'normal', clubId: 'persija', seed: 31337 });
  let guard = 0;
  while (!state.seasonOver && guard++ < 80) MG.playNextMatchday(state);
  MG.nextSeason(state, false);
  assert.equal(state.season, 2027);
  assert.ok(state.fixtures.some((f) => f.type === 'liga'));
  MG.playNextMatchday(state);
  assert.ok(state.results.length > 0);
  console.log('ok - transisi musim berikutnya jalan');
}

console.log('\nSeason simulation tests passed.');
