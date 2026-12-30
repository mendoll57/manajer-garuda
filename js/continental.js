// continental.js — V2.9.4: kompetisi kontinental penuh semua wilayah.
//
// Sepuluh kompetisi DIMAINKAN (bukan label zona saja):
//   Eropa: Liga Champions (UCL 24), Liga Europa (UEL 16),
//          Liga Konferensi (UECL 8)
//   Asia: ACL Elite (16), ACL Two (16), ASEAN Club Championship (12
//          peserta dari 6 negara ASEAN katalog; slot awal total 8 dari
//          template koefisien + 4 slot undangan ASEAN terkuat berikutnya
//          agar grup 3x4 terisi — dilabeli adaptasi)
//   Amerika Selatan: Copa Libertadores (32) & Sudamericana (32),
//          format V2.6.0 dipertahankan (playoff peringkat 3 Lib).
//   Amerika Utara: Concacaf Champions Cup (16, adaptasi katalog:
//          hanya AS/MLS yang ada di katalog, jadi 16 klub MLS teratas).
//   Dunia: Piala Dunia Antarklub / CWC (8 juara kontinental musim
//          lalu, knockout satu laga tempat netral di awal musim).
//
// Format adaptasi berlabel jujur (bukan format asli persis): fase grup
// kandang-tandang (grup isi 4), lolos 2 besar tiap grup (+ peringkat 3
// terbaik untuk UCL/ACC), knockout dua leg, final satu laga netral.
// Kualifikasi dari posisi liga tier-1 musim sebelumnya, juara bertahan
// tiap kompetisi, dan juara piala domestik negara user. Musim pertama:
// peringkat kekuatan klub, dilabeli apa adanya.
//
// Koefisien negara per wilayah dinamis: poin dari hasil klub negara itu
// di semua kompetisi kontinental (menang 2, imbang 1, bonus babak,
// dibagi jumlah peserta negara — pola UEFA/AFC), digabung bergulir ke
// koefisien. Peringkat koefisien menentukan template slot musim
// berikutnya: naik peringkat = slot bertambah/naik tier, turun =
// berkurang. Total peserta tiap kompetisi tetap.
//
// Kalender: 14 ronde tengah pekan. Kompetisi klub user dimainkan penuh
// (skuad asli diinstansiasi); kompetisi lain berjalan sebagai dunia
// latar dengan skor + pencetak gol/assist/kartu dari pratinjau skuad
// (tanpa menggelembungkan save), sehingga klasemen grup, bracket, top
// skor/assist/kartu/clean sheet semua kompetisi tetap hidup.
(function (root) {
  'use strict';
  var MG = root.MG = root.MG || {};
  var clamp = MG.clamp || function (v, a, b) { return Math.max(a, Math.min(b, v)); };

  MG.SA_COUNTRIES = ['BR', 'AR', 'UY', 'CL', 'CO'];
  MG.EUROPE_COUNTRIES = ['EN', 'ES', 'IT', 'DE', 'FR', 'NL', 'PT', 'BE'];
  MG.ASIA_COUNTRIES = ['SA', 'JP', 'KR', 'AU', 'TH', 'ID', 'MY', 'VN', 'SG', 'PH'];
  MG.ASEAN_COUNTRIES = ['ID', 'MY', 'TH', 'VN', 'SG', 'PH'];

  // Definisi kompetisi. stages: jadwal 14 ronde (null = istirahat).
  // qualify: cara lolos dari grup ke knockout.
  var GROUP6 = ['Fase Grup', 'Fase Grup', 'Fase Grup', 'Fase Grup', 'Fase Grup', 'Fase Grup'];
  function stages(knockout) {
    var arr = GROUP6.slice();
    while (arr.length < 15 - knockout.length) arr.push(null);
    return arr.concat(knockout);
  }
  function stagesFrom(groupRounds, knockout) {
    var arr = [];
    for (var i = 0; i < groupRounds; i++) arr.push('Fase Grup');
    while (arr.length < 15 - knockout.length) arr.push(null);
    return arr.concat(knockout);
  }
  var KO_R16 = [null, '16 Besar', '16 Besar', 'Perempat Final', 'Perempat Final',
    'Semifinal', 'Semifinal', 'Final'];
  var KO_QF = ['Perempat Final', 'Perempat Final', 'Semifinal', 'Semifinal', 'Final'];
  var KO_SF = ['Semifinal', 'Semifinal', 'Final'];
  MG.CONTINENTAL_DEFS = {
    'ucl': { name: 'Liga Champions (UCL)', short: 'UCL', region: 'europe', color: '#2563eb',
      size: 24, groups: 6, qualify: 'top2+thirds4', stages: stages(KO_R16), coefWeight: 1,
      prizeFactor: 3.2, format: 'adaptasi katalog 24 klub, 6 grup isi 4, 2 besar + 4 peringkat 3 terbaik ke 16 besar 2 leg, final 1 leg netral (real: 36 klub fase liga, top8 langsung 16 besar, 9-24 playoff)' },
    'uel': { name: 'Liga Europa (UEL)', short: 'UEL', region: 'europe', color: '#f97316',
      size: 16, groups: 4, qualify: 'top2', stages: stages(KO_QF), coefWeight: 0.8,
      prizeFactor: 1.4, format: 'adaptasi katalog 16 klub, 4 grup isi 4, 2 besar ke perempat final 2 leg, final 1 leg netral (real: 36 klub fase liga seperti UCL)' },
    'uecl': { name: 'Liga Konferensi (UECL)', short: 'UECL', region: 'europe', color: '#14b8a6',
      size: 8, groups: 2, qualify: 'top2', stages: stages(KO_SF), coefWeight: 0.6,
      prizeFactor: 0.8, format: 'adaptasi katalog 8 klub, 2 grup isi 4, 2 besar ke semifinal 2 leg, final 1 leg netral (real: 36 klub fase liga 6 laga)' },
    'acl-elite': { name: 'ACL Elite', short: 'ACL Elite', region: 'asia', color: '#7c3aed',
      size: 16, groups: 4, qualify: 'top2',
      stages: stages(['Perempat Final', 'Semifinal', 'Final']),
      singleLegStages: ['Perempat Final', 'Semifinal', 'Final'],
      coefWeight: 1, prizeFactor: 1.8,
      format: 'zona Barat + Timur: adaptasi katalog 16 klub, 4 grup isi 4 (2 grup Barat, 2 grup Timur), 2 besar ke perempat final; QF/SF/final 1 leg tempat netral (real: 24 klub fase liga 2 wilayah Barat/Timur, top8 tiap zona ke 16 besar)' },
    'acl-two': { name: 'ACL Two', short: 'ACL Two', region: 'asia', color: '#c084fc',
      size: 16, groups: 4, qualify: 'top2', stages: stages(KO_QF), coefWeight: 0.7,
      prizeFactor: 0.9, format: 'zona Barat + Timur: adaptasi katalog 16 klub, 4 grup isi 4 (2 grup Barat, 2 grup Timur), 2 besar ke perempat final 2 leg, final 1 leg (real: 32 klub 8 grup Barat/Timur, top2 ke 16 besar)' },
    'acc': { name: 'ASEAN Club Championship', short: 'ACC', region: 'asia', color: '#22c55e',
      size: 12, groups: 2, qualify: 'top2', singleRoundRobin: true,
      stages: stagesFrom(5, ['Semifinal', 'Semifinal', 'Final', 'Final']),
      coefWeight: 0.6, prizeFactor: 0.55,
      format: 'adaptasi katalog 12 klub: 2 grup isi 6 single round-robin, 2 besar tiap grup langsung semifinal 2 leg, final 2 leg (real 2025-26: 14 klub 2 grup x7)' },
    'lib': { name: 'Copa Libertadores', short: 'Libertadores', region: 'southamerica', color: '#16a34a',
      size: 32, groups: 8, qualify: 'top2', coefWeight: 1, prizeFactor: 1,
      stages: GROUP6.concat([null]).concat(KO_R16),
      format: '32 klub, 8 grup isi 4, 2 besar ke 16 besar; peringkat 3 turun ke playoff Sudamericana' },
    'suda': { name: 'Copa Sudamericana', short: 'Sudamericana', region: 'southamerica', color: '#38bdf8',
      size: 32, groups: 8, qualify: 'top2-playoff', coefWeight: 0.7, prizeFactor: 0.35,
      stages: GROUP6.concat(['Playoff', 'Playoff', '16 Besar', '16 Besar',
        'Perempat Final', 'Perempat Final', 'Semifinal', 'Semifinal', 'Final']),
      format: '32 klub, 8 grup isi 4; juara grup ke 16 besar, runner-up playoff vs peringkat 3 Libertadores' },
    'concacaf': { name: 'Concacaf Champions Cup', short: 'Concacaf', region: 'northamerica', color: '#0ea5e9',
      size: 16, groups: 4, qualify: 'top2', stages: stages(KO_QF), coefWeight: 0.8,
      prizeFactor: 1.1, format: 'adaptasi katalog 16 klub MLS, 4 grup isi 4, 2 besar ke perempat final 2 leg, final 1 leg (real: 27 klub knockout murni Round One/16/QF/SF/Final)' },
    'cwc': { name: 'Piala Dunia Antarklub (CWC)', short: 'CWC', region: 'world', color: '#e8a33d',
      size: 8, groups: 0, qualify: 'knockout', stages: [], coefWeight: 1.2,
      prizeFactor: 2.6, format: 'adaptasi game tahunan 8 juara kontinental, QF/SF/Final 1 leg netral (real FIFA: 32 klub 8 grup, top2 ke 16 besar, 4 tahunan)' }
  };
  MG.CONTINENTAL_KEYS = Object.keys(MG.CONTINENTAL_DEFS);
  MG.CONTINENTAL_NAMES = {};
  MG.CONTINENTAL_KEYS.forEach(function (k) { MG.CONTINENTAL_NAMES[k] = MG.CONTINENTAL_DEFS[k].name; });
  MG.CONTINENTAL_ROUNDS = 15;
  // Jatah awal Amerika Selatan (template koefisien peringkat 1-2/3/4-5
  // menghasilkan angka yang sama; dipertahankan untuk kompatibilitas).
  MG.CONTINENTAL_SLOTS = {
    lib: { BR: 8, AR: 8, CO: 6, UY: 5, CL: 5 },
    suda: { BR: 7, AR: 7, CO: 6, UY: 6, CL: 6 }
  };
  MG.continentalSingleLeg = function (compKey, stage) {
    var def = MG.CONTINENTAL_DEFS[compKey];
    if (!def) return false;
    if (compKey === 'cwc') return true;
    if (def.singleLegStages && def.singleLegStages.indexOf(stage) >= 0) return true;
    if (stage === 'Final' && compKey !== 'acc') return true;
    return false;
  };
  MG.continentalStageAt = function (compKey, roundIdx) {
    var def = MG.CONTINENTAL_DEFS[compKey];
    return def ? (def.stages[roundIdx] || null) : null;
  };
  MG.isSouthAmericaCountry = function (countryId) {
    return MG.SA_COUNTRIES.indexOf(countryId) >= 0;
  };
  MG.continentalRegionOf = function (countryId) {
    if (MG.EUROPE_COUNTRIES.indexOf(countryId) >= 0) return 'europe';
    if (MG.ASIA_COUNTRIES.indexOf(countryId) >= 0) return 'asia';
    if (MG.SA_COUNTRIES.indexOf(countryId) >= 0) return 'southamerica';
    if (countryId === 'US') return 'northamerica';
    return null;
  };
  MG.CONTINENTAL_REGIONS = {
    europe: { label: 'Eropa (UEFA)', countries: MG.EUROPE_COUNTRIES, comps: ['ucl', 'uel', 'uecl'] },
    asia: { label: 'Asia & ASEAN (AFC/AFF)', countries: MG.ASIA_COUNTRIES, comps: ['acl-elite', 'acl-two', 'acc'] },
    southamerica: { label: 'Amerika Selatan (CONMEBOL)', countries: MG.SA_COUNTRIES, comps: ['lib', 'suda'] },
    northamerica: { label: 'Amerika Utara (Concacaf)', countries: ['US'], comps: ['concacaf'] }
  };

  // ---- Koefisien & template slot --------------------------------------
  // Template per peringkat koefisien wilayah. Total peserta tetap:
  // Eropa UCL24/UEL16/UECL8, Asia Elite16/Two16/ACC8(+4 undangan),
  // Amerika Selatan Lib32/Suda32, Concacaf US16.
  var SLOT_TEMPLATES = {
    europe: [
      { ucl: 4, uel: 2, uecl: 1 }, { ucl: 4, uel: 2, uecl: 1 },
      { ucl: 4, uel: 2, uecl: 1 }, { ucl: 4, uel: 2, uecl: 1 },
      { ucl: 3, uel: 2, uecl: 1 }, { ucl: 2, uel: 2, uecl: 1 },
      { ucl: 2, uel: 2, uecl: 1 }, { ucl: 1, uel: 2, uecl: 1 }
    ],
    asia: [
      { 'acl-elite': 4, 'acl-two': 1, acc: 0 },
      { 'acl-elite': 3, 'acl-two': 2, acc: 0 },
      { 'acl-elite': 3, 'acl-two': 2, acc: 0 },
      { 'acl-elite': 2, 'acl-two': 1, acc: 0 },
      { 'acl-elite': 1, 'acl-two': 2, acc: 1 },
      { 'acl-elite': 1, 'acl-two': 2, acc: 1 },
      { 'acl-elite': 1, 'acl-two': 2, acc: 1 },
      { 'acl-elite': 1, 'acl-two': 2, acc: 1 },
      { 'acl-elite': 0, 'acl-two': 1, acc: 2 },
      { 'acl-elite': 0, 'acl-two': 1, acc: 2 }
    ],
    southamerica: [
      { lib: 8, suda: 7 }, { lib: 8, suda: 7 }, { lib: 6, suda: 6 },
      { lib: 5, suda: 6 }, { lib: 5, suda: 6 }
    ],
    northamerica: [{ concacaf: 16 }]
  };
  var INITIAL_COEF = {
    europe: { EN: 92, ES: 88, IT: 84, DE: 82, FR: 74, NL: 66, PT: 64, BE: 56 },
    asia: { SA: 80, JP: 76, KR: 72, AU: 64, TH: 56, ID: 54, MY: 52, VN: 50, SG: 44, PH: 42 },
    southamerica: { BR: 86, AR: 84, CO: 72, UY: 66, CL: 64 },
    northamerica: { US: 60 }
  };
  MG.ensureContinentalCoef = function (state) {
    if (!state.continentalCoef || typeof state.continentalCoef !== 'object')
      state.continentalCoef = {};
    Object.keys(INITIAL_COEF).forEach(function (region) {
      if (!state.continentalCoef[region]) state.continentalCoef[region] = {};
      Object.keys(INITIAL_COEF[region]).forEach(function (country) {
        if (state.continentalCoef[region][country] == null)
          state.continentalCoef[region][country] = INITIAL_COEF[region][country];
      });
    });
    return state.continentalCoef;
  };
  // Peringkat koefisien satu wilayah: [{country, coef, rank, slots}].
  MG.coefficientTable = function (state, region) {
    var coef = state ? MG.ensureContinentalCoef(state) : INITIAL_COEF;
    var countries = MG.CONTINENTAL_REGIONS[region].countries.slice();
    var rows = countries.map(function (country) {
      return { country: country, coef: Math.round(((coef[region] || {})[country] || 0) * 10) / 10 };
    }).sort(function (a, b) { return b.coef - a.coef || a.country.localeCompare(b.country); });
    rows.forEach(function (row, i) {
      row.rank = i + 1;
      row.slots = Object.assign({}, SLOT_TEMPLATES[region][i] || {});
    });
    return rows;
  };
  // Slot semua negara dari koefisien saat ini: {country:{comp:n}}.
  MG.continentalSlotsAll = function (state) {
    var out = {};
    Object.keys(MG.CONTINENTAL_REGIONS).forEach(function (region) {
      MG.coefficientTable(state, region).forEach(function (row) { out[row.country] = row.slots; });
    });
    return out;
  };
  MG.continentalSlotsForCountry = function (state, countryId) {
    if (!countryId) return {};
    return MG.continentalSlotsAll(state || null)[countryId] || {};
  };

  // ---- V2.9.11 ranking liga dunia -----------------------------------
  // Satu tabel lintas wilayah dari koefisien kontinental yang sudah
  // bergerak tiap akhir musim (computeContinentalNext) + koefisien
  // liga katalog + kekuatan klub teratas. Bukan angka karangan statis:
  // prestasi kontinental negara menggerakkan poinnya antar musim.
  // Poin = koef liga*45 + rata-rata 5 klub terkuat*0,35 +
  // koefisien kontinental*0,25 (skala koefisien antarwilayah beda,
  // jadi bobotnya penyeimbang, bukan penentu tunggal).
  function leagueRankingRows(state) {
    var coef = state ? MG.ensureContinentalCoef(state) : INITIAL_COEF;
    var rows = (MG.COUNTRIES || []).map(function (c) {
      var region = MG.continentalRegionOf(c.id);
      var league = MG.tier1LeagueOf ? MG.tier1LeagueOf(c.id) : null;
      var clubs = league && MG.clubsInLeague ? MG.clubsInLeague(league.id) : [];
      var top = clubs.map(function (x) { return x.strength || 0; })
        .sort(function (a, b) { return b - a; }).slice(0, 5);
      var topAvg = top.length
        ? top.reduce(function (a, b) { return a + b; }, 0) / top.length : 0;
      var coefVal = region && coef[region] ? (coef[region][c.id] || 0) : 0;
      var points = Math.round((coefVal * 0.25 +
        (league ? (league.coef || 0) * 45 : 0) + topAvg * 0.35) * 10) / 10;
      return { countryId: c.id, countryName: c.name, region: region,
        regionLabel: region ? MG.CONTINENTAL_REGIONS[region].label : c.region,
        leagueId: league ? league.id : null,
        leagueName: league ? league.name : '-',
        coef: Math.round(coefVal * 10) / 10,
        leagueCoef: league ? league.coef : 0,
        topAvg: Math.round(topAvg * 10) / 10,
        points: points,
        slots: MG.continentalSlotsForCountry(state || null, c.id) };
    }).sort(function (a, b) {
      return b.points - a.points || b.coef - a.coef ||
        a.countryId.localeCompare(b.countryId);
    });
    rows.forEach(function (row, i) { row.rank = i + 1; });
    return rows;
  }
  MG.leagueWorldRanking = function (state) {
    var rows = leagueRankingRows(state);
    var prev = state && state.leagueRankingPrev;
    rows.forEach(function (row) {
      var prevRank = prev && prev.ranks ? prev.ranks[row.countryId] : null;
      row.prevRank = prevRank || null;
      row.movement = prevRank ? prevRank - row.rank : 0;
    });
    return rows;
  };
  // Snapshot peringkat sebelum koefisien musim ini diterapkan; gerakan
  // di tabel = selisih terhadap snapshot musim lalu ini.
  MG.snapshotLeagueRanking = function (state) {
    if (!state) return null;
    var ranks = {};
    leagueRankingRows(state).forEach(function (row) {
      ranks[row.countryId] = row.rank;
    });
    state.leagueRankingPrev = { season: state.season, ranks: ranks };
    return state.leagueRankingPrev;
  };
  MG.ensureLeagueRanking = function (state) {
    if (state && !state.leagueRankingPrev) MG.snapshotLeagueRanking(state);
    return state ? state.leagueRankingPrev : null;
  };
  // Zona kualifikasi dari posisi akhir liga tier-1 (semua wilayah).
  MG.continentalZone = function (countryId, pos, state) {
    if (!countryId || !pos) return null;
    var region = MG.continentalRegionOf(countryId);
    if (!region) return null;
    var slots = MG.continentalSlotsForCountry(state || null, countryId);
    var order = MG.CONTINENTAL_REGIONS[region].comps;
    var upto = 0;
    for (var i = 0; i < order.length; i++) {
      upto += slots[order[i]] || 0;
      if (pos <= upto) return order[i];
    }
    return null;
  };
  MG.tier1LeagueOf = function (countryId) {
    return MG.countryLeagues ? MG.countryLeagues(countryId).find(function (l) { return l.tier === 1; }) : null;
  };
  MG.tier1IdsOf = function (countryId) {
    var league = MG.tier1LeagueOf(countryId);
    return league ? MG.clubsInLeague(league.id).map(function (c) { return c.id; }) : [];
  };
  MG.saTier1League = MG.tier1LeagueOf;
  MG.saTier1Ids = MG.tier1IdsOf;
  MG.strengthRankedTier1 = function (countryId) {
    return MG.tier1IdsOf(countryId).slice().sort(function (a, b) {
      var ca = MG.clubData(a), cb = MG.clubData(b);
      return (cb.strength - ca.strength) || a.localeCompare(b);
    });
  };
  MG.strengthRankedSA = MG.strengthRankedTier1;

  // Alokasi peserta dari peringkat per negara + slot koefisien.
  // rankedByCountry: {country:[clubId urut peringkat]}.
  // Mengembalikan {qualifiers:{comp:[ids]}, byCountry:{country:{comp:[ids]}}}.
  MG.continentalAllocate = function (state, rankedByCountry, slotsAll) {
    var slots = slotsAll || MG.continentalSlotsAll(state || null);
    var qualifiers = {}, byCountry = {}, used = {};
    MG.CONTINENTAL_KEYS.forEach(function (k) { qualifiers[k] = []; });
    Object.keys(MG.CONTINENTAL_REGIONS).forEach(function (region) {
      var comps = MG.CONTINENTAL_REGIONS[region].comps;
      MG.CONTINENTAL_REGIONS[region].countries.forEach(function (country) {
        var ranked = (rankedByCountry[country] || []).slice();
        byCountry[country] = {};
        var idx = 0;
        comps.forEach(function (comp) {
          var n = (slots[country] || {})[comp] || 0;
          var picks = [];
          while (picks.length < n && idx < ranked.length) {
            var id = ranked[idx++];
            if (used[id]) continue;
            used[id] = true; picks.push(id);
          }
          byCountry[country][comp] = picks;
          qualifiers[comp] = qualifiers[comp].concat(picks);
        });
      });
    });
    // ACC: slot template total 8; lengkapi ke 12 dengan klub ASEAN
    // berikutnya yang belum lolos kompetisi mana pun (undangan AFF,
    // adaptasi berlabel) mengikuti peringkat negara masing-masing.
    var accNeed = MG.CONTINENTAL_DEFS.acc.size - qualifiers.acc.length;
    if (accNeed > 0) {
      var invitePool = [];
      MG.ASEAN_COUNTRIES.forEach(function (country) {
        (rankedByCountry[country] || []).forEach(function (id, i) {
          if (!used[id]) invitePool.push({ id: id, country: country, rank: i });
        });
      });
      invitePool.sort(function (a, b) {
        return a.rank - b.rank ||
          MG.clubData(b.id).strength - MG.clubData(a.id).strength;
      });
      invitePool.slice(0, accNeed).forEach(function (x) {
        used[x.id] = true;
        qualifiers.acc.push(x.id);
        byCountry[x.country] = byCountry[x.country] || {};
        byCountry[x.country].acc = (byCountry[x.country].acc || []).concat(x.id);
      });
    }
    return { qualifiers: qualifiers, byCountry: byCountry, slots: slots,
      ranked: rankedByCountry };
  };
  // Kompatibilitas V2.6.0: kualifikasi Amerika Selatan saja.
  MG.continentalQualifiers = function (rankedByCountry) {
    var alloc = MG.continentalAllocate(null, rankedByCountry);
    var byCountry = {};
    MG.SA_COUNTRIES.forEach(function (country) {
      byCountry[country] = {
        lib: (alloc.byCountry[country] || {}).lib || [],
        suda: (alloc.byCountry[country] || {}).suda || []
      };
    });
    return { lib: alloc.qualifiers.lib, suda: alloc.qualifiers.suda, byCountry: byCountry };
  };
  // Sisipkan klub (juara bertahan / juara piala) ke kompetisi: geser
  // peserta terakhir dari negara yang sama bila ada, selain itu peserta
  // terakhir keseluruhan. Klub yang tergeser keluar turnamen.
  function insertQualifier(alloc, compKey, clubId) {
    if (!clubId || alloc.qualifiers[compKey].indexOf(clubId) >= 0) return alloc;
    // Keluarkan dari kompetisi lain bila sudah lolos di sana; slot
    // kosongnya diisi klub berikutnya dari peringkat liga wilayah itu
    // agar jumlah peserta tiap kompetisi tetap penuh.
    var vacated = [];
    MG.CONTINENTAL_KEYS.forEach(function (k) {
      var i = alloc.qualifiers[k].indexOf(clubId);
      if (i >= 0) { alloc.qualifiers[k].splice(i, 1); vacated.push(k); }
    });
    var club = MG.clubData(clubId);
    var list = alloc.qualifiers[compKey];
    var size = MG.CONTINENTAL_DEFS[compKey].size;
    if (list.length >= size) {
      // V2.9.11.1: klub terlindungi (juara liga/juara kontinental)
      // tidak pernah tergeser oleh sisipan kualifikasi lain.
      var prot = alloc.protected || {};
      var dropIdx = -1;
      for (var i = list.length - 1; i >= 0; i--) {
        if (prot[list[i]]) continue;
        if (club && MG.clubData(list[i]).country === club.country) { dropIdx = i; break; }
      }
      if (dropIdx < 0) {
        for (var j = list.length - 1; j >= 0; j--) {
          if (!prot[list[j]]) { dropIdx = j; break; }
        }
      }
      if (dropIdx < 0) dropIdx = list.length - 1;
      list.splice(dropIdx, 1);
    }
    alloc.protected = alloc.protected || {};
    alloc.protected[clubId] = true;
    list.push(clubId);
    vacated.forEach(function (k) {
      if (k === compKey || k === 'cwc') return;
      var region = MG.continentalRegionOf(
        (MG.clubData(alloc.qualifiers[k][0]) || {}).country);
      var countries = region ? MG.CONTINENTAL_REGIONS[region].countries : [];
      var taken = {};
      MG.CONTINENTAL_KEYS.forEach(function (kk) {
        alloc.qualifiers[kk].forEach(function (id) { taken[id] = true; });
      });
      var pool = [];
      countries.forEach(function (country) {
        ((alloc.ranked || {})[country] || []).forEach(function (id, i) {
          if (!taken[id]) pool.push({ id: id, rank: i });
        });
      });
      pool.sort(function (a, b) {
        return a.rank - b.rank ||
          MG.clubData(b.id).strength - MG.clubData(a.id).strength;
      });
      while (alloc.qualifiers[k].length < MG.CONTINENTAL_DEFS[k].size && pool.length) {
        alloc.qualifiers[k].push(pool.shift().id);
      }
    });
    return alloc;
  }

  // ---- Hadiah uang ------------------------------------------------------
  var PRIZE_UNITS = {
    partisipasi: 1.5, 'menang-grup': 0.5, playoff: 0.8, '16': 2,
    perempat: 3, semifinal: 4.5, finalis: 6, juara: 12
  };
  MG.continentalPrize = function (state, compKey, stageKey) {
    var unit = PRIZE_UNITS[stageKey] || 0;
    var scale = MG.incomeScaleFor ? MG.incomeScaleFor(state.financeScale || 1) : 1;
    var factor = (MG.CONTINENTAL_DEFS[compKey] || {}).prizeFactor || 0.5;
    return Math.round(unit * 0.45e9 * scale * factor);
  };
  // V3.2: semua hadiah kontinental idempoten per musim+kompetisi+tahap
  // (bonus menang grup memakai suffix laga agar tetap per kemenangan).
  function payPrize(state, compKey, stageKey, label, keySuffix) {
    var amount = MG.continentalPrize(state, compKey, stageKey);
    if (amount <= 0) return 0;
    if (MG.payPrizeOnce) return MG.payPrizeOnce(state,
      'kontinental:' + compKey + ':' + stageKey + (keySuffix ? ':' + keySuffix : ''),
      label + ' (' + MG.CONTINENTAL_NAMES[compKey] + ')', amount);
    state.balance += amount;
    if (MG.logFinance) MG.logFinance(state,
      label + ' (' + MG.CONTINENTAL_NAMES[compKey] + ')', amount);
    return amount;
  }
  MG.continentalPayPrize = payPrize;

  // ---- Undian grup ------------------------------------------------------
  function drawGroups(rng, participants, groupCount) {
    var sorted = participants.slice().sort(function (a, b) {
      return MG.clubData(b).strength - MG.clubData(a).strength;
    });
    var potCount = Math.ceil(sorted.length / groupCount);
    var pots = [];
    for (var pi = 0; pi < potCount; pi++) pots.push([]);
    sorted.forEach(function (id, i) {
      pots[Math.min(potCount - 1, Math.floor(i / groupCount))].push(id);
    });
    var best = null, bestConflicts = Infinity;
    // Konflik sesama negara minimum teoretis (mis. Concacaf semua AS):
    // berhenti begitu tercapai agar undian tidak berputar sia-sia.
    var countryCounts = {};
    participants.forEach(function (id) {
      var c = MG.clubData(id).country;
      countryCounts[c] = (countryCounts[c] || 0) + 1;
    });
    var minConflicts = Object.values(countryCounts).reduce(function (sum, n) {
      return sum + Math.max(0, n - groupCount);
    }, 0);
    for (var attempt = 0; attempt < 60 && bestConflicts > minConflicts; attempt++) {
      var groups = [];
      for (var g = 0; g < groupCount; g++) groups.push([]);
      pots.forEach(function (pot) {
        var shuffled = pot.slice();
        for (var i = shuffled.length - 1; i > 0; i--) {
          var j = Math.floor(rng.next() * (i + 1));
          var t = shuffled[i]; shuffled[i] = shuffled[j]; shuffled[j] = t;
        }
        var usedGroups = {};
        shuffled.forEach(function (id) {
          var country = MG.clubData(id).country;
          var candidates = [];
          for (var gi = 0; gi < groupCount; gi++) {
            if (usedGroups[gi]) continue;
            var conflict = groups[gi].some(function (x) {
              return MG.clubData(x).country === country;
            });
            candidates.push({ gi: gi, conflict: conflict });
          }
          candidates.sort(function (a, b) {
            return (a.conflict ? 1 : 0) - (b.conflict ? 1 : 0);
          });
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
    var def = MG.CONTINENTAL_DEFS[key];
    return {
      key: key, name: def.name, region: def.region,
      participants: participants.slice(),
      groups: def.groups ? drawGroups(rng, participants, def.groups) : [],
      ties: [], stage: def.groups ? 'Fase Grup' : 'Perempat Final',
      winner: null, finished: false, userStage: null,
      stats: {}, statPool: {}, coefPoints: {}, coefBonusDone: false
    };
  }
  // Getter non-enumerable cont.lib / cont.ucl / ... -> cont.comps[key],
  // agar kode lama jalan tanpa menduplikasi data di save JSON.
  function attachCompGetters(cont) {
    MG.CONTINENTAL_KEYS.forEach(function (key) {
      try {
        Object.defineProperty(cont, key, {
          enumerable: false, configurable: true,
          get: function () { return cont.comps ? cont.comps[key] : null; }
        });
      } catch (e) { /* getter sudah ada */ }
    });
    return cont;
  }
  MG.continentalComp = function (state, key) {
    var cont = state && state.continental;
    return cont && cont.comps ? cont.comps[key] || null : null;
  };
  MG.continentalUserComps = function (state) {
    var cont = state && state.continental;
    if (!cont || !cont.comps) return [];
    return MG.CONTINENTAL_KEYS.filter(function (key) {
      var comp = cont.comps[key];
      return comp && comp.participants.indexOf(state.userClubId) >= 0;
    });
  };
  function foregroundKeys(state) {
    var keys = MG.continentalUserComps(state);
    // Amerika Selatan: kedua turnamen dimainkan penuh (perilaku V2.6.0,
    // playoff peringkat 3 menghubungkan keduanya).
    if (keys.indexOf('lib') >= 0 || keys.indexOf('suda') >= 0) {
      if (keys.indexOf('lib') < 0) keys.push('lib');
      if (keys.indexOf('suda') < 0) keys.push('suda');
    }
    return keys;
  }
  MG.ensureContinental = function (state) {
    if (!state) return null;
    MG.ensureContinentalCoef(state);
    var cont = state.continental;
    if (!cont || typeof cont !== 'object' || !cont.comps) {
      // Save lama / belum dibangun: seed musim berjalan (migrasi).
      MG.migrateContinentalSave(state);
      cont = state.continental;
    }
    if (!cont.history) cont.history = [];
    cont.userComps = MG.continentalUserComps(state);
    cont.userComp = cont.userComps.filter(function (k) { return k !== 'cwc'; })[0] ||
      cont.userComps[0] || null;
    cont.background = cont.userComps.length === 0;
    return attachCompGetters(cont);
  };

  function rankedAllCountries(state, rng, useCurrentTable) {
    var ranked = {};
    Object.keys(MG.CONTINENTAL_REGIONS).forEach(function (region) {
      MG.CONTINENTAL_REGIONS[region].countries.forEach(function (country) {
        if (useCurrentTable && state.countryId === country && state.division === 1 &&
            state.leagueIds && state.leagueIds.length) {
          if (MG.splitSeasonActive && MG.splitSeasonActive(state)) {
            ranked[country] = MG.splitSeasonRanking(state);
          } else {
            var table = MG.computeTable(state.leagueIds,
              (state.results || []).filter(function (r) { return r.type === 'liga'; }));
            // Awal musim tabel kosong: urut kekuatan.
            ranked[country] = table.some(function (t) { return t.p > 0; })
              ? table.map(function (t) { return t.id; })
              : MG.strengthRankedTier1(country);
          }
        } else if (useCurrentTable === 'background' && rng) {
          ranked[country] = MG.backgroundTable(rng, MG.tier1IdsOf(country))
            .map(function (t) { return t.id; });
        } else {
          ranked[country] = MG.strengthRankedTier1(country);
        }
      });
    });
    return ranked;
  }
  function cwcSeedParticipants(qualifiers) {
    // Musim pertama / tanpa juara musim lalu: klub terkuat tiap
    // kompetisi kontinental sebagai wakil juara (dilabeli adaptasi).
    var order = ['ucl', 'acl-elite', 'lib', 'concacaf', 'uel', 'acl-two', 'suda', 'acc'];
    var out = [];
    order.forEach(function (key) {
      var pool = (qualifiers[key] || []).filter(function (id) { return out.indexOf(id) < 0; });
      pool.sort(function (a, b) { return MG.clubData(b).strength - MG.clubData(a).strength; });
      if (pool[0]) out.push(pool[0]);
    });
    return out;
  }
  function buildContinentalSeason(state, rng, qualifiers, source, history) {
    var comps = {};
    MG.CONTINENTAL_KEYS.forEach(function (key) {
      comps[key] = makeComp(key, qualifiers[key] || [], rng);
    });
    var cont = {
      v294: true, season: state.season, pending: false,
      userComp: null, userComps: [], background: true,
      source: source, history: history || [], comps: comps,
      bgRound: 0, cwcRound: 0, bgInterval: 3, bgNextMd: 2, playedRounds: {}, playedCwcRounds: {},
      slots: MG.continentalSlotsAll(state)
    };
    state.continental = cont;
    if (cont.comps.cwc && cont.comps.cwc.participants.length >= 8)
      createTies(state, cont.comps.cwc, 'Perempat Final');
    cont.userComps = MG.continentalUserComps(state);
    cont.userComp = cont.userComps.filter(function (k) { return k !== 'cwc'; })[0] ||
      cont.userComps[0] || null;
    cont.background = cont.userComps.length === 0;
    return attachCompGetters(cont);
  }
  // Hanya lawan yang benar-benar dihadapi user yang diinstansiasi
  // (grup user + lawan knockout saat tie terbentuk); laga lain di
  // kompetisi user berjalan latar berstatistik agar save tetap ramping
  // dan karier baru tidak lambat.
  function instantiateForeground(state, rng) {
    MG.continentalUserComps(state).forEach(function (key) {
      var comp = MG.continentalComp(state, key);
      if (!comp) return;
      var ids = [];
      var group = comp.groups.find(function (g) {
        return g.clubs.indexOf(state.userClubId) >= 0;
      });
      if (group) ids = group.clubs.slice();
      comp.ties.forEach(function (t) {
        if (t.teamA === state.userClubId) ids.push(t.teamB);
        if (t.teamB === state.userClubId) ids.push(t.teamA);
      });
      ids.forEach(function (id) {
        if (MG.ensureClubInstantiated) MG.ensureClubInstantiated(state, rng, id);
      });
    });
  }
  function announceUserDraw(state) {
    var cont = state.continental;
    cont.userComps.forEach(function (key) {
      var comp = cont.comps[key];
      comp.userStage = comp.groups.length ? 'Fase Grup' : 'Perempat Final';
      var prize = payPrize(state, key, 'partisipasi', 'Hadiah partisipasi');
      // Kompetisi knockout murni (CWC): hadiah babak pertama yang dicapai.
      if (!comp.groups.length)
        prize += payPrize(state, key, 'perempat', 'Hadiah lolos Perempat Final');
      var group = comp.groups.find(function (g) {
        return g.clubs.indexOf(state.userClubId) >= 0;
      });
      if (MG.addNews) MG.addNews(state, {
        cat: 'hasil', kind: 'good', importance: 'penting',
        title: comp.name + ': ' + MG.clubData(state.userClubId).name +
          (group ? ' di ' + group.name : ' lolos'),
        body: (group
          ? 'Satu grup dengan ' + group.clubs
              .filter(function (id) { return id !== state.userClubId; })
              .map(function (id) { return MG.clubData(id).name; }).join(', ') + '. '
          : 'Knockout satu laga tempat netral melawan juara kontinental lain. ') +
          'Kualifikasi: ' + cont.source + '. Hadiah partisipasi ' +
          MG.fmtRp(prize) + ' masuk kas. Jadwal tengah pekan ada di menu Jadwal; ' +
          'klasemen grup, bracket, dan top skor di menu Kompetisi.'
      });
    });
    if (!cont.userComps.length && MG.addNews) {
      var slots = MG.continentalSlotsForCountry(state, state.countryId);
      var slotText = Object.keys(slots).filter(function (k) { return slots[k] > 0; })
        .map(function (k) { return MG.CONTINENTAL_DEFS[k].short + ' ' + slots[k] + ' slot'; })
        .join(', ');
      MG.addNews(state, 'Kompetisi kontinental musim ini berjalan tanpa ' +
        MG.clubData(state.userClubId).name + '. Jatah negara Anda: ' +
        (slotText || 'tidak ada') + ' dari klasemen liga. Hasil semua kompetisi ' +
        'bisa dipantau di menu Kompetisi (dropdown kompetisi).', 'info');
    }
  }

  // Dipanggil buildSeason: buat semua turnamen musim ini + entri
  // kalender bila klub user lolos salah satunya.
  MG.setupContinentalSeason = function (state, rng, fixtures) {
    MG.ensureContinentalCoef(state);
    var prev = state.continental;
    var history = (prev && prev.history) || [];
    var qualifiers, source;
    if (state.continentalNext && state.continentalNext.forSeason === state.season &&
        state.continentalNext.qualifiers) {
      qualifiers = state.continentalNext.qualifiers;
      source = state.continentalNext.source || 'posisi liga musim lalu';
      state.continentalNext = null;
    } else {
      var alloc = MG.continentalAllocate(state, rankedAllCountries(state, rng, false));
      qualifiers = alloc.qualifiers;
      qualifiers.cwc = cwcSeedParticipants(qualifiers);
      source = 'peringkat kekuatan klub (musim pertama / tanpa data musim lalu)';
    }
    var cont = buildContinentalSeason(state, rng, qualifiers, source, history);
    var leagueCount = (fixtures || []).filter(function (f) { return f.type === 'liga'; }).length;
    cont.bgInterval = clamp(Math.floor(Math.max(leagueCount, 14) / 15), 2, 3);
    instantiateForeground(state, rng);
    announceUserDraw(state);
    if (cont.userComps.length) return MG.continentalFixtureEntries(state, fixtures);
    return [];
  };

  // Migrasi save lama: kompetisi kontinental musim berjalan di-seed
  // sekarang (klasemen saat ini untuk negara user, kekuatan untuk negara
  // lain), ronde yang sudah lewat disimulasikan latar, dan bila klub
  // user lolos + kalender masih cukup, sisa ronde disisipkan ke jadwal.
  // Save yang sudah punya Libertadores/Sudamericana berjalan: kedua
  // turnamen itu dipertahankan apa adanya, kompetisi lain ditambahkan.
  MG.migrateContinentalSave = function (data) {
    if (!data || !data.userClubId) return false;
    MG.ensureContinentalCoef(data);
    var existing = data.continental;
    if (existing && existing.v294 && existing.comps) {
      attachCompGetters(existing);
      return false;
    }
    var rng = new MG.RNG(((data.seed || 1) ^ (data.season || 2026) * 2654435761) >>> 0);
    var history = (existing && existing.history) || [];
    var alloc = MG.continentalAllocate(data, rankedAllCountries(data, rng, true));
    var qualifiers = alloc.qualifiers;
    qualifiers.cwc = cwcSeedParticipants(qualifiers);
    // Pertahankan peserta Libertadores/Sudamericana lama bila ada.
    ['lib', 'suda'].forEach(function (key) {
      if (existing && existing[key] && existing[key].participants &&
          existing[key].participants.length) {
        qualifiers[key] = existing[key].participants.slice();
      }
    });
    var cont = buildContinentalSeason(data, rng, qualifiers,
      'seed migrasi V2.9.4 (klasemen saat ini negara Anda, kekuatan klub negara lain)',
      history);
    ['lib', 'suda'].forEach(function (key) {
      if (existing && existing[key] && existing[key].groups) {
        var old = existing[key];
        old.stats = old.stats || {}; old.statPool = old.statPool || {};
        old.coefPoints = old.coefPoints || {};
        cont.comps[key] = old;
      }
    });
    cont.userComps = MG.continentalUserComps(data);
    cont.userComp = cont.userComps.filter(function (k) { return k !== 'cwc'; })[0] ||
      cont.userComps[0] || null;
    cont.background = cont.userComps.length === 0;
    // Ronde yang sudah lewat menurut progres musim: simulasikan latar.
    var totalFx = (data.fixtures || []).length || 40;
    var progress = clamp((data.matchdayIndex || 0) / totalFx, 0, 1);
    var roundsPlayed = data.seasonOver ? MG.CONTINENTAL_ROUNDS
      : Math.min(10, Math.floor(progress * MG.CONTINENTAL_ROUNDS));
    // Bila turnamen SA lama sudah berjalan, jangan putar ulang rondenya:
    // ronde latar hanya untuk kompetisi baru lewat penanda per-kompetisi.
    var saAlready = !!(existing && existing.lib && existing.lib.groups &&
      existing.lib.groups.some(function (g) { return g.results.length; }));
    if (saAlready) {
      var saRounds = Math.max.apply(null, existing.lib.groups.map(function (g) {
        return Math.ceil(g.results.length / 2);
      }).concat([0]));
      roundsPlayed = Math.max(roundsPlayed, Math.min(10, saRounds));
    }
    for (var r = 0; r < roundsPlayed; r++) {
      MG.playContinentalBackgroundRound(data, rng, saAlready ? ['lib', 'suda'] : null);
    }
    cont.bgRound = roundsPlayed;
    cont.cwcRound = Math.min(3, roundsPlayed);
    if (cont.cwcRound >= 3 && !cont.comps.cwc.finished) {
      while (cont.cwcRound < 3) MG.playCwcBackgroundRound(data, rng);
    }
    instantiateForeground(data, rng);
    // Sisipkan sisa ronde ke kalender bila user lolos dan musim berjalan.
    var inserted = 0;
    if (cont.userComps.length && !data.seasonOver && data.fixtures &&
        roundsPlayed < MG.CONTINENTAL_ROUNDS) {
      var remaining = data.fixtures.length - (data.matchdayIndex || 0);
      var entries = MG.continentalFixtureEntries(data, data.fixtures, roundsPlayed);
      entries.forEach(function (entry, i) {
        var pos = Math.min(data.fixtures.length,
          (data.matchdayIndex || 0) + 1 +
          Math.floor((i + 1) / (entries.length + 1) * Math.max(remaining - 1, 1)));
        data.fixtures.splice(pos, 0, entry);
        inserted++;
      });
      data.fixtures.sort(function (a, b) {
        return a.date < b.date ? -1 : a.date > b.date ? 1 : 0;
      });
      // matchdayIndex menunjuk laga berikutnya yang belum dimainkan.
      var nextIdx = data.fixtures.findIndex(function (f) {
        return !(f.matches && f.matches.length && f.matches.every(function (m) { return m.played; }));
      });
      if (nextIdx >= 0) data.matchdayIndex = nextIdx;
    }
    if (MG.addNews) MG.addNews(data, {
      cat: 'hasil', kind: 'info', importance: 'penting',
      title: 'Kompetisi kontinental kini dimainkan semua (V2.9.4)',
      body: 'UCL, UEL, UECL, ACL Elite, ACL Two, ASEAN Club Championship, ' +
        'Libertadores, Sudamericana, Concacaf, dan Piala Dunia Antarklub ' +
        'sekarang berjalan dengan jadwal, grup, bracket, dan top skor. ' +
        (cont.userComps.length
          ? 'Klub Anda lolos ke ' + cont.userComps.map(function (k) {
              return MG.CONTINENTAL_NAMES[k];
            }).join(' + ') + ' musim ini' +
            (inserted ? '; sisa rondenya sudah disisipkan ke jadwal.' : '.')
          : 'Klub Anda belum lolos musim ini; finis di zona berwarna klasemen untuk lolos musim depan.') +
        ' Koefisien negara menentukan jumlah slot musim berikutnya.'
    });
    return true;
  };

  // 14 entri tengah pekan + 3 entri CWC (awal musim) bila user lolos.
  MG.continentalFixtureEntries = function (state, fixtures, fromRound) {
    var leagueFixtures = (fixtures || []).filter(function (f) { return f.type === 'liga'; });
    var total = Math.max(leagueFixtures.length, 14);
    var entries = [];
    var start = fromRound || 0;
    for (var i = start; i < MG.CONTINENTAL_ROUNDS; i++) {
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
    var cont = state.continental;
    if (cont && cont.userComps && cont.userComps.indexOf('cwc') >= 0 &&
        !(fromRound > 2)) {
      ['Perempat Final', 'Semifinal', 'Final'].forEach(function (stage, idx) {
        var anchor2 = leagueFixtures[Math.min(2 + idx * 2, leagueFixtures.length - 1)];
        var date2 = anchor2
          ? new Date(new Date(anchor2.date + 'T12:00:00').getTime() + 3 * 864e5)
          : new Date(state.season, 8, 15 + idx * 14);
        entries.push({
          type: 'kontinental', round: idx + 1, cwcRound: idx, midweek: true,
          label: MG.CONTINENTAL_NAMES.cwc + ' ' + stage,
          date: date2.toISOString().slice(0, 10), matches: [], generated: false
        });
      });
    }
    return entries;
  };
  MG.continentalRoundLabel = function (state, roundIdx) {
    var cont = state.continental;
    var userKeys = cont && cont.userComps && cont.userComps.length
      ? cont.userComps.filter(function (k) { return k !== 'cwc'; })
      : MG.CONTINENTAL_KEYS.filter(function (k) { return k !== 'cwc'; });
    var parts = [];
    userKeys.forEach(function (key) {
      var stage = MG.continentalStageAt(key, roundIdx);
      if (!stage) return;
      var comp = cont && cont.comps ? cont.comps[key] : null;
      if (stage === 'Fase Grup') {
        var groupName = '';
        if (comp) {
          var g = comp.groups.find(function (gr) {
            return gr.clubs.indexOf(state.userClubId) >= 0;
          });
          if (g) groupName = ' ' + g.name.replace('Grup ', '');
        }
        parts.push(MG.CONTINENTAL_DEFS[key].short + ' Grup' + groupName +
          ' Pekan ' + (roundIdx + 1));
      } else {
        var leg = MG.continentalSingleLeg(key, stage) ? ''
          : ' Leg ' + (MG.continentalStageAt(key, roundIdx - 1) === stage ? 2 : 1);
        parts.push(MG.CONTINENTAL_DEFS[key].short + ' ' + stage + leg);
      }
    });
    if (!parts.length && userKeys.length)
      return userKeys.map(function (k) {
        return MG.CONTINENTAL_DEFS[k].short;
      }).join('/') + ' — jeda ronde';
    return parts.join(' • ') || 'Kontinental';
  };

  // V2.9.5 fix gap Jadwal: entri kalender kontinental baru berisi
  // matches saat ronde dimainkan (generated), jadi daftar Jadwal
  // sebelumnya hanya menampilkan "Pasangan belum diundi" untuk semua
  // ronde grup. Pratinjau ini menurunkan laga klub user secara
  // deterministik dari grup/tie yang sudah ada, tanpa mengubah state
  // dan tanpa menggelembungkan save. Knockout yang belum diundi
  // dilabeli jujur.
  MG.continentalSchedulePreview = function (state, md) {
    if (!state || !md || md.type !== 'kontinental') return null;
    var cont = state.continental;
    if (!cont || !cont.comps) return null;
    if (md.cwcRound != null) {
      var cwc = cont.comps.cwc;
      var stageC = ['Perempat Final', 'Semifinal', 'Final'][md.cwcRound];
      if (!cwc || !stageC) return null;
      var tieC = (cwc.ties || []).filter(function (t) {
        return t.stage === stageC &&
          (t.teamA === state.userClubId || t.teamB === state.userClubId);
      })[0];
      if (tieC) return { comp: 'cwc', stage: stageC, matches: [{
        homeId: tieC.teamA, awayId: tieC.teamB, comp: 'cwc', stage: stageC }] };
      if (stageC === 'Perempat Final' && cwc.participants &&
          cwc.participants.indexOf(state.userClubId) >= 0) {
        var pp = cwc.participants;
        var pairsC = [[pp[0], pp[7]], [pp[3], pp[4]], [pp[1], pp[6]], [pp[2], pp[5]]];
        var pairC = pairsC.filter(function (x) {
          return x[0] === state.userClubId || x[1] === state.userClubId;
        })[0];
        if (pairC) return { comp: 'cwc', stage: stageC, matches: [{
          homeId: pairC[0], awayId: pairC[1], comp: 'cwc', stage: stageC }] };
      }
      return { comp: 'cwc', stage: stageC, matches: [],
        note: 'Pasangan ' + stageC + ' ' + MG.CONTINENTAL_NAMES.cwc +
          ' ditentukan dari hasil babak sebelumnya.' };
    }
    var roundIdx = md.contRound;
    var userKeys = MG.continentalUserComps(state)
      .filter(function (k) { return k !== 'cwc'; });
    var matches = [], notes = [], compKey = null, stageLabel = null;
    userKeys.forEach(function (key) {
      var comp = cont.comps[key];
      var stage = MG.continentalStageAt(key, roundIdx);
      if (!comp || !stage) return;
      compKey = compKey || key;
      stageLabel = stageLabel || stage;
      if (stage === 'Fase Grup') {
        comp.groups.forEach(function (group) {
          if (group.clubs.indexOf(state.userClubId) < 0) return;
          var rounds = MG.roundRobin(group.clubs,
            MG.CONTINENTAL_DEFS[key].singleRoundRobin ? 1 : 2);
          (rounds[roundIdx] || []).forEach(function (pair) {
            if (pair[0] === state.userClubId || pair[1] === state.userClubId)
              matches.push({ homeId: pair[0], awayId: pair[1], comp: key,
                stage: group.name });
          });
        });
        return;
      }
      var leg = MG.continentalSingleLeg(key, stage) ? 1
        : MG.continentalStageAt(key, roundIdx - 1) === stage ? 2 : 1;
      var tie = (comp.ties || []).filter(function (t) {
        return t.stage === stage &&
          (t.teamA === state.userClubId || t.teamB === state.userClubId);
      })[0];
      if (tie) {
        var homeId = leg === 1 && stage !== 'Final' ? tie.teamB : tie.teamA;
        matches.push({ homeId: homeId,
          awayId: homeId === tie.teamA ? tie.teamB : tie.teamA,
          comp: key, stage: stage + (MG.continentalSingleLeg(key, stage)
            ? '' : ' Leg ' + leg) });
      } else {
        notes.push('Pasangan ' + MG.CONTINENTAL_DEFS[key].short + ' ' + stage +
          ' diundi setelah babak sebelumnya selesai.');
      }
    });
    if (!userKeys.length) return null;
    if (!matches.length && !notes.length) {
      // Ronde jeda untuk kompetisi user (mis. ronde playoff
      // Sudamericana saat klub user di UCL): bukan pasangan belum
      // diundi, memang tidak ada laga kompetisi user ronde ini.
      notes.push('Tidak ada laga ' + userKeys.map(function (k) {
        return MG.CONTINENTAL_DEFS[k].short;
      }).join('/') + ' di ronde ini (jeda antar-babak).');
    }
    return { comp: compKey, stage: stageLabel, matches: matches,
      note: notes.join(' ') || null };
  };

  // ---- Klasemen grup & kualifikasi knockout ----------------------------
  MG.continentalGroupTable = function (comp, groupIdx) {
    var group = comp.groups[groupIdx];
    return MG.computeTable(group.clubs, group.results);
  };
  function rankedAcrossGroups(comp, positionIdx) {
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
  // Daftar lolos knockout terurut unggulan (juara grup dulu).
  function knockoutSeeds(state, comp) {
    var def = MG.CONTINENTAL_DEFS[comp.key];
    var winners = comp.groups.map(function (g, gi) {
      return MG.continentalGroupTable(comp, gi)[0].id;
    });
    var runners = comp.groups.map(function (g, gi) {
      return MG.continentalGroupTable(comp, gi)[1].id;
    });
    if (def.qualify === 'top2') {
      // Pasangan silang juara vs runner-up grup lain (hindari sesama negara).
      var cross = runners.map(function (_, i) { return runners.length - 1 - i; });
      for (var a = 0; a < winners.length; a++) {
        if (MG.clubData(winners[a]).country !== MG.clubData(runners[cross[a]]).country) continue;
        for (var b = 0; b < winners.length; b++) {
          if (b === a) continue;
          if (MG.clubData(winners[a]).country !== MG.clubData(runners[cross[b]]).country &&
              MG.clubData(winners[b]).country !== MG.clubData(runners[cross[a]]).country) {
            var tmp = cross[a]; cross[a] = cross[b]; cross[b] = tmp;
            break;
          }
        }
      }
      return winners.map(function (w, i) { return [w, runners[cross[i]]]; });
    }
    if (def.qualify.indexOf('thirds') >= 0) {
      var nThirds = parseInt(def.qualify.replace('top2+thirds', ''), 10) || 0;
      var thirds = rankedAcrossGroups(comp, 2).slice(0, nThirds).map(function (r) { return r.id; });
      var seeds = winners.concat(runners).concat(thirds);
      var pairs = [];
      for (var i = 0; i < seeds.length / 2; i++)
        pairs.push([seeds[i], seeds[seeds.length - 1 - i]]);
      return pairs;
    }
    return [];
  }
  function tieId(compKey, stage, idx) {
    return compKey + '-' + stage.replace(/\s+/g, '').toLowerCase() + '-' + idx;
  }
  function createTies(state, comp, stage) {
    if (comp.ties.some(function (t) { return t.stage === stage; })) return;
    var cont = state.continental;
    var pairs = [];
    if (comp.key === 'cwc') {
      if (stage === 'Perempat Final') {
        var p = comp.participants;
        pairs = [[p[0], p[7]], [p[3], p[4]], [p[1], p[6]], [p[2], p[5]]]
          .filter(function (x) { return x[0] && x[1]; });
      } else {
        var prevC = stage === 'Semifinal' ? 'Perempat Final' : 'Semifinal';
        var winC = comp.ties.filter(function (t) { return t.stage === prevC; })
          .map(function (t) { return t.winner; });
        for (var c = 0; c + 1 < winC.length; c += 2) pairs.push([winC[c], winC[c + 1]]);
      }
    } else if (stage === 'Playoff') {
      var thirds = rankedAcrossGroups(cont.comps.lib, 2);
      var runners = rankedAcrossGroups(comp, 1);
      for (var i = 0; i < 8; i++) pairs.push([thirds[i].id, runners[7 - i].id]);
    } else if ((stage === '16 Besar' || stage === 'Perempat Final' || stage === 'Semifinal') &&
        !comp.ties.length) {
      pairs = knockoutSeeds(state, comp);
    } else if (stage === '16 Besar' && comp.key === 'suda') {
      var sudaWinners = comp.groups.map(function (g, gi) {
        return MG.continentalGroupTable(comp, gi)[0].id;
      });
      var playoffWinners = comp.ties.filter(function (t) { return t.stage === 'Playoff'; })
        .map(function (t) { return t.winner; });
      for (var s = 0; s < 8; s++) pairs.push([sudaWinners[s], playoffWinners[7 - s]]);
    } else {
      var prevStage = stage === 'Perempat Final' ? '16 Besar'
        : stage === 'Semifinal' ? 'Perempat Final' : 'Semifinal';
      var prevWinners = comp.ties.filter(function (t) { return t.stage === prevStage; })
        .map(function (t) { return t.winner; });
      for (var q = 0; q + 1 < prevWinners.length; q += 2)
        pairs.push([prevWinners[q], prevWinners[q + 1]]);
    }
    pairs.forEach(function (pair, idx) {
      comp.ties.push({
        id: tieId(comp.key, stage, idx), stage: stage,
        teamA: pair[0], teamB: pair[1],
        leg1: null, leg2: null, winner: null, penalties: null,
        aggA: null, aggB: null,
        neutral: stage === 'Final' || comp.key === 'cwc'
      });
    });
    comp.stage = stage;
    var userTie = comp.ties.find(function (t) {
      return t.stage === stage &&
        (t.teamA === state.userClubId || t.teamB === state.userClubId);
    });
    if (userTie && MG.continentalUserComps(state).indexOf(comp.key) >= 0) {
      comp.userStage = stage;
      var oppForSquad = userTie.teamA === state.userClubId ? userTie.teamB : userTie.teamA;
      if (MG.ensureClubInstantiated && !state.clubs[oppForSquad]) {
        var seedHash = 0;
        String(oppForSquad).split('').forEach(function (ch) {
          seedHash = (Math.imul(seedHash, 31) + ch.charCodeAt(0)) >>> 0;
        });
        MG.ensureClubInstantiated(state,
          new MG.RNG(((state.seed || 1) ^ seedHash ^ state.season * 7919) >>> 0), oppForSquad);
      }
      var oppId = userTie.teamA === state.userClubId ? userTie.teamB : userTie.teamA;
      if (MG.addNews) MG.addNews(state, {
        cat: 'hasil', kind: 'info',
        title: comp.name + ' ' + stage + ': vs ' + MG.clubData(oppId).name,
        body: stage === 'Final' || comp.key === 'cwc'
          ? 'Satu laga di tempat netral melawan ' + MG.clubData(oppId).name + '.'
          : stage === 'Playoff'
            ? 'Satu laga penentu melawan ' + MG.clubData(oppId).name +
              ' untuk tiket 16 besar Sudamericana.'
            : 'Dua leg melawan ' + MG.clubData(oppId).name +
              '; agregat imbang ditentukan adu penalti (tanpa gol tandang).'
      });
    }
  }

  // Laga satu ronde kontinental (semua kompetisi). Laga kompetisi user
  // ditandai foreground (dimainkan penuh), sisanya background:true.
  MG.continentalRoundMatches = function (state, roundIdx, skipKeys) {
    var cont = MG.ensureContinental(state);
    var matches = [];
    if (!cont) return matches;
    MG.CONTINENTAL_KEYS.forEach(function (key) {
      if (key === 'cwc') return;
      if (skipKeys && skipKeys.indexOf(key) >= 0) return;
      var comp = cont.comps[key];
      var stage = MG.continentalStageAt(key, roundIdx);
      if (!comp || !stage || comp.finished) return;
      if (stage === 'Fase Grup') {
        comp.groups.forEach(function (group) {
          var rounds = MG.roundRobin(group.clubs,
            MG.CONTINENTAL_DEFS[key].singleRoundRobin ? 1 : 2);
          (rounds[roundIdx] || []).forEach(function (pair) {
            matches.push({
              homeId: pair[0], awayId: pair[1], comp: key, stage: group.name,
              group: group.name, contRound: roundIdx, date: '', time: '19:00',
              played: false, result: null, knockout: false,
              background: !(pair[0] === state.userClubId || pair[1] === state.userClubId)
            });
          });
        });
        return;
      }
      createTies(state, comp, stage);
      var leg = MG.continentalSingleLeg(key, stage) ? 1
        : MG.continentalStageAt(key, roundIdx - 1) === stage ? 2 : 1;
      comp.ties.filter(function (t) { return t.stage === stage; }).forEach(function (tie) {
        var homeId = leg === 1 && stage !== 'Final' ? tie.teamB : tie.teamA;
        var awayId = homeId === tie.teamA ? tie.teamB : tie.teamA;
        matches.push({
          homeId: homeId, awayId: awayId, comp: key, stage: stage,
          tieId: tie.id, leg: leg, contRound: roundIdx, date: '', time: '19:00',
          played: false, result: null,
          background: !(homeId === state.userClubId || awayId === state.userClubId),
          knockout: MG.continentalSingleLeg(key, stage),
          neutral: MG.continentalSingleLeg(key, stage) && stage !== 'Playoff'
        });
      });
    });
    return matches;
  };
  MG.cwcRoundMatches = function (state, cwcRound) {
    var cont = MG.ensureContinental(state);
    var comp = cont && cont.comps.cwc;
    if (!comp || comp.finished) return [];
    var stage = ['Perempat Final', 'Semifinal', 'Final'][cwcRound];
    if (!stage) return [];
    createTies(state, comp, stage);
    return comp.ties.filter(function (t) { return t.stage === stage; }).map(function (tie) {
      return {
        homeId: tie.teamA, awayId: tie.teamB, comp: 'cwc', stage: stage,
        tieId: tie.id, leg: 1, cwcRound: cwcRound, date: '', time: '19:00',
        played: false, result: null,
        background: !(tie.teamA === state.userClubId || tie.teamB === state.userClubId),
        knockout: true, neutral: true
      };
    });
  };

  // ---- Statistik pemain per kompetisi -----------------------------------
  function statPoolFor(state, comp, clubId) {
    if (!comp.statPool) {
      // Cache nama latar: deterministik dari seed+klub+musim, jadi
      // tidak perlu disimpan di save (non-enumerable).
      try {
        Object.defineProperty(comp, 'statPool',
          { value: {}, enumerable: false, writable: true });
      } catch (e) { comp.statPool = {}; }
    }
    if (comp.statPool[clubId]) return comp.statPool[clubId];
    var pool = [];
    var inst = state.clubs && state.clubs[clubId];
    if (inst) {
      inst.squad.slice().sort(function (a, b) { return b.rating - a.rating; })
        .slice(0, 14).forEach(function (pl) { pool.push([pl.name, pl.pos]); });
    } else {
      // Nama asli bila data skuad liga sudah termuat; selain itu nama
      // generated deterministik (model latar, sama seperti skuad
      // generated klub tanpa data asli) — tanpa membuat skuad penuh
      // agar ronde latar tetap cepat dan save ramping.
      var cd = MG.clubData(clubId);
      var real = (MG.realSquadFor && MG.realSquadFor(cd)) ||
        (MG.partialRealSquadFor && MG.partialRealSquadFor(cd)) || [];
      var order = { FW: 0, MF: 1, DF: 2, GK: 3 };
      real.slice().sort(function (a, b) {
        return (order[MG.positionGroup(a.pos)] || 1) -
          (order[MG.positionGroup(b.pos)] || 1);
      }).slice(0, 14).forEach(function (pl) { pool.push([pl.name, pl.pos]); });
      if (pool.length < 14) {
        var hash = 0;
        String(clubId).split('').forEach(function (ch) {
          hash = (Math.imul(hash, 31) + ch.charCodeAt(0)) >>> 0;
        });
        var rng = new MG.RNG(((state.seed || 1) ^ hash ^
          (state.season || 2026) * 40503) >>> 0);
        var plan = ['FW', 'FW', 'FW', 'MF', 'MF', 'MF', 'MF',
          'DF', 'DF', 'DF', 'DF', 'FW', 'MF', 'GK'];
        var used = {};
        pool.forEach(function (pl) { used[pl[0]] = 1; });
        plan.forEach(function (pos) {
          if (pool.length < 14)
            pool.push([MG.playerName(rng, used, cd.country), pos]);
        });
      }
    }
    if (!pool.length) pool = [[MG.clubData(clubId).name + ' Striker', 'FW']];
    comp.statPool[clubId] = pool;
    return pool;
  }
  function statEntry(comp, name, clubId) {
    comp.stats = comp.stats || {};
    var key = clubId + '|' + name;
    if (!comp.stats[key]) comp.stats[key] = {
      name: name, clubId: clubId, goals: 0, assists: 0,
      yellow: 0, red: 0, cleanSheets: 0
    };
    return comp.stats[key];
  }
  function recordMatchStats(state, comp, match) {
    var res = match.result;
    if (!res) return;
    (res.scorers || []).forEach(function (g) {
      statEntry(comp, g.name, g.clubId || match.homeId).goals++;
    });
    (res.assists || []).forEach(function (a) {
      statEntry(comp, a.name, a.clubId || match.homeId).assists++;
    });
    (res.cards || []).forEach(function (c) {
      var e = statEntry(comp, c.name, c.clubId || match.homeId);
      if (c.red) e.red++; else e.yellow++;
    });
    // Clean sheet kiper tim yang tidak kebobolan.
    [[match.homeId, res.awayGoals], [match.awayId, res.homeGoals]].forEach(function (side) {
      if (side[1] !== 0) return;
      var pool = statPoolFor(state, comp, side[0]);
      var gk = pool.find(function (p) { return p[1] === 'GK'; }) || pool[pool.length - 1];
      if (gk) statEntry(comp, gk[0], side[0]).cleanSheets++;
    });
    // Poin koefisien: menang 2, imbang 1, berbobot tier kompetisi.
    var weight = MG.CONTINENTAL_DEFS[comp.key].coefWeight;
    comp.coefPoints = comp.coefPoints || {};
    [[match.homeId, res.homeGoals, res.awayGoals],
     [match.awayId, res.awayGoals, res.homeGoals]].forEach(function (side) {
      var country = MG.clubData(side[0]).country;
      var pts = side[1] > side[2] ? 2 : side[1] === side[2] ? 1 : 0;
      comp.coefPoints[country] = (comp.coefPoints[country] || 0) + pts * weight;
    });
  }
  // Pangkas statistik pemain kompetisi selesai: simpan gabungan
  // 20 teratas tiap kategori agar save tetap ramping.
  MG.pruneContinentalStats = function (comp) {
    if (!comp || !comp.stats) return;
    var keep = {};
    ['goals', 'assists', 'yellow', 'cleanSheets'].forEach(function (field) {
      MG.continentalLeaders(comp, field, 20).forEach(function (x) {
        keep[x.clubId + '|' + x.name] = true;
      });
    });
    Object.keys(comp.stats).forEach(function (k) {
      if (!keep[k]) delete comp.stats[k];
    });
    delete comp.statPool;
  };
  MG.continentalLeaders = function (comp, field, limit) {
    return Object.values(comp.stats || {})
      .filter(function (s) { return s[field] > 0; })
      .sort(function (a, b) {
        return b[field] - a[field] || b.goals - a.goals || b.assists - a.assists ||
          a.name.localeCompare(b.name);
      }).slice(0, limit || 10);
  };

  // ---- Hasil latar --------------------------------------------------------
  function backgroundPick(rng, pool, groups) {
    var cands = pool.filter(function (p) {
      return groups.indexOf(MG.positionGroup ? MG.positionGroup(p[1]) : p[1]) >= 0;
    });
    if (!cands.length) cands = pool;
    // Bobot urutan pool (terbaik di depan).
    var total = 0, weights = cands.map(function (_, i) {
      var w = Math.max(1, 12 - i * 1.4); total += w; return w;
    });
    var roll = rng.next() * total;
    for (var i = 0; i < cands.length; i++) {
      roll -= weights[i];
      if (roll <= 0) return cands[i];
    }
    return cands[cands.length - 1];
  }
  MG.continentalBackgroundResult = function (state, rng, match) {
    var comp = MG.continentalComp(state, match.comp);
    var h = MG.clubData(match.homeId), a = MG.clubData(match.awayId);
    var homeAdv = match.neutral ? 0 : 0.25;
    var lambdaH = clamp(1.35 + (h.strength - a.strength) * 0.06 + homeAdv, 0.25, 3.4);
    var lambdaA = clamp(1.15 + (a.strength - h.strength) * 0.06, 0.2, 3.2);
    var res = {
      homeId: match.homeId, awayId: match.awayId,
      homeGoals: rng.poisson(lambdaH), awayGoals: rng.poisson(lambdaA),
      scorers: [], assists: [], cards: [], penalties: null, penaltyWinner: null
    };
    [[match.homeId, res.homeGoals, 'H'], [match.awayId, res.awayGoals, 'A']]
      .forEach(function (side) {
        var pool = comp ? statPoolFor(state, comp, side[0]) : [];
        for (var g = 0; g < side[1]; g++) {
          var scorer = backgroundPick(rng, pool, ['FW', 'FW', 'MF']);
          res.scorers.push({ minute: rng.int(3, 90), side: side[2],
            name: scorer[0], clubId: side[0] });
          if (rng.chance(0.65)) {
            var assister = backgroundPick(rng, pool, ['MF', 'FW']);
            if (assister[0] !== scorer[0]) res.assists.push({
              minute: rng.int(3, 90), side: side[2], name: assister[0], clubId: side[0]
            });
          }
        }
        var nCards = rng.poisson(1.4);
        for (var c = 0; c < nCards; c++) {
          var booked = backgroundPick(rng, pool, ['DF', 'MF', 'FW']);
          res.cards.push({ minute: rng.int(5, 90), side: side[2],
            name: booked[0], clubId: side[0], red: rng.chance(0.05) });
        }
      });
    if (match.knockout && res.homeGoals === res.awayGoals) {
      var homeWin = rng.chance(0.5 + (h.strength - a.strength) * 0.01);
      res.penalties = homeWin ? '5-4' : '4-5';
      res.penaltyWinner = homeWin ? match.homeId : match.awayId;
    }
    return res;
  };

  function stagePrizeKey(stage) {
    return stage === 'Playoff' ? 'playoff' : stage === '16 Besar' ? '16'
      : stage === 'Perempat Final' ? 'perempat' : stage === 'Semifinal' ? 'semifinal'
      : stage === 'Final' ? 'finalis' : null;
  }
  var NEXT_STAGE = {
    'Playoff': '16 Besar', '16 Besar': 'Perempat Final',
    'Perempat Final': 'Semifinal', 'Semifinal': 'Final'
  };
  function finishComp(state, comp, winnerId, userInFinal) {
    comp.winner = winnerId;
    comp.finished = true;
    comp.stage = 'Selesai';
    var cont = state.continental;
    cont.history.unshift({ season: state.season, comp: comp.key, winner: winnerId });
    cont.history = cont.history.slice(0, 60);
    // Bonus koefisien babak: peserta QF/SF/finalis/juara.
    if (!comp.coefBonusDone) {
      comp.coefBonusDone = true;
      var weight = MG.CONTINENTAL_DEFS[comp.key].coefWeight;
      var bonus = function (clubId, pts) {
        if (!clubId) return;
        var country = MG.clubData(clubId).country;
        comp.coefPoints[country] = (comp.coefPoints[country] || 0) + pts * weight;
      };
      ['Perempat Final', 'Semifinal', 'Final'].forEach(function (stage, i) {
        var seen = {};
        comp.ties.filter(function (t) { return t.stage === stage; }).forEach(function (t) {
          [t.teamA, t.teamB].forEach(function (id) {
            if (!seen[id]) { seen[id] = true; bonus(id, [1, 2, 3][i]); }
          });
        });
      });
      bonus(winnerId, 5);
    }
    // Finalis kalah: hadiah finalis terpisah dari juara (idempoten;
    // biasanya sudah cair saat menang semifinal).
    if (userInFinal && winnerId !== state.userClubId)
      payPrize(state, comp.key, 'finalis', 'Hadiah finalis');
    // Penghargaan individu kompetisi: top skor/assist/clean sheet.
    // Uang masuk kas hanya bila pemenang dari klub user.
    if (!comp.awardsDone) {
      comp.awardsDone = true;
      [['goals', 'top skor', 'gol'], ['assists', 'top assist', 'assist'],
       ['cleanSheets', 'clean sheet terbanyak', 'clean sheet']]
        .forEach(function (spec) {
          var leader = MG.continentalLeaders(comp, spec[0], 1)[0];
          if (!leader || leader.clubId !== state.userClubId) return;
          var cash = MG.payPrizeOnce ? MG.payPrizeOnce(state,
            'kontinental:' + comp.key + ':award-' + spec[0],
            'Hadiah ' + spec[1] + ' ' + comp.name + ' (' + leader.name + ')',
            Math.round(150e6 * (MG.incomeScaleFor
              ? MG.incomeScaleFor(state.financeScale || 1) : 1) *
              ((MG.CONTINENTAL_DEFS[comp.key] || {}).prizeFactor || 0.5)))
            : 0;
          if (cash && MG.addNews) MG.addNews(state, {
            cat: 'hasil', kind: 'good',
            title: leader.name + ' ' + spec[1] + ' ' + comp.name,
            body: leader.name + ' memimpin ' + spec[1] + ' ' + comp.name +
              ' dengan ' + leader[spec[0]] + ' ' + spec[2] +
              '. Hadiah ' + MG.fmtRp(cash) + ' masuk kas klub.' });
        });
    }
    if (winnerId === state.userClubId) {
      var winPrize = payPrize(state, comp.key, 'juara', 'Hadiah juara');
      if (MG.applyConfidence) MG.applyConfidence(state,
        comp.key === 'ucl' || comp.key === 'lib' || comp.key === 'cwc' ? 12 : 8,
        'Juara ' + comp.name);
      if (MG.addNews) MG.addNews(state, {
        cat: 'hasil', kind: 'good', importance: 'penting',
        title: 'JUARA ' + comp.name.toUpperCase() + '!',
        body: MG.clubData(state.userClubId).name + ' mengangkat trofi ' + comp.name +
          '. Hadiah juara ' + MG.fmtRp(winPrize) +
          ' masuk kas dan trofi tercatat di riwayat klub/manajer.' +
          (comp.key !== 'cwc' ? ' Juara bertahan lolos lagi musim depan dan masuk Piala Dunia Antarklub.' : '')
      });
    } else if (MG.addNews) {
      // V2.9.11.1 berita besar dunia: final kontinental siapa lawan
      // siapa + hasil, langsung (bukan ringkasan mingguan).
      var finalTie = comp.ties.filter(function (t) {
        return t.stage === 'Final';
      })[0];
      var runnerId = finalTie
        ? (finalTie.winner === finalTie.teamA ? finalTie.teamB : finalTie.teamA)
        : null;
      MG.addNews(state, {
        cat: 'dunia', kind: 'info', importance: 'penting', clubId: winnerId,
        title: MG.clubData(winnerId).name + ' juara ' + comp.name + '!',
        body: 'Final ' + comp.name + ' musim ' + state.season + ': ' +
          MG.clubData(winnerId).name +
          (runnerId ? ' mengalahkan ' + MG.clubData(runnerId).name : '') +
          (finalTie && finalTie.aggA != null
            ? ' dengan agregat ' + finalTie.aggA + '-' + finalTie.aggB : '') +
          (userInFinal ? ' (tim Anda kalah di final).' : '.') +
          ' Gelar ini dari simulasi kompetisi musim berjalan.'
      });
    }
  }

  // Setelah satu ronde kontinental dimainkan (foreground / latar).
  MG.continentalAfterRound = function (state, rng, md) {
    var cont = state.continental;
    if (!cont || !cont.comps) return;
    cont.playedRounds = cont.playedRounds || {};
    cont.playedCwcRounds = cont.playedCwcRounds || {};
    if (md.contRound != null) {
      if (cont.playedRounds[md.contRound]) return;
      cont.playedRounds[md.contRound] = true;
      cont.bgRound = Math.max(cont.bgRound || 0, md.contRound + 1);
    }
    if (md.cwcRound != null) {
      if (cont.playedCwcRounds[md.cwcRound]) return;
      cont.playedCwcRounds[md.cwcRound] = true;
      cont.cwcRound = Math.max(cont.cwcRound || 0, md.cwcRound + 1);
    }
    var userKeys = MG.continentalUserComps(state);
    (md.matches || []).forEach(function (match) {
      if (!match.result) return;
      var comp = cont.comps[match.comp];
      if (!comp) return;
      var isUser = match.homeId === state.userClubId || match.awayId === state.userClubId;
      recordMatchStats(state, comp, match);
      if (match.group) {
        var group = comp.groups.find(function (g) { return g.name === match.group; });
        if (group && !group.results.some(function (r) {
          return r.homeId === match.homeId && r.awayId === match.awayId &&
            r.contRound === match.contRound;
        })) {
          group.results.push({ homeId: match.homeId, awayId: match.awayId,
            homeGoals: match.result.homeGoals, awayGoals: match.result.awayGoals,
            contRound: match.contRound });
        }
        if (isUser && userKeys.indexOf(match.comp) >= 0) {
          var userWon = (match.homeId === state.userClubId &&
              match.result.homeGoals > match.result.awayGoals) ||
            (match.awayId === state.userClubId &&
              match.result.awayGoals > match.result.homeGoals);
          if (userWon) payPrize(state, match.comp, 'menang-grup',
            'Bonus kemenangan fase grup',
            (match.contRound == null ? md.contRound : match.contRound) +
            '-' + match.homeId + '-' + match.awayId);
        }
        return;
      }
      var tie = comp.ties.find(function (t) { return t.id === match.tieId; });
      if (!tie || tie.winner) return;
      var legResult = { homeId: match.homeId, awayId: match.awayId,
        homeGoals: match.result.homeGoals, awayGoals: match.result.awayGoals };
      if (match.leg === 2) tie.leg2 = legResult; else tie.leg1 = legResult;
      var decided = false;
      if (MG.continentalSingleLeg(comp.key, tie.stage)) {
        tie.winner = match.result.penaltyWinner ||
          (match.result.homeGoals > match.result.awayGoals ? match.homeId : match.awayId);
        tie.penalties = match.result.penalties || null;
        decided = true;
      } else if (tie.leg1 && tie.leg2) {
        var goalsFor = function (teamId) {
          return [tie.leg1, tie.leg2].reduce(function (sum, leg) {
            return sum + (leg.homeId === teamId ? leg.homeGoals : leg.awayGoals);
          }, 0);
        };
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
        finishComp(state, comp, tie.winner, userInTie);
        return;
      }
      if (userInTie && userKeys.indexOf(comp.key) >= 0) {
        var oppId = tie.teamA === state.userClubId ? tie.teamB : tie.teamA;
        if (tie.winner === state.userClubId) {
          var nextStage = NEXT_STAGE[tie.stage];
          var amount = payPrize(state, comp.key, stagePrizeKey(nextStage),
            'Hadiah lolos ' + nextStage);
          if (MG.applyConfidence) MG.applyConfidence(state, 3,
            'Lolos ' + nextStage + ' ' + comp.name);
          if (MG.addNews) MG.addNews(state, {
            cat: 'hasil', kind: 'good',
            title: 'Lolos ' + nextStage + ' ' + comp.name + '!',
            body: 'Menyingkirkan ' + MG.clubData(oppId).name +
              (tie.aggA != null ? ' dengan agregat ' +
                (tie.teamA === state.userClubId ? tie.aggA + '-' + tie.aggB
                  : tie.aggB + '-' + tie.aggA) : '') +
              (tie.penalties ? ' lewat adu penalti ' + tie.penalties : '') +
              '. Hadiah ' + MG.fmtRp(amount) + ' masuk kas.'
          });
        } else if (MG.addNews) {
          MG.addNews(state, {
            cat: 'hasil', kind: 'warn',
            title: 'Tersingkir di ' + tie.stage + ' ' + comp.name,
            body: MG.clubData(oppId).name + ' terlalu kuat' +
              (tie.aggA != null ? ' (agregat ' +
                (tie.teamA === state.userClubId ? tie.aggA + '-' + tie.aggB
                  : tie.aggB + '-' + tie.aggA) + ')' : '') +
              (tie.penalties ? ', adu penalti ' + tie.penalties : '') +
              '. Fokus kembali ke liga.'
          });
        }
      }
    });
    // Fase grup selesai: umumkan nasib klub user (ACC single RR ronde 4).
    if (md.contRound === 5 || md.contRound === 4) {
      MG.CONTINENTAL_KEYS.forEach(function (key) {
        var comp = cont.comps[key];
        if (!comp || !comp.groups.length) return;
        var next = MG.continentalStageAt(key, 6) || MG.continentalStageAt(key, 7) ||
          MG.continentalStageAt(key, 8) || MG.continentalStageAt(key, 9) ||
          MG.continentalStageAt(key, 11);
        if (next) comp.stage = next;
      });
      userKeys.filter(function (k) { return k !== 'cwc'; }).forEach(function (key) {
        var lastGroupRound = MG.CONTINENTAL_DEFS[key].singleRoundRobin ? 4 : 5;
        if (md.contRound !== lastGroupRound) return;
        var comp = cont.comps[key];
        var gi = comp.groups.findIndex(function (g) {
          return g.clubs.indexOf(state.userClubId) >= 0;
        });
        if (gi < 0) return;
        var table = MG.continentalGroupTable(comp, gi);
        var pos = table.findIndex(function (t) { return t.id === state.userClubId; }) + 1;
        var qualify = MG.CONTINENTAL_DEFS[key].qualify;
        var thirdsN = qualify.indexOf('thirds') >= 0
          ? parseInt(qualify.replace('top2+thirds', ''), 10) : 0;
        var thirdThrough = pos === 3 && thirdsN > 0 &&
          rankedAcrossGroups(comp, 2).slice(0, thirdsN)
            .some(function (r) { return r.id === state.userClubId; });
        if (key === 'suda' && pos === 2) {
          var pp = payPrize(state, 'suda', 'playoff', 'Hadiah playoff Sudamericana');
          comp.userStage = 'Playoff';
          if (MG.addNews) MG.addNews(state, {
            cat: 'hasil', kind: 'info',
            title: 'Runner-up grup: playoff Sudamericana',
            body: 'Finis peringkat 2 ' + comp.groups[gi].name +
              '; satu laga playoff melawan peringkat 3 grup Libertadores ' +
              'untuk tiket 16 besar. Hadiah ' + MG.fmtRp(pp) + ' masuk kas.'
          });
        } else if (pos <= 2 || thirdThrough) {
          var nextStage = key === 'lib' || key === 'ucl' ? '16 Besar'
            : key === 'uecl' || key === 'acc' ? 'Semifinal' : 'Perempat Final';
          var amount = payPrize(state, key, stagePrizeKey(nextStage),
            'Hadiah lolos ' + nextStage);
          comp.userStage = nextStage;
          if (MG.addNews) MG.addNews(state, {
            cat: 'hasil', kind: 'good',
            title: 'Lolos ' + nextStage + ' ' + comp.name + '!',
            body: 'Finis peringkat ' + pos + ' ' + comp.groups[gi].name + ' dengan ' +
              table[pos - 1].pts + ' poin. Hadiah ' + MG.fmtRp(amount) + ' masuk kas.'
          });
        } else if (key === 'lib' && pos === 3) {
          var playoffPrize = payPrize(state, 'suda', 'playoff',
            'Hadiah playoff Sudamericana');
          cont.comps.suda.userStage = 'Playoff';
          if (MG.addNews) MG.addNews(state, {
            cat: 'hasil', kind: 'info',
            title: 'Peringkat 3 grup: turun ke playoff Sudamericana',
            body: 'Gagal ke 16 besar Libertadores, tetapi peringkat 3 ' +
              comp.groups[gi].name + ' memberi tiket playoff Copa Sudamericana ' +
              'melawan runner-up grup Sudamericana. Hadiah ' +
              MG.fmtRp(playoffPrize) + ' masuk kas.'
          });
          // Klub user kini peserta playoff Sudamericana musim ini.
          if (cont.comps.suda.participants.indexOf(state.userClubId) < 0)
            cont.comps.suda.participants.push(state.userClubId);
          cont.userComps = MG.continentalUserComps(state);
          cont.userComp = 'suda';
          instantiateForeground(state, rng);
        } else if (MG.addNews) {
          MG.addNews(state, {
            cat: 'hasil', kind: 'warn',
            title: 'Tersingkir di fase grup ' + comp.name,
            body: 'Finis peringkat ' + pos + ' ' + comp.groups[gi].name + ' dengan ' +
              table[pos - 1].pts + ' poin. Perjalanan kontinental musim ini selesai.'
          });
        }
      });
    }
    // Undi babak berikutnya SEGERA setelah babak ini tuntas, supaya
    // bracket menampilkan pasangan nyata (bukan statis "akan diundi")
    // selama jeda antar-ronde.
    MG.CONTINENTAL_KEYS.forEach(function (key) {
      if (key === 'cwc') {
        var cwc = cont.comps.cwc;
        if (cwc && !cwc.finished) {
          if (cwc.ties.some(function (t) { return t.stage === 'Perempat Final' && t.winner; }) &&
              cwc.ties.filter(function (t) { return t.stage === 'Perempat Final'; })
                .every(function (t) { return t.winner; }))
            createTies(state, cwc, 'Semifinal');
          if (cwc.ties.some(function (t) { return t.stage === 'Semifinal' && t.winner; }) &&
              cwc.ties.filter(function (t) { return t.stage === 'Semifinal'; })
                .every(function (t) { return t.winner; }))
            createTies(state, cwc, 'Final');
        }
        return;
      }
      var comp = cont.comps[key];
      if (!comp || comp.finished) return;
      var def = MG.CONTINENTAL_DEFS[key];
      var koStages = [];
      def.stages.forEach(function (st) {
        if (st && st !== 'Fase Grup' && koStages.indexOf(st) < 0) koStages.push(st);
      });
      var groupDone = comp.groups.length && comp.groups.every(function (g) {
        var perGroup = def.singleRoundRobin
          ? g.clubs.length * (g.clubs.length - 1) / 2
          : g.clubs.length * (g.clubs.length - 1);
        return g.results.length >= perGroup;
      });
      if (groupDone && koStages.length &&
          (key !== 'suda' || koStages[0] === 'Playoff'))
        createTies(state, comp, koStages[0]);
      koStages.forEach(function (st, i) {
        var ties = comp.ties.filter(function (t) { return t.stage === st; });
        if (ties.length && ties.every(function (t) { return t.winner; }) &&
            koStages[i + 1])
          createTies(state, comp, koStages[i + 1]);
      });
    });
    cont.userComps = MG.continentalUserComps(state);
    cont.background = cont.userComps.length === 0;
  };

  // ---- Dunia latar: user tidak lolos / kompetisi non-user ---------------
  MG.playContinentalBackgroundRound = function (state, rng, skipKeys) {
    var cont = MG.ensureContinental(state);
    if (!cont) return false;
    cont.playedRounds = cont.playedRounds || {};
    while (cont.bgRound < MG.CONTINENTAL_ROUNDS && cont.playedRounds[cont.bgRound])
      cont.bgRound++;
    if (cont.bgRound >= MG.CONTINENTAL_ROUNDS) return false;
    var matches = MG.continentalRoundMatches(state, cont.bgRound, skipKeys);
    matches.forEach(function (match) {
      match.result = MG.continentalBackgroundResult(state, rng, match);
      match.played = true;
    });
    MG.continentalAfterRound(state, rng, { contRound: cont.bgRound, matches: matches });
    return true;
  };
  MG.playCwcBackgroundRound = function (state, rng) {
    var cont = MG.ensureContinental(state);
    if (!cont) return false;
    cont.playedCwcRounds = cont.playedCwcRounds || {};
    while (cont.cwcRound < 3 && cont.playedCwcRounds[cont.cwcRound]) cont.cwcRound++;
    if (cont.cwcRound >= 3) return false;
    var matches = MG.cwcRoundMatches(state, cont.cwcRound);
    matches.forEach(function (match) {
      match.result = MG.continentalBackgroundResult(state, rng, match);
      match.played = true;
    });
    MG.continentalAfterRound(state, rng, { cwcRound: cont.cwcRound, matches: matches });
    return true;
  };
  MG.continentalWeeklyTick = function (state, rng) {
    var cont = MG.ensureContinental(state);
    if (!cont || state.seasonOver) return;
    // CWC tidak punya entri kalender kecuali user pesertanya: jalankan
    // latar berkala agar bracket tidak statis sampai akhir musim.
    if (cont.userComps.indexOf('cwc') < 0 && cont.cwcRound < 3 &&
        state.matchdayIndex >= 4 + cont.cwcRound * 6)
      MG.playCwcBackgroundRound(state, rng);
    // Bila user punya jadwal kontinental, ronde lain lewat kalender.
    if (cont.userComps.length) return;
    if (state.matchdayIndex < (cont.bgNextMd || 0)) return;
    var advanced = MG.playContinentalBackgroundRound(state, rng);
    if (cont.cwcRound < 3 && cont.bgRound % 4 === 1)
      MG.playCwcBackgroundRound(state, rng);
    if (advanced) cont.bgNextMd = state.matchdayIndex + (cont.bgInterval || 3);
  };
  MG.finishContinentalBackground = function (state, rng) {
    var cont = MG.ensureContinental(state);
    if (!cont) return;
    var guard = 0;
    while (cont.bgRound < MG.CONTINENTAL_ROUNDS && guard++ < 20) {
      if (!MG.playContinentalBackgroundRound(state, rng)) break;
    }
    guard = 0;
    while (cont.cwcRound < 3 && guard++ < 6) {
      if (!MG.playCwcBackgroundRound(state, rng)) break;
    }
    MG.CONTINENTAL_KEYS.forEach(function (key) {
      if (cont.comps[key] && cont.comps[key].finished)
        MG.pruneContinentalStats(cont.comps[key]);
    });
  };

  // ---- Akhir musim: koefisien + kualifikasi musim depan ------------------
  MG.continentalSeasonCoefPoints = function (state) {
    var cont = state.continental;
    var points = {}, participants = {};
    if (!cont || !cont.comps) return { points: points, participants: participants };
    MG.CONTINENTAL_KEYS.forEach(function (key) {
      var comp = cont.comps[key];
      if (!comp) return;
      Object.keys(comp.coefPoints || {}).forEach(function (country) {
        points[country] = (points[country] || 0) + comp.coefPoints[country];
      });
      comp.participants.forEach(function (id) {
        var country = MG.clubData(id).country;
        participants[country] = (participants[country] || 0) + 1;
      });
    });
    return { points: points, participants: participants };
  };
  MG.computeContinentalNext = function (state, rng) {
    var cont = MG.ensureContinental(state);
    // 1) Perbarui koefisien dari performa musim ini (rata-rata per peserta).
    var season = MG.continentalSeasonCoefPoints(state);
    // V2.9.11: bekukan ranking liga dunia sebelum koefisien bergerak,
    // agar tabel musim depan menunjukkan naik/turun yang jujur.
    if (MG.snapshotLeagueRanking) MG.snapshotLeagueRanking(state);
    var coef = MG.ensureContinentalCoef(state);
    var before = {};
    Object.keys(MG.CONTINENTAL_REGIONS).forEach(function (region) {
      MG.coefficientTable(state, region).forEach(function (row) {
        before[row.country] = { rank: row.rank, slots: row.slots };
      });
    });
    Object.keys(MG.CONTINENTAL_REGIONS).forEach(function (region) {
      MG.CONTINENTAL_REGIONS[region].countries.forEach(function (country) {
        var avg = (season.points[country] || 0) /
          Math.max(1, season.participants[country] || 0);
        coef[region][country] = Math.round(
          (coef[region][country] * 0.8 + avg * 2.4) * 10) / 10;
      });
    });
    // 2) Peringkat liga musim ini per negara (user nyata, lain latar;
    //    negara Apertura/Clausura: juara turnamen + tabel tahunan).
    var ranked = {};
    Object.keys(MG.CONTINENTAL_REGIONS).forEach(function (region) {
      MG.CONTINENTAL_REGIONS[region].countries.forEach(function (country) {
        if (state.countryId === country && state.division === 1) {
          if (MG.splitSeasonActive && MG.splitSeasonActive(state)) {
            ranked[country] = MG.splitSeasonRanking(state);
          } else {
            var table = MG.computeTable(state.leagueIds,
              state.results.filter(function (r) { return r.type === 'liga'; }));
            ranked[country] = table.map(function (t) { return t.id; });
          }
        } else if (MG.worldRankedCountry) {
          // V2.9.8: peringkat dari klasemen latar yang benar-benar
          // dimainkan semusim, bukan undian kekuatan sesaat.
          ranked[country] = MG.worldRankedCountry(state, country);
        } else {
          ranked[country] = MG.backgroundTable(rng, MG.tier1IdsOf(country))
            .map(function (t) { return t.id; });
        }
      });
    });
    var alloc = MG.continentalAllocate(state, ranked);
    // V2.9.11.1 prioritas slot: juara liga tiap negara terlindungi,
    // juara liga 5 besar Eropa + juara liga wilayah lain wajib tier
    // atas musim depan; juara kontinental tier bawah naik tier atas
    // (juara UEL -> UCL walau posisi liga di luar zona, dst).
    alloc.protected = {};
    Object.keys(ranked).forEach(function (country) {
      if (ranked[country] && ranked[country][0])
        alloc.protected[ranked[country][0]] = true;
    });
    var leagueChampComp = { europe: 'ucl', asia: 'acl-elite',
      southamerica: 'lib', northamerica: 'concacaf' };
    var top5Europe = ['EN', 'ES', 'IT', 'DE', 'FR'];
    Object.keys(MG.CONTINENTAL_REGIONS).forEach(function (region) {
      MG.CONTINENTAL_REGIONS[region].countries.forEach(function (country) {
        if (region === 'europe' && top5Europe.indexOf(country) < 0) return;
        var champ = ranked[country] && ranked[country][0];
        if (champ) insertQualifier(alloc, leagueChampComp[region], champ);
      });
    });
    var holderUp = { suda: 'lib', uel: 'ucl', uecl: 'uel', 'acl-two': 'acl-elite', acc: 'acl-two' };
    ['uecl', 'uel', 'ucl', 'acc', 'acl-two', 'acl-elite', 'suda', 'lib', 'concacaf']
      .forEach(function (key) {
        var comp = cont.comps[key];
        if (comp && comp.winner) {
          insertQualifier(alloc, holderUp[key] || key, comp.winner);
        }
      });
    // 4) Juara piala domestik SEMUA negara (V2.9.8: cup negara lain
    //    dimainkan latar): tiket tier kontinental terendah wilayahnya
    //    bila belum lolos (pola nyata cup winner).
    var region = MG.continentalRegionOf(state.countryId);
    Object.keys(MG.CONTINENTAL_REGIONS).forEach(function (reg) {
      var comps = MG.CONTINENTAL_REGIONS[reg].comps;
      MG.CONTINENTAL_REGIONS[reg].countries.forEach(function (country) {
        var cupWinner = MG.worldCupWinner
          ? MG.worldCupWinner(state, country)
          : (country === state.countryId && state.cup ? state.cup.winner : null);
        if (!cupWinner) return;
        var already = comps.some(function (k) {
          return alloc.qualifiers[k].indexOf(cupWinner) >= 0;
        });
        if (!already) insertQualifier(alloc, comps[comps.length - 1], cupWinner);
      });
    });
    // 5) CWC musim depan: juara 8 kompetisi kontinental musim ini.
    var cwcOrder = ['ucl', 'acl-elite', 'lib', 'concacaf', 'uel', 'acl-two', 'suda', 'acc'];
    var cwc = [];
    cwcOrder.forEach(function (key) {
      var comp = cont.comps[key];
      var winner = comp && comp.winner;
      if (winner && cwc.indexOf(winner) < 0) cwc.push(winner);
      else if (comp) {
        var final = comp.ties.find(function (t) { return t.stage === 'Final'; });
        var runner = final ? (final.winner === final.teamA ? final.teamB : final.teamA) : null;
        if (runner && cwc.indexOf(runner) < 0) cwc.push(runner);
      }
    });
    alloc.qualifiers.cwc = cwc.slice(0, 8);
    state.continentalNext = {
      forSeason: state.season + 1,
      qualifiers: alloc.qualifiers, byCountry: alloc.byCountry,
      slots: alloc.slots, cwc: alloc.qualifiers.cwc,
      lib: alloc.qualifiers.lib, suda: alloc.qualifiers.suda,
      source: 'posisi liga musim ' + state.season +
        ' + juara bertahan + juara piala domestik (slot dari koefisien terbaru)'
    };
    // 6) Berita koefisien negara user bila peringkat/slot berubah.
    if (region && MG.addNews) {
      var row = MG.coefficientTable(state, region)
        .find(function (r) { return r.country === state.countryId; });
      var old = before[state.countryId];
      var slotText = function (slots) {
        return Object.keys(slots || {}).filter(function (k) { return slots[k] > 0; })
          .map(function (k) { return MG.CONTINENTAL_DEFS[k].short + ' ' + slots[k]; })
          .join(', ') || 'tanpa slot';
      };
      MG.addNews(state, {
        cat: 'dunia', kind: 'info',
        title: 'Koefisien ' + MG.CONTINENTAL_REGIONS[region].label + ': negara Anda peringkat ' +
          row.rank + ' (' + row.coef + ')',
        body: 'Poin koefisien musim ini dari hasil klub-klub negara Anda di ' +
          'kompetisi kontinental. Slot musim depan: ' + slotText(row.slots) +
          (old && JSON.stringify(old.slots) !== JSON.stringify(row.slots)
            ? ' (berubah dari ' + slotText(old.slots) + ' karena peringkat koefisien bergerak).'
            : ' (tetap).') +
          ' Performa kontinental yang bagus menaikkan slot, yang buruk menurunkannya.'
      });
    }
    return state.continentalNext;
  };

  MG.nextContinentalFixture = function (state) {
    var cont = MG.ensureContinental(state);
    if (!cont || !cont.userComps.length) return null;
    for (var i = state.matchdayIndex; i < (state.fixtures || []).length; i++) {
      var md = state.fixtures[i];
      if (md.type !== 'kontinental') continue;
      var userMatch = (md.matches || []).find(function (m) {
        return m.homeId === state.userClubId || m.awayId === state.userClubId;
      });
      if (md.generated && !userMatch) continue;
      return { md: md, index: i, weeksLeft: i - state.matchdayIndex, match: userMatch || null };
    }
    return null;
  };
  MG.continentalUserStatus = function (state) {
    var cont = MG.ensureContinental(state);
    if (!cont) return '';
    if (!cont.userComps.length)
      return 'Tidak lolos musim ini — semua kompetisi kontinental berjalan dan bisa dipantau di menu Kompetisi.';
    return cont.userComps.map(function (key) {
      var comp = cont.comps[key];
      if (comp.winner === state.userClubId) return 'Juara ' + comp.name + ' ' + cont.season + '!';
      return comp.name + ' — tahap: ' + (comp.userStage || comp.stage);
    }).join(' • ') + '.';
  };

  // ---- V2.9.8: jelajah kompetisi semua negara -------------------------
  // Klasemen liga tiap divisi katalog + piala domestik + super cup
  // (+ piala liga untuk negara yang formatnya ada) negara lain
  // DISIMULASIKAN latar secara ringan dan deterministik mengikuti
  // progres pekan liga user: hasil dari kekuatan klub katalog, tanpa
  // instansiasi skuad. Save ringkas: baris klasemen array, hasil pekan
  // terakhir, top skor/assist 15 per liga, bracket cup per babak.
  // Juara liga/cup latar konsisten dengan kualifikasi kontinental
  // (computeContinentalNext membaca tabel latar ini, bukan undian
  // kekuatan sesaat) dan promosi/degradasi piramida negara lain
  // bertukar pool musim berikutnya. Format cup/super cup adalah
  // adaptasi game berlabel: peserta 16 terkuat tier-1 (+tier-2 bila
  // kurang), satu leg, penalti bila imbang.
  MG.WORLD_CUP_NAMES = {
    ID: 'Piala Indonesia', MY: 'Piala FA Malaysia', TH: 'Piala FA Thailand',
    VN: 'Piala Nasional Vietnam', SG: 'Piala Singapura', PH: 'Copa Paulino Alcantara',
    JP: 'Piala Kaisar (Emperor\'s Cup)', KR: 'Piala Korea', SA: 'Piala Raja (King\'s Cup)',
    AU: 'Piala Australia', EN: 'Piala FA', ES: 'Copa del Rey', IT: 'Coppa Italia',
    DE: 'DFB-Pokal', FR: 'Coupe de France', NL: 'KNVB Beker', PT: 'Taça de Portugal',
    BE: 'Piala Belgia', BR: 'Copa do Brasil', AR: 'Copa Argentina',
    UY: 'Copa Uruguay', CL: 'Copa Chile', CO: 'Copa Colombia', US: 'US Open Cup'
  };
  MG.WORLD_SUPERCUP_NAMES = {
    ID: 'Piala Presiden (Super Cup adaptasi)', MY: 'Piala Sumbangsih',
    TH: 'Thailand Champions Cup', VN: 'Super Cup Vietnam',
    SG: 'Community Shield Singapura', PH: 'Super Cup Filipina (adaptasi)',
    JP: 'Super Cup Jepang', KR: 'Super Cup Korea (adaptasi)',
    SA: 'Super Cup Arab Saudi', AU: 'Super Cup Australia (adaptasi)',
    EN: 'Community Shield', ES: 'Supercopa de España', IT: 'Supercoppa Italiana',
    DE: 'Supercup Jerman', FR: 'Trophée des Champions', NL: 'Johan Cruyff Schaal',
    PT: 'Supertaça de Portugal', BE: 'Super Cup Belgia',
    BR: 'Supercopa do Brasil', AR: 'Supercopa Argentina',
    UY: 'Supercopa Uruguaya', CL: 'Supercopa de Chile',
    CO: 'Superliga Colombiana', US: 'Super Cup AS (adaptasi)'
  };
  // Piala liga hanya untuk negara yang formatnya memang ada.
  MG.WORLD_LEAGUE_CUP_NAMES = {
    EN: 'Piala Liga (EFL Cup)', PT: 'Piala Liga Portugal',
    JP: 'J.League Cup', MY: 'Piala Malaysia', TH: 'Piala Liga Thailand'
  };
  var WC_STAGE_NAMES = { 32: '32 Besar', 16: '16 Besar', 8: 'Perempat Final',
    4: 'Semifinal', 2: 'Final' };
  MG.bracketStageNames = function (size) {
    var out = [], n = size;
    while (n >= 2) { out.push(WC_STAGE_NAMES[n] || (n + ' Besar')); n = n / 2; }
    return out;
  };
  function wcHash(s) {
    var h = 2166136261; s = String(s || '');
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function wcRng(state, tag) {
    return new MG.RNG((wcHash((state.seed || 1) + '|' + (state.season || 2026) +
      '|' + tag) ^ 0x9e3779b9) >>> 0);
  }
  function wcStrength(id) {
    var c = MG.clubData(id);
    return c ? c.strength : 70;
  }
  function wcSimScore(rng, homeId, awayId, neutral) {
    var lh = clamp(1.38 + (wcStrength(homeId) - wcStrength(awayId)) * 0.055 +
      (neutral ? 0 : 0.22), 0.25, 3.4);
    var la = clamp(1.14 + (wcStrength(awayId) - wcStrength(homeId)) * 0.055, 0.2, 3.2);
    return [rng.poisson(lh), rng.poisson(la)];
  }
  function wcKnockoutWinner(rng, a, b, hg, ag) {
    if (hg !== ag) return { winner: hg > ag ? a : b, pens: null };
    var aWin = rng.chance(0.5 + (wcStrength(a) - wcStrength(b)) * 0.008);
    return { winner: aWin ? a : b, pens: aWin ? '5-4' : '4-5' };
  }
  var wcPoolCache = {};
  function wcScorerPool(state, clubId) {
    var key = (state.season || 2026) + '|' + clubId;
    if (wcPoolCache[key]) return wcPoolCache[key];
    var fake = { statPool: {} };
    var pool = statPoolFor(state, fake, clubId);
    wcPoolCache[key] = pool;
    return pool;
  }
  function wcRecordScorers(state, rng, entry, clubId, goals) {
    if (!goals) return;
    entry.scorers = entry.scorers || [];
    var pool = wcScorerPool(state, clubId);
    for (var g = 0; g < goals; g++) {
      var scorer = backgroundPick(rng, pool, ['FW', 'FW', 'MF']);
      var row = entry.scorers.find(function (x) {
        return x[0] === scorer[0] && x[1] === clubId;
      });
      if (!row) { row = [scorer[0], clubId, 0, 0]; entry.scorers.push(row); }
      row[2]++;
      if (rng.chance(0.62)) {
        var assister = backgroundPick(rng, pool, ['MF', 'FW']);
        if (assister[0] !== scorer[0]) {
          var arow = entry.scorers.find(function (x) {
            return x[0] === assister[0] && x[1] === clubId;
          });
          if (!arow) { arow = [assister[0], clubId, 0, 0]; entry.scorers.push(arow); }
          arow[3]++;
        }
      }
    }
    if (entry.scorers.length > 40) {
      entry.scorers.sort(function (a, b) { return b[2] - a[2] || b[3] - a[3]; });
      entry.scorers = entry.scorers.slice(0, 24);
    }
  }
  function wcLeagueEntry(ids, league) {
    var rows = {};
    ids.forEach(function (id) { rows[id] = [0, 0, 0, 0, 0, 0, 0, '']; });
    var legs = league && league.rounds === 1 ? 1 : 2;
    var total = ids.length < 2 ? 0
      : (ids.length % 2 ? ids.length : ids.length - 1) * legs;
    return { ids: ids.slice(), played: 0, total: total, legs: legs,
      rows: rows, last: [], scorers: [] };
  }
  function wcPoolsFor(state, countryId, prevPools) {
    var pools = {};
    MG.countryLeagues(countryId).forEach(function (l) {
      var ids = null;
      if (countryId === state.countryId && state.divisionPools &&
          state.divisionPools[l.tier] && state.divisionPools[l.tier].length)
        ids = state.divisionPools[l.tier].slice();
      else if (prevPools && prevPools[countryId] && prevPools[countryId][l.tier] &&
          prevPools[countryId][l.tier].length)
        ids = prevPools[countryId][l.tier].slice();
      if (!ids || !ids.length)
        ids = MG.clubsInLeague(l.id).map(function (c) { return c.id; });
      pools[l.tier] = ids;
    });
    return pools;
  }
  function wcCupParticipants(pools) {
    var tier1 = (pools[1] || []).slice()
      .sort(function (a, b) { return wcStrength(b) - wcStrength(a); });
    var out = tier1.slice(0, 16);
    if (out.length < 16 && pools[2]) {
      var tier2 = pools[2].slice()
        .sort(function (a, b) { return wcStrength(b) - wcStrength(a); });
      out = out.concat(tier2.slice(0, 16 - out.length));
    }
    // Ukuran bracket pangkat dua terbesar yang terisi (16/8/4).
    var size = out.length >= 16 ? 16 : out.length >= 8 ? 8 : out.length >= 4 ? 4 : 0;
    return out.slice(0, size);
  }
  function wcMakeCup(name, participants) {
    return { name: name, participants: participants.slice(),
      stages: MG.bracketStageNames(participants.length).map(function (stage) {
        return { stage: stage, ties: [] };
      }),
      playedStages: 0, winner: null };
  }
  function wcAdvanceCup(state, rng, cup, frac, thresholds) {
    if (!cup || cup.winner) return;
    while (cup.playedStages < cup.stages.length &&
        frac >= thresholds[Math.min(cup.playedStages, thresholds.length - 1)]) {
      var idx = cup.playedStages;
      var alive;
      if (idx === 0) {
        // Seeding: terkuat vs terlemah, dst.
        var p = cup.participants;
        alive = [];
        for (var i = 0; i < p.length / 2; i++) alive.push(p[i], p[p.length - 1 - i]);
      } else {
        alive = cup.stages[idx - 1].ties.map(function (t) { return t[5]; });
      }
      var ties = [];
      for (var k = 0; k + 1 < alive.length; k += 2) {
        var a = alive[k], b = alive[k + 1];
        var score = wcSimScore(rng, a, b, idx === cup.stages.length - 1);
        var res = wcKnockoutWinner(rng, a, b, score[0], score[1]);
        ties.push([a, b, score[0], score[1], res.pens, res.winner]);
      }
      cup.stages[idx].ties = ties;
      cup.playedStages++;
      if (ties.length === 1) cup.winner = ties[0][5];
    }
  }
  function wcSuperCupEntry(state, countryId, pools, prevChamps) {
    var tier1 = (pools[1] || []).slice()
      .sort(function (a, b) { return wcStrength(b) - wcStrength(a); });
    var prev = prevChamps && prevChamps[countryId];
    var home = prev && prev.league ? prev.league : tier1[0];
    var away = prev && prev.cup && prev.cup !== home ? prev.cup
      : tier1.find(function (id) { return id !== home; });
    return { name: MG.WORLD_SUPERCUP_NAMES[countryId] || 'Super Cup',
      homeId: home || null, awayId: away || null,
      hg: null, ag: null, pens: null, winner: null, played: false,
      source: prev && prev.league
        ? 'Juara liga vs juara piala musim lalu'
        : 'Adaptasi musim pertama: dua klub terkuat katalog' };
  }
  function wcPlaySuperCup(state, rng, entry) {
    if (!entry || entry.played || !entry.homeId || !entry.awayId) return;
    var score = wcSimScore(rng, entry.homeId, entry.awayId, true);
    var res = wcKnockoutWinner(rng, entry.homeId, entry.awayId, score[0], score[1]);
    entry.hg = score[0]; entry.ag = score[1];
    entry.pens = res.pens; entry.winner = res.winner; entry.played = true;
  }
  MG.ensureWorldComp = function (state) {
    if (!state || !MG.COUNTRIES) return null;
    var wc = state.worldComp;
    if (wc && wc.season === state.season) {
      // Perbaikan pindah klub/negara di tengah musim: lengkapi entri
      // liga/cup yang belum ada agar jelajah tidak bolong.
      MG.COUNTRIES.forEach(function (c) {
        if (!wc.pools[c.id]) wc.pools[c.id] = wcPoolsFor(state, c.id, null);
        MG.countryLeagues(c.id).forEach(function (l) {
          if (!wc.leagues[l.id] && l.id !== state.leagueId)
            wc.leagues[l.id] = wcMakeLeagueEntry(state, l, wc.pools[c.id][l.tier]);
        });
        if (c.id !== state.countryId && !wc.cups[c.id])
          wc.cups[c.id] = wcMakeCup(MG.WORLD_CUP_NAMES[c.id] || 'Piala Domestik',
            wcCupParticipants(wc.pools[c.id]));
        if (MG.WORLD_LEAGUE_CUP_NAMES[c.id] && !wc.leagueCups[c.id])
          wc.leagueCups[c.id] = wcMakeCup(MG.WORLD_LEAGUE_CUP_NAMES[c.id],
            wcCupParticipants(wc.pools[c.id]));
        if (!wc.superCups[c.id]) {
          wc.superCups[c.id] = wcSuperCupEntry(state, c.id, wc.pools[c.id],
            state.worldCompPrev && state.worldCompPrev.champions);
          if (c.id !== state.countryId)
            wcPlaySuperCup(state, wcRng(state, 'supercup-' + c.id), wc.superCups[c.id]);
        }
      });
      return wc;
    }
    var prev = state.worldCompPrev || null;
    wc = { season: state.season, leagues: {}, cups: {}, leagueCups: {},
      superCups: {}, pools: {} };
    MG.COUNTRIES.forEach(function (c) {
      var pools = wcPoolsFor(state, c.id, prev && prev.pools);
      wc.pools[c.id] = pools;
      MG.countryLeagues(c.id).forEach(function (l) {
        if (l.id === state.leagueId) return; // liga user: tabel nyata
        wc.leagues[l.id] = wcMakeLeagueEntry(state, l, pools[l.tier]);
      });
      if (c.id !== state.countryId)
        wc.cups[c.id] = wcMakeCup(MG.WORLD_CUP_NAMES[c.id] || 'Piala Domestik',
          wcCupParticipants(pools));
      if (MG.WORLD_LEAGUE_CUP_NAMES[c.id])
        wc.leagueCups[c.id] = wcMakeCup(MG.WORLD_LEAGUE_CUP_NAMES[c.id],
          wcCupParticipants(pools));
      wc.superCups[c.id] = wcSuperCupEntry(state, c.id, pools,
        prev && prev.champions);
      // Super cup negara lain dimainkan awal musim (latar). Negara
      // user: dimainkan sebagai fixture bila klub user peserta,
      // selain itu latar saat progres berjalan.
      if (c.id !== state.countryId)
        wcPlaySuperCup(state, wcRng(state, 'supercup-' + c.id), wc.superCups[c.id]);
    });
    state.worldComp = wc;
    return wc;
  };
  function wcMakeLeagueEntry(state, league, ids) {
    ids = (ids || []).slice();
    if (league.id === 'id-liga4') {
      // Liga 4: 4 grup wilayah, klasemen per grup.
      var groups = {};
      ids.forEach(function (id) {
        var cd = MG.clubData(id);
        var g = (cd && cd.group) ||
          (state.liga4GroupAssign && state.liga4GroupAssign[id]) || 'a';
        if (!groups[g]) groups[g] = [];
        groups[g].push(id);
      });
      var entry = { ids: ids, groups: {}, played: 0, total: 0, last: [], scorers: [] };
      Object.keys(groups).forEach(function (g) {
        entry.groups[g] = wcLeagueEntry(groups[g], league);
        entry.total = Math.max(entry.total, entry.groups[g].total);
      });
      return entry;
    }
    return wcLeagueEntry(ids, league);
  }
  MG.worldCompProgress = function (state) {
    if (state.seasonOver) return 1;
    var liga = (state.fixtures || []).filter(function (f) { return f.type === 'liga'; });
    if (!liga.length) return 0;
    var played = liga.filter(function (f) {
      return f.matches.length && f.matches.every(function (m) { return m.played; });
    }).length;
    return played / liga.length;
  };
  var wcRoundsCache = {};
  function wcRoundsFor(entry) {
    var key = entry.legs + '|' + entry.ids.join(',');
    if (!wcRoundsCache[key])
      wcRoundsCache[key] = MG.roundRobin(entry.ids, entry.legs);
    return wcRoundsCache[key];
  }
  function wcAdvanceLeague(state, rng, entry, frac) {
    if (entry.groups) {
      Object.keys(entry.groups).forEach(function (g) {
        wcAdvanceLeague(state, rng, entry.groups[g], frac);
      });
      entry.played = Math.max.apply(null, Object.keys(entry.groups)
        .map(function (g) { return entry.groups[g].played; }).concat([0]));
      return;
    }
    var target = Math.min(entry.total, frac > 0 ? Math.ceil(frac * entry.total - 1e-9) : 0); // tier bawah ikut progres sejak pekan pertama
    if (frac >= 1) target = entry.total;
    if (target <= entry.played) return;
    var rounds = wcRoundsFor(entry);
    while (entry.played < target && entry.played < rounds.length) {
      var round = rounds[entry.played];
      entry.last = [];
      round.forEach(function (m) {
        var score = wcSimScore(rng, m[0], m[1], false);
        [[m[0], score[0], score[1]], [m[1], score[1], score[0]]]
          .forEach(function (side) {
            var r = entry.rows[side[0]];
            if (!r) return;
            r[0]++; r[4] += side[1]; r[5] += side[2];
            if (side[1] > side[2]) { r[1]++; r[6] += 3; r[7] = (r[7] + 'M').slice(-5); }
            else if (side[1] === side[2]) { r[2]++; r[6] += 1; r[7] = (r[7] + 'S').slice(-5); }
            else { r[3]++; r[7] = (r[7] + 'K').slice(-5); }
          });
        wcRecordScorers(state, rng, entry, m[0], score[0]);
        wcRecordScorers(state, rng, entry, m[1], score[1]);
        entry.last.push([m[0], m[1], score[0], score[1]]);
      });
      entry.played++;
    }
    entry.scorers.sort(function (a, b) { return b[2] - a[2] || b[3] - a[3]; });
    entry.scorers = entry.scorers.slice(0, 15);
  }
  MG.advanceWorldComp = function (state, rng, forceFrac) {
    var wc = MG.ensureWorldComp(state);
    if (!wc) return null;
    var frac = forceFrac != null ? forceFrac : MG.worldCompProgress(state);
    var useRng = rng || wcRng(state, 'advance-' + Math.round(frac * 100));
    Object.keys(wc.leagues).forEach(function (leagueId) {
      if (leagueId === state.leagueId) return;
      wcAdvanceLeague(state, useRng, wc.leagues[leagueId], frac);
    });
    Object.keys(wc.cups).forEach(function (countryId) {
      wcAdvanceCup(state, useRng, wc.cups[countryId], frac,
        [0.22, 0.45, 0.68, 0.92]);
    });
    Object.keys(wc.leagueCups).forEach(function (countryId) {
      wcAdvanceCup(state, useRng, wc.leagueCups[countryId], frac,
        [0.15, 0.35, 0.55, 0.78]);
    });
    var userSuper = wc.superCups[state.countryId];
    if (userSuper && !userSuper.played && frac > 0) {
      var fixturePending = (state.fixtures || []).some(function (f, i) {
        return f.type === 'supercup' && i >= state.matchdayIndex;
      });
      if (!fixturePending || frac >= 1)
        wcPlaySuperCup(state, useRng, userSuper);
    }
    return wc;
  };
  MG.worldLeagueTable = function (state, leagueId, groupKey) {
    var wc = MG.ensureWorldComp(state);
    var entry = wc && wc.leagues[leagueId];
    if (entry && entry.groups) entry = entry.groups[groupKey] ||
      entry.groups[Object.keys(entry.groups).sort()[0]];
    if (!entry) return [];
    return entry.ids.map(function (id) {
      var r = entry.rows[id] || [0, 0, 0, 0, 0, 0, 0, ''];
      return { id: id, p: r[0], w: r[1], d: r[2], l: r[3], gf: r[4],
        ga: r[5], pts: r[6], form: r[7] ? r[7].split('') : [] };
    }).sort(function (a, b) {
      return b.pts - a.pts || (b.gf - b.ga) - (a.gf - a.ga) ||
        b.gf - a.gf || wcStrength(b.id) - wcStrength(a.id) ||
        a.id.localeCompare(b.id);
    });
  };
  MG.worldRankedCountry = function (state, countryId) {
    if (countryId === state.countryId && state.division === 1) {
      if (MG.splitSeasonActive && MG.splitSeasonActive(state))
        return MG.splitSeasonRanking(state);
      var table = MG.computeTable(state.leagueIds,
        (state.results || []).filter(function (r) { return r.type === 'liga'; }));
      if (table.length) return table.map(function (t) { return t.id; });
    }
    var top = MG.tier1LeagueOf(countryId);
    if (!top) return [];
    var ranked = MG.worldLeagueTable(state, top.id).map(function (t) { return t.id; });
    return ranked.length ? ranked : MG.strengthRankedTier1(countryId);
  };
  MG.worldCupWinner = function (state, countryId) {
    if (countryId === state.countryId)
      return state.cup ? state.cup.winner : null;
    var wc = MG.ensureWorldComp(state);
    return wc && wc.cups[countryId] ? wc.cups[countryId].winner : null;
  };
  MG.finishWorldComp = function (state, rng) {
    var wc = MG.advanceWorldComp(state, rng, 1);
    if (!wc) return null;
    var champions = {};
    var nextPools = {};
    MG.COUNTRIES.forEach(function (c) {
      var pools = wc.pools[c.id] || {};
      var topLeague = MG.tier1LeagueOf(c.id);
      var leagueChamp = null;
      if (c.id === state.countryId && state.division === 1) {
        var rankedUser = MG.worldRankedCountry(state, c.id);
        leagueChamp = (MG.splitSeasonActive && MG.splitSeasonActive(state) &&
          state.splitSeason.champion) || rankedUser[0] || null;
      } else if (topLeague) {
        var t = MG.worldLeagueTable(state, topLeague.id);
        leagueChamp = t.length ? t[0].id : null;
      }
      champions[c.id] = {
        league: leagueChamp,
        cup: MG.worldCupWinner(state, c.id),
        leagueCup: wc.leagueCups[c.id] ? wc.leagueCups[c.id].winner : null,
        superCup: wc.superCups[c.id] ? wc.superCups[c.id].winner : null
      };
      // Pool musim depan: piramida negara lain bertukar promosi/
      // degradasi dari tabel latar; negara user mengikuti
      // divisionPools nyata (diperbarui nextSeason).
      var next = {};
      Object.keys(pools).forEach(function (tier) { next[tier] = pools[tier].slice(); });
      if (c.id !== state.countryId && pools[1] && pools[2]) {
        var spots = MG.pyramidSpots ? MG.pyramidSpots(c.id) : 3;
        var tier2League = MG.leagueForTier(c.id, 2);
        var down = MG.worldLeagueTable(state, topLeague.id)
          .slice(-spots).map(function (x) { return x.id; });
        var up = MG.promotedFromTable(
          MG.worldLeagueTable(state, tier2League.id), spots);
        next[1] = pools[1].filter(function (id) { return down.indexOf(id) < 0; })
          .concat(up);
        next[2] = pools[2].filter(function (id) { return up.indexOf(id) < 0; })
          .concat(down);
      }
      nextPools[c.id] = next;
    });
    state.worldCompPrev = { season: state.season, champions: champions,
      pools: nextPools };
    return state.worldCompPrev;
  };
  // Daftar kompetisi satu negara untuk jelajah UI.
  MG.worldCountryComps = function (state, countryId) {
    var out = [];
    MG.countryLeagues(countryId).forEach(function (l) {
      out.push({ key: 'league:' + l.id, kind: 'league', league: l,
        name: l.name + (l.tier > 1 ? ' (Divisi ' + l.tier + ')' : '') });
    });
    out.push({ key: 'cup', kind: 'cup',
      name: MG.WORLD_CUP_NAMES[countryId] || 'Piala Domestik' });
    if (MG.WORLD_LEAGUE_CUP_NAMES[countryId])
      out.push({ key: 'leaguecup', kind: 'leaguecup',
        name: MG.WORLD_LEAGUE_CUP_NAMES[countryId] });
    out.push({ key: 'supercup', kind: 'supercup',
      name: MG.WORLD_SUPERCUP_NAMES[countryId] || 'Super Cup' });
    return out;
  };
  // Bracket kontinental per babak (termasuk babak yang belum diundi:
  // slot TBD jujur sesuai format, bukan disembunyikan).
  MG.continentalBracket = function (state, compKey) {
    var cont = MG.ensureContinental(state);
    var def = MG.CONTINENTAL_DEFS[compKey];
    var comp = cont && cont.comps ? cont.comps[compKey] : null;
    if (!def || !comp) return [];
    var stageNames;
    if (compKey === 'cwc') stageNames = ['Perempat Final', 'Semifinal', 'Final'];
    else {
      stageNames = [];
      def.stages.forEach(function (s) {
        if (s && s !== 'Fase Grup' && stageNames.indexOf(s) < 0) stageNames.push(s);
      });
    }
    var expected = { 'Playoff': 8, '32 Besar': 16, '16 Besar': 8,
      'Perempat Final': 4, 'Semifinal': 2, 'Final': 1 };
    return stageNames.map(function (stage) {
      var ties = comp.ties.filter(function (t) { return t.stage === stage; });
      return { stage: stage, ties: ties,
        tbd: Math.max(0, (expected[stage] || ties.length) - ties.length) };
    });
  };
  // Bracket piala domestik negara user dari hasil yang tercatat.
  MG.userCupBracket = function (state) {
    var cup = state.cup;
    if (!cup) return [];
    var size = 16;
    var firstStage = '16 Besar';
    var results = cup.results || [];
    // Ukuran awal dari babak pertama yang tercatat / peserta tersisa.
    if (results.length) {
      var firstCount = 0;
      var stageSizes = [8, 4, 2, 1];
      var remaining = results.length;
      for (var i = 0; i < stageSizes.length; i++) {
        if (remaining >= stageSizes[i]) { firstCount = stageSizes[i]; break; }
      }
      size = Math.max(4, firstCount * 2);
      firstStage = WC_STAGE_NAMES[size] || firstStage;
    } else if (cup.alive) {
      size = cup.alive.length >= 16 ? 16 : cup.alive.length >= 8 ? 8 : 4;
      firstStage = WC_STAGE_NAMES[size] || firstStage;
    }
    var names = MG.bracketStageNames(size);
    var idx = 0;
    return names.map(function (stage, si) {
      var count = size / Math.pow(2, si + 1);
      var ties = [];
      for (var k = 0; k < count && idx < results.length; k++, idx++) {
        var r = results[idx];
        ties.push({ teamA: r.homeId, teamB: r.awayId,
          hg: r.homeGoals, ag: r.awayGoals, pens: r.penalties || null,
          winner: r.penaltyWinner ||
            (r.homeGoals > r.awayGoals ? r.homeId
              : r.awayGoals > r.homeGoals ? r.awayId : null) });
      }
      return { stage: stage, ties: ties, tbd: count - ties.length };
    });
  };


  if (typeof module !== 'undefined' && module.exports) module.exports = MG;
})(typeof window !== 'undefined' ? window : globalThis);
