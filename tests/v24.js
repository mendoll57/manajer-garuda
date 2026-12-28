'use strict';
// Tes V2.4/V2.4.1: Liga 4 Indonesia (59 klub 4 grup + promosi), UI nav 5 tab,
// Berita inbox v2 (kategori/unread/filter/migrasi), scouting scope
// klub/liga/negara/region/dunia + filter + laporan/shortlist.
// Jalankan: node tests/v24.js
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
require('../data/players/id-liga4.js');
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

test('Liga 4: katalog 59 klub, 4 grup regional, Indonesia 4 liga', () => {
  const leagues = MG.leaguesInCountry('ID');
  assert.equal(leagues.length, 4, 'Indonesia 4 liga');
  assert.equal(leagues[3].id, 'id-liga4');
  const clubs = MG.clubsInLeague('id-liga4');
  assert.equal(clubs.length, 59, 'Liga 4 59 klub (pool fase nasional penuh)');
  assert.equal(MG.liga4GroupIds('a').length, 16, 'Grup A Sumatra & Banten');
  assert.equal(MG.liga4GroupIds('b').length, 17, 'Grup B Jawa');
  assert.equal(MG.liga4GroupIds('c').length, 14, 'Grup C Kalimantan & Sulawesi');
  assert.equal(MG.liga4GroupIds('d').length, 12, 'Grup D Bali/NT, Papua & Maluku');
  assert.ok(clubs.some(c => c.id === 'idn-l4-ps-mojokerto-putra'), 'PS Mojokerto Putra playable');
  assert.ok(clubs.some(c => c.province === 'Maluku'), 'Maluku terwakili');
  for (const c of clubs) {
    assert.equal(c.tier, 4);
    assert.ok(['a','b','c','d'].includes(c.group), c.name + ' punya grup');
    assert.ok(c.strength >= 48 && c.strength <= 68, c.name + ' kekuatan tier-4');
  }
  let logos = 0;
  for (const c of clubs) {
    const f = path.join(root, 'assets/logos', c.id + '.png');
    if (fs.existsSync(f) && fs.statSync(f).size > 400) logos++;
  }
  console.log('   logo asli Liga 4:', logos, '/ 59');
  assert.ok(logos >= 35, 'logo asli Liga 4 mayoritas, dapat ' + logos);
  const squads = (MG.REAL_SQUADS_BY_LEAGUE || {})['id-liga4'] || {};
  const realClubs = Object.keys(squads).filter(id => squads[id].length >= 15);
  console.log('   skuad asli Liga 4:', realClubs.length, 'klub');
  assert.ok(realClubs.length >= 5, 'skuad asli Liga 4 tersedia');
});

test('Liga 4: karier bisa dimulai (termasuk PS Mojokerto Putra), finansial kecil', () => {
  const club = MG.clubsInLeague('id-liga4')[0];
  const st = MG.newCareer({ manager: 'Bos', clubId: club.id, seed: 4242 });
  assert.equal(st.division, 4);
  assert.equal(st.leagueId, 'id-liga4');
  assert.equal(st.leagueIds.length, MG.liga4GroupIds(st.liga4Group).length, 'leagueIds = grup user');
  assert.ok(st.leagueIds.includes(club.id));
  assert.equal(st.divisionPools[4].length, 59);
  assert.ok(st.board.targetPos >= 1 && st.board.targetPos <= 3, 'target realistis klub kuat grup: ' + st.board.targetPos);
  assert.ok(st.balance < 8e9, 'dana Liga 4 kecil: ' + st.balance);
  const psmp = MG.newCareer({ manager: 'Bos', clubId: 'idn-l4-ps-mojokerto-putra', seed: 4242 });
  assert.equal(psmp.division, 4);
  assert.equal(psmp.liga4Group, 'b', 'PSMP di Grup B Jawa');
  assert.equal(psmp.leagueIds.length, 17);
  assert.ok(st.fixtures.length >= 30, 'kalender grup jalan');
  // Save ramping: user tier-1 tidak menginstansiasi skuad Liga 4.
  const st1 = MG.newCareer({ manager: 'Bos', clubId: 'persija', seed: 4242 });
  assert.equal(st1.divisionPools[4].length, 59);
  const l4Inst = Object.keys(st1.clubs).filter(id => id.startsWith('idn-l4-'));
  assert.equal(l4Inst.length, 0, 'Liga 4 latar ringkas untuk user tier-1');
});

