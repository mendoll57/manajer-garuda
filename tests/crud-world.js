'use strict';
// Tes CRUD, dunia latar, scouting fog, migrasi save, dan aset PWA.
// Jalankan: node tests/crud-world.js
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
require('../js/utils.js');
require('../js/data-clubs.js');
require('../js/data-expansion.js');
require('../js/data-indonesia-tiers.js');
require('../js/generate.js');
require('../js/engine.js');
require('../js/state.js');
require('../js/crud.js');
require('../js/world.js');
require('../js/commercial.js');

const MG = globalThis.MG;
const root = path.join(__dirname, '..');
let passed = 0;
function test(name, fn) { fn(); passed++; console.log('ok -', name); }

function career(seed) {
  return MG.newCareer({ manager: 'Bos Tes', difficulty: 'normal', clubId: 'persija', seed: seed || 424242 });
}

test('karier baru: sponsor null, dunia latar terinisialisasi, versi save 3', () => {
  const s = career();
  assert.equal(s.sponsor, null, 'sponsor tidak boleh ada saat onboarding');
  assert.equal(s.version, 3);
  assert.ok(Array.isArray(s.worldLeagues) && s.worldLeagues.length >= 15);
  assert.ok(Array.isArray(s.scouting));
  assert.ok(s.clubs.persija.squad.every((p) => p.scouted === 100));
  assert.ok(s.clubs.persib.squad.every((p) => p.scouted <= 30));
});

test('CRUD pemain: create/read/update/delete + validasi + safeguard', () => {
  const s = career();
  const bad = MG.crud.create(s, 'players', { name: '', pos: 'XX', age: 9, rating: 200, potential: 50, wage: 1, value: 1, contract: 2 });
  assert.equal(bad.ok, false);
  assert.ok(bad.errors.length >= 3);
  const good = MG.crud.create(s, 'players', {
    name: 'Pemain Tes', pos: 'FW', age: 20, rating: 75, potential: 85,
    wage: 100e6, value: 5e9, contract: 3, clubId: s.userClubId
  });
  assert.equal(good.ok, true);
  assert.equal(MG.crud.read(s, 'players', good.entity.id).name, 'Pemain Tes');
  const upd = MG.crud.update(s, 'players', good.entity.id, { rating: 80 });
  assert.equal(upd.ok, true);
  assert.equal(MG.crud.read(s, 'players', good.entity.id).rating, 80);
  assert.equal(MG.crud.update(s, 'players', good.entity.id, { rating: 500 }).ok, false);
  // Pindah klub lewat update
  const moved = MG.crud.update(s, 'players', good.entity.id, { clubId: 'persib' });
  assert.equal(moved.ok, true);
  assert.equal(MG.crud.findPlayer(s, good.entity.id).clubId, 'persib');
  assert.equal(MG.crud.remove(s, 'players', good.entity.id).ok, true);
  assert.equal(MG.crud.read(s, 'players', good.entity.id), null);
  // Safeguard lantai skuad V3.8: total 16/GK2/DF4/MF4/FW2.
  while (s.clubs[s.userClubId].squad.length > 16) {
    const removable = s.clubs[s.userClubId].squad.find(pl =>
      MG.canPlayerLeave(s, s.userClubId, pl.id).ok);
    assert.ok(removable, 'masih ada pemain yang boleh dihapus di atas lantai');
    assert.equal(MG.crud.remove(s, 'players', removable.id).ok, true);
  }
  assert.equal(s.clubs[s.userClubId].squad.length, 16);
  assert.equal(MG.crud.remove(s, 'players', s.clubs[s.userClubId].squad[0].id).ok, false);
});

test('CRUD staff & klub: pasar staff, safeguard staff inti, override klub', () => {
  const s = career();
  const created = MG.crud.create(s, 'staff', { name: 'Staff Tes', role: 'scout', rating: 80, age: 40, wage: 50e6 });
  assert.equal(created.ok, true);
  assert.equal(MG.crud.update(s, 'staff', created.entity.id, { rating: 85 }).ok, true);
  assert.equal(MG.crud.remove(s, 'staff', created.entity.id).ok, true);
  const coreStaff = Object.values(s.staff)[0];
  assert.equal(MG.crud.remove(s, 'staff', coreStaff.id).ok, false, 'staff inti tidak bisa dihapus');
  assert.equal(MG.crud.create(s, 'clubs', { name: 'Klub Baru', short: 'NEW', city: 'X', stadium: 'Y', cap: 10000, strength: 70, fan: 5 }).ok, false);
  const upd = MG.crud.update(s, 'clubs', 'persib', { stadium: 'Stadion Tes Baru' });
  assert.equal(upd.ok, true);
  assert.equal(MG.clubData('persib').stadium, 'Stadion Tes Baru');
  assert.equal(s.clubOverrides.persib.stadium, 'Stadion Tes Baru');
  assert.equal(MG.crud.remove(s, 'clubs', s.userClubId).ok, false);
  assert.equal(MG.crud.remove(s, 'clubs', 'persib').ok, true, 'reset override');
});

