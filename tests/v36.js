'use strict';
// Tes V3.6 blueprint fase 6 + gap ringkasan Transfer desktop.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
let passed = 0;
function test(name, fn) { fn(); passed++; console.log('ok -', name); }
const ui = read('js/ui.js');
const css = read('css/style.css');

test('versi v57 SW v3-54 cache 20261230-59', () => {
  assert.ok((read('index.html').match(/20261230-59/g) || []).length >= 20);
  assert.match(read('sw.js'), /manajer-garuda-v3-56/);
  assert.match(read('js/generate.js'), /DATA_VERSION = '20261230-59'/);
  assert.match(ui, /Versi 3\.10/);
});

test('12 halaman fase 6 pola blueprint', () => {
  ['bp-academy', 'bp-staff', 'bp-facilities', 'bp-schedule',
    'bp-news-page', 'bp-national', 'bp-career', 'bp-board', 'bp-editor',
    'bp-settings', 'bp-shares', 'bp-asset-shop'].forEach(x =>
    assert.ok(ui.includes(x), x));
  ['function bpHead(', 'function bpFold(', 'function bpStats('].forEach(x =>
    assert.ok(ui.includes(x), x));
});

test('ringkasan dulu detail dilipat', () => {
  ['Ringkasan akademi', 'Ringkasan staff', 'Ringkasan fasilitas',
    'Ringkasan berita', 'Ringkasan karier', 'Ringkasan target dewan',
    'Lemari Trofi & Riwayat Karier', 'Pencapaian Manajer',
    'Pergerakan Rating Terakhir', 'Riwayat Target Musim Lalu',
    'Perubahan Kepercayaan Terakhir', 'Dunia Sepak Bola (Simulasi Latar)',
    'Lapangan Kandang', 'Suara & Getaran', 'Pemain Muda Menonjol']
    .forEach(x => assert.ok(ui.includes(x), x));
});

test('aksi dan tab lama tetap ada', () => {
  ['data-act="academy-tab"', 'data-act="staff-tab"',
    'data-act="hire-staff-confirm"', 'data-act="jadwal-nav"',
    'data-act="upgrade"', 'data-act="pitch-maintain"',
    'data-act="news-read-all"', 'data-act="national-tab"',
    'data-act="editor-save"', 'data-act="export"',
    'data-act="share-buy"', 'data-act="asset-buy"',
    'data-act="asset-sell"'].forEach(x => assert.ok(ui.includes(x), x));
});

test('gap ringkasan Transfer desktop tidak melebar penuh', () => {
  assert.ok(css.includes(
    '.bp-transfer>.bp-stat-strip{grid-column:auto;max-width:560px;width:100%}'));
});

test('CSS responsive fase 6', () => {
  ['.bp-academy,.bp-staff,.bp-facilities,.bp-schedule,.bp-news-page',
    '.bp-editor input,.bp-editor select',
    '@media(max-width:640px)', '@media(min-width:768px)',
    '@media(min-width:1024px)'].forEach(x =>
    assert.ok(css.includes(x), x));
});

console.log('v36: ' + passed + '/6 lulus');
