'use strict';
// Tes V2.3: logo asli Wikipedia, bendera negara, divisi kedua Eropa +
// promosi/degradasi (termasuk aturan tim B/Jong), pemain asli Wikipedia,
// dan wiring update service worker anti-stale-UI.
// Jalankan: node tests/v23-data.js
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
require('../js/utils.js');
require('../js/data-clubs.js');
require('../js/data-expansion.js');
require('../js/data-indonesia-tiers.js');
require('../js/data-real.js');
require('../js/icons.js');
require('../js/data-world.js');
require('../js/data-lower.js');
require('../js/data-southamerica.js');
require('../js/data-liga4.js');
require('../js/generate.js');
require('../js/engine.js');
require('../js/state.js');
require('../js/live.js');
require('../js/manager.js');
require('../js/crud.js');
require('../js/world.js');
require('../js/commercial.js');

const MG = globalThis.MG;
const root = path.join(__dirname, '..');
let passed = 0;
function test(name, fn) { fn(); passed++; console.log('ok -', name); }

test('bendera: 24 negara punya file flag + flagImg di onboarding', () => {
  assert.equal(MG.COUNTRIES.length, 24); // 18 V2.3 + 5 Amerika Selatan V2.5.2 + AS V2.9.3
  for (const c of MG.COUNTRIES) {
    const f = path.join(root, 'assets/flags', c.id.toLowerCase() + '.png');
    assert.ok(fs.existsSync(f) && fs.statSync(f).size > 100, 'flag ' + c.id + ' ada');
    assert.equal(c.flag, 'assets/flags/' + c.id.toLowerCase() + '.png');
    assert.ok(MG.flagImg(c.id, 40).includes('assets/flags/' + c.id.toLowerCase() + '.png'));
  }
  const ui = fs.readFileSync(path.join(root, 'js/ui.js'), 'utf8');
  assert.ok(ui.includes('MG.flagImg(c.id'), 'picker negara menampilkan bendera, bukan kode saja');
  const sw = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
  assert.ok(sw.includes('assets/flags/en.png') && sw.includes('assets/flags/id.png'), 'flag di-precache SW');
});

test('logo asli: cakupan file logo katalog tinggi, fallback prosedural hanya onerror', () => {
  const clubs = MG.catalogClubs();
  assert.equal(clubs.length, 735, 'katalog 705 V2.5.2 + 30 MLS V2.9.3');
  let have = 0; const missing = [];
  for (const c of clubs) {
    const f = path.join(root, 'assets/logos', c.id + '.png');
    if (fs.existsSync(f) && fs.statSync(f).size > 500) have++;
    else missing.push(c.id);
  }
  console.log('   logo asli:', have, '/', clubs.length, 'kurang:', missing.slice(0, 12).join(','));
  assert.ok(have >= 670, 'minimal 670 logo asli (30 MLS badge prosedural berlabel), dapat ' + have);
  for (const id of ['en-arsenal', 'es-real-madrid', 'persija', 'en-coventry-city']) {
    assert.ok(fs.existsSync(path.join(root, 'assets/logos', id + '.png')), 'logo ' + id);
  }
  const ui = fs.readFileSync(path.join(root, 'js/ui.js'), 'utf8');
  assert.ok(ui.includes("assets/logos/' + id + '.png'") && ui.includes('loading="lazy"'), 'logo lazy-load');
  assert.ok(ui.includes('onerror'), 'badge prosedural hanya fallback onerror');
});

