// manager.js — mode karier (Sandbox/Normal/Story), rating manajer, bab Story,
// dan tawaran kerja berbasis rating. Rating 0-100 memengaruhi kualitas tawaran.
(function (root) {
  'use strict';
  var MG = root.MG = root.MG || {};
  var clamp = MG.clamp || function (v, a, b) { return Math.max(a, Math.min(b, v)); };

  MG.GAME_MODES = {
    sandbox: { id:'sandbox', label:'Sandbox', desc:'Bebas bereksperimen: tidak bisa dipecat, dana awal besar dan bisa ditambah, Editor Data tanpa batas. Rating tetap dicatat, tawaran klub hanya opsional.' },
    normal: { id:'normal', label:'Normal', desc:'Karier standar: tekanan dewan dan pemecatan berlaku. Rating manajer naik-turun mengikuti hasil dan menentukan kualitas tawaran klub.' },
    story: { id:'story', label:'Story', desc:'Karier dengan bab tujuan berurutan (bertahan, promosi/kualifikasi, piala, dinasti), event media/dewan, reward milestone, dan ayunan rating lebih besar.' }
  };

  MG.managerGrade = function (rating) {
    if (rating >= 90) return 'Legenda';
    if (rating >= 82) return 'Elite Dunia';
    if (rating >= 74) return 'Top';
    if (rating >= 66) return 'Profesional';
    if (rating >= 58) return 'Berkembang';
    if (rating >= 48) return 'Pemula';
    return 'Terancam';
  };

  MG.STORY_CHAPTERS = [
    { id:'bertahan', title:'Bab 1 — Bertahan', desc:'Selesaikan musim pertama tanpa finis di zona degradasi / 3 terbawah.', reward: 5e8 },
    { id:'naik-kelas', title:'Bab 2 — Naik Kelas', desc:'Promosi (Indonesia) atau finis 4 besar / lolos kompetisi kontinental (liga lain).', reward: 1.5e9 },
    { id:'piala', title:'Bab 3 — Pemburu Piala', desc:'Menjuarai piala domestik atau kompetisi kontinental/ASEAN.', reward: 2.5e9 },
    { id:'juara', title:'Bab 4 — Juara Liga', desc:'Menjuarai liga.', reward: 4e9 },
    { id:'dinasti', title:'Bab 5 — Dinasti', desc:'Juara liga dua musim beruntun atau rating manajer mencapai 85.', reward: 8e9 }
  ];

  function seedRatingFromHistory(state) {
    var r = 55, hist = state.history || [];
    hist.slice(0, 5).forEach(function (h) {
      if (h.targetMet) r += 4; else r -= 3;
      if (h.position === 1) r += 6;
      if (h.cupWinner && h.cupWinner === state.userClubId) r += 3;
    });
    return clamp(Math.round(r), 30, 85);
  }

  MG.ensureManager = function (state) {
    if (!state.gameMode || !MG.GAME_MODES[state.gameMode]) state.gameMode = 'normal';
    if (!state.managerProfile) {
      state.managerProfile = {
        rating: seedRatingFromHistory(state), reputation: 50,
        matches: 0, wins: 0, draws: 0, losses: 0, points: 0,
        trophies: 0, promotions: 0, relegations: 0, sackings: 0,
        youthMinutesTotal: state.youthMinutes || 0, financeScore: 60,
        history: [], ratingLog: []
      };
    }
    var p = state.managerProfile;
    ['matches','wins','draws','losses','points','trophies','promotions','relegations','sackings'].forEach(function (k) {
      if (p[k] == null) p[k] = 0;
    });
    p.history = p.history || []; p.ratingLog = p.ratingLog || [];
    if (p.rating == null) p.rating = 55;
    if (p.reputation == null) p.reputation = Math.round(p.rating * 0.9);
    if (state.gameMode === 'story' && !state.story) {
      state.story = { chapter: 0, completed: [], lastEventMd: -1 };
    }
    if (!state.jobOffers) state.jobOffers = state.jobOffer ? [state.jobOffer] : [];
    return p;
  };

  MG.modeRules = function (state) {
    var mode = state.gameMode || 'normal';
    return {
      canBeSacked: mode !== 'sandbox',
      ratingSwing: mode === 'story' ? 1.4 : mode === 'sandbox' ? 0.6 : 1,
      offersMatter: mode !== 'sandbox',
      editorUnrestricted: mode === 'sandbox',
      budgetBoost: mode === 'sandbox' ? 3 : 1
    };
  };

  function pushRating(state, delta, reason) {
    var p = MG.ensureManager(state);
    var before = p.rating;
    p.rating = clamp(Math.round((p.rating + delta) * 10) / 10, 0, 100);
    p.reputation = clamp(Math.round(p.reputation + delta * 0.7), 0, 100);
    if (Math.abs(delta) >= 0.05) {
      p.ratingLog.unshift({ season: state.season, md: state.matchdayIndex, delta: Math.round(delta * 10) / 10,
        rating: p.rating, reason: reason });
      p.ratingLog = p.ratingLog.slice(0, 40);
    }
    return p.rating - before;
  }
  MG.adjustManagerRating = pushRating;

  // Dipanggil setelah laga user: hasil vs ekspektasi Elo klub.
  MG.managerAfterMatch = function (state, res, eloBefore) {
    var p = MG.ensureManager(state);
    var isHome = res.homeId === state.userClubId;
    var gf = isHome ? res.homeGoals : res.awayGoals;
    var ga = isHome ? res.awayGoals : res.homeGoals;
    var oppId = isHome ? res.awayId : res.homeId;
    p.matches++;
    if (gf > ga) { p.wins++; p.points += 3; } else if (gf === ga) { p.draws++; p.points += 1; } else p.losses++;
    var eloDiff = ((eloBefore && eloBefore.user) || 1500) - ((eloBefore && eloBefore.opp) || 1500);
    var expected = 1 / (1 + Math.pow(10, -eloDiff / 400)); // 0..1
    var actual = gf > ga ? 1 : gf === ga ? 0.5 : 0;
    var delta = (actual - expected) * 0.9 + (gf - ga) * 0.05;
    delta *= MG.modeRules(state).ratingSwing;
    pushRating(state, delta, (gf > ga ? 'Menang' : gf === ga ? 'Imbang' : 'Kalah') + ' ' + gf + '-' + ga +
      ' vs ' + (MG.clubData(oppId) ? MG.clubData(oppId).name : oppId));
    if (state.gameMode === 'story') MG.storyTick(state);
    return delta;
  };

  MG.managerSeasonEnd = function (state, summary) {
    var p = MG.ensureManager(state);
    var swing = MG.modeRules(state).ratingSwing;
    var delta = 0, reasons = [];
    if (summary.position === 1) { delta += 6; reasons.push('juara liga'); }
    else if (summary.targetMet) { delta += 2.5; reasons.push('target dewan tercapai'); }
    else { delta -= 3; reasons.push('target dewan gagal'); }
    var cupWon = summary.cupWinner === state.userClubId || summary.aseanWinner === state.userClubId;
    if (cupWon) { delta += 3.5; reasons.push('juara piala'); }
    if (summary.libWinner === state.userClubId) { delta += 6; reasons.push('juara Copa Libertadores'); }
    if (summary.sudaWinner === state.userClubId) { delta += 4; reasons.push('juara Copa Sudamericana'); }
    // V2.9.10: hitung SEMUA trofi tercatat (liga/piala/ASEAN/super cup/
    // semua kontinental), bukan hanya sebagian seperti sebelumnya.
    if (Array.isArray(summary.honours)) p.trophies += summary.honours.length;
    else {
      if (summary.position === 1) p.trophies++;
      if (summary.cupWinner === state.userClubId) p.trophies++;
      if (summary.aseanWinner === state.userClubId) p.trophies++;
      if (summary.libWinner === state.userClubId) p.trophies++;
      if (summary.sudaWinner === state.userClubId) p.trophies++;
    }
    var promoted = (summary.promoted || []).indexOf(state.userClubId) >= 0;
    var relegated = (summary.relegated || []).indexOf(state.userClubId) >= 0;
    if (promoted) { delta += 4; p.promotions++; reasons.push('promosi'); }
    if (relegated) { delta -= 4.5; p.relegations++; reasons.push('degradasi'); }
    if (summary.youthOk) { delta += 0.8; reasons.push('target menit U-21 tercapai'); }
    if (summary.wageOk) { delta += 0.5; p.financeScore = clamp(p.financeScore + 4, 0, 100); }
    else { delta -= 0.8; p.financeScore = clamp(p.financeScore - 5, 0, 100); }
    if (state.balance < 0) { delta -= 1.5; reasons.push('saldo negatif'); }
    pushRating(state, delta * swing, 'Akhir musim ' + summary.season + ': ' + reasons.join(', '));
    p.history.unshift({
      season: summary.season, clubId: state.userClubId,
      clubName: MG.clubData(state.userClubId) ? MG.clubData(state.userClubId).name : state.userClubId,
      leagueId: state.leagueId || null, position: summary.position,
      targetPos: summary.targetPos, targetMet: !!summary.targetMet,
      champion: summary.position === 1, cupWon: cupWon,
      libWon: summary.libWinner === state.userClubId, sudaWon: summary.sudaWinner === state.userClubId,
      promoted: promoted, relegated: relegated, ratingAfter: p.rating,
      leagueName: summary.leagueName || (MG.leagueNameOf ? MG.leagueNameOf(state) : null),
      honours: summary.honours || [], runnerUps: summary.runnerUps || [],
      individualAwards: summary.individualAwards || []
    });
    p.history = p.history.slice(0, 30);
    if (state.gameMode === 'story') MG.storySeasonCheck(state, summary);
    return delta;
  };

  // ---- V2.9.10 lemari trofi + riwayat karier visual ------------------
  // Semua diturunkan dari data yang benar-benar tercatat: summary musim
  // (state.history), riwayat manajer, arsip penghargaan, final musim
  // berjalan, dan riwayat timnas. Runner-up lama yang tidak tercatat
  // TIDAK dikarang; musim baru mencatatnya terstruktur di summary.
  MG.AWARD_LABELS = {
    club_champion: 'Juara Liga', golden_boot: 'Sepatu Emas (Top Skor)',
    player_of_season: 'Pemain Terbaik Musim',
    young_player: 'Pemain Muda Terbaik'
  };
  function cabinetClubName(id) {
    var c = id && MG.clubData ? MG.clubData(id) : null;
    return c ? c.name : (id || '-');
  }
  function honourItem(key, name, season, clubId, kind, icon) {
    return { key: key, name: name, season: season, clubId: clubId || null,
      clubName: clubId ? cabinetClubName(clubId) : null,
      kind: kind || 'klub', icon: icon || 'trophy' };
  }
  function continentalName(key) {
    return (MG.CONTINENTAL_NAMES && MG.CONTINENTAL_NAMES[key]) || key;
  }
  // Trofi + runner-up satu summary musim (dipakai endSeason agar
  // tercatat terstruktur, dan cabinet untuk summary lama).
  MG.seasonHonours = function (state, summary) {
    var clubId = summary.userClubId || state.userClubId;
    var season = summary.season, out = [], seen = {};
    function add(key, name, icon) {
      var k = season + '|' + key + '|' + clubId;
      if (seen[k]) return; seen[k] = true;
      out.push(honourItem(key, name, season, clubId, 'klub', icon));
    }
    if (summary.champion === clubId || summary.position === 1)
      add('liga', summary.leagueName || 'Liga', 'trophy');
    if (summary.aperturaChampion === clubId) add('apertura', 'Apertura', 'trophy');
    if (summary.clausuraChampion === clubId) add('clausura', 'Clausura', 'trophy');
    if (summary.cupWinner === clubId)
      add('piala', summary.cupName || 'Piala Domestik', 'trophy');
    if (summary.aseanWinner === clubId) add('asean', 'ASEAN Cup', 'globe');
    if (summary.superCupWinner === clubId)
      add('supercup', summary.superCupName || 'Super Cup', 'medal');
    var winners = summary.continentalWinners || {};
    Object.keys(winners).forEach(function (k) {
      if (winners[k] === clubId) add('cont-' + k, continentalName(k), 'globe');
    });
    if (summary.libWinner === clubId) add('cont-lib', continentalName('lib'), 'globe');
    if (summary.sudaWinner === clubId) add('cont-suda', continentalName('suda'), 'globe');
    return out;
  };
  MG.seasonRunnerUps = function (state, summary) {
    var clubId = summary.userClubId || state.userClubId;
    var season = summary.season, out = [], seen = {};
    function add(key, name, icon) {
      var k = season + '|' + key + '|' + clubId;
      if (seen[k]) return; seen[k] = true;
      out.push(honourItem(key, name, season, clubId, 'klub', icon || 'medal'));
    }
    if (Array.isArray(summary.runnerUps)) {
      summary.runnerUps.forEach(function (r) {
        if (r && r.key) add(r.key, r.name || r.key, r.icon);
      });
      if (out.length) return out;
    }
    if (summary.position === 2 && summary.champion !== clubId)
      add('liga', summary.leagueName || 'Liga', 'trophy');
    // Final tercatat lewat evaluasi target: capai Final tapi bukan juara.
    (summary.compTargets || []).forEach(function (ct) {
      if (ct.reached !== 'Final') return;
      var isCup = summary.cupName && ct.name === summary.cupName;
      if (isCup && summary.cupWinner !== clubId) add('piala', ct.name);
      else if (!isCup) {
        var won = Object.keys(summary.continentalWinners || {}).some(function (k) {
          return summary.continentalWinners[k] === clubId &&
            continentalName(k) === ct.name;
        });
        if (!won) add('cont-' + ct.name, ct.name, 'globe');
      }
    });
    return out;
  };
  function currentSeasonHonours(state) {
    var out = [], runners = [], clubId = state.userClubId, season = state.season;
    function add(list, key, name, icon) {
      if (list.some(function (x) { return x.key === key; })) return;
      list.push(honourItem(key, name, season, clubId, 'klub', icon));
    }
    if (state.cup && state.cup.winner === clubId)
      add(out, 'piala', state.cup.name || 'Piala Domestik', 'trophy');
    if (state.asean && state.asean.winner === clubId)
      add(out, 'asean', 'ASEAN Cup', 'globe');
    var cont = state.continental && state.continental.comps;
    if (cont) Object.keys(cont).forEach(function (k) {
      var comp = cont[k];
      if (!comp) return;
      if (comp.winner === clubId) add(out, 'cont-' + k, continentalName(k), 'globe');
      var fin = (comp.ties || []).find(function (t) {
        return t.stage === 'Final' && t.winner;
      });
      if (fin && fin.winner !== clubId &&
          (fin.teamA === clubId || fin.teamB === clubId))
        add(runners, 'cont-' + k, continentalName(k), 'globe');
    });
    var wc = state.worldComp && state.worldComp.superCups
      ? state.worldComp.superCups[state.countryId] : null;
    if (wc && wc.played && wc.winner) {
      if (wc.winner === clubId) add(out, 'supercup', wc.name || 'Super Cup', 'medal');
      else if (wc.homeId === clubId || wc.awayId === clubId)
        add(runners, 'supercup', wc.name || 'Super Cup', 'medal');
    }
    if (state.splitSeason) {
      if (state.splitSeason.aperturaChampion === clubId)
        add(out, 'apertura', 'Apertura', 'trophy');
      if (state.splitSeason.clausuraChampion === clubId)
        add(out, 'clausura', 'Clausura', 'trophy');
    }
    [['piala', state.cup], ['asean', state.asean]].forEach(function (pair) {
      var comp = pair[1];
      if (!comp || !comp.winner || comp.winner === clubId) return;
      var last = (comp.results || [])[comp.results.length - 1];
      if (last && (last.homeId === clubId || last.awayId === clubId))
        add(runners, pair[0], comp.name || pair[0], 'trophy');
    });
    return { trophies: out, runnerUps: runners };
  }
  MG.careerCabinet = function (state) {
    var profile = MG.ensureManager ? MG.ensureManager(state) : (state.managerProfile || {});
    var trophies = [], runnerUps = [], individual = [], seen = {};
    function push(list, item) {
      var k = item.season + '|' + item.key + '|' + (item.clubId || item.teamId || '') +
        '|' + (item.winnerName || '');
      if (seen[k]) return; seen[k] = true; list.push(item);
    }
    var managerBySeason = {};
    (profile.history || []).forEach(function (h) { managerBySeason[h.season] = h; });
    var seasonClub = {};
    (state.history || []).forEach(function (summary) {
      var mh = managerBySeason[summary.season];
      var clubId = summary.userClubId || (mh && mh.clubId) || state.userClubId;
      seasonClub[summary.season] = clubId;
      var enriched = Object.assign({}, summary, { userClubId: clubId });
      MG.seasonHonours(state, enriched).forEach(function (x) { push(trophies, x); });
      MG.seasonRunnerUps(state, enriched).forEach(function (x) { push(runnerUps, x); });
      (summary.awards || []).forEach(function (a) {
        if (a.id !== 'club_champion' && a.clubId === clubId)
          push(individual, { key: 'award-' + a.id,
            name: MG.AWARD_LABELS[a.id] || a.id, season: summary.season,
            clubId: clubId, clubName: cabinetClubName(clubId),
            winnerName: a.winnerName, value: a.value || null,
            kind: 'individu', icon: 'award' });
      });
    });
    // Musim yang hanya ada di riwayat manajer (summary hilang/lama).
    (profile.history || []).forEach(function (h) {
      if ((state.history || []).some(function (x) { return x.season === h.season; })) return;
      seasonClub[h.season] = h.clubId;
      if (h.champion) push(trophies, honourItem('liga', h.leagueName || 'Liga', h.season, h.clubId, 'klub', 'trophy'));
      if (h.cupWon) push(trophies, honourItem('piala', 'Piala Domestik', h.season, h.clubId, 'klub', 'trophy'));
      if (h.libWon) push(trophies, honourItem('cont-lib', continentalName('lib'), h.season, h.clubId, 'klub', 'globe'));
      if (h.sudaWon) push(trophies, honourItem('cont-suda', continentalName('suda'), h.season, h.clubId, 'klub', 'globe'));
      (h.honours || []).forEach(function (x) { push(trophies, x); });
      (h.runnerUps || []).forEach(function (x) { push(runnerUps, x); });
    });
    // Arsip penghargaan lintas musim (termasuk musim berjalan).
    (state.awards || []).forEach(function (a) {
      var clubId = seasonClub[a.season] ||
        (a.season === state.season ? state.userClubId : null);
      if (a.id === 'club_champion' || !clubId || a.clubId !== clubId) return;
      push(individual, { key: 'award-' + a.id,
        name: MG.AWARD_LABELS[a.id] || a.id, season: a.season,
        clubId: clubId, clubName: cabinetClubName(clubId),
        winnerName: a.winnerName, value: a.value || null,
        kind: 'individu', icon: 'award' });
    });
    // Trofi musim berjalan yang sudah dimenangkan sebelum akhir musim.
    var current = currentSeasonHonours(state);
    current.trophies.forEach(function (x) { push(trophies, x); });
    current.runnerUps.forEach(function (x) { push(runnerUps, x); });
    // Timnas: juara/runner-up hanya bila tercatat di riwayat.
    var nationalHistory = ((state.national && state.national.history) || [])
      .map(function (h) {
        var teamId = h.teamId || (state.national && state.national.teamId) || 'IDN';
        var team = MG.nationalTeam ? MG.nationalTeam(teamId) : null;
        var label = h.compLabel || h.summary || h.comp;
        var isChampion = h.champion === teamId ||
          /(^|\b)JUARA\b/.test(String(h.summary || ''));
        var isRunner = h.runnerUp === teamId ||
          /runner-up/i.test(String(h.summary || ''));
        var entry = { season: h.season, comp: h.comp, label: label,
          summary: h.summary, teamId: teamId,
          teamName: team ? team.name : teamId,
          champion: !!isChampion, runnerUp: !!isRunner };
        if (isChampion) push(trophies, { key: 'nat-' + h.comp,
          name: label, season: h.season, teamId: teamId,
          clubName: entry.teamName, kind: 'timnas', icon: 'flag' });
        else if (isRunner) push(runnerUps, { key: 'nat-' + h.comp,
          name: label, season: h.season, teamId: teamId,
          clubName: entry.teamName, kind: 'timnas', icon: 'flag' });
        return entry;
      });
    var bySeasonDesc = function (a, b) {
      return b.season - a.season || String(a.name).localeCompare(String(b.name));
    };
    trophies.sort(bySeasonDesc); runnerUps.sort(bySeasonDesc);
    individual.sort(bySeasonDesc);
    // Linimasa per musim: gabungan summary + riwayat manajer + musim ini.
    var timelineMap = {};
    (state.history || []).forEach(function (summary) {
      var mh = managerBySeason[summary.season] || {};
      timelineMap[summary.season] = {
        season: summary.season, clubId: seasonClub[summary.season],
        clubName: cabinetClubName(seasonClub[summary.season]),
        leagueName: summary.leagueName || mh.leagueName || null,
        position: summary.position, targetPos: summary.targetPos,
        targetMet: !!summary.targetMet,
        promoted: (summary.promoted || []).indexOf(seasonClub[summary.season]) >= 0,
        relegated: (summary.relegated || []).indexOf(seasonClub[summary.season]) >= 0,
        ratingAfter: mh.ratingAfter != null ? mh.ratingAfter : null,
        current: false
      };
    });
    (profile.history || []).forEach(function (h) {
      if (timelineMap[h.season]) return;
      timelineMap[h.season] = { season: h.season, clubId: h.clubId,
        clubName: h.clubName || cabinetClubName(h.clubId),
        leagueName: h.leagueName || null, position: h.position,
        targetPos: h.targetPos, targetMet: !!h.targetMet,
        promoted: !!h.promoted, relegated: !!h.relegated,
        ratingAfter: h.ratingAfter, current: false };
    });
    if (!timelineMap[state.season] || !state.seasonOver) {
      var cur = timelineMap[state.season] || {};
      timelineMap[state.season] = Object.assign({}, cur, {
        season: state.season, clubId: state.userClubId,
        clubName: cabinetClubName(state.userClubId),
        leagueName: MG.leagueNameOf ? MG.leagueNameOf(state) : cur.leagueName,
        position: cur.position || null,
        targetPos: state.board ? state.board.targetPos : cur.targetPos,
        current: !state.seasonOver
      });
    }
    var timeline = Object.keys(timelineMap).map(function (season) {
      var row = timelineMap[season];
      row.trophies = trophies.filter(function (x) {
        return x.season === row.season && x.kind === 'klub';
      });
      row.runnerUps = runnerUps.filter(function (x) {
        return x.season === row.season && x.kind === 'klub';
      });
      row.individual = individual.filter(function (x) {
        return x.season === row.season;
      });
      row.national = nationalHistory.filter(function (x) {
        return x.season === row.season;
      });
      return row;
    }).sort(function (a, b) { return b.season - a.season; });
    var clubsMap = {};
    timeline.forEach(function (row) {
      if (!row.clubId) return;
      if (!clubsMap[row.clubId]) clubsMap[row.clubId] = {
        clubId: row.clubId, clubName: row.clubName, seasons: 0,
        firstSeason: row.season, lastSeason: row.season, trophies: 0
      };
      var c = clubsMap[row.clubId];
      c.seasons++; c.firstSeason = Math.min(c.firstSeason, row.season);
      c.lastSeason = Math.max(c.lastSeason, row.season);
    });
    trophies.forEach(function (x) {
      if (x.clubId && clubsMap[x.clubId]) clubsMap[x.clubId].trophies++;
    });
    var clubs = Object.keys(clubsMap).map(function (k) { return clubsMap[k]; })
      .sort(function (a, b) { return b.lastSeason - a.lastSeason; });
    var nationalTeams = {};
    nationalHistory.forEach(function (x) { nationalTeams[x.teamId] = x.teamName; });
    if (state.national && state.national.coach) {
      var tid = state.national.teamId || 'IDN';
      var tt = MG.nationalTeam ? MG.nationalTeam(tid) : null;
      nationalTeams[tid] = tt ? tt.name : tid;
    }
    var matches = profile.matches || 0;
    return {
      trophies: trophies, runnerUps: runnerUps, individual: individual,
      timeline: timeline, clubs: clubs, nationalHistory: nationalHistory,
      stats: {
        rating: profile.rating, reputation: profile.reputation,
        matches: matches, wins: profile.wins || 0, draws: profile.draws || 0,
        losses: profile.losses || 0, points: profile.points || 0,
        winPct: matches ? Math.round((profile.wins || 0) / matches * 100) : 0,
        ppg: matches ? Math.round((profile.points || 0) / matches * 100) / 100 : 0,
        trophies: trophies.length, runnerUps: runnerUps.length,
        individual: individual.length,
        promotions: profile.promotions || 0,
        relegations: profile.relegations || 0,
        sackings: profile.sackings || 0,
        financeScore: profile.financeScore,
        seasons: timeline.length, clubs: clubs.length,
        nationalTeams: Object.keys(nationalTeams).length
      }
    };
  };

  // ---- Story ----
  MG.storyChapter = function (state) {
    if (state.gameMode !== 'story') return null;
    MG.ensureManager(state);
    return MG.STORY_CHAPTERS[state.story.chapter] || null;
  };
  function completeChapter(state, chapter) {
    var reward = Math.round(chapter.reward * (state.financeScale || 1));
    state.story.completed.push({ id: chapter.id, season: state.season });
    state.story.chapter++;
    state.balance += reward;
    if (MG.logFinance) MG.logFinance(state, 'Reward Story: ' + chapter.title, reward);
    pushRating(state, 3, 'Bab Story selesai: ' + chapter.title);
    MG.addNews(state, { cat:'story', kind:'good', importance:'penting', clubId: state.userClubId,
      title:'Bab selesai — ' + chapter.title,
      body:'Media menyorot perjalanan Anda; dewan memberi bonus ' + MG.fmtRp(reward) + '.' });
    var next = MG.storyChapter(state);
    if (next) MG.addNews(state, { cat:'story', clubId: state.userClubId,
      title:'Bab berikutnya: ' + next.title, body: next.desc });
  }
  MG.storySeasonCheck = function (state, summary) {
    if (state.gameMode !== 'story') return;
    MG.ensureManager(state);
    var ch = MG.storyChapter(state);
    if (!ch) return;
    var leagueSize = state.leagueIds.length;
    var cupWon = summary.cupWinner === state.userClubId || summary.aseanWinner === state.userClubId;
    var ok = false;
    if (ch.id === 'bertahan') ok = summary.position <= leagueSize - 3;
    else if (ch.id === 'naik-kelas') ok = (summary.promoted || []).indexOf(state.userClubId) >= 0 || summary.position <= 4;
    else if (ch.id === 'piala') ok = cupWon;
    else if (ch.id === 'juara') ok = summary.position === 1;
    else if (ch.id === 'dinasti') {
      var hist = state.managerProfile.history;
      ok = state.managerProfile.rating >= 85 ||
        (hist[0] && hist[1] && hist[0].champion && hist[1].champion);
    }
    if (ok) completeChapter(state, ch);
    else MG.addNews(state, 'Bab Story belum tuntas: ' + ch.title + '. ' + ch.desc, 'warn');
  };
  MG.storyTick = function (state) {
    // Event naratif berkala (media/dewan) di mode Story.
    if (state.gameMode !== 'story' || !state.story) return;
    var md = state.matchdayIndex;
    if (md === state.story.lastEventMd || md % 8 !== 4) return;
    state.story.lastEventMd = md;
    var ch = MG.storyChapter(state);
    var p = state.managerProfile;
    var msgs = [
      'Media lokal menulis profil perjalanan Anda' + (ch ? ' menuju ' + ch.title : '') + '. Rating manajer saat ini ' + Math.round(p.rating) + ' (' + MG.managerGrade(p.rating) + ').',
      'Suporter membentangkan spanduk dukungan. Dewan mencatat atmosfer positif di stadion.',
      'Analis TV menilai gaya main tim Anda; reputasi Anda di mata klub lain ikut bergerak.'
    ];
    MG.addNews(state, { cat:'media', clubId: state.userClubId,
      title:'Sorotan media', body: msgs[md % msgs.length] });
  };

  // ---- Tawaran kerja berbasis rating ----
  // Kualitas klub tujuan naik bersama rating: rating rendah -> klub kecil/tidak
  // ada tawaran; rating tinggi -> klub besar liga top + gaji/budget besar.
  MG.generateJobOffers = function (state, rng, count) {
    MG.ensureManager(state);
    rng = rng || MG.rng(state);
    var rating = state.managerProfile.rating;
    var rules = MG.modeRules(state);
    if (!rules.offersMatter && state.gameMode === 'sandbox' && rng.chance(0.5)) return [];
    // Ambang: di bawah 45 hampir tidak ada yang melirik (kecuali Story bab awal).
    if (rating < 45 && rng.chance(0.8)) return [];
    var targetStrength = clamp(52 + rating * 0.42, 58, 90); // 55->75, 75->83.5, 90->89.8
    var pool = MG.catalogClubs().filter(function (c) {
      return c.id !== state.userClubId && Math.abs(c.strength - targetStrength) <= 7;
    });
    if (!pool.length) pool = MG.catalogClubs().filter(function (c) { return c.id !== state.userClubId; });
    pool.sort(function (a, b) {
      return Math.abs(a.strength - targetStrength) - Math.abs(b.strength - targetStrength);
    });
    var offers = [], usedLeague = {};
    var shuffledTop = pool.slice(0, 40);
    for (var i = shuffledTop.length - 1; i > 0; i--) {
      var j = Math.floor(rng.next() * (i + 1)); var t = shuffledTop[i]; shuffledTop[i] = shuffledTop[j]; shuffledTop[j] = t;
    }
    shuffledTop.forEach(function (club) {
      if (offers.length >= (count || 3)) return;
      if (usedLeague[club.leagueId] && offers.length < 2) return; // variasi liga
      usedLeague[club.leagueId] = 1;
      var league = MG.leagueById(club.leagueId);
      var scale = (league ? league.financeScale : 1);
      var salary = Math.round((120e6 + rating * rating * 90000) * Math.max(0.6, scale * 0.55) / 1e6) * 1e6;
      var budget = Math.round((6 + club.fan * 2 + (club.strength - 64) * 0.9) * 1e9 * scale);
      var clubsInLeague = MG.clubsInLeague(club.leagueId).slice().sort(function (a, b) { return b.strength - a.strength; });
      var expected = clubsInLeague.findIndex(function (c) { return c.id === club.id; }) + 1;
      offers.push({
        id: 'job-' + state.season + '-' + state.matchdayIndex + '-' + club.id,
        clubId: club.id, clubName: club.name, leagueId: club.leagueId,
        leagueName: league ? league.name : '', country: club.country,
        salary: salary, budget: budget,
        targetPos: clamp(expected, 1, Math.max(1, clubsInLeague.length - 1)),
        deadlineMd: state.matchdayIndex + 6, strength: club.strength,
        coef: league ? league.coef : 0.6
      });
    });
    offers.sort(function (a, b) { return b.strength - a.strength; });
    return offers;
  };

  MG.refreshJobOffers = function (state, rng, force) {
    MG.ensureManager(state);
    state.jobOffers = (state.jobOffers || []).filter(function (o) {
      return o.deadlineMd == null || o.deadlineMd >= state.matchdayIndex;
    });
    if (!force && state.jobOffers.length) return state.jobOffers;
    var fresh = MG.generateJobOffers(state, rng, 3);
    if (fresh.length) {
      state.jobOffers = fresh;
      state.jobOffer = fresh[0];
      MG.addNews(state, { cat:'transfer', kind:'offer', importance:'penting', clubId: fresh[0].clubId,
        title: fresh.length + ' tawaran kerja masuk',
        body: 'Berdasarkan rating manajer Anda (' + Math.round(state.managerProfile.rating) +
          '). Terbesar: ' + fresh[0].clubName + ' (' + fresh[0].leagueName + ').',
        action: { screen:'karier', label:'Lihat Tawaran' } });
    }
    return state.jobOffers;
  };

  // Terima tawaran: pindah klub sekarang (atau ditandai untuk musim depan bila
  // musim berjalan? Di sini pindah langsung dengan musim baru di klub tujuan
  // bila seasonOver; bila tengah musim, pindah langsung dan kalender dibangun
  // ulang untuk liga tujuan — state transition penuh via MG.switchClub).
  MG.acceptJobOffer = function (state, offerId) {
    MG.ensureManager(state);
    var offer = (state.jobOffers || []).find(function (o) { return o.id === offerId; }) ||
      (state.jobOffer && state.jobOffer.id === offerId ? state.jobOffer : null);
    if (!offer) return { ok: false, msg: 'Tawaran tidak ditemukan atau sudah kedaluwarsa.' };
    if (!MG.switchClub) return { ok: false, msg: 'Fungsi pindah klub belum tersedia.' };
    var res = MG.switchClub(state, offer);
    if (res.ok) {
      state.jobOffers = []; state.jobOffer = null;
      pushRating(state, 1, 'Menerima tawaran ' + offer.clubName);
    }
    return res;
  };
  MG.declineJobOffer = function (state, offerId) {
    state.jobOffers = (state.jobOffers || []).filter(function (o) { return o.id !== offerId; });
    if (state.jobOffer && state.jobOffer.id === offerId) state.jobOffer = state.jobOffers[0] || null;
    return { ok: true, msg: 'Tawaran ditolak. Fokus tetap di klub sekarang, bos.' };
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = MG;
})(typeof window !== 'undefined' ? window : globalThis);
