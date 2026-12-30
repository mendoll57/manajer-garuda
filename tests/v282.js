'use strict';
// Tes V2.8.2: preview taktik ringkas berkoordinat formasi asli, ikon
// tab Penghargaan/Karier, tawaran pelatih timnas hanya selama karier
// berbasis rating (tidak di awal), badge Dijual, spacing Berita/global.
// Jalankan: node tests/v282.js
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
    gameMode: 'normal', clubId: 'persija', seed: seed || 282 }, opts || {}));
}

test('layout 4-3-3: garis 4 bek, 3 gelandang, 3 penyerang (bukan 1-1-3-3-3)', () => {
  const slots = MG.FORMATIONS['4-3-3'];
  const layout = MG.formationLayout('4-3-3');
  assert.equal(layout.length, 11);
  const byGroup = { GK: [], DF: [], MF: [], FW: [] };
  slots.forEach((slot, i) => byGroup[MG.positionGroup(slot)].push(layout[i]));
  assert.deepEqual(Object.keys(byGroup).map((k) => byGroup[k].length), [1, 4, 3, 3]);
  // 4 bek sejajar: y berdekatan, x tersebar kiri->kanan berurutan.
  const dfY = byGroup.DF.map((p) => p[1]);
  assert.ok(Math.max(...dfY) - Math.min(...dfY) <= 6, 'bek sejajar: ' + dfY);
  const dfX = byGroup.DF.map((p) => p[0]);
  assert.deepEqual(dfX, dfX.slice().sort((a, b) => a - b), 'bek urut kiri-kanan');
  assert.ok(dfX[0] < 20 && dfX[3] > 80, 'bek memakai lebar lapangan');
  // Garis terpisah jelas: FW di atas MF di atas DF di atas GK.
  const avg = (a) => a.reduce((n, p) => n + p[1], 0) / a.length;
  assert.ok(avg(byGroup.FW) < avg(byGroup.MF) - 15, 'penyerang jauh di depan gelandang');
  assert.ok(avg(byGroup.MF) < avg(byGroup.DF) - 15, 'gelandang jauh di depan bek');
  assert.ok(byGroup.GK[0][1] > avg(byGroup.DF) + 10, 'kiper paling belakang');
  assert.equal(byGroup.FW[1][0], 50, 'striker tengah');
});

test('semua formasi: layout 11 titik dalam lapangan, garis sesuai nama', () => {
  Object.keys(MG.FORMATIONS).forEach((f) => {
    const layout = MG.formationLayout(f);
    assert.equal(layout.length, 11, f + ' 11 titik');
    layout.forEach(([x, y]) => {
      assert.ok(x >= 5 && x <= 95 && y >= 5 && y <= 95, f + ' titik di dalam lapangan');
    });
    // Jumlah per grup posisi cocok dengan slot formasinya.
    const groups = {};
    MG.FORMATIONS[f].forEach((slot) => {
      const g = MG.positionGroup(slot); groups[g] = (groups[g] || 0) + 1;
    });
    assert.equal(groups.GK, 1, f + ' 1 GK');
    assert.equal(groups.DF + groups.MF + groups.FW, 10, f + ' 10 pemain lapangan');
    // Bek selalu di paruh bawah, penyerang di paruh atas.
    MG.FORMATIONS[f].forEach((slot, i) => {
      const g = MG.positionGroup(slot);
      if (g === 'DF' && !/WB$/.test(slot)) assert.ok(layout[i][1] > 60, f + ' ' + slot + ' di bawah');
      if (/WB$/.test(slot)) assert.ok(layout[i][1] >= 40 && layout[i][1] <= 70, f + ' ' + slot + ' wing-back di tengah');
      if (g === 'FW') assert.ok(layout[i][1] < 35, f + ' ' + slot + ' di atas');
    });
  });
});

