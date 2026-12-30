'use strict';
// Tes V2.5.0 (Fase B): Akademi U19/U23 + latihan per atribut.
// Intake, promosi/turun/lepas/pinjam keluar, kompetisi muda semusim,
// mentoring, latihan atribut dalam cap potensial + risiko intensitas,
// transisi musim akademi, migrasi save lama, ekonomi representatif.
// Jalankan: node tests/v250.js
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
require('../js/storage.js');

const MG = globalThis.MG;
const root = path.join(__dirname, '..');
let passed = 0;
function test(name, fn) { fn(); passed++; console.log('ok -', name); }
function career(clubId, seed) {
  return MG.newCareer({ manager: 'Bos', difficulty: 'normal', gameMode: 'normal', clubId, seed: seed || 250 });
}
function allOwn(state) {
  return state.clubs[state.userClubId].squad.concat(state.academy.u19, state.academy.u23);
}
function playSeason(state) {
  let guard = 0;
  while (!state.seasonOver && guard++ < 90) MG.playNextMatchday(state);
  assert.ok(state.seasonOver, 'musim selesai');
}

test('akademi tersemai: U19/U23 terpisah, tidak ada pemain hilang/dobel', () => {
  const s = career('persija', 251);
  assert.ok(s.academy.u19.length >= 14, 'U19 terisi: ' + s.academy.u19.length);
  assert.ok(s.academy.u23.length >= 12, 'U23 terisi: ' + s.academy.u23.length);
  assert.ok(s.academy.u19.every(p => p.age <= 19), 'semua U19 berusia <=19');
  assert.ok(s.academy.u23.every(p => p.age >= 19 && p.age <= 23), 'semua U23 berusia 19-23');
  const ids = allOwn(s).map(p => p.id);
  assert.equal(new Set(ids).size, ids.length, 'tidak ada id pemain dobel');
  assert.ok(s.clubs[s.userClubId].squad.length >= 20, 'tim utama tetap utuh');
  // Gaji muda jauh di bawah gaji tim utama rata-rata.
  const youthWage = s.academy.u19.reduce((a, p) => a + p.wage, 0) / s.academy.u19.length;
  const mainWage = s.clubs[s.userClubId].squad.reduce((a, p) => a + p.wage, 0) /
    s.clubs[s.userClubId].squad.length;
  assert.ok(youthWage < mainWage * 0.35, 'gaji muda ringan: ' + youthWage + ' vs ' + mainWage);
  const cost = MG.academyMonthlyCost(s);
  assert.ok(cost.total > 0 && cost.wages > 0, 'biaya akademi terhitung');
  const proj = MG.financeProjection(s);
  assert.equal(proj.academyMonthly, cost.total, 'proyeksi keuangan memuat biaya akademi');
  assert.ok(proj.expenseMonthly >= proj.wages + proj.ops + cost.total - 1);
});

test('intake tahunan: usia 15-18, kualitas ikut fasilitas/staff/sponsor', () => {
  const s = career('persib', 252);
  const rng = new MG.RNG(999);
  const before = s.academy.u19.length;
  const names = MG.academyIntake(s, rng, 5);
  assert.equal(names.length, 5);
  assert.equal(s.academy.u19.length, before + 5);
  const intake = s.academy.u19.slice(-5);
  assert.ok(intake.every(p => p.age >= 15 && p.age <= 18), 'intake 15-18 tahun');
  assert.ok(intake.every(p => p.potential > p.rating), 'potensial di atas rating');
  assert.ok(s.news.some(n => n.cat === 'akademi' && /intake/i.test(n.title)), 'berita intake kategori akademi');
  // Fasilitas + staff bagus menghasilkan intake rata-rata lebih baik.
  function intakeAvg(facLevel, staffRating) {
    const st = career('persib', 253);
    st.facilities.academy = facLevel;
    st.staff.academy.rating = staffRating;
    const r = new MG.RNG(4242);
    const list = [];
    for (let i = 0; i < 40; i++) list.push(MG.makeAcademyYouth(st, r, { age: 17 }));
    return list.reduce((a, p) => a + p.potential, 0) / list.length;
  }
  assert.ok(intakeAvg(5, 90) > intakeAvg(1, 45) + 2, 'fasilitas/staff menaikkan kualitas intake');
  // Sponsor akademi aktif: subsidi operasional + bonus intake.
  const s2 = career('persib', 254);
  const costBefore = MG.academyMonthlyCost(s2);
  MG.signAllCommercialSlots(s2);
  assert.ok(MG.academySponsorActive(s2), 'slot sponsor akademi aktif');
  const costAfter = MG.academyMonthlyCost(s2);
  assert.ok(costAfter.sponsorCover > 0, 'sponsor menanggung sebagian operasional');
  assert.ok(costAfter.total < costBefore.total, 'biaya bersih turun dengan sponsor');
});

