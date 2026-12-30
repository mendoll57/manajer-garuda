'use strict';
// Tes V3.14 Regression Blueprint Final. Bukan fitur baru: guard versi
// v63 + bulk karier multi-musim/multi-klub membuktikan bug kritis
// V3.8-V3.10 tidak regresi (pinjaman pulang, laga tidak <11/tanpa GK,
// regenerasi AI, grup Liga 4 stabil, pindah klub akhir musim tidak
// mengulang musim, mentalitas live berpengaruh), save/load +
// export/import + migrasi save lama, dan offline/PWA (precache SW
// lengkap vs index, manifest valid).
// Runner sengaja lanjut walau satu tes gagal (mis. guard versi saat
// bump belum selesai) agar bulk tetap terverifikasi; exit code tetap
// nonzero bila ada yang gagal.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
const tests = [];
function test(name, fn) { tests.push([name, fn]); }

['utils', 'data-clubs', 'data-expansion', 'data-indonesia-tiers',
 'data-real', 'icons', 'data-world', 'data-lower', 'data-southamerica',
 'data-liga4', 'generate', 'engine', 'state', 'crud', 'world', 'live',
 'avatar-openpeeps', 'manager', 'commercial', 'academy', 'transfer',
 'data-fifa', 'data-league-rules', 'national', 'media', 'continental',
 'storage', 'feedback'].forEach(m => require('../js/' + m + '.js'));
const MG = globalThis.MG;
const clone = x => JSON.parse(JSON.stringify(x));

test('versi v63 SW v3-60 cache 20261230-63 semua guard', () => {
  assert.ok((read('index.html').match(/20261230-63/g) || []).length >= 20);
  assert.ok(!read('index.html').includes('20261230-' + '62'));
  assert.match(read('sw.js'), /VERSION = '20261230-63'/);
  assert.match(read('sw.js'), /manajer-garuda-v3-60/);
  assert.match(read('js/generate.js'), /DATA_VERSION = '20261230-63'/);
  assert.equal(MG.DATA_VERSION, '20261230-63');
  assert.match(read('js/ui.js'), /Versi 3\.14/);
  assert.match(read('js/i18n.js'), /\['Versi 3\.14', 'Version 3\.14'\]/);
  fs.readdirSync(path.join(root, 'tests'))
    .filter(f => f.endsWith('.js') && f !== 'v314.js')
    .forEach(f => {
      const body = read('tests/' + f);
      assert.ok(!body.includes('20261230-' + '62'), f + ' cache lama');
      assert.ok(!body.includes('manajer-garuda-v3-' + '59'), f + ' SW lama');
    });
  const readme = read('README.md');
  assert.ok(readme.includes('## Manajer Garuda V3.14'));
  assert.ok(readme.includes('Entry v63, SW v3-60, cache-bust 20261230-63'));
  assert.ok(readme.includes('| V3.14 | Regression'));
});

