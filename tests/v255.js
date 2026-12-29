'use strict';
// Tes V2.5.5 (Fase G, penutup 2.5), disesuaikan V2.9.2: susunan taktik
// lewat dropdown sesuai posisi tanpa drag-and-drop (logika swap hanya
// antar posisi yang cocok, aturan kiper, bangku cadangan), toggle suara &
// getaran tersimpan + keputusan cue (mute, reduced-motion), migrasi save
// lama, simulasi semusim tanpa regresi, guard file/cache/SW/UI/font.
// Jalankan: node tests/v255.js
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
require('../js/academy.js');
require('../js/transfer.js');
require('../js/national.js');
require('../js/media.js');
require('../js/storage.js');
require('../js/feedback.js');

const MG = globalThis.MG;
const root = path.join(__dirname, '..');
let passed = 0;
function test(name, fn) { fn(); passed++; console.log('ok -', name); }
function career(seed, opts) {
  return MG.newCareer(Object.assign({ manager: 'Bos', difficulty: 'normal',
    gameMode: 'normal', clubId: 'persija', seed: seed || 255 }, opts || {}));
}
function slotOf(state, group) {
  const slots = MG.FORMATIONS[state.tactics.formation];
  return slots.findIndex((s) => MG.positionGroup(s) === group);
}

test('swap dua slot XI yang cocok: pemain bertukar, yang tak cocok ditolak', () => {
  const state = career(2551);
  const before = MG.currentLineup(state).xi.map((e) => e.player.id);
  const slots = MG.FORMATIONS[state.tactics.formation];
  const a = slots.indexOf('DMF'), b = slots.indexOf('CMF');
  const res = MG.swapLineupSlots(state, a, b);
  assert.ok(res.ok, res.msg);
  const after = MG.currentLineup(state).xi.map((e) => e.player.id);
  assert.equal(after[a], before[b], 'slot DMF kini diisi pemain CMF lama');
  assert.equal(after[b], before[a], 'slot CMF kini diisi pemain DMF lama');
  // V2.9.2: bek tidak bisa ditukar ke slot penyerang.
  assert.equal(MG.swapLineupSlots(state, slotOf(state, 'DF'), slotOf(state, 'FW')).ok, false);
  assert.equal(new Set(after).size, 11, 'tidak ada pemain dobel di XI');
  // Tukar balik mengembalikan susunan awal.
  assert.ok(MG.swapLineupSlots(state, a, b).ok);
  assert.deepEqual(MG.currentLineup(state).xi.map((e) => e.player.id), before);
});

test('aturan kiper: GK tidak bisa ke outfield, outfield tidak bisa ke slot GK', () => {
  const state = career(2552);
  const gk = slotOf(state, 'GK'), fw = slotOf(state, 'FW');
  const res = MG.swapLineupSlots(state, gk, fw);
  assert.equal(res.ok, false, 'swap GK<->FW ditolak');
  assert.match(res.msg, /kiper/i);
  const xiBefore = MG.currentLineup(state).xi.map((e) => e.player.id);
  const benchOutfield = MG.currentLineup(state).bench.find((p) => p.pos !== 'GK');
  const res2 = MG.bringFromBench(state, benchOutfield.id, gk);
  assert.equal(res2.ok, false, 'pemain outfield cadangan tidak bisa masuk slot GK');
  assert.deepEqual(MG.currentLineup(state).xi.map((e) => e.player.id), xiBefore,
    'XI tidak berubah setelah penolakan');
  // Kiper cadangan boleh masuk slot GK.
  const benchGk = state.clubs[state.userClubId].squad.find((p) =>
    p.pos === 'GK' && p.injury <= 0 && p.suspension <= 0 &&
    !xiBefore.includes(p.id));
  if (benchGk) {
    const res3 = MG.bringFromBench(state, benchGk.id, gk);
    assert.ok(res3.ok, res3.msg);
    assert.equal(MG.currentLineup(state).xi[gk].player.id, benchGk.id);
  }
});

