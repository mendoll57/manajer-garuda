'use strict';
// Tes V2.2: katalog negara/liga/klub, badge prosedural, mode Sandbox/Normal/
// Story, rating manajer, tawaran kerja, pindah klub, karier liga asing,
// migrasi save lama, dan regresi bug modal (tombol Lanjut/close tidak bisa
// diklik karena inline stopPropagation).
// Jalankan: node tests/manager-modes.js
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
require('../js/utils.js');
require('../js/data-clubs.js');
require('../js/data-expansion.js');
require('../js/data-indonesia-tiers.js');
require('../js/data-world.js');
require('../js/data-lower.js');
require('../js/data-southamerica.js');
require('../js/data-liga4.js');
require('../js/generate.js');
require('../js/engine.js');
require('../js/state.js');
require('../js/live.js');
require('../js/manager.js');
require('../js/crud.js');
require('../js/world.js');
require('../js/commercial.js');

const MG = globalThis.MG;
const root = path.join(__dirname, '..');
let passed = 0;
function test(name, fn) { fn(); passed++; console.log('ok -', name); }

test('regresi modal: tidak ada inline stopPropagation, handler close-modal terjangkau delegasi', () => {
  const ui = fs.readFileSync(path.join(root, 'js/ui.js'), 'utf8');
  assert.ok(!ui.includes('stopPropagation'), 'inline stopPropagation memblokir klik tombol modal ke handler delegasi');
  assert.ok(ui.includes('data-act="close-modal"'), 'tombol close/Lanjut harus ada');
  assert.ok(ui.includes("act === 'close-modal'"), 'handler close-modal harus ada');
  assert.ok(ui.includes("act === 'close-modal-bg'") && ui.includes('ev.target === el'),
    'klik latar hanya menutup bila target adalah latar itu sendiri');
  // Simulasi delegasi: klik tombol di dalam modal merambat ke document.
  const listeners = {};
  const fakeDoc = { addEventListener: (type, fn) => { listeners[type] = fn; } };
  // Ekstrak pola handler: closest([data-act]) -> act close-modal menutup modal.
  let modal = { title: 'Laporan', html: '<button data-act="close-modal">Lanjut</button>' };
  fakeDoc.addEventListener('click', (ev) => {
    const el = ev.target.closest('[data-act]');
    if (!el) return;
    if (el.getAttribute('data-act') === 'close-modal') modal = null;
  });
  const button = { closest: () => button, getAttribute: () => 'close-modal' };
  listeners.click({ target: button });
  assert.equal(modal, null, 'klik Lanjut di dalam modal harus menutup modal');
});

test('katalog: negara -> liga -> klub utuh, semua klub punya badge/warna/liga/negara', () => {
  assert.ok(MG.COUNTRIES.length >= 18, 'minimal 18 negara');
  assert.ok(MG.LEAGUES.length >= 20, 'minimal 20 liga');
  for (const country of MG.COUNTRIES) {
    const leagues = MG.leaguesInCountry(country.id);
    assert.ok(leagues.length >= 1, country.name + ' harus punya liga');
    for (const league of leagues) {
      const clubs = MG.clubsInLeague(league.id);
      assert.ok(clubs.length >= 8, league.name + ' minimal 8 klub, dapat ' + clubs.length);
      for (const c of clubs) {
        assert.equal(c.country, country.id, c.name + ' negara cocok');
        assert.equal(c.leagueId, league.id);
        assert.ok(c.color && c.color2 && c.short && c.stadium && c.cap > 0, c.name + ' meta lengkap');
        assert.ok(c.dataStatus, c.name + ' status data jujur');
        const svg = MG.badgeSVG(c, 48);
        assert.ok(svg.includes('<svg') && svg.includes(c.color), c.name + ' badge prosedural valid');
      }
    }
  }
  const ids = MG.catalogClubs().map(c => c.id);
  assert.equal(new Set(ids).size, ids.length, 'id klub katalog unik');
});

test('Liga Nusantara: 21 logo asli Wikipedia, 3 badge prosedural berlabel jujur, tidak ada "Belum diverifikasi"', () => {
  assert.equal(MG.CLUBS_L3.length, 24);
  const procedural = MG.CLUBS_L3.filter(c => c.logoType === 'procedural');
  assert.deepEqual(procedural.map(c => c.id).sort(), [
    'idn-l3-pasuruan-united',
    'idn-l3-persikutim-patriot-united',
    'idn-l3-putra-sang-fajar-fc'
  ].sort());
  for (const c of MG.CLUBS_L3) {
    assert.equal(c.dataStatus, 'semi-real');
    assert.ok(!String(c.stadium).includes('Belum diverifikasi'));
    assert.ok(MG.badgeSVG(c, 48).includes('<svg'), 'fallback badge tetap tersedia');
    if (c.logoType === 'procedural') {
      assert.equal(c.logoFile, false, c.name + ' tidak meminta PNG yang tidak ada');
      assert.equal(MG.hasRealLogo(c), false);
      assert.ok(MG.dataStatusLabel(c).includes('badge prosedural'), c.name + ' label prosedural jujur');
    } else {
      assert.equal(c.logoType, 'wikipedia-nonfree');
      assert.ok(MG.dataStatusLabel(c).includes('Wikipedia'));
    }
  }
});

