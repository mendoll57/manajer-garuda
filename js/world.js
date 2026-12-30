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
    { name: 'Major League Soccer', country: 'Amerika Serikat', leader: 'Inter Miami', coefficient: 76 },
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
    { name: 'Campeonato Brasileiro Série A', country: 'Brasil', leader: 'Flamengo', coefficient: 86 },
    { name: 'Liga Profesional Argentina', country: 'Argentina', leader: 'River Plate', coefficient: 83 },
    { name: 'Copa Libertadores', country: 'Amerika Selatan', leader: 'Flamengo', coefficient: 88 },
    { name: 'Timnas Indonesia', country: 'Internasional', leader: 'Skuad Garuda', coefficient: 66 }
  ];

  MG.initWorld = function (state) {
    if (!Array.isArray(state.worldLeagues) || !state.worldLeagues.length) {
      state.worldLeagues = MG.WORLD_LEAGUES.map(function (l) { return Object.assign({}, l); });
    }
    if (!Array.isArray(state.scouting)) state.scouting = [];
    if (!Array.isArray(state.shortlist)) state.shortlist = [];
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
  // ---- Scouting scope V2.4: klub / liga / negara / region / dunia -------
  MG.SCOUT_REGIONS = {
    asean: { label: 'ASEAN', countries: ['ID','MY','TH','VN','SG','PH'] },
    'asia-timur': { label: 'Asia Timur', countries: ['JP','KR'] },
    'asia-barat': { label: 'Asia Barat', countries: ['SA'] },
    oceania: { label: 'Oseania', countries: ['AU'] },
    'eropa-barat': { label: 'Eropa Barat', countries: ['EN','FR','NL','BE'] },
    'eropa-selatan': { label: 'Eropa Selatan', countries: ['ES','IT','PT'] },
    'eropa-tengah': { label: 'Eropa Tengah', countries: ['DE'] },
    // V2.5.2: Amerika Selatan terisi katalog nyata (Brasil, Argentina,
    // Uruguay, Chile, Kolombia) — region scout ini sekarang berfungsi.
    'amerika-selatan': { label: 'Amerika Selatan', countries: ['BR','AR','UY','CL','CO'] },
    'amerika-utara': { label: 'Amerika Utara', countries: ['US'] },
    dunia: { label: 'Seluruh Dunia', countries: null }
  };
  MG.SCOUT_SCOPES = {
    club: { label: 'Klub', weeks: 2, cost: 150e6 },
    league: { label: 'Liga', weeks: 3, cost: 400e6 },
    country: { label: 'Negara', weeks: 4, cost: 700e6 },
    region: { label: 'Region', weeks: 6, cost: 1.4e9 },
    world: { label: 'Dunia', weeks: 8, cost: 2.5e9 }
  };
  MG.scoutScopeClubs = function (state, scope, target) {
    var catalog = MG.catalogClubs ? MG.catalogClubs() : [];
    var clubs;
    if (scope === 'club') {
      clubs = catalog.filter(function (c) { return c.id === target; });
      // Fallback: katalog dunia belum dimuat (mis. tes lama) tapi klub
      // target sudah terinstansiasi di state.
      if (!clubs.length && state.clubs && state.clubs[target])
        clubs = [{ id: target, name: state.clubs[target].name, leagueId: state.leagueId, country: state.countryId }];
    }
    else if (scope === 'league') clubs = catalog.filter(function (c) { return c.leagueId === target; });
    else if (scope === 'country') clubs = catalog.filter(function (c) { return c.country === target; });
    else if (scope === 'region') {
      var reg = MG.SCOUT_REGIONS[target];
      clubs = !reg ? [] : reg.countries === null ? catalog.slice()
        : catalog.filter(function (c) { return reg.countries.indexOf(c.country) >= 0; });
    } else clubs = catalog.slice();
    return clubs.filter(function (c) { return c.id !== state.userClubId; });
  };
  MG.scoutScopeLabel = function (scope, target) {
    if (scope === 'club') { var c = MG.clubData(target); return 'Klub ' + (c ? c.name : target); }
    if (scope === 'league') { var l = MG.leagueById(target); return 'Liga ' + (l ? l.name : target); }
    if (scope === 'country') { var co = MG.countryById(target); return 'Negara ' + (co ? co.name : target); }
    if (scope === 'region') return 'Region ' + ((MG.SCOUT_REGIONS[target] || {}).label || target);
    return 'Seluruh Dunia';
  };
  function scoutFilterMatch(p, f) {
    f = f || {};
    if (f.pos && f.pos !== 'semua' && p.pos !== f.pos) return false;
    if (f.ageMin && p.age < f.ageMin) return false;
    if (f.ageMax && p.age > f.ageMax) return false;
    if (f.minPotential && p.potential < f.minPotential) return false;
    if (f.contract === 'expiring' && p.contract > 1) return false;
    if (f.contract === 'free' && p.contract > 0) return false;
    return true;
  }
  MG.scoutFilterMatch = scoutFilterMatch;
  MG.assignScoutScope = function (state, opts) {
    MG.initWorld(state);
    opts = opts || {};
    var scope = MG.SCOUT_SCOPES[opts.scope] ? opts.scope : 'club';
    var target = opts.target || opts.clubId;
    if (scope === 'world') target = 'world';
    var clubs = MG.scoutScopeClubs(state, scope, target);
    if (!clubs.length) return { ok: false, msg: 'Tidak ada klub di cakupan itu dalam katalog saat ini.' };
    if (scope === 'club' && target === state.userClubId)
      return { ok: false, msg: 'Tidak perlu men-scout klub sendiri.' };
    if (state.scouting.some(function (t) {
      return t.status === 'active' && t.scope === scope && t.target === target;
    })) return { ok: false, msg: 'Scout sudah ditugaskan ke cakupan itu.' };
    var scale = state.financeScale || 1;
    var cost = Math.round(MG.SCOUT_SCOPES[scope].cost * Math.max(0.08, Math.min(3, scale)));
    if (state.balance < cost)
      return { ok: false, msg: 'Dana tidak cukup untuk penugasan scout ' + MG.SCOUT_SCOPES[scope].label +
        ' (butuh ' + MG.fmtRp(cost) + ').' };
    state.balance -= cost;
    if (MG.logFinance) MG.logFinance(state, 'Penugasan scout ' + MG.scoutScopeLabel(scope, target), -cost);
    state.nextId = (state.nextId || 1) + 1;
    var task = {
      id: 'sc' + state.nextId, scope: scope, target: target,
      clubId: scope === 'club' ? target : null,
      label: MG.scoutScopeLabel(scope, target),
      filters: {
        pos: opts.pos || 'semua',
        ageMin: opts.ageMin ? Number(opts.ageMin) : null,
        ageMax: opts.ageMax ? Number(opts.ageMax) : null,
        minPotential: opts.minPotential ? Number(opts.minPotential) : null,
        contract: opts.contract || 'any'
      },
      weeks: MG.SCOUT_SCOPES[scope].weeks, cost: cost,
      progress: 0, status: 'active', season: state.season, md: state.matchdayIndex,
      report: null
    };
    state.scouting.push(task);
    return { ok: true, task: task, msg: 'Scout ditugaskan: ' + task.label + ' (' + clubs.length +
      ' klub, ±' + task.weeks + ' pekan, biaya ' + MG.fmtRp(cost) + '). Laporan masuk Berita kategori Scout.' };
  };
  // Kompatibilitas lama: scout per klub.
  MG.assignScout = function (state, targetClubId) {
    return MG.assignScoutScope(state, { scope: 'club', target: targetClubId });
  };
  function scoutCandidates(state, task) {
    var clubs = MG.scoutScopeClubs(state, task.scope || 'club', task.target || task.clubId);
    var out = [];
    clubs.forEach(function (c) {
      var inst = state.clubs[c.id];
      if (inst && inst.squad) {
        inst.squad.forEach(function (pl) {
          if (scoutFilterMatch(pl, task.filters)) out.push({ player: pl, clubId: c.id, real: !!pl.real });
        });
      } else {
        // Klub katalog belum terinstansiasi (negara/region lain): kandidat
        // dari skuad asli per-liga bila datanya sudah dimuat, rating dimodelkan.
        var tuples = ((MG.REAL_SQUADS_BY_LEAGUE || {})[c.leagueId] || {})[c.id] || [];
        tuples.forEach(function (t, i) {
          var age = t[3] || 24;
          var rating = Math.max(48, Math.min(90, Math.round(c.strength - 5 + ((i * 7) % 11) - 5)));
          var cand = { id: null, name: t[0], pos: t[1], age: age, rating: rating,
            potential: Math.min(92, rating + (age <= 21 ? 9 : age <= 25 ? 4 : 1)),
            contract: 2, nat: t[2] || null };
          if (scoutFilterMatch(cand, task.filters)) out.push({ player: cand, clubId: c.id, real: true });
        });
      }
    });
    return out.sort(function (a, b) {
      return (b.player.potential - a.player.potential) || (b.player.rating - a.player.rating);
    });
  }
  MG.scoutCandidates = scoutCandidates;

  function scoutingTick(state, rng) {
    var scoutRating = (state.staff && state.staff.scout && state.staff.scout.rating) || 55;
    state.scouting.forEach(function (task) {
      if (task.status !== 'active') return;
      if (!task.scope) { task.scope = 'club'; task.target = task.clubId; task.weeks = 2; task.filters = {}; }
      var step = Math.round(100 / (task.weeks || 2)) + Math.round((scoutRating - 55) / 5);
      task.progress = clamp(task.progress + Math.max(8, step) + rng.int(0, 6), 0, 100);
      // Fog-of-war terungkap bertahap di klub terinstansiasi dalam cakupan.
      MG.scoutScopeClubs(state, task.scope, task.target).forEach(function (c) {
        var squad = (state.clubs[c.id] || {}).squad || [];
        squad.forEach(function (pl) {
          if (scoutFilterMatch(pl, task.filters))
            pl.scouted = clamp((pl.scouted == null ? 30 : pl.scouted) + rng.int(10, 26), 0, 100);
        });
      });
      if (task.progress >= 100) {
        task.status = 'done';
        var cands = scoutCandidates(state, task);
        cands.forEach(function (x) {
          if (x.player.id) x.player.scouted = clamp(Math.max(x.player.scouted || 0, 85), 0, 100);
        });
        var top = cands.slice(0, 8).map(function (x) {
          return { playerId: x.player.id || null, name: x.player.name, pos: x.player.pos,
            age: x.player.age, rating: x.player.rating, potential: x.player.potential,
            clubId: x.clubId, clubName: MG.clubData(x.clubId).name, real: !!x.real };
        });
        task.report = top;
        state.shortlist = state.shortlist || [];
        top.slice(0, 5).forEach(function (r) {
          if (!state.shortlist.some(function (x) { return x.name === r.name && x.clubId === r.clubId; }))
            state.shortlist.unshift(Object.assign({ source: task.label, season: state.season }, r));
        });
        state.shortlist = state.shortlist.slice(0, 40);
        var gems = top.filter(function (r) { return r.potential >= 82; }).slice(0, 3);
        MG.addNews(state, {
          cat: 'scout', kind: 'info', importance: gems.length ? 'penting' : 'rutin',
          clubId: task.clubId || (top[0] && top[0].clubId) || null,
          title: 'Laporan scout ' + task.label + ' selesai',
          body: top.length
            ? 'Ditemukan ' + cands.length + ' pemain sesuai filter. Teratas: ' +
              top.slice(0, 5).map(function (r) {
                return r.name + ' (' + r.pos + ', ' + r.age + ' th, pot. ' + r.potential + ', ' + r.clubName + ')';
              }).join('; ') + '. Masuk shortlist di Cari Pemain tab Shortlist.'
            : 'Tidak ada pemain yang cocok dengan filter di cakupan ini. Longgarkan filter atau coba region lain.',
          action: { screen: 'caripemain:shortlist', label: 'Lihat Shortlist' }
        });
      }
    });
  }

  // ---- Transfer antar-klub AI + dinamika dunia ------------------------------
  function aiTransferTick(state, rng) {
    // V2.5.1: AI memakai anggaran, kebutuhan posisi, klausul & fee agen
    // yang sama dengan user (js/transfer.js).
    if (MG.aiTransferTickAdvanced && MG.transferWindowOpen(state)) {
      MG.aiTransferTickAdvanced(state, rng);
      return;
    }
    if (!MG.transferWindowOpen(state)) {
      if (rng.chance(0.22)) {
        var rumorClub = rng.pick(state.leagueIds.filter(function (id) { return id !== state.userClubId; }));
        var rumorSquad = (state.clubs[rumorClub] || {}).squad || [];
        if (rumorSquad.length) {
          MG.addNews(state, { cat:'transfer', title:'Rumor transfer', body:'Rumor transfer: ' + MG.clubData(rumorClub).name + ' dikabarkan memantau ' +
            rng.pick(rumorSquad).name + ' untuk jendela berikutnya.', clubId: rumorClub });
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
        if (MG.canPlayerLeave && !MG.canPlayerLeave(state, sellerId, p.id).ok) return false;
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
      var bigDeal = fee >= 2e11 || (p.rating || 0) >= 85;
      MG.addNews(state, { cat: bigDeal ? 'dunia' : 'transfer', clubId: buyerId,
        importance: bigDeal ? 'penting' : undefined,
        title: (bigDeal ? 'Transfer besar: ' : '') + p.name + ' pindah ke ' +
          MG.clubData(buyerId).name,
        body: 'Transfer AI: ' + p.name + ' (rating ' + (p.rating || '-') +
          ') pindah dari ' + MG.clubData(sellerId).name +
          ' ke ' + MG.clubData(buyerId).name + ' senilai ' + MG.fmtRp(fee) + '.' });
    }
  }

  function worldDynamicsTick(state, rng) {
    // Koefisien liga dunia bergeser; sesekali jadi berita.
    state.worldLeagues.forEach(function (league) {
      league.coefficient = clamp(Math.round((league.coefficient + rng.range(-0.4, 0.45)) * 10) / 10, 40, 99);
    });
    if (state.matchdayIndex > 0 && state.matchdayIndex % 6 === 0) {
      var league = rng.pick(state.worldLeagues);
      MG.addNews(state, { cat: 'dunia', title: 'Kabar ' + league.name,
        body: league.leader + ' masih memimpin (koefisien liga ' + league.coefficient +
          '). Kompetisi lain tetap berjalan di latar belakang.' });
    }
    // Rumor transfer besar dunia (dinamis dari pemain bintang save).
    if (state.matchdayIndex > 0 && state.matchdayIndex % 8 === 0 && rng.chance(0.7)) {
      var stars = [];
      Object.keys(state.clubs || {}).forEach(function (cid) {
        if (cid === state.userClubId) return;
        (state.clubs[cid].squad || []).forEach(function (pl) {
          if ((pl.rating || 0) >= 84 && (pl.value || 0) >= 1e11)
            stars.push({ p: pl, clubId: cid });
        });
      });
      if (stars.length) {
        var pickStar = rng.pick(stars);
        var suitors = state.leagueIds.filter(function (id) {
          return id !== pickStar.clubId && id !== state.userClubId;
        });
        if (suitors.length) MG.addNews(state, {
          cat: 'dunia', clubId: pickStar.clubId,
          title: 'Rumor: ' + pickStar.p.name + ' diincar ' +
            MG.clubData(rng.pick(suitors)).name,
          body: 'Media dunia melaporkan ' + pickStar.p.name + ' (rating ' +
            pickStar.p.rating + ', nilai ' + MG.fmtRp(pickStar.p.value) +
            ') dari ' + MG.clubData(pickStar.clubId).name +
            ' masuk radar transfer. Belum ada tawaran resmi; ini rumor, bukan transfer selesai.'
        });
      }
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
    data.news = (data.news || []).map(function (n, i) {
      return MG.normalizeNewsItem ? MG.normalizeNewsItem(data, n, i) : n;
    });
    data.shortlist = data.shortlist || [];
    (data.scouting || []).forEach(function (t) {
      if (!t.scope) { t.scope = 'club'; t.target = t.clubId; t.weeks = 2; t.filters = t.filters || {}; }
      if (!t.label && MG.scoutScopeLabel) t.label = MG.scoutScopeLabel(t.scope, t.target);
    });
    if (MG.isIndonesia(data) && data.divisionPools) {
      // V2.4.1: pool Liga 4 diperluas 32 -> 59 klub; tambahkan klub baru
      // yang belum ada di pool tier mana pun (save lama tetap jalan).
      data.divisionPools[4] = data.divisionPools[4] || [];
      var inPools = {};
      [1, 2, 3, 4].forEach(function (t) {
        (data.divisionPools[t] || []).forEach(function (id) { inPools[id] = true; });
      });
      (MG.CLUBS_L4_PLAYABLE || []).forEach(function (c) {
        if (!inPools[c.id]) data.divisionPools[4].push(c.id);
      });
      if (data.liga4Group === 'barat' || data.liga4Group === 'timur')
        data.liga4Group = MG.liga4GroupOf ? MG.liga4GroupOf(data.userClubId) : 'a';
    }
    data.history = data.history || [];
    data.freeAgents = data.freeAgents || [];
    data.staffMarket = data.staffMarket || [];
    // V2.8.3: fokus tugas staff + marketplace. Staff existing tidak diubah;
    // kandidat lama dilengkapi kebangsaan/status bebas, dan marketplace
    // diisi ulang berkonteks klub saat pertama dibuka (ensureStaffMarket).
    data.staffFocus = data.staffFocus || {};
    data.staffMarket.forEach(function (cand) {
      if (!cand.nat) cand.nat = 'Indonesia';
      if (cand.fromClub === undefined) cand.fromClub = null;
      if (cand.compFee == null) cand.compFee = 0;
    });
    data.facilityQueue = data.facilityQueue || [];
    data.lineupOverride = data.lineupOverride || {};
    // V2.9.2: posisi custom per slot formasi; save lama default bawaan.
    if (MG.ensureSlotPositions) MG.ensureSlotPositions(data);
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
    // V2.4.2 ekonomi + komersial: gaji/nilai lama diskalakan ulang ke
    // kurva sublinear (sekali saja, ditandai economyV242), slot komersial
    // diinisialisasi dari sponsor/apparel/tiket lama, dan karier yang
    // sudah terlanjur minus dalam direstrukturisasi dewan sekali agar
    // bisa pulih (hutang dipotong 70% + suntikan 2 bulan gaji+ops).
    if (!data.economyV242 && MG.wageScaleFor) {
      Object.keys(data.clubs || {}).forEach(function (clubId) {
        var cd = MG.clubData ? MG.clubData(clubId) : null;
        var oldScale = cd && cd.financeScale ? cd.financeScale : (data.financeScale || 1);
        var wageRatio = MG.wageScaleFor(oldScale) / Math.max(0.02, oldScale);
        var valueRatio = MG.valueScaleFor ? MG.valueScaleFor(oldScale) / Math.max(0.02, oldScale) : 1;
        (data.clubs[clubId].squad || []).forEach(function (pl) {
          if (pl.wage) pl.wage = Math.max(1e6, Math.round(pl.wage * wageRatio / 1e6) * 1e6);
          if (pl.value) pl.value = Math.round(pl.value * valueRatio / 50e6) * 50e6;
          if (pl.releaseClause) pl.releaseClause = Math.round(pl.value * 2 / 50e6) * 50e6;
        });
      });
      var staffRatio = MG.wageScaleFor(data.financeScale || 1);
      Object.keys(data.staff || {}).forEach(function (key) {
        var st = data.staff[key];
        if (st && st.wage) st.wage = Math.max(1e6, Math.round(st.wage * staffRatio / 1e6) * 1e6);
      });
      (data.staffMarket || []).forEach(function (st) {
        if (st && st.wage) st.wage = Math.max(1e6, Math.round(st.wage * staffRatio / 1e6) * 1e6);
      });
      (data.freeAgents || []).forEach(function (pl) {
        var faRatio = MG.wageScaleFor(data.financeScale || 1) / Math.max(0.02, data.financeScale || 1);
        if (pl.wage) pl.wage = Math.max(1e6, Math.round(pl.wage * faRatio / 1e6) * 1e6);
      });
      if (data.board && MG.monthlyWageBill) {
        data.board.wageBudget = Math.round(MG.monthlyWageBill(data, data.userClubId) * 1.25);
      }
      if (data.balance < 0 && MG.addNews) {
        var wageBillNow = MG.monthlyWageBill ? MG.monthlyWageBill(data, data.userClubId) : 0;
        var opsNow = MG.monthlyOpsCost ? MG.monthlyOpsCost(data) : 0;
        data.balance = Math.round(data.balance * 0.3 + 2 * (wageBillNow + opsNow));
        MG.addNews(data, 'Restrukturisasi keuangan V2.4.2: dewan memotong 70% hutang lama dan menyuntikkan dana operasional agar klub bisa pulih. Saldo sekarang ' + MG.fmtRp(data.balance) + '.', 'good');
      }
      // Kepercayaan dewan save lama: target dihitung ulang realistis dan
      // confidence yang terlanjur hancur oleh rumus lama diberi lantai
      // pemulihan, agar tidak langsung dipecat setelah update.
      if (data.board && MG.boardTargetFor) {
        data.board.targetPos = MG.boardTargetFor(data, data.userClubId, data.leagueIds);
      }
      if (data.confidence != null && data.confidence < 40) {
        data.confidence = 40;
        data.warnings = 0;
        data.lowConfidenceWeeks = 0;
        if (MG.addNews) MG.addNews(data, 'Dewan memberi kesempatan pemulihan setelah evaluasi ulang target musim ini. Kepercayaan dewan sekarang 40%.', 'info');
      }
      data.confidenceLog = data.confidenceLog || [];
      data.economyV242 = true;
    }
    // V2.7 kalibrasi nilai pasar: nilai lama yang eksponensial dihitung
    // ulang dari formula baru × skala liga klubnya (sekali, ditandai
    // valueV27). Tidak menyentuh saldo/gaji, jadi tidak ada klub yang
    // bangkrut mendadak; klausul rilis mengikuti rasio lama yang wajar.
    if (!data.valueV27 && MG.marketValueFor) {
      var revalue = function (pl, clubId) {
        var cd = clubId && MG.clubData ? MG.clubData(clubId) : null;
        var oldRatio = pl.value > 0 && pl.releaseClause > 0 ? pl.releaseClause / pl.value : 2;
        pl.value = MG.marketValueFor(pl, cd || { financeScale: data.financeScale || 1 });
        pl.releaseClause = Math.round(pl.value * (oldRatio >= 1.2 && oldRatio <= 3 ? oldRatio : 2) / 25e6) * 25e6;
      };
      Object.keys(data.clubs || {}).forEach(function (clubId) {
        ((data.clubs[clubId] || {}).squad || []).forEach(function (pl) { revalue(pl, clubId); });
      });
      (data.freeAgents || []).forEach(function (pl) { revalue(pl, data.userClubId); });
      if (data.academy) ['u19', 'u23'].forEach(function (level) {
        ((data.academy[level]) || []).forEach(function (pl) { revalue(pl, data.userClubId); });
      });
      data.valueV27 = true;
      if (MG.addNews) MG.addNews(data, 'Nilai pasar pemain dikalibrasi ulang (V2.7): bintang top kini mahal tapi masuk akal, pemain liga kecil tetap terjangkau. Cek nilai skuadmu di menu Skuat/Transfer.', 'info');
    }
    // V2.9.3 kalibrasi harga bintang: kurva elite baru (tier triliunan)
    // + rating megabintang dunia diselaraskan (Mbappe/Haaland/Messi/
    // Ronaldo dll). Nilai & klausul dihitung ulang sekali (valueV293),
    // saldo/gaji tidak disentuh. Nama agen lama diperbaiki konteksnya
    // oleh ensureTransferState di bawah.
    if (!data.valueV293 && MG.marketValueFor) {
      var revalue293 = function (pl, clubId) {
        var star = MG.starInfoFor ? MG.starInfoFor(pl.name) : null;
        if (star) {
          pl.rating = star.rating;
          pl.potential = Math.max(pl.potential || star.rating,
            star.potential || star.rating);
        }
        var cd = clubId && MG.clubData ? MG.clubData(clubId) : null;
        var oldRatio = pl.value > 0 && pl.releaseClause > 0 ? pl.releaseClause / pl.value : 2;
        pl.value = MG.marketValueFor(pl, cd || { financeScale: data.financeScale || 1 });
        pl.releaseClause = Math.round(pl.value * (oldRatio >= 1.2 && oldRatio <= 3 ? oldRatio : 2) / 25e6) * 25e6;
      };
      Object.keys(data.clubs || {}).forEach(function (clubId) {
        ((data.clubs[clubId] || {}).squad || []).forEach(function (pl) { revalue293(pl, clubId); });
      });
      (data.freeAgents || []).forEach(function (pl) { revalue293(pl, data.userClubId); });
      if (data.academy) ['u19', 'u23'].forEach(function (level) {
        ((data.academy[level]) || []).forEach(function (pl) { revalue293(pl, data.userClubId); });
      });
      data.valueV293 = true;
      if (MG.addNews) MG.addNews(data, 'Harga pemain bintang dikalibrasi ulang (V2.9.3): elite dunia kini ratusan miliar sampai triliunan rupiah, pemain biasa tetap masuk akal. Saldo klubmu tidak berubah.', 'info');
    }
    if (MG.ensureCommercial) MG.ensureCommercial(data);
    // V2.5.1: agen/loyalitas + thread negosiasi/klausul/kewajiban.
    // Save lama pendingOffer dikonversi jadi thread tawaran masuk.
    if (MG.ensureTransferState) MG.ensureTransferState(data);
    // V2.5.0: akademi U19/U23 disemai dari pemain muda existing +
    // intake awal; tidak ada pemain yang hilang (lihat academy.js).
    if (MG.ensureAcademy) MG.ensureAcademy(data);
    // V2.5.3: timnas Indonesia — save lama mendapat struktur + jadwal
    // siklus musim berjalan; tawaran federasi bisa muncul di karier
    // berjalan bila rating manajer memenuhi syarat.
    if (MG.ensureNational) {
      var hadNational = !!data.national;
      MG.ensureNational(data);
      if (!hadNational && MG.offerNationalJob) MG.offerNationalJob(data, false);
    }
    // V2.5.5: pengaturan suara/getaran default untuk save lama.
    if (MG.ensureFeedbackSettings) MG.ensureFeedbackSettings(data);
    // V2.9.5 sistem dinamis: skema Tim A/B/C (lineup lama = Tim A),
    // target dewan per kompetisi, field kondisi/statistik pemain.
    // Idempoten, tidak mengubah target liga musim berjalan.
    if (MG.ensureTeamSchemes) MG.ensureTeamSchemes(data);
    if (data.subInstruction === undefined) data.subInstruction = null;
    Object.keys(data.clubs || {}).forEach(function (clubId) {
      ((data.clubs[clubId] || {}).squad || []).forEach(function (pl) {
        if (pl.cleanSheets == null) pl.cleanSheets = 0;
        if (pl.ratingSum == null) pl.ratingSum = 0;
        if (pl.workload == null) pl.workload = 0;
        if (pl.valueTrendPct == null) pl.valueTrendPct = 0;
        if (pl.assists == null) pl.assists = 0;
      });
    });
    (data.freeAgents || []).forEach(function (pl) {
      if (pl.cleanSheets == null) pl.cleanSheets = 0;
      if (pl.ratingSum == null) pl.ratingSum = 0;
      if (pl.workload == null) pl.workload = 0;
      if (pl.valueTrendPct == null) pl.valueTrendPct = 0;
    });
    // V2.9.6 staff sesuai negara: staff lama klub luar yang bernama
    // Indonesia (bawaan generator lama) diganti nama negara klub secara
    // deterministik, rating/gaji/peran/kontrak tidak berubah. Kandidat
    // marketplace lama yang nama dan kebangsaannya tidak cocok diselaraskan.
    // Sekali saja (staffNatV296), berita migrasi sekali bila ada perubahan.
    if (!data.staffNatV296 && MG.deterministicStaffName) {
      var clubCountry296 = (userClub && userClub.country) || data.countryId || 'ID';
      var renamed296 = 0;
      Object.keys(data.staff || {}).forEach(function (key) {
        var st = data.staff[key];
        if (!st) return;
        if (!st.natId) st.natId = MG.staffCountryIdByName ? MG.staffCountryIdByName(st.nat) : null;
        if (clubCountry296 !== 'ID' &&
            (st.natId === 'ID' || !st.natId || MG.isIndonesianStaffName(st.name))) {
          st.name = MG.deterministicStaffName(st.id + ':' + key, clubCountry296);
          st.natId = clubCountry296;
          st.nat = MG.staffCountryName(clubCountry296);
          renamed296++;
        } else if (!st.natId) {
          st.natId = clubCountry296;
          st.nat = MG.staffCountryName(clubCountry296);
        } else if (!st.nat) st.nat = MG.staffCountryName(st.natId);
      });
      (data.staffMarket || []).forEach(function (cand) {
        if (!cand.natId) cand.natId = MG.staffCountryIdByName ? MG.staffCountryIdByName(cand.nat) : null;
        if (!cand.natId) { cand.natId = clubCountry296; cand.nat = MG.staffCountryName(clubCountry296); }
        var mismatch = cand.natId !== 'ID' && MG.isIndonesianStaffName(cand.name);
        if (mismatch) {
          cand.name = MG.deterministicStaffName(cand.id + ':' + cand.role, cand.natId);
          renamed296++;
        }
        if (!cand.nat) cand.nat = MG.staffCountryName(cand.natId);
      });
      data.staffNatV296 = true;
      if (renamed296 && MG.addNews) MG.addNews(data, {
        cat: 'klub', kind: 'info', importance: 'penting',
        title: 'Staff disesuaikan negara klub (V2.9.6)',
        body: renamed296 + ' staff/kandidat lama yang namanya tidak sesuai ' +
          'negara asal diganti nama dari negara yang benar. Rating, gaji, ' +
          'dan peran tidak berubah. Marketplace staff kini campuran ' +
          'kewarganegaraan dengan bendera asal.'
      });
    }
    // V2.9.7 sponsor berkartu: kontrak aktif save lama tidak disentuh,
    // hanya berita sekali + penanda refresh penawaran berkala.
    if (!data.sponsorV297) {
      data.sponsorV297 = true;
      if (MG.addNews) MG.addNews(data, {
        cat: 'klub', kind: 'info', importance: 'penting',
        title: 'Sponsor berkartu & penawaran berkala (V2.9.7)',
        body: 'Slot komersial kini kartu berbatas jelas dengan button ' +
          'Perpanjang, Nego, Ganti, dan Lihat Penawaran. Katalog sponsor ' +
          'diperbanyak jadi 313 brand parodi, penawaran masuk diperbarui ' +
          'tiap 6 pekan mengikuti reputasi klub. Kontrak aktifmu tidak berubah.'
      });
    }
    // V2.9.8: jelajah kompetisi semua negara. Save lama musim berjalan:
    // klasemen/cup latar diisi sampai progres pekan saat ini secara
    // wajar (simulasi latar deterministik), tanpa mengubah karier user.
    if (MG.ensureWorldComp) {
      MG.ensureWorldComp(data);
      if (MG.advanceWorldComp) MG.advanceWorldComp(data, null);
      if (!data.worldCompV298) {
        data.worldCompV298 = true;
        if (MG.addNews) MG.addNews(data, {
          cat: 'dunia', kind: 'info', importance: 'penting',
          title: 'Klasemen & cup semua negara (V2.9.8)',
          body: 'Menu Kompetisi kini punya Jelajah Negara: klasemen liga ' +
            'tiap divisi, piala domestik, piala liga, dan super cup semua ' +
            'negara katalog bergerak sebagai simulasi latar. Bracket ' +
            'knockout kontinental juga bisa dilihat per babak (16 besar ' +
            'sampai final) sebelum dan sesudah fase grup selesai.'
        });
      }
    }
    // V2.9.9: tutorial/pencarian global/autosave/sim cepat. Save lama
    // dianggap sudah paham (tutorial tidak memaksa muncul), tetapi tetap
    // bisa dibuka lagi dari menu Lainnya/Beranda.
    if (!data.tutorial) data.tutorial = { seen: true, step: 0, skipped: false };
    if (!data.uxV299) {
      data.uxV299 = true;
      if (MG.addNews) MG.addNews(data, {
        cat: 'klub', kind: 'info', importance: 'penting',
        title: 'Tutorial, pencarian global & sim cepat (V2.9.9)',
        body: 'Ada tutorial 1 menit di menu Lainnya, pencarian global ' +
          'pemain/klub/negara/kompetisi di topbar, indikator autosave ' +
          'dengan waktu simpan, dan button Sim 1 Pekan / Sim 4 Pekan ' +
          'di Beranda. Sim cepat berhenti sendiri bila ada keputusan penting.'
      });
    }
    // V2.9.4: semua kompetisi kontinental; save lama di-seed musim berjalan.
    if (MG.migrateContinentalSave) MG.migrateContinentalSave(data);
    if (MG.ensureBoardTargets && data.board && !data.board.targets) {
      MG.ensureBoardTargets(data);
      if (MG.addNews) MG.addNews(data, {
        cat: 'dewan', kind: 'info', importance: 'penting',
        title: 'Target dewan per kompetisi (V2.9.5)',
        body: 'Target musim ini dilengkapi per kompetisi dan musim depan ' +
          'bergerak dinamis mengikuti capaian, kekuatan, dan dana klub: ' +
          MG.boardTargetsText(data) + '. Skema Tim A/B/C per kompetisi ' +
          'bisa diatur di menu Taktik (default Tim A liga/kontinental, ' +
          'Tim B piala).'
      });
    }
    // V2.9.10: lemari trofi di Karier (Penghargaan digabung), ikon
    // kondisi konsisten, berita rutin jadi ringkasan mingguan, pilihan
    // berefek nol dihapus. Arsip berita lama TIDAK dihapus/digabung
    // paksa; ringkasan hanya berlaku untuk kabar rutin baru. Fokus
    // staff/latihan 'seimbang' lama dipindah ke fokus berefek.
    if (MG.trainingFocusOf) data.trainingFocus = MG.trainingFocusOf(data);
    data.staffFocus = data.staffFocus || {};
    if (MG.STAFF_ROLES && MG.staffFocusOf) MG.STAFF_ROLES.forEach(function (role) {
      data.staffFocus[role.key] = MG.staffFocusOf(data, role.key);
    });
    if (!data.uxV2910) {
      data.uxV2910 = true;
      if (MG.addNews) MG.addNews(data, {
        cat: 'klub', kind: 'info', importance: 'penting',
        title: 'Lemari trofi & ringkasan mingguan (V2.9.10)',
        body: 'Menu Penghargaan digabung ke Karier: ada lemari trofi ' +
          'per kompetisi/musim, runner-up, penghargaan individu, ' +
          'riwayat klub/timnas, dan statistik karier. Ikon kondisi ' +
          'pemain kini konsisten di semua daftar. Berita rutin ' +
          'diterbitkan sebagai satu ringkasan mingguan; berita penting ' +
          'tetap langsung. Arsip berita lamamu tidak dihapus.',
        action: { screen: 'karier', label: 'Lihat Lemari Trofi' }
      });
    }
    // V2.9.11: sponsor popup, chip keterangan pemain, ranking liga
    // dunia + FIFA, halaman Target Dewan. Ranking di-seed dari poin/
    // koefisien save lama (progres timnas user tidak hilang), kontrak
    // sponsor aktif tidak disentuh.
    if (MG.ensureFifaRanking) MG.ensureFifaRanking(data);
    if (MG.ensureLeagueRanking) MG.ensureLeagueRanking(data);
    if (!data.uxV2911) {
      data.uxV2911 = true;
      if (MG.addNews) MG.addNews(data, {
        cat: 'klub', kind: 'info', importance: 'penting',
        title: 'Sponsor popup, ranking dunia & Target Dewan (V2.9.11)',
        body: 'Lihat Penawaran/Ganti sponsor kini membuka popup daftar ' +
          'tawaran langsung di depanmu. Keterangan pemain tampil sebagai ' +
          'chip rapi, badge bintang/wonderkid ikon saja, preview ' +
          'klasemen liga lain bisa diklik ke tabel penuh. Menu ' +
          'Kompetisi punya Ranking Liga Dunia dan Ranking Timnas FIFA ' +
          'yang poinnya bergerak, dan Target Dewan punya halaman ' +
          'sendiri. Kontrak sponsor dan progresmu tidak berubah.',
        action: { screen: 'dewan', label: 'Buka Target Dewan' }
      });
    }
    // V2.9.12: bahasa Inggris opsional. Save lama mewarisi bahasa
    // global perangkat; pilihan kemudian tersimpan per save.
    if (!data.language) data.language = MG.language === 'en' ? 'en' : 'id';
    if (data.language !== 'en') data.language = 'id';
    if (!data.uxV2912) {
      data.uxV2912 = true;
      if (MG.addNews) MG.addNews(data, {
        cat: 'klub', kind: 'info', importance: 'penting',
        title: 'Bahasa Inggris opsional (V2.9.12)',
        body: 'Bahasa game kini bisa diganti Indonesia/English di ' +
          'Pengaturan dan layar awal. Pilihan tersimpan per save dan ' +
          'di perangkat. Nama klub, pemain, dan kompetisi resmi ' +
          'tetap apa adanya; progres kariermu tidak berubah.',
        action: { screen: 'pengaturan', label: 'Buka Pengaturan' }
      });
    }
    // V2.9.12.1: nomor punggung skuad unik dan bisa diedit user.
    if (MG.ensureSquadNumbers) MG.ensureSquadNumbers(data);
    data.uxV29121 = true;
    // V3.0 identitas pelatih: save lama dapat avatar/kewarganegaraan/
    // lisensi default dari nama+klub, bisa diatur tanpa reset.
    if (MG.ensureManager) MG.ensureManager(data);
    if (MG.ensureManagerIdentity) MG.ensureManagerIdentity(data);
    if (MG.ensurePersonalFinance) MG.ensurePersonalFinance(data);
    data.identityV30 = true;
    if (MG.crud && MG.crud.applyClubOverrides) MG.crud.applyClubOverrides(data);
    // V3.2: riwayat snapshot pemain + penanda hadiah idempoten +
    // not-for-sale inti deterministik. Save lama tidak direset.
    if (!data.prizePaid || typeof data.prizePaid !== 'object')
      data.prizePaid = {};
    Object.keys(data.clubs || {}).forEach(function (clubId) {
      ((data.clubs[clubId] || {}).squad || []).forEach(function (pl) {
        if (MG.ensurePlayerHistory)
          MG.ensurePlayerHistory(data, pl, 'migrasi');
        else if (!Array.isArray(pl.history)) pl.history = [];
      });
      if (MG.ensureNotForSale) MG.ensureNotForSale(data, clubId);
    });
    (data.freeAgents || []).forEach(function (pl) {
      if (MG.ensurePlayerHistory) MG.ensurePlayerHistory(data, pl, 'migrasi');
    });
    if (data.academy) ['u19', 'u23'].forEach(function (level) {
      (data.academy[level] || []).forEach(function (pl) {
        if (MG.ensurePlayerHistory) MG.ensurePlayerHistory(data, pl, 'migrasi');
      });
    });
    if (MG.squadRuleStatus) {
      var ruleStatus = MG.squadRuleStatus(data, data.userClubId);
      data.squadRuleWarnings = ruleStatus.warnings.concat(ruleStatus.violations);
    }
    data.backendV32 = true;
    // V3.8: pulihkan pinjaman kedaluwarsa save lama + pengumuman sekali
    // save lama; progres, dana, dan arsip berita tidak disentuh.
    // Pinjaman yang musimnya sudah lewat tapi masih nyangkut di klub
    // peminjam (save lama) dikembalikan ke klub asal sekarang.
    Object.keys(data.clubs || {}).forEach(function (borrowerId) {
      var borrower = data.clubs[borrowerId];
      (borrower.squad || []).slice().forEach(function (pl) {
        if (!pl.loanFrom || pl.loanFrom === borrowerId) return;
        if (pl.loanSeason == null || pl.loanSeason >= (data.season || 2026)) return;
        borrower.squad = borrower.squad.filter(function (x) { return x.id !== pl.id; });
        var originId = pl.loanFrom;
        pl.loanFrom = null; pl.loanOption = 0;
        if (data.clubs[originId]) data.clubs[originId].squad.push(pl);
        else (data.freeAgents = data.freeAgents || []).push(pl);
      });
    });
    if (!data.uxV311) {
      data.uxV311 = true;
      if (MG.addNews) MG.addNews(data, {
        cat: 'klub', kind: 'info', importance: 'penting',
        title: 'Info tidak dobel lagi (V3.11)',
        body: 'Angka ringkasan Staff, Fasilitas, Akademi, Keuangan, ' +
          'dan Target Dewan kini satu baris saja. Berita satu judul ' +
          'dengan hitungan belum dibaca sekali, dan berita terbaru ' +
          'selalu di urutan pertama. Kompetisi punya tab Klasemen, ' +
          'Piala, dan Statistik. Skuat dua baris per pemain, label ' +
          'kondisi hanya bila bermasalah. Karier menaruh kontrak dan ' +
          'tawaran di atas, kartu pelatih dan avatar jadi lipatan. ' +
          'Pengaturan menaruh Save di atas; tombol ID/EN dan status ' +
          'save pindah dari header ke Pengaturan agar nama klub utuh. ' +
          'Editor memakai input angka dengan tombol kurang/tambah. ' +
          'Progres kariermu tidak berubah.',
        action: { screen: 'berita', label: 'Lihat Berita' }
      });
    }
    if (!data.uxV310) {
      data.uxV310 = true;
      if (MG.addNews) MG.addNews(data, {
        cat: 'klub', kind: 'info', importance: 'penting',
        title: 'Fatal lanjutan diperbaiki (V3.10)',
        body: 'Pindah klub di akhir musim tidak lagi mengulang musim: ' +
          'riwayat, umur, dan kontrak maju normal. Mentalitas dan ' +
          'substitusi live kini benar-benar memengaruhi sisa laga, ' +
          'pindah menu saat live ada tombol Balik Nonton Live dan pekan ' +
          'belum maju sebelum laga selesai. Juara Libertadores/' +
          'Sudamericana tidak dobel, Sim 4 Pekan bisa mengabaikan ' +
          'tawaran transfer sementara, file/logo hilang tidak lagi 404, ' +
          'batas Editor sama dengan lantai Skuat, slot karier baru ' +
          'memilih slot kosong, dan label MD menjadi Pekan. ' +
          'Progres kariermu tidak berubah.',
        action: { screen: 'berita', label: 'Lihat Berita' }
      });
    }
    if (!data.uxV39) {
      data.uxV39 = true;
      if (MG.rebalanceLiga4Groups) MG.rebalanceLiga4Groups(data);
      if (MG.addNews) MG.addNews(data, {
        cat: 'klub', kind: 'info', importance: 'penting',
        title: 'Alur & keseimbangan diperbaiki (V3.9)',
        body: 'Saldo minus kini berakibat bertahap (peringatan, embargo ' +
          'transfer, ultimatum dewan, pemecatan bila krisis berkepanjangan; ' +
          'Sandbox bebas). Lisensi awal Normal maks B, A/Pro lewat ' +
          'kursus/prestasi. Grup Liga 4 tidak lagi menyusut, tingkat ' +
          'Sulit benar-benar sulit, dan nomor pekan mengikuti laga ' +
          'berikutnya. Progres kariermu tidak berubah.',
        action: { screen: 'berita', label: 'Lihat Berita' }
      });
    }
    if (!data.uxV38) {
      data.uxV38 = true;
      if (MG.addNews) MG.addNews(data, {
        cat: 'klub', kind: 'info', importance: 'penting',
        title: 'Perbaikan bug kritis: pinjaman, kiper & regenerasi AI (V3.8)',
        body: 'Pemain pinjaman kini kembali ke klub asal di akhir musim, ' +
          'skuad tidak bisa dilepas di bawah minimum (termasuk kiper), ' +
          'laga tidak jalan tanpa 11 pemain/kiper (akademi/bebas ' +
          'transfer darurat dipanggil), dan klub AI regenerasi youth ' +
          'tiap musim. Progres kariermu tidak berubah.',
        action: { screen: 'berita', label: 'Lihat Berita' }
      });
    }
    if (!data.uxV312) {
      data.uxV312 = true;
      if (MG.addNews) MG.addNews(data, {
        cat: 'klub', kind: 'info', importance: 'penting',
        title: 'Lapangan taktik & live rapi (V3.12)',
        body: 'Kartu pemain di lapangan taktik kini ramping dan tidak ' +
          'saling tumpuk di semua formasi, termasuk setelah ganti ' +
          'posisi slot; nama belakang tampil utuh tanpa patah di ' +
          'tengah kata (nama lengkap tetap di judul kartu). Cuaca dan ' +
          'rencana perjalanan jadi satu baris lipatan, lapangan ' +
          'langsung di bawahnya. Live match membuka tab Komentar ' +
          'dulu; momentum/statistik dan rating/heatmap di tab ' +
          'sebelahnya, pilihan tab awet selama laga. Tab Statistik ' +
          'Kompetisi kini menghitung liga Anda saja: top skor, top ' +
          'assist, dan rating tertinggi. Berita terbaru, termasuk ' +
          'ringkasan mingguan, selalu urutan pertama. Progres ' +
          'kariermu tidak berubah.',
        action: { screen: 'taktik', label: 'Lihat Taktik' }
      });
    }
    // V3.13 paling akhir migrasi agar seq pengumumannya paling baru
    // dan tampil pertama walau save lama melewatkan beberapa versi.
    if (!data.uxV313) {
      data.uxV313 = true;
      if (MG.addNews) MG.addNews(data, {
        cat: 'klub', kind: 'info', importance: 'penting',
        title: 'Cari Pemain satu halaman (V3.13)',
        body: 'Transfer, Scouting, dan Marketplace kini satu ' +
          'halaman Cari Pemain dengan tab Jelajah (negara, liga, ' +
          'klub, pemain), Prospek (filter muda dan tugaskan scout), ' +
          'Pasar (dijual, pinjaman, bebas transfer), Negosiasi ' +
          '(tawaran, klausul, minta dijual, riwayat), dan Shortlist. ' +
          'Bid, Pinjam, dan Shortlist tetap jalan dari tiap tab; ' +
          'tautan lama ke tiga menu itu mendarat di tab yang sesuai. ' +
          'Baris pemain tidak lagi penuh tanda tanya dan persen ' +
          'scout berulang: yang belum ter-scout disembunyikan sampai ' +
          'terungkap. Menu Lainnya kini tergrup Klub, Pemain, ' +
          'Kompetisi, Karier, dan Sistem tanpa tujuan dobel. Tab ' +
          'Statistik Rating Tertinggi awal musim memakai rating ' +
          'musim lalu atau OVR bila belum ada laga, tidak kosong. ' +
          'Progres kariermu tidak berubah.',
        action: { screen: 'caripemain', label: 'Buka Cari Pemain' }
      });
    }
    // V3.14 paling akhir migrasi agar seq pengumumannya paling baru.
    if (!data.uxV314) {
      data.uxV314 = true;
      if (MG.addNews) MG.addNews(data, {
        cat: 'klub', kind: 'info', importance: 'penting',
        title: 'Regression blueprint final (V3.14)',
        body: 'Semua halaman, modal, dan live match diaudit ulang ' +
          'di layar 320 sampai 1440px: tidak ada overflow atau ' +
          'teks tertutup, tombol sentuh minimal 44px, kontras ' +
          'terbaca, dan lapangan Taktik utuh di tablet. Save, ' +
          'export/import, dan mode offline ikut diuji. ' +
          'Progres kariermu tidak berubah.',
        action: { screen: 'beranda', label: 'Lihat Beranda' }
      });
    }
    return data;
  };

  // ---- V2.8.4: Jelajahi Negara > Klub > Pemain + Marketplace Pemain ----
  // Browse membaca katalog penuh (23 negara/36 liga/705 klub). Klub yang
  // belum aktif di save TIDAK langsung diinstansiasi saat skuadnya dilihat:
  // skuad pratinjau dibuat deterministik (seed karier + klub + musim) dan
  // hanya disimpan di memori, jadi save tidak menggelembung hanya karena
  // user membuka-buka klub. Klub baru masuk save saat user benar-benar
  // Bid/Pinjam/Shortlist pemainnya (MG.instantiateBrowseClub), dan skuad
  // hasil instansiasi identik dengan pratinjau (RNG ber-seed yang sama),
  // hanya id pemainnya yang menjadi id save sungguhan.
  function browseHash(s) {
    var h = 2166136261;
    s = String(s || '');
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  MG.browseCountries = function (state) {
    var catalog = MG.catalogClubs ? MG.catalogClubs() : [];
    return (MG.COUNTRIES || []).map(function (c) {
      var leagues = MG.leaguesInCountry ? MG.leaguesInCountry(c.id) : [];
      return { id: c.id, name: c.name, region: c.region, flag: c.flag,
        leagueCount: leagues.length,
        clubCount: catalog.filter(function (x) { return x.country === c.id; }).length,
        isUserCountry: !!state && state.countryId === c.id };
    }).filter(function (c) { return c.clubCount > 0; });
  };
  MG.browseCountryClubs = function (state, countryId) {
    var leagues = (MG.leaguesInCountry ? MG.leaguesInCountry(countryId) : [])
      .slice().sort(function (a, b) { return a.tier - b.tier; });
    return leagues.map(function (league) {
      var clubs = (MG.clubsInLeague ? MG.clubsInLeague(league.id) : [])
        .slice().sort(function (a, b) { return b.strength - a.strength; })
        .map(function (c) {
          return { club: c, leagueId: league.id, countryId: countryId,
            instantiated: !!(state && state.clubs && state.clubs[c.id]),
            isUserClub: !!state && state.userClubId === c.id };
        });
      return { league: league, clubs: clubs };
    }).filter(function (g) { return g.clubs.length; });
  };
  function browseSeed(state, clubId) {
    return browseHash((state && state.seed || 1) + '|' + clubId + '|' + (state && state.season || 2026));
  }
  // Sebagian pemain klub lawan ditandai dijual secara deterministik (model
  // game: klub melepas pemain pelapis/muda), konsisten antara pratinjau
  // dan instansiasi. Bintang inti (rating jauh di atas kekuatan klub)
  // tidak pernah ditandai.
  function markBrowseListed(club, squad) {
    squad.forEach(function (p) {
      if (p.listed || p.transferRequest) return;
      var h = browseHash(club.id + '|' + p.name) % 100;
      if (p.rating <= club.strength + 1 && h < 14) p.listed = true;
      else if (p.rating <= club.strength - 2 && h >= 96) { p.transferRequest = true; p.listed = true; }
    });
    return squad;
  }
  var previewCache = {};
  MG.previewClubSquad = function (state, clubId) {
    var cd = MG.clubData ? MG.clubData(clubId) : null;
    if (!cd) return null;
    var inst = state && state.clubs && state.clubs[clubId];
    if (inst) {
      return { club: cd, players: inst.squad.slice(), instantiated: true, preview: false,
        realData: inst.squad.some(function (p) { return p.real; }) };
    }
    var real = MG.realSquadFor ? MG.realSquadFor(cd) : null;
    // V2.9.3.1: klub skuad-asli-parsial (bintang MLS <12 tuple) juga
    // membedakan kunci cache. Tanpa ini pratinjau generated yang dibuat
    // sebelum data liga termuat dipakai terus dan bintangnya (mis. Son
    // di LAFC) tidak pernah muncul di sesi itu.
    var partial = !real && MG.partialRealSquadFor ? MG.partialRealSquadFor(cd) : null;
    var key = browseSeed(state, clubId) + '|' + clubId + '|' +
      (real ? 'real' : partial ? 'partial' : 'gen');
    if (!previewCache[key]) {
      if (Object.keys(previewCache).length > 40) previewCache = {};
      var rng = new MG.RNG(browseSeed(state, clubId));
      var n = 0;
      var squad = MG.makeSquad(rng, cd, function () { return 'pv' + (++n); });
      squad.forEach(function (p) { if (p.scouted == null) p.scouted = 30; });
      markBrowseListed(cd, squad);
      previewCache[key] = squad;
    }
    return { club: cd, players: previewCache[key].slice(), instantiated: false, preview: true,
      realData: !!real, partialData: !!partial };
  };
  // Instansiasi tertunda: dipanggil hanya saat aksi nyata (Bid/Pinjam/
  // Shortlist). Skuad identik pratinjau karena seed RNG sama.
  MG.instantiateBrowseClub = function (state, clubId) {
    if (state.clubs[clubId]) return state.clubs[clubId];
    var rng = new MG.RNG(browseSeed(state, clubId));
    var club = MG.ensureClubInstantiated(state, rng, clubId);
    if (club) markBrowseListed(MG.clubData(clubId), club.squad);
    return club;
  };
  // Selesaikan target aksi browse: instansiasi klub bila perlu, lalu cari
  // pemainnya (id pratinjau berbeda dari id save, jadi cocokkan nama).
  MG.resolveBrowsePlayer = function (state, clubId, playerId, playerName) {
    if (clubId === 'free') {
      var fa = (state.freeAgents || []).find(function (p) { return p.id === playerId; });
      return fa ? { player: fa, clubId: 'free' } : null;
    }
    var club = MG.instantiateBrowseClub(state, clubId);
    if (!club) return null;
    var p = club.squad.find(function (x) { return x.id === playerId; }) ||
      (playerName ? club.squad.find(function (x) { return x.name === playerName; }) : null);
    return p ? { player: p, clubId: clubId } : null;
  };
  MG.addToShortlist = function (state, clubId, player, source) {
    MG.initWorld(state);
    if (!player || clubId === state.userClubId)
      return { ok: false, msg: 'Pemain klub sendiri tidak masuk shortlist.' };
    var exists = state.shortlist.some(function (x) {
      return x.clubId === clubId && (x.playerId === player.id || x.name === player.name);
    });
    if (exists) return { ok: false, msg: player.name + ' sudah ada di shortlist.' };
    var cd = clubId === 'free' ? null : MG.clubData(clubId);
    state.shortlist.unshift({ playerId: player.id, name: player.name, pos: player.pos,
      age: player.age, rating: player.rating, potential: player.potential,
      clubId: clubId, clubName: cd ? cd.name : 'Bebas Transfer', real: !!player.real,
      source: source || 'Jelajahi Negara', season: state.season });
    state.shortlist = state.shortlist.slice(0, 40);
    return { ok: true, msg: player.name + ' masuk shortlist scout.' };
  };
  // Status marketplace pemain. "Pinjaman" = klub lazim melepas pinjaman:
  // pemain muda (≤23) atau yang masuk daftar jual, dan tidak sedang
  // dipinjam dari klub lain.
  MG.loanAvailable = function (p) {
    return !!p && !p.loanFrom && (p.age <= 23 || !!p.listed);
  };
  MG.playerMarketStatus = function (p, clubId) {
    if (clubId === 'free') return 'bebas';
    if (p.transferRequest) return 'minta-dijual';
    if (p.listed) return 'dijual';
    if (p.contract <= 1) return 'kontrak';
    if (MG.loanAvailable(p)) return 'pinjaman';
    return 'tersedia';
  };
  // Klub AI yang aktif di save juga melepas sebagian pemain pelapisnya ke
  // daftar jual (deterministik per klub+pemain, sekali per musim, maks
  // ±4 per klub) supaya filter "Dijual" marketplace hidup sejak awal.
  MG.ensureMarketListings = function (state) {
    if (!state || state.marketListingsSeason === state.season) return false;
    Object.keys(state.clubs || {}).forEach(function (clubId) {
      if (clubId === state.userClubId) return;
      var cd = MG.clubData ? MG.clubData(clubId) : null;
      var squad = (state.clubs[clubId] || {}).squad || [];
      if (!cd || squad.filter(function (p) { return p.listed; }).length >= 4) return;
      markBrowseListed(cd, squad);
    });
    state.marketListingsSeason = state.season;
    return true;
  };
  // Marketplace Pemain: pool = pemain klub yang sudah aktif di save
  // (liga/piramida/ASEAN/kontinental/klub yang pernah diinstansiasi lewat
  // Jelajahi Negara) + bebas transfer. Klub katalog yang belum aktif
  // tidak digenerate massal (705 klub) — buka lewat Jelajahi Negara.
  // Pemain klub sendiri tidak pernah jadi target.
  // V2.9.3 pencarian katalog dunia: nama pemain dicari di SELURUH
  // database (skuad asli semua liga yang datanya sudah dimuat), bukan
  // hanya klub aktif di save. Inilah kenapa Cristiano Ronaldo (Al Nassr)
  // dan Lionel Messi (Inter Miami) sekarang ketemu lewat pencarian
  // Marketplace/Scouting dari karier mana pun. Klub hasil pencarian
  // hanya pratinjau memori; masuk save saat Bid/Pinjam/Shortlist.
  function normName(s) {
    return String(s || '').toLowerCase().normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }
  MG.catalogSearchItems = function (state, q) {
    var needle = normName(q).trim();
    if (needle.length < 3) return [];
    var clubIds = {};
    Object.keys(MG.REAL_SQUADS || {}).forEach(function (clubId) {
      var hit = (MG.REAL_SQUADS[clubId] || []).some(function (rp) {
        return normName(rp.name).indexOf(needle) >= 0;
      });
      if (hit) clubIds[clubId] = true;
    });
    Object.keys(MG.REAL_SQUADS_BY_LEAGUE || {}).forEach(function (leagueId) {
      var byClub = MG.REAL_SQUADS_BY_LEAGUE[leagueId] || {};
      Object.keys(byClub).forEach(function (clubId) {
        var hit = (byClub[clubId] || []).some(function (t) {
          return normName(t[0]).indexOf(needle) >= 0;
        });
        if (hit) clubIds[clubId] = true;
      });
    });
    var items = [];
    Object.keys(clubIds).slice(0, 16).forEach(function (clubId) {
      if (clubId === state.userClubId) return;
      if (state.clubs && state.clubs[clubId]) return; // sudah di pool aktif
      var cd = MG.clubData ? MG.clubData(clubId) : null;
      if (!cd) return;
      var info = MG.previewClubSquad(state, clubId);
      if (!info) return;
      info.players.forEach(function (p) {
        if (normName(p.name).indexOf(needle) < 0) return;
        items.push({ player: p, clubId: clubId, clubName: cd.name,
          countryId: cd.country, leagueId: cd.leagueId,
          status: MG.playerMarketStatus(p, clubId), catalog: true,
          growth: p.potential - p.rating });
      });
    });
    return items;
  };
  MG.MARKET_PAGE_SIZE = 10;
  MG.marketplacePlayers = function (state, filters) {
    var f = filters || {};
    var q = String(f.q || '').trim().toLowerCase();
    var items = [];
    Object.keys(state.clubs || {}).forEach(function (clubId) {
      if (clubId === state.userClubId) return;
      var cd = MG.clubData ? MG.clubData(clubId) : null;
      ((state.clubs[clubId] || {}).squad || []).forEach(function (p) {
        items.push({ player: p, clubId: clubId, clubName: cd ? cd.name : clubId,
          countryId: cd ? cd.country : null, leagueId: cd ? cd.leagueId : null,
          status: MG.playerMarketStatus(p, clubId) });
      });
    });
    (state.freeAgents || []).forEach(function (p) {
      items.push({ player: p, clubId: 'free', clubName: 'Bebas Transfer',
        countryId: null, leagueId: null, status: 'bebas' });
    });
    var poolSize = items.length;
    if (q.length >= 3 && MG.catalogSearchItems) {
      var seenKey = {};
      items.forEach(function (x) { seenKey[x.clubId + '|' + x.player.name] = true; });
      MG.catalogSearchItems(state, q).forEach(function (x) {
        if (!seenKey[x.clubId + '|' + x.player.name]) items.push(x);
      });
    }
    items = items.filter(function (x) {
      var p = x.player;
      if (q && normName(p.name + ' ' + x.clubName).indexOf(normName(q)) < 0) return false;
      if (f.pos && f.pos !== 'semua' && p.pos !== f.pos) return false;
      if (f.ageMin && p.age < Number(f.ageMin)) return false;
      if (f.ageMax && p.age > Number(f.ageMax)) return false;
      if (f.minRating && p.rating < Number(f.minRating)) return false;
      if (f.minPotential && p.potential < Number(f.minPotential)) return false;
      if (f.maxValue && p.value > Number(f.maxValue)) return false;
      if (f.countryId && f.countryId !== 'semua' && x.countryId !== f.countryId) return false;
      if (f.leagueId && f.leagueId !== 'semua' && x.leagueId !== f.leagueId) return false;
      if (f.status && f.status !== 'semua') {
        if (f.status === 'dijual' && !(p.listed || p.transferRequest)) return false;
        else if (f.status === 'pinjaman' && !(x.clubId !== 'free' && MG.loanAvailable(p))) return false;
        else if (f.status === 'bebas' && x.clubId !== 'free') return false;
        else if (f.status === 'kontrak' && !(x.clubId !== 'free' && p.contract <= 1)) return false;
      }
      return true;
    });
    var sorters = {
      rating: function (a, b) { return b.player.rating - a.player.rating; },
      potensi: function (a, b) { return b.player.potential - a.player.potential || b.player.rating - a.player.rating; },
      muda: function (a, b) { return a.player.age - b.player.age || b.player.potential - a.player.potential; },
      murah: function (a, b) { return a.player.value - b.player.value; },
      mahal: function (a, b) { return b.player.value - a.player.value; }
    };
    items.sort(sorters[f.sort] || sorters.rating);
    var pageSize = Math.max(1, Number(f.pageSize) || MG.MARKET_PAGE_SIZE);
    var pages = Math.max(1, Math.ceil(items.length / pageSize));
    var page = clamp(Math.round(Number(f.page) || 1), 1, pages);
    return { total: items.length, poolSize: poolSize, page: page, pages: pages,
      pageSize: pageSize, items: items.slice((page - 1) * pageSize, page * pageSize) };
  };

  // ---- V2.9.1: Scouting halaman sendiri, fokus pemain muda ----
  // Pool sama dengan marketplace (klub aktif di save + bebas transfer),
  // TIDAK mass-generate 705 klub katalog ke save. Default umur maks 23,
  // terurut potensi; filter posisi/negara/wilayah/liga/klub/potensi.
  MG.youthProspects = function (state, filters) {
    var f = filters || {};
    var q = String(f.q || '').trim().toLowerCase();
    var ageMax = f.ageMax === '' || f.ageMax == null ? 23 : Number(f.ageMax);
    var regionCountries = f.region && f.region !== 'semua' && MG.SCOUT_REGIONS[f.region]
      ? MG.SCOUT_REGIONS[f.region].countries : null;
    var items = [];
    Object.keys(state.clubs || {}).forEach(function (clubId) {
      if (clubId === state.userClubId) return;
      var cd = MG.clubData ? MG.clubData(clubId) : null;
      ((state.clubs[clubId] || {}).squad || []).forEach(function (p) {
        items.push({ player: p, clubId: clubId, clubName: cd ? cd.name : clubId,
          countryId: cd ? cd.country : null, leagueId: cd ? cd.leagueId : null,
          growth: p.potential - p.rating });
      });
    });
    (state.freeAgents || []).forEach(function (p) {
      items.push({ player: p, clubId: 'free', clubName: 'Bebas Transfer',
        countryId: null, leagueId: null, growth: p.potential - p.rating });
    });
    var poolSize = items.length;
    if (q.length >= 3 && MG.catalogSearchItems) {
      var seenKey2 = {};
      items.forEach(function (x) { seenKey2[x.clubId + '|' + x.player.name] = true; });
      MG.catalogSearchItems(state, q).forEach(function (x) {
        if (!seenKey2[x.clubId + '|' + x.player.name]) items.push(x);
      });
    }
    items = items.filter(function (x) {
      var p = x.player;
      // Pencarian nama eksplisit mengabaikan batas umur muda, supaya
      // bintang senior (Ronaldo/Messi) tetap ketemu dari halaman ini.
      if (q.length < 3 && p.age > ageMax) return false;
      if (q && normName(p.name + ' ' + x.clubName).indexOf(normName(q)) < 0) return false;
      if (f.pos && f.pos !== 'semua' && p.pos !== f.pos) return false;
      if (f.minPotential && p.potential < Number(f.minPotential)) return false;
      if (f.countryId && f.countryId !== 'semua' && x.countryId !== f.countryId) return false;
      if (regionCountries && regionCountries.indexOf(x.countryId) < 0) return false;
      if (f.leagueId && f.leagueId !== 'semua' && x.leagueId !== f.leagueId) return false;
      if (f.clubId && f.clubId !== 'semua' && x.clubId !== f.clubId) return false;
      return true;
    });
    var sorters = {
      potensi: function (a, b) { return b.player.potential - a.player.potential || a.player.age - b.player.age; },
      pertumbuhan: function (a, b) { return b.growth - a.growth || b.player.potential - a.player.potential; },
      rating: function (a, b) { return b.player.rating - a.player.rating; },
      muda: function (a, b) { return a.player.age - b.player.age || b.player.potential - a.player.potential; }
    };
    items.sort(sorters[f.sort] || sorters.potensi);
    var pageSize = Math.max(1, Number(f.pageSize) || MG.MARKET_PAGE_SIZE);
    var pages = Math.max(1, Math.ceil(items.length / pageSize));
    var page = clamp(Math.round(Number(f.page) || 1), 1, pages);
    return { total: items.length, poolSize: poolSize, page: page, pages: pages,
      pageSize: pageSize, items: items.slice((page - 1) * pageSize, page * pageSize) };
  };

  // ---- V2.9.9: tutorial, pencarian global, sim cepat -------------------
  MG.TUTORIAL_STEPS = [
    { id: 'mode', icon: 'career', title: '1. Pilih mode & klub',
      body: 'Normal untuk karier seimbang, Story untuk drama dan target ' +
        'bertahap, Sandbox untuk bebas bereksperimen. Lalu pilih negara, ' +
        'liga, dan klub yang mau Anda latih.',
      actionLabel: 'Lihat Karier', screen: 'karier' },
    { id: 'lineup', icon: 'tactics', title: '2. Atur lineup',
      body: 'Di Taktik, klik atau swipe kartu pemain di pitch untuk ' +
        'mengganti pemain dan posisi slot. Skema Tim A/B/C bisa beda ' +
        'per kompetisi supaya stamina dan moral terjaga.',
      actionLabel: 'Buka Taktik', screen: 'taktik' },
    { id: 'pekan', icon: 'play', title: '3. Mainkan pekan',
      body: 'Tekan Main Laga untuk satu pekan, atau Sim 1/4 Pekan di ' +
        'Beranda untuk maju cepat. Sim cepat berhenti bila ada tawaran, ' +
        'undangan timnas, atau kontrak kritis yang perlu keputusan.',
      actionLabel: 'Ke Beranda', screen: 'beranda' },
    { id: 'transfer', icon: 'transfer', title: '4. Cari Pemain',
      body: 'Satu halaman Cari Pemain: tab Jelajah, Prospek, Pasar, ' +
        'Negosiasi, dan Shortlist. Bid membuka negosiasi; harga dan ' +
        'gaji bergerak mengikuti menit bermain dan statistik.',
      actionLabel: 'Buka Cari Pemain', screen: 'caripemain' },
    { id: 'klub', icon: 'wallet', title: '5. Jaga klub tetap sehat',
      body: 'Pantau target dewan, keuangan, sponsor, dan kontrak yang ' +
        'akan habis. Autosave berjalan otomatis; status dan waktu ' +
        'simpan terakhir tampil di topbar.',
      actionLabel: 'Cek Keuangan', screen: 'keuangan' }
  ];
  MG.ensureTutorial = function (state, fresh) {
    if (!state.tutorial || typeof state.tutorial !== 'object') {
      state.tutorial = { seen: !fresh, step: 0, skipped: false };
    }
    if (state.tutorial.step == null) state.tutorial.step = 0;
    return state.tutorial;
  };
  MG.tutorialShouldShow = function (state) {
    var t = MG.ensureTutorial(state, false);
    return !t.seen;
  };
  MG.completeTutorial = function (state, skipped) {
    var t = MG.ensureTutorial(state, false);
    t.seen = true; t.skipped = !!skipped;
    t.step = MG.TUTORIAL_STEPS.length - 1;
    return t;
  };

  function globalNorm(s) {
    return String(s || '').toLowerCase().normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  }
  function globalScore(name, needle) {
    var n = globalNorm(name);
    if (!n || !needle) return -1;
    if (n === needle) return 100;
    if (n.split(' ').indexOf(needle) >= 0) return 95;
    if (n.indexOf(needle) === 0) return 90;
    if (n.split(' ').some(function (w) { return w.indexOf(needle) === 0; })) return 80;
    if (n.indexOf(needle) >= 0) return 60;
    var words = needle.split(' ').filter(Boolean);
    return words.length > 1 && words.every(function (w) {
      return n.indexOf(w) >= 0;
    }) ? 50 : -1;
  }
  // Satu kotak untuk pemain, klub, negara, kompetisi. Pemain memakai
  // pool aktif + bebas transfer + katalog lazy-load yang sama dengan
  // Marketplace (MG.catalogSearchItems), jadi Messi/Ronaldo ketemu dari
  // karier mana pun setelah data liga dimuat UI. Klub/negara/kompetisi
  // membaca katalog penuh tanpa menginstansiasi apa pun ke save.
  MG.globalSearch = function (state, query, limitPerGroup) {
    var q = String(query || '').trim();
    var needle = globalNorm(q);
    var lim = Math.max(1, Math.min(12, Number(limitPerGroup) || 6));
    var out = { query: q, players: [], clubs: [], countries: [],
      competitions: [], total: 0 };
    if (needle.length < 2) return out;
    var playerSeen = {};
    function addPlayer(p, clubId, clubName, catalog) {
      if (!p || !p.name) return;
      var score = globalScore(p.name, needle);
      if (score < 0) return;
      var key = clubId + '|' + globalNorm(p.name);
      if (playerSeen[key]) return;
      playerSeen[key] = true;
      var cd = clubId === 'free' ? null : (MG.clubData ? MG.clubData(clubId) : null);
      out.players.push({ player: p, playerId: p.id, name: p.name,
        pos: p.pos, age: p.age, rating: p.rating, potential: p.potential,
        value: p.value, clubId: clubId, clubName: clubName,
        countryId: cd ? cd.country : null, leagueId: cd ? cd.leagueId : null,
        isOwn: clubId === state.userClubId, catalog: !!catalog,
        score: score + Math.min(9, Math.round((p.rating || 0) / 12)) });
    }
    Object.keys(state.clubs || {}).forEach(function (clubId) {
      var cd = MG.clubData ? MG.clubData(clubId) : null;
      ((state.clubs[clubId] || {}).squad || []).forEach(function (p) {
        addPlayer(p, clubId, cd ? cd.name : clubId, false);
      });
    });
    (state.freeAgents || []).forEach(function (p) {
      addPlayer(p, 'free', 'Bebas Transfer', false);
    });
    if (needle.length >= 3 && MG.catalogSearchItems) {
      MG.catalogSearchItems(state, q).forEach(function (x) {
        addPlayer(x.player, x.clubId, x.clubName, true);
      });
    }
    out.players.sort(function (a, b) {
      return b.score - a.score || b.rating - a.rating;
    });
    out.players = out.players.slice(0, lim);

    (MG.catalogClubs ? MG.catalogClubs() : []).forEach(function (c) {
      var score = Math.max(globalScore(c.name, needle),
        globalScore(c.city || '', needle) - 5);
      if (score < 0) return;
      var league = MG.leagueById ? MG.leagueById(c.leagueId) : null;
      var country = MG.countryById ? MG.countryById(c.country) : null;
      out.clubs.push({ clubId: c.id, name: c.name, city: c.city || '',
        countryId: c.country, countryName: country ? country.name : c.country,
        leagueId: c.leagueId, leagueName: league ? league.name : c.leagueId,
        strength: c.strength, isOwn: c.id === state.userClubId, score: score });
    });
    out.clubs.sort(function (a, b) {
      return b.score - a.score || b.strength - a.strength;
    });
    out.clubs = out.clubs.slice(0, lim);

    (MG.COUNTRIES || []).forEach(function (c) {
      var score = Math.max(globalScore(c.name, needle),
        globalScore(c.id, needle));
      if (score < 0) return;
      var leagues = MG.leaguesInCountry ? MG.leaguesInCountry(c.id) : [];
      out.countries.push({ countryId: c.id, name: c.name, region: c.region,
        leagueCount: leagues.length,
        clubCount: (MG.catalogClubs ? MG.catalogClubs() : [])
          .filter(function (x) { return x.country === c.id; }).length,
        score: score });
    });
    out.countries.sort(function (a, b) { return b.score - a.score; });
    out.countries = out.countries.slice(0, lim);

    var compSeen = {};
    function addComp(item) {
      var key = item.view + '|' + (item.countryId || '') + '|' +
        (item.compKey || '');
      if (compSeen[key] || item.score < 0) return;
      compSeen[key] = true;
      out.competitions.push(item);
    }
    (MG.COUNTRIES || []).forEach(function (c) {
      var comps = MG.worldCountryComps ? MG.worldCountryComps(state, c.id) : [];
      comps.forEach(function (comp) {
        var score = Math.max(globalScore(comp.name, needle),
          globalScore(comp.name + ' ' + c.name, needle) - 4);
        addComp({ name: comp.name, kind: comp.kind, countryId: c.id,
          countryName: c.name, compKey: comp.key, view: 'jelajah',
          score: score });
      });
    });
    Object.keys(MG.CONTINENTAL_NAMES || {}).forEach(function (key) {
      var def = MG.CONTINENTAL_DEFS ? MG.CONTINENTAL_DEFS[key] : null;
      var score = Math.max(globalScore(MG.CONTINENTAL_NAMES[key], needle),
        def ? globalScore(def.short, needle) : -1);
      addComp({ name: MG.CONTINENTAL_NAMES[key], kind: 'kontinental',
        countryId: null, countryName: 'Kontinental', compKey: key,
        view: 'comp:' + key, score: score });
    });
    addComp({ name: 'Piala Dunia FIFA', kind: 'timnas', countryId: null,
      countryName: 'Internasional', compKey: 'piala-dunia',
      view: 'piala-dunia', score: globalScore('Piala Dunia FIFA', needle) });
    out.competitions.sort(function (a, b) { return b.score - a.score; });
    out.competitions = out.competitions.slice(0, lim);
    out.total = out.players.length + out.clubs.length +
      out.countries.length + out.competitions.length;
    return out;
  };

  // Keputusan penting yang menghentikan sim cepat. Kontrak kritis =
  // pemain inti (rating >= rata-rata skuad / 10 teratas) kontrak <=1
  // yang belum diperpanjang musim ini; kontrak biasa tidak menghentikan.
  MG.fastSimBlockers = function (state) {
    var blockers = [];
    if (!state) return blockers;
    if (state.sacked) blockers.push({ type: 'sacked', screen: 'karier',
      label: 'Karier berakhir (dipecat)' });
    if (state.seasonOver) blockers.push({ type: 'season-over',
      screen: 'beranda', label: 'Musim selesai — mulai musim berikutnya' });
    var negs = MG.activeNegotiations ? MG.activeNegotiations(state) : [];
    if (negs.length) blockers.push({ type: 'negotiation',
      screen: 'caripemain:utama',
      label: negs.length + ' negosiasi/tawaran transfer menunggu (' +
        (negs[0].playerName || 'pemain') + ')' });
    else if (state.pendingOffer) blockers.push({ type: 'offer',
      screen: 'caripemain:utama',
      label: 'Tawaran masuk untuk ' + state.pendingOffer.playerName });
    var nat = state.national || {};
    if (nat.offers && nat.offers.length) blockers.push({
      type: 'national-offer', screen: 'timnas',
      label: 'Undangan melatih timnas: ' + nat.offers.map(function (o) {
        var t = MG.nationalTeam ? MG.nationalTeam(o.teamId) : null;
        return t ? t.name : o.teamId;
      }).join(', ') });
    if (state.jobOffers && state.jobOffers.length) blockers.push({
      type: 'job-offer', screen: 'karier',
      label: state.jobOffers.length + ' tawaran kerja menunggu (' +
        state.jobOffers[0].clubName + ')' });
    if (state.storyDrama && state.storyDrama.pending) blockers.push({
      type: 'story-drama', screen: 'beranda',
      label: 'Drama Story menunggu keputusan: ' +
        state.storyDrama.pending.title });
    var squad = ((state.clubs || {})[state.userClubId] || {}).squad || [];
    var topIds = squad.slice().sort(function (a, b) {
      return b.rating - a.rating;
    }).slice(0, 10).map(function (p) { return p.id; });
    var critical = squad.filter(function (p) {
      return p.contract <= 1 && topIds.indexOf(p.id) >= 0 &&
        p.contractRenewedSeason !== state.season;
    });
    if (critical.length) blockers.push({ type: 'contract',
      screen: 'skuat',
      label: 'Kontrak pemain inti akan habis: ' +
        critical.slice(0, 3).map(function (p) { return p.name; }).join(', ') });
    return blockers;
  };
  function fastSimNewsKey(n) {
    return [n.id, n.season, n.md, n.title, n.body || n.text].join('|');
  }
  // Sim 1/4 pekan memakai mesin matchday yang sama persis dengan Main
  // Laga (hasil, keuangan, dunia latar, kontinental semua jalan).
  // Berhenti SEBELUM pekan berikutnya bila keputusan penting muncul,
  // dan tidak pernah melewati akhir musim.
  MG.fastSim = function (state, weeks, opts) {
    opts = opts || {};
    var ignoreTransfer = !!opts.ignoreTransferOffers;
    var target = Math.max(1, Math.min(8, Math.round(Number(weeks) || 1)));
    var beforeBalance = state.balance || 0;
    var beforeNews = {};
    (state.news || []).forEach(function (n) { beforeNews[fastSimNewsKey(n)] = true; });
    var beforeInjured = {};
    (((state.clubs || {})[state.userClubId] || {}).squad || [])
      .forEach(function (p) { if (p.injury > 0) beforeInjured[p.id] = true; });
    var results = [];
    var stopped = null;
    for (var i = 0; i < target; i++) {
      var blockers = MG.fastSimBlockers(state);
      // Kontrak kritis yang sudah ada sebelum sim dimulai tidak boleh
      // membuat sim 1 pekan mustahil; ia menghentikan sim panjang
      // setelah pekan pertama, dan selalu dilaporkan di ringkasan.
      var hard = blockers.filter(function (b) {
        if (ignoreTransfer &&
            (b.type === 'negotiation' || b.type === 'offer')) return false;
        return !(b.type === 'contract' && i === 0);
      });
      if (hard.length) { stopped = hard[0]; break; }
      if (state.seasonOver || state.sacked) {
        stopped = blockers[0] || null; break;
      }
      var mdBefore = state.matchdayIndex;
      var label = state.fixtures[mdBefore]
        ? state.fixtures[mdBefore].label : '';
      var report = MG.playNextMatchday(state);
      if (state.matchdayIndex === mdBefore && !state.seasonOver) {
        stopped = { type: 'no-fixture', screen: 'jadwal',
          label: 'Tidak ada pekan tersisa untuk disimulasikan' };
        break;
      }
      if (report && report.res) {
        var r = report.res;
        var home = MG.clubData(r.homeId), away = MG.clubData(r.awayId);
        results.push({ label: report.label || label,
          homeId: r.homeId, awayId: r.awayId,
          homeName: home ? home.name : r.homeId,
          awayName: away ? away.name : r.awayId,
          homeGoals: r.homeGoals, awayGoals: r.awayGoals,
          penalties: r.penalties || null });
      } else {
        results.push({ label: label || 'Pekan tanpa laga Anda',
          bye: true });
      }
      var after = MG.fastSimBlockers(state).filter(function (b) {
        if (ignoreTransfer &&
            (b.type === 'negotiation' || b.type === 'offer')) return false;
        return b.type !== 'contract' || i + 1 < target;
      });
      if (after.length && i + 1 < target) { stopped = after[0]; break; }
      if (state.seasonOver) {
        stopped = { type: 'season-over', screen: 'beranda',
          label: 'Musim selesai — mulai musim berikutnya' };
        break;
      }
    }
    var newNews = (state.news || []).filter(function (n) {
      return !beforeNews[fastSimNewsKey(n)] &&
        (!MG.newsVisible || MG.newsVisible(n));
    });
    var digestItems = newNews.reduce(function (sum, n) {
      return sum + (n.cat === 'ringkasan' && n.digestItems
        ? n.digestItems.length : 0);
    }, 0);
    var important = newNews.filter(function (n) {
      return n.importance === 'penting' || n.kind === 'good' ||
        n.kind === 'warn' || n.cat === 'hasil' || n.cat === 'transfer' ||
        n.cat === 'timnas' || n.cat === 'dewan';
    }).slice(0, 6).map(function (n) {
      return { title: n.title || String(n.body || n.text || '').slice(0, 90),
        body: n.body || n.text || '', cat: n.cat, kind: n.kind };
    });
    var squadNow = ((state.clubs || {})[state.userClubId] || {}).squad || [];
    var injuries = squadNow.filter(function (p) {
      return p.injury > 0 && !beforeInjured[p.id];
    }).map(function (p) {
      return { name: p.name, pos: p.pos, weeks: p.injury };
    });
    return { requested: target, played: results.length, results: results,
      stopped: stopped, blockers: MG.fastSimBlockers(state),
      news: important, newsCount: newNews.length, digestItems: digestItems, injuries: injuries,
      balanceBefore: beforeBalance, balanceAfter: state.balance || 0,
      balanceDelta: (state.balance || 0) - beforeBalance,
      matchdayIndex: state.matchdayIndex, seasonOver: !!state.seasonOver,
      ignoredTransferOffers: ignoreTransfer,
      pendingTransfer: MG.fastSimBlockers(state).filter(function (b) {
        return b.type === 'negotiation' || b.type === 'offer';
      }) };
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = MG;
})(typeof window !== 'undefined' ? window : globalThis);
