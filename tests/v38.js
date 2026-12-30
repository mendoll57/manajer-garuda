'use strict';
// Tes V3.8 bug kritis: (1) pinjaman hilang akhir musim, (2) laga
// <11 pemain/tanpa kiper, (3) klub AI tidak regenerasi.
// Reproduksi awal: loan-in user HILANG, Eliano Reijnders nyangkut di
// klub peminjam, pickXI 6 pemain slot GK diisi bek, U-23 AI tier1
// 114->6 dan 34+ 35->143 dalam 6 musim.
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

test('versi v57 SW v3-54 cache 20261230-61 semua guard', () => {
  assert.ok((read('index.html').match(/20261230-61/g) || []).length >= 20);
  assert.ok(!read('index.html').includes('20261230-' + '56'));
  assert.match(read('sw.js'), /VERSION = '20261230-61'/);
  assert.match(read('sw.js'), /manajer-garuda-v3-58/);
  assert.match(read('js/generate.js'), /DATA_VERSION = '20261230-61'/);
  assert.match(read('js/ui.js'), /Versi 3\.12/);
  assert.match(read('js/i18n.js'), /\['Versi 3\.12', 'Version 3\.12'\]/);
  fs.readdirSync(path.join(root, 'tests'))
    .filter(f => f.endsWith('.js') && f !== 'v38.js' && f !== 'v37.js')
    .forEach(f => {
      const body = read('tests/' + f);
      assert.ok(!body.includes('20261230-' + '56'), f + ' cache lama');
      assert.ok(!body.includes('manajer-garuda-v3-' + '53'), f + ' SW lama');
    });
  const readme = read('README.md');
  assert.ok(readme.includes('## Manajer Garuda V3.8'));
  assert.ok(readme.includes('Entry v61, SW v3-58, cache-bust 20261230-61'));
  assert.ok(readme.includes('| V3.8 | Bug kritis'));
  assert.ok(readme.includes('| V3.11 | Dedup info/header'));
});

test('berita pengumuman V3.8 sekali + pemulihan pinjaman save lama', () => {
  assert.ok(read('js/world.js').includes('if (!data.uxV38)'));
  assert.ok(read('js/state.js').includes('uxV38: true'));
  assert.ok(read('js/world.js').includes(
    'Perbaikan bug kritis: pinjaman, kiper & regenerasi AI (V3.8)'));
  const s = MG.newCareer({ manager: 'Bos', clubId: 'persib', seed: 3810 });
  const p = s.clubs.persib.squad.find(x => x.pos === 'MF');
  s.clubs.persib.squad = s.clubs.persib.squad.filter(x => x.id !== p.id);
  p.loanFrom = 'persib'; p.loanSeason = s.season - 1;
  s.clubs.persija.squad.push(p);
  delete s.uxV38; // save lama sebelum V3.8
  const migrated = MG.migrateSaveData(JSON.parse(JSON.stringify(s)));
  assert.ok(migrated.clubs.persib.squad.some(x => x.id === p.id),
    'pinjaman kedaluwarsa pulih ke klub asal');
  assert.ok(!migrated.clubs.persija.squad.some(x => x.id === p.id));
  const news = migrated.news.filter(n =>
    n.title.includes('Perbaikan bug kritis'));
  assert.equal(news.length, 1);
  const again = MG.migrateSaveData(migrated);
  assert.equal(again.news.filter(n =>
    n.title.includes('Perbaikan bug kritis')).length, 1, 'sekali saja');
});

function findClub(s, id) {
  return Object.keys(s.clubs).find(cid =>
    s.clubs[cid].squad.some(p => p.id === id)) || null;
}
function playSeason(s) {
  let g = 0;
  while (!s.seasonOver && g++ < 90) MG.playNextMatchday(s);
  assert.ok(s.seasonOver, 'musim selesai');
}

test('pinjaman loan-in user + loan-out ke AI kembali akhir musim', () => {
  const s = MG.newCareer({ manager: 'Bos', clubId: 'persib', seed: 3801 });
  const target = s.clubs.persija.squad.find(p => p.age <= 23) ||
    s.clubs.persija.squad[5];
  target.notForSale = false;
  const r = MG.loanPlayer(s, 'persija', target.id);
  assert.ok(r.ok, r.msg);
  assert.equal(findClub(s, target.id), 'persib');
  const out = s.clubs.persib.squad.find(p => p.id !== target.id && p.pos === 'MF');
  s.clubs.persib.squad = s.clubs.persib.squad.filter(p => p.id !== out.id);
  out.loanFrom = 'persib'; out.loanOption = 1; out.loanSeason = s.season;
  s.clubs.persija.squad.push(out);
  playSeason(s);
  MG.nextSeason(s, false);
  assert.equal(findClub(s, target.id), 'persija',
    target.name + ' kembali ke Persija, bukan hilang');
  assert.equal(findClub(s, out.id), 'persib',
    out.name + ' kembali ke Persib, bukan nyangkut');
  const back = s.clubs.persija.squad.find(p => p.id === target.id);
  assert.equal(back.loanFrom, null);
});

