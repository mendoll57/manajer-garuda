'use strict';
// Tes V2.9.3.1 HOTFIX: Messi tidak ketemu di save lama production.
// Root cause: deploy.yml tidak menyalin data/ ke _site; data pemain
// hanya datang dari zip lama, jadi data/players/us-mls.js (liga baru
// V2.9.3) 404 di production sementara tes lokal memuat file langsung.
// Jalankan: node tests/v2931.js
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execSync } = require('node:child_process');
['utils', 'data-clubs', 'data-expansion', 'data-indonesia-tiers', 'data-real',
 'icons', 'data-world', 'data-lower', 'data-southamerica', 'data-liga4', 'data-fifa','data-league-rules',
 'generate', 'engine', 'state', 'live', 'manager', 'crud', 'world',
 'commercial', 'academy', 'transfer', 'national', 'media', 'continental',
 'storage', 'feedback'].forEach((m) => require('../js/' + m + '.js'));
// Browser lazy-load file ini saat pencarian; di Node dimuat langsung,
// sama seperti sesudah loadSquadData berhasil di production.
['sa-spl', 'us-mls'].forEach((l) => require('../data/players/' + l + '.js'));

const MG = globalThis.MG;
const root = path.join(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');
let passed = 0;
function test(name, fn) { fn(); passed++; console.log('ok -', name); }

test('build _site production (dari deploy.yml) memuat SEMUA data/players repo', () => {
  const deploy = read('.github/workflows/deploy.yml');
  // Ambil perintah cp/unzip persis dari workflow supaya tes ini gagal
  // bila workflow kembali tidak membawa folder data/ (kelas bug Messi).
  const cmds = deploy.split('\n').map((l) => l.trim())
    .filter((l) => /^cp (-R )?.*_site\/?$/.test(l) || /^unzip .*_site\/?$/.test(l));
  assert.ok(cmds.some((l) => /\bdata\b/.test(l)),
    'deploy.yml menyalin folder data/ ke _site: ' + cmds.join(' | '));
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'mg-site-'));
  const site = path.join(tmp, '_site');
  fs.mkdirSync(site);
  // Perintah workflow persis, hanya tujuan _site diarahkan ke tmp.
  cmds.forEach((c) => execSync(c.replace(/_site\/?/g, site + '/'),
    { cwd: root, shell: '/bin/bash' }));
  try {
    const repoFiles = fs.readdirSync(path.join(root, 'data/players'))
      .filter((f) => f.endsWith('.js'));
    assert.ok(repoFiles.length >= 36, 'file data pemain repo: ' + repoFiles.length);
    repoFiles.forEach((f) => assert.ok(
      fs.existsSync(path.join(site, 'data/players', f)),
      'data/players/' + f + ' ada di _site production'));
    const mls = fs.readFileSync(path.join(site, 'data/players/us-mls.js'), 'utf8');
    assert.match(mls, /Lionel Messi/, 'us-mls.js di _site berisi Messi');
    assert.ok(fs.existsSync(path.join(site, 'assets/flags/us.png')));
    assert.ok(fs.existsSync(path.join(site, 'index.html')));
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('save lama pra-V2.9.3: Messi & Ronaldo ketemu, browse AS 30 klub', () => {
  // Karier Indonesia lalu disimulasikan save lama: JSON roundtrip,
  // klub MLS tidak ada di state.clubs, migrasi dijalankan dua kali.
  let s = MG.newCareer({ manager: 'Bos', difficulty: 'normal',
    gameMode: 'normal', clubId: 'persib', seed: 2931 });
  s = MG.migrateSaveData(JSON.parse(JSON.stringify(s)));
  s = MG.migrateSaveData(JSON.parse(JSON.stringify(s)));
  assert.ok(!s.clubs['us-inter-miami-cf'], 'Miami belum aktif di save lama');
  const before = JSON.stringify(s).length;
  ['messi', 'lionel'].forEach((q) => {
    const r = MG.marketplacePlayers(s, { q });
    const mes = r.items.find((x) => x.player.name === 'Lionel Messi');
    assert.ok(mes, 'Marketplace "' + q + '" ketemu Messi');
    assert.equal(mes.clubName, 'Inter Miami CF');
    assert.equal(MG.playerTier(mes.player).star, true, 'badge Bintang');
  });
  const sc = MG.youthProspects(s, { q: 'messi', ageMax: '23' });
  assert.ok(sc.items.some((x) => x.player.name === 'Lionel Messi'),
    'Scouting ketemu Messi');
  const ron = MG.marketplacePlayers(s, { q: 'cristiano' })
    .items.find((x) => x.player.name === 'Cristiano Ronaldo');
  assert.ok(ron && ron.clubName === 'Al Nassr', 'Ronaldo tetap ketemu');
  // Browse AS: 30 klub, Inter Miami skuad inti asli termasuk Messi.
  const groups = MG.browseCountryClubs(s, 'US');
  assert.equal(groups.length, 1);
  assert.equal(groups[0].clubs.length, 30, 'MLS 30 klub di browse');
  const info = MG.previewClubSquad(s, 'us-inter-miami-cf');
  assert.ok(info.players.some((p) => p.name === 'Lionel Messi' && p.real));
  assert.ok(info.players.filter((p) => p.real).length >= 12,
    'skuad inti asli Miami >=12');
  assert.equal(info.realData, true);
  // Klub parsial: bintang asli muncul + label parsial jujur.
  const lafc = MG.previewClubSquad(s, 'us-los-angeles-fc');
  assert.ok(lafc.players.some((p) => p.name === 'Son Heung-min' && p.real));
  assert.equal(lafc.partialData, true);
  // Pencarian/browse tidak menggelembungkan save.
  assert.ok(!s.clubs['us-inter-miami-cf'] && !s.clubs['us-los-angeles-fc']);
  assert.equal(JSON.stringify(s).length, before, 'save tidak berubah');
});

test('loader data: gagal muat bisa retry, src ber-cache-bust versi', () => {
  const gen = read('js/generate.js');
  assert.match(gen, /MG\.DATA_VERSION = '20261230-54'/);
  assert.match(gen, /data\/players\/' \+ id \+ '\.js\?v=' \+ MG\.DATA_VERSION/);
  assert.match(gen, /script\.onerror[\s\S]*?delete squadDataLoaded\[id\]/,
    'onerror menghapus tanda loaded supaya pencarian berikut retry');
  const world = read('js/world.js');
  assert.match(world, /partial \? 'partial' : 'gen'/,
    'kunci cache pratinjau membedakan skuad parsial');
});

test('versi V2.9.3.1: entry v33, SW v3-31, workflow test+deploy data', () => {
  assert.match(read('index.html'), /20261230-54/);
  assert.ok(!read('index.html').includes('20261229-32'));
  assert.match(read('sw.js'), /manajer-garuda-v3-51/);
  assert.match(read('.github/workflows/validate.yml'), /tests\/ci-run\.js/);
  assert.match(read('.github/workflows/deploy.yml'), /cp -R css js assets data _site\//);
  assert.match(read('.github/workflows/deploy.yml'),
    /test -f _site\/data\/players\/us-mls\.js/);
  assert.match(read('README.md'), /V2\.9\.3\.1/);
});

console.log('\n' + passed + ' tes V2.9.3.1 lolos.');
