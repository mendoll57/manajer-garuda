'use strict';
// Tes V2.9.6: staff nama sesuai negara klub + marketplace campuran
// bendera, undangan timnas banyak negara sesuai rating/ranking FIFA
// (terima negara lain, pool katalog berlabel, progres generik),
// taktik klik/swipe card pitch (panel slot, siklus pemain fit,
// dropdown bawah dihapus, header tidak overlap), migrasi save lama,
// guard versi v36/SW v3-33.
// Jalankan: node tests/v296.js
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
function career(clubId, seed) {
  return MG.newCareer({ manager: 'Bos', difficulty: 'normal', gameMode: 'normal',
    clubId, seed: seed || 296 });
}

test('staff klub luar: bukan nama Indonesia, mayoritas negara klub', () => {
  const s = career('en-manchester-united', 2961);
  const staff = Object.values(s.staff);
  assert.equal(staff.length, 10);
  staff.forEach((st) => {
    assert.ok(st.natId, 'natId terisi ' + st.name);
    assert.notEqual(st.natId, 'ID', 'staff MU bukan Indonesia: ' + st.name);
    assert.ok(!MG.isIndonesianStaffName(st.name),
      'nama staff MU bukan nama Indonesia: ' + st.name);
  });
  const local = staff.filter((st) => st.natId === 'EN').length;
  assert.ok(local >= 6, 'mayoritas staff Inggris: ' + local);
  console.log('  staff MU:', staff.map((x) => x.name + ' [' + x.natId + ']').join(' | '));
});

test('staff klub Indonesia: campuran lokal + asing boleh', () => {
  const s = career('persib', 2962);
  const staff = Object.values(s.staff);
  const local = staff.filter((st) => st.natId === 'ID').length;
  assert.ok(local >= 5, 'mayoritas staff Indonesia: ' + local);
  staff.filter((st) => st.natId === 'ID').forEach((st) =>
    assert.ok(MG.isIndonesianStaffName(st.name), 'nama lokal Indonesia: ' + st.name));
  console.log('  staff Persib:', staff.map((x) => x.name + ' [' + x.natId + ']').join(' | '));
});

test('marketplace staff campuran kewarganegaraan + bendera UI', () => {
  const s = career('en-arsenal', 2963);
  const nats = new Set((s.staffMarket || []).map((c) => c.natId));
  assert.ok(nats.size >= 6, 'marketplace campuran negara: ' + [...nats].join(','));
  assert.ok(nats.has('EN'), 'ada kandidat lokal Inggris');
  assert.ok(nats.has('ID'), 'ada kandidat Indonesia yang bisa direkrut sadar');
  (s.staffMarket || []).forEach((c) => {
    assert.ok(c.natId && c.nat, 'kandidat punya negara asal');
    if (c.natId === 'ID') assert.ok(MG.isIndonesianStaffName(c.name));
    else assert.ok(!MG.isIndonesianStaffName(c.name),
      'kandidat asing bukan nama Indonesia: ' + c.name + ' [' + c.natId + ']');
  });
  const ui = read('js/ui.js');
  assert.ok(ui.includes('staffNatHtml') && ui.includes('MG.flagImg(cid, 18)'),
    'UI staff menampilkan bendera negara asal');
});

test('migrasi save lama: staff asing bernama Indonesia diganti deterministik', () => {
  const s = career('en-arsenal', 2964);
  const role = MG.STAFF_ROLES[0].key;
  const before = Object.assign({}, s.staff[role],
    { name: 'Budi Santoso', nat: 'Indonesia', natId: 'ID' });
  s.staff[role] = before;
  delete s.staffNatV296;
  const rating = before.rating, wage = before.wage;
  MG.migrateSaveData(s);
  const after = s.staff[role];
  assert.notEqual(after.name, 'Budi Santoso', 'nama diganti');
  assert.equal(after.natId, 'EN', 'jadi staff negara klub');
  assert.ok(!MG.isIndonesianStaffName(after.name));
  assert.equal(after.rating, rating, 'rating tidak berubah');
  assert.equal(after.wage, wage, 'gaji tidak berubah');
  const name1 = after.name;
  MG.migrateSaveData(s);
  assert.equal(s.staff[role].name, name1, 'migrasi idempoten');
  assert.ok(s.news.some((n) => /Staff disesuaikan negara klub/.test(n.title)),
    'berita migrasi sekali');
});

