'use strict';
// Tes V2.5.4 (Fase F): media & lingkungan.
// Konferensi pers pra/pasca-laga (efek moral/media/dewan/motivasi lawan,
// skip, risiko kritik wasit), cuaca deterministik per iklim/musim, kondisi
// lapangan + perawatan, travel fatigue + persiapan perjalanan, integrasi
// mesin pertandingan & keuangan, simulasi semusim tidak banjir konferensi,
// migrasi save lama, guard file.
// Jalankan: node tests/v254.js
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
require('../js/data-southamerica.js');
require('../js/data-liga4.js');
require('../js/generate.js');
require('../js/engine.js');
require('../js/state.js');
require('../js/live.js');
require('../js/manager.js');
require('../js/crud.js');
require('../js/world.js');
require('../js/commercial.js');
require('../js/academy.js');
require('../js/transfer.js');
require('../js/national.js');
require('../js/media.js');
require('../js/storage.js');

const MG = globalThis.MG;
const root = path.join(__dirname, '..');
let passed = 0;
function test(name, fn) { fn(); passed++; console.log('ok -', name); }
function career(seed, opts) {
  return MG.newCareer(Object.assign({ manager: 'Bos', difficulty: 'normal',
    gameMode: 'normal', clubId: 'persija', seed: seed || 254 }, opts || {}));
}
function answerAll(state, optionId) {
  const press = state.media.pending;
  assert.ok(press, 'ada konferensi pers menunggu');
  let last = null;
  press.questions.forEach((q, i) => {
    if (!state.media.pending) return;
    const opt = q.options.find((o) => o.id === optionId) || q.options[0];
    last = MG.answerPress(state, i, opt.id);
    assert.ok(last.ok, last.msg);
  });
  return last;
}
function forceDerbyPress(state) {
  const idx = state.fixtures.findIndex((md) => md.matches.some((m) =>
    (m.homeId === 'persija' && m.awayId === 'persib') ||
    (m.homeId === 'persib' && m.awayId === 'persija')));
  assert.ok(idx >= 0, 'fixture derby Persija-Persib ada');
  state.matchdayIndex = idx;
  state.media.pending = null;
  state.media.lastPreMd = -99;
  state.media.counts.pre = 0;
  const press = MG.maybeCreatePrePress(state);
  assert.ok(press && press.timing === 'pre', 'konferensi pra-laga derby dibuat');
  return press;
}

test('konferensi pra-laga derby: jawaban berpengaruh ke moral, media, dewan', () => {
  const s = career(2541);
  const press = forceDerbyPress(s);
  assert.ok(press.questions.length >= 2 && press.questions.length <= 3, '2-3 pertanyaan');
  assert.ok(s.news.some((n) => n.cat === 'media'), 'berita kategori Media');
  s.clubs[s.userClubId].squad.forEach((p) => { p.morale = 60; });
  const relationBefore = s.media.relation;
  const confidenceBefore = s.confidence;
  const done = answerAll(s, 'tenang');
  assert.ok(done.finished && !s.media.pending, 'konferensi selesai, pending bersih');
  const avgMorale = s.clubs[s.userClubId].squad.reduce((a, p) => a + p.morale, 0) /
    s.clubs[s.userClubId].squad.length;
  assert.ok(avgMorale > 60, 'moral skuad naik: ' + avgMorale.toFixed(1));
  assert.ok(s.media.relation > relationBefore, 'hubungan media naik');
  assert.ok(s.confidence > confidenceBefore, 'kepercayaan dewan naik');
  assert.equal(s.media.history.length, 1, 'riwayat konferensi tercatat');
});

