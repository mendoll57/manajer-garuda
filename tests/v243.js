'use strict';
// Tes V2.4.3: (1) kontrak akan habis — extend menghilangkan pemain dari
// list expiring, tidak bisa extend dobel saat kontrak aman, muncul lagi
// saat kontrak kembali <=1 musim; (2) guard CSS anti-overlap (badge nav
// inline, toast pointer-events none, header modal sticky, topbar tidak
// sticky, kolom tabel tidak sticky).
// Jalankan: node tests/v243.js
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
require('../js/utils.js');
require('../js/data-clubs.js');
require('../js/data-expansion.js');
require('../js/data-indonesia-tiers.js');
require('../js/data-real.js');
require('../js/icons.js');
require('../js/data-world.js');
require('../js/data-lower.js');
require('../js/data-liga4.js');
require('../data/players/id-liga4.js');
require('../js/generate.js');
require('../js/engine.js');
require('../js/state.js');
require('../js/live.js');
require('../js/manager.js');
require('../js/crud.js');
require('../js/world.js');
require('../js/commercial.js');
require('../js/storage.js');

const MG = globalThis.MG;
const root = path.join(__dirname, '..');
let passed = 0;
function test(name, fn) { fn(); passed++; console.log('ok -', name); }

test('extend kontrak 1 musim: hilang dari list expiring, hitungan turun', () => {
  const s = MG.newCareer({ manager: 'Bos', difficulty: 'normal', gameMode: 'normal', clubId: 'persija', seed: 243 });
  const squad = s.clubs[s.userClubId].squad;
  squad.forEach(p => { p.contract = 4; });
  const target = squad[0];
  target.contract = 1; target.age = 25; target.loanFrom = null;
  const before = MG.expiringContracts(s);
  assert.equal(before.length, 1);
  assert.equal(before[0].id, target.id);
  const wageBefore = target.wage;
  const res = MG.extendContract(s, target.id);
  assert.equal(res.ok, true, res.msg);
  assert.equal(target.contract, 3);
  assert.ok(target.wage > wageBefore, 'gaji naik setelah perpanjangan');
  assert.equal(target.contractRenewedSeason, s.season);
  assert.match(res.msg, /kontrak baru: 3 musim/i);
  assert.equal(MG.expiringContracts(s).length, 0, 'pemain hilang dari list kontrak akan habis');
  assert.ok(s.news.some(n => (n.title + n.body).includes(target.name) && /diperpanjang/i.test(n.title + n.body)),
    'berita konfirmasi perpanjangan tercatat');
});

test('extend dobel ditolak saat kontrak masih aman (>2 musim)', () => {
  const s = MG.newCareer({ manager: 'Bos', difficulty: 'normal', gameMode: 'normal', clubId: 'persija', seed: 244 });
  const p = s.clubs[s.userClubId].squad[0];
  p.contract = 1;
  assert.equal(MG.extendContract(s, p.id).ok, true);
  assert.equal(p.contract, 3);
  const again = MG.extendContract(s, p.id);
  assert.equal(again.ok, false, 'klik perpanjang kedua harus ditolak');
  assert.equal(p.contract, 3, 'kontrak tidak bertambah dari klik dobel');
  assert.match(again.msg, /masih aman/i);
  // Kontrak 2 musim masih boleh diperpanjang (jendela perpanjangan).
  p.contract = 2;
  assert.equal(MG.extendContract(s, p.id).ok, true);
  assert.equal(p.contract, 4);
});

test('pemain muncul lagi di list saat kontrak kembali <=1 musim', () => {
  const s = MG.newCareer({ manager: 'Bos', difficulty: 'normal', gameMode: 'normal', clubId: 'persija', seed: 245 });
  const squad = s.clubs[s.userClubId].squad;
  squad.forEach(p => { p.contract = 5; p.age = Math.min(p.age, 28); p.loanFrom = null; });
  const target = squad[0];
  target.contract = 1; target.age = 24;
  assert.equal(MG.extendContract(s, target.id).ok, true);
  assert.equal(MG.expiringContracts(s).some(p => p.id === target.id), false);
  // Dua musim berjalan (kontrak 3 -> 2 -> 1): nextSeason mengurangi kontrak.
  MG.nextSeason(s, false);
  const after1 = s.clubs[s.userClubId].squad.find(p => p.id === target.id);
  assert.ok(after1, 'pemain masih di skuat setelah 1 musim');
  assert.equal(after1.contract, 2);
  assert.equal(MG.expiringContracts(s).some(p => p.id === target.id), false,
    'kontrak 2 musim belum masuk list akan habis');
  MG.nextSeason(s, false);
  const after2 = s.clubs[s.userClubId].squad.find(p => p.id === target.id);
  assert.ok(after2, 'pemain masih di skuat setelah 2 musim');
  assert.equal(after2.contract, 1);
  assert.equal(MG.expiringContracts(s).some(p => p.id === target.id), true,
    'kontrak kembali 1 musim: pemain muncul lagi di list');
});

test('guard CSS anti-overlap V2.4.3', () => {
  const css = fs.readFileSync(path.join(root, 'css/style.css'), 'utf8');
  const tail = css.slice(css.indexOf('V2.4.3: anti-overlap'));
  assert.ok(tail.length > 100, 'seksi CSS V2.4.3 ada');
  assert.match(tail, /\.nav-badge\{position:static/, 'badge nav inline, bukan melayang');
  assert.match(tail, /\.toast\{[^}]*pointer-events:none/, 'toast tidak menangkap klik');
  assert.match(tail, /\.modal-head\{position:sticky/, 'header modal sticky, tombol tutup selalu terlihat');
  assert.match(tail, /\.modal-footer\{flex:none/, 'CTA modal di footer luar area scroll, tidak menimpa isi');
  assert.match(tail, /\.topbar\{position:static\}/, 'topbar tidak sticky menutupi konten');
  assert.match(tail, /\.tablewrap td:first-child[^{]*\{position:static\}/, 'kolom tabel tidak sticky menimpa');
  const ui = fs.readFileSync(path.join(root, 'js/ui.js'), 'utf8');
  assert.match(ui, /kontrak habis/, 'baris kontrak habis ada di Skuat (panduan UI)');
  assert.match(ui, /Sudah diperpanjang/, 'status sudah diperpanjang di modal');
  assert.match(ui, /MG\.negotiateContractExtension/, 'UI memakai negosiasi kontrak bersama senior+akademi');
  assert.match(ui, /class="nav-label"/, 'label nav terpisah dari badge');
});

console.log(`\nV2.4.3 tests passed (${passed}).`);