// ---- Helper bulk ----------------------------------------------------
// Mainkan satu musim penuh sambil memeriksa tiap laga user: XI awal
// tepat 11 per sisi, tepat satu slot GK dan diisi kiper asli, tanpa
// pemain dobel; sesudah tiap pekan skuad semua klub liga user tidak
// di bawah 11 pemain / tanpa kiper.
function playSeasonChecked(s, label, stats) {
  const seasonPlayed = s.season;
  let guard = 0;
  while (!s.seasonOver && guard++ < 140) {
    const preAvail = {};
    (s.leagueIds || []).forEach(cid => {
      preAvail[cid] = MG.availableCounts((s.clubs[cid] || {}).squad || []);
    });
    const rep = MG.playNextMatchday(s);
    stats.matchdays++;
    if (rep && rep.res && rep.res.startLineup) {
      stats.matchesChecked++;
      [['H', rep.res.homeId], ['A', rep.res.awayId]].forEach(([side, cid]) => {
        const xi = rep.res.startLineup[side] || [];
        assert.equal(xi.length, 11,
          label + ' ' + seasonPlayed + ' XI ' + cid + ' = ' + xi.length +
          ' slot=' + xi.map(e => e.slot).join(',') +
          ' tersediaPraLaga=' + JSON.stringify(preAvail[cid] ||
            MG.availableCounts((s.clubs[cid] || {}).squad || [])));
        assert.equal(new Set(xi.map(e => e.playerId)).size, 11,
          label + ' XI ' + cid + ' pemain dobel');
        const gkSlots = xi.filter(e => e.slot === 'GK');
        assert.equal(gkSlots.length, 1,
          label + ' slot GK ' + cid + ' = ' + gkSlots.length);
        const squad = (s.clubs[cid] || {}).squad || [];
        let gk = squad.find(p => p.id === gkSlots[0].playerId);
        if (!gk) {
          // Proses mingguan sesudah laga bisa menjual/melepas kiper
          // di pekan yang sama; yang tidak boleh adalah kiper slot
          // GK hilang total atau ternyata pemain lapangan.
          stats.gkMovedAfterMatch++;
          for (const c2 of Object.keys(s.clubs)) {
            gk = (s.clubs[c2].squad || [])
              .find(p => p.id === gkSlots[0].playerId);
            if (gk) break;
          }
          if (!gk) gk = (s.freeAgents || [])
            .find(p => p.id === gkSlots[0].playerId);
        }
        assert.ok(gk, label + ' kiper ' + cid + ' tidak hilang');
        assert.equal(gk.pos, 'GK',
          label + ' slot GK ' + cid + ' diisi ' + gk.name + ' (' + gk.pos + ')');
        stats.gkChecked++;
      });
    }
    (s.leagueIds || []).forEach(cid => {
      const squad = (s.clubs[cid] || {}).squad || [];
      if (!squad.length) return;
      stats.minSquad = Math.min(stats.minSquad, squad.length);
      const gks = squad.filter(p => p.pos === 'GK').length;
      stats.minGk = Math.min(stats.minGk, gks);
      assert.ok(squad.length >= 11,
        label + ' skuad ' + cid + ' tinggal ' + squad.length);
      assert.ok(gks >= 1, label + ' ' + cid + ' tanpa kiper');
    });
    assert.ok(Number.isFinite(s.balance), label + ' saldo bukan NaN');
  }
  assert.ok(s.seasonOver, label + ' musim ' + seasonPlayed + ' selesai');
  stats.seasons++;
  return seasonPlayed;
}
function newStats() {
  return { seasons: 0, matchdays: 0, matchesChecked: 0, gkChecked: 0,
    minSquad: 99, minGk: 99, gkMovedAfterMatch: 0 };
}
function findClub(s, id) {
  return Object.keys(s.clubs).find(cid =>
    (s.clubs[cid].squad || []).some(p => p.id === id)) || null;
}
// Invarian akhir transisi musim (Indonesia): tidak ada pinjaman
// kedaluwarsa nyangkut, tidak ada pemain dobel antar-pool divisi,
// grup Liga 4 persis ukuran target dan pool tetap 59.
function assertIndonesiaTransition(s, label) {
  assert.equal(s.divisionPools[4].length, 59, label + ' pool Liga4 59');
  assert.deepEqual(MG.liga4GroupSizes(s), { a: 16, b: 17, c: 14, d: 12 },
    label + ' grup Liga4 stabil musim ' + s.season);
  const seen = new Map();
  [1, 2, 3, 4].forEach(t => (s.divisionPools[t] || []).forEach(cid => {
    ((s.clubs[cid] || {}).squad || []).forEach(p => {
      assert.ok(!seen.has(p.id),
        label + ' pemain dobel ' + p.name + ' di ' + seen.get(p.id) +
        ' dan ' + cid);
      seen.set(p.id, cid);
      assert.ok(!(p.loanFrom && p.loanSeason != null &&
        p.loanSeason < s.season),
        label + ' pinjaman kedaluwarsa nyangkut: ' + p.name + ' di ' +
        cid + ' dari ' + p.loanFrom + ' musim ' + p.loanSeason);
    });
  }));
  return seen.size;
}

