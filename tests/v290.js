'use strict';
// Tes V2.9.0: aturan UI global — TIDAK ada form angka mentah (semua nilai
// lewat rectangle terformat + button stepper/preset), button aksi satu
// ukuran (token --btn-h), dropdown terdesain (chevron, tinggi = button,
// font 16px anti-zoom), filter Berita satu dropdown, Beranda ringkas
// (aksi cepat + panduan langkah). Jalankan: node tests/v290.js
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');
let passed = 0;
function test(name, fn) { fn(); passed++; console.log('ok -', name); }

const ui = read('js/ui.js');
const css = read('css/style.css');
const index = read('index.html');
const sw = read('sw.js');

test('input angka hanya Editor V3.11 dengan -/+', () => {
  const jsFiles = fs.readdirSync(path.join(root, 'js')).filter((f) => f.endsWith('.js'));
  jsFiles.forEach((f) => {
    const src = read('js/' + f);
    if (f !== 'ui.js') assert.ok(!/type\s*=\s*["']number["']/.test(src), f + ' punya input number');
  });
  const ui = read('js/ui.js');
  assert.equal((ui.match(/type="number"/g) || []).length, 1,
    'satu template input angka Editor saja');
  assert.ok(ui.includes('editor-number-row'));
  assert.ok(!/type="number"/.test(index), 'index.html punya input number');
});

test('semua konteks angka memakai rectangle nilai + button', () => {
  // Komponen valBox/ticketBox + handler stepper/preset ada.
  assert.match(ui, /function valBox\(/);
  assert.match(ui, /function ticketBox\(/);
  assert.match(ui, /data-act="val-step"/);
  assert.match(ui, /data-act="val-preset"/);
  assert.match(ui, /act === 'val-step' \|\| act === 'val-preset'/);
  assert.match(ui, /class="valrect"/);
  // Konteks: sandbox, counter negosiasi (2 arah), bid fee/gaji/buy-back/
  // bonus, tiket 3 kompetisi, editor.
  ['sandbox-amount', 'buy-fee', 'buy-wage', 'buy-buyback', 'buy-bonus-apps',
   'buy-bonus-goals', 'buy-bonus-amount'].forEach((id) => {
    assert.ok(ui.includes("valBox('" + id + "'"), id + ' belum valBox');
  });
  assert.equal((ui.match(/valBox\('counter-' \+ thread\.id/g) || []).length, 2,
    'counter negosiasi dua arah harus valBox');
  ['ticket-liga', 'ticket-piala', 'ticket-kontinental'].forEach((id) => {
    assert.ok(ui.includes("ticketBox('" + id + "'"), id + ' belum ticketBox (button harga)');
  });
  assert.match(ui, /valBox\('ed-' \+ f\[0\]/, 'editor angka belum valBox');
  // Umur marketplace jadi dropdown, bukan form angka.
  assert.match(ui, /marketSelect\('market-age-min'/);
  assert.match(ui, /marketSelect\('market-age-max'/);
  // Nilai tersimpan hidden, display terformat Rp.
  assert.match(ui, /<input type="hidden" id="/);
  assert.match(ui, /valFmt\(value, format\)/);
});

test('button aksi satu ukuran lewat token global', () => {
  assert.match(css, /--btn-h:48px/);
  const layer = css.slice(css.indexOf('V2.9.0: aturan UI global'));
  assert.match(layer, /\.btn,\.btn\.small,label\.btn,button\.chip/);
  assert.match(layer, /min-height:var\(--btn-h\);height:var\(--btn-h\)/);
  assert.match(layer, /padding:var\(--btn-pad\)/);
  assert.match(layer, /font-size:var\(--btn-font\)/);
  // .btn.small tidak lagi lebih kecil dari .btn biasa di layer V2.9.0.
  assert.ok(!/\.btn\.small\{[^}]*padding:8px/.test(layer));
});

test('dropdown terdesain: chevron, tinggi = button, font 16px', () => {
  const layer = css.slice(css.indexOf('V2.9.0: aturan UI global'));
  assert.match(layer, /select\{[^}]*appearance:none/);
  assert.match(layer, /select\{[^}]*height:var\(--btn-h\)/);
  assert.match(layer, /select\{[^}]*font-size:16px/);
  assert.match(layer, /background-image:url\("data:image\/svg\+xml/);
  assert.match(layer, /input:not\(\[type=hidden\]\)\{[^}]*font-size:16px/);
});

test('filter Berita satu dropdown, bukan deretan button', () => {
  assert.match(ui, /<select id="news-filter-sel">/);
  assert.match(ui, /ev\.target\.id === 'news-filter-sel'/);
  const berita = ui.slice(ui.indexOf('function viewBerita()'));
  assert.ok(!berita.slice(0, 2500).includes('chiprow'),
    'deretan chip filter berita harus hilang');
  assert.ok(!berita.slice(0, 2500).includes('data-act="news-filter"'),
    'viewBerita tidak boleh render button filter per kategori');
});

test('Beranda ringkas tanpa duplikasi (panduan UI v1+v2)', () => {
  assert.ok(!ui.includes('quick-actions'), 'tombol nav tidak diduplikasi di Beranda');
  assert.ok(!ui.includes('Langkah berikutnya:'), 'teks langkah berikutnya dihapus');
  assert.match(ui, /Perlu perhatian/);
  assert.match(ui, /filterNews\(state, 'semua'\)\.slice\(0, 1\)/);
});

test('versi rilis v31 / SW v3-31 / cache-bust 20261230-60', () => {
  assert.ok(!index.includes('20261228-28'), 'cache-bust lama masih ada');
  assert.ok((index.match(/20261230-60/g) || []).length >= 20);
  assert.match(sw, /manajer-garuda-v3-57/);
});

console.log('\nv290: ' + passed + '/' + passed + ' lulus');