test('guard lantai skuad: lepas/jual/pinjamkan di bawah minimum ditolak', () => {
  const s = MG.newCareer({ manager: 'Bos', clubId: 'persib', seed: 3802 });
  // Sisakan tepat minimum: 16 total, GK2 DF5 MF6 FW3.
  const keep = [];
  const quota = { GK: 2, DF: 5, MF: 6, FW: 3 };
  s.clubs.persib.squad.forEach(p => {
    const g = MG.positionGroup(p.pos);
    if (quota[g] > 0) { quota[g]--; keep.push(p); }
  });
  s.clubs.persib.squad = keep;
  assert.equal(keep.length, 16);
  keep.forEach(p => {
    assert.equal(MG.canPlayerLeave(s, 'persib', p.id).ok, false,
      p.name + ' tidak boleh keluar di lantai minimum');
    assert.equal(MG.releasePlayer(s, p.id).ok, false);
  });
  assert.equal(s.clubs.persib.squad.length, 16, 'tidak ada yang terlepas');
  // Di atas minimum boleh lepas satu.
  const extra = Object.assign({}, keep.find(p => p.pos !== 'GK'),
    { id: 'extra-1', name: 'Pemain Ekstra' });
  s.clubs.persib.squad.push(extra);
  assert.ok(MG.releasePlayer(s, 'extra-1').ok);
  assert.equal(s.clubs.persib.squad.length, 16);
  // UI memakai releasePlayer + peringatan kiper.
  const ui = read('js/ui.js');
  assert.ok(ui.includes('MG.releasePlayer(state, id)'));
  assert.ok(ui.includes('Kontrak kiper habis musim ini'));
  assert.ok(ui.includes('TIDAK ADA KIPER'));
});

test('laga tidak jalan <11/tanpa kiper: emergency squad + GK asli', () => {
  const s = MG.newCareer({ manager: 'Bos', clubId: 'persib', seed: 3803, gameMode: 'sandbox' });
  s.clubs.persib.squad = s.clubs.persib.squad
    .filter(p => p.pos !== 'GK').slice(0, 6);
  const xi = MG.pickXI(s.clubs.persib.squad, '4-3-3', null, {});
  assert.equal(xi.xi.filter(e => e.slot === 'GK').length, 0,
    'slot GK tidak diisi pemain lapangan');
  const rep = MG.playNextMatchday(s);
  assert.ok(rep, 'laga tetap jalan tanpa soft-lock');
  const counts = MG.availableCounts(s.clubs.persib.squad);
  assert.ok(counts.total >= 11, 'tersedia >=11: ' + counts.total);
  assert.ok(counts.GK >= 1, 'ada kiper asli');
  const userXi = (rep.res.xiHome || rep.res.xiAway || []);
  if (userXi.length) {
    const gkSlot = userXi.filter(e => e.slot === 'GK');
    assert.ok(gkSlot.every(e => e.player.pos === 'GK'));
  }
  // AI juga dijamin.
  const aiId = s.leagueIds.find(id => id !== 'persib');
  s.clubs[aiId].squad = s.clubs[aiId].squad.slice(0, 5);
  const ensured = MG.ensureMatchSquad(s, MG.rng(s), aiId);
  assert.ok(ensured.ok && ensured.added.length >= 6);
  assert.ok(MG.availableCounts(s.clubs[aiId].squad).GK >= 1);
});

test('regenerasi AI 6 musim: distribusi umur stabil, skuad wajar', () => {
  const s = MG.newCareer({ manager: 'Bos', clubId: 'persib', seed: 3803, gameMode: 'sandbox' });
  const ids = s.divisionPools[1].filter(id => id !== 'persib');
  function stats() {
    let u23 = 0, old = 0, total = 0, gkMin = 99, sizeMin = 99, sizeMax = 0;
    ids.forEach(id => {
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
  const before = stats();
  for (let season = 0; season < 6; season++) {
    playSeason(s);
    MG.nextSeason(s, false);
  }
  const after = stats();
  console.log('  AI tier1 6 musim:', JSON.stringify(before), '->',
    JSON.stringify(after));
  assert.ok(after.u23 >= 80, 'U-23 tidak runtuh: ' + after.u23);
  assert.ok(after.old <= 90, '34+ tidak meledak: ' + after.old);
  assert.ok(after.gkMin >= 2, 'tiap klub >=2 kiper');
  assert.ok(after.sizeMin >= 20 && after.sizeMax <= 34,
    'ukuran skuad wajar ' + after.sizeMin + '-' + after.sizeMax);
  // Intake youth bernama sesuai negara klub (Indonesia).
  const youth = ids.flatMap(id => s.clubs[id].squad)
    .filter(p => p.homegrown && p.age <= 20);
  assert.ok(youth.length >= 20, 'prospek homegrown AI ada: ' + youth.length);
});

console.log('v38: ' + passed + '/6 lulus');
