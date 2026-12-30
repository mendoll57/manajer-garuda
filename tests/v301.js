'use strict';
// Tes V3.0.1 redesign onboarding: splashscreen terpisah, toggle ID/EN
// header, timnas tidak default di awal, avatar flat people-icon.
// Jalankan: node tests/v301.js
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
const ui = read('js/ui.js');
const css = read('css/style.css');

test('versi v47 / SW v3-44 / cache-bust 20261230-63', () => {
  assert.ok(read('index.html').includes('js/ui.js?v=20261230-63'));
  assert.ok(read('sw.js').includes('manajer-garuda-v3-60'));
  assert.ok(read('js/generate.js').includes("MG.DATA_VERSION = '20261230-63'"));
});

test('splashscreen terpisah: judul, versi, tagline, Mulai/Lanjutkan', () => {
  assert.ok(ui.includes('function renderSplash('));
  assert.ok(ui.includes('if (!splashDone) { renderSplash(slots); return; }'),
    'splash sebelum onboarding');
  const splash = ui.slice(ui.indexOf('function renderSplash('),
    ui.indexOf('function renderStart()'));
  assert.ok(splash.includes('splash-title') && splash.includes('Manajer'));
  assert.ok(splash.includes('Versi 3.14'));
  assert.ok(splash.includes('splash-tagline'));
  assert.ok(splash.includes('splashArtHtml()'), 'visual garuda/bola prosedural');
  assert.ok(splash.includes('data-act="splash-start"'));
  assert.ok(splash.includes('Mulai'));
  assert.ok(splash.includes('data-act="continue"'), 'Lanjutkan slot tersimpan');
  assert.ok(splash.includes('languageToggleHtml()'), 'ID/EN di header splash');
  assert.ok(ui.includes("act === 'splash-start'"));
  assert.ok(ui.includes("act === 'splash-back'"));
  assert.ok(css.includes('.splash{') && css.includes('prefers-reduced-motion'));
});

test('bahasa button ID/EN compact di Pengaturan, bukan header/kartu besar', () => {
  const fn = ui.slice(ui.indexOf('function languageToggleHtml()'),
    ui.indexOf('// V2.9.0:'));
  assert.ok(fn.includes('lang-toggle') && fn.includes("'ID'") && fn.includes("'EN'"));
  assert.ok(fn.includes('aria-pressed'));
  assert.ok(!fn.includes('language-card'), 'kartu toggle besar dihapus');
  const shell = ui.slice(ui.indexOf('function renderShell'),
    ui.indexOf('function moreSheetHtml'));
  assert.ok(!shell.includes('languageToggleHtml()'), 'keluar topbar V3.11');
  const settings = ui.slice(ui.indexOf('function viewPengaturan()'), ui.indexOf('function managerCardHtml()'));
  assert.ok(settings.includes('languageToggleHtml()'), 'di Pengaturan V3.11');
  const start = ui.slice(ui.indexOf('function renderStart()'),
    ui.indexOf('function renderShell'));
  assert.ok(start.includes('onboarding-head') &&
    start.includes('languageToggleHtml()'), 'header onboarding');
  assert.ok(settings.includes('languageToggleHtml()'),
    'bahasa hanya di Pengaturan V3.11');
  assert.ok(css.includes('.lang-btn.active'));
});

test('onboarding progress segmen + satu tujuan per langkah', () => {
  assert.ok(ui.includes('draft-progress') && ui.includes('draft-seg'));
  assert.ok(ui.includes("Langkah ' + draft.step"));
  assert.ok(css.includes('.draft-seg.done i'));
});

test('timnas tidak default di awal karier baru', () => {
  const s = MG.newCareer({ manager: 'Bos Tes', clubId: 'persib',
    gameMode: 'normal', seed: 30101 });
  assert.ok(s.national, 'struktur timnas ada');
  assert.equal(s.national.coach, false, 'tidak otomatis pelatih timnas');
  assert.equal(s.national.sinceSeason, null);
  assert.ok(!ui.includes('Kursi pelatih Timnas Indonesia'),
    'kartu timnas Indonesia di ringkasan onboarding dihapus');
  const timnas = ui.slice(ui.indexOf('function viewTimnas()'),
    ui.indexOf('function viewAkademi') > 0
      ? ui.indexOf('function viewAkademi') : ui.indexOf('var tabs', ui.indexOf('function viewTimnas()')) + 4000);
  assert.ok(timnas.includes('Anda belum melatih timnas'));
  assert.ok(ui.includes("if (!nat.coach) return html + '</main>';"),
    'tab skuad/jadwal timnas hanya setelah undangan diterima');
});