test('divisi kedua Eropa: 8 liga, 157 klub asli, tim reserve terflag', () => {
  const expected = { 'en-championship': 24, 'es-segunda': 22, 'it-serieb': 20, 'de-2bundesliga': 18,
    'fr-ligue2': 18, 'nl-eerste': 20, 'pt-liga2': 18, 'be-challenger': 17 };
  let total = 0;
  for (const [id, n] of Object.entries(expected)) {
    const league = MG.leagueById(id);
    assert.ok(league && league.tier === 2 && league.pyramid, id + ' tier2 piramida');
    assert.equal(MG.clubsInLeague(id).length, n, id + ' jumlah klub');
    total += n;
    const t1 = MG.leagueForTier(league.country, 1);
    assert.ok(t1 && t1.pyramid, league.country + ' tier1 ikut piramida');
    assert.ok(league.financeScale < t1.financeScale, id + ' finansial di bawah tier1');
    const maxT2 = Math.max(...MG.clubsInLeague(id).map(c => c.strength));
    const minT1 = Math.min(...MG.clubsInLeague(t1.id).map(c => c.strength));
    assert.ok(maxT2 <= minT1 + 2, id + ' kekuatan terkalibrasi di bawah tier1');
  }
  assert.equal(total, 157);
  const reserve = MG.catalogClubs().filter(c => c.reserve).map(c => c.name);
  for (const name of ['Real Sociedad B', 'Jong Ajax', 'Porto B', 'Benfica B', 'RSCA Futures', 'Club NXT']) {
    assert.ok(reserve.includes(name), name + ' reserve');
  }
  assert.ok(!reserve.includes('Willem II'), 'Willem II bukan tim reserve');
  // Onboarding: negara Eropa menampilkan dua tier.
  assert.deepEqual(MG.leaguesInCountry('EN').map(l => l.tier), [1, 2]);
  assert.deepEqual(MG.leaguesInCountry('JP').map(l => l.tier), [1], 'negara satu liga tetap satu');
});

test('aturan promosi: tim B/Jong dilewati walau finis teratas', () => {
  const table = [{ id: 'nl-jong-ajax' }, { id: 'nl-jong-psv' },
    ...MG.clubsInLeague('nl-eerste').filter(c => !c.reserve).slice(0, 4).map(c => ({ id: c.id }))];
  const promoted = MG.promotedFromTable(table, 3);
  assert.equal(promoted.length, 3);
  assert.ok(!promoted.includes('nl-jong-ajax') && !promoted.includes('nl-jong-psv'));
});

test('karier tier-2: promosi ke tier-1, pool bertukar tanpa tumpang tindih', () => {
  const s = MG.newCareer({ manager: 'Bos', difficulty: 'normal', gameMode: 'sandbox', clubId: 'en-coventry-city', seed: 42 });
  assert.equal(s.division, 2);
  assert.equal(s.leagueId, 'en-championship');
  assert.equal(s.leagueIds.length, 24);
  assert.equal(Object.keys(s.clubs).length, 44, 'tier1+tier2 diinstansiasi');
  let guard = 0;
  while (!s.seasonOver && guard++ < 90) MG.playNextMatchday(s);
  assert.ok(s.seasonOver);
  const wasPromoted = s.seasonSummary.promoted.includes('en-coventry-city');
  MG.nextSeason(s, false);
  assert.equal(s.season, 2027);
  assert.ok(s.leagueIds.includes('en-coventry-city'), 'user tetap di liganya');
  assert.equal(s.divisionPools[1].length, 20);
  assert.equal(s.divisionPools[2].length, 24);
  assert.equal(s.divisionPools[1].filter(id => s.divisionPools[2].includes(id)).length, 0, 'pool tidak tumpang tindih');
  if (wasPromoted) {
    assert.equal(s.division, 1, 'promosi -> division 1');
    assert.equal(s.leagueId, 'en-premier');
    assert.equal(s.leagueIds.length, 20);
  } else {
    assert.equal(s.division, 2);
    assert.equal(s.leagueId, 'en-championship');
  }
});

