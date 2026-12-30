'use strict';
// Tes V3.7 blueprint fase 7 (modal/sheet/drawer/dialog + live match)
// + gap V3.6 (berita, saham, akademi, Karier, Toko Aset).
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
let passed = 0;
function test(name, fn) { fn(); passed++; console.log('ok -', name); }
const ui = read('js/ui.js');
const css = read('css/style.css');

test('versi v56 SW v3-53 cache 20261230-56 semua guard', () => {
  assert.ok((read('index.html').match(/20261230-56/g) || []).length >= 20);
  assert.ok(!read('index.html').includes('20261230-55'));
  assert.match(read('sw.js'), /VERSION = '20261230-56'/);
  assert.match(read('sw.js'), /manajer-garuda-v3-53/);
  assert.match(read('js/generate.js'), /DATA_VERSION = '20261230-56'/);
  assert.match(ui, /Versi 3\.7/);
  assert.match(read('js/i18n.js'), /\['Versi 3\.7', 'Version 3\.7'\]/);
  const guards = fs.readdirSync(path.join(root, 'tests'))
    .filter(f => f.endsWith('.js') && f !== 'v37.js');
  guards.forEach(f => {
    const body = read('tests/' + f);
    assert.ok(!body.includes('20261230-55'), f + ' cache lama');
    assert.ok(!body.includes('manajer-garuda-v3-52'), f + ' SW lama');
  });
});

test('modal kind: sheet/dialog/drawer per permukaan', () => {
  ["kind: 'player'", "kind: 'staff'", "kind: 'negotiation'",
    "kind: 'sponsor'", "kind: 'search'", "kind: 'tutorial'",
    "kind: 'report'", "kind: 'drawer'", "kind: 'confirm'",
    "kind: 'sheet'", 'bp-sheet-bg bp-sheet-', 'bp-sheet-panel-']
    .forEach(x => assert.ok(ui.includes(x), x));
  ['.bp-sheet-bg{', '.bp-sheet-panel-player', '.bp-sheet-panel-sponsor',
    '.bp-sheet-panel-search', '.bp-sheet-panel-tutorial',
    '.bp-sheet-panel-report', '.bp-sheet-panel-drawer',
    '@media(min-width:700px)', '@media(min-width:1024px)',
    'env(safe-area-inset-bottom)', 'prefers-reduced-motion']
    .forEach(x => assert.ok(css.includes(x), x));
});

test('detail pemain/staff + negosiasi + sponsor/search/tutorial', () => {
  ['bp-detail-hero', 'bp-detail-actions', 'bp-staff-detail',
    'bp-staff-card', 'bp-negotiation', 'sponsor-popup-list',
    'global-search-row', 'tutorial-card'].forEach(x =>
    assert.ok(ui.includes(x), x));
  ['.bp-detail-actions', '.bp-negotiation .negotiation-actions',
    '.bp-sheet-panel-sponsor .sponsor-actions',
    '.bp-sheet-panel-search .global-row',
    '.bp-sheet-panel-tutorial .tutorial-actions',
    '.bp-sheet input,.bp-sheet select'].forEach(x =>
    assert.ok(css.includes(x), x));
});

test('live match + laporan redesign, aksi lama tetap', () => {
  ['bp-page bp-live', 'bp-live-hero', 'bp-live-controls',
    'bp-live-grid', 'bp-live-panel', 'bp-live-stats', 'bp-live-feed',
    'bp-ratings', 'bp-report', 'bp-report-feed'].forEach(x =>
    assert.ok(ui.includes(x), x));
  ['data-act="live-toggle"', 'data-act="live-speed"',
    'data-act="live-skip"', 'data-act="live-report"',
    'data-act="live-done"', 'data-act="live-mentality"',
    'id="live-body"', 'id="live-mentality"'].forEach(x =>
    assert.ok(ui.includes(x), x));
  ['.bp-live-grid{', '.bp-live-controls .segmented-btn',
    '.bp-live-feed .live-feed', '.bp-ratings-grid'].forEach(x =>
    assert.ok(css.includes(x), x));
});

test('aksi modal lama tidak hilang', () => {
  ['data-act="close-modal"', 'data-act="close-modal-bg"',
    'data-act="confirm-money"', 'data-act="hire-staff"',
    'data-act="confirm-buy"', 'data-act="ext-submit"',
    'data-act="sign-commercial"', 'data-act="nego-commercial"',
    'data-act="global-search-run"', 'data-act="tutorial-next"',
    'data-act="nav-more"', 'role="dialog"', 'aria-modal="true"']
    .forEach(x => assert.ok(ui.includes(x), x));
});

test('gap berita hero kolom kosong', () => {
  assert.ok(css.includes('.news-paper.news-lead .news-body{columns:1'));
  assert.ok(css.includes('.news-columns:has(>.news-paper:nth-child(2):last-child)'));
});

test('gap saham: tombol nonaktif saldo kurang + label sumbu', () => {
  assert.ok(ui.includes('var canBuy = pf.balance >= selPrice'));
  assert.ok(ui.includes("canBuy ? '' : ' disabled aria-disabled=\"true\"'"));
  assert.ok(ui.includes('sharePctSel'));
  assert.ok(ui.includes('Harga 1% (Rp)'));
  assert.ok(ui.includes('share-axis-label'));
  assert.ok(ui.includes("(pekan)</text>"));
  assert.ok(css.includes('.share-axis-label{'));
  assert.ok(css.includes('.bp-shares .asset-buy:disabled'));
});

test('gap akademi avatar placeholder inisial', () => {
  assert.ok(ui.includes('academyAvatar: true'));
  assert.ok(ui.includes('class="academy-avatar"'));
  assert.ok(!ui.includes("esc(p.number || '–')"));
  assert.ok(css.includes('.academy-avatar{'));
});

test('gap Karier kolom kosong + heading Toko Aset', () => {
  assert.ok(css.includes('.bp-career{display:block;columns:2'));
  assert.ok(css.includes('.bp-career>.card,.bp-career>details{break-inside:avoid'));
  assert.ok(ui.includes('Katalog &amp; Kepemilikan'));
  // h1 halaman tetap Toko Aset, judul kartu tidak mengulanginya.
  assert.ok(ui.includes("toko:'Toko Aset'"));
  assert.ok(!ui.includes("' ' + titles[mode] + '</h2>'"));
});

test('README V3.7 + roadmap V3.8 berikutnya', () => {
  const readme = read('README.md');
  assert.ok(readme.includes('## Manajer Garuda V3.7'));
  assert.ok(readme.includes('Entry v56, SW v3-53, cache-bust 20261230-56'));
  assert.ok(readme.includes('| V3.7 |'));
  assert.ok(readme.includes('| V3.8 | Berikutnya:'));
});

console.log('v37: ' + passed + '/10 lulus');