test('bulk Persib 6 musim: pinjaman pulang, XI/GK aman, AI regenerasi, Liga4 stabil', () => {
  const t0 = Date.now();
  const stats = newStats();
  const s = MG.newCareer({ manager: 'Bos', clubId: 'persib',
    seed: 31401, gameMode: 'sandbox' });
  // Pinjaman dua arah musim pertama (pola reproduksi V3.8).
  const target = s.clubs.persija.squad
    .find(p => p.age <= 23 && p.contract >= 2) ||
    s.clubs.persija.squad.find(p => p.contract >= 2);
  target.notForSale = false;
  const loanRes = MG.loanPlayer(s, 'persija', target.id);
  assert.ok(loanRes.ok, loanRes.msg);
  assert.equal(findClub(s, target.id), 'persib');
  // Kontrak >=2: kontrak 1 musim sah berakhir bebas transfer
  // sesudah pulang (bukan bug pinjaman hilang).
  const out = s.clubs.persib.squad.find(p =>
    p.id !== target.id && p.pos === 'MF' && p.contract >= 2);
  s.clubs.persib.squad = s.clubs.persib.squad.filter(p => p.id !== out.id);
  out.loanFrom = 'persib'; out.loanOption = 1; out.loanSeason = s.season;
  s.clubs.persija.squad.push(out);

  const aiIds = s.divisionPools[1].filter(id => id !== 'persib');
  function aiStats() {
    let u23 = 0, old = 0, total = 0, gkMin = 99, sizeMin = 99, sizeMax = 0;
    aiIds.forEach(id => {
      const sq = s.clubs[id].squad;
      total += sq.length;
      u23 += sq.filter(p => p.age <= 23).length;
      old += sq.filter(p => p.age >= 34).length;
      gkMin = Math.min(gkMin, sq.filter(p => p.pos === 'GK').length);
      sizeMin = Math.min(sizeMin, sq.length);
      sizeMax = Math.max(sizeMax, sq.length);
    });
    return { u23, old, total, gkMin, sizeMin, sizeMax };
  }
  const before = aiStats();
  const log = [];
  for (let i = 0; i < 6; i++) {
    const played = playSeasonChecked(s, 'Persib', stats);
    assert.equal(s.history.filter(h => h.season === played).length, 1,
      'riwayat ' + played + ' sekali');
    log.push(played + ':pos' +
      (s.seasonSummary ? s.seasonSummary.position : '?'));
    MG.nextSeason(s, false);
    assert.equal(s.season, played + 1, 'musim maju tepat satu');
    const players = assertIndonesiaTransition(s, 'Persib');
    if (i === 0) {
      assert.equal(findClub(s, target.id), 'persija',
        target.name + ' pulang ke Persija, bukan hilang');
      assert.equal(findClub(s, out.id), 'persib',
        out.name + ' pulang ke Persib, bukan nyangkut');
      assert.equal(s.clubs.persija.squad
        .find(p => p.id === target.id).loanFrom, null);
      log.push('pinjaman pulang (' + players + ' pemain pool unik)');
    }
  }
  const after = aiStats();
  console.log('  bulk Persib', log.join(' '), JSON.stringify(stats));
  console.log('  AI tier1 6 musim:', JSON.stringify(before), '->',
    JSON.stringify(after), ((Date.now() - t0) / 1000).toFixed(1) + 's');
  assert.equal(stats.seasons, 6);
  assert.ok(stats.matchesChecked >= 200,
    'laga user terperiksa ' + stats.matchesChecked);
  assert.ok(after.u23 >= 80, 'U-23 AI tidak runtuh: ' + after.u23);
  assert.ok(after.u23 >= before.u23 * 0.6,
    'U-23 AI relatif stabil ' + before.u23 + '->' + after.u23);
  assert.ok(after.old <= 90, '34+ AI tidak meledak: ' + after.old);
  assert.ok(after.gkMin >= 2, 'tiap klub AI >=2 kiper');
  assert.ok(after.sizeMin >= 20 && after.sizeMax <= 34,
    'ukuran skuad AI wajar ' + after.sizeMin + '-' + after.sizeMax);
  assert.deepEqual(s.history.map(h => h.season).sort((a, b) => a - b),
    [2026, 2027, 2028, 2029, 2030, 2031], 'enam musim berurutan');
});

