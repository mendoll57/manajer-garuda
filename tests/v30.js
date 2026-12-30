'use strict';
// Tes V3.0 Identitas Pelatih. Jalankan: node tests/v30.js
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');
let passed = 0;
function test(name, fn) { fn(); passed++; console.log('ok -', name); }

['utils', 'i18n', 'data-clubs', 'data-expansion', 'data-indonesia-tiers',
 'data-real', 'icons', 'data-world', 'data-lower', 'data-southamerica',
 'data-liga4', 'data-fifa', 'data-league-rules', 'generate', 'engine',
 'state', 'live', 'manager', 'crud', 'world', 'commercial', 'academy',
 'transfer', 'national', 'media', 'continental', 'storage', 'feedback'
].forEach((m) => require('../js/' + m + '.js'));
const MG = globalThis.MG;

function career(opts) {
  return MG.newCareer(Object.assign({ manager: 'Bos Tes', clubId: 'persib',
    gameMode: 'normal', seed: 3001 }, opts || {}));
}

test('versi v47 / SW v3-44 / cache-bust 20261230-62', () => {
  assert.ok(read('index.html').includes('js/ui.js?v=20261230-62'));
  assert.ok(read('sw.js').includes('manajer-garuda-v3-59'));
  assert.ok(read('js/generate.js').includes("MG.DATA_VERSION = '20261230-62'"));
});

test('avatar preset + customise SVG prosedural tersimpan', () => {
  assert.equal(MG.AVATAR_PRESETS.length, 6);
  const s = career({ identity: {
    avatar: { preset: 'custom', face: 'oval', hair: 'keriting',
      skin: '#8d5524', outfit: 'jaket', color: '#b91c1c',
      accessory: 'kacamata' },
    nationalityCode: 'ENG', licenseTier: 'b' } });
  assert.equal(s.managerIdentity.avatar.hair, 'keriting');
  assert.equal(s.managerIdentity.nationalityName, 'Inggris');
  const svg = MG.avatarSVG(s.managerIdentity, 96);
  assert.ok(svg.includes('<svg') && svg.includes('#b91c1c'));
  assert.ok(svg.includes('aria-label="Avatar pelatih"'));
  const roundTrip = JSON.parse(JSON.stringify(s));
  assert.equal(roundTrip.managerIdentity.avatar.accessory, 'kacamata');
});

test('kewarganegaraan 211 FIFA dan pemetaan Story katalog', () => {
  assert.equal(MG.fifaCountryOptions().length, 211);
  assert.equal(MG.catalogCountryForNationality('IDN'), 'ID');
  assert.equal(MG.catalogCountryForNationality('ENG'), 'EN');
  assert.equal(MG.catalogCountryForNationality('CAN'), null);
  const ui = read('js/ui.js');
  assert.ok(ui.includes("draft.gameMode === 'story'"));
  assert.ok(ui.includes('Terkunci'));
  assert.ok(ui.includes('Story perlu kewarganegaraan negara katalog'));
});

test('lisensi memengaruhi rating awal, klub, gaji, dan tawaran', () => {
  const low = career({ identity: { licenseTier: 'grassroots',
    nationalityCode: 'IDN', avatar: { preset: 'klasik' } } });
  const pro = career({ gameMode: 'sandbox', identity: { licenseTier: 'pro',
    nationalityCode: 'IDN', avatar: { preset: 'elegan' } } });
  assert.equal(low.managerProfile.rating, 45);
  assert.equal(pro.managerProfile.rating, 78);
  const arsenal = MG.catalogClubs().find((c) => c.name === 'Arsenal');
  assert.equal(MG.canManageClub(low, arsenal).ok, false);
  assert.equal(MG.canManageClub(pro, arsenal).ok, true);
  assert.ok(MG.managerSalaryFor(pro, arsenal) >
    MG.managerSalaryFor(low, arsenal));
  const offers = MG.generateJobOffers(low, new MG.RNG(99), 3);
  assert.ok(offers.every((o) => MG.canManageClub(low,
    MG.clubData(o.clubId)).ok));
});

test('kursus lisensi berbayar, berwaktu, lalu naik tier', () => {
  const s = career({ identity: { licenseTier: 'c',
    nationalityCode: 'IDN', avatar: {} } });
  s.balance = 100e9;
  const before = s.balance;
  const res = MG.enrollLicenseCourse(s);
  assert.equal(res.ok, true, res.msg);
  assert.ok(s.balance < before);
  assert.equal(s.managerIdentity.licenseCourse.target, 'b');
  for (let i = 0; i < 8; i++) MG.licenseTick(s);
  assert.equal(s.managerIdentity.licenseTier, 'b');
  assert.equal(s.managerIdentity.licenseCourse, null);
});

test('teks lisensi konsisten: rating awal vs syarat diskon kursus', () => {
  const s = career({ identity: { licenseTier: 'c',
    nationalityCode: 'IDN', avatar: {} } });
  s.managerProfile.rating = 55;
  s.managerProfile.trophies = 1;
  s.managerProfile.promotions = 0;
  const elig = MG.licenseEligible(s);
  assert.equal(elig.next.id, 'b');
  assert.equal(elig.ok, true);
  assert.ok(elig.reason.includes('diskon kursus 50% terpenuhi'));
  assert.ok(elig.reason.includes('rating 55'));
  s.managerProfile.trophies = 0;
  const notYet = MG.licenseEligible(s);
  assert.equal(notYet.ok, false);
  assert.ok(notYet.reason.includes('bisa diambil kapan saja'));
  assert.ok(notYet.reason.includes('rating ≥ 66'));
  assert.ok(read('js/ui.js').includes('<span>Rating '));
});

