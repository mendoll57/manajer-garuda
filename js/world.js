// world.js — registri dunia: negara, liga, regulasi, kompetisi kontinental.
// Data klub/pemain nyata: Indonesia (data-clubs.js + data-real.js), ASEAN
// (data-asean.js), Eropa (data-europe.js), semua dari Wikipedia 26 Des 2026.
// Regulasi diringkas dari aturan nyata; penyederhanaan dicatat di README.
(function (root) {
  'use strict';
  var MG = root.MG = root.MG || {};

  // Faktor ekonomi relatif Indonesia=1: skala gaji, nilai transfer, sponsor, TV.
  MG.ECON = { idn:1, mys:1.6, tha:1.8, vie:0.9, sgp:2.2, phl:0.7,
    eng:26, esp:18, ita:15, ger:16, fra:13, jpn:6, kor:4, chn:5, aus:3 };
  // Harga tiket dasar (Rp) per negara untuk klub rata-rata.
  MG.TICKET_BASE = { idn:50000, mys:90000, tha:100000, vie:60000, sgp:180000,
    phl:50000, eng:1100000, esp:800000, ita:700000, ger:650000, fra:600000 };

  function reg(o) {
    return Object.assign({
      tiebreak:'gd', foreignSlot:99, foreignPlay:99, u23Rule:'', u23Min:0,
      squadLimit:30, promo:0, releg:0, playoff:false,
      transferWindows:[[7,1,9,1],[1,1,2,1]], tvPool:12e9, prizePool:8e9,
      continental:{}, startMonth:8
    }, o || {});
  }
  MG.reg = reg;

  MG.COUNTRIES = [];
  MG.CLUB_REG = {};   // id -> data klub lengkap
  MG.LEAGUE_REG = {}; // id -> {id,name,countryId,tier,clubIds,reg}
  MG.COUNTRY_REG = {};

  function addCountry(c) {
    MG.COUNTRIES.push(c); MG.COUNTRY_REG[c.id] = c;
    c.leagues.forEach(function (l) { MG.LEAGUE_REG[l.id] = l; });
  }
  function addClub(c, countryId, leagueId) {
    c.countryId = countryId; c.leagueId = leagueId;
    c.strength = c.strength != null ? c.strength : c.rep;
    c.rep = c.rep != null ? c.rep : c.strength;
    c.fan = c.fan != null ? c.fan : Math.max(2, Math.min(10, Math.round((c.rep - 55) / 4)));
    c.ticket = c.ticket || Math.round((MG.TICKET_BASE[countryId] || 50000) * (0.6 + c.fan * 0.09));
    c.island = c.island || countryId;
    c.color = c.color || (c.colors && c.colors[0]) || '#2FBF71';
    c.logo = c.logo || ('assets/logos/' + c.id + '.png');
    c.econ = (MG.ECON[countryId] || 1) * (leagueId === 'idn2' ? 0.55 : leagueId === 'idn3' ? 0.22 : leagueId === 'idn4' ? 0.09 : 1);
    MG.CLUB_REG[c.id] = c;
    return c;
  }
  MG.addClub = addClub;

  // ---------- Indonesia: 4 jenjang ----------
  var idnL1 = MG.CLUBS_L1.map(function (c) { return addClub(Object.assign({}, c), 'idn', 'idn1'); });
  var idnL2 = MG.CLUBS_L2.map(function (c) { return addClub(Object.assign({}, c), 'idn', 'idn2'); });
  var aseanData = root.MG_ASEAN || { countries: [], indonesiaLower: {} };
  var lower = aseanData.indonesiaLower || {};
  var idnL3 = ((lower.liga3 && lower.liga3.clubs) || []).map(function (c) {
    return addClub(Object.assign({}, c, { id: c.id.indexOf('idn3-') === 0 ? c.id : 'idn3-' + c.id }), 'idn', 'idn3');
  });
  var idnL4 = ((lower.liga4 && lower.liga4.clubs) || []).map(function (c) {
    return addClub(Object.assign({}, c, { id: c.id.indexOf('idn4-') === 0 ? c.id : 'idn4-' + c.id }), 'idn', 'idn4');
  });
  // Pemain nyata Indonesia dari data-real.js ditempel ke klub.
  Object.keys(MG.REAL_SQUADS || {}).forEach(function (id) {
    if (MG.CLUB_REG[id]) MG.CLUB_REG[id].players = (MG.REAL_SQUADS[id] || []).map(function (p) {
      return { n: p.name, pos: p.pos, age: p.age, nat: p.nat, num: p.number };
    });
  });

  addCountry({
    id:'idn', name:'Indonesia', region:'asia', currency:'IDR', natCode:'IDN',
    cup:{ name:'I.League Cup', prize:6e9, note:'Piala Indonesia tidak digelar sejak 2018-19; pengganti aktif I.League Cup 38 klub Super League + Championship, maks 3 pemain asing. Di game: knockout 16 besar.' },
    leagues:[
      { id:'idn1', name:'Super League', tier:1, clubIds:idnL1.map(function(c){return c.id;}),
        reg:reg({ tiebreak:'h2h', foreignSlot:11, foreignPlay:7, u23Rule:'Wajib daftar min. 5 pemain U-23; kewajiban starter 45 menit dihapus mulai 2026-27 (diganti insentif), game tetap mendorong U-23 masuk XI', u23Min:1,
          squadLimit:35, releg:3, tvPool:9e9, prizePool:10e9,
          transferWindows:[[6,15,8,31],[1,1,2,7]],
          continental:{ aclTwo:1, asean:2 },
          continentalNote:'Juara ke ACL Two (preliminary) + ASEAN Club Championship; runner-up ke AFC Challenge League + ASEAN Club Championship. Indonesia tanpa slot ACL Elite. Tiebreaker: poin, head-to-head, selisih gol, gol, fair-play.' }) },
      { id:'idn2', name:'Championship', tier:2, clubIds:idnL2.map(function(c){return c.id;}),
        reg:reg({ tiebreak:'h2h', foreignSlot:3, foreignPlay:3, u23Rule:'Wajib daftar 5 pemain U-21, 1 starter minimal 45 menit', u23Min:1, squadLimit:30, promo:3, releg:3, playoff:true, tvPool:4e9, prizePool:3e9,
          transferWindows:[[6,15,8,31],[1,1,2,7]],
          continentalNote:'Nyata: 20 tim 2 grup triple round-robin, promosi 3 (2 juara grup + playoff runner-up), degradasi 3. Di game disederhanakan liga penuh 18 tim, 3 promosi, 3 degradasi.' }) },
      { id:'idn3', name:'Liga Nusantara', tier:3, clubIds:idnL3.map(function(c){return c.id;}),
        reg:reg({ foreignSlot:0, foreignPlay:0, squadLimit:28, promo:3, releg:6, tvPool:8e8, prizePool:8e8,
          transferWindows:[[7,1,9,30],[1,1,1,31]],
          continentalNote:'Nyata: 24 tim 4 grup triple round-robin + knockout, promosi 3, degradasi 6, Nov-Feb. Di game disederhanakan jadi liga penuh. Tanpa pemain asing.' }) },
      { id:'idn4', name:'Liga 4', tier:4, clubIds:idnL4.map(function(c){return c.id;}),
        reg:reg({ foreignSlot:0, foreignPlay:0, squadLimit:28, promo:6, releg:0, tvPool:2e8, prizePool:3e8,
          transferWindows:[[7,1,9,30],[1,1,1,31]],
          continentalNote:'Liga amatir PSSI; peserta nyata pilihan, format grup provinsi disederhanakan jadi liga penuh. 6 teratas promosi ke Liga Nusantara (realisasi 2025-26: 8 naik).' }) }
    ]
  });

  // ---------- ASEAN + Eropa dari file data ----------
  function importCountries(list, region, cupMap) {
    (list || []).forEach(function (cd) {
      var leagueId = cd.league.id;
      var clubs = (cd.clubs || []).map(function (c) {
        return addClub(Object.assign({}, c), cd.id, leagueId);
      });
      var L = cd.league;
      addCountry({
        id: cd.id, name: cd.name, region: region, currency: cd.currency || '',
        natCode: cd.natCode || cd.id.toUpperCase(),
        cup: (cupMap && cupMap[cd.id]) || { name:'Piala ' + cd.name, prize: 4e9 * (MG.ECON[cd.id] || 1), note:'Knockout domestik.' },
        leagues:[{ id: leagueId, name: L.name, tier: 1,
          clubIds: clubs.map(function (c) { return c.id; }),
          reg: reg({
            tiebreak: L.tiebreak || 'gd',
            foreignSlot: L.foreignSlot != null ? L.foreignSlot : 99,
            foreignPlay: L.foreignPlay != null ? L.foreignPlay : (L.foreignSlot != null ? L.foreignSlot : 99),
            u23Rule: L.u21Rule || L.u23Rule || '', squadLimit: L.squadLimit || 30,
            promo: L.promo || 0, releg: L.releg || 0,
            transferWindows: L.transferWindows || [[7,1,9,1],[1,1,2,1]],
            tvPool: (L.tvPool || (region === 'europe' ? 62e9 : 12e9)) * (MG.ECON[cd.id] || 1),
            prizePool: (L.prizePool || (region === 'europe' ? 28e9 : 8e9)) * (MG.ECON[cd.id] || 1),
            continental: L.continental || {},
            continentalNote: L.continentalNote || ''
          }) }]
      });
    });
  }
  importCountries(aseanData.countries, 'asia', {
    mys:{ name:'Piala FA Malaysia', prize:3e9, note:'Knockout; juara berhak ke ACL Two bila belum lolos liga.' },
    tha:{ name:'Thai FA Cup', prize:4e9, note:'Knockout; juara ke ACL Two.' },
    vie:{ name:'Piala Vietnam', prize:2e9, note:'Knockout domestik.' },
    sgp:{ name:'Singapore Cup', prize:2.5e9, note:'Knockout domestik.' },
    phl:{ name:'Copa Paulino Alcantara', prize:1.5e9, note:'Piala domestik Filipina.' }
  });
  importCountries((root.MG_EUROPE || {}).countries, 'europe', {
    eng:{ name:'FA Cup', prize:60e9, note:'Knockout tertua dunia; juara ke Europa League.' },
    esp:{ name:'Copa del Rey', prize:45e9, note:'Knockout; juara ke Europa League.' },
    ita:{ name:'Coppa Italia', prize:40e9, note:'Knockout; juara ke Europa League.' },
    ger:{ name:'DFB-Pokal', prize:45e9, note:'Knockout; juara ke Europa League.' },
    fra:{ name:'Coupe de France', prize:35e9, note:'Knockout; juara ke Europa League.' }
  });

  // ---------- Wakil Asia Timur untuk ACL (klub nyata, tanpa skuat Wikipedia) ----------
  MG.EAST_ASIA = [
    { id:'vissel', name:'Vissel Kobe', short:'VIS', city:'Kobe', stadium:'Noevir Stadium', cap:30132, rep:82, countryId:'jpn', colors:['#A6192E','#FFFFFF'] },
    { id:'kawasaki', name:'Kawasaki Frontale', short:'KAW', city:'Kawasaki', stadium:'Todoroki Stadium', cap:26827, rep:81, countryId:'jpn', colors:['#00A0E9','#000000'] },
    { id:'machida', name:'FC Machida Zelvia', short:'MAC', city:'Machida', stadium:'Machida Gion Stadium', cap:15489, rep:79, countryId:'jpn', colors:['#00418E','#FFFFFF'] },
    { id:'ulsan', name:'Ulsan HD', short:'ULS', city:'Ulsan', stadium:'Ulsan Munsu Stadium', cap:44241, rep:81, countryId:'kor', colors:['#004B9B','#F2A900'] },
    { id:'jeonbuk', name:'Jeonbuk Hyundai Motors', short:'JEO', city:'Jeonju', stadium:'Jeonju World Cup Stadium', cap:42477, rep:80, countryId:'kor', colors:['#006341','#FFFFFF'] },
    { id:'seoul', name:'FC Seoul', short:'SEO', city:'Seoul', stadium:'Seoul World Cup Stadium', cap:66704, rep:78, countryId:'kor', colors:['#C8102E','#000000'] },
    { id:'shanghaiport', name:'Shanghai Port', short:'SHP', city:'Shanghai', stadium:'Pudong Football Stadium', cap:37000, rep:80, countryId:'chn', colors:['#C8102E','#FFFFFF'] },
    { id:'chengdu', name:'Chengdu Rongcheng', short:'CHE', city:'Chengdu', stadium:'Phoenix Hill Stadium', cap:50695, rep:78, countryId:'chn', colors:['#C8102E','#F2A900'] },
    { id:'melbournecity', name:'Melbourne City', short:'MEL', city:'Melbourne', stadium:'AAMI Park', cap:29950, rep:77, countryId:'aus', colors:['#6CACE4','#FFFFFF'] },
    { id:'gamba', name:'Gamba Osaka', short:'GAM', city:'Suita', stadium:'Panasonic Stadium Suita', cap:39694, rep:79, countryId:'jpn', colors:['#00418E','#000000'] },
    { id:'pohang', name:'Pohang Steelers', short:'POH', city:'Pohang', stadium:'Pohang Steel Yard', cap:17443, rep:78, countryId:'kor', colors:['#C8102E','#000000'] },
    { id:'beijing', name:'Beijing Guoan', short:'BEI', city:'Beijing', stadium:"Workers' Stadium", cap:68000, rep:78, countryId:'chn', colors:['#007A33','#F2A900'] }
  ];
  MG.EAST_ASIA.forEach(function (c) {
    addClub(Object.assign({}, c, { logo:'' }), c.countryId, 'acl-pool');
  });

  // ---------- Kompetisi kontinental ----------
  // format: grup (double round-robin) lalu knockout satu leg.
  MG.CONTINENTAL = {
    aclElite:{ id:'aclElite', name:'AFC Champions League Elite', region:'asia', teams:16, groups:4,
      prize: 10e6 * 16000, note:'Wilayah Timur 16 tim di game ini (2026-27 nyata 32 tim Barat+Timur fase liga). Slot ASEAN: Thailand 3, Malaysia 1, Vietnam preliminary. 4 grup, 2 teratas ke perempat final. Juara USD 10 juta.' },
    aclTwo:{ id:'aclTwo', name:'AFC Champions League Two', region:'asia', teams:16, groups:4,
      prize: 2.5e6 * 16000, note:'16 tim wilayah Timur di game ini (nyata 32 tim 8 grup). Indonesia 1 slot preliminary (juara Super League), Singapura 2, Thailand/Vietnam/Malaysia 1. Juara USD 2,5 juta.' },
    asean:{ id:'asean', name:'ASEAN Club Championship (Shopee Cup)', region:'asia', teams:12, groups:3,
      prize: 500000 * 16000, note:'12 tim di game ini (2026-27 nyata 16 tim, grup 2x7). Indonesia 2 slot: juara + runner-up Super League. 3 grup, juara grup + runner-up terbaik ke semifinal.' },
    ucl:{ id:'ucl', name:'UEFA Champions League', region:'europe', teams:32, groups:8,
      prize: 25e6 * 17500, note:'Format grup 8x4 di game ini (penyederhanaan dari fase liga 36 tim nyata). Slot liga: Inggris/Spanyol/Italia/Jerman 4, Prancis 3, plus EPS dan juara bertahan; sisanya dari 5 liga top di game. Juara EUR 25 juta.' },
    uel:{ id:'uel', name:'UEFA Europa League', region:'europe', teams:16, groups:4,
      prize: 13e6 * 17500, note:'16 tim dari 5 liga top Eropa di game ini, 4 grup.' },
    uecl:{ id:'uecl', name:'UEFA Conference League', region:'europe', teams:16, groups:4,
      prize: 7e6 * 17500, note:'16 tim dari 5 liga top Eropa di game ini, 4 grup.' }
  };

  MG.countryOf = function (clubId) { var c = MG.CLUB_REG[clubId]; return c ? MG.COUNTRY_REG[c.countryId] : null; };
  MG.leagueOfClub = function (clubId) { var c = MG.CLUB_REG[clubId]; return c ? MG.LEAGUE_REG[c.leagueId] : null; };

  if (typeof module !== 'undefined' && module.exports) module.exports = MG;
})(typeof window !== 'undefined' ? window : globalThis);
