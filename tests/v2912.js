'use strict';
// Tes V2.9.12: Bahasa Inggris opsional (toggle onboarding/Pengaturan,
// tersimpan per save + global, format locale, fallback Indonesia).
// Jalankan: node tests/v2912.js
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');
let passed = 0;
function test(name, fn) { fn(); passed++; console.log('ok -', name); }

['utils', 'i18n', 'data-clubs', 'data-expansion', 'data-indonesia-tiers',
 'data-real', 'icons', 'data-world', 'data-lower', 'data-southamerica',
 'data-liga4', 'data-fifa', 'data-league-rules', 'generate', 'engine',
 'state', 'live', 'manager', 'crud', 'world', 'commercial', 'academy',
 'transfer', 'national', 'media', 'continental', 'storage', 'feedback'
].forEach((m) => require('../js/' + m + '.js'));
const MG = globalThis.MG;

test('versi v47 / SW v3-44 / cache-bust 20261230-56 + i18n dimuat', () => {
  const index = read('index.html');
  assert.ok(index.includes('js/i18n.js?v=20261230-56'));
  assert.ok(index.indexOf('js/i18n.js') > index.indexOf('js/utils.js'));
  assert.ok(index.indexOf('js/i18n.js') < index.indexOf('js/ui.js'));
  assert.ok(!index.includes('20261229-43'));
  assert.ok(read('sw.js').includes('manajer-garuda-v3-53'));
  assert.ok(read('sw.js').includes("'js/i18n.js'"));
  assert.ok(read('js/generate.js').includes("MG.DATA_VERSION = '20261230-56'"));
});

test('toggle ID/EN compact di header splash/onboarding/topbar (V3.0.1), aksi set-language', () => {
  const ui = read('js/ui.js');
  assert.ok(ui.includes('function languageToggleHtml()'));
  assert.ok(ui.includes("data-act=\"set-language\""));
  const start = ui.slice(ui.indexOf('function renderStart()'),
    ui.indexOf('function renderShell'));
  assert.ok(start.includes('languageToggleHtml()'), 'toggle di onboarding');
  const settings = ui.slice(ui.indexOf('function viewPengaturan()'),
    ui.indexOf('function managerCardHtml()'));
  assert.ok(!settings.includes('languageToggleHtml()'),
    'toggle besar duplikat di Pengaturan dihapus V3.0.1');
  const shell = ui.slice(ui.indexOf('function renderShell'),
    ui.indexOf('function moreSheetHtml'));
  assert.ok(shell.includes('languageToggleHtml()'), 'toggle di topbar game');
  assert.ok(ui.includes("'>ID</button>") || ui.includes("'ID'"), 'label ID');
  assert.ok(ui.includes('lang-toggle'), 'segmented compact');
  assert.ok(ui.includes("act === 'set-language'"));
  assert.ok(ui.includes('language: draft.language'), 'bahasa onboarding masuk save baru');
});

test('bahasa tersimpan per save dan global, save lama migrasi', () => {
  MG.setLanguage('en');
  const s = MG.newCareer({ manager: 'Bos', clubId: 'persib', seed: 2912, language: 'en' });
  assert.equal(s.language, 'en');
  assert.equal(MG.getLanguage(s), 'en');
  MG.setLanguage('id', s);
  assert.equal(s.language, 'id');
  assert.equal(MG.language, 'id');
  const old = MG.newCareer({ manager: 'Bos', clubId: 'persib', seed: 2913, language: 'id' });
  delete old.language; delete old.uxV2912;
  MG.setLanguage('en');
  const migrated = MG.migrateSaveData(JSON.parse(JSON.stringify(old)));
  assert.equal(migrated.language, 'en', 'save lama mewarisi bahasa global');
  assert.equal(migrated.uxV2912, true);
  const newsCount = migrated.news.length;
  const again = MG.migrateSaveData(migrated);
  assert.equal(again.news.length, newsCount, 'migrasi idempoten, berita sekali');
  MG.setLanguage('id');
});

