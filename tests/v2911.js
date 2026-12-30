'use strict';
// Tes V2.9.11: sponsor popup (bukan list di bawah halaman), badge
// bintang/wonderkid ikon saja, chip keterangan pemain, jarak berita,
// pill autosave = tombol Cari, label button pendek berikon, preview
// klasemen bisa diklik, ranking liga dunia + FIFA bergerak, halaman
// Target Dewan, migrasi save lama. Jalankan: node tests/v2911.js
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
const career = (clubId, seed) =>
  MG.newCareer({ manager: 'Bos', clubId: clubId || 'persib', seed });
const ui = read('js/ui.js');
const css = read('css/style.css');

test('sponsor popup: Lihat Penawaran/Ganti membuka modal, list bawah hilang', () => {
  ['sponsorOffersModal', 'sponsorOfferCardHtml', 'data-act="sponsor-offers"',
   'data-act="sponsor-select"', 'sponsor-incoming-card',
   'Penawaran Sponsor — ', 'sponsor-notice', 'Dipilih',
   ' Tutup</button>'].forEach((t) =>
    assert.ok(ui.includes(t), 'UI sponsor popup: ' + t));
  assert.ok(!ui.includes('focus-sponsor'), 'jalur lama focus-sponsor dihapus');
  assert.ok(!ui.includes('sponsor-incoming-title'),
    'judul list penawaran di bawah halaman dihapus');
  assert.ok(!ui.includes('sponsorFocus'), 'state fokus lama dihapus');
  // Terima/Nego/Tolak membuka ulang popup dengan banner hasil + toast.
  assert.ok((ui.match(/sponsorOffersModal\(/g) || []).length >= 5,
    'hasil terima/nego/tolak tampil di popup');
  assert.ok(css.includes('.sponsor-incoming-card.selected'),
    'tawaran terpilih ter-highlight');
  assert.ok(css.includes('.sponsor-notice.ok') &&
    css.includes('.sponsor-notice.err'), 'banner hasil sukses/gagal');
});

test('sponsor sistem: terima mengisi slot, nego & tolak berstatus jelas', () => {
  const s = career('persib', 29111);
  const com = MG.ensureCommercial(s);
  com.slots.main = null;
  MG.refreshCommercialOffers(s, { silent: true });
  const offers = com.offers.main.filter((o) => o.status === 'offered');
  assert.ok(offers.length >= 3, 'tawaran slot kosong: ' + offers.length);
  const nego = MG.negotiateCommercialOffer(s, 'main', offers[0].id, 10);
  assert.ok(nego.msg && nego.msg.length > 5, 'nego berpesan: ' + nego.msg);
  const rej = MG.rejectCommercialOffer(s, 'main', offers[1].id);
  assert.ok(rej.ok && rej.msg, 'tolak ok: ' + rej.msg);
  assert.ok(!com.offers.main.some((o) =>
    o.id === offers[1].id && o.status === 'offered'), 'tawaran ditolak hilang');
  const target = com.offers.main.find((o) => o.status === 'offered');
  const sign = MG.signCommercialOffer(s, 'main', target.id, null, 'standar');
  assert.ok(sign.ok, sign.msg);
  assert.equal(com.slots.main.status, 'active', 'slot langsung terisi');
  assert.equal(com.slots.main.name, target.name);
  console.log('  sponsor terisi:', com.slots.main.name,
    MG.fmtRp(com.slots.main.perSeason) + '/musim');
});

test('badge bintang/wonderkid ikon saja + aria-label/title', () => {
  assert.ok(ui.includes('aria-label="Pemain bintang"'));
  assert.ok(ui.includes('aria-label="Wonderkid"'));
  assert.ok(ui.includes('tier-icon'), 'kelas ikon saja');
  assert.ok(!/ic\('star', \d+\) \+ ' Bintang/.test(ui),
    'tidak ada teks Bintang di samping ikon');
  assert.ok(!/ic\('sparkles', \d+\) \+ ' Wonderkid/.test(ui),
    'tidak ada teks Wonderkid di samping ikon');
  assert.ok(!ui.includes("' Pemain Muda</span>'"),
    'badge pemain muda juga ikon saja');
  const star = { name: 'Bintang Uji', rating: 90, potential: 92, age: 27 };
  const kid = { name: 'Anak Uji', rating: 78, potential: 90, age: 19 };
  assert.equal(MG.playerTier(star).star, true);
  assert.equal(MG.playerTier(kid).wonderkid, true);
});

test('chip keterangan pemain di semua jalur daftar', () => {
  assert.ok(ui.includes('function playerFactsHtml(p, opts)'));
  assert.ok(ui.includes('function factChip(icon, label, valueHtml)'));
  ['Pot', 'Scout', 'Posisi', 'Umur', 'Negara', 'Klub', 'Nilai', 'Gaji',
   'Kontrak'].forEach((label) =>
    assert.ok(ui.includes("factChip(") && ui.includes("'" + label + "'"),
      'chip berlabel ' + label));
  const uses = (ui.match(/playerFactsHtml\(/g) || []).length;
  assert.ok(uses >= 5, 'dipakai scouting/market/transfer/global/skuad/modal: ' + uses);
  // Pola teks polos lama di baris marketplace/transfer sudah hilang.
  assert.ok(!ui.includes("' • nilai ' + MG.fmtRp(p.value) + ' • gaji '"),
    'teks polos nilai/gaji lama hilang');
  assert.ok(css.includes('.player-facts') && css.includes('.fact-chip'),
    'CSS grid chip ada');
});

test('berita berjarak + pill autosave sama persis dengan tombol Cari', () => {
  assert.ok(/\.newsitem-v2\{[^}]*margin:0 0 12px/.test(css),
    'jarak antar kartu berita 12px');
  assert.ok(/\.newsitem-v2\{[^}]*padding:14px/.test(css),
    'padding kartu berita konsisten');
  assert.ok(css.includes(
    '.topbar-tools .autosave-pill,.topbar-tools .topbar-search'),
    'pill dan Cari satu aturan token');
  const tokenRule = css.slice(css.indexOf(
    '.topbar-tools .autosave-pill,.topbar-tools .topbar-search,'));
  ['height:var(--btn-h)', 'padding:var(--btn-pad)',
   'border-radius:var(--ctl-radius)', 'font-size:var(--btn-font)']
    .forEach((t) => assert.ok(tokenRule.includes(t), 'token sama: ' + t));
});

test('label button panjang diganti ikon + label pendek', () => {
  ['Perpanjang Kontrak +2 Musim (gaji +15%)',
   'Lepas Gratis (pesangon 3 bulan gaji)',
   'Pinjamkan Keluar Semusim', 'Profil, Rating &amp; Tawaran',
   'Hadiri Konferensi Pers</button>', 'Main Laga Sekarang',
   'Ekspor Save (JSON)</button>'].forEach((t) =>
    assert.ok(!ui.includes(t), 'label panjang hilang: ' + t));
  ['Perpanjang', 'Lepas Gratis', 'Konferensi Pers', 'Tandai Dibaca']
    .forEach((t) => assert.ok(ui.includes(t), 'label pendek: ' + t));
});

test('preview klasemen liga lain bisa diklik ke tabel penuh', () => {
  const clicks = (ui.match(/data-act="open-league-table"/g) || []).length;
  assert.ok(clicks >= 5, 'preview klik di ranking/liga-lain/koefisien/berita: ' + clicks);
  assert.ok(ui.includes("act === 'open-league-table'"), 'handler klik ada');
  assert.ok(ui.includes("kompetisiView = 'jelajah'"),
    'klik menuju Jelajah Negara kompetisi itu');
  assert.ok(ui.includes('league-preview'), 'kelas affordance preview');
  assert.ok(!ui.includes('cek di Jelajah Negara.</p>'),
    'teks preview mati lama hilang');
});

test('ranking liga dunia: 24 liga, terurut, bergerak antar musim', () => {
  const s = career('persib', 29112);
  MG.ensureLeagueRanking(s);
  const rows = MG.leagueWorldRanking(s);
  assert.equal(rows.length, MG.COUNTRIES.length, 'semua negara katalog');
  assert.equal(rows.length, 24);
  for (let i = 1; i < rows.length; i++)
    assert.ok(rows[i - 1].points >= rows[i].points, 'poin menurun');
  assert.equal(rows[0].countryId, 'EN', 'Premier League teratas awal');
  const id = rows.find((r) => r.countryId === 'ID');
  assert.ok(id && id.leagueId === 'id-super' && id.points > 0);
  assert.ok(rows.every((r) => r.leagueId && r.leagueName),
    'semua baris punya liga untuk diklik');
  // Snapshot musim lalu lalu koefisien Indonesia melonjak: naik.
  MG.snapshotLeagueRanking(s);
  const before = MG.leagueWorldRanking(s).find((r) => r.countryId === 'ID');
  s.continentalCoef.asia.ID = 95;
  const after = MG.leagueWorldRanking(s).find((r) => r.countryId === 'ID');
  assert.ok(after.points > before.points, 'poin bergerak dari koefisien');
  assert.ok(after.movement > 0, 'gerakan naik tercatat: ' + after.movement);
  console.log('  ranking liga:', rows.slice(0, 3)
    .map((r) => r.countryId + ' ' + r.points).join(', '),
    '| ID awal peringkat', before.rank, '->', after.rank);
});

test('ranking FIFA: semua timnas + katalog, poin latar bergerak', () => {
  const s = career('persib', 29113);
  MG.ensureFifaRanking(s);
  const rows = MG.fifaWorldRanking(s);
  assert.equal(rows.length, Object.keys(MG.NATIONAL_TEAMS).length);
  assert.ok(rows.length >= 80, 'timnas dunia: ' + rows.length);
  assert.equal(rows.filter((r) => r.isCatalogCountry).length, 24,
    'semua negara katalog liga punya timnas di ranking');
  for (let i = 1; i < rows.length; i++)
    assert.ok(rows[i - 1].points >= rows[i].points, 'poin FIFA menurun');
  const mine = rows.find((r) => r.isUserTeam);
  assert.ok(mine && mine.teamId === 'IDN' && mine.countryId === 'ID');
  const pointsBefore = { ...s.fifaRanking.points };
  const played = MG.advanceFifaBackground(s, MG.rng(s), 16);
  assert.equal(played, 16);
  const changed = Object.keys(pointsBefore)
    .filter((id) => pointsBefore[id] !== s.fifaRanking.points[id]);
  assert.ok(changed.length >= 20, 'poin latar bergerak: ' + changed.length);
  assert.equal(s.fifaRanking.points.IDN, pointsBefore.IDN,
    'poin tim user tidak bergerak oleh laga latar');
  MG.snapshotFifaRanking(s);
  s.fifaRanking.points.IDN += 120;
  s.national.points += 120;
  const moved = MG.fifaWorldRanking(s).find((r) => r.teamId === 'IDN');
  assert.ok(moved.movement > 0, 'gerakan FIFA naik: ' + moved.movement);
  console.log('  FIFA teratas:', rows[0].name, rows[0].points,
    '| Indonesia peringkat', mine.rank, '->', moved.rank);
});

test('target dewan halaman sendiri + ringkasan Beranda/Karier', () => {
  const s = career('persib', 29114);
  const bp = MG.boardProgress(s);
  const keys = bp.rows.map((r) => r.key);
  assert.ok(keys.includes('liga') && keys.includes('piala') &&
    keys.includes('gaji') && keys.includes('pemuda'),
    'target per kompetisi + gaji + pemuda: ' + keys.join(','));
  assert.ok(bp.rows.every((r) =>
    ['tercapai', 'jalur', 'terancam', 'gagal', 'belum'].includes(r.status) &&
    r.pct >= 0 && r.pct <= 100), 'status + progres sah');
  s.history = [{ season: 2025, clubName: 'Persib Bandung',
    leagueName: 'Super League', position: 1, targetPos: 7,
    targetMet: true, wageOk: true, youthOk: true, youthMinutes: 1200,
    compTargets: [{ name: 'ACL Elite', reached: 'Semifinal',
      target: 'Perempat Final', met: true }] }];
  const bp2 = MG.boardProgress(s);
  assert.equal(bp2.history.length, 1);
  assert.equal(bp2.history[0].compTargets[0].met, true);
  assert.ok(ui.includes('function viewDewan()'), 'halaman dewan ada');
  assert.ok(ui.includes("['dewan', 'target', 'Target Dewan']"),
    'menu Target Dewan ada');
  assert.ok(ui.includes('dewan: viewDewan'), 'route dewan ada');
  // Panduan UI menang: Beranda tanpa kartu dewan (KPI Dewan % saja),
  // button Buka Target Dewan dari Karier + menu Target Dewan.
  assert.ok((ui.match(/Buka Target Dewan/g) || []).length >= 1,
    'button dari Karier');
  assert.ok(ui.includes('Riwayat Target Musim Lalu'));
  assert.ok(ui.includes('Target per Kompetisi'));
});

test('migrasi save lama: sponsor & poin timnas utuh, berita sekali', () => {
  const s = career('persib', 29115);
  MG.signAllCommercialSlots(s);
  const names = MG.COMMERCIAL_SLOTS.map((d) => s.commercial.slots[d.key].name);
  const data = JSON.parse(JSON.stringify(s));
  delete data.uxV2911;
  delete data.fifaRanking;
  delete data.leagueRankingPrev;
  data.national.points = 1234;
  const migrated = MG.migrateSaveData(data);
  assert.deepEqual(
    MG.COMMERCIAL_SLOTS.map((d) => migrated.commercial.slots[d.key].name),
    names, 'sponsor aktif tidak hilang');
  // V2.9.11.1 migrasi resmi sekali: poin lama 1234 diganti tabel
  // FIFA 25 Nov 2026 (Indonesia 1167, peringkat 116).
  assert.equal(migrated.fifaRanking.points.IDN, 1167,
    'poin timnas save lama diganti ranking resmi FIFA');
  assert.equal(migrated.national.ranking, 116,
    'header Timnas konsisten daftar FIFA 116');
  assert.equal(migrated.national.points, 1167);
  assert.ok(migrated.leagueRankingPrev &&
    migrated.leagueRankingPrev.ranks.ID, 'snapshot ranking liga terisi');
  const news = migrated.news.filter((n) =>
    JSON.stringify(n).includes('V2.9.11'));
  assert.equal(news.length, 1, 'berita migrasi sekali');
  const again = MG.migrateSaveData(JSON.parse(JSON.stringify(migrated)));
  assert.equal(again.news.filter((n) =>
    JSON.stringify(n).includes('V2.9.11')).length, 1, 'idempoten');
});

test('sim pekan: laga latar FIFA jalan lewat weeklyProcess', () => {
  const s = career('persib', 29116);
  MG.ensureFifaRanking(s);
  let guard = 0;
  while (s.matchdayIndex < 6 && !s.seasonOver && guard++ < 20)
    MG.playNextMatchday(s);
  assert.ok(s.fifaRanking.bgMatches > 0,
    'laga latar FIFA tercatat: ' + s.fifaRanking.bgMatches);
  console.log('  md', s.matchdayIndex, '| laga latar FIFA',
    s.fifaRanking.bgMatches);
});

test('panduan UI: perapihan, dedup beranda, halaman baru, teks persis', () => {
  const index = read('index.html');
  // CSS dasar di paling bawah + faint
  const tail = css.slice(css.indexOf('/* === Perapihan UI === */'));
  assert.ok(tail.length > 0 && css.trimEnd().endsWith(tail.trimEnd().slice(-40)),
    'blok perapihan di paling bawah style.css');
  ['--s1:4px', '--faint:var(--muted)', '.card{padding:var(--s4)',
   '.btn.press-option{height:auto;min-height:48px'].forEach((t) =>
    assert.ok(tail.includes(t), 'CSS perapihan: ' + t));
  // pinch-zoom dibuka, input tetap >=16px
  assert.ok(!/maximum-scale|user-scalable=no/.test(index), 'pinch-zoom dibuka');
  assert.ok(tail.includes('input,select,textarea{font-size:16px'),
    'input 16px anti auto-zoom');
  // dedup beranda
  assert.ok(!ui.includes('Langkah berikutnya:'), 'Langkah berikutnya dihapus');
  assert.ok(!ui.includes('quick-actions'), 'tombol nav dobel di beranda dihapus');
  const beranda = ui.slice(ui.indexOf('function viewBeranda()'),
    ui.indexOf('function viewPengaturan()'));
  assert.ok(!beranda.includes('data-act="play"'), 'Main Laga hanya di header');
  assert.ok(!beranda.includes('pressCardHtml()'), 'konferensi tanpa kartu sendiri');
  assert.ok(!beranda.includes('feedbackSettingsHtml()'), 'suara/getaran pindah Pengaturan');
  assert.ok(ui.includes('function viewPengaturan()'), 'halaman Pengaturan ada');
  assert.ok(ui.includes("'pengaturan', 'settings', 'Pengaturan'"), 'menu Pengaturan');
  assert.ok(ui.includes('slot sponsor kosong'), 'teks slot sponsor persis');
  assert.ok(ui.includes('Konferensi pers menunggu — Hadiri'), 'Hadiri satu baris');
  assert.ok(ui.includes('Sisa kontrak ≤1 musim'), 'teks sisa kontrak persis');
  assert.ok(ui.includes('Perpanjang') && (ui.includes('1-5 musim') || ui.includes('contract-years')), 'negosiasi kontrak 1-5 musim');
  assert.ok(!ui.includes('Editor Data (CRUD)'), 'Editor Data tanpa CRUD');
  assert.ok(ui.includes('envChipsHtml'), 'cuaca jadi chip angka');
  assert.ok(ui.includes('Peluang ') && ui.includes('Cedera '), 'chip peluang/cedera');
  // susunan halaman
  assert.ok(ui.includes('Langkah ' + "' + draft.step +"), 'Langkah x dari 6');
  assert.ok(ui.includes('Kode dunia') && ui.includes('Opsi lanjutan'),
    'Kode dunia di Opsi lanjutan');
  assert.ok(!ui.includes('Seed dunia (opsional'), 'label seed lama hilang');
  assert.ok(ui.includes('mode-list'), 'mode 1 kolom');
  assert.ok(ui.includes('keuangan-tab') && ui.includes("'Ringkasan'") &&
    ui.includes("'Sponsor'") && ui.includes("'Riwayat'"), 'tab keuangan');
  assert.ok(ui.includes('Total Masuk') && ui.includes('Total Keluar') &&
    ui.includes('Selisih'), 'total masuk/keluar/selisih');
  assert.ok(ui.includes('jadwal-nav') && ui.includes('Berikutnya'),
    'jadwal pekan ini + sebelum/sesudah');
  assert.ok(ui.includes('filter-btn') && ui.includes('Muat lagi'),
    'Filter + Muat lagi scouting/pasar');
  assert.equal(MG.MARKET_PAGE_SIZE, 10, '10 hasil per muatan');
  assert.ok(ui.includes('staff-toggle'), 'detail staff saat tap');
  assert.ok(ui.includes('segmented-btn'), 'live segmented control');
  assert.ok(ui.includes('Belum main'), 'posisi sebelum laga pertama');
  assert.ok(ui.includes('moneyConfirm'), 'aksi uang wajib konfirmasi');
  assert.ok(ui.includes('<th>Pos</th><th>Klub</th><th>Main</th><th>GD</th><th>Poin</th>'),
    'klasemen Pos/Klub/Main/GD/Poin');
});


test('kontinental: semua babak diundi/dimainkan sampai juara (normal + fast sim, user tidak lolos)', () => {
  const assertAllChampions = (st, label) => {
    MG.CONTINENTAL_KEYS.forEach((k) => {
      const comp = st.continental.comps[k];
      assert.ok(comp.winner, label + ' ' + k + ' punya juara');
      assert.ok(comp.finished, label + ' ' + k + ' finished');
      const bracket = MG.continentalBracket(st, k);
      bracket.forEach((b) => {
        assert.equal(b.tbd, 0, label + ' ' + k + ' ' + b.stage + ' tidak ada TBD');
        assert.ok(b.ties.length > 0, label + ' ' + k + ' ' + b.stage + ' ada tie');
        b.ties.forEach((t) => assert.ok(t.winner,
          label + ' ' + k + ' ' + b.stage + ' tie ada pemenang'));
      });
    });
    // ACC langsung semifinal (bukan 16 besar/QF), final 2 leg.
    const accStages = MG.continentalBracket(st, 'acc').map((b) => b.stage);
    assert.deepEqual(accStages, ['Semifinal', 'Final']);
    const accFinal = st.continental.comps.acc.ties.find((t) => t.stage === 'Final');
    assert.ok(accFinal.leg1 && accFinal.leg2, 'final ACC 2 leg');
    // ACL Elite QF/SF/final 1 leg netral.
    ['Perempat Final', 'Semifinal', 'Final'].forEach((stage) => {
      st.continental.comps['acl-elite'].ties
        .filter((t) => t.stage === stage)
        .forEach((t) => assert.ok(t.leg1 && !t.leg2,
          'ACL Elite ' + stage + ' 1 leg'));
    });
    // Sudamericana playoff 2 leg.
    st.continental.comps.suda.ties.filter((t) => t.stage === 'Playoff')
      .forEach((t) => assert.ok(t.leg1 && t.leg2, 'playoff Sudamericana 2 leg'));
    console.log('  juara ' + label + ': ' + MG.CONTINENTAL_KEYS.map((k) =>
      k + '=' + MG.clubData(st.continental.comps[k].winner).name).join(' | '));
  };
  // Normal: user lolos ACL Elite, kompetisi lain + CWC tetap jalan.
  const s = career('persib', 29121);
  // Undian CWC sudah ada sejak awal musim (bukan statis akan diundi).
  assert.equal(s.continental.comps.cwc.ties
    .filter((t) => t.stage === 'Perempat Final').length, 4,
    'QF CWC terundi sejak awal musim');
  let guard = 0;
  while (!s.seasonOver && guard++ < 200) MG.playNextMatchday(s);
  assertAllChampions(s, 'normal Persib');
  // Moral: starter menit terbanyak tidak runtuh; cadangan tanpa menit turun.
  const squad = s.clubs[s.userClubId].squad;
  const starter = squad.slice().sort((a, b) => b.minutes - a.minutes)[0];
  const bench = squad.filter((pl) => (pl.minutes || 0) === 0)
    .sort((a, b) => a.morale - b.morale)[0];
  console.log('  moral starter ' + starter.name + ' menit ' + starter.minutes +
    ' moral ' + Math.round(starter.morale) +
    (bench ? ' | cadangan ' + bench.name + ' menit 0 moral ' +
      Math.round(bench.morale) : ''));
  assert.ok(starter.minutes > 1500, 'starter menit tinggi: ' + starter.minutes);
  assert.ok(starter.morale >= 55,
    'moral starter stabil/naik: ' + Math.round(starter.morale));
  if (bench) assert.ok(bench.morale < starter.morale,
    'cadangan tanpa menit moral lebih rendah');
  const reasons = MG.moraleReasons(s, starter);
  assert.ok(reasons.some((r) => r.label === 'Menit') &&
    reasons.some((r) => r.label === 'Peran') &&
    reasons.some((r) => r.label === 'Kontrak'), 'alasan moral lengkap');
  assert.ok(ui.includes('moraleReasons'), 'chip alasan moral di modal pemain');
  // Fast sim: user TIDAK lolos (Liga 4), semua tetap sampai juara.
  const f = career('idn-l4-ps-mojokerto-putra', 29122);
  assert.equal(f.continental.userComps.length, 0, 'user tidak lolos kontinental');
  guard = 0;
  while (!f.seasonOver && guard++ < 80) {
    const r = MG.fastSim(f, 4);
    if (r.stopped && !f.seasonOver) MG.playNextMatchday(f);
  }
  assertAllChampions(f, 'fast sim Liga 4');
});

test('dinamis bukan statis: seed beda hasil beda, ranking/target/sponsor bergerak', () => {
  const championsOf = (seed) => {
    const st = career('persib', seed);
    MG.finishContinentalBackground(st, MG.rng(st));
    const out = {};
    MG.CONTINENTAL_KEYS.forEach((k) => { out[k] = st.continental.comps[k].winner; });
    return out;
  };
  const c1 = championsOf(31001), c2 = championsOf(31002);
  const diffChamps = MG.CONTINENTAL_KEYS.filter((k) => c1[k] !== c2[k]);
  console.log('  juara beda antar seed: ' + diffChamps.length + '/10 (' +
    diffChamps.join(',') + ')');
  assert.ok(diffChamps.length >= 3, 'juara kontinental beda antar seed');
  // Klasemen negara lain beda antar seed setelah dunia latar jalan.
  const tableOf = (seed) => {
    const st = career('persib', seed);
    const rng = MG.rng(st);
    MG.advanceWorldComp(st, rng, 0.6);
    return MG.worldLeagueTable(st, 'en-premier').map((t) => t.id + ':' + t.pts).join(',');
  };
  assert.notEqual(tableOf(32001), tableOf(32002),
    'klasemen Inggris beda antar seed');
  // Target dewan berubah dari capaian musim lalu.
  const t = career('idn-l4-ps-mojokerto-putra', 33001);
  const base = MG.computeBoardTargets(t, null);
  const over = MG.computeBoardTargets(t,
    { position: 1, targetPos: 7, targetMet: true });
  const under = MG.computeBoardTargets(t,
    { position: 15, targetPos: 7, targetMet: false });
  console.log('  target liga: dasar ' + base.liga.pos +
    ' | juara musim lalu ' + over.liga.pos +
    ' | gagal musim lalu ' + under.liga.pos);
  assert.ok(over.liga.pos < base.liga.pos, 'capaian bagus menaikkan target');
  assert.ok(under.liga.pos > over.liga.pos, 'capaian buruk melonggarkan target');
  // Tawaran sponsor berubah dari reputasi.
  const offerValue = (confidence) => {
    const st = career('persib', 34001);
    st.confidence = confidence;
    MG.refreshCommercialOffers(st, { silent: true });
    const offers = MG.ensureCommercial(st).offers.main || [];
    return offers.reduce((a, o) => a + o.currentValue, 0);
  };
  const lowRep = offerValue(10), highRep = offerValue(98);
  console.log('  tawaran sponsor reputasi rendah ' + MG.fmtRp(lowRep) +
    ' vs tinggi ' + MG.fmtRp(highRep));
  assert.ok(highRep > lowRep, 'tawaran sponsor naik dengan reputasi');
});

test('minta dijual tidak auto-listed; setujui baru listed, tolak tidak', () => {
  const s = career('persib', 35001);
  const p = s.clubs[s.userClubId].squad[0];
  p.unhappy = true; p.transferRequest = true; p.listed = false;
  assert.equal(p.listed, false, 'minta dijual belum listed');
  const rej = MG.decideTransferRequest(s, p.id, false);
  assert.ok(rej.ok);
  assert.equal(p.listed, false, 'tolak: tidak listed');
  assert.equal(p.transferRequest, false, 'tolak: permintaan dicabut');
  assert.ok(p.transferRequestCooldownMd > s.matchdayIndex,
    'tolak: cooldown anti spam');
  p.transferRequest = true;
  const app = MG.decideTransferRequest(s, p.id, true);
  assert.ok(app.ok);
  assert.equal(p.listed, true, 'setujui: baru listed');
  assert.ok(ui.includes('transfer-request-decide'), 'button Setujui/Tolak di UI');
  const transferSrc = read('js/transfer.js');
  assert.ok(!/transferRequest = true;\s*\n\s*p\.listed = true/.test(transferSrc),
    'tidak ada auto-list di jalur minta dijual');
});


test('versi v47 / SW v3-44 / cache-bust 20261230-61', () => {
  assert.ok(read('index.html').includes('20261230-61'));
  assert.ok(!read('index.html').includes('20261229-40'));
  assert.ok(read('sw.js').includes('manajer-garuda-v3-58'));
  assert.equal(MG.DATA_VERSION, '20261230-61');
  assert.ok(read('.github/workflows/validate.yml').includes('tests/ci-run.js'));
});

console.log('\nV2.9.11: ' + passed + '/' + passed + ' tes lulus');
