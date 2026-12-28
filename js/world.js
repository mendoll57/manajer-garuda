// world.js — dunia sepak bola latar, transfer antar-klub AI, scouting
// fog-of-war, dan migrasi save. Dipanggil dari weeklyProcess (state.js)
// supaya dunia terus berjalan meski pengguna fokus ke klubnya.
(function (root) {
  'use strict';
  var MG = root.MG = root.MG || {};
  var clamp = MG.clamp || function (v, a, b) { return Math.max(a, Math.min(b, v)); };

  // Liga/kompetisi lain direpresentasikan sebagai koefisien + pemimpin
  // (simulasi latar), bukan database lengkap. Koefisien berubah tiap pekan.
  MG.WORLD_LEAGUES = [
    { name: 'Liga Super Malaysia', country: 'Malaysia', leader: "Johor Darul Ta'zim", coefficient: 62 },
    { name: 'Thai League 1', country: 'Thailand', leader: 'Buriram United', coefficient: 64 },
    { name: 'V.League 1', country: 'Vietnam', leader: 'Hanoi FC', coefficient: 58 },
    { name: 'J1 League', country: 'Jepang', leader: 'Vissel Kobe', coefficient: 78 },
    { name: 'K League 1', country: 'Korea Selatan', leader: 'Ulsan HD', coefficient: 76 },
    { name: 'Saudi Pro League', country: 'Arab Saudi', leader: 'Al-Hilal', coefficient: 80 },
    { name: 'A-League', country: 'Australia', leader: 'Melbourne City', coefficient: 70 },
    { name: 'Premier League', country: 'Inggris', leader: 'Arsenal', coefficient: 95 },
    { name: 'La Liga', country: 'Spanyol', leader: 'Real Madrid', coefficient: 93 },
    { name: 'Serie A', country: 'Italia', leader: 'Inter', coefficient: 90 },
    { name: 'Bundesliga', country: 'Jerman', leader: 'Bayern Munchen', coefficient: 91 },
    { name: 'Ligue 1', country: 'Prancis', leader: 'Paris Saint-Germain', coefficient: 89 },
    { name: 'Eredivisie', country: 'Belanda', leader: 'PSV', coefficient: 84 },
    { name: 'AFC Champions League Elite', country: 'Asia', leader: 'Al-Ahli', coefficient: 82 },
    { name: 'ASEAN Club Championship', country: 'ASEAN', leader: 'Buriram United', coefficient: 60 },
    { name: 'UEFA Champions League', country: 'Eropa', leader: 'Real Madrid', coefficient: 96 },
    { name: 'Timnas Indonesia', country: 'Internasional', leader: 'Skuad Garuda', coefficient: 66 }
  ];

  MG.initWorld = function (state) {
    if (!Array.isArray(state.worldLeagues) || !state.worldLeagues.length) {
      state.worldLeagues = MG.WORLD_LEAGUES.map(function (l) { return Object.assign({}, l); });
    }
    if (!Array.isArray(state.scouting)) state.scouting = [];
    if (!state.aiManagers) state.aiManagers = {};
    if (!state.clubOverrides) state.clubOverrides = {};
    return state;
  };

  // ---- Scouting fog-of-war --------------------------------------------------
  // player.scouted 0-100. Pemain sendiri selalu 100. Pemain lawan mulai
  // samar dan terungkap bertahap lewat penugasan scout per klub target.
  MG.scoutedLevel = function (state, player, clubId) {
    if (clubId === state.userClubId) return 100;
    return clamp(Math.round(player.scouted == null ? 30 : player.scouted), 0, 100);
  };
  MG.fogRating = function (state, player, clubId) {
    var level = MG.scoutedLevel(state, player, clubId);
    if (level >= 75) return String(player.rating);
    if (level >= 45) return Math.max(30, player.rating - 3) + '-' + Math.min(99, player.rating + 3);
    return '??';
  };
  MG.assignScout = function (state, targetClubId) {
    MG.initWorld(state);
    if (!state.clubs[targetClubId]) return { ok: false, msg: 'Klub target tidak ditemukan.' };
    if (targetClubId === state.userClubId) return { ok: false, msg: 'Tidak perlu men-scout klub sendiri.' };
    if (state.scouting.some(function (s) { return s.clubId === targetClubId && s.status === 'active'; })) {
      return { ok: false, msg: 'Scout sudah ditugaskan ke klub itu.' };
    }
    state.nextId = (state.nextId || 1) + 1;
    var task = { id: 'sc' + state.nextId, clubId: targetClubId, progress: 0, status: 'active',
                 season: state.season, md: state.matchdayIndex };
    state.scouting.push(task);
    return { ok: true, msg: 'Scout ditugaskan memantau ' + MG.clubData(targetClubId).name + '. Atribut terungkap bertahap tiap pekan.' };
  };

  function scoutingTick(state, rng) {
    var fx = MG.staffEffects ? MG.staffEffects(state) : {};
    var scoutRating = (state.staff && state.staff.scout && state.staff.scout.rating) || 55;
    state.scouting.forEach(function (task) {
      if (task.status !== 'active') return;
      task.progress = clamp(task.progress + rng.int(16, 30) + Math.round((scoutRating - 55) / 4), 0, 100);
      var squad = (state.clubs[task.clubId] || {}).squad || [];
      squad.forEach(function (p) {
        p.scouted = clamp((p.scouted == null ? 30 : p.scouted) + rng.int(8, 22), 0, 100);
      });
      if (task.progress >= 100) {
        task.status = 'done';
        squad.forEach(function (p) { p.scouted = clamp(Math.max(p.scouted || 0, 80), 0, 100); });
        var gems = squad.filter(function (p) { return p.potential >= 82; }).slice(0, 3);
        MG.addNews(state, 'Laporan scout ' + MG.clubData(task.clubId).name + ' selesai.' +
          (gems.length ? ' Wonderkid terdeteksi: ' + gems.map(function (g) { return g.name + ' (pot. ' + g.potential + ')'; }).join(', ') + '.'
                       : ' Tidak ada wonderkid menonjol.'), 'info');
      }
    });
    void fx;
  }

  // ---- Transfer antar-klub AI + dinamika dunia ------------------------------
  function aiTransferTick(state, rng) {
    if (!MG.transferWindowOpen(state)) {
      if (rng.chance(0.22)) {
        var rumorClub = rng.pick(state.leagueIds.filter(function (id) { return id !== state.userClubId; }));
        var rumorSquad = (state.clubs[rumorClub] || {}).squad || [];
        if (rumorSquad.length) {
          MG.addNews(state, 'Rumor transfer: ' + MG.clubData(rumorClub).name + ' dikabarkan memantau ' +
            rng.pick(rumorSquad).name + ' untuk jendela berikutnya.', 'info');
        }
      }
      return;
    }
    // 1-2 perpindahan AI-ke-AI per pekan selama jendela terbuka.
    var moves = rng.chance(0.75) ? (rng.chance(0.35) ? 2 : 1) : 0;
    for (var i = 0; i < moves; i++) {
      var aiIds = state.leagueIds.filter(function (id) { return id !== state.userClubId; });
      if (aiIds.length < 2) return;
      var buyerId = rng.pick(aiIds);
      var sellerId = rng.pick(aiIds.filter(function (id) { return id !== buyerId; }));
      var sellerSquad = state.clubs[sellerId].squad;
      // Kebijakan berbeda: klub kuat mengejar bintang, klub lemah cari murah/muda.
      var buyerStrength = MG.clubData(buyerId).strength;
      var targets = sellerSquad.filter(function (p) {
        if (sellerSquad.length <= 18) return false;
        return buyerStrength >= 73 ? p.rating >= 70 : (p.age <= 24 || p.value <= 4e9);
      });
      if (!targets.length) continue;
      var p = rng.pick(targets);
      var fee = Math.round(p.value * rng.range(0.85, 1.3) / 50e6) * 50e6;
      state.clubs[sellerId].squad = sellerSquad.filter(function (x) { return x.id !== p.id; });
      p.listed = false; p.morale = clamp(p.morale + rng.int(0, 8), 5, 99);
      state.clubs[buyerId].squad.push(p);
      (state.transferLog = state.transferLog || []).unshift({
        dir: 'ai', name: p.name,
        note: MG.clubData(sellerId).name + ' → ' + MG.clubData(buyerId).name,
        fee: fee, season: state.season
      });
      MG.addNews(state, 'Transfer AI: ' + p.name + ' pindah dari ' + MG.clubData(sellerId).name +
        ' ke ' + MG.clubData(buyerId).name + ' senilai ' + MG.fmtRp(fee) + '.', 'info');
    }
  }

  function worldDynamicsTick(state, rng) {
    // Koefisien liga dunia bergeser; sesekali jadi berita.
    state.worldLeagues.forEach(function (league) {
      league.coefficient = clamp(Math.round((league.coefficient + rng.range(-0.4, 0.45)) * 10) / 10, 40, 99);
    });
    if (state.matchdayIndex > 0 && state.matchdayIndex % 6 === 0) {
      var league = rng.pick(state.worldLeagues);
      MG.addNews(state, 'Kabar ' + league.name + ': ' + league.leader +
        ' masih memimpin (koefisien liga ' + league.coefficient + '). Kompetisi lain tetap berjalan di latar belakang.', 'info');
    }
    // Pergantian pelatih AI.
    if (rng.chance(0.1)) {
      var clubId = rng.pick(state.leagueIds.filter(function (id) { return id !== state.userClubId; }));
      var oldName = state.aiManagers[clubId] || 'pelatih sebelumnya';
      var newName = rng.pick(MG.STAFF_FIRST || ['Pelatih']) + ' ' + rng.pick(MG.STAFF_LAST || ['Baru']);
      state.aiManagers[clubId] = newName;
      MG.addNews(state, MG.clubData(clubId).name + ' berpisah dengan ' + oldName + ' dan menunjuk ' + newName + ' sebagai pelatih baru.', 'info');
    }
    // Takeover / suntikan dana / kesulitan finansial klub AI.
    if (rng.chance(0.06)) {
      var richId = rng.pick(state.leagueIds.filter(function (id) { return id !== state.userClubId; }));
      var club = MG.clubData(richId);
      state.clubOverrides[richId] = Object.assign({}, state.clubOverrides[richId],
        { strength: clamp(club.strength + 1, 55, 90) });
      if (MG.crud) MG.crud.applyClubOverrides(state);
      MG.addNews(state, 'Pemilik baru ' + club.name + ' menyuntikkan dana besar untuk memperkuat tim musim ini.', 'info');
    } else if (rng.chance(0.04)) {
      var poorId = rng.pick(state.leagueIds.filter(function (id) { return id !== state.userClubId; }));
      var poor = MG.clubData(poorId);
      state.clubOverrides[poorId] = Object.assign({}, state.clubOverrides[poorId],
        { strength: clamp(poor.strength - 1, 50, 90) });
      if (MG.crud) MG.crud.applyClubOverrides(state);
      MG.addNews(state, poor.name + ' dikabarkan kesulitan finansial dan mungkin melepas pemain di jendela berikutnya.', 'warn');
    }
  }

  // Dipanggil tiap pekan dari weeklyProcess.
  MG.worldTick = function (state, rng) {
    MG.initWorld(state);
    scoutingTick(state, rng);
    aiTransferTick(state, rng);
    worldDynamicsTick(state, rng);
  };

  // ---- Migrasi save (dipakai UI + tes) --------------------------------------
  MG.SAVE_VERSION = 3;
  MG.migrateSaveData = function (data) {
    if (!data || typeof data !== 'object') return null;
    if (!data.userClubId || !data.clubs || !data.clubs[data.userClubId]) return null;
    data.version = Math.max(MG.SAVE_VERSION, data.version || 1);
    data.awards = data.awards || [];
    data.retiredPlayers = data.retiredPlayers || [];
    data.sponsorOffers = data.sponsorOffers || [];
    data.financeLog = data.financeLog || [];
    data.transferLog = data.transferLog || [];
    data.news = data.news || [];
    data.history = data.history || [];
    data.freeAgents = data.freeAgents || [];
    data.staffMarket = data.staffMarket || [];
    data.facilityQueue = data.facilityQueue || [];
    data.lineupOverride = data.lineupOverride || {};
    if (data.sponsor && !data.sponsor.status) data.sponsor.status = 'active';
    if (!data.sponsor) data.sponsor = null;
    MG.initWorld(data);
    // V2.1: mode live + eksekutor bola mati untuk save lama.
    if (MG.ensureMatchSettings) MG.ensureMatchSettings(data);
    // V2.2: mode karier + profil/rating manajer + negara/liga untuk save lama.
    var userClub = MG.clubData ? MG.clubData(data.userClubId) : null;
    if (!data.countryId) data.countryId = userClub && userClub.country ? userClub.country : 'ID';
    if (!data.leagueId) data.leagueId = userClub && userClub.leagueId ? userClub.leagueId : 'id-super';
    if (data.financeScale == null) {
      var lg = MG.leagueById ? MG.leagueById(data.leagueId) : null;
      data.financeScale = lg ? lg.financeScale : 1;
    }
    if (MG.ensureManager) MG.ensureManager(data);
    Object.keys(data.clubs || {}).forEach(function (clubId) {
      (data.clubs[clubId].squad || []).forEach(function (p) {
        if (p.naturalFitness == null) p.naturalFitness = 65;
        if (!p.attributes) p.attributes = {};
        if (!p.positionFamiliarity) p.positionFamiliarity = {};
        if (p.injuryHistory == null) p.injuryHistory = 0;
        if (p.scouted == null) p.scouted = clubId === data.userClubId ? 100 : 30;
      });
    });
    Object.keys(data.staff || {}).forEach(function (key) {
      var st = data.staff[key];
      if (!st) return;
      if (!st.reputation) st.reputation = st.rating || 50;
      if (!st.experience) st.experience = 5;
      if (!st.skills) {
        st.skills = {};
        (MG.STAFF_SKILL_CATALOG || []).forEach(function (skill) { st.skills[skill] = st.rating || 50; });
      }
    });
    if (MG.crud && MG.crud.applyClubOverrides) MG.crud.applyClubOverrides(data);
    return data;
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = MG;
})(typeof window !== 'undefined' ? window : globalThis);
