'use strict';
// Tes V2.8.3: Staff redesign total + marketplace staff (filter peran,
// kandidat berkonteks klub, quote pesangon+kompensasi, penolakan elite ke
// klub kecil, dana kurang, fokus tugas berefek, save lama utuh).
// Jalankan: node tests/v283.js
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
['utils', 'data-clubs', 'data-expansion', 'data-indonesia-tiers', 'data-real',
 'icons', 'data-world', 'data-lower', 'data-southamerica', 'data-liga4', 'data-fifa','data-league-rules',
 'generate', 'engine', 'state', 'live', 'manager', 'crud', 'world',
 'commercial', 'academy', 'transfer', 'national', 'media', 'continental',
 'storage', 'feedback'].forEach((m) => require('../js/' + m + '.js'));

const MG = globalThis.MG;
const root = path.join(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');
let passed = 0;
function test(name, fn) { fn(); passed++; console.log('ok -', name); }
function career(seed, opts) {
  return MG.newCareer(Object.assign({ manager: 'Bos', difficulty: 'normal',
    gameMode: 'normal', clubId: 'persija', seed: seed || 283 }, opts || {}));
}

test('marketplace: 4 kandidat per peran, berkebangsaan, klub asal/bebas + kompensasi', () => {
  const s = career();
  assert.equal(s.staffMarket.length, MG.STAFF_ROLES.length * 4);
  MG.STAFF_ROLES.forEach((r) => {
    assert.equal(s.staffMarket.filter((c) => c.role === r.key).length, 4, r.key);
  });
  s.staffMarket.forEach((c) => {
    assert.ok(c.nat, 'kebangsaan ada');
    if (c.fromClub) assert.ok(c.compFee > 0, 'dari klub lain ada kompensasi');
    else assert.equal(c.compFee, 0, 'bebas tanpa kompensasi');
  });
  assert.ok(s.staffMarket.some((c) => c.fromClub), 'ada kandidat dari klub lain');
  assert.ok(s.staffMarket.some((c) => !c.fromClub), 'ada kandidat bebas');
});

test('kualitas kandidat menyesuaikan level klub (klub kecil tidak dibanjiri elite)', () => {
  const small = career(2831, { clubId: 'idn-l4-ps-mojokerto-putra' });
  const club = MG.clubData('idn-l4-ps-mojokerto-putra');
  const ratings = small.staffMarket.map((c) => c.rating).sort((a, b) => a - b);
  const median = ratings[Math.floor(ratings.length / 2)];
  assert.ok(median <= club.strength + 8,
    'median kandidat ' + median + ' selevel klub ' + club.strength);
  const elite = small.staffMarket.filter((c) => c.rating > club.strength + 16);
  assert.ok(elite.length <= MG.STAFF_ROLES.length, 'elite hanya sebagian kecil');
});

test('filter peran marketplace bekerja (logika daftar UI)', () => {
  const s = career();
  const scouts = s.staffMarket.filter((c) => c.role === 'scout');
  assert.equal(scouts.length, 4);
  assert.ok(scouts.every((c) => c.role === 'scout'));
  const ui = read('js/ui.js');
  assert.match(ui, /Marketplace Staff/);
  assert.match(ui, /staff-market-role/);
  assert.match(ui, /staff-market-sort/);
  assert.match(ui, /staff-market-q/);
});

test('quote transparan: pesangon 3 bulan + kompensasi = total, selisih gaji', () => {
  const s = career();
  const cand = s.staffMarket.find((c) => c.fromClub) || s.staffMarket[0];
  const q = MG.staffHireQuote(s, cand);
  assert.equal(q.severance, s.staff[cand.role].wage * 3);
  assert.equal(q.compFee, cand.compFee || 0);
  assert.equal(q.total, q.severance + q.compFee);
  assert.equal(q.wageDelta, cand.wage - s.staff[cand.role].wage);
});

test('rekrut mengganti staff, biaya tercatat di log, efek langsung berubah', () => {
  const s = career();
  s.balance = 500e9;
  const cand = s.staffMarket.filter((c) => c.role === 'scout')
    .sort((a, b) => b.rating - a.rating)[0];
  const before = MG.staffEffects(s);
  const balBefore = s.balance;
  const q = MG.staffHireQuote(s, cand);
  const r = MG.hireStaff(s, cand.id);
  assert.equal(r.ok, true, r.msg);
  assert.equal(s.staff.scout.id, cand.id);
  assert.equal(s.balance, balBefore - q.total);
  assert.ok(!s.staffMarket.some((c) => c.id === cand.id), 'kandidat keluar dari marketplace');
  assert.ok(s.financeLog.some((l) => /Pesangon|Kompensasi/.test(l.label || l.note || JSON.stringify(l))),
    'biaya tercatat di log keuangan');
  const after = MG.staffEffects(s);
  assert.equal(after.scout, cand.rating);
  assert.ok(after.scoutError <= before.scoutError || cand.rating <= before.scout);
  assert.equal(MG.staffWageTotal(s),
    Object.values(s.staff).reduce((a, st) => a + st.wage, 0));
  const proj = MG.financeProjection(s);
  assert.equal(proj.staffWages, MG.staffWageTotal(s), 'gaji staff masuk proyeksi');
  assert.ok(proj.wages >= proj.staffWages, 'gaji staff bagian dari beban gaji');
});

test('staff elite menolak klub kecil dengan alasan jujur', () => {
  const s = career(2832, { clubId: 'idn-l4-ps-mojokerto-putra' });
  s.balance = 500e9;
  const elite = s.staffMarket.slice().sort((a, b) => b.rating - a.rating)[0];
  elite.rating = 92; // paksa elite untuk menguji jalur penolakan
  const q = MG.staffHireQuote(s, elite);
  assert.equal(q.willAccept, false);
  assert.match(q.reason, /menolak/);
  const r = MG.hireStaff(s, elite.id);
  assert.equal(r.ok, false);
  assert.match(r.msg, /menolak/);
  assert.notEqual(s.staff[elite.role].id, elite.id, 'staff lama tidak terganti');
});

test('dana tidak cukup: rekrut ditolak, saldo dan staff utuh', () => {
  const s = career();
  const cand = s.staffMarket[0];
  const q = MG.staffHireQuote(s, cand);
  s.balance = Math.max(0, q.total - 1);
  const oldId = s.staff[cand.role].id;
  const r = MG.hireStaff(s, cand.id);
  assert.equal(r.ok, false);
  assert.match(r.msg, /Dana tidak cukup/);
  assert.equal(s.staff[cand.role].id, oldId);
  assert.equal(s.balance, Math.max(0, q.total - 1));
});

test('fokus tugas mengubah efek nyata sesuai label kartu', () => {
  const s = career();
  // V2.9.10: fokus 'seimbang' berefek nol dihapus; baseline = fokus
  // berefek lain, trade-off dibuktikan dua arah.
  MG.setStaffFocus(s, 'commercial', 'merch');
  MG.setStaffFocus(s, 'headcoach', 'hasil');
  MG.setStaffFocus(s, 'scout', 'potensi');
  MG.setStaffFocus(s, 'ops', 'perjalanan');
  const base = MG.staffEffects(s);
  assert.equal(MG.setStaffFocus(s, 'commercial', 'sponsor').ok, true);
  let fx = MG.staffEffects(s);
  assert.ok(fx.sponsorMult > base.sponsorMult, 'fokus sponsor menaikkan sponsor');
  assert.ok(fx.merchMult < base.merchMult, 'trade-off merch turun');
  MG.setStaffFocus(s, 'headcoach', 'pengembangan');
  fx = MG.staffEffects(s);
  assert.ok(fx.devMult > base.devMult, 'fokus pengembangan menaikkan dev');
  assert.equal(fx.coach, base.coach - 4);
  MG.setStaffFocus(s, 'scout', 'akurat');
  assert.ok(MG.staffEffects(s).scoutError <= base.scoutError);
  MG.setStaffFocus(s, 'ops', 'hemat');
  assert.ok(MG.staffEffects(s).opsCostMult < base.opsCostMult);
  assert.equal(MG.setStaffFocus(s, 'ops', 'ngawur').ok, false);
  assert.equal(MG.staffFocusOf(s, 'ops'), 'hemat');
  // Semua peran punya opsi fokus + ikon kartu di UI.
  MG.STAFF_ROLES.forEach((r) => assert.ok(MG.STAFF_FOCUS[r.key].length >= 2 && !MG.STAFF_FOCUS[r.key].some((o) => o.key === 'seimbang'), r.key));
  const ui = read('js/ui.js');
  assert.match(ui, /STAFF_ROLE_ICON/);
  assert.match(ui, /Efek: <b>/);
  assert.match(ui, /Fokus tugas/);
});

test('marketplace berputar per fase musim, idempoten dalam fase sama', () => {
  const s = career();
  const ids1 = s.staffMarket.map((c) => c.id).join(',');
  assert.equal(MG.ensureStaffMarket(s), false, 'fase sama tidak regenerasi');
  assert.equal(s.staffMarket.map((c) => c.id).join(','), ids1);
  s.matchdayIndex = 20; // fase paruh musim
  assert.equal(MG.ensureStaffMarket(s), true, 'ganti fase regenerasi');
  assert.notEqual(s.staffMarket.map((c) => c.id).join(','), ids1);
  assert.equal(MG.ensureStaffMarket(s), false);
});

test('save lama: staff utuh, marketplace terisi, fokus default berefek', () => {
  const s = career();
  const staffIds = Object.values(s.staff).map((st) => st.id).join(',');
  const raw = JSON.parse(JSON.stringify(s));
  delete raw.staffFocus;
  delete raw.staffMarketPhaseKey;
  raw.staffMarket.forEach((c) => { delete c.nat; delete c.fromClub; delete c.compFee; });
  const migrated = MG.migrateSaveData(raw);
  assert.ok(migrated, 'migrasi berhasil');
  assert.equal(Object.values(migrated.staff).map((st) => st.id).join(','), staffIds,
    'staff existing tidak berubah');
  assert.equal(MG.staffFocusOf(migrated, 'scout'),
    MG.STAFF_FOCUS.scout[0].key);
  MG.ensureStaffMarket(migrated);
  assert.ok(migrated.staffMarket.length >= MG.STAFF_ROLES.length * 3,
    'marketplace terisi saat pertama dibuka');
  assert.ok(migrated.staffMarket.every((c) => c.nat), 'kandidat berkebangsaan');
  // Idempoten: migrasi kedua tidak mengubah staff.
  const again = MG.migrateSaveData(JSON.parse(JSON.stringify(migrated)));
  assert.equal(Object.values(again.staff).map((st) => st.id).join(','), staffIds);
});

test('sim representatif: musim Persija selesai, ekonomi tidak meledak oleh staff', () => {
  const s = career(2833);
  const staffMonthly = MG.staffWageTotal(s);
  assert.ok(staffMonthly > 0 && staffMonthly < MG.monthlyWageBill(s, s.userClubId),
    'gaji staff porsi wajar dari beban gaji');
  let guard = 0;
  while (!s.seasonOver && guard++ < 220) MG.playNextMatchday(s);
  assert.ok(s.seasonOver, 'musim selesai');
  assert.ok(Number.isFinite(s.balance), 'saldo finite: ' + s.balance);
});

test('guard: cache-bust 28, SW v3-25, anti-zoom & form 16px utuh', () => {
  assert.match(read('index.html'), /js\/ui\.js\?v=20261229-45/);
  assert.match(read('index.html'), /css\/style\.css\?v=20261229-45/);
  assert.ok(!/maximum-scale|user-scalable=no/.test(read('index.html')), 'pinch-zoom dibuka (panduan UI v2)');
  assert.match(read('sw.js'), /manajer-garuda-v3-42/);
  const css = read('css/style.css');
  assert.match(css, /\.staff-grid/);
  assert.match(css, /touch-action:manipulation/);
});

console.log('\nv283: ' + passed + '/' + passed + ' lulus');
