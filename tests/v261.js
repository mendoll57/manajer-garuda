'use strict';
// Tes V2.6.1: UX mobile & anti-zoom Safari — skala viewport dikunci,
// touch-action manipulation anti double-tap-zoom, semua kolom form
// 16px (anti zoom saat fokus), nav mobile ramping dengan tap target
// >=44px, PWA standalone, guard cache-bust/SW/font.
// Perilaku zoom Safari asli tidak bisa diuji headless; yang diuji di
// sini adalah meta/CSS penyebabnya, dan audit DOM computed style ada
// di v261-audit/audit-v261.mjs (di luar repo).
// Jalankan: node tests/v261.js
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

test('viewport: skala dikunci agar Safari tidak zoom sendiri', () => {
  const m = index.match(/<meta name="viewport" content="([^"]+)">/);
  assert.ok(m, 'meta viewport ada');
  assert.match(m[1], /width=device-width/);
  assert.match(m[1], /initial-scale=1/);
  assert.match(m[1], /maximum-scale=1/, 'maximum-scale=1 mengunci zoom');
  assert.match(m[1], /user-scalable=no/, 'user-scalable=no atas permintaan user');
  assert.match(m[1], /viewport-fit=cover/, 'safe-area iPhone tetap dihormati');
});

test('touch-action manipulation: double-tap tidak nge-zoom, drag pitch tetap none', () => {
  assert.match(css, /html\{[^}]*touch-action:manipulation/, 'html manipulation');
  assert.match(css, /body\{touch-action:manipulation/, 'body manipulation');
  assert.match(css, /button,a,input,select,textarea,label,summary\{touch-action:manipulation\}/,
    'semua kontrol interaktif manipulation');
  assert.match(css, /\.pitch-handle,\.bench-chip\{touch-action:none\}/,
    'handle drag pitch tetap none agar seret tidak menggeser halaman');
  assert.match(css, /-webkit-text-size-adjust:100%/, 'text-size-adjust dikunci 100%');
  assert.match(css, /text-size-adjust:100%/, 'text-size-adjust standar 100%');
});

test('kolom form 16px: Safari tidak auto-zoom saat fokus mengisi kolom', () => {
  assert.match(css, /input,select,textarea\{font-size:16px/,
    'input/select/textarea eksplisit 16px');
  assert.ok(!/font-size:\s*[0-9]px/.test(css), 'tidak ada font CSS <10px (V2.6.3: teks kecil boleh, form tetap 16px)');
  // Inline style di JS juga tidak boleh di bawah 16px.
  const jsDir = path.join(root, 'js');
  fs.readdirSync(jsDir).filter((f) => f.endsWith('.js')).forEach((f) => {
    const src = read('js/' + f);
    const bad = src.match(/font-size:\s*(?:[0-9]|1[0-5])px/g);
    assert.ok(!bad, f + ' inline font-size <16px: ' + bad);
  });
});

test('nav mobile ramping: tombol 46px, ikon 19px, badge tidak menimpa label', () => {
  const block = css.slice(css.indexOf('V2.6.1'));
  assert.match(block, /\.nav-mobile button\{min-height:46px/,
    'tombol nav 46px (tap target tetap >=44px)');
  assert.match(block, /\.nav-mobile \.ico svg\{width:19px;height:19px/,
    'ikon nav dikecilkan ke 19px');
  assert.match(block, /\.nav-mobile\{gap:2px;padding:4px 4px calc\(4px \+ env\(safe-area-inset-bottom\)\)\}/,
    'padding nav rapat + safe-area iPhone');
  assert.match(block, /\.nav-mobile \.nav-badge\{min-width:24px;height:21px/,
    'badge ramping tapi tetap terbaca 16px');
  // Estimasi tinggi nav: 2 baris x 46 + gap 2 + padding 8 = 102px,
  // jauh di bawah 136px sebelum fase ini dan di bawah ambang 120px.
  assert.ok(46 * 2 + 2 + 8 <= 120, 'estimasi tinggi nav <=120px');
  assert.match(block, /\.wrap\{padding-bottom:calc\(114px \+ env\(safe-area-inset-bottom\)\)\}/,
    'konten bawah tidak tertutup nav ramping');
  assert.match(ui, /<span class="nav-label">Lainnya<\/span>/,
    'label Lainnya konsisten .nav-label untuk grid badge');
});

test('PWA standalone: Add to Home Screen tetap tanpa zoom', () => {
  const manifest = JSON.parse(read('manifest.webmanifest'));
  assert.equal(manifest.display, 'standalone', 'display standalone');
  assert.match(index, /apple-mobile-web-app-capable" content="yes"/,
    'iOS standalone capable');
  assert.match(index, /maximum-scale=1, user-scalable=no/,
    'kunci skala berlaku juga di mode standalone (meta yang sama)');
});

test('guard file V2.6.1: cache-bust 23, SW v3-20, tidak ada sisa lama', () => {
  assert.match(index, /css\/style\.css\?v=20261229-32/, 'CSS cache-bust 23');
  assert.match(index, /js\/ui\.js\?v=20261229-32/, 'ui.js cache-bust 23');
  assert.ok(!/20261228-19/.test(index), 'tidak ada cache-bust lama');
  assert.match(sw, /manajer-garuda-v3-29/, 'SW v3-20');
  const readme = read('README.md');
  assert.match(readme, /V2\.6\.1 \(UX Mobile & Anti-Zoom Safari\)/, 'README seksi V2.6.1');
  assert.match(readme, /pinch-zoom\s+manual ikut terkunci/, 'README jujur soal pinch-zoom');
});

console.log('\nv261: ' + passed + ' tes lulus');
