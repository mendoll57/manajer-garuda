// V2.9.11.1: jalankan suite tes per shard CI paralel.
// Pemakaian: node tests/ci-run.js <shard> <totalShard>
// Suite dibagi greedy menurut ukuran file (proxy beban sim) agar shard seimbang.
'use strict';
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const shard = parseInt(process.argv[2] || '0', 10);
const total = parseInt(process.argv[3] || '1', 10);
if (!(total >= 1) || !(shard >= 0 && shard < total)) {
  console.error('Argumen shard tidak valid: ' + shard + '/' + total);
  process.exit(2);
}
const dir = __dirname;
const files = fs.readdirSync(dir)
  .filter(f => f.endsWith('.js') && f !== 'ci-run.js')
  .map(f => ({ f, size: fs.statSync(path.join(dir, f)).size }))
  .sort((a, b) => b.size - a.size);
const loads = Array(total).fill(0);
const mine = [];
files.forEach(x => {
  let best = 0;
  for (let i = 1; i < total; i++) if (loads[i] < loads[best]) best = i;
  loads[best] += x.size;
  if (best === shard) mine.push(x.f);
});
mine.sort();
console.log('Shard ' + (shard + 1) + '/' + total + ': ' + mine.length + ' suite: ' + mine.join(', '));
let failed = 0;
const t0 = Date.now();
mine.forEach(f => {
  const t = Date.now();
  const r = spawnSync(process.execPath, [path.join(dir, f)], { stdio: 'inherit' });
  const secs = ((Date.now() - t) / 1000).toFixed(1);
  console.log('[' + f + '] ' + secs + 's rc=' + r.status);
  if (r.status !== 0) failed++;
});
console.log('Shard selesai ' + ((Date.now() - t0) / 1000).toFixed(1) + 's, gagal=' + failed);
process.exit(failed ? 1 : 0);