test('karier tier-1 terdegradasi: lanjut di tier-2, bukan karier berakhir', () => {
  // Klub terlemah Premier League + seed: paksa degradasi dengan melemahkan skuat user.
  const weakest = MG.clubsInLeague('en-premier').slice().sort((a, b) => a.strength - b.strength)[0];
  const s = MG.newCareer({ manager: 'Bos', difficulty: 'sulit', gameMode: 'sandbox', clubId: weakest.id, seed: 99 });
  s.clubs[weakest.id].squad.forEach(p => { p.rating = Math.max(45, p.rating - 25); });
  let guard = 0;
  while (!s.seasonOver && guard++ < 90) MG.playNextMatchday(s);
  assert.ok(s.seasonOver);
  assert.ok(s.seasonSummary.relegated.includes(weakest.id), 'user masuk zona degradasi: pos ' + s.seasonSummary.position);
  MG.nextSeason(s, false);
  assert.equal(s.division, 2, 'turun ke tier-2');
  assert.equal(s.leagueId, 'en-championship');
  assert.equal(s.leagueIds.length, 24);
  assert.ok(s.leagueIds.includes(weakest.id));
  assert.ok(s.fixtures.length > 30, 'musim tier-2 terbangun');
  assert.equal(s.sacked, false, 'Sandbox tidak dipecat karena degradasi');
});

test('pemain asli: file per-liga lazy-load, Arsenal & Persija berisi nama asli', () => {
  const dir = path.join(root, 'data/players');
  assert.ok(fs.existsSync(dir), 'data/players ada');
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.js'));
  assert.ok(files.length >= 15, 'minimal 15 file liga pemain asli, dapat ' + files.length);
  for (const f of files) require(path.join(dir, f));
  const byLeague = MG.REAL_SQUADS_BY_LEAGUE || {};
  const arsenal = (byLeague['en-premier'] || {})['en-arsenal'] || [];
  assert.ok(arsenal.length >= 20, 'skuad Arsenal asli >=20, dapat ' + arsenal.length);
  assert.ok(arsenal.some(t => /Saka/.test(t[0])), 'Bukayo Saka di Arsenal');
  assert.ok(arsenal.every(t => ['GK', 'DF', 'MF', 'FW'].includes(t[1])), 'posisi valid');
  const persijaReal = MG.realSquadFor(MG.clubData('persija'));
  assert.ok(persijaReal && persijaReal.length >= 20, 'skuad Persija asli dari data-real');
  // Skuat hasil generate dari data asli: nama asli terbawa, rating masuk akal.
  const s = MG.newCareer({ manager: 'Bos', difficulty: 'normal', gameMode: 'normal', clubId: 'en-arsenal', seed: 5 });
  const squad = s.clubs['en-arsenal'].squad;
  assert.ok(squad.some(p => /Saka/.test(p.name) && p.real), 'Saka masuk skuat karier');
  assert.ok(squad.filter(p => p.real).length >= 20, 'mayoritas skuat pemain asli');
  assert.ok(squad.every(p => p.rating >= 45 && p.rating <= 92), 'rating termodel masuk akal');
  // Cakupan keseluruhan dilaporkan.
  let realClubs = 0;
  for (const c of MG.catalogClubs()) if (MG.realSquadFor(c)) realClubs++;
  console.log('   klub dengan skuad asli:', realClubs, '/', MG.catalogClubs().length);
  assert.ok(realClubs >= 350, 'minimal 350 klub skuad asli, dapat ' + realClubs);
});

test('SW update fix: skipWaiting + clients.claim + network-first index', () => {
  const sw = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
  assert.ok(/manajer-garuda-v3-([5-9]|\d{2,})/.test(sw), 'cache di atas v3-4');
  assert.ok(sw.includes('self.skipWaiting()'), 'skipWaiting saat install');
  assert.ok(sw.includes('self.clients.claim()'), 'clients.claim saat activate');
  assert.ok(sw.includes("e.request.mode === 'navigate'"), 'network-first navigasi/index');
  assert.ok(sw.includes('js/data-lower.js'), 'data-lower di-precache');
  const index = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  assert.ok(/202612(2[89]|30)-([8-9]|\d{2,})/.test(index), 'cache-bust di atas -7');
  assert.ok(index.includes('js/data-lower.js'), 'data-lower dimuat index');
  const pwa = fs.readFileSync(path.join(root, 'js/pwa.js'), 'utf8');
  assert.ok(pwa.includes('controllerchange'), 'reload sekali saat SW baru mengambil alih');
});

console.log('\nV2.3 data tests passed: ' + passed + ' tests.');
