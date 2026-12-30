'use strict';
// Tes V3.9 alur & keseimbangan: saldo minus berakibat, lisensi awal
// tidak membingungkan, grup Liga 4 stabil, Sulit benar sulit, pekan cocok.
// Reproduksi awal V3.8: minus Rp5T Normal musim selesai tanpa pecat,
// default C mengunci 18 Super League + Pro gratis, grup A 16 menyusut,
// aiBonus Sulit 1,2, header Pekan 2 vs Super League Pekan 1 / akhir 55.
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

test('versi v58 SW v3-55 cache 20261230-63 semua guard', () => {
  assert.ok((read('index.html').match(/20261230-63/g) || []).length >= 20);
  assert.ok(!read('index.html').includes('20261230-' + '57'));
  assert.match(read('sw.js'), /VERSION = '20261230-63'/);
  assert.match(read('sw.js'), /manajer-garuda-v3-60/);
  assert.match(read('js/generate.js'), /DATA_VERSION = '20261230-63'/);
  assert.match(read('js/ui.js'), /Versi 3\.14/);
  assert.match(read('js/i18n.js'), /\['Versi 3\.14', 'Version 3\.14'\]/);
  fs.readdirSync(path.join(root, 'tests'))
    .filter(f => f.endsWith('.js') && f !== 'v39.js')
    .forEach(f => {
      const body = read('tests/' + f);
      assert.ok(!body.includes('20261230-' + '57'), f + ' cache lama');
      assert.ok(!body.includes('manajer-garuda-v3-' + '54'), f + ' SW lama');
    });
  const readme = read('README.md');
  assert.ok(readme.includes('## Manajer Garuda V3.9'));
  assert.ok(readme.includes('Entry v63, SW v3-60, cache-bust 20261230-63'));
  assert.ok(readme.includes('| V3.9 | Alur & keseimbangan'));
  assert.ok(readme.includes('| V3.11 | Dedup info/header'));
});

test('berita pengumuman V3.9 sekali untuk save lama', () => {
  assert.ok(read('js/world.js').includes('if (!data.uxV39)'));
  assert.ok(read('js/state.js').includes('uxV39: true'));
  const s = MG.newCareer({ manager: 'Bos', clubId: 'persib', seed: 3990 });
  delete s.uxV39;
  const migrated = MG.migrateSaveData(JSON.parse(JSON.stringify(s)));
  assert.equal(migrated.news.filter(n =>
    n.title.includes('Alur & keseimbangan')).length, 1);
  const again = MG.migrateSaveData(migrated);
  assert.equal(again.news.filter(n =>
    n.title.includes('Alur & keseimbangan')).length, 1, 'sekali saja');
});

function playSeason(s) {
  let g = 0;
  while (!s.seasonOver && !s.sacked && g++ < 90) MG.playNextMatchday(s);
}

test('saldo minus Normal: embargo, ultimatum, pecat bila ekstrem', () => {
  const s = MG.newCareer({ manager: 'Bos', clubId: 'persib', seed: 3901 });
  s.balance = -1e9;
  MG.financeCrisisTick(s, 'bulanan');
  assert.equal(s.financeCrisis.level, 1);
  assert.ok(MG.financeEmbargo(s));
  const buy = MG.buyPlayer(s, 'persija', s.clubs.persija.squad[0].id,
    1e9, 1e8, 2);
  assert.equal(buy.ok, false);
  assert.match(buy.msg, /Embargo transfer/);
  const loan = MG.loanPlayer(s, 'persija', s.clubs.persija.squad[0].id);
  assert.equal(loan.ok, false);
  assert.match(loan.msg, /Embargo transfer/);
  // Pulih: embargo dicabut.
  s.balance = 1e10;
  MG.financeCrisisTick(s, 'bulanan');
  assert.equal(s.financeCrisis.level, 0);
  assert.ok(!MG.financeEmbargo(s));
  // Ekstrem laporan user: minus Rp5 triliun tidak selesai musim utuh.
  const deep = MG.newCareer({ manager: 'Bos', clubId: 'persib', seed: 3904 });
  deep.balance = -5e12;
  playSeason(deep);
  assert.ok(deep.sacked, 'minus 5T Normal dipecat');
  assert.ok(deep.news.some(n =>
    (n.title || '').includes('krisis keuangan') ||
    (n.body || '').includes('krisis keuangan')));
  // Sandbox bebas.
  const sb = MG.newCareer({ manager: 'Bos', clubId: 'persib', seed: 3905,
    gameMode: 'sandbox' });
  sb.balance = -5e12;
  MG.financeCrisisTick(sb, 'bulanan');
  assert.equal(sb.financeCrisis.level, 0);
  assert.ok(!sb.sacked && !MG.financeEmbargo(sb));
});

