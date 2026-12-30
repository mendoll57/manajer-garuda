'use strict';
// Tes V2.9.1: Scouting & Marketplace Pemain halaman menu sendiri.
// Scouting fokus pemain muda (filter umur/posisi/potensi/negara/wilayah/
// liga/klub, sortir potensi, paginasi, tanpa mass-generate katalog),
// Marketplace filter/paginasi V2.8.4 utuh, Transfer tinggal Jelajahi +
// Negosiasi, nol form angka. Jalankan: node tests/v291.js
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
function career(seed) {
  return MG.newCareer({ manager: 'Bos', difficulty: 'normal',
    gameMode: 'normal', clubId: 'persija', seed: seed || 291 });
}

test('prospek muda: default umur maks 23, terurut potensi, tanpa klub sendiri', () => {
  const s = career();
  const res = MG.youthProspects(s, { pageSize: 100000 });
  assert.ok(res.total > 100, 'pool prospek hidup: ' + res.total);
  assert.ok(res.items.every((x) => x.player.age <= 23));
  assert.ok(res.items.every((x) => x.clubId !== s.userClubId));
  for (let i = 1; i < res.items.length; i++)
    assert.ok(res.items[i - 1].player.potential >= res.items[i].player.potential);
  // Pool hanya klub aktif + bebas transfer, bukan 705 klub katalog.
  assert.ok(res.poolSize < 5000, 'pool tidak mass-generate: ' + res.poolSize);
});

test('filter scouting: umur, posisi, potensi, negara, wilayah, liga, klub', () => {
  const s = career();
  const wk = MG.youthProspects(s, { ageMax: 19, pageSize: 100000 });
  assert.ok(wk.items.every((x) => x.player.age <= 19));
  const fw = MG.youthProspects(s, { pos: 'FW', minPotential: 80, pageSize: 100000 });
  assert.ok(fw.items.every((x) => x.player.pos === 'FW' && x.player.potential >= 80));
  const id = MG.youthProspects(s, { countryId: 'ID', pageSize: 100000 });
  assert.ok(id.total > 0 && id.items.every((x) => x.countryId === 'ID'));
  const asean = MG.youthProspects(s, { region: 'asean', pageSize: 100000 });
  assert.ok(asean.items.every((x) =>
    MG.SCOUT_REGIONS.asean.countries.includes(x.countryId)));
  const liga = MG.youthProspects(s, { leagueId: 'id-super', pageSize: 100000 });
  assert.ok(liga.total > 0 && liga.items.every((x) => x.leagueId === 'id-super'));
  const someClub = MG.youthProspects(s, {}).items.find((x) => x.clubId !== 'free').clubId;
  const klub = MG.youthProspects(s, { clubId: someClub, pageSize: 100000 });
  assert.ok(klub.total > 0 && klub.items.every((x) => x.clubId === someClub));
  const bebas = MG.youthProspects(s, { clubId: 'free', pageSize: 100000 });
  assert.ok(bebas.items.every((x) => x.clubId === 'free'));
});

test('sortir scouting: pertumbuhan, rating, termuda + paginasi 10 (panduan UI)', () => {
  const s = career();
  const grow = MG.youthProspects(s, { sort: 'pertumbuhan', pageSize: 50 });
  for (let i = 1; i < grow.items.length; i++)
    assert.ok(grow.items[i - 1].growth >= grow.items[i].growth);
  const young = MG.youthProspects(s, { sort: 'muda', pageSize: 50 });
  for (let i = 1; i < young.items.length; i++)
    assert.ok(young.items[i - 1].player.age <= young.items[i].player.age);
  const p1 = MG.youthProspects(s, {});
  assert.equal(p1.pageSize, 10);
  assert.equal(p1.items.length, 10);
  const p2 = MG.youthProspects(s, { page: 2 });
  assert.notEqual(p1.items[0].player.id + p1.items[0].clubId,
    p2.items[0].player.id + p2.items[0].clubId);
  assert.equal(MG.youthProspects(s, { page: 9999 }).page, p1.pages);
});

