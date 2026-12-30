// state.js — state karier, kalender musim, ekonomi, staff, transfer, dewan, akhir musim.
(function (root) {
  'use strict';
  var MG = root.MG = root.MG || {};
  var clamp = MG.clamp;

  MG.DIFFICULTY = {
    mudah: { label: 'Mudah', money: 1.5, aiBonus: -1.2, boardPatience: 1.4 },
    normal: { label: 'Normal', money: 1, aiBonus: 0, boardPatience: 1 },
    sulit: { label: 'Sulit', money: 0.65, aiBonus: 2.6, boardPatience: 0.7 }
  };

  // ---- V3.9 krisis keuangan bertahap ------------------------------------
  // Saldo minus mode Normal/Story ada akibatnya, diskalakan terhadap
  // gaji bulanan (bukan angka absolut): L1 peringatan + embargo
  // transfer masuk berbayar, L2 ultimatum dewan + kepercayaan/moral
  // turun + pemain bergaji terbesar didaftarkan jual, L3 deadline
  // ultimatum lewat / utang ekstrem = dipecat. Sandbox bebas.
  MG.financeCrisisOf = function (state) {
    if (!state.financeCrisis)
      state.financeCrisis = { level:0, months:0, deadlineMd:null, ratio:0 };
    return state.financeCrisis;
  };
  MG.financeEmbargo = function (state) {
    return state.gameMode !== 'sandbox' &&
      MG.financeCrisisOf(state).level >= 1;
  };
  MG.financeCrisisTick = function (state, phase) {
    var fc = MG.financeCrisisOf(state);
    if (state.gameMode === 'sandbox' || state.sacked) {
      fc.level = 0; fc.months = 0; fc.deadlineMd = null; fc.ratio = 0;
      return fc;
    }
    var wages = Math.max(1, MG.monthlyWageBill(state, state.userClubId));
    var ratio = state.balance < 0 ? -state.balance / wages : 0;
    fc.ratio = Math.round(ratio * 100) / 100;
    if (ratio <= 0) {
      if (fc.level > 0) MG.addNews(state, { cat:'dewan', importance:'penting',
        title:'Krisis keuangan berakhir',
        body:'Saldo klub kembali positif. Embargo transfer dicabut dan ' +
          'ultimatum dewan dibatalkan.' });
      fc.level = 0; fc.months = 0; fc.deadlineMd = null;
      return fc;
    }
    if (phase === 'bulanan') fc.months++;
    var level = ratio >= 3 || fc.months >= 2 ? 2 : 1;
    var escalated = level > fc.level;
    fc.level = level;
    if (level === 1) {
      if (escalated) MG.addNews(state, { cat:'dewan', importance:'penting',
        title:'Peringatan dewan: saldo klub minus',
        body:'Saldo ' + MG.fmtRp(state.balance) + ' (utang ' +
          ratio.toFixed(1) + 'x gaji bulanan). Embargo transfer berlaku: ' +
          'tidak bisa membeli/meminjam pemain berbayar sampai saldo ' +
          'positif. Jual pemain atau naikkan pemasukan.' });
      MG.applyConfidence(state, -2, 'Saldo klub minus (embargo transfer)');
    } else {
      var hit = -Math.min(8, 3 + ratio);
      MG.applyConfidence(state, hit, 'Krisis keuangan: utang ' +
        ratio.toFixed(1) + 'x gaji bulanan');
      var squad = state.clubs[state.userClubId].squad;
      squad.forEach(function (p) { p.morale = clamp(p.morale - 2, 5, 99); });
      if (fc.deadlineMd == null) {
        fc.deadlineMd = state.matchdayIndex + (ratio >= 20 ? 4 : 12);
        var top = squad.slice().sort(function (a, b) {
          return (b.wage || 0) - (a.wage || 0);
        })[0];
        if (top && !top.listed) top.listed = true;
        MG.addNews(state, { cat:'dewan', importance:'penting',
          title:'Ultimatum dewan: krisis keuangan',
          body:'Utang ' + MG.fmtRp(-state.balance) + ' (' +
            ratio.toFixed(1) + 'x gaji bulanan). Perbaiki saldo ke atas ' +
            'ambang krisis sebelum ' + MG.pekanLabel(fc.deadlineMd) +
            ' atau Anda dipecat. Embargo transfer berlaku' +
            (top ? '; ' + top.name + ' (gaji terbesar) didaftarkan jual' : '') +
            '.' });
      }
      var pastDeadline = phase !== 'akhir-musim' &&
        state.matchdayIndex >= fc.deadlineMd && ratio >= 6;
      if (phase !== 'akhir-musim' && fc.deadlineMd != null &&
          state.matchdayIndex >= fc.deadlineMd && ratio < 6) {
        // Krisis sedang (3-6x gaji): ultimatum diperpanjang, bukan
        // langsung pecat — klub kecil yang ekonominya memang tipis
        // tetap punya jalan pulih lewat penjualan/pemasukan.
        fc.deadlineMd = state.matchdayIndex + 12;
        MG.addNews(state, { cat:'dewan', importance:'penting',
          title:'Ultimatum keuangan diperpanjang',
          body:'Utang masih ' + ratio.toFixed(1) + 'x gaji bulanan. ' +
            'Dewan memberi waktu sampai ' + MG.pekanLabel(fc.deadlineMd) +
            '; embargo transfer tetap berlaku.' });
      }
      var seasonEndDeep = phase === 'akhir-musim' && ratio >= 6;
      if (pastDeadline || seasonEndDeep || ratio >= 60) {
        state.sacked = true;
        if (MG.ensureManager) {
          MG.ensureManager(state).sackings++;
          MG.adjustManagerRating(state,
            -5 * MG.modeRules(state).ratingSwing,
            'Dipecat: krisis keuangan');
        }
        MG.addNews(state, { cat:'dewan', importance:'penting',
          title:'Dipecat karena krisis keuangan',
          body:'Dewan memecat Anda: utang klub ' +
            MG.fmtRp(-state.balance) + ' (' + ratio.toFixed(1) +
            'x gaji bulanan) tidak teratasi. Karier di klub ini berakhir.' });
      }
    }
    return fc;
  };
  // V3.9 label pekan yang cocok dengan laga berikutnya: label fixture
  // (mis. "Super League Pekan 1"), bukan indeks kalender campuran.
  // V3.10: indeks kalender internal 0-based; label user selalu Pekan
  // 1-based, tidak ada lagi label indeks nol yang membingungkan.
  MG.pekanLabel = function (md) {
    return 'Pekan ' + (Math.max(0, Number(md) || 0) + 1);
  };
  MG.nextFixtureLabel = function (state) {
    var fx = (state.fixtures || [])[state.matchdayIndex || 0];
    if (fx && fx.label) return fx.label;
    var liga = (state.fixtures || []).filter(function (f) {
      return f.type === 'liga';
    });
    if (liga.length) return liga[liga.length - 1].label + ' (selesai)';
    return 'Pekan ' + ((state.matchdayIndex || 0) + 1);
  };
  MG.leagueWeekOf = function (state) {
    var liga = (state.fixtures || []).filter(function (f) {
      return f.type === 'liga';
    });
    var played = (state.fixtures || []).slice(0, state.matchdayIndex || 0)
      .filter(function (f) { return f.type === 'liga'; }).length;
    return { week: Math.min(played + 1, Math.max(1, liga.length)),
      total: liga.length };
  };

  // ---- Kepercayaan dewan V2.4.2 -------------------------------------------
  // Adil & terbaca: hasil laga dinilai terhadap ekspektasi lawan (Elo),
  // posisi vs target dievaluasi berkala (bukan hukuman dobel tiap pekan),
  // keuangan komponen terpisah. boardPatience: mudah = dewan sabar
  // (turun diperkecil, naik diperbesar), sulit sebaliknya.
  MG.boardTargetFor = function (state, clubId, leagueIds) {
    var ids = (leagueIds && leagueIds.length ? leagueIds : state.leagueIds || [clubId]).slice();
    var sorted = ids.map(function (id) { return MG.clubData(id); }).filter(Boolean)
      .sort(function (a, b) { return b.strength - a.strength; });
    var expected = sorted.findIndex(function (c) { return c.id === clubId; }) + 1;
    if (expected <= 0) expected = Math.ceil(sorted.length / 2);
    var shift = state.difficulty === 'mudah' ? 2 : state.difficulty === 'sulit' ? -2 : 0;
    return clamp(expected + shift, 1, Math.max(1, sorted.length - 1));
  };
  // ---- V2.9.5 target dewan dinamis per kompetisi -----------------------
  // Target musim depan dari capaian musim ini + kekuatan/dana klub +
  // kompetisi yang diikuti. Finis 1 dari target 7 -> target juara lagi
  // + target babak kontinental tinggi; anjlok -> target realistis turun.
  MG.STAGE_RANK = { 'Fase Grup': 1, '16 Besar': 2, 'Playoff': 2,
    'Perempat Final': 3, 'Semifinal': 4, 'Final': 5, 'Juara': 6 };
  MG.continentalTargetStage = function (state, compKey, prevPos) {
    var club = MG.clubData(state.userClubId);
    var strong = club && club.strength >= 84;
    var elite = { ucl: 1, lib: 1, 'acl-elite': 1 };
    if (compKey === 'cwc') return 'Semifinal';
    if (elite[compKey]) {
      if (prevPos === 1) return strong ? 'Semifinal' : 'Perempat Final';
      return strong ? 'Perempat Final' : '16 Besar';
    }
    if (compKey === 'acc') return prevPos != null && prevPos <= 2 ? 'Semifinal' : 'Perempat Final';
    return strong ? 'Semifinal' : 'Perempat Final';
  };
  MG.computeBoardTargets = function (state, prev) {
    var leagueSize = (state.leagueIds || []).length || 18;
    var base = MG.boardTargetFor(state, state.userClubId, state.leagueIds);
    var targetPos = base;
    var prevPos = prev && prev.position ? prev.position : null;
    var prevTarget = prev && prev.targetPos ? prev.targetPos : null;
    if (prevPos != null && prevTarget != null) {
      if (prevPos === 1) targetPos = 1; // juara: pertahankan gelar
      else if (prevPos <= prevTarget - 4)
        targetPos = Math.max(1, Math.min(base, prevPos + 1));
      else if (prevPos <= prevTarget - 2)
        targetPos = Math.max(1, Math.min(base, prevPos + 2));
      else if (prevPos >= prevTarget + 5)
        targetPos = Math.min(leagueSize - 2, Math.max(base, prevPos - 2));
      else if (prevPos > prevTarget)
        targetPos = Math.min(leagueSize - 2, Math.max(base, prevPos - 3));
    }
    if (prev && prev.promoted && prev.promoted.indexOf(state.userClubId) >= 0)
      targetPos = Math.max(targetPos, leagueSize - 4); // baru promosi: bertahan
    // Dana klub: kas sehat = dewan berani menaikkan target, kas
    // seret/minus = target dilonggarkan agar realistis.
    var wageBill = 0;
    try { wageBill = MG.monthlyWageBill(state, state.userClubId); } catch (e) { wageBill = 0; }
    if (wageBill > 0) {
      if (state.balance > wageBill * 14 && targetPos > 1) targetPos -= 1;
      else if (state.balance < 0) targetPos = Math.min(leagueSize - 2, targetPos + 2);
      else if (state.balance < wageBill * 2)
        targetPos = Math.min(leagueSize - 2, targetPos + 1);
    }
    targetPos = clamp(targetPos, 1, Math.max(1, leagueSize - 1));
    var club = MG.clubData(state.userClubId);
    var cupStage = club && club.strength >= 84 ? 'Semifinal'
      : targetPos <= Math.ceil(leagueSize / 3) ? 'Perempat Final' : '16 Besar';
    var comps = [];
    if (state.continentalNext && state.continentalNext.qualifiers) {
      comps = MG.CONTINENTAL_KEYS.filter(function (k) {
        return (state.continentalNext.qualifiers[k] || [])
          .indexOf(state.userClubId) >= 0;
      });
    }
    if (!comps.length && MG.continentalUserComps)
      comps = MG.continentalUserComps(state);
    var continental = comps.filter(function (k) { return k !== 'cwc'; })
      .map(function (k) {
        return { comp: k, name: MG.CONTINENTAL_NAMES[k],
          stage: MG.continentalTargetStage(state, k, prevPos) };
      });
    if (comps.indexOf('cwc') >= 0)
      continental.push({ comp: 'cwc', name: MG.CONTINENTAL_NAMES.cwc,
        stage: 'Semifinal' });
    return {
      liga: { pos: targetPos,
        label: targetPos === 1 ? 'Juara liga' : 'Finis peringkat ' + targetPos + ' atau lebih baik' },
      piala: { stage: cupStage, label: 'Piala domestik minimal ' + cupStage },
      kontinental: continental,
      youthTarget: 900
    };
  };
  MG.boardTargetsText = function (state) {
    var t = state.board && state.board.targets;
    if (!t) return 'peringkat ' + (state.board ? state.board.targetPos : '-');
    var parts = [t.liga.label, t.piala.label];
    (t.kontinental || []).forEach(function (c) {
      parts.push(c.name + ' minimal ' + c.stage);
    });
    return parts.join('; ');
  };
  // Pastikan board.targets ada (save lama / karier baru). prev opsional.
  MG.ensureBoardTargets = function (state, prev) {
    if (!state.board) state.board = { targetPos: 10, wageBudget: 0, youthTarget: 900 };
    if (!state.board.targets) {
      state.board.targets = MG.computeBoardTargets(state, prev || null);
      // Save lama di tengah musim: target liga yang sedang berjalan
      // tidak diubah diam-diam, hanya dilengkapi target kompetisi.
      if (!prev) state.board.targets.liga.pos = state.board.targetPos;
    }
    state.board.targetPos = state.board.targets.liga.pos;
    if (!state.board.youthTarget) state.board.youthTarget = 900;
    return state.board;
  };
  // ---- V2.9.11 progres target dewan (halaman sendiri) ----------------
  // Satu sumber kebenaran untuk Beranda/Karier/halaman Target Dewan:
  // target per kompetisi + capaian berjalan + status jujur
  // (tercapai / di jalur / terancam / gagal / belum dinilai).
  MG.STAGE_RANK = MG.STAGE_RANK || { 'Fase Grup': 1, 'Playoff': 2,
    '32 Besar': 3, '16 Besar': 4, 'Perempat Final': 5, 'Semifinal': 6,
    'Final': 7, 'Juara': 8 };
  function boardStageReached(state, comp) {
    if (!comp) return null;
    if (comp.winner === state.userClubId) return 'Juara';
    if (comp.userStage) return comp.userStage;
    var ties = (comp.ties || []).filter(function (t) {
      return t.teamA === state.userClubId || t.teamB === state.userClubId;
    });
    if (ties.length) return ties[ties.length - 1].stage;
    return comp.groups && comp.groups.length ? 'Fase Grup' : null;
  }
  MG.boardProgress = function (state) {
    MG.ensureBoardTargets(state);
    var board = state.board, targets = board.targets;
    var table = MG.computeTable(state.leagueIds,
      state.results.filter(function (r) { return r.type === 'liga'; }));
    var idx = table.findIndex(function (t) { return t.id === state.userClubId; });
    var pos = idx >= 0 && table[idx].p > 0 ? idx + 1 : null;
    var played = idx >= 0 ? table[idx].p : 0;
    var totalRounds = Math.max(1, (state.leagueIds.length - 1) * 2);
    var rows = [];
    var ligaStatus = pos == null ? 'belum'
      : pos <= targets.liga.pos ? (state.seasonOver ? 'tercapai' : 'jalur')
      : pos <= targets.liga.pos + 3 ? 'terancam'
      : (state.seasonOver ? 'gagal' : 'terancam');
    rows.push({ key: 'liga', name: MG.leagueNameOf ? MG.leagueNameOf(state) : 'Liga',
      icon: 'trophy', target: targets.liga.label,
      current: pos ? 'Peringkat ' + pos + ' dari ' + state.leagueIds.length +
        ' (' + played + ' laga)' : 'Belum main',
      status: ligaStatus,
      pct: pos ? clamp(Math.round(100 - (pos - 1) /
        Math.max(1, state.leagueIds.length - 1) * 100), 0, 100) : 0,
      note: 'Target peringkat ' + targets.liga.pos + ' atau lebih baik' });
    // Piala domestik: capaian dari hasil piala user yang tercatat.
    var cupReached = state.cup && state.cup.winner === state.userClubId ? 'Juara'
      : state.cup && state.cup.alive &&
        state.cup.alive.indexOf(state.userClubId) >= 0 ? state.cup.stage : null;
    if (!cupReached) {
      var cupRounds = state.results.filter(function (r) {
        return r.type === 'piala' &&
          (r.homeId === state.userClubId || r.awayId === state.userClubId);
      }).length;
      cupReached = cupRounds >= 4 ? 'Final' : cupRounds === 3 ? 'Semifinal'
        : cupRounds === 2 ? 'Perempat Final' : cupRounds === 1 ? '16 Besar' : null;
    }
    var cupTargetRank = MG.STAGE_RANK[targets.piala.stage] || 0;
    var cupRank = cupReached ? (MG.STAGE_RANK[cupReached] || 0) : 0;
    var cupAlive = !!(state.cup && state.cup.alive &&
      state.cup.alive.indexOf(state.userClubId) >= 0);
    rows.push({ key: 'piala', name: state.cup ? state.cup.name : 'Piala Domestik',
      icon: 'medal', target: targets.piala.label,
      current: cupReached ? 'Capai ' + cupReached +
        (cupAlive ? ' (masih berjalan)' : '') : 'Belum main / belum tercatat',
      status: !cupReached ? 'belum'
        : cupRank >= cupTargetRank ? (cupAlive ? 'jalur' : 'tercapai')
        : cupAlive ? 'jalur' : 'gagal',
      pct: cupTargetRank ? clamp(Math.round(cupRank / cupTargetRank * 100), 0, 100) : 0,
      note: 'Target minimal ' + targets.piala.stage });
    (targets.kontinental || []).forEach(function (ct) {
      var comp = state.continental && state.continental.comps
        ? state.continental.comps[ct.comp] : null;
      var reached = boardStageReached(state, comp);
      var tRank = MG.STAGE_RANK[ct.stage] || 0;
      var rRank = reached ? (MG.STAGE_RANK[reached] || 0) : 0;
      var alive = !!(comp && !comp.finished && comp.participants &&
        comp.participants.indexOf(state.userClubId) >= 0 &&
        !(comp.eliminated && comp.eliminated.indexOf(state.userClubId) >= 0));
      rows.push({ key: 'kontinental:' + ct.comp, name: ct.name, icon: 'globe',
        target: 'Minimal ' + ct.stage,
        current: reached ? 'Capai ' + reached + (alive ? ' (masih berjalan)' : '')
          : 'Belum mulai / belum tercatat',
        status: !reached ? 'belum'
          : rRank >= tRank ? (alive ? 'jalur' : 'tercapai')
          : alive ? 'jalur' : 'gagal',
        pct: tRank ? clamp(Math.round(rRank / tRank * 100), 0, 100) : 0,
        note: 'Target minimal ' + ct.stage });
    });
    var wage = MG.monthlyWageBill(state, state.userClubId);
    rows.push({ key: 'gaji', name: 'Anggaran Gaji', icon: 'wallet',
      target: 'Maks ' + MG.fmtRp(board.wageBudget) + '/bulan',
      current: MG.fmtRp(wage) + '/bulan',
      status: wage <= board.wageBudget ? 'jalur' : 'terancam',
      pct: board.wageBudget ? clamp(Math.round(wage / board.wageBudget * 100), 0, 100) : 0,
      note: wage <= board.wageBudget ? 'Di dalam anggaran dewan'
        : 'Melewati anggaran dewan' });
    rows.push({ key: 'pemuda', name: 'Menit Pemain U-21', icon: 'sprout',
      target: board.youthTarget + ' menit semusim',
      current: (state.youthMinutes || 0) + ' menit',
      status: (state.youthMinutes || 0) >= board.youthTarget ? 'tercapai'
        : played / totalRounds > 0.75 &&
          (state.youthMinutes || 0) < board.youthTarget * 0.6 ? 'terancam' : 'jalur',
      pct: board.youthTarget
        ? clamp(Math.round((state.youthMinutes || 0) / board.youthTarget * 100), 0, 100) : 0,
      note: 'Mainkan pemain U-21 untuk mengejar target' });
    var history = (state.history || []).map(function (h) {
      return { season: h.season, clubName: h.clubName || null,
        leagueName: h.leagueName || null, position: h.position,
        targetPos: h.targetPos, targetMet: !!h.targetMet,
        wageOk: h.wageOk, youthOk: h.youthOk,
        youthMinutes: h.youthMinutes,
        compTargets: h.compTargets || [] };
    });
    return { confidence: Math.round(state.confidence || 0),
      warnings: state.warnings || 0, rows: rows, history: history,
      confidenceLog: (state.confidenceLog || []).slice(0, 12),
      targetText: MG.boardTargetsText(state) };
  };
  MG.announceBoardTargets = function (state, prev) {
    MG.ensureBoardTargets(state, prev);
    if (MG.addNews) MG.addNews(state, {
      cat: 'dewan', kind: 'info', importance: 'penting',
      title: 'Target dewan musim ' + state.season,
      body: 'Dewan menetapkan target dinamis mengikuti capaian musim lalu, ' +
        'kekuatan, dan dana klub: ' + MG.boardTargetsText(state) +
        '. Anggaran gaji ' + MG.fmtRp(state.board.wageBudget) +
        '/bulan, menit U-21 ' + state.board.youthTarget + ' menit. ' +
        'Kepercayaan dewan dinilai terhadap target per kompetisi ini.'
    });
  };

  MG.applyConfidence = function (state, delta, reason) {
    var patience = (MG.DIFFICULTY[state.difficulty] || MG.DIFFICULTY.normal).boardPatience;
    var adjusted = delta >= 0 ? delta * patience : delta / patience;
    var before = state.confidence == null ? 70 : state.confidence;
    state.confidence = clamp(before + adjusted, 0, 100);
    state.confidenceLog = state.confidenceLog || [];
    state.confidenceLog.unshift({
      season: state.season, md: state.matchdayIndex,
      delta: Math.round((state.confidence - before) * 10) / 10,
      reason: reason || '', total: Math.round(state.confidence)
    });
    state.confidenceLog = state.confidenceLog.slice(0, 30);
    if (state.confidence >= 45 && state.warnings) {
      state.warnings = 0;
      MG.addNews(state, 'Kepercayaan dewan pulih ke ' + Math.round(state.confidence) + '%. Peringatan dewan dicabut.', 'good');
    }
    return state.confidence - before;
  };
  MG.matchConfidenceDelta = function (state, match, res) {
    var userHome = match.homeId === state.userClubId;
    var oppId = userHome ? match.awayId : match.homeId;
    var userElo = state.clubs[state.userClubId] ? state.clubs[state.userClubId].elo : 1500;
    var oppElo = state.clubs[oppId] ? state.clubs[oppId].elo : 1500;
    var eloDiff = userElo - oppElo + (userHome ? 60 : -60);
    var expected = 1 / (1 + Math.pow(10, -eloDiff / 400));
    var gf = userHome ? res.homeGoals : res.awayGoals;
    var ga = userHome ? res.awayGoals : res.homeGoals;
    var score = gf > ga ? 1 : gf === ga ? 0.5 : 0;
    var derby = MG.clubData(match.homeId).rival === match.awayId || MG.clubData(match.awayId).rival === match.homeId;
    var mult = derby ? 1.2 : res.type === 'kontinental' ? 1.25
      : (res.type === 'piala' || res.type === 'asean') ? 1.15 : 1;
    return {
      delta: (score - expected) * 6.5 * mult,
      reason: (gf > ga ? 'Menang' : gf === ga ? 'Imbang' : 'Kalah') + ' vs ' +
        MG.clubData(oppId).name + (expected < 0.38 ? ' (lawan lebih kuat)' : expected > 0.62 ? ' (lawan lebih lemah)' : '') +
        (derby ? ' — derby' : '')
    };
  };

  // ---- Nomor punggung skuad V2.9.12.1 ------------------------------------
  // Nomor asli katalog dipertahankan bila valid dan belum dipakai;
  // kosong/bentrok diisi nomor bebas terkecil. Edit user divalidasi
  // 1-99 dan unik dalam skuad klub pengguna, lalu ikut tersimpan di
  // objek pemain pada save.
  MG.ensureSquadNumbers = function (state, clubId) {
    var squad = ((state.clubs || {})[clubId || state.userClubId] || {}).squad || [];
    var used = {};
    squad.forEach(function (p) {
      var n = Number(p.number);
      if (Number.isInteger(n) && n >= 1 && n <= 99 && !used[n]) {
        p.number = n; used[n] = p.id;
      } else p.number = null;
    });
    squad.forEach(function (p) {
      if (p.number) return;
      for (var n = 1; n <= 99; n++) {
        if (!used[n]) { p.number = n; used[n] = p.id; break; }
      }
    });
    return squad;
  };
  MG.setSquadNumber = function (state, playerId, number) {
    var squad = MG.ensureSquadNumbers(state);
    var p = squad.find(function (x) { return x.id === playerId; });
    var n = Number(number);
    if (!p) return { ok: false, msg: 'Pemain tidak ditemukan di skuat.' };
    if (!Number.isInteger(n) || n < 1 || n > 99)
      return { ok: false, player: p, msg: 'Nomor punggung harus 1-99.' };
    var clash = squad.find(function (x) { return x.id !== p.id && x.number === n; });
    if (clash) return { ok: false, player: p, clash: clash,
      msg: 'Nomor ' + n + ' sudah dipakai ' + clash.name + '.' };
    p.number = n;
    return { ok: true, player: p,
      msg: 'Nomor punggung ' + p.name + ' sekarang ' + n + '.' };
  };

  // ---- Kontrak pemain V2.4.3 ---------------------------------------------
  // List "Kontrak Akan Habis" hanya berisi kontrak <=1 musim. Sekali
  // diperpanjang (+2 musim) pemain langsung keluar dari list dan baru
  // muncul lagi bila kontraknya kembali <=1 musim. Perpanjangan ditolak
  // bila kontrak masih aman (>2 musim) agar tidak bisa klik berulang.
  MG.expiringContracts = function (state) {
    var squad = (state.clubs[state.userClubId] || {}).squad || [];
    return squad.filter(function (p) { return p.contract <= 1; })
      .slice().sort(function (a, b) { return a.contract - b.contract || b.rating - a.rating; });
  };
  // ---- V3.2 riwayat pemain (snapshot nilai/rating/gaji) -----------------
  MG.recordPlayerHistory = function (state, player, label) {
    if (!player) return null;
    if (!Array.isArray(player.history)) player.history = [];
    // Snapshot ramping (save tidak membengkak): cukup untuk chart
    // nilai pasar/rating/gaji.
    var snap = {
      season: state ? state.season : null,
      md: state ? (state.matchdayIndex || 0) : 0,
      label: label || 'snapshot',
      rating: player.rating == null ? null : player.rating,
      value: player.value || 0, wage: player.wage || 0
    };
    var last = player.history[player.history.length - 1];
    if (last && last.season === snap.season && last.md === snap.md &&
        last.label === snap.label && last.value === snap.value &&
        last.rating === snap.rating && last.wage === snap.wage) return last;
    player.history.push(snap);
    if (player.history.length > 40)
      player.history = player.history.slice(-40);
    return snap;
  };
  MG.ensurePlayerHistory = function (state, player, label) {
    if (!player) return null;
    if (!Array.isArray(player.history) || !player.history.length)
      return MG.recordPlayerHistory(state, player, label || 'migrasi');
    return player.history[player.history.length - 1];
  };

  // ---- V3.2 negosiasi perpanjangan kontrak ------------------------------
  // Deterministik: tuntutan gaji dari gaya agen + loyalitas/moral +
  // performa menit/statistik + durasi & umur. Tawaran >= tuntutan =
  // diterima & diterapkan; dekat = counter (belum diterapkan); jauh =
  // ditolak. Putaran >=3 final: tidak ada counter lagi.
  MG.contractExtensionDemand = function (state, player, years) {
    years = clamp(Math.round(Number(years) || 2), 1, 5);
    var wageMult = 1.15, agentFee = 0;
    if (MG.ensurePlayerAgent) {
      MG.ensurePlayerAgent(player, state.userClubId);
      var style = MG.AGENT_STYLES[player.agent.style] || { wagePush: 0.08 };
      wageMult = 1.08 + style.wagePush +
        (player.loyalty >= 80 ? -0.04 : player.unhappy ? 0.06 : 0);
      var squad = (state.clubs[state.userClubId] || {}).squad || [];
      var tm = MG.teamMatchesPlayed ? MG.teamMatchesPlayed(squad) : 0;
      var wagePerf = MG.wagePerformanceFactor
        ? MG.wagePerformanceFactor(player, tm) : 1;
      wageMult = clamp(wageMult + (wagePerf - 1), 0.88, 1.45);
      agentFee = Math.round((player.wage || 0) * 12 *
        MG.agentFeeRate(player) / 1e6) * 1e6;
    }
    // Kontrak panjang: pemain muda minta premi komitmen, pemain tua
    // justru menghargai keamanan (tuntutan sedikit turun).
    wageMult += years >= 4 ? (player.age <= 27 ? 0.05 : -0.03)
      : years === 1 ? 0.02 : 0;
    if ((player.morale || 60) < 45) wageMult += 0.04;
    if (player.transferRequest) wageMult += 0.05;
    var isAcademy = !!(player.youth || player.academyLevel);
    if (isAcademy) {
      // Akademi seperti senior (counter/tolak/deal) tetapi tanpa fee
      // agen dan gaji dibulatkan 500rb; potensi tinggi minta premi.
      agentFee = 0;
      if ((player.potential || 0) >= 85) wageMult += 0.08;
      else if ((player.potential || 0) >= 80) wageMult += 0.04;
    }
    var demand = isAcademy
      ? Math.max(500e3, Math.round((player.wage || 500e3) * wageMult / 500e3) * 500e3)
      : Math.max(1e6, Math.round((player.wage || 1e6) * wageMult / 1e6) * 1e6);
    // Durasi maksimum yang mau ditandatangani pemain tua.
    var maxYears = player.age >= 36 ? 1 : player.age >= 34 ? 2
      : player.age >= 32 ? 3 : 5;
    return { wage: demand, agentFee: agentFee, maxYears: maxYears,
      wageMult: Math.round(wageMult * 1000) / 1000 };
  };
  MG.negotiateContractExtension = function (state, playerId, opts) {
    opts = opts || {};
    // Senior + akademi (U19/U23) memakai negosiasi yang sama.
    var found = MG.findOwnPlayer ? MG.findOwnPlayer(state, playerId) : null;
    var squad = (state.clubs[state.userClubId] || {}).squad || [];
    var p = found ? found.player
      : squad.find(function (x) { return x.id === playerId; });
    if (!p) return { ok: false, status: 'rejected',
      msg: 'Pemain tidak ditemukan di skuat/akademi.' };
    var isAcademy = !!(found && found.where !== 'utama') ||
      !!(p.youth || p.academyLevel);
    var years = clamp(Math.round(Number(opts.years) || 2), 1, 5);
    var round = Math.max(1, Math.round(Number(opts.round) || 1));
    var demand = MG.contractExtensionDemand(state, p, years);
    var wageOffer = Number(opts.wageOffer) || 0;
    if (!wageOffer) wageOffer = isAcademy
      ? Math.round((p.wage || 500e3) * 1.1 / 500e3) * 500e3
      : Math.round((p.wage || 1e6) * 1.1 / 1e6) * 1e6;
    function counter(counterYears, counterWage, reason) {
      p.morale = clamp((p.morale || 60) - 1, 5, 99);
      return { ok: false, status: 'counter', accepted: false, player: p,
        round: round, demand: demand.wage, agentFee: demand.agentFee,
        counter: { years: counterYears, wageOffer: counterWage },
        msg: reason + ' Counter ' + p.name + ': ' + counterYears +
          ' musim, gaji ' + MG.fmtRp(counterWage) + '/bulan.' };
    }
    function reject(reason) {
      p.morale = clamp((p.morale || 60) - 4, 5, 99);
      if (MG.addNews) MG.addNews(state, { cat: 'klub', kind: 'warn',
        title: p.name + ' menolak perpanjangan kontrak', body: reason });
      return { ok: false, status: 'rejected', accepted: false, player: p,
        round: round, demand: demand.wage, agentFee: demand.agentFee,
        counter: null, msg: reason };
    }
    if (years > demand.maxYears) {
      if (round >= 3) return reject(p.name + ' menolak kontrak ' + years +
        ' musim di usia ' + p.age + '. Ia hanya mau maks ' +
        demand.maxYears + ' musim.');
      return counter(demand.maxYears, demand.wage,
        p.name + ' keberatan durasi ' + years + ' musim di usia ' + p.age + '.');
    }
    if (wageOffer < demand.wage * 0.92) {
      return reject(p.name + ' menolak gaji ' + MG.fmtRp(wageOffer) +
        '/bulan. Agennya meminta sekitar ' + MG.fmtRp(demand.wage) +
        '/bulan untuk perpanjangan ' + years + ' musim.');
    }
    if (wageOffer < demand.wage) {
      if (round >= 3 && wageOffer >= demand.wage * 0.97) {
        // Putaran final: selisih kecil diterima pemain.
      } else if (round >= 3) {
        return reject('Negosiasi buntu di putaran final: ' + p.name +
          ' tetap meminta ' + MG.fmtRp(demand.wage) + '/bulan.');
      } else {
        return counter(years, demand.wage,
          'Tawaran gaji masih di bawah tuntutan.');
      }
    }
    if (demand.agentFee > state.balance) {
      return { ok: false, status: 'rejected', accepted: false, player: p,
        round: round, demand: demand.wage, agentFee: demand.agentFee,
        counter: null,
        msg: 'Dana tidak cukup untuk fee agen ' +
          (p.agent ? p.agent.name : '') + ' (' +
          MG.fmtRp(demand.agentFee) + ') pada perpanjangan ' + p.name + '.' };
    }
    // Diterima: baru di sini kontrak/gaji diterapkan.
    p.contract = (p.contract || 0) + years;
    p.wage = isAcademy
      ? Math.max(500e3, Math.round(wageOffer / 500e3) * 500e3)
      : Math.max(1e6, Math.round(wageOffer / 1e6) * 1e6);
    p.morale = Math.min(99, (p.morale || 60) + 6);
    if (p.loyalty != null) p.loyalty = clamp(p.loyalty + 6, 5, 98);
    p.unhappy = false; p.transferRequest = false;
    p.contractRenewedSeason = state.season;
    if (demand.agentFee) {
      state.balance -= demand.agentFee;
      if (MG.logFinance) MG.logFinance(state,
        'Fee agen perpanjangan ' + p.name +
        (p.agent ? ' (' + p.agent.name + ')' : ''), -demand.agentFee);
    }
    MG.recordPlayerHistory(state, p, 'perpanjangan-kontrak');
    var msg = 'Kontrak ' + p.name + ' diperpanjang ' + years +
      ' musim. Kontrak baru: ' + p.contract + ' musim, gaji ' +
      MG.fmtRp(p.wage) + '/bulan' +
      (demand.agentFee ? ', fee agen ' + MG.fmtRp(demand.agentFee) : '') + '.';
    if (MG.addNews) MG.addNews(state, isAcademy ? {
      cat: 'akademi', kind: 'good',
      title: 'Kontrak akademi ' + p.name + ' diperpanjang', body: msg
    } : msg, 'good');
    return { ok: true, status: 'accepted', accepted: true, player: p,
      round: round, years: years, wage: p.wage, demand: demand.wage,
      agentFee: demand.agentFee, counter: null, msg: msg };
  };
  // Kompatibilitas lama: sekali klik +2 musim pada gaji tuntutan,
  // hanya bila kontrak tersisa <=2 musim (anti klik berulang).
  MG.extendContract = function (state, playerId) {
    var squad = (state.clubs[state.userClubId] || {}).squad || [];
    var p = squad.find(function (x) { return x.id === playerId; });
    if (!p) return { ok: false, msg: 'Pemain tidak ditemukan di skuat.' };
    if (p.contract > 2) {
      return { ok: false, player: p, msg: 'Kontrak ' + p.name +
        ' masih aman (' + p.contract +
        ' musim). Perpanjangan dibuka lagi saat kontrak tersisa 2 musim.' };
    }
    var demand = MG.contractExtensionDemand(state, p, 2);
    return MG.negotiateContractExtension(state, playerId,
      { years: 2, wageOffer: demand.wage, round: 1 });
  };

  function nextIdFactory(state) {
    return function (p) { state.nextId = (state.nextId || 1) + 1; return p + state.nextId; };
  }
  MG.nextIdFactory = nextIdFactory;

  MG.allClubData = function () {
    var map = {};
    (MG.catalogClubs ? MG.catalogClubs() : MG.CLUBS_L1.concat(MG.CLUBS_L2).concat(MG.CLUBS_L3 || []))
      .concat(MG.CLUBS_L4 || []).concat(MG.CLUBS_ASEAN || [])
      .forEach(function (c) { if (!map[c.id]) map[c.id] = c; });
    return map;
  };
  MG.leagueNameOf = function (state) {
    var league = state && state.leagueId && MG.leagueById ? MG.leagueById(state.leagueId) : null;
    return league ? league.name : MG.divisionName(state ? state.division : 1);
  };
  MG.isIndonesia = function (state) { return !state || !state.countryId || state.countryId === 'ID' || state.countryId === 'IDN'; };

  MG.divisionClubs = function (division) {
    if (division === 1) return MG.CLUBS_L1.slice();
    if (division === 2) return MG.CLUBS_L2.slice();
    if (division === 3) return (MG.CLUBS_L3 || []).slice();
    if (division === 4) return (MG.CLUBS_L4_PLAYABLE || []).slice();
    return [];
  };
  MG.divisionName = function (division) { return ({1:'Super League',2:'Championship',3:'Liga Nusantara',4:'Liga 4'})[division] || 'Kompetisi'; };
  MG.indonesiaL4Groups = function (season) {
    return (MG.INDONESIA_L4_GROUPS || []).filter(function (group) { return !season || group.season === season; }).map(function (group) {
      return { id:group.id, season:group.season, tier:group.tier, region:group.region, name:group.name,
        clubs:group.clubIds.map(function (id) { return MG.clubData ? MG.clubData(id) : MG.allClubData()[id]; }).filter(Boolean),
        source:group.source, sourceUrl:group.sourceUrl, verificationStatus:group.verificationStatus };
    });
  };
  MG.clubDivision = function (clubId) {
    if (MG.CLUBS_L1.some(function (club) { return club.id === clubId; })) return 1;
    if (MG.CLUBS_L2.some(function (club) { return club.id === clubId; })) return 2;
    if ((MG.CLUBS_L3 || []).some(function (club) { return club.id === clubId; })) return 3;
    if ((MG.CLUBS_L4_PLAYABLE || []).some(function (club) { return club.id === clubId; })) return 4;
    if ((MG.CLUBS_L4 || []).some(function (club) { return club.id === clubId; })) return 4;
    var c = MG.allClubData()[clubId];
    return c ? (c.tier || 1) : null;
  };

  // Piramida negara: Indonesia 3 tier; Eropa 8 negara tier1+tier2 (V2.3);
  // negara asing lain satu liga. Pool = {tier: [clubId]}.
  MG.countryLeagues = function (countryId) {
    return (MG.leaguesInCountry ? MG.leaguesInCountry(countryId) : [])
      .slice().sort(function (a, b) { return a.tier - b.tier; });
  };
  MG.pyramidPools = function (countryId) {
    var pools = {};
    MG.countryLeagues(countryId).forEach(function (l) {
      pools[l.tier] = MG.clubsInLeague(l.id).map(function (c) { return c.id; });
    });
    return pools;
  };
  MG.hasPyramid = function (countryId) { return MG.countryLeagues(countryId).length > 1; };
  // Spot promosi/degradasi piramida asing per negara (V2.5.2): Brasil 4,
  // Argentina 2, Eropa 3 (default). Dibaca dari liga tier-1.
  MG.pyramidSpots = function (countryId) {
    var top = MG.countryLeagues(countryId).find(function (l) { return l.tier === 1; });
    return (top && top.relegationSpots) || 3;
  };
  // Audit piramida (V2.9.4): daftar pasangan divisi + spot promosi/
  // degradasi yang benar-benar berjalan untuk satu negara. Negara satu
  // liga katalog tidak punya promosi/degradasi (divisi bawahnya tidak
  // ada di katalog) dan dilabeli apa adanya di UI.
  MG.pyramidAudit = function (countryId) {
    if (countryId === 'ID') return [
      { from: 1, to: 2, spots: 3 }, { from: 2, to: 3, spots: 3 },
      { from: 3, to: 4, spots: 4 }
    ];
    if (MG.hasPyramid(countryId))
      return [{ from: 1, to: 2, spots: MG.pyramidSpots(countryId) }];
    return [];
  };
  MG.leagueForTier = function (countryId, tier) {
    return MG.countryLeagues(countryId).find(function (l) { return l.tier === tier; }) || null;
  };
  // Promosi dari tabel tier-2: 3 teratas yang BUKAN tim B/Jong/reserve.
  MG.promotedFromTable = function (table, spots) {
    var out = [];
    for (var i = 0; i < table.length && out.length < (spots || 3); i++) {
      var c = MG.clubData(table[i].id);
      if (c && c.reserve) continue;
      out.push(table[i].id);
    }
    return out;
  };
  // Simulasi latar tier lain (hasil saja): peringkat dari kekuatan + varians
  // seed, untuk menentukan promosi/degradasi tier yang tidak dimainkan user.
  MG.backgroundTable = function (rng, clubIds) {
    return clubIds.map(function (id) {
      var c = MG.clubData(id);
      return { id: id, pts: (c ? c.strength : 70) * 1.6 + rng.gauss(0, 9) };
    }).sort(function (a, b) { return b.pts - a.pts; });
  };

  // ---- Zona klasemen V2.8.1 + koefisien dinamis V2.9.4 ----------------
  // Marker berwarna + legenda. Sejak V2.9.4 semua kompetisi kontinental
  // benar-benar dimainkan; jumlah slot tiap negara mengikuti peringkat
  // koefisien wilayahnya (state bila diberikan, selain itu koefisien
  // awal). Urutan zona = urutan tier kompetisi wilayah itu.
  var ZONE_DEFS = {
    ucl: { label: 'Liga Champions (UCL) (dimainkan)', color: '#2563eb' },
    uel: { label: 'Liga Europa (UEL) (dimainkan)', color: '#f97316' },
    uecl: { label: 'Liga Konferensi (UECL) (dimainkan)', color: '#14b8a6' },
    'acl-elite': { label: 'ACL Elite (dimainkan)', color: '#7c3aed' },
    'acl-two': { label: 'ACL Two (dimainkan)', color: '#c084fc' },
    acc: { label: 'ASEAN Club Championship (dimainkan)', color: '#22c55e' },
    lib: { label: 'Copa Libertadores (dimainkan)', color: '#16a34a' },
    suda: { label: 'Copa Sudamericana (dimainkan)', color: '#38bdf8' },
    concacaf: { label: 'Concacaf Champions Cup (dimainkan)', color: '#0ea5e9' },
    promosi: { label: 'Promosi', color: '#22c55e' },
    degradasi: { label: 'Degradasi', color: '#ef4444' }
  };
  MG.standingsZones = function (countryId, division, count, state) {
    var zones = new Array(Math.max(0, count || 0)).fill(null);
    var legend = [];
    function paint(key, from, to) {
      from = Math.max(1, from); to = Math.min(count, to);
      if (to < from || !ZONE_DEFS[key]) return;
      for (var p = from; p <= to; p++) {
        if (!zones[p - 1]) zones[p - 1] = { key: key, label: ZONE_DEFS[key].label, color: ZONE_DEFS[key].color };
      }
      legend.push({ key: key, label: ZONE_DEFS[key].label, color: ZONE_DEFS[key].color,
        range: from === to ? 'peringkat ' + from : 'peringkat ' + from + '–' + to });
    }
    if (!count) return { zones: zones, legend: legend };
    var div = division || 1;
    if (div === 1) {
      var region = MG.continentalRegionOf ? MG.continentalRegionOf(countryId) : null;
      if (region && MG.continentalSlotsForCountry) {
        var slots = MG.continentalSlotsForCountry(state || null, countryId);
        var pos = 1;
        MG.CONTINENTAL_REGIONS[region].comps.forEach(function (comp) {
          var n = slots[comp] || 0;
          if (n > 0) { paint(comp, pos, pos + n - 1); pos += n; }
        });
      }
      if (countryId === 'ID') paint('degradasi', count - 2, count);
      else if (MG.hasPyramid(countryId))
        paint('degradasi', count - MG.pyramidSpots(countryId) + 1, count);
    } else if (countryId === 'ID') {
      paint('promosi', 1, div === 4 ? 1 : MG.promotionSpots(div));
      if (div === 2) paint('degradasi', count - 2, count);
      if (div === 3) paint('degradasi', count - 3, count);
    } else if (div === 2 && MG.hasPyramid(countryId)) {
      paint('promosi', 1, MG.pyramidSpots(countryId));
    }
    return { zones: zones, legend: legend };
  };


  // ---- Apertura/Clausura V2.6.2 (Argentina, Uruguay, Kolombia) -------
  // Adaptasi berlabel: musim tier-1 dibagi dua turnamen. Apertura =
  // paruh pertama pekan liga, Clausura = paruh kedua; juara tiap
  // turnamen bertemu di Final Liga (satu laga, kandang juara Apertura).
  // Bila klub yang sama menjuarai keduanya, ia juara musim langsung.
  // Tabel tahunan (gabungan) menentukan target dewan, degradasi
  // Argentina, dan urutan kualifikasi kontinental setelah kedua juara
  // turnamen (juara Apertura & Clausura antre paling depan jatah
  // Libertadores). Brasil & Chile tetap format liga biasa. Save lama:
  // musim berjalan tidak dirombak; format baru mulai musim berikutnya
  // karena state.splitSeason hanya dibuat di buildSeason.
  MG.SPLIT_SEASON_COUNTRIES = ['AR', 'UY', 'CO'];
  MG.isSplitSeasonCountry = function (countryId) {
    return MG.SPLIT_SEASON_COUNTRIES.indexOf(countryId) >= 0;
  };
  MG.splitSeasonActive = function (state) {
    return !!(state && state.splitSeason && state.splitSeason.season === state.season);
  };
  MG.splitSeasonTables = function (state) {
    var liga = (state.results || []).filter(function (r) { return r.type === 'liga'; });
    return {
      apertura: MG.computeTable(state.leagueIds, liga.filter(function (r) { return r.phase === 'apertura'; })),
      clausura: MG.computeTable(state.leagueIds, liga.filter(function (r) { return r.phase === 'clausura'; })),
      annual: MG.computeTable(state.leagueIds, liga)
    };
  };
  function splitPhaseComplete(state, phase) {
    var mds = (state.fixtures || []).filter(function (f) {
      return f.type === 'liga' && f.phase === phase;
    });
    return mds.length > 0 && mds.every(function (f) {
      return f.matches.length && f.matches.every(function (m) { return m.played; });
    });
  }
  // Urutan kualifikasi kontinental: juara Apertura, juara Clausura,
  // lalu tabel tahunan (tanpa dobel). Juara yang belum ditentukan
  // memakai pemimpin fase yang sudah selesai (provisional untuk UI).
  MG.splitSeasonRanking = function (state) {
    var tables = MG.splitSeasonTables(state);
    var split = state.splitSeason || {};
    var champions = [];
    var apChamp = split.aperturaChampion ||
      (splitPhaseComplete(state, 'apertura') && tables.apertura[0] ? tables.apertura[0].id : null);
    var clChamp = split.clausuraChampion ||
      (splitPhaseComplete(state, 'clausura') && tables.clausura[0] ? tables.clausura[0].id : null);
    [apChamp, clChamp].forEach(function (id) {
      if (id && champions.indexOf(id) < 0) champions.push(id);
    });
    var ranked = champions.concat(tables.annual.map(function (t) { return t.id; })
      .filter(function (id) { return champions.indexOf(id) < 0; }));
    return ranked;
  };
  function splitChampionPrize(state, label) {
    var scale = MG.incomeScaleFor ? MG.incomeScaleFor(state.financeScale || 1) : 1;
    var amount = Math.round(1.2e9 * scale);
    return MG.payPrizeOnce(state, 'split:' + label, label, amount);
  }
  // Umumkan juara Apertura begitu paruh pertama selesai.
  MG.splitSeasonTick = function (state) {
    if (!MG.splitSeasonActive(state)) return;
    var split = state.splitSeason;
    if (!split.aperturaChampion && splitPhaseComplete(state, 'apertura')) {
      var table = MG.splitSeasonTables(state).apertura;
      split.aperturaChampion = table[0] ? table[0].id : null;
      if (split.aperturaChampion) {
        var mine = split.aperturaChampion === state.userClubId;
        var prize = mine ? splitChampionPrize(state, 'Hadiah juara Apertura') : 0;
        if (mine) MG.applyConfidence(state, 8, 'Juara Apertura');
        MG.addNews(state, (mine ? 'JUARA APERTURA! ' : '') +
          MG.clubData(split.aperturaChampion).name + ' menjuarai Apertura ' + state.season +
          ' dan mengunci tiket Final Liga + antrean depan kualifikasi Libertadores.' +
          (prize ? ' Hadiah ' + MG.fmtRp(prize) + ' masuk kas.' : '') +
          ' Clausura dimulai; tabel tahunan tetap berjalan untuk target dewan dan degradasi.',
          mine ? 'good' : 'info');
      }
    }
  };
  // Pasangan Final Liga dibuat saat matchday final tiba.
  MG.splitSeasonFinalMatches = function (state) {
    if (!MG.splitSeasonActive(state)) return [];
    var split = state.splitSeason;
    var tables = MG.splitSeasonTables(state);
    if (!split.aperturaChampion && tables.apertura[0])
      split.aperturaChampion = tables.apertura[0].id;
    if (!split.clausuraChampion && tables.clausura[0]) {
      split.clausuraChampion = tables.clausura[0].id;
      var mineCl = split.clausuraChampion === state.userClubId;
      var prizeCl = mineCl ? splitChampionPrize(state, 'Hadiah juara Clausura') : 0;
      if (mineCl) MG.applyConfidence(state, 8, 'Juara Clausura');
      MG.addNews(state, (mineCl ? 'JUARA CLAUSURA! ' : '') +
        MG.clubData(split.clausuraChampion).name + ' menjuarai Clausura ' + state.season + '.' +
        (prizeCl ? ' Hadiah ' + MG.fmtRp(prizeCl) + ' masuk kas.' : ''),
        mineCl ? 'good' : 'info');
    }
    if (!split.aperturaChampion || !split.clausuraChampion) return [];
    if (split.aperturaChampion === split.clausuraChampion) {
      split.champion = split.aperturaChampion;
      split.finalPlayed = true;
      var mineBoth = split.champion === state.userClubId;
      if (mineBoth) MG.applyConfidence(state, 10, 'Juara Apertura & Clausura');
      MG.addNews(state, MG.clubData(split.champion).name +
        ' menjuarai Apertura dan Clausura sekaligus — juara ' + MG.leagueNameOf(state) +
        ' ' + state.season + ' tanpa final!', mineBoth ? 'good' : 'info');
      return [];
    }
    return [{ homeId: split.aperturaChampion, awayId: split.clausuraChampion,
      date: '', time: '19:00', played: false, result: null, knockout: true }];
  };
  MG.splitSeasonAfterFinal = function (state, md) {
    if (!MG.splitSeasonActive(state)) return;
    var split = state.splitSeason;
    var match = (md.matches || [])[0];
    if (!match || !match.result) return;
    split.champion = match.result.penaltyWinner ||
      (match.result.homeGoals > match.result.awayGoals ? match.homeId : match.awayId);
    split.finalPlayed = true;
    var mine = split.champion === state.userClubId;
    if (mine) MG.applyConfidence(state, 10, 'Juara Final Liga Apertura/Clausura');
    MG.addNews(state, (mine ? 'JUARA LIGA! ' : '') + MG.clubData(split.champion).name +
      ' memenangi Final Liga ' + MG.leagueNameOf(state) + ' ' + state.season +
      ' (' + match.result.homeGoals + '-' + match.result.awayGoals +
      (match.result.penalties ? ', penalti ' + match.result.penalties : '') +
      ') dan menjadi juara musim.', mine ? 'good' : 'info');
  };

  // Liga 4 V2.4.1: 59 klub 4 grup regional (A16/B17/C14/D12).
  // leagueIds user = grupnya saja; grup lain disimulasi latar.
  // Pool tier-4 tetap 59 untuk promosi/degradasi (juara tiap grup promosi).
  MG.LIGA4_GROUP_IDS = ['a', 'b', 'c', 'd'];
  MG.liga4GroupOf = function (clubId) {
    var c = MG.clubData(clubId);
    return c && c.group ? c.group : 'a';
  };
  MG.liga4GroupIds = function (group) {
    return (MG.CLUBS_L4_PLAYABLE || []).filter(function (c) { return c.group === group; })
      .map(function (c) { return c.id; });
  };
  // V3.9 grup Liga 4 tidak menyusut: ukuran target regional tetap
  // (A16/B17/C14/D12). Klub degradasi mengisi defisit target, dan
  // pool lama yang sudah timpang diseimbangkan ulang tiap musim.
  MG.liga4GroupTarget = function () {
    var t = {};
    (MG.LIGA4_GROUPS || []).forEach(function (g) { t[g.id] = g.clubIds.length; });
    return t;
  };
  MG.liga4GroupOfState = function (state, clubId) {
    if (state.liga4GroupAssign && state.liga4GroupAssign[clubId])
      return state.liga4GroupAssign[clubId];
    return MG.liga4GroupOf(clubId);
  };
  MG.liga4GroupSizes = function (state) {
    var sizes = { a:0, b:0, c:0, d:0 };
    ((state.divisionPools || {})[4] || []).forEach(function (id) {
      sizes[MG.liga4GroupOfState(state, id)]++;
    });
    return sizes;
  };
  MG.rebalanceLiga4Groups = function (state) {
    if (!state.divisionPools || !state.divisionPools[4]) return null;
    state.liga4GroupAssign = state.liga4GroupAssign || {};
    var target = MG.liga4GroupTarget();
    var pool = state.divisionPools[4];
    // Klub tanpa grup katalog (degradasi Nusantara) isi defisit dulu.
    pool.forEach(function (cid) {
      var cd = MG.clubData(cid);
      if ((cd && cd.group) || state.liga4GroupAssign[cid]) return;
      var sizes = MG.liga4GroupSizes(state);
      var best = MG.LIGA4_GROUP_IDS.slice().sort(function (a, b) {
        return (sizes[a] - target[a]) - (sizes[b] - target[b]);
      })[0];
      state.liga4GroupAssign[cid] = best;
    });
    // Seimbangkan sisa ketimpangan (termasuk save lama): pindah klub
    // non-user dari grup surplus ke grup defisit sampai target persis.
    var guard = 0;
    while (guard++ < 80) {
      var sizes2 = MG.liga4GroupSizes(state);
      var surplus = MG.LIGA4_GROUP_IDS.filter(function (g) {
        return sizes2[g] > target[g];
      })[0];
      var deficit = MG.LIGA4_GROUP_IDS.filter(function (g) {
        return sizes2[g] < target[g];
      })[0];
      if (!surplus || !deficit) break;
      var movable = pool.filter(function (id) {
        return id !== state.userClubId &&
          MG.liga4GroupOfState(state, id) === surplus;
      }).sort(function (a, b) {
        return (MG.clubData(a).strength || 0) -
          (MG.clubData(b).strength || 0);
      })[0];
      if (!movable) break;
      state.liga4GroupAssign[movable] = deficit;
    }
    return MG.liga4GroupSizes(state);
  };
  MG.ensureClubInstantiated = function (state, rng, clubId) {
    if (state.clubs[clubId]) return state.clubs[clubId];
    var cd = MG.clubData(clubId);
    if (!cd) return null;
    var nextId = nextIdFactory(state);
    state.clubs[clubId] = { id: clubId, elo: 1500 + (cd.strength - 70) * 14,
      squad: MG.makeSquad(rng, cd, nextId), form: [] };
    state.clubs[clubId].squad.forEach(function (pl) {
      if (pl.scouted == null) pl.scouted = clubId === state.userClubId ? 100 : 30;
    });
    return state.clubs[clubId];
  };
  // ---- V3.8 bug kritis: guard skuad minimum + emergency + pinjaman ----
  // Lantai skuad senior yang tidak boleh ditembus aksi lepas/jual/
  // pinjamkan/demosi: total 16, GK 2, DF 4, MF 4, FW 2. Di bawah itu
  // laga mustahil realistis (bug: sisa 6 tanpa kiper tetap menang).
  MG.SQUAD_MIN = { total: 16, GK: 2, DF: 4, MF: 4, FW: 2 };
  MG.squadCounts = function (squad) {
    var c = { total: 0, GK: 0, DF: 0, MF: 0, FW: 0 };
    (squad || []).forEach(function (p) {
      c.total++;
      var g = MG.positionGroup ? MG.positionGroup(p.pos) : p.pos;
      if (c[g] != null) c[g]++;
    });
    return c;
  };
  // Bolehkan pemain ini keluar dari skuad klub? {ok,msg,counts}
  MG.canPlayerLeave = function (state, clubId, playerId) {
    var club = state && state.clubs && state.clubs[clubId];
    if (!club) return { ok: false, msg: 'Klub tidak ditemukan.' };
    var p = (club.squad || []).find(function (x) { return x.id === playerId; });
    if (!p) return { ok: false, msg: 'Pemain tidak ditemukan.' };
    if (p.loanFrom) return { ok: false, msg: p.name +
      ' pemain pinjaman, tidak bisa dilepas/dijual permanen oleh klub peminjam.' };
    var after = MG.squadCounts(club.squad.filter(function (x) {
      return x.id !== playerId;
    }));
    var min = MG.SQUAD_MIN;
    var labels = { total: 'total skuad', GK: 'kiper', DF: 'bek',
      MF: 'gelandang', FW: 'penyerang' };
    var keys = ['total', 'GK', 'DF', 'MF', 'FW'];
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i];
      if (after[k] < min[k]) return { ok: false, counts: after,
        msg: 'Tidak bisa melepas ' + p.name + ': ' + labels[k] +
          ' tinggal ' + after[k] + ' (minimum ' + min[k] +
          '). Datangkan/promosikan pengganti dulu.' };
    }
    return { ok: true, counts: after };
  };
  MG.releasePlayer = function (state, playerId) {
    var club = state.clubs[state.userClubId];
    var p = club && club.squad.find(function (x) { return x.id === playerId; });
    if (!p) return { ok: false, msg: 'Pemain tidak ditemukan.' };
    var guard = MG.canPlayerLeave(state, state.userClubId, playerId);
    if (!guard.ok) return guard;
    var severance = (p.wage || 0) * 3;
    state.balance -= severance;
    if (MG.logFinance) MG.logFinance(state, 'Pesangon pelepasan ' + p.name, -severance);
    club.squad = club.squad.filter(function (x) { return x.id !== playerId; });
    p.listed = false;
    (state.freeAgents = state.freeAgents || []).push(p);
    return { ok: true, msg: p.name + ' dilepas.' };
  };
  // Pemain tersedia untuk laga (tidak cedera/skorsing).
  MG.availableCounts = function (squad) {
    return MG.squadCounts((squad || []).filter(function (p) {
      return p.injury <= 0 && p.suspension <= 0;
    }));
  };
  // Jamin klub bisa menurunkan 11 pemain + kiper asli sebelum laga.
  // Urutan: promosi akademi (user) -> rekrut bebas transfer seposisi
  // -> prospek darurat akademi klub (youth generated berlabel).
  // Tidak pernah soft-lock: selalu berhasil selama katalog klub ada.
  MG.ensureMatchSquad = function (state, rng, clubId) {
    var club = state.clubs[clubId] ||
      MG.ensureClubInstantiated(state, rng, clubId);
    if (!club) return { ok: false, added: [] };
    var added = [];
    var nextId = nextIdFactory(state);
    var cd = MG.clubData(clubId) || { strength: 65, country: state.countryId };
    function need() {
      var c = MG.availableCounts(club.squad);
      if (c.GK < 1) return 'GK';
      // V3.14 regression: total 11 berisi 2 kiper hanya menyisakan
      // 10 pemain lapangan, XI terisi 10 slot (bulk 6 musim Persib).
      // Jamin pemain lapangan >=10 + komposisi minimum, bukan total.
      var outfield = c.total - c.GK;
      if (c.DF < 3) return 'DF';
      if (c.MF < 3) return 'MF';
      if (c.FW < 1) return 'FW';
      if (outfield < 10) {
        if (c.DF < 4) return 'DF';
        if (c.MF < 4) return 'MF';
        if (c.FW < 2) return 'FW';
        return rng.pick(['DF', 'MF', 'MF', 'FW']);
      }
      return null;
    }
    var guard = 0;
    while (need() && guard++ < 20) {
      var pos = need();
      var promoted = null;
      if (clubId === state.userClubId && state.academy) {
        ['u23', 'u19'].forEach(function (level) {
          if (promoted) return;
          var list = state.academy[level] || [];
          var idx = list.findIndex(function (p) {
            return !p.loanOutClubId && p.injury <= 0 &&
              (MG.positionGroup(p.pos) === pos);
          });
          if (idx >= 0) promoted = list.splice(idx, 1)[0];
        });
      }
      if (promoted) {
        promoted.youth = false;
        club.squad.push(promoted);
        added.push(promoted.name + ' (promosi akademi)');
        continue;
      }
      var faIdx = (state.freeAgents || []).findIndex(function (p) {
        return MG.positionGroup(p.pos) === pos && p.injury <= 0;
      });
      if (faIdx >= 0) {
        var fa = state.freeAgents.splice(faIdx, 1)[0];
        fa.contract = Math.max(1, fa.contract || 1);
        fa.listed = false;
        club.squad.push(fa);
        added.push(fa.name + ' (bebas transfer darurat)');
        continue;
      }
      var youth = MG.makePlayer(rng, { id: nextId('p'),
        name: MG.playerName(rng, null, cd.country), pos: pos,
        role: 'youth', strength: cd.strength, homegrown: true });
      youth.age = rng.int(17, 20);
      youth.contract = 2;
      youth.emergencyYouth = true;
      if (MG.scaleSquadFinance) MG.scaleSquadFinance([youth], cd);
      club.squad.push(youth);
      added.push(youth.name + ' (prospek darurat)');
    }
    if (added.length && clubId === state.userClubId && MG.addNews)
      MG.addNews(state, { cat: 'klub', kind: 'warn', importance: 'penting',
        title: 'Skuad darurat sebelum laga',
        body: 'Skuad di bawah minimum laga; klub memanggil: ' +
          added.join(', ') + '. Perpanjang kontrak kiper dan jaga ' +
          'kedalaman skuad agar tidak terulang.' });
    return { ok: !need(), added: added };
  };
  // Kembalikan semua pemain pinjaman ke klub asal (akhir musim).
  // Save lama: pemain yang loanFrom-nya masih tercatat di klub
  // peminjam ikut pulih; yang sudah terhapus permanen tidak bisa
  // direkonstruksi (data hilang) — dicegah mulai sekarang.
  MG.returnLoans = function (state, rng) {
    var returned = [];
    Object.keys(state.clubs || {}).forEach(function (borrowerId) {
      var borrower = state.clubs[borrowerId];
      (borrower.squad || []).slice().forEach(function (p) {
        if (!p.loanFrom || p.loanFrom === borrowerId) return;
        var originId = p.loanFrom;
        borrower.squad = borrower.squad.filter(function (x) {
          return x.id !== p.id;
        });
        p.loanFrom = null; p.loanOption = 0;
        var origin = state.clubs[originId] ||
          MG.ensureClubInstantiated(state, rng, originId);
        if (origin) {
          if (!origin.squad.some(function (x) { return x.id === p.id; }))
            origin.squad.push(p);
        } else {
          (state.freeAgents = state.freeAgents || []).push(p);
        }
        returned.push({ name: p.name, from: borrowerId, to: originId });
        if (MG.recordPlayerHistory)
          MG.recordPlayerHistory(state, p, 'pinjaman-kembali');
      });
    });
    return returned;
  };
  // Regenerasi AI tahunan: intake youth + pelepasan surplus tua +
  // jaminan kedalaman posisi. Dipanggil di nextSeason untuk klub AI.
  MG.aiRegenerateClub = function (state, rng, clubId) {
    var club = state.clubs[clubId];
    var cd = MG.clubData(clubId);
    if (!club || !cd) return null;
    var nextId = nextIdFactory(state);
    var intake = [];
    var counts = MG.squadCounts(club.squad);
    var plan = [];
    if (counts.GK < 3) plan.push('GK');
    // Intake dasar 3-4 prospek/musim: distribusi umur stabil.
    var base = rng.int(1, 2);
    for (var i = 0; i < base; i++)
      plan.push(rng.pick(['DF', 'DF', 'MF', 'MF', 'MF', 'FW', 'FW', 'GK']));
    if (counts.DF < 6) plan.push('DF');
    if (counts.MF < 6) plan.push('MF');
    if (counts.FW < 3) plan.push('FW');
    plan.forEach(function (pos) {
      var y = MG.makePlayer(rng, { id: nextId('p'),
        name: MG.playerName(rng, null, cd.country), pos: pos,
        role: 'youth', strength: cd.strength, homegrown: true });
      y.age = rng.int(16, 20);
      y.contract = rng.int(2, 4);
      y.scouted = 30;
      if (MG.scaleSquadFinance) MG.scaleSquadFinance([y], cd);
      club.squad.push(y);
      intake.push(y);
    });
    // Lepas surplus: skuad >28, yang tertua/terlemah age>=29 keluar
    // ke bebas transfer (bukan hilang). Jaga minimum posisi.
    var released = [];
    var sorted = club.squad.slice().sort(function (a, b) {
      return (b.age - a.age) || (a.rating - b.rating);
    });
    sorted.forEach(function (p) {
      if (club.squad.length <= 30) return;
      if (p.loanFrom) return;
      if (p.age < 31 && club.squad.length <= 32) return;
      if (p.age < 27) return;
      var c = MG.squadCounts(club.squad);
      var g = MG.positionGroup(p.pos);
      if (c[g] <= MG.SQUAD_MIN[g] + 1) return;
      club.squad = club.squad.filter(function (x) { return x.id !== p.id; });
      p.listed = false;
      (state.freeAgents = state.freeAgents || []).push(p);
      released.push(p);
    });
    if ((state.freeAgents || []).length > 120)
      state.freeAgents = state.freeAgents.slice(-120);
    return { intake: intake.length, released: released.length };
  };
  // Spot promosi dari tier -> tier-1 (Indonesia): 3,3,4 (Liga 4: juara 4 grup).
  MG.promotionSpots = function (division) { return division === 4 ? 4 : 3; };

  // Buat karier baru. Sponsor dinegosiasikan setelah karier berjalan.
  MG.newCareer = function (opts) {
    var startClub = MG.allClubData()[opts.clubId];
    var startingDivision = MG.clubDivision(opts.clubId);
    if (!startClub || !startingDivision) throw new Error('Klub tidak ditemukan dalam data kompetisi yang didukung.');
    if (startingDivision === 4 && !(MG.CLUBS_L4_PLAYABLE || []).some(function (c) { return c.id === opts.clubId; }))
      throw new Error('Klub itu arsip regional Liga 4; pilih klub Liga 4 playable (59 klub fase nasional).');
    var startLeague = MG.leagueById ? MG.leagueById(startClub.leagueId) : null;
    var isID = !startClub.country || startClub.country === 'ID' || startClub.country === 'IDN';
    var rng = new MG.RNG(opts.seed || Math.floor(Math.random() * 1e9));
    var state = {
      version: 3, seed: rng.s, nextId: 1,
      manager: opts.manager || 'Bos', difficulty: opts.difficulty || 'normal',
      gameMode: (MG.GAME_MODES && MG.GAME_MODES[opts.gameMode]) ? opts.gameMode : 'normal',
      countryId: isID ? 'ID' : startClub.country, leagueId: startClub.leagueId || 'id-super',
      financeScale: startLeague ? startLeague.financeScale : 1,
      userClubId: opts.clubId, season: 2026, division: startingDivision,
      matchdayIndex: 0, balance: 0, confidence: 70, warnings: 0, failedSeasons: 0,
      clubs: {}, leagueIds: [], fixtures: [], results: [], cup: null, asean: null,
      continental: null, continentalNext: null, worldComp: null, worldCompPrev: null,
      staff: null, staffMarket: [], freeAgents: [], news: [], history: [], retiredPlayers: [], awards: [],
      tactics: { formation: '4-3-3', pressing: 'sedang', tempo: 'sedang', line: 'sedang', width: 'sedang', mentality: 'seimbang', slotPositions: {} },
      lineupOverride: {}, teamSchemes: null, schemeByComp: null,
      subInstruction: null, trainingFocus: 'taktik', ticketPrice: 0,
      facilities: { training: 2, academy: 2, medical: 2, stadium: 2, commercial: 2 },
      facilityQueue: [], sponsor: null, sponsorOffers: [], apparel: null, board: null,
      financeLog: [], transferLog: [], seasonOver: false, sacked: false, jobOffer: null,
      youthMinutes: 0, lastReport: null, transferWindowNote: '',
      matchMode: 'key', liveSpeed: 1, setPieceTakers: null, economyV242: true, commercial: null, academy: null, national: null, media: null,
      tutorial: { seen: false, step: 0, skipped: false }, uxV299: true, uxV2910: true, uxV2911: true,
      language: opts.language === 'en' ? 'en' : (MG.language === 'en' && !opts.language ? 'en' : 'id'), uxV2912: true, uxV38: true, uxV39: true, uxV310: true, uxV311: true, uxV312: true, uxV313: true, uxV314: true,
      worldLeagues: [], scouting: [], aiManagers: {}, clubOverrides: {},
      // V3.0.1 Story berangkat dari Grassroots, terkunci apa pun
      // pilihan onboarding; mode lain bebas pilih tier awal.
      identityInput: Object.assign({}, opts.identity || {}, {
        licenseTier: MG.clampStartLicense
          ? MG.clampStartLicense(opts.gameMode,
              (opts.identity || {}).licenseTier ||
                MG.startLicenseCap(opts.gameMode))
          : ((opts.identity || {}).licenseTier || 'b') }),
      managerIdentity: null,
      cutsceneQueue: [], storyDrama: null, identityV30: true
    };
    var nextId = nextIdFactory(state);
    var diff = MG.DIFFICULTY[state.difficulty];

    // Indonesia: seluruh piramida + ASEAN. Negara asing berpiramida (Eropa
    // tier1+tier2): kedua tier diinstansiasi agar promosi/degradasi nyata.
    // Negara asing satu liga: hanya liga itu (save tetap ramping).
    var instantiate = isID
      ? MG.CLUBS_L1.concat(MG.CLUBS_L2).concat(MG.CLUBS_L3 || []).concat(MG.CLUBS_ASEAN)
          .concat(startingDivision >= 3 ? (MG.CLUBS_L4_PLAYABLE || []) : [])
      : MG.countryLeagues(state.countryId).reduce(function (acc, l) {
          return acc.concat(MG.clubsInLeague(l.id));
        }, []);
    instantiate.forEach(function (c) {
      state.clubs[c.id] = {
        id: c.id, elo: 1500 + (c.strength - 70) * 14,
        squad: MG.makeSquad(rng, c, nextId),
        form: []
      };
    });
    state.divisionPools = isID ? {
      1: MG.CLUBS_L1.map(function (club) { return club.id; }),
      2: MG.CLUBS_L2.map(function (club) { return club.id; }),
      3: (MG.CLUBS_L3 || []).map(function (club) { return club.id; }),
      4: (MG.CLUBS_L4_PLAYABLE || []).map(function (club) { return club.id; })
    } : MG.pyramidPools(state.countryId);
    state.liga4Group = isID && state.division === 4 ? MG.liga4GroupOf(opts.clubId) : null;
    state.leagueIds = (isID && state.division === 4
      ? MG.liga4GroupIds(state.liga4Group)
      : state.divisionPools[state.division] ||
        MG.clubsInLeague(state.leagueId).map(function (c) { return c.id; })).slice();
    state.staff = MG.makeStaffTeam(rng, MG.allClubData()[opts.clubId], nextId);
    state.staffMarket = MG.makeStaffMarket(rng, nextId, state.financeScale, MG.staffMarketContext(state));
    state.staffMarketPhaseKey = MG.staffMarketPhase(state);
    for (var i = 0; i < 14; i++) {
      var pos = rng.pick(['GK','DF','DF','MF','MF','FW']);
      var faStrength = isID ? rng.range(64, 74) : rng.range(startClub.strength - 8, startClub.strength + 2);
      var fa = MG.makePlayer(rng, { id: nextId('p'), name: MG.playerName(rng, null, state.countryId), pos: pos, role: 'squad', strength: faStrength });
      MG.scaleSquadFinance([fa], startClub);
      state.freeAgents.push(fa);
    }

    var club = MG.allClubData()[opts.clubId];
    state.ticketPrice = club.ticket;
    // Dana awal mengikuti ukuran klub, dan minimal menutup sekitar
    // 3,5 bulan gaji+operasional agar klub kecil tidak langsung minus
    // sebelum pemasukan termin pertama cair (V2.4.2).
    var divisionBudgetScale = isID ? (state.division === 1 ? 1 : state.division === 2 ? 0.48 : state.division === 3 ? 0.22 : 0.08) : state.financeScale;
    var modeBoost = MG.modeRules ? MG.modeRules(state).budgetBoost : 1;
    state.balance = Math.round((8 + club.fan * 2.2 + (club.strength - 66) * 0.8) * 1e9 * diff.money * divisionBudgetScale * modeBoost);
    var earlyWageBill = MG.monthlyWageBill(state, opts.clubId);
    var earlyOps = MG.monthlyOpsCost ? MG.monthlyOpsCost(state) : 0;
    state.balance = Math.max(state.balance, Math.round(4 * (earlyWageBill + earlyOps) * diff.money * modeBoost));

    // Tidak ada sponsor otomatis saat membuat karier. Manajer akan menerima dan
    // menegosiasikan penawaran melalui menu Komersial di dalam game.
    state.sponsor = null;
    state.sponsorOffers = [];
    state.apparel = null;

    // Target dewan dari kekuatan klub relatif liga.
    var sorted = state.leagueIds.map(function (id) { return MG.clubData(id); }).sort(function (a, b) { return b.strength - a.strength; });
    var expected = sorted.findIndex(function (c) { return c.id === opts.clubId; }) + 1;
    var wageBill = MG.monthlyWageBill(state, opts.clubId);
    state.board = {
      targetPos: MG.boardTargetFor(state, opts.clubId, state.leagueIds),
      wageBudget: Math.round(wageBill * 1.25),
      youthTarget: 900 // menit pemain U-21 semusim
    };

    if (MG.initWorld) MG.initWorld(state);
    if (MG.ensureManager) MG.ensureManager(state);
    if (MG.ensureMatchSettings) MG.ensureMatchSettings(state);
    Object.keys(state.clubs).forEach(function (cid) {
      state.clubs[cid].squad.forEach(function (p) {
        if (p.scouted == null) p.scouted = cid === state.userClubId ? 100 : 30;
        MG.ensurePlayerHistory(state, p, 'awal-karier');
      });
    });
    state.freeAgents.forEach(function (p) {
      MG.ensurePlayerHistory(state, p, 'awal-karier');
    });
    MG.buildSeason(state, rng);
    MG.ensureTeamSchemes(state);
    state.board.targets = MG.computeBoardTargets(state, null);
    state.board.targetPos = state.board.targets.liga.pos;
    if (MG.ensureCommercial) MG.ensureCommercial(state);
    if (MG.ensureAcademy) MG.ensureAcademy(state);
    if (MG.ensureTransferState) MG.ensureTransferState(state);
    // Timnas Indonesia: struktur + jadwal siklus selalu ada, tetapi
    // kursi pelatih TIDAK pernah diberikan di awal karier (V2.8.2) —
    // satu-satunya jalan adalah tawaran federasi berbasis rating
    // manajer selama karier berjalan. opts.nationalTeam lama diabaikan.
    if (MG.ensureNational) MG.ensureNational(state);
    // Media & lingkungan (V2.5.4): hubungan media, pitch, konferensi pers.
    if (MG.ensureMedia) { MG.ensureMedia(state); MG.maybeCreatePrePress(state); }
    // Suara & getaran (V2.5.5): default menyala, bisa di-mute di Beranda.
    if (MG.ensureFeedbackSettings) MG.ensureFeedbackSettings(state);
    state.sponsorOffers = MG.createSponsorOffers ? MG.createSponsorOffers(state, rng) : [];
    MG.addNews(state, 'Selamat datang di ' + club.name + ', ' + state.manager + '! Target dewan musim ini: ' + MG.boardTargetsText(state) + '. Jaga gaji di bawah ' + MG.fmtRp(state.board.wageBudget) + '/bulan, dan beri ' + state.board.youthTarget + ' menit untuk pemain U-21. Skema Tim A dipakai liga/kontinental, Tim B piala — atur di menu Taktik.');
    MG.addNews(state, 'Belum ada sponsor utama. Direktur Komersial akan mencari penawaran; manajer dapat menegosiasikan kontrak melalui menu Komersial. Hak siar liga cair bertahap.');
    if (MG.GAME_MODES) MG.addNews(state, 'Mode karier: ' + MG.GAME_MODES[state.gameMode].label + '. Rating manajer awal ' + Math.round(state.managerProfile.rating) + ' (' + MG.managerGrade(state.managerProfile.rating) + ') — hasil bagus menaikkan rating dan kualitas tawaran klub.', 'info');
    if (state.gameMode === 'story' && MG.storyChapter(state)) MG.addNews(state, MG.storyChapter(state).title + ' — ' + MG.storyChapter(state).desc, 'info');
    MG.addNews(state, { cat:'klub', kind:'info', importance:'penting',
      title:'Info tidak dobel lagi (V3.11)',
      body:'Angka ringkasan satu baris, Berita satu judul, Kompetisi ' +
        'bertab Klasemen/Piala/Statistik, Skuat dua baris per pemain, ' +
        'kontrak dan tawaran di atas Karier, Save dan bahasa di ' +
        'Pengaturan, nama klub utuh di header.',
      action:{ screen:'berita', label:'Lihat Berita' } });
    MG.addNews(state, { cat:'klub', kind:'info', importance:'penting',
      title:'Lapangan taktik & live rapi (V3.12)',
      body:'Kartu pemain di lapangan taktik kini ramping dan tidak ' +
        'saling tumpuk di semua formasi; nama belakang tampil utuh ' +
        'tanpa patah di tengah kata. Cuaca dan perjalanan jadi satu ' +
        'baris lipatan di atas lapangan. Live match membuka tab ' +
        'Komentar dulu, statistik dan rating di tab sebelahnya. ' +
        'Tab Statistik Kompetisi menampilkan top skor, top assist, ' +
        'dan rating tertinggi liga Anda. Berita terbaru, termasuk ' +
        'ringkasan mingguan, selalu urutan pertama.',
      action:{ screen:'taktik', label:'Lihat Taktik' } });
    MG.addNews(state, { cat:'klub', kind:'info', importance:'penting',
      title:'Cari Pemain satu halaman (V3.13)',
      body:'Transfer, Scouting, dan Marketplace kini satu halaman ' +
        'Cari Pemain dengan tab Jelajah, Prospek, Pasar, Negosiasi, ' +
        'dan Shortlist; semua aksi lama tetap ada di tab terkait. ' +
        'Baris pemain tidak lagi penuh tanda tanya dan persen scout. ' +
        'Menu Lainnya tergrup Klub, Pemain, Kompetisi, Karier, dan ' +
        'Sistem. Rating Tertinggi awal musim tidak kosong lagi.',
      action:{ screen:'caripemain', label:'Buka Cari Pemain' } });
    MG.addNews(state, { cat:'klub', kind:'info', importance:'penting',
      title:'Regression blueprint final (V3.14)',
      body:'Semua halaman, modal, dan live match diaudit ulang di ' +
        'layar 320 sampai 1440px: tidak ada overflow atau teks ' +
        'tertutup, tombol sentuh minimal 44px, kontras terbaca, ' +
        'dan lapangan Taktik utuh di tablet. Save, export/import, ' +
        'dan mode offline ikut diuji. Progres kariermu tidak berubah.',
      action:{ screen:'beranda', label:'Lihat Beranda' } });
    // V3.0 semua mode: sambutan dewan/suporter lalu tanda tangan kontrak.
    if (MG.queueCutscene) {
      MG.queueCutscene(state, { type:'welcome', key:'new-career',
        clubId:state.userClubId });
      MG.signManagerContract(state, { seasons:2, key:'new-career' });
    }
    state.rngState = rng.s;
    return state;
  };

  MG.rng = function (state) {
    var r = new MG.RNG(state.rngState || state.seed || 1);
    return r;
  };
  MG.saveRng = function (state, rng) { state.rngState = rng.s; };

  // ---- Berita v2 (V2.4): kategori, headline+body, logo klub, unread ----
  MG.NEWS_CATS = { hasil:'Hasil', transfer:'Transfer', dewan:'Dewan', media:'Media',
    dunia:'Dunia', story:'Story', klub:'Klub', scout:'Scout', akademi:'Akademi', timnas:'Timnas', ringkasan:'Ringkasan Mingguan' };
  function newsCatGuess(text, kind) {
    var t = String(text || '').toLowerCase();
    if (kind === 'offer' || /tawaran kerja|pindah dari|resmi menjadi manajer/.test(t)) return 'transfer';
    if (/konferensi pers|hubungan media|wartawan/.test(t)) return 'media';
    if (/scout|pemandu bakat/.test(t)) return 'scout';
    if (/bab |story|media menyorot/.test(t)) return 'story';
    if (/dewan|dipecat|peringatan|target musim|bonus dewan|sandbox: target/.test(t)) return 'dewan';
    if (/transfer|deal!|dipinjam|dijual|menawar|rumor|kontrak .* habis dan ia pergi/.test(t)) return 'transfer';
    if (/juara|derby|musim .* selesai|promosi|degradasi|penghargaan|kontinental/.test(t)) return 'hasil';
    if (/kabar |koefisien|pemimpin|dunia|pemilik baru|kesulitan finansial|berpisah dengan|pelatih baru/.test(t)) return 'dunia';
    if (/timnas|garuda|federasi|fifa matchday|piala asia|piala aff|kualifikasi piala dunia/.test(t)) return 'timnas';
    if (/akademi|intake|mentor|u19|u23|prospek|latihan fokus/.test(t)) return 'akademi';
    if (/sponsor|fasilitas|cedera|kartu kuning|pensiun|pinjaman .* selesai|staff/.test(t)) return 'klub';
    return 'media';
  }
  MG.normalizeNewsItem = function (state, n, idx) {
    if (!n || typeof n !== 'object') n = { text: String(n || '') };
    var text = n.body || n.text || n.title || '';
    var title = n.title || String(text).split(/(?<=[.!?])\s/)[0];
    if (title.length > 90) title = title.slice(0, 87) + '…';
    return {
      id: n.id || ('n' + (n.season || state.season || 2026) + '-' + (n.md || 0) + '-' + (idx || 0)),
      cat: MG.NEWS_CATS[n.cat] ? n.cat : newsCatGuess(text, n.kind),
      kind: n.kind || 'info', title: title, body: text, text: text,
      clubId: n.clubId || null, playerId: n.playerId || null,
      importance: n.importance || (['warn','bad','offer'].indexOf(n.kind) >= 0 ? 'penting' : 'rutin'),
      importanceExplicit: !!n.importance,
      read: n.read == null ? true : !!n.read,
      action: n.action || null,
      season: n.season || state.season, md: n.md == null ? state.matchdayIndex : n.md,
      digestPending: !!n.digestPending, digested: !!n.digested,
      digestId: n.digestId || null,
      digestItems: Array.isArray(n.digestItems) ? n.digestItems : null,
      digestCats: Array.isArray(n.digestCats) ? n.digestCats : null,
      seq: n.seq == null ? null : Number(n.seq)
    };
  };
  // V2.9.10: berita rutin tidak lagi membanjiri feed satu-satu. Item
  // rutin tetap tersimpan (arsip tidak hilang) tetapi ditandai
  // digestPending dan disembunyikan dari feed/unread sampai diterbitkan
  // sebagai SATU ringkasan mingguan berkelompok di akhir pekan liga.
  // Berita penting/butuh aksi tetap langsung. Klasifikasi eksplisit
  // importance selalu menang; pola di bawah menangkap juara/final/
  // promosi/degradasi/pemecatan/tawaran/undangan/cedera serius yang
  // oleh pemanggil lama hanya diberi kind good/info.
  MG.newsIsImportant = function (item) {
    if (!item) return false;
    if (item.importanceExplicit && item.importance === 'penting') return true;
    if (item.importanceExplicit && item.importance === 'rutin') return false;
    if (['warn', 'bad', 'offer'].indexOf(item.kind) >= 0) return true;
    if (item.action) return true;
    var t = ((item.title || '') + ' ' + (item.body || item.text || ''))
      .toLowerCase();
    if (/(^|\b)juara\b|menjuarai|runner-up|promosi!|degradasi:|dipecat|memecat|tawaran|undangan melatih|meminta dijual|deadline day|konferensi pers menunggu|bab selesai|lolos piala dunia|lolos ke .*musim depan|musim .* selesai|penghargaan .*:/.test(t))
      return true;
    if (item.cat === 'dewan' && /peringatan|dipecat|target|bonus|pinjaman/.test(t))
      return true;
    if (item.cat === 'timnas' && /juara|runner-up|lolos|gugur|dipecat|memecat|final/.test(t))
      return true;
    return false;
  };
  MG.newsVisible = function (n) {
    return !!n && !n.digestPending && !n.digested;
  };
  MG.pendingDigestNews = function (state) {
    return (state.news || []).filter(function (n) { return n.digestPending; });
  };
  // Terbitkan antrean rutin sebagai satu ringkasan. Idempoten: antrean
  // kosong -> null, tidak ada ringkasan dobel untuk pekan yang sama
  // karena item yang sudah digested tidak pernah masuk antrean lagi.
  MG.flushWeeklyNewsDigest = function (state, label) {
    var pending = MG.pendingDigestNews(state);
    if (!pending.length) return null;
    var items = pending.slice().reverse().map(function (n) {
      return { cat: n.cat, kind: n.kind, title: n.title, body: n.body,
        clubId: n.clubId || null, playerId: n.playerId || null,
        season: n.season, md: n.md };
    });
    var cats = [];
    items.forEach(function (x) { if (cats.indexOf(x.cat) < 0) cats.push(x.cat); });
    var groups = cats.map(function (cat) {
      var rows = items.filter(function (x) { return x.cat === cat; });
      return (MG.NEWS_CATS[cat] || cat) + ' (' + rows.length + '): ' +
        rows.map(function (x) { return x.title; }).join(' • ');
    });
    state.nextId = (state.nextId || 1) + 1;
    var digest = MG.normalizeNewsItem(state, {
      id: 'digest-' + state.nextId, cat: 'ringkasan', kind: 'info',
      importance: 'rutin', read: false, clubId: state.userClubId,
      title: 'Ringkasan mingguan: ' + items.length + ' kabar rutin' +
        (label ? ' — ' + label : ''),
      body: groups.join(' '), digestItems: items, digestCats: cats,
      // V3.12: digest wajib ber-seq (nextId yang sama dengan id-nya)
      // agar tidak tenggelam di bawah item sepekan yang ber-seq.
      seq: state.nextId,
      season: state.season, md: state.matchdayIndex
    }, 0);
    digest.read = false;
    pending.forEach(function (n) {
      n.digestPending = false; n.digested = true; n.digestId = digest.id;
      n.read = true;
    });
    state.news.unshift(digest);
    return digest;
  };
  // addNews(state, 'teks', 'warn') lama tetap jalan; addNews(state, {cat,title,body,...}) baru.
  MG.addNews = function (state, textOrObj, kind) {
    state.news = state.news || [];
    var obj = (textOrObj && typeof textOrObj === 'object')
      ? Object.assign({}, textOrObj)
      : { body: String(textOrObj || ''), kind: kind || 'info' };
    if (obj.read == null) obj.read = false;
    if (!obj.clubId && state.userClubId && ['hasil','dewan','klub','story'].indexOf(obj.cat || newsCatGuess(obj.body, obj.kind)) >= 0)
      obj.clubId = state.userClubId;
    state.nextId = (state.nextId || 1) + 1;
    obj.id = obj.id || ('n' + state.nextId);
    if (obj.seq == null) obj.seq = state.nextId; // V3.11 urutan terbaru
    var item = MG.normalizeNewsItem(state, obj, 0);
    item.read = false;
    if (!MG.newsIsImportant(item) && item.cat !== 'ringkasan') {
      item.importance = 'rutin';
      item.digestPending = true;
    } else if (MG.newsIsImportant(item)) {
      item.importance = 'penting';
    }
    state.news.unshift(item);
    // Retensi 160; penting + antrean ringkasan dipertahankan, arsip
    // rutin lama yang sudah digested dibuang lebih dulu.
    if (state.news.length > 160) {
      var keep = state.news.filter(function (n) {
        return n.importance === 'penting' || n.digestPending || n.cat === 'ringkasan';
      });
      var rest = state.news.filter(function (n) { return keep.indexOf(n) < 0; });
      state.news = keep.concat(rest).slice(0, 160)
        .sort(function (a, b) {
          return (b.season - a.season) || (b.md - a.md) ||
            ((b.seq || 0) - (a.seq || 0));
        });
    }
    return item;
  };
  MG.newsUnreadCount = function (state) {
    return (state.news || []).filter(function (n) {
      return MG.newsVisible(n) && !n.read;
    }).length;
  };
  MG.filterNews = function (state, filter) {
    // V3.11: terbaru selalu pertama (musim, pekan, lalu seq masuk).
    // V3.12: seq hanya dibandingkan bila KEDUA item punya seq. Item
    // lama tanpa seq tidak boleh tenggelam (dulu seq null dianggap
    // -1): urutan array asal (unshift = terbaru di depan) yang
    // menentukan bila salah satu tidak ber-seq.
    var list = (state.news || []).map(function (n, i) {
      var item = MG.normalizeNewsItem(state, n, i);
      item._ord = i;
      return item;
    }).filter(MG.newsVisible).sort(function (a, b) {
      var head = (b.season - a.season) || (b.md - a.md);
      if (head) return head;
      if (a.seq != null && b.seq != null && b.seq !== a.seq)
        return b.seq - a.seq;
      return a._ord - b._ord;
    });
    if (!filter || filter === 'semua') return list;
    if (filter === 'penting') return list.filter(function (n) { return n.importance === 'penting'; });
    if (filter === 'belum') return list.filter(function (n) { return !n.read; });
    return list.filter(function (n) {
      return n.cat === filter ||
        (n.cat === 'ringkasan' && (n.digestCats || []).indexOf(filter) >= 0);
    });
  };
  MG.markNewsRead = function (state, id) {
    var n = (state.news || []).find(function (x) { return x.id === id; });
    if (n) n.read = true;
    return !!n;
  };
  MG.markAllNewsRead = function (state) {
    (state.news || []).forEach(function (n) {
      if (MG.newsVisible(n)) n.read = true;
    });
  };

  // V3.12: pemimpin statistik liga user saja (state.leagueIds), bukan
  // semua klub terinstansiasi (Liga 2/3/ASEAN ikut terhitung di tab
  // Statistik lama sehingga angka liga sendiri tenggelam/0). Rating
  // = rata-rata ratingSum/apps; syarat apps>=3, fallback apps>=1
  // bila belum ada yang mencapai 3 penampilan.
  // V3.13 gap: awal musim (terutama save lama yang statistiknya
  // sudah ter-reset) Rating Tertinggi kosong. Rantai fallback bila
  // belum ada rating musim ini: ratingAvg tersimpan -> rating
  // musim lalu (prevRatingAvg, dicatat saat transisi musim) ->
  // OVR pemain terinstansiasi. ratingSource menandai asal angka
  // agar UI melabeli jujur; tidak kosong bila ada pemain liga.
  // leagueIds kosong (save sangat lama) -> klub terinstansiasi.
  MG.leagueLeaders = function (state) {
    var rows = [];
    var clubIds = (state.leagueIds || []).filter(function (clubId) {
      return state.clubs && state.clubs[clubId];
    });
    if (!clubIds.length && state.clubs)
      clubIds = Object.keys(state.clubs);
    clubIds.forEach(function (clubId) {
      var club = state.clubs[clubId];
      (club.squad || []).forEach(function (pl) {
        var apps = pl.apps || 0;
        var cur = apps > 0 && pl.ratingSum > 0
          ? Math.round((pl.ratingSum / apps) * 10) / 10 : 0;
        var stored = Number(pl.ratingAvg) > 0 && Number(pl.ratingAvg) <= 10
          ? Math.round(Number(pl.ratingAvg) * 10) / 10 : 0;
        var prev = Number(pl.prevRatingAvg) > 0
          ? Math.round(Number(pl.prevRatingAvg) * 10) / 10
          : Number(pl.lastSeasonRatingAvg) > 0
            ? Math.round(Number(pl.lastSeasonRatingAvg) * 10) / 10 : 0;
        rows.push({
          playerId: pl.id, name: pl.name, clubId: clubId, pos: pl.pos,
          goals: pl.goals || 0, assists: pl.assists || 0, apps: apps,
          ratingSum: pl.ratingSum || 0, ovr: pl.rating || 0,
          prevApps: pl.prevApps || 0,
          ratingAvg: cur || stored || prev || pl.rating || 0,
          ratingSource: cur ? 'musim-ini'
            : stored ? 'tersimpan'
            : prev ? 'musim-lalu' : 'ovr'
        });
      });
    });
    function byName(a, b) { return String(a.name).localeCompare(String(b.name)); }
    var scorers = rows.filter(function (r) { return r.goals > 0; })
      .sort(function (a, b) {
        return b.goals - a.goals || b.assists - a.assists || byName(a, b);
      });
    var assisters = rows.filter(function (r) { return r.assists > 0; })
      .sort(function (a, b) {
        return b.assists - a.assists || b.goals - a.goals || byName(a, b);
      });
    var rated = rows.filter(function (r) {
      return r.apps >= 3 && r.ratingSum > 0;
    });
    if (!rated.length) {
      rated = rows.filter(function (r) {
        return r.apps >= 1 && r.ratingSum > 0;
      });
    }
    if (!rated.length) {
      // Awal musim: pakai tier fallback tertinggi yang tersedia
      // (satu tier saja agar skala angka tidak tercampur).
      var tiers = ['tersimpan', 'musim-lalu', 'ovr'];
      for (var i = 0; i < tiers.length && !rated.length; i++) {
        rated = rows.filter(function (r) {
          return r.ratingSource === tiers[i] && r.ratingAvg > 0;
        });
      }
    }
    rated.sort(function (a, b) {
      return b.ratingAvg - a.ratingAvg || b.apps - a.apps || byName(a, b);
    });
    return { scorers: scorers, assisters: assisters, rated: rated };
  };

  MG.monthlyWageBill = function (state, clubId) {
    var players = state.clubs[clubId].squad.reduce(function (s, p) { return s + p.wage; }, 0);
    if (clubId === state.userClubId && state.staff) {
      players += Object.values(state.staff).reduce(function (s, st) { return s + st.wage; }, 0);
    }
    return players;
  };

  // Kalender: 34 pekan liga (Agustus-Mei), Piala Indonesia & ASEAN Cup disisipkan.
  MG.buildSeason = function (state, rng) {
    // Liga rounds:1 (Argentina 30/36 klub) memakai satu putaran agar
    // kalender musim tetap masuk akal; liga lain double round-robin.
    var seasonLeague = MG.leagueById ? MG.leagueById(state.leagueId) : null;
    var rounds = MG.roundRobin(state.leagueIds, seasonLeague && seasonLeague.rounds === 1 ? 1 : 2);
    // Apertura/Clausura (V2.6.2): Argentina/Uruguay/Kolombia tier-1.
    var splitSeason = MG.isSplitSeasonCountry(state.countryId) && state.division === 1;
    var aperturaRounds = splitSeason ? Math.ceil(rounds.length / 2) : 0;
    state.splitSeason = splitSeason ? {
      season: state.season, countryId: state.countryId,
      aperturaRounds: aperturaRounds, totalRounds: rounds.length,
      aperturaChampion: null, clausuraChampion: null,
      champion: null, finalPlayed: false
    } : null;
    var fixtures = [];
    var start = new Date(state.season, 7, 8); // 8 Agustus
    var dayOffsets = [0, 1, 2, 1, 0, 2, 1]; // Jumat/Sabtu/Minggu bervariasi
    var times = ['15:30', '19:00', '19:30', '20:00'];
    rounds.forEach(function (round, i) {
      var date = new Date(start.getTime() + i * 7 * 864e5);
      // Jeda internasional & akhir tahun: pekan digeser seminggu.
      if (i >= 6) date = new Date(date.getTime() + 7 * 864e5);
      if (i >= 17) date = new Date(date.getTime() + 14 * 864e5);
      if (i >= 26) date = new Date(date.getTime() + 7 * 864e5);
      var phase = splitSeason ? (i < aperturaRounds ? 'apertura' : 'clausura') : null;
      fixtures.push({
        type: 'liga', round: i + 1, phase: phase, date: date.toISOString().slice(0, 10),
        label: MG.leagueNameOf(state) + (phase
          ? ' ' + (phase === 'apertura' ? 'Apertura' : 'Clausura') +
            ' Pekan ' + (phase === 'apertura' ? i + 1 : i - aperturaRounds + 1)
          : ' Pekan ' + (i + 1)),
        matches: round.map(function (m, j) {
          var d = new Date(date.getTime() + dayOffsets[(i + j) % dayOffsets.length] * 864e5);
          return { homeId: m[0], awayId: m[1], date: d.toISOString().slice(0, 10), time: times[(i + j) % times.length], played: false, result: null };
        })
      });
    });
    // Piala domestik: 16 besar -> final (Indonesia: Piala Indonesia; liga asing:
    // Piala Domestik sederhana). Posisi sisipan proporsional ke jumlah pekan.
    var cupName = MG.isIndonesia(state) ? 'Piala Indonesia' : 'Piala Domestik';
    var cupPool = state.leagueIds.slice(0, Math.min(16, state.leagueIds.length - (state.leagueIds.length % 2)));
    state.cup = { name: cupName, stage: '16 Besar', alive: cupPool, winner: null, results: [] };
    if (state.cup.alive.indexOf(state.userClubId) < 0 && state.cup.alive.length) state.cup.alive[state.cup.alive.length - 1] = state.userClubId;
    var totalRounds = fixtures.length;
    var cupStages = cupPool.length >= 16 ? ['16 Besar','Perempat Final','Semifinal','Final']
      : cupPool.length >= 8 ? ['Perempat Final','Semifinal','Final'] : ['Semifinal','Final'];
    cupStages.forEach(function (stage, idx) {
      var after = Math.min(totalRounds - 1, Math.floor(totalRounds * (idx + 1) / (cupStages.length + 1)));
      fixtures.splice(after + 1 + idx, 0, { type: 'piala', round: idx + 1, label: cupName + ' ' + stage, date: fixtures[Math.min(after + idx, fixtures.length - 1)].date, matches: [], generated: false });
    });
    // V2.9.4: ASEAN Cup lama digantikan ASEAN Club Championship +
    // ACL Elite/Two yang dimainkan sebagai kompetisi kontinental.
    // state.asean dipertahankan hanya untuk kompatibilitas save/riwayat.
    state.asean = { name: 'ASEAN Club Championship', qualified: false,
      stage: null, winner: null, results: [] };
    // Semua kompetisi kontinental (V2.9.4): turnamen musim ini dibuat
    // di sini; bila klub user lolos salah satunya, 14 ronde tengah
    // pekan (+3 ronde CWC) disisipkan di sela jadwal liga. Bila tidak,
    // semuanya berjalan sebagai dunia latar berstatistik.
    if (MG.setupContinentalSeason) {
      var contEntries = MG.setupContinentalSeason(state, rng, fixtures) || [];
      contEntries.forEach(function (entry) { fixtures.push(entry); });
    }
    if (splitSeason) {
      var lastLeague = fixtures.filter(function (f) { return f.type === 'liga'; }).pop();
      var finalDate = lastLeague
        ? new Date(new Date(lastLeague.date + 'T12:00:00').getTime() + 7 * 864e5)
        : new Date(state.season + 1, 4, 20);
      fixtures.push({ type: 'final-liga', round: 1, phase: 'final',
        label: 'Final Liga ' + MG.leagueNameOf(state) + ' (Juara Apertura vs Juara Clausura)',
        date: finalDate.toISOString().slice(0, 10), matches: [], generated: false });
    }
    // V2.9.8: kompetisi semua negara (klasemen/cup/super cup latar)
    // dibuat awal musim; super cup negara user DIMAINKAN sebagai
    // fixture pembuka bila klub user pesertanya (juara liga vs juara
    // piala musim lalu), selain itu berjalan latar.
    if (MG.ensureWorldComp) {
      var wc298 = MG.ensureWorldComp(state);
      var superEntry = wc298 && wc298.superCups[state.countryId];
      if (superEntry && !superEntry.played &&
          (superEntry.homeId === state.userClubId ||
           superEntry.awayId === state.userClubId)) {
        var oppId = superEntry.homeId === state.userClubId
          ? superEntry.awayId : superEntry.homeId;
        if (MG.ensureClubInstantiated) MG.ensureClubInstantiated(state, rng, oppId);
        var superDate = new Date(state.season, 7, 1);
        fixtures.push({ type: 'supercup', round: 1,
          label: superEntry.name + ' (juara liga vs juara piala)',
          date: superDate.toISOString().slice(0, 10),
          matches: [{ homeId: superEntry.homeId, awayId: superEntry.awayId,
            date: superDate.toISOString().slice(0, 10), time: '19:30',
            played: false, result: null, knockout: true, neutral: true }],
          generated: true });
      }
    }
    fixtures.sort(function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : 0; });
    state.fixtures = fixtures;
    state.results = [];
    state.matchdayIndex = 0;
    state.seasonOver = false;
  };

  MG.transferWindowOpen = function (state) {
    var md = state.matchdayIndex;
    // Jendela pramusim/awal (matchday 0-6) & paruh musim (sekitar pekan 17-21).
    return md <= 6 || (md >= 19 && md <= 24);
  };

  // V2.8.3: fokus tugas per peran, diubah dari kartu staff. Setiap fokus
  // adalah trade-off nyata dan transparan di MG.staffEffects (bukan label).
  MG.STAFF_FOCUS = {
    commercial: [
      { key: 'sponsor', label: 'Fokus Sponsor', desc: 'Nilai sponsor +3%, merchandise -2%.' },
      { key: 'merch', label: 'Fokus Merchandise', desc: 'Merchandise +4%, nilai sponsor -2%.' }
    ],
    headcoach: [
      { key: 'pengembangan', label: 'Fokus Pengembangan', desc: 'Perkembangan pemain +4%, bonus taktik laga sedikit turun.' },
      { key: 'hasil', label: 'Fokus Hasil Laga', desc: 'Bonus taktik laga naik, perkembangan pemain -3%.' }
    ],
    assistant: [
      { key: 'latihan', label: 'Fokus Latihan', desc: 'Perkembangan pemain +2%.' },
      { key: 'pemulihan', label: 'Fokus Pemulihan', desc: 'Pemulihan stamina +0,5/pekan.' }
    ],
    gkcoach: [
      { key: 'pengembangan', label: 'Fokus Pengembangan', desc: 'Perkembangan kiper +4%.' },
      { key: 'laga', label: 'Fokus Hari Laga', desc: 'Bonus pertahanan dari kiper naik di laga.' }
    ],
    fitness: [
      { key: 'pemulihan', label: 'Fokus Pemulihan', desc: 'Pemulihan stamina +1/pekan.' },
      { key: 'pencegahan', label: 'Fokus Pencegahan', desc: 'Risiko cedera -5%.' }
    ],
    physio: [
      { key: 'rehabilitasi', label: 'Fokus Rehabilitasi', desc: 'Cedera pulih 1 pekan lebih cepat (rating medis ≥70).' },
      { key: 'pencegahan', label: 'Fokus Pencegahan', desc: 'Risiko cedera -8%.' }
    ],
    scout: [
      { key: 'akurat', label: 'Fokus Akurasi', desc: 'Kesalahan penilaian pemain berkurang 1 rating.' },
      { key: 'potensi', label: 'Fokus Potensi Muda', desc: 'Kualitas prospek akademi +1, penilaian pemain sedikit meleset.' }
    ],
    academy: [
      { key: 'kualitas', label: 'Fokus Kualitas', desc: 'Kualitas prospek akademi +2.' },
      { key: 'pengembangan', label: 'Fokus Pengembangan', desc: 'Perkembangan pemain muda +2% lewat latihan.' }
    ],
    analyst: [
      { key: 'serangan', label: 'Fokus Serangan', desc: 'Bonus serangan dari analisis lawan naik.' },
      { key: 'bertahan', label: 'Fokus Bertahan', desc: 'Bonus pertahanan dari analisis lawan naik.' }
    ],
    ops: [
      { key: 'hemat', label: 'Fokus Hemat', desc: 'Biaya operasional -5%, kelelahan perjalanan sedikit naik.' },
      { key: 'perjalanan', label: 'Fokus Perjalanan', desc: 'Kelelahan perjalanan -8%, biaya operasional sedikit naik.' }
    ]
  };
  MG.staffFocusOf = function (state, roleKey) {
    var opts = MG.STAFF_FOCUS[roleKey] || [];
    var f = state.staffFocus && state.staffFocus[roleKey];
    var valid = opts.some(function (o) { return o.key === f; });
    // V2.9.10: fokus 'seimbang' berefek nol dihapus; save lama jatuh
    // ke fokus berefek pertama peran itu.
    return valid ? f : (opts[0] ? opts[0].key : null);
  };
  MG.TRAINING_FOCUS_KEYS = ['pemuda', 'fisik', 'taktik'];
  MG.trainingFocusOf = function (state) {
    return MG.TRAINING_FOCUS_KEYS.indexOf(state && state.trainingFocus) >= 0
      ? state.trainingFocus : 'taktik';
  };
  MG.setStaffFocus = function (state, roleKey, focusKey) {
    var opts = MG.STAFF_FOCUS[roleKey] || [];
    var opt = opts.find(function (o) { return o.key === focusKey; });
    if (!opt) return { ok: false, msg: 'Fokus tugas tidak dikenal.' };
    state.staffFocus = state.staffFocus || {};
    state.staffFocus[roleKey] = focusKey;
    var role = MG.STAFF_ROLES.find(function (r) { return r.key === roleKey; });
    return { ok: true, msg: 'Fokus ' + (role ? role.name : roleKey) + ': ' + opt.label + '. ' + opt.desc };
  };

  // Efek staff yang nyata, dihitung di satu tempat.
  MG.staffEffects = function (state) {
    var s = state.staff;
    var commercialSkill = s.commercial.skills || {};
    var commercialRating = clamp(Math.round(s.commercial.rating * 0.45 + (commercialSkill.sponsorshipSales || s.commercial.rating) * 0.25 + (commercialSkill.marketing || s.commercial.rating) * 0.15 + (commercialSkill.fanEngagement || s.commercial.rating) * 0.1 + (s.commercial.reputation || s.commercial.rating) * 0.05), 35, 98);
    var coachSkill = s.headcoach.skills || {};
    var coachingRating = clamp(Math.round(s.headcoach.rating * 0.55 + (coachSkill.youthDevelopment || s.headcoach.rating) * 0.2 + (coachSkill.technicalCoaching || s.headcoach.rating) * 0.15 + (s.headcoach.reputation || s.headcoach.rating) * 0.1), 35, 98);
    var fx = {
      commercial: commercialRating, // sponsor/tiket/merch
      coach: s.headcoach.rating, assistant: s.assistant.rating,
      gk: s.gkcoach.rating, fitness: s.fitness.rating, physio: s.physio.rating,
      scout: s.scout.rating, academy: s.academy.rating,
      analyst: s.analyst.rating, ops: s.ops.rating,
      sponsorMult: 0.8 + commercialRating / 250,
      occupancyBonus: (commercialRating - 55) * 0.0018,
      merchMult: 0.7 + commercialRating / 160,
      devMult: 0.65 + coachingRating / 130 + s.assistant.rating / 400 + state.facilities.training * 0.06,
      gkDevMult: 0.7 + s.gkcoach.rating / 140,
      injuryRisk: clamp(1.25 - s.physio.rating / 160 - state.facilities.medical * 0.05, 0.45, 1.3),
      recoveryBonus: s.physio.rating >= 75 ? 1 : 0,
      staminaRecovery: 8 + s.fitness.rating / 9,
      scoutError: Math.max(0, Math.round((82 - s.scout.rating) / 7)),
      analystBonus: (s.analyst.rating - 55) * 0.012,
      analystDefBonus: 0,
      opsCostMult: clamp(1.18 - s.ops.rating / 220, 0.72, 1.15),
      travelMult: clamp(1.2 - s.ops.rating / 200, 0.7, 1.15),
      academyQuality: 52 + s.academy.rating * 0.22 + state.facilities.academy * 2.2
    };
    // V2.8.3 fokus tugas: trade-off kecil yang persis seperti label kartunya.
    var F = function (role) { return MG.staffFocusOf(state, role); };
    if (F('commercial') === 'sponsor') { fx.sponsorMult *= 1.03; fx.merchMult *= 0.98; }
    if (F('commercial') === 'merch') { fx.merchMult *= 1.04; fx.sponsorMult *= 0.98; }
    if (F('headcoach') === 'pengembangan') { fx.devMult *= 1.04; fx.coach -= 2; }
    if (F('headcoach') === 'hasil') { fx.coach += 2; fx.devMult *= 0.97; }
    if (F('assistant') === 'latihan') fx.devMult *= 1.02;
    if (F('assistant') === 'pemulihan') fx.staminaRecovery += 0.5;
    if (F('gkcoach') === 'pengembangan') fx.gkDevMult *= 1.04;
    if (F('gkcoach') === 'laga') fx.gk += 2;
    if (F('fitness') === 'pemulihan') fx.staminaRecovery += 1;
    if (F('fitness') === 'pencegahan') fx.injuryRisk *= 0.95;
    if (F('physio') === 'rehabilitasi' && s.physio.rating >= 70) fx.recoveryBonus = 1;
    if (F('physio') === 'pencegahan') fx.injuryRisk *= 0.92;
    if (F('scout') === 'akurat') fx.scoutError = Math.max(0, fx.scoutError - 1);
    if (F('scout') === 'potensi') { fx.academyQuality += 1; fx.scoutError += 1; }
    if (F('academy') === 'kualitas') fx.academyQuality += 2;
    if (F('academy') === 'pengembangan') fx.devMult *= 1.02;
    if (F('analyst') === 'serangan') fx.analystBonus += 0.05;
    if (F('analyst') === 'bertahan') fx.analystDefBonus += 0.05;
    if (F('ops') === 'hemat') { fx.opsCostMult *= 0.95; fx.travelMult *= 1.03; }
    if (F('ops') === 'perjalanan') { fx.travelMult *= 0.92; fx.opsCostMult *= 1.03; }
    fx.injuryRisk = clamp(fx.injuryRisk, 0.4, 1.35);
    return fx;
  };

  MG.clubData = function (id) { return MG.allClubData()[id]; };

  // ---- V2.9.5 skema Tim A/B/C per kompetisi ------------------------------
  // Tiap skema punya susunan XI sendiri (override per slot, aturan
  // dropdown posisi V2.9.2 tetap). Pemetaan kompetisi -> skema:
  // default Liga/Kontinental/Final Liga = Tim A, Piala = Tim B.
  // Kompetisi kontinental spesifik (ucl/acl-two/dll) bisa dipetakan
  // sendiri; bila tidak, ikut pemetaan 'kontinental'.
  MG.SCHEME_KEYS = ['A', 'B', 'C'];
  MG.ensureTeamSchemes = function (state) {
    if (!state.teamSchemes || typeof state.teamSchemes !== 'object')
      state.teamSchemes = {};
    MG.SCHEME_KEYS.forEach(function (k) {
      if (!state.teamSchemes[k] || typeof state.teamSchemes[k] !== 'object')
        state.teamSchemes[k] = { lineup: {} };
      if (!state.teamSchemes[k].lineup) state.teamSchemes[k].lineup = {};
    });
    // Migrasi: lineupOverride lama = Tim A.
    if (state.lineupOverride && Object.keys(state.lineupOverride).length &&
        !Object.keys(state.teamSchemes.A.lineup).length)
      state.teamSchemes.A.lineup = Object.assign({}, state.lineupOverride);
    state.lineupOverride = state.teamSchemes.A.lineup;
    if (!state.schemeByComp || typeof state.schemeByComp !== 'object')
      state.schemeByComp = {};
    var defaults = { liga: 'A', piala: 'B', kontinental: 'A',
      'final-liga': 'A', asean: 'B' };
    Object.keys(defaults).forEach(function (k) {
      if (MG.SCHEME_KEYS.indexOf(state.schemeByComp[k]) < 0)
        state.schemeByComp[k] = defaults[k];
    });
    return state.teamSchemes;
  };
  MG.schemeForMatch = function (state, md, match) {
    MG.ensureTeamSchemes(state);
    if (md && md.type === 'kontinental' && match && match.comp &&
        MG.SCHEME_KEYS.indexOf(state.schemeByComp[match.comp]) >= 0)
      return state.schemeByComp[match.comp];
    var type = md ? md.type : 'liga';
    return state.schemeByComp[type] || 'A';
  };
  MG.setSchemeForComp = function (state, compKey, scheme) {
    MG.ensureTeamSchemes(state);
    if (MG.SCHEME_KEYS.indexOf(scheme) < 0)
      return { ok: false, msg: 'Skema tidak dikenal.' };
    state.schemeByComp[compKey] = scheme;
    return { ok: true, msg: 'Kompetisi itu memakai Tim ' + scheme + '.' };
  };
  MG.schemeLineup = function (state, scheme) {
    MG.ensureTeamSchemes(state);
    return state.teamSchemes[scheme] ? state.teamSchemes[scheme].lineup : {};
  };

  // ---- V3.2 validasi & perbaikan kuota asing lineup ----------------------
  MG.validateLineup = function (state, clubId, xi, bench) {
    if (MG.lineupRuleStatus) return MG.lineupRuleStatus(state, clubId, xi, bench);
    return { ok: true, counts: {}, warnings: [], violations: [], msg: '' };
  };
  // Perbaiki XI/bench yang melanggar kuota asing: tukar pemain asing
  // (rating terendah di slotnya) dengan pemain lokal segrup posisi dari
  // bench/skuat. Slot formasi & GK tidak berubah grupnya.
  MG.enforceLineupRules = function (state, clubId, picked) {
    if (!picked || !picked.xi || !MG.squadRuleFor) return picked;
    var rule = MG.squadRuleFor(state, clubId);
    if (rule.maxForeignXI == null && rule.maxForeignMatchday == null)
      return picked;
    var squad = ((state.clubs || {})[clubId] || {}).squad || [];
    var xi = picked.xi.slice(), bench = (picked.bench || []).slice();
    function foreign(p) { return MG.isForeignPlayer(p, rule); }
    function groupOf(slot) {
      return MG.positionGroup ? MG.positionGroup(slot) : slot;
    }
    function foreignCount(list) {
      return list.filter(function (e) {
        return foreign(e.player || e);
      }).length;
    }
    var guard = 0;
    while (rule.maxForeignXI != null &&
        foreignCount(xi) > rule.maxForeignXI && guard++ < 11) {
      var inXi = {}; xi.forEach(function (e) { inXi[e.player.id] = 1; });
      var swapped = false;
      var order = xi.map(function (e, i) { return i; })
        .filter(function (i) { return foreign(xi[i].player); })
        .sort(function (a, b) { return xi[a].player.rating - xi[b].player.rating; });
      for (var oi = 0; oi < order.length && !swapped; oi++) {
        var idx = order[oi], slot = xi[idx].slot;
        var cand = bench.concat(squad.filter(function (p) {
          return !inXi[p.id] && bench.indexOf(p) < 0;
        })).filter(function (p) {
          return p && !foreign(p) && p.injury <= 0 && p.suspension <= 0 &&
            (slot === 'GK') === (p.pos === 'GK') &&
            groupOf(p.pos) === groupOf(slot);
        }).sort(function (a, b) { return b.rating - a.rating; })[0];
        if (!cand) continue;
        var out = xi[idx].player;
        xi[idx] = { player: cand, slot: slot };
        bench = bench.filter(function (p) { return p.id !== cand.id; });
        bench.push(out);
        swapped = true;
      }
      if (!swapped) break; // tidak ada lokal seposisi: biarkan, status melapor
    }
    if (rule.maxForeignMatchday != null) {
      var inXi2 = {}; xi.forEach(function (e) { inXi2[e.player.id] = 1; });
      bench.sort(function (a, b) { return b.rating - a.rating; });
      var kept = [], foreignMd = foreignCount(xi);
      bench.forEach(function (p) {
        if (foreign(p) && foreignMd >= rule.maxForeignMatchday) return;
        if (foreign(p)) foreignMd++;
        kept.push(p);
      });
      // Isi bench dari lokal skuat yang belum terpilih.
      squad.filter(function (p) {
        return !inXi2[p.id] && kept.indexOf(p) < 0 && !foreign(p) &&
          p.injury <= 0 && p.suspension <= 0;
      }).sort(function (a, b) { return b.rating - a.rating; })
        .forEach(function (p) { if (kept.length < 9) kept.push(p); });
      bench = kept.slice(0, 9);
    }
    return { xi: xi, bench: bench, scheme: picked.scheme || null };
  };

  // ---- V3.2 Reset XI per basis -------------------------------------------
  // basis: rating | minutes | morale | stamina | youth | mixed.
  // Skor benar-benar berbeda per basis; kandidat termasuk akademi
  // U19/U23 (yang terpilih dipromosikan ke tim utama bila registrasi
  // mengizinkan). Slot formasi aktif dipertahankan, GK tetap GK,
  // kuota asing XI dihormati selama ada alternatif lokal.
  MG.RESET_XI_BASES = ['rating', 'minutes', 'morale', 'stamina', 'youth', 'mixed'];
  MG.resetSchemeXI = function (state, scheme, basis) {
    MG.ensureTeamSchemes(state);
    scheme = MG.SCHEME_KEYS.indexOf(scheme) >= 0 ? scheme : 'A';
    basis = MG.RESET_XI_BASES.indexOf(basis) >= 0 ? basis : 'rating';
    var formation = state.tactics ? state.tactics.formation : '4-3-3';
    var slots = MG.effectiveFormationSlots(formation,
      state.tactics ? state.tactics.slotPositions : null);
    var squad = (state.clubs[state.userClubId] || {}).squad || [];
    var academy = [];
    if (MG.ensureAcademy) {
      var ac = MG.ensureAcademy(state);
      if (ac) academy = (ac.u23 || []).concat(ac.u19 || [])
        .filter(function (p) { return !p.loanOutClubId && p.age >= 16; });
    }
    var academyIds = {};
    academy.forEach(function (p) { academyIds[p.id] = 1; });
    var candidates = squad.concat(academy).filter(function (p) {
      return p.injury <= 0 && p.suspension <= 0;
    });
    var maxMinutes = Math.max.apply(null,
      candidates.map(function (p) { return p.minutes || 0; }).concat([1]));
    function score(p, slot) {
      var eff = MG.effRating ? MG.effRating(p, slot) : p.rating;
      var fit = MG.playerFitsSlot && MG.playerFitsSlot(p, slot) ? 0 : -1000;
      var base;
      if (basis === 'rating') base = eff * 2 + (p.form || 65) * 0.05;
      else if (basis === 'minutes')
        // Beri menit ke yang kurang bermain (rotasi), bukan yang
        // sudah paling banyak menitnya.
        base = eff * 0.35 + (1 - (p.minutes || 0) / maxMinutes) * 70;
      else if (basis === 'morale')
        // Angkat moral yang turun dengan memberi kesempatan main.
        base = eff * 0.35 + (100 - (p.morale || 60)) * 0.8;
      else if (basis === 'stamina')
        // Yang staminanya turun diistirahatkan: pilih paling bugar.
        base = eff * 0.35 + (p.fitness == null ? 90 : p.fitness) * 0.8 -
          (p.workload || 0) * 3;
      else if (basis === 'youth')
        base = eff * 0.3 + Math.max(0, 30 - p.age) * 3.5 +
          Math.max(0, (p.potential || p.rating) - p.rating) * 1.6 +
          (academyIds[p.id] ? 14 : 0);
      else // mixed: seimbang rating/moral/stamina/menit/potensial
        base = eff * 1.1 + (p.morale || 60) * 0.18 +
          (p.fitness == null ? 90 : p.fitness) * 0.18 +
          ((p.minutes || 0) / maxMinutes) * 12 +
          Math.max(0, (p.potential || p.rating) - p.rating) * 0.5 +
          (academyIds[p.id] ? 4 : 0);
      return base + fit;
    }
    var rule = MG.squadRuleFor ? MG.squadRuleFor(state, state.userClubId) : null;
    var used = {}, result = new Array(slots.length), foreignXI = 0;
    var pendingPromotions = [];
    var order = slots.map(function (s2, i) { return i; }).sort(function (a, b) {
      var pa = MG.POS_ORDER ? MG.POS_ORDER[slots[a]] : 0;
      var pb = MG.POS_ORDER ? MG.POS_ORDER[slots[b]] : 0;
      return (pa == null ? 9 : pa) - (pb == null ? 9 : pb);
    });
    order.forEach(function (idx) {
      var slot = slots[idx];
      var pool = candidates.filter(function (p) {
        return !used[p.id] && (slot === 'GK') === (p.pos === 'GK');
      });
      // Kuota asing XI: lewati asing bila kuota penuh & ada lokal.
      if (rule && rule.maxForeignXI != null && foreignXI >= rule.maxForeignXI) {
        var locals = pool.filter(function (p) {
          return !MG.isForeignPlayer(p, rule);
        });
        if (locals.length) pool = locals;
      }
      pool.sort(function (a, b) {
        return score(b, slot) - score(a, slot) || b.rating - a.rating;
      });
      var chosen = null;
      for (var i = 0; i < pool.length; i++) {
        var cand = pool[i];
        if (academyIds[cand.id] && MG.squadRuleStatus) {
          // Hitung promosi pending agar total tidak melewati cap skuad/
          // kuota asing registrasi.
          var simState = { userClubId: state.userClubId,
            leagueId: state.leagueId, countryId: state.countryId,
            clubs: {} };
          simState.clubs[state.userClubId] = {
            squad: squad.concat(pendingPromotions) };
          if (!MG.canRegisterPlayer(simState, state.userClubId, cand).ok)
            continue;
        }
        chosen = cand; break;
      }
      if (!chosen && pool.length) chosen = pool[0];
      if (chosen) {
        used[chosen.id] = 1;
        if (academyIds[chosen.id]) pendingPromotions.push(chosen);
        if (rule && MG.isForeignPlayer(chosen, rule)) foreignXI++;
        result[idx] = { player: chosen, slot: slot,
          score: Math.round(score(chosen, slot) * 10) / 10,
          academy: !!academyIds[chosen.id] };
      }
    });
    var xi = result.filter(Boolean);
    if (xi.length < 11)
      return { ok: false, scheme: scheme, basis: basis, xi: xi,
        msg: 'Kandidat tidak cukup untuk XI penuh (' + xi.length + '/11).' };
    // Promosikan pemain akademi terpilih agar benar-benar bisa dimainkan
    // lewat lineupOverride (yang hanya membaca skuad utama).
    var promoted = [];
    xi.forEach(function (e) {
      if (!e.academy) return;
      if (MG.promoteAcademyPlayer) {
        var res = MG.promoteAcademyPlayer(state, e.player.id);
        if (res.ok) promoted.push(e.player.id);
      }
    });
    var lineup = {};
    result.forEach(function (e, i) { if (e) lineup[i] = e.player.id; });
    state.teamSchemes[scheme].lineup = lineup;
    if (scheme === 'A') state.lineupOverride = lineup;
    var status = MG.validateLineup(state, state.userClubId, xi, []);
    return { ok: true, scheme: scheme, basis: basis, formation: formation,
      slots: slots.slice(), xi: xi, lineup: lineup, promoted: promoted,
      warnings: status.warnings, violations: status.violations,
      msg: 'XI Tim ' + scheme + ' direset basis ' + basis + ' (' +
        formation + ')' + (promoted.length
          ? ', ' + promoted.length + ' pemain akademi dipromosikan' : '') + '.' };
  };

  // ---- V2.9.5 pembaruan nilai pasar berkala ------------------------------
  // Dipanggil tiap 4 matchday untuk semua klub terinstansiasi + bebas
  // transfer. Nilai bergerak menuju target dinamis maks +-14% sekali
  // update (wajar, tidak melonjak liar). Berita hanya perubahan besar
  // pemain bintang klub user, maks 2 per update.
  MG.updateDynamicValues = function (state, opts) {
    opts = opts || {};
    var news = [];
    Object.keys(state.clubs || {}).forEach(function (clubId) {
      var squad = state.clubs[clubId].squad || [];
      var teamMatches = MG.teamMatchesPlayed(squad);
      if (teamMatches < 3) return;
      var club = MG.clubData(clubId);
      squad.forEach(function (pl) {
        if (!pl.value) return;
        var target = MG.dynamicMarketValue(pl, club, teamMatches);
        var ratio = clamp(target / pl.value, 0.86, 1.14);
        var next = Math.max(25e6, Math.round(pl.value * ratio / 25e6) * 25e6);
        var pct = Math.round((next / pl.value - 1) * 1000) / 10;
        pl.valueTrendPct = pct;
        pl.perfFactor = MG.performanceFactor(pl, teamMatches);
        if (next !== pl.value) {
          var clauseRatio = pl.releaseClause && pl.value
            ? clamp(pl.releaseClause / pl.value, 1.2, 3) : 2;
          pl.value = next;
          pl.releaseClause = Math.round(next * clauseRatio / 25e6) * 25e6;
          if (clubId === state.userClubId) MG.recordPlayerHistory(state, pl, 'nilai-pasar');
          else MG.ensurePlayerHistory(state, pl, 'nilai-pasar');
        } else MG.ensurePlayerHistory(state, pl, 'nilai-pasar');
        if (clubId === state.userClubId && Math.abs(pct) >= 10 &&
            (pl.rating >= 80 || (MG.playerTier && MG.playerTier(pl).star)))
          news.push({ p: pl, pct: pct });
      });
    });
    (state.freeAgents || []).forEach(function (pl) {
      // Bebas transfer lama tidak main: nilai meluruh perlahan.
      if (pl.value) {
        pl.value = Math.max(25e6, Math.round(pl.value * 0.97 / 25e6) * 25e6);
        pl.valueTrendPct = -3;
      }
    });
    if (!opts.silent && MG.addNews) {
      news.sort(function (a, b) { return Math.abs(b.pct) - Math.abs(a.pct); })
        .slice(0, 2).forEach(function (n) {
          MG.addNews(state, {
            cat: 'transfer', kind: n.pct > 0 ? 'good' : 'warn',
            title: 'Nilai pasar ' + n.p.name + ' ' +
              (n.pct > 0 ? 'naik' : 'turun') + ' ' + Math.abs(n.pct) + '%',
            body: 'Menit bermain dan statistik ' + n.p.name + ' (' + n.p.apps +
              ' main, ' + n.p.goals + ' gol, ' + n.p.assists + ' assist, ' +
              n.p.minutes + ' menit) menggerakkan nilai pasarnya jadi ' +
              MG.fmtRp(n.p.value) + '.'
          });
        });
    }
    return news;
  };

  function teamForMatch(state, rng, clubId, isUser, opponentId, md, match) {
    var club = MG.clubData(clubId);
    var squad = state.clubs[clubId].squad;
    var tactics = isUser ? state.tactics
      : { formation: rng.pick(Object.keys(MG.FORMATIONS)), pressing: rng.pick(['rendah','sedang','tinggi']), tempo: 'sedang', line: 'sedang', width: 'sedang', mentality: 'seimbang' };
    // V2.9.5: user memakai skema Tim A/B/C sesuai kompetisi laga ini;
    // AI merotasi di piala; instruksi istirahat dari rekomendasi live
    // (Terima) mengistirahatkan pemain itu satu laga berikutnya.
    var scheme = isUser ? MG.schemeForMatch(state, md, match) : null;
    var restIds = [];
    if (isUser && state.subInstruction && state.subInstruction.restPlayerId &&
        state.subInstruction.season === state.season &&
        state.matchdayIndex <= (state.subInstruction.untilMd || 0))
      restIds = [state.subInstruction.restPlayerId];
    var picked = MG.pickXI(squad, tactics.formation,
      isUser ? tactics.slotPositions : null,
      { rotate: !isUser && md && md.type === 'piala', restIds: restIds });
    if (isUser) picked = MG.applyLineupOverride(state, picked, tactics.formation,
      MG.schemeLineup(state, scheme));
    if (isUser) picked.scheme = scheme;
    // V3.2 kuota asing XI/matchday liga ditegakkan untuk user + AI.
    picked = MG.enforceLineupRules(state, clubId, picked);
    var bonusAtt = 0, bonusDef = 0, injuryRisk = 1;
    if (isUser) {
      var fx = MG.staffEffects(state);
      bonusAtt += (fx.coach - 60) * 0.02 + fx.analystBonus;
      bonusDef += (fx.coach - 60) * 0.015 + (fx.gk - 60) * 0.012 + (fx.analystDefBonus || 0);
      // V2.9.10 fokus Taktik Tim kini berefek nyata (dulu label kosong):
      // persiapan taktik menaikkan serangan+pertahanan laga.
      if (MG.trainingFocusOf(state) === 'taktik') {
        bonusAtt += 0.35; bonusDef += 0.35;
      }
      injuryRisk = fx.injuryRisk;
    } else {
      bonusAtt += MG.DIFFICULTY[state.difficulty].aiBonus;
      bonusDef += MG.DIFFICULTY[state.difficulty].aiBonus;
    }
    // Psywar konferensi pers user membuat lawan terpacu (transparan di UI).
    if (!isUser && state.media && state.media.oppMotivation &&
        state.media.oppMotivation.clubId === clubId &&
        state.matchdayIndex <= state.media.oppMotivation.untilMd) {
      bonusAtt += state.media.oppMotivation.bonus;
    }
    var travel = 0;
    if (opponentId) {
      var opp = MG.clubData(opponentId);
      if (opp.island !== club.island) travel = 0.035 * (isUser ? MG.staffEffects(state).travelMult : 1);
      if (club.island === 'Papua' || opp.island === 'Papua') travel += 0.02;
    }
    var setPiece = null;
    if (MG.defaultSetPieceTakers) {
      var takerIds = isUser && MG.ensureSetPieceTakers ? MG.ensureSetPieceTakers(state) : MG.defaultSetPieceTakers(squad);
      setPiece = {};
      ['penalty', 'freekick', 'corner'].forEach(function (kind) {
        setPiece[kind] = squad.find(function (pl) { return pl.id === takerIds[kind]; }) || null;
      });
    }
    return { club: club, squad: squad, tactics: tactics, xi: picked.xi, bench: picked.bench, scheme: picked.scheme || null, bonusAtt: bonusAtt, bonusDef: bonusDef, injuryRisk: injuryRisk, travelFatigue: travel, setPiece: setPiece };
  }

  MG.applyLineupOverride = function (state, picked, formation, overrideMap) {
    var slots = MG.effectiveFormationSlots(formation,
      state.tactics ? state.tactics.slotPositions : null);
    var squad = state.clubs[state.userClubId].squad;
    var byId = {}; squad.forEach(function (p) { byId[p.id] = p; });
    var xi = picked.xi.slice(), used = {};
    xi.forEach(function (e) { used[e.player.id] = 1; });
    var overrides = overrideMap || state.lineupOverride || {};
    Object.keys(overrides).forEach(function (idx) {
      var pid = overrides[idx], p = byId[pid];
      var i = parseInt(idx, 10);
      if (!p || p.injury > 0 || p.suspension > 0 || i >= slots.length) return;
      if ((slots[i] === 'GK') !== (p.pos === 'GK')) return;
      var existing = xi.findIndex(function (e) { return e.player.id === pid; });
      if (existing >= 0 && existing !== i) { var tmp = xi[existing].player; xi[existing] = { player: xi[i].player, slot: xi[existing].slot }; xi[i] = { player: tmp, slot: slots[i] }; }
      else if (existing < 0) xi[i] = { player: p, slot: slots[i] };
    });
    xi = xi.map(function (e, i) { return { player: e.player, slot: slots[i] }; });
    var inXi = {}; xi.forEach(function (e) { inXi[e.player.id] = 1; });
    var bench = squad.filter(function (p) { return !inXi[p.id] && p.injury <= 0 && p.suspension <= 0; })
      .sort(function (a, b) { return b.rating - a.rating; }).slice(0, 9);
    return { xi: xi, bench: bench };
  };

  function applyMatchConsequences(state, rng, match, res, isUserMatch) {
    var homeClub = MG.clubData(match.homeId), awayClub = MG.clubData(match.awayId);
    // Elo
    var scoreH = res.homeGoals > res.awayGoals ? 1 : res.homeGoals === res.awayGoals ? 0.5 : 0;
    var elo = MG.eloUpdate(state.clubs[match.homeId].elo, state.clubs[match.awayId].elo, scoreH, Math.abs(res.homeGoals - res.awayGoals), 55);
    state.clubs[match.homeId].elo = elo[0]; state.clubs[match.awayId].elo = elo[1];
    // Pemain: menit, gol, kartu, cedera, stamina, moral, form.
    [match.homeId, match.awayId].forEach(function (clubId, sideIdx) {
      var side = sideIdx === 0 ? 'H' : 'A';
      var won = sideIdx === 0 ? res.homeGoals > res.awayGoals : res.awayGoals > res.homeGoals;
      var drew = res.homeGoals === res.awayGoals;
      var conceded = sideIdx === 0 ? res.awayGoals : res.homeGoals;
      state.clubs[clubId].squad.forEach(function (p) {
        var started = res.startXi[side].indexOf(p.id) >= 0;
        var played = res.playedXi[side].indexOf(p.id) >= 0;
        var subInEv = res.subs.find(function (sb) { return sb.inId === p.id; });
        var subOutEv = res.subs.find(function (sb) { return sb.outId === p.id; });
        // V2.9.5 menit aktual dari menit pergantian, bukan 90/30 tetap.
        var mins = started ? (subOutEv ? subOutEv.minute : 90)
          : subInEv ? 90 - subInEv.minute : 0;
        if (started || subInEv) {
          p.apps++; p.minutes += mins;
          if (clubId === state.userClubId && p.age <= 21) state.youthMinutes += mins;
          p.lastPlayedMd = state.matchdayIndex;
          p.workload = Math.round(((p.workload || 0) * 0.72 + mins / 90) * 100) / 100;
          var ageCost = p.age >= 33 ? 1.25 : p.age <= 20 ? 0.85 : 1;
          var natCost = 1.15 - ((p.naturalFitness || 65) / 100) * 0.35;
          p.fitness = clamp(p.fitness -
            (sideIdx === 0 ? res.staminaCost.H : res.staminaCost.A) *
            (mins / 90) * ageCost * natCost * rng.range(0.8, 1.2), 5, 100);
          var goalsP = res.scorers.filter(function (g) { return g.playerId === p.id; }).length;
          var assistsP = (res.assists || []).filter(function (a) { return a.playerId === p.id; }).length;
          var cardP = res.cards.find(function (c) { return c.playerId === p.id; });
          var isDef = ['GK', 'DF'].indexOf(MG.positionGroup ? MG.positionGroup(p.pos) : p.pos) >= 0;
          if (conceded === 0 && isDef && mins >= 60)
            p.cleanSheets = (p.cleanSheets || 0) + 1;
          var matchRating = clamp(6.6 + goalsP * 0.9 + assistsP * 0.6 +
            (conceded === 0 && isDef ? 0.5 : 0) + (won ? 0.3 : drew ? 0 : -0.3) +
            (cardP ? (cardP.red ? -1.2 : -0.3) : 0) +
            ((p.form || 65) - 65) * 0.01, 4.5, 10);
          p.ratingSum = Math.round(((p.ratingSum || 0) + matchRating) * 10) / 10;
          // Menit bermain nyata menahan/menaikkan moral: starter tidak
          // boleh moralnya runtuh hanya karena hasil tim. Kekalahan
          // tetap terasa, tapi jauh lebih ringan dari bonus bermain.
          var minutesBonus = started ? 2.2 : 0.8;
          if (mins >= 60) minutesBonus += 1.2;
          else if (mins >= 30) minutesBonus += 0.5;
          p.morale = clamp(p.morale + (won ? 3.5 : drew ? 1.2 : -1.2) +
            minutesBonus + goalsP * 2 +
            (p.age <= 21 && mins >= 60 ? 1 : 0) +
            rng.range(-0.5, 0.5), 5, 99);
          p.form = clamp(p.form + (matchRating - 6.8) * 4 +
            (won ? 1.5 : drew ? 0 : -1) + rng.range(-1.5, 1.5), 5, 99);
        } else if (p.injury <= 0 && p.suspension <= 0) {
          // Peran: bintang/starter yang dicadangkan moralnya turun
          // lebih dalam; pemain rotasi muda lebih sabar.
          var roleDrop = p.rating >= 80 ? 2.4 : p.rating >= 72 ? 1.6
            : p.age <= 21 ? 0.3 : 0.6;
          if (p.unhappy) roleDrop += 0.8;
          p.morale = clamp(p.morale - roleDrop, 5, 99);
          p.workload = Math.round((p.workload || 0) * 0.72 * 100) / 100;
        }
        if (p.suspension > 0 && !played) p.suspension--;
      });
      res.scorers.filter(function (s) { return s.clubId === clubId; }).forEach(function (s) {
        var p = state.clubs[clubId].squad.find(function (x) { return x.id === s.playerId; });
        if (p) { p.goals++; p.morale = clamp(p.morale + 3, 5, 99); p.form = clamp(p.form + 3, 5, 99); }
      });
      (res.assists || []).filter(function (a) { return a.clubId === clubId; }).forEach(function (a) {
        var ap = state.clubs[clubId].squad.find(function (x) { return x.id === a.playerId; });
        if (ap) ap.assists = (ap.assists || 0) + 1;
      });
      res.cards.filter(function (c) { return c.clubId === clubId; }).forEach(function (c) {
        var p = state.clubs[clubId].squad.find(function (x) { return x.id === c.playerId; });
        if (!p) return;
        if (c.red) { p.suspension = Math.max(p.suspension, 1); }
        else { p.yellow++; if (p.yellow >= 5) { p.suspension = Math.max(p.suspension, 1); p.yellow = 0; if (clubId === state.userClubId) MG.addNews(state, p.name + ' kena akumulasi 5 kartu kuning dan absen laga berikutnya.', 'warn'); } }
      });
      res.injuries.filter(function (c) { return c.clubId === clubId; }).forEach(function (c) {
        var p = state.clubs[clubId].squad.find(function (x) { return x.id === c.playerId; });
        if (p) {
          var weeks = c.weeks;
          if (clubId === state.userClubId) weeks = Math.max(1, weeks - MG.staffEffects(state).recoveryBonus);
          p.injury = Math.max(p.injury, weeks);
          if (clubId === state.userClubId) MG.addNews(state, p.name + ' cedera, perkiraan pulih ' + weeks + ' pekan. Kepala Medis menangani rehabilitasinya.', 'warn');
        }
      });
    });
    match.played = true;
    // Fixture hanya menyimpan skor (detail ada di state.results/lastReport)
    // agar ukuran save tidak membengkak dua kali lipat.
    match.result = { homeGoals: res.homeGoals, awayGoals: res.awayGoals,
      penalties: res.penalties || null, penaltyWinner: res.penaltyWinner || null };
    // Detail pencetak gol hanya untuk laga kontinental (statistik
    // top skor/assist/kartu); laga lain cukup skor agar save ramping.
    if (match.comp) {
      match.result.scorers = res.scorers || [];
      match.result.assists = res.assists || [];
      match.result.cards = res.cards || [];
    }
    return { homeClub: homeClub, awayClub: awayClub };
  }

  // Keuangan laga kandang user: tiket = kapasitas x okupansi x harga.
  MG.matchdayFinance = function (state, rng, match, res) {
    var club = MG.clubData(state.userClubId);
    var fx = MG.staffEffects(state);
    var table = MG.computeTable(state.leagueIds, state.results.filter(function (r) { return r.type === 'liga'; }), state.leagueId);
    var pos = table.findIndex(function (t) { return t.id === state.userClubId; }) + 1 || 10;
    var formBoost = 0;
    var recent = state.results.filter(function (r) { return r.homeId === state.userClubId || r.awayId === state.userClubId; }).slice(-5);
    recent.forEach(function (r) {
      var gf = r.homeId === state.userClubId ? r.homeGoals : r.awayGoals;
      var ga = r.homeId === state.userClubId ? r.awayGoals : r.homeGoals;
      formBoost += gf > ga ? 0.02 : gf === ga ? 0.005 : -0.015;
    });
    var opp = MG.clubData(match.awayId);
    var derby = club.rival === match.awayId;
    var compType = res.type || match.type || 'liga';
    var compLabel = compType === 'piala' ? 'Piala'
      : compType === 'kontinental' ? (MG.CONTINENTAL_NAMES[match.comp] || 'Kontinental')
      : compType === 'asean' ? 'ASEAN/Kontinental' : 'Liga';
    var ticketPrice = MG.ticketPriceFor ? MG.ticketPriceFor(state, compType) : state.ticketPrice;
    var referencePrice = club.ticket * (compType === 'piala' ? 0.9
      : compType === 'asean' || compType === 'kontinental' ? 1.35 : 1);
    var priceFactor = clamp(referencePrice / Math.max(ticketPrice, 1000), 0.5, 1.45);
    var compBoost = compType === 'kontinental' ? (match.comp === 'lib' ? 0.14 : 0.09)
      : compType === 'asean' ? 0.10 : compType === 'piala' ? 0.04 : 0;
    var weatherMult = res.env && res.env.attendanceMult ? res.env.attendanceMult : 1;
    var occupancy = clamp(0.06 + club.fan * 0.013 + (19 - pos) * 0.003 + formBoost + fx.occupancyBonus
      + state.facilities.stadium * 0.012 + (derby ? 0.16 : 0) + (opp.fan >= 8 ? 0.06 : 0) + compBoost, 0.06, 0.97) * priceFactor * weatherMult;
    occupancy = clamp(occupancy, 0.04, 0.98);
    var attendance = Math.round(club.cap * occupancy);
    // Pemegang tiket musiman sudah membayar di muka: kursi mereka tidak
    // menghasilkan tiket reguler lagi, tapi menjamin kehadiran.
    var seasonSeats = 0;
    if (compType === 'liga' && MG.ensureCommercial) {
      var com = MG.ensureCommercial(state);
      if (com.seasonTicket && com.seasonTicket.season === state.season) {
        seasonSeats = Math.min(com.seasonTicket.sold, attendance);
      }
    }
    var ticketIncome = Math.max(0, attendance - seasonSeats) * ticketPrice;
    var merchMult = MG.merchMultiplier ? MG.merchMultiplier(state) : 1;
    var merch = Math.round(attendance * 7000 * Math.pow(Math.max(0.02, state.financeScale || 1), 0.7) *
      fx.merchMult * (0.7 + state.facilities.commercial * 0.12) * merchMult);
    var opsCost = Math.round((90e6 + club.cap * 2200) *
      (MG.opsScaleFor ? MG.opsScaleFor(state.financeScale || 1) : 1) * fx.opsCostMult);
    var net = ticketIncome + merch - opsCost;
    state.balance += net;
    MG.logFinance(state, 'Laga kandang ' + compLabel + ' vs ' + opp.name + ' (tiket ' + MG.fmtRp(ticketIncome) +
      ', merch ' + MG.fmtRp(merch) + ', ops ' + MG.fmtRp(opsCost) + '; ' + MG.fmtNum(attendance) +
      ' penonton, okupansi ' + Math.round(occupancy * 100) + '%)', net);
    return { attendance: attendance, occupancy: occupancy, ticketIncome: ticketIncome, merch: merch,
      opsCost: opsCost, net: net, derby: derby, compType: compType, ticketPrice: ticketPrice,
      weatherMult: weatherMult, weatherLabel: res.env ? res.env.weather.label : null };
  };

  MG.logFinance = function (state, label, amount) {
    state.financeLog.unshift({ label: label, amount: Math.round(amount), season: state.season, md: state.matchdayIndex });
    state.financeLog = state.financeLog.slice(0, 80);
  };

  // Proses mingguan di antara matchday: latihan, pemulihan, gaji & termin berkala.
  // Alasan moral pemain (chip modal): menit, hasil tim, kontrak, peran.
  MG.moraleReasons = function (state, p) {
    var md = Math.max(1, state.matchdayIndex || 0);
    var minsPer = Math.round((p.minutes || 0) / md);
    var recent = (state.results || []).filter(function (r) {
      return r.homeId === state.userClubId || r.awayId === state.userClubId;
    }).slice(-5);
    var pts = recent.reduce(function (a, r) {
      var gf = r.homeId === state.userClubId ? r.homeGoals : r.awayGoals;
      var ga = r.homeId === state.userClubId ? r.awayGoals : r.homeGoals;
      return a + (gf > ga ? 3 : gf === ga ? 1 : 0);
    }, 0);
    var role = minsPer >= 60 ? 'Starter' : minsPer >= 25 ? 'Rotasi' : 'Cadangan';
    return [
      { label: 'Moral', value: Math.round(p.morale) + '/100' },
      { label: 'Menit', value: (p.minutes || 0) + ' (' + minsPer + '/laga)' },
      { label: 'Peran', value: role },
      { label: 'Hasil tim', value: recent.length ? pts + ' poin/5 laga' : 'belum main' },
      { label: 'Kontrak', value: p.contract + ' musim' },
      { label: 'Status', value: p.transferRequest ? 'Minta dijual'
          : p.unhappy ? 'Tidak bahagia' : 'Aman' }
    ];
  };

  MG.weeklyProcess = function (state, rng) {
    // Pekan tengah kontinental (V2.6.0): hanya pemulihan ringan agar
    // gaji/termin/akademi/timnas tidak digandakan oleh laga sisipan.
    if (state._continentalMidweek) {
      var fxLight = MG.staffEffects(state);
      state.clubs[state.userClubId].squad.forEach(function (p) {
        var rested = p.lastPlayedMd == null ||
          state.matchdayIndex - p.lastPlayedMd > 1;
        p.fitness = clamp(p.fitness + fxLight.staminaRecovery * 0.55 +
          (rested ? 4 : 0) + rng.range(-1, 2), 5, 100);
        p.workload = Math.round((p.workload || 0) * 0.88 * 100) / 100;
      });
      Object.keys(state.clubs).forEach(function (id) {
        if (id === state.userClubId) return;
        state.clubs[id].squad.forEach(function (p) { p.fitness = clamp(p.fitness + 7, 5, 100); });
      });
      return;
    }
    var fx = MG.staffEffects(state);
    var userSquad = state.clubs[state.userClubId].squad;
    userSquad.forEach(function (p) {
      if (p.injury > 0) p.injury = Math.max(0, p.injury - 1);
      // V2.9.5 istirahat memulihkan: tidak main 2+ pekan = bonus
      // pemulihan; beban menumpuk meluruh; moral/form drift ke
      // baseline agar tidak mentok ekstrem selamanya.
      var restedW = p.lastPlayedMd == null ||
        state.matchdayIndex - p.lastPlayedMd > 1;
      var fitBeforeW = p.fitness;
      if (restedW && p.injury <= 0) p._fitFloorW = fitBeforeW;
      p.fitness = clamp(p.fitness + fx.staminaRecovery +
        (restedW && p.injury <= 0 ? 5 : 0) + rng.range(-2, 3), 5, 100);
      if (restedW && p.injury <= 0)
        p.fitness = Math.max(p.fitness, fitBeforeW);
      p.workload = Math.round((p.workload || 0) * 0.82 * 100) / 100;
      p.form = clamp(p.form + (62 - p.form) * 0.06, 5, 99);
      p.morale = clamp(p.morale + (64 - p.morale) * 0.04, 5, 99);
      // Perkembangan: muda + menit + pelatih/fasilitas; tua menurun.
      var devChance = 0;
      if (p.age <= 23 && p.rating < p.potential) devChance = 0.10 * fx.devMult * (p.minutes > 300 ? 1.5 : 0.7);
      else if (p.age <= 27 && p.rating < p.potential) devChance = 0.035 * fx.devMult;
      if (MG.trainingFocusOf(state) === 'pemuda' && p.age <= 21) devChance *= 1.7;
      if (MG.trainingFocusOf(state) === 'taktik') devChance *= 0.92;
      if (p.pos === 'GK') devChance *= fx.gkDevMult / Math.max(fx.devMult, 0.1);
      if (MG.trainingTick) devChance *= 0.5; // sisanya lewat latihan per atribut
      if (rng.chance(devChance)) {
        if (p.rating < p.potential) p.rating++; p.value = MG.marketValueFor ? MG.marketValueFor(p, MG.clubData(state.userClubId)) : MG.valueFor(p);
        var attrKeys = MG.trainingTick ? [] : Object.keys(p.attributes || {});
        for (var ai = 0; ai < Math.min(2, attrKeys.length); ai++) { var ak = rng.pick(attrKeys); p.attributes[ak] = clamp((p.attributes[ak] || p.rating) + 1, 1, 99); }
        if (p.age <= 21) MG.addNews(state, p.name + ' berkembang di latihan, rating naik jadi ' + p.rating + '.', 'good');
      }
      if (p.age >= 32 && rng.chance(0.05)) {
        p.rating = Math.max(50, p.rating - 1); p.value = MG.marketValueFor ? MG.marketValueFor(p, MG.clubData(state.userClubId)) : MG.valueFor(p);
        var declining = Object.keys(p.attributes || {});
        if (declining.length) { var dk = rng.pick(declining); p.attributes[dk] = Math.max(1, p.attributes[dk] - 1); }
      }
      p.morale = clamp(p.morale + (fx.assistant - 60) * 0.01, 5, 99);
    });
    // AI: pemulihan sederhana.
    Object.keys(state.clubs).forEach(function (id) {
      if (id === state.userClubId) return;
      state.clubs[id].squad.forEach(function (p) {
        if (p.injury > 0) p.injury--;
        p.fitness = clamp(p.fitness + 12, 5, 100);
        p.workload = Math.round((p.workload || 0) * 0.82 * 100) / 100;
        p.form = clamp(p.form + (62 - p.form) * 0.06, 5, 99);
        p.morale = clamp(p.morale + (64 - p.morale) * 0.04, 5, 99);
      });
    });
    // Fasilitas dalam pembangunan.
    state.facilityQueue = state.facilityQueue.filter(function (q) {
      q.weeks--;
      if (q.weeks <= 0) { state.facilities[q.key] = Math.min(5, state.facilities[q.key] + 1); MG.addNews(state, 'Peningkatan fasilitas ' + q.key + ' selesai, sekarang level ' + state.facilities[q.key] + '.', 'good'); return false; }
      return true;
    });

    // Akademi: kompetisi muda U19/U23 + latihan per atribut (V2.5.0).
    if (MG.academyWeeklyTick) MG.academyWeeklyTick(state, rng);
    if (MG.trainingTick) MG.trainingTick(state, rng);
    // Pemain yang diistirahatkan tidak boleh kebugarannya turun oleh
    // latihan pekan itu: istirahat memulihkan, bukan menguras.
    userSquad.forEach(function (p) {
      var restedEnd = p.lastPlayedMd == null ||
        state.matchdayIndex - p.lastPlayedMd > 1;
      if (restedEnd && p.injury <= 0 && p._fitFloorW != null)
        p.fitness = Math.max(p.fitness, p._fitFloorW);
      delete p._fitFloorW;
    });

    var md = state.matchdayIndex;
    // Gaji bulanan tiap 4 matchday — beban terbesar.
    if (md > 0 && md % 4 === 0) {
      var wages = MG.monthlyWageBill(state, state.userClubId);
      state.balance -= wages;
      // V3.1 gaji pelatih kas klub -> saldo pribadi + aset pasif.
      if (MG.personalMonthlyTick) MG.personalMonthlyTick(state);
      MG.logFinance(state, 'Gaji pemain + staff (bulanan)', -wages);
      var ops = MG.monthlyOpsCost ? MG.monthlyOpsCost(state) : 0;
      state.balance -= ops;
      MG.logFinance(state, 'Operasional klub & perjalanan', -ops);
      if (MG.academyMonthlyCost) {
        var acCost = MG.academyMonthlyCost(state);
        if (acCost.total > 0) {
          state.balance -= acCost.total;
          MG.logFinance(state, 'Akademi U19/U23 (gaji muda ' + MG.fmtRp(acCost.wages) +
            ' + operasional ' + MG.fmtRp(acCost.ops) +
            (acCost.sponsorCover ? ' − subsidi sponsor ' + MG.fmtRp(acCost.sponsorCover) : '') + ')', -acCost.total);
        }
      }
      var merchMonthly = Math.round(MG.clubData(state.userClubId).fan * 40e6 *
        (MG.opsScaleFor ? MG.opsScaleFor(state.financeScale || 1) : 1) * fx.merchMult *
        (0.7 + state.facilities.commercial * 0.12) * (MG.merchMultiplier ? MG.merchMultiplier(state) : 1));
      state.balance += merchMonthly;
      MG.logFinance(state, 'Merchandise & lisensi online (Direktur Komersial)', merchMonthly);
      if (wages > state.board.wageBudget * 1.15) {
        MG.applyConfidence(state, -1, 'Gaji melewati anggaran dewan');
        MG.addNews(state, 'Dewan mengingatkan: gaji ' + MG.fmtRp(wages) + '/bulan melewati anggaran ' + MG.fmtRp(state.board.wageBudget) + '.', 'warn');
      }
      MG.financeCrisisTick(state, 'bulanan');
    }
    // Termin komersial + hak siar: 4 termin proporsional terhadap panjang
    // musim (liga pendek tetap menerima 4 termin penuh).
    if (MG.ensureCommercial && state.fixtures && state.fixtures.length) {
      var com2 = MG.ensureCommercial(state);
      var dueTermin = Math.min(4, Math.floor(4 * md / state.fixtures.length));
      while (com2.terminPaid < dueTermin) {
        com2.terminPaid++;
        MG.COMMERCIAL_SLOTS.forEach(function (def) {
          var contract = com2.slots[def.key];
          if (contract && contract.status === 'active') {
            var pay = Math.round(contract.perSeason / 4);
            state.balance += pay; contract.paidThisSeason += pay;
            MG.logFinance(state, 'Termin ' + def.label + ' (' + contract.name + ')', pay);
          }
        });
      }
      while (com2.tvTerminPaid < dueTermin) {
        com2.tvTerminPaid++;
        var tvPay = Math.round((MG.tvIncomePerSeason ? MG.tvIncomePerSeason(state) : 0) / 4);
        state.balance += tvPay;
        MG.logFinance(state, 'Termin hak siar liga', tvPay);
      }
    }
    // Transfer lanjutan: kedaluwarsa negosiasi, bonus, cicilan,
    // pemain tidak bahagia, buy-back AI (V2.5.1).
    if (MG.transferWeeklyTick) MG.transferWeeklyTick(state, rng);
    // Tawaran masuk untuk pemain user yang dilist / bintang / minta dijual.
    // Deadline day & pemain minta dijual membuat tawaran lebih sering.
    var incomingChance = 0.45;
    if (MG.transferWindowInfo && MG.transferWindowInfo(state).isDeadlineDay) incomingChance = 0.9;
    else if (state.clubs[state.userClubId].squad.some(function (pl) { return pl.transferRequest; })) incomingChance = 0.75;
    if (MG.transferWindowOpen(state) && rng.chance(incomingChance)) MG.generateIncomingOffer(state, rng);
    // Tawaran kerja berbasis rating manajer (paruh musim & menjelang akhir).
    if ((md === 14 || md === 26) && MG.refreshJobOffers) MG.refreshJobOffers(state, rng, true);
    // V2.9.5 nilai pasar dinamis berkala (tiap 4 matchday).
    if (md > 0 && md % 4 === 0 && MG.updateDynamicValues)
      MG.updateDynamicValues(state);
    // V2.9.7 penawaran sponsor masuk berkala tiap 6 matchday,
    // mengikuti reputasi/prestasi klub saat ini.
    if (md > 0 && md % 6 === 0 && MG.refreshCommercialOffers)
      MG.refreshCommercialOffers(state);
    // Evaluasi posisi vs target BERKALA (tiap 4 pekan), bukan hukuman
    // dobel tiap pekan. Tren 5 laga terakhir ikut dinilai.
    var table2 = MG.computeTable(state.leagueIds, state.results.filter(function (r) { return r.type === 'liga'; }), state.leagueId);
    var pos2 = table2.findIndex(function (t) { return t.id === state.userClubId; }) + 1;
    if (pos2 > 0 && table2[0] && table2[0].p >= 6 && md % 4 === 0) {
      var recentPts = state.results.filter(function (r) {
        return r.type === 'liga' && (r.homeId === state.userClubId || r.awayId === state.userClubId);
      }).slice(-5).reduce(function (sum, r) {
        var gf = r.homeId === state.userClubId ? r.homeGoals : r.awayGoals;
        var ga = r.homeId === state.userClubId ? r.awayGoals : r.homeGoals;
        return sum + (gf > ga ? 3 : gf === ga ? 1 : 0);
      }, 0);
      var posDelta = pos2 <= state.board.targetPos ? 1.5 : pos2 <= state.board.targetPos + 3 ? 0 : -1.5;
      var trendDelta = recentPts >= 10 ? 1 : recentPts <= 3 ? -1 : 0;
      if (posDelta) MG.applyConfidence(state, posDelta,
        'Evaluasi dewan: posisi ' + pos2 + ' vs target ' + state.board.targetPos);
      if (trendDelta) MG.applyConfidence(state, trendDelta,
        'Tren 5 laga terakhir: ' + recentPts + ' poin');
    }
    // Peringatan & pemecatan: hanya tekanan berkelanjutan.
    if (state.confidence < 30 && state.warnings === 0) { state.warnings = 1; MG.addNews(state, 'Dewan memberi peringatan pertama: hasil harus membaik atau posisi Anda terancam.', 'warn'); }
    if (state.confidence < 15 && state.warnings === 1) { state.warnings = 2; MG.addNews(state, 'Peringatan terakhir dari dewan. Tekanan berkelanjutan bisa berujung pemecatan.', 'warn'); }
    state.lowConfidenceWeeks = state.confidence <= 5 ? (state.lowConfidenceWeeks || 0) + 1 : 0;
    if (state.confidence <= 2 && state.warnings >= 2 && state.lowConfidenceWeeks >= 4) {
      if (MG.modeRules && !MG.modeRules(state).canBeSacked) {
        state.confidence = 25; state.lowConfidenceWeeks = 0;
        MG.addNews(state, 'Mode Sandbox: dewan sangat kecewa, tetapi Anda tidak bisa dipecat. Rating manajer tetap terdampak.', 'warn');
      } else {
        state.sacked = true;
        if (MG.ensureManager) { MG.ensureManager(state).sackings++; MG.adjustManagerRating(state, -5 * MG.modeRules(state).ratingSwing, 'Dipecat dewan'); }
        MG.addNews(state, 'Dewan memecat Anda setelah tekanan berkelanjutan. Karier di klub ini berakhir.', 'bad');
      }
    }
    // Kontinental Amerika Selatan latar (V2.6.0) bila user tidak lolos.
    if (MG.continentalWeeklyTick) MG.continentalWeeklyTick(state, rng);
    // V2.9.8: klasemen/cup negara lain bergerak mengikuti progres liga.
    if (MG.advanceWorldComp) MG.advanceWorldComp(state, rng);
    // Timnas Indonesia (V2.5.3): FIFA matchday yang jatuh tempo,
    // tawaran federasi, pengingat jendela internasional.
    if (MG.nationalWeeklyTick) MG.nationalWeeklyTick(state, rng);
    // Media & lingkungan: pitch pulih, konferensi pra-laga berikutnya.
    if (MG.mediaWeeklyTick) MG.mediaWeeklyTick(state);
    // Dunia latar: transfer AI, scouting fog-of-war, dinamika liga dunia.
    if (MG.worldTick) MG.worldTick(state, rng);
    // V2.9.10: satu ringkasan mingguan untuk semua kabar rutin pekan
    // ini. Jalur tengah pekan kontinental return lebih awal di atas,
    // jadi ringkasan tidak pernah dobel karena laga sisipan.
    if (MG.flushWeeklyNewsDigest)
      MG.flushWeeklyNewsDigest(state, 'pekan ' + state.matchdayIndex);
  };

  MG.generateIncomingOffer = function (state, rng) {
    var squad = state.clubs[state.userClubId].squad;
    var candidates = squad.filter(function (p) { return p.listed || p.rating >= 74; });
    if (!candidates.length) return;
    var p = rng.pick(candidates);
    var buyer = rng.pick(state.leagueIds.filter(function (id) { return id !== state.userClubId; }));
    var fee = Math.round(p.value * rng.range(0.85, 1.35) / 50e6) * 50e6;
    state.pendingOffer = { playerId: p.id, playerName: p.name, buyerId: buyer, buyerName: MG.clubData(buyer).name, fee: fee };
    MG.addNews(state, MG.clubData(buyer).name + ' menawar ' + p.name + ' sebesar ' + MG.fmtRp(fee) + '. Terima/tolak di Cari Pemain tab Negosiasi.', 'offer');
  };

  function generateKnockout(state, rng, comp, poolIds) {
    var alive = poolIds.slice();
    // Acak pasangan.
    for (var i = alive.length - 1; i > 0; i--) { var j = Math.floor(rng.next() * (i + 1)); var t = alive[i]; alive[i] = alive[j]; alive[j] = t; }
    var matches = [];
    for (var k = 0; k + 1 < alive.length; k += 2) {
      matches.push({ homeId: alive[k], awayId: alive[k + 1], date: '', time: '19:00', played: false, result: null, knockout: true });
    }
    return matches;
  }

  // Mainkan matchday berikutnya. Mengembalikan laporan laga user (atau null).
  MG.playNextMatchday = function (state, opts) {
    if (state.seasonOver || state.sacked) return null;
    // Guard V2.1: layar live mengungkap hasil yang sudah diproses; matchday
    // tidak boleh terproses dua kali walau tombol ditekan berulang.
    if (state._matchdayProcessing) return null;
    state._matchdayProcessing = true;
    try {
      return MG._playNextMatchdayOnce(state, opts);
    } finally {
      delete state._matchdayProcessing;
    }
  };

  MG._playNextMatchdayOnce = function (state, opts) {
    opts = opts || {};
    if (MG.ensureMatchSettings) MG.ensureMatchSettings(state);
    var rng = MG.rng(state);
    var md = state.fixtures[state.matchdayIndex];
    if (!md) { MG.endSeason(state, rng); MG.saveRng(state, rng); return null; }

    if (md.type === 'kontinental' && !md.generated) {
      md.matches = md.cwcRound != null
        ? (MG.cwcRoundMatches ? MG.cwcRoundMatches(state, md.cwcRound) : [])
        : (MG.continentalRoundMatches ? MG.continentalRoundMatches(state, md.contRound) : []);
      md.generated = true;
      if (md.cwcRound == null && MG.continentalRoundLabel)
        md.label = MG.continentalRoundLabel(state, md.contRound);
    }
    if (md.type === 'final-liga' && !md.generated) {
      md.matches = MG.splitSeasonFinalMatches ? MG.splitSeasonFinalMatches(state) : [];
      md.generated = true;
    }
    if ((md.type === 'piala' || md.type === 'asean') && !md.generated) {
      var comp = md.type === 'piala' ? state.cup : state.asean;
      var pool;
      if (md.type === 'piala') pool = comp.alive;
      else {
        if (md.round === 1) pool = [state.userClubId].concat(MG.CLUBS_ASEAN.slice(0, 7).map(function (c) { return c.id; }));
        else pool = comp.alive;
      }
      md.matches = generateKnockout(state, rng, comp, pool);
      md.generated = true;
    }

    // V3.8: tidak ada laga <11 pemain / tanpa kiper. Klub yang di
    // bawah minimum memanggil akademi/bebas transfer/prospek darurat
    // dulu (user + AI); laga tidak pernah soft-lock.
    md.matches.forEach(function (match) {
      if (match.background) return;
      [match.homeId, match.awayId].forEach(function (cid) {
        if (cid && state.clubs[cid]) MG.ensureMatchSquad(state, rng, cid);
      });
    });
    var userReport = null;
    var winners = [];
    md.matches.forEach(function (match) {
      var isUser = match.homeId === state.userClubId || match.awayId === state.userClubId;
      // Laga kontinental non-user: hasil latar berstatistik (pencetak
      // gol/assist/kartu dari pratinjau skuad), tanpa instansiasi skuad.
      if (match.background && MG.continentalBackgroundResult) {
        var bgRes = MG.continentalBackgroundResult(state, rng, match);
        match.result = bgRes; match.played = true;
        // Tidak masuk state.results: hasil latar sudah tercatat di
        // grup/bracket/statistik kompetisi (save tetap ramping).
        if (match.knockout) winners.push(bgRes.penaltyWinner ||
          (bgRes.homeGoals > bgRes.awayGoals ? match.homeId : match.awayId));
        return;
      }
      var home = teamForMatch(state, rng, match.homeId, match.homeId === state.userClubId, match.awayId, md, match);
      var away = teamForMatch(state, rng, match.awayId, match.awayId === state.userClubId, match.homeId, md, match);
      // Lingkungan laga (V2.5.4): cuaca, lapangan, perjalanan — angka yang
      // sama dengan pratinjau. Fallback pola lama bila modul tidak dimuat.
      var env = MG.matchEnvironment ? MG.matchEnvironment(state, match, md) : null;
      if (env) {
        away.travelFatigue = env.travelAway.fatigue;
        away.travelFitness = env.travelAway.fitnessCost;
        home.travelFatigue = 0; home.travelFitness = 0;
      } else {
        away.travelFatigue = MG.clubData(match.homeId).island !== MG.clubData(match.awayId).island
          ? 0.04 * (match.awayId === state.userClubId ? MG.staffEffects(state).travelMult : 1) : 0;
        home.travelFatigue = 0;
      }
      var derby = MG.clubData(match.homeId).rival === match.awayId || MG.clubData(match.awayId).rival === match.homeId;
      var res = MG.simMatch(rng, home, away, { detail: isUser, derby: derby, env: env,
        liveInstructions: isUser ? (opts.liveInstructions || []) : [] });
      if (env && MG.afterMatchEnvironment) MG.afterMatchEnvironment(state, match, env);
      if (match.knockout && res.homeGoals === res.awayGoals) {
        // Adu penalti sederhana.
        var homeWin = rng.chance(0.5 + (state.clubs[match.homeId].elo - state.clubs[match.awayId].elo) / 4000);
        res.penalties = homeWin ? '5-4' : '4-5';
        res.penaltyWinner = homeWin ? match.homeId : match.awayId;
        if (isUser) res.events.push({ minute: 90, type: 'pens', side: homeWin ? 'H' : 'A', text: 'Skor imbang, adu penalti dimenangkan ' + MG.clubData(res.penaltyWinner).name + ' ' + res.penalties + '.' });
      }
      var eloBefore = isUser ? {
        user: state.clubs[state.userClubId].elo,
        opp: state.clubs[match.homeId === state.userClubId ? match.awayId : match.homeId].elo
      } : null;
      applyMatchConsequences(state, rng, match, res, isUser);
      if (isUser && MG.managerAfterMatch) MG.managerAfterMatch(state, res, eloBefore);
      res.type = md.type; res.label = md.label; res.date = match.date || md.date; res.phase = md.phase || null;
      // Save ramping: hasil AI-vs-AI disimpan versi ringkas (tanpa event/XI).
      if (isUser) state.results.push(res);
      else state.results.push({ homeId: res.homeId, awayId: res.awayId, homeGoals: res.homeGoals,
        awayGoals: res.awayGoals, type: res.type, label: res.label, date: res.date,
        phase: res.phase || null, comp: match.comp || null, stage: match.stage || null,
        scorers: match.comp ? res.scorers : [], assists: match.comp ? res.assists : [],
        cards: match.comp ? (res.cards || []) : [],
        penalties: res.penalties || null,
        penaltyWinner: res.penaltyWinner || null, stats: res.stats });
      if (match.knockout) winners.push(res.penaltyWinner || (res.homeGoals > res.awayGoals ? match.homeId : match.awayId));
      if (isUser) {
        userReport = { match: match, res: res, label: md.label, date: match.date || md.date, finance: null, env: env };
        if (match.neutral) {
          // Final tempat netral: bagian tiket finalis, bukan tiket kandang.
          var finalShare = MG.continentalPrize ? MG.continentalPrize(state, match.comp, 'finalis') : 0;
          state.balance += finalShare;
          MG.logFinance(state, 'Bagian tiket final ' + (MG.CONTINENTAL_NAMES[match.comp] || 'kontinental') + ' (tempat netral)', finalShare);
          userReport.finance = { attendance: 0, occupancy: 0, ticketIncome: finalShare, merch: 0,
            opsCost: 0, net: finalShare, derby: false, compType: 'kontinental', neutral: true };
        }
        else if (match.homeId === state.userClubId) userReport.finance = MG.matchdayFinance(state, rng, match, res);
        else {
          var distMult = env ? (env.travelAway.km < 300 ? 0.7 : env.travelAway.km < 800 ? 1
            : env.travelAway.km < 1800 ? 1.8 : env.travelAway.km < 3500 ? 2.6 : 3.6)
            : (MG.clubData(match.homeId).island !== MG.clubData(match.awayId).island ? 1.8 : 1);
          var planMult = env ? env.travelAway.costMult : 1;
          var travelCost = Math.round(90e6 * Math.pow(Math.max(0.02, state.financeScale || 1), 0.8) *
            MG.staffEffects(state).opsCostMult * distMult * planMult);
          state.balance -= travelCost;
          MG.logFinance(state, 'Perjalanan tandang ke ' + MG.clubData(match.homeId).city +
            (env ? ' (±' + MG.fmtNum(env.travelAway.km) + ' km, ' +
              MG.TRAVEL_PLANS[env.travelAway.plan].label.toLowerCase() + ')' : ''), -travelCost);
          userReport.travelCost = travelCost;
        }
        // Konferensi pra-laga yang tidak dijawab kedaluwarsa setelah laga;
        // laga besar memicu konferensi pasca-laga.
        if (MG.ensureMedia) {
          var mediaState = MG.ensureMedia(state);
          if (mediaState.pending && mediaState.pending.timing === 'pre' &&
              !mediaState.pending.national) MG.skipPress(state, true);
          if (MG.maybeCreatePostPress) MG.maybeCreatePostPress(state, match, res, md.label);
        }
        var userWon = (match.homeId === state.userClubId && res.homeGoals > res.awayGoals) || (match.awayId === state.userClubId && res.awayGoals > res.homeGoals);
        var userDrew = res.homeGoals === res.awayGoals;
        var confDelta = MG.matchConfidenceDelta(state, match, res);
        MG.applyConfidence(state, confDelta.delta, confDelta.reason);
        if (derby) MG.addNews(state, userWon ? 'Menang derby! Suporter berpesta, moral tim melambung.' : userDrew ? 'Derby berakhir imbang, suporter kecewa tapi tidak marah.' : 'Kalah di derby. Tekanan suporter dan dewan meningkat.', userWon ? 'good' : 'warn');
      }
    });

    if (md.type === 'piala' || md.type === 'asean') {
      var comp2 = md.type === 'piala' ? state.cup : state.asean;
      // V3.2 hadiah piala terpisah & idempoten: partisipasi, tiap babak
      // yang dicapai, finalis (kalah final), juara.
      var userInRound = md.matches.some(function (m) {
        return m.homeId === state.userClubId || m.awayId === state.userClubId;
      });
      if (userInRound && MG.competitionPrize) {
        MG.payPrizeOnce(state, md.type + ':partisipasi',
          'Hadiah partisipasi ' + comp2.name,
          Math.round(MG.competitionPrize(state, md.type, 1, false) * 0.5));
        MG.payPrizeOnce(state, md.type + ':babak-' + (md.round || 1),
          'Hadiah ' + comp2.name + ' babak ' + (md.round || 1),
          MG.competitionPrize(state, md.type, md.round || 1, false));
      }
      comp2.alive = winners;
      comp2.results = comp2.results.concat(md.matches.map(function (m) { return { homeId: m.homeId, awayId: m.awayId, homeGoals: m.result.homeGoals, awayGoals: m.result.awayGoals }; }));
      if (winners.length === 1) {
        comp2.winner = winners[0];
        var prize = MG.competitionPrize ? MG.competitionPrize(state, md.type, md.round || 4, true) : 0;
        if (winners[0] === state.userClubId) {
          var paidPrize = MG.payPrizeOnce(state, md.type + ':juara',
            'Hadiah juara ' + comp2.name, prize);
          MG.addNews(state, 'JUARA ' + comp2.name.toUpperCase() + '! Hadiah ' + MG.fmtRp(paidPrize) + ' masuk kas klub.', 'good');
          MG.applyConfidence(state, 10, 'Juara ' + comp2.name);
        } else if (userInRound) {
          var finalistPrize = MG.payPrizeOnce(state, md.type + ':finalis',
            'Hadiah finalis ' + comp2.name, Math.round(prize * 0.4));
          MG.addNews(state, MG.clubData(winners[0]).name + ' menjuarai ' + comp2.name + '.' +
            (finalistPrize ? ' Hadiah finalis ' + MG.fmtRp(finalistPrize) + ' masuk kas.' : ''), 'info');
        }
      }
    }

    if (md.type === 'kontinental' && MG.continentalAfterRound) MG.continentalAfterRound(state, rng, md);
    if (md.type === 'supercup' && md.matches.length && md.matches[0].result) {
      var sm = md.matches[0], sr = sm.result;
      var wcSuper = MG.ensureWorldComp ? MG.ensureWorldComp(state) : null;
      var superRec = wcSuper && wcSuper.superCups[state.countryId];
      if (superRec) {
        superRec.hg = sr.homeGoals; superRec.ag = sr.awayGoals;
        superRec.pens = sr.penalties || null;
        superRec.winner = sr.penaltyWinner ||
          (sr.homeGoals > sr.awayGoals ? sm.homeId : sm.awayId);
        superRec.played = true;
      }
      if (superRec && superRec.winner === state.userClubId) {
        var superPrize = MG.payPrizeOnce(state, 'supercup:juara',
          'Hadiah juara ' + superRec.name, Math.round(600e6 *
          (MG.incomeScaleFor ? MG.incomeScaleFor(state.financeScale || 1) : 1)));
        MG.applyConfidence(state, 6, 'Juara ' + superRec.name);
        MG.addNews(state, 'JUARA ' + superRec.name.toUpperCase() +
          '! Trofi pembuka musim masuk lemari, hadiah ' +
          MG.fmtRp(superPrize) + '.', 'good');
      } else if (superRec) {
        MG.addNews(state, MG.clubData(superRec.winner).name + ' menjuarai ' +
          superRec.name + '.', 'info');
      }
    }
    if (md.type === 'final-liga' && MG.splitSeasonAfterFinal) MG.splitSeasonAfterFinal(state, md);
    state.matchdayIndex++;
    if (MG.splitSeasonTick) MG.splitSeasonTick(state);
    if (md.type === 'kontinental') state._continentalMidweek = true;
    MG.weeklyProcess(state, rng);
    delete state._continentalMidweek;
    state.lastReport = userReport;
    if (state.matchdayIndex >= state.fixtures.length && !state.seasonOver) MG.endSeason(state, rng);
    MG.saveRng(state, rng);
    return userReport;
  };


  // ---- V3.2 hadiah idempoten ---------------------------------------------
  // Semua hadiah uang klub user lewat sini: kunci prizePaid mencegah
  // pembayaran dobel walau endSeason/ronde diproses ulang. Amount
  // selalu diskalakan financeScale oleh pemanggil.
  MG.payPrizeOnce = function (state, key, label, amount) {
    amount = Math.round(Number(amount) || 0);
    if (!state || amount <= 0) return 0;
    if (!state.prizePaid || typeof state.prizePaid !== 'object')
      state.prizePaid = {};
    var fullKey = state.season + ':' + key;
    if (state.prizePaid[fullKey]) return 0;
    state.prizePaid[fullKey] = amount;
    state.balance += amount;
    if (MG.logFinance) MG.logFinance(state, label, amount);
    return amount;
  };

  MG.calculateSeasonAwards = function (state, table) {
    var players = [];
    Object.keys(state.clubs).forEach(function (clubId) {
      state.clubs[clubId].squad.forEach(function (p) {
        players.push({ playerId:p.id, name:p.name, clubId:clubId, pos:p.pos, goals:p.goals || 0, assists:p.assists || 0, apps:p.apps || 0, minutes:p.minutes || 0, rating:p.rating || 0, yellow:p.yellow || 0, cleanSheets:p.cleanSheets || 0 });
      });
    });
    var eligible = players.filter(function (p) { return p.apps > 0; });
    var top = eligible.slice().sort(function (a,b) { return b.goals-a.goals || b.assists-a.assists; })[0];
    var best = eligible.slice().sort(function (a,b) {
      return ((b.goals*2.4)+(b.assists*1.8)+(b.rating*0.6)+(b.apps*0.12)) -
        ((a.goals*2.4)+(a.assists*1.8)+(a.rating*0.6)+(a.apps*0.12));
    })[0];
    var young = eligible.filter(function (p) {
      var found = state.clubs[p.clubId].squad.find(function (x) { return x.id === p.playerId; });
      return found && found.age <= 21;
    }).sort(function (a,b) { return (b.goals+b.assists+b.rating*0.1)-(a.goals+a.assists+a.rating*0.1); })[0];
    var topAssist = eligible.slice().sort(function (a,b) {
      return b.assists-a.assists || b.goals-a.goals; })[0];
    var topKeeper = eligible.filter(function (p) { return p.pos === 'GK'; })
      .sort(function (a,b) { return b.cleanSheets-a.cleanSheets || b.apps-a.apps; })[0];
    var awards = [];
    function add(id, winner, value) {
      if (!winner) return;
      awards.push({ id:id, season:state.season, winnerId:winner.playerId || winner.clubId || winner.id, winnerName:winner.name || (winner.clubId ? MG.clubData(winner.clubId).name : ''), clubId:winner.clubId || null, value:value || null });
    }
    if (table[0]) add('club_champion', { clubId:table[0].id, name:MG.clubData(table[0].id).name });
    add('golden_boot', top, top && top.goals + ' gol');
    add('top_assist', topAssist, topAssist && topAssist.assists + ' assist');
    add('golden_glove', topKeeper, topKeeper && topKeeper.cleanSheets + ' clean sheet');
    add('player_of_season', best, best && best.rating + ' rating • ' + best.goals + ' gol • ' + best.assists + ' assist');
    add('young_player', young, young && young.goals + ' gol • ' + young.assists + ' assist');
    state.awards = state.awards || [];
    // V3.2: hadiah uang penghargaan individu masuk kas bila pemenang
    // dari klub user (idempoten, diskalakan financeScale, tidak meledak:
    // maks 5 penghargaan x Rp250jt x skala pendapatan).
    var awardCash = Math.round(250e6 *
      (MG.incomeScaleFor ? MG.incomeScaleFor(state.financeScale || 1) : 1));
    awards.forEach(function (a) {
      if (!state.awards.some(function (x) {
        return x.season === a.season && x.id === a.id;
      })) state.awards.unshift(a);
      if (a.id !== 'club_champion' && a.clubId === state.userClubId) {
        a.cashPrize = MG.payPrizeOnce(state, 'award:' + a.id,
          'Hadiah penghargaan ' + a.id.replace(/_/g, ' ') + ' (' + a.winnerName + ')',
          awardCash);
      }
    });
    // V2.9.10: satu berita penting akhir musim, bukan empat berita
    // terpisah. Detail lengkap ada di lemari trofi menu Karier.
    if (awards.length) MG.addNews(state, {
      cat: 'hasil', kind: 'good', importance: 'penting',
      title: 'Penghargaan musim ' + state.season + ' diumumkan',
      body: awards.map(function (a) {
        return ((MG.AWARD_LABELS && MG.AWARD_LABELS[a.id]) ||
          a.id.replace(/_/g, ' ')) + ': ' + a.winnerName +
          (a.value ? ' (' + a.value + ')' : '');
      }).join(' • ') + '. Lihat lemari trofi di menu Karier.',
      action: { screen: 'karier', label: 'Lihat Karier' }
    });
    return awards;
  };

  MG.endSeason = function (state, rng) {
    state.seasonOver = true;
    // Piala Dunia musim penentuan selalu selesai sebelum ringkasan.
    if (MG.finishWorldCup) MG.finishWorldCup(state);
    if (MG.finishContinentalBackground) MG.finishContinentalBackground(state, rng);
    // V2.9.8: selesaikan liga/cup/super cup semua negara; juara +
    // pool promosi/degradasi latar disimpan untuk musim depan dan
    // kualifikasi kontinental membaca tabel latar ini.
    if (MG.finishWorldComp) MG.finishWorldComp(state, rng);
    var table = MG.computeTable(state.leagueIds, state.results.filter(function (r) { return r.type === 'liga'; }), state.leagueId);
    var pos = table.findIndex(function (t) { return t.id === state.userClubId; }) + 1;
    var champion = MG.splitSeasonActive && MG.splitSeasonActive(state) && state.splitSeason.champion
      ? state.splitSeason.champion : table[0] ? table[0].id : null;
    var isID = MG.isIndonesia(state);
    var foreignPyramid = !isID && MG.hasPyramid(state.countryId);
    var promoted = isID && state.division > 1 ? table.slice(0, state.division === 4 ? 1 : 3).map(function (t) { return t.id; })
      : foreignPyramid && state.division === 2 ? MG.promotedFromTable(table, MG.pyramidSpots(state.countryId)) : [];
    var relegated = isID && state.division < 4 ? table.slice(-(state.division === 3 ? 4 : 3)).map(function (t) { return t.id; })
      : foreignPyramid && state.division === 1 ? table.slice(-MG.pyramidSpots(state.countryId)).map(function (t) { return t.id; }) : [];
    // Zona kontinental negara Apertura/Clausura mengikuti antrean juara
    // turnamen + tabel tahunan, bukan posisi tahunan mentah.
    var zonePos = pos;
    if (MG.splitSeasonActive && MG.splitSeasonActive(state) && state.division === 1) {
      zonePos = MG.splitSeasonRanking(state).indexOf(state.userClubId) + 1;
    }
    var continentalZone = MG.continentalZone
      ? MG.continentalZone(state.countryId, state.division === 1 ? zonePos : 0, state) : null;
    var continental = state.division === 1 && !!continentalZone;
    var targetMet = pos <= state.board.targetPos;
    var wageOk = MG.monthlyWageBill(state, state.userClubId) <= state.board.wageBudget * 1.1;
    var youthOk = state.youthMinutes >= state.board.youthTarget;
    var summary = {
      season: state.season, division: state.division, position: pos, champion: champion,
      cupWinner: state.cup.winner, aseanWinner: state.asean.winner, promoted: promoted,
      libWinner: state.continental && state.continental.lib ? state.continental.lib.winner : null,
      sudaWinner: state.continental && state.continental.suda ? state.continental.suda.winner : null,
      continentalWinners: (function () {
        var out = {};
        if (state.continental && state.continental.comps)
          MG.CONTINENTAL_KEYS.forEach(function (k) {
            out[k] = state.continental.comps[k] ? state.continental.comps[k].winner : null;
          });
        return out;
      })(),
      userContinental: MG.continentalUserComps ? MG.continentalUserComps(state) : [],
      continentalZone: continentalZone,
      targetPos: state.board.targetPos, targetMet: targetMet, wageOk: wageOk, youthOk: youthOk,
      youthMinutes: state.youthMinutes, balance: state.balance, relegated: relegated,
      continental: continental, leagueId: state.leagueId || null, countryId: state.countryId || 'ID',
      userClubId: state.userClubId,
      clubName: MG.clubData(state.userClubId) ? MG.clubData(state.userClubId).name : state.userClubId,
      leagueName: MG.leagueNameOf ? MG.leagueNameOf(state) : null,
      cupName: state.cup ? state.cup.name : null,
      aperturaChampion: MG.splitSeasonActive && MG.splitSeasonActive(state) ? state.splitSeason.aperturaChampion : null,
      clausuraChampion: MG.splitSeasonActive && MG.splitSeasonActive(state) ? state.splitSeason.clausuraChampion : null,
      worldCupChampion: state.national && state.national.worldCup &&
        state.national.worldCup.season === state.season ? state.national.worldCup.champion : null,
      topScorer: null,
      worldChampions: state.worldCompPrev && state.worldCompPrev.champions
        ? state.worldCompPrev.champions[state.countryId] || null : null
    };
    var scorers = [];
    Object.keys(state.clubs).forEach(function (id) {
      state.clubs[id].squad.forEach(function (p) { if (p.goals > 0) scorers.push({ name: p.name, club: MG.clubData(id).name, goals: p.goals }); });
    });
    scorers.sort(function (a, b) { return b.goals - a.goals; });
    summary.topScorer = scorers[0] || null;
    state.seasonSummary = summary;
    summary.awards = MG.calculateSeasonAwards(state, table);
    state.history.unshift(summary);
    // V3.2 hadiah liga terpisah & idempoten: partisipasi + posisi +
    // juara. Total dijaga sekelas hadiah posisi lama (tidak meledak):
    // partisipasi 30% basis, posisi 75% rumus lama, juara +45% basis.
    var prizeBase = !isID ? (state.division === 2 ? 3 : 8) : state.division === 1 ? 8 : state.division === 2 ? 5 : state.division === 3 ? 2.2 : 0.7;
    var prizeDec = isID && state.division === 4 ? 0.03 : isID && state.division === 3 ? 0.045 : 0.3;
    var prizeScale = MG.incomeScaleFor ? MG.incomeScaleFor(state.financeScale || 1) : 1;
    var participationPrize = MG.payPrizeOnce(state, 'liga:partisipasi',
      'Hadiah partisipasi liga', prizeBase * 0.3e9 * prizeScale);
    var prize = MG.payPrizeOnce(state, 'liga:posisi-' + pos,
      'Hadiah posisi akhir liga (peringkat ' + pos + ')',
      Math.max(prizeBase * 0.25, prizeBase - pos * prizeDec) * 0.75e9 * prizeScale);
    var championPrize = champion === state.userClubId
      ? MG.payPrizeOnce(state, 'liga:juara', 'Hadiah juara liga',
          prizeBase * 0.45e9 * prizeScale) : 0;
    summary.prizeBreakdown = { participation: participationPrize,
      position: prize, champion: championPrize };
    if (championPrize) MG.addNews(state, 'Hadiah juara liga ' +
      MG.fmtRp(championPrize) + ' masuk kas (di luar hadiah partisipasi + posisi).', 'good');
    prize = participationPrize + prize + championPrize;
    if (targetMet) {
      var boardBonus = Math.round(Math.max(120e6 * (MG.incomeScaleFor ? MG.incomeScaleFor(state.financeScale || 1) : 1), Math.min(2.5e9 * (MG.incomeScaleFor ? MG.incomeScaleFor(state.financeScale || 1) : 1), prize * 0.18)));
      state.balance += boardBonus;
      MG.logFinance(state, 'Bonus dewan: target musim tercapai', boardBonus);
      MG.addNews(state, 'Dewan memberikan bonus ' + MG.fmtRp(boardBonus) + ' karena target musim tercapai.', 'good');
    }
    if (MG.commercialSeasonEnd) MG.commercialSeasonEnd(state, pos);
    // V2.9.5 evaluasi target per kompetisi (piala + kontinental).
    MG.ensureBoardTargets(state);
    var stageReached = function (comp) {
      if (!comp) return null;
      if (comp.winner === state.userClubId) return 'Juara';
      if (comp.userStage) return comp.userStage;
      var ties = (comp.ties || []).filter(function (t) {
        return t.teamA === state.userClubId || t.teamB === state.userClubId;
      });
      if (ties.length) return ties[ties.length - 1].stage;
      return comp.groups && comp.groups.length ? 'Fase Grup' : null;
    };
    var compTargets = [];
    var cupReached = state.cup.winner === state.userClubId ? 'Juara'
      : state.cup.alive && state.cup.alive.indexOf(state.userClubId) >= 0
        ? state.cup.stage : null;
    // Piala: user gugur sebelum final tidak tercatat stage-nya secara
    // presisi; nilai dari hasil piala user di state.results.
    if (!cupReached) {
      var cupRounds = state.results.filter(function (r) {
        return r.type === 'piala' &&
          (r.homeId === state.userClubId || r.awayId === state.userClubId);
      }).length;
      cupReached = cupRounds >= 4 ? 'Final' : cupRounds === 3 ? 'Semifinal'
        : cupRounds === 2 ? 'Perempat Final' : cupRounds === 1 ? '16 Besar' : null;
    }
    if (cupReached && state.board.targets.piala)
      compTargets.push({ name: state.cup.name, reached: cupReached,
        target: state.board.targets.piala.stage });
    (state.board.targets.kontinental || []).forEach(function (ct) {
      var comp = state.continental && state.continental.comps
        ? state.continental.comps[ct.comp] : null;
      var reached = stageReached(comp);
      if (reached) compTargets.push({ name: ct.name, reached: reached,
        target: ct.stage });
    });
    summary.compTargets = compTargets.map(function (ct) {
      return { name: ct.name, reached: ct.reached, target: ct.target,
        met: (MG.STAGE_RANK[ct.reached] || 0) >= (MG.STAGE_RANK[ct.target] || 0) };
    });
    summary.compTargets.forEach(function (ct) {
      MG.applyConfidence(state, ct.met ? 5 : -4,
        ct.name + ': capai ' + ct.reached + ' vs target ' + ct.target);
    });
    if (summary.compTargets.length) MG.addNews(state, {
      cat: 'dewan', kind: 'info',
      title: 'Evaluasi target kompetisi dewan',
      body: summary.compTargets.map(function (ct) {
        return ct.name + ': capai ' + ct.reached + ' (target ' + ct.target +
          ') — ' + (ct.met ? 'tercapai' : 'belum tercapai') + '.';
      }).join(' ')
    });
    // V2.9.10: catat trofi/runner-up/penghargaan musim ini terstruktur
    // (termasuk super cup + final piala/kontinental) untuk lemari trofi.
    var superRecEnd = state.worldComp && state.worldComp.superCups
      ? state.worldComp.superCups[state.countryId] : null;
    if (superRecEnd && superRecEnd.played && superRecEnd.winner) {
      summary.superCupWinner = superRecEnd.winner;
      summary.superCupName = superRecEnd.name || 'Super Cup';
      summary.superCupRunnerUp = superRecEnd.winner === superRecEnd.homeId
        ? superRecEnd.awayId : superRecEnd.homeId;
    }
    summary.individualAwards = (summary.awards || []).filter(function (a) {
      return a.id !== 'club_champion' && a.clubId === state.userClubId;
    });
    summary.honours = MG.seasonHonours ? MG.seasonHonours(state, summary) : [];
    var runnerList = MG.seasonRunnerUps ? MG.seasonRunnerUps(state, summary) : [];
    function addRunner(key, name, icon) {
      if (runnerList.some(function (x) { return x.key === key; })) return;
      runnerList.push({ key: key, name: name, season: state.season,
        clubId: state.userClubId,
        clubName: MG.clubData(state.userClubId).name,
        kind: 'klub', icon: icon || 'medal' });
    }
    if (summary.superCupRunnerUp === state.userClubId)
      addRunner('supercup', summary.superCupName, 'medal');
    [['piala', state.cup], ['asean', state.asean]].forEach(function (pair) {
      var comp = pair[1];
      if (!comp || !comp.winner || comp.winner === state.userClubId) return;
      var last = (comp.results || [])[comp.results.length - 1];
      if (last && (last.homeId === state.userClubId ||
          last.awayId === state.userClubId))
        addRunner(pair[0], comp.name || pair[0], 'trophy');
    });
    if (state.continental && state.continental.comps)
      Object.keys(state.continental.comps).forEach(function (k) {
        var comp = state.continental.comps[k];
        var fin = comp && (comp.ties || []).find(function (t) {
          return t.stage === 'Final' && t.winner;
        });
        if (fin && fin.winner !== state.userClubId &&
            (fin.teamA === state.userClubId || fin.teamB === state.userClubId))
          addRunner('cont-' + k, MG.CONTINENTAL_NAMES[k] || k, 'globe');
      });
    if (state.splitSeason && state.splitSeason.finalPlayed &&
        state.splitSeason.champion !== state.userClubId &&
        (state.splitSeason.aperturaChampion === state.userClubId ||
         state.splitSeason.clausuraChampion === state.userClubId))
      addRunner('final-liga', 'Final Liga', 'trophy');
    summary.runnerUps = runnerList;
    // V3.9 akhir musim masih krisis dalam = konsekuensi nyata.
    var fcEnd = MG.financeCrisisTick(state, 'akhir-musim');
    if (fcEnd.level >= 2 && !state.sacked) {
      MG.applyConfidence(state, -12, 'Akhir musim dalam krisis keuangan');
      MG.addNews(state, 'Dewan menilai musim ini gagal secara finansial: ' +
        'saldo ' + MG.fmtRp(state.balance) + ' di akhir musim.', 'warn');
    }
    if (!targetMet) state.failedSeasons++; else if (fcEnd.level < 2) state.failedSeasons = 0;
    if (MG.managerSeasonEnd) MG.managerSeasonEnd(state, summary);
    if (state.failedSeasons >= 2) {
      if (MG.modeRules && !MG.modeRules(state).canBeSacked) {
        MG.addNews(state, 'Mode Sandbox: target gagal dua musim, tetapi Anda tidak dipecat. Rating manajer turun.', 'warn');
        state.failedSeasons = 0;
      } else {
        state.sacked = true;
        if (MG.ensureManager) { MG.ensureManager(state).sackings++; MG.adjustManagerRating(state, -5 * MG.modeRules(state).ratingSwing, 'Dipecat: target gagal dua musim'); }
        MG.addNews(state, 'Target dewan gagal dua musim beruntun. Anda dipecat.', 'bad');
      }
    }
    if (MG.computeContinentalNext) MG.computeContinentalNext(state, rng);
    // Kualifikasi nyata musim depan dari continentalNext (posisi liga +
    // juara bertahan + juara piala), bukan sekadar label zona.
    var nextComps = state.continentalNext && state.continentalNext.qualifiers
      ? MG.CONTINENTAL_KEYS.filter(function (k) {
          return (state.continentalNext.qualifiers[k] || []).indexOf(state.userClubId) >= 0;
        }) : [];
    summary.continentalNextComps = nextComps;
    if (nextComps.length) MG.addNews(state, 'Finis peringkat ' + pos +
      (zonePos !== pos ? ' (antrean kualifikasi ' + zonePos + ')' : '') + ': ' +
      MG.clubData(state.userClubId).name + ' lolos ke ' +
      nextComps.map(function (k) { return MG.CONTINENTAL_NAMES[k]; }).join(' + ') +
      ' musim depan — jadwal tengah pekannya akan masuk kalender!', 'good');
    else if (state.division === 1) MG.addNews(state,
      'Finis peringkat ' + pos + ': belum lolos kompetisi kontinental musim depan. ' +
      'Zona berwarna di klasemen menunjukkan slot koefisien negara Anda.', 'info');
    if (!state.sacked && MG.refreshJobOffers) MG.refreshJobOffers(state, rng, true);
    MG.applyConfidence(state, targetMet ? 14 : -10,
      'Akhir musim: finis ' + pos + ' vs target ' + state.board.targetPos);
    MG.applyConfidence(state, wageOk ? 3 : -4, wageOk ? 'Gaji dalam anggaran' : 'Gaji melewati anggaran');
    MG.applyConfidence(state, youthOk ? 3 : -2, youthOk ? 'Target menit U-21 tercapai' : 'Target menit U-21 belum tercapai');
    MG.addNews(state, 'Musim ' + state.season + ' selesai: finis peringkat ' + pos + ' (target ' + state.board.targetPos + '), juara ' + (champion ? MG.clubData(champion).name : '-') + '.', targetMet ? 'good' : 'warn');
    if (MG.flushWeeklyNewsDigest)
      MG.flushWeeklyNewsDigest(state, 'akhir musim ' + state.season);
  };

  // Musim berikutnya: promosi/degradasi lintas tiga tier yang memiliki data peserta.
  MG.nextSeason = function (state, acceptJobOffer) {
    if (MG.transferBeforeNextSeason) MG.transferBeforeNextSeason(state);
    var rng = MG.rng(state);
    var nextId = nextIdFactory(state);
    var summary = state.seasonSummary;
    var oldDivision = state.division;
    var table = MG.computeTable(state.leagueIds, state.results.filter(function (r) { return r.type === 'liga'; }), state.leagueId);
    var isID = MG.isIndonesia(state);
    var foreignPyramid = !isID && MG.hasPyramid(state.countryId);
    var promoted = isID && oldDivision > 1 ? table.slice(0, oldDivision === 4 ? 1 : 3).map(function (x) { return x.id; })
      : foreignPyramid && oldDivision === 2 ? MG.promotedFromTable(table, MG.pyramidSpots(state.countryId)) : [];
    var relegated = isID && oldDivision < 4 ? table.slice(-(oldDivision === 3 ? 4 : 3)).map(function (x) { return x.id; })
      : foreignPyramid && oldDivision === 1 ? table.slice(-MG.pyramidSpots(state.countryId)).map(function (x) { return x.id; }) : [];
    var userPromoted = promoted.indexOf(state.userClubId) >= 0;
    var userRelegated = relegated.indexOf(state.userClubId) >= 0;

    // V3.8: semua pinjaman kembali ke klub asal sebelum aging/kontrak
    // (jalur lama menghapus loan-in user & menahan loan-in AI permanen).
    var returnedLoans = MG.returnLoans(state, rng);
    returnedLoans.forEach(function (r) {
      if (r.from === state.userClubId || r.to === state.userClubId)
        MG.addNews(state, 'Masa pinjaman ' + r.name + ' selesai, ia kembali ke ' +
          (MG.clubData(r.to) ? MG.clubData(r.to).name : r.to) + '.', 'info');
    });
    // V3.10: tawaran diterima di akhir musim TIDAK boleh melompat
    // langsung ke switchClub. Jalur lama menaikkan season lalu return,
    // sehingga umur/kontrak/promosi-degradasi/akademi tidak pernah
    // diproses dan riwayat terlihat mengulang musim yang sama.
    // Sekarang rollover musim berjalan penuh dulu di klub lama, baru
    // pindah di ujung nextSeason (musim baru yang sama untuk semua).
    var pendingSwitchOffer = null;
    if (acceptJobOffer) {
      if (typeof acceptJobOffer === 'object' && acceptJobOffer.clubId)
        pendingSwitchOffer = acceptJobOffer;
      else if (typeof acceptJobOffer === 'string')
        pendingSwitchOffer = (state.jobOffers || []).find(function (o) {
          return o.id === acceptJobOffer;
        }) || (state.jobOffer && state.jobOffer.id === acceptJobOffer
          ? state.jobOffer : null);
      else pendingSwitchOffer = state.jobOffer ||
        (state.jobOffers && state.jobOffers[0]) || null;
      if (pendingSwitchOffer && !MG.clubData(pendingSwitchOffer.clubId))
        pendingSwitchOffer = null;
      // Instansiasi klub tujuan SEBELUM aging agar skuadnya ikut
      // menua/kontrak berkurang seperti semua klub lain.
      if (pendingSwitchOffer && MG.ensureClubInstantiated)
        MG.ensureClubInstantiated(state, rng, pendingSwitchOffer.clubId);
    }
    if (userPromoted) {
      state.division = oldDivision - 1;
      var upLeague = MG.leagueForTier(state.countryId, state.division);
      MG.addNews(state, 'PROMOSI! ' + MG.clubData(state.userClubId).name + ' naik ke ' +
        (upLeague ? upLeague.name : MG.divisionName(state.division)) + '.', 'good');
    } else if (userRelegated) {
      state.division = oldDivision + 1;
      var downLeague = MG.leagueForTier(state.countryId, state.division);
      MG.addNews(state, 'Degradasi: ' + MG.clubData(state.userClubId).name + ' turun ke ' +
        (downLeague ? downLeague.name : MG.divisionName(state.division)) + '.', 'bad');
    }

    if (foreignPyramid) {
      // Tukar pool tier1/tier2: tier user dari tabel nyata, tier lain dari
      // simulasi latar. Tim B/Jong/reserve tidak pernah promosi.
      if (!state.divisionPools || !state.divisionPools[1] || !state.divisionPools[2]) {
        state.divisionPools = MG.pyramidPools(state.countryId);
        state.divisionPools[oldDivision] = state.leagueIds.slice();
      }
      var pool1 = state.divisionPools[1].slice(), pool2 = state.divisionPools[2].slice();
      var downIds = oldDivision === 1 ? relegated
        : MG.backgroundTable(rng, pool1).slice(-MG.pyramidSpots(state.countryId)).map(function (t) { return t.id; });
      var upIds = oldDivision === 2 ? promoted
        : MG.promotedFromTable(MG.backgroundTable(rng, pool2), MG.pyramidSpots(state.countryId));
      state.divisionPools[1] = pool1.filter(function (id) { return downIds.indexOf(id) < 0; }).concat(upIds);
      state.divisionPools[2] = pool2.filter(function (id) { return upIds.indexOf(id) < 0; }).concat(downIds);
      // Instansiasi klub yang belum ada (save lama satu liga / pindahan).
      state.divisionPools[1].concat(state.divisionPools[2]).forEach(function (cid) {
        if (!state.clubs[cid]) {
          var cd = MG.clubData(cid);
          state.clubs[cid] = { id: cid, elo: 1500 + (cd.strength - 70) * 14,
            squad: MG.makeSquad(rng, cd, nextId), form: [] };
        }
      });
      var newLeague = MG.leagueForTier(state.countryId, state.division);
      if (newLeague) { state.leagueId = newLeague.id; state.financeScale = newLeague.financeScale; }
      state.leagueIds = state.divisionPools[state.division].slice();
      if (state.leagueIds.indexOf(state.userClubId) < 0) state.leagueIds.push(state.userClubId);
      MG.addNews(state, 'Promosi ke ' + (MG.leagueForTier(state.countryId, 1) || {}).name + ': ' +
        upIds.map(function (id) { return MG.clubData(id).name; }).join(', ') +
        '. Degradasi: ' + downIds.map(function (id) { return MG.clubData(id).name; }).join(', ') + '.', 'info');
    } else if (!isID) {
      state.leagueIds = MG.clubsInLeague(state.leagueId).map(function (c) { return c.id; });
    } else if (!state.divisionPools) {
      state.divisionPools = {
        1: MG.CLUBS_L1.map(function (club) { return club.id; }),
        2: MG.CLUBS_L2.map(function (club) { return club.id; }),
        3: (MG.CLUBS_L3 || []).map(function (club) { return club.id; }),
        4: (MG.CLUBS_L4_PLAYABLE || []).map(function (club) { return club.id; })
      };
      state.divisionPools[oldDivision] = state.leagueIds.slice();
    }
    function rankedIds(pool, descending) { // hanya piramida Indonesia
      return pool.slice().sort(function (a, b) {
        var ca = MG.clubData(a), cb = MG.clubData(b);
        return (descending ? cb.strength - ca.strength : ca.strength - cb.strength) || a.localeCompare(b);
      });
    }
    function replaceIds(pool, removeIds, addIds) {
      var next = pool.filter(function (id) { return removeIds.indexOf(id) < 0; });
      addIds.forEach(function (id) { if (next.indexOf(id) < 0) next.push(id); });
      return next;
    }
    if (isID) {
      // V2.9.4 audit promosi/degradasi: SEMUA batas piramida bertukar
      // tiap musim (1<->2: 3, 2<->3: 3, 3<->4: 4 juara grup Liga 4),
      // bukan hanya batas tier user. Tier user memakai tabel nyata,
      // tier lain simulasi latar. Ukuran pool tetap, tanpa klub dobel.
      if (!state.divisionPools[4] || !state.divisionPools[4].length)
        state.divisionPools[4] = (MG.CLUBS_L4_PLAYABLE || []).map(function (c) { return c.id; });
      state.liga4GroupAssign = state.liga4GroupAssign || {};
      var groupOf4 = function (cid) {
        return MG.liga4GroupOfState(state, cid);
      };
      var ranking = {};
      [1, 2, 3].forEach(function (tier) {
        var pool = (state.divisionPools[tier] || []).slice();
        ranking[tier] = tier === oldDivision
          ? table.map(function (t) { return t.id; })
              .concat(pool.filter(function (id) {
                return table.every(function (t) { return t.id !== id; });
              }))
          : MG.backgroundTable(rng, pool).map(function (t) { return t.id; });
      });
      // Liga 4: juara tiap grup promosi.
      var champions4 = MG.LIGA4_GROUP_IDS.map(function (g) {
        var ids = state.divisionPools[4].filter(function (id) { return groupOf4(id) === g; });
        if (!ids.length) return null;
        if (oldDivision === 4 && g === state.liga4Group && table.length)
          return table[0].id;
        return MG.backgroundTable(rng, ids)[0].id;
      }).filter(Boolean);
      ranking[4] = champions4.concat(state.divisionPools[4].filter(function (id) {
        return champions4.indexOf(id) < 0;
      }));
      // Batas 3->4 hanya sebanyak juara grup Liga 4 yang ada (pool
      // Liga 4 bisa kosong pada save/modul lama): ukuran pool tetap.
      var spots = { 1: 3, 2: 3, 3: Math.min(4, champions4.length) };
      var moves = {};
      [1, 2, 3].forEach(function (tier) {
        moves[tier] = {
          down: spots[tier] ? ranking[tier].slice(-spots[tier]) : [],
          up: tier === 3 ? champions4.slice(0, spots[3])
            : ranking[tier + 1].slice(0, spots[tier])
        };
      });
      var newPools = {};
      [1, 2, 3, 4].forEach(function (tier) {
        var pool = (state.divisionPools[tier] || []).slice();
        var out = [];
        var into = [];
        if (tier < 4) { out = out.concat(moves[tier].down); into = into.concat(moves[tier].up); }
        if (tier > 1) { out = out.concat(moves[tier - 1].up); into = into.concat(moves[tier - 1].down); }
        newPools[tier] = replaceIds(pool, out, into);
      });
      state.divisionPools = newPools;
      state.pyramidMoves = moves;
      // V3.9 klub degradasi mengisi defisit target grup (bukan grup
      // terkecil absolut yang membuat grup besar menyusut tiap musim).
      MG.rebalanceLiga4Groups(state);
      [1, 2, 3].forEach(function (tier) {
        MG.addNews(state, 'Promosi ke ' + MG.divisionName(tier) + ': ' +
          moves[tier].up.map(function (id) { return MG.clubData(id).name; }).join(', ') +
          '. Degradasi ke ' + MG.divisionName(tier + 1) + ': ' +
          moves[tier].down.map(function (id) { return MG.clubData(id).name; }).join(', ') + '.', 'info');
      });
      if (state.division === 4) {
        state.liga4Group = groupOf4(state.userClubId);
        state.leagueIds = state.divisionPools[4]
          .filter(function (id) { return groupOf4(id) === state.liga4Group; });
        if (state.leagueIds.indexOf(state.userClubId) < 0) state.leagueIds.push(state.userClubId);
      } else {
        state.liga4Group = null;
        state.leagueIds = (state.divisionPools[state.division] || []).slice();
        if (state.leagueIds.indexOf(state.userClubId) < 0) {
          state.leagueIds[state.leagueIds.length - 1] = state.userClubId;
          state.divisionPools[state.division] = state.leagueIds.slice();
        }
      }
      state.leagueIds.forEach(function (cid) { MG.ensureClubInstantiated(state, rng, cid); });
      var idLeague = MG.leagueForTier('ID', state.division);
      if (idLeague) { state.leagueId = idLeague.id; state.financeScale = idLeague.financeScale; }
    }
    state.aseanQualified = false; // V2.9.4: kualifikasi lewat kontinental (ACC/ACL)
    state.jobOffer = null;
    // Snapshot akhir musim dengan nomor musim yang benar (sebelum ++).
    Object.keys(state.clubs).forEach(function (cid) {
      (state.clubs[cid].squad || []).forEach(function (pl) {
        // Riwayat detail hanya klub user (save ramping); klub lain
        // snapshot awal saja, chart memakai fallback berlabel.
        if (cid === state.userClubId)
          MG.recordPlayerHistory(state, pl, 'akhir-musim');
        else MG.ensurePlayerHistory(state, pl, 'akhir-musim');
      });
    });
    state.season++;
    // Pemain: umur +1, kontrak -1, pensiun, bebas transfer bila kontrak habis (klub AI perpanjang otomatis sebagian).
    Object.keys(state.clubs).forEach(function (clubId) {
      var club = state.clubs[clubId];
      club.squad = club.squad.filter(function (p) {
        p.prevPerfFactor = MG.performanceFactor
          ? MG.performanceFactor(p, MG.teamMatchesPlayed(club.squad)) : 1;
        // V3.13: rating rata-rata musim lalu disimpan sebelum reset
        // agar Rating Tertinggi awal musim tidak kosong.
        p.prevRatingAvg = p.apps > 0 && p.ratingSum > 0
          ? Math.round((p.ratingSum / p.apps) * 10) / 10 : 0;
        p.prevApps = p.apps || 0;
        p.age++; p.contract--; p.apps = 0; p.goals = 0; p.assists = 0; p.minutes = 0;
        p.cleanSheets = 0; p.ratingSum = 0; p.workload = 0; p.valueTrendPct = 0;
        p.yellow = 0; p.injury = 0; p.suspension = 0;
        p.fitness = rng.int(85, 100); p.morale = clamp(p.morale + 5, 40, 85); p.form = 65;
        var retirementChance = p.age < 34 ? 0 : p.age === 34 ? 0.03 : p.age === 35 ? 0.10 : p.age === 36 ? 0.24 : p.age === 37 ? 0.42 : p.age === 38 ? 0.62 : p.age === 39 ? 0.78 : 0.92;
        retirementChance = clamp(retirementChance + (p.naturalFitness != null ? (55 - p.naturalFitness) * 0.002 : 0) + (p.injuryHistory ? Math.min(0.12, p.injuryHistory * 0.01) : 0), 0, 0.98);
        if (rng.chance(retirementChance)) {
          state.retiredPlayers = state.retiredPlayers || [];
          p.retired = true; p.retiredAtSeason = state.season;
          state.retiredPlayers.push({ id:p.id, name:p.name, age:p.age, rating:p.rating, clubId:clubId, retiredAtSeason:state.season, goals:p.goals, apps:p.apps });
          if (clubId === state.userClubId) MG.addNews(state, p.name + ' memutuskan pensiun pada usia ' + p.age + ' tahun. Rekam jejaknya tersimpan dalam sejarah klub.', 'info');
          return false;
        }
        if (p.contract <= 0) {
          if (clubId === state.userClubId) { MG.addNews(state, 'Kontrak ' + p.name + ' habis dan ia pergi gratis. Perpanjang kontrak lebih awal musim ini.', 'warn'); (state.freeAgents = state.freeAgents || []).push(p); return false; }
          // V3.8 regenerasi: AI tidak memperpanjang semua kontrak;
          // pemain tua/lemah dilepas ke bebas transfer, inti diperpanjang.
          if ((p.age >= 34 && rng.chance(0.5)) ||
              (p.age >= 31 && p.rating < (MG.clubData(clubId) || {}).strength - 6 && rng.chance(0.35))) {
            (state.freeAgents = state.freeAgents || []).push(p);
            return false;
          }
          p.contract = rng.int(1, 3);
        }
        p.wage = MG.wageFor(p.rating, p.age); p.value = MG.valueFor(p);
        var clubDataForWage = MG.clubData(clubId);
        if (clubDataForWage) MG.scaleSquadFinance([p], clubDataForWage);
        // V2.9.5 performa musim lalu terbawa sebagian ke nilai/gaji
        // awal musim baru (bukan reset buta).
        var carry = clamp(1 + ((p.prevPerfFactor || 1) - 1) * 0.5, 0.8, 1.3);
        p.value = Math.max(25e6, Math.round(p.value * carry / 25e6) * 25e6);
        p.wage = Math.max(1e6, Math.round(p.wage *
          clamp(1 + ((p.prevPerfFactor || 1) - 1) * 0.3, 0.88, 1.18) / 1e6) * 1e6);
        p.releaseClause = Math.round(p.value * 2 / 25e6) * 25e6;
        if (clubId === state.userClubId) MG.recordPlayerHistory(state, p, 'awal-musim');
        else MG.ensurePlayerHistory(state, p, 'awal-musim');
        return true;
      });
      // V3.8 regenerasi AI: intake youth tahunan + lepas surplus tua
      // (jalur lama hanya refill umur 19-34 bila skuad <22).
      if (clubId !== state.userClubId) MG.aiRegenerateClub(state, rng, clubId);
    });
    // Akademi U19/U23 (V2.5.0): menua, lulus, intake baru. Fallback
    // lama hanya bila modul akademi tidak dimuat (tes lama).
    if (MG.academyNextSeason) MG.academyNextSeason(state, rng);
    else {
      var fx = MG.staffEffects(state);
      var intake = [];
      for (var i = 0; i < 3; i++) {
        var youth = MG.makePlayer(rng, { id: nextId('p'), name: MG.playerName(rng, null, state.countryId), pos: rng.pick(['DF','MF','MF','FW']), role: 'youth', strength: fx.academyQuality, homegrown: true });
        MG.scaleSquadFinance([youth], MG.clubData(state.userClubId));
        youth.potential = clamp(youth.potential + Math.round((fx.academyQuality - 62) / 4), youth.rating, 88);
        state.clubs[state.userClubId].squad.push(youth);
        intake.push(youth.name + ' (' + youth.pos + ', rating ' + youth.rating + ', potensial ' + youth.potential + ')');
      }
      MG.addNews(state, 'Akademi meluluskan 3 prospek: ' + intake.join(', ') + '.', 'good');
    }
    // Staff: kontrak berkurang, yang habis diganti kandidat pasar secara otomatis bila tidak diperpanjang.
    Object.keys(state.staff).forEach(function (key) {
      state.staff[key].contract--;
      if (state.staff[key].contract <= 0) {
        var replacement = state.staffMarket.find(function (s) { return s.role === key; });
        MG.addNews(state, 'Kontrak ' + MG.STAFF_ROLES.find(function (r) { return r.key === key; }).name + ' ' + state.staff[key].name + ' habis.' + (replacement ? ' Posisi diisi ' + replacement.name + ' dari pasar staff.' : ''), 'warn');
        if (replacement) { state.staff[key] = replacement; state.staffMarket = state.staffMarket.filter(function (s) { return s.id !== replacement.id; }); }
        else state.staff[key].contract = 1;
      }
    });
    state.staffMarket = MG.makeStaffMarket(rng, nextId, state.financeScale, MG.staffMarketContext(state));
    state.staffMarketPhaseKey = MG.staffMarketPhase(state);
    // Slot komersial hanya diperpanjang melalui negosiasi; tidak ada auto-renew.
    if (MG.repayBoardLoan) MG.repayBoardLoan(state);
    if (MG.commercialNextSeason) MG.commercialNextSeason(state, rng);
    // Cicilan transfer jatuh tempo + klausul kedaluwarsa (V2.5.1).
    if (MG.transferSeasonTick) MG.transferSeasonTick(state);
    state.sponsorOffers = MG.createSponsorOffers ? MG.createSponsorOffers(state, rng) : [];
    // V2.9.5 target dewan dinamis: dari capaian musim lalu (summary)
    // + kekuatan/dana + kompetisi musim depan. Dihitung setelah
    // buildSeason agar peserta kontinental musim ini diketahui.
    var prevSummary = summary;
    state.board = {
      targetPos: MG.boardTargetFor(state, state.userClubId, state.leagueIds),
      wageBudget: Math.round(MG.monthlyWageBill(state, state.userClubId) * 1.22),
      youthTarget: 900, targets: null
    };
    state.youthMinutes = 0; state.warnings = 0; state.seasonSummary = null; state.pendingOffer = null;
    state.subInstruction = null;
    // V3.8: musim baru tidak mulai tanpa kiper/11 pemain (kontrak
    // kiper habis -> akademi/bebas transfer/prospek darurat).
    MG.ensureMatchSquad(state, rng, state.userClubId);
    MG.buildSeason(state, rng);
    MG.ensureTeamSchemes(state);
    state.board.targets = MG.computeBoardTargets(state, prevSummary);
    state.board.targetPos = state.board.targets.liga.pos;
    // Timnas: jadwal siklus musim baru + reset penanda musiman.
    if (MG.ensureNational) MG.ensureNational(state);
    if (MG.nationalNextSeason) MG.nationalNextSeason(state);
    if (MG.mediaNextSeason) MG.mediaNextSeason(state);
    if (!pendingSwitchOffer) {
      MG.addNews(state, 'Musim ' + state.season + ' dimulai di ' + MG.leagueNameOf(state) + '.', 'info');
      MG.announceBoardTargets(state, prevSummary);
    } else {
      // Rollover selesai (umur +1, kontrak -1, pinjaman pulang,
      // promosi/degradasi, akademi): sekarang pindah ke klub tujuan
      // untuk musim baru yang sama. switchClub membangun kalender
      // tujuan; riwayat musim lalu tetap klub lama.
      var switchRes = MG.switchClub(state, pendingSwitchOffer, rng);
      if (switchRes && switchRes.ok) {
        state.jobOffers = []; state.jobOffer = null;
        MG.addNews(state, 'Musim ' + state.season + ' dimulai di ' +
          MG.leagueNameOf(state) + ' bersama klub baru Anda.', 'info');
        MG.announceBoardTargets(state, null);
      } else {
        MG.addNews(state, 'Musim ' + state.season + ' dimulai di ' + MG.leagueNameOf(state) + '.', 'info');
        MG.announceBoardTargets(state, prevSummary);
      }
    }
    MG.saveRng(state, rng);
  };


  // Penawaran & tanda tangan sponsor/slot komersial: js/commercial.js

  // Pindah klub (terima tawaran): instansiasi liga tujuan bila belum ada,
  // bangun ulang kalender/dewan/staff. Sejarah & rating manajer dipertahankan.
  MG.switchClub = function (state, offer, rngOpt) {
    var club = MG.clubData(offer.clubId);
    if (!club) return { ok: false, msg: 'Klub tujuan tidak ditemukan.' };
    var rng = rngOpt || MG.rng(state);
    var nextId = nextIdFactory(state);
    var league = MG.leagueById(club.leagueId);
    var isID = !club.country || club.country === 'ID' || club.country === 'IDN';
    var pool = isID
      ? MG.CLUBS_L1.concat(MG.CLUBS_L2).concat(MG.CLUBS_L3 || []).concat(MG.CLUBS_ASEAN)
          .concat((club.tier || 1) >= 3 ? (MG.CLUBS_L4_PLAYABLE || []) : [])
      : MG.countryLeagues(club.country).reduce(function (acc, l) {
          return acc.concat(MG.clubsInLeague(l.id));
        }, []);
    pool.forEach(function (c) {
      if (!state.clubs[c.id]) {
        state.clubs[c.id] = { id: c.id, elo: 1500 + (c.strength - 70) * 14, squad: MG.makeSquad(rng, c, nextId), form: [] };
      }
    });
    var fromName = MG.clubData(state.userClubId) ? MG.clubData(state.userClubId).name : state.userClubId;
    // V3.10: tier tujuan mengikuti pool hasil promosi/degradasi musim
    // ini bila pindah di negara yang sama, bukan tier katalog statis.
    var sameCountryPools = state.divisionPools &&
      ((isID && MG.isIndonesia(state)) || state.countryId === club.country)
      ? state.divisionPools : null;
    var poolTier = null;
    if (sameCountryPools) Object.keys(sameCountryPools).forEach(function (tier) {
      if ((sameCountryPools[tier] || []).indexOf(club.id) >= 0)
        poolTier = Number(tier);
    });
    state.userClubId = club.id;
    state.countryId = club.country || 'ID';
    state.leagueId = club.leagueId;
    state.division = poolTier || club.tier || 1;
    if (poolTier && MG.leagueForTier) {
      var tierLeague = MG.leagueForTier(state.countryId, poolTier);
      if (tierLeague) { state.leagueId = tierLeague.id; league = tierLeague; }
    }
    state.financeScale = league ? league.financeScale : 1;
    if (isID) {
      state.divisionPools = sameCountryPools && sameCountryPools[1] ? sameCountryPools : {
        1: MG.CLUBS_L1.map(function (c) { return c.id; }),
        2: MG.CLUBS_L2.map(function (c) { return c.id; }),
        3: (MG.CLUBS_L3 || []).map(function (c) { return c.id; }),
        4: (MG.CLUBS_L4_PLAYABLE || []).map(function (c) { return c.id; })
      };
      state.liga4Group = state.division === 4
        ? (MG.liga4GroupOfState ? MG.liga4GroupOfState(state, club.id)
          : MG.liga4GroupOf(club.id)) : null;
      state.leagueIds = state.division === 4
        ? state.divisionPools[4].filter(function (id) {
            return (MG.liga4GroupOfState
              ? MG.liga4GroupOfState(state, id) : MG.liga4GroupOf(id)) ===
              state.liga4Group;
          })
        : state.divisionPools[state.division].slice();
      if (state.leagueIds.indexOf(club.id) < 0) state.leagueIds[state.leagueIds.length - 1] = club.id;
    } else {
      state.divisionPools = sameCountryPools && sameCountryPools[1]
        ? sameCountryPools : MG.pyramidPools(club.country);
      state.leagueIds = (state.divisionPools[state.division] ||
        MG.clubsInLeague(club.leagueId).map(function (c) { return c.id; })).slice();
      if (state.leagueIds.indexOf(club.id) < 0) state.leagueIds.push(club.id);
    }
    state.staff = MG.makeStaffTeam(rng, club, nextId);
    state.staffMarket = MG.makeStaffMarket(rng, nextId, state.financeScale, MG.staffMarketContext(state));
    state.staffMarketPhaseKey = MG.staffMarketPhase(state);
    state.balance = offer.budget || state.balance;
    state.ticketPrice = club.ticket;
    state.sponsor = null; state.apparel = null; state.commercial = null; state.boardLoan = null; state.academy = null;
    state.confidence = 72; state.warnings = 0; state.failedSeasons = 0;
    state.sacked = false; state.seasonOver = false; state.seasonSummary = null;
    state.lineupOverride = {}; state.teamSchemes = null; state.schemeByComp = null;
    state.subInstruction = null; state.setPieceTakers = null; state.youthMinutes = 0;
    state.pendingOffer = null; state.lastReport = null;
    var wageBill = MG.monthlyWageBill(state, club.id);
    state.board = { targetPos: MG.boardTargetFor(state, club.id, state.leagueIds), wageBudget: Math.round(wageBill * 1.25), youthTarget: 900, targets: null };
    Object.keys(state.clubs).forEach(function (cid) {
      state.clubs[cid].squad.forEach(function (p) { if (p.scouted == null) p.scouted = cid === club.id ? 100 : 30; });
    });
    if (MG.ensureManager) MG.ensureManager(state);
    if (MG.ensureMatchSettings) MG.ensureMatchSettings(state);
    MG.buildSeason(state, rng);
    MG.ensureTeamSchemes(state);
    state.board.targets = MG.computeBoardTargets(state, null);
    state.board.targetPos = state.board.targets.liga.pos;
    if (MG.ensureCommercial) MG.ensureCommercial(state);
    if (MG.ensureAcademy) MG.ensureAcademy(state);
    if (MG.ensureTransferState) MG.ensureTransferState(state);
    // Pindah klub tidak melepas kursi timnas (peran berdampingan).
    if (MG.ensureNational) MG.ensureNational(state);
    if (MG.ensureMedia) { var ms = MG.ensureMedia(state); ms.pending = null; ms.oppMotivation = null; ms.travelPlan = null; }
    state.sponsorOffers = MG.createSponsorOffers ? MG.createSponsorOffers(state, rng) : [];
    MG.addNews(state, 'Anda pindah dari ' + fromName + ' ke ' + club.name + ' (' + MG.leagueNameOf(state) + '). Gaji manajer ' +
      MG.fmtRp(offer.salary || 0) + '/bulan, dana klub ' + MG.fmtRp(state.balance) + ', target peringkat ' + state.board.targetPos + '.', 'good');
    if (!rngOpt) MG.saveRng(state, rng);
    return { ok: true, msg: 'Resmi menjadi manajer ' + club.name + '!' };
  };

  // Sandbox: tambah dana bebas.
  MG.sandboxAddFunds = function (state, amount) {
    if (state.gameMode !== 'sandbox') return { ok: false, msg: 'Hanya tersedia di mode Sandbox.' };
    var amt = Math.max(0, Math.round(Number(amount) || 0));
    state.balance += amt;
    MG.logFinance(state, 'Dana Sandbox ditambahkan', amt);
    return { ok: true, msg: 'Dana ditambah ' + MG.fmtRp(amt) + '.' };
  };

  // ---- Transfer ----
  MG.scoutRecommendations = function (state) {
    var fx = MG.staffEffects(state);
    var list = [];
    state.leagueIds.forEach(function (clubId) {
      if (clubId === state.userClubId) return;
      state.clubs[clubId].squad.forEach(function (p) {
        // Scout bagus menemukan pemain undervalued: nilai rendah vs rating/potensial.
        var score = p.rating + (p.potential - p.rating) * 0.8 - p.value / 4e9;
        list.push({ player: p, clubId: clubId, score: score });
      });
    });
    list.sort(function (a, b) { return b.score - a.score; });
    var rng = MG.rng(state);
    var out = list.slice(0, 8).map(function (x) {
      var level = MG.scoutedLevel ? MG.scoutedLevel(state, x.player, x.clubId) : 100;
      var err = level >= 75 ? 0 : Math.max(1, Math.round((fx.scoutError || 3) * (100 - level) / 100));
      return { playerId: x.player.id, clubId: x.clubId, scouted: level,
        shownRating: clamp(x.player.rating + Math.round(rng.range(-err, err)), 40, 99) };
    });
    MG.saveRng(state, rng);
    return out;
  };

  MG.buyPlayer = function (state, clubId, playerId, fee, wageOffer, years) {
    if (fee > 0 && MG.financeEmbargo && MG.financeEmbargo(state))
      return { ok: false, msg: 'Embargo transfer: saldo klub minus, dewan melarang pembelian berbayar sampai saldo positif.' };
    // V2.5.1: pembelian lewat negosiasi counter-offer. Fee yang langsung
    // diterima klub penjual diselesaikan saat itu juga (syarat pribadi
    // pemain+agen tetap dicek); fee kurang menjadi thread counter.
    if (MG.startBuyNegotiation) {
      var started = MG.startBuyNegotiation(state, clubId, playerId,
        { fee: fee, wage: wageOffer, years: years });
      if (!started.thread) return started;
      if (started.thread.status === 'fee-agreed')
        return MG.acceptBuyCounter(state, started.thread.id);
      return { ok: false, thread: started.thread, msg: started.msg };
    }
    var rng = MG.rng(state);
    var from = clubId === 'free' ? state.freeAgents : state.clubs[clubId].squad;
    var p = from.find(function (x) { return x.id === playerId; });
    if (!p) return { ok: false, msg: 'Pemain tidak ditemukan.' };
    if (!MG.transferWindowOpen(state) && clubId !== 'free') return { ok: false, msg: 'Jendela transfer sedang tutup. Pemain bebas transfer tetap bisa direkrut.' };
    if (fee > 0 && fee > state.balance) return { ok: false, msg: 'Dana tidak cukup untuk biaya transfer itu.' };
    var clause = p.releaseClause || Infinity;
    var acceptFee = fee >= clause || clubId === 'free' || fee >= p.value * rng.range(0.92, 1.18);
    if (!acceptFee) { MG.saveRng(state, rng); return { ok: false, msg: MG.clubData(clubId).name + ' menolak tawaran ' + MG.fmtRp(fee) + ' untuk ' + p.name + ' (nilai pasar ' + MG.fmtRp(p.value) + ', klausul lepas ' + MG.fmtRp(clause) + ').' }; }
    var wageDemand = p.wage * rng.range(1.0, 1.35);
    if (wageOffer < wageDemand * 0.92) { MG.saveRng(state, rng); return { ok: false, msg: p.name + ' menolak gaji ' + MG.fmtRp(wageOffer) + '/bulan. Ia meminta sekitar ' + MG.fmtRp(wageDemand) + '/bulan.' }; }
    // Deal.
    if (clubId === 'free') state.freeAgents = state.freeAgents.filter(function (x) { return x.id !== playerId; });
    else state.clubs[clubId].squad = state.clubs[clubId].squad.filter(function (x) { return x.id !== playerId; });
    state.balance -= fee;
    p.wage = wageOffer; p.contract = years; p.listed = false; p.morale = clamp(p.morale + 8, 5, 99);
    state.clubs[state.userClubId].squad.push(p);
    MG.logFinance(state, 'Transfer masuk ' + p.name, -fee);
    (state.transferLog = state.transferLog || []).unshift({ dir:'in', name:p.name, note:'masuk dari ' + (clubId === 'free' ? 'bebas transfer' : MG.clubData(clubId).name), fee:fee, season:state.season });
    MG.addNews(state, 'DEAL! ' + p.name + ' (' + p.pos + ', rating ' + p.rating + ') bergabung dengan biaya ' + MG.fmtRp(fee) + ', gaji ' + MG.fmtRp(wageOffer) + '/bulan, kontrak ' + years + ' musim.', 'good');
    MG.saveRng(state, rng);
    return { ok: true, msg: p.name + ' resmi bergabung!' };
  };

  MG.loanPlayer = function (state, clubId, playerId) {
    if (MG.financeEmbargo && MG.financeEmbargo(state))
      return { ok: false, msg: 'Embargo transfer: saldo klub minus, dewan melarang pinjaman masuk berbayar sampai saldo positif.' };
    if (!MG.transferWindowOpen(state)) return { ok: false, msg: 'Jendela transfer sedang tutup.' };
    var p = state.clubs[clubId].squad.find(function (x) { return x.id === playerId; });
    if (!p) return { ok: false, msg: 'Pemain tidak ditemukan.' };
    if (MG.ensureNotForSale) MG.ensureNotForSale(state, clubId);
    if (p.notForSale) return { ok: false, notForSale: true,
      msg: MG.clubData(clubId).name + ' menolak meminjamkan ' + p.name +
        ': ' + (p.notForSaleReason || 'pemain inti tidak dilepas') + '.' };
    var leaveGuard = MG.canPlayerLeave(state, clubId, playerId);
    if (!leaveGuard.ok) return { ok: false, msg: MG.clubData(clubId).name +
      ' menolak meminjamkan: ' + leaveGuard.msg };
    if (MG.canRegisterPlayer) {
      var regLoan = MG.canRegisterPlayer(state, state.userClubId, p);
      if (!regLoan.ok) return { ok: false, msg: regLoan.msg, counts: regLoan.counts, warnings: regLoan.warnings };
    }
    var fee = Math.round(p.value * 0.08);
    if (fee > state.balance) return { ok: false, msg: 'Dana tidak cukup untuk biaya pinjaman.' };
    state.clubs[clubId].squad = state.clubs[clubId].squad.filter(function (x) { return x.id !== playerId; });
    state.balance -= fee;
    p.loanFrom = clubId; p.loanOption = Math.round(p.value * 1.1); p.loanSeason = state.season;
    state.clubs[state.userClubId].squad.push(p);
    (state.transferLog = state.transferLog || []).unshift({ dir:'in', name:p.name, note:'dipinjam dari ' + MG.clubData(clubId).name, fee:fee, season:state.season });
    MG.logFinance(state, 'Pinjaman masuk ' + p.name + ' (opsi beli ' + MG.fmtRp(p.loanOption) + ')', -fee);
    MG.addNews(state, p.name + ' dipinjam semusim dari ' + MG.clubData(clubId).name + ' dengan opsi beli ' + MG.fmtRp(p.loanOption) + '.', 'good');
    MG.recordPlayerHistory(state, p, 'pinjaman-masuk');
    return { ok: true, msg: p.name + ' dipinjam semusim.' };
  };

  MG.acceptOffer = function (state) {
    var offer = state.pendingOffer;
    if (!offer) return { ok: false, msg: 'Tidak ada tawaran.' };
    var p = state.clubs[state.userClubId].squad.find(function (x) { return x.id === offer.playerId; });
    if (!p) { state.pendingOffer = null; return { ok: false, msg: 'Pemain sudah tidak ada.' }; }
    var sellGuard = MG.canPlayerLeave(state, state.userClubId, p.id);
    if (!sellGuard.ok) return { ok: false, msg: sellGuard.msg };
    state.clubs[state.userClubId].squad = state.clubs[state.userClubId].squad.filter(function (x) { return x.id !== p.id; });
    p.listed = false;
    state.clubs[offer.buyerId].squad.push(p);
    state.balance += offer.fee;
    MG.logFinance(state, 'Transfer keluar ' + p.name + ' ke ' + offer.buyerName, offer.fee);
    (state.transferLog = state.transferLog || []).unshift({ dir:'out', name:p.name, note:'keluar ke ' + offer.buyerName, fee:offer.fee, season:state.season });
    MG.addNews(state, p.name + ' dijual ke ' + offer.buyerName + ' seharga ' + MG.fmtRp(offer.fee) + '.', 'info');
    state.pendingOffer = null;
    return { ok: true, msg: p.name + ' terjual ' + MG.fmtRp(offer.fee) + '.' };
  };

  // ---- V2.8.3 marketplace staff ----
  MG.staffMarketContext = function (state) {
    var club = MG.clubData(state.userClubId) || {};
    var names = (state.leagueIds || [])
      .filter(function (id) { return id !== state.userClubId; })
      .map(function (id) { var c = MG.clubData(id); return c ? c.name : null; })
      .filter(Boolean);
    return { clubStrength: club.strength || 68, clubNames: names,
      clubCountry: club.country || state.countryId || 'ID' };
  };
  // Kandidat berputar tiap fase musim (awal/tengah/paruh/akhir) dan musim
  // baru, agar marketplace tidak statis. Idempoten dalam fase yang sama.
  MG.staffMarketPhase = function (state) {
    var md = state.matchdayIndex || 0;
    var phase = md <= 6 ? 'awal' : md <= 18 ? 'tengah' : md <= 24 ? 'paruh' : 'akhir';
    return state.season + '-' + phase;
  };
  MG.ensureStaffMarket = function (state) {
    state.staffFocus = state.staffFocus || {};
    var phase = MG.staffMarketPhase(state);
    if (!Array.isArray(state.staffMarket) || !state.staffMarket.length ||
        state.staffMarketPhaseKey !== phase) {
      var rng = new MG.RNG((state.seed || 1) + state.season * 7919 +
        phase.split('').reduce(function (a, ch) { return a + ch.charCodeAt(0) * 31; }, 0));
      state.staffMarket = MG.makeStaffMarket(rng, nextIdFactory(state),
        state.financeScale, MG.staffMarketContext(state));
      state.staffMarketPhaseKey = phase;
      return true;
    }
    return false;
  };
  // Rincian biaya + kesediaan kandidat, transparan sebelum user menekan
  // Rekrut. Staff jauh di atas level klub menolak dengan alasan jujur.
  MG.staffHireQuote = function (state, cand) {
    var old = state.staff ? state.staff[cand.role] : null;
    var severance = old ? old.wage * 3 : 0;
    var compFee = cand.compFee || 0;
    var club = MG.clubData(state.userClubId) || {};
    var gap = cand.rating - (club.strength || 68);
    var willAccept = gap <= 16;
    return {
      old: old, severance: severance, compFee: compFee,
      total: severance + compFee, wage: cand.wage,
      wageDelta: cand.wage - (old ? old.wage : 0),
      willAccept: willAccept,
      reason: willAccept ? '' :
        cand.name + ' (rating ' + cand.rating + ') menolak: level ' +
        (club.name || 'klub Anda') + ' saat ini terlalu jauh di bawah reputasinya. ' +
        'Naikkan prestasi/kekuatan klub dulu, atau pilih kandidat yang lebih realistis.',
      affordable: severance + compFee <= state.balance
    };
  };
  MG.hireStaff = function (state, staffId) {
    var cand = (state.staffMarket || []).find(function (s) { return s.id === staffId; });
    if (!cand) return { ok: false, msg: 'Kandidat tidak ditemukan (mungkin sudah direkrut klub lain).' };
    var q = MG.staffHireQuote(state, cand);
    if (!q.willAccept) return { ok: false, msg: q.reason };
    if (!q.affordable) return { ok: false, msg: 'Dana tidak cukup: butuh ' + MG.fmtRp(q.total) +
      ' (pesangon ' + MG.fmtRp(q.severance) + (q.compFee ? ' + kompensasi ' + MG.fmtRp(q.compFee) : '') +
      '), saldo ' + MG.fmtRp(state.balance) + '.' };
    state.balance -= q.total;
    if (q.severance) MG.logFinance(state, 'Pesangon ' + q.old.name, -q.severance);
    if (q.compFee) MG.logFinance(state, 'Kompensasi rekrut staff ' + cand.name +
      (cand.fromClub ? ' dari ' + cand.fromClub : ''), -q.compFee);
    state.staff[cand.role] = cand;
    state.staffMarket = state.staffMarket.filter(function (s) { return s.id !== staffId; });
    var roleName = MG.STAFF_ROLES.find(function (r) { return r.key === cand.role; }).name;
    MG.addNews(state, cand.name + ' (rating ' + cand.rating + ') resmi menjadi ' + roleName + ' menggantikan ' + (q.old ? q.old.name : '-') + '.', 'good');
    return { ok: true, msg: cand.name + ' direkrut sebagai ' + roleName +
      '. Gaji ' + MG.fmtRp(cand.wage) + '/bulan' +
      (q.total ? ', biaya awal ' + MG.fmtRp(q.total) : '') + '.' };
  };
  MG.staffWageTotal = function (state) {
    if (!state.staff) return 0;
    return Object.values(state.staff).reduce(function (sum, st) { return sum + (st ? st.wage : 0); }, 0);
  };

  MG.upgradeFacility = function (state, key) {
    var level = state.facilities[key];
    if (level >= 5) return { ok: false, msg: 'Sudah level maksimum.' };
    if (state.facilityQueue.some(function (q) { return q.key === key; })) return { ok: false, msg: 'Sedang dibangun.' };
    var cost = level * 4e9;
    if (cost > state.balance) return { ok: false, msg: 'Dana tidak cukup, butuh ' + MG.fmtRp(cost) + '.' };
    state.balance -= cost;
    state.facilityQueue.push({ key: key, weeks: 6 });
    MG.logFinance(state, 'Peningkatan fasilitas ' + key + ' ke level ' + (level + 1), -cost);
    return { ok: true, msg: 'Pembangunan dimulai, selesai dalam 6 pekan.' };
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = MG;
})(typeof window !== 'undefined' ? window : globalThis);