test('lisensi awal: Normal maks B, Pro tidak gratis, Sandbox bebas', () => {
  assert.equal(MG.startLicenseCap('normal'), 'b');
  assert.equal(MG.startLicenseCap('story'), 'grassroots');
  assert.equal(MG.startLicenseCap('sandbox'), 'pro');
  const def = MG.newCareer({ manager: 'Bos', clubId: 'persib', seed: 3911 });
  assert.equal(def.managerIdentity.licenseTier, 'b',
    'default B membuka Super League, tidak mengunci klub terpilih');
  assert.ok(MG.canManageClub(def, MG.clubData('persib')).ok);
  const pro = MG.newCareer({ manager: 'Bos', clubId: 'persib', seed: 3912,
    gameMode: 'normal', identity: { licenseTier: 'pro' } });
  assert.equal(pro.managerIdentity.licenseTier, 'b', 'Pro Normal di-clamp');
  const sb = MG.newCareer({ manager: 'Bos', clubId: 'persib', seed: 3913,
    gameMode: 'sandbox', identity: { licenseTier: 'pro' } });
  assert.equal(sb.managerIdentity.licenseTier, 'pro');
  const story = MG.newCareer({ manager: 'Bos', clubId: 'persib', seed: 3914,
    gameMode: 'story', identity: { licenseTier: 'a' } });
  assert.equal(story.managerIdentity.licenseTier, 'grassroots');
  // Kursus A->Pro kini berbayar + berdurasi (tidak instan gratis).
  const proTier = MG.licenseTier('pro');
  assert.ok(proTier.courseCost > 0 && proTier.courseWeeks >= 8);
  const ui = read('js/ui.js');
  assert.ok(ui.includes("licenseTier:'b'"), 'draft default B');
  assert.ok(ui.includes('Normal mulai maks'));
  assert.ok(ui.includes('draftPickEligibleClub'));
  assert.ok(ui.includes('tier ') && ui.includes('ke bawah'));
});

test('grup Liga 4 stabil 16/17/14/12 empat musim', () => {
  const s = MG.newCareer({ manager: 'Bos', clubId: 'persib', seed: 3906, gameMode: 'sandbox' });
  assert.deepEqual(MG.liga4GroupSizes(s), { a: 16, b: 17, c: 14, d: 12 });
  for (let i = 0; i < 4; i++) {
    let g = 0;
    while (!s.seasonOver && g++ < 90) MG.playNextMatchday(s);
    assert.ok(s.seasonOver, 'musim selesai');
    MG.nextSeason(s, false);
    assert.equal(s.divisionPools[4].length, 59, 'pool tetap 59');
    assert.deepEqual(MG.liga4GroupSizes(s), { a: 16, b: 17, c: 14, d: 12 },
      'ukuran grup target musim ' + s.season);
  }
  // Save lama timpang diseimbangkan migrasi.
  const old = MG.newCareer({ manager: 'Bos', clubId: 'persib', seed: 3915 });
  delete old.uxV39;
  const moved = old.divisionPools[4].filter(id =>
    MG.liga4GroupOf(id) === 'a').slice(0, 2);
  moved.forEach(id => { old.liga4GroupAssign = old.liga4GroupAssign || {};
    old.liga4GroupAssign[id] = 'd'; });
  assert.notDeepEqual(MG.liga4GroupSizes(old), { a: 16, b: 17, c: 14, d: 12 });
  const migrated = MG.migrateSaveData(JSON.parse(JSON.stringify(old)));
  assert.deepEqual(MG.liga4GroupSizes(migrated),
    { a: 16, b: 17, c: 14, d: 12 });
});

test('Sulit benar sulit: aiBonus naik, tanpa ngatur tidak selalu juara', () => {
  assert.ok(MG.DIFFICULTY.sulit.aiBonus >= 2.4,
    'aiBonus sulit ' + MG.DIFFICULTY.sulit.aiBonus);
  assert.equal(MG.DIFFICULTY.normal.aiBonus, 0);
  // Seed bulk V3.9: Persib Sulit tanpa ngatur finis 9 (seed 39234),
  // Madrid Sulit juara hanya 1/6 seed bulk.
  const s = MG.newCareer({ manager: 'Bos', clubId: 'persib',
    seed: 39234, difficulty: 'sulit' });
  playSeason(s);
  assert.ok(s.seasonOver);
  assert.ok(s.seasonSummary.position > 3,
    'Persib Sulit tanpa ngatur pos ' + s.seasonSummary.position);
});

test('nomor pekan cocok label laga, akhir musim bukan Pekan 55', () => {
  const s = MG.newCareer({ manager: 'Bos', clubId: 'persib', seed: 3901 });
  s.matchdayIndex = 1; // supercup pembuka sudah dimainkan
  assert.equal(MG.nextFixtureLabel(s), 'Super League Pekan 1');
  assert.deepEqual(MG.leagueWeekOf(s), { week: 1, total: 34 });
  s.matchdayIndex = s.fixtures.length;
  assert.match(MG.nextFixtureLabel(s), /Super League Pekan 34/);
  assert.ok(!MG.nextFixtureLabel(s).includes('55'));
  const ui = read('js/ui.js');
  assert.ok(ui.includes('MG.nextFixtureLabel(state)'));
  assert.ok(!ui.includes("' · Pekan ' + esc((state.matchdayIndex"));
});

console.log('\nV3.9: ' + passed + ' tes lulus');
