'use strict';
// Tes V3.13 Cari Pemain Gabungan & Menu Tergrup. Laporan UI 390px:
// Transfer/Scouting/Marketplace gabung satu halaman tab Jelajah/
// Prospek/Pasar/Negosiasi/Shortlist, baris pemain tanpa ?? dan
// Scout% berulang, Menu Lainnya tergrup Klub/Pemain/Kompetisi/
// Karier/Sistem. Gap V3.12: Rating Tertinggi kosong awal musim
// save lama.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
let passed = 0;
function test(name, fn) { fn(); passed++; console.log('ok -', name); }

['utils', 'data-clubs', 'data-expansion', 'data-indonesia-tiers',
 'data-real', 'icons', 'data-world', 'data-lower', 'data-southamerica',
 'data-liga4', 'generate', 'engine', 'state', 'crud', 'world', 'live',
 'avatar-openpeeps', 'manager', 'commercial', 'academy', 'transfer',
 'data-fifa', 'data-league-rules', 'national', 'media', 'continental',
 'storage', 'feedback'].forEach(m => require('../js/' + m + '.js'));
const MG = globalThis.MG;
const clone = x => JSON.parse(JSON.stringify(x));
const ui = read('js/ui.js');
const css = read('css/style.css');

test('versi v62 SW v3-60 cache 20261230-63 semua guard', () => {
  assert.ok((read('index.html').match(/20261230-63/g) || []).length >= 20);
  assert.ok(!read('index.html').includes('20261230-' + '61'));
  assert.match(read('sw.js'), /VERSION = '20261230-63'/);
  assert.match(read('sw.js'), /manajer-garuda-v3-60/);
  assert.match(read('js/generate.js'), /DATA_VERSION = '20261230-63'/);
  assert.equal(MG.DATA_VERSION, '20261230-63');
  assert.match(ui, /Versi 3\.14/);
  assert.match(read('js/i18n.js'), /\['Versi 3\.14', 'Version 3\.14'\]/);
  fs.readdirSync(path.join(root, 'tests'))
    .filter(f => f.endsWith('.js') && f !== 'v313.js')
    .forEach(f => {
      const body = read('tests/' + f);
      assert.ok(!body.includes('20261230-' + '61'), f + ' cache lama');
      assert.ok(!body.includes('manajer-garuda-v3-' + '58'), f + ' SW lama');
    });
  const readme = read('README.md');
  assert.ok(readme.includes('## Manajer Garuda V3.13'));
  assert.ok(readme.includes('Entry v63, SW v3-60, cache-bust 20261230-63'));
  assert.ok(readme.includes('| V3.13 | Gabung Cari Pemain'));
});

test('berita pengumuman V3.13 sekali save lama + karier baru + terbaru pertama', () => {
  assert.ok(read('js/world.js').includes('if (!data.uxV313)'));
  assert.ok(read('js/state.js').includes('uxV313: true'));
  const s = MG.newCareer({ manager: 'Bos', clubId: 'persib', seed: 31390 });
  assert.equal(s.uxV313, true);
  assert.equal(MG.filterNews(s, 'semua')[0].title,
    'Regression blueprint final (V3.14)', 'karier baru: V3.14 pertama');
  delete s.uxV313;
  s.news.forEach(n => {
    if (n.title.includes('Cari Pemain satu halaman'))
      n.title = 'Pengumuman lama (V3.12)';
  });
  const migrated = MG.migrateSaveData(clone(s));
  assert.equal(migrated.news.filter(n =>
    n.title.includes('Cari Pemain satu halaman')).length, 1);
  assert.equal(MG.filterNews(migrated, 'semua')[0].title,
    'Cari Pemain satu halaman (V3.13)', 'migrasi: terbaru pertama');
  const again = MG.migrateSaveData(migrated);
  assert.equal(again.news.filter(n =>
    n.title.includes('Cari Pemain satu halaman')).length, 1, 'sekali saja');
});

