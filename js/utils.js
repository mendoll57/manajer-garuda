// utils.js — RNG ber-seed, format uang, Poisson, Elo. Implementasi sendiri.
(function (root) {
  'use strict';
  var MG = root.MG = root.MG || {};

  // Mulberry32: RNG deterministik dari seed, supaya save konsisten & bisa diuji.
  function RNG(seed) { this.s = (seed >>> 0) || 123456789; }
  RNG.prototype.next = function () {
    this.s |= 0; this.s = (this.s + 0x6D2B79F5) | 0;
    var t = Math.imul(this.s ^ (this.s >>> 15), 1 | this.s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  RNG.prototype.range = function (a, b) { return a + this.next() * (b - a); };
  RNG.prototype.int = function (a, b) { return Math.floor(this.range(a, b + 1)); };
  RNG.prototype.pick = function (arr) { return arr[Math.floor(this.next() * arr.length)]; };
  RNG.prototype.chance = function (p) { return this.next() < p; };
  RNG.prototype.gauss = function (mean, sd) { // Box-Muller
    var u = Math.max(this.next(), 1e-9), v = this.next();
    return mean + sd * Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  };
  // Poisson (Knuth) untuk gol/peluang dari lambda xG.
  RNG.prototype.poisson = function (lambda) {
    var L = Math.exp(-lambda), k = 0, p = 1;
    do { k++; p *= this.next(); } while (p > L && k < 12);
    return k - 1;
  };
  MG.RNG = RNG;

  MG.clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  MG.round1 = function (v) { return Math.round(v * 10) / 10; };

  // Satu satuan uang: rupiah penuh di state, format konsisten Miliar/Juta.
  // V2.9.12: format mengikuti bahasa aktif (desimal koma + Miliar untuk
  // Indonesia; desimal titik + billion untuk English).
  MG.fmtRp = function (v) {
    var en = MG.language === 'en';
    var neg = v < 0; v = Math.abs(v);
    function dec(x) {
      var s = x.toFixed(2);
      return en ? s : s.replace('.', ',');
    }
    var s;
    if (v >= 1e12) s = 'Rp ' + dec(v / 1e12) + (en ? ' trillion' : ' Triliun');
    else if (v >= 1e9) s = 'Rp ' + dec(v / 1e9) + (en ? ' billion' : ' Miliar');
    else if (v >= 1e6) {
      var jt = v / 1e6;
      s = 'Rp ' + (Math.abs(jt - Math.round(jt)) < 0.01
        ? Math.round(jt)
        : jt.toFixed(1).replace('.', en ? '.' : ',')) +
        (en ? ' million' : ' Juta');
    }
    else if (v >= 1e3) s = 'Rp ' + Math.round(v / 1e3) + (en ? ' thousand' : ' Ribu');
    else s = 'Rp ' + Math.round(v);
    return (neg ? '-' : '') + s;
  };
  MG.fmtNum = function (v) {
    var sep = MG.language === 'en' ? ',' : '.';
    return String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, sep);
  };

  // Elo: ekspektasi hasil + update K dengan faktor margin gol.
  MG.eloExpected = function (eloA, eloB, homeAdv) {
    return 1 / (1 + Math.pow(10, -((eloA - eloB + (homeAdv || 0)) / 400)));
  };
  MG.eloUpdate = function (eloA, eloB, scoreA, goalDiff, homeAdv) {
    var exp = MG.eloExpected(eloA, eloB, homeAdv);
    var margin = goalDiff <= 1 ? 1 : goalDiff === 2 ? 1.5 : (11 + goalDiff) / 8;
    var delta = 20 * margin * (scoreA - exp);
    return [eloA + delta, eloB - delta];
  };

  MG.uid = (function () { var n = 1; return function (p) { return (p || 'id') + (n++); }; })();
  MG.setUidCounter = function (n) { /* counter disimpan di state lewat nextId */ };

  if (typeof module !== 'undefined' && module.exports) module.exports = MG;
})(typeof window !== 'undefined' ? window : globalThis);