test('psywar memacu lawan, skip menurunkan hubungan media', () => {
  const s = career(2542);
  forceDerbyPress(s);
  const q0 = s.media.pending.questions[0];
  const prov = q0.options.find((o) => o.id === 'provokatif');
  assert.ok(prov, 'opsi provokatif tersedia');
  const r = MG.answerPress(s, 0, 'provokatif');
  assert.ok(r.ok && s.media.oppMotivation, 'motivasi lawan tercatat');
  assert.equal(s.media.oppMotivation.clubId, 'persib');
  assert.ok(s.media.oppMotivation.bonus >= 1.2, 'bonus serangan lawan terpacu');
  const relationBefore = s.media.relation;
  const skipped = MG.skipPress(s);
  assert.ok(skipped.ok && !s.media.pending, 'sisa konferensi bisa dilewati');
  assert.ok(s.media.relation < relationBefore, 'skip menurunkan hubungan media');
  // Skip penuh tanpa menjawab: -3.
  const s2 = career(2543);
  forceDerbyPress(s2);
  const rel2 = s2.media.relation;
  MG.skipPress(s2);
  assert.equal(s2.media.relation, rel2 - 3, 'skip penuh media -3');
});

test('konferensi pasca-laga kontroversi: kritik wasit ada risikonya', () => {
  const s = career(2544);
  s.media.pending = null; s.media.lastPostMd = -99; s.media.counts.post = 0;
  const match = { homeId: 'persija', awayId: 'persib' };
  const res = { homeGoals: 1, awayGoals: 1,
    cards: [{ red: true, clubId: 'persija', playerId: 'x', name: 'X' }],
    scorers: [{ clubId: 'persib', playerId: 'y', source: 'penalty' }] };
  const press = MG.maybeCreatePostPress(s, match, res, 'Super League');
  assert.ok(press && press.timing === 'post', 'konferensi pasca-laga kontroversi dibuat');
  const kritikQ = press.questions.findIndex((q) =>
    q.options.some((o) => o.id === 'kritik'));
  assert.ok(kritikQ >= 0, 'pertanyaan wasit dengan opsi kritik ada');
  const confidenceBefore = s.confidence;
  const balanceBefore = s.balance;
  const r = MG.answerPress(s, kritikQ, 'kritik');
  assert.ok(r.ok, r.msg);
  assert.ok(s.confidence < confidenceBefore, 'dewan tidak senang kritik wasit');
  assert.ok(/denda|lolos tanpa sanksi/.test(r.notes.join(' ')),
    'risiko denda/sanksi dijelaskan transparan: ' + r.notes.join('; '));
  if (/denda/.test(r.notes.join(' '))) {
    assert.ok(s.balance < balanceBefore, 'denda benar-benar memotong saldo');
    assert.ok(s.financeLog.some((f) => /Denda federasi/.test(f.label)), 'denda di log keuangan');
  }
  // Laga biasa tanpa drama tidak memicu konferensi.
  const s2 = career(2545);
  s2.media.pending = null; s2.media.lastPostMd = -99;
  const none = MG.maybeCreatePostPress(s2,
    { homeId: 'persija', awayId: 'persik' },
    { homeGoals: 1, awayGoals: 0, cards: [], scorers: [] }, 'Super League');
  assert.equal(none, null, 'laga biasa tidak banjir konferensi');
});

