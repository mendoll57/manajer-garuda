'use strict';
// Tes V3.10 Fatal Lanjutan. Reproduksi laporan 2026-12-30:
// pindah klub akhir musim mengulang 2026, mentalitas live predetermined,
// juara Lib/Suda dobel, Sim 4 berhenti tawaran, live pindah menu tanpa
// jalan balik, id-super/logo 404, Editor min 14, slot onboarding menimpa
// Slot 1, label MD. Dedup UI sengaja BUKAN scope fase ini (V3.11).
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
let passed = 0;
function test(name, fn) { fn(); passed++; console.log('ok -', name); }

['utils', 'data-clubs', 'data-expansion', 'data-indonesia-tiers',
 'data-real', 'icons', 'data-world', 'data-lower', 'data-southamerica',
 'data-liga4', 'generate', 'engine', 'state', 'crud', 'world', 'live',
 'avatar-openpeeps', 'manager', 'commercial', 'academy', 'transfer',
 'data-fifa', 'data-league-rules', 'national', 'media', 'continental',
 'storage', 'feedback'].forEach(m => require('../js/' + m + '.js'));
const MG = globalThis.MG;
const clone = x => JSON.parse(JSON.stringify(x));

test('versi v62 SW v3-59 cache 20261230-62 semua guard', () => {
  assert.ok((read('index.html').match(/20261230-62/g) || []).length >= 20);
  assert.ok(!read('index.html').includes('20261230-' + '60'));
  assert.match(read('sw.js'), /VERSION = '20261230-62'/);
  assert.match(read('sw.js'), /manajer-garuda-v3-59/);
  assert.match(read('js/generate.js'), /DATA_VERSION = '20261230-62'/);
  assert.match(read('js/ui.js'), /Versi 3\.13/);
  assert.match(read('js/i18n.js'), /\['Versi 3\.13', 'Version 3\.13'\]/);
  fs.readdirSync(path.join(root, 'tests'))
    .filter(f => f.endsWith('.js') && f !== 'v310.js')
    .forEach(f => {
      const body = read('tests/' + f);
      assert.ok(!body.includes('20261230-' + '60'), f + ' cache lama');
      assert.ok(!body.includes('manajer-garuda-v3-' + '57'), f + ' SW lama');
    });
  const readme = read('README.md');
  assert.ok(readme.includes('## Manajer Garuda V3.10'));
  assert.ok(readme.includes('Entry v62, SW v3-59, cache-bust 20261230-62'));
  assert.ok(readme.includes('| V3.10 | Fatal lanjutan'));
  assert.ok(readme.includes('| V3.11 | Dedup info/header'));
});

test('berita pengumuman V3.10 sekali untuk save lama + karier baru', () => {
  assert.ok(read('js/world.js').includes('if (!data.uxV310)'));
  assert.ok(read('js/state.js').includes('uxV310: true'));
  const s = MG.newCareer({ manager: 'Bos', clubId: 'persib', seed: 31090 });
  assert.equal(s.uxV310, true);
  delete s.uxV310;
  const migrated = MG.migrateSaveData(clone(s));
  assert.equal(migrated.news.filter(n =>
    n.title.includes('Fatal lanjutan')).length, 1);
  const again = MG.migrateSaveData(migrated);
  assert.equal(again.news.filter(n =>
    n.title.includes('Fatal lanjutan')).length, 1, 'sekali saja');
});

function playSeason(s) {
  let g = 0;
  while (!s.seasonOver && !s.sacked && g++ < 90) MG.playNextMatchday(s);
  assert.ok(s.seasonOver, 'musim selesai');
  return s;
}
function findPlayerEverywhere(s, id) {
  for (const cid of Object.keys(s.clubs || {})) {
    const p = (s.clubs[cid].squad || []).find(x => x.id === id);
    if (p) return { clubId: cid, player: p };
  }
  const free = (s.freeAgents || []).find(x => x.id === id);
  return free ? { clubId: null, player: free } : null;
}

