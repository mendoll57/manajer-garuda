'use strict';
// Tes V3.2 atribut berwarna, regulasi skuad, hadiah, chart, layout list.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');
let passed = 0;
function test(name, fn) { fn(); passed++; console.log('ok -', name); }
['utils','i18n','data-clubs','data-expansion','data-indonesia-tiers',
 'data-real','icons','data-world','data-lower','data-southamerica',
 'data-liga4','data-fifa','data-league-rules','generate','engine','state',
 'live','manager','crud','world','commercial','academy','transfer',
 'national','media','continental','storage','feedback'
].forEach((m) => require('../js/' + m + '.js'));
const MG = globalThis.MG;
const ui = read('js/ui.js'); const css = read('css/style.css');

test('versi v49 / SW v3-46 / cache-bust 20261230-50', () => {
  assert.ok(read('index.html').includes('js/ui.js?v=20261230-50'));
  assert.ok(read('sw.js').includes('manajer-garuda-v3-47'));
  assert.ok(read('js/generate.js').includes("DATA_VERSION = '20261230-50'"));
  assert.ok(ui.includes('Versi 3.2.1'));
});

test('regulasi skuad 37 liga + Indonesia/Inggris sesuai riset', () => {
  assert.equal(Object.keys(MG.SQUAD_RULES).length, 37);
  const id = MG.SQUAD_RULES['id-super'];
  assert.equal(id.maxForeign, 11); assert.equal(id.maxForeignMatchday, 9);
  assert.equal(id.maxForeignXI, 7);
  const en = MG.SQUAD_RULES['en-premier'];
  assert.equal(en.maxSquad, 25); assert.equal(en.maxNonHomegrown, 17);
  assert.equal(en.u21Exempt, true);
  Object.values(MG.SQUAD_RULES).forEach((r) => {
    assert.ok(r.maxSquad > 0 && r.source && r.note);
  });
  const s = MG.newCareer({ manager:'Bos Reg', clubId:'persib', seed:32001 });
  const st = MG.squadRuleStatus(s, 'persib');
  assert.ok(st.counts.total > 0 && st.rule.maxForeign === 11);
  const foreign = { id:'x1', name:'Asing Uji', pos:'FW', age:25,
    rating:80, nat:'BR', nationality:'Brasil', contract:2, wage:1e8, value:1e10 };
  // Penuhi kuota asing lalu registrasi berikutnya harus ditolak.
  const squad = s.clubs.persib.squad;
  let guard = 0;
  while (MG.squadRuleStatus(s,'persib').counts.foreign < 11 && guard++ < 20)
    squad.push({ ...foreign, id:'fx'+guard, name:'Asing '+guard });
  const can = MG.canRegisterPlayer(s, 'persib', foreign);
  assert.equal(can.ok, false, can.msg);
  assert.ok(/asing|kuota|registrasi/i.test(can.msg), can.msg);
});

test('kontrak 1-5 musim: counter lalu deal, tolak jauh', () => {
  const s = MG.newCareer({ manager:'Bos Kontrak', clubId:'persib', seed:32002 });
  const p = s.clubs.persib.squad.find((x) => x.age < 30);
  const demand = MG.contractExtensionDemand(s, p, 3);
  const low = MG.negotiateContractExtension(s, p.id,
    { years:3, wageOffer:Math.round(p.wage*0.5), round:1 });
  assert.ok(['counter','rejected'].includes(low.status), low.msg);
  const before = p.contract;
  const deal = MG.negotiateContractExtension(s, p.id,
    { years:5, wageOffer:demand.wage*2, round:2 });
  assert.equal(deal.status, 'accepted', deal.msg);
  assert.ok(p.contract >= 5 && p.contract !== before || p.contract >= 5);
  assert.ok(ui.includes('1-5 musim') || ui.includes('1–5 musim'));
});

test('reset XI basis berbeda + latihan +/- + history chart', () => {
  const s = MG.newCareer({ manager:'Bos XI', clubId:'persib', seed:32003 });
  s.clubs.persib.squad.forEach((pl,i)=>{pl.minutes=(i*137)%900;pl.morale=35+(i*11)%65;pl.fitness=45+(i*13)%55;});
  const xis = {};
  ['rating','minutes','morale','stamina','youth','mixed'].forEach((b) => {
    const r = MG.resetSchemeXI(s, 'A', b);
    assert.equal(r.ok, true, b + ' ' + r.msg);
    assert.equal(r.xi.length, 11, b);
    xis[b] = r.xi.map((x) => (x.player && x.player.id) || x.id || x).join(',');
  });
  assert.ok(new Set(Object.values(xis)).size >= 3,
    'basis menghasilkan XI berbeda');
  const p = s.clubs.persib.squad[5];
  const prev = MG.trainingEffectPreview(p, 'finishing', 'sedang');
  assert.ok(prev.plus.length && prev.minus.length);
  assert.ok(Array.isArray(p.history) && p.history.length >= 1);
  MG.recordPlayerHistory(s, p, 'uji');
  assert.ok(p.history[p.history.length-1].value === p.value);
});

test('not-for-sale inti + sponsor divisi atas bukan promosi', () => {
  const s = MG.newCareer({ manager:'Bos NFS', clubId:'persib', seed:32004 });
  MG.ensureNotForSale(s, 'persib');
  const core = s.clubs.persib.squad.filter((p) => p.notForSale);
  assert.ok(core.length >= 1 && core[0].notForSaleReason);
  assert.equal(MG.sanitizeCommercialTarget(s,
    'Promosi / finis zona promosi') !== 'Promosi / finis zona promosi', true);
});

test('hadiah idempoten + penghargaan individu lengkap', () => {
  const s = MG.newCareer({ manager:'Bos Hadiah', clubId:'persib', seed:32005 });
  const before = s.balance;
  assert.ok(MG.payPrizeOnce(s, 'uji-partisipasi', 'Hadiah partisipasi', 1e9) > 0);
  assert.equal(MG.payPrizeOnce(s, 'uji-partisipasi', 'Hadiah partisipasi', 1e9), 0);
  assert.equal(s.balance, before + 1e9);
  const state = read('js/state.js');
  ['top_assist','golden_glove','prizeBreakdown'].forEach((k) =>
    assert.ok(state.includes(k), k));
  const cont = read('js/continental.js');
  assert.ok(/finalis|runner/i.test(cont) && cont.includes('payPrize'));
});

test('UI: warna atribut, chart, tanpa bandingkan, list ringkas', () => {
  assert.ok(css.includes('.attr-high') && css.includes('.attr-mid') &&
    css.includes('.attr-low'));
  assert.ok(ui.includes('attrNum') || ui.includes('attrClass'));
  assert.ok(!ui.includes('Bandingkan dengan rekan'));
  assert.ok(!ui.includes('compareModal'));
  assert.ok(/chart|grafik/i.test(ui) && ui.includes('<svg'));
  assert.ok(ui.includes('Tidak Dijual'));
  assert.ok(ui.includes('BosNormal') === false || ui.includes('displayName'));
  assert.ok(css.includes('word-break:normal') || css.includes('word-break: normal'));
});

console.log('v32: ' + passed + '/' + passed + ' lulus');
