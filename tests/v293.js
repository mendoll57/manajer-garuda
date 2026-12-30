'use strict';
// Tes V2.9.3: database MLS + pencarian Ronaldo/Messi seluruh katalog,
// bug negosiasi bertumpuk, harga bintang tier triliunan, label
// bintang/wonderkid, nama agen sesuai liga, migrasi nilai save lama.
// Jalankan: node tests/v293.js
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
['utils', 'data-clubs', 'data-expansion', 'data-indonesia-tiers', 'data-real',
 'icons', 'data-world', 'data-lower', 'data-southamerica', 'data-liga4', 'data-fifa','data-league-rules',
 'generate', 'engine', 'state', 'live', 'manager', 'crud', 'world',
 'commercial', 'academy', 'transfer', 'national', 'media', 'continental',
 'storage', 'feedback'].forEach((m) => require('../js/' + m + '.js'));
// Data skuad per liga yang relevan (browser: lazy-load saat pencarian).
['sa-spl', 'us-mls', 'es-laliga', 'en-premier'].forEach((l) =>
  require('../data/players/' + l + '.js'));

const MG = globalThis.MG;
const root = path.join(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');
let passed = 0;
function test(name, fn) { fn(); passed++; console.log('ok -', name); }
function career(clubId, seed) {
  return MG.newCareer({ manager: 'Bos', difficulty: 'normal',
    gameMode: 'normal', clubId: clubId || 'persija', seed: seed || 293 });
}

test('katalog naik: 24 negara / 37 liga / 735 klub, MLS 30 klub berlabel jujur', () => {
  assert.equal(MG.COUNTRIES.length, 24);
  assert.equal(MG.LEAGUES.length, 37);
  assert.equal(MG.catalogClubs().length, 735);
  const mls = MG.clubsInLeague('us-mls');
  assert.equal(mls.length, 30);
  assert.ok(MG.countryById('US'));
  assert.equal(MG.countryById('US').region, 'Amerika Utara');
  assert.ok(MG.SCOUT_REGIONS['amerika-utara'].countries.includes('US'));
  mls.forEach((c) => {
    assert.equal(c.logoFile, false, c.name + ' badge prosedural berlabel');
    assert.equal(c.playerData, 'semi-real');
    assert.match(MG.dataStatusLabel(c), /sebagian pemain asli/);
    assert.match(MG.dataStatusLabel(c), /badge prosedural/);
  });
  let realTuples = 0;
  mls.forEach((c) => {
    realTuples += (MG.REAL_SQUADS_BY_LEAGUE['us-mls'][c.id] || []).length;
  });
  assert.equal(realTuples, 110, '110 pemain asli MLS (bintang & inti)');
  assert.ok(fs.existsSync(path.join(root, 'v293-assets.zip')));
});

test('Ronaldo & Messi ketemu pencarian marketplace + scouting dari karier Indonesia', () => {
  const s = career('persija');
  const m1 = MG.marketplacePlayers(s, { q: 'cristiano' });
  const ron = m1.items.find((x) => x.player.name === 'Cristiano Ronaldo');
  assert.ok(ron, 'Ronaldo ketemu di marketplace');
  assert.equal(ron.clubName, 'Al Nassr');
  assert.equal(ron.player.rating, 84);
  assert.ok(ron.player.value > 20e9 && ron.player.value < 120e9,
    'nilai Ronaldo wajar umur 41: ' + MG.fmtRp(ron.player.value));
  const m2 = MG.marketplacePlayers(s, { q: 'messi' });
  const mes = m2.items.find((x) => x.player.name === 'Lionel Messi');
  assert.ok(mes, 'Messi ketemu di marketplace');
  assert.equal(mes.clubName, 'Inter Miami CF');
  assert.equal(mes.player.rating, 87);
  // Scouting (halaman pemain muda): pencarian nama eksplisit tetap ketemu.
  const sc = MG.youthProspects(s, { q: 'messi', ageMax: '23' });
  assert.ok(sc.items.some((x) => x.player.name === 'Lionel Messi'),
    'Messi ketemu di scouting meski batas umur 23');
  const sc2 = MG.youthProspects(s, { q: 'ronaldo', ageMax: '19' });
  assert.ok(sc2.items.some((x) => x.player.name === 'Cristiano Ronaldo'));
  // Tanpa pencarian nama, scouting tetap fokus muda.
  const young = MG.youthProspects(s, { ageMax: '23' });
  assert.ok(young.items.every((x) => x.player.age <= 23));
  // Browse negara AS -> Inter Miami -> Messi ada di skuad pratinjau.
  const info = MG.previewClubSquad(s, 'us-inter-miami-cf');
  assert.ok(info.players.some((p) => p.name === 'Lionel Messi' && p.real));
  assert.ok(info.players.length >= 23);
  // Pencarian tidak menginstansiasi klub ke save.
  assert.ok(!s.clubs['us-inter-miami-cf'] && !s.clubs['sa-al-nassr']);
});

test('negosiasi bertumpuk: 3 tawaran masuk semua bisa diproses, tepat yang diklik', () => {
  const s = career('persija');
  MG.ensureTransferState(s);
  const squad = s.clubs[s.userClubId].squad;
  const buyers = Object.keys(s.clubs).filter((id) => id !== s.userClubId).slice(0, 3);
  squad.slice(0, 3).forEach((p, i) => {
    s.transferMarket.negotiations.unshift({
      id: 'neg-' + (++s.nextId) + '-' + p.id, direction: 'in',
      playerId: p.id, playerName: p.name, fromClubId: s.userClubId,
      toClubId: buyers[i], status: 'awaiting-user', round: 1, maxRounds: 3,
      offer: { fee: Math.round(p.value * 1.2), wage: 1e8, years: 3,
        sellOnPct: 0, buyBackFee: 0, buyBackSeasons: 0, installmentPct: 0,
        bonusApps: 0, bonusGoals: 0, bonusAmount: 0 },
      counterFee: null, askingFee: null, history: [],
      createdSeason: s.season, createdMd: 0, expiresMd: null, reason: 'tawaran'
    });
  });
  // Render berulang (ensure) tidak boleh menggelembungkan tumpukan.
  for (let i = 0; i < 5; i++) MG.activeNegotiations(s);
  let act = MG.activeNegotiations(s).filter((t) => t.direction === 'in');
  assert.equal(act.length, 3, 'tetap 3, tidak beranak duplikat legacy');
  assert.ok(!act.some((t) => t.legacyPending));
  // Klik paling atas: tolak. Yang hilang tepat yang itu.
  const top = act[0];
  const r1 = MG.rejectIncomingOffer(s, top.id);
  assert.ok(r1.ok && r1.thread.id === top.id);
  act = MG.activeNegotiations(s).filter((t) => t.direction === 'in');
  assert.equal(act.length, 2);
  assert.ok(!act.some((t) => t.id === top.id));
  // Tengah: counter masuk akal -> diproses (counter/terima/mundur).
  const mid = act[0];
  const r2 = MG.counterIncomingOffer(s, mid.id, Math.round(mid.offer.fee * 1.1));
  assert.equal(r2.thread.id, mid.id);
  assert.ok(['counter', 'rejected'].includes(r2.thread.status),
    'counter diproses: ' + r2.thread.status);
  // Bawah: terima -> selesai, pemain pindah.
  act = MG.activeNegotiations(s).filter((t) => t.direction === 'in');
  const bottom = act[act.length - 1];
  const r3 = MG.acceptIncomingOffer(s, bottom.id);
  assert.ok(r3.ok, 'terima tawaran bawah: ' + r3.msg);
  assert.equal(r3.thread.status, 'completed');
  // Sisa hanya thread counter (bila belum mundur), bisa ditolak juga.
  MG.activeNegotiations(s).filter((t) => t.direction === 'in')
    .forEach((t) => assert.ok(MG.rejectIncomingOffer(s, t.id).ok));
  assert.equal(MG.activeNegotiations(s).filter((t) => t.direction === 'in').length, 0);
  assert.equal(s.pendingOffer, null);
});

test('save lama dengan duplikat legacy menumpuk dibersihkan', () => {
  const s = career('persija');
  MG.ensureTransferState(s);
  const p = s.clubs[s.userClubId].squad[0];
  const buyer = Object.keys(s.clubs).find((id) => id !== s.userClubId);
  s.transferMarket.negotiations.unshift(
    { id: 'neg-legacy-' + p.id + '-' + s.season, direction: 'in',
      legacyPending: true, playerId: p.id, playerName: p.name,
      fromClubId: s.userClubId, toClubId: buyer, status: 'awaiting-user',
      round: 1, maxRounds: 3, offer: { fee: p.value }, counterFee: null,
      history: [], reason: 'duplikat' },
    { id: 'neg-real-1', direction: 'in', playerId: p.id, playerName: p.name,
      fromClubId: s.userClubId, toClubId: buyer, status: 'awaiting-user',
      round: 1, maxRounds: 3, offer: { fee: p.value }, counterFee: null,
      history: [], reason: 'asli' });
  s.pendingOffer = { playerId: p.id, playerName: p.name, buyerId: buyer,
    buyerName: buyer, fee: p.value, negotiationId: 'neg-real-1' };
  const act = MG.activeNegotiations(s).filter((t) => t.direction === 'in');
  assert.equal(act.length, 1, 'duplikat legacy dibuang');
  assert.equal(act[0].id, 'neg-real-1');
});

test('harga bintang realistis ratusan miliar-triliunan, pemain biasa tetap masuk akal', () => {
  const v = (name, rating, age, pot, scale) => MG.marketValueFor(
    { name, rating, age, potential: pot, contract: 3 }, { financeScale: scale });
  const mbappe = v('Kylian Mbappé', 91, 28, 93, 16);
  const haaland = v('Erling Haaland', 91, 26, 93, 26);
  const yamal = v('Lamine Yamal', 90, 19, 95, 16);
  // Koreksi user: tidak harus triliunan, ratusan miliar wajar asal
  // tidak jomplang (Mbappe Rp20M). Hanya paling elite sentuh triliunan.
  assert.ok(mbappe > 7e11 && mbappe < 1.6e12, 'Mbappe ~Rp1T: ' + MG.fmtRp(mbappe));
  assert.ok(haaland > 1e12, 'Haaland triliunan: ' + MG.fmtRp(haaland));
  assert.ok(yamal > 7e11, 'Yamal: ' + MG.fmtRp(yamal));
  assert.ok(v('X', 88, 25, 88, 26) > 3e11, 'elite 88 ratusan miliar');
  assert.ok(v('X', 85, 25, 85, 11) > 5e10 && v('X', 85, 25, 85, 11) < 1.5e11);
  // Kurva <=85 tidak berubah: pemain biasa/liga kecil sama seperti V2.7.
  assert.ok(v('X', 75, 25, 76, 1) > 5e9 && v('X', 75, 25, 76, 1) < 1.2e10);
  assert.ok(v('X', 65, 25, 66, 0.22) < 2e9, 'liga kecil tetap murah');
  // Rating megabintang deterministik di skuad asli.
  const s = career('es-real-madrid');
  const mb = s.clubs['es-real-madrid'].squad.find((p) => p.name === 'Kylian Mbappé');
  assert.ok(mb && mb.rating === 91, 'Mbappe rating 91');
  assert.ok(mb.value > 7e11, 'nilai Mbappe di save: ' + MG.fmtRp(mb.value));
});

test('ekonomi: klub elite bisa mengusahakan bintang, klub kecil tidak; musim tetap sehat', () => {
  const elite = career('es-real-madrid');
  const mbappe = elite.clubs['es-real-madrid'].squad
    .find((p) => p.name === 'Kylian Mbappé');
  assert.ok(elite.balance > mbappe.value * 0.35,
    'saldo elite ' + MG.fmtRp(elite.balance) + ' vs Mbappe ' + MG.fmtRp(mbappe.value));
  const small = career('persija');
  assert.ok(small.balance < mbappe.value * 0.1,
    'klub Indonesia tidak bisa beli Mbappe: ' + MG.fmtRp(small.balance));
  // Anggaran AI elite sepadan tier baru, AI liga kecil tidak berubah.
  const aiElite = MG.aiTransferBudget(elite,
    Object.keys(elite.clubs).find((id) => id !== elite.userClubId));
  assert.ok(aiElite > 3e11, 'budget AI La Liga: ' + MG.fmtRp(aiElite));
  const aiSmall = MG.aiTransferBudget(small,
    Object.keys(small.clubs).find((id) => id !== small.userClubId));
  assert.ok(aiSmall < 8e10, 'budget AI Indonesia tetap: ' + MG.fmtRp(aiSmall));
  // Sim semusim karier elite + Indonesia: saldo akhir tidak runtuh.
  [elite, small].forEach((s) => {
    let guard = 0;
    while (!s.seasonOver && guard++ < 80) MG.playNextMatchday(s);
    assert.ok(s.seasonOver, 'musim selesai');
    assert.ok(s.balance > -2e11, 'saldo akhir sehat: ' + MG.fmtRp(s.balance));
  });
});

test('label bintang & wonderkid: ambang jelas', () => {
  assert.deepEqual(MG.playerTier({ name: 'X', rating: 85, potential: 85, age: 27 }),
    { star: true, wonderkid: false });
  assert.deepEqual(MG.playerTier({ name: 'X', rating: 84, potential: 84, age: 27 }),
    { star: false, wonderkid: false });
  assert.deepEqual(MG.playerTier({ name: 'Cristiano Ronaldo', rating: 84, potential: 84, age: 41 }),
    { star: true, wonderkid: false }, 'megabintang tetap bintang');
  assert.deepEqual(MG.playerTier({ name: 'X', rating: 78, potential: 86, age: 21 }),
    { star: false, wonderkid: true });
  assert.deepEqual(MG.playerTier({ name: 'X', rating: 78, potential: 86, age: 22 }),
    { star: false, wonderkid: false }, '22 th bukan wonderkid');
  assert.deepEqual(MG.playerTier({ name: 'Lamine Yamal', rating: 90, potential: 95, age: 19 }),
    { star: true, wonderkid: true }, 'keduanya bisa sekaligus');
  const ui = read('js/ui.js');
  assert.match(ui, /tierBadges/);
  assert.match(ui, /star-badge/);
  assert.match(ui, /wonder-badge/);
  assert.match(read('js/icons.js'), /sparkles:/);
  // saleBadges sentral dipakai skuad/marketplace/browse/transfer/detail.
  assert.match(ui, /function saleBadges\(p, opts\) \{\s*var out = tierBadges\(p\);/);
});

test('nama agen sesuai liga: Eropa bukan Indonesia, Indonesia fleksibel, save lama diperbaiki', () => {
  const ID_FIRST = ['Raka', 'Dimas', 'Sinta', 'Bimo', 'Ayu', 'Fajar', 'Nadia',
    'Rizky', 'Putri', 'Andi', 'Maya', 'Galang', 'Intan', 'Yoga', 'Dewi', 'Arief'];
  const isIdName = (n) => ID_FIRST.includes(String(n).split(' ')[0]);
  const s = career('en-arsenal');
  let checked = 0;
  Object.keys(s.clubs).forEach((cid) => {
    s.clubs[cid].squad.forEach((p) => {
      MG.ensurePlayerAgent(p, cid);
      if (p.nat !== 'IDN') {
        assert.ok(!isIdName(p.agent.name),
          p.name + ' (' + cid + ') agennya ' + p.agent.name);
        checked++;
      }
    });
  });
  assert.ok(checked > 400, 'ratusan pemain Premier League tercek: ' + checked);
  // Save lama: agen Indonesia pada pemain asing di klub Inggris diganti,
  // gaya/fee dipertahankan.
  const p = { id: 'px1', name: 'Bukayo Saka', nat: 'ENG',
    agent: { name: 'Raka Pratama', style: 'keras' }, loyalty: 60 };
  MG.ensurePlayerAgent(p, 'en-arsenal');
  assert.ok(!isIdName(p.agent.name), 'agen lama diganti: ' + p.agent.name);
  assert.equal(p.agent.style, 'keras');
  // Pemain Indonesia di luar negeri boleh tetap agen Indonesia.
  const p2 = { id: 'px2', name: 'Jay Idzes', nat: 'IDN',
    agent: { name: 'Raka Pratama', style: 'kooperatif' }, loyalty: 60 };
  MG.ensurePlayerAgent(p2, 'en-arsenal');
  assert.equal(p2.agent.name, 'Raka Pratama');
  // Liga Indonesia: pemain lokal mayoritas agen Indonesia, asing internasional.
  const si = career('persija');
  let local = 0, localId = 0, foreign = 0, foreignId = 0;
  Object.keys(si.clubs).forEach((cid) => {
    const cd = MG.clubData(cid);
    if (!cd || cd.country !== 'ID') return;
    si.clubs[cid].squad.forEach((pl) => {
      MG.ensurePlayerAgent(pl, cid);
      if (pl.nat === 'IDN') { local++; if (isIdName(pl.agent.name)) localId++; }
      else { foreign++; if (isIdName(pl.agent.name)) foreignId++; }
    });
  });
  assert.ok(localId / local > 0.5, 'lokal mayoritas agen Indo: ' + localId + '/' + local);
  assert.equal(foreignId, 0, 'asing di Indonesia agen internasional');
});

test('migrasi save lama: nilai dihitung ulang sekali, saldo utuh, idempoten', () => {
  const s = career('es-real-madrid');
  const mb = s.clubs['es-real-madrid'].squad.find((p) => p.name === 'Kylian Mbappé');
  // Simulasikan save V2.9.2: nilai lama kecil, rating acak, tanpa flag.
  mb.value = 20e9; mb.releaseClause = 40e9; mb.rating = 82;
  delete s.valueV293;
  const balanceBefore = s.balance;
  const data = JSON.parse(JSON.stringify(s));
  const migrated = MG.migrateSaveData(data);
  assert.ok(migrated);
  const mb2 = migrated.clubs['es-real-madrid'].squad
    .find((p) => p.name === 'Kylian Mbappé');
  assert.equal(mb2.rating, 91);
  assert.ok(mb2.value > 7e11, 'nilai baru realistis: ' + MG.fmtRp(mb2.value));
  assert.equal(migrated.balance, balanceBefore, 'saldo tidak diubah');
  assert.ok(migrated.news.some((n) => /V2\.9\.3/.test(n.title + n.body)),
    'berita penjelasan migrasi');
  const valueAfter = mb2.value;
  const again = MG.migrateSaveData(JSON.parse(JSON.stringify(migrated)));
  const mb3 = again.clubs['es-real-madrid'].squad
    .find((p) => p.name === 'Kylian Mbappé');
  assert.equal(mb3.value, valueAfter, 'idempoten');
});

test('versi V2.9.3: cache-bust 20261230-57, SW v3-31, workflow zip+test', () => {
  assert.match(read('index.html'), /20261230-57/);
  assert.ok(!read('index.html').includes('20261229-31'));
  assert.match(read('sw.js'), /manajer-garuda-v3-54/);
  assert.match(read('.github/workflows/validate.yml'), /v293-assets\.zip/);
  assert.match(read('.github/workflows/validate.yml'), /tests\/ci-run\.js/);
  assert.match(read('.github/workflows/deploy.yml'), /v293-assets\.zip/);
  assert.match(read('README.md'), /V2\.9\.3 \(Database dunia/);
});

console.log('\n' + passed + ' tes V2.9.3 lolos.');
