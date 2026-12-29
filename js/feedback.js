// feedback.js — logika murni susunan taktik (V2.9.2: dropdown pemain
// sesuai posisi + posisi slot formasi bisa diubah, tanpa drag-and-drop)
// + keputusan suara & getaran (haptic, V2.5.5).
// Logika di sini sengaja bebas DOM agar bisa dites di Node (tests/v255.js);
// ui.js yang menangani pointer events, WebAudio, dan navigator.vibrate.
//
// Aturan susunan (V2.9.2, permintaan user: tidak ada drag-and-drop):
// - Pemain dipilih lewat dropdown per posisi, hanya pemain yang memang
//   bermain di posisi itu (utama/sekunder) yang muncul.
// - Posisi tiap slot formasi bisa diubah (mis. RW->SS, DMF->CMF) lewat
//   dropdown pilihan area yang masuk akal; slot GK terkunci.
// - Kiper tetap kiper dan pemain cedera/skorsing tidak bisa masuk XI.
// - Darurat: bila tidak ada pemain cocok yang fit, dropdown menampilkan
//   opsi darurat terpisah agar tidak soft-lock.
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
  function currentPicked(state, scheme) {
    var squad = state.clubs[state.userClubId].squad;
    var override = scheme && MG.schemeLineup
      ? MG.schemeLineup(state, scheme) : state.lineupOverride;
    return MG.applyLineupOverride(state,
      MG.pickXI(squad, state.tactics.formation, state.tactics.slotPositions),
      state.tactics.formation, override);
  }
  MG.currentLineup = currentPicked;

  function gkRuleError(player, slot) {
    if (slot === 'GK' && player.pos !== 'GK')
      return player.name + ' bukan kiper, slot GK hanya untuk pemain berposisi GK.';
    if (slot !== 'GK' && player.pos === 'GK')
      return player.name + ' adalah kiper dan tidak bisa dipindah ke posisi ' + slot + '.';
    return null;
  }

  // Tukar dua slot Starting XI. Indeks mengikuti MG.FORMATIONS[formation].
  MG.swapLineupSlots = function (state, fromIdx, toIdx) {
    var slots = MG.formationSlotsForState(state);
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
    if (!MG.playerFitsSlot(pa, slots[b]) || !MG.playerFitsSlot(pb, slots[a]))
      return { ok: false, msg: 'Pemain hanya bisa bermain di posisi yang memang posisinya.' };
    if (!state.lineupOverride) state.lineupOverride = {};
    state.lineupOverride[a] = pb.id;
    state.lineupOverride[b] = pa.id;
    return { ok: true, msg: pa.name + ' (' + slots[a] + ') ditukar dengan ' + pb.name + ' (' + slots[b] + ').' };
  };

  // Bawa pemain bangku cadangan masuk ke slot XI (penghuni lama ke bangku).
  MG.bringFromBench = function (state, playerId, toIdx) {
    var slots = MG.formationSlotsForState(state);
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
    if (!MG.playerFitsSlot(player, slots[b]) &&
        MG.playersForSlot(squad, slots[b]).length)
      return { ok: false, msg: player.name + ' (' + player.pos + ') tidak bermain di posisi ' + slots[b] + '.' };
    var replaced = picked.xi[b] && picked.xi[b].player;
    if (!state.lineupOverride) state.lineupOverride = {};
    state.lineupOverride[b] = player.id;
    return { ok: true, msg: player.name + ' masuk Starting XI di posisi ' + slots[b] +
      (replaced ? ', ' + replaced.name + ' ke bangku cadangan.' : '.') };
  };
  // V2.9.2: ubah posisi satu slot formasi (tersimpan per formasi di save).
  // GK terkunci; pilihan harus dari area slot asal. Override pemain yang
  // tidak lagi cocok dengan posisi baru dibersihkan (XI otomatis memilih
  // pemain yang cocok), jadi tidak ada pemain nyasar di posisi asing.
  MG.setSlotPosition = function (state, idx, pos) {
    var formation = state.tactics.formation;
    var base = MG.FORMATIONS[formation];
    var i = Number(idx);
    if (!base || !(i >= 0 && i < base.length)) return { ok: false, msg: 'Slot tidak valid.' };
    if (base[i] === 'GK') return { ok: false, msg: 'Posisi kiper tidak bisa diubah.' };
    if (MG.slotPositionOptions(base[i]).indexOf(pos) < 0)
      return { ok: false, msg: 'Posisi ' + pos + ' tidak masuk akal untuk slot ' + base[i] + '.' };
    var store = MG.ensureSlotPositions(state);
    var current = MG.effectiveFormationSlots(formation, store);
    current[i] = pos;
    store[formation] = current;
    var squad = state.clubs[state.userClubId].squad;
    // Bersihkan override yang tidak cocok di SEMUA skema Tim A/B/C.
    var maps = [state.lineupOverride];
    if (MG.schemeLineup) ['A', 'B', 'C'].forEach(function (k) {
      maps.push(MG.schemeLineup(state, k));
    });
    maps.forEach(function (map) {
      if (!map || !map[i]) return;
      var p = squad.find(function (x) { return x.id === map[i]; });
      if (!p || !MG.playerFitsSlot(p, pos)) delete map[i];
    });
    return { ok: true, msg: 'Slot ' + base[i] + ' diubah jadi ' + pos + '.' };
  };

  // V2.9.2: pilih pemain satu slot lewat dropdown. Hanya pemain yang
  // cocok posisinya; darurat (tidak ada yang cocok & fit) boleh pemain
  // lain segroup kiper/outfield agar tidak soft-lock. Pemain yang sedang
  // di slot lain ditukar hanya bila keduanya cocok di slot barunya.
  MG.setLineupPlayer = function (state, idx, playerId, scheme) {
    var slots = MG.formationSlotsForState(state);
    var i = Number(idx);
    if (!(i >= 0 && i < slots.length)) return { ok: false, msg: 'Slot tidak valid.' };
    var squad = state.clubs[state.userClubId].squad;
    var player = squad.find(function (p) { return p.id === playerId; });
    if (!player) return { ok: false, msg: 'Pemain tidak ada di skuat Anda.' };
    if (player.injury > 0) return { ok: false, msg: player.name + ' sedang cedera.' };
    if (player.suspension > 0) return { ok: false, msg: player.name + ' sedang terkena skorsing.' };
    var err = gkRuleError(player, slots[i]);
    if (err) return { ok: false, msg: err };
    var fits = MG.playersForSlot(squad, slots[i]);
    if (!MG.playerFitsSlot(player, slots[i]) && fits.length)
      return { ok: false, msg: player.name + ' (' + player.pos + ') tidak bermain di posisi ' + slots[i] + '.' };
    var picked = currentPicked(state, scheme);
    var existing = picked.xi.findIndex(function (e) { return e.player.id === playerId; });
    if (existing === i) return { ok: true, msg: player.name + ' tetap di posisi ' + slots[i] + '.' };
    // V2.9.5: override ditulis ke skema yang sedang diedit (A/B/C).
    var override = scheme && MG.schemeLineup
      ? MG.schemeLineup(state, scheme)
      : (state.lineupOverride = state.lineupOverride || {});
    if (existing >= 0) {
      var other = picked.xi[i].player;
      if (!MG.playerFitsSlot(other, slots[existing]) &&
          MG.playersForSlot(squad, slots[existing]).length)
        return { ok: false, msg: other.name + ' tidak bermain di posisi ' + slots[existing] +
          ', jadi tidak bisa ditukar ke sana.' };
      override[existing] = other.id;
    }
    override[i] = player.id;
    return { ok: true, msg: player.name + ' dipilih di posisi ' + slots[i] +
      (scheme ? ' (Tim ' + scheme + ')' : '') + '.' };
  };

  // V2.9.6 swipe card pitch: geser kiri/kanan siklus ke pemain fit
  // berikutnya/sebelumnya untuk slot itu (aturan posisi V2.9.2 tetap,
  // GK hanya GK). Kandidat yang sedang di slot lain yang tidak bisa
  // ditukar dilewati. Darurat: tidak ada yang fit -> siklus segroup.
  MG.cycleLineupPlayer = function (state, idx, dir, scheme) {
    var slots = MG.formationSlotsForState(state);
    var i = Number(idx);
    if (!(i >= 0 && i < slots.length)) return { ok: false, msg: 'Slot tidak valid.' };
    var squad = state.clubs[state.userClubId].squad;
    var picked = currentPicked(state, scheme);
    var current = picked.xi[i] && picked.xi[i].player;
    var candidates = MG.playersForSlot(squad, slots[i]);
    if (!candidates.length) {
      candidates = squad.filter(function (pl) {
        return pl.injury <= 0 && pl.suspension <= 0 &&
          (slots[i] === 'GK') === (pl.pos === 'GK');
      }).sort(function (a, b) { return b.rating - a.rating; });
    }
    if (candidates.length < 2)
      return { ok: false, msg: 'Tidak ada pemain ' + slots[i] + ' lain yang fit untuk diganti.' };
    var at = candidates.findIndex(function (pl) {
      return current && pl.id === current.id;
    });
    var step = dir < 0 ? -1 : 1;
    for (var n = 1; n <= candidates.length; n++) {
      var next = candidates[((at + step * n) % candidates.length +
        candidates.length) % candidates.length];
      if (current && next.id === current.id) continue;
      var res = MG.setLineupPlayer(state, i, next.id, scheme);
      if (res.ok) return res;
    }
    return { ok: false, msg: 'Pemain ' + slots[i] + ' lain tidak bisa ditukar ke slot ini.' };
  };
})(typeof window !== 'undefined' ? window : globalThis);
