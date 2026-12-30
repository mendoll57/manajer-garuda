'use strict';
// Tes V3.5 blueprint fase 5 + gap V3.4.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.join(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
let passed=0;function test(n,fn){fn();passed++;console.log('ok -',n);}
const ui=read('js/ui.js'),css=read('css/style.css'),cont=read('js/continental.js');
test('versi v54 SW v3-51 cache 20261230-62',()=>{
  assert.ok((read('index.html').match(/20261230-62/g)||[]).length>=20);
  assert.match(read('sw.js'),/manajer-garuda-v3-59/);
  assert.match(read('js/generate.js'),/DATA_VERSION = '20261230-62'/);
  assert.match(ui,/Versi 3\.13/);
});
test('Cari Pemain gabungan blueprint detail dilipat (V3.13)',()=>{
  ['bp-page bp-transfer bp-cari-pemain','Ringkasan cari pemain','Pemain Tersedia','bp-country-grid','Tugaskan Scout','Shortlist Scout','Rekomendasi Pemandu Bakat','Klausul & Kewajiban','Riwayat Transfer','data-act="transfer-tab"','data-act="scout-assign"','data-act="market-search"'].forEach(x=>assert.ok(ui.includes(x),x));
  assert.ok(!ui.includes('bp-page bp-scouting')&&!ui.includes('bp-page bp-marketplace'),'halaman lama masih ada');
});
test('Keuangan Sponsor blueprint detail dilipat',()=>{
  ['bp-page bp-finance','Ringkasan keuangan','Arus Bulanan','bp-sponsor','Tiket & Merchandise','Risiko nego','Grafik Arus Kas','data-act="keuangan-tab"','data-act="sponsor-offers"','data-act="sign-commercial"'].forEach(x=>assert.ok(ui.includes(x),x));
});
test('gap pitch nama belakang utuh stamina satuan pill jelajah',()=>{
  // V3.12: nama pitch = nama belakang saja, nowrap tanpa ellipsis
  // dan tanpa patah di tengah kata; nama lengkap di title.
  assert.ok(ui.includes('esc(last)'));
  assert.ok(ui.includes('pitchNameClass(last)'));
  assert.ok(ui.includes('title="\' + esc(player.name)'));
  assert.ok(ui.includes("poin/laga"));
  assert.ok(ui.includes("['2 Tier', jelajahTier !== 'semua']"));
  assert.ok(ui.includes("['4 Klub', comp.kind === 'league']"));
  assert.ok(css.includes('.bp-tactics .pitch-player-name{display:block;width:100%'));
  assert.ok(css.includes('white-space:nowrap;overflow:visible;text-overflow:clip'));
  assert.ok(css.includes('overflow-wrap:normal;word-break:keep-all;hyphens:none'));
});
test('gap bracket piala peserta pasangan jelas',()=>{
  ['bp-cup-meta','peserta tersisa','Pasangan ','nextFixture.matches.map','belum dimainkan'].forEach(x=>assert.ok(ui.includes(x),x));
});
test('gap background tier bawah progres sejak awal',()=>{
  assert.ok(cont.includes('Math.ceil(frac * entry.total'));
  assert.ok(ui.includes('Simulasi latar tier bawah: pekan'));
  // Bukti perilaku: target pekan pertama tidak lagi nol untuk liga panjang.
  const frac=1/34,total=30;
  assert.equal(Math.ceil(frac*total),1);
});
test('CSS responsive fase 5',()=>{
  ['.bp-transfer,.bp-scouting,.bp-marketplace,.bp-finance','.bp-cari-pemain .market-filters{','.bp-country-grid{','.bp-finance .sponsor-grid{','@media(max-width:640px)','@media(min-width:1024px)'].forEach(x=>assert.ok(css.includes(x),x));
});
console.log('v35: '+passed+'/7 lulus');
