'use strict';
// Tes V3.12 Lapangan Taktik & Live. Laporan UI 390px + gap V3.11:
// nama pitch patah tengah kata, kartu lapangan tumpuk, cuaca/
// perjalanan mendorong pitch, komentar live di bawah statistik,
// statistik kompetisi 0/kosong tanpa rating, digest berita
// tenggelam. Gabung cari pemain + menu grup BUKAN scope fase ini.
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
const clone = x => JSON.parse(JSON.stringify(x));
const ui = read('js/ui.js');
const css = read('css/style.css');

test('versi v62 SW v3-60 cache 20261230-63 semua guard', () => {
  assert.ok((read('index.html').match(/20261230-63/g) || []).length >= 20);
  assert.ok(!read('index.html').includes('20261230-' + '61'));
  assert.match(read('sw.js'), /VERSION = '20261230-63'/);
  assert.match(read('sw.js'), /manajer-garuda-v3-60/);
  assert.match(read('js/generate.js'), /DATA_VERSION = '20261230-63'/);
  assert.match(ui, /Versi 3\.14/);
  assert.match(read('js/i18n.js'), /\['Versi 3\.14', 'Version 3\.14'\]/);
  fs.readdirSync(path.join(root, 'tests'))
    .filter(f => f.endsWith('.js') && f !== 'v312.js')
    .forEach(f => {
      const body = read('tests/' + f);
      assert.ok(!body.includes('20261230-' + '61'), f + ' cache lama');
      assert.ok(!body.includes('manajer-garuda-v3-' + '58'), f + ' SW lama');
    });
  const readme = read('README.md');
  assert.ok(readme.includes('## Manajer Garuda V3.12'));
  assert.ok(readme.includes('Entry v63, SW v3-60, cache-bust 20261230-63'));
  assert.ok(readme.includes('| V3.12 | Lapangan Taktik & Live'));
});

test('berita pengumuman V3.12 sekali save lama + karier baru + terbaru pertama', () => {
  assert.ok(read('js/world.js').includes('if (!data.uxV312)'));
  assert.ok(read('js/state.js').includes('uxV312: true'));
  const s = MG.newCareer({ manager: 'Bos', clubId: 'persib', seed: 31290 });
  assert.equal(s.uxV312, true);
  // V3.14: pengumuman V3.14 kini yang pertama; V3.12 tetap ada sekali.
  assert.equal(MG.filterNews(s, 'semua')[0].title,
    'Regression blueprint final (V3.14)', 'karier baru: V3.14 pertama');
  assert.equal(s.news.filter(n =>
    n.title.includes('Lapangan taktik')).length, 1);
  delete s.uxV312;
  s.news.forEach(n => {
    if (n.title.includes('Lapangan taktik')) n.title = 'Pengumuman lama (V3.11)';
  });
  const migrated = MG.migrateSaveData(clone(s));
  assert.equal(migrated.news.filter(n =>
    n.title.includes('Lapangan taktik')).length, 1);
  assert.equal(MG.filterNews(migrated, 'semua')[0].title,
    'Lapangan taktik & live rapi (V3.12)', 'migrasi: terbaru pertama');
  const again = MG.migrateSaveData(migrated);
  assert.equal(again.news.filter(n =>
    n.title.includes('Lapangan taktik')).length, 1, 'sekali saja');
});

function assertNoOverlap(pts, label) {
  pts.forEach(p => {
    assert.ok(p[0] >= 11 && p[0] <= 89, label + ' x clamp ' + p);
    assert.ok(p[1] >= 6 && p[1] <= 94, label + ' y clamp ' + p);
  });
  for (let i = 0; i < pts.length; i++) {
    for (let j = i + 1; j < pts.length; j++) {
      const dx = Math.abs(pts[j][0] - pts[i][0]);
      const dy = Math.abs(pts[j][1] - pts[i][1]);
      assert.ok(dx >= 20.5 - 1e-9 || dy >= 13.5 - 1e-9,
        label + ' slot ' + i + '/' + j + ' tumpuk dx=' + dx.toFixed(2) +
        ' dy=' + dy.toFixed(2));
    }
  }
}