test('pindah klub akhir musim: semua jalur maju 2027, riwayat/umur/kontrak benar', () => {
  const base = playSeason(MG.newCareer({
    manager: 'Bos', clubId: 'persija', seed: 3101 }));
  assert.equal(base.season, 2026);
  assert.equal(base.history.length, 1);
  assert.equal(base.history[0].season, 2026);
  assert.equal(base.history[0].userClubId, 'persija');
  assert.ok(base.jobOffers.length >= 1, 'ada tawaran akhir musim');
  const tracked = base.clubs.persija.squad
    .filter(p => p.age >= 21 && p.age <= 30 && p.contract >= 3)
    .sort((a, b) => b.rating - a.rating)[0];
  assert.ok(tracked, 'pemain lacak umur/kontrak');
  const before = { id: tracked.id, age: tracked.age, contract: tracked.contract };

  const variants = [
    ['acceptJobOffer', s => {
      const offer = s.jobOffers[0];
      const res = MG.acceptJobOffer(s, offer.id);
      assert.equal(res.ok, true, res.msg);
      return offer.clubId;
    }],
    ['nextSeason(true)', s => {
      const dest = (s.jobOffer || s.jobOffers[0]).clubId;
      MG.nextSeason(s, true);
      return dest;
    }],
    ['nextSeason(offerId)', s => {
      const offer = s.jobOffers[s.jobOffers.length - 1];
      MG.nextSeason(s, offer.id);
      return offer.clubId;
    }],
    ['nextSeason(offerObject)', s => {
      const offer = s.jobOffers[0];
      MG.nextSeason(s, clone(offer));
      return offer.clubId;
    }]
  ];
  for (const [label, run] of variants) {
    const s = clone(base);
    const dest = run(s);
    assert.equal(s.season, 2027, label + ' musim maju tepat satu');
    assert.equal(s.userClubId, dest, label + ' klub tujuan');
    assert.equal(s.seasonOver, false, label + ' musim baru jalan');
    assert.equal(s.matchdayIndex, 0, label + ' kalender baru dari awal');
    assert.ok(s.fixtures.length > 0, label + ' fixture tujuan ada');
    assert.equal(s.history.filter(h => h.season === 2026).length, 1,
      label + ' riwayat 2026 tidak dobel');
    assert.equal(s.history[0].userClubId, 'persija',
      label + ' riwayat 2026 tetap klub lama');
    const mgrHist = (s.managerProfile.history || [])
      .filter(h => h.season === 2026);
    assert.equal(mgrHist.length, 1, label + ' riwayat manajer 2026 sekali');
    assert.equal(mgrHist[0].clubId, 'persija');
    const after = findPlayerEverywhere(s, before.id);
    assert.ok(after, label + ' pemain lacak tidak hilang');
    assert.equal(after.player.age, before.age + 1,
      label + ' umur +1');
    assert.equal(after.player.contract, before.contract - 1,
      label + ' kontrak -1');
    assert.deepEqual(s.jobOffers || [], [], label + ' tawaran dibersihkan');
  }

  // Tengah musim tetap pindah di musim yang sama.
  const mid = MG.newCareer({ manager: 'Bos', clubId: 'persija', seed: 3102 });
  mid.jobOffers = [{ id: 'job-mid-persib', clubId: 'persib',
    clubName: 'Persib Bandung', leagueId: 'id-super',
    leagueName: 'Super League', country: 'ID', salary: 1e9,
    budget: 5e10, targetPos: 3, deadlineMd: 6, strength: 82, coef: 0.8 }];
  mid.jobOffer = mid.jobOffers[0];
  const midRes = MG.acceptJobOffer(mid, 'job-mid-persib');
  assert.equal(midRes.ok, true, midRes.msg);
  assert.equal(mid.season, 2026, 'tengah musim tidak melompat musim');
  assert.equal(mid.userClubId, 'persib');
});

function liveSides(seed) {
  const s = MG.newCareer({ manager: 'Bos', clubId: 'persija', seed: seed || 3110 });
  function side(clubId) {
    const squad = clone(s.clubs[clubId].squad);
    const picked = MG.pickXI(squad, '4-3-3');
    return { club: MG.clubData(clubId), squad,
      tactics: { formation: '4-3-3', pressing: 'sedang', tempo: 'sedang',
        line: 'sedang', width: 'sedang', mentality: 'seimbang' },
      xi: picked.xi, bench: picked.bench };
  }
  return { home: side('persija'), away: side('persib') };
}

