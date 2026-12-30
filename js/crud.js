// crud.js — lapisan CRUD eksplisit dengan validasi skema untuk Manajer Garuda.
//
// Koleksi yang didukung:
//   players : pemain di skuat klub mana pun atau agen bebas (state.freeAgents)
//   staff   : staff klub pengguna (state.staff per peran) + pasar staff
//   clubs   : metadata klub (disimpan sebagai override di state.clubOverrides
//             agar data statis asli tidak diubah permanen dan ikut tersimpan)
//   news / financeLog / transferLog / awards : koleksi array generik
//
// Semua operasi mengembalikan { ok:true, entity } atau { ok:false, errors:[...] }.
// Penghapusan punya safeguard: klub pengguna tidak bisa dihapus (metadata hanya
// bisa direset), skuat klub minimal lantai Skuat (16 total, GK 2,
// DF 4, MF 4, FW 2; MG.SQUAD_MIN), staff inti pengguna
// tidak bisa dihapus tanpa pengganti (rekrut dari pasar staff).
(function (root) {
  'use strict';
  var MG = root.MG = root.MG || {};

  var POSITIONS = ['GK', 'DF', 'MF', 'FW',
    'LB', 'LCB', 'CB', 'RCB', 'RB', 'LWB', 'RWB', 'DMF', 'CMF', 'AMF',
    'LMF', 'RMF', 'LW', 'RW', 'SS', 'ST'];

  function isNum(v) { return typeof v === 'number' && isFinite(v); }
  function reqStr(v, field, errs, max) {
    if (typeof v !== 'string' || !v.trim()) errs.push(field + ' wajib diisi');
    else if (v.length > (max || 60)) errs.push(field + ' maksimal ' + (max || 60) + ' karakter');
  }
  function numRange(v, field, lo, hi, errs) {
    if (!isNum(v) || v < lo || v > hi) errs.push(field + ' harus ' + lo + '-' + hi);
  }

  var VALIDATORS = {
    players: function (p) {
      var e = [];
      reqStr(p.name, 'Nama pemain', e);
      if (POSITIONS.indexOf(p.pos) < 0) e.push('Posisi tidak valid: ' + p.pos);
      numRange(p.age, 'Usia', 14, 45, e);
      numRange(p.rating, 'Rating', 30, 99, e);
      numRange(p.potential, 'Potensi', 30, 99, e);
      if (isNum(p.potential) && isNum(p.rating) && p.potential < p.rating - 5) {
        e.push('Potensi tidak boleh jauh di bawah rating');
      }
      numRange(p.wage, 'Gaji', 0, 5e9, e);
      numRange(p.value, 'Nilai pasar', 0, 2e12, e);
      numRange(p.contract, 'Kontrak (musim)', 0, 6, e);
      return e;
    },
    staff: function (s) {
      var e = [];
      reqStr(s.name, 'Nama staff', e);
      var roles = (MG.STAFF_ROLES || []).map(function (r) { return r.key; });
      if (roles.length && roles.indexOf(s.role) < 0) e.push('Peran staff tidak valid: ' + s.role);
      numRange(s.rating, 'Rating staff', 30, 99, e);
      numRange(s.age, 'Usia', 20, 75, e);
      numRange(s.wage, 'Gaji', 0, 2e9, e);
      return e;
    },
    clubs: function (c) {
      var e = [];
      reqStr(c.name, 'Nama klub', e);
      reqStr(c.short, 'Singkatan', e, 5);
      reqStr(c.city, 'Kota', e);
      reqStr(c.stadium, 'Stadion', e);
      numRange(c.cap, 'Kapasitas stadion', 1000, 150000, e);
      numRange(c.strength, 'Kekuatan klub', 40, 99, e);
      numRange(c.fan, 'Basis suporter', 1, 10, e);
      return e;
    },
    news: function (n) { var e = []; reqStr(n.text, 'Teks berita', e, 300); return e; },
    financeLog: function (t) {
      var e = []; reqStr(t.label, 'Label transaksi', e, 120);
      if (!isNum(t.amount)) e.push('Jumlah harus angka');
      return e;
    },
    transferLog: function (t) { var e = []; reqStr(t.name, 'Nama pemain', e); return e; },
    awards: function (a) { var e = []; reqStr(a.winnerName, 'Nama pemenang', e); return e; }
  };

  function nextId(state, prefix) {
    state.nextId = (state.nextId || 1) + 1;
    return prefix + state.nextId;
  }

  // ---- Lokasi entitas pemain/staff di dalam state -------------------------
  function findPlayer(state, id) {
    var clubIds = Object.keys(state.clubs || {});
    for (var i = 0; i < clubIds.length; i++) {
      var squad = state.clubs[clubIds[i]].squad || [];
      for (var j = 0; j < squad.length; j++) {
        if (squad[j].id === id) return { player: squad[j], clubId: clubIds[i], squad: squad, index: j };
      }
    }
    var free = state.freeAgents || [];
    for (var k = 0; k < free.length; k++) {
      if (free[k].id === id) return { player: free[k], clubId: null, squad: free, index: k };
    }
    return null;
  }
  // V3.10: lantai Editor = lantai Skuat. Simulasi hitungan skuat asal
  // setelah pindah klub / ganti grup posisi; tolak bila di bawah minimum.
  function squadFloorError(state, fp, patch) {
    if (!fp.clubId || !MG.SQUAD_MIN) return null;
    var moving = patch.clubId !== undefined && patch.clubId !== fp.clubId;
    var newPos = patch.pos !== undefined ? patch.pos : fp.player.pos;
    var groupOf = function (pos) {
      return MG.positionGroup ? MG.positionGroup(pos) : pos;
    };
    if (!moving && groupOf(newPos) === groupOf(fp.player.pos)) return null;
    var counts = { total: 0, GK: 0, DF: 0, MF: 0, FW: 0 };
    (fp.squad || []).forEach(function (pl) {
      if (pl.id === fp.player.id) {
        if (moving) return;
        counts.total++; counts[groupOf(newPos)]++;
      } else {
        counts.total++; counts[groupOf(pl.pos)]++;
      }
    });
    var min = MG.SQUAD_MIN;
    var bad = [];
    if (counts.total < min.total) bad.push('total ' + counts.total + '/' + min.total);
    ['GK', 'DF', 'MF', 'FW'].forEach(function (g) {
      if (counts[g] < min[g]) bad.push(g + ' ' + counts[g] + '/' + min[g]);
    });
    if (!bad.length) return null;
    return 'Ditolak: skuat asal jatuh di bawah minimum Editor/Skuat (' +
      bad.join(', ') + '; minimum total ' + min.total + ', GK ' + min.GK +
      ', DF ' + min.DF + ', MF ' + min.MF + ', FW ' + min.FW + ').';
  }
  function findStaff(state, id) {
    var roles = Object.keys(state.staff || {});
    for (var i = 0; i < roles.length; i++) {
      if (state.staff[roles[i]] && state.staff[roles[i]].id === id) {
        return { staff: state.staff[roles[i]], where: 'user', role: roles[i] };
      }
    }
    var market = state.staffMarket || [];
    for (var j = 0; j < market.length; j++) {
      if (market[j].id === id) return { staff: market[j], where: 'market', index: j };
    }
    return null;
  }

  // ---- Override metadata klub ---------------------------------------------
  // Terapkan override tersimpan ke objek data klub statis (idempoten).
  function applyClubOverrides(state) {
    var overrides = (state && state.clubOverrides) || {};
    var all = MG.allClubData ? MG.allClubData() : {};
    Object.keys(overrides).forEach(function (id) {
      if (all[id]) Object.assign(all[id], overrides[id]);
    });
    return state;
  }

  var crud = {
    POSITIONS: POSITIONS,
    validators: VALIDATORS,
    applyClubOverrides: applyClubOverrides,
    findPlayer: findPlayer,
    findStaff: findStaff,

    validate: function (coll, data) {
      if (!VALIDATORS[coll]) return ['Koleksi tidak dikenal: ' + coll];
      return VALIDATORS[coll](data || {});
    },

    // CREATE -----------------------------------------------------------------
    create: function (state, coll, data) {
      data = Object.assign({}, data);
      var errs = crud.validate(coll, data);
      if (errs.length) return { ok: false, errors: errs };
      if (coll === 'players') {
        var rng = MG.rng ? MG.rng(state) : new MG.RNG(1);
        var template = MG.makePlayer(rng, {
          id: nextId(state, 'p'), name: data.name, pos: data.pos,
          role: 'squad', strength: data.rating
        });
        var player = Object.assign(template, data, { id: template.id });
        if (MG.saveRng) MG.saveRng(state, rng);
        if (data.clubId && state.clubs[data.clubId]) state.clubs[data.clubId].squad.push(player);
        else (state.freeAgents = state.freeAgents || []).push(player);
        return { ok: true, entity: player };
      }
      if (coll === 'staff') {
        var member = Object.assign({
          id: nextId(state, 's'), reputation: data.rating, experience: 5,
          skills: {}, personality: 'profesional', contract: 2
        }, data);
        (state.staffMarket = state.staffMarket || []).push(member);
        return { ok: true, entity: member };
      }
      if (coll === 'clubs') {
        return { ok: false, errors: ['Klub baru tidak bisa dibuat di tengah karier (struktur liga tetap). Edit metadata klub yang ada lewat Update.'] };
      }
      if (!Array.isArray(state[coll])) state[coll] = [];
      var entity = Object.assign({ id: data.id || nextId(state, coll.slice(0, 2)) }, data);
      state[coll].unshift(entity);
      return { ok: true, entity: entity };
    },

    // READ -------------------------------------------------------------------
    read: function (state, coll, id) {
      if (coll === 'players') { var fp = findPlayer(state, id); return fp ? fp.player : null; }
      if (coll === 'staff') { var fs = findStaff(state, id); return fs ? fs.staff : null; }
      if (coll === 'clubs') return MG.clubData ? MG.clubData(id) : null;
      return (state[coll] || []).find(function (x) { return x.id === id; }) || null;
    },
    query: function (state, coll, filterFn) {
      var rows;
      if (coll === 'players') {
        rows = [];
        Object.keys(state.clubs || {}).forEach(function (clubId) {
          (state.clubs[clubId].squad || []).forEach(function (p) {
            rows.push(Object.assign({}, p, { _clubId: clubId }));
          });
        });
        (state.freeAgents || []).forEach(function (p) {
          rows.push(Object.assign({}, p, { _clubId: null }));
        });
      } else if (coll === 'staff') {
        rows = Object.keys(state.staff || {}).map(function (role) {
          return Object.assign({}, state.staff[role], { _where: 'user' });
        }).concat((state.staffMarket || []).map(function (s) {
          return Object.assign({}, s, { _where: 'market' });
        }));
      } else if (coll === 'clubs') {
        var all = MG.allClubData ? MG.allClubData() : {};
        rows = Object.keys(all).map(function (id) { return all[id]; });
      } else {
        rows = (state[coll] || []).slice();
      }
      return filterFn ? rows.filter(filterFn) : rows;
    },

    // UPDATE -----------------------------------------------------------------
    update: function (state, coll, id, patch) {
      patch = Object.assign({}, patch);
      delete patch.id; delete patch._clubId; delete patch._where;
      if (coll === 'players') {
        var fp = findPlayer(state, id);
        if (!fp) return { ok: false, errors: ['Pemain tidak ditemukan'] };
        var mergedP = Object.assign({}, fp.player, patch);
        var errsP = crud.validate(coll, mergedP);
        if (errsP.length) return { ok: false, errors: errsP };
        var floorErr = squadFloorError(state, fp, patch);
        if (floorErr) return { ok: false, errors: [floorErr] };
        // Pindah klub lewat editor (opsional).
        if (patch.clubId !== undefined && patch.clubId !== fp.clubId) {
          fp.squad.splice(fp.index, 1);
          if (patch.clubId && state.clubs[patch.clubId]) state.clubs[patch.clubId].squad.push(fp.player);
          else (state.freeAgents = state.freeAgents || []).push(fp.player);
          delete patch.clubId;
        }
        Object.assign(fp.player, patch);
        return { ok: true, entity: fp.player };
      }
      if (coll === 'staff') {
        var fs = findStaff(state, id);
        if (!fs) return { ok: false, errors: ['Staff tidak ditemukan'] };
        var mergedS = Object.assign({}, fs.staff, patch);
        var errsS = crud.validate(coll, mergedS);
        if (errsS.length) return { ok: false, errors: errsS };
        Object.assign(fs.staff, patch);
        return { ok: true, entity: fs.staff };
      }
      if (coll === 'clubs') {
        var club = MG.clubData ? MG.clubData(id) : null;
        if (!club) return { ok: false, errors: ['Klub tidak ditemukan'] };
        var mergedC = Object.assign({}, club, patch);
        var errsC = crud.validate(coll, mergedC);
        if (errsC.length) return { ok: false, errors: errsC };
        state.clubOverrides = state.clubOverrides || {};
        state.clubOverrides[id] = Object.assign({}, state.clubOverrides[id], patch);
        applyClubOverrides(state);
        return { ok: true, entity: MG.clubData(id) };
      }
      var rows = state[coll] || [];
      var idx = rows.findIndex(function (x) { return x.id === id; });
      if (idx < 0) return { ok: false, errors: ['Data tidak ditemukan'] };
      var merged = Object.assign({}, rows[idx], patch, { id: id });
      var errs = crud.validate(coll, merged);
      if (errs.length) return { ok: false, errors: errs };
      rows[idx] = merged;
      return { ok: true, entity: merged };
    },

    // DELETE -----------------------------------------------------------------
    remove: function (state, coll, id) {
      if (coll === 'players') {
        var fp = findPlayer(state, id);
        if (!fp) return { ok: false, errors: ['Pemain tidak ditemukan'] };
        if (fp.clubId && MG.canPlayerLeave) {
          var delGuard = MG.canPlayerLeave(state, fp.clubId, id);
          if (!delGuard.ok) return { ok: false, errors: [delGuard.msg] };
        }
        fp.squad.splice(fp.index, 1);
        if (state.lineupOverride) {
          Object.keys(state.lineupOverride).forEach(function (slot) {
            if (state.lineupOverride[slot] === id) delete state.lineupOverride[slot];
          });
        }
        if (state.pendingOffer && state.pendingOffer.playerId === id) state.pendingOffer = null;
        if (state.transferMarket) {
          state.transferMarket.negotiations = (state.transferMarket.negotiations || [])
            .filter(function (n) { return n.playerId !== id; });
          state.transferMarket.clauses = (state.transferMarket.clauses || [])
            .filter(function (c) { return c.playerId !== id; });
          state.transferMarket.bonuses = (state.transferMarket.bonuses || [])
            .filter(function (b) { return b.playerId !== id; });
        }
        return { ok: true };
      }
      if (coll === 'staff') {
        var fs = findStaff(state, id);
        if (!fs) return { ok: false, errors: ['Staff tidak ditemukan'] };
        if (fs.where === 'user') {
          return { ok: false, errors: ['Staff inti klub tidak bisa dihapus tanpa pengganti. Rekrut pengganti dari pasar staff.'] };
        }
        state.staffMarket.splice(fs.index, 1);
        return { ok: true };
      }
      if (coll === 'clubs') {
        if (id === state.userClubId) return { ok: false, errors: ['Klub yang Anda latih tidak bisa dihapus'] };
        // "Hapus" untuk klub = reset override metadata ke data asli.
        if (state.clubOverrides && state.clubOverrides[id]) {
          delete state.clubOverrides[id];
          return { ok: true, note: 'Override metadata direset. Muat ulang halaman untuk melihat data asli sepenuhnya.' };
        }
        return { ok: false, errors: ['Klub dari struktur liga tidak bisa dihapus; hanya override metadata yang bisa direset'] };
      }
      var before = (state[coll] || []).length;
      state[coll] = (state[coll] || []).filter(function (x) { return x.id !== id; });
      if (state[coll].length === before) return { ok: false, errors: ['Data tidak ditemukan'] };
      return { ok: true };
    }
  };

  MG.crud = crud;
  if (typeof module !== 'undefined' && module.exports) module.exports = MG;
})(typeof window !== 'undefined' ? window : globalThis);