test('bulk Arsenal -> pindah klub akhir musim: musim tidak terulang, lanjut musim baru', () => {
  const t0 = Date.now();
  const stats = newStats();
  const s = MG.newCareer({ manager: 'Bos', clubId: 'en-arsenal',
    seed: 31411, gameMode: 'sandbox' });
  assert.equal(s.leagueId, 'en-premier');
  playSeasonChecked(s, 'Arsenal', stats);
  assert.equal(s.season, 2026);
  if (!(s.jobOffers || []).length && MG.refreshJobOffers)
    MG.refreshJobOffers(s, new MG.RNG(31499), true);
  if (!(s.jobOffers || []).length) {
    // Generasi tawaran probabilistik menurut rating; jalur yang
    // diregression di sini adalah accept akhir musim, jadi suntik
    // tawaran valid bila musim ini tidak menghasilkan tawaran.
    s.jobOffers = [{ id: 'job-v314-bayern', clubId: 'de-bayern-munich',
      clubName: 'Bayern Munchen', leagueId: 'de-bundesliga',
      leagueName: 'Bundesliga', country: 'DE', salary: 2e9,
      budget: 1e11, targetPos: 2, deadlineMd: s.matchdayIndex + 6,
      strength: 90, coef: 1 }];
    s.jobOffer = s.jobOffers[0];
  }
  assert.ok((s.jobOffers || []).length >= 1, 'ada tawaran akhir musim');
  const tracked = s.clubs['en-arsenal'].squad
    .filter(p => p.age >= 21 && p.age <= 30 && p.contract >= 3)
    .sort((a, b) => b.rating - a.rating)[0];
  assert.ok(tracked, 'pemain lacak umur/kontrak');
  const before = { id: tracked.id, age: tracked.age,
    contract: tracked.contract };
  const offer = s.jobOffers[0];
  const res = MG.acceptJobOffer(s, offer.id);
  assert.equal(res.ok, true, res.msg);
  assert.equal(s.season, 2027, 'pindah akhir musim maju ke 2027');
  assert.equal(s.userClubId, offer.clubId, 'klub tujuan tawaran');
  assert.equal(s.seasonOver, false);
  assert.equal(s.history.filter(h => h.season === 2026).length, 1,
    'riwayat 2026 tidak dobel');
  assert.equal(s.history.find(h => h.season === 2026).userClubId,
    'en-arsenal', 'riwayat 2026 tetap Arsenal');
  const after = (() => {
    for (const cid of Object.keys(s.clubs)) {
      const p = (s.clubs[cid].squad || []).find(x => x.id === before.id);
      if (p) return p;
    }
    return (s.freeAgents || []).find(x => x.id === before.id) || null;
  })();
  assert.ok(after, 'pemain lacak tidak hilang');
  assert.equal(after.age, before.age + 1, 'umur +1 saat rollover');
  assert.equal(after.contract, before.contract - 1, 'kontrak -1');
  // Musim kedua di klub/liga tujuan benar-benar jalan sampai selesai.
  playSeasonChecked(s, 'Klub tujuan', stats);
  assert.deepEqual(s.history.map(h => h.season).sort((a, b) => a - b),
    [2026, 2027]);
  MG.nextSeason(s, false);
  assert.equal(s.season, 2028);
  assert.equal(new Set(s.history.map(h => h.season)).size,
    s.history.length, 'tidak ada musim riwayat dobel');
  console.log('  bulk Arsenal->' + offer.clubId + ' (' + s.leagueId + ')',
    JSON.stringify(stats), ((Date.now() - t0) / 1000).toFixed(1) + 's');
});

test('bulk PS Mojokerto Putra Liga4: musim selesai, grup stabil sesudah transisi', () => {
  const t0 = Date.now();
  const stats = newStats();
  const s = MG.newCareer({ manager: 'Bos',
    clubId: 'idn-l4-ps-mojokerto-putra', seed: 31412,
    gameMode: 'sandbox' });
  assert.equal(s.leagueId, 'id-liga4');
  assertIndonesiaTransition(s, 'Mojokerto awal');
  playSeasonChecked(s, 'Mojokerto', stats);
  MG.nextSeason(s, false);
  assert.equal(s.season, 2027);
  const players = assertIndonesiaTransition(s, 'Mojokerto');
  console.log('  bulk Mojokerto Liga4', JSON.stringify(stats),
    'pemain pool unik', players,
    ((Date.now() - t0) / 1000).toFixed(1) + 's');
});