test('cuaca deterministik per iklim & musim', () => {
  const s = career(2546);
  const jakarta = MG.clubData('persija');
  const a = MG.weatherFor(s, jakarta, '2026-11-14', 'md10');
  const b = MG.weatherFor(s, jakarta, '2026-11-14', 'md10');
  assert.deepEqual(a, b, 'input sama = cuaca sama (pratinjau jujur)');
  function share(club, date, types, n) {
    let hit = 0;
    for (let i = 0; i < n; i++) {
      if (types.includes(MG.weatherFor(s, club, date, 'k' + i).type)) hit++;
    }
    return hit / n;
  }
  const rainWet = share(jakarta, '2026-12-05', ['hujan', 'hujan-deras'], 200);
  const rainDry = share(jakarta, '2026-08-08', ['hujan', 'hujan-deras'], 200);
  assert.ok(rainWet > rainDry + 0.1,
    'musim hujan tropis lebih basah: ' + rainWet.toFixed(2) + ' vs ' + rainDry.toFixed(2));
  const arsenal = MG.allClubData()['en-arsenal'] ||
    Object.values(MG.allClubData()).find((c) => /Arsenal/.test(c.name));
  assert.ok(arsenal, 'klub Eropa ada di katalog');
  const coldJan = share(arsenal, '2027-01-16', ['dingin'], 200);
  const coldAug = share(arsenal, '2026-08-15', ['dingin'], 200);
  assert.ok(coldJan > 0.2 && coldAug === 0,
    'Eropa dingin di Januari, tidak di Agustus: ' + coldJan.toFixed(2));
  const saudi = Object.values(MG.allClubData()).find((c) => c.country === 'SA');
  if (saudi) {
    const hot = share(saudi, '2026-09-12', ['panas'], 200);
    assert.ok(hot > 0.4, 'Arab Saudi dominan panas: ' + hot.toFixed(2));
  }
});

test('efek lingkungan ke mesin: hujan menekan peluang, panas menguras stamina', () => {
  const s = career(2547);
  const home = MG.clubData('persija'), away = MG.clubData('persib');
  function side(clubId) {
    const squad = s.clubs[clubId].squad;
    const picked = MG.pickXI(squad, '4-3-3');
    return { club: MG.clubData(clubId), squad, tactics: s.tactics,
      xi: picked.xi, bench: picked.bench, bonusAtt: 0, bonusDef: 0, injuryRisk: 1 };
  }
  function envOf(type, quality) {
    const w = Object.assign({ type, label: MG.WEATHER_TYPES[type].label, temp: 28,
      city: 'Jakarta', desc: MG.WEATHER_TYPES[type].desc }, MG.WEATHER_TYPES[type]);
    return { weather: w, pitch: { quality, label: MG.pitchLabel(quality),
      effect: '', injuryMult: 1 }, attendanceMult: w.attendanceMult, lines: [] };
  }
  const dry = MG.simMatch(new MG.RNG(99), side('persija'), side('persib'),
    { detail: true, env: envOf('cerah', 70) });
  const storm = MG.simMatch(new MG.RNG(99), side('persija'), side('persib'),
    { detail: true, env: envOf('hujan-deras', 70) });
  assert.ok(storm.lambdaH < dry.lambdaH * 0.92 && storm.lambdaA < dry.lambdaA * 0.92,
    'hujan deras menekan xG kedua tim: ' + storm.lambdaH.toFixed(2) + ' vs ' + dry.lambdaH.toFixed(2));
  assert.equal(storm.env.weather.type, 'hujan-deras', 'lingkungan tercatat di hasil');
  assert.ok(/hujan deras/.test(storm.explanation), 'laporan menyebut faktor cuaca');
  const hot = MG.simMatch(new MG.RNG(99), side('persija'), side('persib'),
    { detail: true, env: envOf('panas', 70) });
  assert.ok(hot.staminaCost.H > dry.staminaCost.H, 'panas menambah biaya stamina');
  // Lapangan buruk: tim teknik dihukum, tim fisik diuntungkan.
  assert.ok(MG.pitchChanceMult(35, 8) < 0.95, 'pitch buruk menghukum tim teknik');
  assert.ok(MG.pitchChanceMult(35, -8) > 1.03, 'pitch buruk menguntungkan tim fisik');
  assert.ok(MG.pitchChanceMult(92, 8) > 1.01, 'pitch mulus membantu tim teknik');
  assert.equal(MG.pitchChanceMult(70, 8), 1, 'pitch baik netral');
});

