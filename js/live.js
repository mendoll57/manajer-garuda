// live.js — V2.1 live match: mode highlight, timeline menit-per-menit,
// statistik live, momentum, rating pemain per laga, heatmap, dan
// editor eksekutor bola mati (set-piece taker).
// Prinsip: matchday tetap diproses SEKALI lewat MG.playNextMatchday
// (jalur yang sama dengan Instant Result), lalu hasilnya diungkap
// bertahap. Jadi hasil live identik dengan instant untuk seed/state sama,
// dan tidak ada risiko matchday terproses dua kali.
(function (root) {
  'use strict';
  var MG = root.MG = root.MG || {};
  var clamp = MG.clamp || function (v, a, b) { return Math.max(a, Math.min(b, v)); };

  MG.MATCH_MODES = {
    instant: { label: 'Instant Result', desc: 'Hasil langsung, tanpa tayangan live.' },
    key: { label: 'Key Highlights', desc: 'Gol, penalti, peluang besar, kartu, cedera, pergantian.' },
    extended: { label: 'Extended Highlights', desc: 'Key highlights + tembakan, penyelamatan, pelanggaran, bola mati.' },
    full: { label: 'Full Match', desc: 'Semua momen + denyut momentum tiap 5 menit.' }
  };

  // ---- Pengaturan pertandingan & eksekutor bola mati -----------------------
  MG.setPieceSkill = function (player, kind) {
    if (!player) return 50;
    var a = player.attributes || {};
    if (kind === 'penalty') return Math.round(clamp((a.finishing || player.rating) * 0.55 + (a.composure || player.rating) * 0.3 + (a.setPieces || player.rating) * 0.15, 1, 99));
    if (kind === 'corner') return Math.round(clamp((a.crossing || player.rating) * 0.6 + (a.setPieces || player.rating) * 0.4, 1, 99));
    return Math.round(clamp((a.setPieces || player.rating) * 0.6 + (a.longShots || player.rating) * 0.2 + (a.technique || player.rating) * 0.2, 1, 99));
  };
  // xG peluang bola mati menurut kualitas eksekutor (dipakai engine).
  MG.setPieceXg = function (kind, skill) {
    skill = clamp(skill == null ? 65 : skill, 1, 99);
    if (kind === 'penalty') return clamp(0.55 + skill / 400, 0.5, 0.85);
    if (kind === 'corner') return clamp(0.12 + skill / 500, 0.08, 0.4);
    if (kind === 'freekick') return clamp(0.14 + skill / 450, 0.08, 0.42);
    return 0.32;
  };
  MG.defaultSetPieceTakers = function (squad) {
    var pool = (squad || []).filter(function (p) { return p.pos !== 'GK'; });
    if (!pool.length) pool = (squad || []).slice();
    function best(kind) {
      var sorted = pool.slice().sort(function (a, b) {
        return MG.setPieceSkill(b, kind) - MG.setPieceSkill(a, kind) || b.rating - a.rating;
      });
      return sorted.length ? sorted[0].id : null;
    }
    return { penalty: best('penalty'), freekick: best('freekick'), corner: best('corner') };
  };
  // Isi default eksekutor bola mati klub user; aman untuk save lama dan
  // pemain yang sudah pindah/dilepas (id tidak valid diganti default).
  MG.ensureSetPieceTakers = function (state) {
    if (!state || !state.clubs || !state.clubs[state.userClubId]) return null;
    var squad = state.clubs[state.userClubId].squad || [];
    var byId = {};
    squad.forEach(function (p) { byId[p.id] = p; });
    var defaults = MG.defaultSetPieceTakers(squad);
    var cur = state.setPieceTakers || {};
    state.setPieceTakers = {
      penalty: byId[cur.penalty] ? cur.penalty : defaults.penalty,
      freekick: byId[cur.freekick] ? cur.freekick : defaults.freekick,
      corner: byId[cur.corner] ? cur.corner : defaults.corner
    };
    return state.setPieceTakers;
  };
  MG.setSetPieceTaker = function (state, kind, playerId) {
    if (['penalty', 'freekick', 'corner'].indexOf(kind) < 0) return { ok: false, msg: 'Jenis bola mati tidak dikenal.' };
    var squad = (state.clubs[state.userClubId] || {}).squad || [];
    var player = squad.find(function (p) { return p.id === playerId; });
    if (!player) return { ok: false, msg: 'Pemain tidak ada di skuat Anda.' };
    if (player.pos === 'GK') return { ok: false, msg: 'Kiper tidak bisa jadi eksekutor bola mati.' };
    MG.ensureSetPieceTakers(state);
    state.setPieceTakers[kind] = playerId;
    return { ok: true, msg: player.name + ' jadi eksekutor ' +
      (kind === 'penalty' ? 'penalti' : kind === 'corner' ? 'sepak pojok' : 'tendangan bebas') +
      ' (skill ' + MG.setPieceSkill(player, kind) + ').' };
  };
  MG.ensureMatchSettings = function (state) {
    if (!state) return state;
    if (!MG.MATCH_MODES[state.matchMode]) state.matchMode = 'key';
    if ([1, 2, 4].indexOf(state.liveSpeed) < 0) state.liveSpeed = 1;
    MG.ensureSetPieceTakers(state);
    return state;
  };

  // ---- Filter event per mode highlight --------------------------------------
  var KEY_TYPES = { goal: 1, penalty: 1, yellow: 1, red: 1, sub: 1, injury: 1, pens: 1 };
  MG.filterLiveEvents = function (events, mode) {
    var list = (events || []).slice().sort(function (a, b) { return a.minute - b.minute; });
    if (mode === 'full' || mode === 'instant') return list;
    if (mode === 'extended') {
      return list.filter(function (e) { return e.type !== 'momentum'; });
    }
    // key: momen penentu saja; peluang hanya yang besar (xG >= 0,45).
    return list.filter(function (e) {
      if (KEY_TYPES[e.type]) return true;
      if (e.type === 'chance' && (e.xg == null || e.xg >= 0.45)) return true;
      return false;
    });
  };

  // Momentum per 5 menit: -100 (tamu dominan) .. +100 (tuan rumah dominan),
  // diturunkan dari xG/gol/kartu di jendela tersebut. Deterministik.
  MG.momentumSeries = function (res) {
    var buckets = [];
    for (var i = 0; i < 18; i++) {
      var from = i * 5 + 1, to = (i + 1) * 5, score = 0;
      (res.events || []).forEach(function (e) {
        if (e.minute < from || e.minute > to) return;
        var w = 0;
        if (e.type === 'goal') w = 55;
        else if (e.type === 'penalty') w = 30;
        else if (e.type === 'chance' || e.type === 'shot') w = 8 + (e.xg || 0.2) * 45;
        else if (e.type === 'red') w = -35;
        else if (e.type === 'yellow') w = -8;
        else if (e.type === 'foul') w = -3;
        score += (e.side === 'H' ? w : -w);
      });
      buckets.push(Math.round(clamp(score, -100, 100)));
    }
    return buckets;
  };

  // Timeline yang diungkap layar live. Tidak memutasi hasil laga.
  MG.buildLiveTimeline = function (res, mode) {
    var items = MG.filterLiveEvents(res.events, mode).map(function (e) { return Object.assign({}, e); });
    items.unshift({ minute: 0, type: 'kickoff', side: null, text: 'Kick-off! Pertandingan dimulai.' });
    items.push({ minute: 45, type: 'halftime', side: null, text: 'Turun minum.' });
    if (mode === 'full') {
      var series = MG.momentumSeries(res);
      series.forEach(function (v, i) {
        var minute = (i + 1) * 5;
        if (minute >= 90) return;
        var who = v > 18 ? 'tuan rumah menekan' : v < -18 ? 'tim tamu menekan' : 'permainan seimbang';
        items.push({ minute: minute, type: 'momentum', side: v > 18 ? 'H' : v < -18 ? 'A' : null,
          text: 'Momentum menit ' + minute + ': ' + who + ' (' + (v > 0 ? '+' : '') + v + ').' });
      });
    }
    items.push({ minute: 90, type: 'fulltime', side: null, text: 'Peluit panjang! Skor akhir ' + res.homeGoals + '-' + res.awayGoals + '.' });
    return items.sort(function (a, b) { return a.minute - b.minute; });
  };

  // Statistik live sampai menit tertentu, dihitung dari event ber-xG.
  MG.liveStatsAt = function (res, minute) {
    var s = { minute: minute, homeGoals: 0, awayGoals: 0, shotsH: 0, shotsA: 0,
      onH: 0, onA: 0, xgH: 0, xgA: 0, foulsH: 0, foulsA: 0,
      yellowH: 0, yellowA: 0, redH: 0, redA: 0, possH: 50 };
    (res.events || []).forEach(function (e) {
      if (e.minute > minute) return;
      var home = e.side === 'H';
      if (e.type === 'goal' || e.type === 'chance' || e.type === 'shot' || e.type === 'penalty') {
        if (home) { s.shotsH++; s.xgH += e.xg || 0; if (e.onTarget || e.type === 'goal') s.onH++; }
        else { s.shotsA++; s.xgA += e.xg || 0; if (e.onTarget || e.type === 'goal') s.onA++; }
        if (e.type === 'goal') { if (home) s.homeGoals++; else s.awayGoals++; }
      } else if (e.type === 'foul') { if (home) s.foulsH++; else s.foulsA++; }
      else if (e.type === 'yellow') { if (home) s.yellowH++; else s.yellowA++; }
      else if (e.type === 'red') { if (home) s.redH++; else s.redA++; }
    });
    // Hasil lama (sebelum V2.1) tidak punya event tembakan lengkap:
    // pakai skor resmi dari daftar pencetak gol sebagai cadangan.
    if (!(res.events || []).some(function (e) { return e.xg != null; })) {
      s.homeGoals = (res.scorers || []).filter(function (g) { return g.side === 'H' && g.minute <= minute; }).length;
      s.awayGoals = (res.scorers || []).filter(function (g) { return g.side === 'A' && g.minute <= minute; }).length;
      var frac = clamp(minute / 90, 0, 1);
      s.shotsH = Math.round((res.stats.shotsH || 0) * frac);
      s.shotsA = Math.round((res.stats.shotsA || 0) * frac);
      s.onH = Math.round((res.stats.onH || 0) * frac);
      s.onA = Math.round((res.stats.onA || 0) * frac);
      s.xgH = (res.stats.xgH || 0) * frac;
      s.xgA = (res.stats.xgA || 0) * frac;
      s.foulsH = Math.round((res.stats.foulsH || 0) * frac);
      s.foulsA = Math.round((res.stats.foulsA || 0) * frac);
    }
    var finalPoss = res.stats && res.stats.possH != null ? res.stats.possH : 50;
    s.possH = Math.round(clamp(50 + (finalPoss - 50) * clamp(minute / 90, 0, 1), 15, 85));
    s.xgH = Math.round(s.xgH * 100) / 100;
    s.xgA = Math.round(s.xgA * 100) / 100;
    return s;
  };

  // ---- Rating pemain per laga ------------------------------------------------
  function hashCode(str) {
    var h = 2166136261;
    str = String(str || '');
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return (h >>> 0) / 4294967296;
  }
  // Rating 4,0-10,0 untuk semua pemain yang tampil, kedua tim.
  // minuteCutoff opsional untuk tampilan live (rating sementara).
  MG.matchRatings = function (res, homeSquad, awaySquad, minuteCutoff) {
    var cutoff = minuteCutoff == null ? 90 : minuteCutoff;
    var byId = {};
    (homeSquad || []).concat(awaySquad || []).forEach(function (p) { byId[p.id] = p; });
    var entries = [];
    [['H', res.homeId, res.homeGoals, res.awayGoals], ['A', res.awayId, res.awayGoals, res.homeGoals]]
      .forEach(function (cfg) {
        var side = cfg[0], clubId = cfg[1], gf = cfg[2], ga = cfg[3];
        var lineup = (res.startLineup && res.startLineup[side]) ||
          ((res.startXi && res.startXi[side]) || []).map(function (id) { return { playerId: id, slot: (byId[id] || {}).pos || 'MF' }; });
        var seen = {};
        var players = lineup.map(function (e) { return { id: e.playerId, slot: e.slot, starter: true }; });
        (res.subs || []).forEach(function (sub) {
          if (sub.side === side && sub.minute <= cutoff) players.push({ id: sub.inId, slot: null, starter: false });
        });
        players.forEach(function (entry) {
          if (seen[entry.id]) return;
          seen[entry.id] = 1;
          var p = byId[entry.id] || { id: entry.id, name: entry.id, pos: entry.slot || 'MF', rating: 65 };
          var slot = entry.slot || p.pos;
          var group = MG.positionGroup ? MG.positionGroup(slot) : 'MF';
          var score = 6.5 + (hashCode(p.id + res.homeId + res.awayId) - 0.5) * 0.5;
          score += gf > ga ? 0.25 : gf < ga ? -0.25 : 0;
          if (ga === 0 && (group === 'GK' || group === 'DF')) score += group === 'GK' ? 0.7 : 0.45;
          if (group === 'GK') score += clamp((res.stats[side === 'H' ? 'onA' : 'onH'] || 0) * 0.06 - ga * 0.35, -1, 0.8);
          if (!entry.starter) score -= 0.15;
          (res.scorers || []).forEach(function (g) { if (g.playerId === p.id && g.minute <= cutoff) score += 1.1; });
          (res.assists || []).forEach(function (g) { if (g.playerId === p.id && g.minute <= cutoff) score += 0.7; });
          (res.cards || []).forEach(function (c) {
            if (c.playerId === p.id && c.minute <= cutoff) score -= c.red ? 1.3 : 0.4;
          });
          (res.injuries || []).forEach(function (c) {
            if (c.playerId === p.id && c.minute <= cutoff) score -= 0.2;
          });
          (res.events || []).forEach(function (e) {
            if (e.playerId === p.id && e.minute <= cutoff && (e.type === 'chance' || e.type === 'shot')) {
              score += e.onTarget ? 0.12 : 0.04;
            }
            if (e.type === 'penalty' && e.playerId === p.id && e.minute <= cutoff) score -= 0.8;
          });
          entries.push({
            playerId: p.id, name: p.name, pos: p.pos, slot: slot, side: side, clubId: clubId,
            starter: entry.starter,
            goals: (res.scorers || []).filter(function (g) { return g.playerId === p.id && g.minute <= cutoff; }).length,
            assists: (res.assists || []).filter(function (g) { return g.playerId === p.id && g.minute <= cutoff; }).length,
            rating: Math.round(clamp(score, 4, 10) * 10) / 10
          });
        });
      });
    entries.sort(function (a, b) { return b.rating - a.rating || b.goals - a.goals || a.name.localeCompare(b.name); });
    if (entries.length) entries[0].motm = true;
    return entries;
  };

  // ---- Heatmap ----------------------------------------------------------------
  // Grid 4 baris (menyerang di atas) x 5 kolom, nilai 0-100.
  var SLOT_COORDS = {
    GK: [2, 3.7], LB: [0.4, 3], LWB: [0.4, 2.6], LCB: [1.4, 3.2], CB: [2, 3.2], RCB: [2.6, 3.2], RB: [3.6, 3], RWB: [3.6, 2.6],
    DMF: [2, 2.3], CMF: [2, 1.9], AMF: [2, 1.3], LMF: [0.5, 1.8], RMF: [3.5, 1.8],
    LWF: [0.5, 0.7], RWF: [3.5, 0.7], SS: [2, 0.8], ST: [2, 0.4], CF: [2, 0.4],
    DF: [2, 3.1], MF: [2, 1.9], FW: [2, 0.6], LW: [0.5, 0.7], RW: [3.5, 0.7]
  };
  function emptyGrid() {
    return [0, 1, 2, 3].map(function () { return [0, 0, 0, 0, 0]; });
  }
  function addBlob(grid, cx, cy, strength, spread) {
    for (var r = 0; r < 4; r++) {
      for (var c = 0; c < 5; c++) {
        var d2 = Math.pow(c - cx, 2) + Math.pow(r - cy, 2);
        grid[r][c] += strength * Math.exp(-d2 / (spread || 1.4));
      }
    }
  }
  function normalizeGrid(grid) {
    var max = 0;
    grid.forEach(function (row) { row.forEach(function (v) { if (v > max) max = v; }); });
    if (!max) return grid;
    return grid.map(function (row) {
      return row.map(function (v) { return Math.round(clamp(v / max * 100, 0, 100)); });
    });
  }
  MG.playerHeatmap = function (player, slot, res, side) {
    var grid = emptyGrid();
    var coord = SLOT_COORDS[slot] || SLOT_COORDS[player && player.pos] || [2, 2];
    var jitter = (hashCode(player && player.id) - 0.5) * 0.5;
    addBlob(grid, coord[0] + jitter, coord[1], 100, 1.15);
    // Sentuhan menyerang: gol/peluang pemain ini menarik panas ke kotak lawan.
    (res && res.events || []).forEach(function (e) {
      if (player && e.playerId === player.id && (e.type === 'goal' || e.type === 'chance' || e.type === 'shot')) {
        addBlob(grid, 2 + jitter, 0.4, e.type === 'goal' ? 70 : 35, 0.9);
      }
    });
    var normalized = normalizeGrid(grid);
    return { grid: normalized, summary: heatSummary(normalized, player ? player.name : 'Pemain') };
  };
  MG.teamHeatmap = function (res, side, squad) {
    var grid = emptyGrid();
    var byId = {};
    (squad || []).forEach(function (p) { byId[p.id] = p; });
    var lineup = (res.startLineup && res.startLineup[side]) ||
      ((res.startXi && res.startXi[side]) || []).map(function (id) { return { playerId: id, slot: (byId[id] || {}).pos || 'MF' }; });
    lineup.forEach(function (entry) {
      var coord = SLOT_COORDS[entry.slot] || [2, 2];
      addBlob(grid, coord[0], coord[1], 60, 1.5);
    });
    // Dominasi wilayah mengikuti momentum + lokasi peluang.
    var series = MG.momentumSeries(res);
    var avgMomentum = series.reduce(function (s, v) { return s + v; }, 0) / Math.max(series.length, 1);
    var attacking = side === 'H' ? avgMomentum : -avgMomentum;
    addBlob(grid, 2, attacking > 10 ? 0.8 : attacking < -10 ? 2.6 : 1.7, 55, 2.2);
    (res.events || []).forEach(function (e) {
      if (e.side !== side) return;
      if (e.type === 'goal') addBlob(grid, 2, 0.3, 65, 1);
      else if (e.type === 'chance' || e.type === 'shot') addBlob(grid, 2, 0.7, 25, 1.1);
      else if (e.type === 'foul' || e.type === 'yellow') addBlob(grid, 2, 2.2, 12, 1.2);
    });
    var normalized = normalizeGrid(grid);
    return { grid: normalized, summary: heatSummary(normalized, side === 'H' ? 'Tuan rumah' : 'Tim tamu') };
  };
  function heatSummary(grid, label) {
    var best = { r: 0, c: 2, v: -1 };
    grid.forEach(function (row, r) {
      row.forEach(function (v, c) { if (v > best.v) best = { r: r, c: c, v: v }; });
    });
    var zoneY = ['kotak penalti lawan', 'sepertiga akhir', 'tengah lapangan', 'area pertahanan sendiri'][best.r];
    var zoneX = best.c <= 1 ? 'sisi kiri' : best.c >= 3 ? 'sisi kanan' : 'tengah';
    return label + ' paling aktif di ' + zoneY + ' ' + zoneX + ' (intensitas ' + best.v + '/100).';
  }

  if (typeof module !== 'undefined' && module.exports) module.exports = MG;
})(typeof window !== 'undefined' ? window : globalThis);