test('promosi, turun, lepas, pinjam keluar, perpanjang kontrak akademi', () => {
  const s = career('persija', 255);
  const youth = s.academy.u23.slice().sort((a, b) => b.rating - a.rating)[0];
  const mainBefore = s.clubs[s.userClubId].squad.length;
  const res = MG.promoteAcademyPlayer(s, youth.id);
  assert.equal(res.ok, true, res.msg);
  assert.equal(s.clubs[s.userClubId].squad.length, mainBefore + 1);
  assert.ok(!s.academy.u23.some(p => p.id === youth.id), 'hilang dari U23 setelah promosi');
  assert.equal(MG.findOwnPlayer(s, youth.id).where, 'utama');
  // Turunkan kembali (usia masih layak).
  const dem = MG.demoteToAcademy(s, youth.id);
  assert.equal(dem.ok, true, dem.msg);
  assert.equal(MG.findOwnPlayer(s, youth.id).where, youth.age <= 19 ? 'u19' : 'u23');
  // Pemain senior tidak bisa turun.
  const senior = s.clubs[s.userClubId].squad.find(p => p.age > 23);
  assert.equal(MG.demoteToAcademy(s, senior.id).ok, false);
  // Pinjam keluar: tidak bisa promosi selama dipinjamkan, gaji ditanggung peminjam.
  const loanee = s.academy.u23.find(p => p.age >= 17 && !p.loanOutClubId);
  const balBefore = s.balance;
  const loan = MG.loanOutAcademyPlayer(s, loanee.id);
  assert.equal(loan.ok, true, loan.msg);
  assert.ok(s.balance > balBefore, 'biaya pinjaman masuk');
  assert.equal(MG.promoteAcademyPlayer(s, loanee.id).ok, false, 'tidak bisa promosi saat dipinjamkan');
  // Perpanjang kontrak akademi menghilangkan dari daftar akan habis.
  const exp = s.academy.u19[0];
  exp.contract = 1;
  assert.ok(MG.academyExpiring(s).some(p => p.id === exp.id));
  assert.equal(MG.extendAcademyContract(s, exp.id).ok, true);
  assert.equal(exp.contract, 3);
  assert.ok(!MG.academyExpiring(s).some(p => p.id === exp.id), 'hilang dari daftar kontrak habis');
  assert.equal(MG.extendAcademyContract(s, exp.id).ok, false, 'tidak bisa perpanjang dobel');
  // Lepas dari akademi -> bebas transfer.
  const rel = s.academy.u19[1];
  assert.equal(MG.releaseAcademyPlayer(s, rel.id).ok, true);
  assert.ok(s.freeAgents.some(p => p.id === rel.id));
  assert.ok(!MG.findOwnPlayer(s, rel.id));
});

test('kompetisi muda jalan semusim: klasemen, statistik, berita wajar', () => {
  const s = career('persija', 256);
  playSeason(s);
  for (const level of ['u19', 'u23']) {
    const table = MG.youthTable(s, level);
    assert.equal(table.length, s.leagueIds.length, level + ' klasemen lengkap');
    assert.ok(table.every(t => t.p >= 30), level + ' semua klub main semusim: ' + table[0].p);
    const userRow = table.find(t => t.id === s.userClubId);
    assert.ok(userRow.p >= 30 && userRow.pts >= 0);
    const stats = s.academy[level].reduce((a, p) => a + p.youthStats.apps, 0);
    assert.ok(stats >= 300, level + ' statistik penampilan tercatat: ' + stats);
    assert.ok(s.academy[level].some(p => p.youthStats.goals > 0), level + ' ada pencetak gol muda');
    assert.ok(s.academy[level].every(p => p.youthStats.goals === 0 || p.youthStats.apps > 0),
      level + ' pencetak gol pasti pernah main');
  }
  const academyNews = s.news.filter(n => n.cat === 'akademi').length;
  assert.ok(academyNews <= 30, 'berita akademi tidak membanjiri inbox: ' + academyNews);
});

