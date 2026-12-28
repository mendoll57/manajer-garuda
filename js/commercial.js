// commercial.js — sistem komersial multi-slot + ekonomi V2.4.2.
//
// Slot: sponsor utama (depan jersey), lengan, punggung/kit latihan,
// apparel/kit manufacturer, naming rights stadion, sponsor akademi.
// Masing-masing punya penawaran brand fiktif, negosiasi 75–130% dari
// penawaran awal, durasi, bonus target, dan pembayaran 4 termin/musim.
// Nilai diskalakan financeScale (sublinear, pow 0,9), fanbase, dan
// rating Direktur Komersial — klub Liga 4 dapat penawaran kecil yang
// realistis, klub Eropa besar tidak meledak tak terbatas.
//
// Juga di sini: harga tiket per kompetisi, tiket musiman, strategi
// harga merchandise, hadiah kompetisi per babak, proyeksi keuangan
// bulanan, dan pinjaman dewan sekali semusim sebagai pemulihan.
//
// Kompatibilitas save lama: state.sponsor lama menjadi slot utama,
// state.apparel lama menjadi slot apparel, state.ticketPrice lama
// menjadi harga tiket liga. state.sponsor/state.apparel/state.ticketPrice
// tetap disinkronkan untuk UI/test lama.
(function (root) {
  'use strict';
  var MG = root.MG = root.MG || {};
  var clamp = MG.clamp || function (v, a, b) { return Math.max(a, Math.min(b, v)); };

  // Skala sublinear: rating pemain sudah mencerminkan kekuatan liga,
  // jadi gaji/nilai tidak boleh dikali financeScale penuh (Arsenal dulu
  // gaji Rp520 M/bln). Liga kecil justru naik relatif agar realistis.
  MG.wageScaleFor = function (scale) { return Math.pow(Math.max(0.02, scale || 1), 0.55); };
  // V2.7: eksponen nilai dilandaikan 0,65 → 0,35 agar nilai bintang
  // liga elite tidak meledak dan pemain liga kecil tidak jadi receh.
  MG.valueScaleFor = function (scale) { return Math.pow(Math.max(0.02, scale || 1), 0.35); };
  MG.incomeScaleFor = function (scale) { return Math.pow(Math.max(0.02, scale || 1), 0.9); };
  MG.opsScaleFor = function (scale) { return Math.pow(Math.max(0.02, scale || 1), 0.85); };

  MG.COMMERCIAL_SLOTS = [
    { key: 'main', label: 'Sponsor Utama (Depan Jersey)', factor: 1,
      desc: 'Logo terbesar di depan jersey. Pemasukan komersial terbesar klub.' },
    { key: 'sleeve', label: 'Sponsor Lengan', factor: 0.22,
      desc: 'Logo di lengan jersey, terlihat di siaran dan foto laga.' },
    { key: 'back', label: 'Sponsor Punggung / Kit Latihan', factor: 0.18,
      desc: 'Logo punggung jersey dan kit latihan harian.' },
    { key: 'apparel', label: 'Apparel / Kit Manufacturer', factor: 0.35,
      desc: 'Produsen kit resmi. Selain nilai kontrak, menaikkan penjualan merchandise jersey.' },
    { key: 'stadium', label: 'Naming Rights Stadion', factor: 0.3,
      desc: 'Nama brand melekat di stadion kandang selama kontrak berjalan.' },
    { key: 'academy', label: 'Sponsor Akademi / Partner Resmi', factor: 0.12,
      desc: 'Slot kecil untuk akademi dan partner resmi. Cocok untuk klub divisi bawah.' }
  ];
  var SLOT_BRANDS = {
    main: null, // memakai MG.SPONSORS
    sleeve: [
      { name: 'SinyalCepat', mult: 1.05, years: 2 }, { name: 'KopiLokal', mult: 0.9, years: 2 },
      { name: 'MotorNusa', mult: 1.0, years: 3 }, { name: 'AsuransiAman', mult: 0.95, years: 1 }
    ],
    back: [
      { name: 'RotiPagi', mult: 0.9, years: 2 }, { name: 'BanKuat', mult: 1.05, years: 2 },
      { name: 'AirSegar', mult: 0.95, years: 3 }, { name: 'GadgetKu', mult: 1.1, years: 1 }
    ],
    apparel: null, // memakai MG.APPAREL
    stadium: [
      { name: 'BankArtha Arena', mult: 1.1, years: 3 }, { name: 'KopiNusantara Stadium', mult: 1.0, years: 2 },
      { name: 'OjekKu Arena', mult: 0.95, years: 2 }, { name: 'TokoOnlineID Stadium', mult: 1.05, years: 3 }
    ],
    academy: [
      { name: 'SusuSehat', mult: 0.95, years: 2 }, { name: 'BukuPintar', mult: 0.9, years: 3 },
      { name: 'VitaminAnak', mult: 1.05, years: 2 }, { name: 'SepatuLariKu', mult: 1.0, years: 1 }
    ]
  };
  var TARGETS = ['Finis 10 besar', 'Lolos ke kompetisi kontinental',
    'Rata-rata kehadiran stadion meningkat', 'Promosi / finis zona promosi'];

  function slotDef(key) {
    return MG.COMMERCIAL_SLOTS.find(function (s) { return s.key === key; }) || MG.COMMERCIAL_SLOTS[0];
  }
  MG.commercialSlotDef = slotDef;

  function brandsFor(key) {
    if (key === 'main' && MG.SPONSORS) {
      return MG.SPONSORS.map(function (sp) {
        return { name: sp.name, mult: sp.base / 7.4e9, years: sp.years };
      });
    }
    if (key === 'apparel' && MG.APPAREL) {
      return MG.APPAREL.map(function (ap, i) {
        return { name: ap.name, mult: 0.85 + i * 0.18, years: 2 + (i % 2) };
      });
    }
    return SLOT_BRANDS[key] || [];
  }

  // Nilai dasar slot utama per musim sebelum faktor brand.
  MG.commercialBaseValue = function (state) {
    var club = MG.clubData(state.userClubId);
    var commercial = MG.staffEffects ? MG.staffEffects(state).commercial : 60;
    var exposure = (state.asean && state.asean.qualified) ? 1.12 : 1;
    return 7.4e9 * MG.incomeScaleFor(state.financeScale || 1) *
      (0.5 + (club ? club.fan : 5) * 0.055) * (0.82 + commercial / 260) * exposure;
  };

  function makeOffers(state, key, rng) {
    var def = slotDef(key);
    var base = MG.commercialBaseValue(state) * def.factor;
    return brandsFor(key).map(function (brand, i) {
      var jitter = 1; // deterministik: jangan mengonsumsi RNG karier
      var value = Math.max(10e6, Math.round(base * brand.mult * jitter / 1e6) * 1e6);
      return {
        id: 'com-' + key + '-' + state.season + '-' + state.matchdayIndex + '-' + i,
        slot: key, name: brand.name, years: brand.years,
        baseValue: value,
        bonus: Math.round(value * (0.08 + (i % 3) * 0.04)),
        target: TARGETS[(i + MG.COMMERCIAL_SLOTS.indexOf(def)) % TARGETS.length],
        status: 'offered'
      };
    });
  }

  function syncLegacy(state) {
    var c = state.commercial;
    state.sponsor = c.slots.main || null;
    state.apparel = c.slots.apparel || null;
    state.ticketPrice = c.ticketPrices.liga;
    // sponsorOffers lama = penawaran slot utama (kompatibilitas UI/test).
    state.sponsorOffers = (c.offers.main || []).slice();
  }

  // Pastikan struktur komersial ada; migrasi save lama tanpa kehilangan
  // kontrak aktif. Aman dipanggil berkali-kali (render, sim, migrasi).
  MG.ensureCommercial = function (state) {
    if (!state || typeof state !== 'object') return null;
    if (!state.commercial || typeof state.commercial !== 'object') state.commercial = {};
    var c = state.commercial;
    c.slots = c.slots || {};
    c.offers = c.offers || {};
    MG.COMMERCIAL_SLOTS.forEach(function (def) {
      if (!(def.key in c.slots)) c.slots[def.key] = null;
      if (!Array.isArray(c.offers[def.key])) c.offers[def.key] = [];
    });
    // Migrasi kontrak lama (sekali saja; slot yang sengaja dikosongkan
    // sesudahnya tidak boleh hidup lagi dari field legacy).
    if (!c.legacyMigrated) {
      if (!c.slots.main && state.sponsor && state.sponsor.status === 'active') {
        c.slots.main = state.sponsor;
      }
      if (!c.slots.apparel && state.apparel && state.apparel.status === 'active') {
        c.slots.apparel = state.apparel;
      }
      c.legacyMigrated = true;
    }
    MG.COMMERCIAL_SLOTS.forEach(function (def) {
      var contract = c.slots[def.key];
      if (contract) {
        contract.slot = def.key;
        if (!contract.status) contract.status = 'active';
        if (contract.paidThisSeason == null) contract.paidThisSeason = 0;
        if (contract.years == null) contract.years = 1;
      }
    });
    // Harga tiket per kompetisi; harga lama menjadi harga liga.
    var club = MG.clubData ? MG.clubData(state.userClubId) : null;
    var baseTicket = state.ticketPrice || (club ? club.ticket : 40000) || 40000;
    c.ticketPrices = c.ticketPrices || {};
    if (!c.ticketPrices.liga) c.ticketPrices.liga = baseTicket;
    if (!c.ticketPrices.piala) c.ticketPrices.piala = Math.round(c.ticketPrices.liga * 0.9);
    if (!c.ticketPrices.kontinental) c.ticketPrices.kontinental = Math.round(c.ticketPrices.liga * 1.35);
    if (!c.merchStrategy) c.merchStrategy = 'standar';
    if (c.terminPaid == null) c.terminPaid = 0;
    if (c.tvTerminPaid == null) c.tvTerminPaid = 0;
    if (!c.seasonTicket) c.seasonTicket = null;
    // Penawaran untuk slot kosong yang belum punya penawaran.
    MG.COMMERCIAL_SLOTS.forEach(function (def) {
      var active = c.slots[def.key] && c.slots[def.key].status === 'active';
      var hasOffers = c.offers[def.key].some(function (o) { return o.status === 'offered'; });
      if (!active && !hasOffers && state.clubs && state.clubs[state.userClubId]) {
        c.offers[def.key] = makeOffers(state, def.key, null);
      }
    });
    syncLegacy(state);
    return c;
  };

  MG.createCommercialOffers = function (state, rng) {
    var c = MG.ensureCommercial(state);
    MG.COMMERCIAL_SLOTS.forEach(function (def) {
      var active = c.slots[def.key] && c.slots[def.key].status === 'active';
      if (!active) c.offers[def.key] = makeOffers(state, def.key, rng || null);
    });
    syncLegacy(state);
    return c.offers;
  };

  // API lama: penawaran sponsor utama.
  MG.createSponsorOffers = function (state, rng) {
    MG.createCommercialOffers(state, rng);
    return state.sponsorOffers;
  };

  MG.signCommercialOffer = function (state, slotKey, offerId, negotiatedValue) {
    var c = MG.ensureCommercial(state);
    var def = slotDef(slotKey);
    if (c.slots[def.key] && c.slots[def.key].status === 'active') {
      return { ok: false, msg: 'Kontrak ' + def.label + ' masih aktif.' };
    }
    var offer = (c.offers[def.key] || []).find(function (x) {
      return x.id === offerId && x.status === 'offered';
    });
    if (!offer) return { ok: false, msg: 'Penawaran tidak ditemukan atau sudah kedaluwarsa.' };
    var min = Math.round(offer.baseValue * 0.75), max = Math.round(offer.baseValue * 1.3);
    var value = Math.round(Number(negotiatedValue) || offer.baseValue);
    if (value < min || value > max) {
      return { ok: false, msg: 'Nilai negosiasi di luar rentang yang diterima ' + offer.name +
        ' (' + MG.fmtRp(min) + '–' + MG.fmtRp(max) + '/musim).' };
    }
    offer.status = 'accepted';
    c.slots[def.key] = {
      slot: def.key, name: offer.name, years: offer.years, perSeason: value,
      bonus: offer.bonus, target: offer.target, paidThisSeason: 0, status: 'active'
    };
    c.offers[def.key].forEach(function (x) { if (x.id !== offerId) x.status = 'declined'; });
    syncLegacy(state);
    if (MG.addNews) MG.addNews(state, 'Kontrak ' + def.label + ' dengan ' + offer.name +
      ' disepakati senilai ' + MG.fmtRp(value) + '/musim selama ' + offer.years +
      ' musim. Target: ' + offer.target + '.', 'good');
    return { ok: true, msg: 'Kontrak ' + def.label + ' berhasil ditandatangani.' };
  };

  // API lama: tanda tangan sponsor utama.
  MG.signSponsorOffer = function (state, offerId, negotiatedValue) {
    return MG.signCommercialOffer(state, 'main', offerId, negotiatedValue);
  };

  // Bantu simulasi/test: isi semua slot kosong dengan penawaran terbaik.
  MG.signAllCommercialSlots = function (state) {
    var c = MG.ensureCommercial(state);
    var total = 0;
    MG.COMMERCIAL_SLOTS.forEach(function (def) {
      var active = c.slots[def.key] && c.slots[def.key].status === 'active';
      if (active) { total += c.slots[def.key].perSeason; return; }
      var best = (c.offers[def.key] || []).filter(function (o) { return o.status === 'offered'; })
        .sort(function (a, b) { return b.baseValue - a.baseValue; })[0];
      if (best && MG.signCommercialOffer(state, def.key, best.id, best.baseValue).ok) total += best.baseValue;
    });
    return total;
  };

  MG.commercialPerSeason = function (state) {
    var c = MG.ensureCommercial(state);
    return MG.COMMERCIAL_SLOTS.reduce(function (sum, def) {
      var contract = c.slots[def.key];
      return sum + (contract && contract.status === 'active' ? contract.perSeason : 0);
    }, 0);
  };
  MG.emptyCommercialSlots = function (state) {
    var c = MG.ensureCommercial(state);
    return MG.COMMERCIAL_SLOTS.filter(function (def) {
      return !(c.slots[def.key] && c.slots[def.key].status === 'active');
    });
  };

  // Akhir musim: kurangi durasi, tandai kedaluwarsa + berita, bonus target.
  MG.commercialSeasonEnd = function (state, pos) {
    var c = MG.ensureCommercial(state);
    MG.COMMERCIAL_SLOTS.forEach(function (def) {
      var contract = c.slots[def.key];
      if (!contract || contract.status !== 'active') return;
      var targetMet = contract.target === 'Finis 10 besar' ? pos <= 10
        : contract.target === 'Lolos ke kompetisi kontinental' ? pos <= 3
        : contract.target === 'Promosi / finis zona promosi' ? pos <= 3 : true;
      if (targetMet && contract.bonus > 0) {
        state.balance += contract.bonus;
        if (MG.logFinance) MG.logFinance(state, 'Bonus performa ' + def.label + ' (' + contract.name + ')', contract.bonus);
      }
    });
  };
  MG.commercialNextSeason = function (state, rng) {
    var c = MG.ensureCommercial(state);
    MG.COMMERCIAL_SLOTS.forEach(function (def) {
      var contract = c.slots[def.key];
      if (!contract || contract.status !== 'active') return;
      contract.years--;
      contract.paidThisSeason = 0;
      if (contract.years <= 0) {
        contract.status = 'expired';
        if (MG.addNews) MG.addNews(state, 'Kontrak ' + def.label + ' dengan ' + contract.name +
          ' berakhir. Negosiasikan kontrak baru di menu Keuangan/Komersial.', 'warn');
        c.slots[def.key] = null;
      }
    });
    c.terminPaid = 0;
    c.tvTerminPaid = 0;
    c.seasonTicket = null;
    MG.createCommercialOffers(state, rng || null);
    syncLegacy(state);
  };

  // ---- Tiket per kompetisi + tiket musiman ----
  MG.ticketPriceFor = function (state, compType) {
    var c = MG.ensureCommercial(state);
    if (compType === 'piala') return c.ticketPrices.piala;
    if (compType === 'asean' || compType === 'kontinental') return c.ticketPrices.kontinental;
    return c.ticketPrices.liga;
  };
  MG.setTicketPrices = function (state, prices) {
    var c = MG.ensureCommercial(state);
    var club = MG.clubData(state.userClubId);
    var reference = club ? club.ticket : c.ticketPrices.liga;
    ['liga', 'piala', 'kontinental'].forEach(function (key) {
      var v = Math.round(Number(prices && prices[key]) || 0);
      if (v > 0) c.ticketPrices[key] = clamp(v, 5000, Math.max(50000, reference * 4));
    });
    syncLegacy(state);
    return c.ticketPrices;
  };
  MG.seasonTicketEstimate = function (state) {
    var c = MG.ensureCommercial(state);
    var club = MG.clubData(state.userClubId);
    var homeLeague = Math.max(6, Math.floor((state.leagueIds || []).length / 1) - 1);
    var demand = clamp(0.10 + (club ? club.fan : 5) * 0.018 +
      (state.facilities ? state.facilities.stadium * 0.01 : 0), 0.08, 0.42);
    var seats = Math.round((club ? club.cap : 10000) * demand);
    var price = Math.round(c.ticketPrices.liga * homeLeague * 0.75);
    return { seats: seats, pricePerSeat: price, total: seats * price, homeLeagueMatches: homeLeague };
  };
  MG.sellSeasonTickets = function (state) {
    var c = MG.ensureCommercial(state);
    if (c.seasonTicket && c.seasonTicket.season === state.season) {
      return { ok: false, msg: 'Tiket musiman musim ini sudah dijual.' };
    }
    if (state.matchdayIndex > 8) {
      return { ok: false, msg: 'Penjualan tiket musiman hanya di awal musim (sebelum pekan 9).' };
    }
    var est = MG.seasonTicketEstimate(state);
    c.seasonTicket = { season: state.season, sold: est.seats, amount: est.total, pricePerSeat: est.pricePerSeat };
    state.balance += est.total;
    if (MG.logFinance) MG.logFinance(state, 'Penjualan tiket musiman (' + MG.fmtNum(est.seats) + ' kursi, diskon 25%)', est.total);
    if (MG.addNews) MG.addNews(state, 'Tiket musiman terjual ' + MG.fmtNum(est.seats) +
      ' kursi, pemasukan di muka ' + MG.fmtRp(est.total) + '.', 'good');
    return { ok: true, msg: 'Tiket musiman terjual: ' + MG.fmtRp(est.total) + ' masuk kas.' };
  };

  // ---- Merchandise ----
  MG.MERCH_STRATEGIES = {
    terjangkau: { label: 'Terjangkau', priceMult: 0.75, volumeMult: 1.45,
      desc: 'Harga murah, volume penjualan tinggi, margin tipis.' },
    standar: { label: 'Standar', priceMult: 1, volumeMult: 1,
      desc: 'Seimbang antara harga dan volume.' },
    premium: { label: 'Premium', priceMult: 1.5, volumeMult: 0.62,
      desc: 'Harga mahal, volume turun, margin per unit tinggi.' }
  };
  MG.merchMultiplier = function (state) {
    var c = MG.ensureCommercial(state);
    var strategy = MG.MERCH_STRATEGIES[c.merchStrategy] || MG.MERCH_STRATEGIES.standar;
    var apparelBoost = c.slots.apparel && c.slots.apparel.status === 'active' ? 1.3 : 1;
    var star = 1;
    var squad = state.clubs && state.clubs[state.userClubId] ? state.clubs[state.userClubId].squad : [];
    var best = squad.reduce(function (m, p) { return Math.max(m, p.rating || 0); }, 0);
    if (best >= 82) star = 1.18; else if (best >= 78) star = 1.1;
    return strategy.priceMult * strategy.volumeMult * apparelBoost * star;
  };
  MG.setMerchStrategy = function (state, key) {
    var c = MG.ensureCommercial(state);
    if (!MG.MERCH_STRATEGIES[key]) return { ok: false, msg: 'Strategi merchandise tidak dikenal.' };
    c.merchStrategy = key;
    return { ok: true, msg: 'Strategi merchandise: ' + MG.MERCH_STRATEGIES[key].label + '.' };
  };

  // ---- Hak siar, operasional, hadiah kompetisi ----
  MG.tvIncomePerSeason = function (state) {
    var club = MG.clubData(state.userClubId);
    var fan = club ? club.fan : 5;
    if (MG.isIndonesia && MG.isIndonesia(state)) {
      if (state.division === 1) return (10 + fan * 0.6) * 1e9;
      if (state.division === 2) return 4.5e9;
      if (state.division === 3) return 2.6e9;
      return 0.9e9; // Liga 4: hak siar kecil tapi nyata
    }
    return (10 + fan * 0.6) * 1e9 * MG.incomeScaleFor(state.financeScale || 1);
  };
  MG.monthlyOpsCost = function (state) {
    var fx = MG.staffEffects ? MG.staffEffects(state) : { opsCostMult: 1 };
    var fac = state.facilities || { training: 2, academy: 2 };
    return Math.round((500e6 + fac.training * 50e6 + fac.academy * 35e6) *
      MG.opsScaleFor(state.financeScale || 1) * fx.opsCostMult);
  };
  // Hadiah partisipasi per babak + bonus juara, diskalakan financeScale.
  MG.competitionPrize = function (state, compType, round, isWinner) {
    var scale = MG.incomeScaleFor(state.financeScale || 1);
    var roundFactor = [1, 1.6, 2.6, 4.2, 6][clamp((round || 1) - 1, 0, 4)];
    if (compType === 'asean' || compType === 'kontinental') {
      return Math.round((isWinner ? 4e9 : 0.6e9 * roundFactor) * scale);
    }
    return Math.round((isWinner ? 2.5e9 : 0.35e9 * roundFactor) * scale);
  };

  // ---- Proyeksi keuangan bulanan (transparansi UI) ----
  MG.financeProjection = function (state) {
    var c = MG.ensureCommercial(state);
    var wages = MG.monthlyWageBill ? MG.monthlyWageBill(state, state.userClubId) : 0;
    var ops = MG.monthlyOpsCost(state);
    var academy = MG.academyMonthlyCost ? MG.academyMonthlyCost(state) : { total: 0, wages: 0, ops: 0, sponsorCover: 0 };
    var fx = MG.staffEffects ? MG.staffEffects(state) : { merchMult: 1 };
    var club = MG.clubData(state.userClubId);
    var merchMonthly = Math.round((club ? club.fan : 5) * 40e6 *
      MG.opsScaleFor(state.financeScale || 1) * fx.merchMult *
      (0.7 + (state.facilities ? state.facilities.commercial : 2) * 0.12) * MG.merchMultiplier(state));
    var commercialMonthly = Math.round(MG.commercialPerSeason(state) / 10);
    var tvMonthly = Math.round(MG.tvIncomePerSeason(state) / 10);
    // Estimasi tiket: ~2 laga kandang/bulan, okupansi kasar 35%.
    var ticketMonthly = Math.round((club ? club.cap : 10000) * 0.35 * c.ticketPrices.liga * 2);
    var transferFin = MG.transferFinanceSummary ? MG.transferFinanceSummary(state)
      : { obligationsDueNextSeason: 0, receivablesDueNextSeason: 0, bonusPotential: 0, monthlyReserve: 0 };
    var income = merchMonthly + commercialMonthly + tvMonthly + ticketMonthly;
    var expense = wages + ops + academy.total + transferFin.monthlyReserve;
    var empty = MG.emptyCommercialSlots(state);
    var suggestions = [];
    if (empty.length) suggestions.push('Isi ' + empty.length + ' slot komersial kosong (' +
      empty.map(function (s) { return s.label; }).join(', ') + ') di menu Keuangan.');
    if (!c.seasonTicket && state.matchdayIndex <= 8) suggestions.push('Jual tiket musiman untuk pemasukan di muka.');
    if (income < expense) suggestions.push('Proyeksi minus: pertimbangkan jual pemain bergaji besar, ' +
      'naikkan harga tiket secara wajar, atau strategi merchandise premium.');
    if (state.balance < 0) suggestions.push('Saldo minus: pinjaman dewan tersedia sekali semusim di menu Keuangan.');
    if (transferFin.obligationsDueNextSeason > 0) suggestions.push('Cicilan transfer ' +
      MG.fmtRp(transferFin.obligationsDueNextSeason) + ' jatuh tempo musim depan; cadangan ' +
      MG.fmtRp(transferFin.monthlyReserve) + '/bulan sudah masuk proyeksi.');
    if (transferFin.receivablesDueNextSeason > 0) suggestions.push('Piutang cicilan transfer ' +
      MG.fmtRp(transferFin.receivablesDueNextSeason) + ' masuk musim depan.');
    return {
      wages: wages, ops: ops, academyMonthly: academy.total,
      academyWages: academy.wages, academyOps: academy.ops,
      academySponsorCover: academy.sponsorCover, merchMonthly: merchMonthly,
      commercialMonthly: commercialMonthly, tvMonthly: tvMonthly,
      ticketMonthly: ticketMonthly, incomeMonthly: income,
      expenseMonthly: expense, netMonthly: income - expense,
      transferObligationsDue: transferFin.obligationsDueNextSeason,
      transferReceivablesDue: transferFin.receivablesDueNextSeason,
      transferBonusPotential: transferFin.bonusPotential,
      transferMonthlyReserve: transferFin.monthlyReserve,
      emptySlots: empty.map(function (s) { return s.key; }),
      suggestions: suggestions
    };
  };

  // ---- Pinjaman dewan (pemulihan, sekali semusim) ----
  MG.boardLoanStatus = function (state) {
    var used = state.loanUsedSeason === state.season;
    var wages = MG.monthlyWageBill ? MG.monthlyWageBill(state, state.userClubId) : 0;
    var cap = Math.round(Math.max(3 * wages, 2 * MG.monthlyOpsCost(state)));
    return { available: !used && state.balance < 0, used: used, cap: cap,
             outstanding: state.boardLoan ? state.boardLoan.amount : 0 };
  };
  MG.requestBoardLoan = function (state) {
    var status = MG.boardLoanStatus(state);
    if (status.used) return { ok: false, msg: 'Pinjaman dewan sudah dipakai musim ini.' };
    if (state.balance >= 0) return { ok: false, msg: 'Pinjaman dewan hanya saat saldo minus.' };
    var amount = Math.min(status.cap, Math.round(Math.abs(state.balance) * 1.2));
    state.balance += amount;
    state.loanUsedSeason = state.season;
    state.boardLoan = { amount: amount, repay: Math.round(amount * 1.1), season: state.season };
    state.confidence = clamp((state.confidence == null ? 70 : state.confidence) - 12, 0, 100);
    if (MG.logFinance) MG.logFinance(state, 'Pinjaman dewan (dibayar 110% musim depan)', amount);
    if (MG.addNews) MG.addNews(state, 'Dewan menyuntikkan pinjaman ' + MG.fmtRp(amount) +
      ' agar klub tetap beroperasi. Kepercayaan dewan turun; pinjaman dibayar 110% musim depan.', 'warn');
    return { ok: true, msg: 'Pinjaman dewan ' + MG.fmtRp(amount) + ' masuk kas.' };
  };
  MG.repayBoardLoan = function (state) {
    if (!state.boardLoan) return 0;
    var repay = state.boardLoan.repay || state.boardLoan.amount;
    state.balance -= repay;
    if (MG.logFinance) MG.logFinance(state, 'Pembayaran pinjaman dewan (110%)', -repay);
    if (MG.addNews) MG.addNews(state, 'Pinjaman dewan dibayar ' + MG.fmtRp(repay) + '.', 'info');
    state.boardLoan = null;
    return repay;
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = MG;
})(typeof window !== 'undefined' ? window : globalThis);
