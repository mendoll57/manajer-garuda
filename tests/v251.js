'use strict';
// Tes V2.5.1 (Fase C): transfer lanjutan.
// Counter-offer dua arah, sell-on/buy-back/cicilan/bonus, agen &
// loyalitas, deadline day, transfer AI beranggaran, migrasi save lama,
// ekonomi representatif, guard UI/cache.
// Jalankan: node tests/v251.js
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
require('../js/utils.js');
require('../js/data-clubs.js');
require('../js/data-expansion.js');
require('../js/data-indonesia-tiers.js');
require('../js/data-real.js');
require('../js/icons.js');
require('../js/data-world.js');
require('../js/data-lower.js');
require('../js/data-liga4.js');
require('../data/players/id-liga4.js');
require('../js/generate.js');
require('../js/engine.js');
require('../js/state.js');
require('../js/live.js');
require('../js/manager.js');
require('../js/crud.js');
require('../js/world.js');
require('../js/commercial.js');
require('../js/academy.js');
require('../js/transfer.js');
require('../js/storage.js');

const MG = globalThis.MG;
const root = path.join(__dirname, '..');
let passed = 0;
function test(name, fn) { fn(); passed++; console.log('ok -', name); }
function career(clubId, seed) {
  return MG.newCareer({ manager: 'Bos', difficulty: 'normal', gameMode: 'normal', clubId, seed: seed || 251 });
}
function affordableTarget(state, minRating) {
  let best = null;
  for (const clubId of state.leagueIds.filter(id => id !== state.userClubId)) {
    for (const p of state.clubs[clubId].squad) {
      if (p.value > 1e9 && p.value < state.balance * 0.45 && p.rating >= (minRating || 66)) {
        if (!best || p.rating > best.p.rating) best = { clubId, p };
      }
    }
  }
  assert.ok(best, 'ada target terjangkau');
  return best;
}
function playSeason(state) {
  let guard = 0;
  while (!state.seasonOver && guard++ < 90) MG.playNextMatchday(state);
  assert.ok(state.seasonOver, 'musim selesai');
}

test('kalender jendela + deadline day + negosiasi kedaluwarsa', () => {
  const s = career('persija', 260);
  let info = MG.transferWindowInfo(s);
  assert.equal(info.open, true);
  assert.equal(info.toMd, 6);
  s.matchdayIndex = 6;
  info = MG.transferWindowInfo(s);
  assert.equal(info.isDeadlineDay, true);
  assert.match(info.text, /DEADLINE DAY/);
  const { clubId, p } = affordableTarget(s);
  const started = MG.startBuyNegotiation(s, clubId, p.id,
    { fee: Math.round(p.value * 0.7), wage: Math.round(p.wage * 1.5), years: 3 });
  assert.ok(started.thread, 'thread negosiasi dibuat');
  assert.equal(started.thread.expiresMd, 6);
  s.matchdayIndex = 7;
  info = MG.transferWindowInfo(s);
  assert.equal(info.open, false);
  assert.equal(info.fromMd, 19, 'jendela berikutnya paruh musim');
  MG.transferWeeklyTick(s, new MG.RNG(7));
  assert.equal(started.thread.status, 'expired');
  assert.ok(s.news.some(n => n.cat === 'transfer' && /Deadline day selesai/.test(n.title)),
    'berita ringkasan deadline day');
  s.matchdayIndex = 24;
  assert.equal(MG.transferWindowInfo(s).isDeadlineDay, true, 'deadline paruh musim');
});