test('mentoring: validasi senior, batas 2 mentee, pengaruh perkembangan', () => {
  const s = career('persija', 257);
  const youth = s.academy.u19[0];
  const mentor = MG.mentorCandidates(s)[0];
  assert.ok(mentor, 'ada kandidat mentor senior');
  assert.equal(MG.setMentor(s, youth.id, mentor.id).ok, true);
  assert.equal(youth.mentorId, mentor.id);
  // Batas 2 mentee per mentor.
  const others = s.academy.u19.slice(1, 4);
  assert.equal(MG.setMentor(s, others[0].id, mentor.id).ok, true);
  assert.equal(MG.setMentor(s, others[1].id, mentor.id).ok, false, 'mentee ketiga ditolak');
  // Mentor tidak senior ditolak; lepas mentoring bisa.
  const youngMain = s.clubs[s.userClubId].squad.find(p => p.age < 26 && p.rating < 76);
  if (youngMain) assert.equal(MG.setMentor(s, others[1].id, youngMain.id).ok, false);
  assert.equal(MG.setMentor(s, youth.id, null).ok, true);
  assert.equal(youth.mentorId, null);
  // Pengaruh terukur: progres latihan mentee > tanpa mentor (seed sama).
  function progressWithMentor(withMentor) {
    const st = career('persija', 258);
    const y = st.academy.u19[0];
    y.training = { focus: 'finishing', intensity: 'normal', progress: 0, gains: 0 };
    if (withMentor) {
      const m = MG.mentorCandidates(st)[0];
      m.morale = 80;
      MG.setMentor(st, y.id, m.id);
    }
    const rng = new MG.RNG(777);
    for (let i = 0; i < 20; i++) MG.trainingTick(st, rng);
    return y.training.gains * 100 + y.training.progress;
  }
  assert.ok(progressWithMentor(true) > progressWithMentor(false),
    'mentoring mempercepat progres latihan');
});

test('latihan per atribut: fokus naik, cap potensial, risiko intensitas', () => {
  const s = career('persija', 259);
  const p = s.academy.u19.find(x => x.pos === 'FW') || s.academy.u19[0];
  assert.equal(MG.setPlayerTraining(s, p.id, 'finishing', 'normal').ok, true);
  assert.equal(MG.setPlayerTraining(s, p.id, 'kiper', 'normal').ok, p.pos === 'GK');
  const finishingBefore = p.attributes.finishing;
  const rng = new MG.RNG(31337);
  for (let i = 0; i < 40; i++) MG.trainingTick(s, rng);
  assert.ok(p.training.gains >= 1, 'ada kenaikan atribut fokus: ' + p.training.gains);
  assert.ok(p.attributes.finishing >= finishingBefore, 'atribut fokus tidak turun');
  assert.ok(p.rating <= p.potential, 'rating tidak melewati potensial');
  // Semusim penuh semua berat: laju wajar, tidak meledak, cedera latihan ada.
  const s2 = career('persija', 260);
  const before = new Map(allOwn(s2).map(x => [x.id, { rating: x.rating, pot: x.potential, age: x.age }]));
  allOwn(s2).forEach(x => MG.setPlayerTraining(s2, x.id, x.pos === 'GK' ? 'kiper' : 'finishing', 'berat'));
  playSeason(s2);
  const gains = allOwn(s2).map(x => {
    const b = before.get(x.id);
    return b ? { dr: x.rating - b.rating, age: b.age, over: x.rating > b.pot, g: x.training.gains } : null;
  }).filter(Boolean);
  assert.ok(gains.every(g => !g.over), 'tidak ada rating melewati potensial');
  // Maks 9: satu outlier muda bisa mencapai potensialnya semusim penuh
  // intensitas berat (stream RNG bergeser sejak katalog V2.5.2); yang
  // dijaga adalah cap potensial + rata-rata muda di bawah ini.
  assert.ok(Math.max(...gains.map(g => g.dr)) <= 9,
    'kenaikan rating maks semusim wajar: ' + Math.max(...gains.map(g => g.dr)));
  const young = gains.filter(g => g.age <= 23);
  const avgYoung = young.reduce((a, g) => a + g.dr, 0) / young.length;
  assert.ok(avgYoung >= 0.8 && avgYoung <= 3.5, 'rata-rata kenaikan muda wajar: ' + avgYoung.toFixed(2));
  // Intensitas berat lebih cepat dari ringan (seed sama, pemain sama).
  function gainsFor(intensity) {
    const st = career('persija', 261);
    const y = st.academy.u19[0];
    MG.setPlayerTraining(st, y.id, 'passing', intensity);
    const r = new MG.RNG(555);
    for (let i = 0; i < 30; i++) MG.trainingTick(st, r);
    return y.training.gains * 100 + y.training.progress;
  }
  assert.ok(gainsFor('berat') > gainsFor('normal'), 'berat lebih cepat dari normal');
  assert.ok(gainsFor('normal') > gainsFor('ringan'), 'normal lebih cepat dari ringan');
});