test('bangku cadangan masuk XI: penghuni lama keluar, tanpa dobel', () => {
  const state = career(2553);
  const picked = MG.currentLineup(state);
  const target = slotOf(state, 'MF');
  const targetSlot = MG.formationSlotsForState(state)[target];
  const benchPlayer = picked.bench.find((p) => MG.playerFitsSlot(p, targetSlot));
  assert.ok(benchPlayer, 'ada pemain cadangan yang cocok posisi target');
  const replacedId = picked.xi[target].player.id;
  const res = MG.bringFromBench(state, benchPlayer.id, target);
  assert.ok(res.ok, res.msg);
  const after = MG.currentLineup(state);
  assert.equal(after.xi[target].player.id, benchPlayer.id, 'pemain cadangan kini starter');
  assert.ok(!after.xi.some((e) => e.player.id === replacedId), 'penghuni lama keluar XI');
  assert.ok(after.bench.some((p) => p.id === replacedId), 'penghuni lama ada di bangku');
  assert.equal(new Set(after.xi.map((e) => e.player.id)).size, 11);
  // Pemain cedera tidak bisa dibawa masuk.
  const injured = after.bench.find((p) => MG.playerFitsSlot(p, targetSlot)) || benchPlayer;
  injured.injury = 3;
  const res2 = MG.bringFromBench(state, injured.id, target);
  assert.equal(res2.ok, false, 'pemain cedera ditolak masuk XI');
  assert.match(res2.msg, /cedera/i);
});

test('indeks tidak valid dan slot sama ditolak dengan pesan jelas', () => {
  const state = career(2554);
  assert.equal(MG.swapLineupSlots(state, 0, 0).ok, false);
  assert.equal(MG.swapLineupSlots(state, -1, 3).ok, false);
  assert.equal(MG.swapLineupSlots(state, 0, 99).ok, false);
  assert.equal(MG.bringFromBench(state, 'tidak-ada', 3).ok, false);
  assert.equal(MG.bringFromBench(state, 'tidak-ada', 99).ok, false);
});

test('toggle suara/getaran tersimpan di state dan selamat dari save/load', () => {
  const state = career(2555);
  assert.deepEqual(MG.ensureFeedbackSettings(state), { sound: true, vibration: true },
    'default suara+getaran menyala');
  assert.ok(MG.setFeedbackSetting(state, 'sound', false).ok);
  assert.ok(MG.setFeedbackSetting(state, 'vibration', false).ok);
  assert.equal(MG.setFeedbackSetting(state, 'volume', true).ok, false, 'kunci asing ditolak');
  const raw = JSON.stringify(MG.compactStateForSave ? MG.compactStateForSave(state) : state);
  const loaded = MG.migrateSaveData(JSON.parse(raw));
  assert.deepEqual(loaded.settings, { sound: false, vibration: false },
    'pengaturan mute bertahan setelah save/load + migrasi');
});

test('cue: gol user berbunyi+bergetar, mute dan reduced-motion dihormati', () => {
  const on = { sound: true, vibration: true };
  const goal = MG.feedbackCue('goal-user', on, {});
  assert.equal(goal.sound, 'goal');
  assert.ok(Array.isArray(goal.vibrate) && goal.vibrate.length >= 2, 'getaran gol berpola');
  assert.equal(MG.feedbackCue('fulltime', on, {}).sound, 'whistle');
  assert.ok(MG.feedbackCue('fulltime', on, {}).vibrate, 'peluit akhir bergetar');
  assert.equal(MG.feedbackCue('goal-opp', on, {}).vibrate, null, 'kebobolan tidak bergetar');
  const muted = MG.feedbackCue('goal-user', { sound: false, vibration: true }, {});
  assert.equal(muted.sound, null, 'mute mematikan bunyi');
  assert.ok(muted.vibrate, 'getaran tetap jalan saat suara mute');
  const noVib = MG.feedbackCue('goal-user', { sound: true, vibration: false }, {});
  assert.equal(noVib.vibrate, null, 'toggle getaran mati dihormati');
  assert.equal(noVib.sound, 'goal');
  const reduced = MG.feedbackCue('goal-user', on, { reducedMotion: true });
  assert.equal(reduced.vibrate, null, 'prefers-reduced-motion mematikan getaran');
  assert.equal(reduced.sound, 'goal', 'suara tetap boleh saat reduced-motion');
});