test('counter-offer beli: counter, balas, terima, klausul + cicilan + bonus', () => {
  const s = career('persija', 261);
  const { clubId, p } = affordableTarget(s, 68);
  const sellerBudgetBefore = MG.aiTransferBudget(s, clubId);
  const balanceBefore = s.balance;
  let r = MG.startBuyNegotiation(s, clubId, p.id, {
    fee: Math.round(p.value * 0.68), wage: Math.round(p.wage * 1.6), years: 3,
    sellOnPct: 15, installmentPct: 50, bonusApps: 5, bonusAmount: 400e6
  });
  assert.equal(r.thread.status, 'counter', r.msg);
  assert.ok(r.thread.counterFee > p.value * 0.68, 'klub penjual counter lebih tinggi');
  assert.ok(r.thread.history.length >= 2, 'riwayat negosiasi tercatat');
  const counter1 = r.thread.counterFee;
  r = MG.counterBuyNegotiation(s, r.thread.id, { fee: Math.round(counter1 * 0.96) });
  assert.ok(['counter', 'fee-agreed'].includes(r.thread.status), r.msg);
  if (r.thread.status === 'counter') {
    assert.ok(r.thread.counterFee <= counter1, 'counter kedua tidak naik dari counter pertama');
  }
  r = MG.acceptBuyCounter(s, r.thread.id);
  assert.equal(r.ok, true, r.msg);
  assert.ok(s.clubs[s.userClubId].squad.some(x => x.id === p.id), 'pemain masuk skuat user');
  assert.ok(!s.clubs[clubId].squad.some(x => x.id === p.id), 'pemain keluar dari klub penjual');
  assert.ok(s.balance < balanceBefore, 'saldo user berkurang tunai + fee agen');
  assert.ok(MG.aiTransferBudget(s, clubId) > sellerBudgetBefore, 'klub penjual menerima uang (tidak dari udara)');
  assert.ok(s.financeLog.some(f => /Transfer masuk/.test(f.label) && /fee agen/.test(f.label)),
    'log keuangan memuat fee agen');
  const sellOn = s.transferMarket.clauses.find(c => c.type === 'sell-on' && c.playerId === p.id);
  assert.ok(sellOn && sellOn.pct === 15 && sellOn.beneficiaryClubId === clubId, 'klausul sell-on aktif');
  const obligation = s.transferMarket.obligations.find(o => o.playerId === p.id);
  assert.ok(obligation && obligation.amount > 0 && obligation.dueSeason === s.season + 1,
    'cicilan jatuh tempo musim depan');
  const proj = MG.financeProjection(s);
  assert.equal(proj.transferObligationsDue, obligation.amount, 'proyeksi memuat cicilan');
  assert.ok(proj.transferMonthlyReserve > 0, 'cadangan bulanan cicilan di proyeksi');
  // Bonus penampilan benar-benar dibayar saat target tercapai.
  p.apps = (p.apps || 0) + 6;
  const balBeforeBonus = s.balance;
  MG.checkTransferBonuses(s);
  const bonus = s.transferMarket.bonuses.find(b => b.playerId === p.id);
  assert.equal(bonus.status, 'paid');
  assert.equal(s.balance, balBeforeBonus - 400e6, 'bonus dibayar dari kas user');
  assert.ok(s.news.some(n => /Bonus performa/.test(n.title)), 'berita bonus cair');
  // Cicilan ditagih musim depan.
  s.season++;
  const balBeforeInstallment = s.balance;
  MG.transferSeasonTick(s);
  assert.equal(obligation.status, 'paid');
  assert.equal(s.balance, balBeforeInstallment - obligation.amount, 'cicilan ditagih tepat sebesar kewajiban');
  assert.ok(s.financeLog.some(f => /Cicilan transfer/.test(f.label)), 'log keuangan cicilan');
});

test('pemain menolak pindah: gaji kurang dan loyalitas tinggi', () => {
  const s = career('persija', 262);
  const { clubId, p } = affordableTarget(s, 68);
  let r = MG.startBuyNegotiation(s, clubId, p.id, {
    fee: p.releaseClause, wage: Math.round(p.wage * 0.5), years: 3
  });
  assert.equal(r.thread.status, 'fee-agreed', 'klausul lepas membuat klub wajib melepas');
  r = MG.acceptBuyCounter(s, r.thread.id);
  assert.equal(r.ok, false);
  assert.equal(r.thread.status, 'player-rejected');
  assert.match(r.msg, /menolak gaji/);
  assert.ok(s.clubs[clubId].squad.some(x => x.id === p.id), 'pemain tidak jadi pindah');
  // Loyalitas: klub setara + gaji tidak jauh lebih besar -> menolak.
  const loyal = s.clubs[clubId].squad.find(x => x.id !== p.id && x.value < s.balance * 0.4);
  loyal.loyalty = 95; loyal.unhappy = false; loyal.transferRequest = false;
  const decision = MG.playerMoveDecision(s, loyal, clubId, s.userClubId,
    Math.round(loyal.wage * 1.2));
  // Hanya menolak karena loyalitas bila klub tujuan setara; bila jauh
  // lebih kuat, keputusan boleh menerima.
  const strDiff = MG.clubData(s.userClubId).strength - MG.clubData(clubId).strength;
  if (strDiff <= 2) {
    assert.equal(decision.ok, false);
    assert.match(decision.reason, /loyal/);
  } else {
    assert.ok(decision.demand > loyal.wage, 'tuntutan gaji tetap dihitung agen');
  }
});