test('mentalitas live nyata: event sebelum instruksi tetap, lambda & bulk berubah', () => {
  const { home, away } = liveSides();
  const base = MG.simMatch(new MG.RNG(777), clone(home), clone(away),
    { detail: true });
  const att = MG.simMatch(new MG.RNG(777), clone(home), clone(away),
    { detail: true, liveInstructions: [
      { minute: 45, type: 'mentality', side: 'H', mentality: 'menyerang' }] });
  const before45 = r => r.events
    .filter(e => e.minute <= 45 && e.type !== 'tactic')
    .map(e => [e.minute, e.type, e.side, e.playerId || '', e.text]);
  assert.deepEqual(before45(att), before45(base),
    'menit yang sudah ditonton tidak ditulis ulang');
  assert.equal(att.liveInstructions.length, 1);
  assert.ok(att.liveInstructions[0].lambdaHAfter >
    att.liveInstructions[0].lambdaHBefore, 'lambda sendiri naik menyerang');
  assert.ok(att.liveInstructions[0].lambdaAAfter >
    att.liveInstructions[0].lambdaABefore, 'laga terbuka dua arah');
  assert.ok(att.events.some(e => e.type === 'tactic' && e.minute === 46));

  // Bulk deterministik: instruksi menit 45, 800 laga per mentalitas.
  const totals = {};
  for (const mentality of ['bertahan', 'seimbang', 'menyerang']) {
    const t = { goalsH: 0, goalsA: 0, xgH: 0, xgA: 0, shotsH: 0,
      shotsA: 0, possH: 0, staminaH: 0, lambdaH: 0, lambdaA: 0 };
    for (let i = 0; i < 800; i++) {
      const r = MG.simMatch(new MG.RNG(310000 + i), clone(home), clone(away), {
        detail: false,
        liveInstructions: mentality === 'seimbang' ? [] : [
          { minute: 45, type: 'mentality', side: 'H', mentality }]
      });
      t.goalsH += r.homeGoals; t.goalsA += r.awayGoals;
      t.xgH += r.stats.xgH; t.xgA += r.stats.xgA;
      t.shotsH += r.stats.shotsH; t.shotsA += r.stats.shotsA;
      t.possH += r.stats.possH; t.staminaH += r.staminaCost.H;
      t.lambdaH += r.lambdaH; t.lambdaA += r.lambdaA;
      assert.equal(r.scorers.filter(x => x.side === 'H').length, r.homeGoals);
      assert.equal(r.scorers.filter(x => x.side === 'A').length, r.awayGoals);
    }
    Object.keys(t).forEach(k => { t[k] = Math.round(t[k] / 800 * 1000) / 1000; });
    totals[mentality] = t;
  }
  console.log('bulk live mentality menit45/800:', JSON.stringify(totals));
  assert.ok(totals.menyerang.lambdaH > totals.seimbang.lambdaH);
  assert.ok(totals.seimbang.lambdaH > totals.bertahan.lambdaH);
  assert.ok(totals.menyerang.xgH > totals.bertahan.xgH + 0.08,
    'xG menyerang nyata di atas bertahan');
  assert.ok(totals.menyerang.shotsH > totals.bertahan.shotsH);
  assert.ok(totals.menyerang.xgA > totals.bertahan.xgA,
    'menyerang membuka peluang lawan juga');
  assert.ok(totals.menyerang.staminaH > totals.bertahan.staminaH);
  assert.ok(totals.menyerang.possH > totals.bertahan.possH);
});

test('substitusi live nyata + statistik/rating konsisten', () => {
  const { home, away } = liveSides(3111);
  const out = home.xi.find(e => e.slot !== 'GK').player;
  const inn = home.bench.find(p => p.pos !== 'GK');
  const r = MG.simMatch(new MG.RNG(888), clone(home), clone(away), {
    detail: true,
    liveInstructions: [{ minute: 50, type: 'sub', side: 'H',
      outId: out.id, inId: inn.id }]
  });
  const sub = r.subs.find(x => x.liveInstruction);
  assert.ok(sub, 'sub instruksi tercatat');
  assert.equal(sub.minute, 51);
  assert.equal(sub.outId, out.id);
  assert.equal(sub.inId, inn.id);
  assert.ok(!r.scorers.some(x => x.playerId === out.id && x.minute > 50),
    'pemain keluar tidak mencetak gol setelah diganti');
  assert.ok(!r.assists.some(x => x.playerId === out.id && x.minute > 50));
  const ratings = MG.matchRatings(r, home.squad, away.squad);
  assert.ok(ratings.some(x => x.playerId === inn.id), 'pengganti dapat rating');
  assert.ok(ratings.some(x => x.playerId === out.id), 'yang keluar dapat rating');
  const stats = MG.liveStatsAt(r, 90);
  assert.equal(stats.homeGoals, r.homeGoals);
  assert.equal(stats.awayGoals, r.awayGoals);
  assert.equal(stats.shotsH, r.stats.shotsH);
  assert.equal(stats.shotsA, r.stats.shotsA);
  const ui = read('js/ui.js');
  assert.ok(ui.includes('processLiveTrial'));
  assert.ok(ui.includes('applyLiveInstruction'));
  assert.ok(!ui.includes('hasil sudah ditentukan'));
  assert.ok(!ui.includes('sudah ditentukan'));
});