test('CRUD koleksi generik (news)', () => {
  const s = career();
  const n = MG.crud.create(s, 'news', { text: 'Berita tes CRUD', kind: 'info' });
  assert.equal(n.ok, true);
  assert.equal(MG.crud.read(s, 'news', n.entity.id).text, 'Berita tes CRUD');
  assert.equal(MG.crud.remove(s, 'news', n.entity.id).ok, true);
});

test('scouting fog-of-war: assign + progres mengungkap atribut', () => {
  const s = career();
  const target = s.clubs.persib.squad[0];
  assert.equal(MG.fogRating(s, target, 'persib'), '??');
  assert.equal(MG.assignScout(s, 'persib').ok, true);
  assert.equal(MG.assignScout(s, 'persib').ok, false, 'duplikat ditolak');
  assert.equal(MG.assignScout(s, s.userClubId).ok, false);
  for (let i = 0; i < 8; i++) MG.worldTick(s, MG.rng(s));
  const task = s.scouting.find((t) => t.clubId === 'persib');
  assert.equal(task.status, 'done');
  assert.ok(s.clubs.persib.squad.every((p) => p.scouted >= 75));
  assert.notEqual(MG.fogRating(s, s.clubs.persib.squad[0], 'persib'), '??');
});

test('dunia latar: transfer AI antar-klub + koefisien bergerak', () => {
  const s = career(777);
  const before = s.worldLeagues.map((l) => l.coefficient).join(',');
  let aiMoves = 0;
  for (let i = 0; i < 30; i++) {
    MG.playNextMatchday(s);
    aiMoves = (s.transferLog || []).filter((t) => t.dir === 'ai').length;
    if (s.seasonOver) break;
  }
  assert.ok(aiMoves > 0, 'klub AI harus bertransfer antar-mereka selama jendela terbuka');
  assert.notEqual(s.worldLeagues.map((l) => l.coefficient).join(','), before);
});

test('determinisme seed: dua karier sama menghasilkan hasil sama', () => {
  const a = career(20261228), b = career(20261228);
  for (let i = 0; i < 6; i++) { MG.playNextMatchday(a); MG.playNextMatchday(b); }
  const scores = (s) => s.results.map((r) => [r.homeId, r.awayId, r.homeGoals, r.awayGoals]);
  assert.deepEqual(scores(a), scores(b));
});

test('migrasi save lama v1 -> v3 + penolakan save rusak', () => {
  const s = career();
  const raw = JSON.parse(JSON.stringify(s));
  raw.version = 1;
  delete raw.worldLeagues; delete raw.scouting; delete raw.clubOverrides;
  Object.values(raw.clubs).forEach((c) => c.squad.forEach((p) => delete p.scouted));
  const migrated = MG.migrateSaveData(raw);
  assert.ok(migrated);
  assert.equal(migrated.version, 3);
  assert.ok(Array.isArray(migrated.worldLeagues) && migrated.worldLeagues.length > 0);
  assert.ok(migrated.clubs.persija.squad.every((p) => p.scouted === 100));
  assert.equal(MG.migrateSaveData(null), null);
  assert.equal(MG.migrateSaveData({ userClubId: 'tidak-ada', clubs: {} }), null);
});

test('aset PWA ada dan terhubung dari index.html', () => {
  for (const f of ['manifest.webmanifest', 'sw.js', 'icon.svg', 'js/crud.js', 'js/world.js', 'js/pwa.js']) {
    assert.ok(fs.existsSync(path.join(root, f)), f + ' harus ada');
  }
  const manifest = JSON.parse(fs.readFileSync(path.join(root, 'manifest.webmanifest'), 'utf8'));
  assert.equal(manifest.display, 'standalone');
  assert.ok(manifest.icons.length >= 1);
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  for (const needle of ['manifest.webmanifest', 'apple-mobile-web-app-capable',
    'apple-mobile-web-app-status-bar-style', 'viewport-fit=cover', 'js/crud.js', 'js/world.js', 'js/pwa.js']) {
    assert.ok(html.includes(needle), 'index.html harus memuat ' + needle);
  }
  const sw = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
  assert.ok(sw.includes('SKIP_WAITING') && sw.includes('caches.open'));
  const deploy = fs.readFileSync(path.join(root, '.github/workflows/deploy.yml'), 'utf8');
  assert.ok(deploy.includes('manifest.webmanifest') && deploy.includes('sw.js'),
    'workflow deploy harus menyalin aset PWA');
});

console.log('\nCRUD/world tests passed: ' + passed + ' tests.');
