'use strict';
// Tes V3.11 Dedup Info & Header. Laporan UI 390px 2026-12-30:
// angka dobel Staff/Fasilitas/Akademi/Keuangan/Target Dewan, Berita
// judul/unread berulang, Kompetisi tab, Skuat 2 baris label masalah,
// Fasilitas level sekali, Karier kontrak atas kartu lipatan,
// Pengaturan Save atas avatar pindah, header nama utuh, Editor
// input angka -/+, berita terbaru pertama. Taktik/cari pemain/menu
// grup sengaja BUKAN scope fase ini.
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

test('versi v61 SW v3-58 cache 20261230-61 semua guard', () => {
  assert.ok((read('index.html').match(/20261230-61/g) || []).length >= 20);
  assert.ok(!read('index.html').includes('20261230-' + '60'));
  assert.match(read('sw.js'), /VERSION = '20261230-61'/);
  assert.match(read('sw.js'), /manajer-garuda-v3-58/);
  assert.match(read('js/generate.js'), /DATA_VERSION = '20261230-61'/);
  assert.match(ui, /Versi 3\.12/);
  assert.match(read('js/i18n.js'), /\['Versi 3\.12', 'Version 3\.12'\]/);
  fs.readdirSync(path.join(root, 'tests'))
    .filter(f => f.endsWith('.js') && f !== 'v311.js')
    .forEach(f => {
      const body = read('tests/' + f);
      assert.ok(!body.includes('20261230-' + '60'), f + ' cache lama');
      assert.ok(!body.includes('manajer-garuda-v3-' + '57'), f + ' SW lama');
    });
  const readme = read('README.md');
  assert.ok(readme.includes('## Manajer Garuda V3.11'));
  assert.ok(readme.includes('Entry v61, SW v3-58, cache-bust'));
  assert.ok(readme.includes('| V3.11 | Dedup info/header'));
});

test('berita pengumuman V3.11 sekali save lama + karier baru + terbaru pertama', () => {
  assert.ok(read('js/world.js').includes('if (!data.uxV311)'));
  assert.ok(read('js/state.js').includes('uxV311: true'));
  const s = MG.newCareer({ manager: 'Bos', clubId: 'persib', seed: 31190 });
  assert.equal(s.uxV311, true);
  // V3.12: pengumuman V3.12 kini yang pertama; V3.11 tetap ada sekali.
  assert.equal(MG.filterNews(s, 'semua')[0].title,
    'Lapangan taktik & live rapi (V3.12)', 'karier baru: V3.12 pertama');
  assert.equal(s.news.filter(n =>
    n.title.includes('Info tidak dobel')).length, 1);
  delete s.uxV311;
  s.news.forEach(n => { if (n.title.includes('Info tidak dobel')) n.title = 'Pengumuman lama (V3.10)'; });
  const migrated = MG.migrateSaveData(clone(s));
  assert.equal(migrated.news.filter(n =>
    n.title.includes('Info tidak dobel')).length, 1);
  // Migrasi ini hanya menambahkan ulang V3.11 (uxV312 sudah true),
  // jadi pengumuman V3.11 yang baru masuk memang urutan pertama.
  assert.equal(MG.filterNews(migrated, 'semua')[0].title,
    'Info tidak dobel lagi (V3.11)', 'migrasi: terbaru pertama');
  const again = MG.migrateSaveData(migrated);
  assert.equal(again.news.filter(n =>
    n.title.includes('Info tidak dobel')).length, 1, 'sekali saja');
  // Urutan: musim/pekan/seq menentukan, bukan urutan array mentah.
  const t = MG.newCareer({ manager: 'Bos', clubId: 'persija', seed: 31191 });
  t.news = [
    { id: 'lama', cat: 'klub', kind: 'info', importance: 'penting',
      title: 'Lama', body: 'Lama', season: 2026, md: 0, seq: 1, read: false },
    { id: 'baru', cat: 'klub', kind: 'info', importance: 'penting',
      title: 'Baru', body: 'Baru', season: 2026, md: 0, seq: 9, read: false },
    { id: 'pekan', cat: 'klub', kind: 'info', importance: 'penting',
      title: 'Pekan depan', body: 'Pekan', season: 2026, md: 2, seq: 2, read: false }
  ];
  assert.deepEqual(MG.filterNews(t, 'semua').map(n => n.title),
    ['Pekan depan', 'Baru', 'Lama']);
});

test('header nama utuh: ID/EN + Save pindah Pengaturan, Save di atas', () => {
  const shell = ui.slice(ui.indexOf('function renderShell'),
    ui.indexOf('function moreSheetHtml'));
  assert.ok(!shell.includes('languageToggleHtml()'), 'ID/EN keluar header');
  assert.ok(!shell.includes('saveStatusHtml'), 'Save keluar header');
  assert.ok(shell.includes('clubname'), 'nama klub tetap header');
  const settings = ui.slice(ui.indexOf('function viewPengaturan'),
    ui.indexOf('function managerCardHtml'));
  assert.ok(settings.indexOf('Save') < settings.indexOf('Bahasa'),
    'Save di atas bahasa');
  assert.ok(settings.includes('languageToggleHtml()'));
  assert.ok(settings.includes('saveStatusHtml(true)'));
  assert.ok(!settings.includes('identityEditorHtml'),
    'avatar keluar Pengaturan');
  const css = read('css/style.css');
  assert.ok(css.includes('.topbar .clubname{white-space:normal'),
    'nama klub membungkus, tidak ellipsis');
});

