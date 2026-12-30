'use strict';
// Tes V2.9.2: heatmap peta panas visual (tanpa angka kotak), kalibrasi
// pencetak gol per posisi (FW >> MF >> DF > GK~0, tanpa hattrick DF/GK),
// taktik tanpa drag-and-drop, dropdown pemain hanya yang cocok posisinya,
// posisi slot formasi bisa diubah (RW->SS, DMF->CMF) kecuali GK terkunci.
// Jalankan: node tests/v292.js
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
function career(seed) {
  return MG.newCareer({ manager: 'Bos', difficulty: 'normal',
    gameMode: 'normal', clubId: 'persija', seed: seed || 292 });
}

test('heatmap visual: gradasi SVG diburamkan, legenda, tanpa angka kotak', () => {
  const ui = read('js/ui.js');
  const css = read('css/style.css');
  assert.match(ui, /heatmap-pitch/);
  assert.match(ui, /feGaussianBlur/, 'blob panas diburamkan jadi gradasi halus');
  assert.match(ui, /heatmap-legend/);
  assert.match(ui, /Gawang lawan/);
  assert.ok(!ui.includes('heatcell'), 'kotak angka heatmap lama hilang');
  assert.ok(!/Intensitas '\s*\+/.test(ui), 'tidak ada label intensitas angka');
  assert.match(css, /\.heatmap-pitch\{/);
  assert.match(css, /\.heatmap-scale\{[^}]*linear-gradient/);
  const s = career();
  const heat = MG.teamHeatmap(
    { startLineup: { H: MG.pickXI(s.clubs[s.userClubId].squad, '4-3-3').xi
        .map((e) => ({ playerId: e.player.id, slot: e.slot })) },
      events: [{ side: 'H', type: 'goal' }] },
    'H', s.clubs[s.userClubId].squad);
  assert.ok(heat.grid.flat().some((v) => v > 50), 'data panas tetap dihasilkan');
  assert.ok(!/\/100/.test(heat.summary), 'ringkasan tanpa angka intensitas: ' + heat.summary);
});

test('bobot gol per posisi: FW >> MF >> DF > GK nyaris nol', () => {
  const p = { rating: 75, attributes: { finishing: 75 } };
  const w = (slot, source, already) => MG.scorerWeight(slot, p, source || 'open', already || 0);
  assert.ok(w('ST') > w('SS') && w('SS') > w('AMF') && w('AMF') > w('CMF'));
  assert.ok(w('CMF') > w('DMF') && w('DMF') > w('LB') && w('LB') > w('LCB'));
  assert.ok(w('ST') > w('LCB') * 15, 'ST jauh di atas bek tengah');
  assert.ok(w('GK') < w('LCB') / 100, 'GK nyaris nol');
  // Sepak pojok: bek naik (sundulan) tapi tetap di bawah penyerang.
  assert.ok(w('LCB', 'corner') > w('LCB') * 4);
  assert.ok(w('LCB', 'corner') < w('ST', 'corner'));
  // Gol berulang DF/GK makin mustahil (anti hattrick bek/kiper).
  assert.ok(w('LCB', 'open', 2) < w('LCB') * 0.02);
  assert.ok(w('GK', 'open', 1) < w('GK') * 0.2);
});

test('simulasi 1980 laga: distribusi gol realistis, hattrick hanya FW/MF', () => {
  const s = career();
  const ids = Object.keys(s.clubs).slice(0, 18);
  const goals = { GK: 0, DF: 0, MF: 0, FW: 0 };
  const hattricks = { GK: 0, DF: 0, MF: 0, FW: 0 };
  const scorerGoals = {};
  let total = 0, matches = 0;
  const rng = new MG.RNG(292292);
  const mk = (id) => {
    const squad = s.clubs[id].squad;
    const picked = MG.pickXI(squad, '4-3-3');
    return { club: MG.clubData(id), squad,
      tactics: { formation: '4-3-3', pressing: 'sedang', tempo: 'sedang',
        line: 'sedang', width: 'sedang', mentality: 'seimbang' },
      xi: picked.xi, bench: picked.bench, setPiece: null };
  };
  for (let round = 0; round < 220; round++) {
    for (let i = 0; i < ids.length; i += 2) {
      const home = mk(ids[i]), away = mk(ids[i + 1]);
      const slotById = {}, posById = {};
      [...home.xi, ...away.xi].forEach((e) => { slotById[e.player.id] = e.slot; });
      [...home.squad, ...away.squad].forEach((pl) => { posById[pl.id] = pl.pos; });
      const res = MG.simMatch(rng, home, away, {});
      matches++;
      const per = {};
      res.scorers.forEach((g) => {
        const grp = MG.positionGroup(slotById[g.playerId] || posById[g.playerId]);
        goals[grp]++; total++;
        per[g.playerId] = (per[g.playerId] || 0) + 1;
        scorerGoals[g.playerId] = (scorerGoals[g.playerId] || 0) + 1;
        if (!scorerGoals[g.playerId + ':grp']) scorerGoals[g.playerId + ':grp'] = grp;
      });
      Object.entries(per).forEach(([id, n]) => {
        if (n >= 3) hattricks[MG.positionGroup(slotById[id] || posById[id])]++;
      });
    }
  }
  const pct = (g) => goals[g] / total * 100;
  console.log('    distribusi ' + matches + ' laga, ' + total + ' gol: ' +
    ['FW', 'MF', 'DF', 'GK'].map((g) => g + ' ' + goals[g] + ' (' + pct(g).toFixed(1) + '%)').join(', ') +
    '; hattrick FW ' + hattricks.FW + ', MF ' + hattricks.MF +
    ', DF ' + hattricks.DF + ', GK ' + hattricks.GK);
  assert.ok(pct('FW') > 55 && pct('FW') < 75, 'FW dominan wajar: ' + pct('FW'));
  assert.ok(pct('MF') > 15 && pct('MF') < 35, 'MF menengah: ' + pct('MF'));
  assert.ok(pct('DF') > 3 && pct('DF') < 15, 'DF rendah: ' + pct('DF'));
  assert.ok(pct('GK') < 0.2, 'GK nyaris nol: ' + pct('GK'));
  assert.equal(hattricks.DF, 0, 'tidak ada hattrick bek');
  assert.equal(hattricks.GK, 0, 'tidak ada hattrick kiper');
  assert.ok(hattricks.FW > 10, 'hattrick penyerang tetap terjadi');
  const top = Object.entries(scorerGoals)
    .filter(([k]) => !k.endsWith(':grp'))
    .sort((a, b) => b[1] - a[1])[0];
  assert.equal(scorerGoals[top[0] + ':grp'], 'FW', 'top skor keseluruhan penyerang');
});

test('dropdown pemain hanya yang cocok posisinya', () => {
  const s = career(2921);
  const squad = s.clubs[s.userClubId].squad;
  ['GK', 'LB', 'LCB', 'DMF', 'CMF', 'AMF', 'LW', 'ST', 'RW', 'SS'].forEach((slot) => {
    const list = MG.playersForSlot(squad, slot);
    assert.ok(list.length > 0, 'ada pemain cocok untuk ' + slot);
    assert.ok(list.every((pl) => MG.playerFitsSlot(pl, slot)),
      'semua isi dropdown ' + slot + ' cocok');
    assert.ok(list.every((pl) => pl.injury <= 0 && pl.suspension <= 0));
  });
  const gk = squad.find((pl) => pl.pos === 'GK');
  const st = squad.find((pl) => MG.positionGroup(pl.pos) === 'FW');
  assert.equal(MG.playerFitsSlot(gk, 'ST'), false);
  assert.equal(MG.playerFitsSlot(st, 'GK'), false);
  const ui = read('js/ui.js');
  assert.match(ui, /MG\.playersForSlot\(squad, e\.slot\)/,
    'dropdown UI memakai daftar pemain cocok');
  assert.match(ui, /Darurat: tidak ada pemain/, 'opsi darurat terpisah jelas');
  assert.ok(!ui.includes('availablePlayers.map'), 'dropdown lama semua pemain hilang');
});

test('tidak ada drag-and-drop / tap-swap di kartu posisi', () => {
  const ui = read('js/ui.js');
  ['data-drag-slot', 'data-drag-bench', 'pitch-tap', 'bench-tap',
   'dragState', 'tapSelection', 'suppressClickUntil'].forEach((bad) => {
    assert.ok(!ui.includes(bad), bad + ' masih ada di ui.js');
  });
  assert.match(ui, /pitch-card-btn/, 'kartu pitch bisa diklik (V2.9.6)');
  assert.match(ui, /data-slot-pos/, 'dropdown posisi slot ada');
  assert.match(ui, /data-act="pitch-slot"/, 'panel slot klik card pitch ada (V2.9.6)');
});

test('posisi slot bisa diubah: RW->SS, DMF->CMF, GK terkunci, tersimpan', () => {
  const s = career(2922);
  const base = MG.FORMATIONS[s.tactics.formation];
  const rw = base.indexOf('RW'), dmf = base.indexOf('DMF'), gk = base.indexOf('GK');
  assert.ok(MG.setSlotPosition(s, rw, 'SS').ok);
  assert.ok(MG.setSlotPosition(s, dmf, 'CMF').ok);
  const slots = MG.formationSlotsForState(s);
  assert.equal(slots[rw], 'SS');
  assert.equal(slots[dmf], 'CMF');
  assert.equal(slots[gk], 'GK');
  assert.equal(MG.setSlotPosition(s, gk, 'ST').ok, false, 'GK terkunci');
  assert.equal(MG.setSlotPosition(s, rw, 'GK').ok, false);
  assert.equal(MG.setSlotPosition(s, rw, 'LB').ok, false, 'di luar area ditolak');
  // Chip pindah ke koordinat posisi baru (SS miring kanan dari RW).
  const xy = MG.positionCoord('SS', 'RW', MG.formationLayout(s.tactics.formation)[rw]);
  assert.ok(xy[0] > 50 && xy[1] < 40, 'koordinat SS kanan-atas: ' + xy);
  // XI mengikuti slot efektif dan penghuninya cocok.
  const picked = MG.currentLineup(s);
  assert.equal(picked.xi[rw].slot, 'SS');
  assert.ok(MG.playerFitsSlot(picked.xi[rw].player, 'SS'));
  // Bertahan lewat save/load + migrasi; save lama tanpa field aman.
  const loaded = MG.migrateSaveData(JSON.parse(JSON.stringify(s)));
  assert.equal(MG.formationSlotsForState(loaded)[rw], 'SS');
  const old = JSON.parse(JSON.stringify(s));
  delete old.tactics.slotPositions;
  const migrated = MG.migrateSaveData(old);
  assert.deepEqual(MG.formationSlotsForState(migrated), base,
    'save lama default posisi formasi bawaan');
});

test('pilih pemain dropdown: cocok diterima, tak cocok ditolak', () => {
  const s = career(2923);
  const squad = s.clubs[s.userClubId].squad;
  const slots = MG.formationSlotsForState(s);
  const stIdx = slots.indexOf('ST');
  const fitSt = MG.playersForSlot(squad, 'ST')[0];
  assert.ok(MG.setLineupPlayer(s, stIdx, fitSt.id).ok);
  assert.equal(MG.currentLineup(s).xi[stIdx].player.id, fitSt.id);
  const defender = squad.find((pl) => MG.positionGroup(pl.pos) === 'DF' &&
    pl.injury <= 0 && pl.suspension <= 0);
  const res = MG.setLineupPlayer(s, stIdx, defender.id);
  assert.equal(res.ok, false, 'bek tidak bisa dipilih jadi ST');
  assert.match(res.msg, /tidak bermain di posisi/);
  const keeper = squad.find((pl) => pl.pos === 'GK');
  assert.equal(MG.setLineupPlayer(s, stIdx, keeper.id).ok, false);
});

test('nol form angka + versi rilis v31 / SW v3-31 / cache-bust 20261230-62', () => {
  const jsFiles = fs.readdirSync(path.join(root, 'js')).filter((f) => f.endsWith('.js'));
  jsFiles.forEach((f) => {
    if (f !== 'ui.js') assert.ok(!/type\s*=\s*["']number["']/.test(read('js/' + f)), f + ' punya input number');
  });
  assert.equal((read('js/ui.js').match(/type="number"/g) || []).length, 1,
    'input angka hanya template Editor V3.11');
  const index = read('index.html');
  assert.ok((index.match(/20261230-62/g) || []).length >= 20);
  assert.match(read('sw.js'), /manajer-garuda-v3-59/);
  assert.match(read('.github/workflows/validate.yml'), /tests\/ci-run\.js/);
});

console.log('\nv292: ' + passed + ' tes lulus');