test('deoverlap: semua formasi + semua opsi ganti posisi slot tidak tumpuk', () => {
  assert.equal(typeof MG.deoverlapPitchCoords, 'function');
  const FW = ['LW', 'RW', 'ST', 'SS', 'CF', 'LWF', 'RWF'];
  Object.keys(MG.FORMATIONS).forEach(f => {
    const slots = MG.FORMATIONS[f];
    const layout = MG.formationLayout(f);
    const base = slots.map((s, k) => MG.positionCoord(s, s, layout[k]));
    const pts = MG.deoverlapPitchCoords(base);
    assertNoOverlap(pts, f + ' dasar');
    // Formasi tetap terbaca: GK paling bawah, FW paling atas.
    assert.ok(pts[0][1] > Math.max(...pts.slice(1).map(p => p[1])),
      f + ' GK di bawah');
    const fwY = Math.min(...pts.filter((p, k) => FW.includes(slots[k]))
      .map(p => p[1]));
    const restY = Math.min(...pts.filter((p, k) => !FW.includes(slots[k]))
      .map(p => p[1]));
    assert.ok(fwY < restY, f + ' FW di atas');
    // Deterministik + input tidak dimutasi.
    const snapshot = clone(base);
    assert.deepEqual(MG.deoverlapPitchCoords(base), pts, f + ' deterministik');
    assert.deepEqual(base, snapshot, f + ' input utuh');
    // Satu slot diganti ke tiap opsi posisinya, satu per satu.
    slots.forEach((slot, idx) => {
      MG.slotPositionOptions(slot).forEach(opt => {
        const coords = slots.map((s, k) =>
          MG.positionCoord(k === idx ? opt : s, s, layout[k]));
        assertNoOverlap(MG.deoverlapPitchCoords(coords),
          f + ' slot' + idx + ' ' + slot + '->' + opt);
      });
    });
  });
  // UI memakai deoverlap untuk semua slot pitch.
  const taktik = ui.slice(ui.indexOf('function viewTaktik'),
    ui.indexOf('Bangku Cadangan'));
  assert.ok(taktik.includes('MG.deoverlapPitchCoords(rawCoords)'));
});

test('nama belakang nowrap tanpa ellipsis, kartu ramping, klik/swipe tetap', () => {
  const taktik = ui.slice(ui.indexOf('function viewTaktik'),
    ui.indexOf('Bangku Cadangan'));
  assert.ok(taktik.includes('esc(last)'), 'nama belakang tampil');
  assert.ok(taktik.includes('pitchNameClass(last)'), 'kelas ukuran nama');
  assert.ok(taktik.includes("last.length <= 8 ? 'pitch-name-normal'"));
  assert.ok(taktik.includes("last.length <= 11 ? 'pitch-name-mid'"));
  assert.ok(taktik.includes("last.length <= 13 ? 'pitch-name-long' : 'pitch-name-xlong'"));
  assert.ok(taktik.includes('title="\' + esc(player.name)'),
    'nama lengkap di title');
  assert.ok(taktik.includes("esc(player.name) +\n        (player.pos !== e.slot"),
    'nama lengkap di aria-label');
  assert.ok(!taktik.includes('pitch-swipe-hint'), 'hint swipe dihapus');
  assert.ok(!taktik.includes('pitch-fit'), 'baris posisi asli dihapus');
  assert.ok(taktik.includes("e.slot + '·' + player.pos"),
    'posisi asli digabung ke role');
  assert.ok(taktik.includes('data-act="pitch-slot"'), 'klik kartu tetap');
  assert.ok(taktik.includes('data-swipe-slot='), 'swipe siklus tetap');
  const v312css = css.slice(css.indexOf('/* V3.12 Lapangan Taktik'));
  assert.ok(v312css.includes('white-space:nowrap;overflow:visible;text-overflow:clip'));
  assert.ok(v312css.includes('overflow-wrap:normal;word-break:keep-all;hyphens:none'));
  assert.ok(!/pitch-player-name[^}]*text-overflow:ellipsis/.test(v312css),
    'nama pitch tanpa ellipsis');
  assert.ok(v312css.includes('.pitch-name-normal{font-size:11px}'));
  // Font >=10px (aturan V2.6.3); nama panjang dipadatkan scaleX.
  assert.ok(v312css.includes('.pitch-name-mid{font-size:10px;transform:scaleX(.86)}'));
  assert.ok(v312css.includes('.pitch-name-long{font-size:10px;transform:scaleX(.72)}'));
  assert.ok(v312css.includes('.pitch-name-xlong{font-size:10px;transform:scaleX(.58)}'));
  assert.ok(!/font-size:(?:[0-9](?:\.[0-9]+)?)px/.test(v312css),
    'tidak ada font <10px di blok V3.12');
  assert.ok(v312css.includes('width:min(76px,20.5%)'), 'lebar kartu proporsional');
  assert.ok(v312css.includes('aspect-ratio:4/5.2'), 'pitch mobile lebih tinggi');
  assert.ok(/\.pitch-sale\{position:absolute/.test(v312css),
    'Dijual badge overlay absolut');
  assert.ok(css.includes('.pitch-card-btn{font:inherit;cursor:pointer;touch-action:pan-y'),
    'touch-action pan-y tetap (guard v296)');
});

