// generate.js — generator pemain & staff dengan kalibrasi rating realistis.
// Liga 1: inti skuat 62-82, bintang ASEAN 80-86, 90+ praktis tidak ada.
(function (root) {
  'use strict';
  var MG = root.MG = root.MG || {};
  var clamp = MG.clamp;

  // Nama pemain generated per negara (pool nama depan/belakang; kombinasi
  // acak, bukan nama pemain asli). Indonesia memakai pool lama.
  MG.playerName = function (rng, used, countryId) {
    var pool = MG.namePoolFor ? MG.namePoolFor(countryId) : null;
    var first = pool ? pool[0] : MG.FIRST_NAMES;
    var last = pool ? pool[1] : MG.LAST_NAMES;
    for (var i = 0; i < 40; i++) {
      var n = rng.pick(first) + ' ' + rng.pick(last);
      if (!used || !used[n]) { if (used) used[n] = 1; return n; }
    }
    return rng.pick(first) + ' ' + rng.pick(last) + ' ' + rng.int(2, 99);
  };

  // Gaji bulanan dari rating: 65→~Rp35jt, 72→~Rp112jt, 78→~Rp300jt, 82→~Rp585jt.
  MG.wageFor = function (rating, age) {
    var base = 35e6 * Math.pow(1.18, rating - 65);
    if (age <= 20) base *= 0.45; else if (age >= 33) base *= 0.8;
    return Math.round(base / 1e6) * 1e6;
  };
  // Nilai pasar V2.9.3 (kalibrasi ulang atas laporan user: "masa sekelas
  // Mbappe harganya cuman 20M-an, gaada tingkat triliunan"). Kurva dasar
  // V2.7 dipertahankan sampai rating 85, lalu kemiringan elite ditambah
  // exp(0,22 x (rating-85)) sehingga tier triliunan benar-benar ada:
  // pada skala liga 1, umur 25, potensial = rating —
  // 70->Rp3,4M, 75->Rp7,5M, 80->Rp16,8M, 85->Rp37M, 88->Rp117M,
  // 90->Rp249M, 91->Rp364M, 92->Rp531M (sebelum valueScale liga).
  // Koreksi user 2026-12-29: bintang tidak harus triliunan, ratusan
  // miliar mengikuti pasar nyata itu wajar, asal tidak jomplang
  // (Mbappe cuma Rp20M). Hasilnya: Mbappe 91 umur 28 di Real Madrid
  // +-Rp0,97 triliun, Yamal 90 umur 19 +-Rp0,99 triliun, Bellingham
  // +-Rp0,79 triliun, elite rating 88 Premier League +-Rp0,37 triliun;
  // hanya yang paling elite (Haaland 91 di Man City) menyentuh
  // +-Rp1,15 triliun.
  // Pemain biasa/liga kecil tidak berubah (kurva <=85 sama persis),
  // jadi ekonomi klub kecil tidak runtuh. Klub elite user bersaldo awal
  // +-Rp0,76 triliun: bintang triliunan terjangkau dengan usaha (jual
  // pemain, cicilan, tabungan semusim), bukan belanja impulsif.
  // Faktor pamor: megabintang komersial (Ronaldo/Messi) tetap bernilai
  // tinggi meski umur 38-41 menekan faktor umur.
  MG.STAR_RATINGS = {
    'Kylian Mbappé': { rating: 91, potential: 93, fame: 2 },
    'Erling Haaland': { rating: 91, potential: 93, fame: 2 },
    'Lamine Yamal': { rating: 90, potential: 95, fame: 2 },
    'Vinícius Júnior': { rating: 89, potential: 91, fame: 2 },
    'Jude Bellingham': { rating: 90, potential: 93, fame: 2 },
    'Rodri': { rating: 90, potential: 90, fame: 1 },
    'Mohamed Salah': { rating: 89, potential: 89, fame: 2 },
    'Harry Kane': { rating: 90, potential: 90, fame: 1 },
    'Bukayo Saka': { rating: 88, potential: 91, fame: 1 },
    'Cole Palmer': { rating: 88, potential: 91, fame: 1 },
    'Florian Wirtz': { rating: 89, potential: 92, fame: 1 },
    'Jamal Musiala': { rating: 89, potential: 93, fame: 1 },
    'Pedri': { rating: 89, potential: 92, fame: 1 },
    'Raphinha': { rating: 88, potential: 89, fame: 1 },
    'Ousmane Dembélé': { rating: 89, potential: 90, fame: 1 },
    'Khvicha Kvaratskhelia': { rating: 88, potential: 90, fame: 1 },
    'Lautaro Martínez': { rating: 89, potential: 90, fame: 1 },
    'Trent Alexander-Arnold': { rating: 87, potential: 89, fame: 1 },
    'Virgil van Dijk': { rating: 89, potential: 89, fame: 1 },
    'William Saliba': { rating: 88, potential: 91, fame: 1 },
    'Declan Rice': { rating: 88, potential: 90, fame: 1 },
    'Thibaut Courtois': { rating: 90, potential: 90, fame: 1 },
    'Alisson Becker': { rating: 89, potential: 89, fame: 1 },
    'Gianluigi Donnarumma': { rating: 89, potential: 91, fame: 1 },
    'Cristiano Ronaldo': { rating: 84, potential: 84, fame: 3 },
    'Lionel Messi': { rating: 87, potential: 87, fame: 3 },
    'Neymar': { rating: 85, potential: 85, fame: 2 },
    'Karim Benzema': { rating: 85, potential: 85, fame: 2 },
    "N'Golo Kanté": { rating: 84, potential: 84, fame: 1 },
    'Sadio Mané': { rating: 84, potential: 84, fame: 1 },
    'Son Heung-min': { rating: 86, potential: 86, fame: 2 },
    'Thomas Müller': { rating: 83, potential: 83, fame: 2 },
    'Luis Suárez': { rating: 82, potential: 82, fame: 2 },
    'Marco Reus': { rating: 82, potential: 82, fame: 1 },
    'Hugo Lloris': { rating: 83, potential: 83, fame: 1 },
    'Endrick': { rating: 79, potential: 90, fame: 1 },
    'Estêvão': { rating: 82, potential: 91, fame: 1 },
    'Leny Yoro': { rating: 80, potential: 89, fame: 0 },
    'Pau Cubarsí': { rating: 83, potential: 90, fame: 0 },
    'Warren Zaïre-Emery': { rating: 82, potential: 90, fame: 0 },
    'Désiré Doué': { rating: 84, potential: 91, fame: 1 },
    'Franco Mastantuono': { rating: 80, potential: 90, fame: 0 },
    'Kendry Páez': { rating: 78, potential: 89, fame: 0 },
    'Rodrigo Mora': { rating: 80, potential: 90, fame: 0 }
  };
  MG.starInfoFor = function (name) {
    return (name && MG.STAR_RATINGS[name]) || null;
  };
  MG.fameFor = function (p) {
    var info = p && MG.starInfoFor(p.name);
    return info ? (info.fame || 0) : 0;
  };
  // Label V2.9.3: bintang = rating >=85 atau pamor megabintang (>=2,
  // Ronaldo/Messi tetap bintang meski rating turun karena umur);
  // wonderkid = umur <=21 dan potensi >=86. Keduanya bisa sekaligus
  // (mis. Lamine Yamal). Definisi tunggal dipakai semua halaman.
  MG.playerTier = function (p) {
    if (!p) return { star: false, wonderkid: false };
    return {
      star: (p.rating || 0) >= 85 || MG.fameFor(p) >= 2,
      wonderkid: (p.age || 99) <= 21 && (p.potential || 0) >= 86
    };
  };
  MG.valueFor = function (p) {
    var rating = p.rating || 60;
    var base = 2.6e9 * Math.exp(0.16 * (rating - 70));
    if (rating > 85) base *= Math.exp(0.22 * (rating - 85));
    var ageF = p.age <= 21 ? 1.45 : p.age <= 25 ? 1.3 : p.age <= 28 ? 1.1 : p.age <= 31 ? 0.78 : p.age <= 34 ? 0.45 : 0.22;
    var potF = 1 + Math.max(0, (p.potential || p.rating) - p.rating) * 0.05;
    var contractF = p.contract == null ? 1 : p.contract <= 1 ? 0.82 : p.contract >= 4 ? 1.1 : 1;
    var fameF = p.age >= 32 ? 1 + MG.fameFor(p) * 0.9 : 1 + MG.fameFor(p) * 0.04;
    return Math.max(25e6, Math.round(base * ageF * potF * contractF * fameF / 25e6) * 25e6);
  };
  // Nilai pasar final pemain di klub tertentu (formula × skala liga).
  MG.marketValueFor = function (p, club) {
    var scale = club && club.financeScale ? club.financeScale : 1;
    var vs = MG.valueScaleFor ? MG.valueScaleFor(scale) : Math.pow(scale, 0.35);
    return Math.max(25e6, Math.round(MG.valueFor(p) * vs / 25e6) * 25e6);
  };

  // ---- V2.9.5 nilai pasar & gaji dinamis --------------------------------
  // Faktor performa dari menit bermain + statistik musim berjalan.
  // teamMatches = jumlah laga tim musim ini (perkiraan dari menit
  // terbanyak di skuad). Awal musim (belum cukup laga) faktor = 1,
  // jadi harga awal tidak berubah. Pemain yang jarang main turun
  // nilainya; pemain inti yang produktif naik. Umur/potensi sudah
  // masuk formula dasar valueFor, di sini ditambah interaksi:
  // wonderkid yang benar-benar main naik ekstra, veteran yang
  // kehilangan menit turun ekstra.
  MG.teamMatchesPlayed = function (squad) {
    var maxMin = 0;
    (squad || []).forEach(function (pl) {
      if ((pl.minutes || 0) > maxMin) maxMin = pl.minutes || 0;
    });
    return Math.round(maxMin / 90);
  };
  MG.minutesShare = function (p, teamMatches) {
    if (!teamMatches || teamMatches <= 0) return 0;
    return clamp((p.minutes || 0) / (teamMatches * 90), 0, 1);
  };
  MG.performanceFactor = function (p, teamMatches) {
    if (!p || !teamMatches || teamMatches < 3) return 1;
    var share = MG.minutesShare(p, teamMatches);
    // Kurva menit: cadangan mati ~0,72; rotasi ~0,88; inti ~1,05.
    var f = share < 0.1 ? 0.70 + share * 0.8
      : share < 0.35 ? 0.78 + (share - 0.1) * 0.48
      : share < 0.65 ? 0.90 + (share - 0.35) * 0.40
      : 1.02 + (share - 0.65) * 0.23;
    var per90 = (p.minutes || 0) >= 270
      ? ((p.goals || 0) + (p.assists || 0)) / ((p.minutes || 1) / 90) : null;
    var group = MG.positionGroup ? MG.positionGroup(p.pos) : 'MF';
    if (per90 != null) {
      var expected = group === 'FW' ? 0.55 : group === 'MF' ? 0.34
        : group === 'DF' ? 0.12 : 0.02;
      f += clamp((per90 - expected) * 0.28, -0.14, 0.30);
    }
    if (group === 'GK' || group === 'DF') {
      var csRate = (p.apps || 0) >= 4 ? (p.cleanSheets || 0) / p.apps : null;
      if (csRate != null) f += clamp((csRate - 0.30) * 0.35, -0.08, 0.16);
    }
    if ((p.apps || 0) >= 3 && p.ratingSum) {
      var avg = p.ratingSum / p.apps;
      f += clamp((avg - 6.8) * 0.07, -0.12, 0.16);
    }
    if (p.age <= 21 && (p.potential || 0) >= 84 && share >= 0.4) f += 0.08;
    if (p.age >= 33 && share < 0.3) f -= 0.08;
    if (p.injury > 3) f -= 0.05;
    return clamp(Math.round(f * 1000) / 1000, 0.5, 1.65);
  };
  // Nilai pasar dinamis = formula dasar x skala liga x faktor performa.
  MG.dynamicMarketValue = function (p, club, teamMatches) {
    var base = MG.marketValueFor(p, club);
    return Math.max(25e6, Math.round(base *
      MG.performanceFactor(p, teamMatches) / 25e6) * 25e6);
  };
  // Faktor tuntutan gaji: produktif + selalu main = berani minta naik;
  // jarang main = lebih mau menerima gaji lebih rendah / pindah.
  MG.wagePerformanceFactor = function (p, teamMatches) {
    if (!p || !teamMatches || teamMatches < 3) return 1;
    var perf = MG.performanceFactor(p, teamMatches);
    var share = MG.minutesShare(p, teamMatches);
    var f = 1 + (perf - 1) * 0.55;
    if (share < 0.15) f -= 0.10;
    else if (share >= 0.8) f += 0.04;
    if (p.unhappy || p.transferRequest) f -= 0.05;
    return clamp(Math.round(f * 1000) / 1000, 0.78, 1.32);
  };

  MG.makePlayer = function (rng, opts) {
    opts = opts || {};
    var strength = opts.strength || 70;
    var role = opts.role || 'squad'; // star|starter|squad|youth
    var age, rating;
    if (role === 'youth') { age = rng.int(16, 19); rating = clamp(rng.gauss(strength - 13, 3), 50, 70); }
    else if (role === 'star') { age = rng.int(24, 31); rating = clamp(rng.gauss(strength + 4.5, 1.6), 62, Math.max(86, strength + 5)); }
    else if (role === 'starter') { age = rng.int(21, 32); rating = clamp(rng.gauss(strength + 0.5, 2.4), 60, Math.max(84, strength + 3)); }
    else { age = rng.int(19, 34); rating = clamp(rng.gauss(strength - 4, 2.8), 56, 80); }
    rating = Math.round(rating);
    var pot;
    if (age <= 19) pot = rating + rng.int(6, 16);
    else if (age <= 23) pot = rating + rng.int(2, 9);
    else if (age <= 27) pot = rating + rng.int(0, 4);
    else pot = rating + rng.int(0, 1);
    pot = clamp(pot, rating, Math.max(87, strength + 6));
    var p = {
      id: opts.id, name: opts.name, pos: opts.pos, age: age,
      rating: rating, potential: pot,
      morale: rng.int(58, 78), fitness: rng.int(82, 100), form: rng.int(55, 75),
      injury: 0, injuryHistory: 0, suspension: 0, yellow: 0,
      naturalFitness: rng.int(45, 95), personality: rng.pick(['profesional','ambisius','loyal','tenang','kompetitif']),
      contract: rng.int(1, 4), homegrown: !!opts.homegrown, youth: role === 'youth',
      apps: 0, goals: 0, assists: 0, minutes: 0, cleanSheets: 0, ratingSum: 0,
      workload: 0, valueTrendPct: 0, wage: 0, value: 0, releaseClause: 0,
      listed: false, loanFrom: null, loanOption: 0,
      attributes: (function () {
        var a = {}, groups = MG.PLAYER_ATTRIBUTE_GROUPS || {};
        Object.keys(groups).forEach(function (g) { groups[g].forEach(function (k) { a[k] = Math.round(clamp(rng.gauss(rating, 10), 25, 95)); }); });
        return a;
      })(),
      positionFamiliarity: (function () { var f = {}; f[opts.pos || 'MF'] = 100; return f; })()
    };
    p.wage = MG.wageFor(p.rating, p.age);
    p.value = MG.valueFor(p);
    p.releaseClause = Math.round(p.value * rng.range(1.6, 2.6) / 50e6) * 50e6;
    if (MG.ensurePlayerAgent) MG.ensurePlayerAgent(p);
    return p;
  };

  // Skuat asli Wikipedia V2.3: data-real.js (Indonesia/ASEAN) atau file
  // per-liga data/players/<leagueId>.js yang di-lazy-load (tuple
  // [nama,pos,nat,umur,nomor]). Nama/posisi/nat/umur asli; rating & atribut
  // dimodelkan deterministik dari kekuatan klub + umur (lihat CREDITS-DATA).
  MG.realSquadFor = function (club) {
    var direct = (MG.REAL_SQUADS || {})[club.id];
    if (direct && direct.length >= 12) return direct;
    var byLeague = (MG.REAL_SQUADS_BY_LEAGUE || {})[club.leagueId];
    var tuples = byLeague && byLeague[club.id];
    if (tuples && tuples.length >= 12) {
      return tuples.map(function (t) {
        return { name: t[0], pos: t[1], nat: t[2] || null, age: t[3] || null, number: t[4] || null };
      });
    }
    return null;
  };
  // V2.9.3: skuad asli parsial (<12 tuple, mis. bintang-bintang MLS):
  // pemain asli disuntikkan ke skuad generated, sisanya generated
  // berlabel. Klub tidak diklaim berskuad asli penuh.
  MG.partialRealSquadFor = function (club) {
    var byLeague = (MG.REAL_SQUADS_BY_LEAGUE || {})[club.leagueId];
    var tuples = byLeague && byLeague[club.id];
    if (!tuples || !tuples.length || tuples.length >= 12) return null;
    return tuples.map(function (t) {
      return { name: t[0], pos: t[1], nat: t[2] || null, age: t[3] || null, number: t[4] || null };
    });
  };
  var NAT_HOME = { ID:'IDN', US:'USA', MY:'MAS', TH:'THA', VN:'VIE', SG:'SIN', PH:'PHI', JP:'JPN', KR:'KOR',
    SA:'KSA', AU:'AUS', EN:'ENG', ES:'ESP', IT:'ITA', DE:'GER', FR:'FRA', NL:'NED', PT:'POR', BE:'BEL',
    BR:'BRA', AR:'ARG', UY:'URU', CL:'CHI', CO:'COL' };
  MG.homeNatFor = function (countryId) { return NAT_HOME[countryId] || countryId || 'IDN'; };

  // Lazy-load data pemain asli per liga (browser saja; Node/test memuat file
  // langsung). Callback selalu dipanggil, termasuk bila file tidak ada
  // (klub tanpa data asli memakai pemain generated berlabel generated).
  var squadDataLoaded = {};
  // V3.10: skuad Super League sudah bundled di js/data-real.js
  // (MG.REAL_SQUADS 18/18 klub), jadi data/players/id-super.js memang
  // tidak ada dan tidak boleh diminta (404 berulang). Liga lain punya
  // file per-liga; daftar ini eksplisit agar tes katalog menjaganya.
  MG.BUNDLED_SQUAD_LEAGUES = { 'id-super': true };
  // V2.9.3.1: versi data untuk cache-bust file data pemain (naikkan
  // bersama entry index.html tiap rilis). Tanpa ini, 404 lama (file liga
  // baru belum ter-deploy) bisa ter-cache HTTP dan pencarian bintang
  // liga itu kosong terus meski production sudah diperbaiki.
  MG.DATA_VERSION = '20261230-61';
  MG.loadSquadData = function (leagueIds, done) {
    var ids = (leagueIds || []).filter(function (id) {
      return id && !squadDataLoaded[id] && !MG.BUNDLED_SQUAD_LEAGUES[id];
    });
    if (typeof document === 'undefined' || !ids.length) { if (done) done(); return; }
    var pending = ids.length;
    ids.forEach(function (id) {
      squadDataLoaded[id] = true;
      var script = document.createElement('script');
      script.src = 'data/players/' + id + '.js?v=' + MG.DATA_VERSION;
      script.onload = function () { if (--pending <= 0 && done) done(); };
      script.onerror = function () {
        // Gagal muat (mis. file belum ada di production) TIDAK mengunci
        // sesi: pencarian berikutnya mencoba lagi, bukan diam kosong
        // selamanya seperti bug Messi V2.9.3.
        delete squadDataLoaded[id];
        if (--pending <= 0 && done) done();
      };
      document.head.appendChild(script);
    });
  };
  MG.squadLeagueIdsForClub = function (club) {
    if (!club || !MG.leaguesInCountry) return club ? [club.leagueId] : [];
    return MG.leaguesInCountry(club.country || 'ID').map(function (l) { return l.id; });
  };

  // Skuat 25 pemain: 3 GK, 8 DF, 8 MF, 6 FW (2 bintang, 11 inti, sisanya pelapis/muda).
  // Skuat asli Wikipedia bila tersedia (lihat di atas).
  MG.makeSquad = function (rng, club, nextId) {
    var real = MG.realSquadFor(club);
    if (real) {
      var homeNat = MG.homeNatFor(club.country);
      var cap = club.strength >= 85 ? 91 : club.strength >= 80 ? 88 : 86;
      var squad = real.map(function (rp) {
        var age = rp.age || rng.int(20, 32);
        var nat = rp.nat || homeNat;
        var foreign = nat !== homeNat && !(club.country === 'EN' && ['ENG','SCO','WAL','NIR','GBR'].indexOf(nat) >= 0);
        var rating = clamp(Math.round(rng.gauss(club.strength - 5.5, 4) +
          (age >= 24 && age <= 30 ? 1 : age <= 20 ? -2 : age >= 34 ? -2 : 0)), 48, cap);
        var pot = clamp(rating + (age <= 21 ? rng.int(4, 12) : age <= 25 ? rng.int(1, 6) : rng.int(0, 2)), rating, Math.max(87, cap));
        // V2.5.2: talenta muda Amerika Selatan berpotensi lebih tinggi
        // (kolam scout murah berpotensi besar) — bonus potensial transparan.
        if (club.island === 'Amerika Selatan' && age <= 21)
          pot = clamp(pot + 2, rating, 90);
        // V2.9.3: megabintang dunia ratingnya tidak lagi acak dari
        // kekuatan klub (Mbappe bisa 82) — override deterministik.
        var star = MG.starInfoFor(rp.name);
        if (star) { rating = star.rating; pot = Math.max(star.potential || star.rating, star.rating); }
        var p = MG.makePlayer(rng, { id: nextId('p'), name: rp.name, pos: rp.pos, role: 'squad', strength: club.strength, homegrown: !foreign });
        p.age = age; p.rating = rating; p.potential = pot; p.nat = nat;
        Object.keys(p.attributes || {}).forEach(function (key) { p.attributes[key] = Math.round(clamp(rng.gauss(rating, 9), 25, 96)); });
        p.positionFamiliarity = p.positionFamiliarity || {}; p.positionFamiliarity[rp.pos] = 100;
        p.number = rp.number || null; p.real = true;
        p.wage = MG.wageFor(rating, age); p.value = MG.valueFor(p);
        p.contract = rng.int(1, 4);
        return p;
      });
      // Pastikan minimal 2 GK / 6 DF / 6 MF / 3 FW dengan pemain generate bila kurang.
      // V2.9.3: skuad asli pendek (inti MLS 16) diisi pemain generated
      // berlabel sampai 23 agar rotasi/cedera tidak mengosongkan tim.
      var fillPlan = ['DF','MF','FW','DF','MF','FW','MF'];
      var fi = 0;
      while (squad.length < 23 && fi < fillPlan.length) {
        squad.push(MG.makePlayer(rng, { id: nextId('p'),
          name: MG.playerName(rng, null, club.country), pos: fillPlan[fi++],
          role: 'squad', strength: club.strength - 4 }));
      }
      var need = { GK: 2, DF: 6, MF: 6, FW: 3 };
      Object.keys(need).forEach(function (pos) {
        var have = squad.filter(function (p) { return p.pos === pos; }).length;
        while (have < need[pos]) {
          squad.push(MG.makePlayer(rng, { id: nextId('p'), name: MG.playerName(rng, null, club.country), pos: pos, role: 'squad', strength: club.strength }));
          have++;
        }
      });
      MG.scaleSquadFinance(squad, club);
      return squad;
    }
    var used = {}, squad2 = [];
    var plan = [
      ['GK','starter'],['GK','squad'],['GK','youth'],
      ['DF','star'],['DF','starter'],['DF','starter'],['DF','starter'],['DF','squad'],['DF','squad'],['DF','squad'],['DF','youth'],
      ['MF','star'],['MF','starter'],['MF','starter'],['MF','starter'],['MF','squad'],['MF','squad'],['MF','squad'],['MF','youth'],
      ['FW','star'],['FW','starter'],['FW','starter'],['FW','squad'],['FW','squad'],['FW','youth']
    ];
    plan.forEach(function (pl) {
      squad2.push(MG.makePlayer(rng, {
        id: nextId('p'), name: MG.playerName(rng, used, club.country), pos: pl[0], role: pl[1],
        strength: club.strength, homegrown: rng.chance(0.35)
      }));
    });
    // V2.9.3: suntik pemain asli parsial (bintang MLS dll) menggantikan
    // pemain generated seposisi dengan rating terendah.
    var partial = MG.partialRealSquadFor(club);
    if (partial) {
      var homeNat2 = MG.homeNatFor(club.country);
      partial.forEach(function (rp) {
        var idx = -1, worst = 999;
        squad2.forEach(function (pl, i) {
          if (pl.pos === rp.pos && !pl.real && pl.rating < worst) { worst = pl.rating; idx = i; }
        });
        if (idx < 0) return;
        var star = MG.starInfoFor(rp.name);
        var age = rp.age || rng.int(22, 30);
        var rating = star ? star.rating
          : clamp(Math.round(club.strength + rng.range(-1, 5)), 55, 88);
        var pot = star ? Math.max(star.potential || star.rating, star.rating)
          : clamp(rating + (age <= 21 ? rng.int(4, 10) : age <= 25 ? rng.int(1, 5) : rng.int(0, 2)), rating, 90);
        var np = MG.makePlayer(rng, { id: squad2[idx].id, name: rp.name, pos: rp.pos,
          role: 'squad', strength: club.strength, homegrown: (rp.nat || homeNat2) === homeNat2 });
        np.age = age; np.rating = rating; np.potential = pot;
        np.nat = rp.nat || homeNat2; np.number = rp.number || null; np.real = true;
        Object.keys(np.attributes || {}).forEach(function (key) {
          np.attributes[key] = Math.round(clamp(rng.gauss(rating, 9), 25, 96));
        });
        np.wage = MG.wageFor(rating, age); np.value = MG.valueFor(np);
        np.contract = rng.int(1, 4);
        squad2[idx] = np;
      });
    }
    MG.scaleSquadFinance(squad2, club);
    return squad2;
  };

  // Gaji/nilai diskalakan ke ekonomi liga secara sublinear (V2.4.2):
  // rating pemain sudah mencerminkan kekuatan liga, jadi mengalikan
  // financeScale penuh membuat gaji Eropa meledak dan gaji divisi bawah
  // terlalu kecil. wageScaleFor/valueScaleFor ada di js/commercial.js;
  // fallback lokal bila file itu belum dimuat.
  MG.scaleSquadFinance = function (squad, club) {
    var scale = club.financeScale || 1;
    var wageScale = MG.wageScaleFor ? MG.wageScaleFor(scale) : Math.pow(scale, 0.55);
    var valueScale = MG.valueScaleFor ? MG.valueScaleFor(scale) : Math.pow(scale, 0.35);
    squad.forEach(function (p) {
      p.wage = Math.max(1e6, Math.round(p.wage * wageScale / 1e6) * 1e6);
      p.value = Math.round(p.value * valueScale / 50e6) * 50e6;
      p.releaseClause = Math.round(p.value * 2 / 50e6) * 50e6;
      p.nat = p.nat || club.country;
    });
    return squad;
  };

  // ---- V2.9.6 staff sesuai negara -----------------------------------
  // Nama staff dari pool negara asalnya (MG.NAME_POOLS per negara; ID
  // memakai pool staff Indonesia). Klub luar TIDAK lagi berstaff nama
  // Indonesia secara bawaan — orang Indonesia hanya masuk bila direkrut
  // dari marketplace. Klub Indonesia boleh campuran lokal + asing.
  MG.staffCountryName = function (countryId) {
    var c = MG.countryById ? MG.countryById(countryId) : null;
    return c ? c.name : (countryId || 'Indonesia');
  };
  MG.staffCountryIdByName = function (name) {
    var found = (MG.COUNTRIES || []).find(function (c) { return c.name === name; });
    if (found) return found.id;
    var alias = { 'Korea Selatan': 'KR', 'Arab Saudi': 'SA', 'Amerika Serikat': 'US' };
    return alias[name] || null;
  };
  MG.staffNameFor = function (rng, countryId) {
    if (!countryId || countryId === 'ID')
      return rng.pick(MG.STAFF_FIRST) + ' ' + rng.pick(MG.STAFF_LAST);
    var pool = MG.namePoolFor ? MG.namePoolFor(countryId) : null;
    if (!pool) return rng.pick(MG.STAFF_FIRST) + ' ' + rng.pick(MG.STAFF_LAST);
    return rng.pick(pool[0]) + ' ' + rng.pick(pool[1]);
  };
  // Nama deterministik dari seed string (migrasi save lama: hasil sama
  // setiap kali, tidak berubah-ubah antar muat).
  MG.deterministicStaffName = function (seedStr, countryId) {
    var h = 2166136261, str = String(seedStr || '');
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    var rng = new MG.RNG((h >>> 0) || 1);
    return MG.staffNameFor(rng, countryId);
  };
  MG.isIndonesianStaffName = function (name) {
    var parts = String(name || '').trim().split(/\s+/);
    if (parts.length < 2) return false;
    return (MG.STAFF_FIRST || []).indexOf(parts[0]) >= 0 &&
      (MG.STAFF_LAST || []).indexOf(parts[parts.length - 1]) >= 0;
  };
  // Negara asing yang wajar untuk staff klub negara tertentu: sewilayah
  // dulu, lalu negara sepak bola besar. Indonesia hanya untuk klub ID
  // (di marketplace tetap muncul sebagai kandidat yang bisa direkrut).
  MG.staffForeignCountries = function (countryId) {
    var region = { ID:'ASEAN', MY:'ASEAN', TH:'ASEAN', VN:'ASEAN', SG:'ASEAN', PH:'ASEAN',
      JP:'Asia', KR:'Asia', SA:'Asia', AU:'Asia', EN:'Eropa', ES:'Eropa', IT:'Eropa',
      DE:'Eropa', FR:'Eropa', NL:'Eropa', PT:'Eropa', BE:'Eropa',
      BR:'Amerika Selatan', AR:'Amerika Selatan', UY:'Amerika Selatan',
      CL:'Amerika Selatan', CO:'Amerika Selatan', US:'Amerika Utara' };
    var mine = region[countryId];
    var same = Object.keys(region).filter(function (id) {
      return id !== countryId && region[id] === mine && id !== 'ID';
    });
    var big = ['EN','ES','DE','IT','FR','NL','PT','BR','AR','JP','KR','US']
      .filter(function (id) { return id !== countryId && same.indexOf(id) < 0; });
    return same.concat(big);
  };

  MG.makeStaff = function (rng, roleKey, quality, nextId, financeScale, countryId) {
    // quality: target rating staff 45-92
    var rating = Math.round(clamp(rng.gauss(quality || 62, 6), 40, 92));
    var age = rng.int(30, 62);
    var wageScale = MG.wageScaleFor ? MG.wageScaleFor(financeScale || 1) : Math.pow(financeScale || 1, 0.55);
    var wage = Math.max(1e6, Math.round((6e6 * Math.pow(1.09, rating - 45) * wageScale) / 1e6) * 1e6); // skala 1: 60→~22jt, 80→~125jt/bln
    var natId = countryId || 'ID';
    return {
      id: nextId('s'), role: roleKey,
      name: MG.staffNameFor(rng, natId),
      nat: MG.staffCountryName(natId), natId: natId,
      age: age, rating: rating, reputation: Math.round(clamp(rating * 0.72 + rng.range(-8, 12), 25, 95)), experience: rng.int(2, 25), skills: (function () { var x = {}; (MG.STAFF_SKILL_CATALOG || []).forEach(function (k) { x[k] = Math.round(clamp(rating + rng.range(-18, 12), 25, 98)); }); return x; })(), personality: rng.pick(['profesional','ambisius','loyal','disiplin','adaptif']), wage: wage, contract: rng.int(1, 3)
    };
  };

  // Staff awal klub: kualitas mengikuti kekuatan klub, kewarganegaraan
  // mengikuti negara klub (mayoritas lokal, sebagian asing sewilayah/
  // negara besar; klub Indonesia boleh campuran lokal + asing).
  MG.makeStaffTeam = function (rng, club, nextId) {
    var team = {};
    var home = (club && club.country) || 'ID';
    var foreign = MG.staffForeignCountries(home);
    MG.STAFF_ROLES.forEach(function (r, i) {
      var natId = home;
      // ~3 dari 10 peran diisi staff asing (bukan Indonesia untuk klub luar).
      if (foreign.length && (i % 10 === 3 || i % 10 === 6 || i % 10 === 8) && rng.chance(0.85))
        natId = foreign[Math.floor(rng.next() * Math.min(foreign.length, 8))];
      team[r.key] = MG.makeStaff(rng, r.key, 48 + (club.strength - 62) * 1.1, nextId, club.financeScale, natId);
    });
    return team;
  };
  // V2.8.3 marketplace staff: kandidat menyesuaikan level klub user.
  // Klub kecil mayoritas ditawari staff selevelnya (bukan elite murah);
  // 1 dari 4 kandidat per peran boleh di atas level klub, tapi gajinya
  // mengikuti rating dan staff elite bisa menolak klub yang terlalu kecil
  // (lihat MG.staffHireQuote). Kandidat punya kebangsaan, klub asal atau
  // status bebas, dan kompensasi bila masih terikat klub lain.
  // V2.9.6: kewarganegaraan campuran — lokal klub, sewilayah, negara
  // besar, dan Indonesia (agar klub luar pun bisa merekrut orang
  // Indonesia secara sadar dari marketplace, bukan bawaan).
  MG.STAFF_NATIONS = ['Indonesia','Malaysia','Thailand','Vietnam',
    'Jepang','Korea Selatan','Australia','Belanda','Jerman','Spanyol','Portugal','Brasil','Argentina'];
  MG.makeStaffMarket = function (rng, nextId, financeScale, opts) {
    opts = opts || {};
    var clubStrength = opts.clubStrength || 68;
    var clubNames = (opts.clubNames || []).filter(Boolean);
    var home = opts.clubCountry || 'ID';
    var foreign = MG.staffForeignCountries(home);
    var list = [];
    MG.STAFF_ROLES.forEach(function (r, ri) {
      for (var i = 0; i < 4; i++) {
        // 3 kandidat selevel klub (±9), 1 kandidat ambisius di atas level.
        var quality = i === 3
          ? clubStrength + rng.range(6, 20)
          : clubStrength + rng.range(-12, 7);
        // Rotasi kewarganegaraan per peran: lokal, asing, asing/lokal,
        // dan satu slot global (termasuk Indonesia untuk klub luar).
        var natId;
        if (i === 0) natId = home;
        else if (i === 1) natId = foreign.length ? foreign[(ri * 2 + 1) % foreign.length] : home;
        else if (i === 2) natId = rng.chance(0.5) ? home
          : (foreign.length ? foreign[Math.floor(rng.next() * foreign.length)] : home);
        else natId = home === 'ID'
          ? (foreign.length ? foreign[Math.floor(rng.next() * Math.min(foreign.length, 6))] : 'ID')
          : (ri % 3 === 0 ? 'ID'
            : (foreign.length ? foreign[Math.floor(rng.next() * foreign.length)] : home));
        var cand = MG.makeStaff(rng, r.key, clamp(quality, 42, 90), nextId, financeScale, natId);
        if (clubNames.length && rng.chance(0.55)) {
          cand.fromClub = rng.pick(clubNames);
          // Kompensasi ke klub asal: 2-6 bulan gaji, staff elite lebih mahal.
          cand.compFee = Math.round(cand.wage * rng.int(2, 6) / 1e6) * 1e6;
        } else {
          cand.fromClub = null;
          cand.compFee = 0;
        }
        list.push(cand);
      }
    });
    return list;
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = MG;
})(typeof window !== 'undefined' ? window : globalThis);