test('live pindah menu: banner balik, pekan belum maju, mutasi ditahan', () => {
  const ui = read('js/ui.js');
  const css = read('css/style.css');
  assert.ok(ui.includes('Balik Nonton Live'));
  assert.ok(ui.includes('data-act="live-return"'));
  assert.ok(ui.includes('pekan belum maju sampai laga selesai'));
  assert.ok(ui.includes('function livePending()'));
  assert.ok(ui.includes('function commitLive()'));
  assert.ok(ui.includes('LIVE_READONLY'));
  assert.ok(ui.includes('livePending() && screen !== \'live\''));
  assert.ok(css.includes('.live-return-banner'));
  // Trial tidak menggerakkan state utama: playNextMatchday pada salinan
  // menaikkan matchday salinan saja (pola processLiveTrial di UI).
  const s = MG.newCareer({ manager: 'Bos', clubId: 'persija', seed: 3112 });
  const trial = clone(s);
  const report = MG.playNextMatchday(trial, { liveInstructions: [
    { minute: 45, type: 'mentality', side: 'H', mentality: 'menyerang' }] });
  assert.ok(report && report.res);
  assert.equal(s.matchdayIndex, 0, 'state utama belum maju sebelum commit');
  assert.equal(trial.matchdayIndex, 1, 'trial maju satu pekan');
});

