// continental.js — V2.6.0: Copa Libertadores & Copa Sudamericana playable
// untuk klub Amerika Selatan (Brasil, Argentina, Uruguay, Chile, Kolombia).
//
// Format (disesuaikan jujur ke 5 negara playable di game, bukan 10 negara
// CONMEBOL asli): Libertadores 32 klub (jatah BR 8, AR 8, CO 6, UY 5,
// CL 5) dan Sudamericana 32 klub (BR 7, AR 7, CO 6, UY 6, CL 6), masing-
// masing 8 grup isi 4 kandang-tandang, 2 besar lolos. Peringkat 3 grup
// Libertadores turun ke playoff Sudamericana melawan runner-up grup
// Sudamericana (satu laga). Knockout kandang-tandang 16 besar ->
// perempat -> semifinal, final satu laga di tempat netral. Tanpa gol
// tandang: agregat imbang ditentukan adu penalti (aturan CONMEBOL kini).
//
// Kualifikasi dari posisi liga tier-1 musim sebelumnya (juara bertahan
// Libertadores & Sudamericana dapat jatah Libertadores musim depan).
// Musim pertama / save lama tanpa data musim lalu: jatah diisi peringkat
// kekuatan klub dan dilabeli apa adanya. Save lama di tengah musim:
// turnamen mulai musim berikutnya (dijelaskan lewat berita migrasi).
//
// Integrasi kalender: bila klub user lolos, 14 ronde kontinental disisipkan
// sebagai matchday tengah pekan (midweek) di sela jadwal liga; proses
// mingguan penuh (gaji/termin/akademi) tidak digandakan pada pekan itu,
// hanya pemulihan ringan. Bila klub user tidak lolos / di luar Amerika
// Selatan, turnamen berjalan sebagai dunia latar (simulasi kekuatan,
// berita ringkas juara) tanpa membebani kalender/save.
(function (root) {
  'use strict';
  var MG = root.MG = root.MG || {};
  var clamp = MG.clamp || function (v, a, b) { return Math.max(a, Math.min(b, v)); };

  MG.SA_COUNTRIES = ['BR', 'AR', 'UY', 'CL', 'CO'];
  MG.CONTINENTAL_SLOTS = {
    lib: { BR: 8, AR: 8, CO: 6, UY: 5, CL: 5 },
    suda: { BR: 7, AR: 7, CO: 6, UY: 6, CL: 6 }
  };
  MG.CONTINENTAL_NAMES = { lib: 'Copa Libertadores', suda: 'Copa Sudamericana' };
  // 14 ronde kontinental. Libertadores istirahat pada ronde playoff
  // Sudamericana agar kedua final jatuh pada ronde yang sama.
  var STAGES = {
    lib: ['Fase Grup', 'Fase Grup', 'Fase Grup', 'Fase Grup', 'Fase Grup', 'Fase Grup',
      null, '16 Besar', '16 Besar', 'Perempat Final', 'Perempat Final',
      'Semifinal', 'Semifinal', 'Final'],
    suda: ['Fase Grup', 'Fase Grup', 'Fase Grup', 'Fase Grup', 'Fase Grup', 'Fase Grup',
      'Playoff', '16 Besar', '16 Besar', 'Perempat Final', 'Perempat Final',
      'Semifinal', 'Semifinal', 'Final']
  };
  MG.CONTINENTAL_ROUNDS = 14;
  MG.continentalStageAt = function (compKey, roundIdx) {
    return (STAGES[compKey] || [])[roundIdx] || null;
  };

  MG.isSouthAmericaCountry = function (countryId) {
    return MG.SA_COUNTRIES.indexOf(countryId) >= 0;
  };
  // Zona kualifikasi dari posisi akhir liga tier-1 negara Amerika Selatan.
  MG.continentalZone = function (countryId, pos) {
    if (!MG.isSouthAmericaCountry(countryId) || !pos) return null;
    if (pos <= MG.CONTINENTAL_SLOTS.lib[countryId]) return 'lib';
    if (pos <= MG.CONTINENTAL_SLOTS.lib[countryId] + MG.CONTINENTAL_SLOTS.suda[countryId]) return 'suda';
    return null;
  };
  MG.saTier1League = function (countryId) {
    return MG.countryLeagues ? MG.countryLeagues(countryId).find(function (l) { return l.tier === 1; }) : null;
  };
  MG.saTier1Ids = function (countryId) {
    var league = MG.saTier1League(countryId);
    return league ? MG.clubsInLeague(league.id).map(function (c) { return c.id; }) : [];
  };
  MG.strengthRankedSA = function (countryId) {
    return MG.saTier1Ids(countryId).slice().sort(function (a, b) {
      var ca = MG.clubData(a), cb = MG.clubData(b);
      return (cb.strength - ca.strength) || a.localeCompare(b);
    });
  };
  // Murni: tabel peringkat per negara -> daftar peserta kedua turnamen.
  MG.continentalQualifiers = function (rankedByCountry) {
    var lib = [], suda = [], byCountry = {};
    MG.SA_COUNTRIES.forEach(function (country) {
      var ranked = (rankedByCountry[country] || []).slice();
      var libN = MG.CONTINENTAL_SLOTS.lib[country];
      var sudaN = MG.CONTINENTAL_SLOTS.suda[country];
      byCountry[country] = {
        lib: ranked.slice(0, libN),
        suda: ranked.slice(libN, libN + sudaN)
      };
      lib = lib.concat(byCountry[country].lib);
      suda = suda.concat(byCountry[country].suda);
    });
    return { lib: lib, suda: suda, byCountry: byCountry };
  };
  // Juara bertahan masuk Libertadores musim depan; klub yang tergeser
  // turun ke Sudamericana, klub Sudamericana terbawah negaranya keluar.
  function applyChampionSlot(qual, championId) {
    if (!championId || qual.lib.indexOf(championId) >= 0) return qual;
    var club = MG.clubData(championId);
    if (!club || !qual.byCountry[club.country]) return qual;
    var bc = qual.byCountry[club.country];
    var displaced = bc.lib[bc.lib.length - 1];
    bc.lib[bc.lib.length - 1] = championId;
    var sudaIdx = bc.suda.indexOf(championId);
    if (sudaIdx >= 0) bc.suda.splice(sudaIdx, 1);
    if (displaced && displaced !== championId) bc.suda.unshift(displaced);
    bc.suda = bc.suda.slice(0, MG.CONTINENTAL_SLOTS.suda[club.country]);
    qual.lib = []; qual.suda = [];
    MG.SA_COUNTRIES.forEach(function (country) {
      qual.lib = qual.lib.concat(qual.byCountry[country].lib);
      qual.suda = qual.suda.concat(qual.byCountry[country].suda);
    });
    return qual;
  }

  // ---- Hadiah uang (diskalakan ekonomi klub user; Libertadores jauh
  // lebih besar dari Sudamericana) -------------------------------------
  var PRIZE_UNITS = {
    partisipasi: 1.5, 'menang-grup': 0.5, playoff: 0.8, '16': 2,
    perempat: 3, semifinal: 4.5, finalis: 6, juara: 12
  };
  MG.continentalPrize = function (state, compKey, stageKey) {
    var unit = PRIZE_UNITS[stageKey] || 0;
    var scale = MG.incomeScaleFor ? MG.incomeScaleFor(state.financeScale || 1) : 1;
    var compFactor = compKey === 'lib' ? 1 : 0.35;
    return Math.round(unit * 0.45e9 * scale * compFactor);
  };
  function payPrize(state, compKey, stageKey, label) {
    var amount = MG.continentalPrize(state, compKey, stageKey);
    if (amount <= 0) return 0;
    state.balance += amount;
    if (MG.logFinance) MG.logFinance(state, label + ' (' + MG.CONTINENTAL_NAMES[compKey] + ')', amount);
    return amount;
  }

  // ---- Undian grup: pot kekuatan, hindari sesama negara sebisa mungkin --
  function drawGroups(rng, participants) {
    var sorted = participants.slice().sort(function (a, b) {
      return MG.clubData(b).strength - MG.clubData(a).strength;
    });
    var pots = [[], [], [], []];
    sorted.forEach(function (id, i) { pots[Math.min(3, Math.floor(i / 8))].push(id); });
    var best = null, bestConflicts = Infinity;
    for (var attempt = 0; attempt < 300 && bestConflicts > 0; attempt++) {
      var groups = [];
      for (var g = 0; g < 8; g++) groups.push([]);
      pots.forEach(function (pot) {
        var shuffled = pot.slice();
        for (var i = shuffled.length - 1; i > 0; i--) {
          var j = Math.floor(rng.next() * (i + 1));
          var t = shuffled[i]; shuffled[i] = shuffled[j]; shuffled[j] = t;
        }
        // Greedy: taruh tiap klub di grup (belum penuh dari pot ini) yang
        // belum berisi negara yang sama; bila tidak ada, grup pertama bebas.
        var usedGroups = {};
        shuffled.forEach(function (id) {
          var country = MG.clubData(id).country;
          var candidates = [];
          for (var gi = 0; gi < 8; gi++) {
            if (usedGroups[gi]) continue;
            var conflict = groups[gi].some(function (x) { return MG.clubData(x).country === country; });
            candidates.push({ gi: gi, conflict: conflict });
          }
          candidates.sort(function (a, b) { return (a.conflict ? 1 : 0) - (b.conflict ? 1 : 0); });
          var pick = candidates[0].gi;
          groups[pick].push(id);
          usedGroups[pick] = true;
        });
      });
      var conflicts = 0;
      groups.forEach(function (group) {
        var seen = {};
        group.forEach(function (id) {
          var c = MG.clubData(id).country;
          if (seen[c]) conflicts++;
          seen[c] = true;
        });
      });
      if (conflicts < bestConflicts) { bestConflicts = conflicts; best = groups; }
    }
    return best.map(function (clubs, i) {
      return { name: 'Grup ' + 'ABCDEFGH'[i], clubs: clubs, results: [] };
    });
  }

  function makeComp(key, participants, rng) {
    return {
      key: key, name: MG.CONTINENTAL_NAMES[key],
      participants: participants.slice(),
      groups: drawGroups(rng, participants),
      ties: [], stage: 'Fase Grup', winner: null, finished: false,
      userStage: null, prizesPaid: {}
    };
  }

  MG.ensureContinental = function (state) {
    if (!state) return null;
    if (!state.continental || typeof state.continental !== 'object') {
      state.continental = { season: state.season, pending: true, userComp: null,
        background: true, lib: null, suda: null, source: null, history: [] };
    }
    if (!state.continental.history) state.continental.history = [];
    return state.continental;
  };
  // Migrasi save lama (dipanggil dari migrateSaveData): musim berjalan
  // tidak disisipi turnamen di tengah jalan; mulai musim berikutnya.
  MG.migrateContinentalSave = function (data) {
    if (!data || data.continental) return false;
    data.continental = { season: data.season, pending: true, userComp: null,
      background: true, lib: null, suda: null, source: null, history: [] };
    if (MG.addNews) MG.addNews(data, {
      cat: 'hasil', kind: 'info',
      title: 'Copa Libertadores & Sudamericana kini playable',
      body: 'Turnamen kontinental Amerika Selatan (32 klub Libertadores, 32 klub Sudamericana) mulai berjalan musim depan agar kalender musim ini tidak berubah di tengah jalan. Finis di zona kualifikasi liga Amerika Selatan untuk lolos.'
    });
    return true;
  };

  // Dipanggil buildSeason: buat turnamen musim ini + entri kalender bila
  // klub user lolos. Mengembalikan daftar fixture tengah pekan.
  MG.setupContinentalSeason = function (state, rng, fixtures) {
    var prev = state.continental;
    var history = (prev && prev.history) || [];
    var qual, source;
    if (state.continentalNext && state.continentalNext.forSeason === state.season) {
      qual = state.continentalNext;
      source = qual.source || 'posisi liga musim lalu';
      state.continentalNext = null;
    } else {
      var ranked = {};
      MG.SA_COUNTRIES.forEach(function (country) { ranked[country] = MG.strengthRankedSA(country); });
      qual = MG.continentalQualifiers(ranked);
      source = 'peringkat kekuatan klub (musim pertama / tanpa data musim lalu)';
    }
    var userComp = qual.lib.indexOf(state.userClubId) >= 0 ? 'lib'
      : qual.suda.indexOf(state.userClubId) >= 0 ? 'suda' : null;
    var cont = {
      season: state.season, pending: false, userComp: userComp,
      background: !userComp, source: source, history: history,
      lib: makeComp('lib', qual.lib, rng),
      suda: makeComp('suda', qual.suda, rng),
      bgRound: 0, bgInterval: 3, bgNextMd: 2
    };
    state.continental = cont;
    var leagueCount = (fixtures || []).filter(function (f) { return f.type === 'liga'; }).length;
    cont.bgInterval = clamp(Math.floor(Math.max(leagueCount, 14) / 15), 2, 3);
    if (userComp) {
      // Semua peserta diinstansiasi: lawan adalah klub asli database
      // dengan skuad/logo yang sudah ada.
      qual.lib.concat(qual.suda).forEach(function (id) {
        if (MG.ensureClubInstantiated) MG.ensureClubInstantiated(state, rng, id);
      });
      var comp = cont[userComp];
      var group = comp.groups.find(function (g) { return g.clubs.indexOf(state.userClubId) >= 0; });
      comp.userStage = 'Fase Grup';
      var prize = payPrize(state, userComp, 'partisipasi', 'Hadiah partisipasi fase grup');
      if (MG.addNews) MG.addNews(state, {
        cat: 'hasil', kind: 'good', importance: 'penting',
        title: 'Undian ' + comp.name + ': ' + MG.clubData(state.userClubId).name + ' di ' + group.name,
        body: 'Satu grup dengan ' + group.clubs.filter(function (id) { return id !== state.userClubId; })
          .map(function (id) { return MG.clubData(id).name; }).join(', ') +
          '. Kualifikasi berdasarkan ' + source + '. Hadiah partisipasi ' + MG.fmtRp(prize) +
          ' masuk kas; tiket kontinental memakai harga tiket kontinental di menu Keuangan.'
      });
      return MG.continentalFixtureEntries(state, fixtures);
    }
    if (MG.isSouthAmericaCountry(state.countryId) && MG.addNews) {
      MG.addNews(state, 'Copa Libertadores & Sudamericana musim ini berjalan tanpa ' +
        MG.clubData(state.userClubId).name + '. Finis ' +
        MG.CONTINENTAL_SLOTS.lib[state.countryId] + ' besar untuk Libertadores atau ' +
        (MG.CONTINENTAL_SLOTS.lib[state.countryId] + MG.CONTINENTAL_SLOTS.suda[state.countryId]) +
        ' besar untuk Sudamericana musim depan. Hasilnya bisa dipantau di menu Kompetisi.', 'info');
    }
    return [];
  };

  // 14 entri tengah pekan disebar di sela jadwal liga (tanggal +3 hari
  // dari pekan liga acuan), final sebelum pekan liga terakhir.
  MG.continentalFixtureEntries = function (state, fixtures) {
    var leagueFixtures = (fixtures || []).filter(function (f) { return f.type === 'liga'; });
    var total = Math.max(leagueFixtures.length, 14);
    var entries = [];
    for (var i = 0; i < MG.CONTINENTAL_ROUNDS; i++) {
      var afterIdx = clamp(Math.round((i + 1) / MG.CONTINENTAL_ROUNDS * (total - 2)), 1, total - 1);
      var anchor = leagueFixtures[afterIdx - 1] || leagueFixtures[leagueFixtures.length - 1];
      var date = anchor ? new Date(new Date(anchor.date + 'T12:00:00').getTime() + 3 * 864e5)
        : new Date(state.season, 8, 1 + i * 14);
      entries.push({
        type: 'kontinental', round: i + 1, contRound: i, midweek: true,
        label: MG.continentalRoundLabel(state, i),
        date: date.toISOString().slice(0, 10), matches: [], generated: false
      });
    }
    return entries;
  };
  MG.continentalRoundLabel = function (state, roundIdx) {
    var cont = state.continental;
    var parts = [];
    ['lib', 'suda'].forEach(function (key) {
      var stage = MG.continentalStageAt(key, roundIdx);
      if (!stage) return;
      var comp = cont && cont[key];
      var isUser = cont && cont.userComp === key;
      if (stage === 'Fase Grup') {
        var groupName = '';
        if (isUser && comp) {
          var g = comp.groups.find(function (gr) { return gr.clubs.indexOf(state.userClubId) >= 0; });
          if (g) groupName = ' ' + g.name.replace('Grup ', '');
        }
        parts.push(MG.CONTINENTAL_NAMES[key] + ' Grup' + groupName + ' Pekan ' + (roundIdx + 1));
      } else {
        var leg = stage === 'Final' || stage === 'Playoff' ? ''
          : ' Leg ' + (MG.continentalStageAt(key, roundIdx - 1) === stage ? 2 : 1);
        parts.push(MG.CONTINENTAL_NAMES[key] + ' ' + stage + leg);
      }
    });
    return parts.join(' • ') || 'Kontinental Amerika Selatan';
  };

  // ---- Klasemen grup & peringkat lintas grup ---------------------------
  MG.continentalGroupTable = function (comp, groupIdx) {
    var group = comp.groups[groupIdx];
    return MG.computeTable(group.clubs, group.results);
  };
  function rankedAcrossGroups(state, comp, positionIdx) {
    var rows = comp.groups.map(function (g, gi) {
      var table = MG.continentalGroupTable(comp, gi);
      var row = table[positionIdx];
      return row ? Object.assign({ group: g.name }, row) : null;
    }).filter(Boolean);
    return rows.sort(function (a, b) {
      return b.pts - a.pts || (b.gf - b.ga) - (a.gf - a.ga) || b.gf - a.gf ||
        MG.clubData(b.id).strength - MG.clubData(a.id).strength;
    });
  }

  // ---- Pembuatan tie knockout ------------------------------------------
  function tieId(compKey, stage, idx) {
    return compKey + '-' + stage.replace(/\s+/g, '').toLowerCase() + '-' + idx;
  }
  function createTies(state, comp, stage) {
    if (comp.ties.some(function (t) { return t.stage === stage; })) return;
    var cont = state.continental;
    var pairs = []; // [teamA unggulan (leg 2 kandang), teamB]
    if (stage === 'Playoff') {
      // Peringkat 3 Libertadores vs runner-up Sudamericana, satu laga
      // di kandang tim Sudamericana.
      var thirds = rankedAcrossGroups(state, cont.lib, 2);
      var runners = rankedAcrossGroups(state, cont.suda, 1);
      for (var i = 0; i < 8; i++) pairs.push([thirds[i].id, runners[7 - i].id]);
    } else if (stage === '16 Besar' && comp.key === 'lib') {
      var winners = comp.groups.map(function (g, gi) { return MG.continentalGroupTable(comp, gi)[0].id; });
      var runnersUp = comp.groups.map(function (g, gi) { return MG.continentalGroupTable(comp, gi)[1].id; });
      var cross = [7, 6, 5, 4, 3, 2, 1, 0];
      // Hindari sesama negara: tukar pasangan runner-up bila bentrok.
      for (var a = 0; a < 8; a++) {
        if (MG.clubData(winners[a]).country !== MG.clubData(runnersUp[cross[a]]).country) continue;
        for (var b = 0; b < 8; b++) {
          if (b === a) continue;
          if (MG.clubData(winners[a]).country !== MG.clubData(runnersUp[cross[b]]).country &&
              MG.clubData(winners[b]).country !== MG.clubData(runnersUp[cross[a]]).country) {
            var tmp = cross[a]; cross[a] = cross[b]; cross[b] = tmp;
            break;
          }
        }
      }
      for (var k = 0; k < 8; k++) pairs.push([winners[k], runnersUp[cross[k]]]);
    } else if (stage === '16 Besar' && comp.key === 'suda') {
      var sudaWinners = comp.groups.map(function (g, gi) { return MG.continentalGroupTable(comp, gi)[0].id; });
      var playoffWinners = comp.ties.filter(function (t) { return t.stage === 'Playoff'; })
        .map(function (t) { return t.winner; });
      for (var s = 0; s < 8; s++) pairs.push([sudaWinners[s], playoffWinners[7 - s]]);
    } else {
      var prevStage = stage === 'Perempat Final' ? '16 Besar'
        : stage === 'Semifinal' ? 'Perempat Final' : 'Semifinal';
      var prevWinners = comp.ties.filter(function (t) { return t.stage === prevStage; })
        .map(function (t) { return t.winner; });
      for (var p = 0; p + 1 < prevWinners.length; p += 2) pairs.push([prevWinners[p], prevWinners[p + 1]]);
    }
    pairs.forEach(function (pair, idx) {
      comp.ties.push({
        id: tieId(comp.key, stage, idx), stage: stage,
        teamA: pair[0], teamB: pair[1],
        leg1: null, leg2: null, winner: null, penalties: null,
        aggA: null, aggB: null, neutral: stage === 'Final'
      });
    });
    comp.stage = stage;
    var userTie = comp.ties.find(function (t) {
      return t.stage === stage && (t.teamA === state.userClubId || t.teamB === state.userClubId);
    });
    if (userTie && cont.userComp === comp.key) {
      comp.userStage = stage;
      var oppId = userTie.teamA === state.userClubId ? userTie.teamB : userTie.teamA;
      if (MG.addNews) MG.addNews(state, {
        cat: 'hasil', kind: 'info',
        title: comp.name + ' ' + stage + ': vs ' + MG.clubData(oppId).name,
        body: stage === 'Final'
          ? 'Final satu laga di tempat netral melawan ' + MG.clubData(oppId).name + '.'
          : stage === 'Playoff'
            ? 'Satu laga penentu melawan ' + MG.clubData(oppId).name + ' untuk tiket 16 besar Sudamericana.'
            : 'Dua leg melawan ' + MG.clubData(oppId).name + '; agregat imbang ditentukan adu penalti (tanpa gol tandang).'
      });
    }
  }

  // Laga satu ronde kontinental (kedua turnamen). Dipakai kalender
  // foreground maupun simulasi latar.
  MG.continentalRoundMatches = function (state, roundIdx) {
    var cont = MG.ensureContinental(state);
    var matches = [];
    if (!cont || cont.pending) return matches;
    ['lib', 'suda'].forEach(function (key) {
      var comp = cont[key];
      var stage = MG.continentalStageAt(key, roundIdx);
      if (!comp || !stage || comp.finished) return;
      if (stage === 'Fase Grup') {
        comp.groups.forEach(function (group) {
          var rounds = MG.roundRobin(group.clubs, 2);
          (rounds[roundIdx] || []).forEach(function (pair) {
            matches.push({
              homeId: pair[0], awayId: pair[1], comp: key, stage: group.name,
              group: group.name, contRound: roundIdx, date: '', time: '19:00',
              played: false, result: null, knockout: false
            });
          });
        });
        return;
      }
      createTies(state, comp, stage);
      var leg = stage === 'Final' || stage === 'Playoff' ? 1
        : MG.continentalStageAt(key, roundIdx - 1) === stage ? 2 : 1;
      comp.ties.filter(function (t) { return t.stage === stage; }).forEach(function (tie) {
        var homeId = leg === 1 && stage !== 'Final' ? tie.teamB : tie.teamA;
        var awayId = homeId === tie.teamA ? tie.teamB : tie.teamA;
        matches.push({
          homeId: homeId, awayId: awayId, comp: key, stage: stage,
          tieId: tie.id, leg: leg, contRound: roundIdx, date: '', time: '19:00',
          played: false, result: null,
          knockout: stage === 'Final' || stage === 'Playoff',
          neutral: stage === 'Final'
        });
      });
    });
    return matches;
  };

  function stagePrizeKey(stage) {
    return stage === 'Playoff' ? 'playoff' : stage === '16 Besar' ? '16'
      : stage === 'Perempat Final' ? 'perempat' : stage === 'Semifinal' ? 'semifinal'
      : stage === 'Final' ? 'finalis' : null;
  }

  // Setelah satu ronde kontinental dimainkan (foreground / latar):
  // catat hasil grup & tie, hadiah, berita, juara.
  MG.continentalAfterRound = function (state, rng, md) {
    var cont = state.continental;
    if (!cont || cont.pending) return;
    (md.matches || []).forEach(function (match) {
      if (!match.result) return;
      var comp = cont[match.comp];
      if (!comp) return;
      var isUser = match.homeId === state.userClubId || match.awayId === state.userClubId;
      if (match.group) {
        var group = comp.groups.find(function (g) { return g.name === match.group; });
        if (group && !group.results.some(function (r) {
          return r.homeId === match.homeId && r.awayId === match.awayId;
        })) {
          group.results.push({ homeId: match.homeId, awayId: match.awayId,
            homeGoals: match.result.homeGoals, awayGoals: match.result.awayGoals });
        }
        if (isUser && cont.userComp === match.comp) {
          var userWon = (match.homeId === state.userClubId && match.result.homeGoals > match.result.awayGoals) ||
            (match.awayId === state.userClubId && match.result.awayGoals > match.result.homeGoals);
          if (userWon) payPrize(state, match.comp, 'menang-grup', 'Bonus kemenangan fase grup');
        }
        return;
      }
      var tie = comp.ties.find(function (t) { return t.id === match.tieId; });
      if (!tie || tie.winner) return;
      var legResult = { homeId: match.homeId, awayId: match.awayId,
        homeGoals: match.result.homeGoals, awayGoals: match.result.awayGoals };
      if (match.leg === 2) tie.leg2 = legResult; else tie.leg1 = legResult;
      var decided = false;
      if (tie.stage === 'Playoff' || tie.stage === 'Final') {
        tie.winner = match.result.penaltyWinner ||
          (match.result.homeGoals > match.result.awayGoals ? match.homeId : match.awayId);
        tie.penalties = match.result.penalties || null;
        decided = true;
      } else if (tie.leg1 && tie.leg2) {
        function goalsFor(teamId) {
          return [tie.leg1, tie.leg2].reduce(function (sum, leg) {
            return sum + (leg.homeId === teamId ? leg.homeGoals : leg.awayGoals);
          }, 0);
        }
        tie.aggA = goalsFor(tie.teamA);
        tie.aggB = goalsFor(tie.teamB);
        if (tie.aggA !== tie.aggB) {
          tie.winner = tie.aggA > tie.aggB ? tie.teamA : tie.teamB;
        } else {
          var homeWinPens = rng.chance(0.5);
          tie.penalties = homeWinPens ? '5-4' : '4-5';
          tie.winner = homeWinPens ? match.homeId : match.awayId;
          match.result.penalties = tie.penalties;
          match.result.penaltyWinner = tie.winner;
        }
        decided = true;
      }
      if (!decided) return;
      var userInTie = tie.teamA === state.userClubId || tie.teamB === state.userClubId;
      if (tie.stage === 'Final') {
        comp.winner = tie.winner;
        comp.finished = true;
        comp.stage = 'Selesai';
        cont.history.unshift({ season: state.season, comp: comp.key, winner: tie.winner });
        cont.history = cont.history.slice(0, 30);
        if (tie.winner === state.userClubId) {
          var winPrize = payPrize(state, comp.key, 'juara', 'Hadiah juara');
          if (MG.applyConfidence) MG.applyConfidence(state, comp.key === 'lib' ? 12 : 8, 'Juara ' + comp.name);
          if (MG.addNews) MG.addNews(state, {
            cat: 'hasil', kind: 'good', importance: 'penting',
            title: 'JUARA ' + comp.name.toUpperCase() + '!',
            body: MG.clubData(state.userClubId).name + ' mengangkat trofi ' + comp.name +
              ' di final tempat netral. Hadiah juara ' + MG.fmtRp(winPrize) +
              ' masuk kas dan trofi tercatat di riwayat klub/manajer.'
          });
        } else if (MG.addNews) {
          MG.addNews(state, MG.clubData(tie.winner).name + ' menjuarai ' + comp.name +
            ' musim ' + state.season + (userInTie ? ' setelah mengalahkan tim Anda di final.' : '.'), 'info');
        }
        return;
      }
      if (userInTie && cont.userComp === comp.key) {
        var oppId = tie.teamA === state.userClubId ? tie.teamB : tie.teamA;
        if (tie.winner === state.userClubId) {
          var nextStage = tie.stage === 'Playoff' ? '16 Besar'
            : tie.stage === '16 Besar' ? 'Perempat Final'
            : tie.stage === 'Perempat Final' ? 'Semifinal' : 'Final';
          var amount = payPrize(state, comp.key, stagePrizeKey(nextStage), 'Hadiah lolos ' + nextStage);
          if (MG.applyConfidence) MG.applyConfidence(state, 3, 'Lolos ' + nextStage + ' ' + comp.name);
          if (MG.addNews) MG.addNews(state, {
            cat: 'hasil', kind: 'good',
            title: 'Lolos ' + nextStage + ' ' + comp.name + '!',
            body: 'Menyingkirkan ' + MG.clubData(oppId).name +
              (tie.aggA != null ? ' dengan agregat ' +
                (tie.teamA === state.userClubId ? tie.aggA + '-' + tie.aggB : tie.aggB + '-' + tie.aggA) : '') +
              (tie.penalties ? ' lewat adu penalti ' + tie.penalties : '') +
              '. Hadiah ' + MG.fmtRp(amount) + ' masuk kas.'
          });
        } else if (MG.addNews) {
          MG.addNews(state, {
            cat: 'hasil', kind: 'warn',
            title: 'Tersingkir di ' + tie.stage + ' ' + comp.name,
            body: MG.clubData(oppId).name + ' terlalu kuat' +
              (tie.aggA != null ? ' (agregat ' +
                (tie.teamA === state.userClubId ? tie.aggA + '-' + tie.aggB : tie.aggB + '-' + tie.aggA) + ')' : '') +
              (tie.penalties ? ', adu penalti ' + tie.penalties : '') + '. Fokus kembali ke liga.'
          });
        }
      }
    });
    // Fase grup selesai pada ronde 5: umumkan nasib klub user + hadiah lolos.
    if (md.contRound === 5) {
      ['lib', 'suda'].forEach(function (key) {
        var comp = cont[key];
        if (comp) comp.stage = key === 'lib' ? '16 Besar' : 'Playoff';
      });
      if (cont.userComp) {
        var ucomp = cont[cont.userComp];
        var gi = ucomp.groups.findIndex(function (g) { return g.clubs.indexOf(state.userClubId) >= 0; });
        var table = MG.continentalGroupTable(ucomp, gi);
        var pos = table.findIndex(function (t) { return t.id === state.userClubId; }) + 1;
        if (pos <= 2) {
          var amount = payPrize(state, cont.userComp, '16', 'Hadiah lolos 16 besar');
          ucomp.userStage = '16 Besar';
          if (MG.addNews) MG.addNews(state, {
            cat: 'hasil', kind: 'good',
            title: 'Lolos 16 besar ' + ucomp.name + '!',
            body: 'Finis peringkat ' + pos + ' ' + ucomp.groups[gi].name + ' dengan ' +
              table[pos - 1].pts + ' poin. Hadiah ' + MG.fmtRp(amount) + ' masuk kas.'
          });
        } else if (cont.userComp === 'lib' && pos === 3) {
          var playoffPrize = payPrize(state, 'suda', 'playoff', 'Hadiah playoff Sudamericana');
          cont.userComp = 'suda';
          cont.suda.userStage = 'Playoff';
          if (MG.addNews) MG.addNews(state, {
            cat: 'hasil', kind: 'info',
            title: 'Peringkat 3 grup: turun ke playoff Sudamericana',
            body: 'Gagal ke 16 besar Libertadores, tetapi peringkat 3 ' + ucomp.groups[gi].name +
              ' memberi tiket playoff Copa Sudamericana melawan runner-up grup Sudamericana. Hadiah ' +
              MG.fmtRp(playoffPrize) + ' masuk kas.'
          });
        } else if (MG.addNews) {
          MG.addNews(state, {
            cat: 'hasil', kind: 'warn',
            title: 'Tersingkir di fase grup ' + ucomp.name,
            body: 'Finis peringkat ' + pos + ' ' + ucomp.groups[gi].name + ' dengan ' +
              table[pos - 1].pts + ' poin. Perjalanan kontinental musim ini selesai.'
          });
        }
      }
    }
  };

  // ---- Dunia latar: klub user tidak lolos / di luar Amerika Selatan ---
  function backgroundScore(rng, homeId, awayId) {
    var h = MG.clubData(homeId), a = MG.clubData(awayId);
    var lambdaH = clamp(1.35 + (h.strength - a.strength) * 0.06 + 0.25, 0.25, 3.4);
    var lambdaA = clamp(1.15 + (a.strength - h.strength) * 0.06, 0.2, 3.2);
    return { homeGoals: rng.poisson(lambdaH), awayGoals: rng.poisson(lambdaA), penalties: null };
  }
  MG.playContinentalBackgroundRound = function (state, rng) {
    var cont = state.continental;
    if (!cont || cont.pending || cont.bgRound >= MG.CONTINENTAL_ROUNDS) return false;
    var matches = MG.continentalRoundMatches(state, cont.bgRound);
    matches.forEach(function (match) {
      match.result = backgroundScore(rng, match.homeId, match.awayId);
      match.played = true;
      if (match.knockout && match.result.homeGoals === match.result.awayGoals) {
        var homeWin = rng.chance(0.5);
        match.result.penalties = homeWin ? '5-4' : '4-5';
        match.result.penaltyWinner = homeWin ? match.homeId : match.awayId;
      }
    });
    MG.continentalAfterRound(state, rng, { contRound: cont.bgRound, matches: matches });
    cont.bgRound++;
    return true;
  };
  MG.continentalWeeklyTick = function (state, rng) {
    var cont = state.continental;
    if (!cont || cont.pending || !cont.background || state.seasonOver) return;
    if (state.matchdayIndex < (cont.bgNextMd || 0)) return;
    if (MG.playContinentalBackgroundRound(state, rng)) {
      cont.bgNextMd = state.matchdayIndex + (cont.bgInterval || 3);
    }
  };
  // Pastikan juara tercatat sebelum ringkasan akhir musim.
  MG.finishContinentalBackground = function (state, rng) {
    var cont = state.continental;
    if (!cont || cont.pending || !cont.background) return;
    var guard = 0;
    while (cont.bgRound < MG.CONTINENTAL_ROUNDS && guard++ < 20) {
      if (!MG.playContinentalBackgroundRound(state, rng)) break;
    }
  };

  // Akhir musim: hitung jatah musim depan dari posisi liga tier-1.
  MG.computeContinentalNext = function (state, rng) {
    var ranked = {};
    MG.SA_COUNTRIES.forEach(function (country) {
      if (state.countryId === country && state.division === 1) {
        if (MG.splitSeasonActive && MG.splitSeasonActive(state)) {
          // Apertura/Clausura (V2.6.2): juara kedua turnamen antre
          // paling depan, lalu tabel tahunan.
          ranked[country] = MG.splitSeasonRanking(state);
        } else {
          var table = MG.computeTable(state.leagueIds,
            state.results.filter(function (r) { return r.type === 'liga'; }));
          ranked[country] = table.map(function (t) { return t.id; });
        }
      } else {
        ranked[country] = MG.backgroundTable(rng, MG.saTier1Ids(country)).map(function (t) { return t.id; });
      }
    });
    var qual = MG.continentalQualifiers(ranked);
    var cont = state.continental;
    if (cont && !cont.pending) {
      if (cont.lib && cont.lib.winner) applyChampionSlot(qual, cont.lib.winner);
      if (cont.suda && cont.suda.winner) applyChampionSlot(qual, cont.suda.winner);
    }
    state.continentalNext = {
      forSeason: state.season + 1, lib: qual.lib, suda: qual.suda,
      byCountry: qual.byCountry,
      source: 'posisi liga musim ' + state.season + ' (negara Apertura/Clausura: juara turnamen + tabel tahunan; + jatah juara bertahan)'
    };
    return state.continentalNext;
  };

  // Untuk strip perhatian: laga kontinental user terdekat.
  MG.nextContinentalFixture = function (state) {
    var cont = state.continental;
    if (!cont || cont.pending || !cont.userComp) return null;
    for (var i = state.matchdayIndex; i < (state.fixtures || []).length; i++) {
      var md = state.fixtures[i];
      if (md.type !== 'kontinental') continue;
      var userMatch = (md.matches || []).find(function (m) {
        return m.homeId === state.userClubId || m.awayId === state.userClubId;
      });
      // Ronde tanpa laga user (mis. istirahat Libertadores saat playoff
      // Sudamericana, atau user sudah tersingkir) dilewati bila pasangan
      // sudah diketahui; bila belum diundi, tetap ditampilkan sebagai
      // laga kontinental dekat.
      if (md.generated && !userMatch) continue;
      return { md: md, index: i, weeksLeft: i - state.matchdayIndex, match: userMatch || null };
    }
    return null;
  };
  MG.continentalUserStatus = function (state) {
    var cont = MG.ensureContinental(state);
    if (!cont || cont.pending) return 'Mulai musim depan (save lama / musim berjalan tidak disisipi di tengah jalan).';
    if (!cont.userComp) return 'Tidak lolos musim ini — turnamen berjalan sebagai dunia latar.';
    var comp = cont[cont.userComp];
    if (comp.winner === state.userClubId) return 'Juara ' + comp.name + ' ' + cont.season + '!';
    return 'Bermain di ' + comp.name + ' — tahap: ' + (comp.userStage || comp.stage) + '.';
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = MG;
})(typeof window !== 'undefined' ? window : globalThis);
