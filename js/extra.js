// extra.js — posisi detail, atribut & skill, tim A/B/C, reputasi staff,
// sponsor di dalam game, bonus target, penghargaan, dan trofi SVG orisinal.
// Dimuat setelah state.js; memperluas fungsi inti tanpa mengubah bentuk save lama.
(function (root) {
  'use strict';
  var MG = root.MG, clamp = MG.clamp;

  function hash(s) { var h = 2166136261; s = String(s); for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function seed(p, salt) { return hash(p.id + '|' + p.name + '|' + salt); }

  // ---------- Posisi detail ----------
  MG.DPOS = { GK: ['GK'], DF: ['CB', 'CB', 'LB', 'RB'], MF: ['DMF', 'CMF', 'CMF', 'AMF', 'LMF', 'RMF'], FW: ['ST', 'ST', 'SS', 'LWF', 'RWF'] };
  MG.dpos = function (p) { var l = MG.DPOS[p.pos]; return p.dpos || l[seed(p, 'pos') % l.length]; };

  // [posisi, x%, y%] per slot, urutan sama dengan MG.FORMATIONS.
  var GK = ['GK', 50, 91];
  var B4 = [['LB', 13, 72], ['CB', 37, 76], ['CB', 63, 76], ['RB', 87, 72]];
  var B3 = [['CB', 25, 75], ['CB', 50, 78], ['CB', 75, 75]];
  MG.SHAPES = {
    '4-3-3': [GK].concat(B4, [['CMF', 27, 47], ['DMF', 50, 57], ['CMF', 73, 47], ['LWF', 16, 22], ['ST', 50, 13], ['RWF', 84, 22]]),
    '4-2-3-1': [GK].concat(B4, [['DMF', 35, 57], ['DMF', 65, 57], ['LMF', 15, 33], ['AMF', 50, 35], ['RMF', 85, 33], ['ST', 50, 13]]),
    '4-4-2': [GK].concat(B4, [['LMF', 13, 42], ['CMF', 37, 50], ['CMF', 63, 50], ['RMF', 87, 42], ['ST', 36, 16], ['ST', 64, 16]]),
    '3-5-2': [GK].concat(B3, [['LMF', 11, 45], ['CMF', 32, 46], ['DMF', 50, 59], ['CMF', 68, 46], ['RMF', 89, 45], ['ST', 38, 15], ['SS', 62, 23]]),
    '3-4-3': [GK].concat(B3, [['LMF', 13, 46], ['CMF', 37, 52], ['CMF', 63, 52], ['RMF', 87, 46], ['LWF', 18, 21], ['ST', 50, 13], ['RWF', 82, 21]]),
    '5-3-2': [GK, ['LB', 9, 65], ['CB', 29, 75], ['CB', 50, 78], ['CB', 71, 75], ['RB', 91, 65], ['CMF', 27, 45], ['DMF', 50, 55], ['CMF', 73, 45], ['ST', 37, 16], ['SS', 63, 23]],
    '4-1-4-1': [GK].concat(B4, [['DMF', 50, 61], ['LMF', 13, 38], ['CMF', 37, 41], ['CMF', 63, 41], ['RMF', 87, 38], ['ST', 50, 14]]),
    '4-3-2-1': [GK].concat(B4, [['CMF', 25, 55], ['DMF', 50, 60], ['CMF', 75, 55], ['AMF', 33, 32], ['AMF', 67, 32], ['ST', 50, 13]])
  };

  // ---------- Atribut & skill ----------
  MG.ATTRS = { pac: 'Kecepatan', sho: 'Tembakan', pas: 'Umpan', dri: 'Dribel', def: 'Bertahan', phy: 'Fisik' };
  var PROFILE = {
    GK: [-12, -35, -8, -18, 6, 2], CB: [-5, -18, -7, -10, 6, 5], LB: [5, -13, -1, 0, 2, -1], RB: [5, -13, -1, 0, 2, -1],
    DMF: [-3, -8, 2, -2, 4, 3], CMF: [0, -3, 5, 2, -3, 0], AMF: [1, 2, 6, 5, -14, -5], LMF: [5, -2, 2, 4, -8, -3], RMF: [5, -2, 2, 4, -8, -3],
    LWF: [8, 1, 0, 6, -20, -5], RWF: [8, 1, 0, 6, -20, -5], SS: [3, 4, 3, 4, -20, -4], ST: [2, 7, -5, 0, -22, 3]
  };
  MG.attrs = function (p) {
    var prof = PROFILE[MG.dpos(p)], out = {};
    Object.keys(MG.ATTRS).forEach(function (k, i) {
      out[k] = clamp(p.rating + prof[i] + (seed(p, k) % 9) - 4 + ((p.boost || {})[k] || 0), 20, 99);
    });
    return out;
  };
  MG.SKILLS = {
    'Refleks Kilat': ['GK'], 'Penjaga Area': ['GK'], 'Tekel Bersih': ['CB', 'LB', 'RB', 'DMF'], 'Duel Udara': ['CB', 'ST'],
    'Umpan Silang': ['LB', 'RB', 'LMF', 'RMF', 'LWF', 'RWF'], 'Playmaker': ['DMF', 'CMF', 'AMF'], 'Tembakan Jauh': ['CMF', 'AMF', 'SS'],
    'Dribel Lincah': ['AMF', 'LWF', 'RWF', 'SS'], 'Finisher': ['ST', 'SS'], 'Bola Mati': ['CMF', 'AMF', 'LMF', 'RMF'], 'Kapten': ['CB', 'DMF', 'CMF']
  };
  function learnSkill(p, rnd) {
    p.skills = p.skills || [];
    var pool = Object.keys(MG.SKILLS).filter(function (k) { return MG.SKILLS[k].indexOf(MG.dpos(p)) >= 0 && p.skills.indexOf(k) < 0; });
    if (!pool.length || p.skills.length >= 3) return null;
    var s = pool[rnd % pool.length]; p.skills.push(s); return s;
  }

  // Cocok/tidaknya posisi detail dan skill memengaruhi rating efektif.
  var baseEff = MG.effRating;
  MG.effRating = function (p, slot, detail) {
    var r = baseEff(p, slot) + (p.skills ? p.skills.length * 0.5 : 0);
    if (detail && p.pos === slot && MG.dpos(p) !== detail) r -= 1.2;
    return r;
  };

  // ---------- Tim A / B / C ----------
  MG.TEAM_NAMES = { A: 'Tim A (terkuat)', B: 'Tim B (rotasi)', C: 'Tim C (pemuda)' };
  MG.COMP_NAMES = { liga: 'Liga', piala: 'Piala domestik', kontinental: 'Kontinental' };
  MG.teamFor = function (state, type) { return (state.compTeam || {})[type] || 'A'; };
  // Pemain yang diprioritaskan untuk tim tertentu; sisanya tetap jadi cadangan.
  MG.teamPool = function (state, squad, team, formation) {
    if (team === 'A') return squad;
    var fit = squad.filter(function (p) { return p.injury <= 0 && p.suspension <= 0; }), out;
    if (team === 'B') {
      var first = {}; MG.pickXI(fit, formation).xi.forEach(function (e) { first[e.player.id] = 1; });
      out = fit.filter(function (p) { return !first[p.id]; });
    } else out = fit.filter(function (p) { return p.age <= 23; });
    // Lengkapi bila kurang dari 16 orang atau tanpa kiper.
    var has = {}; out.forEach(function (p) { has[p.id] = 1; });
    fit.slice().sort(function (a, b) { return a.age - b.age; }).forEach(function (p) {
      var needGk = p.pos === 'GK' && !out.some(function (x) { return x.pos === 'GK'; });
      if (!has[p.id] && (out.length < 16 || needGk)) { out.push(p); has[p.id] = 1; }
    });
    return out;
  };

  // ---------- Staff: reputasi & keahlian ----------
  MG.STAFF_SKILLS = {
    commercial: 'Negosiator Ulung', headcoach: 'Ahli Taktik', assistant: 'Motivator', gkcoach: 'Spesialis Kiper', fitness: 'Ilmu Olahraga',
    physio: 'Rehabilitasi Cepat', scout: 'Jaringan Global', academy: 'Pencetak Bintang', analyst: 'Mahadata', ops: 'Efisiensi'
  };
  MG.staffInfo = function (st) {
    var stars = clamp(Math.round((st.rating - 40) / 11) + (seed({ id: st.id, name: st.name }, 'rep') % 3) - 1, 1, 5);
    var special = seed({ id: st.id, name: st.name }, 'skill') % 3 === 0 || stars >= 4;
    return { rep: stars, skill: special ? MG.STAFF_SKILLS[st.role] : null, effective: clamp(st.rating + (stars - 3) * 2 + (special ? 4 : 0), 30, 99) };
  };
  var baseStaff = MG.staffEffects;
  MG.staffEffects = function (state) {
    var copy = {};
    Object.keys(state.staff).forEach(function (k) { copy[k] = Object.assign({}, state.staff[k], { rating: MG.staffInfo(state.staff[k]).effective }); });
    var view = Object.assign({}, state, { staff: copy });
    return baseStaff(view);
  };

  // ---------- Sponsor (diurus di dalam game oleh Direktur Komersial) ----------
  function offersFor(state, kind) {
    var club = MG.clubData(state.userClubId), com = MG.staffInfo(state.staff.commercial);
    var list = kind === 'sponsor' ? MG.SPONSORS : MG.APPAREL;
    var mult = Math.pow(club.econ, 0.8) * (kind === 'sponsor' ? 0.45 + club.fan * 0.06 : 0.6 + club.fan * 0.08) *
      (0.6 + com.effective / 160 + com.rep * 0.04);
    var count = kind === 'sponsor' ? (com.rep >= 4 ? 4 : 3) : 3;
    var start = hash(state.season + kind + state.userClubId) % list.length, size = state.leagueIds.length;
    var out = [];
    for (var i = 0; i < Math.min(count, list.length); i++) {
      var s = list[(start + i) % list.length];
      var per = Math.round(s.base * mult / 1e6) * 1e6;
      var target = clamp(state.board.targetPos + 2 - i * 2, 1, size);
      out.push({ idx: (start + i) % list.length, name: s.name, note: s.note, years: s.years || 2, perSeason: Math.round(per * (1 + i * 0.08)),
        targetPos: target, bonus: Math.round(per * (0.1 + i * 0.07)) });
    }
    return out;
  }
  MG.sponsorOffers = offersFor;
  MG.signSponsor = function (state, kind, idx) {
    if (kind !== 'sponsor' && kind !== 'apparel') return { ok: false, msg: 'Jenis kontrak tidak dikenal.' };
    if (state[kind]) return { ok: false, msg: 'Kontrak yang berjalan belum habis.' };
    var o = offersFor(state, kind).find(function (x) { return x.idx === idx; });
    if (!o) return { ok: false, msg: 'Tawaran tidak tersedia.' };
    state[kind] = { name: o.name, years: o.years, perSeason: o.perSeason, targetPos: o.targetPos, bonus: o.bonus, paidThisSeason: 0 };
    MG.addNews(state, state.staff.commercial.name + ' menutup kontrak ' + o.name + ': ' + MG.fmtRp(o.perSeason) + '/musim.', 'good');
    return { ok: true, msg: 'Kontrak ' + o.name + ' diteken.' };
  };
  var baseCareer = MG.newCareer;
  MG.newCareer = function (opts) {
    var s = baseCareer(opts);
    s.sponsor = null; s.apparel = null; s.compTeam = { liga: 'A', piala: 'B', kontinental: 'A' }; s.awards = []; s.fairPlay = {};
    MG.addNews(s, 'Belum ada sponsor dan apparel. Buka Klub > Sponsor untuk memilih tawaran dari Direktur Komersial.', 'offer');
    return s;
  };

  // ---------- Penghargaan & bonus ----------
  MG.cardTally = function (state, res) {
    state.fairPlay = state.fairPlay || {};
    [res.homeId, res.awayId].forEach(function (id) { if (state.leagueIds.indexOf(id) >= 0) state.fairPlay[id] = state.fairPlay[id] || 0; });
    (res.cards || []).forEach(function (c) { if (state.fairPlay[c.clubId] != null) state.fairPlay[c.clubId] += c.red ? 3 : 1; });
  };
  function best(list, score) { var top = null, v = -1e9; list.forEach(function (x) { var s = score(x); if (s > v) { v = s; top = x; } }); return top; }
  var baseEnd = MG.endSeason;
  MG.endSeason = function (state, rng) {
    baseEnd(state, rng);
    var sum = state.seasonSummary, league = [], world = [];
    Object.keys(state.clubs).forEach(function (id) {
      state.clubs[id].squad.forEach(function (p) {
        var row = { p: p, clubId: id };
        world.push(row); if (state.leagueIds.indexOf(id) >= 0) league.push(row);
      });
    });
    var add = function (type, title, winner, clubId) { state.awards.unshift({ season: state.season, type: type, title: title, winner: winner, clubId: clubId }); };
    state.awards = state.awards || [];
    var played = league.filter(function (x) { return x.p.apps >= 10; });
    var scorer = best(league.filter(function (x) { return x.p.goals > 0; }), function (x) { return x.p.goals; });
    var mvp = best(played, function (x) { return x.p.rating + x.p.goals * 0.8 + x.p.apps * 0.05; });
    var young = best(played.filter(function (x) { return x.p.age <= 21; }), function (x) { return x.p.rating + x.p.goals * 0.8; });
    var keeper = best(played.filter(function (x) { return x.p.pos === 'GK'; }), function (x) { return x.p.rating + x.p.apps * 0.1; });
    // Ballon d'Or dinilai dari semua pemain yang skuatnya disimulasikan di save ini.
    var ballon = best(world.filter(function (x) { return x.p.apps >= 10; }), function (x) { return x.p.rating * 1.5 + x.p.goals * 0.5; });
    if (scorer) add('boot', 'Top Skor ' + sum.leagueName, scorer.p.name + ' (' + scorer.p.goals + ' gol)', scorer.clubId);
    if (mvp) add('star', 'Pemain Terbaik ' + sum.leagueName, mvp.p.name, mvp.clubId);
    if (young) add('star', 'Pemain Muda Terbaik', young.p.name, young.clubId);
    if (keeper) add('glove', 'Kiper Terbaik', keeper.p.name, keeper.clubId);
    if (ballon) add('ball', "Ballon d'Or", ballon.p.name, ballon.clubId);
    var fair = best(Object.keys(state.fairPlay || {}), function (id) { return -state.fairPlay[id]; });
    if (fair) add('shield', 'Tim Fair Play', MG.clubData(fair).name, fair);
    var mine = state.awards.filter(function (a) { return a.season === state.season && a.clubId === state.userClubId; });
    if (mine.length) {
      var reward = Math.round(mine.length * 5e8 * MG.clubData(state.userClubId).econ);
      state.balance += reward; MG.logFinance(state, 'Hadiah penghargaan', reward);
    }
    // Bonus target dewan dan sponsor.
    if (sum.targetMet) {
      var bonus = Math.round(3e9 * MG.clubData(state.userClubId).econ);
      state.balance += bonus; MG.logFinance(state, 'Bonus target dewan', bonus);
      MG.addNews(state, 'Target tercapai, dewan mencairkan bonus ' + MG.fmtRp(bonus) + '.', 'good');
    }
    ['sponsor', 'apparel'].forEach(function (k) {
      var c = state[k];
      if (c && c.bonus && sum.position <= c.targetPos) {
        state.balance += c.bonus; MG.logFinance(state, 'Bonus performa ' + c.name, c.bonus);
      }
    });
  };

  // ---------- Perkembangan & pensiun ----------
  MG.retireAge = function (p) { return p.retireAge || 33 + (seed(p, 'retire') % 8); };
  MG.seasonGrowth = function (state, p, rng, clubId) {
    var mine = clubId === state.userClubId, age = p.age;
    var played = p.apps >= 15 ? 1 : p.apps >= 5 ? 0.6 : 0.3;
    if (age <= 23 && p.rating < p.potential) {
      var gain = Math.min(p.potential - p.rating, Math.round(rng.range(1, 4) * played + (mine ? (state.facilities.training - 2) * 0.4 : 0)));
      if (gain > 0) {
        p.rating += gain;
        p.boost = p.boost || {};
        var k = Object.keys(MG.ATTRS)[rng.int(0, 5)]; p.boost[k] = Math.min(8, (p.boost[k] || 0) + 1);
        if (rng.chance(0.25 * played)) {
          var sk = learnSkill(p, rng.int(0, 999));
          if (sk && mine) MG.addNews(state, p.name + ' menguasai skill baru: ' + sk + '.', 'good');
        }
      }
    } else if (age >= 31) p.rating = Math.max(45, p.rating - rng.int(0, age >= 34 ? 3 : 1));
  };

  // ---------- Trofi SVG orisinal ----------
  var CUP = '<path d="M20 8h24v10c0 9-5 15-12 15s-12-6-12-15z"/><path d="M20 12h-8c0 8 4 12 10 12M44 12h8c0 8-4 12-10 12" fill="none" stroke="currentColor" stroke-width="3"/><path d="M29 33h6v11h-6zM22 44h20v5H22zM18 51h28v7H18z"/>';
  var ART = {
    cup: CUP,
    ball: '<circle cx="32" cy="22" r="16"/><path d="M32 14l8 6-3 9H27l-3-9z" fill="#0B0F0E"/><path d="M28 39h8l3 11H25zM18 51h28v7H18z"/>',
    boot: '<path d="M16 12h12l4 14 16 7c4 2 5 5 5 9H14V30z"/><path d="M15 43h6v5h-6zm12 0h6v5h-6zm12 0h6v5h-6zM18 51h28v7H18z"/>',
    star: '<path d="M32 6l7 14 15 2-11 11 3 16-14-8-14 8 3-16L10 22l15-2z"/><path d="M18 51h28v7H18z"/>',
    glove: '<path d="M18 26V14a3 3 0 016 0v10h2V9a3 3 0 016 0v15h2V11a3 3 0 016 0v15h2v-7a3 3 0 016 0v17c0 8-6 13-14 13s-14-5-14-13z"/><path d="M18 51h28v7H18z"/>',
    shield: '<path d="M32 6l18 7v14c0 11-8 17-18 21-10-4-18-10-18-21V13z"/><path d="M23 26l7 7 12-13" fill="none" stroke="#0B0F0E" stroke-width="4"/><path d="M18 51h28v7H18z"/>'
  };
  MG.trophySvg = function (type, size) {
    return '<svg viewBox="0 0 64 64" width="' + (size || 40) + '" height="' + (size || 40) + '" fill="currentColor" aria-hidden="true" style="color:var(--warn);flex:none">' + (ART[type] || ART.cup) + '</svg>';
  };
})(typeof window !== 'undefined' ? window : globalThis);