test('undangan timnas: rating rendah tidak diundang negara kuat', () => {
  const s = career('persib', 2965);
  s.matchdayIndex = 10;
  s.managerProfile.rating = 52;
  assert.equal(MG.nationalInvitations(s).length, 0, 'rating 52 belum ada undangan');
  s.managerProfile.rating = 62;
  const inv62 = MG.nationalInvitations(s);
  assert.ok(inv62.some((i) => i.teamId === 'IDN'), 'Garuda tetap mengundang');
  assert.ok(inv62.every((i) => i.rank > 50),
    'rating 62 hanya negara ranking bawah: ' + inv62.map((i) => i.teamId).join(','));
  s.managerProfile.rating = 72;
  const inv72 = MG.nationalInvitations(s);
  assert.ok(inv72.every((i) => i.requiredRating <= 72));
  assert.ok(!inv72.some((i) => i.rank <= 10), 'rating 72 belum elite');
  s.managerProfile.rating = 85;
  const inv85 = MG.nationalInvitations(s);
  assert.ok(inv85.some((i) => i.rank <= 10),
    'rating 85 diundang negara elite: ' + inv85.map((i) => i.teamId).join(','));
  console.log('  undangan 62:', inv62.map((i) => i.teamId).join(','),
    '| 72:', inv72.map((i) => i.teamId).join(','),
    '| 85:', inv85.map((i) => i.teamId).join(','));
});

test('terima undangan negara lain: jadwal, pool katalog, laga dimainkan', () => {
  const s = career('persib', 2966);
  s.matchdayIndex = 10;
  s.managerProfile.rating = 85;
  MG.offerNationalJob(s);
  assert.ok(s.national.offers.length >= 2, 'beberapa undangan sekaligus');
  // Tolak satu undangan menyisakan yang lain.
  const first = s.national.offers[0].teamId;
  MG.declineNationalJob(s, first);
  assert.ok(!s.national.offers.some((o) => o.teamId === first));
  assert.ok(s.national.offers.length >= 1, 'undangan lain tetap ada');
  const res = MG.acceptNationalJob(s, 'ENG');
  assert.ok(res.ok, res.msg);
  assert.equal(s.national.teamId, 'ENG');
  assert.equal(s.national.coach, true);
  assert.ok(s.national.fixtures.length >= 6, 'jadwal Inggris terisi');
  assert.ok(s.national.fixtures.every((f) => f.opponentId !== 'ENG'));
  const info = MG.nationalPoolInfo(s);
  assert.ok(info.total >= 23, 'pool Inggris cukup: ' + info.label);
  const pool = MG.nationalPool(s, {});
  assert.ok(pool.length >= 23);
  assert.ok(pool.every((e) => e.label), 'pool berlabel jujur');
  MG.autoPickNationalSquad(s);
  assert.ok(MG.nationalSquadValid(s).ok, 'skuad Inggris valid');
  const before = s.national.results.length;
  MG.playNationalFixture(s);
  assert.equal(s.national.results.length, before + 1, 'laga Inggris dimainkan');
  const r = s.national.results[0];
  assert.ok(r.homeId === 'ENG' || r.awayId === 'ENG');
  console.log('  Inggris vs', r.opponentName, r.homeGoals + '-' + r.awayGoals,
    '| pool:', info.label);
});

test('pool terbatas berlabel jujur untuk negara tanpa katalog', () => {
  const s = career('persib', 2967);
  s.matchdayIndex = 10;
  s.managerProfile.rating = 62;
  MG.offerNationalJob(s);
  const small = s.national.offers.find((o) => !MG.nationalCountryId(o.teamId));
  assert.ok(small, 'ada undangan negara tanpa katalog: ' +
    s.national.offers.map((o) => o.teamId).join(','));
  const res = MG.acceptNationalJob(s, small.teamId);
  assert.ok(res.ok, res.msg);
  const info = MG.nationalPoolInfo(s);
  assert.ok(/terbatas|generated/.test(info.label),
    'label pool terbatas jujur: ' + info.label);
  MG.autoPickNationalSquad(s);
  MG.playNationalFixture(s);
  assert.equal(s.national.results.length, 1, 'laga tetap bisa dimainkan');
  console.log('  negara kecil:', small.teamId, '|', info.label);
});

