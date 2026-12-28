// Tes logika: node tests/sim.js
const fs = require('fs'), path = require('path'), assert = require('assert');
const root = path.join(__dirname, '..');
globalThis.window = globalThis;
for (const m of fs.readFileSync(path.join(root, 'index.html'), 'utf8').matchAll(/src="(js\/[^"]+)"/g))
  if (!/ui\.js|icons\.js/.test(m[1])) require(path.join(root, m[1]));
const MG = globalThis.MG;
const nc = (seed = 1, clubId = 'persija') => MG.newCareer({ manager: 'T', clubId, seed });
const me = s => s.clubs[s.userClubId].squad;
const rival = s => s.leagueIds.find(i => i !== s.userClubId);
const play = s => { let n = 0; while (!s.seasonOver && !s.sacked && n++ < 150) MG.playNextMatchday(s); };

let s = nc(); const free = s.freeAgents.find(p => p.nat === 'IDN');
assert(!MG.buyPlayer(s, 'free', free.id, -1e12, 1e9, 3).ok, 'biaya negatif ditolak');
assert(MG.setTicketPrice(s, 1e12) <= MG.clubData('persija').ticket * 3, 'tiket dibatasi');

s = nc(); const o = rival(s), loan = s.clubs[o].squad.find(p => p.nat === 'IDN');
assert(MG.loanPlayer(s, o, loan.id).ok);
s.pendingOffer = { playerId: loan.id, buyerId: s.leagueIds[2], buyerName: 'x', fee: 1 };
assert(!MG.acceptOffer(s).ok, 'pemain pinjaman tidak bisa dijual');
play(s); MG.nextSeason(s, false);
assert(s.clubs[o].squad.some(p => p.id === loan.id) && !me(s).some(p => p.id === loan.id), 'pinjaman kembali ke klub asal');

s = nc(); const pid = me(s)[0].id; me(s)[0].contract = 1;
assert(MG.extendContract(s, pid).ok && !MG.extendContract(s, pid).ok, 'perpanjang sekali per musim');
me(s).length = MG.MIN_SQUAD;
assert(!MG.releasePlayer(s, me(s)[0].id).ok, 'skuat minimum');
s = nc(); s.balance = -5e14; play(s); assert(s.sacked, 'krisis keuangan berujung pemecatan');

s = nc(2); play(s); MG.nextSeason(s, false);
const moved = s.leaguesState.idn2.clubIds.find(i => MG.BASE_LEAGUE[i] === 'idn1');
const saved = JSON.stringify(s); MG.syncLeagues(null); MG.syncLeagues(MG.parseSave(saved));
assert.strictEqual(MG.clubData(moved).leagueId, 'idn2', 'divisi bertahan setelah reload');
assert.strictEqual(MG.parseSave('{"version":1}'), null);
console.log('SEMUA TES LOLOS');

// Fitur tambahan
s = nc(5);
assert(!s.sponsor && !s.apparel, 'sponsor tidak dipilih di awal');
assert(MG.signSponsor(s, 'sponsor', MG.sponsorOffers(s, 'sponsor')[0].idx).ok);
assert(!MG.signSponsor(s, 'sponsor', 0).ok, 'tidak bisa dobel sponsor');
for (const f of Object.keys(MG.FORMATIONS)) {
  assert.strictEqual(MG.SHAPES[f].length, 11, f);
  MG.SHAPES[f].forEach((sh, i) => assert(MG.DPOS[MG.FORMATIONS[f][i]].includes(sh[0]), f + ' slot ' + i));
}
for (const t of ['B', 'C']) assert(MG.teamPool(s, me(s), t, '4-3-3').length >= 16, 'tim ' + t);
for (let i = 0; i < 3 && !s.sacked; i++) {
  play(s);
  assert(s.awards.some(a => a.season === s.season), 'ada penghargaan');
  assert(Number.isFinite(s.balance));
  if (!s.sacked) MG.nextSeason(s, false);
  assert(me(s).every(p => p.age < 42 && p.rating <= 99));
}
console.log('FITUR TAMBAHAN LOLOS', 'musim', s.season, 'penghargaan', s.awards.length);