test('dedup satu baris: Staff/Fasilitas/Akademi/Keuangan/Dewan/Berita', () => {
  const staffMine = ui.slice(ui.indexOf('function viewStaffMine'),
    ui.indexOf('function viewStaffMarket'));
  assert.ok(!staffMine.includes("['Total Gaji'"), 'staff KPI dobel hilang');
  assert.ok(ui.includes("bpStats('Ringkasan staff'"), 'staff satu baris');
  const fasilitas = ui.slice(ui.indexOf('function viewFasilitas'),
    ui.indexOf('function viewEditor'));
  assert.ok(!fasilitas.includes('fasilitas-head'), 'kartu kepala fasilitas hilang');
  assert.ok(!fasilitas.includes("'Level sekarang'"), 'chip level dobel hilang');
  assert.ok(fasilitas.includes('fasilitas-level'), 'level satu baris badge+pip');
  const akademi = ui.slice(ui.indexOf('function viewAkademi'),
    ui.indexOf('function pitchSlotModal'));
  assert.ok(!akademi.includes("bpStats('Ringkasan akademi'"),
    'akademi bpStats dobel hilang, KPI kaya dipertahankan');
  assert.ok(akademi.includes("['Biaya Akademi'"), 'info unik akademi tetap');
  const keuangan = ui.slice(ui.indexOf('function viewKeuangan'),
    ui.indexOf('function financeChartHtml'));
  assert.ok(!keuangan.includes("['Saldo', MG.fmtRp(state.balance)]"),
    'saldo KPI dobel hilang');
  assert.ok(!keuangan.includes("sponsor-sum-box\"><span>Total Komersial"),
    'total komersial dobel hilang');
  const dewan = ui.slice(ui.indexOf('function viewDewan'),
    ui.indexOf('function personalAssetsHtml'));
  assert.ok(!dewan.includes("['Posisi Liga', userPos()"),
    'dewan KPI dobel hilang');
  const berita = ui.slice(ui.indexOf('function viewBerita'),
    ui.indexOf('function matchModeHtml'));
  assert.ok(!berita.includes("bpStats('Ringkasan berita'"));
  assert.ok(!berita.includes('news-masthead'), 'masthead kedua hilang');
  assert.ok(!berita.includes('Berita &amp; Notifikasi'), 'judul kedua hilang');
  assert.equal((berita.match(/belum dibaca/g) || []).length, 1,
    'unread sekali di halaman berita');
});

test('Kompetisi tab Klasemen/Piala/Statistik + piala sekali', () => {
  assert.ok(ui.includes("data-act=\"kompetisi-tab\""));
  assert.ok(ui.includes("act === 'kompetisi-tab'"));
  ['klasemen', 'piala', 'statistik'].forEach(t =>
    assert.ok(ui.includes("'" + t + "'"), 'tab ' + t));
  assert.ok(ui.includes("statBlock('Top Skor Liga'"));
  assert.ok(ui.includes("statBlock('Top Assist Liga'"));
  assert.ok(!ui.includes("'. Tim tersisa: '"), 'daftar tim piala tidak dobel');
  assert.ok(ui.includes('peserta tersisa'), 'daftar peserta sekali di bracket');
});

test('Skuat 2 baris, label kondisi hanya bermasalah', () => {
  assert.ok(ui.includes("if (['fit', 'prima'].indexOf(c.key) >= 0) return '';"),
    'Fit/Prima tanpa label');
  assert.ok(!ui.includes('badge red">Kontrak habis'),
    'badge kontrak tidak memaksa baris ketiga');
  const css = read('css/style.css');
  assert.ok(css.includes('.bp-squad .skuat-attrs{white-space:nowrap'));
  assert.ok(css.includes('.bp-squad .player-line1{flex-wrap:nowrap'));
});

test('Karier kontrak/tawaran atas, kartu+avatar lipatan', () => {
  const karier = ui.slice(ui.indexOf('function viewKarier'),
    ui.indexOf('function h2hHtml'));
  assert.ok(karier.indexOf('boardContractOfferHtml()') <
    karier.indexOf("bpFold('Kartu Pelatih & Avatar'"),
    'kontrak sebelum kartu pelatih');
  assert.ok(karier.indexOf('offersCard') <
    karier.indexOf("bpFold('Kartu Pelatih & Avatar'"),
    'tawaran sebelum kartu pelatih');
  assert.ok(karier.includes('identityEditorHtml'), 'avatar editor di Karier');
  assert.ok(karier.includes('identityCardHtml()'), 'kartu pelatih tetap ada');
});

test('Editor input angka -/+ bukan -5/-1/+1/+5', () => {
  assert.ok(ui.includes('numberInput: true'), 'editor numberInput');
  assert.ok(ui.includes('type="number"'), 'input angka nyata');
  assert.ok(ui.includes('editor-number-row'));
  assert.ok(ui.includes("aria-label=\"Kurangi ' + label + '\""));
  assert.ok(ui.includes("aria-label=\"Tambah ' + label + '\""));
  const editor = ui.slice(ui.indexOf('function viewEditor'),
    ui.indexOf('function viewBerita'));
  assert.ok(!editor.includes('steps: [-'), 'tanpa stepper lama di editor');
});

console.log(passed + ' tes V3.11 lulus');