test('mentalitas live berpengaruh: event lama tetap, lambda/xG bulk berubah', () => {
  const s = MG.newCareer({ manager: 'Bos', clubId: 'persib', seed: 31420 });
  function side(clubId) {
    const squad = clone(s.clubs[clubId].squad);
    const picked = MG.pickXI(squad, '4-3-3');
    return { club: MG.clubData(clubId), squad,
      tactics: { formation: '4-3-3', pressing: 'sedang', tempo: 'sedang',
        line: 'sedang', width: 'sedang', mentality: 'seimbang' },
      xi: picked.xi, bench: picked.bench };
  }
  const home = side('persib'), away = side('persija');
  const base = MG.simMatch(new MG.RNG(314777), clone(home), clone(away),
    { detail: true });
  const att = MG.simMatch(new MG.RNG(314777), clone(home), clone(away),
    { detail: true, liveInstructions: [
      { minute: 45, type: 'mentality', side: 'H', mentality: 'menyerang' }] });
  const before45 = r => r.events
    .filter(e => e.minute <= 45 && e.type !== 'tactic')
    .map(e => [e.minute, e.type, e.side, e.playerId || '', e.text]);
  assert.deepEqual(before45(att), before45(base),
    'menit yang sudah ditonton tidak ditulis ulang');
  assert.ok(att.liveInstructions[0].lambdaHAfter >
    att.liveInstructions[0].lambdaHBefore, 'lambda naik saat menyerang');
  assert.ok(att.liveInstructions[0].lambdaAAfter >
    att.liveInstructions[0].lambdaABefore, 'laga terbuka dua arah');
  const totals = {};
  for (const mentality of ['bertahan', 'seimbang', 'menyerang']) {
    const t = { xgH: 0, xgA: 0, lambdaH: 0, goalsH: 0 };
    for (let i = 0; i < 500; i++) {
      const r = MG.simMatch(new MG.RNG(314000 + i), clone(home),
        clone(away), { detail: false,
          liveInstructions: mentality === 'seimbang' ? [] : [
            { minute: 45, type: 'mentality', side: 'H', mentality }] });
      t.xgH += r.stats.xgH; t.xgA += r.stats.xgA;
      t.lambdaH += r.lambdaH; t.goalsH += r.homeGoals;
      assert.equal(r.scorers.filter(x => x.side === 'H').length,
        r.homeGoals, 'pencetak gol konsisten skor');
    }
    Object.keys(t).forEach(k => {
      t[k] = Math.round(t[k] / 500 * 1000) / 1000;
    });
    totals[mentality] = t;
  }
  console.log('  bulk mentalitas menit45/500:', JSON.stringify(totals));
  assert.ok(totals.menyerang.lambdaH > totals.seimbang.lambdaH);
  assert.ok(totals.seimbang.lambdaH > totals.bertahan.lambdaH);
  assert.ok(totals.menyerang.xgH > totals.bertahan.xgH + 0.08,
    'xG menyerang nyata di atas bertahan');
  assert.ok(totals.menyerang.xgA > totals.bertahan.xgA,
    'menyerang membuka peluang lawan juga');
});

