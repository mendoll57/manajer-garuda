// generate.js — generator pemain & staff dengan kalibrasi rating realistis.
// Liga 1: inti skuat 62-82, bintang ASEAN 80-86, 90+ praktis tidak ada.
(function (root) {
  'use strict';
  var MG = root.MG = root.MG || {};
  var clamp = MG.clamp;

  MG.playerName = function (rng, used) {
    for (var i = 0; i < 40; i++) {
      var n = rng.pick(MG.FIRST_NAMES) + ' ' + rng.pick(MG.LAST_NAMES);
      if (!used || !used[n]) { if (used) used[n] = 1; return n; }
    }
    return rng.pick(MG.FIRST_NAMES) + ' ' + rng.pick(MG.LAST_NAMES) + ' ' + rng.int(2, 99);
  };

  // Gaji bulanan dari rating x faktor ekonomi liga (Indonesia=1, Premier League=26).
  // Indonesia: 65→~Rp35jt, 72→~Rp112jt, 78→~Rp300jt. Bintang Eropa 90 di Inggris
  // sekitar Rp 8-9 Miliar/bulan, sekelas gaji nyata pemain top.
  MG.wageFor = function (rating, age, econ) {
    var base = 35e6 * Math.pow(1.16, rating - 65) * Math.pow(econ || 1, 0.7);
    if (age <= 20) base *= 0.45; else if (age >= 33) base *= 0.8;
    return Math.round(base / 1e6) * 1e6;
  };
  // Nilai pasar: rating, umur, potensial, faktor ekonomi liga klub pemilik.
  MG.valueFor = function (p, econ) {
    var base = 250e6 * Math.pow(1.5, p.rating - 60) * Math.pow(econ || 1, 0.72);
    var ageF = p.age <= 21 ? 1.5 : p.age <= 25 ? 1.35 : p.age <= 28 ? 1.1 : p.age <= 31 ? 0.75 : p.age <= 34 ? 0.4 : 0.18;
    var potF = 1 + Math.max(0, p.potential - p.rating) * 0.06;
    return Math.round(base * ageF * potF / 50e6) * 50e6;
  };

  MG.makePlayer = function (rng, opts) {
    opts = opts || {};
    var strength = opts.strength || 70;
    var role = opts.role || 'squad'; // star|starter|squad|youth
    var age, rating;
    if (role === 'youth') { age = rng.int(16, 19); rating = clamp(rng.gauss(strength - 13, 3), 50, 70); }
    else if (role === 'star') { age = rng.int(24, 31); rating = clamp(rng.gauss(strength + 4.5, 1.6), 52, 95); }
    else if (role === 'starter') { age = rng.int(21, 32); rating = clamp(rng.gauss(strength + 0.5, 2.4), 50, 93); }
    else { age = rng.int(19, 34); rating = clamp(rng.gauss(strength - 4, 2.8), 46, 90); }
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
      injury: 0, suspension: 0, yellow: 0,
      contract: rng.int(1, 4), homegrown: !!opts.homegrown, youth: role === 'youth',
      apps: 0, goals: 0, minutes: 0, wage: 0, value: 0, releaseClause: 0,
      listed: false, loanFrom: null, loanOption: 0, nat: opts.nat || null
    };
    p.wage = MG.wageFor(p.rating, p.age, opts.econ);
    p.value = MG.valueFor(p, opts.econ);
    p.releaseClause = Math.round(p.value * rng.range(1.6, 2.6) / 50e6) * 50e6;
    return p;
  };

  // Skuat 25 pemain: 3 GK, 8 DF, 8 MF, 6 FW (2 bintang, 11 inti, sisanya pelapis/muda).
  // Skuat asli Wikipedia (js/data-real.js) bila tersedia; rating kalibrasi kita:
  // asing +2,5, umur prima +, dibatasi rentang realistis per kekuatan klub.
  MG.makeSquad = function (rng, club, nextId) {
    var econ = club.econ || 1;
    var homeNat = (MG.COUNTRY_REG && MG.COUNTRY_REG[club.countryId] || {}).natCode || 'IDN';
    var real = club.players && club.players.length >= 12 ? club.players : null;
    if (real) {
      var cap = Math.min(95, club.strength + 3);
      var squad = real.map(function (rp) {
        var age = rp.age || rng.int(20, 32);
        var foreign = rp.nat && rp.nat !== homeNat;
        var rating = clamp(Math.round(rng.gauss(club.strength - 6.5, 3.2) + (foreign ? 1.6 : 0) + (age >= 24 && age <= 30 ? 1 : 0)), 48, cap);
        var pot = clamp(rating + (age <= 21 ? rng.int(4, 12) : age <= 25 ? rng.int(1, 6) : rng.int(0, 2)), rating, Math.max(88, cap + 2));
        var p = MG.makePlayer(rng, { id: nextId('p'), name: rp.n, pos: rp.pos, role: 'squad', strength: club.strength, homegrown: !foreign, econ: econ, nat: rp.nat || homeNat });
        p.age = age; p.rating = rating; p.potential = pot;
        p.number = rp.num || null; p.real = true;
        p.wage = MG.wageFor(rating, age, econ); p.value = MG.valueFor(p, econ);
        p.releaseClause = Math.round(p.value * rng.range(1.6, 2.6) / 50e6) * 50e6;
        p.contract = rng.int(1, 4);
        return p;
      });
      var need = { GK: 2, DF: 6, MF: 6, FW: 3 };
      Object.keys(need).forEach(function (pos) {
        var have = squad.filter(function (p) { return p.pos === pos; }).length;
        while (have < need[pos]) {
          squad.push(MG.makePlayer(rng, { id: nextId('p'), name: MG.playerName(rng), pos: pos, role: 'squad', strength: club.strength, econ: econ, nat: homeNat }));
          have++;
        }
      });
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
        id: nextId('p'), name: MG.playerName(rng, used), pos: pl[0], role: pl[1],
        strength: club.strength, homegrown: rng.chance(0.35), econ: econ,
        nat: rng.chance(0.72) ? homeNat : rng.pick(['BRA','ARG','NGA','GHA','FRA','ESP','POR','JPN','KOR','AUS'])
      }));
    });
    return squad2;
  };

  MG.makeStaff = function (rng, roleKey, quality, nextId, econ) {
    // quality: target rating staff 45-92
    var rating = Math.round(clamp(rng.gauss(quality || 62, 6), 40, 92));
    var age = rng.int(30, 62);
    var wage = Math.round((6e6 * Math.pow(1.09, rating - 45) * Math.pow(econ || 1, 0.8)) / 1e6) * 1e6;
    return {
      id: nextId('s'), role: roleKey,
      name: rng.pick(MG.STAFF_FIRST) + ' ' + rng.pick(MG.STAFF_LAST),
      age: age, rating: rating, wage: wage, contract: rng.int(1, 3)
    };
  };

  // Staff awal klub: kualitas mengikuti kekuatan klub.
  MG.makeStaffTeam = function (rng, club, nextId) {
    var team = {};
    MG.STAFF_ROLES.forEach(function (r) {
      team[r.key] = MG.makeStaff(rng, r.key, 48 + (club.strength - 62) * 1.1, nextId, club.econ);
    });
    return team;
  };
  // Pasar staff: 3 kandidat per peran.
  MG.makeStaffMarket = function (rng, nextId, econ) {
    var list = [];
    MG.STAFF_ROLES.forEach(function (r) {
      for (var i = 0; i < 3; i++) list.push(MG.makeStaff(rng, r.key, rng.range(52, 84), nextId, econ));
    });
    return list;
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = MG;
})(typeof window !== 'undefined' ? window : globalThis);