test('progres generik: grup kualifikasi selesai tanpa error', () => {
  const s = career('persib', 2968);
  s.matchdayIndex = 10;
  s.managerProfile.rating = 85;
  MG.offerNationalJob(s);
  MG.acceptNationalJob(s, 'ENG');
  MG.autoPickNationalSquad(s);
  let guard = 0;
  while (MG.nextNationalFixture(s) && guard++ < 12) MG.playNationalFixture(s);
  const comp = s.national.comps.wcq;
  assert.ok(comp && comp.finished, 'grup kualifikasi selesai: ' +
    (comp && comp.summary));
  console.log('  wcq Inggris:', s.national.history[0] && s.national.history[0].summary);
});

test('swipe siklus pemain fit semua skema, GK terkunci', () => {
  const s = career('en-manchester-united', 2969);
  MG.ensureTeamSchemes(s);
  ['A', 'B', 'C'].forEach((scheme) => {
    const xi = MG.currentLineup(s, scheme).xi;
    const rwIdx = xi.findIndex((e) => e.slot === 'RW' || e.slot === 'RWF');
    assert.ok(rwIdx >= 0, 'ada slot sayap kanan');
    const beforeId = xi[rwIdx].player.id;
    const res = MG.cycleLineupPlayer(s, rwIdx, 1, scheme);
    assert.ok(res.ok, 'siklus Tim ' + scheme + ': ' + res.msg);
    const after = MG.currentLineup(s, scheme).xi[rwIdx];
    assert.notEqual(after.player.id, beforeId, 'pemain berganti Tim ' + scheme);
    assert.ok(MG.playerFitsSlot(after.player, after.slot),
      'pengganti fit posisi ' + after.slot);
    const back = MG.cycleLineupPlayer(s, rwIdx, -1, scheme);
    assert.ok(back.ok);
  });
  const gk = MG.cycleLineupPlayer(s, 0, 1, 'A');
  if (gk.ok) {
    const gkPlayer = MG.currentLineup(s, 'A').xi[0].player;
    assert.equal(gkPlayer.pos, 'GK', 'siklus slot GK tetap kiper');
  }
  // Posisi slot berubah membersihkan override semua skema.
  const xi = MG.currentLineup(s, 'B').xi;
  const dmIdx = xi.findIndex((e) => e.slot === 'DMF');
  if (dmIdx >= 0) {
    const res = MG.setSlotPosition(s, dmIdx, 'CMF');
    assert.ok(res.ok, res.msg);
    assert.equal(MG.formationSlotsForState(s)[dmIdx], 'CMF');
  }
  const gkPos = MG.setSlotPosition(s, 0, 'ST');
  assert.ok(!gkPos.ok, 'posisi GK terkunci');
});

test('UI taktik: klik card + swipe, dropdown bawah dihapus, header aman', () => {
  const ui = read('js/ui.js');
  const css = read('css/style.css');
  assert.ok(ui.includes('data-act="pitch-slot"'), 'card pitch bisa diklik');
  assert.ok(ui.includes('data-swipe-slot'), 'card pitch bisa di-swipe');
  assert.ok(ui.includes('pitchSlotModal'), 'panel slot ganti pemain/posisi');
  assert.ok(ui.includes('data-act="pitch-pick"'), 'pilih pemain dari panel');
  assert.ok(ui.includes('pointerdown') && ui.includes('cycleLineupPlayer'),
    'swipe siklus pemain');
  assert.ok(!ui.includes('Pilih Pemain per Posisi'),
    'dropdown Pilih Pemain per Posisi dihapus');
  assert.ok(!ui.includes('data-lineup='), 'select pemain bawah pitch dihapus');
  assert.ok(ui.includes('lineup-head'), 'header Starting XI anti-overlap');
  assert.ok(css.includes('.pitch-card-btn') && css.includes('touch-action:pan-y'),
    'CSS swipe tidak mengganggu scroll vertikal');
  assert.ok(css.includes('.lineup-head'), 'CSS header lineup');
});

test('guard versi v36 / SW v3-33 / data version', () => {
  assert.ok(read('index.html').includes('?v=20261230-60'));
  assert.ok(!read('index.html').includes('20261229-35'));
  assert.ok(read('sw.js').includes("manajer-garuda-v3-57"));
  assert.equal(MG.DATA_VERSION, '20261230-60');
  assert.ok(read('.github/workflows/validate.yml').includes('tests/ci-run.js'));
});

console.log('\nV2.9.6: ' + passed + ' tes lolos.');