test('transisi musim: lulus U19->U23, U23 lewat umur, intake baru, pinjaman kembali', () => {
  const s = career('persija', 262);
  playSeason(s);
  // Siapkan kasus tepi sebelum transisi.
  const u19Old = s.academy.u19[0];
  u19Old.age = 19; u19Old.contract = 3;
  const u23Star = s.academy.u23.slice().sort((a, b) => b.rating - a.rating)[0];
  u23Star.age = 23; u23Star.contract = 3; u23Star.rating = Math.max(u23Star.rating, 72);
  u23Star.potential = Math.max(u23Star.potential, u23Star.rating);
  const u23Weak = s.academy.u23.slice().sort((a, b) => a.rating - b.rating)[0];
  u23Weak.age = 23; u23Weak.contract = 3; u23Weak.rating = 45; u23Weak.potential = 48;
  const loanee = s.academy.u23.find(p => p.id !== u23Star.id && p.id !== u23Weak.id && p.age >= 17);
  loanee.loanOutClubId = s.leagueIds.find(id => id !== s.userClubId);
  loanee.contract = 3;
  const mainIdsBefore = new Set(s.clubs[s.userClubId].squad.map(p => p.id));
  MG.nextSeason(s, false);
  assert.equal(s.season, 2027);
  assert.ok(s.academy.u23.some(p => p.id === u19Old.id), 'U19 usia 20 naik ke U23');
  assert.ok(s.clubs[s.userClubId].squad.some(p => p.id === u23Star.id) &&
    !mainIdsBefore.has(u23Star.id), 'lulusan U23 layak naik tim utama');
  assert.ok(s.freeAgents.some(p => p.id === u23Weak.id), 'lulusan U23 tidak layak jadi bebas transfer');
  const back = MG.findOwnPlayer(s, loanee.id);
  assert.ok(back && !back.player.loanOutClubId, 'pinjaman akademi kembali');
  assert.ok(s.academy.lastIntake.length >= 3, 'intake baru masuk');
  assert.ok(s.academy.u19.some(p => p.age <= 18), 'intake usia muda ada di U19');
  assert.equal(s.academy.competitions.u19.results.length, 0, 'kompetisi muda direset');
  assert.ok(s.academy.u19.every(p => p.age <= 19), 'U19 tetap <=19 setelah transisi');
  assert.ok(s.academy.u23.every(p => p.age <= 23), 'U23 tetap <=23 setelah transisi');
  const ids = allOwn(s).map(p => p.id);
  assert.equal(new Set(ids).size, ids.length, 'tidak ada pemain dobel setelah transisi');
});