test('satu halaman Cari Pemain lima tab, semua aksi lama di tab terkait', () => {
  // Satu menu, satu route, halaman lama hilang.
  assert.ok(ui.includes("['caripemain', 'search', 'Cari Pemain']"));
  assert.ok(ui.includes('caripemain: viewCariPemain'));
  assert.ok(!ui.includes("['transfer', 'transfer', 'Transfer']"));
  assert.ok(!ui.includes("['scouting', 'search', 'Scouting']"));
  assert.ok(!ui.includes("['marketplace', 'tag', 'Marketplace']"));
  assert.ok(!ui.includes('function viewTransfer()'));
  assert.ok(!ui.includes('function viewScouting()'));
  assert.ok(!ui.includes('function viewMarketplacePage()'));
  // Lima tab persis.
  const tabs = ui.slice(ui.indexOf('function transferTabsHtml()'),
    ui.indexOf('function viewCariPemain()'));
  ["['jelajah', 'Jelajah']", "['prospek', 'Prospek']",
   "['pasar', 'Pasar']", "['utama', 'Negosiasi'",
   "['shortlist', 'Shortlist'"].forEach(s =>
    assert.ok(tabs.includes(s), 'tab hilang: ' + s));
  assert.ok(tabs.includes('data-act="transfer-tab"'));
  // Dispatch tab ke isi lama masing-masing.
  const view = ui.slice(ui.indexOf('function viewCariPemain()'),
    ui.indexOf('// Baris pemain bersama'));
  assert.ok(view.includes("transferTab === 'utama') html += viewTransferUtama(open, fx)"));
  assert.ok(view.includes("transferTab === 'prospek') html += viewProspek(fx)"));
  assert.ok(view.includes("transferTab === 'pasar') html += viewMarketplace()"));
  assert.ok(view.includes("transferTab === 'shortlist') html += shortlistHtml()"));
  assert.ok(view.includes('else html += viewBrowse()'));
  assert.ok(view.includes('<h1>Cari Pemain</h1>'));
  // Jelajah negara/liga/klub/pemain tetap.
  ['function viewBrowse()', 'function viewBrowseClubs()',
   'function viewBrowseSquad()', 'browse-country', 'browse-club',
   'browse-home', 'browse-search', 'browse-player-search',
   'MG.browseCountries(state)', 'MG.browseCountryClubs(state',
   'MG.previewClubSquad(state'].forEach(s =>
    assert.ok(ui.includes(s), 'jelajah hilang: ' + s));
  // Filter prospek + tugaskan scout tetap.
  ['scoutf-q', 'scoutf-age', 'scoutf-pos', 'scoutf-pot', 'scoutf-country',
   'scoutf-region', 'scoutf-league', 'scoutf-club', 'scoutf-sort',
   'scout-search', 'scout-reset', 'scout-more', 'scout-assign',
   'scout-scope', 'scout-target', 'MG.youthProspects(state, f)']
    .forEach(s => assert.ok(ui.includes(s), 'prospek hilang: ' + s));
  // Filter pasar incl. dijual/pinjaman/bebas/kontrak tetap.
  ['market-q', 'market-pos', 'market-status', 'market-country',
   'market-league', 'market-age-min', 'market-age-max',
   'market-min-rating', 'market-min-potential', 'market-max-value',
   'market-sort', 'market-search', 'market-reset', 'market-more',
   "['dijual', 'Dijual / Minta Dijual']", "['pinjaman', 'Pinjaman']",
   "['bebas', 'Bebas Transfer']", "['kontrak', 'Kontrak ≤1 musim']",
   'MG.marketplacePlayers(state, f)']
    .forEach(s => assert.ok(ui.includes(s), 'pasar hilang: ' + s));
  // Bid/Pinjam/Shortlist + negosiasi + jual/pinjamkan sendiri tetap.
  ['browse-buy', 'browse-loan', 'browse-shortlist', 'confirm-buy',
   'counter-buy', 'accept-buy-counter', 'withdraw-negotiation',
   'accept-incoming', 'counter-incoming', 'reject-incoming',
   'transfer-request-decide', 'list-player', 'academy-loan',
   'Klausul & Kewajiban', 'Riwayat Transfer', 'Shortlist Scout',
   'Rekomendasi Pemandu Bakat']
    .forEach(s => assert.ok(ui.includes(s), 'aksi hilang: ' + s));
});

