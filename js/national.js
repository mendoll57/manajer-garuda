// national.js — Timnas Indonesia playable (V2.5.3, Fase E).
//
// Peran pelatih timnas berjalan BERDAMPINGAN dengan karier klub:
// tawaran federasi berbasis rating manajer (atau dipilih saat karier
// baru), pemanggilan skuad 23-26 dari pool pemain Indonesia di database
// game (termasuk yang bermain di klub luar negeri bila terinstansiasi),
// FIFA matchday terjadwal di sela kalender klub, dan siklus kompetisi
// 4 musim yang nyata: Kualifikasi Piala Dunia AFC putaran 2 -> Piala
// Asia -> Piala AFF + Kualifikasi putaran 3 -> penentuan/playoff.
// Pertandingan memakai mesin live match yang sama (MG.simMatch +
// MG.pickXI); pemain lawan adalah skuad generated berlabel (nama
// kombinasi acak, bukan pemain asli di timnas yang salah).
//
// V2.6.2: Piala Dunia benar-benar dimainkan. Adaptasi berlabel: format
// 32 tim (8 grup isi 4, 2 besar ke 16 besar) dengan jatah konfederasi
// UEFA 13, CONMEBOL 6, CAF 5, AFC 5, CONCACAF 3 — bukan format 48 tim
// Piala Dunia 2026 asli, agar muat di jendela akhir musim game. Playoff
// penentuan kini melawan tim antarkonfederasi (bukan sesama Asia).
// Bila Indonesia tidak lolos / user tidak melatih Garuda, turnamen
// tetap berjalan sebagai dunia latar dan bisa dilihat di menu Timnas.
//
// Semua progres tersimpan di state.national dan termigrasi aman:
// save lama mendapat struktur timnas + jadwal musim berjalan, dan
// tawaran federasi bisa muncul di karier yang sedang berjalan.
(function (root) {
  'use strict';
  var MG = root.MG = root.MG || {};
  var clamp = MG.clamp || function (v, a, b) { return Math.max(a, Math.min(b, v)); };

  // Kekuatan/ranking awal timnas Asia (kalibrasi game, bukan data resmi).
  // strength skala rating tim; points ala poin FIFA sederhana.
  var TEAMS = [
    ['IDN', 'Indonesia', 74, 118, 1150, 'ASEAN'],
    ['JPN', 'Jepang', 84, 15, 1650, 'Asia Timur'],
    ['KOR', 'Korea Selatan', 82, 23, 1580, 'Asia Timur'],
    ['IRN', 'Iran', 81, 20, 1610, 'Asia Barat'],
    ['AUS', 'Australia', 80, 24, 1560, 'Asia Timur'],
    ['KSA', 'Arab Saudi', 78, 58, 1400, 'Asia Barat'],
    ['QAT', 'Qatar', 77, 56, 1410, 'Asia Barat'],
    ['UZB', 'Uzbekistan', 77, 57, 1405, 'Asia Tengah'],
    ['IRQ', 'Irak', 76, 62, 1370, 'Asia Barat'],
    ['UAE', 'Uni Emirat Arab', 75, 68, 1340, 'Asia Barat'],
    ['JOR', 'Yordania', 74, 64, 1360, 'Asia Barat'],
    ['OMA', 'Oman', 73, 76, 1300, 'Asia Barat'],
    ['CHN', 'Tiongkok', 73, 90, 1250, 'Asia Timur'],
    ['SYR', 'Suriah', 72, 92, 1240, 'Asia Barat'],
    ['BHR', 'Bahrain', 72, 84, 1280, 'Asia Barat'],
    ['VIE', 'Vietnam', 72, 99, 1210, 'ASEAN'],
    ['THA', 'Thailand', 71, 101, 1200, 'ASEAN'],
    ['PRK', 'Korea Utara', 70, 110, 1170, 'Asia Timur'],
    ['PLE', 'Palestina', 69, 100, 1195, 'Asia Barat'],
    ['MAS', 'Malaysia', 69, 131, 1110, 'ASEAN'],
    ['LBN', 'Lebanon', 68, 112, 1160, 'Asia Barat'],
    ['TJK', 'Tajikistan', 68, 106, 1185, 'Asia Tengah'],
    ['PHI', 'Filipina', 67, 146, 1060, 'ASEAN'],
    ['KGZ', 'Kirgizstan', 67, 103, 1190, 'Asia Tengah'],
    ['IND', 'India', 66, 124, 1130, 'Asia Selatan'],
    ['KUW', 'Kuwait', 66, 134, 1100, 'Asia Barat'],
    ['HKG', 'Hong Kong', 64, 147, 1055, 'Asia Timur'],
    ['TKM', 'Turkmenistan', 65, 141, 1075, 'Asia Tengah'],
    ['SIN', 'Singapura', 65, 160, 1010, 'ASEAN'],
    ['MYA', 'Myanmar', 63, 165, 990, 'ASEAN'],
    ['CAM', 'Kamboja', 62, 180, 940, 'ASEAN'],
    ['AFG', 'Afganistan', 60, 151, 1040, 'Asia Tengah'],
    ['LAO', 'Laos', 58, 186, 910, 'ASEAN'],
    ['YEM', 'Yaman', 58, 158, 1020, 'Asia Barat'],
    ['BAN', 'Bangladesh', 57, 184, 920, 'Asia Selatan'],
    ['MDV', 'Maladewa', 56, 164, 995, 'Asia Selatan'],
    ['BRN', 'Brunei', 55, 183, 925, 'ASEAN'],
    ['NPL', 'Nepal', 55, 175, 955, 'Asia Selatan'],
    ['SRI', 'Sri Lanka', 54, 200, 860, 'Asia Selatan'],
    ['TLS', 'Timor Leste', 52, 197, 875, 'ASEAN']
  ];

  // Timnas dunia untuk Piala Dunia (kalibrasi game, skuad generated
  // berlabel). [id, nama, strength, ranking, poin, konfederasi]
  var WORLD_TEAMS = [
    ['ESP', 'Spanyol', 88, 1, 1870, 'UEFA'], ['FRA', 'Prancis', 88, 2, 1850, 'UEFA'],
    ['ENG', 'Inggris', 87, 4, 1820, 'UEFA'], ['POR', 'Portugal', 86, 6, 1780, 'UEFA'],
    ['GER', 'Jerman', 86, 9, 1740, 'UEFA'], ['NED', 'Belanda', 85, 7, 1760, 'UEFA'],
    ['ITA', 'Italia', 85, 12, 1710, 'UEFA'], ['BEL', 'Belgia', 84, 8, 1750, 'UEFA'],
    ['CRO', 'Kroasia', 83, 11, 1720, 'UEFA'], ['DEN', 'Denmark', 82, 21, 1600, 'UEFA'],
    ['SUI', 'Swiss', 82, 17, 1640, 'UEFA'], ['NOR', 'Norwegia', 82, 29, 1530, 'UEFA'],
    ['AUT', 'Austria', 81, 24, 1560, 'UEFA'], ['TUR', 'Turki', 81, 25, 1550, 'UEFA'],
    ['POL', 'Polandia', 80, 33, 1510, 'UEFA'], ['UKR', 'Ukraina', 80, 28, 1540, 'UEFA'],
    ['SRB', 'Serbia', 79, 37, 1490, 'UEFA'], ['SWE', 'Swedia', 79, 40, 1480, 'UEFA'],
    ['WAL', 'Wales', 78, 32, 1520, 'UEFA'], ['SCO', 'Skotlandia', 78, 36, 1500, 'UEFA'],
    ['ARG', 'Argentina', 89, 3, 1840, 'CONMEBOL'], ['BRA', 'Brasil', 87, 5, 1800, 'CONMEBOL'],
    ['COL', 'Kolombia', 83, 13, 1690, 'CONMEBOL'], ['URU', 'Uruguay', 84, 14, 1670, 'CONMEBOL'],
    ['ECU', 'Ekuador', 80, 23, 1590, 'CONMEBOL'], ['PAR', 'Paraguay', 79, 39, 1490, 'CONMEBOL'],
    ['PER', 'Peru', 77, 42, 1460, 'CONMEBOL'], ['CHI', 'Chile', 77, 47, 1440, 'CONMEBOL'],
    ['VEN', 'Venezuela', 76, 50, 1420, 'CONMEBOL'], ['BOL', 'Bolivia', 72, 76, 1300, 'CONMEBOL'],
    ['MAR', 'Maroko', 84, 12, 1700, 'CAF'], ['SEN', 'Senegal', 82, 18, 1630, 'CAF'],
    ['NGA', 'Nigeria', 80, 44, 1460, 'CAF'], ['ALG', 'Aljazair', 80, 35, 1510, 'CAF'],
    ['CMR', 'Kamerun', 79, 52, 1410, 'CAF'], ['EGY', 'Mesir', 79, 34, 1510, 'CAF'],
    ['CIV', 'Pantai Gading', 79, 42, 1460, 'CAF'], ['GHA', 'Ghana', 78, 61, 1380, 'CAF'],
    ['TUN', 'Tunisia', 77, 47, 1440, 'CAF'], ['MLI', 'Mali', 77, 54, 1400, 'CAF'],
    ['RSA', 'Afrika Selatan', 76, 59, 1390, 'CAF'],
    ['MEX', 'Meksiko', 81, 15, 1660, 'CONCACAF'], ['USA', 'Amerika Serikat', 82, 16, 1650, 'CONCACAF'],
    ['CAN', 'Kanada', 80, 26, 1550, 'CONCACAF'], ['PAN', 'Panama', 76, 33, 1510, 'CONCACAF'],
    ['CRC', 'Kosta Rika', 75, 45, 1450, 'CONCACAF'], ['JAM', 'Jamaika', 73, 70, 1320, 'CONCACAF'],
    ['HON', 'Honduras', 72, 75, 1310, 'CONCACAF'],
    ['NZL', 'Selandia Baru', 72, 85, 1280, 'OFC']
  ];
  MG.NATIONAL_TEAMS = {};
  // V2.9.11.1: semua 211 anggota FIFA dari ranking resmi
  // 25 November 2026 (js/data-fifa.js). Kekuatan diturunkan dari
  // poin resmi; pool pemain non-katalog tetap terbatas berlabel.
  var ASEAN_CODES = { IDN:1, MAS:1, THA:1, VIE:1, SIN:1, PHI:1, MYA:1,
    CAM:1, LAO:1, BRN:1, TLS:1 };
  if (MG.FIFA_TEAMS_RAW && MG.FIFA_TEAMS_RAW.length) {
    MG.FIFA_TEAMS_RAW.forEach(function (row, i) {
      var p = row.split('|');
      var pts = Number(p[2]);
      MG.NATIONAL_TEAMS[p[0]] = { id: p[0], name: p[1], short: p[0],
        strength: clamp(Math.round(55 + (pts - 700) / 30), 48, 90),
        rank: i + 1, points: pts,
        region: ASEAN_CODES[p[0]] ? 'ASEAN' : p[3],
        confed: p[3], flagIso: p[4] };
    });
  } else {
    TEAMS.forEach(function (t) {
      MG.NATIONAL_TEAMS[t[0]] = { id: t[0], name: t[1], short: t[0], strength: t[2],
        rank: t[3], points: t[4], region: t[5], confed: 'AFC' };
    });
    WORLD_TEAMS.forEach(function (t) {
      MG.NATIONAL_TEAMS[t[0]] = { id: t[0], name: t[1], short: t[0], strength: t[2],
        rank: t[3], points: t[4], region: t[5], confed: t[5] };
    });
  }
  MG.WORLD_CUP_SLOTS = { UEFA: 13, CONMEBOL: 6, CAF: 5, AFC: 5, CONCACAF: 3 };
  MG.nationalTeam = function (id) { return MG.NATIONAL_TEAMS[id] || null; };
  MG.NATIONAL_COMP_LABEL = {
    wcq2: 'Kualifikasi Piala Dunia AFC — Putaran 2',
    wcq3: 'Kualifikasi Piala Dunia AFC — Putaran 3',
    asian: 'Piala Asia AFC',
    acq: 'Kualifikasi Piala Asia AFC',
    aff: 'Piala AFF (ASEAN Championship)',
    friendly: 'Uji Coba Internasional',
    worldcup: 'Piala Dunia FIFA',
    wcq: 'Kualifikasi Piala Dunia',
    continental: 'Piala Benua',
    contq: 'Kualifikasi Piala Benua'
  };
  // Jendela internasional per musim (matchday klub saat laga timnas
  // dimainkan). 8 jendela, tidak menggeser jadwal klub.
  MG.NATIONAL_WINDOWS = [3, 7, 11, 15, 19, 23, 27, 31];
  var SQUAD_MIN = 23, SQUAD_MAX = 26;

  function hashSeed(str) {
    var h = 2166136261;
    str = String(str || '');
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function nextId(state, prefix) {
    state.nextId = (state.nextId || 1) + 1;
    return (prefix || 'nat') + state.nextId;
  }
  function news(state, title, body, kind, importance) {
    if (!MG.addNews) return;
    MG.addNews(state, { cat: 'timnas', kind: kind || 'info', title: title, body: body,
      importance: importance || 'rutin', action: { screen: 'timnas', label: 'Buka Menu Timnas' } });
  }
  function managerRating(state) {
    if (MG.ensureManager) MG.ensureManager(state);
    return state.managerProfile ? state.managerProfile.rating : 55;
  }

  // ---- V2.9.6 timnas banyak negara -----------------------------------
  // state.national.teamId = tim yang dilatih/diikuti user (default IDN,
  // Garuda tetap). Seluruh mesin (fixture, grup, Piala Dunia, pool)
  // membaca teamId ini, bukan lagi hardcoded Indonesia.
  function myId(state) {
    return (state && state.national && state.national.teamId) || 'IDN';
  }
  function myTeam(state) {
    return MG.nationalTeam(myId(state)) || MG.nationalTeam('IDN');
  }
  MG.nationalTeamId = function (state) { return myId(state); };
  MG.nationalTeamName = function (state) { return myTeam(state).name; };
  var TEAM_COUNTRY = { IDN:'ID', MAS:'MY', THA:'TH', VIE:'VN', SIN:'SG', PHI:'PH',
    JPN:'JP', KOR:'KR', KSA:'SA', AUS:'AU', ENG:'EN', ESP:'ES', ITA:'IT', GER:'DE',
    FRA:'FR', NED:'NL', POR:'PT', BEL:'BE', BRA:'BR', ARG:'AR', URU:'UY', CHI:'CL',
    COL:'CO', USA:'US' };
  MG.nationalCountryId = function (teamId) { return TEAM_COUNTRY[teamId] || null; };
  // ---- V2.9.11 ranking timnas FIFA ----------------------------------
  // Poin semua timnas katalog tersimpan di state.fifaRanking dan
  // bergerak: hasil tim user (updateRanking, termasuk poin lawan) +
  // laga latar antar timnas lain di jendela internasional. Peringkat
  // dihitung dari poin, bukan label statis; gerakan vs snapshot
  // awal musim (prevRanks).
  MG.ensureFifaRanking = function (state) {
    if (!state || typeof state !== 'object') return null;
    if (!state.fifaRanking || typeof state.fifaRanking !== 'object')
      state.fifaRanking = { points: {}, prevRanks: {}, season: state.season,
        lastBgMd: null, bgMatches: 0 };
    var fr = state.fifaRanking;
    fr.points = fr.points || {};
    fr.prevRanks = fr.prevRanks || {};
    // V2.9.11.1 migrasi: poin di-reset sekali ke ranking resmi
    // 25 November 2026 (211 tim), sesudahnya bergerak rumus SUM.
    if (!fr.officialV29111 && MG.FIFA_TEAMS_RAW) {
      fr.points = {};
      fr.prevRanks = {};
      fr.officialV29111 = true;
      if (state.national && MG.NATIONAL_TEAMS[myId(state)])
        state.national.points = MG.NATIONAL_TEAMS[myId(state)].points;
    }
    Object.keys(MG.NATIONAL_TEAMS).forEach(function (id) {
      if (fr.points[id] == null) fr.points[id] = MG.NATIONAL_TEAMS[id].points;
    });
    // Poin tim yang diikuti/dilatih user adalah sumber kebenaran lama
    // (state.national.points) agar save lama tidak kehilangan progres.
    if (state.national && state.national.points != null)
      fr.points[myId(state)] = state.national.points;
    if (!Object.keys(fr.prevRanks).length) {
      MG.fifaWorldRanking(state).forEach(function (row) {
        fr.prevRanks[row.teamId] = row.rank;
      });
      fr.season = state.season;
    }
    // V2.9.11.2: header Timnas selalu dari tabel FIFA yang sama
    // (save lama 118/1150 -> data-fifa 116/1167 untuk Indonesia).
    if (state.national) {
      var mineRow = MG.fifaWorldRanking(state).find(function (row) {
        return row.teamId === myId(state);
      });
      if (mineRow) {
        state.national.ranking = mineRow.rank;
        state.national.points = mineRow.points;
        fr.points[myId(state)] = mineRow.points;
      }
    }
    return fr;
  };
  MG.fifaWorldRanking = function (state) {
    var fr = state && state.fifaRanking;
    var points = fr && fr.points ? fr.points : {};
    var rows = Object.keys(MG.NATIONAL_TEAMS).map(function (id) {
      var t = MG.NATIONAL_TEAMS[id];
      var pts = points[id] != null ? points[id] : t.points;
      if (state && state.national && id === myId(state) &&
          state.national.points != null) pts = state.national.points;
      return { teamId: id, name: t.name, confed: t.confed,
        region: t.region, strength: t.strength,
        countryId: TEAM_COUNTRY[id] || null, flagIso: t.flagIso || null,
        points: Math.round(pts * 10) / 10,
        isUserTeam: !!state && id === myId(state),
        isCatalogCountry: !!TEAM_COUNTRY[id] };
    }).sort(function (a, b) {
      return b.points - a.points || b.strength - a.strength ||
        a.teamId.localeCompare(b.teamId);
    });
    rows.forEach(function (row, i) {
      row.rank = i + 1;
      var prev = fr && fr.prevRanks ? fr.prevRanks[row.teamId] : null;
      row.prevRank = prev || null;
      row.movement = prev ? prev - row.rank : 0;
    });
    return rows;
  };
  // V2.9.11.1 rumus SUM resmi FIFA: P = Pbefore + I*(W-We),
  // We = 1/(10^(-dr/600)+1), dr = poin A - poin B sebelum laga.
  // W: menang 1, seri 0,5, kalah 0; menang adu penalti 0,75 dan
  // kalah adu penalti 0,5. Kalah knockout turnamen final tidak
  // mengurangi poin (proteksi resmi FIFA).
  MG.fifaSumDelta = function (pointsA, pointsB, w, importance, knockoutLoss) {
    var we = 1 / (Math.pow(10, -(pointsA - pointsB) / 600) + 1);
    var delta = importance * (w - we);
    if (knockoutLoss && delta < 0) return 0;
    return delta;
  };
  MG.FIFA_IMPORTANCE = { friendlyOut: 5, friendly: 10, nationsGroup: 15,
    nationsFinal: 25, qualifier: 25, continental: 35, continentalQF: 40,
    worldcup: 50, worldcupQF: 60 };
  function fifaImportance(comp, stage) {
    var I = MG.FIFA_IMPORTANCE;
    if (comp === 'friendly') return I.friendly;
    if (comp === 'worldcup')
      return /quarter|semifinal|final|perempat/i.test(stage || '') &&
        !/round|grup|group|16/i.test(stage || '') ? I.worldcupQF : I.worldcup;
    if (comp === 'asian' || comp === 'aff' || comp === 'continental')
      return /quarter|semifinal|final|perempat/i.test(stage || '') &&
        !/grup|group/i.test(stage || '') ? I.continentalQF : I.continental;
    return I.qualifier;
  }
  function fifaEloDelta(pointsA, pointsB, gf, ga, importance) {
    var w = gf > ga ? 1 : gf === ga ? 0.5 : 0;
    return MG.fifaSumDelta(pointsA, pointsB, w, importance || 10, false);
  }
  // Laga latar: pasangan acak deterministik dari rng, tim user tidak
  // ikut (poinnya hanya bergerak dari hasil nyatanya sendiri).
  MG.advanceFifaBackground = function (state, rng, matches) {
    var fr = MG.ensureFifaRanking(state);
    if (!fr) return 0;
    rng = rng || (MG.rng ? MG.rng(state) : null);
    if (!rng) return 0;
    var pool = Object.keys(MG.NATIONAL_TEAMS)
      .filter(function (id) { return id !== myId(state); });
    for (var i = pool.length - 1; i > 0; i--) {
      var j = Math.floor(rng.next() * (i + 1));
      var tmp = pool[i]; pool[i] = pool[j]; pool[j] = tmp;
    }
    var played = 0;
    var total = Math.min(matches || 12, Math.floor(pool.length / 2));
    for (var k = 0; k < total; k++) {
      var homeId = pool[k * 2], awayId = pool[k * 2 + 1];
      var home = MG.NATIONAL_TEAMS[homeId], away = MG.NATIONAL_TEAMS[awayId];
      var lh = clamp(1.35 * Math.exp((home.strength - away.strength + 2) / 14), 0.2, 3.4);
      var la = clamp(1.1 * Math.exp((away.strength - home.strength) / 14), 0.15, 3.2);
      var hg = poisson(rng, lh), ag = poisson(rng, la);
      var dHome = fifaEloDelta(fr.points[homeId], fr.points[awayId], hg, ag, 10);
      var dAway = fifaEloDelta(fr.points[awayId], fr.points[homeId], ag, hg, 10);
      fr.points[homeId] = clamp(Math.round((fr.points[homeId] + dHome) * 10) / 10, 650, 2150);
      fr.points[awayId] = clamp(Math.round((fr.points[awayId] + dAway) * 10) / 10, 650, 2150);
      played++;
    }
    fr.bgMatches = (fr.bgMatches || 0) + played;
    return played;
  };
  MG.snapshotFifaRanking = function (state) {
    var fr = MG.ensureFifaRanking(state);
    if (!fr) return null;
    fr.prevRanks = {};
    MG.fifaWorldRanking(state).forEach(function (row) {
      fr.prevRanks[row.teamId] = row.rank;
    });
    fr.season = state.season;
    fr.lastBgMd = null;
    return fr;
  };
  MG.continentalCupLabel = function (team) {
    return { UEFA: 'Euro (Piala Eropa)', CONMEBOL: 'Copa América',
      CAF: 'Piala Afrika', AFC: 'Piala Asia', CONCACAF: 'Gold Cup',
      OFC: 'Piala Oseania' }[(team || {}).confed] || 'Piala Benua';
  };
  // Syarat rating manajer per negara dari peringkat FIFA: negara elite
  // hanya mengundang manajer rating tinggi/berprestasi, negara kecil
  // jauh lebih mudah. Indonesia mempertahankan syarat lama V2.8.2.
  MG.nationalRequiredRating = function (team) {
    if (!team) return 99;
    if (team.id === 'IDN') return 62;
    var r = team.rank || 150;
    return r <= 10 ? 82 : r <= 25 ? 78 : r <= 50 ? 72 : r <= 80 ? 66
      : r <= 120 ? 60 : 55;
  };

  // ---------- Struktur & migrasi ----------
  MG.ensureNational = function (state) {
    if (!state || typeof state !== 'object') return null;
    if (!state.national || typeof state.national !== 'object') {
      state.national = {
        version: 1, teamId: 'IDN', coach: false, sinceSeason: null, offer: null, offers: [],
        declinedSeason: null, ranking: 116, points: 1167,
        federationConfidence: 65, pressure: 0, warned: false,
        target: 'Lolos dari grup Kualifikasi Piala Dunia Putaran 2',
        tactics: { formation: '4-3-3', pressing: 'sedang', tempo: 'sedang',
          line: 'sedang', width: 'sedang', mentality: 'seimbang' },
        squad: [], squadFor: null, declined: [],
        fixtures: [], results: [], comps: {}, history: [], caps: {},
        wcqStage3: false, worldCupQualified: false, seasonPlanned: null,
        offerCheckedSeason: null, lastWindowNews: null
      };
    }
    var nat = state.national;
    if (!nat.teamId || !MG.NATIONAL_TEAMS[nat.teamId]) nat.teamId = 'IDN';
    nat.offers = nat.offers || (nat.offer ? [nat.offer] : []);
    nat.fixtures = nat.fixtures || [];
    nat.results = nat.results || [];
    nat.comps = nat.comps || {};
    nat.history = nat.history || [];
    nat.caps = nat.caps || {};
    nat.squad = nat.squad || [];
    nat.declined = nat.declined || [];
    if (nat.ranking == null) nat.ranking = 116;
    if (nat.points == null) nat.points = 1167;
    if (nat.federationConfidence == null) nat.federationConfidence = 65;
    if (!nat.tactics) nat.tactics = { formation: '4-3-3', pressing: 'sedang',
      tempo: 'sedang', line: 'sedang', width: 'sedang', mentality: 'seimbang' };
    if (nat.seasonPlanned !== state.season) planSeason(state);
    // Migrasi V2.6.2: save lama di musim penentuan (siklus 3) yang sudah
    // lolos / sudah pasti gagal mendapat turnamen Piala Dunia musim ini
    // tanpa mengulang kualifikasi yang sudah lewat.
    if (cycleIndex(state.season) === 3 &&
        (!nat.worldCup || nat.worldCup.season < state.season)) {
      var wcq3Pending = nat.fixtures.some(function (f) {
        return (f.comp === 'wcq3' || f.comp === 'wcq') && !f.played &&
          f.season === state.season;
      });
      if (nat.worldCupQualified) MG.createWorldCup(state, true);
      else if (!wcq3Pending && (!nat.wcqStage3 ||
          (nat.comps.wcq3 && nat.comps.wcq3.finished)))
        MG.createWorldCup(state, false);
    }
    if (MG.ensureFifaRanking) MG.ensureFifaRanking(state);
    return nat;
  };

  function cycleIndex(season) { return ((season - 2026) % 4 + 4) % 4; }
  MG.nationalCycleLabel = function (season, state) {
    if (state && myId(state) !== 'IDN') {
      var me = myTeam(state);
      return ['Kualifikasi Piala Dunia ' + me.confed,
        MG.continentalCupLabel(me),
        'Kualifikasi ' + MG.continentalCupLabel(me),
        'Penentuan Kualifikasi Piala Dunia'][cycleIndex(season)];
    }
    return ['Kualifikasi Piala Dunia Putaran 2', 'Piala Asia AFC',
      'Piala AFF + Kualifikasi Putaran 3', 'Penentuan Kualifikasi Piala Dunia'][cycleIndex(season)];
  };

  function pickOpponents(rng, poolIds, count, exclude) {
    var pool = poolIds.filter(function (id) { return !exclude || exclude.indexOf(id) < 0; });
    // Acak deterministik dari rng state.
    for (var i = pool.length - 1; i > 0; i--) {
      var j = Math.floor(rng.next() * (i + 1)); var t = pool[i]; pool[i] = pool[j]; pool[j] = t;
    }
    return pool.slice(0, count);
  }
  function teamsByStrength(min, max) {
    return Object.keys(MG.NATIONAL_TEAMS).filter(function (id) {
      var t = MG.NATIONAL_TEAMS[id];
      return id !== 'IDN' && t.confed === 'AFC' && t.strength >= min && t.strength <= max;
    });
  }
  function aseanIds() {
    return Object.keys(MG.NATIONAL_TEAMS).filter(function (id) {
      return id !== 'IDN' && MG.NATIONAL_TEAMS[id].region === 'ASEAN';
    });
  }
  function confedIds(state, min, max) {
    var me = myTeam(state);
    return Object.keys(MG.NATIONAL_TEAMS).filter(function (id) {
      var t = MG.NATIONAL_TEAMS[id];
      return id !== me.id && t.confed === me.confed &&
        (min == null || t.strength >= min) && (max == null || t.strength <= max);
    });
  }

  function makeFixture(state, slot, comp, stage, opponentId, home, opts) {
    opts = opts || {};
    var opp = MG.nationalTeam(opponentId);
    return {
      id: 'nf-' + state.season + '-' + slot + '-' + comp,
      season: state.season, slot: slot, dueMd: MG.NATIONAL_WINDOWS[slot],
      comp: comp, stage: stage,
      label: (MG.NATIONAL_COMP_LABEL[comp] || comp) + ' — ' + stage,
      homeId: home ? myId(state) : opponentId, awayId: home ? opponentId : myId(state),
      opponentId: opponentId, opponentName: opp ? opp.name : opponentId,
      neutral: !!opts.neutral, knockout: !!opts.knockout,
      groupRound: opts.groupRound == null ? null : opts.groupRound,
      played: false, result: null
    };
  }
  function friendlyFixture(state, rng, slot, used) {
    var me = myTeam(state);
    var pool = (me.id === 'IDN' ? teamsByStrength(58, 76)
      : confedIds(state, me.strength - 18, me.strength + 6))
      .filter(function (id) { return used.indexOf(id) < 0; });
    var opp = pickOpponents(rng, pool, 1)[0] || (me.id === 'IDN' ? 'MAS' : confedIds(state)[0]);
    used.push(opp);
    return makeFixture(state, slot, 'friendly', 'FIFA Matchday', opp, slot % 2 === 0);
  }

  // Grup: simpan semua laga grup (termasuk antar lawan) agar klasemen
  // nyata; laga Indonesia menjadi fixture yang dimainkan user/AI pelatih.
  function setupGroup(state, rng, compKey, opponentIds, legs) {
    var group = [myId(state)].concat(opponentIds);
    var rounds = MG.roundRobin ? MG.roundRobin(group, legs) : [];
    var groupFixtures = [];
    rounds.forEach(function (round, r) {
      round.forEach(function (m) {
        groupFixtures.push({ round: r, homeId: m[0], awayId: m[1], played: false,
          homeGoals: null, awayGoals: null });
      });
    });
    state.national.comps[compKey] = {
      comp: compKey, season: state.season, group: group, legs: legs,
      groupFixtures: groupFixtures, stage: 'Grup', finished: false,
      qualified: null, champion: null, knockoutResults: []
    };
    return rounds;
  }
  function groupIndonesiaFixtures(state, compKey, rounds, startSlot) {
    var out = [];
    rounds.forEach(function (round, r) {
      var m = round.find(function (x) { return x[0] === myId(state) || x[1] === myId(state); });
      if (!m) return;
      var home = m[0] === myId(state);
      // Slot berurutan walau ada ronde bye (grup 5 tim Piala AFF).
      out.push(makeFixture(state, startSlot + out.length, compKey,
        'Grup — laga ' + (out.length + 1), home ? m[1] : m[0], home, { groupRound: r }));
    });
    return out;
  }

  function planSeason(state) {
    var nat = state.national;
    if (myId(state) !== 'IDN') { planSeasonGeneric(state); return; }
    var rng = MG.rng ? MG.rng(state) : new MG.RNG(state.seed || 1);
    var cyc = cycleIndex(state.season);
    var fixtures = [];
    var used = [];
    // Fixture musim lalu yang belum dimainkan (save lama di tengah
    // musim / pelatih baru) dibuang; hasil & progres kompetisi disimpan.
    nat.fixtures = nat.fixtures.filter(function (f) { return f.played; });

    if (cyc === 0) {
      // Kualifikasi PD Putaran 2: grup 4 (1 kuat, 1 selevel, 1 lemah),
      // kandang-tandang 6 laga + 2 uji coba.
      var strong = pickOpponents(rng, teamsByStrength(76, 84), 1, used)[0];
      var mid = pickOpponents(rng, teamsByStrength(70, 75), 1, used.concat([strong]))[0];
      var weak = pickOpponents(rng, teamsByStrength(54, 67), 1, used.concat([strong, mid]))[0];
      used = used.concat([strong, mid, weak]);
      var rounds = setupGroup(state, rng, 'wcq2', [strong, mid, weak], 2);
      fixtures.push(friendlyFixture(state, rng, 0, used));
      fixtures = fixtures.concat(groupIndonesiaFixtures(state, 'wcq2', rounds, 1));
      fixtures.push(friendlyFixture(state, rng, 7, used));
      nat.target = 'Finis 2 besar grup Kualifikasi Piala Dunia Putaran 2';
    } else if (cyc === 1) {
      if (nat.ranking > 135) {
        // Ranking jatuh: harus lewat kualifikasi Piala Asia dulu.
        var qopps = pickOpponents(rng, teamsByStrength(58, 72), 3, used);
        used = used.concat(qopps);
        var qrounds = setupGroup(state, rng, 'acq', qopps, 2);
        fixtures.push(friendlyFixture(state, rng, 0, used));
        fixtures = fixtures.concat(groupIndonesiaFixtures(state, 'acq', qrounds, 1));
        fixtures.push(friendlyFixture(state, rng, 7, used));
        nat.target = 'Juara grup Kualifikasi Piala Asia (ranking harus pulih)';
      } else {
        var elite = pickOpponents(rng, teamsByStrength(78, 84), 1, used)[0];
        var amid = pickOpponents(rng, teamsByStrength(71, 77), 1, used.concat([elite]))[0];
        var aweak = pickOpponents(rng, teamsByStrength(62, 70), 1, used.concat([elite, amid]))[0];
        used = used.concat([elite, amid, aweak]);
        var arounds = setupGroup(state, rng, 'asian', [elite, amid, aweak], 1);
        fixtures.push(friendlyFixture(state, rng, 0, used));
        fixtures = fixtures.concat(groupIndonesiaFixtures(state, 'asian', arounds, 1));
        // Slot 4-6 dicadangkan knockout; diisi setelah grup selesai
        // (atau uji coba bila gugur). Slot 7 uji coba penutup.
        fixtures.push(friendlyFixture(state, rng, 7, used));
        nat.target = 'Lolos grup Piala Asia (2 besar / peringkat 3 terbaik)';
      }
    } else if (cyc === 2) {
      // Piala AFF: grup 5 ASEAN (4 laga), semifinal, final; lalu
      // Kualifikasi PD Putaran 3 dimulai (2 dari 5 laga grup).
      var affOpps = pickOpponents(rng, aseanIds(), 4, used);
      used = used.concat(affOpps);
      var frounds = setupGroup(state, rng, 'aff', affOpps, 1);
      fixtures = fixtures.concat(groupIndonesiaFixtures(state, 'aff', frounds, 0));
      if (nat.wcqStage3) {
        var s3 = pickOpponents(rng, teamsByStrength(72, 84), 5, used);
        used = used.concat(s3);
        var s3rounds = setupGroup(state, rng, 'wcq3', s3, 1);
        var s3fixtures = groupIndonesiaFixtures(state, 'wcq3', s3rounds, 6);
        fixtures = fixtures.concat(s3fixtures.slice(0, 2));
        nat.comps.wcq3.pendingFixtures = s3fixtures.slice(2).map(function (f, i) {
          f.season = state.season + 1; f.slot = i; f.dueMd = MG.NATIONAL_WINDOWS[i];
          f.id = 'nf-' + f.season + '-' + i + '-wcq3';
          return f;
        });
        nat.target = 'Juara Piala AFF dan jaga peluang di Kualifikasi Putaran 3';
      } else {
        fixtures.push(friendlyFixture(state, rng, 6, used));
        fixtures.push(friendlyFixture(state, rng, 7, used));
        nat.target = 'Juara Piala AFF';
      }
    } else {
      // Penentuan kualifikasi: sisa grup Putaran 3 + playoff bila perlu.
      var pending = nat.comps.wcq3 && nat.comps.wcq3.pendingFixtures;
      if (nat.wcqStage3 && pending && pending.length) {
        fixtures = fixtures.concat(pending);
        nat.comps.wcq3.pendingFixtures = [];
        for (var s = 4; s < 8; s++) fixtures.push(friendlyFixture(state, rng, s, used));
        nat.target = 'Lolos Piala Dunia (2 besar grup Putaran 3 / menang playoff)';
      } else {
        for (var s2 = 0; s2 < 8; s2++) fixtures.push(friendlyFixture(state, rng, s2, used));
        nat.target = 'Naikkan ranking FIFA lewat uji coba internasional';
      }
    }
    fixtures.sort(function (a, b) { return a.slot - b.slot; });
    nat.fixtures = nat.fixtures.concat(fixtures);
    nat.seasonPlanned = state.season;
    nat.squadFor = null;
    if (MG.saveRng) MG.saveRng(state, rng);
  }


  // Rencana musim timnas non-Indonesia (V2.9.6): siklus 4 musim yang
  // sama bentuknya — kualifikasi Piala Dunia grup, piala benua
  // (Euro/Copa América/Piala Afrika/dll), kualifikasi piala benua,
  // penentuan Piala Dunia — melawan tim se-konfederasi.
  function planSeasonGeneric(state) {
    var nat = state.national;
    var me = myTeam(state);
    var rng = MG.rng ? MG.rng(state) : new MG.RNG(state.seed || 1);
    var cyc = cycleIndex(state.season);
    var fixtures = [], used = [];
    nat.fixtures = nat.fixtures.filter(function (f) { return f.played; });
    function groupSeason(compKey, label, target) {
      var strong = pickOpponents(rng, confedIds(state, me.strength + 2, 99), 1, used)[0];
      var mid = pickOpponents(rng, confedIds(state, me.strength - 6, me.strength + 3), 1, used.concat([strong]))[0];
      var weak = pickOpponents(rng, confedIds(state, 0, me.strength - 4), 1, used.concat([strong, mid]))[0];
      var opps = [strong, mid, weak].filter(Boolean);
      while (opps.length < 3) {
        var extra = pickOpponents(rng, confedIds(state), 1, used.concat(opps))[0];
        if (!extra) break;
        opps.push(extra);
      }
      used = used.concat(opps);
      var rounds = setupGroup(state, rng, compKey, opps, 2);
      nat.comps[compKey].label = label;
      fixtures.push(friendlyFixture(state, rng, 0, used));
      fixtures = fixtures.concat(groupIndonesiaFixtures(state, compKey, rounds, 1));
      fixtures.push(friendlyFixture(state, rng, 7, used));
      nat.target = target;
    }
    if (cyc === 0) {
      groupSeason('wcq', 'Kualifikasi Piala Dunia ' + me.confed,
        'Finis 2 besar grup Kualifikasi Piala Dunia');
    } else if (cyc === 1) {
      var cupLabel = MG.continentalCupLabel(me);
      var opps = pickOpponents(rng, confedIds(state, me.strength - 14, me.strength + 8), 3, used);
      used = used.concat(opps);
      var rounds = setupGroup(state, rng, 'continental', opps, 1);
      nat.comps.continental.label = cupLabel;
      fixtures.push(friendlyFixture(state, rng, 0, used));
      fixtures = fixtures.concat(groupIndonesiaFixtures(state, 'continental', rounds, 1));
      fixtures.push(friendlyFixture(state, rng, 7, used));
      nat.target = 'Lolos grup ' + cupLabel;
    } else if (cyc === 2) {
      groupSeason('contq', 'Kualifikasi ' + MG.continentalCupLabel(me),
        'Juara grup Kualifikasi ' + MG.continentalCupLabel(me));
    } else {
      groupSeason('wcq', 'Kualifikasi Piala Dunia ' + me.confed + ' — penentuan',
        'Lolos Piala Dunia (2 besar grup kualifikasi)');
    }
    fixtures.sort(function (a, b) { return a.slot - b.slot; });
    nat.fixtures = nat.fixtures.concat(fixtures);
    nat.seasonPlanned = state.season;
    nat.squadFor = null;
    if (MG.saveRng) MG.saveRng(state, rng);
  }

  // ---------- Piala Dunia dimainkan (V2.6.2) ----------
  // Format adaptasi berlabel: 32 tim, 8 grup isi 4, 2 besar ke 16 besar,
  // knockout satu laga tempat netral. Jatah konfederasi di
  // MG.WORLD_CUP_SLOTS. Laga Indonesia adalah fixture timnas biasa
  // (mesin live match yang sama, caps/gol/ranking berlanjut) di jendela
  // khusus akhir musim: boleh dimainkan manual dari menu Timnas, atau
  // berjalan otomatis saat matchday klub melewati dueMd-nya, dan selalu
  // diselesaikan sebelum ringkasan akhir musim. Laga lain disimulasi
  // latar dari kekuatan tim. Indonesia gugur / tidak lolos: sisa
  // turnamen berjalan sebagai dunia latar sampai juara.
  var WC_DUE_MD = { 'Grup': [24, 26, 28], '16 Besar': 30, 'Perempat Final': 32,
    'Semifinal': 34, 'Final': 36 };
  var WC_STAGE_ORDER = ['16 Besar', 'Perempat Final', 'Semifinal', 'Final'];

  function wcPrize(state, units) {
    var scale = MG.incomeScaleFor ? MG.incomeScaleFor(state.financeScale || 1) : 1;
    return Math.round(units * 0.5e9 * scale);
  }
  function payWcPrize(state, key, units, label) {
    var nat = state.national, wc = nat.worldCup;
    if (!wc || wc.prizePaid[key]) return 0;
    wc.prizePaid[key] = true;
    if (!nat.coach) return 0; // bonus federasi hanya untuk pelatih user
    var amount = wcPrize(state, units);
    state.balance += amount;
    if (MG.logFinance) MG.logFinance(state, label + ' (Piala Dunia)', amount);
    return amount;
  }
  function pickConfedTeams(rng, confed, count, mustInclude) {
    var pool = Object.keys(MG.NATIONAL_TEAMS).filter(function (id) {
      return MG.NATIONAL_TEAMS[id].confed === confed && id !== mustInclude;
    }).map(function (id) {
      return { id: id, score: MG.NATIONAL_TEAMS[id].strength + rng.gauss(0, 2.2) };
    }).sort(function (a, b) { return b.score - a.score; });
    var out = mustInclude ? [mustInclude] : [];
    pool.slice(0, count - out.length).forEach(function (x) { out.push(x.id); });
    return out;
  }
  MG.worldCupParticipants = function (rng, qualified, teamId) {
    var out = [];
    var me = MG.nationalTeam(teamId || 'IDN');
    Object.keys(MG.WORLD_CUP_SLOTS).forEach(function (confed) {
      var must = qualified && me && me.confed === confed ? me.id : null;
      out = out.concat(pickConfedTeams(rng, confed, MG.WORLD_CUP_SLOTS[confed], must));
    });
    // OFC (mis. Selandia Baru) tidak punya jatah tetap di format 32:
    // bila tim user OFC dan lolos, ia menggantikan peserta terlemah.
    if (qualified && me && out.indexOf(me.id) < 0) {
      var weakest = out.slice().sort(function (a, b) {
        return MG.NATIONAL_TEAMS[a].strength - MG.NATIONAL_TEAMS[b].strength;
      })[0];
      out[out.indexOf(weakest)] = me.id;
    }
    return out;
  };
  function drawWorldCupGroups(rng, participants) {
    var sorted = participants.slice().sort(function (a, b) {
      return MG.NATIONAL_TEAMS[b].strength - MG.NATIONAL_TEAMS[a].strength;
    });
    var pots = [[], [], [], []];
    sorted.forEach(function (id, i) { pots[Math.min(3, Math.floor(i / 8))].push(id); });
    var best = null, bestScore = Infinity;
    for (var attempt = 0; attempt < 200 && bestScore > 0; attempt++) {
      var groups = [];
      for (var g = 0; g < 8; g++) groups.push([]);
      pots.forEach(function (pot) {
        var shuffled = pot.slice();
        for (var i = shuffled.length - 1; i > 0; i--) {
          var j = Math.floor(rng.next() * (i + 1));
          var t = shuffled[i]; shuffled[i] = shuffled[j]; shuffled[j] = t;
        }
        var usedGroups = {};
        shuffled.forEach(function (id) {
          var confed = MG.NATIONAL_TEAMS[id].confed;
          var candidates = [];
          for (var gi = 0; gi < 8; gi++) {
            if (usedGroups[gi]) continue;
            var same = groups[gi].filter(function (x) {
              return MG.NATIONAL_TEAMS[x].confed === confed;
            }).length;
            // UEFA boleh maks 2 per grup; konfederasi lain maks 1.
            var conflict = confed === 'UEFA' ? Math.max(0, same - 1) : same;
            candidates.push({ gi: gi, conflict: conflict });
          }
          candidates.sort(function (a, b) { return a.conflict - b.conflict; });
          var pick = candidates[0].gi;
          groups[pick].push(id);
          usedGroups[pick] = true;
        });
      });
      var score = 0;
      groups.forEach(function (group) {
        var seen = {};
        group.forEach(function (id) {
          var c = MG.NATIONAL_TEAMS[id].confed;
          seen[c] = (seen[c] || 0) + 1;
        });
        Object.keys(seen).forEach(function (c) {
          score += c === 'UEFA' ? Math.max(0, seen[c] - 2) : Math.max(0, seen[c] - 1);
        });
      });
      if (score < bestScore) { bestScore = score; best = groups; }
    }
    return best.map(function (teams, i) {
      var rounds = MG.roundRobin ? MG.roundRobin(teams, 1) : [];
      var fixtures = [];
      rounds.forEach(function (round, r) {
        round.forEach(function (m) {
          fixtures.push({ round: r, homeId: m[0], awayId: m[1], played: false,
            homeGoals: null, awayGoals: null });
        });
      });
      return { name: 'Grup ' + 'ABCDEFGH'[i], teams: teams, fixtures: fixtures };
    });
  }
  MG.worldCupGroupTable = function (state, groupIdx) {
    var wc = state.national && state.national.worldCup;
    if (!wc || !wc.groups[groupIdx]) return [];
    var group = wc.groups[groupIdx];
    var results = group.fixtures.filter(function (f) { return f.played; })
      .map(function (f) {
        return { homeId: f.homeId, awayId: f.awayId,
          homeGoals: f.homeGoals, awayGoals: f.awayGoals };
      });
    return MG.computeTable(group.teams, results);
  };
  function wcIndonesiaGroupIdx(wc, teamId) {
    return wc.groups.findIndex(function (g) {
      return g.teams.indexOf(teamId || 'IDN') >= 0;
    });
  }
  function addWorldCupFixture(state, stage, opponentId, home, groupRound) {
    var nat = state.national;
    var slot = 20 + nat.fixtures.filter(function (f) { return f.comp === 'worldcup'; }).length;
    var f = makeFixture(state, slot, 'worldcup', stage, opponentId, home,
      { neutral: true, knockout: stage !== 'Grup', groupRound: groupRound == null ? null : groupRound });
    f.id = 'nf-' + state.season + '-wc-' + slot;
    f.dueMd = stage === 'Grup' ? WC_DUE_MD['Grup'][groupRound] : WC_DUE_MD[stage];
    f.label = 'Piala Dunia FIFA — ' + stage +
      (stage === 'Grup' ? ' ' + state.national.worldCup.groups[wcIndonesiaGroupIdx(state.national.worldCup, myId(state))].name.replace('Grup ', '') +
        ' laga ' + (groupRound + 1) : '');
    nat.fixtures.push(f);
    return f;
  }
  // Buat turnamen Piala Dunia musim ini. Idempoten per musim.
  MG.createWorldCup = function (state, indonesiaQualified) {
    var nat = state.national;
    if (nat.worldCup && nat.worldCup.season === state.season) return nat.worldCup;
    var rng = MG.rng ? MG.rng(state) : new MG.RNG(state.seed || 1);
    var participants = MG.worldCupParticipants(rng, indonesiaQualified, myId(state));
    nat.worldCup = {
      season: state.season, participants: participants,
      groups: drawWorldCupGroups(rng, participants), ties: [],
      stage: 'Fase Grup', champion: null, finished: false,
      indonesiaQualified: !!indonesiaQualified,
      background: !indonesiaQualified,
      indonesiaStage: indonesiaQualified ? 'Fase Grup' : 'Tidak lolos',
      prizePaid: {}, bgRound: 0
    };
    if (indonesiaQualified) {
      // Uji coba sisa musim diganti jendela Piala Dunia.
      nat.fixtures = nat.fixtures.filter(function (f) {
        return f.played || f.comp !== 'friendly' || f.season !== state.season;
      });
      var gi = wcIndonesiaGroupIdx(nat.worldCup, myId(state));
      var group = nat.worldCup.groups[gi];
      [0, 1, 2].forEach(function (r) {
        var m = group.fixtures.find(function (x) {
          return x.round === r && (x.homeId === myId(state) || x.awayId === myId(state));
        });
        if (m) addWorldCupFixture(state, 'Grup', m.homeId === myId(state) ? m.awayId : m.homeId,
          m.homeId === myId(state), r);
      });
      var prize = payWcPrize(state, 'partisipasi', 3, 'Bonus federasi partisipasi Piala Dunia');
      news(state, 'Undian Piala Dunia: ' + myTeam(state).name + ' di ' + group.name,
        myTeam(state).name + ' satu grup dengan ' + group.teams.filter(function (id) { return id !== myId(state); })
          .map(function (id) { return MG.nationalTeam(id).name; }).join(', ') +
        '. Format adaptasi game: 32 tim, 2 besar grup lolos 16 besar. Laga Piala Dunia ' +
        'dimainkan dari menu Timnas di jendela khusus akhir musim (atau otomatis saat ' +
        'matchday klub melewatinya). Skuad lawan adalah pemain generated berlabel.' +
        (prize ? ' Bonus federasi partisipasi ' + MG.fmtRp(prize) + ' masuk kas klub.' : ''),
        'good', 'penting');
    } else {
      news(state, 'Piala Dunia berjalan tanpa ' + myTeam(state).name,
        '32 tim terbaik dunia bertarung di Piala Dunia musim ini (format adaptasi game). ' +
        myTeam(state).name + ' tidak lolos, jadi turnamen berjalan sebagai dunia latar — grup, bracket, ' +
        'dan juaranya bisa dipantau di menu Timnas.', 'info', 'penting');
    }
    if (MG.saveRng) MG.saveRng(state, rng);
    return nat.worldCup;
  };
  function simWorldCupMatch(rng, homeId, awayId, knockout) {
    var h = MG.nationalTeam(homeId), a = MG.nationalTeam(awayId);
    var lh = clamp(1.3 * Math.exp((h.strength - a.strength) / 14), 0.2, 3.4);
    var la = clamp(1.15 * Math.exp((a.strength - h.strength) / 14), 0.15, 3.2);
    var res = { homeGoals: poisson(rng, lh), awayGoals: poisson(rng, la), penalties: null };
    if (knockout && res.homeGoals === res.awayGoals) {
      var homeWin = rng.chance(0.5 + (h.strength - a.strength) / 120);
      res.penalties = homeWin ? '5-4' : '4-5';
      res.penaltyWinner = homeWin ? homeId : awayId;
    }
    return res;
  }
  function createWorldCupTies(state, stage) {
    var wc = state.national.worldCup;
    if (wc.ties.some(function (t) { return t.stage === stage; })) return;
    var pairs = [];
    if (stage === '16 Besar') {
      var firsts = [], seconds = [];
      wc.groups.forEach(function (g, gi) {
        var table = MG.worldCupGroupTable(state, gi);
        firsts.push(table[0].id); seconds.push(table[1].id);
      });
      [[0, 1], [1, 0], [2, 3], [3, 2], [4, 5], [5, 4], [6, 7], [7, 6]]
        .forEach(function (x) { pairs.push([firsts[x[0]], seconds[x[1]]]); });
    } else {
      var prev = WC_STAGE_ORDER[WC_STAGE_ORDER.indexOf(stage) - 1];
      var winners = wc.ties.filter(function (t) { return t.stage === prev; })
        .map(function (t) { return t.winner; });
      for (var i = 0; i + 1 < winners.length; i += 2) pairs.push([winners[i], winners[i + 1]]);
    }
    pairs.forEach(function (pair, idx) {
      wc.ties.push({ id: 'wc-' + stage.replace(/\s+/g, '').toLowerCase() + '-' + idx,
        stage: stage, homeId: pair[0], awayId: pair[1], played: false,
        homeGoals: null, awayGoals: null, penalties: null, winner: null });
    });
    wc.stage = stage;
    var idnTie = wc.ties.find(function (t) {
      return t.stage === stage && (t.homeId === myId(state) || t.awayId === myId(state));
    });
    if (idnTie && wc.indonesiaQualified && !wc.background) {
      wc.indonesiaStage = stage;
      var oppId = idnTie.homeId === myId(state) ? idnTie.awayId : idnTie.homeId;
      if (!state.national.fixtures.some(function (f) {
        return f.comp === 'worldcup' && f.stage === stage && !f.played;
      })) addWorldCupFixture(state, stage, oppId, idnTie.homeId === myId(state), null);
      news(state, myTeam(state).name + ' ke ' + stage + ' Piala Dunia!',
        'Lawan berikutnya: ' + MG.nationalTeam(oppId).name + ' (kekuatan ' +
        MG.nationalTeam(oppId).strength + ', ranking ' + MG.nationalTeam(oppId).rank +
        '). Mainkan dari menu Timnas.', 'good', 'penting');
    }
  }
  function finishWorldCup(state) {
    var nat = state.national, wc = nat.worldCup;
    if (!wc || wc.finished) return;
    var final = wc.ties.find(function (t) { return t.stage === 'Final' && t.played; });
    if (!final) return;
    wc.champion = final.winner;
    wc.finished = true;
    wc.stage = 'Selesai';
    var champName = MG.nationalTeam(wc.champion).name;
    var idnSummary = !wc.indonesiaQualified ? myTeam(state).name + ' tidak lolos.'
      : wc.champion === myId(state) ? myTeam(state).name.toUpperCase() + ' JUARA PIALA DUNIA!'
      : myTeam(state).name + ' terhenti di ' + wc.indonesiaStage + '.';
    nat.history.unshift({ season: state.season, comp: 'worldcup',
      compLabel: 'Piala Dunia FIFA', teamId: myId(state),
      champion: wc.champion,
      runnerUp: final.winner === final.homeId ? final.awayId : final.homeId,
      summary: 'Piala Dunia: juara ' + champName + '. ' + idnSummary });
    nat.history = nat.history.slice(0, 30);
    if (wc.champion === myId(state)) {
      nat.federationConfidence = 100;
      var prize = payWcPrize(state, 'juara', 30, 'Bonus federasi juara Piala Dunia');
      if (nat.coach && MG.adjustManagerRating)
        MG.adjustManagerRating(state, 10, 'Membawa ' + myTeam(state).name + ' JUARA PIALA DUNIA');
      news(state, myTeam(state).name.toUpperCase() + ' JUARA PIALA DUNIA!!!',
        myTeam(state).name + ' mengalahkan ' + MG.nationalTeam(final.homeId === myId(state) ? final.awayId : final.homeId).name +
        ' di final dan mengangkat trofi Piala Dunia. Sejarah terbesar sepak bola ' + myTeam(state).name + '!' +
        (prize ? ' Bonus federasi ' + MG.fmtRp(prize) + ' masuk kas klub.' : ''), 'good', 'penting');
    } else {
      news(state, MG.nationalTeam(wc.champion).name + ' juara Piala Dunia',
        'Final: ' + MG.nationalTeam(final.homeId).name + ' ' + final.homeGoals + '-' +
        final.awayGoals + ' ' + MG.nationalTeam(final.awayId).name +
        (final.penalties ? ' (penalti ' + final.penalties + ')' : '') + '. ' + idnSummary,
        wc.indonesiaQualified ? 'info' : 'info', 'penting');
    }
  }
  // Majukan turnamen: grup selesai -> 16 besar -> ... -> juara.
  function advanceWorldCup(state, rng) {
    var wc = state.national.worldCup;
    if (!wc || wc.finished) return;
    var groupsDone = wc.groups.every(function (g) {
      return g.fixtures.every(function (f) { return f.played; });
    });
    if (!groupsDone) return;
    if (!wc.ties.length) { createWorldCupTies(state, '16 Besar'); return; }
    for (var i = 0; i < WC_STAGE_ORDER.length; i++) {
      var stage = WC_STAGE_ORDER[i];
      var ties = wc.ties.filter(function (t) { return t.stage === stage; });
      if (!ties.length) { createWorldCupTies(state, stage); return; }
      if (ties.some(function (t) { return !t.played; })) return;
    }
    finishWorldCup(state);
  }
  // Simulasi latar satu tahap (grup per ronde / satu babak knockout).
  MG.simWorldCupBackgroundStage = function (state, rng) {
    var wc = state.national && state.national.worldCup;
    if (!wc || wc.finished) return false;
    rng = rng || (MG.rng ? MG.rng(state) : new MG.RNG(state.seed || 1));
    var unplayedGroup = [];
    wc.groups.forEach(function (g) {
      g.fixtures.forEach(function (f) { if (!f.played) unplayedGroup.push(f); });
    });
    if (unplayedGroup.length) {
      var round = Math.min.apply(null, unplayedGroup.map(function (f) { return f.round; }));
      unplayedGroup.filter(function (f) { return f.round === round; }).forEach(function (f) {
        var res = simWorldCupMatch(rng, f.homeId, f.awayId, false);
        f.homeGoals = res.homeGoals; f.awayGoals = res.awayGoals; f.played = true;
      });
      wc.bgRound++;
      advanceWorldCup(state, rng);
      return true;
    }
    advanceWorldCup(state, rng);
    var stage = WC_STAGE_ORDER.find(function (st) {
      return wc.ties.some(function (t) { return t.stage === st && !t.played; });
    });
    if (!stage) { finishWorldCup(state); return wc.finished; }
    wc.ties.filter(function (t) { return t.stage === stage && !t.played; })
      .forEach(function (t) {
        // Laga Indonesia yang masih punya fixture playable tidak
        // disimulasi latar kecuali turnamen sudah mode latar penuh.
        if (!wc.background && (t.homeId === myId(state) || t.awayId === myId(state))) return;
        var res = simWorldCupMatch(rng, t.homeId, t.awayId, true);
        t.homeGoals = res.homeGoals; t.awayGoals = res.awayGoals;
        t.penalties = res.penalties;
        t.winner = res.penaltyWinner ||
          (res.homeGoals > res.awayGoals ? t.homeId : t.awayId);
        t.played = true;
      });
    wc.bgRound++;
    advanceWorldCup(state, rng);
    return true;
  };
  // Selesaikan Piala Dunia sebelum akhir musim: laga Indonesia yang
  // belum dimainkan user berjalan otomatis, sisanya latar.
  MG.finishWorldCup = function (state) {
    var nat = MG.ensureNational(state);
    var wc = nat.worldCup;
    if (!wc || wc.season !== state.season || wc.finished) return;
    var guard = 0;
    while (!wc.finished && guard++ < 30) {
      var pending = nat.fixtures.filter(function (f) {
        return f.comp === 'worldcup' && !f.played && f.season === state.season;
      }).sort(function (a, b) { return a.slot - b.slot; })[0];
      if (pending && !wc.background) { MG.playNationalFixture(state, pending.id); continue; }
      var rng = MG.rng ? MG.rng(state) : new MG.RNG(state.seed || 1);
      if (!MG.simWorldCupBackgroundStage(state, rng)) break;
      if (MG.saveRng) MG.saveRng(state, rng);
    }
  };
  MG.worldCupStatus = function (state) {
    var nat = MG.ensureNational(state);
    var wc = nat.worldCup;
    if (!wc) return 'Piala Dunia dimainkan di akhir siklus 4 musim bila ' + myTeam(state).name + ' lolos kualifikasi.';
    if (wc.finished) return 'Piala Dunia ' + wc.season + ': juara ' +
      MG.nationalTeam(wc.champion).name + '. ' +
      (wc.indonesiaQualified ? myTeam(state).name + ' terhenti di ' + wc.indonesiaStage + '.'
        : myTeam(state).name + ' tidak lolos.');
    return 'Piala Dunia ' + wc.season + ' — tahap ' + wc.stage +
      (wc.indonesiaQualified ? '; ' + myTeam(state).name + ' di ' + wc.indonesiaStage + '.'
        : '; ' + myTeam(state).name + ' tidak lolos (dunia latar).');
  };

  // ---------- Tawaran & peran pelatih ----------
  // V2.8.2: kursi Garuda TIDAK dipilih di awal karier. Tawaran hanya
  // datang selama karier berjalan: rating cukup DAN sudah menjalani
  // minimal 6 pekan liga (atau sudah menyelesaikan satu musim).
  MG.NATIONAL_OFFER_MIN_MD = 6;
  MG.nationalOfferEligible = function (state) {
    var rating = managerRating(state);
    var trophies = state.managerProfile ? state.managerProfile.trophies || 0 : 0;
    var targetMet = (state.history || []).some(function (h) { return h.targetMet; });
    var seasoned = (state.history || []).length > 0 ||
      (state.matchdayIndex || 0) >= MG.NATIONAL_OFFER_MIN_MD;
    var ratingOk = rating >= 62 || (rating >= 58 && (trophies > 0 || targetMet));
    if (ratingOk && seasoned)
      return { ok: true, reason: 'rating manajer ' + Math.round(rating) + '/100' +
        (rating >= 62 ? '' : ' dan rekam jejak target/trofi di klub') };
    if (ratingOk && !seasoned)
      return { ok: false, reason: 'rating manajer ' + Math.round(rating) +
        '/100 sudah cukup, tetapi federasi menunggu Anda menjalani minimal ' +
        MG.NATIONAL_OFFER_MIN_MD + ' pekan liga dulu (sekarang pekan ' +
        (state.matchdayIndex || 0) + ')' };
    return { ok: false, reason: 'rating manajer ' + Math.round(rating) +
      '/100 (federasi mencari minimal 62, atau 58 dengan target/trofi, setelah minimal ' +
      MG.NATIONAL_OFFER_MIN_MD + ' pekan liga)' };
  };
  // V2.9.6 undangan banyak negara: daftar negara yang bersedia
  // mengundang pada rating manajer saat ini (maks 4 tawaran sekaligus:
  // Indonesia bila layak + negara terkuat yang terjangkau + pilihan
  // sewilayah/negara klub + negara kecil). Negara elite (ranking <=10)
  // butuh rating 82+, negara kecil cukup 55.
  MG.nationalInvitations = function (state) {
    var rating = managerRating(state);
    var trophies = state.managerProfile ? state.managerProfile.trophies || 0 : 0;
    var targetMet = (state.history || []).some(function (h) { return h.targetMet; });
    var seasoned = (state.history || []).length > 0 ||
      (state.matchdayIndex || 0) >= MG.NATIONAL_OFFER_MIN_MD;
    if (!seasoned) return [];
    var bonus = (trophies > 0 ? 2 : 0) + (targetMet ? 1 : 0);
    var eligible = Object.keys(MG.NATIONAL_TEAMS).map(function (id) {
      return MG.NATIONAL_TEAMS[id];
    }).filter(function (t) {
      if (t.id === 'IDN')
        return rating >= 62 || (rating >= 58 && (trophies > 0 || targetMet));
      return rating + bonus >= MG.nationalRequiredRating(t);
    }).sort(function (a, b) { return a.rank - b.rank; });
    if (!eligible.length) return [];
    var picks = [], seen = {};
    function add(t) {
      if (t && !seen[t.id] && picks.length < 4) { seen[t.id] = 1; picks.push(t); }
    }
    add(eligible.find(function (t) { return t.id === 'IDN'; }));
    // Negara terkuat yang masih terjangkau rating.
    add(eligible.find(function (t) { return t.id !== 'IDN'; }));
    // Negara klub user bila ada timnasnya dan layak.
    var clubCountry = state.countryId;
    add(eligible.find(function (t) {
      return MG.nationalCountryId(t.id) === clubCountry;
    }));
    // Pilihan berikutnya yang berbeda konfederasi/level.
    eligible.forEach(function (t) {
      if (picks.length < 4 && t.rank > 60) add(t);
    });
    eligible.forEach(add);
    return picks.map(function (t) {
      return { teamId: t.id, teamName: t.name, rank: t.rank,
        strength: t.strength, confed: t.confed,
        requiredRating: MG.nationalRequiredRating(t),
        season: state.season, md: state.matchdayIndex,
        reason: 'rating manajer ' + Math.round(rating) + '/100' +
          (bonus ? ' + rekam jejak trofi/target' : '') +
          ' (syarat ' + t.name + ' ranking ' + t.rank + ': ' +
          MG.nationalRequiredRating(t) + ')' };
    });
  };
  MG.offerNationalJob = function (state, force) {
    var nat = MG.ensureNational(state);
    if (nat.coach) return null;
    if (nat.offers && nat.offers.length) return nat.offers[0];
    if (!force && nat.declinedSeason === state.season) return null;
    var invites = force
      ? [{ teamId: myId(state), teamName: myTeam(state).name,
           rank: myTeam(state).rank, strength: myTeam(state).strength,
           confed: myTeam(state).confed, season: state.season,
           md: state.matchdayIndex, reason: 'penunjukan langsung federasi' }]
      : MG.nationalInvitations(state);
    if (!invites.length) return null;
    nat.offers = invites;
    nat.offer = invites[0];
    news(state, 'Undangan melatih timnas: ' +
      invites.map(function (o) { return o.teamName; }).join(', '),
      invites.map(function (o) {
        return o.teamName + ' (ranking FIFA ' + o.rank + ', kekuatan ' +
          o.strength + ')';
      }).join('; ') + ' mengundang ' + state.manager +
      ' menjadi pelatih kepala. Peran berjalan bersamaan dengan karier ' +
      'klub. Pilih satu di menu Timnas — negara kuat hanya mengundang ' +
      'manajer rating tinggi, negara kecil lebih mudah.',
      'offer', 'penting');
    return nat.offer;
  };
  // Pindah tim yang diikuti/dilatih: jadwal & kompetisi musim berjalan
  // dibangun ulang untuk negara baru, ranking/poin dari tabel negara itu.
  MG.switchNationalTeam = function (state, teamId) {
    var nat = MG.ensureNational(state);
    var team = MG.nationalTeam(teamId);
    if (!team) return { ok: false, msg: 'Timnas tidak ditemukan.' };
    nat.teamId = teamId;
    nat.ranking = team.rank;
    nat.points = team.points;
    nat.squad = [];
    nat.squadFor = null;
    nat.comps = {};
    nat.fixtures = nat.fixtures.filter(function (f) { return f.played; });
    nat.worldCup = null;
    nat.worldCupQualified = false;
    nat.wcqStage3 = false;
    nat.seasonPlanned = null;
    nat.target = 'Bangun tim ' + team.name + ' di jendela FIFA';
    MG.ensureNational(state); // planSeason negara baru
    return { ok: true, team: team };
  };
  MG.acceptNationalJob = function (state, teamId) {
    var nat = MG.ensureNational(state);
    if (nat.coach) return { ok: false, msg: 'Anda sudah melatih ' + myTeam(state).name + '. Mundur dulu untuk pindah timnas.' };
    var offer = (nat.offers || []).find(function (o) {
      return !teamId || o.teamId === teamId;
    }) || nat.offer;
    var targetTeamId = teamId || (offer && offer.teamId) || myId(state);
    if (targetTeamId !== myId(state)) MG.switchNationalTeam(state, targetTeamId);
    nat = state.national;
    nat.coach = true;
    nat.sinceSeason = state.season;
    nat.offer = null;
    nat.offers = [];
    nat.federationConfidence = Math.max(nat.federationConfidence, 60);
    news(state, state.manager + ' resmi melatih Timnas ' + myTeam(state).name,
      'Federasi memperkenalkan ' + state.manager + ' sebagai pelatih kepala ' +
      myTeam(state).name + '. Target: ' + nat.target + '. Ranking saat ini ' +
      nat.ranking + ' dunia (' + Math.round(nat.points) + ' poin).',
      'good', 'penting');
    return { ok: true, msg: 'Resmi! Anda sekarang melatih Timnas ' +
      myTeam(state).name + ' di samping klub.' };
  };
  MG.declineNationalJob = function (state, teamId) {
    var nat = MG.ensureNational(state);
    if (teamId && nat.offers && nat.offers.length > 1) {
      nat.offers = nat.offers.filter(function (o) { return o.teamId !== teamId; });
      nat.offer = nat.offers[0] || null;
      return { ok: true, msg: 'Undangan ditolak, undangan lain masih menunggu.' };
    }
    nat.offer = null;
    nat.offers = [];
    nat.declinedSeason = state.season;
    news(state, 'Undangan timnas ditolak',
      state.manager + ' menolak undangan federasi musim ini dan fokus ke klub. ' +
      'Federasi bisa kembali musim depan bila rating tetap meyakinkan.', 'info');
    return { ok: true, msg: 'Undangan timnas ditolak untuk musim ini.' };
  };
  MG.resignNational = function (state) {
    var nat = MG.ensureNational(state);
    if (!nat.coach) return { ok: false, msg: 'Anda tidak sedang melatih timnas.' };
    var name = myTeam(state).name;
    nat.coach = false;
    nat.sinceSeason = null;
    nat.squad = [];
    nat.squadFor = null;
    nat.offerCheckedSeason = null;
    news(state, state.manager + ' mundur dari Timnas ' + name,
      'Kursi pelatih ' + name + ' kosong. Karier klub Anda tidak ' +
      'terpengaruh; undangan negara lain bisa datang di masa depan.',
      'warn', 'penting');
    return { ok: true, msg: 'Anda mundur dari timnas. Pekerjaan klub tetap aman.' };
  };
  function sackNational(state, reason) {
    var nat = state.national;
    var name = myTeam(state).name;
    nat.coach = false;
    nat.sinceSeason = null;
    nat.squad = [];
    nat.squadFor = null;
    nat.pressure = 0;
    if (MG.adjustManagerRating)
      MG.adjustManagerRating(state, -3 * (MG.modeRules ? MG.modeRules(state).ratingSwing : 1),
        'Dipecat federasi: ' + reason);
    news(state, 'Federasi memecat pelatih Timnas ' + name,
      reason + ' Kepercayaan federasi habis dan ' + state.manager +
      ' diberhentikan dari timnas. Pekerjaan di klub tidak ikut hilang.', 'bad', 'penting');
  }

  // ---------- Pool & pemanggilan ----------
  function isIndonesian(p) { return p && (p.nat === 'IDN' || p.nat === 'ID'); }
  // Kewarganegaraan pemain untuk tim user: kode FIFA (ENG) maupun kode
  // negara katalog (EN) diterima, karena data asli memakai FIFA dan
  // pemain generated memakai kode katalog.
  function isMyNational(state, p) {
    if (!p) return false;
    var tid = myId(state);
    if (tid === 'IDN') return isIndonesian(p);
    return p.nat === tid || p.nat === MG.nationalCountryId(tid);
  }
  MG.nationalPool = function (state, filters) {
    filters = filters || {};
    var out = [], seenName = {};
    var homeCountry = MG.nationalCountryId(myId(state));
    Object.keys(state.clubs || {}).forEach(function (clubId) {
      var cd = MG.clubData ? MG.clubData(clubId) : null;
      (state.clubs[clubId].squad || []).forEach(function (p) {
        if (!isMyNational(state, p)) return;
        var abroad = cd && homeCountry && cd.country && cd.country !== homeCountry;
        seenName[p.name] = 1;
        out.push({ player: p, clubId: clubId, clubName: cd ? cd.name : clubId,
          abroad: !!abroad,
          label: abroad ? 'bermain di luar negeri' : (p.real ? 'pemain asli (Wikipedia)' : 'pemain generated') });
      });
    });
    // Akademi klub user: prospek senegara juga bisa dipanggil.
    if (state.academy) {
      ['u19', 'u23'].forEach(function (lvl) {
        (state.academy[lvl] || []).forEach(function (p) {
          if (!isMyNational(state, p) &&
              !(myId(state) === 'IDN' && MG.isIndonesia && MG.isIndonesia(state))) return;
          if (out.some(function (e) { return e.player.id === p.id; })) return;
          out.push({ player: p, clubId: state.userClubId,
            clubName: (MG.clubData(state.userClubId) || {}).name + ' ' + lvl.toUpperCase(),
            abroad: false, label: 'akademi klub Anda' });
        });
      });
    }
    (state.freeAgents || []).forEach(function (p) {
      if (!isMyNational(state, p)) return;
      out.push({ player: p, clubId: null, clubName: 'Bebas transfer', abroad: false,
        label: 'bebas transfer' });
    });
    // V2.9.6 pool katalog: bila pemain senegara di save aktif terbatas
    // (mis. melatih Inggris dari karier Indonesia), lengkapi dari skuad
    // pratinjau katalog klub negara itu — berlabel jujur, id deterministik
    // agar panggilan tersimpan konsisten. Negara tanpa katalog klub
    // (mis. Kroasia) pool-nya terbatas dan UI melabelinya.
    if (out.length < 30 && homeCountry && MG.previewClubSquad && MG.catalogClubs) {
      var clubs = MG.catalogClubs().filter(function (c) {
        return c.country === homeCountry && !(state.clubs && state.clubs[c.id]);
      }).sort(function (a, b) { return b.strength - a.strength; }).slice(0, 8);
      clubs.forEach(function (cd) {
        var prev = MG.previewClubSquad(state, cd.id);
        (prev ? prev.players : []).forEach(function (p) {
          if (!isMyNational(state, p) || seenName[p.name]) return;
          seenName[p.name] = 1;
          var clone = Object.assign({}, p, { id: 'cat-' + cd.id + '-' + p.id });
          out.push({ player: clone, clubId: cd.id, clubName: cd.name,
            abroad: false, catalog: true,
            label: 'pool katalog (klub belum aktif di save)' +
              (p.real ? ' • pemain asli' : ' • generated') });
        });
      });
    }
    if (filters.pos) out = out.filter(function (e) {
      return MG.positionGroup ? MG.positionGroup(e.player.pos) === filters.pos : e.player.pos === filters.pos;
    });
    if (filters.maxAge) out = out.filter(function (e) { return e.player.age <= filters.maxAge; });
    if (filters.minRating) out = out.filter(function (e) { return e.player.rating >= filters.minRating; });
    if (filters.q) {
      var q = String(filters.q).toLowerCase();
      out = out.filter(function (e) {
        return e.player.name.toLowerCase().indexOf(q) >= 0 ||
          e.clubName.toLowerCase().indexOf(q) >= 0;
      });
    }
    out.sort(function (a, b) {
      return (b.player.rating + (b.player.form || 65) * 0.05) -
        (a.player.rating + (a.player.form || 65) * 0.05);
    });
    return out;
  };
  // Label kejujuran pool untuk UI.
  MG.nationalPoolInfo = function (state) {
    var pool = MG.nationalPool(state);
    var catalog = pool.filter(function (e) { return e.catalog; }).length;
    var homeCountry = MG.nationalCountryId(myId(state));
    return { total: pool.length, catalog: catalog,
      limited: pool.length < 23,
      label: !homeCountry
        ? 'Negara ini tidak punya katalog klub di game; pool terbatas dari pemain senegara di save aktif' +
          (pool.length < 23 ? ', sisanya skuad generated berlabel saat laga.' : '.')
        : catalog
          ? pool.length + ' pemain di pool (' + catalog + ' dari katalog klub ' +
            myTeam(state).name + ' yang belum aktif di save, berlabel).'
          : pool.length + ' pemain di pool dari save aktif.' };
  };
  function poolEntry(state, playerId) {
    return MG.nationalPool(state).find(function (e) { return e.player.id === playerId; }) || null;
  }
  MG.nationalSquadEntries = function (state) {
    var nat = MG.ensureNational(state);
    return nat.squad.map(function (id) { return poolEntry(state, id); }).filter(Boolean);
  };
  function squadCounts(entries) {
    var c = { GK: 0, DF: 0, MF: 0, FW: 0 };
    entries.forEach(function (e) {
      var g = MG.positionGroup ? MG.positionGroup(e.player.pos) : e.player.pos;
      if (c[g] != null) c[g]++;
    });
    return c;
  }
  MG.nationalSquadValid = function (state) {
    var entries = MG.nationalSquadEntries(state);
    var c = squadCounts(entries);
    var problems = [];
    if (entries.length < SQUAD_MIN) problems.push('skuad baru ' + entries.length + '/' + SQUAD_MIN + ' pemain');
    if (entries.length > SQUAD_MAX) problems.push('skuad melebihi ' + SQUAD_MAX + ' pemain');
    if (c.GK < 2) problems.push('butuh minimal 2 kiper');
    if (c.DF < 6) problems.push('butuh minimal 6 bek');
    if (c.MF < 6) problems.push('butuh minimal 6 gelandang');
    if (c.FW < 3) problems.push('butuh minimal 3 penyerang');
    var injured = entries.filter(function (e) { return e.player.injury > 0; });
    if (injured.length) problems.push(injured.length + ' pemain cedera tidak bisa dipanggil');
    return { ok: !problems.length, problems: problems, counts: c, size: entries.length };
  };
  MG.autoPickNationalSquad = function (state) {
    var nat = MG.ensureNational(state);
    var pool = MG.nationalPool(state).filter(function (e) { return e.player.injury <= 0; });
    var want = { GK: 3, DF: 8, MF: 8, FW: 5 };
    var picked = [], used = {};
    Object.keys(want).forEach(function (g) {
      pool.filter(function (e) {
        return (MG.positionGroup ? MG.positionGroup(e.player.pos) : e.player.pos) === g;
      }).slice(0, want[g]).forEach(function (e) {
        if (!used[e.player.id]) { used[e.player.id] = 1; picked.push(e.player.id); }
      });
    });
    // Isi sampai 24 bila ada grup yang kurang.
    pool.forEach(function (e) {
      if (picked.length < 24 && !used[e.player.id]) { used[e.player.id] = 1; picked.push(e.player.id); }
    });
    nat.squad = picked.slice(0, SQUAD_MAX);
    var next = MG.nextNationalFixture(state);
    nat.squadFor = next ? next.id : null;
    return nat.squad;
  };
  MG.toggleNationalCallup = function (state, playerId) {
    var nat = MG.ensureNational(state);
    var idx = nat.squad.indexOf(playerId);
    if (idx >= 0) {
      nat.squad.splice(idx, 1);
      var entry = poolEntry(state, playerId);
      if (entry && entry.clubId === state.userClubId)
        news(state, entry.player.name + ' dicoret dari skuad ' + myTeam(state).name,
          'Pemain klub Anda tidak masuk daftar panggilan berikutnya.', 'info');
      return { ok: true, msg: 'Pemain dicoret dari skuad timnas.' };
    }
    var e = poolEntry(state, playerId);
    if (!e) return { ok: false, msg: 'Pemain tidak ada di pool ' + myTeam(state).name + '.' };
    if (e.player.injury > 0) return { ok: false, msg: e.player.name + ' sedang cedera dan tidak bisa dipanggil.' };
    if (nat.squad.length >= SQUAD_MAX) return { ok: false, msg: 'Skuad sudah penuh (' + SQUAD_MAX + '). Coret pemain lain dulu.' };
    nat.squad.push(playerId);
    e.player.morale = clamp((e.player.morale || 65) + 4, 5, 99);
    if (e.clubId === state.userClubId)
      news(state, e.player.name + ' dipanggil Timnas ' + myTeam(state).name,
        'Pemain klub Anda masuk skuad timnas. Moral naik; risiko lelah/cedera ' +
        'saat kembali dari FIFA matchday tetap ada.', 'good');
    return { ok: true, msg: e.player.name + ' dipanggil ke skuad ' + myTeam(state).name + '.' };
  };
  MG.nextNationalFixture = function (state) {
    var nat = MG.ensureNational(state);
    return nat.fixtures.filter(function (f) { return !f.played && f.season === state.season; })
      .sort(function (a, b) { return a.slot - b.slot; })[0] || null;
  };

  // ---------- Skuad lawan (generated berlabel) ----------
  var NAME_POOLS = {
    JP: [['Haru', 'Sora', 'Ren', 'Kaito', 'Yuto', 'Daiki', 'Sho', 'Taiga', 'Riku', 'Koki'],
         ['Tanaka', 'Sato', 'Suzuki', 'Takahashi', 'Watanabe', 'Yamamoto', 'Nakamura', 'Kobayashi', 'Ito', 'Kato']],
    KR: [['Min-jun', 'Seo-jun', 'Ji-ho', 'Hyun-woo', 'Tae-yang', 'Jun-seo', 'Dong-hyun', 'Sang-chul'],
         ['Kim', 'Lee', 'Park', 'Choi', 'Jung', 'Kang', 'Cho', 'Yoon']],
    ARAB: [['Omar', 'Yusuf', 'Karim', 'Tariq', 'Bilal', 'Hamza', 'Rami', 'Fadi', 'Nabil', 'Sami'],
           ['Haddad', 'Aziz', 'Rahman', 'Saleh', 'Nasser', 'Khalil', 'Mansour', 'Habib', 'Farouk', 'Sharif']],
    ASEAN: [['Arif', 'Danial', 'Krit', 'Anon', 'Minh', 'Tuan', 'Carlo', 'Marco', 'Aung', 'Sok'],
            ['Rahman', 'Pratama', 'Srisai', 'Chaiyo', 'Nguyen', 'Tran', 'Santos', 'Reyes', 'Win', 'Chan']],
    ID: [['Rizky', 'Bima', 'Dimas', 'Fajar', 'Galih', 'Hendra', 'Ilham', 'Joko', 'Krisna', 'Lutfi'],
         ['Pratama', 'Saputra', 'Nugroho', 'Hidayat', 'Ramadhan', 'Firmansyah', 'Kurniawan', 'Setiawan', 'Wibowo', 'Santoso']],
    EUR: [['Lukas', 'Mateo', 'Enzo', 'Hugo', 'Finn', 'Noah', 'Leon', 'Luca', 'Ivan', 'Marco'],
          ['Müller', 'Rossi', 'Dubois', 'Silva', 'Novak', 'Petrov', 'Larsen', 'Kovac', 'Moreau', 'Fischer']],
    LATIN: [['Santiago', 'Mateo', 'Diego', 'Gabriel', 'Lucas', 'Andrés', 'Felipe', 'Rodrigo', 'Thiago', 'Rafael'],
            ['Fernández', 'González', 'Rodríguez', 'Silva', 'Santos', 'Oliveira', 'Martínez', 'Pérez', 'Costa', 'Almeida']],
    AFRICA: [['Kwame', 'Kofi', 'Chidi', 'Moussa', 'Ibrahim', 'Youssef', 'Amadou', 'Sadio', 'Victor', 'Emmanuel'],
             ['Mensah', 'Okafor', 'Diallo', 'Traoré', 'Haddad', 'Ndiaye', 'Balogun', 'Keïta', 'Adeyemi', 'Touré']],
    DEFAULT: [['Alex', 'Marco', 'Ivan', 'David', 'Samuel', 'Daniel', 'Victor', 'Andre', 'Pavel', 'Emil'],
              ['Novak', 'Petrov', 'Silva', 'Costa', 'Haddad', 'Kim', 'Tanaka', 'Rahman', 'Santos', 'Ali']]
  };
  function opponentSquad(state, rng, team) {
    var pool = team.id === 'IDN' ? NAME_POOLS.ID : team.id === 'JPN' ? NAME_POOLS.JP : team.id === 'KOR' || team.id === 'PRK'
      ? NAME_POOLS.KR : team.region === 'ASEAN' ? NAME_POOLS.ASEAN
      : team.region === 'Asia Barat' ? NAME_POOLS.ARAB
      : team.confed === 'UEFA' ? NAME_POOLS.EUR
      : team.confed === 'CONMEBOL' || team.confed === 'CONCACAF' ? NAME_POOLS.LATIN
      : team.confed === 'CAF' ? NAME_POOLS.AFRICA : NAME_POOLS.DEFAULT;
    var plan = ['GK', 'GK', 'DF', 'DF', 'DF', 'DF', 'DF', 'DF', 'MF', 'MF', 'MF',
      'MF', 'MF', 'MF', 'FW', 'FW', 'FW', 'FW', 'DF', 'MF', 'FW', 'GK', 'DF', 'MF'];
    var used = {};
    return plan.map(function (pos, i) {
      var name = rng.pick(pool[0]) + ' ' + rng.pick(pool[1]);
      if (used[name]) name += ' ' + (i + 1);
      used[name] = 1;
      var role = i < 11 ? 'starter' : 'squad';
      var p = MG.makePlayer(rng, { id: 'natopp-' + team.id + '-' + state.season + '-' + i,
        name: name, pos: pos, role: role, strength: team.strength });
      p.nat = team.id;
      p.generated = true;
      p.real = false;
      return p;
    });
  }
  function pseudoClub(team) {
    return { id: 'nat-' + team.id, name: team.name, short: team.short,
      stadium: team.id === 'IDN' ? 'Stadion Utama Gelora Bung Karno' : 'Stadion ' + team.name,
      city: team.id === 'IDN' ? 'Jakarta' : team.name,
      country: team.id === 'IDN' ? 'ID' : team.id,
      island: team.region, strength: team.strength, fan: 8, cap: 60000, rival: '' };
  }

  // ---------- Ranking & poin ----------
  function updateRanking(state, opponent, gf, ga, comp, stage, pens) {
    var nat = state.national;
    var fr = MG.ensureFifaRanking(state);
    var oppPoints = fr && opponent && fr.points[opponent.id] != null
      ? fr.points[opponent.id] : opponent.points;
    var importance = fifaImportance(comp, stage);
    var knockout = /quarter|semifinal|final|perempat|16 besar|round of/i
      .test(stage || '');
    var w = pens ? (pens.won ? 0.75 : 0.5)
      : gf > ga ? 1 : gf === ga ? 0.5 : 0;
    var wOpp = pens ? (pens.won ? 0.5 : 0.75)
      : ga > gf ? 1 : ga === gf ? 0.5 : 0;
    var delta = MG.fifaSumDelta(nat.points, oppPoints, w, importance,
      knockout && gf < ga);
    var oppDelta = MG.fifaSumDelta(oppPoints, nat.points, wOpp, importance,
      knockout && ga < gf);
    nat.points = clamp(Math.round((nat.points + delta) * 100) / 100, 650, 2150);
    if (fr && opponent && opponent.id && opponent.id !== myId(state)) {
      fr.points[opponent.id] = clamp(
        Math.round((oppPoints + oppDelta) * 100) / 100, 650, 2150);
    }
    if (fr) fr.points[myId(state)] = nat.points;
    var mine = MG.fifaWorldRanking(state)
      .find(function (row) { return row.teamId === myId(state); });
    nat.ranking = mine ? mine.rank : clamp(Math.round(myTeam(state).rank -
      (nat.points - myTeam(state).points) / 9), 1, 210);
    return delta;
  }

  // ---------- Simulasi laga timnas ----------
  function simGroupOthers(state, rng, compKey, round) {
    var comp = state.national.comps[compKey];
    if (!comp) return;
    comp.groupFixtures.filter(function (g) {
      return g.round === round && !g.played && g.homeId !== myId(state) && g.awayId !== myId(state);
    }).forEach(function (g) {
      var h = MG.nationalTeam(g.homeId), a = MG.nationalTeam(g.awayId);
      var lh = clamp(1.3 * Math.exp((h.strength - a.strength + 2) / 14), 0.2, 3.4);
      var la = clamp(1.1 * Math.exp((a.strength - h.strength) / 14), 0.15, 3.2);
      g.homeGoals = poisson(rng, lh);
      g.awayGoals = poisson(rng, la);
      g.played = true;
    });
  }
  function poisson(rng, lambda) {
    var L = Math.exp(-lambda), k = 0, p = 1;
    do { k++; p *= rng.next(); } while (p > L && k < 9);
    return k - 1;
  }
  MG.nationalGroupTable = function (state, compKey) {
    var comp = MG.ensureNational(state).comps[compKey];
    if (!comp) return [];
    var results = comp.groupFixtures.filter(function (g) { return g.played; })
      .map(function (g) {
        return { homeId: g.homeId, awayId: g.awayId,
          homeGoals: g.homeGoals, awayGoals: g.awayGoals };
      });
    return MG.computeTable(comp.group, results);
  };

  function applyNationalConsequences(state, rng, fixture, res, entries) {
    var nat = state.national;
    var isHome = fixture.homeId === myId(state);
    var gf = isHome ? res.homeGoals : res.awayGoals;
    var ga = isHome ? res.awayGoals : res.homeGoals;
    var won = gf > ga || (res.penaltyWinner === 'nat-' + myId(state));
    var drew = gf === ga && !res.penaltyWinner;
    // Caps/gol permanen + efek kembali ke klub (lelah/cedera transparan).
    var playedIds = (isHome ? res.playedXi.H : res.playedXi.A);
    var startIds = (isHome ? res.startXi.H : res.startXi.A);
    entries.forEach(function (e) {
      var p = e.player;
      var played = playedIds.indexOf(p.id) >= 0;
      if (played) {
        var cap = nat.caps[p.id] || { name: p.name, caps: 0, goals: 0, assists: 0 };
        cap.name = p.name;
        cap.caps++;
        cap.lastSeason = state.season;
        nat.caps[p.id] = cap;
        p.natCaps = cap.caps;
        p.fitness = clamp((p.fitness || 90) - rng.range(7, 14), 5, 100);
        p.morale = clamp((p.morale || 65) + (won ? 5 : drew ? 1 : -3), 5, 99);
        p.form = clamp((p.form || 65) + (won ? 3 : drew ? 0 : -2), 5, 99);
      } else {
        p.fitness = clamp((p.fitness || 90) - rng.range(2, 5), 5, 100);
        p.morale = clamp((p.morale || 65) + 2, 5, 99);
      }
    });
    res.scorers.filter(function (s) { return s.clubId === 'nat-' + myId(state); }).forEach(function (s) {
      if (nat.caps[s.playerId]) { nat.caps[s.playerId].goals++; }
      var e = entries.find(function (x) { return x.player.id === s.playerId; });
      if (e) e.player.natGoals = (e.player.natGoals || 0) + 1;
    });
    (res.assists || []).filter(function (a) { return a.clubId === 'nat-' + myId(state); }).forEach(function (a) {
      if (nat.caps[a.playerId]) nat.caps[a.playerId].assists++;
    });
    res.injuries.filter(function (i) { return i.clubId === 'nat-' + myId(state); }).forEach(function (i) {
      var e = entries.find(function (x) { return x.player.id === i.playerId; });
      if (e) {
        e.player.injury = Math.max(e.player.injury || 0, i.weeks);
        news(state, e.player.name + ' cedera saat membela ' + myTeam(state).name,
          'Ia kembali ke ' + e.clubName + ' dengan cedera ±' + i.weeks +
          ' pekan. Risiko FIFA matchday yang harus diterima klub.', 'warn');
      }
    });
    // Pemain klub user berkewarganegaraan asing: dipanggil timnasnya
    // masing-masing, kembali sedikit lelah (diberitakan ringkas).
    var foreign = (state.clubs[state.userClubId] || { squad: [] }).squad
      .filter(function (p) { return !isMyNational(state, p) && p.injury <= 0 && p.rating >= 72; });
    if (foreign.length) {
      var names = foreign.slice(0, 4).map(function (p) {
        p.fitness = clamp((p.fitness || 90) - rng.range(4, 9), 5, 100);
        return p.name + ' (' + (p.nat || '-') + ')';
      });
      news(state, 'Pemain asing klub Anda kembali dari timnas',
        names.join(', ') + ' membela negara masing-masing di FIFA matchday dan ' +
        'kembali dengan kebugaran sedikit menurun.', 'info');
    }
    return { gf: gf, ga: ga, won: won, drew: drew, startIds: startIds };
  }

  function progressCompetition(state, rng, fixture, outcome) {
    var nat = state.national;
    var comp = nat.comps[fixture.comp];
    var usedSlots = nat.fixtures.filter(function (f) {
      return f.season === state.season;
    }).map(function (f) { return f.slot; });
    function addFixture(slot, compKey, stage, opponentId, home, opts) {
      if (slot > 7 || usedSlots.indexOf(slot) >= 0) return null;
      var f = makeFixture(state, slot, compKey, stage, opponentId, home, opts);
      nat.fixtures.push(f);
      usedSlots.push(slot);
      return f;
    }
    function fillFriendlies(fromSlot) {
      var used = nat.fixtures.filter(function (f) { return f.season === state.season; })
        .map(function (f) { return f.opponentId; });
      for (var s = fromSlot; s < 8; s++) {
        if (usedSlots.indexOf(s) < 0) {
          var f = friendlyFixture(state, rng, s, used);
          nat.fixtures.push(f);
          usedSlots.push(s);
        }
      }
    }
    function finishComp(compKey, summary, qualified, champion) {
      var c = nat.comps[compKey];
      if (c) { c.finished = true; c.qualified = qualified; c.champion = champion || null; c.stage = 'Selesai'; }
      // V2.9.10: riwayat terstruktur untuk lemari trofi Karier.
      var teamId = myId(state);
      var isChampion = champion === teamId || /(^|\b)JUARA\b/.test(summary);
      var isRunner = /runner-up/i.test(summary);
      nat.history.unshift({ season: state.season, comp: compKey,
        compLabel: (c && c.label) ||
          (MG.NATIONAL_COMP_LABEL && MG.NATIONAL_COMP_LABEL[compKey]) || compKey,
        teamId: teamId,
        champion: isChampion ? teamId : (champion || null),
        runnerUp: isRunner ? teamId : null,
        summary: summary });
      nat.history = nat.history.slice(0, 30);
    }


    // Piala Dunia (V2.6.2): grup -> 16 besar -> ... -> final.
    if (fixture.comp === 'worldcup' && nat.worldCup) {
      var wc = nat.worldCup;
      if (fixture.groupRound != null) {
        // Grup lain berjalan paralel pada ronde yang sama.
        wc.groups.forEach(function (g) {
          g.fixtures.filter(function (f) {
            return f.round === fixture.groupRound && !f.played;
          }).forEach(function (f) {
            var r = simWorldCupMatch(rng, f.homeId, f.awayId, false);
            f.homeGoals = r.homeGoals; f.awayGoals = r.awayGoals; f.played = true;
          });
        });
        var idnGroupDone = nat.fixtures.every(function (f) {
          return f.comp !== 'worldcup' || f.groupRound == null || f.played;
        });
        if (idnGroupDone) {
          // Selesaikan sisa grup lain agar undian 16 besar lengkap.
          wc.groups.forEach(function (g) {
            g.fixtures.filter(function (f) { return !f.played; }).forEach(function (f) {
              var r = simWorldCupMatch(rng, f.homeId, f.awayId, false);
              f.homeGoals = r.homeGoals; f.awayGoals = r.awayGoals; f.played = true;
            });
          });
          var gi = wcIndonesiaGroupIdx(wc, myId(state));
          var table = MG.worldCupGroupTable(state, gi);
          var pos = table.findIndex(function (t) { return t.id === myId(state); }) + 1;
          if (pos <= 2) {
            wc.indonesiaStage = '16 Besar';
            nat.federationConfidence = clamp(nat.federationConfidence + 10, 0, 100);
            var prize16 = payWcPrize(state, '16', 5, 'Bonus federasi lolos 16 besar Piala Dunia');
            if (nat.coach && MG.adjustManagerRating)
              MG.adjustManagerRating(state, 3, 'Lolos 16 besar Piala Dunia bersama ' + myTeam(state).name);
            news(state, myTeam(state).name + ' lolos 16 besar Piala Dunia!',
              'Finis peringkat ' + pos + ' ' + wc.groups[gi].name + ' dengan ' +
              table[pos - 1].pts + ' poin.' +
              (prize16 ? ' Bonus federasi ' + MG.fmtRp(prize16) + ' masuk kas klub.' : ''),
              'good', 'penting');
          } else {
            wc.indonesiaStage = 'Fase Grup';
            wc.background = true;
            nat.federationConfidence = clamp(nat.federationConfidence - 4, 0, 100);
            news(state, myTeam(state).name + ' gugur di fase grup Piala Dunia',
              'Finis peringkat ' + pos + ' ' + wc.groups[gi].name + ' dengan ' +
              table[pos - 1].pts + ' poin. Tetap sejarah: ' + myTeam(state).name + ' tampil di Piala Dunia. ' +
              'Sisa turnamen berjalan sebagai dunia latar.', 'warn', 'penting');
          }
        }
        advanceWorldCup(state, rng);
        return;
      }
      if (fixture.knockout) {
        // Catat tie Indonesia + simulasikan tie lain babak yang sama.
        var tie = wc.ties.find(function (t) {
          return t.stage === fixture.stage && !t.played &&
            (t.homeId === myId(state) || t.awayId === myId(state));
        });
        if (tie) {
          tie.homeGoals = tie.homeId === myId(state) ? outcome.gf : outcome.ga;
          tie.awayGoals = tie.homeId === myId(state) ? outcome.ga : outcome.gf;
          tie.penalties = fixture.result ? fixture.result.penalties : null;
          tie.winner = outcome.won ? myId(state) : fixture.opponentId;
          tie.played = true;
        }
        wc.ties.filter(function (t) { return t.stage === fixture.stage && !t.played; })
          .forEach(function (t) {
            var r = simWorldCupMatch(rng, t.homeId, t.awayId, true);
            t.homeGoals = r.homeGoals; t.awayGoals = r.awayGoals;
            t.penalties = r.penalties;
            t.winner = r.penaltyWinner || (r.homeGoals > r.awayGoals ? t.homeId : t.awayId);
            t.played = true;
          });
        if (outcome.won && fixture.stage !== 'Final') {
          var nextStage = WC_STAGE_ORDER[WC_STAGE_ORDER.indexOf(fixture.stage) + 1];
          var units = { 'Perempat Final': 8, 'Semifinal': 12, 'Final': 18 }[nextStage] || 5;
          var prizeNext = payWcPrize(state, nextStage, units,
            'Bonus federasi lolos ' + nextStage + ' Piala Dunia');
          nat.federationConfidence = clamp(nat.federationConfidence + 10, 0, 100);
          if (nat.coach && MG.adjustManagerRating)
            MG.adjustManagerRating(state, nextStage === 'Final' ? 5 : 3,
              'Lolos ' + nextStage + ' Piala Dunia bersama ' + myTeam(state).name);
          if (prizeNext) news(state, 'Bonus federasi Piala Dunia',
            'Lolos ' + nextStage + ' memberi bonus ' + MG.fmtRp(prizeNext) + ' ke kas klub.',
            'good');
        } else if (!outcome.won) {
          wc.indonesiaStage = fixture.stage;
          wc.background = true;
          var consolation = { '16 Besar': 2, 'Perempat Final': 6, 'Semifinal': 10, 'Final': 14 }[fixture.stage] || 0;
          if (consolation) nat.federationConfidence =
            clamp(nat.federationConfidence + consolation, 0, 100);
          if (fixture.stage !== 'Final') news(state,
            'Langkah ' + myTeam(state).name + ' terhenti di ' + fixture.stage + ' Piala Dunia',
            'Kalah dari ' + fixture.opponentName + '. Pencapaian yang tetap membanggakan; ' +
            'sisa turnamen berjalan sebagai dunia latar.', 'warn', 'penting');
        }
        advanceWorldCup(state, rng);
        return;
      }
      return;
    }

    if (fixture.groupRound != null && comp) {
      // Grup selesai bila semua laga grup Indonesia sudah dimainkan
      // (grup 5 tim punya ronde bye, jadi bukan soal nomor ronde).
      // Kecuali wcq3 yang berlanjut musim depan.
      if (fixture.comp === 'wcq3' && cycleIndex(state.season) === 2) return;
      var remaining = nat.fixtures.some(function (f) {
        return f.comp === fixture.comp && f.groupRound != null && !f.played;
      });
      if (remaining) return;
      // Simulasikan sisa laga antar lawan agar klasemen final lengkap.
      var totalRounds = Math.max.apply(null, comp.groupFixtures.map(function (g) { return g.round; })) + 1;
      for (var gr = 0; gr < totalRounds; gr++) simGroupOthers(state, rng, fixture.comp, gr);
      var table = MG.nationalGroupTable(state, fixture.comp);
      var pos = table.findIndex(function (t) { return t.id === myId(state); }) + 1;
      if (fixture.comp === 'wcq' || fixture.comp === 'contq' ||
          fixture.comp === 'continental') {
        // V2.9.6 progres generik timnas non-Indonesia.
        var meName = myTeam(state).name;
        var compLabel = comp.label || MG.NATIONAL_COMP_LABEL[fixture.comp];
        if (fixture.comp === 'continental') {
          var contOk = pos <= 2 || (pos === 3 && table[2] && table[2].pts >= 3);
          comp.stage = contOk ? 'Perempat Final' : 'Gugur di grup';
          if (contOk) {
            var qfOppG = pickOpponents(rng, confedIds(state, myTeam(state).strength - 4, 99), 1, comp.group)[0]
              || confedIds(state)[0];
            addFixture(4, 'continental', 'Perempat Final', qfOppG, false,
              { neutral: true, knockout: true });
            nat.federationConfidence = clamp(nat.federationConfidence + 12, 0, 100);
            news(state, meName + ' lolos grup ' + compLabel + '!',
              'Finis peringkat ' + pos + ' grup; perempat final melawan ' +
              MG.nationalTeam(qfOppG).name + '.', 'good', 'penting');
          } else {
            finishComp('continental', 'Gugur di grup ' + compLabel +
              ' (peringkat ' + pos + ').', false);
            fillFriendlies(4);
            nat.federationConfidence = clamp(nat.federationConfidence - 16, 0, 100);
            nat.pressure += 2;
            news(state, meName + ' gugur di grup ' + compLabel,
              'Finis peringkat ' + pos + ' grup; target federasi gagal.',
              'bad', 'penting');
          }
        } else {
          var genOk = fixture.comp === 'contq' ? pos === 1 : pos <= 2;
          var isFinalWcq = fixture.comp === 'wcq' && cycleIndex(state.season) === 3;
          finishComp(fixture.comp, 'Finis peringkat ' + pos + ' grup ' + compLabel +
            (genOk ? ' — target tercapai.' : ' — gagal.'), genOk);
          nat.federationConfidence = clamp(nat.federationConfidence +
            (genOk ? 18 : -20), 0, 100);
          if (!genOk) nat.pressure += 2;
          if (isFinalWcq) {
            nat.worldCupQualified = genOk;
            if (genOk && MG.adjustManagerRating)
              MG.adjustManagerRating(state, 6, 'Membawa ' + meName + ' lolos Piala Dunia');
            news(state, genOk ? meName.toUpperCase() + ' LOLOS PIALA DUNIA!'
              : meName + ' gagal lolos Piala Dunia',
              meName + ' finis peringkat ' + pos + ' grup kualifikasi penentuan.',
              genOk ? 'good' : 'bad', 'penting');
            MG.createWorldCup(state, genOk);
          } else {
            news(state, genOk ? meName + ' capai target ' + compLabel
              : meName + ' gagal di ' + compLabel,
              meName + ' finis peringkat ' + pos + ' grup.',
              genOk ? 'good' : 'bad', 'penting');
          }
        }
      } else       if (fixture.comp === 'wcq2') {
        var qualified = pos <= 2;
        nat.wcqStage3 = qualified;
        finishComp('wcq2', 'Finis peringkat ' + pos + ' grup Putaran 2' +
          (qualified ? ' — lolos ke Putaran 3.' : ' — gagal lolos.'), qualified);
        nat.federationConfidence = clamp(nat.federationConfidence + (qualified ? 18 : -22), 0, 100);
        news(state, qualified ? 'Garuda lolos ke Putaran 3 Kualifikasi Piala Dunia!'
          : 'Garuda tersingkir di Putaran 2 Kualifikasi Piala Dunia',
          'Indonesia finis peringkat ' + pos + ' grup. ' + (qualified
            ? 'Putaran 3 dimainkan bersama Piala AFF dua musim lagi; target federasi tercapai.'
            : 'Target federasi gagal; tekanan ke pelatih timnas meningkat.'),
          qualified ? 'good' : 'bad', 'penting');
        if (!qualified) nat.pressure += 2;
      } else if (fixture.comp === 'acq') {
        var acqOk = pos === 1;
        finishComp('acq', 'Finis peringkat ' + pos + ' grup Kualifikasi Piala Asia.', acqOk);
        nat.federationConfidence = clamp(nat.federationConfidence + (acqOk ? 12 : -18), 0, 100);
        news(state, acqOk ? 'Garuda lolos Piala Asia berikutnya' : 'Garuda gagal lolos Piala Asia',
          'Indonesia finis peringkat ' + pos + ' grup kualifikasi.', acqOk ? 'good' : 'bad', 'penting');
        if (!acqOk) nat.pressure += 2;
      } else if (fixture.comp === 'asian') {
        var asianOk = pos <= 2 || (pos === 3 && table[2].pts >= 3);
        comp.stage = asianOk ? 'Perempat Final' : 'Gugur di grup';
        if (asianOk) {
          var qfOpp = pickOpponents(rng, teamsByStrength(72, 84), 1,
            comp.group)[0] || 'KOR';
          addFixture(4, 'asian', 'Perempat Final', qfOpp, false,
            { neutral: true, knockout: true });
          news(state, 'Garuda lolos grup Piala Asia!',
            'Finis peringkat ' + pos + ' grup; perempat final melawan ' +
            MG.nationalTeam(qfOpp).name + '.', 'good', 'penting');
          nat.federationConfidence = clamp(nat.federationConfidence + 12, 0, 100);
        } else {
          finishComp('asian', 'Gugur di grup Piala Asia (peringkat ' + pos + ').', false);
          fillFriendlies(4);
          nat.federationConfidence = clamp(nat.federationConfidence - 16, 0, 100);
          nat.pressure += 2;
          news(state, 'Garuda gugur di grup Piala Asia',
            'Finis peringkat ' + pos + ' grup; target federasi gagal.', 'bad', 'penting');
        }
      } else if (fixture.comp === 'aff') {
        var affOk = pos <= 2;
        comp.stage = affOk ? 'Semifinal' : 'Gugur di grup';
        if (affOk) {
          var sfOpp = pickOpponents(rng, aseanIds(), 1, comp.group)[0] || 'THA';
          addFixture(4, 'aff', 'Semifinal', sfOpp, true, { knockout: true });
          news(state, 'Garuda ke semifinal Piala AFF!',
            'Finis peringkat ' + pos + ' grup; semifinal melawan ' +
            MG.nationalTeam(sfOpp).name + '.', 'good', 'penting');
        } else {
          finishComp('aff', 'Gugur di grup Piala AFF (peringkat ' + pos + ').', false);
          fillFriendlies(4);
          nat.federationConfidence = clamp(nat.federationConfidence - 18, 0, 100);
          nat.pressure += 2;
          news(state, 'Garuda gugur di grup Piala AFF',
            'Hasil memalukan di Asia Tenggara; federasi menekan pelatih.', 'bad', 'penting');
        }
      } else if (fixture.comp === 'wcq3') {
        if (pos <= 2) {
          nat.worldCupQualified = true;
          finishComp('wcq3', 'Finis peringkat ' + pos + ' grup Putaran 3 — LOLOS PIALA DUNIA!', true);
          nat.federationConfidence = 100;
          if (MG.adjustManagerRating) MG.adjustManagerRating(state, 6, 'Membawa Indonesia lolos Piala Dunia');
          news(state, 'INDONESIA LOLOS PIALA DUNIA!',
            'Garuda finis peringkat ' + pos + ' grup Putaran 3. Sejarah tercipta; ' +
            'seluruh negeri berpesta dan nama ' + state.manager + ' abadi.', 'good', 'penting');
          fillFriendlies(3);
          MG.createWorldCup(state, true);
        } else if (pos <= 4) {
          // Playoff antarkonfederasi: lawan dari CONCACAF/OFC/CONMEBOL.
          var poPool = Object.keys(MG.NATIONAL_TEAMS).filter(function (id) {
            var t = MG.NATIONAL_TEAMS[id];
            return (t.confed === 'CONCACAF' || t.confed === 'OFC' || t.confed === 'CONMEBOL') &&
              t.strength >= 70 && t.strength <= 80;
          });
          var poOpp = pickOpponents(rng, poPool, 1, comp.group)[0] || 'PAN';
          addFixture(3, 'wcq3', 'Playoff antarkonfederasi', poOpp, false,
            { neutral: true, knockout: true });
          news(state, 'Garuda ke playoff Piala Dunia',
            'Finis peringkat ' + pos + ' grup Putaran 3; satu laga playoff melawan ' +
            MG.nationalTeam(poOpp).name + ' menentukan tiket Piala Dunia.', 'warn', 'penting');
        } else {
          finishComp('wcq3', 'Finis peringkat ' + pos + ' grup Putaran 3 — gagal lolos Piala Dunia.', false);
          nat.federationConfidence = clamp(nat.federationConfidence - 20, 0, 100);
          nat.pressure += 2;
          news(state, 'Mimpi Piala Dunia pupus di Putaran 3',
            'Indonesia finis peringkat ' + pos + ' grup; federasi mengevaluasi pelatih.', 'bad', 'penting');
          fillFriendlies(3);
          MG.createWorldCup(state, false);
        }
      }
      return;
    }

    if (fixture.knockout) {
      var won = outcome.won;
      if (fixture.comp === 'continental') {
        var cupLabelG = (nat.comps.continental && nat.comps.continental.label) ||
          MG.continentalCupLabel(myTeam(state));
        var meNameG = myTeam(state).name;
        if (fixture.stage === 'Perempat Final' && won) {
          var sfG = pickOpponents(rng, confedIds(state, myTeam(state).strength - 2, 99), 1, [])[0] || confedIds(state)[0];
          addFixture(5, 'continental', 'Semifinal', sfG, false, { neutral: true, knockout: true });
          news(state, meNameG + ' ke semifinal ' + cupLabelG + '!',
            'Lawan berikutnya: ' + MG.nationalTeam(sfG).name + '.', 'good', 'penting');
        } else if (fixture.stage === 'Semifinal' && won) {
          var finG = pickOpponents(rng, confedIds(state, myTeam(state).strength, 99), 1, [])[0] || confedIds(state)[0];
          addFixture(6, 'continental', 'Final', finG, false, { neutral: true, knockout: true });
          news(state, meNameG.toUpperCase() + ' KE FINAL ' + cupLabelG.toUpperCase() + '!',
            'Final melawan ' + MG.nationalTeam(finG).name + '.', 'good', 'penting');
        } else if (fixture.stage === 'Final') {
          finishComp('continental', won ? 'JUARA ' + cupLabelG.toUpperCase() + '!'
            : 'Runner-up ' + cupLabelG + '.', true, won ? myId(state) : fixture.opponentId);
          nat.federationConfidence = clamp(nat.federationConfidence + (won ? 35 : 20), 0, 100);
          if (MG.adjustManagerRating) MG.adjustManagerRating(state, won ? 6 : 3,
            won ? 'Juara ' + cupLabelG + ' bersama ' + meNameG
              : 'Final ' + cupLabelG + ' bersama ' + meNameG);
          news(state, won ? meNameG.toUpperCase() + ' JUARA ' + cupLabelG.toUpperCase() + '!'
            : meNameG + ' runner-up ' + cupLabelG,
            won ? meNameG + ' mengangkat trofi benua.' : 'Kalah di final, tetap pencapaian besar.',
            won ? 'good' : 'warn', 'penting');
        } else {
          finishComp('continental', 'Gugur di ' + fixture.stage + ' ' + cupLabelG + '.', true);
          fillFriendlies(fixture.slot + 1);
          news(state, 'Langkah ' + meNameG + ' terhenti di ' + fixture.stage + ' ' + cupLabelG,
            'Target lolos grup tercapai; federasi tetap puas.', 'info', 'penting');
        }
      } else if (fixture.comp === 'asian') {
        if (fixture.stage === 'Perempat Final' && won) {
          var sf = pickOpponents(rng, teamsByStrength(76, 84), 1, [])[0] || 'JPN';
          addFixture(5, 'asian', 'Semifinal', sf, false, { neutral: true, knockout: true });
          news(state, 'Garuda ke semifinal Piala Asia!', 'Lawan berikutnya: ' +
            MG.nationalTeam(sf).name + '.', 'good', 'penting');
        } else if (fixture.stage === 'Semifinal' && won) {
          var fin = pickOpponents(rng, teamsByStrength(78, 84), 1, [])[0] || 'KOR';
          addFixture(6, 'asian', 'Final', fin, false, { neutral: true, knockout: true });
          news(state, 'GARUDA KE FINAL PIALA ASIA!', 'Final melawan ' +
            MG.nationalTeam(fin).name + '.', 'good', 'penting');
        } else if (fixture.stage === 'Final') {
          finishComp('asian', won ? 'JUARA PIALA ASIA!' : 'Runner-up Piala Asia.', true, won ? myId(state) : fixture.opponentId);
          nat.federationConfidence = clamp(nat.federationConfidence + (won ? 35 : 20), 0, 100);
          if (MG.adjustManagerRating) MG.adjustManagerRating(state, won ? 6 : 3,
            won ? 'Juara Piala Asia bersama Indonesia' : 'Final Piala Asia bersama Indonesia');
          news(state, won ? 'INDONESIA JUARA PIALA ASIA!' : 'Garuda runner-up Piala Asia',
            won ? 'Sejarah! Garuda mengangkat trofi Asia.' : 'Kalah di final, tetap pencapaian besar.',
            won ? 'good' : 'warn', 'penting');
        } else {
          finishComp('asian', 'Gugur di ' + fixture.stage + ' Piala Asia.', true);
          fillFriendlies(fixture.slot + 1);
          news(state, 'Langkah Garuda terhenti di ' + fixture.stage + ' Piala Asia',
            'Target lolos grup tercapai; federasi tetap puas.', 'info', 'penting');
        }
      } else if (fixture.comp === 'aff') {
        if (fixture.stage === 'Semifinal' && won) {
          var affFin = pickOpponents(rng, aseanIds(), 1, [fixture.opponentId])[0] || 'VIE';
          addFixture(5, 'aff', 'Final', affFin, true, { knockout: true });
          news(state, 'Garuda ke final Piala AFF!', 'Final melawan ' +
            MG.nationalTeam(affFin).name + '.', 'good', 'penting');
        } else if (fixture.stage === 'Final') {
          finishComp('aff', won ? 'JUARA PIALA AFF!' : 'Runner-up Piala AFF.', true, won ? myId(state) : fixture.opponentId);
          nat.federationConfidence = clamp(nat.federationConfidence + (won ? 25 : -8), 0, 100);
          if (MG.adjustManagerRating) MG.adjustManagerRating(state, won ? 4 : 0.5,
            won ? 'Juara Piala AFF bersama Indonesia' : 'Final Piala AFF bersama Indonesia');
          if (!won) nat.pressure += 1;
          news(state, won ? 'INDONESIA JUARA PIALA AFF!' : 'Garuda kalah di final Piala AFF',
            won ? 'Trofi Asia Tenggara pulang ke Jakarta.' : 'Target juara gagal di langkah terakhir.',
            won ? 'good' : 'bad', 'penting');
        } else {
          finishComp('aff', 'Gugur di semifinal Piala AFF.', false);
          fillFriendlies(5);
          nat.federationConfidence = clamp(nat.federationConfidence - 14, 0, 100);
          nat.pressure += 2;
          news(state, 'Garuda gugur di semifinal Piala AFF',
            'Target juara gagal; tekanan federasi naik.', 'bad', 'penting');
        }
      } else if (fixture.comp === 'wcq3' && fixture.stage.indexOf('Playoff') >= 0) {
        nat.worldCupQualified = won;
        finishComp('wcq3', won ? 'Menang playoff — LOLOS PIALA DUNIA!' : 'Kalah playoff Piala Dunia.', won);
        nat.federationConfidence = clamp(nat.federationConfidence + (won ? 40 : -18), 0, 100);
        if (MG.adjustManagerRating) MG.adjustManagerRating(state, won ? 6 : -1,
          won ? 'Membawa Indonesia lolos Piala Dunia via playoff' : 'Kalah playoff Piala Dunia');
        if (!won) nat.pressure += 2;
        news(state, won ? 'INDONESIA LOLOS PIALA DUNIA LEWAT PLAYOFF!' : 'Garuda kalah di playoff Piala Dunia',
          won ? 'Sejarah tercipta di laga penentuan.' : 'Satu langkah lagi menuju Piala Dunia gagal diraih.',
          won ? 'good' : 'bad', 'penting');
        fillFriendlies(4);
        MG.createWorldCup(state, won);
      }
    }
  }

  // Mainkan satu fixture timnas. Mengembalikan laporan {match,res,label}
  // yang kompatibel dengan live match UI, atau null bila tidak ada.
  MG.playNationalFixture = function (state, fixtureId, opts) {
    opts = opts || {};
    var nat = MG.ensureNational(state);
    var fixture = fixtureId
      ? nat.fixtures.find(function (f) { return f.id === fixtureId && !f.played; })
      : MG.nextNationalFixture(state);
    if (!fixture) return null;
    var rng = MG.rng(state);

    // Skuad: pakai pilihan user bila valid; bila belum dipilih, pelatih
    // (user bila menjabat, AI federasi bila tidak) memakai auto-pick.
    var valid = MG.nationalSquadValid(state);
    if (!valid.ok) {
      MG.autoPickNationalSquad(state);
      if (nat.coach) news(state, 'Skuad ' + myTeam(state).name + ' dipilih otomatis',
        'Daftar panggilan belum valid (' + valid.problems.join(', ') +
        '), jadi staf memilih skuad terbaik yang tersedia untuk laga ini. ' +
        'Atur sendiri di menu Timnas sebelum jendela berikutnya.', 'warn');
    }
    // Penolakan panggilan yang wajar: moral sangat rendah / baru cedera.
    var entries = MG.nationalSquadEntries(state);
    var declinedNow = [];
    entries = entries.filter(function (e) {
      var refuse = e.player.injury > 0 ||
        ((e.player.morale || 65) < 30 && rng.chance(0.6));
      if (refuse) declinedNow.push(e);
      return !refuse;
    });
    declinedNow.forEach(function (e) {
      nat.declined.unshift({ playerId: e.player.id, name: e.player.name,
        season: state.season,
        reason: e.player.injury > 0 ? 'cedera' : 'moral rendah / alasan pribadi' });
      news(state, e.player.name + ' menolak panggilan ' + myTeam(state).name,
        'Alasan: ' + (e.player.injury > 0 ? 'sedang cedera.' : 'moral rendah dan meminta istirahat.') +
        ' Ia dicoret dari skuad laga ini.', 'warn');
    });
    nat.declined = nat.declined.slice(0, 20);
    if (entries.length < 16) { // darurat: tambal dari pool
      var extra = MG.nationalPool(state).filter(function (e) {
        return e.player.injury <= 0 &&
          !entries.some(function (x) { return x.player.id === e.player.id; });
      });
      while (entries.length < 23 && extra.length) entries.push(extra.shift());
    }
    if (entries.length < 16) {
      // Karier di luar Indonesia: database terinstansiasi bisa tidak
      // memuat pemain Indonesia sama sekali. Garuda tetap bermain dengan
      // skuad generated berlabel (bukan nama asli karangan di klub salah)
      // agar FIFA matchday latar tidak pernah macet.
      var emergency = opponentSquad(state, rng, myTeam(state));
      emergency.forEach(function (pl) {
        if (entries.length >= 23) return;
        if (entries.some(function (e) { return e.player.id === pl.id; })) return;
        entries.push({ player: pl, clubId: null, clubName: 'Timnas ' + myTeam(state).name,
          abroad: false, label: 'pemain generated (pool database kosong)' });
      });
    }
    nat.squad = entries.map(function (e) { return e.player.id; });
    nat.squadFor = fixture.id;
    // Moral naik karena dipanggil.
    entries.forEach(function (e) {
      e.player.morale = clamp((e.player.morale || 65) + 2, 5, 99);
    });

    var oppTeam = MG.nationalTeam(fixture.opponentId);
    var idnTeam = myTeam(state);
    var idnSquad = entries.map(function (e) { return e.player; });
    var oppSquad = opponentSquad(state, rng, oppTeam);
    var tactics = nat.coach ? nat.tactics
      : { formation: '4-2-3-1', pressing: 'sedang', tempo: 'sedang', line: 'sedang',
          width: 'sedang', mentality: 'seimbang' };
    if (!MG.FORMATIONS[tactics.formation]) tactics.formation = '4-3-3';
    var idnPicked = MG.pickXI(idnSquad, tactics.formation);
    var oppPicked = MG.pickXI(oppSquad, rng.pick(['4-3-3', '4-2-3-1', '3-5-2', '4-4-2']));
    var managerBonus = nat.coach ? clamp((managerRating(state) - 60) * 0.03, -0.6, 1.2) : 0;
    var idnSide = { club: pseudoClub(idnTeam), squad: idnSquad, tactics: tactics,
      xi: idnPicked.xi, bench: idnPicked.bench, bonusAtt: managerBonus,
      bonusDef: managerBonus * 0.8, injuryRisk: 1, travelFatigue: 0, setPiece: null };
    var oppSide = { club: pseudoClub(oppTeam), squad: oppSquad,
      tactics: { formation: '4-3-3', pressing: 'sedang', tempo: 'sedang', line: 'sedang',
        width: 'sedang', mentality: 'seimbang' },
      xi: oppPicked.xi, bench: oppPicked.bench, bonusAtt: 0, bonusDef: 0,
      injuryRisk: 1, travelFatigue: fixture.neutral ? 0.02 : 0, setPiece: null };
    var home = fixture.homeId === myId(state) ? idnSide : oppSide;
    var away = fixture.homeId === myId(state) ? oppSide : idnSide;
    // Lingkungan laga timnas (V2.5.4): cuaca venue, lapangan, perjalanan
    // tandang lintas negara — transparan di laporan pertandingan.
    var natEnv = null;
    if (MG.weatherFor && MG.pitchFor) {
      var natWeather = MG.weatherFor(state, home.club, null,
        'nat-' + fixture.id + '-' + state.season);
      var natPitch = MG.pitchFor(state, home.club, natWeather);
      var natTravel = MG.travelFor(state, away.club, home.club, false, 'normal');
      away.travelFatigue = fixture.neutral ? Math.max(0.02, natTravel.fatigue) : natTravel.fatigue;
      away.travelFitness = natTravel.fitnessCost;
      natEnv = { weather: natWeather, pitch: natPitch, travelAway: natTravel,
        attendanceMult: natWeather.attendanceMult,
        lines: ['Cuaca ' + natWeather.label + ' ' + natWeather.temp + '°C di ' +
          natWeather.city + '. ' + natWeather.desc,
          'Lapangan ' + home.club.stadium + ': kualitas ' + natPitch.quality +
          '/100 (' + natPitch.label + '). ' + natPitch.effect,
          'Perjalanan ' + away.club.name + ': ±' + MG.fmtNum(natTravel.km) +
          ' km (' + natTravel.label + '), peluang tim tamu −' + natTravel.fatiguePct + '%.'] };
    }
    var res = MG.simMatch(rng, home, away, { detail: true, neutral: fixture.neutral, env: natEnv,
      liveInstructions: opts.liveInstructions || [] });
    if (fixture.knockout && res.homeGoals === res.awayGoals) {
      var idnWin = rng.chance(0.5 + (idnTeam.strength - oppTeam.strength) / 120);
      var homeWin = fixture.homeId === myId(state) ? idnWin : !idnWin;
      res.penalties = homeWin ? '5-4' : '4-5';
      res.penaltyWinner = homeWin ? res.homeId : res.awayId;
      res.events.push({ minute: 90, type: 'pens', side: homeWin ? 'H' : 'A',
        text: 'Skor imbang, adu penalti dimenangkan ' +
          (homeWin ? home.club.name : away.club.name) + ' ' + res.penalties + '.' });
    }
    fixture.played = true;
    fixture.result = { homeGoals: res.homeGoals, awayGoals: res.awayGoals,
      penalties: res.penalties || null };
    // Catat ke klasemen grup Piala Dunia.
    if (fixture.comp === 'worldcup' && fixture.groupRound != null && nat.worldCup) {
      nat.worldCup.groups.forEach(function (g) {
        g.fixtures.forEach(function (gf2) {
          if (gf2.round === fixture.groupRound &&
              ((gf2.homeId === fixture.homeId && gf2.awayId === fixture.awayId))) {
            gf2.played = true;
            gf2.homeGoals = res.homeGoals;
            gf2.awayGoals = res.awayGoals;
          }
        });
      });
    }
    // Catat ke klasemen grup.
    if (fixture.groupRound != null && nat.comps[fixture.comp]) {
      var gf = nat.comps[fixture.comp].groupFixtures.find(function (g) {
        return g.round === fixture.groupRound &&
          ((g.homeId === fixture.homeId && g.awayId === fixture.awayId));
      });
      if (gf) {
        gf.played = true;
        gf.homeGoals = res.homeGoals;
        gf.awayGoals = res.awayGoals;
      }
      simGroupOthers(state, rng, fixture.comp, fixture.groupRound);
    }
    var outcome = applyNationalConsequences(state, rng, fixture, res, entries);
    var pointsDelta = updateRanking(state, oppTeam, outcome.gf, outcome.ga, fixture.comp);
    var summary = {
      id: fixture.id, season: state.season, comp: fixture.comp, stage: fixture.stage,
      label: fixture.label, homeId: fixture.homeId, awayId: fixture.awayId,
      opponentId: fixture.opponentId, opponentName: fixture.opponentName,
      homeGoals: res.homeGoals, awayGoals: res.awayGoals,
      penalties: res.penalties || null,
      scorers: res.scorers.filter(function (s) { return s.clubId === 'nat-' + myId(state); })
        .map(function (s) { return s.name + ' ' + s.minute + "'"; }),
      rankingAfter: nat.ranking, pointsDelta: Math.round(pointsDelta * 10) / 10
    };
    nat.results.unshift(summary);
    nat.results = nat.results.slice(0, 60);

    // Kepercayaan federasi + rating manajer (hanya bila user pelatih).
    if (nat.coach) {
      var expectedWin = idnTeam.strength >= oppTeam.strength - 2;
      var confDelta = outcome.won ? (expectedWin ? 3 : 7)
        : outcome.drew ? (expectedWin ? -2 : 2) : (expectedWin ? -7 : -3);
      if (fixture.comp !== 'friendly') confDelta *= 1.5;
      nat.federationConfidence = clamp(nat.federationConfidence + confDelta, 0, 100);
      if (MG.adjustManagerRating) {
        var expected = 1 / (1 + Math.pow(10, (oppTeam.strength - idnTeam.strength) / 12));
        var actual = outcome.won ? 1 : outcome.drew ? 0.5 : 0;
        MG.adjustManagerRating(state,
          (actual - expected) * (fixture.comp === 'friendly' ? 0.5 : 0.9),
          (outcome.won ? 'Menang' : outcome.drew ? 'Imbang' : 'Kalah') + ' ' +
          outcome.gf + '-' + outcome.ga + ' bersama Timnas ' + myTeam(state).name + ' vs ' + oppTeam.name);
      }
      if (!outcome.won && !outcome.drew && expectedWin) nat.pressure += 1;
      else if (outcome.won) nat.pressure = Math.max(0, nat.pressure - 1);
    }
    var big = fixture.comp !== 'friendly' || outcome.won && oppTeam.strength >= 76 ||
      (!outcome.won && !outcome.drew && oppTeam.strength <= 68);
    news(state,
      myTeam(state).name + ' ' + outcome.gf + '-' + outcome.ga + ' ' + oppTeam.name +
        (res.penalties ? ' (penalti ' + res.penalties + ')' : ''),
      fixture.label + '. ' + (summary.scorers.length
        ? 'Gol ' + myTeam(state).name + ': ' + summary.scorers.join(', ') + '. ' : '') +
      'Ranking FIFA kini ' + nat.ranking + ' (' + Math.round(nat.points) + ' poin, ' +
      (pointsDelta >= 0 ? '+' : '') + summary.pointsDelta + ').' +
      (nat.coach ? ' Kepercayaan federasi ' + Math.round(nat.federationConfidence) + '%.' : ''),
      outcome.won ? 'good' : outcome.drew ? 'info' : 'warn',
      big ? 'penting' : 'rutin');

    progressCompetition(state, rng, fixture, outcome);

    // Pemecatan federasi: tekanan berkelanjutan, bukan satu hasil buruk.
    if (nat.coach && state.gameMode !== 'sandbox' &&
        ((nat.federationConfidence <= 12 && nat.pressure >= 3) || nat.pressure >= 6)) {
      sackNational(state, 'Target federasi berulang kali gagal dan kepercayaan federasi ' +
        'tinggal ' + Math.round(nat.federationConfidence) + '%.');
    } else if (nat.coach && nat.federationConfidence < 30 && !nat.warned) {
      nat.warned = true;
      news(state, 'Federasi memberi peringatan ke pelatih ' + myTeam(state).name,
        'Kepercayaan federasi ' + Math.round(nat.federationConfidence) +
        '%. Hasil berikutnya menentukan masa depan Anda di timnas.', 'warn', 'penting');
    }
    if (nat.federationConfidence >= 45) nat.warned = false;

    nat.squadFor = null;
    // Konferensi pers pasca-laga Garuda untuk hasil besar (V2.5.4).
    if (nat.coach && MG.maybeCreateNationalPostPress) {
      MG.maybeCreateNationalPostPress(state, fixture, outcome.gf, outcome.ga);
    }
    if (MG.saveRng) MG.saveRng(state, rng);
    return {
      match: { homeId: res.homeId, awayId: res.awayId, knockout: fixture.knockout },
      res: res, label: fixture.label, date: null, national: true, env: natEnv,
      homeName: home.club.name, awayName: away.club.name,
      homeShort: home.club.short, awayShort: away.club.short,
      homeSquad: home.squad, awaySquad: away.squad,
      fixture: fixture, summary: summary
    };
  };

  // Tick mingguan dari weeklyProcess: mainkan fixture yang jatuh tempo,
  // tawarkan kursi timnas bila layak, ingatkan jendela berikutnya.
  MG.nationalWeeklyTick = function (state, rng) {
    var nat = MG.ensureNational(state);
    if (state.seasonOver) return;
    // V2.9.11: laga latar timnas lain tiap dua pekan menggerakkan
    // poin FIFA dunia (sekali per matchday, dijaga lastBgMd).
    var frTick = MG.ensureFifaRanking(state);
    if (frTick && state.matchdayIndex > 0 && state.matchdayIndex % 2 === 0 &&
        frTick.lastBgMd !== state.matchdayIndex) {
      frTick.lastBgMd = state.matchdayIndex;
      MG.advanceFifaBackground(state, rng, 12);
    }
    var due = nat.fixtures.filter(function (f) {
      return !f.played && f.season === state.season && state.matchdayIndex >= f.dueMd;
    }).sort(function (a, b) { return a.slot - b.slot; });
    due.forEach(function (f) { MG.playNationalFixture(state, f.id); });
    // Piala Dunia latar (Indonesia tidak lolos / sudah gugur): satu
    // tahap per pekan mulai paruh akhir musim, selesai sebelum akhir.
    if (nat.worldCup && nat.worldCup.background && !nat.worldCup.finished &&
        state.matchdayIndex >= 18) {
      MG.simWorldCupBackgroundStage(state, rng);
    }
    // Tawaran federasi: sekali per musim dievaluasi (paruh awal musim),
    // atau langsung bila rating melonjak melewati ambang.
    if (!nat.coach && !(nat.offers && nat.offers.length) && nat.declinedSeason !== state.season &&
        nat.offerCheckedSeason !== state.season &&
        (state.matchdayIndex >= 10 || managerRating(state) >= 60)) {
      nat.offerCheckedSeason = state.season;
      MG.offerNationalJob(state, false);
    }
    var next = MG.nextNationalFixture(state);
    if (nat.coach && next && next.dueMd - state.matchdayIndex === 2 &&
        nat.lastWindowNews !== next.id) {
      nat.lastWindowNews = next.id;
      news(state, 'FIFA matchday dekat: ' + myTeam(state).name + ' vs ' + next.opponentName,
        next.label + ' dimainkan setelah ' + MG.pekanLabel(next.dueMd) + ' klub' +
        '. Pastikan skuad panggilan 23-26 pemain sudah dipilih di menu Timnas.',
        'info', 'penting');
    }
  };
  MG.nationalNextSeason = function (state) {
    var nat = MG.ensureNational(state);
    // V2.9.11: snapshot awal musim untuk gerakan ranking FIFA.
    if (MG.snapshotFifaRanking) MG.snapshotFifaRanking(state);
    // planSeason dipanggil ensureNational karena seasonPlanned berubah;
    // di sini cukup reset penanda musiman.
    nat.offerCheckedSeason = null;
    nat.warned = false;
    if (cycleIndex(state.season) === 0) {
      nat.wcqStage3 = false;
      nat.worldCupQualified = false;
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = MG;
})(typeof window !== 'undefined' ? window : globalThis);
