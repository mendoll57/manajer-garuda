'use strict';
// Tes V2.1 live match: mode highlight, determinisme, rating, heatmap,
// eksekutor bola mati, migrasi, dan matchday terproses tepat sekali.
// Jalankan: node tests/live-match.js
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
require('../js/live.js');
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
function userResult(state) {
  const report = MG.playNextMatchday(state);
  assert.ok(report, 'laga user harus ada di matchday pertama');
  return report;
}

test('mode pertandingan: default key, pilihan valid tersimpan di state', () => {
  const s = career();
  assert.equal(s.matchMode, 'key');
  assert.equal(s.liveSpeed, 1);
  for (const mode of ['instant', 'key', 'extended', 'full']) {
    s.matchMode = mode;
    MG.ensureMatchSettings(s);
    assert.equal(s.matchMode, mode);
    assert.ok(MG.MATCH_MODES[mode].label);
  }
  s.matchMode = 'mode-ngawur';
  MG.ensureMatchSettings(s);
  assert.equal(s.matchMode, 'key', 'mode tidak valid kembali ke key');
});

test('filter event: key < extended < full, isi sesuai mode', () => {
  const s = career(99);
  const { res } = userResult(s);
  const key = MG.filterLiveEvents(res.events, 'key');
  const extended = MG.filterLiveEvents(res.events, 'extended');
  const fullTimeline = MG.buildLiveTimeline(res, 'full');
  const keyTimeline = MG.buildLiveTimeline(res, 'key');
  assert.ok(key.length <= extended.length, 'key tidak boleh lebih banyak dari extended');
  assert.ok(extended.length < fullTimeline.length, 'full menambah denyut momentum');
  assert.ok(key.every((e) => ['goal', 'penalty', 'yellow', 'red', 'sub', 'injury', 'pens'].includes(e.type)
    || (e.type === 'chance' && e.xg >= 0.45)), 'key hanya momen penentu');
  assert.ok(!key.some((e) => e.type === 'foul' || e.type === 'shot'), 'key tanpa pelanggaran/tembakan kecil');
  assert.ok(fullTimeline.some((e) => e.type === 'momentum'), 'full punya momentum tick');
  assert.ok(fullTimeline.some((e) => e.type === 'kickoff'));
  assert.ok(fullTimeline.some((e) => e.type === 'fulltime'));
  assert.ok(!keyTimeline.some((e) => e.type === 'momentum'));
  // Statistik akhir timeline sama dengan hasil resmi.
  const finalStats = MG.liveStatsAt(res, 90);
  assert.equal(finalStats.homeGoals, res.homeGoals);
  assert.equal(finalStats.awayGoals, res.awayGoals);
  assert.equal(finalStats.shotsH, res.stats.shotsH);
  assert.equal(finalStats.shotsA, res.stats.shotsA);
  assert.equal(finalStats.onH, res.stats.onH);
  assert.equal(finalStats.foulsH, res.stats.foulsH);
  assert.ok(Math.abs(finalStats.xgH - res.stats.xgH) < 0.06);
  const midStats = MG.liveStatsAt(res, 45);
  assert.ok(midStats.homeGoals <= res.homeGoals && midStats.awayGoals <= res.awayGoals);
});

test('determinisme: seed sama = skor & event sama (live = instant)', () => {
  const a = career(20261228), b = career(20261228);
  a.matchMode = 'instant'; b.matchMode = 'full';
  const ra = userResult(a), rb = userResult(b);
  assert.equal(ra.res.homeGoals, rb.res.homeGoals);
  assert.equal(ra.res.awayGoals, rb.res.awayGoals);
  assert.deepEqual(
    ra.res.events.map((e) => [e.minute, e.type, e.side, e.text]),
    rb.res.events.map((e) => [e.minute, e.type, e.side, e.text]));
  assert.deepEqual(MG.buildLiveTimeline(ra.res, 'full'), MG.buildLiveTimeline(rb.res, 'full'));
  // Membangun timeline tidak memutasi hasil.
  const before = JSON.stringify(ra.res.events);
  MG.buildLiveTimeline(ra.res, 'full');
  MG.liveStatsAt(ra.res, 60);
  assert.equal(JSON.stringify(ra.res.events), before);
});