test('cutscene sambutan + tanda tangan semua mode dan keramaian diskalakan', () => {
  ['normal', 'story', 'sandbox'].forEach((mode) => {
    const s = career({ gameMode: mode });
    assert.deepEqual(s.cutsceneQueue.map((x) => x.type),
      ['welcome', 'signing']);
  });
  const quiet = career({ identity: { licenseTier: 'grassroots',
    nationalityCode: 'IDN', avatar: {} } });
  const loud = career({ gameMode: 'sandbox', identity: { licenseTier: 'pro',
    nationalityCode: 'IDN', avatar: {} } });
  loud.managerProfile.rating = 95;
  loud.managerIdentity.fameBonus = 20;
  assert.ok(MG.welcomeCrowd(loud).supporters >
    MG.welcomeCrowd(quiet).supporters);
  const ui = read('js/ui.js');
  assert.ok(ui.includes('data-act="cutscene-skip"'));
  assert.ok(read('css/style.css').includes('prefers-reduced-motion'));
});

test('pindah klub dan perpanjang kontrak memicu cutscene tanda tangan', () => {
  const s = career({ gameMode: 'sandbox', identity: { licenseTier: 'pro',
    nationalityCode: 'IDN', avatar: {} } });
  s.cutsceneQueue = [];
  const offer = { id: 'tes', clubId: 'persija', clubName: 'Persija Jakarta',
    salary: 500e6, budget: 10e9 };
  s.jobOffers = [offer];
  assert.equal(MG.acceptJobOffer(s, offer.id).ok, true);
  assert.ok(s.cutsceneQueue.some((x) => x.type === 'signing'));
  s.cutsceneQueue = [];
  s.confidence = 80;
  s.managerIdentity.contract.untilSeason = s.season;
  assert.ok(MG.ensureBoardContractOffer(s));
  assert.equal(MG.renewManagerContract(s).ok, true);
  assert.equal(s.cutsceneQueue[0].type, 'signing');
  assert.equal(s.cutsceneQueue[0].renewal, true);
});

test('drama Story semua kategori berefek nyata dan tercatat', () => {
  const s = career({ gameMode: 'story' });
  MG.STORY_DRAMA_TYPES.forEach((type) => {
    s.storyDrama.pending = null;
    s.confidence = 50;
    const conf = s.confidence;
    const drama = MG.createStoryDrama(s, type);
    assert.equal(drama.type, type);
    assert.equal(drama.choices.length, 2);
    const res = MG.resolveStoryDrama(s, drama.choices[0].id);
    assert.equal(res.ok, true, res.msg);
    assert.equal(s.storyDrama.pending, null);
    assert.ok(Number.isFinite(s.confidence));
    assert.ok(conf !== s.confidence || type === 'bintang' ||
      type === 'supporter' || type === 'media' || type === 'rival');
  });
  assert.equal(s.storyDrama.log.length, MG.STORY_DRAMA_TYPES.length);
  s.storyDrama.pending = MG.createStoryDrama(s, 'dewan');
  assert.ok(MG.fastSimBlockers(s).some((b) => b.type === 'story-drama'));
});

test('migrasi save lama memberi identitas default tanpa reset', () => {
  const s = career();
  const old = JSON.parse(JSON.stringify(s));
  delete old.managerIdentity;
  delete old.cutsceneQueue;
  delete old.storyDrama;
  delete old.identityV30;
  const balance = old.balance;
  MG.migrateSaveData(old);
  assert.equal(old.balance, balance);
  assert.equal(old.managerIdentity.licenseTier, 'c');
  assert.ok(old.managerIdentity.avatar);
  assert.ok(old.managerIdentity.contract.salary > 0);
  assert.equal(old.identityV30, true);
});

test('data kartu pelatih menggabungkan identitas dan achievement', () => {
  const s = career();
  s.managerProfile.history = [{ season: 2026, clubId: 'persib',
    clubName: 'Persib Bandung', position: 1, champion: true }];
  s.history = [{ season: 2026, userClubId: 'persib', position: 1 }];
  const d = MG.coachCardData(s);
  assert.equal(d.name, 'Bos Tes');
  assert.equal(d.license.id, 'b');
  assert.ok(d.achievements.length > 0);
  assert.ok(d.history.join(' ').includes('Persib Bandung'));
  const ui = read('js/ui.js');
  assert.ok(ui.includes('coachCardPngBlob'));
  assert.ok(ui.includes('navigator.canShare'));
  assert.ok(ui.includes('PNG diunduh sebagai fallback'));
  assert.ok(ui.includes('data-act="coach-card-download"'));
  assert.ok(ui.includes('data-act="coach-card-share"'));
});

test('UI onboarding 6 langkah, header, Karier, Pengaturan', () => {
  const ui = read('js/ui.js');
  ['Mode', 'Identitas', 'Negara', 'Liga', 'Klub', 'Ringkasan']
    .forEach((x) => assert.ok(ui.includes("'" + x + "'"), x));
  assert.ok(ui.includes('dari 6'));
  assert.ok(ui.includes('header-avatar'));
  assert.ok(ui.includes('identityCardHtml()'));
  assert.ok(ui.includes("identityEditorHtml(MG.ensureManagerIdentity(state), 'state')"));
  assert.ok(ui.includes('storyDramaHtml()'));
  assert.equal((ui.match(/type="number"/g) || []).length, 1, 'input angka hanya Editor V3.11');
});

console.log('\nV3.0: ' + passed + ' tes lulus.');