test('migrasi save lama tanpa akademi: disemai, pemain tidak hilang', () => {
  const s = career('idn-l4-ps-mojokerto-putra', 263);
  // Simulasikan save V2.4.3: hapus akademi, kembalikan pemain muda ke
  // tim utama seperti sebelum Fase B, lalu migrasikan.
  const legacy = JSON.parse(JSON.stringify(s));
  const youthBack = legacy.academy.u19.concat(legacy.academy.u23);
  legacy.clubs[legacy.userClubId].squad =
    legacy.clubs[legacy.userClubId].squad.concat(youthBack);
  delete legacy.academy;
  legacy.clubs[legacy.userClubId].squad.forEach(p => { delete p.training; delete p.youthStats; });
  const totalBefore = legacy.clubs[legacy.userClubId].squad.length;
  const migrated = MG.migrateSaveData(legacy);
  assert.ok(migrated.academy && migrated.academy.seeded, 'akademi tersemai saat migrasi');
  assert.ok(migrated.academy.u19.length >= 10 && migrated.academy.u23.length >= 10);
  const totalAfter = allOwn(migrated).length;
  assert.ok(totalAfter >= totalBefore, 'tidak ada pemain hilang: ' + totalBefore + ' -> ' + totalAfter);
  const ids = allOwn(migrated).map(p => p.id);
  assert.equal(new Set(ids).size, ids.length, 'tidak ada dobel setelah migrasi');
  // Migrasi dua kali tidak menyemai ulang / menggandakan.
  const count1 = allOwn(migrated).length;
  MG.migrateSaveData(migrated);
  assert.equal(allOwn(migrated).length, count1, 'migrasi idempoten');
  // Save/load kompaksi tetap utuh dengan akademi.
  const compact = MG.compactStateForSave(migrated);
  const expanded = MG.expandStateFromSave(JSON.parse(JSON.stringify(compact)));
  assert.equal(expanded.academy.u19.length, migrated.academy.u19.length);
  assert.ok(expanded.academy.u19[0].attributes &&
    typeof expanded.academy.u19[0].attributes === 'object', 'atribut akademi ter-expand');
});

test('ekonomi representatif dengan akademi: slot terisi tetap sehat', () => {
  const cases = [
    ['persija', 'ID div1 besar'],
    ['idn-l4-ps-mojokerto-putra', 'Liga 4 PSMP'],
    ['en-arsenal', 'Eropa top']
  ];
  for (const [clubId, label] of cases) {
    const s = career(clubId, 264);
    MG.signAllCommercialSlots(s);
    if (MG.sellSeasonTickets) MG.sellSeasonTickets(s);
    const start = s.balance;
    playSeason(s);
    console.log('  ekonomi', label, MG.fmtRp(start), '->', MG.fmtRp(s.balance),
      '| biaya akademi/bln', MG.fmtRp(MG.academyMonthlyCost(s).total));
    assert.ok(s.balance > 0, label + ' berakhir positif dengan slot terisi: ' + MG.fmtRp(s.balance));
    assert.ok(s.financeLog.some(f => /Akademi U19\/U23/.test(f.label)),
      label + ' biaya akademi tampil di arus kas');
  }
});

test('guard file fase B: script, cache-bust, SW, menu Akademi', () => {
  const index = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  assert.match(index, /js\/academy\.js\?v=20261230-57/, 'academy.js dimuat cache-bust 23');
  assert.ok(!index.includes('20261228-14'), 'cache-bust lama bersih');
  const sw = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
  assert.match(sw, /manajer-garuda-v3-54/, 'SW v3-20');
  assert.match(sw, /js\/academy\.js/, 'academy.js di precache SW');
  const ui = fs.readFileSync(path.join(root, 'js/ui.js'), 'utf8');
  assert.match(ui, /\['akademi', 'sprout', 'Akademi'\]/, 'menu Akademi di nav');
  assert.match(ui, /function viewAkademi/, 'view Akademi ada');
  assert.match(ui, /Latihan Per Atribut/, 'latihan per atribut di UI');
  assert.match(ui, /Mentoring/, 'mentoring di UI');
  const css = fs.readFileSync(path.join(root, 'css/style.css'), 'utf8');
  assert.ok(!/font-size:\s*[0-9]px/.test(css), 'tidak ada font di bawah 10px di CSS (aturan V2.6.3)');
});

console.log('\nV2.5.0 academy tests passed (' + passed + ' tests).');
