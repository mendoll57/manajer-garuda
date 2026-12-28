// state.js — karier multi-negara: kalender dinamis, liga semua negara,
// piala domestik, kontinental (ACL Elite/Two, ASEAN, UCL/UEL/UECL),
// promosi-degradasi, trofi, ekonomi per liga. Save v2.
(function (root) {
  'use strict';
  var MG = root.MG = root.MG || {};
  var clamp = MG.clamp;

  MG.DIFFICULTY = {
    mudah: { label: 'Mudah', money: 1.5, aiBonus: -0.6, boardPatience: 1.4 },
    normal: { label: 'Normal', money: 1, aiBonus: 0.7, boardPatience: 1 },
    sulit: { label: 'Sulit', money: 0.65, aiBonus: 1.7, boardPatience: 0.7 }
  };

  function nextIdFactory(state) {
    return function (p) { state.nextId = (state.nextId || 1) + 1; return p + state.nextId; };
  }
  MG.nextIdFactory = nextIdFactory;
  MG.clubData = function (id) { return MG.CLUB_REG[id]; };
  MG.MIN_SQUAD = 18;
  // Keanggotaan liga mengikuti save (hasil promosi/degradasi), bukan data bawaan.
  MG.BASE_LEAGUE = {};
  MG.syncLeagues = function (state) {
    Object.keys(MG.CLUB_REG).forEach(function (id) {
      if (!MG.BASE_LEAGUE[id]) MG.BASE_LEAGUE[id] = MG.CLUB_REG[id].leagueId;
      MG.CLUB_REG[id].leagueId = MG.BASE_LEAGUE[id];
    });
    Object.keys((state && state.leaguesState) || {}).forEach(function (lid) {
      state.leaguesState[lid].clubIds.forEach(function (id) { if (MG.CLUB_REG[id]) MG.CLUB_REG[id].leagueId = lid; });
    });
  };
  MG.allClubData = function () { return MG.CLUB_REG; };
  MG.rng = function (state) { return new MG.RNG(state.rngState || state.seed || 1); };
  MG.saveRng = function (state, rng) { state.rngState = rng.s; };
  MG.addNews = function (state, text, kind) {
    state.news.unshift({ text: text, kind: kind || 'info', season: state.season, md: state.matchdayIndex });
    state.news = state.news.slice(0, 60);
  };
  MG.logFinance = function (state, label, amount) {
    state.financeLog.unshift({ label: label, amount: Math.round(amount), season: state.season, md: state.matchdayIndex });
    state.financeLog = state.financeLog.slice(0, 80);
  };
  MG.monthlyWageBill = function (state, clubId) {
    if (!state.clubs[clubId]) return 0;
    var players = state.clubs[clubId].squad.reduce(function (s, p) { return s + p.wage; }, 0);
    if (clubId === state.userClubId && state.staff) {
      players += Object.values(state.staff).reduce(function (s, st) { return s + st.wage; }, 0);
    }
    return players;
  };
  MG.userLeague = function (state) { return MG.LEAGUE_REG[state.leagueId]; };
  MG.userCountry = function (state) { return MG.COUNTRY_REG[state.countryId]; };

  function ensureSquad(state, rng, clubId) {
    if (state.clubs[clubId]) return state.clubs[clubId];
    var c = MG.clubData(clubId);
    var nextId = nextIdFactory(state);
    state.clubs[clubId] = {
      id: clubId, elo: 1500 + (c.strength - 70) * 14,
      squad: MG.makeSquad(rng, c, nextId), form: []
    };
    return state.clubs[clubId];
  }
  MG.ensureSquad = ensureSquad;

  // Urutan klub per negara untuk alokasi awal: reputasi (musim sebelumnya).
  function repOrder(clubIds) {
    return clubIds.slice().sort(function (a, b) { return MG.clubData(b).strength - MG.clubData(a).strength; });
  }

  // Alokasi kontinental dari urutan akhir tiap liga + juara piala.
  // order: {countryId: [clubId urut klasemen]}, cupWinners {countryId: clubId}
  MG.allocateContinental = function (order, cupWinners) {
    var alloc = { aclElite: [], aclTwo: [], asean: [], ucl: [], uel: [], uecl: [] };
    var used = {};
    function take(comp, ids, n, allowUsed) {
      var got = 0;
      for (var i = 0; i < ids.length && got < n; i++) {
        if (alloc[comp].indexOf(ids[i]) >= 0) continue;
        if (!used[ids[i]] || allowUsed) { used[ids[i]] = comp; alloc[comp].push(ids[i]); got++; }
      }
    }
    function ord(cid) { return order[cid] || []; }
    var east = { jpn: ['vissel','kawasaki','machida','gamba'], kor: ['ulsan','jeonbuk','seoul'],
      chn: ['shanghaiport','chengdu','beijing'], aus: ['melbournecity'] };
    // ACL Elite Timur 16: THA3 MYS1 JPN4 KOR3 CHN3 AUS1 VIE1(prelim dimenangkan)
    take('aclElite', ord('tha'), 3); take('aclElite', ord('mys'), 1);
    take('aclElite', east.jpn, 4); take('aclElite', east.kor, 3);
    take('aclElite', east.chn, 3); take('aclElite', east.aus, 1);
    take('aclElite', ord('vie'), 1);
    // ACL Two 16: IDN1 THA1 MYS1 VIE1 SGP2 PHL1 + wakil berikutnya + Asia Timur sisa
    take('aclTwo', ord('idn'), 1); take('aclTwo', ord('tha'), 1);
    take('aclTwo', ord('mys'), 1); take('aclTwo', ord('vie'), 1);
    take('aclTwo', ord('sgp'), 2); take('aclTwo', ord('phl'), 1);
    take('aclTwo', [cupWinners.idn, cupWinners.tha, cupWinners.mys, cupWinners.vie].filter(Boolean), 4);
    take('aclTwo', ord('vie'), 1); take('aclTwo', ord('mys'), 1);
    take('aclTwo', ord('sgp'), 1); take('aclTwo', ord('phl'), 1);
    // ASEAN Club Championship 12: IDN2 THA2 MYS2 VIE2 SGP1 PHL1 + 2 wakil berikutnya
    take('asean', ord('idn'), 2, true); take('asean', ord('tha'), 2, true);
    take('asean', ord('mys'), 2, true); take('asean', ord('vie'), 2, true);
    take('asean', ord('sgp'), 1, true); take('asean', ord('phl'), 1, true);
    take('asean', ord('sgp'), 1, true); take('asean', ord('phl'), 1, true);
    // Eropa: UCL 32 (ENG/ESP/ITA/GER 4, FRA 3 + EPS/juara piala + berikutnya)
    take('ucl', ord('eng'), 5); take('ucl', ord('esp'), 5);
    take('ucl', ord('ita'), 4); take('ucl', ord('ger'), 4); take('ucl', ord('fra'), 4);
    take('ucl', [cupWinners.eng, cupWinners.esp, cupWinners.ita, cupWinners.ger, cupWinners.fra].filter(Boolean), 5);
    ['eng','esp','ita','ger','fra'].forEach(function (cid) { take('ucl', ord(cid), 2); });
    alloc.ucl = alloc.ucl.slice(0, 32);
    // UEL 16, UECL 16 dari urutan berikutnya
    ['eng','esp','ita','ger','fra'].forEach(function (cid) { take('uel', ord(cid), 4); });
    alloc.uel = alloc.uel.slice(0, 16);
    ['eng','esp','ita','ger','fra'].forEach(function (cid) { take('uecl', ord(cid), 4); });
    alloc.uecl = alloc.uecl.slice(0, 16);
    return alloc;
  };

  MG.newCareer = function (opts) {
    MG.syncLeagues(null);
    var rng = new MG.RNG(opts.seed || Math.floor(Math.random() * 1e9));
    var club = MG.clubData(opts.clubId);
    var country = MG.COUNTRY_REG[club.countryId];
    var league = MG.LEAGUE_REG[club.leagueId];
    var state = {
      version: 2, seed: rng.s, nextId: 1,
      manager: opts.manager || 'Bos', difficulty: opts.difficulty || 'normal',
      userClubId: opts.clubId, countryId: club.countryId, leagueId: club.leagueId,
      division: league.tier, season: 2026,
      matchdayIndex: 0, balance: 0, confidence: 70, warnings: 0, failedSeasons: 0,
      clubs: {}, leagueIds: league.clubIds.slice(), leaguesState: {},
      fixtures: [], results: [], cup: null, continental: {},
      staff: null, staffMarket: [], freeAgents: [], news: [], history: [],
      trophies: [], championsLog: [],
      tactics: { formation: '4-3-3', pressing: 'sedang', tempo: 'sedang', line: 'sedang', width: 'sedang', mentality: 'seimbang' },
      lineupOverride: {}, trainingFocus: 'seimbang', ticketPrice: club.ticket,
      facilities: { training: 2, academy: 2, medical: 2, stadium: 2, commercial: 2 },
      facilityQueue: [], sponsor: null, apparel: null, board: null,
      financeLog: [], transferLog: [], seasonOver: false, sacked: false, jobOffer: null,
      youthMinutes: 0, lastReport: null, pendingOffer: null, seasonSummary: null
    };
    var nextId = nextIdFactory(state);
    var diff = MG.DIFFICULTY[state.difficulty];

    // Semua liga dunia: keanggotaan + hasil ringkas (simulasi cepat).
    MG.COUNTRIES.forEach(function (ct) {
      ct.leagues.forEach(function (l) {
        state.leaguesState[l.id] = { clubIds: l.clubIds.slice(), results: [], round: 0 };
      });
    });
    // Skuat penuh hanya liga user (+ lawan piala/kontinental saat dibutuhkan).
    state.leagueIds.forEach(function (id) { ensureSquad(state, rng, id); });
    state.staff = MG.makeStaffTeam(rng, club, nextId);
    state.staffMarket = MG.makeStaffMarket(rng, nextId, club.econ);
    for (var i = 0; i < 14; i++) {
      var pos = rng.pick(['GK','DF','DF','MF','MF','FW']);
      state.freeAgents.push(MG.makePlayer(rng, {
        id: nextId('p'), name: MG.playerName(rng), pos: pos, role: 'squad',
        strength: clamp(club.strength + rng.range(-6, 2), 45, 92), econ: club.econ,
        nat: rng.chance(0.6) ? country.natCode : rng.pick(['BRA','ARG','NGA','FRA','JPN','KOR'])
      }));
    }
    // Dana awal skala ekonomi liga.
    state.balance = Math.round((8 + club.fan * 2.2 + (club.strength - 66) * 0.8) * 1e9 * club.econ * diff.money);
    var commercial = state.staff.commercial.rating;
    var sp = opts.sponsor || MG.SPONSORS[0];
    state.sponsor = { name: sp.name, years: sp.years,
      perSeason: Math.round(sp.base * Math.pow(club.econ, 0.8) * (0.45 + club.fan * 0.06) * (0.8 + commercial / 250)), paidThisSeason: 0 };
    var ap = opts.apparel || MG.APPAREL[0];
    state.apparel = { name: ap.name,
      perSeason: Math.round(ap.base * Math.pow(club.econ, 0.8) * (0.6 + club.fan * 0.08) * (0.85 + commercial / 300)), paidThisSeason: 0 };

    var sorted = repOrder(state.leagueIds);
    var expected = sorted.indexOf(opts.clubId) + 1;
    state.board = {
      targetPos: clamp(expected + (state.difficulty === 'mudah' ? 3 : state.difficulty === 'sulit' ? 0 : 2), 1, state.leagueIds.length - 1),
      wageBudget: Math.round(MG.monthlyWageBill(state, opts.clubId) * 1.25),
      youthTarget: 900
    };
    // Alokasi kontinental musim pertama dari reputasi musim sebelumnya.
    var order = {};
    MG.COUNTRIES.forEach(function (ct) {
      var top = ct.leagues[0];
      order[ct.id] = repOrder(state.leaguesState[top.id].clubIds);
    });
    state.continentalAlloc = MG.allocateContinental(order, {});
    MG.buildSeason(state, rng);
    MG.addNews(state, 'Selamat datang di ' + club.name + ', ' + state.manager + '! Kompetisi: ' + league.name + ' (' + country.name + '), ' +
      state.leagueIds.length + ' tim. Target dewan: finis peringkat ' + state.board.targetPos + ' atau lebih baik, gaji di bawah ' +
      MG.fmtRp(state.board.wageBudget) + '/bulan, ' + state.board.youthTarget + ' menit pemain U-21.');
    var comps = Object.keys(state.continental).filter(function (k) { return state.continental[k].qualified; })
      .map(function (k) { return state.continental[k].name; });
    MG.addNews(state, comps.length
      ? 'Musim ini tim Anda bermain di: ' + league.name + ', ' + country.cup.name + ', dan ' + comps.join(', ') + '.'
      : 'Musim ini tim Anda bermain di ' + league.name + ' dan ' + country.cup.name + '. Finis zona kontinental untuk lolos musim depan.');
    MG.saveRng(state, rng);
    return state;
  };

  MG.staffEffects = function (state) {
    var s = state.staff;
    return {
      commercial: s.commercial.rating, coach: s.headcoach.rating, assistant: s.assistant.rating,
      gk: s.gkcoach.rating, fitness: s.fitness.rating, physio: s.physio.rating,
      scout: s.scout.rating, academy: s.academy.rating,
      analyst: s.analyst.rating, ops: s.ops.rating,
      sponsorMult: 0.8 + s.commercial.rating / 250,
      occupancyBonus: (s.commercial.rating - 55) * 0.0018,
      merchMult: 0.7 + s.commercial.rating / 160,
      devMult: 0.65 + s.headcoach.rating / 130 + s.assistant.rating / 400 + state.facilities.training * 0.06,
      gkDevMult: 0.7 + s.gkcoach.rating / 140,
      injuryRisk: clamp(1.25 - s.physio.rating / 160 - state.facilities.medical * 0.05, 0.45, 1.3),
      recoveryBonus: s.physio.rating >= 75 ? 1 : 0,
      staminaRecovery: 8 + s.fitness.rating / 9,
      scoutError: Math.max(0, Math.round((82 - s.scout.rating) / 7)),
      analystBonus: (s.analyst.rating - 55) * 0.012,
      opsCostMult: clamp(1.18 - s.ops.rating / 220, 0.72, 1.15),
      travelMult: clamp(1.2 - s.ops.rating / 200, 0.7, 1.15),
      academyQuality: 52 + s.academy.rating * 0.22 + state.facilities.academy * 2.2
    };
  };

  function iso(d) { return d.toISOString().slice(0, 10); }
  function shuffle(rng, arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rng.next() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  // Kalender dinamis: liga mingguan Agu-Mei, piala + kontinental midweek,
  // jeda internasional (Sep, Okt, Nov, Mar) menggeser pekan liga.
  MG.buildSeason = function (state, rng) {
    var league = MG.userLeague(state);
    var country = MG.userCountry(state);
    var rounds = MG.roundRobin(state.leagueIds);
    var fixtures = [];
    var start = new Date(Date.UTC(state.season, 7, 8));
    var times = ['15:30', '19:00', '19:30', '20:00'];
    var leagueDates = [];
    rounds.forEach(function (round, i) {
      var date = new Date(start.getTime() + i * 7 * 864e5);
      if (i >= 5) date = new Date(date.getTime() + 7 * 864e5);   // jeda Sep
      if (i >= 10) date = new Date(date.getTime() + 7 * 864e5);  // jeda Okt
      if (i >= 15) date = new Date(date.getTime() + 14 * 864e5); // jeda Nov + akhir tahun
      if (i >= 27) date = new Date(date.getTime() + 7 * 864e5);  // jeda Mar
      leagueDates.push(date);
      fixtures.push({
        type: 'liga', round: i + 1, date: iso(date),
        label: league.name + ' Pekan ' + (i + 1),
        matches: round.map(function (m, j) {
          var d = new Date(date.getTime() + (j % 3) * 864e5);
          return { homeId: m[0], awayId: m[1], date: iso(d), time: times[(i + j) % times.length], played: false, result: null };
        })
      });
    });
    function midweek(afterRound) {
      var base = leagueDates[Math.min(afterRound, leagueDates.length - 1)];
      return iso(new Date(base.getTime() + 3 * 864e5));
    }
    // Piala domestik: 16 tim (kasta 1 + 2 bila ada), user selalu ikut bila tier<=2.
    var cupPool = [];
    country.leagues.slice(0, 2).forEach(function (l) {
      cupPool = cupPool.concat(state.leaguesState[l.id].clubIds);
    });
    cupPool = repOrder(cupPool).slice(0, 16);
    var userInCup = league.tier <= 2;
    if (userInCup && cupPool.indexOf(state.userClubId) < 0) cupPool[15] = state.userClubId;
    state.cup = { name: country.cup.name, prize: country.cup.prize, qualified: userInCup,
      alive: cupPool, winner: null, results: [], stage: '16 Besar' };
    if (userInCup) {
      cupPool.forEach(function (id) { ensureSquad(state, rng, id); });
      var cupLabels = ['16 Besar', 'Perempat Final', 'Semifinal', 'Final'];
      [4, 12, 22, 30].forEach(function (after, idx) {
        fixtures.push({ type: 'piala', round: idx + 1, date: midweek(after),
          label: country.cup.name + ' ' + cupLabels[idx], matches: [], generated: false });
      });
    }
    // Kontinental sesuai wilayah.
    state.continental = {};
    var compIds = country.region === 'asia' ? ['aclElite', 'aclTwo', 'asean'] : ['ucl', 'uel', 'uecl'];
    compIds.forEach(function (cid) {
      var def = MG.CONTINENTAL[cid];
      var participants = (state.continentalAlloc[cid] || []).slice(0, def.teams);
      var qualified = participants.indexOf(state.userClubId) >= 0;
      var comp = { id: cid, name: def.name, prize: def.prize, qualified: qualified,
        participants: participants, groups: [], groupResults: [], alive: [], winner: null,
        results: [], stage: 'Fase Grup' };
      state.continental[cid] = comp;
      if (!qualified || participants.length < def.teams) return;
      participants.forEach(function (id) { ensureSquad(state, rng, id); });
      // Undian grup: pot berdasarkan reputasi, snake.
      var seeded = repOrder(participants);
      var groups = [];
      for (var g = 0; g < def.groups; g++) groups.push([]);
      seeded.forEach(function (id, i) {
        var row = Math.floor(i / def.groups);
        var col = row % 2 === 0 ? i % def.groups : def.groups - 1 - (i % def.groups);
        groups[col].push(id);
      });
      comp.groups = groups;
      // 6 matchday grup.
      var groupRounds = groups.map(function (grp) { return MG.roundRobin(grp); });
      var afterRounds = [3, 7, 11, 15, 19, 23];
      for (var r = 0; r < 6; r++) {
        var matches = [];
        groupRounds.forEach(function (gr, gi) {
          (gr[r] || []).forEach(function (m) {
            matches.push({ homeId: m[0], awayId: m[1], date: midweek(afterRounds[r]),
              time: '19:00', played: false, result: null, group: gi });
          });
        });
        fixtures.push({ type: 'kontinental', compId: cid, round: r + 1, date: midweek(afterRounds[r]),
          label: def.name + ' Fase Grup MD' + (r + 1), matches: matches, generated: true });
      }
      // Knockout: 16 besar (bila 32 tim) / QF / SF / Final, pasangan diundi setelah grup.
      var koStages = def.teams >= 32 ? ['16 Besar', 'Perempat Final', 'Semifinal', 'Final']
        : def.teams === 12 ? ['Semifinal', 'Final'] : ['Perempat Final', 'Semifinal', 'Final'];
      var koAfter = def.teams >= 32 ? [26, 29, 31, 33] : def.teams === 12 ? [28, 32] : [27, 30, 33];
      koStages.forEach(function (stage, idx) {
        fixtures.push({ type: 'kontinental', compId: cid, round: 10 + idx, date: midweek(koAfter[idx]),
          label: def.name + ' ' + stage, matches: [], generated: false, knockout: true, stage: stage });
      });
    });
    fixtures.sort(function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : 0; });
    state.fixtures = fixtures;
    state.results = [];
    state.matchdayIndex = 0;
    state.seasonOver = false;
    Object.keys(state.leaguesState).forEach(function (lid) {
      state.leaguesState[lid].results = [];
      state.leaguesState[lid].round = 0;
      delete state.leaguesState[lid].fixtures;
    });
  };

  MG.transferWindowOpen = function (state) {
    var league = MG.userLeague(state);
    var md = state.fixtures[state.matchdayIndex];
    var dateStr = md ? md.date : state.season + '-08-01';
    var parts = dateStr.split('-');
    var month = parseInt(parts[1], 10), day = parseInt(parts[2], 10);
    return league.reg.transferWindows.some(function (w) {
      var cur = month * 100 + day, from = w[0] * 100 + w[1], to = w[2] * 100 + w[3];
      return from <= to ? (cur >= from && cur <= to) : (cur >= from || cur <= to);
    });
  };
  MG.foreignCount = function (state, clubId) {
    var nat = MG.userCountry(state).natCode;
    return state.clubs[clubId].squad.filter(function (p) { return p.nat && p.nat !== nat; }).length;
  };

  function teamForMatch(state, rng, clubId, isUser, opponentId, compType) {
    var club = MG.clubData(clubId);
    ensureSquad(state, rng, clubId);
    var squad = state.clubs[clubId].squad;
    var tactics = isUser ? state.tactics
      : { formation: rng.pick(Object.keys(MG.FORMATIONS)), pressing: rng.pick(['rendah','sedang','tinggi']), tempo: 'sedang', line: 'sedang', width: 'sedang', mentality: 'seimbang' };
    var league = MG.LEAGUE_REG[club.leagueId];
    var country = MG.COUNTRY_REG[club.countryId];
    var xiOpts = league ? { maxForeign: league.reg.foreignPlay, homeNat: country.natCode, u23Min: league.reg.u23Min } : {};
    var team = isUser && MG.teamFor ? MG.teamFor(state, compType) : 'A';
    var picked = MG.pickXI(isUser && MG.teamPool ? MG.teamPool(state, squad, team, tactics.formation) : squad, tactics.formation, xiOpts);
    if (isUser && team === 'A') picked = MG.applyLineupOverride(state, picked, tactics.formation);
    if (MG.SHAPES) picked.xi.forEach(function (e, i) { var sh = MG.SHAPES[tactics.formation][i]; if (sh && sh[0] && e.slot === MG.FORMATIONS[tactics.formation][i]) e.detail = sh[0]; });
    var bonusAtt = 0, bonusDef = 0, injuryRisk = 1;
    if (isUser) {
      var fx = MG.staffEffects(state);
      bonusAtt += (fx.coach - 60) * 0.02 + fx.analystBonus;
      bonusDef += (fx.coach - 60) * 0.015 + (fx.gk - 60) * 0.012;
      injuryRisk = fx.injuryRisk;
    } else {
      bonusAtt += MG.DIFFICULTY[state.difficulty].aiBonus;
      bonusDef += MG.DIFFICULTY[state.difficulty].aiBonus;
    }
    return { club: club, squad: squad, tactics: tactics, xi: picked.xi, bench: picked.bench,
      bonusAtt: bonusAtt, bonusDef: bonusDef, injuryRisk: injuryRisk, travelFatigue: 0 };
  }

  MG.applyLineupOverride = function (state, picked, formation) {
    var slots = MG.FORMATIONS[formation];
    var squad = state.clubs[state.userClubId].squad;
    var byId = {}; squad.forEach(function (p) { byId[p.id] = p; });
    var xi = picked.xi.slice();
    Object.keys(state.lineupOverride || {}).forEach(function (idx) {
      var pid = state.lineupOverride[idx], p = byId[pid];
      var i = parseInt(idx, 10);
      if (!p || p.injury > 0 || p.suspension > 0 || i >= slots.length || !xi[i]) return;
      var existing = xi.findIndex(function (e) { return e.player.id === pid; });
      if (existing >= 0 && existing !== i) {
        var tmp = xi[existing].player;
        xi[existing] = { player: xi[i].player, slot: xi[existing].slot };
        xi[i] = { player: tmp, slot: slots[i] };
      } else if (existing < 0) xi[i] = { player: p, slot: slots[i] };
    });
    var inXi = {}; xi.forEach(function (e) { inXi[e.player.id] = 1; });
    var bench = squad.filter(function (p) { return !inXi[p.id] && p.injury <= 0 && p.suspension <= 0; })
      .sort(function (a, b) { return b.rating - a.rating; }).slice(0, 9);
    return { xi: xi, bench: bench };
  };

  function applyMatchConsequences(state, rng, match, res) {
    var elo = MG.eloUpdate(state.clubs[match.homeId].elo, state.clubs[match.awayId].elo,
      res.homeGoals > res.awayGoals ? 1 : res.homeGoals === res.awayGoals ? 0.5 : 0,
      Math.abs(res.homeGoals - res.awayGoals), 55);
    state.clubs[match.homeId].elo = elo[0]; state.clubs[match.awayId].elo = elo[1];
    [match.homeId, match.awayId].forEach(function (clubId, sideIdx) {
      var side = sideIdx === 0 ? 'H' : 'A';
      var won = sideIdx === 0 ? res.homeGoals > res.awayGoals : res.awayGoals > res.homeGoals;
      var drew = res.homeGoals === res.awayGoals;
      state.clubs[clubId].squad.forEach(function (p) {
        var started = res.startXi[side].indexOf(p.id) >= 0;
        var played = res.playedXi[side].indexOf(p.id) >= 0;
        var subIn = res.subs.some(function (s) { return s.inId === p.id; });
        if (started || subIn) {
          p.apps++; p.minutes += started ? 90 : 30;
          if (clubId === state.userClubId && p.age <= 21) state.youthMinutes += started ? 90 : 30;
          p.fitness = clamp(p.fitness - (sideIdx === 0 ? res.staminaCost.H : res.staminaCost.A) * rng.range(0.8, 1.2), 5, 100);
          p.morale = clamp(p.morale + (won ? 4 : drew ? 1 : -3) + rng.range(-1, 1), 5, 99);
          p.form = clamp(p.form + (won ? 3 : drew ? 0 : -2) + rng.range(-2, 2), 5, 99);
        } else if (p.injury <= 0 && p.suspension <= 0) {
          p.morale = clamp(p.morale - (p.rating >= 74 ? 1.6 : 0.6), 5, 99);
        }
        if (p.suspension > 0 && !played) p.suspension--;
      });
      res.scorers.filter(function (s) { return s.clubId === clubId; }).forEach(function (s) {
        var p = state.clubs[clubId].squad.find(function (x) { return x.id === s.playerId; });
        if (p) { p.goals++; p.morale = clamp(p.morale + 3, 5, 99); p.form = clamp(p.form + 3, 5, 99); }
      });
      res.cards.filter(function (c) { return c.clubId === clubId; }).forEach(function (c) {
        var p = state.clubs[clubId].squad.find(function (x) { return x.id === c.playerId; });
        if (!p) return;
        if (c.red) p.suspension = Math.max(p.suspension, 1);
        else {
          p.yellow++;
          if (p.yellow >= 5) {
            p.suspension = Math.max(p.suspension, 1); p.yellow = 0;
            if (clubId === state.userClubId) MG.addNews(state, p.name + ' kena akumulasi 5 kartu kuning, absen laga berikutnya.', 'warn');
          }
        }
      });
      res.injuries.filter(function (c) { return c.clubId === clubId; }).forEach(function (c) {
        var p = state.clubs[clubId].squad.find(function (x) { return x.id === c.playerId; });
        if (p) {
          var weeks = c.weeks;
          if (clubId === state.userClubId) weeks = Math.max(1, weeks - MG.staffEffects(state).recoveryBonus);
          p.injury = Math.max(p.injury, weeks);
          if (clubId === state.userClubId) MG.addNews(state, p.name + ' cedera, perkiraan pulih ' + weeks + ' pekan.', 'warn');
        }
      });
    });
    match.played = true; match.result = res;
  }

  MG.leagueTable = function (state, leagueId) {
    leagueId = leagueId || state.leagueId;
    var ls = state.leaguesState[leagueId];
    var league = MG.LEAGUE_REG[leagueId];
    var results = leagueId === state.leagueId
      ? state.results.filter(function (r) { return r.type === 'liga'; })
      : ls.results;
    return MG.computeTable(ls.clubIds, results, league.reg.tiebreak);
  };

  MG.matchdayFinance = function (state, rng, match, res) {
    var club = MG.clubData(state.userClubId);
    var fx = MG.staffEffects(state);
    var table = MG.leagueTable(state);
    var pos = table.findIndex(function (t) { return t.id === state.userClubId; }) + 1 || 10;
    var formBoost = 0;
    state.results.filter(function (r) { return r.homeId === state.userClubId || r.awayId === state.userClubId; })
      .slice(-5).forEach(function (r) {
        var gf = r.homeId === state.userClubId ? r.homeGoals : r.awayGoals;
        var ga = r.homeId === state.userClubId ? r.awayGoals : r.homeGoals;
        formBoost += gf > ga ? 0.02 : gf === ga ? 0.005 : -0.015;
      });
    var opp = MG.clubData(match.awayId);
    var derby = club.rival === match.awayId;
    var priceFactor = clamp(club.ticket / Math.max(state.ticketPrice, 1000), 0.55, 1.5);
    var occupancy = clamp(0.04 + club.fan * 0.018 + (19 - pos) * 0.004 + formBoost + fx.occupancyBonus
      + state.facilities.stadium * 0.015 + (derby ? 0.16 : 0) + (opp.fan >= 8 ? 0.06 : 0), 0.06, 0.97) * priceFactor;
    occupancy = clamp(occupancy, 0.04, 0.98);
    var attendance = Math.round(club.cap * occupancy);
    var ticketIncome = attendance * state.ticketPrice;
    var merch = Math.round(attendance * 7000 * club.econ * fx.merchMult * (0.7 + state.facilities.commercial * 0.12));
    var opsCost = Math.round((60e6 + club.cap * 2500) * club.econ * (0.5 + club.fan * 0.07) * fx.opsCostMult);
    var net = ticketIncome + merch - opsCost;
    state.balance += net;
    MG.logFinance(state, 'Laga kandang vs ' + opp.name + ' (' + MG.fmtNum(attendance) + ' penonton, okupansi ' + Math.round(occupancy * 100) + '%)', net);
    return { attendance: attendance, occupancy: occupancy, ticketIncome: ticketIncome, merch: merch, opsCost: opsCost, net: net, derby: derby };
  };

  // Simulasi cepat liga lain: Poisson dari selisih kekuatan.
  var leagueFixtureCache = {};
  function leagueFixtures(ls) {
    var key = ls.clubIds.join(',');
    if (!leagueFixtureCache[key]) leagueFixtureCache[key] = MG.roundRobin(ls.clubIds);
    return leagueFixtureCache[key];
  }
  function quickRound(state, rng, leagueId) {
    var ls = state.leaguesState[leagueId];
    if (!ls) return;
    var fixtures = leagueFixtures(ls);
    if (ls.round >= fixtures.length) return;
    var round = fixtures[ls.round];
    round.forEach(function (m) {
      var h = MG.clubData(m[0]), a = MG.clubData(m[1]);
      var lh = clamp(1.35 * Math.exp((h.strength - a.strength + 2.6) / 14), 0.15, 3.8);
      var la = clamp(1.12 * Math.exp((a.strength - h.strength) / 14), 0.12, 3.4);
      ls.results.push({ homeId: m[0], awayId: m[1], homeGoals: rng.poisson(lh), awayGoals: rng.poisson(la) });
    });
    ls.round++;
  }
  MG.quickRound = quickRound;
  function advanceOtherLeagues(state, rng) {
    Object.keys(state.leaguesState).forEach(function (lid) {
      if (lid !== state.leagueId) quickRound(state, rng, lid);
    });
  }

  MG.weeklyProcess = function (state, rng) {
    var fx = MG.staffEffects(state);
    var club = MG.clubData(state.userClubId);
    state.clubs[state.userClubId].squad.forEach(function (p) {
      if (p.injury > 0) p.injury = Math.max(0, p.injury - 1);
      p.fitness = clamp(p.fitness + fx.staminaRecovery + rng.range(-2, 3), 5, 100);
      var devChance = 0;
      if (p.age <= 23 && p.rating < p.potential) devChance = 0.10 * fx.devMult * (p.minutes > 300 ? 1.5 : 0.7);
      else if (p.age <= 27 && p.rating < p.potential) devChance = 0.035 * fx.devMult;
      if (state.trainingFocus === 'pemuda' && p.age <= 21) devChance *= 1.7;
      if (p.pos === 'GK') devChance *= fx.gkDevMult / Math.max(fx.devMult, 0.1);
      if (rng.chance(devChance)) {
        p.rating++; p.value = MG.valueFor(p, club.econ);
        if (p.age <= 21) MG.addNews(state, p.name + ' berkembang di latihan, rating naik jadi ' + p.rating + '.', 'good');
      }
      if (p.age >= 32 && rng.chance(0.05)) { p.rating = Math.max(45, p.rating - 1); p.value = MG.valueFor(p, club.econ); }
      p.morale = clamp(p.morale + (fx.assistant - 60) * 0.01, 5, 99);
    });
    Object.keys(state.clubs).forEach(function (id) {
      if (id === state.userClubId) return;
      state.clubs[id].squad.forEach(function (p) {
        if (p.injury > 0) p.injury--;
        p.fitness = clamp(p.fitness + 12, 5, 100);
      });
    });
    state.facilityQueue = state.facilityQueue.filter(function (q) {
      q.weeks--;
      if (q.weeks <= 0) {
        state.facilities[q.key] = Math.min(5, state.facilities[q.key] + 1);
        MG.addNews(state, 'Peningkatan fasilitas ' + q.key + ' selesai, level ' + state.facilities[q.key] + '.', 'good');
        return false;
      }
      return true;
    });
    var md = state.matchdayIndex;
    if (md > 0 && md % 4 === 0) {
      var wages = MG.monthlyWageBill(state, state.userClubId);
      state.balance -= wages;
      MG.logFinance(state, 'Gaji pemain + staff (bulanan)', -wages);
      var ops = Math.round((350e6 + club.fan * 90e6 + state.facilities.training * 60e6 + state.facilities.academy * 40e6) * Math.pow(club.econ, 0.65) * fx.opsCostMult);
      state.balance -= ops;
      MG.logFinance(state, 'Operasional klub, akademi, perjalanan', -ops);
      var merchMonthly = Math.round(club.fan * 40e6 * club.econ * fx.merchMult * (0.7 + state.facilities.commercial * 0.12));
      state.balance += merchMonthly;
      MG.logFinance(state, 'Merchandise & lisensi (Direktur Komersial)', merchMonthly);
      if (wages > state.board.wageBudget) {
        state.confidence = clamp(state.confidence - 3, 0, 100);
        MG.addNews(state, 'Dewan mengingatkan: gaji ' + MG.fmtRp(wages) + '/bulan melewati anggaran ' + MG.fmtRp(state.board.wageBudget) + '.', 'warn');
      }
    }
    if (md > 0 && md % 8 === 0 && md <= 40) {
      ['sponsor', 'apparel'].forEach(function (k) {
        var c = state[k]; if (!c) return;
        var pay = Math.round(c.perSeason / 4);
        state.balance += pay; c.paidThisSeason += pay;
        MG.logFinance(state, 'Termin ' + k + ' ' + c.name, pay);
      });
      var league = MG.userLeague(state);
      var tvTotal = league.reg.tvPool * (0.7 + club.fan * 0.05);
      var tvPay = Math.round(tvTotal / 4);
      state.balance += tvPay;
      MG.logFinance(state, 'Termin hak siar ' + league.name, tvPay);
    }
    if (state.balance < 0 && md % 4 === 0 && !state.sacked) {
      state.debtMonths = (state.debtMonths || 0) + 1;
      state.confidence = clamp(state.confidence - 8, 0, 100);
      MG.addNews(state, 'Kas klub minus (' + state.debtMonths + ' bulan berturut-turut). Jual pemain atau tekan pengeluaran.', 'warn');
      if (state.debtMonths >= 4) { state.sacked = true; MG.addNews(state, 'Klub krisis keuangan. Dewan memecat Anda.', 'bad'); }
    } else if (state.balance >= 0) state.debtMonths = 0;
    if (MG.transferWindowOpen(state) && rng.chance(0.45)) MG.generateIncomingOffer(state, rng);
    if (md === 20 && !state.jobOffer) {
      var table = MG.leagueTable(state);
      var pos = table.findIndex(function (t) { return t.id === state.userClubId; }) + 1;
      if (pos > 0 && pos <= state.board.targetPos - 3) {
        var country = MG.userCountry(state);
        var bigger = country.leagues[0].clubIds
          .map(function (id) { return MG.clubData(id); })
          .filter(function (c) { return c.strength > club.strength + 1 && c.id !== state.userClubId; });
        if (bigger.length) {
          var offerClub = rng.pick(bigger);
          state.jobOffer = { clubId: offerClub.id, clubName: offerClub.name };
          MG.addNews(state, offerClub.name + ' menawarkan kursi manajer untuk musim depan. Keputusan di akhir musim.', 'good');
        }
      }
    }
    var table2 = MG.leagueTable(state);
    var pos2 = table2.findIndex(function (t) { return t.id === state.userClubId; }) + 1;
    if (pos2 > 0 && table2[0] && table2[0].p >= 6) {
      var delta = pos2 <= state.board.targetPos ? 0.9 : pos2 <= state.board.targetPos + 3 ? -0.25 : -1.1;
      state.confidence = clamp(state.confidence + delta * MG.DIFFICULTY[state.difficulty].boardPatience, 0, 100);
      if (state.confidence < 30 && state.warnings === 0) { state.warnings = 1; MG.addNews(state, 'Dewan memberi peringatan pertama.', 'warn'); }
      if (state.confidence < 15 && state.warnings === 1) { state.warnings = 2; MG.addNews(state, 'Peringatan terakhir dari dewan.', 'warn'); }
      if (state.confidence <= 2) { state.sacked = true; MG.addNews(state, 'Dewan memecat Anda. Karier di klub ini berakhir.', 'bad'); }
    }
  };

  MG.generateIncomingOffer = function (state, rng) {
    var squad = state.clubs[state.userClubId].squad;
    var candidates = squad.filter(function (p) { return !p.loanFrom && (p.listed || p.rating >= 74); });
    if (!candidates.length) return;
    var p = rng.pick(candidates);
    var buyer = rng.pick(state.leagueIds.filter(function (id) { return id !== state.userClubId; }));
    var fee = Math.round(p.value * rng.range(0.85, 1.35) / 50e6) * 50e6;
    state.pendingOffer = { playerId: p.id, playerName: p.name, buyerId: buyer, buyerName: MG.clubData(buyer).name, fee: fee };
    MG.addNews(state, MG.clubData(buyer).name + ' menawar ' + p.name + ' sebesar ' + MG.fmtRp(fee) + '. Terima/tolak di menu Transfer.', 'offer');
  };

  function knockoutMatches(rng, pool, date) {
    var alive = shuffle(rng, pool);
    var matches = [];
    for (var k = 0; k + 1 < alive.length; k += 2) {
      matches.push({ homeId: alive[k], awayId: alive[k + 1], date: date, time: '19:00', played: false, result: null, knockout: true });
    }
    return matches;
  }

  // Lolos grup: 2 teratas tiap grup; ASEAN 12 tim: juara grup + runner-up terbaik.
  MG.groupQualifiers = function (comp) {
    var tables = comp.groups.map(function (grp, gi) {
      var res = comp.groupResults.filter(function (r) { return r.group === gi; });
      return MG.computeTable(grp, res, 'gd');
    });
    if (comp.groups.length === 3) {
      var winners = tables.map(function (t) { return t[0].id; });
      var runners = tables.map(function (t) { return t[1]; })
        .sort(function (a, b) { return b.pts - a.pts || (b.gf - b.ga) - (a.gf - a.ga) || b.gf - a.gf; });
      return winners.concat([runners[0].id]);
    }
    var out = [];
    tables.forEach(function (t) { out.push(t[0].id, t[1].id); });
    return out;
  };
  MG.groupTables = function (comp) {
    return comp.groups.map(function (grp, gi) {
      return MG.computeTable(grp, comp.groupResults.filter(function (r) { return r.group === gi; }), 'gd');
    });
  };

  MG.playNextMatchday = function (state) {
    if (state.seasonOver || state.sacked) return null;
    var rng = MG.rng(state);
    var md = state.fixtures[state.matchdayIndex];
    if (!md) { MG.endSeason(state, rng); MG.saveRng(state, rng); return null; }

    if (!md.generated) {
      if (md.type === 'piala') {
        md.matches = knockoutMatches(rng, state.cup.alive, md.date);
        md.generated = true;
      } else if (md.type === 'kontinental' && md.knockout) {
        var comp = state.continental[md.compId];
        if (!comp.alive.length) {
          comp.alive = MG.groupQualifiers(comp);
          comp.stage = md.stage;
          if (comp.qualified && comp.alive.indexOf(state.userClubId) >= 0) {
            MG.addNews(state, 'Lolos fase grup ' + comp.name + '! Babak berikutnya: ' + md.stage + '.', 'good');
          } else if (comp.qualified) {
            MG.addNews(state, 'Gugur di fase grup ' + comp.name + '.', 'warn');
          }
        }
        md.matches = knockoutMatches(rng, comp.alive, md.date);
        md.generated = true;
      }
    }

    var userReport = null;
    var winners = [];
    md.matches.forEach(function (match) {
      var isUser = match.homeId === state.userClubId || match.awayId === state.userClubId;
      var home = teamForMatch(state, rng, match.homeId, match.homeId === state.userClubId, match.awayId, md.type);
      var away = teamForMatch(state, rng, match.awayId, match.awayId === state.userClubId, match.homeId, md.type);
      var hc = MG.clubData(match.homeId), ac = MG.clubData(match.awayId);
      away.travelFatigue = hc.countryId !== ac.countryId ? 0.045 * (match.awayId === state.userClubId ? MG.staffEffects(state).travelMult : 1)
        : hc.island !== ac.island ? 0.035 : 0;
      var derby = hc.rival === match.awayId || ac.rival === match.homeId;
      var res = MG.simMatch(rng, home, away, { detail: isUser, derby: derby });
      if (match.knockout && res.homeGoals === res.awayGoals) {
        var homeWin = rng.chance(0.5 + (state.clubs[match.homeId].elo - state.clubs[match.awayId].elo) / 4000);
        res.penalties = homeWin ? '5-4' : '4-5';
        res.penaltyWinner = homeWin ? match.homeId : match.awayId;
        if (isUser) res.events.push({ minute: 90, type: 'pens', side: homeWin ? 'H' : 'A',
          text: 'Skor imbang, adu penalti dimenangkan ' + MG.clubData(res.penaltyWinner).name + ' ' + res.penalties + '.' });
      }
      applyMatchConsequences(state, rng, match, res);
      if (md.type === 'liga' && MG.cardTally) MG.cardTally(state, res);
      res.type = md.type; res.label = md.label; res.date = match.date || md.date;
      if (match.group != null) res.group = match.group;
      if (!isUser) {
        res = { homeId: res.homeId, awayId: res.awayId, homeGoals: res.homeGoals, awayGoals: res.awayGoals,
          type: res.type, label: res.label, date: res.date, group: res.group,
          penalties: res.penalties, penaltyWinner: res.penaltyWinner, scorers: res.scorers };
        match.result = res;
      }
      state.results.push(res);
      if (match.knockout) winners.push(res.penaltyWinner || (res.homeGoals > res.awayGoals ? match.homeId : match.awayId));
      if (isUser) {
        userReport = { match: match, res: res, label: md.label, date: match.date || md.date, finance: null };
        if (match.homeId === state.userClubId) {
          userReport.finance = MG.matchdayFinance(state, rng, match, res);
        } else {
          var travelCost = Math.round(160e6 * MG.clubData(state.userClubId).econ * MG.staffEffects(state).opsCostMult *
            (hc.countryId !== ac.countryId ? 2.2 : hc.island !== ac.island ? 1.8 : 1));
          state.balance -= travelCost;
          MG.logFinance(state, 'Perjalanan tandang ke ' + hc.city, -travelCost);
          userReport.travelCost = travelCost;
        }
        var userWon = (match.homeId === state.userClubId && res.homeGoals > res.awayGoals) ||
          (match.awayId === state.userClubId && res.awayGoals > res.homeGoals) ||
          res.penaltyWinner === state.userClubId;
        var userDrew = res.homeGoals === res.awayGoals && !res.penaltyWinner;
        state.confidence = clamp(state.confidence + (userWon ? 1.8 : userDrew ? 0.2 : -1.1), 0, 100);
        if (derby) MG.addNews(state, userWon ? 'Menang derby! Suporter berpesta.' : userDrew ? 'Derby berakhir imbang.' : 'Kalah di derby. Tekanan meningkat.', userWon ? 'good' : 'warn');
      }
    });

    if (md.type === 'liga') advanceOtherLeagues(state, rng);
    if (md.type === 'piala') {
      state.cup.alive = winners;
      state.cup.results = state.cup.results.concat(md.matches.map(function (m) { return m.result; }));
      if (winners.length === 1) MG.awardTrophy(state, state.cup.name, winners[0], state.cup.prize);
      state.cup.winner = winners.length === 1 ? winners[0] : state.cup.winner;
    }
    if (md.type === 'kontinental') {
      var comp2 = state.continental[md.compId];
      comp2.results = comp2.results.concat(md.matches.map(function (m) { return m.result; }));
      if (md.knockout) {
        comp2.alive = winners;
        if (winners.length === 1) {
          comp2.winner = winners[0];
          MG.awardTrophy(state, comp2.name, winners[0], comp2.prize);
        }
      } else {
        comp2.groupResults = comp2.groupResults.concat(md.matches.map(function (m) {
          var r = m.result;
          return { homeId: r.homeId, awayId: r.awayId, homeGoals: r.homeGoals, awayGoals: r.awayGoals, group: m.group };
        }));
      }
    }

    state.matchdayIndex++;
    MG.weeklyProcess(state, rng);
    state.lastReport = userReport;
    if (state.matchdayIndex >= state.fixtures.length && !state.seasonOver) MG.endSeason(state, rng);
    MG.saveRng(state, rng);
    return userReport;
  };

  MG.awardTrophy = function (state, compName, winnerId, prize) {
    state.championsLog.unshift({ season: state.season, comp: compName, winnerId: winnerId });
    if (winnerId === state.userClubId) {
      state.trophies.unshift({ season: state.season, comp: compName, clubId: winnerId });
      state.balance += prize;
      MG.logFinance(state, 'Hadiah juara ' + compName, prize);
      MG.addNews(state, 'JUARA ' + compName.toUpperCase() + '! Hadiah ' + MG.fmtRp(prize) + ' masuk kas. Trofi masuk kabinet.', 'good');
      state.confidence = clamp(state.confidence + 15, 0, 100);
    }
  };

  // Juara kompetisi yang user tidak ikuti: simulasi cepat dari peserta.
  function quickChampion(state, rng, participants) {
    var alive = participants.slice();
    while (alive.length > 1) {
      var next = [];
      for (var i = 0; i + 1 < alive.length; i += 2) {
        var a = MG.clubData(alive[i]), b = MG.clubData(alive[i + 1]);
        next.push(rng.chance(0.5 + (a.strength - b.strength) / 60) ? alive[i] : alive[i + 1]);
      }
      if (alive.length % 2) next.push(alive[alive.length - 1]);
      alive = next;
    }
    return alive[0];
  }

  MG.endSeason = function (state, rng) {
    state.seasonOver = true;
    // Selesaikan liga lain yang belum tuntas.
    Object.keys(state.leaguesState).forEach(function (lid) {
      while (state.leaguesState[lid].round < (state.leaguesState[lid].clubIds.length - 1) * 2) {
        if (lid === state.leagueId) break;
        quickRound(state, rng, lid);
      }
    });
    var league = MG.userLeague(state);
    var table = MG.leagueTable(state);
    var pos = table.findIndex(function (t) { return t.id === state.userClubId; }) + 1;
    var champion = table[0] ? table[0].id : null;
    if (champion) {
      state.championsLog.unshift({ season: state.season, comp: league.name, winnerId: champion });
      if (champion === state.userClubId) state.trophies.unshift({ season: state.season, comp: league.name, clubId: champion });
    }
    // Juara piala/kontinental yang tidak diikuti user.
    if (!state.cup.winner && state.cup.alive.length) {
      state.cup.winner = quickChampion(state, rng, state.cup.alive);
      state.championsLog.unshift({ season: state.season, comp: state.cup.name, winnerId: state.cup.winner });
    }
    Object.keys(state.continental).forEach(function (cid) {
      var comp = state.continental[cid];
      if (!comp.winner && comp.participants.length) {
        comp.winner = quickChampion(state, rng, comp.participants);
        state.championsLog.unshift({ season: state.season, comp: comp.name, winnerId: comp.winner });
      }
    });
    // Semua juara liga dunia tercatat.
    MG.COUNTRIES.forEach(function (ct) {
      ct.leagues.forEach(function (l) {
        if (l.id === state.leagueId) return;
        var t = MG.leagueTable(state, l.id);
        if (t[0]) state.championsLog.unshift({ season: state.season, comp: l.name, winnerId: t[0].id });
      });
    });
    var targetMet = pos <= state.board.targetPos;
    var wageOk = MG.monthlyWageBill(state, state.userClubId) <= state.board.wageBudget * 1.1;
    var youthOk = state.youthMinutes >= state.board.youthTarget;
    var scorers = [], bestPlayer = null;
    state.leagueIds.forEach(function (id) {
      if (!state.clubs[id]) return;
      state.clubs[id].squad.forEach(function (p) {
        if (p.goals > 0) scorers.push({ name: p.name, club: MG.clubData(id).name, clubId: id, goals: p.goals });
        var score = p.rating + p.goals * 0.8 + p.apps * 0.05;
        if (!bestPlayer || score > bestPlayer.score) bestPlayer = { name: p.name, club: MG.clubData(id).name, rating: p.rating, goals: p.goals, score: score };
      });
    });
    scorers.sort(function (a, b) { return b.goals - a.goals; });
    var summary = {
      season: state.season, leagueName: league.name, position: pos, champion: champion,
      cupName: state.cup.name, cupWinner: state.cup.winner,
      continentalWinners: Object.keys(state.continental).map(function (cid) {
        return { name: state.continental[cid].name, winner: state.continental[cid].winner };
      }),
      targetPos: state.board.targetPos, targetMet: targetMet, wageOk: wageOk, youthOk: youthOk,
      youthMinutes: state.youthMinutes, balance: state.balance,
      relegated: league.reg.releg ? table.slice(-league.reg.releg).map(function (t) { return t.id; }) : [],
      promoted: league.reg.promo ? table.slice(0, league.reg.promo).map(function (t) { return t.id; }) : [],
      topScorer: scorers[0] || null, bestPlayer: bestPlayer,
      managerAward: pos === 1 || (pos <= 3 && pos < state.board.targetPos)
    };
    state.seasonSummary = summary;
    state.history.unshift(summary);
    var prize = Math.round(league.reg.prizePool * Math.max(0.08, 1.15 - pos * 0.055));
    state.balance += prize;
    MG.logFinance(state, 'Hadiah posisi akhir ' + league.name + ' (peringkat ' + pos + ')', prize);
    if (!targetMet) state.failedSeasons++; else state.failedSeasons = 0;
    if (state.failedSeasons >= 2) { state.sacked = true; MG.addNews(state, 'Target dewan gagal dua musim beruntun. Anda dipecat.', 'bad'); }
    state.confidence = clamp(state.confidence + (targetMet ? 18 : -16) + (wageOk ? 4 : -6) + (youthOk ? 4 : -3), 0, 100);
    MG.addNews(state, 'Musim ' + state.season + ' selesai: finis peringkat ' + pos + ' ' + league.name +
      ' (target ' + state.board.targetPos + '), juara ' + (champion ? MG.clubData(champion).name : '-') + '.' +
      (summary.managerAward ? ' Anda terpilih Manajer Terbaik Musim Ini.' : ''), targetMet ? 'good' : 'warn');
    if (summary.promoted.indexOf(state.userClubId) >= 0) MG.addNews(state, 'PROMOSI! Musim depan bermain di kasta lebih tinggi.', 'good');
    if (summary.relegated.indexOf(state.userClubId) >= 0) MG.addNews(state, 'Degradasi. Musim depan berjuang di kasta bawah untuk promosi kembali.', 'bad');
  };

  MG.nextSeason = function (state, acceptJobOffer) {
    var rng = MG.rng(state);
    var nextId = nextIdFactory(state);
    var summary = state.seasonSummary;
    var country = MG.userCountry(state);
    var oldUserClubId = state.userClubId;
    // Urutan akhir + juara piala untuk alokasi kontinental musim depan.
    var order = {}, cupWinners = {};
    MG.COUNTRIES.forEach(function (ct) {
      order[ct.id] = MG.leagueTable(state, ct.leagues[0].id).map(function (t) { return t.id; });
    });
    cupWinners[state.countryId] = state.cup.winner;
    state.continentalAlloc = MG.allocateContinental(order, cupWinners);

    // Promosi-degradasi antar jenjang negara user (Indonesia 4 kasta).
    if (country.leagues.length > 1) {
      var tables = country.leagues.map(function (l) { return MG.leagueTable(state, l.id); });
      var membership = {};
      country.leagues.forEach(function (l, i) { membership[l.id] = tables[i].map(function (t) { return t.id; }); });
      for (var i = 0; i < country.leagues.length - 1; i++) {
        var upper = country.leagues[i], lower = country.leagues[i + 1];
        var relegN = upper.reg.releg || 0, promoN = lower.reg.promo || 0;
        var n = Math.min(relegN, promoN) || Math.max(relegN, promoN);
        var down = tables[i].slice(-n).map(function (t) { return t.id; });
        var up = tables[i + 1].slice(0, n).map(function (t) { return t.id; });
        membership[upper.id] = membership[upper.id].filter(function (id) { return down.indexOf(id) < 0; }).concat(up);
        membership[lower.id] = membership[lower.id].filter(function (id) { return up.indexOf(id) < 0; }).concat(down);
      }
      country.leagues.forEach(function (l) {
        state.leaguesState[l.id].clubIds = membership[l.id];
      });
      MG.syncLeagues(state);
      var newLeague = country.leagues.find(function (l) {
        return state.leaguesState[l.id].clubIds.indexOf(state.userClubId) >= 0;
      });
      if (newLeague && newLeague.id !== state.leagueId) {
        MG.addNews(state, 'Musim depan bermain di ' + newLeague.name + '.', newLeague.tier < state.division ? 'good' : 'warn');
        state.leagueId = newLeague.id; state.division = newLeague.tier;
      }
      state.leagueIds = state.leaguesState[state.leagueId].clubIds.slice();
    }
    if (acceptJobOffer && state.jobOffer) {
      state.userClubId = state.jobOffer.clubId;
      var jc = MG.clubData(state.userClubId);
      state.countryId = jc.countryId; state.leagueId = jc.leagueId;
      state.division = MG.LEAGUE_REG[jc.leagueId].tier;
      state.leagueIds = state.leaguesState[state.leagueId].clubIds.slice();
      state.staff = MG.makeStaffTeam(rng, jc, nextId);
      state.confidence = 72; state.warnings = 0; state.failedSeasons = 0;
      state.ticketPrice = jc.ticket;
      MG.addNews(state, 'Anda menerima tawaran ' + jc.name + ' dan memulai babak baru.', 'good');
    }
    state.jobOffer = null;
    state.season++;
    state.leagueIds.forEach(function (id) { ensureSquad(state, rng, id); });
    // Pemain menua, kontrak, pensiun, pinjaman kembali.
    var mySquad = state.clubs[oldUserClubId].squad;
    state.clubs[oldUserClubId].squad = mySquad.filter(function (p) {
      if (!p.loanFrom) return true;
      var origin = p.loanFrom; p.loanFrom = null; p.loanOption = 0;
      ensureSquad(state, rng, origin).squad.push(p);
      MG.addNews(state, 'Masa pinjaman ' + p.name + ' selesai, kembali ke ' + MG.clubData(origin).name + '.', 'info');
      return false;
    });
    Object.keys(state.clubs).forEach(function (clubId) {
      var club = state.clubs[clubId];
      var data = MG.clubData(clubId);
      club.squad = club.squad.filter(function (p) {
        MG.seasonGrowth(state, p, rng, clubId);
        p.age++; p.contract--; p.apps = 0; p.goals = 0; p.minutes = 0; p.yellow = 0; p.injury = 0; p.suspension = 0;
        p.fitness = rng.int(85, 100); p.morale = clamp(p.morale + 5, 40, 85); p.form = 65;
        if (p.age >= MG.retireAge(p)) {
          if (clubId === state.userClubId) MG.addNews(state, p.name + ' pensiun di usia ' + p.age + '.', 'info');
          return false;
        }
        if (p.contract <= 0) {
          if (clubId === state.userClubId) {
            MG.addNews(state, 'Kontrak ' + p.name + ' habis dan ia pergi gratis.', 'warn');
            return false;
          }
          p.contract = rng.int(1, 3);
        }
        p.wage = MG.wageFor(p.rating, p.age, data.econ);
        p.value = MG.valueFor(p, data.econ);
        return true;
      });
      while (club.squad.length < 22) {
        club.squad.push(MG.makePlayer(rng, {
          id: nextId('p'), name: MG.playerName(rng), pos: rng.pick(['GK','DF','MF','FW']),
          role: 'squad', strength: data.strength, econ: data.econ,
          nat: (MG.COUNTRY_REG[data.countryId] || {}).natCode
        }));
      }
    });
    var fx = MG.staffEffects(state);
    var intake = [];
    var userClub = MG.clubData(state.userClubId);
    for (var y = 0; y < 3; y++) {
      var youth = MG.makePlayer(rng, {
        id: nextId('p'), name: MG.playerName(rng), pos: rng.pick(['DF','MF','MF','FW']),
        role: 'youth', strength: fx.academyQuality, homegrown: true, econ: userClub.econ,
        nat: MG.userCountry(state).natCode
      });
      youth.potential = clamp(youth.potential + Math.round((fx.academyQuality - 62) / 4), youth.rating, 94);
      state.clubs[state.userClubId].squad.push(youth);
      intake.push(youth.name + ' (' + youth.pos + ', rating ' + youth.rating + ', potensial ' + youth.potential + ')');
    }
    MG.addNews(state, 'Akademi meluluskan 3 prospek: ' + intake.join(', ') + '.', 'good');
    Object.keys(state.staff).forEach(function (key) {
      state.staff[key].contract--;
      if (state.staff[key].contract <= 0) {
        var replacement = state.staffMarket.find(function (s) { return s.role === key; });
        if (replacement) {
          MG.addNews(state, 'Kontrak staff ' + state.staff[key].name + ' habis, digantikan ' + replacement.name + '.', 'warn');
          state.staff[key] = replacement;
          state.staffMarket = state.staffMarket.filter(function (s) { return s.id !== replacement.id; });
        } else state.staff[key].contract = 1;
      }
    });
    state.staffMarket = MG.makeStaffMarket(rng, nextId, userClub.econ);
    ['sponsor', 'apparel'].forEach(function (k) {
      var c = state[k]; if (!c) return;
      c.years--; c.paidThisSeason = 0;
      if (c.years <= 0) { MG.addNews(state, 'Kontrak ' + c.name + ' habis. Pilih pengganti di Klub > Sponsor.', 'offer'); state[k] = null; }
    });
    state.fairPlay = {};
    var sorted = repOrder(state.leagueIds);
    var expected = sorted.indexOf(state.userClubId) + 1;
    var league = MG.userLeague(state);
    state.board = {
      targetPos: league.reg.promo ? league.reg.promo + 2 : clamp(expected + 2, 1, state.leagueIds.length - 1),
      wageBudget: Math.round(MG.monthlyWageBill(state, state.userClubId) * 1.22),
      youthTarget: 900
    };
    state.youthMinutes = 0; state.warnings = 0; state.seasonSummary = null; state.pendingOffer = null;
    MG.buildSeason(state, rng);
    var comps = Object.keys(state.continental).filter(function (k) { return state.continental[k].qualified; })
      .map(function (k) { return state.continental[k].name; });
    MG.addNews(state, 'Musim ' + state.season + ' dimulai di ' + league.name + '. Target dewan: peringkat ' + state.board.targetPos + '.' +
      (comps.length ? ' Lolos ke ' + comps.join(', ') + '.' : ''), 'info');
    MG.saveRng(state, rng);
  };

  MG.scoutRecommendations = function (state) {
    var fx = MG.staffEffects(state);
    var list = [];
    state.leagueIds.forEach(function (clubId) {
      if (clubId === state.userClubId || !state.clubs[clubId]) return;
      state.clubs[clubId].squad.forEach(function (p) {
        var score = p.rating + (p.potential - p.rating) * 0.8 - p.value / (4e9 * MG.clubData(state.userClubId).econ);
        list.push({ player: p, clubId: clubId, score: score });
      });
    });
    list.sort(function (a, b) { return b.score - a.score; });
    return list.slice(0, 8).map(function (x) {
      return { playerId: x.player.id, clubId: x.clubId,
        shownRating: clamp(x.player.rating + (fx.scoutError ? Math.round((Math.random() * 2 - 1) * fx.scoutError) : 0), 40, 99) };
    });
  };

  function registrationCheck(state, p) {
    var league = MG.userLeague(state);
    var squad = state.clubs[state.userClubId].squad;
    if (squad.length >= league.reg.squadLimit) {
      return 'Skuat penuh: batas pendaftaran ' + league.name + ' adalah ' + league.reg.squadLimit + ' pemain. Lepas/jual pemain dulu.';
    }
    var nat = MG.userCountry(state).natCode;
    if (p.nat && p.nat !== nat && MG.foreignCount(state, state.userClubId) >= league.reg.foreignSlot) {
      return 'Slot asing penuh: ' + league.name + ' maksimal ' + league.reg.foreignSlot + ' pemain asing terdaftar.';
    }
    return null;
  }

  MG.buyPlayer = function (state, clubId, playerId, fee, wageOffer, years) {
    var rng = MG.rng(state);
    var from = clubId === 'free' ? state.freeAgents : state.clubs[clubId].squad;
    var p = from.find(function (x) { return x.id === playerId; });
    if (!p) return { ok: false, msg: 'Pemain tidak ditemukan.' };
    if (!MG.transferWindowOpen(state) && clubId !== 'free') return { ok: false, msg: 'Jendela transfer ' + MG.userLeague(state).name + ' sedang tutup. Pemain bebas transfer tetap bisa direkrut.' };
    var regErr = registrationCheck(state, p);
    if (regErr) return { ok: false, msg: regErr };
    if (!isFinite(fee) || fee < 0 || !isFinite(wageOffer) || wageOffer <= 0) return { ok: false, msg: 'Nominal tidak valid.' };
    years = clamp(Math.round(years) || 3, 1, 5);
    if (clubId === 'free') fee = 0;
    else if (state.clubs[clubId].squad.length <= MG.MIN_SQUAD) return { ok: false, msg: MG.clubData(clubId).name + ' tidak mau melepas, skuatnya sudah tipis.' };
    if (fee > 0 && fee > state.balance) return { ok: false, msg: 'Dana tidak cukup untuk biaya transfer itu.' };
    var clause = p.releaseClause || Infinity;
    var acceptFee = fee >= clause || clubId === 'free' || fee >= p.value * rng.range(0.92, 1.18);
    if (!acceptFee) {
      MG.saveRng(state, rng);
      return { ok: false, msg: MG.clubData(clubId).name + ' menolak tawaran ' + MG.fmtRp(fee) + ' untuk ' + p.name +
        ' (nilai pasar ' + MG.fmtRp(p.value) + ', klausul lepas ' + MG.fmtRp(clause) + ').' };
    }
    var wageDemand = p.wage * rng.range(1.0, 1.35);
    if (wageOffer < wageDemand * 0.92) {
      MG.saveRng(state, rng);
      return { ok: false, msg: p.name + ' menolak gaji ' + MG.fmtRp(wageOffer) + '/bulan. Ia meminta sekitar ' + MG.fmtRp(wageDemand) + '/bulan.' };
    }
    if (clubId === 'free') state.freeAgents = state.freeAgents.filter(function (x) { return x.id !== playerId; });
    else state.clubs[clubId].squad = state.clubs[clubId].squad.filter(function (x) { return x.id !== playerId; });
    state.balance -= fee;
    p.wage = wageOffer; p.contract = years; p.listed = false; p.morale = clamp(p.morale + 8, 5, 99);
    state.clubs[state.userClubId].squad.push(p);
    MG.logFinance(state, 'Transfer masuk ' + p.name, -fee);
    state.transferLog.unshift({ dir: 'in', name: p.name,
      note: 'masuk dari ' + (clubId === 'free' ? 'bebas transfer' : MG.clubData(clubId).name), fee: fee, season: state.season });
    MG.addNews(state, 'DEAL! ' + p.name + ' (' + p.pos + ', rating ' + p.rating + ') bergabung, biaya ' + MG.fmtRp(fee) + '.', 'good');
    MG.saveRng(state, rng);
    return { ok: true, msg: p.name + ' resmi bergabung!' };
  };

  MG.loanPlayer = function (state, clubId, playerId) {
    if (!MG.transferWindowOpen(state)) return { ok: false, msg: 'Jendela transfer sedang tutup.' };
    var p = state.clubs[clubId].squad.find(function (x) { return x.id === playerId; });
    if (!p) return { ok: false, msg: 'Pemain tidak ditemukan.' };
    var regErr = registrationCheck(state, p);
    if (regErr) return { ok: false, msg: regErr };
    if (p.loanFrom) return { ok: false, msg: 'Pemain ini sedang berstatus pinjaman.' };
    if (state.clubs[clubId].squad.length <= MG.MIN_SQUAD) return { ok: false, msg: 'Klub pemilik tidak mau melepas, skuatnya sudah tipis.' };
    var fee = Math.round(p.value * 0.08);
    if (fee > state.balance) return { ok: false, msg: 'Dana tidak cukup untuk biaya pinjaman.' };
    state.clubs[clubId].squad = state.clubs[clubId].squad.filter(function (x) { return x.id !== playerId; });
    state.balance -= fee;
    p.loanFrom = clubId; p.loanOption = Math.round(p.value * 1.1);
    state.clubs[state.userClubId].squad.push(p);
    state.transferLog.unshift({ dir: 'in', name: p.name, note: 'dipinjam dari ' + MG.clubData(clubId).name, fee: fee, season: state.season });
    MG.logFinance(state, 'Pinjaman masuk ' + p.name, -fee);
    MG.addNews(state, p.name + ' dipinjam semusim dari ' + MG.clubData(clubId).name + '.', 'good');
    return { ok: true, msg: p.name + ' dipinjam semusim.' };
  };

  MG.acceptOffer = function (state) {
    var offer = state.pendingOffer;
    if (!offer) return { ok: false, msg: 'Tidak ada tawaran.' };
    var p = state.clubs[state.userClubId].squad.find(function (x) { return x.id === offer.playerId; });
    if (!p) { state.pendingOffer = null; return { ok: false, msg: 'Pemain sudah tidak ada.' }; }
    if (p.loanFrom) { state.pendingOffer = null; return { ok: false, msg: 'Pemain pinjaman tidak bisa dijual.' }; }
    if (state.clubs[state.userClubId].squad.length <= MG.MIN_SQUAD) return { ok: false, msg: 'Skuat minimal ' + MG.MIN_SQUAD + ' pemain.' };
    state.clubs[state.userClubId].squad = state.clubs[state.userClubId].squad.filter(function (x) { return x.id !== p.id; });
    p.listed = false;
    ensureSquad(state, MG.rng(state), offer.buyerId);
    state.clubs[offer.buyerId].squad.push(p);
    state.balance += offer.fee;
    MG.logFinance(state, 'Transfer keluar ' + p.name + ' ke ' + offer.buyerName, offer.fee);
    state.transferLog.unshift({ dir: 'out', name: p.name, note: 'keluar ke ' + offer.buyerName, fee: offer.fee, season: state.season });
    MG.addNews(state, p.name + ' dijual ke ' + offer.buyerName + ' seharga ' + MG.fmtRp(offer.fee) + '.', 'info');
    state.pendingOffer = null;
    return { ok: true, msg: p.name + ' terjual ' + MG.fmtRp(offer.fee) + '.' };
  };

  MG.setTicketPrice = function (state, price) {
    var normal = MG.clubData(state.userClubId).ticket;
    state.ticketPrice = Math.round(clamp(price || state.ticketPrice, normal * 0.3, normal * 3));
    return state.ticketPrice;
  };
  function myPlayer(state, id) { return state.clubs[state.userClubId].squad.find(function (x) { return x.id === id; }); }
  MG.extendContract = function (state, id) {
    var p = myPlayer(state, id);
    if (!p) return { ok: false, msg: 'Pemain tidak ditemukan.' };
    if (p.loanFrom) return { ok: false, msg: 'Pemain pinjaman tidak bisa diperpanjang.' };
    if (p.extendedSeason === state.season) return { ok: false, msg: 'Kontrak sudah diperpanjang musim ini.' };
    if (p.contract >= 5) return { ok: false, msg: 'Kontrak maksimal 5 musim.' };
    p.contract = Math.min(5, p.contract + 2); p.wage = Math.round(p.wage * 1.15 / 1e5) * 1e5;
    p.morale = Math.min(99, p.morale + 6); p.extendedSeason = state.season;
    return { ok: true, msg: 'Kontrak ' + p.name + ' diperpanjang.' };
  };
  MG.releasePlayer = function (state, id) {
    var p = myPlayer(state, id);
    if (!p) return { ok: false, msg: 'Pemain tidak ditemukan.' };
    if (p.loanFrom) return { ok: false, msg: 'Pemain pinjaman tidak bisa dilepas.' };
    if (state.clubs[state.userClubId].squad.length <= MG.MIN_SQUAD) return { ok: false, msg: 'Skuat minimal ' + MG.MIN_SQUAD + ' pemain.' };
    var sev = p.wage * 3;
    if (sev > state.balance) return { ok: false, msg: 'Dana tidak cukup untuk pesangon.' };
    state.balance -= sev; MG.logFinance(state, 'Pesangon pelepasan ' + p.name, -sev);
    state.clubs[state.userClubId].squad = state.clubs[state.userClubId].squad.filter(function (x) { return x.id !== id; });
    p.listed = false; state.freeAgents.push(p);
    return { ok: true, msg: p.name + ' dilepas.' };
  };
  MG.parseSave = function (text) {
    try {
      var s = JSON.parse(text);
      if (!s || s.version !== 2 || !MG.CLUB_REG[s.userClubId] || !s.clubs || !s.clubs[s.userClubId] || !s.leaguesState || !Array.isArray(s.fixtures)) return null;
      return s;
    } catch (e) { return null; }
  };

  MG.hireStaff = function (state, staffId) {
    var cand = state.staffMarket.find(function (s) { return s.id === staffId; });
    if (!cand) return { ok: false, msg: 'Kandidat tidak ditemukan.' };
    var old = state.staff[cand.role];
    var severance = old ? old.wage * 3 : 0;
    if (severance > state.balance) return { ok: false, msg: 'Dana tidak cukup untuk pesangon staff lama (' + MG.fmtRp(severance) + ').' };
    state.balance -= severance;
    if (severance) MG.logFinance(state, 'Pesangon ' + old.name, -severance);
    state.staff[cand.role] = cand;
    state.staffMarket = state.staffMarket.filter(function (s) { return s.id !== staffId; });
    var roleName = MG.STAFF_ROLES.find(function (r) { return r.key === cand.role; }).name;
    MG.addNews(state, cand.name + ' (rating ' + cand.rating + ') resmi menjadi ' + roleName + '.', 'good');
    return { ok: true, msg: cand.name + ' direkrut sebagai ' + roleName + '.' };
  };

  MG.upgradeFacility = function (state, key) {
    var level = state.facilities[key];
    if (level >= 5) return { ok: false, msg: 'Sudah level maksimum.' };
    if (state.facilityQueue.some(function (q) { return q.key === key; })) return { ok: false, msg: 'Sedang dibangun.' };
    var cost = level * 4e9 * MG.clubData(state.userClubId).econ;
    if (cost > state.balance) return { ok: false, msg: 'Dana tidak cukup, butuh ' + MG.fmtRp(cost) + '.' };
    state.balance -= cost;
    state.facilityQueue.push({ key: key, weeks: 6 });
    MG.logFinance(state, 'Peningkatan fasilitas ' + key + ' ke level ' + (level + 1), -cost);
    return { ok: true, msg: 'Pembangunan dimulai, selesai dalam 6 pekan.' };
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = MG;
})(typeof window !== 'undefined' ? window : globalThis);