test('matchday terproses tepat sekali (guard anti dobel)', () => {
  const s = career(7);
  const mdBefore = s.matchdayIndex;
  const matches = s.fixtures[mdBefore].matches.length;
  const report = MG.playNextMatchday(s);
  assert.ok(report);
  assert.equal(s.matchdayIndex, mdBefore + 1);
  assert.equal(s.results.length, matches);
  assert.equal(s._matchdayProcessing, undefined, 'guard dibersihkan setelah proses');
  // Simulasi klik ganda saat proses berjalan: ditolak, state tidak maju.
  s._matchdayProcessing = true;
  assert.equal(MG.playNextMatchday(s), null);
  assert.equal(s.matchdayIndex, mdBefore + 1);
  delete s._matchdayProcessing;
});

test('rating pemain: kedua tim, batas 4-10, MOTM tertinggi', () => {
  const s = career(1234);
  const { res } = userResult(s);
  const ratings = MG.matchRatings(res, s.clubs[res.homeId].squad, s.clubs[res.awayId].squad);
  assert.ok(ratings.length >= 22, 'minimal 22 pemain tampil');
  assert.ok(ratings.some((r) => r.side === 'H') && ratings.some((r) => r.side === 'A'));
  for (const r of ratings) {
    assert.ok(r.rating >= 4 && r.rating <= 10, 'rating dalam batas: ' + r.rating);
    assert.equal(Math.round(r.rating * 10) / 10, r.rating, 'satu desimal');
  }
  const motm = ratings.filter((r) => r.motm);
  assert.equal(motm.length, 1);
  assert.equal(motm[0].rating, Math.max(...ratings.map((r) => r.rating)));
  // Pencetak gol cenderung di atas rata-rata.
  if (res.scorers.length) {
    const scorer = ratings.find((r) => r.playerId === res.scorers[0].playerId);
    assert.ok(scorer && scorer.goals >= 1 && scorer.rating >= 7);
  }
  const partial = MG.matchRatings(res, s.clubs[res.homeId].squad, s.clubs[res.awayId].squad, 30);
  assert.ok(partial.every((r) => r.rating >= 4 && r.rating <= 10));
});

test('heatmap tim & pemain: grid 4x5 nilai 0-100 + ringkasan aksesibel', () => {
  const s = career(555);
  const { res } = userResult(s);
  const userSide = res.homeId === s.userClubId ? 'H' : 'A';
  const team = MG.teamHeatmap(res, userSide, s.clubs[s.userClubId].squad);
  assert.equal(team.grid.length, 4);
  for (const row of team.grid) {
    assert.equal(row.length, 5);
    for (const v of row) assert.ok(v >= 0 && v <= 100);
  }
  assert.ok(Math.max(...team.grid.flat()) === 100, 'ternormalisasi ke 100');
  assert.ok(typeof team.summary === 'string' && team.summary.length > 20);
  const ratings = MG.matchRatings(res, s.clubs[res.homeId].squad, s.clubs[res.awayId].squad);
  const motm = ratings[0];
  const player = s.clubs[motm.clubId].squad.find((p) => p.id === motm.playerId);
  const heat = MG.playerHeatmap(player, motm.slot, res, motm.side);
  assert.equal(heat.grid.length, 4);
  assert.ok(heat.summary.includes(player.name));
  assert.equal(MG.momentumSeries(res).length, 18);
  assert.ok(MG.momentumSeries(res).every((v) => v >= -100 && v <= 100));
});

test('eksekutor bola mati: default skill terbaik, persisten, validasi', () => {
  const s = career(31);
  const squad = s.clubs[s.userClubId].squad;
  const defaults = MG.defaultSetPieceTakers(squad);
  for (const kind of ['penalty', 'freekick', 'corner']) {
    const maxSkill = Math.max(...squad.filter((p) => p.pos !== 'GK')
      .map((p) => MG.setPieceSkill(p, kind)));
    const chosenDefault = squad.find((p) => p.id === defaults[kind]);
    assert.equal(MG.setPieceSkill(chosenDefault, kind), maxSkill, kind + ' default = skill terbaik');
    assert.equal(s.setPieceTakers[kind], defaults[kind], 'karier baru terisi default');
  }
  const chosen = squad.find((p) => p.pos === 'FW') || squad.find((p) => p.pos !== 'GK');
  assert.equal(MG.setSetPieceTaker(s, 'penalty', chosen.id).ok, true);
  assert.equal(s.setPieceTakers.penalty, chosen.id);
  const gk = squad.find((p) => p.pos === 'GK');
  assert.equal(MG.setSetPieceTaker(s, 'penalty', gk.id).ok, false, 'kiper ditolak');
  assert.equal(MG.setSetPieceTaker(s, 'penalty', 'tidak-ada').ok, false);
  assert.equal(MG.setSetPieceTaker(s, 'lemparan', chosen.id).ok, false);
  // Persistensi lewat JSON + migrasi save lama tanpa field V2.1.
  const raw = JSON.parse(JSON.stringify(s));
  assert.equal(raw.setPieceTakers.penalty, chosen.id);
  delete raw.matchMode; delete raw.liveSpeed; delete raw.setPieceTakers;
  const migrated = MG.migrateSaveData(raw);
  assert.equal(migrated.matchMode, 'key');
  assert.ok(migrated.setPieceTakers.penalty, 'migrasi mengisi eksekutor default');
  assert.ok(squad.some((p) => p.id === migrated.setPieceTakers.corner));
  // Id eksekutor yang sudah tidak di skuat diganti default.
  raw.setPieceTakers = { penalty: 'sudah-pindah', freekick: null, corner: null };
  const fixed = MG.migrateSaveData(raw);
  assert.notEqual(fixed.setPieceTakers.penalty, 'sudah-pindah');
});