test('migrasi save lama tanpa settings: default terisi, karier utuh', () => {
  const state = career(2556);
  const squadBefore = state.clubs[state.userClubId].squad.length;
  const old = JSON.parse(JSON.stringify(state));
  delete old.settings;
  const loaded = MG.migrateSaveData(old);
  assert.deepEqual(loaded.settings, { sound: true, vibration: true });
  assert.equal(loaded.clubs[loaded.userClubId].squad.length, squadBefore, 'skuad tidak hilang');
});

test('simulasi semusim setelah swap manual: tidak ada regresi', () => {
  const state = career(2557);
  assert.ok(MG.swapLineupSlots(state, MG.FORMATIONS[state.tactics.formation].indexOf('DMF'), MG.FORMATIONS[state.tactics.formation].indexOf('CMF')).ok);
  let guard = 0;
  while (!state.seasonOver && guard++ < 80) MG.playNextMatchday(state);
  assert.ok(state.seasonOver, 'musim selesai');
  const table = MG.leagueTable ? MG.leagueTable(state) : null;
  if (table) assert.ok(table.length >= 10, 'klasemen terbentuk');
  assert.ok(Number.isFinite(state.balance), 'saldo tetap angka valid');
});

test('guard file fase G: script, cache-bust, SW, UI dropdown taktik/suara/font', () => {
  const index = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const sw = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
  const ui = fs.readFileSync(path.join(root, 'js/ui.js'), 'utf8');
  const css = fs.readFileSync(path.join(root, 'css/style.css'), 'utf8');
  const validate = fs.readFileSync(path.join(root, '.github/workflows/validate.yml'), 'utf8');
  assert.match(index, /js\/feedback\.js\?v=20261229-43/, 'feedback.js dimuat cache-bust 23');
  assert.ok(index.indexOf('js/feedback.js') < index.indexOf('js/ui.js'),
    'feedback.js dimuat sebelum ui.js');
  assert.match(sw, /manajer-garuda-v3-40/, 'SW v3-20');
  assert.match(sw, /js\/feedback\.js/, 'feedback.js masuk precache SW');
  assert.match(validate, /tests\/ci-run\.js/, 'validate menjalankan v255');
  assert.ok(!ui.includes('data-drag-slot'), 'V2.9.2: tidak ada drag slot di pitch');
  assert.ok(!ui.includes('data-drag-bench'), 'V2.9.2: chip cadangan tidak bisa diseret');
  assert.ok(!ui.includes('pitch-tap'), 'V2.9.2: tidak ada tap-to-swap');
  assert.match(ui, /data-act="pitch-slot"/, 'klik card pitch ganti pemain (V2.9.6, dropdown bawah dihapus)');
  assert.match(ui, /data-slot-pos/, 'dropdown ubah posisi slot ada');
  assert.match(ui, /AudioContext/, 'suara prosedural WebAudio');
  assert.match(ui, /navigator\.vibrate/, 'getaran navigator.vibrate');
  assert.match(ui, /toggle-sound/, 'toggle mute suara ada');
  assert.match(ui, /toggle-vibration/, 'toggle getaran ada');
  assert.match(css, /\.pitch-card/, 'kartu pitch statis terdefinisi');
  assert.match(css, /\.heatmap-pitch/, 'heatmap visual terdefinisi');
  const small = css.match(/font-size:\s*(\d+(?:\.\d+)?)px/g) || [];
  assert.ok(small.every((m) => parseFloat(m.replace(/[^\d.]/g, ''))  >= 10),
    'tidak ada font <10px di CSS (aturan V2.6.3)');
});

console.log(`\nV2.5.5: ${passed} tes lulus.`);
