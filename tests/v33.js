'use strict';
// Tes V3.3 blueprint fase 3: Beranda & Skuat.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
let passed=0;function test(n,fn){fn();passed++;console.log('ok -',n);}
const ui=read('js/ui.js'),css=read('css/style.css');
test('versi v54 SW v3-51 cache 20261230-59',()=>{
  assert.ok((read('index.html').match(/20261230-59/g)||[]).length>=20);
  assert.match(read('sw.js'),/manajer-garuda-v3-56/);
  assert.match(read('js/generate.js'),/DATA_VERSION = '20261230-59'/);
  assert.match(ui,/Versi 3\.10/);
});
test('Beranda pola blueprint',()=>{
  ['bp-page bp-home','bp-page-head','bp-next','Detail laga','bp-summary','bp-news'].forEach(x=>assert.ok(ui.includes(x),x));
  assert.ok(ui.includes("data-act=\"fast-sim\""));
  assert.ok(ui.includes('attentionHtml()'));
});
test('Skuat cari filter sortir',()=>{
  ['id="skuat-q"','id="skuat-filter"','id="skuat-sort"','skuat-reset','bp-stat-strip','Menampilkan '].forEach(x=>assert.ok(ui.includes(x),x));
  ['cedera','kontrak','muda','rating','umur','bugar'].forEach(x=>assert.ok(ui.includes("'"+x+"'"),x));
  assert.ok(ui.includes("ev.target.id === 'skuat-q'"));
  assert.ok(ui.includes("data-act=\"player\""));
  assert.ok(ui.includes("data-act=\"squad-number\""));
});
test('CSS dark minimal responsive',()=>{
  ['.bp-page{','.bp-stat-strip{','.bp-tools{','.bp-player-list{','@media(max-width:380px)','@media(min-width:1024px)'].forEach(x=>assert.ok(css.includes(x),x));
  assert.ok(css.includes('--bg:#0B0F0E')&&css.includes('--accent:#35C477'));
});
test('fitur lama dipertahankan',()=>{
  assert.ok(ui.includes('squadRuleHtml(allSquad)'));
  assert.ok(ui.includes('skuat-expiring'));
  assert.ok(ui.includes('attrLegendHtml()'));
  assert.ok(!ui.includes('linear-gradient(90deg,\' +\n        clubColor'));
});
test('safe area header iPhone',()=>{
  assert.ok(css.includes('--safe-top:env(safe-area-inset-top,0px)'));
  assert.ok(css.includes('.splash-head{padding-top:calc(12px + var(--safe-top))'));
  assert.ok(css.includes('.onboarding-wrap{padding-top:calc(8px + var(--safe-top))}'));
  assert.ok(css.includes('.topbar{padding-top:var(--safe-top)}'));
});
console.log('v33: '+passed+'/6 lulus');