test('tawaran masuk: counter dua arah lalu penjualan dengan klausul', () => {
  const s = career('persija', 263);
  const star = s.clubs[s.userClubId].squad.filter(p => p.value > 1e9 && p.value < 25e9)
    .sort((a, b) => b.rating - a.rating)[0];
  assert.ok(star, 'ada pemain user bernilai wajar untuk ditawar');
  star.listed = true; star.unhappy = false; star.transferRequest = false; star.loyalty = 40;
  let thread = null;
  for (let seed = 1; seed < 80 && !thread; seed++) {
    const t = MG.generateIncomingOffer(s, new MG.RNG(seed));
    if (t && t.playerId === star.id) thread = t;
    else if (t) { t.status = 'rejected'; }
  }
  assert.ok(thread, 'tawaran masuk untuk pemain listed tercipta');
  assert.equal(s.pendingOffer.negotiationId, thread.id, 'pendingOffer lama tetap sinkron');
  const buyerBudget = MG.aiTransferBudget(s, thread.toClubId);
  let r = MG.counterIncomingOffer(s, thread.id, Math.round(thread.offer.fee * 1.35),
    { sellOnPct: 20, buyBackFee: Math.round(star.value * 1.4), buyBackSeasons: 2 });
  assert.ok(['counter', 'rejected'].includes(r.thread.status), r.msg);
  if (r.thread.status === 'rejected') {
    // Harga minta terlalu tinggi untuk anggaran pembeli; buat tawaran baru
    // dan terima langsung agar alur penjualan tetap teruji.
    thread = null;
    for (let seed = 100; seed < 180 && !thread; seed++) {
      const t = MG.generateIncomingOffer(s, new MG.RNG(seed));
      if (t && t.playerId === star.id) thread = t;
      else if (t) t.status = 'rejected';
    }
    assert.ok(thread, 'tawaran pengganti tercipta');
    thread.offer.sellOnPct = 20;
    thread.offer.buyBackFee = Math.round(star.value * 1.4);
    thread.offer.buyBackSeasons = 2;
  }
  const balanceBefore = s.balance;
  r = MG.acceptIncomingOffer(s, thread.id);
  assert.equal(r.ok, true, r.msg);
  assert.ok(s.balance > balanceBefore, 'fee penjualan masuk kas user');
  assert.ok(!s.clubs[s.userClubId].squad.some(x => x.id === star.id), 'pemain keluar');
  assert.ok(s.clubs[thread.toClubId].squad.some(x => x.id === star.id), 'pemain masuk klub pembeli');
  assert.ok(MG.aiTransferBudget(s, thread.toClubId) <= buyerBudget, 'anggaran pembeli berkurang');
  assert.ok(s.transferMarket.clauses.some(c => c.type === 'sell-on' &&
    c.beneficiaryClubId === s.userClubId && c.playerId === star.id), 'sell-on untuk user tercatat');
  assert.ok(s.transferMarket.clauses.some(c => c.type === 'buy-back' &&
    c.beneficiaryClubId === s.userClubId && c.playerId === star.id), 'buy-back untuk user tercatat');
});

test('sell-on dibayar saat jual lagi dan buy-back bisa dieksekusi', () => {
  const s = career('persija', 264);
  const { clubId, p } = affordableTarget(s, 68);
  let r = MG.startBuyNegotiation(s, clubId, p.id, {
    fee: p.releaseClause, wage: Math.round(p.wage * 1.6), years: 3, sellOnPct: 20
  });
  r = MG.acceptBuyCounter(s, r.thread.id);
  assert.equal(r.ok, true, r.msg);
  // Jual lagi ke klub ketiga: klub asal menerima 20% fee.
  const third = s.leagueIds.find(id => id !== s.userClubId && id !== clubId);
  s.transferMarket.aiBudgets[third] = p.value * 4;
  const originBudget = MG.aiTransferBudget(s, clubId);
  const saleFee = Math.round(p.value * 1.1);
  p.loyalty = 30;
  const sale = MG.executeTransfer(s, {
    fromClubId: s.userClubId, toClubId: third, playerId: p.id,
    offer: { fee: saleFee, wage: Math.round(p.wage * 1.3), years: 3,
      buyBackFee: Math.round(saleFee * 1.25), buyBackSeasons: 2 }
  });
  assert.equal(sale.ok, true, sale.msg);
  assert.equal(sale.sellOnPaid.length, 1, 'sell-on dibayar sekali');
  assert.equal(sale.sellOnPaid[0].amount, Math.round(saleFee * 0.2));
  assert.equal(MG.aiTransferBudget(s, clubId), originBudget + Math.round(saleFee * 0.2),
    'klub asal menerima sell-on');
  assert.ok(s.financeLog.some(f => /Sell-on 20%/.test(f.label)), 'log keuangan sell-on');
  // Buy-back oleh user.
  const clause = s.transferMarket.clauses.find(c => c.type === 'buy-back' &&
    c.beneficiaryClubId === s.userClubId && c.playerId === p.id);
  assert.ok(clause, 'klausul buy-back user aktif');
  s.balance += clause.fee * 2;
  p.loyalty = 30;
  const back = MG.executeBuyBack(s, clause.id, Math.round(p.wage * 1.3), 3);
  assert.equal(back.ok, true, back.msg);
  assert.equal(clause.status, 'used');
  assert.ok(s.clubs[s.userClubId].squad.some(x => x.id === p.id), 'pemain kembali lewat buy-back');
});

