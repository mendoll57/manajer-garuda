'use strict';
// Tes V2.5.2 (Fase D): liga Amerika Selatan playable.
// Katalog Brasil/Argentina/Uruguay/Chile/Kolombia, logo/bendera/skuad asli
// vs generated berlabel, karier semusim + promosi/degradasi, scout region
// Amerika Selatan, ekonomi representatif, migrasi save lama, guard file.
// Jalankan: node tests/v252.js (butuh v252-assets.zip terekstrak)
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
for (const l of ['br-seriea', 'br-serieb', 'ar-primera', 'ar-nacional',
  'uy-primera', 'cl-primera', 'co-primera']) require('../data/players/' + l + '.js');
require('../js/generate.js');
require('../js/engine.js');
require('../js/state.js');
require('../js/live.js');
require('../js/manager.js');
require('../js/crud.js');
require('../js/world.js');
require('../js/commercial.js');
require('../js/academy.js');
require('../js/transfer.js');
require('../js/storage.js');

const MG = globalThis.MG;
const root = path.join(__dirname, '..');
let passed = 0;
function test(name, fn) { fn(); passed++; console.log('ok -', name); }
function career(clubId, seed) {
  return MG.newCareer({ manager: 'Bos', difficulty: 'normal', gameMode: 'normal', clubId, seed: seed || 252 });
}
function playSeason(state) {
  let guard = 0;
  while (!state.seasonOver && guard++ < 90) MG.playNextMatchday(state);
  assert.ok(state.seasonOver, 'musim selesai');
}

const EXPECTED = { 'br-seriea': 20, 'br-serieb': 20, 'ar-primera': 30,
  'ar-nacional': 36, 'uy-primera': 16, 'cl-primera': 16, 'co-primera': 20 };

test('katalog: 24 negara, 37 liga, 735 klub, Amerika Selatan lengkap', () => {
  assert.equal(MG.COUNTRIES.length, 24); // +AS/MLS V2.9.3
  assert.equal(MG.LEAGUES.length, 37);
  assert.equal(MG.catalogClubs().length, 735);
  for (const [id, n] of Object.entries(EXPECTED)) {
    const league = MG.leagueById(id);
    assert.ok(league, 'liga ' + id);
    assert.equal(MG.clubsInLeague(id).length, n, id + ' jumlah klub');
    assert.equal(league.season, '2026', id + ' snapshot musim');
  }
  for (const cc of ['BR', 'AR', 'UY', 'CL', 'CO']) {
    const country = MG.countryById(cc);
    assert.equal(country.region, 'Amerika Selatan', cc + ' region');
    assert.ok(MG.flagImg(cc, 40).includes('assets/flags/' + cc.toLowerCase() + '.png'));
    const f = path.join(root, 'assets/flags', cc.toLowerCase() + '.png');
    assert.ok(fs.existsSync(f) && fs.statSync(f).size > 100, 'bendera ' + cc);
    assert.ok(MG.namePoolFor(cc), 'pool nama lokal ' + cc);
  }
  // Piramida Brasil & Argentina; negara lain satu divisi.
  assert.ok(MG.hasPyramid('BR') && MG.hasPyramid('AR'));
  assert.ok(!MG.hasPyramid('UY') && !MG.hasPyramid('CL') && !MG.hasPyramid('CO'));
  assert.equal(MG.pyramidSpots('BR'), 4, 'Brasil 4 degradasi');
  assert.equal(MG.pyramidSpots('AR'), 2, 'Argentina 2 degradasi');
  assert.equal(MG.pyramidSpots('EN'), 3, 'Eropa tetap 3');
  assert.equal(MG.leagueById('ar-primera').rounds, 1, 'Argentina satu putaran');
});

test('logo & skuad asli vs generated berlabel jujur', () => {
  let clubs = 0, logos = 0, squads = 0, players = 0;
  for (const id of Object.keys(EXPECTED)) {
    for (const c of MG.clubsInLeague(id)) {
      clubs++;
      const f = path.join(root, 'assets/logos', c.id + '.png');
      const hasFile = fs.existsSync(f) && fs.statSync(f).size > 500;
      if (c.logoFile === false) {
        assert.ok(!MG.hasRealLogo(c), c.id + ' badge prosedural, bukan logo palsu');
        assert.match(MG.dataStatusLabel(c), /badge prosedural|generated/, c.id + ' label jujur');
      } else {
        assert.ok(hasFile, c.id + ' file logo asli ada');
        logos++;
      }
      const real = MG.realSquadFor(c);
      if (c.playerData === 'real-squad') {
        assert.ok(real && real.length >= 15, c.id + ' skuad asli >=15');
        squads++; players += real.length;
      } else {
        assert.equal(c.playerData, 'generated', c.id + ' label generated');
        assert.match(MG.dataStatusLabel(c), /pemain generated/, c.id + ' label generated tampil');
        assert.ok(!real, c.id + ' tidak diklaim skuad asli');
      }
    }
  }
  console.log('   Amerika Selatan:', clubs, 'klub, logo asli', logos,
    ', skuad asli', squads, ', pemain asli', players);
  assert.equal(clubs, 158);
  assert.ok(logos >= 157, 'logo asli >=157/158');
  assert.ok(squads >= 156, 'skuad asli >=156/158');
  assert.ok(players >= 4300, 'pemain asli >=4300');
  // Klub ikonik ada dengan data asli.
  for (const id of ['br-flamengo', 'br-palmeiras', 'ar-river-plate', 'ar-boca-juniors',
    'uy-penarol', 'uy-nacional', 'cl-colo-colo', 'co-atletico-nacional']) {
    const c = MG.clubData(id);
    assert.ok(c && c.playerData === 'real-squad' && MG.hasRealLogo(c), id + ' asli');
  }
});

