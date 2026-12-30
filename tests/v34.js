'use strict';
// Tes V3.4 blueprint fase 4: Taktik & Kompetisi + gap V3.3.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
let passed=0;function test(n,fn){fn();passed++;console.log('ok -',n);}
const ui=read('js/ui.js'),css=read('css/style.css');
test('versi v54 SW v3-51 cache 20261230-61',()=>{
  assert.ok((read('index.html').match(/20261230-61/g)||[]).length>=20);
  assert.match(read('sw.js'),/manajer-garuda-v3-58/);
  assert.match(read('js/generate.js'),/DATA_VERSION = '20261230-61'/);
  assert.match(ui,/Versi 3\.12/);
});
test('Taktik blueprint pitch fokus detail dilipat',()=>{
  ['bp-page bp-tactics','bp-pitch-card','Ringkasan taktik','Bangku Cadangan (','Pengaturan Formasi & Instruksi','Skema Tim A/B/C','Eksekutor Bola Mati','Fokus Latihan','data-act="pitch-slot"','data-swipe-slot','data-act="auto-xi"'].forEach(x=>assert.ok(ui.includes(x),x));
});
test('Kompetisi blueprint + alur negara tier liga klub',()=>{
  ['bp-page bp-competition','bp-flow','1 Negara','2 Tier','3 Liga/Kompetisi','4 Klub','id="jelajah-tier"','jelajahTier','Klub di liga ini','data-act="browse-club"','Top Skor Liga'].forEach(x=>assert.ok(ui.includes(x),x));
  assert.ok(ui.includes("c.league.tier === Number(jelajahTier)"));
  assert.ok(ui.includes('MG.clubsInLeague(league.id)'));
});
test('gap sortir rating global + perhatian bisa dibuka',()=>{
  assert.ok(ui.includes("skuatSort !== 'posisi'"));
  assert.ok(ui.includes('bp-global-sort'));
  assert.ok(ui.includes('attentionOpen ? items : items.slice(0, 3)'));
  assert.ok(ui.includes('data-act="attention-toggle"'));
  assert.ok(ui.includes("act === 'attention-toggle'"));
});
test('CSS responsive pitch kompetisi',()=>{
  ['.bp-fold-card{','.bp-tactics .pitch-editor{','.bp-flow{','.bp-jelajah-selects{','@media(max-width:640px)','@media(min-width:1024px)'].forEach(x=>assert.ok(css.includes(x),x));
});
console.log('v34: '+passed+'/5 lulus');