test('kondisi lapangan: fasilitas, keausan, perawatan berbayar', () => {
  const s = career(2548);
  const club = MG.clubData('persija');
  s.facilities.stadium = 1;
  const low = MG.pitchFor(s, club, null).quality;
  s.facilities.stadium = 5;
  const high = MG.pitchFor(s, club, null).quality;
  assert.ok(high > low + 25, 'fasilitas stadion menaikkan kualitas pitch: ' + low + ' -> ' + high);
  s.media.pitchWear.persija = 20;
  const worn = MG.pitchFor(s, club, null).quality;
  assert.ok(worn <= high - 18, 'keausan jadwal menurunkan pitch');
  const balanceBefore = s.balance;
  const maintained = MG.maintainPitch(s);
  assert.ok(maintained.ok && s.balance < balanceBefore, 'perawatan berbayar nyata');
  assert.ok(MG.pitchFor(s, club, null).quality > worn, 'pitch membaik setelah dirawat');
  assert.equal(MG.maintainPitch(s).ok, false, 'perawatan maks sekali per pekan');
  // Keausan setelah laga hujan lebih besar dari laga cerah.
  const s2 = career(2549);
  MG.afterMatchEnvironment(s2, { homeId: 'persija' }, { weather: { type: 'cerah' } });
  const wearDry = s2.media.pitchWear.persija;
  MG.afterMatchEnvironment(s2, { homeId: 'persija' }, { weather: { type: 'hujan-deras' } });
  assert.ok(s2.media.pitchWear.persija - wearDry > wearDry,
    'hujan deras mengauskan lapangan lebih cepat');
});

test('travel fatigue: jauh lebih lelah, persiapan perjalanan berpengaruh', () => {
  const s = career(2550);
  const persija = MG.clubData('persija');
  const persib = MG.clubData('persib');
  const psbs = MG.clubData('psbs'); // Biak, Papua
  assert.ok(psbs, 'PSBS Biak ada');
  const near = MG.travelFor(s, persija, persib, true, 'normal');
  const far = MG.travelFor(s, persija, psbs, true, 'normal');
  assert.ok(far.km > near.km + 1500, 'Jakarta-Biak jauh: ' + far.km + ' km');
  assert.ok(far.fatigue > near.fatigue && far.fatiguePct >= 3.5,
    'tandang jauh mengurangi peluang: −' + far.fatiguePct + '%');
  assert.ok(far.fitnessCost > 0, 'fitness ekstra terbuang');
  const early = MG.travelFor(s, persija, psbs, true, 'awal');
  const cheap = MG.travelFor(s, persija, psbs, true, 'hemat');
  assert.ok(early.fatigue < far.fatigue && early.costMult > 1,
    'berangkat awal: lelah turun, biaya naik');
  assert.ok(cheap.fatigue > far.fatigue && cheap.costMult < 1,
    'hemat: biaya turun, lelah naik');
  const set = MG.setTravelPlan(s, 'key-uji', 'awal');
  assert.ok(set.ok && s.media.travelPlan.choice === 'awal', 'rencana perjalanan tersimpan');
  // Pratinjau lingkungan laga berikutnya konsisten & transparan.
  const env = MG.nextMatchEnvironment(s);
  assert.ok(env && env.lines.length >= 3, 'pratinjau lingkungan ada');
  assert.ok(env.lines.some((l) => /Cuaca/.test(l)) &&
    env.lines.some((l) => /Lapangan/.test(l)), 'cuaca & lapangan dijelaskan');
});

test('cuaca buruk menurunkan attendance & pendapatan tiket kandang', () => {
  function financeWith(type) {
    const s = career(2551);
    const match = { homeId: 'persija', awayId: 'persib' };
    const w = MG.WEATHER_TYPES[type];
    const res = { type: 'liga', env: { weather: { label: w.label },
      attendanceMult: w.attendanceMult } };
    return MG.matchdayFinance(s, new MG.RNG(7), match, res);
  }
  const dry = financeWith('cerah');
  const storm = financeWith('hujan-deras');
  assert.ok(storm.attendance < dry.attendance * 0.9,
    'hujan deras menurunkan penonton: ' + storm.attendance + ' vs ' + dry.attendance);
  assert.ok(storm.ticketIncome < dry.ticketIncome, 'pendapatan tiket ikut turun');
  assert.equal(storm.weatherLabel, 'Hujan Deras', 'label cuaca tercatat di keuangan laga');
});