test('cuaca/perjalanan lipatan satu baris, pitch langsung di bawahnya', () => {
  const taktik = ui.slice(ui.indexOf('function viewTaktik'),
    ui.indexOf('Bangku Cadangan'));
  const foldAt = taktik.indexOf('envChipsHtml({ info: true, travel: true, fold: true })');
  const pitchAt = taktik.indexOf('pitch pitch-editor');
  assert.ok(foldAt >= 0 && pitchAt > foldAt, 'lipatan sebelum pitch');
  assert.ok(!taktik.slice(foldAt, pitchAt).includes('class="card'),
    'tidak ada kartu lain mendorong pitch');
  const env = ui.slice(ui.indexOf('function envChipsHtml'),
    ui.indexOf('function envCardHtml'));
  assert.ok(env.includes('<details class="env-fold"><summary>'),
    'details satu baris ringkas');
  assert.ok(env.includes("esc(w.label) + ' ' + w.temp + '°C'"),
    'summary ikon+label cuaca+suhu');
  assert.ok(env.includes("ic('plane', 14) + ' ' + esc(planShort)"),
    'summary rencana perjalanan tandang jauh (label pendek agar muat 320px)');
  assert.ok(env.includes('data-act="travel-plan"'),
    'tombol travel-plan tetap di isi lipatan');
  // Beranda tidak berubah: envCardHtml tetap tanpa fold.
  const berandaEnv = ui.slice(ui.indexOf('function envCardHtml'),
    ui.indexOf('function pressCardHtml'));
  assert.ok(berandaEnv.includes('envChipsHtml()'));
  assert.ok(!berandaEnv.includes('fold'));
  assert.ok(css.includes('.env-fold>summary{'), 'CSS summary satu baris');
  assert.ok(css.includes('white-space:nowrap;overflow:hidden'),
    'summary tidak membungkus');
});

test('live tab: komentar sebelum statistik, handler + state awet', () => {
  const live = ui.slice(ui.indexOf('function liveBodyHtml'),
    ui.indexOf('function viewLive'));
  assert.ok(live.indexOf('Komentar Pertandingan') >= 0);
  assert.ok(live.indexOf('Komentar Pertandingan') <
    live.indexOf('Statistik Live'), 'komentar di atas statistik');
  assert.ok(live.indexOf("['komentar', 'Komentar']") <
    live.indexOf("['statistik', 'Statistik']"), 'tab Komentar pertama');
  assert.ok(live.includes("['rating', 'Rating']"), 'tab Rating ada');
  assert.ok(live.includes('data-act="live-tab"'), 'tombol tab live');
  assert.ok(live.includes('.slice().reverse()'),
    'komentar terbaru di atas dipertahankan');
  // Mentalitas + rekomendasi sub tetap di atas tab.
  assert.ok(live.indexOf('Penyesuaian Taktik') <
    live.indexOf('bp-live-tabs'), 'mentalitas di atas tab');
  assert.ok(live.indexOf('subRecommendationHtml(report, minute, stats)') <
    live.indexOf('bp-live-tabs'), 'rekomendasi sub di atas tab');
  assert.ok(ui.includes("var liveTab = 'komentar'"),
    'state tab variabel modul, default komentar');
  assert.ok(ui.includes("liveTab = 'komentar'; // V3.12 laga baru"),
    'laga baru reset ke Komentar');
  assert.ok(ui.includes("act === 'live-tab'"), 'handler live-tab');
  assert.ok(ui.includes("'live-mentality','live-tab'"),
    'live-tab terdaftar di aksi live readonly');
});