test('route lama transfer/scouting/marketplace redirect tab sesuai', () => {
  assert.ok(ui.includes("transfer: 'jelajah', scouting: 'prospek'"));
  assert.ok(ui.includes("marketplace: 'pasar'"));
  assert.ok(ui.includes('function resolveScreen(id)'));
  assert.ok(ui.includes("id.indexOf('caripemain:') === 0"));
  assert.ok(ui.includes('screen = resolveScreen(screen);'),
    'render me-redirect screen lama');
  assert.ok(ui.includes('screen = resolveScreen(id); modal = null;'),
    'nav me-redirect');
  assert.ok(ui.includes("act === 'news-action') { modal = null; screen = resolveScreen(id);"),
    'aksi berita lama me-redirect');
  // Produsen tautan internal kini bertab spesifik.
  assert.ok(read('js/world.js').includes("screen: 'caripemain:shortlist'"));
  assert.ok(read('js/world.js').includes("screen: 'caripemain:utama'"));
  assert.ok(read('js/transfer.js').includes("screen: 'caripemain:utama'"));
  assert.ok(!read('js/world.js').includes("screen: 'transfer'"));
  assert.ok(!read('js/transfer.js').includes("screen: 'transfer'"));
  // Handler tab hanya menerima tab valid.
  assert.ok(ui.includes('if (CARI_TABS.indexOf(id) >= 0) transferTab = id;'));
});

test('baris pemain tanpa ?? dan Scout% berulang', () => {
  const row = ui.slice(ui.indexOf('function marketPlayerRow(x)'),
    ui.indexOf('function browseCrumbHtml()'));
  assert.ok(row.includes('var pot = level >= 60 ? p.potential : null;'),
    'potensi belum terungkap disembunyikan');
  assert.ok(!row.includes(": '??'"), 'marketPlayerRow tanpa pot ??');
  assert.ok(!row.includes("Scout ' +"), 'marketPlayerRow tanpa Scout%');
  assert.ok(!row.includes('extraLine'), 'tanpa baris ekstra scout');
  const trow = ui.slice(ui.indexOf('function transferRow(p, clubId, shownRating)'),
    ui.indexOf('function buyModal(clubId, playerId)'));
  assert.ok(trow.includes('var pot = level >= 60 ? p.potential : null;'));
  assert.ok(!trow.includes("Scout ' +"), 'transferRow tanpa Scout%');
  // compactPlayerRow menyembunyikan badge ?? dan Pot ??.
  const compact = ui.slice(ui.indexOf('function compactPlayerRow(p, opts)'),
    ui.indexOf('function externalPlayerModal(entry)'));
  assert.ok(compact.includes("pot !== '??'"), 'Pot ?? disembunyikan');
  assert.ok(compact.includes("shown == null || shown === '??'"),
    'badge rating ?? disembunyikan');
  // Modal detail jujur, bukan ??.
  assert.ok(ui.includes("'Belum di-scout'"));
  assert.ok(ui.includes("'Potensial belum terungkap'"));
  // Perilaku fog tetap: belum scout = ?? di engine, UI yang menyembunyi.
  const s = MG.newCareer({ manager: 'Bos', clubId: 'persib', seed: 31391 });
  const otherId = s.leagueIds.find(id => id !== s.userClubId);
  const pl = s.clubs[otherId].squad[0];
  pl.scouted = 0;
  assert.equal(MG.fogRating(s, pl, otherId), '??');
  pl.scouted = 100;
  assert.equal(MG.fogRating(s, pl, otherId), String(pl.rating));
});