test('agen & loyalitas: perpanjangan, tidak bahagia, minta dijual', () => {
  const s = career('persija', 265);
  const p = s.clubs[s.userClubId].squad[0];
  assert.ok(p.agent && p.agent.name && MG.AGENT_STYLES[p.agent.style], 'agen terisi');
  assert.ok(p.loyalty >= 5 && p.loyalty <= 98, 'loyalitas terisi');
  p.contract = 1;
  const wageBefore = p.wage;
  const ext = MG.extendContract(s, p.id);
  assert.equal(ext.ok, true, ext.msg);
  assert.ok(p.wage > wageBefore, 'gaji naik mengikuti tuntutan agen');
  assert.ok(s.financeLog.some(f => /Fee agen perpanjangan/.test(f.label)), 'fee agen perpanjangan tercatat');
  assert.ok(!MG.expiringContracts(s).some(x => x.id === p.id), 'hilang dari daftar kontrak habis');
  // Pemain bintang jarang main + moral rendah -> tidak bahagia -> minta dijual.
  const star = s.clubs[s.userClubId].squad.slice().sort((a, b) => b.rating - a.rating)[0];
  star.morale = 30; star.minutes = 0; star.injury = 0; star.loyalty = 25;
  s.matchdayIndex = 12;
  for (let seed = 1; seed < 60 && !star.transferRequest; seed++) {
    MG.transferWeeklyTick(s, new MG.RNG(seed));
  }
  assert.equal(star.unhappy, true, 'pemain menjadi tidak bahagia');
  assert.equal(star.transferRequest, true, 'pemain meminta dijual');
  assert.equal(star.listed, false, 'minta dijual TIDAK auto masuk daftar jual (V2.9.11)');
  assert.ok(MG.decideTransferRequest(s, star.id, true).ok, 'manajer setujui');
  assert.equal(star.listed, true, 'setelah disetujui baru masuk daftar jual');
  assert.ok(s.news.some(n => /meminta dijual/.test(n.title)), 'berita minta dijual');
});

test('transfer AI: anggaran, kebutuhan posisi, tanpa duplikasi/kekosongan', () => {
  const s = career('persija', 266);
  s.matchdayIndex = 6; // deadline day: AI lebih aktif
  let totalMoves = 0;
  for (let seed = 1; seed <= 24; seed++) {
    totalMoves += MG.aiTransferTickAdvanced(s, new MG.RNG(seed * 17));
  }
  assert.ok(totalMoves > 0, 'ada transfer AI yang selesai: ' + totalMoves);
  const ids = [];
  for (const clubId of Object.keys(s.clubs)) {
    const squad = s.clubs[clubId].squad;
    assert.ok(squad.length >= 18, clubId + ' skuat tidak kosong: ' + squad.length);
    for (const pos of ['GK', 'DF', 'MF', 'FW']) {
      assert.ok(squad.filter(p => p.pos === pos).length >= 2,
        clubId + ' posisi ' + pos + ' tidak kosong');
    }
    squad.forEach(p => ids.push(p.id));
  }
  assert.equal(new Set(ids).size, ids.length, 'tidak ada pemain duplikat');
  assert.ok(s.transferLog.some(t => t.dir === 'ai'), 'transfer AI tercatat');
  assert.ok(s.news.some(n => n.cat === 'transfer' && /DEAL/.test(n.title)), 'berita transfer AI');
  // Klub AI miskin tidak bisa membeli pemain mahal.
  const poor = s.leagueIds.find(id => id !== s.userClubId);
  s.transferMarket.aiBudgets[poor] = 1e6;
  const target = s.clubs[s.userClubId].squad.slice().sort((a, b) => b.value - a.value)[0];
  const res = MG.executeTransfer(s, {
    fromClubId: s.userClubId, toClubId: poor, playerId: target.id,
    offer: { fee: Math.max(target.value, 5e9), wage: target.wage, years: 3 }
  });
  assert.equal(res.ok, false, 'AI tanpa anggaran ditolak');
  assert.match(res.msg, /tidak mampu/);
});