test('kalibrasi kekuatan/finansial antar benua masuk akal', () => {
  const top = id => Math.max(...MG.clubsInLeague(id).map(c => c.strength));
  const bottom = id => Math.min(...MG.clubsInLeague(id).map(c => c.strength));
  assert.ok(top('br-seriea') < top('en-premier'), 'Brasil top di bawah elite Eropa');
  assert.ok(top('br-seriea') > top('jp-j1'), 'Brasil top di atas liga Asia');
  assert.ok(top('ar-primera') < top('br-seriea'), 'Argentina di bawah Brasil');
  assert.ok(top('br-serieb') < bottom('br-seriea') + 4, 'Série B di bawah Série A');
  assert.ok(MG.leagueById('br-seriea').financeScale > MG.leagueById('jp-j1').financeScale);
  assert.ok(MG.leagueById('br-seriea').financeScale < MG.leagueById('fr-ligue1').financeScale);
  assert.ok(MG.leagueById('ar-primera').financeScale < MG.leagueById('br-seriea').financeScale);
  // Talenta muda Amerika Selatan: potensial pemain muda nyata terangkat.
  const s = career('br-flamengo', 252);
  const young = s.clubs[s.userClubId].squad.filter(p => p.age <= 21);
  assert.ok(young.length >= 1, 'ada pemain muda asli di Flamengo');
  assert.ok(Math.max(...young.map(p => p.potential)) >= 80, 'prospek muda berpotensi tinggi');
});

test('karier Brasil semusim + degradasi 4 + musim berikutnya', () => {
  const s = career('br-flamengo', 252);
  assert.equal(s.countryId, 'BR');
  assert.equal(s.leagueIds.length, 20);
  assert.equal(s.fixtures.filter(f => f.type === 'liga').length, 38, 'double round-robin');
  const squad = s.clubs[s.userClubId].squad;
  assert.ok(squad.some(p => p.real), 'pemain asli Wikipedia di skuad');
  playSeason(s);
  assert.equal(s.seasonSummary.relegated.length, 4, '4 klub degradasi Brasil');
  MG.nextSeason(s);
  assert.equal(s.division, 1);
  assert.equal(s.leagueIds.length, 20, 'pool tier-1 tetap 20 setelah tukar promosi');
  assert.equal(s.divisionPools[2].length, 20, 'pool tier-2 tetap 20');
  const all = s.divisionPools[1].concat(s.divisionPools[2]);
  assert.equal(new Set(all).size, 40, 'tidak ada klub dobel/hilang di piramida');
});

test('karier Argentina: 30 klub satu putaran, degradasi 2, tier-2 playable', () => {
  const s = career('ar-river-plate', 253);
  assert.equal(s.leagueIds.length, 30);
  assert.equal(s.fixtures.filter(f => f.type === 'liga').length, 29, 'satu putaran 29 pekan');
  playSeason(s);
  assert.equal(s.seasonSummary.relegated.length, 2, '2 klub degradasi Argentina');
  MG.nextSeason(s);
  assert.equal(s.leagueIds.length, 30);
  assert.equal(s.divisionPools[2].length, 36);
  const t2 = career('ar-godoy-cruz', 254);
  assert.equal(t2.division, 2);
  assert.equal(t2.leagueIds.length, 36);
  assert.equal(t2.fixtures.filter(f => f.type === 'liga').length, 35, 'Primera Nacional satu putaran');
  playSeason(t2);
  assert.equal(t2.seasonSummary.promoted.length, 2, '2 klub promosi dari Primera Nacional');
});

test('karier Uruguay/Chile/Kolombia semusim penuh', () => {
  for (const id of ['uy-penarol', 'cl-colo-colo', 'co-atletico-nacional']) {
    const s = career(id, 255);
    playSeason(s);
    assert.ok(s.seasonSummary.position >= 1, id + ' finis tercatat');
    MG.nextSeason(s);
    assert.equal(s.leagueIds.length, MG.clubsInLeague(s.leagueId).length, id + ' liga utuh musim depan');
  }
});

