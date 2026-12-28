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

function orderedLeagueResults(state, firstId) {
  const order = [firstId].concat(state.leagueIds.filter((id) => id !== firstId));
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

[1, 2, 3].forEach((tier) => {
  const clubs = MG.divisionClubs(tier);
  const chosen = clubs[0];
  const state = career(chosen.id, 20261228 + tier);
  assert.equal(state.division, tier, 'career starts in the selected club tier');
  assert.equal(state.leagueIds.length, clubs.length, 'all clubs in selected tier are scheduled');
  assert.equal(new Set(state.leagueIds).size, state.leagueIds.length, 'league has no duplicate clubs');
  assert.ok(state.clubs[chosen.id].squad.length >= 22, 'selected club has a playable squad');
  assert.ok(state.fixtures.some((fixture) => fixture.type === 'liga'), 'league fixtures are generated');
});

{
  const state = career(MG.CLUBS_L3[0].id, 20261301);
  state.results = orderedLeagueResults(state, state.userClubId);
  MG.endSeason(state, MG.rng(state));
  MG.nextSeason(state, false);
  assert.equal(state.division, 2, 'top Liga Nusantara club is promoted to Championship');
  assert.ok(state.leagueIds.includes(state.userClubId), 'promoted club is retained in its new division');
  assert.equal(state.leagueIds.length, 18, 'promoted division has 18 clubs');
  assert.equal(new Set(state.leagueIds).size, 18, 'promoted division has no duplicate clubs');
}

{
  const state = career('persija', 20261302);
  state.results = orderedLeagueResults(state, state.leagueIds[state.leagueIds.length - 1]);
  MG.endSeason(state, MG.rng(state));
  MG.nextSeason(state, false);
  assert.equal(state.division, 2, 'bottom Super League club is relegated to Championship');
  assert.ok(state.leagueIds.includes('persija'), 'relegated club is retained in its new division');
  assert.equal(state.leagueIds.length, 18, 'relegated division has 18 clubs');
  assert.equal(new Set(state.leagueIds).size, 18, 'relegated division has no duplicate clubs');
}

console.log('Competition smoke tests passed: tier 1–3 career setup, fixtures, promotion and relegation.');