test('Menu Lainnya tergrup 5 grup, 16 tujuan + Cari + Tutorial = 18, tanpa dobel', () => {
  const navBlock = ui.slice(ui.indexOf('var NAV = ['),
    ui.indexOf('function navButton(n)'));
  const navOnly = navBlock.slice(0, navBlock.indexOf('var NAV_PRIMARY'));
  const navIds = [...navOnly.matchAll(/\['([a-z]+)', '[a-z-]+', '/g)]
    .map(m => m[1]);
  assert.equal(navIds.length, 19, '19 tujuan layar: ' + navIds.join(','));
  assert.equal(new Set(navIds).size, 19, 'NAV tanpa dobel');
  const groups = [...navBlock.matchAll(/\['(Klub|Pemain|Kompetisi|Karier|Sistem)', \[([^\]]+)\]\]/g)]
    .map(m => [m[1], [...m[2].matchAll(/'([a-z]+)'/g)].map(x => x[1])]);
  assert.deepEqual(groups.map(g => g[0]),
    ['Klub', 'Pemain', 'Kompetisi', 'Karier', 'Sistem']);
  const grouped = groups.flatMap(g => g[1]);
  assert.equal(grouped.length, 19, 'grup mencakup semua tujuan');
  assert.equal(new Set(grouped).size, 19, 'grup tanpa dobel');
  assert.deepEqual(grouped.slice().sort(), navIds.slice().sort(),
    'grup = NAV persis');
  // Lainnya = grup minus primary (beranda/skuat/taktik).
  const primary = ['beranda', 'skuat', 'taktik'];
  const lainnya = groups.map(([name, ids]) =>
    [name, ids.filter(id => !primary.includes(id))]);
  assert.deepEqual(lainnya, [
    ['Klub', ['keuangan', 'fasilitas', 'staff']],
    ['Pemain', ['caripemain', 'akademi']],
    ['Kompetisi', ['kompetisi', 'jadwal', 'timnas', 'berita']],
    ['Karier', ['dewan', 'karier', 'keupribadi', 'tokoaset', 'saham']],
    ['Sistem', ['editor', 'pengaturan']]
  ]);
  assert.equal(lainnya.flatMap(g => g[1]).length, 16);
  // Sheet: judul grup + Cari + Tutorial (16+2=18 aksi).
  const sheet = ui.slice(ui.indexOf('function moreSheetHtml()'),
    ui.indexOf('function kpi('));
  assert.ok(sheet.includes('NAV_GROUPS.map'));
  assert.ok(sheet.includes('sheet-group-title'));
  assert.ok(sheet.includes('global-search-open'));
  assert.ok(sheet.includes('tutorial-open'));
  assert.ok(css.includes('.sheet-group-title{'));
  assert.ok(css.includes('.bp-cari-pemain .cari-tabs{'));
  assert.ok(css.includes('.bp-cari-pemain select,.bp-cari-pemain input{font-size:16px'));
});

test('leagueLeaders fallback awal musim: tersimpan -> musim lalu -> OVR, tidak kosong', () => {
  const base = {
    leagueIds: ['a', 'b'],
    clubs: {
      a: { squad: [
        { id: 'p1', name: 'Alpha', pos: 'ST', rating: 80, apps: 0, ratingSum: 0 },
        { id: 'p2', name: 'Beta', pos: 'MF', rating: 78, apps: 0, ratingSum: 0 }
      ] },
      b: { squad: [
        { id: 'p3', name: 'Gamma', pos: 'DF', rating: 85, apps: 0, ratingSum: 0 }
      ] },
      luar: { squad: [
        { id: 'p4', name: 'Luar Liga', pos: 'ST', rating: 99, apps: 0, ratingSum: 0 }
      ] }
    }
  };
  // Save lama awal musim tanpa data rating apa pun: OVR terinstansiasi.
  let leaders = MG.leagueLeaders(clone(base));
  assert.equal(leaders.rated.length, 3, 'tidak kosong, liga saja');
  assert.equal(leaders.rated[0].name, 'Gamma');
  assert.equal(leaders.rated[0].ratingSource, 'ovr');
  assert.equal(leaders.rated[0].ratingAvg, 85);
  // Rating musim lalu mengalahkan OVR (skala 4-10, satu tier).
  const prev = clone(base);
  prev.clubs.a.squad[0].prevRatingAvg = 7.8;
  prev.clubs.a.squad[0].prevApps = 30;
  prev.clubs.b.squad[0].prevRatingAvg = 7.1;
  leaders = MG.leagueLeaders(prev);
  assert.equal(leaders.rated.length, 2, 'tier musim lalu saja');
  assert.equal(leaders.rated[0].name, 'Alpha');
  assert.equal(leaders.rated[0].ratingAvg, 7.8);
  assert.equal(leaders.rated[0].ratingSource, 'musim-lalu');
  // ratingAvg tersimpan mengalahkan musim lalu.
  const stored = clone(prev);
  stored.clubs.a.squad[1].ratingAvg = 8.2;
  leaders = MG.leagueLeaders(stored);
  assert.equal(leaders.rated.length, 1);
  assert.equal(leaders.rated[0].name, 'Beta');
  assert.equal(leaders.rated[0].ratingSource, 'tersimpan');
  // Musim berjalan: rating musim ini tetap yang dipakai.
  const live = clone(base);
  live.clubs.a.squad[0].apps = 5;
  live.clubs.a.squad[0].ratingSum = 38;
  live.clubs.b.squad[0].prevRatingAvg = 9.9;
  leaders = MG.leagueLeaders(live);
  assert.equal(leaders.rated.length, 1);
  assert.equal(leaders.rated[0].ratingSource, 'musim-ini');
  assert.equal(leaders.rated[0].ratingAvg, 7.6);
  // leagueIds kosong (save sangat lama): klub terinstansiasi.
  const noLeague = clone(base);
  noLeague.leagueIds = [];
  leaders = MG.leagueLeaders(noLeague);
  assert.ok(leaders.rated.length >= 3, 'fallback terinstansiasi');
  // Karier baru awal musim: rated langsung terisi OVR liga user.
  const s = MG.newCareer({ manager: 'Bos', clubId: 'persib', seed: 31392 });
  leaders = MG.leagueLeaders(s);
  assert.ok(leaders.rated.length > 0, 'karier baru rated tidak kosong');
  assert.ok(leaders.rated.every(r => s.leagueIds.includes(r.clubId)));
  assert.ok(leaders.rated.every(r => r.ratingAvg > 0));
  // UI melabeli fallback dengan jujur.
  assert.ok(ui.includes("'OVR ' + Math.round(sc.ratingAvg)"));
  assert.ok(ui.includes("sc.ratingAvg.toFixed(1) + ' · musim lalu'"));
  assert.ok(ui.includes("sc.ratingAvg.toFixed(1) + ' · ' + sc.apps + ' main'"));
  // Transisi musim mencatat prevRatingAvg sebelum reset.
  assert.ok(read('js/state.js').includes('p.prevRatingAvg = p.apps > 0'));
});

test('CSS V3.13 tab/filter/grup tanpa font kecil', () => {
  const block = css.slice(css.indexOf('/* V3.13 Cari Pemain'));
  assert.ok(block.includes('.bp-cari-pemain .cari-tabs{flex-wrap:wrap'));
  assert.ok(block.includes('.bp-cari-pemain .market-filters{display:grid'));
  assert.ok(block.includes('font-size:16px;min-height:48px'));
  assert.ok(block.includes('.sheet-group-title{'));
  assert.ok(!/font-size:(?:[0-9](?:\.[0-9]+)?)px/.test(block),
    'tidak ada font <10px di blok V3.13');
});

console.log('v313: ' + passed + '/8 lulus');