test('Liga 4: promosi 4 spot ke Nusantara + degradasi Nusantara ke Liga 4', () => {
  // User Liga 4 finis 2 besar grup -> promosi.
  const club = MG.clubsInLeague('id-liga4')[0];
  const st = MG.newCareer({ manager: 'Bos', clubId: club.id, seed: 777 });
  // Paksa tabel: user juara grup.
  st.results = [];
  st.leagueIds.filter(id => id !== club.id).forEach((opp, i) => {
    st.results.push({ type: 'liga', homeId: club.id, awayId: opp, homeGoals: 3, awayGoals: 0 });
    st.results.push({ type: 'liga', homeId: opp, awayId: club.id, homeGoals: 0, awayGoals: 2 });
    void i;
  });
  st.seasonSummary = { season: st.season, division: 4, position: 1 };
  const pool3Before = st.divisionPools[3].slice();
  MG.nextSeason(st, false);
  assert.equal(st.division, 3, 'user promosi ke Liga Nusantara');
  assert.equal(st.leagueId, 'id-nusantara');
  assert.ok(st.leagueIds.includes(club.id));
  assert.equal(st.divisionPools[3].length, pool3Before.length, 'pool Nusantara tetap');
  assert.equal(st.divisionPools[4].length, 59, 'pool Liga 4 tetap 59');
  const overlap = st.divisionPools[3].filter(id => st.divisionPools[4].includes(id));
  assert.equal(overlap.length, 0, 'tidak ada klub dobel antar tier');
});

test('UI: nav mobile 5 tab + Lainnya, desktop tergrup, badge unread', () => {
  const ui = fs.readFileSync(path.join(root, 'js/ui.js'), 'utf8');
  assert.ok(ui.includes("NAV_PRIMARY = ['beranda', 'skuat', 'taktik', 'kompetisi', 'berita']"));
  assert.ok(ui.includes('nav-mobile') && ui.includes('nav-desktop') && ui.includes('nav-more'));
  assert.ok(ui.includes('moreSheetHtml') && ui.includes('nav-badge'));
  assert.ok(ui.includes('attentionHtml') && ui.includes('Perlu Perhatian'));
  assert.ok(ui.includes('match-hero') && ui.includes('Main Laga Sekarang'));
  assert.ok(ui.includes('Ringkasan Karier') && ui.includes('emptyState'));
  const css = fs.readFileSync(path.join(root, 'css/style.css'), 'utf8');
  assert.ok(css.includes('--sp-4') && css.includes('.newsitem-v2') && css.includes('.col-secondary'));
  assert.ok(css.includes('@media(max-width:560px)'));
});

test('Berita v2: kategori, headline, unread, filter, mark read', () => {
  const st = MG.newCareer({ manager: 'Bos', clubId: 'persija', seed: 99 });
  const before = MG.newsUnreadCount(st);
  assert.ok(before > 0, 'berita awal unread');
  MG.addNews(st, { cat: 'scout', title: 'Laporan scout selesai', body: 'Ada wonderkid.', clubId: 'persija', importance: 'penting' });
  MG.addNews(st, 'Dewan memberi peringatan pertama: hasil harus membaik.', 'warn');
  const scoutNews = MG.filterNews(st, 'scout');
  assert.ok(scoutNews.length >= 1 && scoutNews[0].title.includes('scout'));
  const dewan = MG.filterNews(st, 'dewan');
  assert.ok(dewan.length >= 1, 'string lama terkategori dewan');
  assert.ok(MG.filterNews(st, 'penting').length >= 2);
  assert.ok(MG.filterNews(st, 'belum').length === MG.newsUnreadCount(st));
  const item = st.news[0];
  assert.ok(item.id && item.title && item.body && item.cat);
  MG.markNewsRead(st, item.id);
  assert.equal(st.news.find(n => n.id === item.id).read, true);
  MG.markAllNewsRead(st);
  assert.equal(MG.newsUnreadCount(st), 0);
});

