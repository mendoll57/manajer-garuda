// transfer.js — V2.5.1 Transfer lanjutan.
// Counter-offer dua arah, klausul sell-on/buy-back/cicilan/bonus,
// agen & loyalitas, deadline day, dan transfer AI dengan anggaran nyata.
// Semua uang berpindah antar klub (saldo user / anggaran AI), tidak
// diciptakan dari udara. UI ada di js/ui.js (halaman Cari Pemain).
(function (root) {
  'use strict';
  var MG = root.MG = root.MG || {};
  var clamp = MG.clamp || function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  function round50(n) { return Math.round((Number(n) || 0) / 50e6) * 50e6; }
  function money(n) { return Math.max(0, Math.round(Number(n) || 0)); }
  function clubName(id) {
    if (id === 'free') return 'Bebas Transfer';
    var c = MG.clubData ? MG.clubData(id) : null;
    return c ? c.name : id;
  }
  function clubStrength(id) {
    var c = MG.clubData ? MG.clubData(id) : null;
    return c ? c.strength : 65;
  }
  function hashStr(s) {
    var h = 2166136261;
    s = String(s || '');
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return Math.abs(h);
  }

  // ---- Agen & loyalitas ----------------------------------------------------
  // V2.9.3: nama agen mengikuti negara/liga pemain (laporan user: pemain
  // Premier League/UCL agennya nama orang Indonesia). Pemain di klub
  // luar Indonesia beragen nama Eropa/internasional sesuai region liga;
  // pemain Indonesia boleh beragen Indonesia di mana pun; di liga
  // Indonesia pemain asing beragen internasional, pemain lokal mayoritas
  // agen Indonesia. Save lama: agen bernama Indonesia pada pemain
  // non-Indonesia di klub luar negeri diganti nama deterministik sesuai
  // konteks — gaya/loyalitas/fee TIDAK berubah.
  var AGENT_POOLS = {
    id: {
      first: ['Raka', 'Dimas', 'Sinta', 'Bimo', 'Ayu', 'Fajar', 'Nadia', 'Rizky',
        'Putri', 'Andi', 'Maya', 'Galang', 'Intan', 'Yoga', 'Dewi', 'Arief'],
      last: ['Pratama', 'Saputra', 'Wijaya', 'Nugraha', 'Hartono', 'Salim',
        'Gunawan', 'Halim', 'Prakoso', 'Ramadhan', 'Firdaus', 'Mahesa']
    },
    europe: {
      first: ['Jorge', 'Mino', 'Jonathan', 'Pini', 'Federico', 'Alessandro',
        'Volker', 'Thomas', 'Stellar', 'Frank', 'Rafael', 'Hasan', 'Emeka',
        'Lukas', 'Mateusz', 'Carlos', 'Giovanni', 'Pierre', 'Hans', 'Marco'],
      last: ['Mendes', 'Raiola', 'Barnett', 'Zahavi', 'Pastorello', 'Lucci',
        'Struth', 'Kroes', 'Trimboli', 'Khalil', 'Pimenta', 'Cetinkaya',
        'Obasi', 'Novak', 'Kowalski', 'Garcia', 'Rossi', 'Dubois', 'Weber', 'Silva']
    },
    latam: {
      first: ['Fernando', 'Alejandro', 'Carlos', 'Ricardo', 'Pablo', 'Diego',
        'Marcelo', 'Andres', 'Gustavo', 'Rodrigo', 'Felipe', 'Hernan'],
      last: ['Felicevich', 'Mazzoni', 'Leite', 'Ferreira', 'Sabbag', 'Casal',
        'Simonetti', 'Figger', 'Arribas', 'Pitombeira', 'Teixeira', 'Reguera']
    },
    northam: {
      first: ['Mike', 'Chris', 'David', 'Ryan', 'Jason', 'Brian', 'Kevin',
        'Scott', 'Mark', 'Tom', 'Alex', 'Jordan'],
      last: ['Senzer', 'Wasserman', 'Mondello', 'Nilon', 'Petrone', 'Kanter',
        'Moorhouse', 'Segal', 'Bloom', 'Canal', 'Fischer', 'Roth']
    },
    asia: {
      first: ['Kenji', 'Hiroshi', 'Min-jun', 'Tae-yang', 'Khalid', 'Omar',
        'Yusuf', 'Daichi', 'Seung-ho', 'Faisal', 'Rashid', 'Takeshi'],
      last: ['Tanaka', 'Nakamura', 'Kim', 'Park', 'Al-Otaibi', 'Al-Harbi',
        'Al-Rashid', 'Sato', 'Lee', 'Al-Ghamdi', 'Haddad', 'Mori']
    },
    asean: {
      first: ['Ahmad', 'Faiz', 'Thanawat', 'Arif', 'Kittipong', 'Haziq',
        'Nguyen', 'Tran', 'Supachai', 'Danial', 'Chaiwat', 'Irfan'],
      last: ['Fikri', 'Hakimi', 'Srisai', 'Azmi', 'Wongsa', 'Roslan',
        'Van Hai', 'Quang', 'Jaidee', 'Nasir', 'Phan', 'Halim']
    }
  };
  var AGENT_REGION_BY_COUNTRY = {
    EN: 'europe', ES: 'europe', IT: 'europe', DE: 'europe', FR: 'europe',
    NL: 'europe', PT: 'europe', BE: 'europe',
    BR: 'latam', AR: 'latam', UY: 'latam', CL: 'latam', CO: 'latam',
    US: 'northam', JP: 'asia', KR: 'asia', SA: 'asia', AU: 'asia',
    MY: 'asean', TH: 'asean', VN: 'asean', SG: 'asean', PH: 'asean'
  };
  function agentPoolFor(p, clubId) {
    var cd = clubId && clubId !== 'free' && MG.clubData ? MG.clubData(clubId) : null;
    var country = cd ? cd.country : null;
    var h = hashStr('pool|' + (p.id || '') + '|' + (p.name || ''));
    if (country === 'ID') {
      if (p.nat === 'IDN' || !p.nat) return h % 4 === 0 ? 'europe' : 'id';
      return h % 3 === 0 ? 'latam' : 'europe';
    }
    if (country) {
      if (p.nat === 'IDN' && h % 3 === 0) return 'id';
      var region = AGENT_REGION_BY_COUNTRY[country] || 'europe';
      // Liga besar Eropa/AS: sebagian agen global Eropa juga wajar.
      if ((region === 'northam' || region === 'asia') && h % 3 === 0) return 'europe';
      return region;
    }
    // Bebas transfer / tanpa konteks klub: ikut kewarganegaraan pemain.
    if (p.nat === 'IDN' || !p.nat) return 'id';
    return 'europe';
  }
  function agentNameFor(p, poolKey) {
    var pool = AGENT_POOLS[poolKey] || AGENT_POOLS.europe;
    var h = hashStr((p.id || '') + '|' + (p.name || '') + '|' + poolKey);
    return pool.first[h % pool.first.length] + ' ' +
      pool.last[Math.floor(h / 7) % pool.last.length];
  }
  function isIndonesianAgentName(name) {
    var parts = String(name || '').split(' ');
    return AGENT_POOLS.id.first.indexOf(parts[0]) >= 0 &&
      AGENT_POOLS.id.last.indexOf(parts[parts.length - 1]) >= 0;
  }
  MG.AGENT_STYLES = {
    kooperatif: { label: 'Kooperatif', feeRate: 0.03, wagePush: 0.03 },
    keras: { label: 'Keras', feeRate: 0.05, wagePush: 0.10 },
    serakah: { label: 'Serakah', feeRate: 0.08, wagePush: 0.18 }
  };
  // Cache konteks agen per objek pemain: ensureTransferState memanggil
  // ini untuk semua pemain sangat sering (tiap budget AI/render), jadi
  // pemain yang sudah dicek di klub yang sama dilewati. Objek baru
  // hasil load save otomatis dicek ulang sekali.
  var agentCtxCache = typeof WeakMap !== 'undefined' ? new WeakMap() : null;
  MG.ensurePlayerAgent = function (p, clubId) {
    if (!p) return p;
    if (agentCtxCache && clubId && p.agent && p.loyalty != null &&
        agentCtxCache.get(p) === clubId) return p;
    if (!p.agent || !MG.AGENT_STYLES[p.agent.style]) {
      var h = hashStr((p.id || '') + '|' + (p.name || ''));
      var styles = ['kooperatif', 'keras', 'serakah'];
      var poolKey = agentPoolFor(p, clubId);
      p.agent = {
        name: agentNameFor(p, poolKey),
        style: styles[h % 3],
        pool: poolKey
      };
    } else if (clubId && clubId !== 'free') {
      // Save lama / pindah konteks: nama agen Indonesia pada pemain
      // non-Indonesia di klub luar negeri diganti sesuai region liga.
      // Gaya (fee/loyalitas) dipertahankan persis.
      var cd = MG.clubData ? MG.clubData(clubId) : null;
      if (cd && p.nat && p.nat !== 'IDN' &&
          isIndonesianAgentName(p.agent.name)) {
        var poolKey2 = agentPoolFor(p, clubId);
        if (poolKey2 !== 'id') {
          p.agent.name = agentNameFor(p, poolKey2);
          p.agent.pool = poolKey2;
        }
      }
    }
    if (p.loyalty == null) {
      var loy = 48 + (hashStr('loy|' + (p.id || p.name)) % 25);
      if (p.homegrown) loy += 18;
      if (p.personality === 'loyal') loy += 22;
      if (p.personality === 'ambisius') loy -= 16;
      if (p.personality === 'kompetitif') loy -= 6;
      if ((p.morale || 60) >= 75) loy += 6;
      if ((p.morale || 60) < 45) loy -= 10;
      p.loyalty = clamp(Math.round(loy), 5, 98);
    }
    if (p.unhappy == null) p.unhappy = false;
    if (p.transferRequest == null) p.transferRequest = false;
    if (agentCtxCache && clubId) agentCtxCache.set(p, clubId);
    return p;
  };
  MG.agentFeeRate = function (p) {
    MG.ensurePlayerAgent(p);
    return MG.AGENT_STYLES[p.agent.style].feeRate;
  };
  // Fee agen dibayar klub pembeli: % fee transfer, atau setara gaji
  // beberapa bulan untuk bebas transfer. Agen serakah paling mahal.
  MG.agentFeeFor = function (p, fee, wageOffer) {
    var rate = MG.agentFeeRate(p);
    var base = fee > 0 ? fee : Math.max(p.value || 0, (wageOffer || p.wage || 0) * 12);
    return Math.round(base * rate / 1e6) * 1e6;
  };
  // Tuntutan gaji pemain+agen untuk pindah/perpanjang.
  MG.wageDemandFor = function (state, p, destClubId) {
    MG.ensurePlayerAgent(p);
    var style = MG.AGENT_STYLES[p.agent.style];
    var destBoost = destClubId && destClubId !== 'free'
      ? clamp((clubStrength(destClubId) - 72) * 0.006, -0.06, 0.10) : 0;
    var loyaltyCut = p.unhappy || p.transferRequest ? -0.08
      : p.loyalty >= 80 ? 0.10 : p.loyalty >= 65 ? 0.04 : 0;
    var mult = 1.05 + style.wagePush + loyaltyCut - destBoost;
    // V2.9.5 tuntutan gaji dinamis: menit + statistik musim berjalan.
    // Jarang main = tuntutan turun (lebih mau pindah/gaji lebih kecil),
    // inti produktif = tuntutan naik.
    var tm = 0;
    if (state && state.clubs) {
      Object.keys(state.clubs).forEach(function (cid) {
        var sq = state.clubs[cid].squad || [];
        if (sq.some(function (x) { return x.id === p.id; }))
          tm = MG.teamMatchesPlayed ? MG.teamMatchesPlayed(sq) : 0;
      });
    }
    if (MG.wagePerformanceFactor)
      mult = clamp(mult + (MG.wagePerformanceFactor(p, tm) - 1), 0.82, 1.5);
    return Math.max(1e6, Math.round((p.wage || 1e6) * mult / 1e6) * 1e6);
  };

  // ---- State transfer -------------------------------------------------------
  function aiBudgetFor(state, clubId) {
    var c = MG.clubData ? MG.clubData(clubId) : null;
    if (!c) return 0;
    var scale = c.financeScale || state.financeScale || 1;
    var valueScale = MG.valueScaleFor ? MG.valueScaleFor(scale) : Math.pow(scale, 0.35);
    // V2.9.3: harga bintang elite naik ke tier triliunan, anggaran AI
    // klub kaya ikut diskalakan (skala <=4 tidak berubah, jadi liga
    // kecil/Indonesia sama persis). Premier League +-Rp1,4 triliun,
    // La Liga +-Rp0,69 triliun, Saudi +-Rp0,24 triliun per musim.
    var eliteBoost = 1 + Math.max(0, scale - 4) * 0.55;
    return Math.round((4 + (c.fan || 5) * 1.6 + Math.max(0, c.strength - 62) * 0.55) *
      1e9 * valueScale * eliteBoost / 50e6) * 50e6;
  }
  MG.aiTransferBudget = function (state, clubId) {
    MG.ensureTransferState(state);
    if (clubId === state.userClubId) return state.balance;
    if (state.transferMarket.aiBudgets[clubId] == null)
      state.transferMarket.aiBudgets[clubId] = aiBudgetFor(state, clubId);
    return state.transferMarket.aiBudgets[clubId];
  };
  function adjustClubMoney(state, clubId, amount, financeLabel) {
    if (!clubId || clubId === 'free' || !amount) return;
    if (clubId === state.userClubId) {
      state.balance += amount;
      if (financeLabel && MG.logFinance) MG.logFinance(state, financeLabel, amount);
    } else {
      MG.ensureTransferState(state);
      if (state.transferMarket.aiBudgets[clubId] == null)
        state.transferMarket.aiBudgets[clubId] = aiBudgetFor(state, clubId);
      state.transferMarket.aiBudgets[clubId] += amount;
    }
  }
  MG.ensureTransferState = function (state) {
    if (!state) return null;
    if (!state.transferMarket || typeof state.transferMarket !== 'object') {
      state.transferMarket = {};
    }
    var tm = state.transferMarket;
    if (!Array.isArray(tm.negotiations)) tm.negotiations = [];
    if (!Array.isArray(tm.clauses)) tm.clauses = [];
    if (!Array.isArray(tm.obligations)) tm.obligations = [];
    if (!Array.isArray(tm.bonuses)) tm.bonuses = [];
    if (!tm.aiBudgets || typeof tm.aiBudgets !== 'object') tm.aiBudgets = {};
    if (!tm.deadlineSummaries || typeof tm.deadlineSummaries !== 'object') tm.deadlineSummaries = {};
    tm.version = 1;
    // Agen/loyalitas untuk semua pemain terinstansiasi + bebas + akademi.
    Object.keys(state.clubs || {}).forEach(function (cid) {
      ((state.clubs[cid] || {}).squad || []).forEach(function (p) { MG.ensurePlayerAgent(p, cid); });
    });
    (state.freeAgents || []).forEach(function (p) { MG.ensurePlayerAgent(p, 'free'); });
    if (state.academy) {
      ['u19', 'u23'].forEach(function (level) {
        (state.academy[level] || []).forEach(function (p) { MG.ensurePlayerAgent(p, state.userClubId); });
      });
    }
    // V2.9.3 FIX bug negosiasi bertumpuk (laporan user: tawaran masuk
    // menumpuk 3 lapis, yang atas error, hanya yang bawah bisa hilang).
    // Akar masalah: syncPendingOffer mencerminkan thread tawaran teratas
    // ke state.pendingOffer, lalu konversi legacy di bawah menganggap
    // cermin itu tawaran lama dan membuat thread duplikat baru SETIAP
    // ensureTransferState dipanggil (tiap render/klik). Tumpukan
    // beranak terus; klik menolak duplikatnya, aslinya tetap ada plus
    // duplikat baru. Sekarang: pendingOffer yang sudah menunjuk thread
    // existing (negotiationId) atau sama pemain+penawar dengan thread
    // aktif TIDAK dikonversi lagi. Duplikat legacy yang sudah terlanjur
    // menumpuk di save lama dibersihkan sekali di sini.
    var activeInKey = {};
    tm.negotiations.forEach(function (n) {
      if (n.direction === 'in' && !n.legacyPending &&
          ['awaiting-user', 'counter'].indexOf(n.status) >= 0)
        activeInKey[n.playerId + '|' + n.toClubId] = true;
    });
    tm.negotiations = tm.negotiations.filter(function (n) {
      return !(n.legacyPending &&
        ['awaiting-user', 'counter'].indexOf(n.status) >= 0 &&
        activeInKey[n.playerId + '|' + n.toClubId]);
    });
    // Tawaran masuk format lama (pendingOffer) -> thread negosiasi,
    // hanya bila benar-benar belum ada thread-nya (save sangat lama).
    var po0 = state.pendingOffer;
    var poHasThread = !!po0 && tm.negotiations.some(function (n) {
      return (po0.negotiationId && n.id === po0.negotiationId) ||
        (n.direction === 'in' && n.playerId === po0.playerId &&
          n.toClubId === po0.buyerId &&
          ['awaiting-user', 'counter', 'fee-agreed'].indexOf(n.status) >= 0);
    });
    if (state.pendingOffer && !poHasThread && !tm.negotiations.some(function (n) {
      return n.legacyPending && n.status === 'awaiting-user';
    })) {
      var po = state.pendingOffer;
      tm.negotiations.unshift({
        id: 'neg-legacy-' + (po.playerId || 'x') + '-' + state.season,
        direction: 'in', legacyPending: true,
        playerId: po.playerId, playerName: po.playerName,
        fromClubId: state.userClubId, toClubId: po.buyerId,
        status: 'awaiting-user', round: 1, maxRounds: 3,
        offer: normalizeOffer({ fee: po.fee }),
        counterFee: null, askingFee: po.fee,
        history: [{ by: po.buyerId, label: clubName(po.buyerId) + ' menawar', fee: po.fee,
          season: state.season, md: state.matchdayIndex || 0 }],
        createdSeason: state.season, createdMd: state.matchdayIndex || 0,
        reason: 'Tawaran masuk dari ' + clubName(po.buyerId) + '.'
      });
    }
    syncPendingOffer(state);
    return tm;
  };
  function syncPendingOffer(state) {
    var tm = state.transferMarket;
    if (!tm) return;
    var incoming = tm.negotiations.find(function (n) {
      return n.direction === 'in' && (n.status === 'awaiting-user' || n.status === 'counter');
    });
    state.pendingOffer = incoming ? {
      playerId: incoming.playerId, playerName: incoming.playerName,
      buyerId: incoming.toClubId, buyerName: clubName(incoming.toClubId),
      fee: incoming.counterFee != null && incoming.status === 'counter'
        ? incoming.counterFee : incoming.offer.fee,
      negotiationId: incoming.id
    } : null;
  }
  MG.activeNegotiations = function (state) {
    MG.ensureTransferState(state);
    return state.transferMarket.negotiations.filter(function (n) {
      return ['awaiting-user', 'counter', 'fee-agreed'].indexOf(n.status) >= 0;
    });
  };
  MG.activeClauses = function (state) {
    MG.ensureTransferState(state);
    return state.transferMarket.clauses.filter(function (c) { return c.status === 'active'; });
  };
  MG.transferObligations = function (state, onlyUser) {
    MG.ensureTransferState(state);
    return state.transferMarket.obligations.filter(function (o) {
      return o.status === 'pending' &&
        (!onlyUser || o.payerClubId === state.userClubId || o.payeeClubId === state.userClubId);
    });
  };

  // ---- Kalender jendela & deadline day -------------------------------------
  MG.TRANSFER_WINDOWS = [
    { key: 'awal', label: 'Jendela Awal Musim', fromMd: 0, toMd: 6 },
    { key: 'paruh', label: 'Jendela Paruh Musim', fromMd: 19, toMd: 24 }
  ];
  MG.transferWindowInfo = function (state) {
    var md = state.matchdayIndex || 0;
    var current = null, next = null;
    MG.TRANSFER_WINDOWS.forEach(function (w) {
      if (md >= w.fromMd && md <= w.toMd) current = w;
      if (!next && md < w.fromMd) next = w;
    });
    if (current) {
      var left = current.toMd - md; // 0 = deadline day (pekan terakhir)
      return {
        open: true, key: current.key, label: current.label,
        fromMd: current.fromMd, toMd: current.toMd, matchday: md,
        weeksLeft: left, isDeadlineDay: left === 0, nearDeadline: left <= 2,
        text: left === 0
          ? 'DEADLINE DAY — ' + current.label + ' tutup setelah pekan ini (' + MG.pekanLabel(current.toMd) + ').'
          : current.label + ' TERBUKA sampai ' + MG.pekanLabel(current.toMd) +
            ' (' + left + ' pekan lagi, deadline day di ' + MG.pekanLabel(current.toMd) + ').'
      };
    }
    return {
      open: false, key: null, label: 'Jendela Transfer Tutup',
      fromMd: next ? next.fromMd : null, toMd: next ? next.toMd : null,
      matchday: md, weeksLeft: null, isDeadlineDay: false, nearDeadline: false,
      text: next
        ? 'Jendela transfer TUTUP. Berikutnya: ' + next.label + ' ' +
          MG.pekanLabel(next.fromMd) + '–' + (next.toMd + 1) +
          ' (deadline day ' + MG.pekanLabel(next.toMd) + ').'
        : 'Jendela transfer TUTUP sampai musim berikutnya (awal musim Pekan 1–7).'
    };
  };

  // ---- Penilaian & harga minta ----------------------------------------------
  function normalizeOffer(offer) {
    offer = offer || {};
    return {
      fee: money(offer.fee),
      wage: money(offer.wage),
      years: clamp(Math.round(Number(offer.years) || 3), 1, 5),
      sellOnPct: clamp(Math.round(Number(offer.sellOnPct) || 0), 0, 50),
      buyBackFee: money(offer.buyBackFee),
      buyBackSeasons: clamp(Math.round(Number(offer.buyBackSeasons) || 0), 0, 4),
      installmentPct: clamp(Math.round(Number(offer.installmentPct) || 0), 0, 70),
      bonusApps: clamp(Math.round(Number(offer.bonusApps) || 0), 0, 60),
      bonusGoals: clamp(Math.round(Number(offer.bonusGoals) || 0), 0, 40),
      bonusAmount: money(offer.bonusAmount)
    };
  }
  MG.normalizeTransferOffer = normalizeOffer;
  function findPlayer(state, clubId, playerId) {
    if (clubId === 'free') return (state.freeAgents || []).find(function (p) { return p.id === playerId; }) || null;
    var club = state.clubs && state.clubs[clubId];
    return club ? (club.squad || []).find(function (p) { return p.id === playerId; }) || null : null;
  }
  MG.findTransferPlayer = findPlayer;

  // ---- V3.2 pemain tidak dijual (not-for-sale) ---------------------------
  // Deterministik per musim: 3 rating tertinggi + kapten (flag captain
  // atau leadership tertinggi di antara inti) + pemain jauh di atas
  // rata-rata skuad yang kontraknya aman dan tidak minta pergi.
  // Toggle manual user (setNotForSale) tidak ditimpa recompute musim.
  MG.ensureNotForSale = function (state, clubId) {
    var cid = clubId || (state && state.userClubId);
    var squad = ((state && state.clubs && state.clubs[cid]) || {}).squad || [];
    if (!squad.length) return squad;
    var avg = squad.reduce(function (sum, p) { return sum + p.rating; }, 0) / squad.length;
    var byRating = squad.slice().sort(function (a, b) {
      return b.rating - a.rating || String(a.id).localeCompare(String(b.id));
    });
    var topIds = {};
    byRating.slice(0, 3).forEach(function (p) { topIds[p.id] = 1; });
    var captain = squad.find(function (p) { return p.captain; }) ||
      byRating.slice(0, 11).slice().sort(function (a, b) {
        var la = (a.attributes && a.attributes.leadership) || 0;
        var lb = (b.attributes && b.attributes.leadership) || 0;
        return lb - la || b.rating - a.rating;
      })[0];
    squad.forEach(function (p) {
      if (p.notForSaleManual) return; // keputusan user dihormati
      if (p.notForSaleAutoSeason === state.season &&
          typeof p.notForSale === 'boolean') return;
      var core = !p.listed && !p.transferRequest && !p.unhappy &&
        (p.contract || 0) >= 2 &&
        (topIds[p.id] || (captain && p.id === captain.id) ||
          p.rating >= avg + 9);
      p.notForSale = !!core;
      p.notForSaleAutoSeason = state.season;
      p.notForSaleReason = core
        ? (captain && p.id === captain.id ? 'kapten/pemimpin tim'
          : topIds[p.id] ? 'pemain inti rating tertinggi klub'
          : 'pemain kunci di atas rata-rata skuad') +
          ' — klub tidak membuka negosiasi musim ini'
        : null;
    });
    return squad;
  };
  MG.setNotForSale = function (state, playerId, value, reason) {
    var found = null, ownerId = null;
    Object.keys(state.clubs || {}).forEach(function (cid) {
      var p = (state.clubs[cid].squad || []).find(function (x) {
        return x.id === playerId;
      });
      if (p) { found = p; ownerId = cid; }
    });
    if (!found) return { ok: false, msg: 'Pemain tidak ditemukan.' };
    found.notForSale = !!value;
    found.notForSaleManual = true;
    found.notForSaleReason = value
      ? (reason || 'ditetapkan manajer sebagai pemain tidak dijual') : null;
    return { ok: true, player: found, clubId: ownerId,
      msg: found.name + (value ? ' ditandai tidak dijual.' :
        ' kini boleh dinegosiasikan.') };
  };
  // Harga premium pemain tidak dijual: tawaran di bawah ini ditolak,
  // tawaran mencapai premium membuat klub mau melepas (realistis:
  // bintang inti hanya pergi dengan fee luar biasa).
  MG.notForSalePremium = function (player) {
    return Math.max(50e6, Math.round((player.value || 0) * 1.75 / 50e6) * 50e6);
  };
  function notForSaleBlock(state, sellerId, player, fee) {
    if (!player || sellerId === 'free') return null;
    MG.ensureNotForSale(state, sellerId);
    if (!player.notForSale) return null;
    // Klub user: NFS otomatis tidak memblokir penjualan yang user
    // sendiri putuskan; hanya toggle manual yang memblokir.
    if (sellerId === state.userClubId && !player.notForSaleManual) return null;
    var premium = MG.notForSalePremium(player);
    if (fee != null && (fee >= premium ||
        (player.releaseClause && fee >= player.releaseClause))) return null;
    return { ok: false, notForSale: true, player: player, premium: premium,
      msg: clubName(sellerId) + ' menolak tawaran untuk ' + player.name +
        ': ' + (player.notForSaleReason || 'pemain tidak dijual') +
        '. Hanya fee premium ' + MG.fmtRp(premium) + ' yang membuka pintu.' };
  }
  MG.notForSaleBlock = notForSaleBlock;
  function positionCount(state, clubId, pos) {
    var club = state.clubs && state.clubs[clubId];
    return club ? (club.squad || []).filter(function (p) { return p.pos === pos; }).length : 0;
  }
  var POS_MIN = { GK: 2, DF: 5, MF: 5, FW: 3 };
  MG.transferAskingPrice = function (state, sellerId, player, buyerId, offer) {
    MG.ensurePlayerAgent(player, sellerId);
    offer = normalizeOffer(offer);
    if (sellerId === 'free') return 0;
    var factor = 1.02;
    if (player.contract <= 1) factor *= 0.74;
    else if (player.contract === 2) factor *= 0.94;
    else if (player.contract >= 4) factor *= 1.12;
    if (player.listed) factor *= 0.84;
    if (player.unhappy || player.transferRequest) factor *= 0.86;
    if (player.loyalty >= 82 && !player.unhappy) factor *= 1.08;
    var squad = (state.clubs[sellerId] || {}).squad || [];
    var avg = squad.length ? squad.reduce(function (s, p) { return s + p.rating; }, 0) / squad.length : player.rating;
    if (player.rating >= avg + 5) factor *= 1.14; // pemain kunci
    else if (player.rating <= avg - 6) factor *= 0.9;
    if (positionCount(state, sellerId, player.pos) <= (POS_MIN[player.pos] || 3) + 1) factor *= 1.1;
    if (player.age <= 23 && player.potential - player.rating >= 7) factor *= 1.1;
    if (buyerId && buyerId !== 'free') {
      var diff = clubStrength(buyerId) - clubStrength(sellerId);
      if (diff >= 6) factor *= 1.08; // klub kaya/besar membayar lebih
      if (diff <= -6) factor *= 0.96;
    }
    var info = MG.transferWindowInfo(state);
    if (info.isDeadlineDay) factor *= 1.09;
    else if (info.nearDeadline) factor *= 1.04;
    // Pemain incaran: negosiasi aktif lain untuk pemain yang sama.
    var rivalBids = state.transferMarket ? state.transferMarket.negotiations.filter(function (n) {
      return n.playerId === player.id && ['awaiting-user', 'counter', 'fee-agreed'].indexOf(n.status) >= 0;
    }).length : 0;
    if (rivalBids > 1) factor *= 1.06;
    // Klausul menurunkan fee tunai yang diminta.
    factor *= 1 - offer.sellOnPct * 0.0035; // sell-on 20% -> -7%
    if (offer.buyBackFee > 0) factor *= 0.95;
    if (offer.bonusAmount > 0 && (offer.bonusApps > 0 || offer.bonusGoals > 0))
      factor -= Math.min(0.08, (offer.bonusAmount * 0.5) / Math.max(1, player.value));
    // Cicilan: total fee sedikit lebih mahal, tapi tunai sekarang lebih ringan.
    factor *= 1 + offer.installmentPct * 0.0006;
    var ask = round50((player.value || 0) * factor);
    if (player.releaseClause) ask = Math.min(ask, player.releaseClause);
    return Math.max(50e6, ask);
  };

  // Kesediaan pemain pindah setelah fee sepakat.
  MG.playerMoveDecision = function (state, player, fromId, toId, wageOffer) {
    MG.ensurePlayerAgent(player, fromId);
    var demand = MG.wageDemandFor(state, player, toId);
    var wage = wageOffer || player.wage;
    var fromStr = fromId === 'free' ? 62 : clubStrength(fromId);
    var toStr = clubStrength(toId);
    if (wage < demand * 0.88) {
      return { ok: false, demand: demand, reason: player.name + ' menolak gaji ' +
        MG.fmtRp(wage) + '/bulan. Agennya (' + player.agent.name + ', ' +
        MG.AGENT_STYLES[player.agent.style].label.toLowerCase() + ') meminta sekitar ' +
        MG.fmtRp(demand) + '/bulan.' };
    }
    if (fromId !== 'free' && player.loyalty >= 82 && !player.unhappy &&
        toStr <= fromStr + 2 && wage < player.wage * 1.35) {
      return { ok: false, demand: demand, reason: player.name + ' sangat loyal ke ' +
        clubName(fromId) + ' (loyalitas ' + player.loyalty + '/100) dan menolak pindah ke klub setara ' +
        clubName(toId) + '. Tawaran gaji jauh lebih besar atau klub yang lebih besar bisa mengubah pikirannya.' };
    }
    if (fromId !== 'free' && toStr <= fromStr - 9 && player.rating >= 74 &&
        !player.unhappy && wage < player.wage * 1.5) {
      return { ok: false, demand: demand, reason: player.name + ' menolak turun level ke ' +
        clubName(toId) + ' yang jauh lebih lemah dari ' + clubName(fromId) + '.' };
    }
    return { ok: true, demand: demand, reason: player.name + ' sepakat dengan syarat pribadi.' };
  };

  // ---- Eksekusi transfer (inti, dipakai user + AI + buy-back) ---------------
  function recordTransfer(state, player, fromId, toId, fee, note) {
    (state.transferLog = state.transferLog || []).unshift({
      dir: toId === state.userClubId ? 'in' : fromId === state.userClubId ? 'out' : 'ai',
      name: player.name, note: note, fee: fee, season: state.season,
      md: state.matchdayIndex || 0
    });
    state.transferLog = state.transferLog.slice(0, 120);
  }
  MG.executeTransfer = function (state, opts) {
    MG.ensureTransferState(state);
    opts = opts || {};
    var fromId = opts.fromClubId, toId = opts.toClubId;
    var offer = normalizeOffer(opts.offer || opts);
    var player = findPlayer(state, fromId, opts.playerId);
    if (!player) return { ok: false, msg: 'Pemain tidak ditemukan di ' + clubName(fromId) + '.' };
    MG.ensurePlayerAgent(player, fromId);
    if (toId === fromId) return { ok: false, msg: 'Pemain sudah di klub itu.' };
    if (!state.clubs[toId]) return { ok: false, msg: 'Klub tujuan tidak terinstansiasi.' };
    if (state.clubs[toId].squad.some(function (p) { return p.id === player.id; }))
      return { ok: false, msg: player.name + ' sudah ada di ' + clubName(toId) + ' (duplikasi dicegah).' };
    if (!opts.skipWindowCheck && fromId !== 'free' && !MG.transferWindowOpen(state))
      return { ok: false, msg: 'Jendela transfer sedang tutup. ' + MG.transferWindowInfo(state).text };
    if (player.loanFrom && fromId !== player.loanFrom)
      return { ok: false, msg: player.name + ' sedang dipinjam dari ' + clubName(player.loanFrom) + ', tidak bisa dijual permanen oleh klub peminjam.' };
    if (!opts.force) {
      var nfs = notForSaleBlock(state, fromId, player, offer.fee);
      if (nfs) return nfs;
    }
    // V3.2 aturan registrasi liga klub tujuan (skuad/asing/homegrown).
    if (!opts.skipRegistrationCheck && MG.canRegisterPlayer) {
      var reg = MG.canRegisterPlayer(state, toId, player);
      if (!reg.ok) return { ok: false, msg: reg.msg, counts: reg.counts,
        warnings: reg.warnings, violations: reg.violations };
    }
    // V3.8: lantai skuad minimum penjual (total/GK/DF/MF/FW) mutlak,
    // termasuk pemain listed/minta dijual dan penjualan dari user.
    if (fromId !== 'free' && MG.canPlayerLeave) {
      var leave = MG.canPlayerLeave(state, fromId, player.id);
      if (!leave.ok) return { ok: false, msg: leave.msg };
    }
    var wageOffer = offer.wage || player.wage;
    var fee = offer.fee;
    var upfront = Math.round(fee * (1 - offer.installmentPct / 100));
    var deferred = fee - upfront;
    var agentFee = MG.agentFeeFor(player, fee, wageOffer);
    // Kemampuan bayar pembeli (tunai sekarang + fee agen).
    if (toId === state.userClubId) {
      if (fee > 0 && MG.financeEmbargo && MG.financeEmbargo(state))
        return { ok: false, msg: 'Embargo transfer: saldo klub minus, ' +
          'dewan melarang pembelian berbayar sampai saldo positif.' };
      if (upfront + agentFee > state.balance)
        return { ok: false, msg: 'Dana tidak cukup: butuh tunai ' + MG.fmtRp(upfront) +
          ' + fee agen ' + MG.fmtRp(agentFee) + ', saldo ' + MG.fmtRp(state.balance) +
          '. Naikkan porsi cicilan atau turunkan fee.' };
    } else if (!opts.skipBudgetCheck) {
      var budget = MG.aiTransferBudget(state, toId);
      if (upfront + agentFee > budget)
        return { ok: false, msg: clubName(toId) + ' tidak mampu membayar tunai ' +
          MG.fmtRp(upfront + agentFee) + ' (anggaran transfer mereka ' + MG.fmtRp(budget) + ').' };
      var wageBill = state.clubs[toId].squad.reduce(function (s, p) { return s + p.wage; }, 0);
      if (wageOffer > Math.max(player.wage * 2.2, wageBill * 0.22))
        return { ok: false, msg: clubName(toId) + ' menolak beban gaji ' + MG.fmtRp(wageOffer) + '/bulan untuk ' + player.name + '.' };
    }
    if (!opts.skipPlayerDecision) {
      var decision = MG.playerMoveDecision(state, player, fromId, toId, wageOffer);
      if (!decision.ok) return { ok: false, playerRejected: true, msg: decision.reason };
    }
    // Sell-on lama: dibayar dari hasil penjualan ini ke klub berhak.
    var sellOnPaid = [];
    state.transferMarket.clauses.forEach(function (c) {
      if (c.type !== 'sell-on' || c.status !== 'active' || c.playerId !== player.id) return;
      if (c.beneficiaryClubId === fromId || c.beneficiaryClubId === toId) return;
      var payout = Math.round(fee * c.pct / 100);
      if (payout > 0) {
        adjustClubMoney(state, fromId, -payout,
          'Sell-on ' + c.pct + '% ' + player.name + ' ke ' + clubName(c.beneficiaryClubId));
        adjustClubMoney(state, c.beneficiaryClubId, payout,
          'Sell-on ' + c.pct + '% penjualan ' + player.name);
        sellOnPaid.push({ clubId: c.beneficiaryClubId, pct: c.pct, amount: payout });
        if (MG.addNews) MG.addNews(state, { cat: 'transfer', clubId: c.beneficiaryClubId,
          title: 'Sell-on ' + player.name + ' cair ke ' + clubName(c.beneficiaryClubId),
          body: clubName(c.beneficiaryClubId) + ' menerima ' + MG.fmtRp(payout) + ' (' + c.pct +
            '% dari fee ' + MG.fmtRp(fee) + ') berkat klausul sell-on saat melepas ' + player.name + ' dulu.' });
      }
      c.status = 'paid'; c.paidSeason = state.season; c.paidAmount = payout;
    });
    // Uang fee: pembeli -> penjual (tunai sekarang; sisanya kewajiban).
    adjustClubMoney(state, toId, -(upfront + agentFee),
      'Transfer masuk ' + player.name + ' dari ' + clubName(fromId) +
      (offer.installmentPct ? ' (tunai ' + (100 - offer.installmentPct) + '%)' : '') +
      ' + fee agen ' + MG.fmtRp(agentFee));
    if (fromId !== 'free')
      adjustClubMoney(state, fromId, upfront,
        'Transfer keluar ' + player.name + ' ke ' + clubName(toId) +
        (offer.installmentPct ? ' (tunai ' + (100 - offer.installmentPct) + '%, sisanya cicilan musim depan)' : ''));
    if (deferred > 0) {
      state.transferMarket.obligations.push({
        id: 'obl-' + player.id + '-' + state.season + '-' + (state.nextId = (state.nextId || 1) + 1),
        type: 'installment', playerId: player.id, playerName: player.name,
        payerClubId: toId, payeeClubId: fromId, amount: deferred,
        dueSeason: state.season + 1, status: 'pending',
        createdSeason: state.season
      });
    }
    // Klausul baru.
    if (offer.sellOnPct > 0 && fromId !== 'free') {
      state.transferMarket.clauses.push({
        id: 'cl-so-' + player.id + '-' + state.season + '-' + (state.nextId = (state.nextId || 1) + 1),
        type: 'sell-on', playerId: player.id, playerName: player.name,
        beneficiaryClubId: fromId, currentClubId: toId, pct: offer.sellOnPct,
        status: 'active', createdSeason: state.season
      });
    }
    if (offer.buyBackFee > 0 && fromId !== 'free') {
      state.transferMarket.clauses.push({
        id: 'cl-bb-' + player.id + '-' + state.season + '-' + (state.nextId = (state.nextId || 1) + 1),
        type: 'buy-back', playerId: player.id, playerName: player.name,
        beneficiaryClubId: fromId, currentClubId: toId, fee: offer.buyBackFee,
        expiresSeason: state.season + Math.max(1, offer.buyBackSeasons || 2),
        status: 'active', createdSeason: state.season
      });
    }
    if (offer.bonusAmount > 0 && (offer.bonusApps > 0 || offer.bonusGoals > 0) && fromId !== 'free') {
      state.transferMarket.bonuses.push({
        id: 'bon-' + player.id + '-' + state.season + '-' + (state.nextId = (state.nextId || 1) + 1),
        playerId: player.id, playerName: player.name,
        payerClubId: toId, payeeClubId: fromId, amount: offer.bonusAmount,
        appsTarget: offer.bonusApps, goalsTarget: offer.bonusGoals,
        baseApps: player.apps || 0, baseGoals: player.goals || 0,
        progressApps: 0, progressGoals: 0, lastApps: player.apps || 0, lastGoals: player.goals || 0,
        expiresSeason: state.season + 1, status: 'pending', createdSeason: state.season
      });
    }
    // Pindahkan pemain.
    if (fromId === 'free') state.freeAgents = state.freeAgents.filter(function (p) { return p.id !== player.id; });
    else state.clubs[fromId].squad = state.clubs[fromId].squad.filter(function (p) { return p.id !== player.id; });
    player.wage = wageOffer;
    player.contract = offer.years;
    player.listed = false;
    player.unhappy = false;
    player.transferRequest = false;
    player.loanFrom = null; player.loanOption = 0;
    player.morale = clamp((player.morale || 60) + 8, 5, 99);
    player.loyalty = clamp(Math.round(player.loyalty * 0.45 + 28), 15, 80);
    player.scouted = toId === state.userClubId ? 100 : Math.max(player.scouted || 30, 60);
    player.notForSale = false; player.notForSaleManual = false;
    player.notForSaleReason = null; player.notForSaleAutoSeason = null;
    state.clubs[toId].squad.push(player);
    if (MG.recordPlayerHistory)
      MG.recordPlayerHistory(state, player, 'transfer');
    // Negosiasi lain untuk pemain ini gugur; shortlist dibersihkan.
    state.transferMarket.negotiations.forEach(function (n) {
      if (n.playerId === player.id && ['awaiting-user', 'counter', 'fee-agreed'].indexOf(n.status) >= 0)
        n.status = 'completed';
    });
    state.shortlist = (state.shortlist || []).filter(function (r) { return r.playerId !== player.id; });
    syncPendingOffer(state);
    var clauseNote = [
      offer.sellOnPct ? 'sell-on ' + offer.sellOnPct + '%' : '',
      offer.buyBackFee ? 'buy-back ' + MG.fmtRp(offer.buyBackFee) : '',
      offer.installmentPct ? 'cicilan ' + offer.installmentPct + '% musim depan' : '',
      offer.bonusAmount ? 'bonus performa ' + MG.fmtRp(offer.bonusAmount) : ''
    ].filter(Boolean).join(', ');
    recordTransfer(state, player, fromId, toId, fee,
      clubName(fromId) + ' → ' + clubName(toId) + (clauseNote ? ' (' + clauseNote + ')' : ''));
    if (MG.addNews) MG.addNews(state, { cat: 'transfer', clubId: toId,
      title: 'DEAL! ' + player.name + ' ke ' + clubName(toId),
      body: player.name + ' (' + player.pos + ', rating ' + player.rating + ') pindah dari ' +
        clubName(fromId) + ' ke ' + clubName(toId) + ' senilai ' + MG.fmtRp(fee) +
        (offer.installmentPct ? ' (tunai ' + MG.fmtRp(upfront) + ', cicilan ' + MG.fmtRp(deferred) + ' musim depan)' : '') +
        ', gaji ' + MG.fmtRp(wageOffer) + '/bulan, kontrak ' + offer.years + ' musim, fee agen ' +
        MG.fmtRp(agentFee) + (clauseNote ? '. Klausul: ' + clauseNote + '.' : '.') });
    return { ok: true, player: player, fee: fee, upfront: upfront, deferred: deferred,
      agentFee: agentFee, sellOnPaid: sellOnPaid,
      msg: player.name + ' resmi pindah ke ' + clubName(toId) + ' senilai ' + MG.fmtRp(fee) + '.' };
  };

  // ---- Negosiasi dua arah ----------------------------------------------------
  function newThread(state, direction, player, fromId, toId, offer) {
    var info = MG.transferWindowInfo(state);
    var thread = {
      id: 'neg-' + (state.nextId = (state.nextId || 1) + 1) + '-' + player.id,
      direction: direction, playerId: player.id, playerName: player.name,
      fromClubId: fromId, toClubId: toId,
      status: 'awaiting-user', round: 0, maxRounds: 3,
      offer: normalizeOffer(offer), counterFee: null, askingFee: null,
      history: [], createdSeason: state.season, createdMd: state.matchdayIndex || 0,
      expiresMd: info.open ? info.toMd : null, reason: ''
    };
    state.transferMarket.negotiations.unshift(thread);
    state.transferMarket.negotiations = state.transferMarket.negotiations.slice(0, 60);
    return thread;
  }
  function pushHistory(state, thread, by, label, fee) {
    thread.history.push({ by: by, label: label, fee: money(fee),
      season: state.season, md: state.matchdayIndex || 0 });
  }
  function aiSellerRespond(state, thread, rng) {
    var player = findPlayer(state, thread.fromClubId, thread.playerId);
    if (!player) { thread.status = 'rejected'; thread.reason = 'Pemain sudah tidak ada di klub penjual.'; return thread; }
    var offer = thread.offer;
    var asking = MG.transferAskingPrice(state, thread.fromClubId, player, thread.toClubId, offer);
    // Pemain tidak dijual: harga minta = premium; tawaran biasa
    // ditolak/dicounter ke premium dengan alasan eksplisit.
    MG.ensureNotForSale(state, thread.fromClubId);
    var nfsPremium = player.notForSale ? MG.notForSalePremium(player) : 0;
    if (nfsPremium) asking = Math.max(asking, nfsPremium);
    thread.askingFee = asking;
    var release = player.releaseClause || Infinity;
    if (thread.fromClubId === 'free' || offer.fee >= release || offer.fee >= asking * 0.98 ||
        (thread.counterFee != null && offer.fee >= thread.counterFee)) {
      thread.status = 'fee-agreed';
      thread.counterFee = offer.fee;
      thread.reason = clubName(thread.fromClubId) + ' menerima fee ' + MG.fmtRp(offer.fee) +
        '. Tinggal syarat pribadi dengan ' + player.name + ' dan agennya.';
      pushHistory(state, thread, thread.fromClubId, clubName(thread.fromClubId) + ' menerima fee', offer.fee);
      return thread;
    }
    if (offer.fee < asking * 0.52 && thread.round >= 2) {
      thread.status = 'rejected';
      thread.reason = clubName(thread.fromClubId) + ' menolak mentah-mentah: tawaran terlalu jauh dari harga minta ' +
        MG.fmtRp(asking) + '.';
      pushHistory(state, thread, thread.fromClubId, clubName(thread.fromClubId) + ' menolak', offer.fee);
      return thread;
    }
    // Counter: mendekat sesuai jarak tawaran; putaran terakhir = harga final.
    var gap = asking - offer.fee;
    var concession = thread.round >= thread.maxRounds ? 0.55
      : offer.fee >= asking * 0.82 ? 0.45 : 0.22;
    var counter = round50(asking - gap * concession);
    counter = Math.max(counter, round50(offer.fee * 1.03));
    // Counter klub tidak pernah naik dari counter sebelumnya.
    if (thread.counterFee != null) counter = Math.min(counter, thread.counterFee);
    if (player.releaseClause) counter = Math.min(counter, player.releaseClause);
    // Counter pemain tidak dijual tidak turun di bawah premium/klausul.
    if (nfsPremium) counter = Math.max(counter,
      Math.min(nfsPremium, player.releaseClause || nfsPremium));
    thread.counterFee = counter;
    thread.status = 'counter';
    thread.reason = (nfsPremium ? player.name + ' berstatus tidak dijual (' +
        (player.notForSaleReason || 'pemain inti') + '). ' : '') +
      clubName(thread.fromClubId) + ' membalas: mereka minta ' + MG.fmtRp(counter) +
      ' untuk ' + player.name + ' (nilai pasar ' + MG.fmtRp(player.value) + ', kontrak ' +
      player.contract + ' musim' + (player.listed ? ', masuk daftar jual' : '') +
      (player.transferRequest ? ', pemain minta dijual' : '') + '). Putaran ' +
      thread.round + '/' + thread.maxRounds + '.';
    pushHistory(state, thread, thread.fromClubId, clubName(thread.fromClubId) + ' counter-offer', counter);
    if (MG.addNews) MG.addNews(state, { cat: 'transfer', clubId: thread.fromClubId,
      title: 'Counter-offer ' + player.name + ': ' + MG.fmtRp(counter),
      body: thread.reason + ' Terima, balas lagi, atau mundur di Cari Pemain tab Negosiasi.' });
    return thread;
  }
  // User menawar pemain klub lain / bebas transfer.
  MG.startBuyNegotiation = function (state, sellerId, playerId, offer) {
    MG.ensureTransferState(state);
    var player = findPlayer(state, sellerId, playerId);
    if (!player) return { ok: false, msg: 'Pemain tidak ditemukan.' };
    if (MG.canRegisterPlayer) {
      var regStart = MG.canRegisterPlayer(state, state.userClubId, player);
      if (!regStart.ok) return { ok: false, msg: regStart.msg,
        counts: regStart.counts, warnings: regStart.warnings };
    }
    if (sellerId !== 'free' && !MG.transferWindowOpen(state))
      return { ok: false, msg: 'Jendela transfer sedang tutup. ' + MG.transferWindowInfo(state).text };
    var existing = state.transferMarket.negotiations.find(function (n) {
      return n.direction === 'out' && n.playerId === playerId &&
        ['awaiting-user', 'counter', 'fee-agreed'].indexOf(n.status) >= 0;
    });
    if (existing) return { ok: false, thread: existing,
      msg: 'Negosiasi ' + player.name + ' sudah berjalan di Cari Pemain tab Negosiasi. Lanjutkan di sana, bos.' };
    offer = normalizeOffer(offer);
    if (!offer.wage) offer.wage = MG.wageDemandFor(state, player, state.userClubId);
    var thread = newThread(state, 'out', player, sellerId, state.userClubId, offer);
    thread.round = 1;
    pushHistory(state, thread, state.userClubId, 'Anda menawar', offer.fee);
    var rng = MG.rng ? MG.rng(state) : null;
    aiSellerRespond(state, thread, rng);
    if (rng && MG.saveRng) MG.saveRng(state, rng);
    syncPendingOffer(state);
    return { ok: thread.status !== 'rejected', thread: thread,
      msg: thread.status === 'fee-agreed'
        ? 'Fee sepakat untuk ' + player.name + '. Selesaikan syarat pribadi di Cari Pemain tab Negosiasi.'
        : thread.reason };
  };
  // User membalas counter (naik harga / ubah klausul) atau menerima counter.
  MG.counterBuyNegotiation = function (state, threadId, offer) {
    MG.ensureTransferState(state);
    var thread = state.transferMarket.negotiations.find(function (n) { return n.id === threadId; });
    if (!thread || thread.direction !== 'out') return { ok: false, msg: 'Negosiasi tidak ditemukan.' };
    if (['counter', 'awaiting-user'].indexOf(thread.status) < 0)
      return { ok: false, thread: thread, msg: 'Negosiasi ini sudah ' + thread.status + '.' };
    if (!MG.transferWindowOpen(state) && thread.fromClubId !== 'free')
      return { ok: false, thread: thread, msg: 'Jendela transfer sudah tutup, negosiasi kedaluwarsa.' };
    if (thread.round >= thread.maxRounds)
      return { ok: false, thread: thread, msg: 'Putaran negosiasi habis. Terima counter terakhir ' +
        MG.fmtRp(thread.counterFee) + ' atau mundur, bos.' };
    var merged = normalizeOffer(Object.assign({}, thread.offer, offer || {}));
    thread.offer = merged;
    thread.round++;
    pushHistory(state, thread, state.userClubId, 'Anda membalas tawaran', merged.fee);
    aiSellerRespond(state, thread, null);
    return { ok: thread.status !== 'rejected', thread: thread, msg: thread.reason };
  };
  MG.acceptBuyCounter = function (state, threadId) {
    MG.ensureTransferState(state);
    var thread = state.transferMarket.negotiations.find(function (n) { return n.id === threadId; });
    if (!thread || thread.direction !== 'out') return { ok: false, msg: 'Negosiasi tidak ditemukan.' };
    if (thread.status === 'counter') {
      thread.offer.fee = thread.counterFee;
      thread.status = 'fee-agreed';
      thread.reason = 'Anda menerima counter ' + MG.fmtRp(thread.counterFee) +
        '. Tinggal syarat pribadi dengan pemain dan agennya.';
      pushHistory(state, thread, state.userClubId, 'Anda menerima counter', thread.counterFee);
    }
    if (thread.status !== 'fee-agreed')
      return { ok: false, thread: thread, msg: 'Belum ada fee yang sepakat untuk diselesaikan.' };
    var res = MG.executeTransfer(state, {
      fromClubId: thread.fromClubId, toClubId: thread.toClubId,
      playerId: thread.playerId, offer: thread.offer
    });
    if (res.ok) { thread.status = 'completed'; thread.reason = res.msg; }
    else if (res.playerRejected) {
      thread.status = 'player-rejected'; thread.reason = res.msg;
      var p = findPlayer(state, thread.fromClubId, thread.playerId);
      if (p) p.morale = clamp((p.morale || 60) - 4, 5, 99);
      if (MG.addNews) MG.addNews(state, { cat: 'transfer', clubId: thread.fromClubId,
        title: thread.playerName + ' menolak pindah', body: res.msg });
    } else thread.reason = res.msg;
    syncPendingOffer(state);
    return { ok: res.ok, thread: thread, msg: res.msg, result: res };
  };
  MG.withdrawNegotiation = function (state, threadId) {
    MG.ensureTransferState(state);
    var thread = state.transferMarket.negotiations.find(function (n) { return n.id === threadId; });
    if (!thread) return { ok: false, msg: 'Negosiasi tidak ditemukan.' };
    if (['awaiting-user', 'counter', 'fee-agreed'].indexOf(thread.status) >= 0) {
      thread.status = 'withdrawn';
      thread.reason = 'Negosiasi dihentikan.';
      pushHistory(state, thread, state.userClubId, 'Negosiasi dihentikan', thread.offer.fee);
    }
    syncPendingOffer(state);
    return { ok: true, thread: thread, msg: 'Negosiasi ' + thread.playerName + ' dihentikan.' };
  };

  // Tawaran masuk dari klub AI untuk pemain user (override versi lama).
  MG.generateIncomingOffer = function (state, rng) {
    MG.ensureTransferState(state);
    if (!MG.transferWindowOpen(state)) return null;
    var activeIn = state.transferMarket.negotiations.filter(function (n) {
      return n.direction === 'in' && ['awaiting-user', 'counter'].indexOf(n.status) >= 0;
    });
    if (activeIn.length >= 2) return null;
    var squad = state.clubs[state.userClubId].squad;
    var maxBuyerBudget = Math.max.apply(null, state.leagueIds
      .filter(function (id) { return id !== state.userClubId && state.clubs[id]; })
      .map(function (id) { return MG.aiTransferBudget(state, id); }).concat([0]));
    MG.ensureNotForSale(state, state.userClubId);
    var candidates = squad.filter(function (p) {
      return !p.loanFrom && !p.notForSale && (p.listed || p.transferRequest || p.unhappy || p.rating >= 74) &&
        p.value <= maxBuyerBudget * 1.6;
    });
    if (!candidates.length) return null;
    var p = rng.pick(candidates);
    MG.ensurePlayerAgent(p, state.userClubId);
    var buyers = state.leagueIds.filter(function (id) {
      return id !== state.userClubId && state.clubs[id] &&
        positionCount(state, id, p.pos) <= (POS_MIN[p.pos] || 3) + 3 &&
        (!MG.canRegisterPlayer || MG.canRegisterPlayer(state, id, p).ok);
    });
    if (!buyers.length) return null;
    var buyer = rng.pick(buyers);
    var info = MG.transferWindowInfo(state);
    var asking = MG.transferAskingPrice(state, state.userClubId, p, buyer, {});
    var fee = round50(asking * rng.range(0.82, info.isDeadlineDay ? 1.12 : 1.02));
    var budget = MG.aiTransferBudget(state, buyer);
    if (fee > budget) fee = round50(budget * 0.92);
    if (fee < p.value * 0.45) return null; // klub itu tidak sanggup, tidak usah menawar
    var offer = normalizeOffer({
      fee: fee, wage: MG.wageDemandFor(state, p, buyer), years: 3,
      sellOnPct: rng.chance(0.35) ? rng.pick([10, 15, 20]) : 0,
      installmentPct: rng.chance(0.3) ? 50 : 0
    });
    var thread = newThread(state, 'in', p, state.userClubId, buyer, offer);
    thread.round = 1;
    thread.askingFee = asking;
    thread.reason = clubName(buyer) + ' menawar ' + p.name + ' sebesar ' + MG.fmtRp(fee) +
      (offer.sellOnPct ? ' + sell-on ' + offer.sellOnPct + '%' : '') +
      (offer.installmentPct ? ' (cicilan ' + offer.installmentPct + '% musim depan)' : '') + '.';
    pushHistory(state, thread, buyer, clubName(buyer) + ' menawar', fee);
    syncPendingOffer(state);
    if (MG.addNews) MG.addNews(state, { cat: 'transfer', clubId: buyer, importance: 'penting',
      title: clubName(buyer) + ' menawar ' + p.name,
      body: thread.reason + ' Terima, tolak, atau counter di Cari Pemain tab Negosiasi sebelum deadline day.' });
    return thread;
  };
  // User menerima tawaran masuk (fee saat ini / counter terakhir AI).
  MG.acceptIncomingOffer = function (state, threadId) {
    MG.ensureTransferState(state);
    var thread = threadId
      ? state.transferMarket.negotiations.find(function (n) { return n.id === threadId; })
      : state.transferMarket.negotiations.find(function (n) {
          return n.direction === 'in' && ['awaiting-user', 'counter'].indexOf(n.status) >= 0;
        });
    if (!thread) return { ok: false, msg: 'Tidak ada tawaran masuk.' };
    if (thread.status === 'counter' && thread.counterFee != null) thread.offer.fee = thread.counterFee;
    var res = MG.executeTransfer(state, {
      fromClubId: thread.fromClubId, toClubId: thread.toClubId,
      playerId: thread.playerId, offer: thread.offer
    });
    if (res.ok) { thread.status = 'completed'; thread.reason = res.msg; }
    else if (res.playerRejected) {
      thread.status = 'player-rejected'; thread.reason = res.msg;
      if (MG.addNews) MG.addNews(state, { cat: 'transfer', clubId: state.userClubId,
        title: thread.playerName + ' menolak dijual', body: res.msg });
    } else thread.reason = res.msg;
    syncPendingOffer(state);
    return { ok: res.ok, thread: thread, msg: res.msg, result: res };
  };
  // User counter harga jual; klub penawar membalas.
  MG.counterIncomingOffer = function (state, threadId, askingFee, clauses) {
    MG.ensureTransferState(state);
    var thread = state.transferMarket.negotiations.find(function (n) { return n.id === threadId; });
    if (!thread || thread.direction !== 'in') return { ok: false, msg: 'Tawaran masuk tidak ditemukan.' };
    if (['awaiting-user', 'counter'].indexOf(thread.status) < 0)
      return { ok: false, thread: thread, msg: 'Negosiasi ini sudah ' + thread.status + '.' };
    if (!MG.transferWindowOpen(state))
      return { ok: false, thread: thread, msg: 'Jendela transfer sudah tutup.' };
    if (thread.round >= thread.maxRounds)
      return { ok: false, thread: thread, msg: 'Putaran negosiasi habis. Terima tawaran terakhir atau tolak, bos.' };
    var player = findPlayer(state, thread.fromClubId, thread.playerId);
    if (!player) return { ok: false, msg: 'Pemain sudah tidak ada.' };
    var want = money(askingFee);
    if (clauses) thread.offer = normalizeOffer(Object.assign({}, thread.offer, clauses));
    thread.round++;
    pushHistory(state, thread, state.userClubId, 'Anda meminta harga', want);
    var info = MG.transferWindowInfo(state);
    var maxFee = Math.min(
      MG.aiTransferBudget(state, thread.toClubId),
      round50(player.value * (player.transferRequest || player.listed ? 1.05 : 1.28) *
        (info.isDeadlineDay ? 1.12 : 1))
    );
    if (want <= maxFee) {
      thread.offer.fee = want;
      thread.counterFee = want;
      thread.status = 'counter';
      thread.reason = clubName(thread.toClubId) + ' menerima harga ' + MG.fmtRp(want) +
        ' untuk ' + player.name + '. Klik Terima untuk menyelesaikan penjualan.';
      pushHistory(state, thread, thread.toClubId, clubName(thread.toClubId) + ' menerima harga', want);
    } else if (want > player.value * 1.75) {
      thread.status = 'rejected';
      thread.reason = clubName(thread.toClubId) + ' mundur: harga minta ' + MG.fmtRp(want) +
        ' terlalu jauh dari nilai pasar ' + MG.fmtRp(player.value) + '.';
      pushHistory(state, thread, thread.toClubId, clubName(thread.toClubId) + ' mundur', want);
    } else {
      var counter = round50(Math.min(maxFee, thread.offer.fee + (want - thread.offer.fee) * 0.45));
      counter = Math.max(counter, thread.offer.fee);
      thread.counterFee = counter;
      thread.status = 'counter';
      thread.reason = clubName(thread.toClubId) + ' membalas ' + MG.fmtRp(counter) + ' untuk ' +
        player.name + ' (Anda minta ' + MG.fmtRp(want) + '). Putaran ' +
        thread.round + '/' + thread.maxRounds + '.';
      pushHistory(state, thread, thread.toClubId, clubName(thread.toClubId) + ' counter-offer', counter);
    }
    syncPendingOffer(state);
    return { ok: thread.status !== 'rejected', thread: thread, msg: thread.reason };
  };
  MG.rejectIncomingOffer = function (state, threadId) {
    MG.ensureTransferState(state);
    var thread = threadId
      ? state.transferMarket.negotiations.find(function (n) { return n.id === threadId; })
      : state.transferMarket.negotiations.find(function (n) {
          return n.direction === 'in' && ['awaiting-user', 'counter'].indexOf(n.status) >= 0;
        });
    if (!thread) return { ok: false, msg: 'Tidak ada tawaran masuk.' };
    thread.status = 'rejected';
    thread.reason = 'Anda menolak tawaran ' + clubName(thread.toClubId) + '.';
    pushHistory(state, thread, state.userClubId, 'Anda menolak tawaran', thread.offer.fee);
    var p = findPlayer(state, thread.fromClubId, thread.playerId);
    if (p && (p.unhappy || p.transferRequest || p.loyalty < 40)) {
      p.morale = clamp((p.morale || 60) - 8, 5, 99);
      if (MG.addNews) MG.addNews(state, { cat: 'transfer', clubId: state.userClubId,
        title: p.name + ' kecewa tidak dijual',
        body: p.name + ' kecewa tawaran ' + clubName(thread.toClubId) +
          ' ditolak. Moral turun; ia mungkin meminta dijual secara terbuka.' });
    }
    syncPendingOffer(state);
    return { ok: true, thread: thread, msg: 'Tawaran ' + clubName(thread.toClubId) + ' ditolak.' };
  };
  // Kompatibilitas API lama.
  MG.acceptOffer = function (state) {
    MG.ensureTransferState(state);
    return MG.acceptIncomingOffer(state, state.pendingOffer && state.pendingOffer.negotiationId);
  };

  // ---- Buy-back ---------------------------------------------------------------
  MG.executeBuyBack = function (state, clauseId, wageOffer, years) {
    MG.ensureTransferState(state);
    var clause = state.transferMarket.clauses.find(function (c) { return c.id === clauseId; });
    if (!clause || clause.type !== 'buy-back' || clause.status !== 'active')
      return { ok: false, msg: 'Klausul buy-back tidak aktif.' };
    if (state.season > clause.expiresSeason) {
      clause.status = 'expired';
      return { ok: false, msg: 'Klausul buy-back ' + clause.playerName + ' sudah kedaluwarsa.' };
    }
    if (!MG.transferWindowOpen(state))
      return { ok: false, msg: 'Buy-back hanya bisa dieksekusi saat jendela transfer terbuka.' };
    // Pemain bisa sudah pindah lagi; cari klubnya sekarang.
    var currentId = null, player = null;
    Object.keys(state.clubs || {}).forEach(function (cid) {
      var found = (state.clubs[cid].squad || []).find(function (p) { return p.id === clause.playerId; });
      if (found) { currentId = cid; player = found; }
    });
    if (!player) return { ok: false, msg: clause.playerName + ' tidak ditemukan di klub mana pun.' };
    if (currentId === clause.beneficiaryClubId) {
      clause.status = 'used';
      return { ok: false, msg: clause.playerName + ' sudah kembali ke ' + clubName(currentId) + '.' };
    }
    var res = MG.executeTransfer(state, {
      fromClubId: currentId, toClubId: clause.beneficiaryClubId,
      playerId: clause.playerId,
      offer: { fee: clause.fee, wage: wageOffer || MG.wageDemandFor(state, player, clause.beneficiaryClubId),
        years: years || 3 },
      force: true
    });
    if (res.ok) {
      clause.status = 'used'; clause.usedSeason = state.season;
      if (MG.addNews) MG.addNews(state, { cat: 'transfer', clubId: clause.beneficiaryClubId,
        title: 'Buy-back ' + clause.playerName + ' dieksekusi',
        body: clubName(clause.beneficiaryClubId) + ' menebus klausul buy-back ' + clause.playerName +
          ' seharga ' + MG.fmtRp(clause.fee) + ' dari ' + clubName(currentId) + '.' });
    }
    return res;
  };

  // ---- Kewajiban, bonus, kedaluwarsa -----------------------------------------
  function payObligation(state, obligation) {
    adjustClubMoney(state, obligation.payerClubId, -obligation.amount,
      'Cicilan transfer ' + obligation.playerName + ' ke ' + clubName(obligation.payeeClubId));
    adjustClubMoney(state, obligation.payeeClubId, obligation.amount,
      'Cicilan transfer ' + obligation.playerName + ' dari ' + clubName(obligation.payerClubId));
    obligation.status = 'paid';
    obligation.paidSeason = state.season;
    if (MG.addNews && (obligation.payerClubId === state.userClubId ||
        obligation.payeeClubId === state.userClubId)) {
      MG.addNews(state, { cat: 'transfer',
        clubId: obligation.payerClubId === state.userClubId ? obligation.payeeClubId : obligation.payerClubId,
        title: 'Cicilan transfer ' + obligation.playerName + ' dibayar',
        body: clubName(obligation.payerClubId) + ' membayar cicilan ' + MG.fmtRp(obligation.amount) +
          ' kepada ' + clubName(obligation.payeeClubId) + ' untuk transfer ' + obligation.playerName + '.' });
    }
  }
  MG.processTransferObligations = function (state) {
    MG.ensureTransferState(state);
    var paid = [];
    state.transferMarket.obligations.forEach(function (o) {
      if (o.status === 'pending' && o.dueSeason <= state.season) {
        payObligation(state, o);
        paid.push(o);
      }
    });
    return paid;
  };
  function checkBonuses(state) {
    var paid = [];
    state.transferMarket.bonuses.forEach(function (b) {
      if (b.status !== 'pending') return;
      var player = null;
      Object.keys(state.clubs || {}).forEach(function (cid) {
        var found = (state.clubs[cid].squad || []).find(function (p) { return p.id === b.playerId; });
        if (found) player = found;
      });
      if (player) {
        // Akumulasi lintas reset statistik musim.
        if ((player.apps || 0) >= b.lastApps) b.progressApps += (player.apps || 0) - b.lastApps;
        else b.progressApps += player.apps || 0;
        if ((player.goals || 0) >= b.lastGoals) b.progressGoals += (player.goals || 0) - b.lastGoals;
        else b.progressGoals += player.goals || 0;
        b.lastApps = player.apps || 0;
        b.lastGoals = player.goals || 0;
      }
      var appsOk = !b.appsTarget || b.progressApps >= b.appsTarget;
      var goalsOk = !b.goalsTarget || b.progressGoals >= b.goalsTarget;
      if (appsOk && goalsOk) {
        adjustClubMoney(state, b.payerClubId, -b.amount,
          'Bonus performa ' + b.playerName + ' ke ' + clubName(b.payeeClubId));
        adjustClubMoney(state, b.payeeClubId, b.amount,
          'Bonus performa ' + b.playerName + ' dari ' + clubName(b.payerClubId));
        b.status = 'paid'; b.paidSeason = state.season;
        paid.push(b);
        if (MG.addNews) MG.addNews(state, { cat: 'transfer', clubId: b.payeeClubId,
          title: 'Bonus performa ' + b.playerName + ' cair',
          body: b.playerName + ' mencapai target bonus (' + b.progressApps + ' main, ' +
            b.progressGoals + ' gol). ' + clubName(b.payerClubId) + ' membayar ' +
            MG.fmtRp(b.amount) + ' kepada ' + clubName(b.payeeClubId) + '.' });
      } else if (state.season > b.expiresSeason) {
        b.status = 'expired';
      }
    });
    return paid;
  }
  MG.checkTransferBonuses = checkBonuses;
  function expireNegotiations(state, force) {
    var info = MG.transferWindowInfo(state);
    if (info.open && !force) return [];
    var expired = [];
    state.transferMarket.negotiations.forEach(function (n) {
      if (['awaiting-user', 'counter', 'fee-agreed'].indexOf(n.status) >= 0 &&
          n.fromClubId !== 'free') {
        n.status = 'expired';
        n.reason = 'Jendela transfer tutup sebelum negosiasi selesai.';
        expired.push(n);
      }
    });
    if (expired.length) {
      var key = state.season + '-' + (state.matchdayIndex || 0);
      if (!state.transferMarket.deadlineSummaries[key]) {
        state.transferMarket.deadlineSummaries[key] = true;
        var deals = (state.transferLog || []).filter(function (t) {
          return t.season === state.season && t.md != null &&
            t.md >= (state.matchdayIndex >= 19 ? 19 : 0) && t.md <= (state.matchdayIndex || 0);
        }).length;
        if (MG.addNews) MG.addNews(state, { cat: 'transfer', importance: 'penting',
          title: 'Deadline day selesai: jendela transfer tutup',
          body: deals + ' transfer tercatat di jendela ini. ' + expired.length +
            ' negosiasi belum selesai dan kedaluwarsa: ' +
            expired.map(function (n) { return n.playerName; }).join(', ') +
            '. Jendela berikutnya: ' + info.text });
      }
    }
    syncPendingOffer(state);
    return expired;
  }
  MG.expireTransferNegotiations = expireNegotiations;

  // Pemain tidak bahagia meminta dijual (moral/menit/loyalitas).
  function unhappyTick(state, rng) {
    var squad = state.clubs[state.userClubId].squad;
    squad.forEach(function (p) {
      MG.ensurePlayerAgent(p, state.userClubId);
      var lowMinutes = state.matchdayIndex >= 10 && p.rating >= 72 &&
        (p.minutes || 0) < state.matchdayIndex * 28 && p.injury <= 0;
      var unhappyNow = (p.morale || 60) < 42 || lowMinutes;
      if (unhappyNow && !p.unhappy && rng.chance(0.35)) {
        p.unhappy = true;
        if (MG.addNews) MG.addNews(state, { cat: 'transfer', clubId: state.userClubId,
          title: p.name + ' tidak bahagia di ' + clubName(state.userClubId),
          body: p.name + ' (loyalitas ' + p.loyalty + '/100, agen ' + p.agent.name + ') ' +
            (lowMinutes ? 'jarang dimainkan' : 'moralnya rendah') +
            '. Beri menit bermain, perpanjang kontrak, atau jual sebelum ia meminta pindah terbuka.' });
      }
      if (p.unhappy && !p.transferRequest &&
          (p.transferRequestCooldownMd == null ||
            state.matchdayIndex >= p.transferRequestCooldownMd) &&
          rng.chance(0.3)) {
        // Minta dijual = permintaan saja. TIDAK otomatis transfer-listed;
        // manajer yang memutuskan Setujui/Tolak di Cari Pemain tab Negosiasi.
        p.transferRequest = true;
        p.transferRequestMd = state.matchdayIndex;
        p.morale = clamp((p.morale || 60) - 6, 5, 99);
        if (MG.addNews) MG.addNews(state, { cat: 'transfer', clubId: state.userClubId,
          importance: 'penting', title: p.name + ' meminta dijual',
          body: p.name + ' meminta dijual. Ia BELUM masuk daftar transfer — ' +
            'keputusan di tangan Anda: Setujui di Cari Pemain tab Negosiasi untuk ' +
            'memasukkannya ke daftar jual, atau Tolak (moralnya turun).',
          action: { screen: 'caripemain:utama', label: 'Putuskan' } });
      }
      if (!unhappyNow && p.unhappy && (p.morale || 0) >= 62) {
        p.unhappy = false;
        p.transferRequest = false;
      }
    });
  }

  // Keputusan manajer atas permintaan dijual pemain klub user.
  MG.decideTransferRequest = function (state, playerId, approve) {
    var p = state.clubs[state.userClubId].squad.find(function (x) {
      return x.id === playerId;
    });
    if (!p || !p.transferRequest)
      return { ok: false, msg: 'Tidak ada permintaan dijual dari pemain itu.' };
    if (approve) {
      p.listed = true;
      p.morale = clamp((p.morale || 60) + 4, 5, 99);
      return { ok: true, player: p,
        msg: p.name + ' disetujui: sekarang masuk daftar jual.' };
    }
    p.transferRequest = false;
    p.listed = false;
    p.morale = clamp((p.morale || 60) - 8, 5, 99);
    p.loyalty = clamp((p.loyalty || 60) - 5, 0, 100);
    // Anti spam: permintaan berikutnya paling cepat 8 matchday lagi.
    p.transferRequestCooldownMd = (state.matchdayIndex || 0) + 8;
    return { ok: true, player: p,
      msg: 'Permintaan ' + p.name + ' ditolak. Moral -8, loyalitas -5; ' +
        'ia tidak akan meminta lagi dalam waktu dekat.' };
  };

  // ---- Transfer AI antar klub (anggaran + kebutuhan posisi) ------------------
  MG.aiTransferTickAdvanced = function (state, rng) {
    MG.ensureTransferState(state);
    if (!MG.transferWindowOpen(state)) return 0;
    var info = MG.transferWindowInfo(state);
    var movesWanted = info.isDeadlineDay ? rng.int(1, 3)
      : rng.chance(0.75) ? (rng.chance(0.35) ? 2 : 1) : 0;
    var done = 0;
    for (var i = 0; i < movesWanted; i++) {
      var aiIds = state.leagueIds.filter(function (id) {
        return id !== state.userClubId && state.clubs[id];
      });
      if (aiIds.length < 2) break;
      var buyerId = rng.pick(aiIds);
      var buyerSquad = state.clubs[buyerId].squad;
      // Posisi kebutuhan: jumlah paling sedikit / rating rata-rata terendah.
      var positions = ['GK', 'DF', 'MF', 'FW'].map(function (pos) {
        var list = buyerSquad.filter(function (p) { return p.pos === pos; });
        return { pos: pos, count: list.length,
          avg: list.length ? list.reduce(function (s, p) { return s + p.rating; }, 0) / list.length : 0 };
      }).sort(function (a, b) {
        return (a.count - (POS_MIN[a.pos] || 3)) - (b.count - (POS_MIN[b.pos] || 3)) || a.avg - b.avg;
      });
      var needPos = positions[0].pos;
      var budget = MG.aiTransferBudget(state, buyerId);
      var candidates = [];
      aiIds.filter(function (id) { return id !== buyerId; }).forEach(function (sellerId) {
        var sellerSquad = state.clubs[sellerId].squad;
        if (sellerSquad.length <= 19) return;
        MG.ensureNotForSale(state, sellerId);
        sellerSquad.forEach(function (p) {
          if (p.loanFrom || p.notForSale) return;
          if (positionCount(state, sellerId, p.pos) <= (POS_MIN[p.pos] || 3)) return;
          var score = (p.pos === needPos ? 30 : 0) + p.rating +
            Math.max(0, p.potential - p.rating) * 0.7 -
            (p.age > 31 ? 8 : 0) + (p.listed || p.transferRequest ? 8 : 0);
          candidates.push({ p: p, sellerId: sellerId, score: score });
        });
      });
      candidates.sort(function (a, b) { return b.score - a.score; });
      var chosen = null;
      for (var j = 0; j < Math.min(12, candidates.length); j++) {
        var cand = candidates[j];
        var offer = normalizeOffer({
          fee: 0, wage: MG.wageDemandFor(state, cand.p, buyerId), years: rng.int(2, 4),
          sellOnPct: rng.chance(0.4) ? rng.pick([10, 15, 20]) : 0,
          installmentPct: rng.chance(0.35) ? 50 : 0,
          buyBackFee: cand.p.age <= 23 && rng.chance(0.25)
            ? round50(cand.p.value * rng.range(1.25, 1.7)) : 0,
          buyBackSeasons: 2
        });
        offer.fee = round50(MG.transferAskingPrice(state, cand.sellerId, cand.p, buyerId, offer) *
          rng.range(0.96, info.isDeadlineDay ? 1.1 : 1.03));
        var upfront = offer.fee * (1 - offer.installmentPct / 100);
        if (upfront + MG.agentFeeFor(cand.p, offer.fee, offer.wage) > budget) continue;
        var decision = MG.playerMoveDecision(state, cand.p, cand.sellerId, buyerId, offer.wage);
        if (!decision.ok) continue;
        chosen = { cand: cand, offer: offer };
        break;
      }
      if (!chosen) continue;
      var res = MG.executeTransfer(state, {
        fromClubId: chosen.cand.sellerId, toClubId: buyerId,
        playerId: chosen.cand.p.id, offer: chosen.offer
      });
      if (res.ok) done++;
    }
    return done;
  };

  // Dipanggil weeklyProcess (state.js) setelah matchday berjalan.
  MG.transferWeeklyTick = function (state, rng) {
    MG.ensureTransferState(state);
    expireNegotiations(state, false);
    checkBonuses(state);
    MG.processTransferObligations(state);
    unhappyTick(state, rng);
    // Klub AI mengeksekusi buy-back yang menguntungkan (termasuk dari user).
    if (MG.transferWindowOpen(state)) {
      state.transferMarket.clauses.slice().forEach(function (c) {
        if (c.type !== 'buy-back' || c.status !== 'active') return;
        if (c.beneficiaryClubId === state.userClubId) return;
        if (state.season > c.expiresSeason) { c.status = 'expired'; return; }
        var player = null, currentId = null;
        Object.keys(state.clubs || {}).forEach(function (cid) {
          var found = (state.clubs[cid].squad || []).find(function (p) { return p.id === c.playerId; });
          if (found) { player = found; currentId = cid; }
        });
        if (player && currentId !== c.beneficiaryClubId &&
            c.fee < player.value * 0.88 && rng.chance(0.25)) {
          MG.executeBuyBack(state, c.id);
        }
      });
    }
    syncPendingOffer(state);
  };
  // Awal nextSeason (sebelum statistik direset): bonus musim ini dinilai.
  MG.transferBeforeNextSeason = function (state) {
    MG.ensureTransferState(state);
    checkBonuses(state);
    expireNegotiations(state, true);
  };
  // Setelah musim berganti: cicilan jatuh tempo, klausul kedaluwarsa,
  // anggaran AI disegarkan sebagian.
  MG.transferSeasonTick = function (state) {
    MG.ensureTransferState(state);
    MG.processTransferObligations(state);
    state.transferMarket.clauses.forEach(function (c) {
      if (c.type === 'buy-back' && c.status === 'active' && state.season > c.expiresSeason) {
        c.status = 'expired';
        if (c.beneficiaryClubId === state.userClubId && MG.addNews)
          MG.addNews(state, { cat: 'transfer', clubId: state.userClubId,
            title: 'Klausul buy-back ' + c.playerName + ' kedaluwarsa',
            body: 'Masa berlaku buy-back ' + c.playerName + ' (' + MG.fmtRp(c.fee) + ') habis musim ini.' });
      }
    });
    state.transferMarket.bonuses.forEach(function (b) {
      if (b.status === 'pending' && state.season > b.expiresSeason) b.status = 'expired';
    });
    Object.keys(state.transferMarket.aiBudgets).forEach(function (clubId) {
      var fresh = aiBudgetFor(state, clubId);
      state.transferMarket.aiBudgets[clubId] = Math.round(
        Math.max(state.transferMarket.aiBudgets[clubId] * 0.35, fresh * 0.75));
    });
    syncPendingOffer(state);
  };
  // Ringkasan kewajiban user untuk proyeksi keuangan.
  MG.transferFinanceSummary = function (state) {
    MG.ensureTransferState(state);
    var dueNext = 0, receivableNext = 0, bonusPotential = 0;
    state.transferMarket.obligations.forEach(function (o) {
      if (o.status !== 'pending') return;
      if (o.payerClubId === state.userClubId && o.dueSeason <= state.season + 1) dueNext += o.amount;
      if (o.payeeClubId === state.userClubId && o.dueSeason <= state.season + 1) receivableNext += o.amount;
    });
    state.transferMarket.bonuses.forEach(function (b) {
      if (b.status === 'pending' && b.payerClubId === state.userClubId) bonusPotential += b.amount;
    });
    return {
      obligationsDueNextSeason: dueNext,
      receivablesDueNextSeason: receivableNext,
      bonusPotential: bonusPotential,
      // Cadangan bulanan agar cicilan musim depan tidak mengejutkan.
      monthlyReserve: Math.round((dueNext + bonusPotential * 0.5) / 10)
    };
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = MG;
})(typeof window !== 'undefined' ? window : globalThis);
