// media.js — V2.5.4 Media & lingkungan: konferensi pers, cuaca per laga,
// kondisi lapangan, dan travel fatigue. Semua efek TRANSPARAN: angka yang
// sama ditampilkan di pratinjau laga, live match, dan laporan pertandingan.
// Cuaca deterministik dari seed+musim+matchday+klub, jadi pratinjau yang
// dilihat user adalah cuaca yang benar-benar dipakai mesin pertandingan.
(function (root) {
  'use strict';
  var MG = root.MG = root.MG || {};
  var clamp = MG.clamp;

  function hashStr(s) {
    var h = 2166136261;
    s = String(s);
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return (h >>> 0) || 1;
  }
  MG.mediaHash = hashStr;

  // ---- State media (migrasi save lama: dibuat bila belum ada) -------------
  MG.ensureMedia = function (state) {
    if (!state.media || typeof state.media !== 'object') state.media = {};
    var m = state.media;
    if (m.relation == null) m.relation = 55; // hubungan media 0-100
    m.relation = clamp(m.relation, 0, 100);
    if (!('pending' in m)) m.pending = null; // konferensi pers menunggu
    m.history = m.history || [];
    m.pitchWear = m.pitchWear || {}; // clubId -> keausan 0..30
    m.envCache = m.envCache || {};
    if (!m.counts || m.counts.season !== state.season) {
      m.counts = { season: state.season, pre: 0, post: 0 };
    }
    if (m.lastPreMd == null) m.lastPreMd = -99;
    if (m.lastPostMd == null) m.lastPostMd = -99;
    if (!('oppMotivation' in m)) m.oppMotivation = null;
    if (!('travelPlan' in m)) m.travelPlan = null; // {key, choice}
    if (m.pitchMaintainedMd == null) m.pitchMaintainedMd = -99;
    return m;
  };
  MG.mediaRelationLabel = function (state) {
    var r = MG.ensureMedia(state).relation;
    return r >= 75 ? 'Sangat baik' : r >= 60 ? 'Baik' : r >= 45 ? 'Netral'
      : r >= 30 ? 'Tegang' : 'Buruk';
  };

  // ---- Cuaca ---------------------------------------------------------------
  // Efek tiap cuaca (ditampilkan apa adanya ke user):
  // chanceMult: pengali peluang/xG kedua tim; injuryMult/cardMult: risiko;
  // staminaExtra: poin fitness ekstra terbuang; attendanceMult: okupansi;
  // possTechShift: penguasaan bola tim teknik digeser (poin persen).
  MG.WEATHER_TYPES = {
    cerah: { label: 'Cerah', icon: 'sun', chanceMult: 1.0, injuryMult: 1.0, cardMult: 1.0,
      staminaExtra: 0, attendanceMult: 1.03, possTechShift: 0,
      desc: 'Kondisi ideal, tidak ada efek negatif.' },
    berawan: { label: 'Berawan', icon: 'cloud', chanceMult: 1.0, injuryMult: 1.0, cardMult: 1.0,
      staminaExtra: 0, attendanceMult: 1.0, possTechShift: 0,
      desc: 'Cuaca bersahabat, efek netral.' },
    hujan: { label: 'Hujan', icon: 'rain', chanceMult: 0.94, injuryMult: 1.18, cardMult: 1.15,
      staminaExtra: 1, attendanceMult: 0.92, possTechShift: -2,
      desc: 'Lapangan licin: peluang kedua tim −6%, risiko cedera +18%, kartu +15%, penonton −8%.' },
    'hujan-deras': { label: 'Hujan Deras', icon: 'rain', chanceMult: 0.87, injuryMult: 1.35, cardMult: 1.3,
      staminaExtra: 2, attendanceMult: 0.82, possTechShift: -4,
      desc: 'Genangan di mana-mana: peluang kedua tim −13%, risiko cedera +35%, kartu +30%, penonton −18%. Umpan pendek tim teknik paling menderita.' },
    panas: { label: 'Panas Terik', icon: 'thermo', chanceMult: 0.96, injuryMult: 1.12, cardMult: 1.05,
      staminaExtra: 4, attendanceMult: 0.96, possTechShift: 0,
      desc: 'Panas menguras tenaga: peluang −4%, fitness pemain terbuang +4 poin ekstra, risiko cedera +12%.' },
    dingin: { label: 'Dingin', icon: 'thermo', chanceMult: 0.97, injuryMult: 1.15, cardMult: 1.0,
      staminaExtra: 1, attendanceMult: 0.94, possTechShift: 0,
      desc: 'Suhu rendah: peluang −3%, risiko cedera otot +15%, penonton −6%.' },
    berangin: { label: 'Berangin Kencang', icon: 'wind', chanceMult: 1.03, injuryMult: 1.05, cardMult: 1.0,
      staminaExtra: 1, attendanceMult: 0.97, possTechShift: -1,
      desc: 'Angin mengganggu bola jauh dan kiper: peluang kedua tim +3% dari kesalahan antisipasi.' }
  };

  function climateOf(club) {
    var country = (club && club.country) || 'ID';
    if (['ID', 'MY', 'TH', 'VN', 'SG', 'PH'].indexOf(country) >= 0) return 'tropis';
    if (country === 'SA') return 'gurun';
    if (['BR', 'CO'].indexOf(country) >= 0) return 'tropis-amerika';
    if (['AR', 'UY', 'CL'].indexOf(country) >= 0) return 'sedang-selatan';
    if (['JP', 'KR'].indexOf(country) >= 0) return 'asia-timur';
    if (country === 'AU') return 'australia';
    return 'eropa';
  }

  // Bobot cuaca per iklim & bulan (musim hujan tropis Nov-Mar, dingin
  // Eropa Nov-Feb, musim dingin belahan selatan Jun-Agu, dst).
  function weatherWeights(climate, month) {
    var wet = [11, 12, 1, 2, 3].indexOf(month) >= 0; // musim hujan tropis
    var winterN = [11, 12, 1, 2].indexOf(month) >= 0; // dingin utara
    var winterS = [6, 7, 8].indexOf(month) >= 0; // dingin selatan
    switch (climate) {
      case 'tropis': return wet
        ? [['cerah', 18], ['berawan', 24], ['hujan', 34], ['hujan-deras', 16], ['panas', 8]]
        : [['cerah', 34], ['berawan', 26], ['hujan', 20], ['hujan-deras', 6], ['panas', 14]];
      case 'gurun': return [['panas', 58], ['cerah', 30], ['berawan', 8], ['berangin', 4]];
      case 'tropis-amerika': return wet
        ? [['cerah', 26], ['berawan', 24], ['hujan', 30], ['hujan-deras', 10], ['panas', 10]]
        : [['cerah', 38], ['berawan', 24], ['hujan', 16], ['hujan-deras', 4], ['panas', 18]];
      case 'sedang-selatan': return winterS
        ? [['cerah', 26], ['berawan', 30], ['hujan', 22], ['dingin', 14], ['berangin', 8]]
        : [['cerah', 40], ['berawan', 26], ['hujan', 14], ['panas', 14], ['berangin', 6]];
      case 'asia-timur': return winterN
        ? [['dingin', 38], ['berawan', 28], ['cerah', 20], ['berangin', 14]]
        : [['panas', 30], ['berawan', 28], ['cerah', 24], ['hujan', 18]];
      case 'australia': return winterS
        ? [['cerah', 36], ['berawan', 30], ['hujan', 20], ['dingin', 6], ['berangin', 8]]
        : [['panas', 34], ['cerah', 36], ['berawan', 18], ['hujan', 12]];
      default: return winterN // eropa
        ? [['dingin', 34], ['berawan', 28], ['hujan', 22], ['berangin', 10], ['cerah', 6]]
        : [['cerah', 38], ['berawan', 30], ['hujan', 18], ['berangin', 8], ['panas', 6]];
    }
  }
  var TEMP_RANGE = {
    tropis: [26, 33], gurun: [34, 43], 'tropis-amerika': [24, 33],
    'sedang-selatan': [12, 29], 'asia-timur': [2, 31], australia: [14, 34], eropa: [0, 27]
  };

  // Cuaca deterministik untuk satu laga. keySeed membedakan laga timnas dll.
  MG.weatherFor = function (state, homeClub, dateStr, keySeed) {
    var month = 8;
    if (dateStr && /^\d{4}-\d{2}/.test(dateStr)) month = parseInt(dateStr.slice(5, 7), 10);
    var climate = climateOf(homeClub);
    var rng = new MG.RNG(hashStr([state.seed, state.season, keySeed || '',
      homeClub ? homeClub.id : '', dateStr || ''].join('|')));
    var weights = weatherWeights(climate, month);
    var total = weights.reduce(function (s, w) { return s + w[1]; }, 0);
    var roll = rng.next() * total, type = weights[0][0];
    for (var i = 0; i < weights.length; i++) {
      roll -= weights[i][1];
      if (roll <= 0) { type = weights[i][0]; break; }
    }
    var def = MG.WEATHER_TYPES[type];
    var range = TEMP_RANGE[climate] || [18, 28];
    var temp = Math.round(rng.range(range[0], range[1]));
    if (type === 'dingin') temp = Math.min(temp, climate === 'eropa' ? 6 : 12);
    if (type === 'panas') temp = Math.max(temp, 31);
    if (type === 'hujan' || type === 'hujan-deras') temp = Math.min(temp, 30);
    return {
      type: type, label: def.label, icon: def.icon, temp: temp,
      city: homeClub ? homeClub.city : '', climate: climate,
      chanceMult: def.chanceMult, injuryMult: def.injuryMult, cardMult: def.cardMult,
      staminaExtra: def.staminaExtra, attendanceMult: def.attendanceMult,
      possTechShift: def.possTechShift, desc: def.desc
    };
  };

  // ---- Kondisi lapangan ----------------------------------------------------
  MG.pitchLabel = function (q) {
    return q >= 80 ? 'Sangat Baik' : q >= 65 ? 'Baik' : q >= 50 ? 'Sedang'
      : q >= 38 ? 'Buruk' : 'Sangat Buruk';
  };
  // Kualitas pitch stadion tuan rumah: fasilitas stadion (klub user) atau
  // statur klub (AI), dikurangi keausan jadwal/cuaca yang tercatat.
  MG.pitchFor = function (state, homeClub, weather) {
    var m = MG.ensureMedia(state);
    var base;
    if (homeClub && homeClub.id === state.userClubId) {
      base = 46 + (state.facilities.stadium || 2) * 10; // lvl1=56 ... lvl5=96
    } else if (homeClub) {
      base = 44 + Math.max(0, (homeClub.strength || 65) - 58) * 1.1 + (homeClub.fan || 4) * 1.2;
    } else base = 65;
    var wear = homeClub ? (m.pitchWear[homeClub.id] || 0) : 0;
    var rainHit = weather && weather.type === 'hujan-deras' ? 7
      : weather && weather.type === 'hujan' ? 3.5 : 0;
    var quality = Math.round(clamp(base - wear - rainHit, 25, 97));
    var effect = quality >= 80
      ? 'Permukaan mulus: tim teknik/possession dapat bonus peluang sampai +3%.'
      : quality >= 65 ? 'Permukaan layak: tidak ada efek berarti.'
      : quality >= 50 ? 'Permukaan tidak rata: tim teknik kehilangan sampai −4% peluang, tim fisik/direct diuntungkan.'
      : 'Lapangan berat: tim teknik kehilangan sampai −9% peluang, risiko cedera naik, tim fisik/direct jelas diuntungkan.';
    return { quality: quality, label: MG.pitchLabel(quality), wear: Math.round(wear),
      rainHit: rainHit, effect: effect,
      injuryMult: quality < 38 ? 1.3 : quality < 50 ? 1.18 : quality < 65 ? 1.06 : 1.0 };
  };
  // Rawat lapangan sendiri: biaya nyata, keausan turun, maks sekali per pekan.
  MG.pitchMaintenanceCost = function (state) {
    var scale = Math.pow(Math.max(0.02, state.financeScale || 1), 0.8);
    return Math.round(180e6 * scale / 1e6) * 1e6;
  };
  MG.maintainPitch = function (state) {
    var m = MG.ensureMedia(state);
    if (m.pitchMaintainedMd === state.matchdayIndex) {
      return { ok: false, msg: 'Lapangan sudah dirawat pekan ini, bos. Perawatan berikutnya pekan depan.' };
    }
    var cost = MG.pitchMaintenanceCost(state);
    if (state.balance < cost) {
      return { ok: false, msg: 'Dana tidak cukup untuk perawatan lapangan (' + MG.fmtRp(cost) + ').' };
    }
    state.balance -= cost;
    m.pitchWear[state.userClubId] = Math.max(0, (m.pitchWear[state.userClubId] || 0) - 16);
    m.pitchMaintainedMd = state.matchdayIndex;
    if (MG.logFinance) MG.logFinance(state, 'Perawatan lapangan stadion', -cost);
    var pitch = MG.pitchFor(state, MG.clubData(state.userClubId), null);
    return { ok: true, msg: 'Lapangan dirawat (' + MG.fmtRp(cost) + '). Kualitas pitch sekarang ' +
      pitch.quality + '/100 (' + pitch.label + '). Naikkan fasilitas Stadion untuk kualitas dasar lebih tinggi.' };
  };

  // ---- Perjalanan / travel fatigue -----------------------------------------
  var ISLAND_KM = {
    'Jawa|Sumatra': 1100, 'Jawa|Kalimantan': 950, 'Jawa|Sulawesi': 1400,
    'Jawa|Bali': 1000, 'Jawa|Papua': 3300, 'Jawa|Maluku': 2400,
    'Sumatra|Kalimantan': 1300, 'Sumatra|Sulawesi': 2100, 'Sumatra|Bali': 1700,
    'Sumatra|Papua': 4300, 'Sumatra|Maluku': 3300, 'Kalimantan|Sulawesi': 800,
    'Kalimantan|Bali': 900, 'Kalimantan|Papua': 2400, 'Kalimantan|Maluku': 1600,
    'Sulawesi|Bali': 900, 'Sulawesi|Papua': 1900, 'Sulawesi|Maluku': 1100,
    'Bali|Papua': 2600, 'Bali|Maluku': 1700, 'Maluku|Papua': 1100
  };
  function islandKm(a, b) {
    if (!a || !b || a === b) return null;
    return ISLAND_KM[a + '|' + b] || ISLAND_KM[b + '|' + a] || 1600;
  }
  // Jarak tempuh model game (km) dari kota/pulau/negara kedua klub.
  MG.travelDistanceKm = function (fromClub, toClub) {
    if (!fromClub || !toClub) return 0;
    if (fromClub.id === toClub.id) return 0;
    if (fromClub.city && fromClub.city === toClub.city) return 15;
    var fromCountry = fromClub.country || 'ID', toCountry = toClub.country || 'ID';
    var h = hashStr(fromClub.id + '>' + toClub.id) % 100 / 100; // variasi stabil
    if (fromCountry === 'ID' && toCountry === 'ID') {
      var ik = islandKm(fromClub.island, toClub.island);
      if (ik) return Math.round(ik * (0.9 + h * 0.25));
      return Math.round(140 + h * 620); // sepulau
    }
    if (fromCountry === toCountry) return Math.round(90 + h * 560);
    var fromRegion = fromClub.island || '', toRegion = toClub.island || '';
    if (fromRegion && fromRegion === toRegion) return Math.round(850 + h * 1500);
    if ((fromCountry === 'ID' && toRegion === 'ASEAN') ||
        (toCountry === 'ID' && fromRegion === 'ASEAN')) return Math.round(1500 + h * 1400);
    return Math.round(3800 + h * 5200); // lintas benua (piala/kontinental/timnas)
  };
  function fatigueForKm(km) {
    if (km < 300) return 0;
    if (km < 800) return 0.012;
    if (km < 1800) return 0.028;
    if (km < 3500) return 0.045;
    return 0.06;
  }
  MG.TRAVEL_PLANS = {
    awal: { label: 'Berangkat Lebih Awal', fatigueMult: 0.45, costMult: 1.6,
      desc: 'Kelelahan perjalanan −55%, biaya perjalanan +60%.' },
    normal: { label: 'Jadwal Normal', fatigueMult: 1, costMult: 1,
      desc: 'Kelelahan dan biaya standar.' },
    hemat: { label: 'Hemat (Berangkat Mepet)', fatigueMult: 1.3, costMult: 0.7,
      desc: 'Biaya perjalanan −30%, tapi kelelahan +30%.' }
  };
  // Info perjalanan satu tim ke venue. plan hanya untuk klub user.
  MG.travelFor = function (state, fromClub, toClub, isUser, planKey) {
    var km = MG.travelDistanceKm(fromClub, toClub);
    var plan = MG.TRAVEL_PLANS[planKey] || MG.TRAVEL_PLANS.normal;
    var staffMult = isUser && MG.staffEffects ? MG.staffEffects(state).travelMult : 1;
    var fatigue = fatigueForKm(km) * staffMult * (isUser ? plan.fatigueMult : 1);
    var label = km < 300 ? 'Dekat' : km < 800 ? 'Sedang' : km < 1800 ? 'Jauh'
      : km < 3500 ? 'Sangat Jauh' : 'Lintas Benua';
    return {
      km: km, label: label, fatigue: Math.round(fatigue * 1000) / 1000,
      fatiguePct: Math.round(fatigue * 1000) / 10, // % pengurang peluang
      fitnessCost: Math.round(fatigue * 160), // poin fitness ekstra
      plan: isUser ? (planKey || 'normal') : 'normal',
      costMult: isUser ? plan.costMult : 1
    };
  };
  MG.setTravelPlan = function (state, key, choice) {
    var m = MG.ensureMedia(state);
    if (!MG.TRAVEL_PLANS[choice]) return { ok: false, msg: 'Pilihan perjalanan tidak dikenal.' };
    m.travelPlan = { key: key, choice: choice };
    return { ok: true, msg: 'Persiapan perjalanan: ' + MG.TRAVEL_PLANS[choice].label +
      '. ' + MG.TRAVEL_PLANS[choice].desc };
  };

  // ---- Lingkungan satu laga (pratinjau = yang dipakai mesin) ---------------
  MG.matchEnvironment = function (state, match, md) {
    var m = MG.ensureMedia(state);
    var home = MG.clubData(match.homeId), away = MG.clubData(match.awayId);
    var mdIndex = md && md._index != null ? md._index : state.matchdayIndex;
    var key = state.season + '-' + mdIndex + '-' + match.homeId + '-' + match.awayId;
    var date = match.date || (md && md.date) || '';
    var weather = MG.weatherFor(state, home, date, 'md' + mdIndex);
    var pitch = MG.pitchFor(state, home, weather);
    var planKey = m.travelPlan && m.travelPlan.key === key ? m.travelPlan.choice : 'normal';
    var travelAway = MG.travelFor(state, away, home, match.awayId === state.userClubId, planKey);
    var travelHome = { km: 0, label: 'Kandang', fatigue: 0, fatiguePct: 0, fitnessCost: 0, plan: 'normal', costMult: 1 };
    var lines = [];
    lines.push('Cuaca ' + weather.label + ' ' + weather.temp + '°C di ' +
      (weather.city || (home && home.city) || '') + '. ' + weather.desc);
    lines.push('Lapangan ' + (home ? home.stadium : '') + ': kualitas ' + pitch.quality +
      '/100 (' + pitch.label + '). ' + pitch.effect);
    if (travelAway.km >= 300) {
      lines.push('Perjalanan ' + (away ? away.name : 'tim tamu') + ': ±' + MG.fmtNum(travelAway.km) +
        ' km (' + travelAway.label + '), peluang tim tamu −' + travelAway.fatiguePct +
        '% dan fitness −' + travelAway.fitnessCost + ' poin ekstra' +
        (match.awayId === state.userClubId
          ? ' (persiapan: ' + MG.TRAVEL_PLANS[travelAway.plan].label + ').' : '.'));
    } else {
      lines.push('Perjalanan tim tamu dekat (±' + MG.fmtNum(travelAway.km) + ' km), tanpa kelelahan berarti.');
    }
    return {
      key: key, weather: weather, pitch: pitch,
      travelHome: travelHome, travelAway: travelAway,
      attendanceMult: weather.attendanceMult, lines: lines
    };
  };
  // Lingkungan laga berikutnya user (untuk pratinjau Beranda/Taktik).
  MG.nextMatchEnvironment = function (state) {
    var md = (state.fixtures || [])[state.matchdayIndex];
    if (!md || !md.matches) return null;
    var match = md.matches.find(function (x) {
      return x.homeId === state.userClubId || x.awayId === state.userClubId;
    });
    if (!match) return null;
    var env = MG.matchEnvironment(state, match, md);
    env.match = match; env.md = md;
    env.userAway = match.awayId === state.userClubId;
    return env;
  };
  // Setelah laga: lapangan tuan rumah aus (lebih parah saat hujan).
  MG.afterMatchEnvironment = function (state, match, env) {
    var m = MG.ensureMedia(state);
    var wear = 1.1 + (env && env.weather.type === 'hujan-deras' ? 2.4
      : env && env.weather.type === 'hujan' ? 1.2 : 0);
    m.pitchWear[match.homeId] = clamp((m.pitchWear[match.homeId] || 0) + wear, 0, 30);
  };

  // ---- Konferensi pers -------------------------------------------------------
  var MAX_PRE = 8, MAX_POST = 6;
  function userMatchNext(state) {
    var md = (state.fixtures || [])[state.matchdayIndex];
    if (!md || !md.matches) return null;
    var match = md.matches.find(function (x) {
      return x.homeId === state.userClubId || x.awayId === state.userClubId;
    });
    return match ? { md: md, match: match } : null;
  }
  // Skor kepentingan laga berikutnya; >=3 layak konferensi pers pra-laga.
  MG.prePressImportance = function (state) {
    var next = userMatchNext(state);
    if (!next) return { score: 0, reasons: [] };
    var c = MG.clubData(state.userClubId);
    var oppId = next.match.homeId === state.userClubId ? next.match.awayId : next.match.homeId;
    var opp = MG.clubData(oppId);
    var score = 0, reasons = [];
    if (c && opp && (c.rival === oppId || opp.rival === state.userClubId)) {
      score += 3; reasons.push('derby');
    }
    if (next.md.type === 'piala' || next.md.type === 'asean') {
      score += 2; reasons.push('laga knockout ' + next.md.label);
      if (/semifinal|final/i.test(next.md.label)) { score += 2; reasons.push('babak penentu'); }
    }
    if (opp && c && opp.strength >= c.strength + 3) {
      score += 2; reasons.push('lawan papan atas');
    }
    var table = MG.computeTable ? MG.computeTable(state.leagueIds,
      state.results.filter(function (r) { return r.type === 'liga'; })) : [];
    var oppPos = table.findIndex(function (t) { return t.id === oppId; }) + 1;
    if (oppPos > 0 && oppPos <= 4 && table[0] && table[0].p >= 4) {
      score += 2; reasons.push('lawan peringkat ' + oppPos);
    }
    var remaining = (state.fixtures || []).length - state.matchdayIndex;
    var pos = table.findIndex(function (t) { return t.id === state.userClubId; }) + 1;
    if (remaining <= 4 && pos > 0 && state.board &&
        Math.abs(pos - state.board.targetPos) <= 2) {
      score += 2; reasons.push('laga penentu target dewan');
    }
    return { score: score, reasons: reasons, oppId: oppId, oppName: opp ? opp.name : oppId,
      label: next.md.label, match: next.match, md: next.md };
  };

  function pressOptions(kind) {
    // Efek ditampilkan ke user sebelum memilih. oppMotiv hanya pra-laga.
    var base = {
      tenang: { id: 'tenang', style: 'Tenang', label: 'Jawab tenang dan profesional',
        effects: { morale: 1, media: 2, board: 0.5, oppMotiv: 0 },
        effectText: 'Moral skuad +1, hubungan media +2, dewan +0,5.' },
      percaya: { id: 'percaya', style: 'Percaya Diri', label: 'Tunjukkan keyakinan penuh',
        effects: { morale: 3, media: 1, board: 0.5, oppMotiv: kind === 'pre' ? 0.4 : 0 },
        effectText: 'Moral skuad +3, media +1, dewan +0,5' +
          (kind === 'pre' ? ', lawan sedikit terpacu (+0,4 serangan).' : '.') },
      provokatif: { id: 'provokatif', style: 'Provokatif', label: 'Lempar psywar ke lawan/media',
        effects: { morale: 2, media: -2, board: -0.5, oppMotiv: kind === 'pre' ? 1.2 : 0 },
        effectText: 'Moral skuad +2, tapi media −2, dewan −0,5' +
          (kind === 'pre' ? ', lawan terpacu (+1,2 serangan).' : '.') },
      bela: { id: 'bela', style: 'Membela Pemain', label: 'Bela pemain Anda habis-habisan',
        effects: { morale: 2, media: 1, board: 0, oppMotiv: 0, starMorale: 6 },
        effectText: 'Moral skuad +2, bintang tim +6, media +1.' },
      kritik: { id: 'kritik', style: 'Kritik Wasit', label: 'Kritik keputusan wasit secara terbuka',
        effects: { morale: 1, media: 1, board: -1.5, oppMotiv: 0, refRisk: true },
        effectText: 'Media +1 (jadi headline), dewan −1,5. Risiko ±35%: denda federasi dan media −3.' }
    };
    return base;
  }
  function makeQuestions(state, ctx) {
    var opts = pressOptions(ctx.timing);
    var opp = ctx.oppName, clubName = ctx.clubName;
    var pool;
    if (ctx.timing === 'pre' && ctx.national) {
      pool = [
        { q: 'Garuda menghadapi ' + opp + '. Seberapa besar peluang Indonesia, Coach?',
          options: [opts.percaya, opts.tenang, opts.provokatif] },
        { q: 'Publik menuntut hasil. Bagaimana Anda menangani tekanan suporter Garuda?',
          options: [opts.tenang, opts.bela, opts.percaya] },
        { q: 'Ada pemain yang performanya disorot media. Komentar Anda?',
          options: [opts.bela, opts.tenang, opts.provokatif] }
      ];
    } else if (ctx.timing === 'pre') {
      pool = [
        { q: clubName + ' menghadapi ' + opp + ' (' + ctx.label + '). Apa kunci laga ini menurut Anda?',
          options: [opts.tenang, opts.percaya, opts.provokatif] },
        { q: 'Media menilai skuad Anda sedang dalam tekanan. Tanggapan Anda?',
          options: [opts.bela, opts.tenang, opts.percaya] },
        { q: 'Pelatih ' + opp + ' menyebut timnya lebih siap. Balasan Anda?',
          options: [opts.provokatif, opts.percaya, opts.tenang] }
      ];
    } else if (ctx.national) {
      pool = [
        { q: 'Hasil Garuda melawan ' + opp + ' jadi sorotan nasional. Evaluasi Anda?',
          options: [opts.tenang, opts.bela, opts.percaya] },
        { q: 'Federasi dan publik menunggu langkah berikutnya. Apa pesan Anda?',
          options: [opts.percaya, opts.tenang, opts.provokatif] }
      ];
      if (ctx.controversy) pool.push(
        { q: 'Keputusan wasit tadi menuai protes. Anda akan bersuara?',
          options: [opts.kritik, opts.tenang, opts.bela] });
    } else {
      pool = [
        { q: 'Laga melawan ' + opp + ' baru saja selesai. Apa penilaian Anda?',
          options: [opts.tenang, opts.bela, opts.percaya] },
        { q: 'Suporter ' + clubName + ' bereaksi keras di media sosial. Pesan Anda untuk mereka?',
          options: [opts.tenang, opts.percaya, opts.provokatif] }
      ];
      if (ctx.controversy) pool.push(
        { q: 'Ada keputusan wasit yang kontroversial tadi. Komentar Anda?',
          options: [opts.kritik, opts.tenang, opts.bela] });
      else pool.push(
        { q: 'Apakah hasil ini mengubah target musim ' + clubName + '?',
          options: [opts.percaya, opts.tenang, opts.bela] });
    }
    return pool.slice(0, 3);
  }

  function createPress(state, ctx) {
    var m = MG.ensureMedia(state);
    if (m.pending) return null;
    var press = {
      id: 'press-' + state.season + '-' + state.matchdayIndex + '-' + ctx.timing,
      timing: ctx.timing, national: !!ctx.national,
      title: ctx.title, oppId: ctx.oppId || null, oppName: ctx.oppName,
      label: ctx.label || '', reason: ctx.reason || '',
      season: state.season, md: state.matchdayIndex,
      questions: makeQuestions(state, ctx), answers: {}, done: false
    };
    m.pending = press;
    if (ctx.timing === 'pre') { m.counts.pre++; m.lastPreMd = state.matchdayIndex; }
    else { m.counts.post++; m.lastPostMd = state.matchdayIndex; }
    MG.addNews(state, {
      cat: 'media', kind: 'info', importance: 'penting',
      title: 'Konferensi pers menunggu: ' + ctx.title,
      body: 'Wartawan menunggu pernyataan Anda (' + press.questions.length +
        ' pertanyaan). Jawab dari Beranda — jawaban berpengaruh ke moral skuad, hubungan media (' +
        Math.round(m.relation) + '/100), dan kepercayaan dewan. Melewatkannya membuat hubungan media turun.',
      action: 'beranda'
    });
    return press;
  }

  // Pra-laga: dipanggil mingguan & awal karier. Tidak membanjiri:
  // maks 8/musim, jeda minimal 3 matchday antar konferensi pra-laga.
  MG.maybeCreatePrePress = function (state) {
    var m = MG.ensureMedia(state);
    if (m.pending || state.sacked || state.seasonOver) return null;
    if (m.counts.pre >= MAX_PRE) return null;
    if (state.matchdayIndex - m.lastPreMd < 3) return null;
    // Timnas: laga Garuda dekat dan user pelatihnya.
    if (MG.ensureNational && MG.nextNationalFixture) {
      var nat = MG.ensureNational(state);
      var nextNat = MG.nextNationalFixture(state);
      if (nat.coach && nextNat && nextNat.dueMd - state.matchdayIndex <= 2 &&
          nextNat.dueMd >= state.matchdayIndex) {
        return createPress(state, {
          timing: 'pre', national: true, oppId: nextNat.opponentId,
          oppName: nextNat.opponentName, label: nextNat.label,
          clubName: 'Timnas Indonesia',
          title: 'Pra-laga Garuda vs ' + nextNat.opponentName,
          reason: 'FIFA matchday ' + nextNat.label
        });
      }
    }
    var imp = MG.prePressImportance(state);
    if (imp.score < 3) return null;
    return createPress(state, {
      timing: 'pre', national: false, oppId: imp.oppId, oppName: imp.oppName,
      label: imp.label, clubName: MG.clubData(state.userClubId).name,
      title: 'Pra-laga vs ' + imp.oppName,
      reason: imp.reasons.join(', ')
    });
  };

  // Pasca-laga klub: menang/kalah besar, derby, kontroversi, hattrick.
  MG.maybeCreatePostPress = function (state, match, res, label) {
    var m = MG.ensureMedia(state);
    if (m.pending || state.sacked) return null;
    if (m.counts.post >= MAX_POST) return null;
    if (state.matchdayIndex - m.lastPostMd < 3) return null;
    var userHome = match.homeId === state.userClubId;
    var gf = userHome ? res.homeGoals : res.awayGoals;
    var ga = userHome ? res.awayGoals : res.homeGoals;
    var oppId = userHome ? match.awayId : match.homeId;
    var c = MG.clubData(state.userClubId), opp = MG.clubData(oppId);
    var derby = c && opp && (c.rival === oppId || opp.rival === state.userClubId);
    var reds = (res.cards || []).filter(function (x) { return x.red; }).length;
    var pens = (res.scorers || []).filter(function (x) { return x.source === 'penalty'; }).length;
    var controversy = (reds > 0 || pens > 0) && Math.abs(gf - ga) <= 1;
    var scorerCount = {};
    (res.scorers || []).forEach(function (s) {
      if (s.clubId === state.userClubId) scorerCount[s.playerId] = (scorerCount[s.playerId] || 0) + 1;
    });
    var hattrick = Object.keys(scorerCount).some(function (k) { return scorerCount[k] >= 3; });
    var big = Math.abs(gf - ga) >= 3;
    if (!big && !derby && !controversy && !hattrick) return null;
    var reason = big ? (gf > ga ? 'menang besar ' : 'kalah telak ') + gf + '-' + ga
      : hattrick ? 'hattrick pemain Anda' : derby ? 'derby ' + gf + '-' + ga
      : 'kontroversi kartu merah/penalti';
    return createPress(state, {
      timing: 'post', national: false, oppId: oppId,
      oppName: opp ? opp.name : oppId, label: label || '',
      clubName: c ? c.name : '', controversy: controversy,
      title: 'Pasca-laga vs ' + (opp ? opp.name : oppId) + ' (' + gf + '-' + ga + ')',
      reason: reason
    });
  };
  // Pasca-laga timnas besar (dipanggil dari national.js).
  MG.maybeCreateNationalPostPress = function (state, fixture, gf, ga) {
    var m = MG.ensureMedia(state);
    if (m.pending || m.counts.post >= MAX_POST) return null;
    var big = Math.abs(gf - ga) >= 3 || (fixture.knockout && gf > ga);
    if (!big) return null;
    return createPress(state, {
      timing: 'post', national: true, oppId: fixture.opponentId,
      oppName: fixture.opponentName, label: fixture.label,
      clubName: 'Timnas Indonesia', controversy: false,
      title: 'Pasca-laga Garuda vs ' + fixture.opponentName + ' (' + gf + '-' + ga + ')',
      reason: fixture.knockout && gf > ga ? 'menang knockout' : 'hasil besar ' + gf + '-' + ga
    });
  };

  function applyPressEffects(state, press, option) {
    var m = MG.ensureMedia(state);
    var e = option.effects || {};
    var notes = [];
    var squad = (state.clubs[state.userClubId] || {}).squad || [];
    if (press.national && MG.ensureNational && MG.nationalPool) {
      var natIds = MG.ensureNational(state).squad || [];
      var poolPlayers = MG.nationalPool(state).map(function (e) { return e.player; });
      var called = poolPlayers.filter(function (p) { return natIds.indexOf(p.id) >= 0; });
      if (called.length) squad = called;
    }
    if (e.morale) {
      squad.forEach(function (p) { p.morale = clamp(p.morale + e.morale, 5, 99); });
      notes.push('moral skuad ' + (e.morale > 0 ? '+' : '') + e.morale);
    }
    if (e.starMorale && squad.length) {
      var star = squad.slice().sort(function (a, b) { return b.rating - a.rating; })[0];
      star.morale = clamp(star.morale + e.starMorale, 5, 99);
      notes.push('moral ' + star.name + ' +' + e.starMorale);
    }
    if (e.media) {
      m.relation = clamp(m.relation + e.media, 0, 100);
      notes.push('hubungan media ' + (e.media > 0 ? '+' : '') + e.media +
        ' (sekarang ' + Math.round(m.relation) + '/100)');
    }
    if (e.board && !press.national && MG.applyConfidence) {
      MG.applyConfidence(state, e.board, 'Konferensi pers: ' + option.style.toLowerCase());
      notes.push('kepercayaan dewan ' + (e.board > 0 ? '+' : '') + e.board);
    }
    if (e.board && press.national && MG.ensureNational) {
      var nat = MG.ensureNational(state);
      nat.federationConfidence = clamp((nat.federationConfidence == null ? 65 : nat.federationConfidence) + e.board * 2, 0, 100);
      notes.push('kepercayaan federasi ' + (e.board > 0 ? '+' : '') + (e.board * 2));
    }
    if (e.oppMotiv && press.timing === 'pre' && !press.national && press.oppId) {
      var cur = m.oppMotivation && m.oppMotivation.clubId === press.oppId
        ? m.oppMotivation.bonus : 0;
      m.oppMotivation = { clubId: press.oppId,
        bonus: Math.round(clamp(cur + e.oppMotiv, 0, 1.6) * 10) / 10,
        untilMd: state.matchdayIndex + 1 };
      notes.push(press.oppName + ' terpacu (+' + m.oppMotivation.bonus + ' serangan laga ini)');
    }
    if (e.refRisk) {
      var rng = MG.rng ? MG.rng(state) : new MG.RNG(hashStr(press.id));
      var fined = rng.chance(0.35);
      if (MG.saveRng && MG.rng) MG.saveRng(state, rng);
      if (fined) {
        var fine = Math.round(250e6 * Math.pow(Math.max(0.02, state.financeScale || 1), 0.8) / 1e6) * 1e6;
        state.balance -= fine;
        m.relation = clamp(m.relation - 3, 0, 100);
        if (MG.logFinance) MG.logFinance(state, 'Denda federasi: kritik wasit di konferensi pers', -fine);
        notes.push('federasi menjatuhkan denda ' + MG.fmtRp(fine) + ' dan hubungan media −3');
      } else {
        notes.push('kritik Anda lolos tanpa sanksi kali ini');
      }
    }
    return notes;
  }

  MG.answerPress = function (state, qIndex, optionId) {
    var m = MG.ensureMedia(state);
    var press = m.pending;
    if (!press) return { ok: false, msg: 'Tidak ada konferensi pers yang menunggu.' };
    var q = press.questions[qIndex];
    if (!q) return { ok: false, msg: 'Pertanyaan tidak ditemukan.' };
    if (press.answers[qIndex]) return { ok: false, msg: 'Pertanyaan itu sudah dijawab.' };
    var option = q.options.find(function (o) { return o.id === optionId; });
    if (!option) return { ok: false, msg: 'Pilihan jawaban tidak dikenal.' };
    var notes = applyPressEffects(state, press, option);
    press.answers[qIndex] = { optionId: optionId, style: option.style, notes: notes };
    var answered = Object.keys(press.answers).length;
    var finished = answered >= press.questions.length;
    if (finished) {
      press.done = true;
      m.history.unshift({ id: press.id, title: press.title, timing: press.timing,
        season: press.season, md: press.md,
        styles: press.questions.map(function (_, i) { return press.answers[i].style; }) });
      m.history = m.history.slice(0, 20);
      m.pending = null;
      MG.addNews(state, {
        cat: 'media', kind: 'info',
        title: 'Konferensi pers selesai: ' + press.title,
        body: 'Anda menjawab dengan gaya ' +
          press.questions.map(function (_, i) { return press.answers[i].style.toLowerCase(); }).join(', ') +
          '. Hubungan media sekarang ' + Math.round(m.relation) + '/100 (' +
          MG.mediaRelationLabel(state) + ').',
        action: 'berita'
      });
    }
    return { ok: true, finished: finished, notes: notes,
      msg: 'Jawaban "' + option.style + '" tercatat: ' + notes.join('; ') + '.' +
        (finished ? ' Konferensi pers selesai.' : ' Sisa ' + (press.questions.length - answered) + ' pertanyaan.') };
  };

  // Lewati konferensi: konsekuensi kecil tapi jelas.
  MG.skipPress = function (state, expired) {
    var m = MG.ensureMedia(state);
    var press = m.pending;
    if (!press) return { ok: false, msg: 'Tidak ada konferensi pers yang menunggu.' };
    var answered = Object.keys(press.answers).length;
    var mediaHit = answered ? -1 : -3;
    m.relation = clamp(m.relation + mediaHit, 0, 100);
    if (!press.national && MG.applyConfidence) {
      MG.applyConfidence(state, -0.5, 'Melewatkan konferensi pers');
    }
    m.history.unshift({ id: press.id, title: press.title, timing: press.timing,
      season: press.season, md: press.md, styles: ['dilewati'] });
    m.history = m.history.slice(0, 20);
    m.pending = null;
    MG.addNews(state, {
      cat: 'media', kind: 'warn',
      title: (expired ? 'Konferensi pers kedaluwarsa: ' : 'Konferensi pers dilewati: ') + press.title,
      body: 'Wartawan pulang tanpa pernyataan. Hubungan media ' + mediaHit +
        ' (sekarang ' + Math.round(m.relation) + '/100)' +
        (press.national ? '.' : ' dan kepercayaan dewan −0,5.'),
      action: 'berita'
    });
    return { ok: true, msg: 'Konferensi pers dilewati. Hubungan media ' + mediaHit +
      ' (sekarang ' + Math.round(m.relation) + '/100).' };
  };

  // Tick mingguan: lapangan pulih perlahan, motivasi lawan kedaluwarsa,
  // konferensi pra-laga untuk laga berikutnya dibuat bila layak.
  MG.mediaWeeklyTick = function (state) {
    var m = MG.ensureMedia(state);
    Object.keys(m.pitchWear).forEach(function (clubId) {
      m.pitchWear[clubId] = Math.max(0, m.pitchWear[clubId] - 0.8);
      if (m.pitchWear[clubId] === 0) delete m.pitchWear[clubId];
    });
    if (m.oppMotivation && state.matchdayIndex > m.oppMotivation.untilMd) {
      m.oppMotivation = null;
    }
    // Hubungan media perlahan kembali ke netral bila tidak ada drama.
    if (m.relation > 55) m.relation = Math.max(55, m.relation - 0.4);
    else if (m.relation < 55) m.relation = Math.min(55, m.relation + 0.4);
    // Cache lingkungan lama dibersihkan agar save tetap ramping.
    var keys = Object.keys(m.envCache);
    if (keys.length > 40) keys.slice(0, keys.length - 40).forEach(function (k) { delete m.envCache[k]; });
    MG.maybeCreatePrePress(state);
  };
  MG.mediaNextSeason = function (state) {
    var m = MG.ensureMedia(state);
    m.counts = { season: state.season, pre: 0, post: 0 };
    m.pitchWear = {};
    m.envCache = {};
    m.pending = null;
    m.oppMotivation = null;
    m.travelPlan = null;
    m.lastPreMd = -99; m.lastPostMd = -99;
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = MG;
})(typeof window !== 'undefined' ? window : globalThis);
