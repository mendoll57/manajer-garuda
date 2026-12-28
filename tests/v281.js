'use strict';
// Tes V2.8.1: klasemen detail GF/GA/GD, marker zona berwarna per
// negara (UCL/UEL/UECL, ACL, ASEAN, Libertadores/Sudamericana,
// promosi/degradasi), tab Kompetisi Lain berkartu, Jadwal berkartu.
// Jalankan: node tests/v281.js
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
['utils', 'data-clubs', 'data-expansion', 'data-indonesia-tiers', 'data-real',
 'icons', 'data-world', 'data-lower', 'data-southamerica', 'data-liga4',
 'generate', 'engine', 'state', 'live', 'manager', 'crud', 'world',
 'commercial', 'academy', 'transfer', 'national', 'media', 'continental',
 'storage', 'feedback'].forEach((m) => require('../js/' + m + '.js'));

const MG = globalThis.MG;
const root = path.join(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');
let passed = 0;
function test(name, fn) { fn(); passed++; console.log('ok -', name); }
const keys = (z) => z.zones.map((x) => x && x.key);

test('GF/GA/GD: computeTable benar dari hasil laga', () => {
  const t = MG.computeTable(['a', 'b', 'c'], [
    { homeId: 'a', awayId: 'b', homeGoals: 3, awayGoals: 1 },
    { homeId: 'b', awayId: 'c', homeGoals: 2, awayGoals: 2 },
    { homeId: 'c', awayId: 'a', homeGoals: 0, awayGoals: 1 }
  ]);
  const a = t.find((x) => x.id === 'a'), b = t.find((x) => x.id === 'b');
  assert.deepEqual([a.p, a.w, a.d, a.l, a.gf, a.ga, a.gf - a.ga, a.pts],
    [2, 2, 0, 0, 4, 1, 3, 6]);
  assert.deepEqual([b.gf, b.ga, b.gf - b.ga, b.pts], [3, 5, -2, 1]);
  assert.equal(t[0].id, 'a');
  assert.deepEqual(a.form, ['M', 'M']);
});

test('zona Inggris: UCL 1-4, UEL 5-6, UECL 7, degradasi 3 terbawah (latar berlabel)', () => {
  const z = MG.standingsZones('EN', 1, 20);
  assert.deepEqual(keys(z).slice(0, 7),
    ['ucl', 'ucl', 'ucl', 'ucl', 'uel', 'uel', 'uecl']);
  assert.deepEqual(keys(z).slice(17), ['degradasi', 'degradasi', 'degradasi']);
  assert.equal(z.zones[10], null, 'tengah tabel tanpa marker');
  const labels = z.legend.map((l) => l.label).join(' ');
  assert.match(labels, /Liga Champions \(UCL\) — dunia latar/);
  assert.match(labels, /Liga Europa \(UEL\)/);
  assert.match(labels, /Liga Konferensi \(UECL\)/);
  assert.ok(z.legend.every((l) => l.color && l.range), 'legenda warna+range');
  // Prancis jatah UCL lebih kecil dari Inggris.
  assert.deepEqual(keys(MG.standingsZones('FR', 1, 18)).slice(0, 6),
    ['ucl', 'ucl', 'ucl', 'uel', 'uel', 'uecl']);
  // Divisi 2 Inggris: promosi di atas.
  assert.deepEqual(keys(MG.standingsZones('EN', 2, 24)).slice(0, 3),
    ['promosi', 'promosi', 'promosi']);
});

test('zona Indonesia: ASEAN 4 besar dimainkan, promosi/degradasi piramida', () => {
  const z1 = MG.standingsZones('ID', 1, 18);
  assert.deepEqual(keys(z1).slice(0, 4), ['asean', 'asean', 'asean', 'asean']);
  assert.match(z1.legend[0].label, /ASEAN Cup \(dimainkan\)/);
  assert.deepEqual(keys(z1).slice(15), ['degradasi', 'degradasi', 'degradasi']);
  assert.deepEqual(keys(MG.standingsZones('ID', 2, 20)).slice(0, 3),
    ['promosi', 'promosi', 'promosi']);
  const z4 = MG.standingsZones('ID', 4, 17);
  assert.equal(z4.zones[0].key, 'promosi', 'juara grup Liga 4 promosi');
  assert.equal(z4.zones[1], null);
  assert.ok(!keys(z4).includes('degradasi'), 'Liga 4 tanpa degradasi');
});

test('zona Brasil/Argentina: Libertadores/Sudamericana sesuai jatah turnamen', () => {
  const br = MG.standingsZones('BR', 1, 20);
  assert.equal(keys(br).filter((k) => k === 'lib').length, MG.CONTINENTAL_SLOTS.lib.BR);
  assert.equal(keys(br).filter((k) => k === 'suda').length, MG.CONTINENTAL_SLOTS.suda.BR);
  assert.deepEqual(keys(br).slice(16),
    ['degradasi', 'degradasi', 'degradasi', 'degradasi'], 'Brasil degradasi 4');
  const ar = MG.standingsZones('AR', 1, 30);
  assert.equal(keys(ar).filter((k) => k === 'lib').length, 8);
  assert.equal(keys(ar).filter((k) => k === 'suda').length, 7);
  assert.match(br.legend.map((l) => l.label).join(' '),
    /Copa Libertadores \(dimainkan\)/);
});

test('zona Asia/ASEAN lain: ACL Elite/Two + ASEAN Club Championship latar', () => {
  assert.deepEqual(keys(MG.standingsZones('JP', 1, 20)).slice(0, 3),
    ['acl-elite', 'acl-elite', 'acl-two']);
  assert.deepEqual(keys(MG.standingsZones('MY', 1, 14)).slice(0, 3),
    ['asean-acc', 'asean-acc', 'acl-two']);
  const jp = MG.standingsZones('JP', 1, 20);
  assert.match(jp.legend[0].label, /ACL Elite — dunia latar/);
});

test('UI klasemen: kolom GF/GA/GD + marker rectangle + legenda', () => {
  const ui = read('js/ui.js'), css = read('css/style.css');
  ['<th>GF</th>', '<th>GA</th>', '<th>GD</th>', '<th>Main</th>',
   'zone-mark', 'zone-legend', 'standingsTableHtml', 'form-dot']
    .forEach((s) => assert.ok(ui.includes(s), 'ui ada ' + s));
  assert.ok(css.includes('.zone-mark{'), 'css marker rectangle');
  assert.ok(css.includes('.standings'), 'css standings');
  // Tabel lama flat tanpa GF/GA sudah tidak dipakai di klasemen.
  assert.ok(!ui.includes('<th>SG</th>'), 'kolom SG lama hilang');
});

test('tab Kompetisi Lain: non-user pindah, utama hanya kompetisi user', () => {
  const ui = read('js/ui.js');
  assert.ok(ui.includes("kompetisiTab = 'saya'"), 'state tab');
  assert.ok(ui.includes('data-act="kompetisi-tab"'), 'tombol tab');
  assert.ok(ui.includes("'Kompetisi Lain'"), 'label tab lain');
  assert.ok(ui.includes('compCardHtml'), 'kartu rectangle kompetisi');
  assert.ok(ui.includes('comp-head'), 'header berwarna kartu');
  assert.ok(ui.includes('otherLeaguesHtml'), 'kartu liga negara lain');
  assert.ok(ui.includes('backgroundContinentalHtml'), 'kartu UCL/ACL latar');
  assert.ok(ui.includes("if (cont.userComp !== k)"), 'kontinental non-user ke Lain');
  assert.ok(ui.includes('if (cont && cont.userComp)'), 'kontinental user di utama');
  assert.ok(ui.includes('state.asean.qualified'), 'ASEAN sesuai kualifikasi');
  assert.ok(ui.includes('wcMine'), 'Piala Dunia sesuai lolos/tidak');
  const css = read('css/style.css');
  ['.comp-card', '.comp-head', '.comp-status', '.group-mini']
    .forEach((s) => assert.ok(css.includes(s), 'css ' + s));
});

test('Jadwal berkartu: logo, label kompetisi, status, filter, penanda user', () => {
  const ui = read('js/ui.js'), css = read('css/style.css');
  ['schedule-card', 'schedule-head', 'jadwal-filter', 'matchRowHtml',
   'jadwalTypeLabel', 'Berikutnya', 'match-team']
    .forEach((s) => assert.ok(ui.includes(s), 'ui ada ' + s));
  assert.ok(ui.includes('badge(homeId, 28)') && ui.includes('badge(awayId, 28)'),
    'logo kedua klub di baris laga');
  ['.schedule-card', '.match-row', '.match-row.mine']
    .forEach((s) => assert.ok(css.includes(s), 'css ' + s));
  // Jadwal lama teks flat per laga sudah hilang.
  assert.ok(!ui.includes("esc(club(m.homeId).name) + ' ' + (m.played"),
    'jadwal flat lama hilang');
});

test('guard file V2.8.1: cache-bust 25, SW v3-22, workflow', () => {
  assert.match(read('index.html'), /js\/ui\.js\?v=20261229-32/);
  assert.match(read('index.html'), /css\/style\.css\?v=20261229-32/);
  assert.match(read('sw.js'), /manajer-garuda-v3-29/);
  assert.match(read('.github/workflows/validate.yml'), /node tests\/v281\.js/);
  // Anti-zoom + form 16px tidak dilonggarkan.
  assert.match(read('index.html'), /maximum-scale=1/);
  assert.match(read('css/style.css'), /input,select,textarea\{font-size:16px\}/);
});

console.log('\nv281: ' + passed + ' tes lulus');