test('save/load roundtrip: compact -> store -> expand -> migrasi utuh', async () => {
  const s = MG.newCareer({ manager: 'Bos', clubId: 'persib', seed: 31430 });
  for (let i = 0; i < 3; i++) MG.playNextMatchday(s);
  const playerBefore = clone(s.clubs.persib.squad[0]);
  const compact = MG.compactStateForSave(s);
  assert.ok(Array.isArray(compact.clubs.persib.squad[0].attributes),
    'atribut dirampingkan jadi array');
  assert.ok(!Array.isArray(s.clubs.persib.squad[0].attributes),
    'state aktif tidak ikut berubah');
  const compactRaw = JSON.stringify(compact);
  assert.ok(compactRaw.length < JSON.stringify(s).length,
    'save compact lebih kecil dari format penuh');

  const mem = new Map();
  const ls = {
    getItem: k => (mem.has(k) ? mem.get(k) : null),
    setItem: (k, v) => mem.set(k, String(v)),
    removeItem: k => mem.delete(k)
  };
  const store = MG.createSaveStore({ indexedDB: null, localStorage: ls });
  const init = await store.init();
  assert.equal(init.backend, 'localstorage');
  await store.saveRaw(2, compactRaw);
  const loadedRaw = await store.loadRaw(2);
  assert.equal(loadedRaw, compactRaw, 'raw slot persis sama');
  const meta = await store.list();
  assert.equal(meta[1].empty, false);
  assert.equal(meta[1].clubId, 'persib');
  assert.equal(meta[1].season, s.season);
  assert.equal(meta[0].empty, true);
  const restored = MG.migrateSaveData(
    MG.expandStateFromSave(JSON.parse(loadedRaw)));
  assert.ok(restored, 'save termuat');
  assert.equal(restored.userClubId, 'persib');
  assert.equal(restored.season, s.season);
  assert.equal(restored.matchdayIndex, s.matchdayIndex);
  assert.equal(restored.balance, s.balance);
  assert.equal(restored.clubs.persib.squad.length,
    s.clubs.persib.squad.length);
  assert.deepEqual(restored.clubs.persib.squad[0].attributes,
    playerBefore.attributes, 'atribut pulih persis');
  assert.equal(restored.clubs.persib.squad[0].name, playerBefore.name);
  await store.remove(2);
  assert.equal(await store.loadRaw(2), null, 'slot terhapus');
  // Slot rusak terdeteksi meta, bukan dianggap kosong/valid.
  assert.equal(MG.saveSlotMeta(1, '{rusak').corrupted, true);
  assert.equal(MG.saveSlotMeta(1, null).empty, true);
  console.log('  save compact', compactRaw.length, 'byte vs penuh',
    JSON.stringify(s).length, 'byte');
});

test('export/import: file valid pulih, file rusak ditolak tanpa state rusak', () => {
  const ui = read('js/ui.js');
  // Jalur UI yang sama: ekspor JSON.stringify(state), impor
  // migrateSave(JSON.parse(text)) dengan penolakan bila null/throw.
  assert.ok(ui.includes('new Blob([JSON.stringify(state)]'));
  assert.ok(ui.includes("a.download = 'manajer-garuda-save-musim'"));
  assert.ok(ui.includes('var data = migrateSave(JSON.parse(text));'));
  assert.ok(ui.includes('File save tidak valid'));
  assert.ok(ui.includes('Impor gagal: '));
  function importPipeline(text) {
    const data = JSON.parse(text); // throw = file rusak, ditangkap UI
    return MG.migrateSaveData(MG.expandStateFromSave(data));
  }
  const s = MG.newCareer({ manager: 'Bos', clubId: 'persija', seed: 31431 });
  MG.playNextMatchday(s);
  const exported = JSON.stringify(s);
  const imported = importPipeline(exported);
  assert.ok(imported, 'ekspor valid terimpor');
  assert.equal(imported.userClubId, 'persija');
  assert.equal(imported.season, s.season);
  assert.equal(imported.balance, s.balance);
  assert.equal(imported.clubs.persija.squad.length,
    s.clubs.persija.squad.length);
  assert.deepEqual(imported.clubs.persija.squad[0].attributes,
    s.clubs.persija.squad[0].attributes);
  // Rusak: JSON terpotong / bukan JSON -> throw (toast Impor gagal).
  [exported.slice(0, 500), 'bukan json sama sekali', '', '{'].forEach(bad =>
    assert.throws(() => importPipeline(bad), SyntaxError,
      'file rusak harus throw: ' + JSON.stringify(bad.slice(0, 20))));
  // JSON valid tapi bukan save -> null (toast tidak valid), bukan crash.
  ['{}', '[]', '"teks"', '42', 'null',
   JSON.stringify({ userClubId: 'klub-tidak-ada', clubs: {} }),
   JSON.stringify({ userClubId: 'persib' }),
   JSON.stringify({ clubs: { persib: { squad: [] } } })
  ].forEach(bad => assert.equal(importPipeline(bad), null,
    'bukan save harus ditolak: ' + bad.slice(0, 40)));
  assert.equal(MG.migrateSaveData(null), null);
  assert.equal(MG.migrateSaveData('teks'), null);
});