test('karier liga asing playable semusim (Premier League) + save ramping', () => {
  const s = MG.newCareer({ manager: 'Bos', difficulty: 'normal', gameMode: 'normal', clubId: 'en-arsenal', seed: 777 });
  assert.equal(s.countryId, 'EN');
  assert.equal(s.leagueId, 'en-premier');
  assert.equal(s.leagueIds.length, 20);
  assert.equal(Object.keys(s.clubs).length, 44, 'piramida Inggris tier1+tier2 diinstansiasi (V2.3)');
  assert.ok(s.clubs['en-arsenal'].squad.length >= 22);
  assert.ok(s.balance > 100e9, 'dana diskalakan ekonomi Premier League');
  let guard = 0;
  while (!s.seasonOver && guard++ < 80) MG.playNextMatchday(s);
  assert.ok(s.seasonOver, 'musim asing harus selesai');
  const table = MG.computeTable(s.leagueIds, s.results.filter(r => r.type === 'liga'));
  assert.ok(table.every(t => t.p === 38), 'semua klub main 38 laga');
  assert.ok(s.managerProfile.matches >= 38, 'rating manajer mencatat laga');
  assert.ok(s.managerProfile.history.length === 1);
  const size = JSON.stringify(s).length;
  assert.ok(size < 2.5e6, 'save asing ramping: ' + size);
  MG.nextSeason(s, false);
  assert.equal(s.season, 2027);
  assert.ok(s.fixtures.length > 30, 'musim berikutnya terbangun');
});

test('mode Sandbox: tidak bisa dipecat, dana bisa ditambah, budget awal besar', () => {
  const sb = MG.newCareer({ manager: 'Bos', difficulty: 'normal', gameMode: 'sandbox', clubId: 'persija', seed: 11 });
  const nm = MG.newCareer({ manager: 'Bos', difficulty: 'normal', gameMode: 'normal', clubId: 'persija', seed: 11 });
  assert.ok(sb.balance > nm.balance * 2, 'sandbox dana awal jauh lebih besar');
  assert.equal(MG.modeRules(sb).canBeSacked, false);
  assert.equal(MG.modeRules(nm).canBeSacked, true);
  const before = sb.balance;
  assert.ok(MG.sandboxAddFunds(sb, 10e9).ok);
  assert.equal(sb.balance, before + 10e9);
  assert.ok(!MG.sandboxAddFunds(nm, 10e9).ok, 'normal tidak bisa tambah dana bebas');
  sb.confidence = 1; sb.failedSeasons = 1;
  // Paksa jalur kepercayaan runtuh lewat weeklyProcess berkali-kali.
  sb.board.targetPos = 1;
  for (let i = 0; i < 30 && !sb.sacked; i++) { sb.matchdayIndex = 10; MG.weeklyProcess(sb, MG.rng(sb)); sb.confidence = Math.min(sb.confidence, 1); }
  assert.equal(sb.sacked, false, 'sandbox tidak pernah dipecat');
});

test('rating manajer naik saat menang vs ekspektasi, turun saat kalah', () => {
  const s = MG.newCareer({ manager: 'Bos', difficulty: 'normal', gameMode: 'normal', clubId: 'persija', seed: 22 });
  const r0 = s.managerProfile.rating;
  MG.managerAfterMatch(s, { homeId: 'persija', awayId: 'persib', homeGoals: 3, awayGoals: 0 }, { user: 1500, opp: 1650 });
  assert.ok(s.managerProfile.rating > r0, 'menang atas tim lebih kuat menaikkan rating');
  const r1 = s.managerProfile.rating;
  MG.managerAfterMatch(s, { homeId: 'persija', awayId: 'persib', homeGoals: 0, awayGoals: 3 }, { user: 1650, opp: 1400 });
  assert.ok(s.managerProfile.rating < r1, 'kalah dari tim lebih lemah menurunkan rating');
  assert.equal(s.managerProfile.matches, 2);
  assert.ok(s.managerProfile.ratingLog.length >= 2);
});

