'use strict';
// Tes V2.8.4: Jelajahi Negara > Klub > Pemain (browse katalog 705 klub,
// pratinjau skuad tanpa menggelembungkan save, instansiasi tertunda saat
// Bid/Pinjam/Shortlist) + Marketplace Pemain (filter usia/posisi/status/
// negara/liga/nilai, sortir, paginasi, klub sendiri dikecualikan).
// Jalankan: node tests/v284.js
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
['utils', 'data-clubs', 'data-expansion', 'data-indonesia-tiers', 'data-real',
 'icons', 'data-world', 'data-lower', 'data-southamerica', 'data-liga4', 'data-fifa','data-league-rules',
 'generate', 'engine', 'state', 'live', 'manager', 'crud', 'world',
 'commercial', 'academy', 'transfer', 'national', 'media', 'continental',
 'storage', 'feedback'].forEach((m) => require('../js/' + m + '.js'));
// Data pemain asli Premier League (di browser di-lazy-load per liga).
require('../data/players/en-premier.js');

const MG = globalThis.MG;
const root = path.join(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');
let passed = 0;
function test(name, fn) { fn(); passed++; console.log('ok -', name); }
function career(seed, opts) {
  return MG.newCareer(Object.assign({ manager: 'Bos', difficulty: 'normal',
    gameMode: 'normal', clubId: 'persija', seed: seed || 284 }, opts || {}));
}

test('browse negara: 24 negara, 735 klub, bendera + jumlah liga/klub', () => {
  const s = career();
  const countries = MG.browseCountries(s);
  assert.equal(countries.length, 24); // +AS V2.9.3
  assert.equal(countries.reduce((a, c) => a + c.clubCount, 0), 735);
  const id = countries.find((c) => c.id === 'ID');
  assert.equal(id.clubCount, 119);
  assert.equal(id.leagueCount, 4);
  assert.ok(id.isUserCountry);
  assert.match(id.flag, /assets\/flags\/id\.png/);
  const en = countries.find((c) => c.id === 'EN');
  assert.equal(en.clubCount, 44);
  assert.equal(en.leagueCount, 2);
});

test('browse klub per negara dikelompokkan per liga/divisi', () => {
  const s = career();
  const en = MG.browseCountryClubs(s, 'EN');
  assert.deepEqual(en.map((g) => g.clubs.length), [20, 24]);
  assert.equal(en[0].league.name, 'Premier League');
  const id = MG.browseCountryClubs(s, 'ID');
  assert.deepEqual(id.map((g) => g.clubs.length), [18, 18, 24, 59]);
  const mine = id[0].clubs.find((x) => x.club.id === 'persija');
  assert.ok(mine.isUserClub && mine.instantiated);
  const arsenal = en[0].clubs.find((x) => x.club.id === 'en-arsenal');
  assert.ok(arsenal && !arsenal.instantiated && !arsenal.isUserClub);
  // Urut kekuatan menurun di tiap liga.
  en.forEach((g) => {
    for (let i = 1; i < g.clubs.length; i++)
      assert.ok(g.clubs[i - 1].club.strength >= g.clubs[i].club.strength);
  });
});

test('pratinjau skuad klub belum aktif: deterministik, save tidak menggelembung', () => {
  const s = career();
  const before = Object.keys(s.clubs).length;
  const pv = MG.previewClubSquad(s, 'en-arsenal');
  assert.ok(pv.preview && !pv.instantiated);
  assert.ok(pv.players.length >= 18, 'skuad pratinjau utuh: ' + pv.players.length);
  assert.equal(Object.keys(s.clubs).length, before, 'melihat skuad tidak menambah klub ke save');
  assert.ok(!s.clubs['en-arsenal']);
  const pv2 = MG.previewClubSquad(s, 'en-arsenal');
  assert.deepEqual(pv2.players.map((p) => p.name), pv.players.map((p) => p.name),
    'pratinjau deterministik');
  // Data asli Premier League termuat: nama asli, bukan generated.
  assert.ok(pv.realData);
  assert.ok(pv.players.some((p) => p.name === 'David Raya' && p.real));
  // Fog-of-war: rating samar sebelum di-scout.
  assert.equal(MG.fogRating(s, pv.players[0], 'en-arsenal'), '??');
  // Sebagian pemain ditandai dijual (model game), bintang inti tidak.
  const listed = pv.players.filter((p) => p.listed);
  assert.ok(listed.length >= 1 && listed.length <= 6, 'listed wajar: ' + listed.length);
});

test('Bid dari browse: instansiasi tertunda, skuad identik pratinjau, negosiasi sah', () => {
  const s = career();
  const pv = MG.previewClubSquad(s, 'idn-l4-ps-mojokerto-putra');
  assert.ok(pv.preview, 'PS Mojokerto Putra belum aktif di karier divisi 1');
  const target = pv.players.slice().sort((a, b) => b.rating - a.rating)[0];
  const resolved = MG.resolveBrowsePlayer(s, 'idn-l4-ps-mojokerto-putra', target.id, target.name);
  assert.ok(resolved && resolved.player.name === target.name);
  assert.equal(resolved.player.rating, target.rating, 'rating sama dengan pratinjau');
  assert.ok(s.clubs['idn-l4-ps-mojokerto-putra'], 'klub kini aktif di save');
  const neg = MG.startBuyNegotiation(s, 'idn-l4-ps-mojokerto-putra', resolved.player.id,
    { fee: Math.round(resolved.player.value * 1.4), wage: resolved.player.wage * 2, years: 3 });
  assert.ok(neg.thread, 'thread negosiasi V2.5.1 tercipta: ' + neg.msg);
  assert.ok(['counter', 'fee-agreed', 'awaiting-user'].includes(neg.thread.status),
    'status negosiasi berjalan: ' + neg.thread.status);
});

test('Pinjam dari browse klub asing + shortlist dedupe & klub sendiri ditolak', () => {
  const s = career();
  const myClub = MG.browseCountryClubs(s, 'MY')[0].clubs[0].club;
  const pv = MG.previewClubSquad(s, myClub.id);
  const young = pv.players.filter((p) => p.age <= 23)
    .sort((a, b) => b.potential - a.potential)[0] || pv.players[0];
  const resolved = MG.resolveBrowsePlayer(s, myClub.id, young.id, young.name);
  const loan = MG.loanPlayer(s, myClub.id, resolved.player.id);
  assert.ok(loan.ok, loan.msg);
  assert.ok(s.clubs[s.userClubId].squad.some((p) => p.id === resolved.player.id &&
    p.loanFrom === myClub.id), 'pemain pinjaman masuk skuad user');

  const s2 = career(2841);
  const pv2 = MG.previewClubSquad(s2, 'en-arsenal');
  const star = pv2.players.slice().sort((a, b) => b.rating - a.rating)[0];
  const res2 = MG.resolveBrowsePlayer(s2, 'en-arsenal', star.id, star.name);
  assert.ok(MG.addToShortlist(s2, 'en-arsenal', res2.player, 'Jelajahi Negara').ok);
  assert.equal(MG.addToShortlist(s2, 'en-arsenal', res2.player).ok, false, 'dedupe');
  const own = s2.clubs[s2.userClubId].squad[0];
  assert.equal(MG.addToShortlist(s2, s2.userClubId, own).ok, false, 'klub sendiri ditolak');
  const entry = s2.shortlist[0];
  assert.equal(entry.clubName, 'Arsenal');
  assert.ok(entry.playerId, 'shortlist punya playerId untuk Bid langsung');
});

test('marketplace: pool tanpa klub sendiri, paginasi 30/halaman', () => {
  const s = career();
  MG.ensureMarketListings(s);
  const all = MG.marketplacePlayers(s, { pageSize: 100000 });
  assert.equal(all.total, all.poolSize);
  assert.ok(all.poolSize > 500, 'pool besar: ' + all.poolSize);
  assert.ok(!all.items.some((x) => x.clubId === s.userClubId), 'klub sendiri dikecualikan');
  const p1 = MG.marketplacePlayers(s, {});
  assert.equal(p1.items.length, MG.MARKET_PAGE_SIZE);
  assert.ok(p1.pages > 1);
  const p2 = MG.marketplacePlayers(s, { page: 2 });
  assert.equal(p2.page, 2);
  assert.notEqual(p2.items[0].player.id, p1.items[0].player.id);
  const last = MG.marketplacePlayers(s, { page: 9999 });
  assert.equal(last.page, last.pages, 'halaman di-clamp');
  assert.ok(last.items.length >= 1 && last.items.length <= MG.MARKET_PAGE_SIZE);
});

test('filter marketplace: posisi, usia, potensi, rating, nilai, pencarian', () => {
  const s = career();
  MG.ensureMarketListings(s);
  const fw = MG.marketplacePlayers(s, { pos: 'FW', ageMax: 21, minPotential: 80, pageSize: 1000 });
  assert.ok(fw.total >= 1);
  fw.items.forEach((x) => {
    assert.equal(x.player.pos, 'FW');
    assert.ok(x.player.age <= 21 && x.player.potential >= 80);
  });
  const range = MG.marketplacePlayers(s, { ageMin: 24, ageMax: 27, minRating: 72, pageSize: 1000 });
  range.items.forEach((x) => assert.ok(x.player.age >= 24 && x.player.age <= 27 &&
    x.player.rating >= 72));
  const cheap = MG.marketplacePlayers(s, { maxValue: 1e9, pageSize: 1000 });
  assert.ok(cheap.total >= 1);
  cheap.items.forEach((x) => assert.ok(x.player.value <= 1e9));
  const someName = MG.marketplacePlayers(s, {}).items[0].player.name.split(' ')[0];
  const found = MG.marketplacePlayers(s, { q: someName.toLowerCase(), pageSize: 1000 });
  assert.ok(found.total >= 1);
  found.items.forEach((x) => assert.ok(
    (x.player.name + ' ' + x.clubName).toLowerCase().includes(someName.toLowerCase())));
});

test('filter status: dijual, pinjaman, bebas, kontrak ≤1', () => {
  const s = career();
  assert.ok(MG.ensureMarketListings(s), 'penandaan daftar jual AI jalan');
  assert.equal(MG.ensureMarketListings(s), false, 'idempoten dalam musim sama');
  const dijual = MG.marketplacePlayers(s, { status: 'dijual', pageSize: 10000 });
  assert.ok(dijual.total >= 20, 'daftar jual hidup: ' + dijual.total);
  dijual.items.forEach((x) => assert.ok(x.player.listed || x.player.transferRequest));
  const bebas = MG.marketplacePlayers(s, { status: 'bebas', pageSize: 1000 });
  assert.equal(bebas.total, s.freeAgents.length);
  bebas.items.forEach((x) => assert.equal(x.clubId, 'free'));
  const kontrak = MG.marketplacePlayers(s, { status: 'kontrak', pageSize: 10000 });
  assert.ok(kontrak.total >= 1);
  kontrak.items.forEach((x) => assert.ok(x.clubId !== 'free' && x.player.contract <= 1));
  const pinjam = MG.marketplacePlayers(s, { status: 'pinjaman', pageSize: 10000 });
  assert.ok(pinjam.total >= 1);
  pinjam.items.forEach((x) => assert.ok(x.clubId !== 'free' && MG.loanAvailable(x.player)));
});

test('filter negara/liga asal + sortir muda & murah', () => {
  const s = career();
  MG.ensureMarketListings(s);
  MG.instantiateBrowseClub(s, 'en-arsenal');
  const en = MG.marketplacePlayers(s, { countryId: 'EN', pageSize: 1000 });
  assert.ok(en.total >= 18);
  en.items.forEach((x) => assert.equal(x.countryId, 'EN'));
  const prem = MG.marketplacePlayers(s, { leagueId: 'en-premier', pageSize: 1000 });
  assert.equal(prem.total, en.total);
  const muda = MG.marketplacePlayers(s, { sort: 'muda', pageSize: 50 });
  for (let i = 1; i < muda.items.length; i++)
    assert.ok(muda.items[i - 1].player.age <= muda.items[i].player.age);
  const murah = MG.marketplacePlayers(s, { sort: 'murah', pageSize: 50 });
  for (let i = 1; i < murah.items.length; i++)
    assert.ok(murah.items[i - 1].player.value <= murah.items[i].player.value);
  const pot = MG.marketplacePlayers(s, { sort: 'potensi', pageSize: 50 });
  for (let i = 1; i < pot.items.length; i++)
    assert.ok(pot.items[i - 1].player.potential >= pot.items[i].player.potential);
});

test('save lama utuh: migrasi tidak merusak, browse+marketplace langsung jalan', () => {
  const s = career(2842);
  const squadIds = s.clubs[s.userClubId].squad.map((p) => p.id).join(',');
  const raw = JSON.parse(JSON.stringify(s));
  delete raw.marketListingsSeason;
  const migrated = MG.migrateSaveData(raw);
  assert.ok(migrated);
  assert.equal(migrated.clubs[migrated.userClubId].squad.map((p) => p.id).join(','), squadIds);
  assert.equal(MG.browseCountries(migrated).length, 24); // +AS V2.9.3
  MG.ensureMarketListings(migrated);
  assert.ok(MG.marketplacePlayers(migrated, {}).total > 0);
  const pv = MG.previewClubSquad(migrated, 'br-flamengo');
  assert.ok(pv && pv.players.length >= 18);
});

test('UI: Jelajahi Negara + Pasar tab Cari Pemain (V3.13), breadcrumb, aksi Bid/Pinjam/Shortlist', () => {
  const ui = read('js/ui.js');
  assert.match(ui, /Jelajahi Negara/);
  assert.match(ui, /Cari Pemain/);
  assert.match(ui, /function viewCariPemain/); // V3.13: gabungan, bukan halaman sendiri
  assert.ok(!ui.includes('function viewMarketplacePage'),
    'halaman Marketplace sendiri masih ada');
  ['browse-country', 'browse-club', 'browse-home', 'browse-buy', 'browse-loan',
   'browse-shortlist', 'market-search', 'market-reset', 'market-page', 'transfer-tab']
    .forEach((act) => assert.ok(ui.includes("'" + act + "'") || ui.includes('"' + act + '"'), act));
  ['market-pos', 'market-status', 'market-country', 'market-league', 'market-age-min',
   'market-age-max', 'market-min-rating', 'market-min-potential', 'market-max-value',
   'market-sort', 'market-q', 'browse-q', 'browse-player-q']
    .forEach((id) => assert.ok(ui.includes(id), id));
  assert.match(ui, /flagImg\(c\.id, 44\)/, 'bendera asli di kartu negara');
  assert.match(ui, /badge\(cd\.id, 52\)/, 'logo asli di header klub');
  assert.match(ui, /saleBadges\(p\)/, 'badge Dijual di baris pemain');
  const css = read('css/style.css');
  assert.match(css, /\.browse-grid/);
  assert.match(css, /\.player-actions/);
  assert.match(css, /\.country-card/);
});

test('guard: cache-bust 28, SW v3-25, anti-zoom & form 16px utuh', () => {
  assert.match(read('index.html'), /js\/ui\.js\?v=20261230-62/);
  assert.match(read('index.html'), /js\/world\.js\?v=20261230-62/);
  assert.match(read('index.html'), /css\/style\.css\?v=20261230-62/);
  assert.ok(!/maximum-scale|user-scalable=no/.test(read('index.html')), 'pinch-zoom dibuka (panduan UI v2)');
  assert.match(read('sw.js'), /manajer-garuda-v3-59/);
  assert.match(read('css/style.css'), /touch-action:manipulation/);
  assert.match(read('.github/workflows/validate.yml'), /tests\/ci-run\.js/);
});

console.log('\nv284: ' + passed + '/' + passed + ' lulus');