test('leagueLeaders: sim beberapa pekan non-kosong, liga user saja', () => {
  const s = MG.newCareer({ manager: 'Bos', clubId: 'persib', seed: 31291 });
  for (let i = 0; i < 6 && !s.seasonOver; i++) MG.playNextMatchday(s);
  const leaders = MG.leagueLeaders(s);
  assert.ok(leaders.scorers.length > 0, 'top skor non-kosong');
  assert.ok(leaders.assisters.length > 0, 'top assist non-kosong');
  assert.ok(leaders.rated.length > 0, 'rating non-kosong');
  leaders.scorers.forEach(r => {
    assert.ok(r.goals > 0, 'gol > 0');
    assert.ok(s.leagueIds.includes(r.clubId), 'klub anggota liga: ' + r.clubId);
  });
  leaders.assisters.forEach(r => {
    assert.ok(r.assists > 0, 'assist > 0');
    assert.ok(s.leagueIds.includes(r.clubId), 'klub anggota liga: ' + r.clubId);
  });
  leaders.rated.forEach(r => {
    assert.ok(r.ratingAvg > 0, 'rating rata-rata > 0');
    assert.ok(r.apps >= 3, 'rated apps>=3 setelah 6 pekan');
    assert.ok(s.leagueIds.includes(r.clubId), 'klub anggota liga: ' + r.clubId);
  });
  assert.ok(leaders.scorers[0].goals >= leaders.scorers[leaders.scorers.length - 1].goals,
    'scorers terurut turun');
  assert.ok(leaders.rated[0].ratingAvg >= leaders.rated[leaders.rated.length - 1].ratingAvg,
    'rated terurut turun');
  // Unit: klub luar liga tidak dihitung + fallback apps>=1.
  const fake = {
    leagueIds: ['a'],
    clubs: {
      a: { squad: [
        { id: 'p1', name: 'Satu Gol', pos: 'ST', goals: 2, assists: 1, apps: 1, ratingSum: 7.5 },
        { id: 'p2', name: 'Dua Assist', pos: 'AMF', goals: 0, assists: 3, apps: 2, ratingSum: 13 }
      ] },
      b: { squad: [
        { id: 'p3', name: 'Luar Liga', pos: 'ST', goals: 99, assists: 99, apps: 9, ratingSum: 90 }
      ] }
    }
  };
  const unit = MG.leagueLeaders(fake);
  assert.deepEqual(unit.scorers.map(r => r.name), ['Satu Gol']);
  assert.equal(unit.assisters[0].name, 'Dua Assist');
  assert.equal(unit.rated.length, 2, 'fallback apps>=1 bila belum ada >=3');
  assert.ok(unit.rated.every(r => r.clubId === 'a'));
  // Tab Statistik UI memakai leagueLeaders + blok rating.
  assert.ok(ui.includes('MG.leagueLeaders(state)'));
  assert.ok(ui.includes("statBlock('Top Skor Liga', leaders.scorers"));
  assert.ok(ui.includes("statBlock('Top Assist Liga', leaders.assisters"));
  assert.ok(ui.includes("statBlock('Rating Tertinggi', leaders.rated"));
  assert.ok(ui.includes("sc.ratingAvg.toFixed(1) + ' · ' + sc.apps + ' main'"));
});

test('urutan berita: digest baru pertama, item tanpa seq tidak tenggelam', () => {
  const s = MG.newCareer({ manager: 'Bos', clubId: 'persija', seed: 31292 });
  s.news = [];
  MG.addNews(s, { cat: 'klub', kind: 'info', importance: 'penting',
    title: 'Penting sepekan', body: 'Penting sepekan' });
  MG.addNews(s, { cat: 'akademi', kind: 'info', importance: 'rutin',
    title: 'Rutin satu', body: 'Rutin satu' });
  MG.addNews(s, { cat: 'dunia', kind: 'info', importance: 'rutin',
    title: 'Rutin dua', body: 'Rutin dua' });
  const digest = MG.flushWeeklyNewsDigest(s, 'pekan uji');
  assert.ok(digest, 'digest terbit');
  assert.ok(digest.seq != null, 'digest ber-seq');
  assert.equal(MG.filterNews(s, 'semua')[0].id, digest.id,
    'digest baru jadi item pertama');
  // Item lama tanpa seq di depan array tetap di atas item ber-seq
  // sepekan; sesama ber-seq urut seq turun.
  const t = s;
  t.news = [
    { id: 'tanpa-seq', cat: 'klub', kind: 'info', importance: 'penting',
      title: 'Tanpa Seq Terbaru', body: 'x', season: 2026, md: 0, read: false },
    { id: 'seq9', cat: 'klub', kind: 'info', importance: 'penting',
      title: 'Seq Sembilan', body: 'x', season: 2026, md: 0, seq: 9, read: false },
    { id: 'seq1', cat: 'klub', kind: 'info', importance: 'penting',
      title: 'Seq Satu', body: 'x', season: 2026, md: 0, seq: 1, read: false }
  ];
  assert.deepEqual(MG.filterNews(t, 'semua').map(n => n.title),
    ['Tanpa Seq Terbaru', 'Seq Sembilan', 'Seq Satu']);
});

console.log('v312: ' + passed + '/8 lulus');