test('juara Libertadores/Sudamericana tidak dobel di ringkasan', () => {
  const ui = read('js/ui.js');
  const fn = ui.slice(ui.indexOf('function seasonSummaryHtml()'),
    ui.indexOf('function seasonSummaryHtml()') + 2600);
  assert.ok(fn.includes('(s.continentalWinners ? \'\' :'),
    'fallback lib/suda hanya summary lama');
  assert.equal((fn.match(/champRow\('Copa Libertadores'/g) || []).length, 1);
  assert.equal((fn.match(/champRow\('Copa Sudamericana'/g) || []).length, 1);
  assert.ok(fn.includes('MG.CONTINENTAL_KEYS.filter'));
  // Data summary baru memang memuat dua sumber yang sama; UI harus
  // memilih satu. Buktikan bentuk datanya dari musim nyata seed 3101
  // tanpa memainkan ulang: history contoh di state.js menulis keduanya.
  const stateJs = read('js/state.js');
  assert.ok(stateJs.includes('libWinner:'));
  assert.ok(stateJs.includes('continentalWinners:'));
});

test('Sim 4 Pekan: tawaran transfer bisa diabaikan jelas, tidak hilang', () => {
  const s = MG.newCareer({ manager: 'Bos', clubId: 'persib', seed: 3103 });
  const p = s.clubs.persib.squad.find(x => x.pos !== 'GK');
  s.pendingOffer = { playerId: p.id, playerName: p.name,
    buyerId: 'persija', buyerName: 'Persija Jakarta', fee: 1e10 };
  // Isolasi blocker transfer: kontrak kritis adalah hard blocker lain
  // yang memang tetap menghentikan sim panjang.
  s.clubs.persib.squad.forEach(x => { x.contractRenewedSeason = s.season; });
  assert.ok(MG.fastSimBlockers(s).some(b =>
    b.type === 'offer' || b.type === 'negotiation'));
  const stopped = MG.fastSim(clone(s), 4);
  assert.equal(stopped.played, 0, 'tanpa pilihan, sim berhenti untuk keputusan');
  const sum = MG.fastSim(s, 4, { ignoreTransferOffers: true });
  assert.equal(sum.played, 4, 'abaikan tawaran = lanjut 4 pekan');
  assert.equal(s.matchdayIndex, 4);
  assert.ok(sum.ignoredTransferOffers);
  assert.ok(sum.pendingTransfer.length >= 1,
    'tawaran tetap dilaporkan menunggu, bukan dihapus diam-diam');
  const ui = read('js/ui.js');
  assert.ok(ui.includes('fastSimChoiceModal'));
  assert.ok(ui.includes('Abaikan &amp; Lanjut Sim'));
  assert.ok(ui.includes('Tangani Tawaran'));
  assert.ok(ui.includes('fast-sim-ignore'));
  assert.ok(ui.includes('tawaran tetap menunggu'));
});

test('file pemain & logo tidak 404: bundled id-super, badge prosedural berlabel', () => {
  assert.equal(MG.BUNDLED_SQUAD_LEAGUES['id-super'], true);
  assert.ok(!fs.existsSync(path.join(root, 'data/players/id-super.js')),
    'tidak membuat file dummy id-super');
  for (const league of MG.LEAGUES) {
    const file = path.join(root, 'data/players', league.id + '.js');
    assert.ok(fs.existsSync(file) || MG.BUNDLED_SQUAD_LEAGUES[league.id],
      'liga tanpa file/bundled: ' + league.id);
  }
  const superClubs = MG.clubsInLeague('id-super');
  assert.equal(superClubs.length, 18);
  assert.ok(superClubs.every(c => MG.realSquadFor(c)),
    'skuad Super League bundled 18/18');

  for (const id of ['idn-l3-pasuruan-united', 'idn-l4-tri-brata-rafflesia',
    'idn-l3-persikutim-patriot-united', 'idn-l3-putra-sang-fajar-fc',
    'idn-l4-ps-bangka', 'idn-l4-wahana', 'idn-l4-ps-hw-umy',
    'idn-l4-ps-kab-tapin', 'idn-l4-uho-mzf',
    'idn-l4-kreasindo-rajawali-sultan', 'idn-l4-garuda-muda']) {
    const c = MG.clubData(id);
    assert.ok(c, id);
    assert.equal(c.logoFile, false, id + ' logoFile false');
    assert.equal(c.logoType, 'procedural', id + ' prosedural');
    assert.equal(MG.hasRealLogo(c), false, id + ' tidak request PNG');
    assert.match(MG.dataStatusLabel(c), /badge prosedural/);
  }
  // Logo asli yang ada tidak ikut dimatikan.
  assert.equal(MG.hasRealLogo(MG.clubData('idn-l3-batavia-fc')), true);
  assert.equal(MG.hasRealLogo(MG.clubData('idn-l4-ps-mojokerto-putra')), true);
  assert.equal(MG.catalogClubs()
    .filter(c => c.leagueId === 'id-nusantara' && MG.hasRealLogo(c)).length, 21);

  // Setiap klub yang mengklaim logo asli punya file di repo atau zip aset.
  const zipEntries = new Set();
  const { execFileSync } = require('node:child_process');
  for (const z of fs.readdirSync(root).filter(f => f.endsWith('-assets.zip'))) {
    execFileSync('unzip', ['-Z1', path.join(root, z)], { encoding: 'utf8' })
      .split('\n').forEach(x => zipEntries.add(x.trim()));
  }
  const missing = MG.catalogClubs().filter(c => MG.hasRealLogo(c))
    .filter(c => !fs.existsSync(path.join(root, 'assets/logos', c.id + '.png')) &&
      !zipEntries.has('assets/logos/' + c.id + '.png'))
    .map(c => c.id);
  assert.deepEqual(missing, [], 'logo asli hilang: ' + missing.join(','));
});

test('Editor lantai sama Skuat 16/GK2/DF4/MF4/FW2 semua jalur', () => {
  assert.deepEqual(MG.SQUAD_MIN, { total: 16, GK: 2, DF: 4, MF: 4, FW: 2 });
  const ui = read('js/ui.js');
  assert.ok(ui.includes('MG.SQUAD_MIN.total'));
  assert.ok(!ui.includes('Skuat min. 14'));
  assert.ok(!read('js/crud.js').includes('minimal 14'));

  function floorState() {
    const s = MG.newCareer({ manager: 'Bos', clubId: 'persib', seed: 3113 });
    const squad = s.clubs.persib.squad;
    const keep = [];
    for (const [group, n] of [['GK', 2], ['DF', 4], ['MF', 4], ['FW', 2]]) {
      keep.push(...squad.filter(p => MG.positionGroup(p.pos) === group).slice(0, n));
    }
    // Total tepat 16: tambah 4 MF/DF ekstra di atas minimum grup.
    const extra = squad.filter(p => !keep.includes(p) &&
      ['DF', 'MF'].includes(MG.positionGroup(p.pos))).slice(0, 4);
    s.clubs.persib.squad = keep.concat(extra);
    assert.equal(s.clubs.persib.squad.length, 16);
    return s;
  }
  const s = floorState();
  const any = s.clubs.persib.squad.find(p => MG.positionGroup(p.pos) === 'MF');
  assert.equal(MG.crud.remove(clone(s), 'players', any.id).ok, false,
    'hapus di lantai total ditolak');
  assert.equal(MG.crud.update(clone(s), 'players', any.id,
    { clubId: 'persija' }).ok, false, 'pindah klub di lantai ditolak');
  assert.equal(MG.crud.update(clone(s), 'players', any.id,
    { clubId: null }).ok, false, 'ke bebas transfer di lantai ditolak');
  const gk = s.clubs.persib.squad.find(p => p.pos === 'GK');
  const gkRes = MG.crud.update(clone(s), 'players', gk.id, { pos: 'ST' });
  assert.equal(gkRes.ok, false, 'GK->FW saat GK=2 ditolak');
  assert.match(gkRes.errors.join(' '), /GK 1\/2/);
  const df = s.clubs.persib.squad.find(p => MG.positionGroup(p.pos) === 'DF');
  // DF bisa di atas 4 karena extra; pakai state grup tepat minimum.
  const exact = floorState();
  exact.clubs.persib.squad = exact.clubs.persib.squad.slice(0, 12)
    .concat(exact.clubs.persib.squad.filter(p =>
      MG.positionGroup(p.pos) === 'MF').slice(0, 4));
  // exact total 16 dengan DF tepat 4 (4 pertama DF dari keep).
  const dfExact = exact.clubs.persib.squad
    .find(p => MG.positionGroup(p.pos) === 'DF');
  assert.equal(exact.clubs.persib.squad
    .filter(p => MG.positionGroup(p.pos) === 'DF').length, 4);
  assert.equal(MG.crud.update(clone(exact), 'players', dfExact.id,
    { pos: 'ST' }).ok, false, 'DF->FW saat DF=4 ditolak');
  // Di atas lantai, edit biasa tetap boleh.
  const rich = MG.newCareer({ manager: 'Bos', clubId: 'persib', seed: 3114 });
  const rp = rich.clubs.persib.squad.find(p => MG.positionGroup(p.pos) === 'MF');
  assert.equal(MG.crud.update(rich, 'players', rp.id,
    { pos: 'ST' }).ok, true, 'di atas lantai ganti grup boleh');
  assert.ok(df, 'df fixture ada');
});

test('onboarding slot kosong default + label timpa + konfirmasi', () => {
  const ui = read('js/ui.js');
  assert.ok(ui.includes('function firstEmptySlot()'));
  assert.ok(ui.includes('function slotOptionLabel(n)'));
  assert.ok(ui.includes('— kosong'));
  assert.ok(ui.includes('(akan ditimpa)'));
  assert.ok(ui.includes('slotSummaryText(draft.slot)'));
  assert.ok(ui.includes('Timpa save lama dengan karier baru ini?'));
  const splashStart = ui.slice(ui.indexOf("if (act === 'splash-start')"),
    ui.indexOf("if (act === 'splash-start')") + 700);
  assert.ok(splashStart.includes('draft.slot = emptySlot'),
    'splash-start memilih slot kosong');
  assert.ok(splashStart.includes('refreshSlotsCache()'),
    'cache slot disegarkan sebelum koreksi default');
});

test('label MD/matchday user menjadi Pekan 1-based', () => {
  assert.equal(MG.pekanLabel(0), 'Pekan 1');
  assert.equal(MG.pekanLabel(6), 'Pekan 7');
  assert.equal(MG.pekanLabel(19), 'Pekan 20');
  assert.equal(MG.pekanLabel(24), 'Pekan 25');
  const s = MG.newCareer({ manager: 'Bos', clubId: 'persib', seed: 3115 });
  s.matchdayIndex = 0;
  assert.match(MG.transferWindowInfo(s).text, /Pekan 7/);
  assert.ok(!/matchday \d|MD \d/.test(MG.transferWindowInfo(s).text));
  s.matchdayIndex = 10;
  assert.match(MG.transferWindowInfo(s).text, /Pekan 20–25/);
  for (const f of ['js/ui.js', 'js/transfer.js', 'js/state.js',
    'js/national.js', 'js/world.js']) {
    const body = read(f);
    assert.ok(!/'[^']*\bMD \d/.test(body), f + ' masih MD angka');
    assert.ok(!/matchday ' \+/.test(body), f + ' masih matchday + angka');
    assert.ok(!body.includes('Awal Musim MD'), f + ' masih MD jendela');
  }
  assert.ok(read('js/ui.js').includes('Awal Musim Pekan 1–7'));
  assert.ok(read('js/ui.js').includes('<span>Pekan</span>'));
});

console.log('\nV3.10: ' + passed + ' tes lulus');
