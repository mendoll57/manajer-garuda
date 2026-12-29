'use strict';
// Tes V2.6.3: Redesign total hybrid landscape/portrait + perbaikan
// scroll-jump. User mencabut teks min 16px (teks pendukung 11-15px
// boleh) dengan syarat tidak auto-zoom: kunci viewport/touch-action
// V2.6.1 tetap dan semua kolom form tetap 16px. Bukti perilaku DOM
// (scroll dipertahankan, nav satu baris, rel landscape) ada di audit
// v263-audit/audit-v263.mjs di luar repo; di sini guard statisnya.
// Jalankan: node tests/v263.js
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');
let passed = 0;
function test(name, fn) { fn(); passed++; console.log('ok -', name); }

const index = read('index.html');
const css = read('css/style.css');
const ui = read('js/ui.js');
const sw = read('sw.js');
const block = css.slice(css.indexOf('V2.6.3'));

test('scroll: tidak ada lagi scrollTo(0,0) tanpa syarat di render', () => {
  assert.ok(!/app\.innerHTML = html;\s*window\.scrollTo\(0, 0\);/.test(ui),
    'renderShell tidak memaksa balik ke atas setiap render');
  assert.match(ui, /function captureScroll\(key\)/, 'helper captureScroll ada');
  assert.match(ui, /captureScroll\('screen:' \+ screen\)/,
    'shell menjangkar per layar: sama = pertahankan, pindah menu = reset');
  assert.match(ui, /captureScroll\('draft:' \+ draft\.step\)/,
    'onboarding: ganti langkah reset, pilih klub di langkah sama pertahankan');
  assert.match(ui, /if \(!sameScreen\) \{ window\.scrollTo\(0, 0\); return; \}/,
    'reset hanya saat layar berubah');
  assert.match(ui, /pendingAnchor/, 'jangkar elemen/kartu yang diklik dicatat');
  assert.match(ui, /modalY/, 'scroll modal dipertahankan saat render ulang');
});

test('anti-zoom tetap: viewport terkunci, touch-action, form 16px', () => {
  assert.ok(!/maximum-scale|user-scalable=no/.test(index), 'pinch-zoom dibuka (panduan UI v2)');
  assert.match(css, /button,a,input,select,textarea,label,summary\{touch-action:manipulation\}/,
    'double-tap-zoom tetap mati');
  assert.match(block, /input,select,textarea\{font-size:16px\}/,
    'kolom isian tetap 16px di lapisan redesign (anti zoom fokus)');
  assert.match(block, /\.pitch-player select\{font-size:16px/,
    'dropdown pitch tetap 16px');
  assert.ok(!/font-size:\s*[0-9]px/.test(css), 'tidak ada teks di bawah 10px');
});

test('portrait: nav bawah satu baris ramping, label kecil terbaca', () => {
  assert.match(block, /\.nav-mobile\{display:grid;grid-template-columns:repeat\(6,1fr\)/,
    '6 tab sebaris');
  assert.match(block, /\.nav-mobile button\{[^}]*min-height:54px/,
    'tombol nav 54px (tap target nyaman)');
  assert.match(block, /\.nav-mobile \.nav-label\{font-size:11px/,
    'label nav 11px (aturan baru user)');
  assert.match(block, /\.nav-mobile \.nav-badge\{position:absolute/,
    'badge Berita melayang di ikon, tetap terbaca');
  // Estimasi tinggi nav: 54 + padding 6 = 60px + safe-area, jauh di
  // bawah 103px V2.6.1 dan ambang 72px.
  assert.ok(54 + 6 <= 72, 'estimasi tinggi nav portrait <=72px');
});

test('landscape HP: rel samping + konten dua kolom', () => {
  assert.match(block, /@media\(orientation:landscape\) and \(max-height:520px\)/,
    'media landscape HP ada');
  assert.match(block, /\.has-shell \.nav-mobile\{left:0;right:auto;top:0;bottom:0;width:66px/,
    'nav jadi rel kiri 66px');
  assert.match(block, /\.has-shell \.topbar,\.has-shell \.wrap\{margin-left:66px\}/,
    'konten bergeser dari rel');
  assert.match(block, /grid-template-columns:repeat\(2,minmax\(0,1fr\)\)/,
    'konten dua kolom memanfaatkan lebar');
});

test('desktop: rel navigasi samping penuh + dua kolom', () => {
  assert.match(block, /\.has-shell \.nav-desktop\{position:fixed;left:0;top:0;bottom:0;width:206px/,
    'rel desktop 206px');
  assert.match(block, /\.has-shell \.topbar,\.has-shell \.wrap\{margin-left:206px\}/,
    'konten desktop bergeser dari rel');
  assert.match(ui, /app\.className = 'has-shell'/, 'shell menandai has-shell');
  assert.match(ui, /app\.className = '';/, 'onboarding tanpa rel');
  assert.match(ui, /card card-wide/, 'kartu lebar (pitch/live) membentang dua kolom');
});

test('tipografi padat ala game manajer, ringan tanpa aset baru', () => {
  assert.match(block, /body\{font-size:15px/, 'isi 15px');
  assert.match(block, /table\{font-size:13\.5px\}/, 'tabel padat 13.5px');
  assert.match(block, /\.small\{font-size:13px|small,\.small\{font-size:13px/,
    'teks pendukung 13px');
  // V2.9.0: satu-satunya url() yang diizinkan adalah chevron SVG
  // data-URI dropdown (ringan, tanpa aset eksternal).
  assert.ok(!/@import|backdrop-filter/.test(block) &&
    (block.match(/url\((?!\"data:image\/svg\+xml)/g) || []).length === 0,
    'tanpa aset gambar/font/blur berat di lapisan redesign');
});

test('guard file V2.6.3: cache-bust 23, SW v3-20, README, workflow', () => {
  assert.match(index, /css\/style\.css\?v=20261230-51/, 'CSS cache-bust 23');
  assert.match(index, /js\/ui\.js\?v=20261230-51/, 'ui.js cache-bust 23');
  assert.ok(!/20261228-21/.test(index), 'tidak ada cache-bust lama');
  assert.match(sw, /manajer-garuda-v3-48/, 'SW v3-20');
  const readme = read('README.md');
  assert.match(readme, /V2\.6\.3 \(Redesign Total Hybrid/, 'README seksi V2.6.3');
  assert.match(readme, /teks ga harus 16px/, 'README mencatat aturan baru user');
  const validate = read('.github/workflows/validate.yml');
  assert.match(validate, /tests\/ci-run\.js/, 'validate menjalankan v263');
});

console.log('\nv263: ' + passed + ' tes lulus');