test('migrasi save lama: field hilang dilengkapi, pinjaman/grup pulih, idempoten', () => {
  const s = MG.newCareer({ manager: 'Bos', clubId: 'persib', seed: 31432 });
  // Simulasikan save lama: versi 1, tanpa field/flag era berikutnya,
  // grup Liga4 timpang, pinjaman kedaluwarsa nyangkut di klub lain.
  s.version = 1;
  ['awards', 'retiredPlayers', 'sponsorOffers', 'financeLog',
   'transferLog', 'history', 'freeAgents', 'shortlist', 'staffMarket',
   'facilityQueue', 'lineupOverride', 'staffFocus']
    .forEach(k => delete s[k]);
  ['uxV38', 'uxV39', 'uxV310', 'uxV311', 'uxV312', 'uxV313']
    .forEach(k => delete s[k]);
  const announcements = ['Perbaikan bug kritis', 'Alur & keseimbangan',
    'Fatal lanjutan', 'Info tidak dobel', 'Lapangan taktik',
    'Cari Pemain satu halaman'];
  s.news.forEach(n => {
    if (announcements.some(a => n.title.includes(a)))
      n.title = 'Pengumuman lama';
  });
  const moved = s.divisionPools[4]
    .filter(id => MG.liga4GroupOf(id) === 'a').slice(0, 2);
  s.liga4GroupAssign = s.liga4GroupAssign || {};
  moved.forEach(id => { s.liga4GroupAssign[id] = 'd'; });
  assert.notDeepEqual(MG.liga4GroupSizes(s),
    { a: 16, b: 17, c: 14, d: 12 });
  const stuck = s.clubs.persib.squad.find(p => p.pos === 'MF');
  s.clubs.persib.squad = s.clubs.persib.squad
    .filter(p => p.id !== stuck.id);
  stuck.loanFrom = 'persib'; stuck.loanSeason = s.season - 1;
  s.clubs.persija.squad.push(stuck);
  const squadBefore = s.clubs.persib.squad.length;

  const migrated = MG.migrateSaveData(clone(s));
  assert.ok(migrated, 'save lama termigrasi, bukan ditolak');
  assert.ok(migrated.version >= MG.SAVE_VERSION);
  assert.equal(migrated.userClubId, 'persib');
  assert.equal(migrated.season, s.season, 'musim tidak ter-reset');
  assert.ok(migrated.clubs.persib.squad.length >= squadBefore,
    'skuad tidak hilang saat migrasi');
  assert.equal(findClub(migrated, stuck.id), 'persib',
    'pinjaman kedaluwarsa pulang ke klub asal');
  assert.deepEqual(MG.liga4GroupSizes(migrated),
    { a: 16, b: 17, c: 14, d: 12 }, 'grup Liga4 diseimbangkan');
  ['awards', 'history', 'freeAgents', 'financeLog', 'transferLog']
    .forEach(k => assert.ok(Array.isArray(migrated[k]), k + ' dilengkapi'));
  announcements.forEach(a => assert.equal(
    migrated.news.filter(n => n.title.includes(a)).length, 1,
    'pengumuman sekali: ' + a));
  // Idempoten: migrasi kedua tidak menggandakan pengumuman/pemain.
  const playersOnce = Object.values(migrated.clubs)
    .reduce((n, c) => n + (c.squad || []).length, 0);
  const again = MG.migrateSaveData(clone(migrated));
  announcements.forEach(a => assert.equal(
    again.news.filter(n => n.title.includes(a)).length, 1,
    'migrasi kedua tetap sekali: ' + a));
  assert.equal(Object.values(again.clubs)
    .reduce((n, c) => n + (c.squad || []).length, 0), playersOnce,
    'migrasi kedua tidak menggandakan pemain');
  assert.deepEqual(MG.liga4GroupSizes(again),
    { a: 16, b: 17, c: 14, d: 12 });
  // Save lama format atribut objek (pra-compact) tetap terbaca.
  const legacy = clone(migrated);
  const expanded = MG.expandStateFromSave(legacy);
  assert.ok(!Array.isArray(expanded.clubs.persib.squad[0].attributes));
});

