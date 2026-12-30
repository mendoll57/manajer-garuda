'use strict';
// Tes V2.9.12.1: Skuat tanpa card + nomor punggung editable unik +
// gap terjemahan produksi. Jalankan: node tests/v29121.js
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

test('versi v47 / SW v3-44 / cache-bust 20261230-58', () => {
  const index = read('index.html');
  assert.ok(index.includes('js/ui.js?v=20261230-58'));
  assert.ok(!index.includes('20261229-44'));
  assert.ok(read('sw.js').includes('manajer-garuda-v3-55'));
  assert.ok(read('js/generate.js').includes("MG.DATA_VERSION = '20261230-58'"));
});

test('Skuat baris polos tanpa card, grup gradasi dan detail tetap', () => {
  const ui = read('js/ui.js');
  const view = ui.slice(ui.indexOf('function viewSkuat()'),
    ui.indexOf('function playerModal(p)'));
  assert.ok(!view.includes('card skuat-card'), 'tanpa card pembungkus skuat');
  assert.ok(!view.includes('player-facts'), 'tanpa kontainer statistik di baris');
  assert.ok(view.includes('skuat-group-head'), 'header grup tetap');
  assert.ok(view.includes('bp-group-head'), 'header grup blueprint solid tetap');
  assert.ok(view.includes('skuat-attrs'), 'atribut ringkas satu baris');
  assert.ok(view.includes('ratingBadge(p.rating)'), 'rating tampil');
  assert.ok(view.includes('data-act="player"'), 'detail/modal tetap bisa dibuka');
  assert.ok(view.includes('data-act="squad-number"'), 'nomor bisa diedit');
  const css = read('css/style.css');
  assert.ok(css.includes('.skuat-row{') && css.includes('background:transparent'));
  assert.ok(css.includes('border-bottom:1px solid var(--line)'));
});

test('nomor punggung unik, edit validasi bentrok dan tersimpan di save', () => {
  const s = MG.newCareer({ manager: 'Bos', clubId: 'persib', seed: 29121 });
  const squad = MG.ensureSquadNumbers(s);
  const nums = squad.map((p) => p.number);
  assert.equal(new Set(nums).size, squad.length, 'semua nomor unik');
  assert.ok(nums.every((n) => Number.isInteger(n) && n >= 1 && n <= 99));
  const a = squad[0], b = squad[1];
  const clash = MG.setSquadNumber(s, a.id, b.number);
  assert.equal(clash.ok, false, 'bentrok ditolak');
  assert.ok(clash.msg.includes(b.name), 'pesan menyebut pemilik nomor');
  assert.equal(MG.setSquadNumber(s, a.id, 0).ok, false);
  assert.equal(MG.setSquadNumber(s, a.id, 100).ok, false);
  const free = Array.from({ length: 99 }, (_, i) => i + 1)
    .find((n) => !nums.includes(n));
  const ok = MG.setSquadNumber(s, a.id, free);
  assert.equal(ok.ok, true);
  const roundTrip = JSON.parse(JSON.stringify(s));
  assert.equal(roundTrip.clubs[s.userClubId].squad
    .find((p) => p.id === a.id).number, free, 'nomor ikut tersimpan');
  // Duplikat/kosong save lama dinormalisasi saat migrasi.
  const old = JSON.parse(JSON.stringify(s));
  old.clubs[old.userClubId].squad[0].number = 7;
  old.clubs[old.userClubId].squad[1].number = 7;
  old.clubs[old.userClubId].squad[2].number = null;
  delete old.uxV29121;
  const migrated = MG.migrateSaveData(old);
  const mNums = migrated.clubs[migrated.userClubId].squad.map((p) => p.number);
  assert.equal(new Set(mNums).size, mNums.length, 'migrasi nomor unik');
  assert.equal(migrated.uxV29121, true);
});

test('gap terjemahan produksi tertutup', () => {
  MG.setLanguage('en');
  const cases = [
    ['Simulasi manajer klub Indonesia, ASEAN, Asia, Eropa &amp; Amerika Selatan.',
      'Football club manager simulation'],
    ['mis. Bos Sarah', 'e.g. Boss Sarah'],
    ['Cerah', 'Clear'],
    ['1 pemain cedera/skorsing', '1 player injured/suspended'],
    ['Kondisi Laga', 'Match Conditions'],
    ['Kondisi laga berikutnya', 'Next match conditions'],
    ['Tutorial 1 menit', '1-Minute Tutorial'],
    ['Bahasa Inggris opsional (V2.9.12)', 'Optional English language (V2.9.12)'],
    ['Ekspor save JSON', 'Export save JSON'],
    ['Cedera 2 pkn', 'Injured 2 wks'],
    ['Kondisi: Prima (bugar 90%, moral 70, form 65)',
      'Condition: Prime (fitness 90%, morale 70, form 65)'],
    ['Binaan akademi', 'Academy graduate'],
    ['Kontrak 1 musim', 'Contract 1 season'],
    ['Sisa kontrak ≤1 musim', 'Contract remaining ≤1 season'],
    ['2 musim', '2 seasons']
  ];
  cases.forEach(([id, en]) => {
    const out = MG.translateText(id);
    assert.ok(out.includes(en), id + ' -> ' + out);
    assert.ok(!out.includes('1 seasons'), out);
    assert.ok(!out.includes('1 players'), out);
  });
  const html = MG.translateHtml(
    '<input placeholder="mis. Bos Sarah">' +
    '<button aria-label="Tutorial 1 menit" ' +
    'title="Kondisi: Prima (bugar 90%, moral 70, form 65)">' +
    '<span alt="Binaan akademi">Cerah</span></button>');
  assert.ok(html.includes('placeholder="e.g. Boss Sarah"'), html);
  assert.ok(html.includes('aria-label="1-Minute Tutorial"'), html);
  assert.ok(html.includes('title="Condition: Prime (fitness 90%'), html);
  assert.ok(html.includes('alt="Academy graduate"'), html);
  assert.ok(html.includes('>Clear<'), html);
  MG.setLanguage('id');
  assert.equal(MG.translateText('Cerah'), 'Cerah', 'mode ID utuh');
});

console.log('v29121: ' + passed + '/' + passed + ' lulus');