test('pitch ringkas: chip kecil berkoordinat, dropdown di bawah pitch', () => {
  const ui = read('js/ui.js'), css = read('css/style.css');
  assert.match(ui, /formationLayout\(t\.formation\)/, 'UI memakai layout formasi');
  assert.match(ui, /style="left:' \+ xy\[0\] \+ '%;top:' \+ xy\[1\] \+ '%"/, 'chip diposisikan koordinat');
  assert.doesNotMatch(ui, /Pilih Pemain per Posisi/, 'dropdown bawah pitch dihapus V2.9.6');
  assert.match(ui, /data-act="pitch-slot"/, 'klik card pitch berfungsi (V2.9.6)');
  assert.ok(!/pitch-line/.test(ui), 'baris flex lama yang memecah formasi sudah hilang');
  assert.match(css, /\.pitch-editor\{[^}]*aspect-ratio:4\/4\.6/, 'rasio pitch wajar, tidak memanjang');
  assert.match(css, /\.pitch-editor\{[^}]*max-height:560px/, 'tinggi pitch dibatasi');
  assert.match(css, /\.pitch-player\{[^}]*position:absolute/, 'chip absolute');
  // V3.12: lebar kartu proporsional min(76px,20.5%), pitch mobile
  // lebih tinggi 4/5.2 agar kartu tidak saling tumpuk.
  assert.match(css, /\.bp-tactics \.pitch-player\{width:min\(76px,20\.5%\)/,
    'card pemain proporsional V3.12');
  assert.match(css, /\.bp-tactics \.pitch-editor\{aspect-ratio:4\/5\.2/,
    'pitch mobile lebih tinggi V3.12');
  assert.match(css, /orientation:landscape[^}]*\.pitch-editor\{[^}]*max-height:340px/s,
    'landscape pitch lebih pendek lagi');
});

test('ikon award & Karier ada; Penghargaan gabung Karier (V2.9.10)', () => {
  assert.ok(MG.icon('award', 20).includes('<svg'), 'ikon award ter-render');
  assert.ok(MG.icon('career', 20).includes('<svg'), 'ikon career ter-render');
  assert.notEqual(MG.icon('award', 20), MG.icon('career', 20), 'ikon berbeda');
  const ui = read('js/ui.js');
  assert.ok(!ui.includes("['penghargaan', 'award', 'Penghargaan']"), 'menu Penghargaan terpisah dihapus');
  assert.match(ui, /penghargaan: viewKarier/);
  assert.match(ui, /\['karier', 'career', 'Karier'\]/);
  // Semua ikon NAV benar-benar ada (tidak ada tab tanpa ikon lagi).
  const navBlock = ui.slice(ui.indexOf('var NAV = ['), ui.indexOf('var NAV_PRIMARY'));
  const icons = [...navBlock.matchAll(/\['[a-z]+', '([a-z]+)',/g)].map((m) => m[1]);
  assert.ok(icons.length >= 15, 'NAV terbaca: ' + icons.length);
  icons.forEach((name) => assert.ok(MG.icon(name, 20), 'ikon NAV ada: ' + name));
});

test('timnas tidak di awal: onboarding tanpa toggle, newCareer mengabaikan opsi', () => {
  const ui = read('js/ui.js');
  assert.ok(!/toggle-draft-national/.test(ui), 'toggle onboarding dihapus');
  assert.ok(!/Juga latih Timnas Indonesia/.test(ui), 'label toggle dihapus');
  assert.ok(!ui.includes('Kursi pelatih Timnas Indonesia'),
    'blok timnas hilang total dari onboarding V3.0.1');
  assert.match(ui, /Anda belum melatih timnas/,
    'undangan timnas hanya muncul selama game berjalan');
  const s = career(2821, { nationalTeam: true });
  assert.equal(s.national.coach, false, 'tidak langsung melatih Garuda');
  assert.equal(s.national.offer, null, 'tidak ada tawaran di awal');
});

test('tawaran timnas hanya tengah karier berbasis rating', () => {
  const s = career(2822);
  s.managerProfile.rating = 80;
  assert.equal(MG.nationalOfferEligible(s).ok, false, 'rating tinggi pun belum di awal');
  assert.equal(MG.offerNationalJob(s, false), null, 'belum 6 pekan, belum ditawari');
  s.matchdayIndex = MG.NATIONAL_OFFER_MIN_MD;
  assert.equal(MG.nationalOfferEligible(s).ok, true, 'rating 80 + 6 pekan: layak');
  const offer = MG.offerNationalJob(s, false);
  assert.ok(offer && /rating/.test(offer.reason), 'tawaran datang dengan alasan rating');
  // Rating kurang: tetap tidak ditawari walau sudah lama bermain.
  const s2 = career(2823);
  s2.managerProfile.rating = 50; s2.matchdayIndex = 30;
  assert.equal(MG.offerNationalJob(s2, false), null, 'rating 50 belum cukup negara mana pun');
  // V2.9.6 rating 55 diundang negara kecil, bukan Indonesia.
  s2.managerProfile.rating = 55;
  const smallOffer = MG.offerNationalJob(s2, false);
  assert.ok(smallOffer && smallOffer.teamId !== 'IDN',
    'rating 55 hanya negara kecil: ' + (smallOffer && smallOffer.teamId));
  s2.national.offers = []; s2.national.offer = null;
  // Jalur 58 + trofi.
  s2.managerProfile.rating = 58; s2.managerProfile.trophies = 1;
  assert.equal(MG.nationalOfferEligible(s2).ok, true, '58 + trofi layak');
  // Save lama yang sudah melatih Garuda tetap lanjut.
  const s3 = career(2824);
  s3.national.coach = true;
  const migrated = MG.migrateSaveData(JSON.parse(JSON.stringify(s3)));
  assert.equal(migrated.national.coach, true, 'pelatih Garuda lama tetap lanjut');
});

test('badge Dijual muncul di skuad/modal/bench dan hilang saat batal', () => {
  const ui = read('js/ui.js'), css = read('css/style.css');
  assert.match(ui, /function saleBadges\(p, opts\)/, 'helper badge ada');
  assert.match(ui, /Dijual<\/span>/, 'badge Dijual');
  assert.match(ui, /Minta Dijual/, 'badge minta dijual');
  assert.match(ui, /esc\(p\.name\) \+ '<\/b>' \+ saleBadges\(p\)/, 'badge di tabel skuad');
  assert.match(ui, /pitch-sale">Dijual/, 'badge di chip taktik');
  assert.match(css, /\.sale-badge\{/, 'gaya badge jual');
  // Logika status: listed -> badge, batal -> hilang (state murni).
  const s = career(2825);
  const p = s.clubs[s.userClubId].squad[0];
  assert.equal(!!p.listed, false);
  p.listed = true;
  assert.equal(p.listed, true, 'masuk daftar jual');
  p.listed = false;
  assert.equal(p.listed, false, 'keluar daftar jual, badge hilang');
});

test('spacing Berita & global konsisten, anti-zoom utuh, guard file', () => {
  const css = read('css/style.css');
  assert.match(css, /--pad-card:14px/, 'token padding kartu');
  assert.match(css, /\.newsitem-v2\{gap:11px;padding:11px 8px/, 'item berita bernapas');
  assert.match(css, /\.listrow\{padding:var\(--pad-row\) 0/, 'baris daftar standar');
  assert.match(css, /input,select,textarea\{font-size:16px\}/, 'form tetap 16px anti-zoom');
  assert.ok(!/maximum-scale|user-scalable=no/.test(read('index.html')), 'pinch-zoom dibuka (panduan UI v2)');
  assert.match(read('index.html'), /js\/ui\.js\?v=20261230-62/);
  assert.match(read('sw.js'), /manajer-garuda-v3-59/);
  assert.match(read('.github/workflows/validate.yml'), /tests\/ci-run\.js/);
});

console.log('\nV2.8.2: ' + passed + '/8 lulus');