test('save lama yang sudah melatih timnas tidak dihapus migrasi', () => {
  const s = MG.newCareer({ manager: 'Bos Lama', clubId: 'persib',
    gameMode: 'normal', seed: 30102 });
  s.national.coach = true;
  s.national.teamId = 'IDN';
  s.national.sinceSeason = 2026;
  const migrated = MG.migrateSaveData(JSON.parse(JSON.stringify(s)));
  assert.equal(migrated.national.coach, true);
  assert.equal(migrated.national.teamId, 'IDN');
  assert.equal(migrated.national.sinceSeason, 2026);
});

test('avatar flat people-icon prosedural, tanpa gambar stok', () => {
  MG.AVATAR_PRESETS.forEach((p) => {
    const svg = MG.avatarSVG({ avatar: p }, 96);
    assert.ok(svg.includes('<svg') && svg.includes('viewBox="0 0 104 104"'));
    assert.ok(svg.includes('<circle cx="52" cy="52" r="52"'),
      'lingkaran pastel people-icon: ' + p.id);
    assert.ok(!/depositphotos|https?:\/\/(?!www\.w3\.org)/.test(svg),
      'tidak ada gambar eksternal/stok');
  });
  const custom = MG.avatarSVG({ avatar: { preset: 'custom', face: 'bulat',
    hair: 'panjang', skin: '#8d5524', outfit: 'blazer', color: '#6d28d9',
    accessory: 'anting' } }, 128);
  assert.ok(custom.includes('#6d28d9') && custom.includes('#8d5524'));
  assert.ok(custom.includes('width="128"'));
  const manager = read('js/manager.js');
  assert.ok(!manager.includes('depositphotos'));
  assert.ok(!ui.includes('depositphotos'));
});

test('string splash/timnas diterjemahkan Inggris', () => {
  MG.setLanguage('en');
  const out = MG.translateText('Versi 3.2.2 — Mulai — ' +
    'Anda belum melatih timnas');
  assert.ok(out.includes('Version 3.2.2'), out);
  assert.ok(out.includes('Start'), out);
  assert.ok(!out.includes('belum melatih'), out);
  MG.setLanguage('id');
});

test('Story berangkat Grassroots terkunci, mode lain bebas tier', () => {
  const story = MG.newCareer({ manager: 'Bos Story', clubId: 'persib',
    gameMode: 'story', seed: 30103,
    identity: { licenseTier: 'pro', nationalityCode: 'IDN',
      avatar: { preset: 'klasik' } } });
  assert.equal(story.managerIdentity.licenseTier, 'grassroots');
  assert.equal(story.managerProfile.rating, 45);
  const normal = MG.newCareer({ manager: 'Bos Normal', clubId: 'persib',
    gameMode: 'normal', seed: 30104,
    identity: { licenseTier: 'b', nationalityCode: 'IDN',
      avatar: { preset: 'klasik' } } });
  assert.equal(normal.managerIdentity.licenseTier, 'b');
  assert.ok(ui.includes("draft.identity.licenseTier = 'grassroots'"));
  assert.ok(ui.includes('Story berangkat dari'));
  assert.equal(MG.licenseTier('grassroots').label, 'Lisensi D (Grassroots)');
  assert.equal(MG.licenseTier('c').label, 'Lisensi C');
  assert.equal(MG.licenseTier('pro').label, 'Lisensi Pro');
  assert.ok(ui.includes('>Pilih Klub</button>'));
  assert.ok(!ui.includes('Lanjut: Negara'));
  assert.ok(css.includes('.identity-licenses{display:grid;grid-template-columns:1fr'),
    'rectangle lisensi full-width seragam');
  assert.ok(css.includes('.identity-license{width:100%'));
});