test('menu/button/label utama diterjemahkan, nama resmi utuh', () => {
  MG.setLanguage('en');
  const html = MG.translateHtml(
    '<nav aria-label="Navigasi utama"><button>Beranda</button>' +
    '<button>Skuat</button><button>Main Laga</button></nav>' +
    '<h2>Target Dewan</h2><p>Persib Bandung vs Manchester United — Premier League</p>');
  assert.ok(html.includes('Main navigation'));
  assert.ok(html.includes('>Home<') && html.includes('>Squad<'));
  assert.ok(html.includes('Play Match') && html.includes('Board Targets'));
  assert.ok(html.includes('Persib Bandung vs Manchester United — Premier League'),
    'nama klub/kompetisi resmi tidak diubah');
  assert.ok(!html.includes('data-act="Beranda"'), 'atribut logika tidak disentuh');
  const attr = MG.translateHtml('<button data-act="nav" data-id="beranda" aria-label="Beranda">Beranda</button>');
  assert.ok(attr.includes('data-id="beranda"') && attr.includes('aria-label="Home"'));
});

test('tutorial dan template berita diterjemahkan', () => {
  MG.setLanguage('en');
  MG.TUTORIAL_STEPS.forEach((st) => {
    const out = MG.translateText(st.title + ' ' + st.body + ' ' + st.actionLabel);
    assert.ok(!/Pilih mode|Atur lineup|Mainkan pekan|Jaga klub/.test(out), out);
  });
  const news = MG.translateText(
    'Ringkasan Mingguan: Persib Bandung juara Super League musim ini, ' +
    'menang 2-1 di Final. Rumor Transfer: 3 pemain, kontrak 2 musim.');
  assert.ok(news.includes('Weekly Summary'), news);
  assert.ok(news.includes('won 2-1'), news);
  assert.ok(news.includes('Transfer Rumour'), news);
  assert.ok(news.includes('Persib Bandung'), 'nama klub utuh di berita');
});

test('format angka/tanggal/uang mengikuti locale', () => {
  MG.setLanguage('id');
  assert.equal(MG.fmtRp(1.5e9), 'Rp 1,50 Miliar');
  assert.equal(MG.fmtNum(1234567), '1.234.567');
  assert.equal(MG.fmtDateLocale('2026-12-29'), 'Selasa, 29 Des 2026');
  MG.setLanguage('en');
  assert.equal(MG.fmtRp(1.5e9), 'Rp 1.50 billion');
  assert.equal(MG.fmtRp(250e6), 'Rp 250 million');
  assert.equal(MG.fmtNum(1234567), '1,234,567');
  assert.equal(MG.fmtDateLocale('2026-12-29'), 'Tuesday, 29 Dec 2026');
  MG.setLanguage('id');
});

test('fallback Indonesia untuk string belum ada di kamus', () => {
  MG.setLanguage('en');
  assert.equal(MG.translateText('Kalimat khusus yang belum diterjemahkan xyz'),
    'Kalimat khusus yang belum diterjemahkan xyz');
  MG.setLanguage('id');
  assert.equal(MG.translateText('Beranda'), 'Beranda', 'mode ID tidak mengubah teks');
});

test('audit cakupan kamus UI utama', () => {
  MG.setLanguage('en');
  const samples = [
    'Beranda Skuat Akademi Taktik Keuangan Kompetisi Jadwal Fasilitas Berita Timnas Karier Target Dewan Pengaturan',
    'Main Laga Perlu Perhatian Laga Berikutnya Berita Terbaru Sim 1 Pekan',
    'Klasemen Top Skor Fase Grup Perempat Final Semifinal Juara',
    'Lihat Penawaran Penawaran Masuk Perpanjang Sponsor Utama Slot Kosong',
    'Tutorial Lewati Kembali Lanjut Selesai Ringkasan Mingguan'
  ];
  const cov = MG.i18nCoverage(samples);
  console.log('  cakupan:', JSON.stringify(cov));
  assert.ok(cov.phrases >= 200, 'kamus >=200 frasa: ' + cov.phrases);
  assert.ok(cov.coveragePct >= 90, 'cakupan sampel >=90%: ' + cov.coveragePct);
  MG.setLanguage('id');
});

console.log('v2912: ' + passed + '/' + passed + ' lulus');