test('mode Story: bab selesai memberi reward + rating, ayunan lebih besar', () => {
  const s = MG.newCareer({ manager: 'Bos', difficulty: 'normal', gameMode: 'story', clubId: 'persija', seed: 33 });
  assert.ok(MG.storyChapter(s), 'bab pertama aktif');
  assert.ok(MG.modeRules(s).ratingSwing > 1);
  const bal = s.balance, rating = s.managerProfile.rating;
  MG.storySeasonCheck(s, { position: 10, promoted: [], relegated: [], cupWinner: null, aseanWinner: null });
  assert.equal(s.story.chapter, 1, 'bab bertahan selesai');
  assert.ok(s.balance > bal, 'reward milestone masuk');
  assert.ok(s.managerProfile.rating > rating);
});

test('tawaran kerja: kualitas naik bersama rating', () => {
  const s = MG.newCareer({ manager: 'Bos', difficulty: 'normal', gameMode: 'normal', clubId: 'idn-l3-persipa', seed: 44 });
  const rng = new MG.RNG(99);
  s.managerProfile.rating = 42;
  const low = MG.generateJobOffers(s, rng, 3);
  s.managerProfile.rating = 88;
  const high = MG.generateJobOffers(s, new MG.RNG(99), 3);
  assert.ok(high.length >= 1, 'rating tinggi dapat tawaran');
  const lowBest = low.length ? Math.max(...low.map(o => o.strength)) : 0;
  const highBest = Math.max(...high.map(o => o.strength));
  assert.ok(highBest > lowBest, 'klub tawaran rating tinggi lebih kuat: ' + highBest + ' vs ' + lowBest);
  assert.ok(high[0].salary > 0 && high[0].budget > 0 && high[0].targetPos >= 1);
});

test('terima tawaran: pindah klub/liga/negara, riwayat & rating terbawa', () => {
  const s = MG.newCareer({ manager: 'Bos', difficulty: 'normal', gameMode: 'normal', clubId: 'persija', seed: 55 });
  s.managerProfile.rating = 85;
  const offers = MG.refreshJobOffers(s, new MG.RNG(7), true);
  assert.ok(offers.length >= 1);
  const target = offers[0];
  const res = MG.acceptJobOffer(s, target.id);
  assert.ok(res.ok, res.msg);
  assert.equal(s.userClubId, target.clubId);
  assert.equal(s.leagueId, target.leagueId);
  assert.ok(s.clubs[s.userClubId].squad.length >= 22, 'skuat klub baru ada');
  assert.ok(s.leagueIds.includes(s.userClubId));
  assert.ok(s.fixtures.length > 10, 'kalender liga baru terbangun');
  assert.equal(s.managerProfile.rating >= 85, true, 'rating terbawa');
  const report = MG.playNextMatchday(s);
  assert.ok(report, 'bisa main laga di klub baru');
});

test('migrasi save lama: mode normal + profil manajer terisi', () => {
  const s = MG.newCareer({ manager: 'Bos', difficulty: 'normal', clubId: 'persib', seed: 66 });
  const old = JSON.parse(JSON.stringify(s));
  delete old.gameMode; delete old.managerProfile; delete old.countryId; delete old.leagueId;
  delete old.financeScale; delete old.story; delete old.jobOffers;
  old.history = [{ season: 2026, position: 1, targetMet: true, cupWinner: 'persib' }];
  const migrated = MG.migrateSaveData(old);
  assert.ok(migrated);
  assert.equal(migrated.gameMode, 'normal');
  assert.ok(migrated.managerProfile.rating > 55, 'rating disemai dari riwayat juara');
  assert.equal(migrated.countryId, 'ID');
  assert.equal(migrated.leagueId, 'id-super');
});

test('onboarding tidak memuat sponsor; aset V2.2 terhubung', () => {
  const ui = fs.readFileSync(path.join(root, 'js/ui.js'), 'utf8');
  const start = ui.slice(ui.indexOf('function renderStart'), ui.indexOf('function renderShell'));
  assert.ok(!/sponsor/i.test(start), 'sponsor tidak boleh muncul di onboarding');
  assert.ok(start.includes('pick-country') && start.includes('pick-league') && start.includes('pick-mode'),
    'onboarding bertahap mode/negara/liga');
  const index = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  assert.ok(index.includes('js/data-world.js') && index.includes('js/manager.js'));
  assert.ok(/202612(2[89]|30)-([8-9]|\d{2,})/.test(index), 'cache-bust di atas V2.2 v7');
  const sw = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
  assert.ok(sw.includes('js/data-world.js') && sw.includes('js/manager.js'));
  assert.ok(/manajer-garuda-v3-([5-9]|\d{2,})/.test(sw), 'cache SW di atas V2.2 v3-4');
});

console.log('\nManager modes tests passed: ' + passed + ' tests.');