test('scout region Amerika Selatan menemukan pemain nyata', () => {
  const s = career('persija', 256);
  s.balance = 100e9;
  assert.equal(MG.scoutScopeClubs(s, 'region', 'amerika-selatan').length, 158);
  assert.equal(MG.scoutScopeClubs(s, 'country', 'BR').length, 40);
  assert.equal(MG.scoutScopeClubs(s, 'league', 'ar-primera').length, 30);
  assert.equal(MG.scoutScopeClubs(s, 'club', 'br-flamengo').length, 1);
  const r = MG.assignScoutScope(s, { scope: 'region', target: 'amerika-selatan', pos: 'semua', ageMax: 23 });
  assert.ok(r.ok, r.msg);
  const rng = MG.rng(s);
  for (let i = 0; i < 10 && r.task.status === 'active'; i++) MG.worldTick(s, rng);
  assert.equal(r.task.status, 'done', 'penugasan region selesai');
  assert.ok(r.task.report.length > 0, 'laporan berisi kandidat Amerika Selatan');
  const saCountries = ['BR', 'AR', 'UY', 'CL', 'CO'];
  for (const cand of r.task.report) {
    const club = MG.clubData(cand.clubId);
    assert.ok(club && saCountries.includes(club.country),
      'kandidat dari Amerika Selatan: ' + cand.name + ' @ ' + (club && club.name));
    assert.ok(cand.age <= 23, 'filter umur dihormati');
  }
  assert.ok(s.shortlist.length > 0, 'shortlist terisi dari region');
});

test('ekonomi representatif: klub besar & kecil hidup semusim', () => {
  for (const id of ['br-flamengo', 'br-chapecoense', 'br-ponte-preta',
    'ar-river-plate', 'ar-guemes', 'uy-central-espanol',
    'cl-deportes-concepcion', 'co-internacional-de-bogota']) {
    const s = career(id, 252);
    MG.signAllCommercialSlots(s);
    if (MG.sellSeasonTickets) MG.sellSeasonTickets(s);
    const start = s.balance;
    playSeason(s);
    console.log('  ekonomi', MG.clubData(id).name, MG.fmtRp(start), '->', MG.fmtRp(s.balance));
    assert.ok(s.balance > 0, id + ' berakhir positif dengan slot terisi');
  }
});

test('migrasi save lama: katalog bertambah, karier lama utuh', () => {
  const old = career('persija', 257);
  const snapshot = JSON.parse(JSON.stringify(old));
  const migrated = MG.migrateSaveData(snapshot);
  assert.ok(migrated, 'save lama termigrasi');
  assert.equal(migrated.userClubId, 'persija');
  assert.equal(migrated.clubs.persija.squad.length, old.clubs.persija.squad.length,
    'tidak ada pemain hilang');
  // Klub Amerika Selatan masuk pool dunia untuk scout/transfer dari save lama.
  assert.equal(MG.scoutScopeClubs(migrated, 'region', 'amerika-selatan').length, 158);
  const inst = MG.ensureClubInstantiated(migrated, MG.rng(migrated), 'br-flamengo');
  assert.ok(inst && inst.squad.length >= 15, 'Flamengo bisa diinstansiasi dari save lama');
  assert.ok(inst.squad.some(p => p.real), 'skuad asli ikut terinstansiasi');
});

test('guard file fase D: script, cache-bust 23, SW v3-20, zip & workflow', () => {
  const index = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  assert.match(index, /js\/data-southamerica\.js\?v=20261230-61/, 'data-southamerica dimuat');
  assert.ok(!index.includes('20261228-14'), 'cache-bust lama bersih');
  const sw = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
  assert.match(sw, /manajer-garuda-v3-58/, 'SW v3-20');
  assert.match(sw, /js\/data-southamerica\.js/, 'data-southamerica di precache');
  for (const cc of ['br', 'ar', 'uy', 'cl', 'co'])
    assert.ok(sw.includes('assets/flags/' + cc + '.png'), 'bendera ' + cc + ' di precache');
  const ui = fs.readFileSync(path.join(root, 'js/ui.js'), 'utf8');
  assert.ok(ui.includes("'Amerika Selatan'"), 'region Amerika Selatan di onboarding');
  const validate = fs.readFileSync(path.join(root, '.github/workflows/validate.yml'), 'utf8');
  assert.match(validate, /v252-assets\.zip/, 'validate mengekstrak zip v252');
  assert.match(validate, /tests\/ci-run\.js/, 'validate menjalankan v252');
  const deploy = fs.readFileSync(path.join(root, '.github/workflows/deploy.yml'), 'utf8');
  assert.match(deploy, /v252-assets\.zip/, 'deploy mengekstrak zip v252');
  assert.ok(fs.existsSync(path.join(root, 'v252-assets.zip')), 'v252-assets.zip ada');
  const css = fs.readFileSync(path.join(root, 'css/style.css'), 'utf8');
  assert.ok(!/font-size:\s*[0-9]px/.test(css), 'tidak ada font di bawah 10px di CSS (aturan V2.6.3)');
});

console.log('\nV2.5.2 South America tests passed (' + passed + ' tests).');
