// feedback.js — V2.5.5 (Fase G, penutup 2.5): logika murni drag-and-drop /
// tap-to-swap pitch taktik + keputusan suara & getaran (haptic).
// Logika di sini sengaja bebas DOM agar bisa dites di Node (tests/v255.js);
// ui.js yang menangani pointer events, WebAudio, dan navigator.vibrate.
//
// Aturan swap:
// - Dua pemain Starting XI bisa ditukar posisinya (lineupOverride dua slot).
// - Pemain bangku cadangan bisa dibawa masuk ke satu slot XI.
// - Kiper tetap kiper: slot GK hanya untuk pemain berposisi GK, dan pemain
//   GK tidak bisa dipindah ke slot outfield lewat drag/tap (dropdown manual
//   lama tetap ada untuk yang nekat, dengan penalti rating efektif).
// - Pemain cedera/skorsing tidak bisa masuk XI.
(function (root) {
  'use strict';
  var MG = root.MG = root.MG || {};

  // ---- Pengaturan suara & getaran (tersimpan di state, ikut save) ----
  MG.FEEDBACK_DEFAULTS = { sound: true, vibration: true };
  MG.ensureFeedbackSettings = function (state) {
    if (!state) return Object.assign({}, MG.FEEDBACK_DEFAULTS);
    if (!state.settings || typeof state.settings !== 'object') state.settings = {};
    if (typeof state.settings.sound !== 'boolean') state.settings.sound = MG.FEEDBACK_DEFAULTS.sound;
    if (typeof state.settings.vibration !== 'boolean') state.settings.vibration = MG.FEEDBACK_DEFAULTS.vibration;
    return state.settings;
  };
  MG.setFeedbackSetting = function (state, key, value) {
    if (['sound', 'vibration'].indexOf(key) < 0) return { ok: false, msg: 'Pengaturan tidak dikenal.' };
    var settings = MG.ensureFeedbackSettings(state);
    settings[key] = !!value;
    return { ok: true, settings: settings,
      msg: (key === 'sound' ? 'Suara' : 'Getaran') + (settings[key] ? ' dinyalakan.' : ' dimatikan (mute).') };
  };

  // Keputusan cue untuk satu kejadian. Menghormati toggle user dan
  // prefers-reduced-motion (getaran ikut dimatikan, animasi di CSS).
  // kind: 'goal-user' | 'goal-opp' | 'fulltime' | 'click' | 'swap'
  MG.feedbackCue = function (kind, settings, opts) {
    var s = Object.assign({}, MG.FEEDBACK_DEFAULTS, settings || {});
    var reduced = !!(opts && opts.reducedMotion);
    var cue = { sound: null, vibrate: null };
    if (kind === 'goal-user') { cue.sound = 'goal'; cue.vibrate = [90, 60, 140]; }
    else if (kind === 'goal-opp') { cue.sound = 'concede'; }
    else if (kind === 'fulltime') { cue.sound = 'whistle'; cue.vibrate = [160]; }
    else if (kind === 'swap') { cue.sound = 'click'; cue.vibrate = [25]; }
    else if (kind === 'click') { cue.sound = 'click'; }
    if (!s.sound) cue.sound = null;
    if (!s.vibration || reduced) cue.vibrate = null;
    return cue;
  };

  // ---- Swap posisi pitch taktik ----
  function currentPicked(state) {
    var squad = state.clubs[state.userClubId].squad;
    return MG.applyLineupOverride(state, MG.pickXI(squad, state.tactics.formation), state.tactics.formation);
  }
  MG.currentLineup = currentPicked;

  function gkRuleError(player, slot) {
    if (slot === 'GK' && player.pos !== 'GK')
      return player.name + ' bukan kiper, slot GK hanya untuk pemain berposisi GK.';
    if (slot !== 'GK' && player.pos === 'GK')
      return player.name + ' adalah kiper dan tidak bisa dipindah ke posisi ' + slot + ' lewat seret/ketuk.';
    return null;
  }

  // Tukar dua slot Starting XI. Indeks mengikuti MG.FORMATIONS[formation].
  MG.swapLineupSlots = function (state, fromIdx, toIdx) {
    var slots = MG.FORMATIONS[state.tactics.formation];
    var a = Number(fromIdx), b = Number(toIdx);
    if (!slots || !(a >= 0 && a < slots.length) || !(b >= 0 && b < slots.length))
      return { ok: false, msg: 'Posisi tujuan tidak valid.' };
    if (a === b) return { ok: false, msg: 'Pemain sudah di posisi itu.' };
    var picked = currentPicked(state);
    var pa = picked.xi[a] && picked.xi[a].player;
    var pb = picked.xi[b] && picked.xi[b].player;
    if (!pa || !pb) return { ok: false, msg: 'Starting XI belum lengkap.' };
    var err = gkRuleError(pa, slots[b]) || gkRuleError(pb, slots[a]);
    if (err) return { ok: false, msg: err };
    if (!state.lineupOverride) state.lineupOverride = {};
    state.lineupOverride[a] = pb.id;
    state.lineupOverride[b] = pa.id;
    return { ok: true, msg: pa.name + ' (' + slots[a] + ') ditukar dengan ' + pb.name + ' (' + slots[b] + ').' };
  };

  // Bawa pemain bangku cadangan masuk ke slot XI (penghuni lama ke bangku).
  MG.bringFromBench = function (state, playerId, toIdx) {
    var slots = MG.FORMATIONS[state.tactics.formation];
    var b = Number(toIdx);
    if (!slots || !(b >= 0 && b < slots.length)) return { ok: false, msg: 'Posisi tujuan tidak valid.' };
    var squad = state.clubs[state.userClubId].squad;
    var player = squad.find(function (p) { return p.id === playerId; });
    if (!player) return { ok: false, msg: 'Pemain tidak ada di skuat Anda.' };
    if (player.injury > 0) return { ok: false, msg: player.name + ' sedang cedera dan tidak bisa masuk XI.' };
    if (player.suspension > 0) return { ok: false, msg: player.name + ' sedang terkena skorsing dan tidak bisa masuk XI.' };
    var picked = currentPicked(state);
    var existing = picked.xi.findIndex(function (e) { return e.player.id === playerId; });
    if (existing >= 0) return MG.swapLineupSlots(state, existing, b);
    var err = gkRuleError(player, slots[b]);
    if (err) return { ok: false, msg: err };
    var replaced = picked.xi[b] && picked.xi[b].player;
    if (!state.lineupOverride) state.lineupOverride = {};
    state.lineupOverride[b] = player.id;
    return { ok: true, msg: player.name + ' masuk Starting XI di posisi ' + slots[b] +
      (replaced ? ', ' + replaced.name + ' ke bangku cadangan.' : '.') };
  };
})(typeof window !== 'undefined' ? window : globalThis);