test('marketplace tetap: filter status + paginasi 10 (panduan UI)', () => {
  const s = career();
  if (MG.ensureMarketListings) MG.ensureMarketListings(s);
  const all = MG.marketplacePlayers(s, {});
  assert.equal(all.pageSize, 10);
  assert.ok(all.total > 30);
  const dijual = MG.marketplacePlayers(s, { status: 'dijual', pageSize: 100000 });
  assert.ok(dijual.items.every((x) => x.player.listed || x.player.transferRequest));
  const bebas = MG.marketplacePlayers(s, { status: 'bebas', pageSize: 100000 });
  assert.ok(bebas.items.every((x) => x.clubId === 'free'));
});

test('V3.13 gabung Cari Pemain: satu menu, lima tab, route lama redirect', () => {
  const ui = read('js/ui.js');
  assert.match(ui, /\['caripemain', 'search', 'Cari Pemain'\]/);
  assert.ok(!ui.includes("['scouting', 'search', 'Scouting']"),
    'menu Scouting terpisah masih ada');
  assert.ok(!ui.includes("['marketplace', 'tag', 'Marketplace']"),
    'menu Marketplace terpisah masih ada');
  assert.match(ui, /\['Pemain', \['skuat', 'taktik', 'caripemain', 'akademi'\]\]/);
  assert.match(ui, /caripemain: viewCariPemain/);
  assert.match(ui, /function viewCariPemain\(\)/);
  assert.match(ui, /function viewProspek\(fx\)/);
  assert.match(ui, /function scoutAssignHtml\(fx\)/);
  // Tab Cari Pemain: Jelajah/Prospek/Pasar/Negosiasi/Shortlist.
  ["['jelajah', 'Jelajah']", "['prospek', 'Prospek']", "['pasar', 'Pasar']",
   "['utama', 'Negosiasi'", "['shortlist', 'Shortlist'"].forEach((s) =>
    assert.ok(ui.includes(s), 'tab hilang: ' + s));
  // Route lama diarahkan ke tab sesuai.
  assert.ok(ui.includes("transfer: 'jelajah', scouting: 'prospek'"));
  assert.ok(ui.includes("marketplace: 'pasar'"));
  assert.ok(!ui.includes("['marketplace', 'Marketplace Pemain']"),
    'tab marketplace lama masih ada');
  assert.ok(!ui.includes('Negosiasi & Scout'), 'label tab lama masih ada');
  assert.ok(!ui.includes('Pasar Pemain Liga'), 'duplikasi pasar liga masih ada');
  // Filter scouting dropdown + aksi halaman.
  ['scoutf-age', 'scoutf-pos', 'scoutf-pot', 'scoutf-country', 'scoutf-region',
   'scoutf-league', 'scoutf-club', 'scoutf-sort'].forEach((id) => {
    assert.ok(ui.includes("marketSelect('" + id + "'"), id + ' bukan dropdown');
  });
  ['scout-search', 'scout-reset', 'scout-page'].forEach((act) => {
    assert.ok(ui.includes("act === '" + act + "'"), act + ' handler hilang');
  });
  // Ikon menu ada di set ikon.
  assert.ok(MG.icon('search', 20) && MG.icon('tag', 20));
});

test('nol form angka mentah tetap berlaku', () => {
  const jsFiles = fs.readdirSync(path.join(root, 'js')).filter((f) => f.endsWith('.js'));
  jsFiles.forEach((f) => {
    if (f !== 'ui.js') assert.ok(!/type\s*=\s*["']number["']/.test(read('js/' + f)), f + ' punya input number');
  });
  assert.equal((read('js/ui.js').match(/type="number"/g) || []).length, 1,
    'input angka hanya template Editor V3.11');
});

test('versi rilis v31 / SW v3-31 / cache-bust 20261230-62', () => {
  const index = read('index.html');
  assert.ok((index.match(/20261230-62/g) || []).length >= 20);
  assert.match(read('sw.js'), /manajer-garuda-v3-59/);
  assert.match(read('.github/workflows/validate.yml'), /tests\/ci-run\.js/);
});

console.log('\nv291: ' + passed + ' tes lulus');