test('simulasi semusim: konferensi tidak banjir, ekonomi & lingkungan jalan', () => {
  const s = career(2552);
  let answered = 0;
  while (!s.seasonOver && s.matchdayIndex < s.fixtures.length) {
    if (s.media.pending) { answerAll(s, 'tenang'); answered++; }
    MG.playNextMatchday(s);
  }
  assert.ok(s.seasonOver, 'musim selesai');
  assert.ok(s.media.counts.pre <= 8 && s.media.counts.post <= 6,
    'konferensi dibatasi: pre ' + s.media.counts.pre + ', post ' + s.media.counts.post);
  assert.ok(answered >= 3, 'konferensi benar-benar terjadi semusim: ' + answered);
  assert.ok(s.balance > 0, 'saldo akhir positif: ' + MG.fmtRp(s.balance));
  const userResults = s.results.filter((r) =>
    r.homeId === s.userClubId || r.awayId === s.userClubId);
  assert.ok(userResults.length >= 30, 'hasil laga user tercatat');
  assert.ok(userResults.every((r) => r.env && r.env.weather && r.env.pitch),
    'semua laga user punya data lingkungan');
  const weatherTypes = new Set(userResults.map((r) => r.env.weather.type));
  assert.ok(weatherTypes.size >= 3, 'cuaca bervariasi semusim: ' + [...weatherTypes].join(','));
  assert.ok(s.news.some((n) => n.cat === 'media'), 'berita Media terbit');
  assert.ok(Number.isFinite(s.media.relation), 'hubungan media valid');
});

test('migrasi save lama: media dibuat, kompaksi save tetap jalan', () => {
  const s = career(2553);
  delete s.media;
  const m = MG.ensureMedia(s);
  assert.equal(m.relation, 55, 'hubungan media awal netral-baik');
  assert.equal(m.pending, null);
  assert.ok(MG.pitchFor(s, MG.clubData('persija'), null).quality > 0,
    'kondisi pitch awal tersedia untuk save lama');
  const compact = MG.compactStateForSave(s);
  const expanded = MG.expandStateFromSave(JSON.parse(JSON.stringify(compact)));
  assert.ok(expanded.media && expanded.media.relation === 55,
    'state media selamat dari kompaksi/ekspansi save');
  assert.equal(expanded.clubs.persija.squad.length, s.clubs.persija.squad.length,
    'skuad utuh setelah migrasi');
});

test('guard file fase F: script, cache-bust 23, SW v3-20, UI media/lingkungan', () => {
  const index = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const sw = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
  const ui = fs.readFileSync(path.join(root, 'js/ui.js'), 'utf8');
  const validate = fs.readFileSync(path.join(root, '.github/workflows/validate.yml'), 'utf8');
  assert.match(index, /js\/media\.js\?v=20261230-59/, 'media.js dimuat cache-bust 23');
  assert.match(sw, /manajer-garuda-v3-56/, 'SW v3-20');
  assert.match(sw, /js\/media\.js/, 'media.js di precache SW');
  assert.match(ui, /function pressModal/, 'modal konferensi pers ada');
  assert.match(ui, /function envCardHtml/, 'kartu kondisi laga ada');
  assert.match(ui, /press-open/, 'strip perhatian konferensi pers');
  assert.match(ui, /travel-plan/, 'pilihan persiapan perjalanan');
  assert.match(ui, /pitch-maintain/, 'rawat lapangan di Fasilitas');
  assert.match(validate, /tests\/ci-run\.js/, 'validate menjalankan v254');
  assert.ok(!/font-size:\s*[0-9]px/.test(
    fs.readFileSync(path.join(root, 'css/style.css'), 'utf8')), 'tidak ada font <10px (aturan V2.6.3)');
});

console.log('\nv254: ' + passed + '/' + passed + ' lulus');