test('migrasi save lama: pendingOffer jadi thread, agen/loyalitas terisi', () => {
  const s = career('persija', 267);
  const old = JSON.parse(JSON.stringify(s));
  delete old.transferMarket;
  const star = old.clubs[old.userClubId].squad[0];
  old.pendingOffer = { playerId: star.id, playerName: star.name,
    buyerId: old.leagueIds[1], buyerName: MG.clubData(old.leagueIds[1]).name, fee: 5e9 };
  Object.values(old.clubs).forEach(c => c.squad.forEach(p => {
    delete p.agent; delete p.loyalty; delete p.unhappy; delete p.transferRequest;
  }));
  const migrated = MG.migrateSaveData(old);
  assert.ok(migrated, 'save lama termigrasi');
  assert.ok(migrated.transferMarket, 'transferMarket dibuat');
  const thread = migrated.transferMarket.negotiations.find(n => n.direction === 'in');
  assert.ok(thread && thread.playerId === star.id, 'pendingOffer lama jadi thread tawaran masuk');
  assert.equal(migrated.pendingOffer.negotiationId, thread.id);
  const mp = migrated.clubs[migrated.userClubId].squad[0];
  assert.ok(mp.agent && mp.loyalty != null, 'agen/loyalitas disemai saat migrasi');
  // Negosiasi hasil migrasi tetap bisa ditolak/diterima lewat API baru.
  const rej = MG.rejectIncomingOffer(migrated, thread.id);
  assert.equal(rej.ok, true);
  assert.equal(migrated.pendingOffer, null);
});

test('ekonomi representatif semusim tetap seimbang dengan transfer lanjutan', () => {
  for (const [clubId, label] of [['persija', 'ID div1'], ['idn-l4-ps-mojokerto-putra', 'Liga 4 PSMP']]) {
    const s = career(clubId, 268);
    MG.signAllCommercialSlots(s);
    if (MG.sellSeasonTickets) MG.sellSeasonTickets(s);
    const start = s.balance;
    playSeason(s);
    console.log('  ekonomi', label, MG.fmtRp(start), '->', MG.fmtRp(s.balance));
    assert.ok(s.balance > 0, label + ' berakhir positif: ' + MG.fmtRp(s.balance));
    const ids = [];
    Object.values(s.clubs).forEach(c => c.squad.forEach(p => ids.push(p.id)));
    assert.equal(new Set(ids).size, ids.length, label + ' tidak ada duplikasi pemain semusim');
  }
});

test('guard file fase C: script, cache-bust 23, SW v3-20, UI transfer', () => {
  const index = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  assert.match(index, /js\/transfer\.js\?v=20261230-56/, 'transfer.js dimuat cache-bust 23');
  assert.ok(!index.includes('20261228-14'), 'cache-bust lama bersih');
  const sw = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
  assert.match(sw, /manajer-garuda-v3-53/, 'SW v3-20');
  assert.match(sw, /js\/transfer\.js/, 'transfer.js di precache SW');
  const ui = fs.readFileSync(path.join(root, 'js/ui.js'), 'utf8');
  for (const label of ['Negosiasi Berjalan', 'Klausul &amp; Kewajiban Transfer',
    'Deadline Day', 'Agen &amp; Loyalitas', 'buy-sellon', 'buy-installment',
    'execute-buyback', 'counter-incoming', 'Jendela: matchday']) {
    assert.ok(ui.includes(label), 'UI memuat: ' + label);
  }
  const css = fs.readFileSync(path.join(root, 'css/style.css'), 'utf8');
  assert.ok(!/font-size:\s*[0-9]px/.test(css), 'tidak ada font di bawah 10px di CSS (aturan V2.6.3)');
  assert.match(css, /\.negotiation-card/, 'CSS negosiasi ada');
  const validate = fs.readFileSync(path.join(root, '.github/workflows/validate.yml'), 'utf8');
  assert.match(validate, /tests\/ci-run\.js/, 'validate menjalankan v251');
});

console.log('\nV2.5.1 transfer tests passed (' + passed + ' tests).');
