// engine.js — jadwal round-robin (metode lingkaran/Berger), simulasi laga
// berbasis xG Poisson + Elo, laporan momen menit-per-menit yang bisa dijelaskan.
(function (root) {
  'use strict';
  var MG = root.MG = root.MG || {};
  var clamp = MG.clamp;

  // Double round-robin: putaran pertama metode lingkaran, putaran kedua kandang/tandang dibalik.
  // legs=1: satu putaran saja (Argentina 30/36 klub, format Apertura).
  MG.roundRobin = function (ids, legs) {
    var teams = ids.slice();
    if (teams.length % 2) teams.push(null);
    var n = teams.length, rounds = [], arr = teams.slice();
    for (var r = 0; r < n - 1; r++) {
      var round = [];
      for (var i = 0; i < n / 2; i++) {
        var a = arr[i], b = arr[n - 1 - i];
        if (a && b) round.push(r % 2 === 0 ? [a, b] : [b, a]);
      }
      rounds.push(round);
      arr.splice(1, 0, arr.pop());
    }
    if (legs === 1) return rounds;
    var second = rounds.map(function (round) {
      return round.map(function (m) { return [m[1], m[0]]; });
    });
    return rounds.concat(second);
  };

  MG.POS_ORDER = {
    GK:0, DF:1, CB:1, LCB:1, RCB:1, SW:1, LB:1, RB:1, LWB:1, RWB:1,
    DMF:2, CMF:2, LMF:2, RMF:2, AMF:2, MF:2,
    LW:3, RW:3, LWF:3, RWF:3, SS:3, CF:3, ST:3, FW:3
  };
  MG.positionGroup = function (pos) {
    if (pos === 'DF' || ['CB','LCB','RCB','SW','LB','RB','LWB','RWB'].indexOf(pos) >= 0) return 'DF';
    if (pos === 'MF' || ['DMF','CMF','LMF','RMF','AMF'].indexOf(pos) >= 0) return 'MF';
    if (pos === 'FW' || ['LW','RW','LWF','RWF','SS','CF','ST'].indexOf(pos) >= 0) return 'FW';
    return pos === 'GK' ? 'GK' : 'MF';
  };
  // V2.9.2: posisi sekunder yang memang dimainkan pemain. Dropdown taktik
  // hanya menampilkan pemain yang cocok (utama/sekunder/familiarity),
  // bukan seluruh skuad. Posisi generik DF/MF/FW cocok ke semua slot grupnya.
  var SECONDARY_POSITIONS = {
    GK:['GK'],
    LB:['LB','LWB','LCB','LMF'], LCB:['LCB','CB','LB'], CB:['CB','LCB','RCB'],
    RCB:['RCB','CB','RB'], RB:['RB','RWB','RCB','RMF'],
    LWB:['LWB','LB','LMF'], RWB:['RWB','RB','RMF'],
    DMF:['DMF','CMF','CB'], CMF:['CMF','DMF','AMF','LMF','RMF'],
    AMF:['AMF','CMF','SS','LW','RW'], LMF:['LMF','LW','LWB','CMF'],
    RMF:['RMF','RW','RWB','CMF'],
    LW:['LW','LWF','LMF','SS'], LWF:['LWF','LW','SS','ST'],
    RW:['RW','RWF','RMF','SS'], RWF:['RWF','RW','SS','ST'],
    SS:['SS','ST','CF','AMF','LW','RW'], CF:['CF','ST','SS'], ST:['ST','CF','SS']
  };
  MG.playerFitsSlot = function (player, slotPos) {
    if (!player || !slotPos) return false;
    if (slotPos === 'GK') return player.pos === 'GK';
    if (player.pos === 'GK') return false;
    if (player.pos === slotPos) return true;
    if (['DF','MF','FW'].indexOf(player.pos) >= 0)
      return MG.positionGroup(slotPos) === player.pos;
    if ((SECONDARY_POSITIONS[player.pos] || []).indexOf(slotPos) >= 0) return true;
    var fam = player.positionFamiliarity && player.positionFamiliarity[slotPos];
    return fam != null && fam >= 60;
  };
  MG.playersForSlot = function (squad, slotPos) {
    return (squad || []).filter(function (pl) {
      return pl.injury <= 0 && pl.suspension <= 0 && MG.playerFitsSlot(pl, slotPos);
    }).sort(function (a, b) { return MG.effRating(b, slotPos) - MG.effRating(a, slotPos); });
  };
  // Slot efektif formasi: posisi custom per slot dari save (tactics.slotPositions
  // = { '4-3-3': ['GK','LB',...] }) divalidasi terhadap pilihan area slot asal;
  // GK selalu terkunci. Save lama tanpa field ini = posisi formasi bawaan.
  MG.effectiveFormationSlots = function (formation, custom) {
    var base = (MG.FORMATIONS[formation] || MG.FORMATIONS['4-3-3']).slice();
    var saved = null;
    if (Array.isArray(custom)) saved = custom;
    else if (custom && Array.isArray(custom[formation])) saved = custom[formation];
    if (!saved) return base;
    return base.map(function (slot, i) {
      if (slot === 'GK') return 'GK';
      var want = saved[i];
      return MG.slotPositionOptions(slot).indexOf(want) >= 0 ? want : slot;
    });
  };
  MG.ensureSlotPositions = function (state) {
    if (!state) return {};
    if (!state.tactics) state.tactics = { formation: '4-3-3' };
    if (!state.tactics.slotPositions || typeof state.tactics.slotPositions !== 'object' ||
        Array.isArray(state.tactics.slotPositions)) state.tactics.slotPositions = {};
    return state.tactics.slotPositions;
  };
  MG.formationSlotsForState = function (state) {
    var formation = (state && state.tactics && state.tactics.formation) || '4-3-3';
    return MG.effectiveFormationSlots(formation,
      state && state.tactics ? state.tactics.slotPositions : null);
  };

  // Kecocokan posisi memakai peran spesifik, grup taktis dan familiarity.
  MG.posFit = function (playerPos, slotPos, player) {
    if (playerPos === slotPos) return 0;
    if (playerPos === 'GK' || slotPos === 'GK') return -18;
    var pg = MG.positionGroup(playerPos), sg = MG.positionGroup(slotPos);
    if (pg !== sg) return -10;
    var familiarity = player && player.positionFamiliarity && player.positionFamiliarity[slotPos];
    if (familiarity != null) return Math.max(-7, (familiarity - 70) * 0.08);
    if (playerPos === 'DF' || playerPos === 'MF' || playerPos === 'FW') return -2.5;
    if (pg === 'DF' && ((playerPos === 'LB' && slotPos === 'LWB') || (playerPos === 'RB' && slotPos === 'RWB'))) return -1;
    if (pg === 'MF' && (playerPos === 'CMF' || playerPos === 'DMF' || playerPos === 'AMF')) return -1.5;
    if (pg === 'FW' && (playerPos === 'ST' || playerPos === 'CF' || playerPos === 'SS')) return -1.5;
    return -4;
  };
  MG.effRating = function (p, slotPos) {
    // V2.9.5 kondisi dinamis: bugar <75 mulai turun, <60 kelelahan
    // berat turun jauh lebih tajam; beban main menumpuk (workload)
    // ikut menggerus performa walau fitness sesaat terlihat cukup.
    var fit = p.fitness == null ? 90 : p.fitness;
    var fatigue = Math.max(0, 75 - fit) * 0.12 + Math.max(0, 60 - fit) * 0.18
      + Math.max(0, (p.workload || 0) - 2.2) * 0.55;
    return p.rating + MG.posFit(p.pos, slotPos, p)
      + (p.morale - 65) * 0.04 + (p.form - 65) * 0.05 - fatigue;
  };
  // Label kondisi pemain untuk UI (ikon status skuad V2.9.5).
  MG.playerCondition = function (p) {
    if (!p) return { key: 'prima', label: 'Prima', icon: 'sparkles' };
    if (p.injury > 0) return { key: 'cedera', label: 'Cedera ' + p.injury + ' pkn', icon: 'medical' };
    if (p.suspension > 0) return { key: 'skorsing', label: 'Skorsing', icon: 'ban' };
    var fit = p.fitness == null ? 90 : p.fitness;
    if (fit < 58 || (p.workload || 0) >= 3.4)
      return { key: 'kelelahan', label: 'Kelelahan', icon: 'flame' };
    if (fit < 72) return { key: 'lelah', label: 'Lelah', icon: 'clock' };
    if ((p.morale || 65) < 42) return { key: 'moral-rendah', label: 'Moral rendah', icon: 'alert' };
    if (fit >= 88 && (p.form || 65) >= 68)
      return { key: 'prima', label: 'Prima', icon: 'sparkles' };
    if ((p.form || 65) >= 76) return { key: 'form-bagus', label: 'Form bagus', icon: 'trend' };
    return { key: 'fit', label: 'Fit', icon: 'check' };
  };

  // Pilih XI terbaik untuk formasi dari pemain yang tersedia.
  MG.pickXI = function (squad, formation, customSlots, opts) {
    opts = opts || {};
    var slots = MG.effectiveFormationSlots(formation, customSlots);
    var avail = squad.filter(function (p) { return p.injury <= 0 && p.suspension <= 0; });
    var used = {}, xi = [];
    // GK dulu, lalu slot lain urut kelangkaan posisi
    var order = slots.map(function (s, i) { return i; }).sort(function (a, b) {
      return MG.POS_ORDER[slots[a]] - MG.POS_ORDER[slots[b]];
    });
    var result = new Array(slots.length);
    order.forEach(function (idx) {
      var best = null, bestScore = -1e9;
      avail.forEach(function (p) {
        if (used[p.id]) return;
        // V3.8: slot GK hanya kiper asli; pemain lapangan tidak
        // pernah jadi kiper darurat di XI.
        if ((slots[idx] === 'GK') !== (p.pos === 'GK')) return;
        // Pemain yang memang bermain di posisi slot selalu didahulukan;
        // pemain tak cocok hanya darurat bila tidak ada yang cocok.
        var sc = MG.effRating(p, slots[idx]) + (MG.playerFitsSlot(p, slots[idx]) ? 0 : -1000);
        // V2.9.5 rotasi: laga piala/rotasi AI + instruksi istirahat
        // menggeser pilihan ke pemain yang lebih segar/jarang main,
        // supaya menit bermain menyebar dan bintang tidak habis.
        if (opts.rotate) sc -= Math.min(6, (p.minutes || 0) / 450) +
          Math.max(0, 80 - (p.fitness == null ? 90 : p.fitness)) * 0.05;
        if (opts.restIds && opts.restIds.indexOf(p.id) >= 0) sc -= 25;
        if (sc > bestScore) { bestScore = sc; best = p; }
      });
      if (best) { used[best.id] = 1; result[idx] = { player: best, slot: slots[idx] }; }
    });
    xi = result.filter(Boolean);
    var bench = avail.filter(function (p) { return !used[p.id]; })
      .sort(function (a, b) { return b.rating - a.rating; }).slice(0, 9);
    return { xi: xi, bench: bench };
  };

  // Kekuatan tim dari XI + taktik. Mengembalikan attack/defense (skala rating).
  MG.teamPower = function (xi, tactics) {
    var att = 0, attN = 0, def = 0, defN = 0, all = 0;
    xi.forEach(function (e) {
      var r = MG.effRating(e.player, e.slot); all += r;
      var group = MG.positionGroup(e.slot);
      if (group === 'FW' || group === 'MF') { att += r; attN++; }
      if (group === 'DF' || group === 'GK' || group === 'MF') { def += r; defN++; }
    });
    att /= Math.max(attN, 1); def /= Math.max(defN, 1); all /= Math.max(xi.length, 1);
    var t = tactics || {};
    // Trade-off instruksi:
    // pressing tinggi: peluang naik, tapi ruang di belakang & stamina terkuras.
    // garis tinggi: serangan naik, rentan serangan balik. mentalitas menyerang: dua arah.
    var press = { rendah: -0.7, sedang: 0, tinggi: 0.9 }[t.pressing || 'sedang'];
    var line = { rendah: -0.6, sedang: 0, tinggi: 0.7 }[t.line || 'sedang'];
    var tempo = { lambat: -0.4, sedang: 0, cepat: 0.6 }[t.tempo || 'sedang'];
    var width = { sempit: -0.2, sedang: 0, lebar: 0.4 }[t.width || 'sedang'];
    var mental = { bertahan: -1.1, seimbang: 0, menyerang: 1.1 }[t.mentality || 'seimbang'];
    return {
      attack: att + press * 0.7 + line * 0.5 + tempo * 0.6 + width + mental,
      defense: def - press * 0.55 - line * 0.8 - tempo * 0.35 - mental * 0.85,
      overall: all,
      staminaCost: 9 + (t.pressing === 'tinggi' ? 4 : t.pressing === 'rendah' ? -2 : 0)
        + (t.tempo === 'cepat' ? 3 : t.tempo === 'lambat' ? -1.5 : 0)
    };
  };

  var CHANCE_TEXT = [
    'peluang emas dari dalam kotak penalti', 'tembakan keras dari luar kotak',
    'sundulan menyambut sepak pojok', 'serangan balik cepat tiga lawan dua',
    'umpan silang datar yang disambut di tiang jauh', 'tendangan bebas melengkung',
    'kemelut di depan gawang', 'tendangan voli menyambut bola muntah'
  ];
  var MISS_TEXT = [
    'masih melebar tipis di sisi gawang', 'ditepis gemilang kiper',
    'membentur tiang gawang', 'melambung di atas mistar', 'diblok bek di garis gawang'
  ];

  // V2.9.2: bobot pencetak gol per POSISI SLOT spesifik. Bug lama:
  // bobot memeriksa slot generik 'FW'/'MF'/'DF' padahal slot formasi
  // spesifik (ST/CMF/LCB/...), jadi semua pemain termasuk GK berbobot
  // sama dan bek/kiper bisa hattrick. Sekarang FW >> MF >> DF > GK~0,
  // sepak pojok menaikkan bek (sundulan), dan gol berulang dalam satu
  // laga makin langka untuk DF/GK sehingga hattrick mereka praktis mustahil.
  var SCORER_WEIGHT = {
    ST:13, CF:13, SS:9, LW:7.5, RW:7.5, LWF:8, RWF:8, FW:10,
    AMF:6, LMF:4, RMF:4, CMF:3, DMF:1.6, MF:3.6,
    LWB:1.2, RWB:1.2, LB:0.7, RB:0.7, LCB:0.6, CB:0.65, RCB:0.6, DF:0.75,
    GK:0.002
  };
  MG.scorerWeight = function (slot, player, source, goalsAlready) {
    var w = SCORER_WEIGHT[slot] != null ? SCORER_WEIGHT[slot]
      : SCORER_WEIGHT[MG.positionGroup(slot)] || 1;
    var group = MG.positionGroup(slot);
    if (source === 'corner') {
      if (group === 'DF') w *= 5;
      else if (slot === 'DMF') w *= 2.5;
      else if (group === 'MF') w *= 0.8;
      else if (group === 'FW') w *= 1.15;
      else if (group === 'GK') w *= 0.5;
    }
    var a = (player && player.attributes) || {};
    var finishing = a.finishing != null ? a.finishing : (player ? player.rating : 65);
    w *= (0.65 + (player ? player.rating : 65) / 120) * (0.7 + finishing / 160);
    var g = goalsAlready || 0;
    if (g >= 1) {
      if (group === 'GK' || group === 'DF') w *= g >= 2 ? 0.01 : 0.12;
      else if (group === 'MF') w *= g >= 2 ? 0.3 : 0.55;
      else w *= g >= 2 ? 0.7 : 0.85;
    }
    return w;
  };
  function pickScorer(rng, xi, source, goalsByPlayer) {
    var pool = xi.map(function (e) {
      return { p: e.player, w: MG.scorerWeight(e.slot, e.player, source,
        goalsByPlayer ? (goalsByPlayer[e.player.id] || 0) : 0) };
    });
    var total = pool.reduce(function (s, x) { return s + x.w; }, 0);
    var r = rng.next() * total;
    for (var i = 0; i < pool.length; i++) { r -= pool[i].w; if (r <= 0) return pool[i].p; }
    return pool[pool.length - 1].p;
  }
  function pickAssister(rng, xi, scorerId) {
    var pool = xi.filter(function (e) {
      return e.player.id !== scorerId && MG.positionGroup(e.slot) !== 'GK';
    }).map(function (e) {
      var g = MG.positionGroup(e.slot);
      var w = g === 'MF' ? 5 : g === 'FW' ? 4 : (e.slot === 'LWB' || e.slot === 'RWB') ? 2.5 : 0.8;
      return { p: e.player, w: w * (0.7 + e.player.rating / 100) };
    });
    if (!pool.length) return null;
    var total = pool.reduce(function (s, x) { return s + x.w; }, 0);
    var r = rng.next() * total;
    for (var i = 0; i < pool.length; i++) { r -= pool[i].w; if (r <= 0) return pool[i].p; }
    return pool[pool.length - 1].p;
  }

  // Indeks gaya tim dari atribut XI + taktik (V2.5.4): positif = teknik/
  // possession, negatif = fisik/direct. Dipakai efek lapangan & cuaca.
  MG.teamStyleIndex = function (xi, tactics) {
    var tech = 0, phys = 0, n = 0;
    (xi || []).forEach(function (e) {
      var a = e.player.attributes || {};
      tech += ((a.passing || e.player.rating) + (a.technique || e.player.rating) +
        (a.firstTouch || e.player.rating)) / 3;
      phys += ((a.strength || e.player.rating) + (a.stamina || e.player.rating) +
        (a.pace || e.player.rating)) / 3;
      n++;
    });
    if (!n) return 0;
    var t = tactics || {};
    var idx = (tech - phys) / n;
    if (t.tempo === 'lambat') idx += 1.2; else if (t.tempo === 'cepat') idx -= 1.2;
    if (t.width === 'lebar') idx += 0.6; else if (t.width === 'sempit') idx -= 0.6;
    if (t.pressing === 'tinggi') idx -= 0.5;
    return Math.round(idx * 10) / 10;
  };
  // Pengali peluang dari kondisi lapangan untuk satu tim: pitch buruk
  // menghukum tim teknik, menguntungkan tim fisik; pitch mulus sebaliknya.
  MG.pitchChanceMult = function (quality, styleIndex) {
    var style = clamp(styleIndex / 10, -1, 1);
    if (quality >= 80) return 1 + style * 0.03 * ((quality - 80) / 17);
    if (quality >= 65) return 1;
    return 1 - style * 0.11 * ((65 - quality) / 40);
  };

  // Simulasi satu laga. home/away: {club, squad, tactics, xi, bench, bonus:{att,def}, travelFatigue, derby}
  // opts.env (V2.5.4): {weather, pitch} dari MG.matchEnvironment — efeknya
  // persis angka yang ditampilkan di pratinjau laga.
  // detail=true menghasilkan laporan momen; false = simulasi cepat AI vs AI.
  MG.simMatch = function (rng, home, away, opts) {
    opts = opts || {};
    var env = opts.env || null;
    var styleH = MG.teamStyleIndex(home.xi, home.tactics);
    var styleA = MG.teamStyleIndex(away.xi, away.tactics);
    // Lambda dihitung fungsi agar instruksi live (mentalitas) bisa
    // menghitung ulang sisa laga dengan XI/taktik saat itu juga.
    function computeLambdas(xiH, tacticsH, xiA, tacticsA) {
      var hp2 = MG.teamPower(xiH, tacticsH);
      var ap2 = MG.teamPower(xiA, tacticsA);
      var hAtt = hp2.attack + (home.bonusAtt || 0), hDef = hp2.defense + (home.bonusDef || 0);
      var aAtt = ap2.attack + (away.bonusAtt || 0), aDef = ap2.defense + (away.bonusDef || 0);
      var homeAdv = opts.neutral ? 0 : 2.6;
      var lH = clamp(1.32 * Math.exp((hAtt - aDef + homeAdv) / 16), 0.18, 3.6);
      var lA = clamp(1.12 * Math.exp((aAtt - hDef) / 16), 0.15, 3.4);
      if (away.travelFatigue) lA *= (1 - away.travelFatigue);
      if (home.travelFatigue) lH *= (1 - home.travelFatigue);
      if (env && env.weather) {
        lH *= env.weather.chanceMult;
        lA *= env.weather.chanceMult;
      }
      if (env && env.pitch) {
        lH *= MG.pitchChanceMult(env.pitch.quality, styleH);
        lA *= MG.pitchChanceMult(env.pitch.quality, styleA);
      }
      return { lambdaH: lH, lambdaA: lA, hp: hp2, ap: ap2 };
    }
    var initialLambda = computeLambdas(home.xi, home.tactics, away.xi, away.tactics);
    var hp = initialLambda.hp, ap = initialLambda.ap;
    var lambdaH = initialLambda.lambdaH, lambdaA = initialLambda.lambdaA;

    var res = {
      homeId: home.club.id, awayId: away.club.id,
      homeGoals: 0, awayGoals: 0, events: [], subs: [],
      stats: { xgH: 0, xgA: 0, shotsH: 0, shotsA: 0, onH: 0, onA: 0, possH: 50, foulsH: 0, foulsA: 0 },
      lambdaH: lambdaH, lambdaA: lambdaA, scorers: [], assists: [], cards: [], injuries: []
    };
    res.stats.possH = Math.round(clamp(50 + (hp.overall - ap.overall) * 1.6 + (opts.neutral ? 0 : 3) + rng.gauss(0, 4), 28, 72));
    if (env && env.weather && env.weather.possTechShift) {
      // Hujan: tim yang lebih teknik kehilangan penguasaan bola.
      var techEdge = clamp((styleH - styleA) / 10, -1, 1);
      res.stats.possH = Math.round(clamp(res.stats.possH +
        env.weather.possTechShift * techEdge, 28, 72));
    }
    if (env) {
      res.env = {
        weather: { type: env.weather.type, label: env.weather.label,
          temp: env.weather.temp, city: env.weather.city, desc: env.weather.desc },
        pitch: { quality: env.pitch.quality, label: env.pitch.label, effect: env.pitch.effect },
        styleH: styleH, styleA: styleA, attendanceMult: env.attendanceMult || 1,
        lines: env.lines || []
      };
    }

    var sides = [
      { key: 'H', team: home, tactics: Object.assign({}, home.tactics), lambda: lambdaH, xi: home.xi.slice(), bench: (home.bench || []).slice(), subsUsed: 0, windows: 0 },
      { key: 'A', team: away, tactics: Object.assign({}, away.tactics), lambda: lambdaA, xi: away.xi.slice(), bench: (away.bench || []).slice(), subsUsed: 0, windows: 0 }
    ];
    var subMinutes = [46, 60, 72, 82];
    // V3.10 instruksi live nyata: [{minute,type:'mentality',side,mentality},
    // {minute,type:'sub',side,outId,inId}]. Berlaku untuk menit SETELAH
    // menit instruksi; event/skor sebelum itu tidak berubah.
    var liveInstructions = (opts.liveInstructions || []).map(function (x) {
      return Object.assign({}, x, { applied: false });
    }).sort(function (a, b) { return a.minute - b.minute; });
    res.liveInstructions = [];
    var MENTAL_RANK = { bertahan: -1, seimbang: 0, menyerang: 1 };
    function applyLiveInstructions(minute) {
      liveInstructions.forEach(function (instr) {
        if (instr.applied || instr.minute >= minute) return;
        instr.applied = true;
        var side = instr.side === 'A' ? sides[1] : sides[0];
        var other = instr.side === 'A' ? sides[0] : sides[1];
        if (instr.type === 'mentality' &&
            MENTAL_RANK[instr.mentality] != null) {
          var beforeH = sides[0].lambda, beforeA = sides[1].lambda;
          var oldMentality = side.tactics.mentality || 'seimbang';
          var rankDiff = MENTAL_RANK[instr.mentality] -
            (MENTAL_RANK[oldMentality] || 0);
          side.tactics.mentality = instr.mentality;
          var next = computeLambdas(sides[0].xi, sides[0].tactics,
            sides[1].xi, sides[1].tactics);
          sides[0].lambda = next.lambdaH;
          sides[1].lambda = next.lambdaA;
          // Dorongan live tambahan: menyerang membuka laga dua arah,
          // bertahan menutupnya. Di atas efek teamPower mentalitas.
          side.lambda *= 1 + 0.07 * rankDiff;
          other.lambda *= 1 + 0.04 * rankDiff;
          res.lambdaH = sides[0].lambda;
          res.lambdaA = sides[1].lambda;
          var possShift = 2 * rankDiff * (91 - minute) / 90;
          res.stats.possH = Math.round(clamp(res.stats.possH +
            (side.key === 'H' ? possShift : -possShift), 28, 72));
          res.liveInstructions.push({ minute: instr.minute,
            appliedMinute: minute, type: 'mentality', side: side.key,
            from: oldMentality, mentality: instr.mentality,
            lambdaHBefore: beforeH, lambdaABefore: beforeA,
            lambdaHAfter: sides[0].lambda, lambdaAAfter: sides[1].lambda });
          if (opts.detail) res.events.push({ minute: minute,
            type: 'tactic', side: side.key,
            text: side.team.club.name + ' mengubah mentalitas menjadi ' +
              instr.mentality + ' — instruksi berlaku untuk sisa laga.' });
        } else if (instr.type === 'sub') {
          var outEntry = side.xi.find(function (e) {
            return e.player.id === instr.outId && e.slot !== 'GK';
          });
          var inn = side.bench.find(function (pl) {
            return pl.id === instr.inId && pl.pos !== 'GK';
          });
          if (!inn && outEntry) {
            inn = side.bench.filter(function (pl) { return pl.pos !== 'GK'; })
              .sort(function (a, b) {
                return (MG.playerFitsSlot(b, outEntry.slot) ? 60 : 0) +
                  MG.effRating(b, outEntry.slot) -
                  ((MG.playerFitsSlot(a, outEntry.slot) ? 60 : 0) +
                  MG.effRating(a, outEntry.slot));
              })[0];
          }
          if (outEntry && inn && side.subsUsed < 5) {
            side.bench = side.bench.filter(function (pl) {
              return pl.id !== inn.id;
            });
            side.xi = side.xi.map(function (e) {
              return e.player.id === outEntry.player.id
                ? { player: inn, slot: e.slot } : e;
            });
            side.subsUsed++; side.windows++;
            res.subs.push({ minute: minute, side: side.key,
              outId: outEntry.player.id, outName: outEntry.player.name,
              inId: inn.id, inName: inn.name, clubId: side.team.club.id,
              reason: 'instruksi manajer saat live', liveInstruction: true });
            res.liveInstructions.push({ minute: instr.minute,
              appliedMinute: minute, type: 'sub', side: side.key,
              outId: outEntry.player.id, inId: inn.id });
            if (opts.detail) res.events.push({ minute: minute,
              type: 'sub', side: side.key, playerId: inn.id,
              text: side.team.club.name + ' melakukan pergantian atas ' +
                'instruksi manajer: ' + inn.name + ' masuk menggantikan ' +
                outEntry.player.name + '.' });
          }
        }
      });
    }

    for (var minute = 1; minute <= 90; minute++) {
      applyLiveInstructions(minute);
      // Jendela pergantian: maks 5 pemain dalam maks 3 jendela (+ jeda babak).
      if (subMinutes.indexOf(minute) >= 0) {
        sides.forEach(function (side) {
          if (side.subsUsed >= 5 || side.windows >= 3 || !side.bench.length) return;
          var gf = side.key === 'H' ? res.homeGoals : res.awayGoals;
          var ga = side.key === 'H' ? res.awayGoals : res.homeGoals;
          var losing = gf < ga, winning = gf > ga, margin = gf - ga;
          // V2.9.5 substitusi dinamis: kebutuhan dari skor + menit,
          // kondisi (fitness/workload), kartu kuning, dan peran.
          // Kalah = tambah penyerang; unggul akhir laga = tambah
          // gelandang bertahan/bek + lindungi bintang & yang lelah;
          // unggul besar = beri menit pemain muda/cadangan.
          var exhausted = side.xi.filter(function (e) {
            return e.slot !== 'GK' && ((e.player.fitness == null ? 90 : e.player.fitness) < 68 ||
              (e.player.workload || 0) >= 3);
          }).length;
          var wantP = minute === 46 ? 0.30 : minute === 60 ? 0.78
            : minute === 72 ? 0.80 : 0.62;
          if (losing) wantP += minute >= 60 ? 0.18 : 0.08;
          if (exhausted >= 2) wantP += 0.15;
          if (winning && margin >= 2) wantP += 0.10;
          if (!rng.chance(Math.min(0.97, wantP))) return;
          var count = Math.min(5 - side.subsUsed,
            minute >= 72 || losing ? rng.int(1, 2) : 1, side.bench.length);
          var made = 0;
          for (var s2 = 0; s2 < count; s2++) {
            var bookedIds = {};
            res.cards.forEach(function (c) {
              if (c.side === side.key && !c.red) bookedIds[c.playerId] = 1;
            });
            var goalsBy = {};
            res.scorers.forEach(function (g) {
              if (g.side === side.key) goalsBy[g.playerId] = (goalsBy[g.playerId] || 0) + 1;
            });
            function outScore(e) {
              var pl = e.player;
              var fit = pl.fitness == null ? 90 : pl.fitness;
              var sc = (72 - fit) * 0.35 + Math.max(0, (pl.workload || 0) - 1.8) * 6
                + (bookedIds[pl.id] ? (winning ? 9 : 5) : 0)
                + (68 - MG.effRating(pl, e.slot)) * 0.5
                - (goalsBy[pl.id] || 0) * 7
                - Math.max(0, pl.rating - 82) * (winning && margin >= 2 ? 0.9 : 0.25);
              // Eksekutor penalti/bola mati dilindungi kecuali benar-
              // benar kelelahan/berkartu: penalti berikutnya tetap
              // ditendang eksekutor pilihan manajer.
              var takers = side.team.setPiece || {};
              if ((takers.penalty && takers.penalty.id === pl.id) ||
                  (takers.freekick && takers.freekick.id === pl.id))
                sc -= (fit < 60 || bookedIds[pl.id]) ? 2 : 30;
              if (losing && minute >= 60 && MG.positionGroup(e.slot) === 'DF') sc += 6;
              if (winning && minute >= 72 && MG.positionGroup(e.slot) === 'FW') sc += 4;
              return sc;
            }
            var cands = side.xi.filter(function (e) { return e.slot !== 'GK'; })
              .sort(function (a, b) { return outScore(b) - outScore(a); });
            if (!cands.length) break;
            var out = cands[0];
            var needGroup = losing && minute >= 55 ? 'FW'
              : winning && minute >= 70 ? (margin >= 2 ? null : 'MF')
              : null;
            var benchSorted = side.bench.filter(function (pl) { return pl.pos !== 'GK'; })
              .sort(function (a, b) {
                function inScore(pl) {
                  var sc = (MG.playerFitsSlot(pl, out.slot) ? 60 : 0)
                    + MG.effRating(pl, out.slot)
                    + ((pl.fitness == null ? 90 : pl.fitness) - 80) * 0.12;
                  if (needGroup && MG.positionGroup(pl.pos) === needGroup) sc += 26;
                  if (losing && pl.pos === 'ST') sc += 8;
                  if (winning && margin >= 2 && minute >= 70 && pl.age <= 21) sc += 10;
                  if (winning && minute >= 70 && (pl.pos === 'DMF' || pl.pos === 'DF')) sc += 10;
                  return sc;
                }
                return inScore(b) - inScore(a);
              });
            var inn = benchSorted[0];
            if (!inn) break;
            var outFit = out.player.fitness == null ? 90 : out.player.fitness;
            var reason = bookedIds[out.player.id] && winning
              ? 'melindungi pemain berkartu kuning'
              : outFit < 68 || (out.player.workload || 0) >= 3
                ? 'kondisi ' + out.player.name + ' menurun (bugar ' + Math.round(outFit) + '%)'
                : losing ? 'mengejar ketertinggalan, tambah daya serang'
                : winning && minute >= 70 ? 'menjaga keunggulan dengan tenaga segar'
                : 'rotasi menjaga stamina tim';
            side.bench = side.bench.filter(function (pl) { return pl.id !== inn.id; });
            side.xi = side.xi.map(function (e) {
              return e.player.id === out.player.id ? { player: inn, slot: e.slot } : e;
            });
            side.subsUsed++; made++;
            res.subs.push({ minute: minute, side: side.key, outId: out.player.id,
              outName: out.player.name, inId: inn.id, inName: inn.name,
              clubId: side.team.club.id, reason: reason });
            if (opts.detail) res.events.push({ minute: minute, type: 'sub',
              side: side.key, playerId: inn.id,
              text: side.team.club.name + ' melakukan pergantian: ' + inn.name +
                ' masuk menggantikan ' + out.player.name + ' — ' + reason + '.' });
          }
          if (made) side.windows++;
        });
      }

      sides.forEach(function (side) {
        // Peluang per menit dari lambda xG: peluang besar ~ lambda/0,32 per laga.
        var chanceP = (side.lambda / 0.32) / 90;
        if (rng.chance(chanceP)) {
          // Sumber peluang: sebagian dari bola mati. Eksekutor yang dipilih
          // manajer (state.setPieceTakers) benar-benar mengambil penalti/
          // tendangan bebas dan mengirim sepak pojok; skill-nya menggeser xG.
          var sourceRoll = rng.next();
          var source = sourceRoll < 0.025 ? 'penalty' : sourceRoll < 0.205 ? 'corner'
            : sourceRoll < 0.345 ? 'freekick' : 'open';
          var takers = side.team.setPiece || {};
          function takerOnPitch(kind) {
            var t = takers[kind];
            if (!t) return null;
            var found = side.xi.find(function (e) { return e.player.id === t.id; });
            // Kiper tidak pernah jadi eksekutor penalti/tendangan bebas.
            return found && found.player.pos !== 'GK' ? found.player : null;
          }
          var taker = source === 'open' ? null : takerOnPitch(source);
          var skill = taker && MG.setPieceSkill ? MG.setPieceSkill(taker, source) : 65;
          var xg = source === 'open'
            ? clamp(Math.abs(rng.gauss(0.32, 0.22)), 0.04, 0.92)
            : clamp((MG.setPieceXg ? MG.setPieceXg(source, skill) : 0.3) * rng.range(0.85, 1.15), 0.04, 0.92);
          var goalsByPlayer = {};
          res.scorers.forEach(function (g) {
            if (g.side === side.key) goalsByPlayer[g.playerId] = (goalsByPlayer[g.playerId] || 0) + 1;
          });
          var scorer = (source === 'penalty' || source === 'freekick') && taker
            ? taker : pickScorer(rng, side.xi, source, goalsByPlayer);
          if (side.key === 'H') { res.stats.shotsH++; res.stats.xgH += xg; }
          else { res.stats.shotsA++; res.stats.xgA += xg; }
          if (rng.chance(xg)) {
            if (side.key === 'H') { res.homeGoals++; res.stats.onH++; } else { res.awayGoals++; res.stats.onA++; }
            res.scorers.push({ minute: minute, side: side.key, playerId: scorer.id, name: scorer.name, clubId: side.team.club.id, source: source });
            // Assist: pengirim sepak pojok, atau rekan MF/FW untuk open play.
            var assister = null;
            if (source === 'corner' && taker && taker.id !== scorer.id) assister = taker;
            else if (source === 'open' && rng.chance(0.65)) {
              assister = pickAssister(rng, side.xi, scorer.id);
            }
            if (assister) res.assists.push({ minute: minute, side: side.key, playerId: assister.id, name: assister.name, clubId: side.team.club.id });
            if (opts.detail) {
              var how = source === 'penalty' ? 'mengeksekusi penalti dengan dingin'
                : source === 'corner' ? 'menyundul sepak pojok ' + (taker ? taker.name : 'rekannya')
                : source === 'freekick' ? 'melepaskan tendangan bebas mematikan'
                : 'menyelesaikan ' + rng.pick(CHANCE_TEXT);
              res.events.push({ minute: minute, type: 'goal', side: side.key, playerId: scorer.id,
                takerId: taker ? taker.id : null, source: source, xg: Math.round(xg * 100) / 100, onTarget: true,
                text: 'GOL! ' + scorer.name + ' (' + side.team.club.name + ') ' + how + '.' +
                  (assister && source === 'open' ? ' Assist ' + assister.name + '.' : '') +
                  ' Skor ' + res.homeGoals + '-' + res.awayGoals + '.' });
            }
          } else {
            var onTarget = source === 'penalty' ? rng.chance(0.75) : rng.chance(0.45);
            if (onTarget) { if (side.key === 'H') res.stats.onH++; else res.stats.onA++; }
            if (opts.detail) {
              var evType = source === 'penalty' ? 'penalty' : xg > 0.45 ? 'chance' : 'shot';
              var missText = source === 'penalty'
                ? 'PENALTI GAGAL! Eksekusi ' + scorer.name + ' (' + side.team.club.name + ') ' + (onTarget ? 'ditepis kiper' : 'melebar dari gawang') + '.'
                : (xg > 0.45 ? 'Peluang besar ' : 'Tembakan ') + side.team.club.name + ' lewat ' + scorer.name +
                  (source === 'corner' ? ' menyambut sepak pojok ' + (taker ? taker.name : '') : source === 'freekick' ? ' dari tendangan bebas' : '') +
                  ', tapi ' + (onTarget ? 'ditepis kiper' : rng.pick(MISS_TEXT)) + '.';
              res.events.push({ minute: minute, type: evType, side: side.key, playerId: scorer.id,
                takerId: taker ? taker.id : null, source: source, xg: Math.round(xg * 100) / 100,
                onTarget: onTarget, text: missText });
            }
          }
        }
        // Pelanggaran per menit (hanya laga detail/live agar statistik live
        // bisa dihitung dari event; simulasi AI tetap memakai agregat akhir).
        if (opts.detail && rng.chance(0.13 * (side.team.tactics && side.team.tactics.pressing === 'tinggi' ? 1.35 : 1) *
            (env && env.weather ? env.weather.cardMult : 1))) {
          var fouler = rng.pick(side.xi.filter(function (e) { return e.slot !== 'GK'; }) || side.xi);
          if (side.key === 'H') res.stats.foulsH++; else res.stats.foulsA++;
          if (fouler) res.events.push({ minute: minute, type: 'foul', side: side.key, playerId: fouler.player.id,
            text: 'Pelanggaran ' + fouler.player.name + ' (' + side.team.club.name + '), tendangan bebas untuk lawan.' });
        }
        // Kartu: pressing tinggi & derby menaikkan risiko.
        var cardP = 0.016 * (side.team.tactics && side.team.tactics.pressing === 'tinggi' ? 1.5 : 1) * (opts.derby ? 1.6 : 1) *
          (env && env.weather ? env.weather.cardMult : 1) *
          (env && env.pitch && env.pitch.quality < 50 ? 1.2 : 1);
        if (rng.chance(cardP)) {
          var booked = rng.pick(side.xi.filter(function (e) { return e.slot !== 'GK'; }) || side.xi);
          if (booked) {
            var red = rng.chance(0.06);
            res.cards.push({ minute: minute, side: side.key, playerId: booked.player.id, name: booked.player.name, clubId: side.team.club.id, red: red });
            if (opts.detail) res.events.push({ minute: minute, type: red ? 'red' : 'yellow', side: side.key, playerId: booked.player.id, text: (red ? 'KARTU MERAH! ' : 'Kartu kuning untuk ') + booked.player.name + ' (' + side.team.club.name + ').' });
            if (red) side.xi = side.xi.filter(function (e) { return e.player.id !== booked.player.id; });
          }
        }
        // Cedera di laga.
        // V2.9.5: risiko cedera naik bila XI kelelahan (fitness rendah
        // / workload tinggi / veteran), dan korbannya berbobot kondisi.
        var avgExhaust = side.xi.reduce(function (sum, e) {
          return sum + Math.max(0, 72 - (e.player.fitness == null ? 90 : e.player.fitness)) / 72 +
            Math.max(0, (e.player.workload || 0) - 2.4) * 0.25;
        }, 0) / Math.max(1, side.xi.length);
        if (rng.chance(0.0035 * (1 + avgExhaust * 1.6) * (side.team.injuryRisk || 1) *
            (env && env.weather ? env.weather.injuryMult : 1) *
            (env && env.pitch ? env.pitch.injuryMult : 1))) {
          var hurtPool = side.xi.map(function (e) {
            var pl = e.player;
            return { e: e, w: 1 + Math.max(0, 75 - (pl.fitness == null ? 90 : pl.fitness)) * 0.06
              + Math.max(0, (pl.workload || 0) - 2) * 0.8
              + Math.max(0, pl.age - 31) * 0.12
              + Math.min(1.2, (pl.injuryHistory || 0) * 0.15) };
          });
          var hurtTotal = hurtPool.reduce(function (sum, x) { return sum + x.w; }, 0);
          var hurtRoll = rng.next() * hurtTotal, hurt = hurtPool[0] && hurtPool[0].e;
          for (var hi = 0; hi < hurtPool.length; hi++) {
            hurtRoll -= hurtPool[hi].w;
            if (hurtRoll <= 0) { hurt = hurtPool[hi].e; break; }
          }
          if (hurt) {
            var weeks = rng.int(1, 6);
            res.injuries.push({ minute: minute, side: side.key, playerId: hurt.player.id, name: hurt.player.name, clubId: side.team.club.id, weeks: weeks });
            if (opts.detail) res.events.push({ minute: minute, type: 'injury', side: side.key, playerId: hurt.player.id, text: hurt.player.name + ' (' + side.team.club.name + ') terkapar cedera dan harus ditarik keluar.' });
          }
        }
      });
    }
    res.stats.xgH = MG.round1(res.stats.xgH); res.stats.xgA = MG.round1(res.stats.xgA);
    if (!opts.detail) { res.stats.foulsH = rng.int(7, 17); res.stats.foulsA = rng.int(7, 17); }
    res.playedXi = { H: sides[0].xi.map(function (e) { return e.player.id; }), A: sides[1].xi.map(function (e) { return e.player.id; }) };
    res.startXi = { H: home.xi.map(function (e) { return e.player.id; }), A: away.xi.map(function (e) { return e.player.id; }) };
    res.startLineup = {
      H: home.xi.map(function (e) { return { playerId: e.player.id, slot: e.slot }; }),
      A: away.xi.map(function (e) { return { playerId: e.player.id, slot: e.slot }; })
    };
    var envStamina = (env && env.weather ? env.weather.staminaExtra : 0) +
      (env && env.pitch && env.pitch.quality < 50 ? 2 : 0);
    res.staminaCost = {
      H: hp.staminaCost + envStamina + (home.travelFitness || 0),
      A: ap.staminaCost + envStamina + (away.travelFitness || 0)
    };
    res.liveInstructions.forEach(function (instr) {
      if (instr.type !== 'mentality') return;
      var extra = (MENTAL_RANK[instr.mentality] || 0) * 2 *
        Math.max(0, 90 - instr.appliedMinute) / 90;
      res.staminaCost[instr.side] += extra;
    });
    // Penjelasan hasil: kenapa skornya begitu.
    res.explanation = MG.explainResult(res, home, away);
    return res;
  };

  MG.explainResult = function (res, home, away) {
    var bits = [];
    var xgDiff = res.stats.xgH - res.stats.xgA;
    if (res.homeGoals > res.awayGoals && xgDiff < -0.4) bits.push(home.club.name + ' menang meski kalah xG — penyelesaian akhir dan kiper jadi pembeda.');
    else if (res.awayGoals > res.homeGoals && xgDiff > 0.4) bits.push(away.club.name + ' mencuri kemenangan meski tuan rumah lebih banyak menciptakan peluang.');
    else if (Math.abs(xgDiff) >= 0.8) bits.push('Tim yang lebih banyak menciptakan peluang besar memang layak unggul dari sisi xG.');
    else bits.push('Laga berjalan seimbang, detail kecil di kotak penalti yang menentukan.');
    if (res.stats.possH >= 60) bits.push(home.club.name + ' menguasai bola ' + res.stats.possH + '%.');
    else if (res.stats.possH <= 40) bits.push(away.club.name + ' menguasai bola ' + (100 - res.stats.possH) + '% meski bermain tandang.');
    var reds = res.cards.filter(function (c) { return c.red; });
    if (reds.length) bits.push('Kartu merah mengubah jalannya pertandingan.');
    if (res.env) {
      if (res.env.weather.type === 'hujan-deras' || res.env.weather.type === 'hujan') {
        bits.push('Cuaca ' + res.env.weather.label.toLowerCase() + ' (' + res.env.weather.temp +
          '°C) membuat lapangan licin dan menekan kualitas peluang kedua tim.');
      } else if (res.env.weather.type === 'panas') {
        bits.push('Panas ' + res.env.weather.temp + '°C menguras stamina kedua tim.');
      } else if (res.env.weather.type === 'berangin') {
        bits.push('Angin kencang mengganggu bola jauh dan antisipasi kiper.');
      }
      if (res.env.pitch.quality < 50) {
        bits.push('Kondisi lapangan ' + res.env.pitch.label.toLowerCase() + ' (' +
          res.env.pitch.quality + '/100) menyulitkan permainan umpan pendek.');
      } else if (res.env.pitch.quality >= 85) {
        bits.push('Lapangan sangat baik (' + res.env.pitch.quality +
          '/100) membantu permainan teknik.');
      }
    }
    return bits.join(' ');
  };

  // Tabel liga dari daftar hasil.
  MG.computeTable = function (clubIds, results, leagueId) {
    var table = {};
    clubIds.forEach(function (id) { table[id] = { id: id, p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0, form: [] }; });
    results.forEach(function (r) {
      if (!table[r.homeId] || !table[r.awayId]) return;
      var h = table[r.homeId], a = table[r.awayId];
      h.p++; a.p++; h.gf += r.homeGoals; h.ga += r.awayGoals; a.gf += r.awayGoals; a.ga += r.homeGoals;
      if (r.homeGoals > r.awayGoals) { h.w++; a.l++; h.pts += 3; h.form.push('M'); a.form.push('K'); }
      else if (r.homeGoals < r.awayGoals) { a.w++; h.l++; a.pts += 3; a.form.push('M'); h.form.push('K'); }
      else { h.d++; a.d++; h.pts++; a.pts++; h.form.push('S'); a.form.push('S'); }
    });
    // V2.9.11.1 tiebreaker per liga real life: La Liga/Serie A/Portugal/
    // Saudi/Indonesia head-to-head dulu, Brasil kemenangan dulu,
    // Premier League/Bundesliga/Ligue 1 dll selisih gol dulu.
    var rule = leagueId && MG.leagueRule ? MG.leagueRule(leagueId) : null;
    var tb = rule ? rule.tiebreak : 'gd';
    function h2h(x, y) {
      var xp = 0, yp = 0, xg = 0, yg = 0;
      results.forEach(function (r) {
        if ((r.homeId === x.id && r.awayId === y.id) ||
            (r.homeId === y.id && r.awayId === x.id)) {
          var xGoals = r.homeId === x.id ? r.homeGoals : r.awayGoals;
          var yGoals = r.homeId === x.id ? r.awayGoals : r.homeGoals;
          xg += xGoals; yg += yGoals;
          if (xGoals > yGoals) xp += 3; else if (yGoals > xGoals) yp += 3;
          else { xp++; yp++; }
        }
      });
      return (yp - xp) || (yg - xg);
    }
    return Object.values(table).sort(function (x, y) {
      var base = y.pts - x.pts;
      if (base) return base;
      if (tb === 'h2h') {
        var h = h2h(x, y);
        if (h) return h;
      }
      if (tb === 'wins' && y.w !== x.w) return y.w - x.w;
      return (y.gf - y.ga) - (x.gf - x.ga) || y.gf - x.gf ||
        y.w - x.w || x.id.localeCompare(y.id);
    });
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = MG;
})(typeof window !== 'undefined' ? window : globalThis);
