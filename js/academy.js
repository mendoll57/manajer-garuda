// academy.js — Akademi U19/U23 + latihan per atribut (V2.5.0, Fase B).
//
// Struktur nyata terpisah dari tim utama: state.academy = { u19, u23,
// competitions: {u19:{results,round}, u23:{...}}, intakeSeason, ... }.
// Pemain akademi adalah objek pemain yang sama bentuknya dengan tim
// utama (atribut, kontrak, gaji muda, youthStats, training, mentorId),
// jadi promosi/turun tinggal memindahkan objeknya — tidak ada pemain
// yang hilang atau terduplikasi. Save lama disemai dari pemain muda
// existing (<=19 th ke U19, pinggiran 20-21 th ke U23) + intake awal.
//
// Kompetisi muda berjalan latar mengikuti matchday liga yang sama:
// satu ronde U19 + satu ronde U23 per pekan, lawan akademi klub lain
// di liga yang sama, klasemen dihitung dari hasil yang tersimpan.
// Menit bermain muda + mentoring + fokus latihan per atribut
// mempercepat perkembangan, selalu dibatasi potensial pemain.
(function (root) {
  'use strict';
  var MG = root.MG = root.MG || {};
  var clamp = MG.clamp || function (v, a, b) { return Math.max(a, Math.min(b, v)); };

  MG.ACADEMY_LEVELS = ['u19', 'u23'];
  MG.ACADEMY_LABEL = { u19: 'U19', u23: 'U23' };

  // Fokus latihan individu: grup atribut yang dilatih. 'seimbang'
  // mengikuti posisi pemain. Intensitas menukar kecepatan progres
  // dengan kelelahan + risiko cedera.
  MG.TRAINING_FOCUSES = {
    seimbang: { label: 'Seimbang (sesuai posisi)', attrs: null },
    finishing: { label: 'Finishing', attrs: ['finishing', 'composure', 'offBall'] },
    passing: { label: 'Passing & Visi', attrs: ['passing', 'vision', 'firstTouch', 'technique'] },
    bertahan: { label: 'Bertahan', attrs: ['tackling', 'marking', 'positioning', 'anticipation'] },
    fisik: { label: 'Fisik', attrs: ['pace', 'acceleration', 'stamina', 'strength', 'agility'] },
    teknik: { label: 'Teknik & Dribel', attrs: ['dribbling', 'technique', 'firstTouch', 'crossing'] },
    mental: { label: 'Mental', attrs: ['decisions', 'concentration', 'teamwork', 'workRate', 'leadership'] },
    kiper: { label: 'Kiper', attrs: ['reflexes', 'handling', 'oneOnOnes', 'commandOfArea', 'distribution'] }
  };
  MG.TRAINING_INTENSITIES = {
    ringan: { label: 'Ringan', mult: 0.65, fitness: 2, injury: 0.25 },
    normal: { label: 'Normal', mult: 1, fitness: -1, injury: 1 },
    berat: { label: 'Berat', mult: 1.55, fitness: -6, injury: 2.6 }
  };
  var ATTR_LABEL = {
    finishing: 'finishing', firstTouch: 'sentuhan pertama', passing: 'passing',
    crossing: 'umpan silang', dribbling: 'dribel', heading: 'sundulan',
    tackling: 'tekel', marking: 'penjagaan', longShots: 'tembakan jauh',
    setPieces: 'bola mati', technique: 'teknik', weakFoot: 'kaki lemah',
    decisions: 'keputusan', vision: 'visi', composure: 'ketenangan',
    anticipation: 'antisipasi', positioning: 'posisi', offBall: 'pergerakan tanpa bola',
    teamwork: 'kerja sama', leadership: 'kepemimpinan', workRate: 'etos kerja',
    aggression: 'agresivitas', concentration: 'konsentrasi', pace: 'kecepatan',
    acceleration: 'akselerasi', stamina: 'stamina', strength: 'kekuatan',
    balance: 'keseimbangan', agility: 'kelincahan', jumping: 'lompatan',
    naturalFitness: 'kebugaran alami', reflexes: 'refleks', handling: 'tangkapan',
    oneOnOnes: 'satu lawan satu', commandOfArea: 'penguasaan area',
    aerialReach: 'jangkauan udara', kicking: 'tendangan kiper', distribution: 'distribusi'
  };
  MG.attrLabel = function (key) { return ATTR_LABEL[key] || key; };

  function hashSeed(str) {
    var h = 2166136261;
    str = String(str || '');
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function nextId(state, prefix) {
    state.nextId = (state.nextId || 1) + 1;
    return (prefix || 'p') + state.nextId;
  }
  function clubOf(state) { return MG.clubData ? MG.clubData(state.userClubId) : null; }
  function academyFx(state) {
    var fx = MG.staffEffects && state.staff ? MG.staffEffects(state) : null;
    return {
      quality: fx ? fx.academyQuality : 62,
      academyStaff: fx ? fx.academy : 60,
      devMult: fx ? fx.devMult : 1,
      gkDevMult: fx ? fx.gkDevMult : 1,
      injuryRisk: fx ? fx.injuryRisk : 1
    };
  }
  // Sponsor akademi aktif: bonus kecil nyata + transparan (intake lebih
  // berkualitas, biaya operasional akademi sebagian ditanggung sponsor).
  MG.academySponsorActive = function (state) {
    var c = state.commercial;
    return !!(c && c.slots && c.slots.academy && c.slots.academy.status === 'active');
  };

  function defaultTraining(p) {
    if (!p.training || typeof p.training !== 'object') p.training = {};
    if (!MG.TRAINING_FOCUSES[p.training.focus]) p.training.focus = 'seimbang';
    if (!MG.TRAINING_INTENSITIES[p.training.intensity]) p.training.intensity = 'normal';
    if (p.training.progress == null) p.training.progress = 0;
    if (p.training.gains == null) p.training.gains = 0;
    return p.training;
  }
  MG.ensurePlayerTraining = defaultTraining;

  function normalizeYouth(state, p, level) {
    p.academyLevel = level;
    p.youth = true;
    p.homegrown = p.homegrown == null ? true : p.homegrown;
    if (!p.youthStats) p.youthStats = { apps: 0, goals: 0, assists: 0, minutes: 0, ratingSum: 0 };
    if (p.potentialKnown == null) p.potentialKnown = 55;
    if (p.contract == null || p.contract < 1) p.contract = 2;
    if (!p.attributes) p.attributes = {};
    if (p.injury == null) p.injury = 0;
    if (p.fitness == null) p.fitness = 90;
    if (p.morale == null) p.morale = 65;
    defaultTraining(p);
    return p;
  }

  // Gaji muda: jauh di bawah tim utama, diskalakan ekonomi liga.
  MG.academyWageFor = function (state, p, level) {
    var wageScale = MG.wageScaleFor ? MG.wageScaleFor(state.financeScale || 1)
      : Math.pow(Math.max(0.02, state.financeScale || 1), 0.55);
    var base = MG.wageFor ? MG.wageFor(p.rating, p.age) : 10e6;
    var factor = level === 'u19' ? 0.2 : 0.35;
    return Math.max(500e3, Math.round(base * wageScale * factor / 500e3) * 500e3);
  };

  function makeYouth(state, rng, opts) {
    opts = opts || {};
    var club = clubOf(state) || { strength: 70, country: state.countryId };
    var fx = academyFx(state);
    var sponsorBonus = MG.academySponsorActive(state) ? 2 : 0;
    var age = opts.age || rng.int(15, 18);
    var quality = fx.quality + sponsorBonus;
    var rating = clamp(Math.round(rng.gauss(
      club.strength - 24 + (quality - 65) * 0.2 + (age - 15) * 1.3, 3.2)), 38, 72);
    var potential = clamp(rating + rng.int(7, 18) + Math.round((quality - 62) / 6) +
      (sponsorBonus ? 1 : 0), rating + 3, 92);
    var p = MG.makePlayer(rng, {
      id: nextId(state, 'p'),
      name: MG.playerName(rng, null, state.countryId),
      pos: opts.pos || rng.pick(['GK', 'DF', 'DF', 'DF', 'MF', 'MF', 'MF', 'FW', 'FW']),
      role: 'youth', strength: club.strength, homegrown: true
    });
    p.age = age; p.rating = rating; p.potential = potential;
    p.nat = MG.homeNatFor ? MG.homeNatFor(state.countryId) : (state.countryId || 'IDN');
    p.contract = rng.int(2, 3);
    p.scouted = 100;
    Object.keys(p.attributes || {}).forEach(function (k) {
      p.attributes[k] = Math.round(clamp(rng.gauss(rating, 8), 25, 92));
    });
    var level = age <= 19 ? 'u19' : 'u23';
    normalizeYouth(state, p, level);
    p.wage = MG.academyWageFor(state, p, level);
    p.value = MG.valueFor ? MG.valueFor(p) : 0;
    if (MG.valueScaleFor) p.value = Math.round(p.value * MG.valueScaleFor(state.financeScale || 1) / 50e6) * 50e6;
    p.releaseClause = Math.round(p.value * 2 / 50e6) * 50e6;
    return p;
  }
  MG.makeAcademyYouth = makeYouth;

  var U19_PLAN = ['GK', 'GK', 'DF', 'DF', 'DF', 'DF', 'DF', 'MF', 'MF', 'MF', 'MF', 'MF', 'FW', 'FW', 'FW', 'FW'];
  var U23_PLAN = ['GK', 'DF', 'DF', 'DF', 'DF', 'MF', 'MF', 'MF', 'MF', 'FW', 'FW', 'FW', 'MF', 'DF'];

  function emptyCompetition() { return { results: [], round: 0 }; }

  // Pastikan akademi ada. Penyemaian hanya sekali (state.academy.seeded);
  // panggilan berikutnya hanya menormalkan. RNG penyemaian diturunkan
  // dari seed karier agar deterministik dan tidak menggeser RNG utama.
  MG.ensureAcademy = function (state, rngOpt) {
    if (!state || !state.clubs || !state.clubs[state.userClubId]) return null;
    if (!state.academy || typeof state.academy !== 'object') state.academy = {};
    var ac = state.academy;
    if (!Array.isArray(ac.u19)) ac.u19 = [];
    if (!Array.isArray(ac.u23)) ac.u23 = [];
    if (!ac.competitions) ac.competitions = { u19: emptyCompetition(), u23: emptyCompetition() };
    MG.ACADEMY_LEVELS.forEach(function (level) {
      if (!ac.competitions[level]) ac.competitions[level] = emptyCompetition();
      if (!Array.isArray(ac.competitions[level].results)) ac.competitions[level].results = [];
      if (ac.competitions[level].round == null) ac.competitions[level].round = 0;
    });
    if (!ac.seeded) {
      var rng = rngOpt || new MG.RNG(hashSeed(
        (state.seed || 1) + ':' + state.userClubId + ':academy:' + (state.season || 2026)));
      var squad = state.clubs[state.userClubId].squad;
      // Pemain muda existing dipetakan masuk: <=19 th ke U19.
      var moved = [];
      state.clubs[state.userClubId].squad = squad.filter(function (p) {
        if (p.age <= 19 && !p.loanFrom && state.clubs[state.userClubId].squad.length - moved.length > 20) {
          moved.push(p); return false;
        }
        return true;
      });
      moved.forEach(function (p) {
        normalizeYouth(state, p, 'u19');
        p.wage = Math.min(p.wage || Infinity, MG.academyWageFor(state, p, 'u19') * 2);
        ac.u19.push(p);
      });
      // Pinggiran 20-21 th (rating jauh di bawah median, jarang main)
      // ke U23 agar dapat menit; inti muda tetap di tim utama.
      var ratings = state.clubs[state.userClubId].squad.map(function (p) { return p.rating; })
        .sort(function (a, b) { return a - b; });
      var median = ratings.length ? ratings[Math.floor(ratings.length / 2)] : 70;
      var fringe = state.clubs[state.userClubId].squad
        .filter(function (p) {
          return p.age >= 20 && p.age <= 21 && !p.loanFrom &&
            p.rating <= median - 8 && (p.apps || 0) < 3;
        })
        .sort(function (a, b) { return a.rating - b.rating; }).slice(0, 3);
      fringe.forEach(function (p) {
        if (state.clubs[state.userClubId].squad.length <= 21) return;
        state.clubs[state.userClubId].squad =
          state.clubs[state.userClubId].squad.filter(function (x) { return x.id !== p.id; });
        normalizeYouth(state, p, 'u23');
        ac.u23.push(p);
      });
      // Intake awal mengisi skuad muda sampai ukuran wajar.
      U19_PLAN.forEach(function (pos) {
        if (ac.u19.length >= 16) return;
        ac.u19.push(makeYouth(state, rng, { pos: pos, age: rng.int(15, 18) }));
      });
      U23_PLAN.forEach(function (pos) {
        if (ac.u23.length >= 14) return;
        var y = makeYouth(state, rng, { pos: pos, age: rng.int(19, 22) });
        y.academyLevel = 'u23';
        y.wage = MG.academyWageFor(state, y, 'u23');
        ac.u23.push(y);
      });
      ac.seeded = true;
      ac.intakeSeason = state.season;
      ac.lastIntake = ac.u19.slice(-4).map(function (p) { return p.name; });
    }
    MG.ACADEMY_LEVELS.forEach(function (level) {
      ac[level].forEach(function (p) { normalizeYouth(state, p, level); });
    });
    // Latihan default untuk tim utama juga (fokus per atribut).
    (state.clubs[state.userClubId].squad || []).forEach(defaultTraining);
    return ac;
  };

  MG.academyPlayers = function (state, level) {
    var ac = MG.ensureAcademy(state);
    return ac ? ac[level].slice() : [];
  };
  // Cari pemain milik sendiri di tim utama / U19 / U23.
  MG.findOwnPlayer = function (state, playerId) {
    var main = (state.clubs[state.userClubId].squad || [])
      .find(function (p) { return p.id === playerId; });
    if (main) return { player: main, where: 'utama' };
    var ac = MG.ensureAcademy(state);
    if (ac) {
      for (var i = 0; i < MG.ACADEMY_LEVELS.length; i++) {
        var level = MG.ACADEMY_LEVELS[i];
        var found = ac[level].find(function (p) { return p.id === playerId; });
        if (found) return { player: found, where: level };
      }
    }
    return null;
  };
  // Potensial terungkap bertahap (fog ringan): label rentang -> pasti.
  MG.academyPotentialLabel = function (p) {
    var known = p.potentialKnown == null ? 100 : p.potentialKnown;
    if (known >= 90) return String(p.potential);
    if (known >= 70) return Math.max(p.rating, p.potential - 3) + '-' + (p.potential + 3);
    return Math.max(p.rating, p.potential - 6) + '-' + (p.potential + 6) + ' (belum pasti)';
  };
  MG.academyReady = function (state, p) {
    var squad = state.clubs[state.userClubId].squad || [];
    var ratings = squad.map(function (x) { return x.rating; }).sort(function (a, b) { return a - b; });
    var median = ratings.length ? ratings[Math.floor(ratings.length / 2)] : 70;
    return p.age >= 17 && !p.loanOutClubId &&
      (p.rating >= median - 4 || (p.potential >= median + 8 && p.rating >= median - 6));
  };
  MG.academyReadyList = function (state) {
    var ac = MG.ensureAcademy(state);
    if (!ac) return [];
    return ac.u19.concat(ac.u23).filter(function (p) { return MG.academyReady(state, p); });
  };

  // Biaya akademi bulanan: gaji muda (pinjaman keluar ditanggung 70%
  // klub peminjam) + operasional fasilitas/staff, dikurangi subsidi
  // sponsor akademi bila aktif. Diskalakan ekonomi liga.
  MG.academyMonthlyCost = function (state) {
    var ac = MG.ensureAcademy(state);
    if (!ac) return { wages: 0, ops: 0, sponsorCover: 0, total: 0 };
    var wages = 0;
    MG.ACADEMY_LEVELS.forEach(function (level) {
      ac[level].forEach(function (p) {
        wages += (p.wage || 0) * (p.loanOutClubId ? 0.3 : 1);
      });
    });
    var opsScale = MG.opsScaleFor ? MG.opsScaleFor(state.financeScale || 1)
      : Math.pow(Math.max(0.02, state.financeScale || 1), 0.85);
    var fac = state.facilities || { academy: 2 };
    var ops = Math.round((18e6 + fac.academy * 9e6) * opsScale);
    var sponsorCover = MG.academySponsorActive(state) ? Math.round(ops * 0.5) : 0;
    return {
      wages: Math.round(wages), ops: ops, sponsorCover: sponsorCover,
      total: Math.round(wages) + ops - sponsorCover
    };
  };

  // ---- Aksi pemain akademi -------------------------------------------------
  MG.promoteAcademyPlayer = function (state, playerId) {
    var ac = MG.ensureAcademy(state);
    var found = MG.findOwnPlayer(state, playerId);
    if (!found || found.where === 'utama') return { ok: false, msg: 'Pemain akademi tidak ditemukan.' };
    var p = found.player;
    if (p.loanOutClubId) return { ok: false, msg: p.name + ' sedang dipinjamkan keluar musim ini.' };
    if (MG.canRegisterPlayer) {
      var reg = MG.canRegisterPlayer(state, state.userClubId, p);
      if (!reg.ok) return { ok: false, msg: reg.msg, counts: reg.counts, warnings: reg.warnings };
    }
    ac[found.where] = ac[found.where].filter(function (x) { return x.id !== playerId; });
    p.academyLevel = null;
    p.youth = p.age <= 21;
    // Gaji naik ke standar tim utama (tetap diskalakan liga).
    var wageScale = MG.wageScaleFor ? MG.wageScaleFor(state.financeScale || 1) : 1;
    var seniorWage = Math.max(1e6, Math.round((MG.wageFor ? MG.wageFor(p.rating, p.age) : p.wage) *
      wageScale / 1e6) * 1e6);
    p.wage = Math.max(p.wage || 0, Math.round(seniorWage * 0.8));
    if (p.contract < 2) p.contract = 2;
    p.morale = clamp((p.morale || 65) + 8, 5, 99);
    state.clubs[state.userClubId].squad.push(p);
    if (MG.recordPlayerHistory) MG.recordPlayerHistory(state, p, 'promosi-akademi');
    if (MG.addNews) MG.addNews(state, {
      cat: 'akademi', kind: 'good',
      title: p.name + ' dipromosikan ke tim utama',
      body: p.name + ' (' + p.pos + ', ' + p.age + ' th, rating ' + p.rating +
        ') naik dari akademi ' + MG.ACADEMY_LABEL[found.where] +
        ' ke tim utama. Gaji barunya ' + MG.fmtRp(p.wage) + '/bulan.',
      action: { screen: 'skuat', label: 'Lihat Skuat' }
    });
    return { ok: true, msg: p.name + ' dipromosikan ke tim utama, bos!', player: p };
  };
  MG.demoteToAcademy = function (state, playerId) {
    var ac = MG.ensureAcademy(state);
    var squad = state.clubs[state.userClubId].squad;
    var p = squad.find(function (x) { return x.id === playerId; });
    if (!p) return { ok: false, msg: 'Pemain tim utama tidak ditemukan.' };
    if (p.age > 23) return { ok: false, msg: p.name + ' sudah ' + p.age + ' tahun, tidak layak U23 lagi.' };
    if (p.loanFrom) return { ok: false, msg: 'Pemain pinjaman tidak bisa diturunkan ke akademi.' };
    if (MG.canPlayerLeave) {
      var demoteGuard = MG.canPlayerLeave(state, state.userClubId, playerId);
      if (!demoteGuard.ok) return demoteGuard;
    } else if (squad.length <= 18) return { ok: false, msg: 'Skuat tim utama terlalu tipis untuk menurunkan pemain.' };
    var level = p.age <= 19 ? 'u19' : 'u23';
    state.clubs[state.userClubId].squad = squad.filter(function (x) { return x.id !== playerId; });
    normalizeYouth(state, p, level);
    ac[level].push(p);
    if (MG.addNews) MG.addNews(state, {
      cat: 'akademi', kind: 'info',
      title: p.name + ' turun ke akademi ' + MG.ACADEMY_LABEL[level],
      body: p.name + ' diturunkan ke ' + MG.ACADEMY_LABEL[level] +
        ' untuk mengejar menit bermain dan perkembangan.',
      action: { screen: 'akademi', label: 'Lihat Akademi' }
    });
    return { ok: true, msg: p.name + ' sekarang di akademi ' + MG.ACADEMY_LABEL[level] + '.', player: p };
  };
  MG.releaseAcademyPlayer = function (state, playerId) {
    var ac = MG.ensureAcademy(state);
    var found = MG.findOwnPlayer(state, playerId);
    if (!found || found.where === 'utama') return { ok: false, msg: 'Pemain akademi tidak ditemukan.' };
    var p = found.player;
    ac[found.where] = ac[found.where].filter(function (x) { return x.id !== playerId; });
    p.academyLevel = null; p.listed = false; p.mentorId = null;
    state.freeAgents = state.freeAgents || [];
    state.freeAgents.push(p);
    if (MG.addNews) MG.addNews(state, {
      cat: 'akademi', kind: 'info',
      title: p.name + ' dilepas dari akademi',
      body: p.name + ' dilepas dari akademi ' + MG.ACADEMY_LABEL[found.where] +
        ' dan kini berstatus bebas transfer.'
    });
    return { ok: true, msg: p.name + ' dilepas dari akademi.' };
  };
  // Pinjamkan pemain akademi keluar semusim: dapat menit di klub lain,
  // 70% gaji ditanggung peminjam, kembali otomatis musim depan.
  MG.loanOutAcademyPlayer = function (state, playerId) {
    var found = MG.findOwnPlayer(state, playerId);
    if (!found || found.where === 'utama') return { ok: false, msg: 'Pemain akademi tidak ditemukan.' };
    var p = found.player;
    if (p.loanOutClubId) return { ok: false, msg: p.name + ' sudah dipinjamkan musim ini.' };
    if (p.age < 17) return { ok: false, msg: 'Pemain di bawah 17 tahun belum boleh dipinjamkan keluar.' };
    var rng = MG.rng ? MG.rng(state) : new MG.RNG(hashSeed(playerId));
    var candidates = (state.leagueIds || []).filter(function (id) { return id !== state.userClubId; });
    if (!candidates.length) return { ok: false, msg: 'Tidak ada klub peminjam di liga ini.' };
    var destId = rng.pick(candidates);
    var fee = Math.round(Math.max(10e6, (p.value || 0) * 0.04) *
      (MG.incomeScaleFor ? MG.incomeScaleFor(state.financeScale || 1) : 1) / 1e6) * 1e6;
    p.loanOutClubId = destId;
    p.loanOutSeason = state.season;
    state.balance += fee;
    if (MG.logFinance) MG.logFinance(state, 'Biaya pinjaman keluar ' + p.name, fee);
    if (MG.saveRng && MG.rng) MG.saveRng(state, rng);
    if (MG.addNews) MG.addNews(state, {
      cat: 'akademi', kind: 'info',
      title: p.name + ' dipinjamkan ke ' + MG.clubData(destId).name,
      body: p.name + ' dipinjamkan semusim ke ' + MG.clubData(destId).name +
        ' untuk menit bermain. Biaya pinjaman ' + MG.fmtRp(fee) +
        ', 70% gajinya ditanggung klub peminjam.'
    });
    return { ok: true, msg: p.name + ' dipinjamkan ke ' + MG.clubData(destId).name + '.', player: p };
  };
  // V3.2.1: kontrak akademi 1-5 musim dengan negosiasi yang sama
  // seperti senior (accept/counter/reject). Tanpa opts = jalur lama
  // sekali klik +2 musim pada gaji tuntutan.
  MG.extendAcademyContract = function (state, playerId, opts) {
    var found = MG.findOwnPlayer(state, playerId);
    if (!found || found.where === 'utama') return { ok: false, msg: 'Pemain akademi tidak ditemukan.' };
    var p = found.player;
    if (p.contract > 2) return { ok: false, msg: 'Kontrak ' + p.name + ' masih aman (' + p.contract + ' musim).' };
    opts = opts || {};
    if (!opts.wageOffer && MG.contractExtensionDemand)
      opts.wageOffer = MG.contractExtensionDemand(state, p, opts.years || 2).wage;
    return MG.negotiateContractExtension(state, playerId, {
      years: opts.years || 2, wageOffer: opts.wageOffer,
      round: opts.round || 1
    });
  };
  MG.academyExpiring = function (state) {
    var ac = MG.ensureAcademy(state);
    if (!ac) return [];
    return ac.u19.concat(ac.u23).filter(function (p) { return p.contract <= 1; });
  };

  // ---- Mentoring -------------------------------------------------------------
  MG.mentorCandidates = function (state) {
    return (state.clubs[state.userClubId].squad || [])
      .filter(function (p) { return p.age >= 26 || p.rating >= 76; })
      .sort(function (a, b) { return b.age - a.age || b.rating - a.rating; });
  };
  MG.menteesOf = function (state, mentorId) {
    var ac = MG.ensureAcademy(state);
    var all = (state.clubs[state.userClubId].squad || [])
      .concat(ac ? ac.u19.concat(ac.u23) : []);
    return all.filter(function (p) { return p.mentorId === mentorId; });
  };
  MG.setMentor = function (state, youthId, mentorId) {
    var found = MG.findOwnPlayer(state, youthId);
    if (!found) return { ok: false, msg: 'Pemain muda tidak ditemukan.' };
    var p = found.player;
    if (p.age > 23) return { ok: false, msg: 'Mentoring hanya untuk pemain U23 ke bawah.' };
    if (!mentorId) {
      p.mentorId = null;
      return { ok: true, msg: 'Mentoring ' + p.name + ' dilepas.', player: p };
    }
    var mentor = (state.clubs[state.userClubId].squad || [])
      .find(function (x) { return x.id === mentorId; });
    if (!mentor) return { ok: false, msg: 'Mentor harus pemain senior tim utama.' };
    if (mentor.id === p.id) return { ok: false, msg: 'Pemain tidak bisa menjadi mentor dirinya sendiri.' };
    if (mentor.age < 26 && mentor.rating < 76)
      return { ok: false, msg: mentor.name + ' belum cukup senior untuk jadi mentor (umur 26+ atau rating 76+).' };
    var mentees = MG.menteesOf(state, mentorId).filter(function (x) { return x.id !== youthId; });
    if (mentees.length >= 2)
      return { ok: false, msg: mentor.name + ' sudah membimbing 2 pemain muda, batas mentoring tercapai.' };
    p.mentorId = mentorId;
    p.morale = clamp((p.morale || 65) + 3, 5, 99);
    if (MG.addNews) MG.addNews(state, {
      cat: 'akademi', kind: 'good',
      title: mentor.name + ' menjadi mentor ' + p.name,
      body: mentor.name + ' resmi membimbing ' + p.name +
        '. Moral dan perkembangan atribut mental/tekniknya terbantu selama mentor bertahan dan bahagia di klub.'
    });
    return { ok: true, msg: mentor.name + ' sekarang mentor ' + p.name + '.', player: p };
  };
  function validMentor(state, p) {
    if (!p.mentorId) return null;
    var mentor = (state.clubs[state.userClubId].squad || [])
      .find(function (x) { return x.id === p.mentorId; });
    if (!mentor) { p.mentorId = null; return null; }
    return mentor;
  }

  // ---- Latihan per atribut ---------------------------------------------------
  MG.setPlayerTraining = function (state, playerId, focus, intensity) {
    var found = MG.findOwnPlayer(state, playerId);
    if (!found) return { ok: false, msg: 'Pemain tidak ditemukan.' };
    if (!MG.TRAINING_FOCUSES[focus]) return { ok: false, msg: 'Fokus latihan tidak dikenal.' };
    if (focus === 'kiper' && found.player.pos !== 'GK')
      return { ok: false, msg: 'Fokus kiper hanya untuk penjaga gawang.' };
    if (!MG.TRAINING_INTENSITIES[intensity]) intensity = 'normal';
    var t = defaultTraining(found.player);
    t.focus = focus; t.intensity = intensity;
    return {
      ok: true, player: found.player,
      msg: 'Latihan ' + found.player.name + ': fokus ' + MG.TRAINING_FOCUSES[focus].label +
        ', intensitas ' + MG.TRAINING_INTENSITIES[intensity].label + '.'
    };
  };
  function focusAttrs(p) {
    var t = defaultTraining(p);
    var def = MG.TRAINING_FOCUSES[t.focus];
    if (def && def.attrs) return def.attrs;
    if (p.pos === 'GK') return MG.TRAINING_FOCUSES.kiper.attrs;
    var group = MG.positionGroup ? MG.positionGroup(p.pos) : p.pos;
    if (group === 'FW') return ['finishing', 'offBall', 'pace', 'composure'];
    if (group === 'DF') return ['tackling', 'marking', 'positioning', 'strength'];
    return ['passing', 'vision', 'technique', 'stamina'];
  }
  // Atribut yang terabaikan per fokus (relatif menurun karena tidak
  // dilatih minggu itu) untuk preview jujur + / -.
  var TRAINING_NEGLECT = {
    finishing: ['tackling', 'marking'],
    passing: ['tackling', 'strength'],
    bertahan: ['finishing', 'dribbling'],
    fisik: ['technique', 'vision'],
    teknik: ['tackling', 'strength'],
    mental: ['pace', 'finishing'],
    kiper: ['finishing', 'dribbling'],
    seimbang: []
  };
  // V3.2 preview efek latihan: atribut naik (fokus), atribut terabaikan,
  // perubahan kebugaran & risiko cedera relatif per intensitas.
  MG.trainingEffectPreview = function (player, focus, intensity) {
    if (!player) return { ok: false, msg: 'Pemain tidak ditemukan.',
      plus: [], minus: [] };
    var t = defaultTraining(player);
    focus = MG.TRAINING_FOCUSES[focus] ? focus : t.focus;
    intensity = MG.TRAINING_INTENSITIES[intensity] ? intensity : t.intensity;
    var inten = MG.TRAINING_INTENSITIES[intensity];
    var savedFocus = t.focus;
    t.focus = focus;
    var plusAttrs = focusAttrs(player);
    t.focus = savedFocus;
    function entry(attr, sign) {
      return { attr: attr, label: MG.attrLabel(attr), sign: sign,
        current: player.attributes ? player.attributes[attr] : null };
    }
    var ageBase = player.age <= 19 ? 8 : player.age <= 23 ? 6.5
      : player.age <= 27 ? 4 : player.age <= 31 ? 2.2 : 1.2;
    return {
      ok: true, player: player, focus: focus,
      focusLabel: MG.TRAINING_FOCUSES[focus].label,
      intensity: intensity, intensityLabel: inten.label,
      plus: plusAttrs.map(function (a) { return entry(a, '+'); }),
      minus: (TRAINING_NEGLECT[focus] || [])
        .filter(function (a) { return plusAttrs.indexOf(a) < 0; })
        .map(function (a) {
          var e = entry(a, '-');
          e.reason = 'tidak dilatih fokus ini (relatif terabaikan)';
          return e;
        }),
      fitnessDelta: inten.fitness,
      progressPerWeek: Math.round(ageBase * inten.mult * 10) / 10,
      injuryRiskMult: inten.injury,
      msg: 'Fokus ' + MG.TRAINING_FOCUSES[focus].label + ' (' +
        inten.label + '): naik ' +
        plusAttrs.map(function (a) { return MG.attrLabel(a); }).join(', ') +
        ((TRAINING_NEGLECT[focus] || []).length
          ? '; terabaikan ' + TRAINING_NEGLECT[focus]
              .map(function (a) { return MG.attrLabel(a); }).join(', ')
          : '; tanpa atribut terabaikan') +
        '; kebugaran ' + (inten.fitness >= 0 ? '+' : '') + inten.fitness +
        '/pekan.'
    };
  };
  // Satu pekan latihan untuk tim utama + akademi. Progres terukur:
  // progress 0-100, penuh = satu atribut fokus naik +1 (cap potensial
  // untuk rating; atribut cap 95). Intensitas berat lebih cepat tapi
  // menguras kebugaran dan menaikkan risiko cedera.
  MG.trainingTick = function (state, rng) {
    var ac = MG.ensureAcademy(state);
    var fx = academyFx(state);
    var groups = [{ list: state.clubs[state.userClubId].squad || [], where: 'utama' }];
    if (ac) MG.ACADEMY_LEVELS.forEach(function (level) {
      groups.push({ list: ac[level], where: level });
    });
    var gains = [];
    groups.forEach(function (g) {
      g.list.forEach(function (p) {
        if (p.loanOutClubId) return; // latihan di klub peminjam
        var t = defaultTraining(p);
        var inten = MG.TRAINING_INTENSITIES[t.intensity];
        var delta = { season: state.season, md: state.matchdayIndex || 0,
          focus: t.focus, intensity: t.intensity, progressDelta: 0,
          fitnessDelta: 0, attrGains: {}, attrLosses: {},
          ratingDelta: 0, injured: false };
        p.lastTrainingDelta = delta;
        if (p.injury > 0) {
          if (g.where !== 'utama') p.injury = Math.max(0, p.injury - 1);
          t.progress = Math.max(0, t.progress - 4);
          delta.progressDelta = -4; delta.injured = true;
          return;
        }
        var ageBase = p.age <= 19 ? 8 : p.age <= 23 ? 6.5 : p.age <= 27 ? 4 : p.age <= 31 ? 2.2 : 1.2;
        var staffMult = clamp(0.55 + fx.devMult * 0.45 +
          (state.facilities ? state.facilities.training : 2) * 0.05, 0.7, 1.55);
        if (p.pos === 'GK') staffMult *= clamp(fx.gkDevMult / Math.max(fx.devMult, 0.1), 0.8, 1.3);
        var mentor = (p.age <= 23) ? validMentor(state, p) : null;
        var mentorMult = mentor ? (mentor.morale >= 55 ? 1.18 : 0.92) : 1;
        var minutes = g.where === 'utama' ? (p.minutes || 0)
          : ((p.youthStats && p.youthStats.minutes) || 0);
        var minutesMult = minutes > 600 ? 1.15 : minutes > 200 ? 1.05 : 0.92;
        var teamFocus = MG.trainingFocusOf ? MG.trainingFocusOf(state)
          : state.trainingFocus;
        var teamFocusMult = teamFocus === 'pemuda' && p.age <= 21 ? 1.25
          : teamFocus === 'fisik' && t.focus === 'fisik' ? 1.15
          : teamFocus === 'taktik' ? 0.94 : 1;
        var sponsorMult = g.where !== 'utama' && MG.academySponsorActive(state) ? 1.06 : 1;
        var progressGain = ageBase * inten.mult * staffMult * mentorMult *
          minutesMult * teamFocusMult * sponsorMult * rng.range(0.85, 1.15);
        t.progress += progressGain;
        delta.progressDelta = Math.round(progressGain * 10) / 10;
        var fitnessBefore = p.fitness == null ? 90 : p.fitness;
        p.fitness = clamp(fitnessBefore + inten.fitness, 5, 100);
        delta.fitnessDelta = p.fitness - fitnessBefore;
        // Risiko cedera latihan, terutama intensitas berat.
        var injuryChance = 0.004 * inten.injury * fx.injuryRisk *
          (p.age >= 31 ? 1.6 : 1) * (p.fitness < 55 ? 1.8 : 1);
        if (rng.chance(injuryChance)) {
          delta.injured = true;
          p.injury = rng.int(1, 3);
          p.injuryHistory = (p.injuryHistory || 0) + 1;
          if (MG.addNews) MG.addNews(state, {
            cat: g.where === 'utama' ? 'klub' : 'akademi', kind: 'warn',
            title: p.name + ' cedera saat latihan',
            body: p.name + ' cedera dalam sesi latihan intensitas ' + inten.label.toLowerCase() +
              ', perkiraan pulih ' + p.injury + ' pekan.'
          });
          return;
        }
        while (t.progress >= 100) {
          t.progress -= 100;
          var attrs = focusAttrs(p).filter(function (k) {
            return p.attributes && p.attributes[k] != null && p.attributes[k] < 95;
          });
          if (!attrs.length) break;
          // Atribut terlemah di fokus dipilih lebih sering: latihan
          // menambal kelemahan, bukan menumpuk yang sudah elite.
          attrs.sort(function (a, b) { return p.attributes[a] - p.attributes[b]; });
          var key = rng.chance(0.65) ? attrs[0] : rng.pick(attrs);
          p.attributes[key] = clamp(p.attributes[key] + 1, 1, 95);
          delta.attrGains[key] = (delta.attrGains[key] || 0) + 1;
          t.gains = (t.gains || 0) + 1;
          t.lastGain = MG.attrLabel(key) + ' naik ke ' + p.attributes[key];
          t.lastGainSeason = state.season;
          var ratingUp = false;
          if (p.rating < p.potential && rng.chance(p.age <= 23 ? 0.27 : 0.2)) {
            p.rating++;
            delta.ratingDelta++;
            p.value = MG.valueFor ? MG.valueFor(p) : p.value;
            if (MG.valueScaleFor) p.value = Math.round(p.value *
              MG.valueScaleFor(state.financeScale || 1) / 50e6) * 50e6;
            ratingUp = true;
          }
          gains.push({ player: p, where: g.where, attr: key, ratingUp: ratingUp });
          if (mentor) p.morale = clamp((p.morale || 65) + 1, 5, 99);
          var acRef = state.academy || {};
          if (acRef.gainNewsSeason == null) acRef.gainNewsSeason = 0;
          if ((g.where !== 'utama' || p.age <= 21) && MG.addNews &&
              (ratingUp || t.gains % 3 === 0) && acRef.gainNewsSeason < 12) {
            acRef.gainNewsSeason++;
            MG.addNews(state, {
              cat: 'akademi', kind: 'good',
              title: p.name + ' berkembang: ' + t.lastGain,
              body: 'Latihan fokus ' + MG.TRAINING_FOCUSES[t.focus].label + ' membuahkan hasil: ' +
                MG.attrLabel(key) + ' ' + p.name + ' naik ke ' + p.attributes[key] +
                (ratingUp ? ', rating keseluruhan naik jadi ' + p.rating : '') +
                (mentor ? '. Bimbingan mentor ' + mentor.name + ' terasa.' : '.'),
              action: { screen: 'akademi', label: 'Lihat Akademi' }
            });
          }
        }
        if (p.potentialKnown != null && p.potentialKnown < 100)
          p.potentialKnown = Math.min(100, p.potentialKnown + 2);
      });
    });
    return gains;
  };

  // ---- Kompetisi muda ---------------------------------------------------------
  function youthTeamStrength(state, clubId, level) {
    var club = MG.clubData(clubId);
    var base = club ? club.strength : 70;
    if (clubId === state.userClubId) {
      var ac = MG.ensureAcademy(state);
      var list = (ac ? ac[level] : []).filter(function (p) { return !p.loanOutClubId && p.injury <= 0; })
        .sort(function (a, b) { return b.rating - a.rating; }).slice(0, 11);
      if (list.length) {
        var avg = list.reduce(function (s, p) { return s + p.rating; }, 0) / list.length;
        var fx = academyFx(state);
        return avg + (fx.academyStaff - 60) * 0.04 +
          ((state.facilities ? state.facilities.academy : 2) - 2) * 0.7;
      }
    }
    return base - (level === 'u19' ? 15 : 9) +
      ((hashSeed(clubId + level) % 41) - 20) / 10;
  }
  MG.youthTable = function (state, level) {
    var ac = MG.ensureAcademy(state);
    if (!ac || !MG.computeTable) return [];
    return MG.computeTable(state.leagueIds, ac.competitions[level].results);
  };
  function youthMatchStats(state, rng, level, userGoals, oppGoals) {
    var ac = MG.ensureAcademy(state);
    var list = ac[level].filter(function (p) { return !p.loanOutClubId && p.injury <= 0; })
      .sort(function (a, b) { return b.rating - a.rating; });
    var starters = list.slice(0, 11), subs = list.slice(11, 14);
    starters.concat(subs).forEach(function (p, i) {
      var mins = i < 11 ? 90 : 30;
      p.youthStats.apps++; p.youthStats.minutes += mins;
      var base = 6.2 + (userGoals - oppGoals) * 0.25 + rng.range(-0.7, 0.9);
      p.youthStats.ratingSum += clamp(base, 4, 10);
      p.fitness = clamp((p.fitness == null ? 90 : p.fitness) - rng.range(4, 9), 5, 100);
      p.morale = clamp((p.morale || 65) + (userGoals > oppGoals ? 2 : userGoals === oppGoals ? 0 : -1), 5, 99);
    });
    var scorers = [];
    // V2.9.2: bobot gol akademi sama realistisnya dengan engine utama
    // (FW >> MF >> DF > GK~0, gol berulang DF/GK makin langka).
    var pool = starters.concat(subs);
    for (var i = 0; i < userGoals && pool.length; i++) {
      var weighted = pool.map(function (p) {
        var already = scorers.filter(function (x) { return x.id === p.id; }).length;
        return { p: p, w: MG.scorerWeight ? MG.scorerWeight(p.pos, p, 'open', already) : 1 };
      });
      var totalW = weighted.reduce(function (sum, x) { return sum + x.w; }, 0);
      var roll = rng.next() * totalW, scorer = weighted[weighted.length - 1].p;
      for (var wi = 0; wi < weighted.length; wi++) {
        roll -= weighted[wi].w;
        if (roll <= 0) { scorer = weighted[wi].p; break; }
      }
      scorer.youthStats.goals++;
      scorers.push(scorer);
      var assistPool = list.filter(function (p) { return p.id !== scorer.id && p.pos !== 'GK'; });
      if (assistPool.length && rng.chance(0.7)) rng.pick(assistPool).youthStats.assists++;
    }
    return scorers;
  }
  // Satu ronde kompetisi U19 + U23. Deterministik dari RNG karier.
  MG.academyWeeklyTick = function (state, rng) {
    var ac = MG.ensureAcademy(state);
    if (!ac || !state.leagueIds || state.leagueIds.length < 2) return;
    // Kebugaran akademi pulih mingguan; mentor yang pergi dibersihkan.
    MG.ACADEMY_LEVELS.forEach(function (level) {
      ac[level].forEach(function (p) {
        if (p.injury <= 0) p.fitness = clamp((p.fitness == null ? 90 : p.fitness) + 10, 5, 100);
        if (p.mentorId) validMentor(state, p);
      });
    });
    if (state.seasonOver) return;
    var rounds = MG.roundRobin ? MG.roundRobin(state.leagueIds) : [];
    if (!rounds.length) return;
    MG.ACADEMY_LEVELS.forEach(function (level) {
      var comp = ac.competitions[level];
      var round = rounds[comp.round % rounds.length];
      var userResult = null;
      round.forEach(function (pair) {
        var homeId = pair[0], awayId = pair[1];
        var hs = youthTeamStrength(state, homeId, level);
        var as = youthTeamStrength(state, awayId, level);
        var hg = rng.poisson(clamp(1.35 + (hs - as) * 0.09 + 0.18, 0.25, 3.6));
        var ag = rng.poisson(clamp(1.2 + (as - hs) * 0.09, 0.2, 3.4));
        comp.results.push({
          homeId: homeId, awayId: awayId, homeGoals: hg, awayGoals: ag,
          type: 'akademi-' + level, round: comp.round + 1, md: state.matchdayIndex
        });
        if (homeId === state.userClubId || awayId === state.userClubId) {
          var userHome = homeId === state.userClubId;
          userResult = {
            oppId: userHome ? awayId : homeId,
            gf: userHome ? hg : ag, ga: userHome ? ag : hg
          };
        }
      });
      comp.round++;
      if (comp.results.length > 400) comp.results = comp.results.slice(-400);
      if (userResult) {
        var scorers = youthMatchStats(state, rng, level, userResult.gf, userResult.ga);
        var won = userResult.gf > userResult.ga, drew = userResult.gf === userResult.ga;
        // Berita hanya hasil penting: menang besar, kalah besar, atau
        // pemain menonjol (2+ gol), agar inbox tidak banjir tiap pekan.
        var star = scorers.filter(function (p) {
          return scorers.filter(function (x) { return x.id === p.id; }).length >= 3;
        })[0];
        if (ac.matchNewsSeason == null) ac.matchNewsSeason = 0;
        if (((won && userResult.gf - userResult.ga >= 4) ||
            (!won && !drew && userResult.ga - userResult.gf >= 4) || star) &&
            ac.matchNewsSeason < 8) {
          ac.matchNewsSeason++;
          if (MG.addNews) MG.addNews(state, {
            cat: 'akademi', kind: won ? 'good' : 'warn',
            title: 'Akademi ' + MG.ACADEMY_LABEL[level] + ' ' +
              (won ? 'menang' : drew ? 'imbang' : 'kalah') + ' ' +
              userResult.gf + '-' + userResult.ga + ' vs ' + MG.clubData(userResult.oppId).name,
            body: 'Tim akademi ' + MG.ACADEMY_LABEL[level] + ' bermain ' +
              userResult.gf + '-' + userResult.ga + ' melawan ' +
              MG.clubData(userResult.oppId).name + ' ' + MG.ACADEMY_LABEL[level] + '.' +
              (star ? ' ' + star.name + ' menonjol dengan ' +
                scorers.filter(function (x) { return x.id === star.id; }).length + ' gol.' : ''),
            action: { screen: 'akademi', label: 'Lihat Akademi' }
          });
        }
      }
    });
  };

  // Intake tahunan: 4-7 pemain 15-18 th ke U19, kualitas mengikuti
  // fasilitas + Direktur Akademi + sponsor akademi.
  MG.academyIntake = function (state, rng, countOpt) {
    var ac = MG.ensureAcademy(state);
    var fx = academyFx(state);
    var count = countOpt || (ac.u19.length >= 24 ? 2 : clamp(4 + Math.round((fx.academyStaff - 55) / 18) +
      ((state.facilities ? state.facilities.academy : 2) >= 4 ? 1 : 0) +
      (MG.academySponsorActive(state) ? 1 : 0), 3, 8));
    var names = [];
    for (var i = 0; i < count; i++) {
      var y = makeYouth(state, rng, { age: rng.int(15, 18) });
      ac.u19.push(y);
      names.push(y.name + ' (' + y.pos + ', ' + y.age + ' th, rating ' + y.rating + ')');
    }
    ac.intakeSeason = state.season;
    ac.lastIntake = names;
    ac.intakeSeen = false;
    if (MG.addNews) MG.addNews(state, {
      cat: 'akademi', kind: 'good', importance: 'penting',
      title: 'Intake akademi: ' + count + ' prospek baru masuk U19',
      body: 'Akademi menerima ' + count + ' pemain baru usia 15-18 tahun: ' +
        names.join(', ') + '. Potensial mereka terungkap bertahap seiring latihan.' +
        (MG.academySponsorActive(state)
          ? ' Sponsor akademi ikut menaikkan kualitas intake musim ini.' : ''),
      action: { screen: 'akademi', label: 'Lihat Akademi' }
    });
    return names;
  };

  // Transisi musim akademi, dipanggil nextSeason SETELAH pemain tim
  // utama menua. Urutan: pinjaman keluar kembali, akademi menua,
  // kontrak habis, lulus U19->U23, U23 lewat umur -> tim utama bila
  // layak / bebas bila tidak, intake baru, kompetisi direset.
  MG.academyNextSeason = function (state, rng) {
    var ac = MG.ensureAcademy(state);
    if (!ac) return;
    var graduated = [], released = [], returned = [];
    MG.ACADEMY_LEVELS.forEach(function (level) {
      ac[level].forEach(function (p) {
        if (p.loanOutClubId) {
          returned.push(p.name + ' (dari ' + MG.clubData(p.loanOutClubId).name + ')');
          p.loanOutClubId = null; p.loanOutSeason = null;
          // Menit pinjaman: perkembangan nyata selama di luar.
          if (p.rating < p.potential && rng.chance(0.6)) p.rating++;
          p.youthStats.apps += rng.int(10, 24);
          p.youthStats.minutes += rng.int(700, 1800);
        }
        p.age++; p.contract--;
        p.youthStats = { apps: 0, goals: 0, assists: 0, minutes: 0, ratingSum: 0 };
        p.injury = 0; p.fitness = rng.int(85, 100);
        p.morale = clamp((p.morale || 65) + 4, 40, 90);
        if (p.training) p.training.progress = Math.min(p.training.progress || 0, 60);
      });
    });
    function contractExpired(p) { return p.contract <= 0; }
    // U19: yang lewat 19 naik U23; kontrak habis dilepas dengan berita.
    var newU23 = [];
    ac.u19 = ac.u19.filter(function (p) {
      if (contractExpired(p)) { released.push(p); return false; }
      if (p.age > 19) { p.academyLevel = 'u23'; newU23.push(p); return false; }
      return true;
    });
    ac.u23 = ac.u23.concat(newU23);
    // U23: lewat 23 lulus. Layak (rating dekat median tim utama atau
    // potensial tinggi) otomatis ditawari naik; sisanya bebas transfer.
    ac.u23 = ac.u23.filter(function (p) {
      if (contractExpired(p)) { released.push(p); return false; }
      if (p.age > 23) {
        if (MG.academyReady(state, p) || p.rating >= 68) {
          p.academyLevel = null; p.youth = false; p.contract = Math.max(p.contract, 2);
          var wageScale = MG.wageScaleFor ? MG.wageScaleFor(state.financeScale || 1) : 1;
          p.wage = Math.max(p.wage || 0, Math.round((MG.wageFor ? MG.wageFor(p.rating, p.age) : p.wage) * wageScale * 0.8));
          state.clubs[state.userClubId].squad.push(p);
          graduated.push(p);
        } else released.push(p);
        return false;
      }
      return true;
    });
    released.forEach(function (p) {
      p.academyLevel = null; p.mentorId = null; p.listed = false;
      state.freeAgents = state.freeAgents || [];
      state.freeAgents.push(p);
    });
    if (returned.length && MG.addNews) MG.addNews(state, {
      cat: 'akademi', kind: 'info',
      title: 'Pemain pinjaman akademi kembali',
      body: 'Kembali dari pinjaman: ' + returned.join(', ') + '.'
    });
    if (graduated.length && MG.addNews) MG.addNews(state, {
      cat: 'akademi', kind: 'good', importance: 'penting',
      title: graduated.length + ' lulusan akademi naik ke tim utama',
      body: 'Lulus U23 dan resmi masuk tim utama: ' + graduated.map(function (p) {
        return p.name + ' (' + p.pos + ', rating ' + p.rating + ')';
      }).join(', ') + '.',
      action: { screen: 'skuat', label: 'Lihat Skuat' }
    });
    if (released.length && MG.addNews) MG.addNews(state, {
      cat: 'akademi', kind: 'warn',
      title: released.length + ' pemain akademi dilepas',
      body: 'Tidak dipertahankan akademi musim ini: ' + released.map(function (p) {
        return p.name + ' (' + p.pos + ', ' + p.age + ' th)';
      }).join(', ') + '. Mereka berstatus bebas transfer.'
    });
    // Mentor yang sudah tidak di tim utama dibersihkan.
    ac.u19.concat(ac.u23).forEach(function (p) { if (p.mentorId) validMentor(state, p); });
    ac.competitions = { u19: emptyCompetition(), u23: emptyCompetition() };
    ac.gainNewsSeason = 0; ac.matchNewsSeason = 0;
    MG.academyIntake(state, rng);
    return { graduated: graduated, released: released, returned: returned };
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = MG;
})(typeof window !== 'undefined' ? window : globalThis);