test('offline/PWA: precache SW lengkap vs index, manifest valid, file ada', () => {
  const index = read('index.html');
  const sw = read('sw.js');
  const shellBlock = sw.slice(sw.indexOf('var SHELL = ['),
    sw.indexOf('];', sw.indexOf('var SHELL = [')));
  const shell = [...shellBlock.matchAll(/'([^']+)'/g)].map(m => m[1]);
  const flagsBlock = sw.slice(sw.indexOf('var FLAGS = ['),
    sw.indexOf('];', sw.indexOf('var FLAGS = [')));
  const flags = [...flagsBlock.matchAll(/'([^']+)'/g)].map(m => m[1]);
  assert.ok(shell.length >= 30, 'SHELL terisi ' + shell.length);
  assert.ok(flags.length >= 20, 'FLAGS terisi ' + flags.length);
  // Setiap aset yang dimuat index ada di precache + ada di disk,
  // dengan query versi yang sama persis dengan VERSION SW.
  const version = (sw.match(/VERSION = '([^']+)'/) || [])[1];
  assert.ok(version, 'VERSION SW terbaca');
  const assets = [...index.matchAll(/(?:src|href)="([^"]+)"/g)]
    .map(m => m[1]).filter(u => /\.(?:js|css|webmanifest|svg)/.test(u));
  assert.ok(assets.length >= 30, 'aset index ' + assets.length);
  assets.forEach(u => {
    const [file, query] = u.split('?');
    assert.ok(shell.includes(file), 'tidak di precache SW: ' + file);
    assert.ok(fs.existsSync(path.join(root, file)),
      'file index hilang di disk: ' + file);
    if (/\.(?:js|css)$/.test(file))
      assert.equal(query, 'v=' + version,
        'query versi beda dari SW: ' + u);
  });
  shell.concat(flags).forEach(file =>
    assert.ok(fs.existsSync(path.join(root, file)),
      'precache menunjuk file hilang: ' + file));
  // Mekanisme anti-nyangkut + offline fallback tetap ada.
  assert.ok(sw.includes("cache: 'reload'"), 'precache lewati HTTP cache');
  assert.ok(sw.includes('self.skipWaiting()'), 'skipWaiting');
  assert.ok(sw.includes("cache: 'no-store'"), 'shell network-first');
  assert.ok(sw.includes("caches.match('index.html')"),
    'fallback offline ke index cache');
  assert.ok(sw.includes("p + '?v=' + VERSION"),
    'precache memakai query versi persis');
  const pwa = read('js/pwa.js');
  assert.ok(pwa.includes("navigator.serviceWorker.register('sw.js'"),
    'SW terdaftar');
  assert.ok(pwa.includes("updateViaCache: 'none'"));
  assert.ok(index.includes('<link rel="manifest" href="manifest.webmanifest">'));
  // Manifest valid + ikon/start_url menunjuk file nyata.
  const manifest = JSON.parse(read('manifest.webmanifest'));
  assert.ok(manifest.name && manifest.short_name, 'nama manifest');
  assert.equal(manifest.display, 'standalone');
  assert.ok(manifest.start_url && manifest.scope, 'start_url/scope');
  assert.match(manifest.theme_color, /^#[0-9A-Fa-f]{6}$/);
  assert.ok(index.includes('content="' + manifest.theme_color + '"'),
    'theme-color index = manifest');
  assert.ok(Array.isArray(manifest.icons) && manifest.icons.length >= 1);
  manifest.icons.forEach(icon => {
    assert.ok(icon.src && icon.sizes && icon.type, 'ikon lengkap');
    assert.ok(fs.existsSync(path.join(root, icon.src)),
      'ikon manifest hilang: ' + icon.src);
  });
  console.log('  PWA: aset index', assets.length, 'SHELL', shell.length,
    'FLAGS', flags.length, 'VERSION', version);
});

(async () => {
  const t0 = Date.now();
  let passed = 0;
  const failures = [];
  for (const [name, fn] of tests) {
    const t = Date.now();
    try {
      await fn();
      passed++;
      console.log('ok -', name,
        '(' + ((Date.now() - t) / 1000).toFixed(1) + 's)');
    } catch (e) {
      failures.push(name);
      console.log('not ok -', name,
        '(' + ((Date.now() - t) / 1000).toFixed(1) + 's)');
      console.log('  ' + String(e && e.message || e).split('\n').join('\n  '));
    }
  }
  console.log('v314: ' + passed + '/' + tests.length + ' lulus, total ' +
    ((Date.now() - t0) / 1000).toFixed(1) + 's' +
    (failures.length ? ', GAGAL: ' + failures.join(' | ') : ''));
  process.exit(failures.length ? 1 : 0);
})();
