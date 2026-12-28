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
    if (summary.position === 1) { delta += 6; p.trophies++; reasons.push('juara liga'); }
    else if (summary.targetMet) { delta += 2.5; reasons.push('target dewan tercapai'); }
    else { delta -= 3; reasons.push('target dewan gagal'); }
    var cupWon = summary.cupWinner === state.userClubId || summary.aseanWinner === state.userClubId;
    if (cupWon) { delta += 3.5; p.trophies++; reasons.push('juara piala'); }
    if (summary.libWinner === state.userClubId) { delta += 6; p.trophies++; reasons.push('juara Copa Libertadores'); }
    if (summary.sudaWinner === state.userClubId) { delta += 4; p.trophies++; reasons.push('juara Copa Sudamericana'); }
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
      promoted: promoted, relegated: relegated, ratingAfter: p.rating
    });
    p.history = p.history.slice(0, 30);
    if (state.gameMode === 'story') MG.storySeasonCheck(state, summary);
    return delta;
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