test('lisensi naik otomatis dari prestasi, kursus mempercepat', () => {
  const s = MG.newCareer({ manager: 'Bos Naik', clubId: 'persib',
    gameMode: 'story', seed: 30105,
    identity: { nationalityCode: 'IDN', avatar: { preset: 'klasik' } } });
  assert.equal(MG.licenseAutoCheck(s, 'akhir musim'), null,
    'belum memenuhi syarat, tidak naik');
  s.managerProfile.wins = 15;
  const up = MG.licenseAutoCheck(s, 'akhir musim');
  assert.equal(up.id, 'c');
  assert.equal(s.managerIdentity.licenseTier, 'c');
  assert.ok(s.news.some((n) => n.title.includes('diraih otomatis')));
  assert.ok(s.cutsceneQueue.some((c) => c.type === 'license'));
  // Satu tier per cek: syarat B belum terpenuhi dari kemenangan yang sama.
  assert.equal(MG.licenseAutoCheck(s, 'akhir musim'), null);
  // Trofi/promosi dan musim juga jalur auto.
  s.managerProfile.trophies = 2;
  assert.equal(MG.licenseAutoCheck(s, 'pindah klub').id, 'b');
  // Kursus berbayar tetap bisa mempercepat tier berikutnya.
  s.balance = 100e9;
  const course = MG.enrollLicenseCourse(s);
  assert.equal(course.ok, true, course.msg);
  assert.equal(s.managerIdentity.licenseCourse.target, 'a');
  // Akhir musim memanggil auto-check.
  const mgr = read('js/manager.js');
  assert.ok(mgr.includes("MG.licenseAutoCheck(state, 'akhir musim')"));
  assert.ok(mgr.includes("MG.licenseAutoCheck(state, 'evaluasi pindah klub')"));
});

test('button onboarding seragam, label pendek', () => {
  assert.ok(css.includes('.draft-actions{display:grid;grid-template-columns:1fr 1fr'));
  assert.ok(ui.includes('Mulai Karier</button>'));
  assert.ok(!ui.includes('Mulai Karier di '), 'label panjang nama klub dihapus');
  assert.ok(!ui.includes('Kembali: Klub</button>'));
  assert.ok(ui.includes('aria-label="Kembali ke klub"'));
  assert.ok(ui.includes('club-search-btn'), 'cari klub ikon saja');
});

test('ID card pelatih ala KTP: nomor ID, umur, achievement, tanda tangan', () => {
  const s = MG.newCareer({ manager: 'Bos Kartu', clubId: 'persib',
    gameMode: 'normal', seed: 30106,
    identity: { age: 41, nationalityCode: 'IDN',
      avatar: { preset: 'klasik' }, licenseTier: 'b' } });
  const d = MG.coachCardData(s);
  assert.match(d.idNumber, /^IDN-\d{4}-\d{4}-\d{2}$/);
  assert.equal(d.idNumber, MG.coachIdNumber(s), 'nomor ID stabil');
  assert.equal(d.age, 41);
  assert.equal(d.initials, 'BK');
  assert.ok(ui.includes('NO. ID PELATIH'));
  assert.ok(ui.includes('idcard-signature'));
  assert.ok(ui.includes("field('Umur'"));
  assert.ok(ui.includes("field('Achievement'") || ui.includes('idcard-achieve'));
  assert.ok(css.includes('.idcard-number b'));
});

test('cutscene kontrak: klausul dulu, setuju, inisial di materai', () => {
  assert.ok(ui.includes('PAKTA KONTRAK PELATIH'));
  assert.ok(ui.includes('contract-clauses'));
  assert.ok(ui.includes('Setuju &amp; Tanda Tangan'));
  assert.ok(ui.includes("act === 'cutscene-sign'"));
  assert.ok(ui.includes('sign-anim'));
  assert.ok(ui.includes('MATERAI'));
  assert.ok(css.includes('@keyframes sign-reveal'));
  assert.ok(css.includes('.materai.stamped'));
});

console.log('v301: ' + passed + '/' + passed + ' lulus');
