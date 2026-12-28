'use strict';

const assert = require('node:assert/strict');
require('../js/utils.js');
require('../js/data-clubs.js');
require('../js/data-expansion.js');
require('../js/data-indonesia-tiers.js');
require('../js/generate.js');
require('../js/engine.js');
require('../js/state.js');

const MG = globalThis.MG;

function career(clubId, seed) {
  return MG.newCareer({ manager: 'Test Manager', difficulty: 'normal', clubId, seed });
}

function orderedLeagueResults(state, rankedId, atBottom) {
  const others = state.leagueIds.filter((id) => id !== rankedId);
  const order = atBottom ? others.concat([rankedId]) : [rankedId].concat(others);
  const rank = new Map(order.map((id, index) => [id, index]));
  const results = [];
  state.fixtures.filter((fixture) => fixture.type === 'liga').forEach((fixture) => {
    fixture.matches.forEach((match) => {
      const homeBetter = rank.get(match.homeId) < rank.get(match.awayId);
      results.push({
        type: 'liga',
        homeId: match.homeId,
        awayId: match.awayId,
        homeGoals: homeBetter ? 3 : 0,
        awayGoals: homeBetter ? 0 : 3
      });
    });
  });
  return results;
}

function finishAndAdvance(state) {
  state.results = orderedLeagueResults(state, state.userClubId, state.forceBottom);
  MG.endSeason(state, MG.rng(state));
  MG.nextSeason(state, false);
  assert.ok(state.leagueIds.includes(state.userClubId), 'manager club remains in its new division');
  assert.equal(new Set(state.leagueIds).size, state.leagueIds.length, 'new division has no duplicate clubs');
}

{
  const state = career(MG.CLUBS_L3[1].id, 20261299);
  const expectedMatches = state.fixtures.find((fixture) => fixture.type === 'liga').matches.length;
  MG.playNextMatchday(state);
  assert.equal(state.matchdayIndex, 1, 'a playable tier advances its first matchday');
  assert.equal(state.results.filter((result) => result.type === 'liga').length, expectedMatches, 'all fixtures in the active tier are simulated');
}

[1, 2, 3].forEach((tier) => {
  const clubs = MG.divisionClubs(tier);
  const chosen = clubs[0];
  const state = career(chosen.id, 20261228 + tier);
  assert.equal(state.division, tier, 'career starts in the selected club tier');
  assert.equal(state.leagueIds.length, clubs.length, 'all clubs in selected tier are scheduled');
  assert.equal(new Set(state.leagueIds).size, state.leagueIds.length, 'league has no duplicate clubs');
  assert.equal(state.divisionPools[tier].length, clubs.length, 'division membership is initialized and persisted');
  assert.ok(state.clubs[chosen.id].squad.length >= 22, 'selected club has a playable squad');
  assert.ok(state.fixtures.some((fixture) => fixture.type === 'liga'), 'league fixtures are generated');
});

{
  const state = career(MG.CLUBS_L3[0].id, 20261301);
  finishAndAdvance(state);
  assert.equal(state.division, 2, 'top Liga Nusantara club is promoted to Championship');
  assert.equal(state.leagueIds.length, 18, 'promoted division has 18 clubs');
  assert.ok(state.divisionPools[2].includes(state.userClubId), 'promoted club is persisted in the new division pool');
  assert.ok(!state.divisionPools[3].includes(state.userClubId), 'promoted club leaves the old division pool');
}

{
  const state = career('persija', 20261302);
  state.forceBottom = true;
  finishAndAdvance(state);
  assert.equal(state.division, 2, 'bottom Super League club is relegated to Championship');
  assert.equal(state.leagueIds.length, 18, 'relegated division has 18 clubs');
  assert.ok(state.divisionPools[2].includes('persija'), 'relegated club is persisted in the new division pool');
  assert.ok(!state.divisionPools[1].includes('persija'), 'relegated club leaves the old division pool');
}

{
  const state = career('psis', 20261303);
  finishAndAdvance(state);
  assert.equal(state.division, 1, 'top Championship club is promoted to Super League');
  assert.equal(state.leagueIds.length, 18, 'promoted top division has 18 clubs');
}

{
  const state = career('psis', 20261304);
  state.forceBottom = true;
  finishAndAdvance(state);
  assert.equal(state.division, 3, 'bottom Championship club is relegated to Liga Nusantara');
  assert.equal(state.leagueIds.length, 24, 'relegated third tier has 24 clubs');
}

{
  const groups = MG.indonesiaL4Groups('2025-26');
  assert.equal(groups.length, 2, 'historical Liga 4 data remains separated by province');
  assert.deepEqual(groups.map((group) => group.region), ['JATIM', 'JATENG']);
  assert.equal(groups[0].clubs.length, 69, 'East Java snapshot contains 69 listed clubs');
  assert.equal(groups[1].clubs.length, 26, 'Central Java snapshot contains 26 listed clubs');
  assert.ok(groups.every((group) => group.season === '2025-26' && group.tier === 4));
  assert.equal(MG.clubDivision(MG.CLUBS_L4[0].id), 4, 'historical Liga 4 clubs are never misclassified as tier 1');
  assert.throws(() => career(MG.CLUBS_L4[0].id, 20261299), /arsip historis regional 2025\/26/, 'unsupported historical Liga 4 clubs cannot start a misleading career');
}

console.log('Competition smoke tests passed: tier 1–3 setup, fixtures, promotion and relegation in both directions.');