test('Berita: migrasi save lama (kind -> cat, read=true)', () => {
  const st = MG.newCareer({ manager: 'Bos', clubId: 'persija', seed: 100 });
  const old = JSON.parse(JSON.stringify(st));
  old.news = [
    { text: 'Transfer AI: Budi pindah ke Persib senilai Rp 5 Miliar.', kind: 'info', season: 2026, md: 3 },
    { text: 'Dewan memecat Anda. Karier di klub ini berakhir.', kind: 'bad', season: 2026, md: 5 }
  ];
  delete old.shortlist;
  old.scouting = [{ id: 'sc1', clubId: 'persib', progress: 40, status: 'active', season: 2026, md: 2 }];
  const migrated = MG.migrateSaveData(old);
  assert.ok(migrated);
  // V2.7: migrasi menambah berita kalibrasi nilai di depan, jadi cari
  // berita lama berdasarkan isinya, bukan indeks.
  const nTransfer = migrated.news.find(n => /Budi pindah/.test(n.body || n.text || ''));
  const nDewan = migrated.news.find(n => /Dewan memecat/.test(n.body || n.text || ''));
  assert.equal(nTransfer.cat, 'transfer');
  assert.equal(nDewan.cat, 'dewan');
  assert.equal(nTransfer.read, true);
  assert.ok(nTransfer.title.length > 0);
  assert.deepEqual(migrated.shortlist, []);
  assert.equal(migrated.scouting[0].scope, 'club');
  assert.ok(migrated.divisionPools[4].length === 59, 'pool Liga 4 diperluas ke 59 di save lama');
});

test('Scout scope: klub/liga/negara/region/dunia + biaya/durasi naik', () => {
  const st = MG.newCareer({ manager: 'Bos', clubId: 'persija', seed: 123 });
  st.balance = 100e9;
  const clubCount = MG.scoutScopeClubs(st, 'club', 'persib').length;
  const leagueCount = MG.scoutScopeClubs(st, 'league', 'en-premier').length;
  const countryCount = MG.scoutScopeClubs(st, 'country', 'EN').length;
  const regionCount = MG.scoutScopeClubs(st, 'region', 'asean').length;
  const worldCount = MG.scoutScopeClubs(st, 'world', 'world').length;
  assert.equal(clubCount, 1);
  assert.equal(leagueCount, 20);
  assert.equal(countryCount, 44, 'Inggris tier1+tier2');
  assert.ok(regionCount > 60, 'ASEAN banyak klub: ' + regionCount);
  assert.ok(worldCount >= 500, 'dunia = katalog penuh: ' + worldCount);
  assert.equal(MG.scoutScopeClubs(st, 'region', 'amerika-selatan').length, 158, 'Amerika Selatan terisi V2.5.2');
  const r1 = MG.assignScoutScope(st, { scope: 'country', target: 'JP', pos: 'FW', ageMax: 24, minPotential: 75 });
  assert.ok(r1.ok, r1.msg);
  assert.equal(r1.task.weeks, 4);
  assert.ok(r1.task.cost > 0 && st.balance < 100e9, 'biaya terpotong');
  const dup = MG.assignScoutScope(st, { scope: 'country', target: 'JP' });
  assert.equal(dup.ok, false, 'duplikat ditolak');
  const r2 = MG.assignScoutScope(st, { scope: 'region', target: 'eropa-barat' });
  assert.ok(r2.ok && r2.task.weeks > r1.task.weeks && r2.task.cost > r1.task.cost);
  const poor = MG.newCareer({ manager: 'Bos', clubId: 'persija', seed: 124 });
  poor.balance = 1000;
  assert.equal(MG.assignScoutScope(poor, { scope: 'world' }).ok, false, 'dana kurang ditolak');
});

test('Scout: laporan selesai -> Berita Scout + shortlist + fog terungkap', () => {
  const st = MG.newCareer({ manager: 'Bos', clubId: 'persija', seed: 555 });
  st.balance = 100e9;
  const r = MG.assignScoutScope(st, { scope: 'league', target: 'id-super', pos: 'semua', ageMax: 28 });
  assert.ok(r.ok, r.msg);
  const rng = MG.rng(st);
  for (let i = 0; i < 8 && r.task.status === 'active'; i++) MG.worldTick(st, rng);
  assert.equal(r.task.status, 'done');
  assert.ok(Array.isArray(r.task.report) && r.task.report.length > 0, 'laporan berisi kandidat');
  assert.ok(st.shortlist.length > 0, 'shortlist terisi');
  const scoutNews = MG.filterNews(st, 'scout');
  assert.ok(scoutNews.length >= 1, 'berita scout masuk inbox');
  assert.ok(scoutNews[0].action && scoutNews[0].action.screen === 'transfer');
  const revealed = Object.keys(st.clubs).some(cid => cid !== st.userClubId &&
    st.clubs[cid].squad.some(p => (p.scouted || 0) >= 85));
  assert.ok(revealed, 'fog-of-war terungkap untuk kandidat');
  // Filter dihormati kandidat laporan.
  for (const cand of r.task.report) assert.ok(cand.age <= 28, 'filter umur');
});

console.log('\nV2.4 tests passed:', passed, 'tests.');