test('efek eksekutor: skill menaikkan xG & eksekutor terpilih yang menendang', () => {
  assert.ok(MG.setPieceXg('penalty', 95) > MG.setPieceXg('penalty', 40));
  assert.ok(MG.setPieceXg('corner', 95) > MG.setPieceXg('corner', 40));
  assert.ok(MG.setPieceXg('freekick', 95) > MG.setPieceXg('freekick', 40));

  const s = career(2026);
  const homeSquad = s.clubs.persija.squad, awaySquad = s.clubs.persib.squad;
  function team(squad, clubId, penaltySkill) {
    const picked = MG.pickXI(squad, '4-3-3');
    const taker = picked.xi.find((e) => e.slot !== 'GK').player;
    taker.attributes = Object.assign({}, taker.attributes,
      { finishing: penaltySkill, composure: penaltySkill, setPieces: penaltySkill });
    return {
      club: MG.clubData(clubId), squad, tactics: s.tactics,
      xi: picked.xi, bench: picked.bench,
      setPiece: { penalty: taker, freekick: taker, corner: taker }, takerId: taker.id
    };
  }
  function penaltyStats(skill, sims) {
    let attempts = 0, goals = 0, takerTook = 0;
    for (let i = 0; i < sims; i++) {
      const home = team(homeSquad, 'persija', skill);
      const away = team(awaySquad, 'persib', 65);
      const res = MG.simMatch(new MG.RNG(1000 + i), home, away, { detail: true });
      for (const e of res.events) {
        if (e.side !== 'H' || e.source !== 'penalty') continue;
        attempts++;
        if (e.type === 'goal') goals++;
        if (e.takerId === home.takerId && e.playerId === home.takerId) takerTook++;
      }
    }
    return { attempts, goals, takerTook };
  }
  const elite = penaltyStats(99, 500);
  const weak = penaltyStats(25, 500);
  assert.ok(elite.attempts > 20 && weak.attempts > 20, 'cukup sampel penalti');
  assert.equal(elite.takerTook, elite.attempts, 'eksekutor terpilih selalu menendang penalti');
  assert.ok(elite.goals / elite.attempts > weak.goals / weak.attempts,
    'eksekutor elite lebih klinis: ' + elite.goals + '/' + elite.attempts +
    ' vs ' + weak.goals + '/' + weak.attempts);
});

test('aset V2.1 terhubung: index, service worker, UI live', () => {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  assert.ok(html.includes('js/live.js'), 'index memuat live.js');
  const sw = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
  assert.ok(sw.includes('js/live.js'), 'SW meng-cache live.js');
  const ui = fs.readFileSync(path.join(root, 'js/ui.js'), 'utf8');
  for (const needle of ['match-mode', 'live-toggle', 'live-speed', 'live-skip',
    'save-setpiece', 'prefers-reduced-motion', 'stopLiveTimer']) {
    assert.ok(ui.includes(needle), 'ui.js memuat ' + needle);
  }
  const css = fs.readFileSync(path.join(root, 'css/style.css'), 'utf8');
  for (const needle of ['.live-controls', '.heatmap', '.momentum-live', '.modegrid']) {
    assert.ok(css.includes(needle), 'style.css memuat ' + needle);
  }
});

console.log('\nLive match tests passed: ' + passed + ' tests.');
