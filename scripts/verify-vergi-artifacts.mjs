// Fast offline gate for static hosting that does not install a Dart SDK.
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const file = 'tax-engine/snapshot/checksums.json';
const files = [
  'tax-engine/pubspec.lock','tax-engine/pubspec.yaml','tax-engine/snapshot/revision.json',
  'public/vergi-hesabim/tax-engine.js',
  ...['tax-engine/lib','tax-engine/bin','public/vergi-hesabim/assets/rules'].flatMap(dir=>
    readdirSync(dir,{recursive:true}).filter(f=>/\.(dart|json)$/.test(f))
      .map(f=>dir+'/'+f.replaceAll('\\','/'))),
];
const sums = Object.fromEntries(files.sort().map(path=>[
  path,createHash('sha256').update(readFileSync(path,'utf8').replaceAll('\r\n','\n')).digest('hex')
]));
if (process.argv.includes('--record')) {
  writeFileSync(file,JSON.stringify(sums,null,2)+'\n');
} else {
  assert.deepEqual(sums,JSON.parse(readFileSync(file,'utf8')),'Vergi motoru değişti. npm run vergi:build -- <mobil-repo>');
  console.log(files.length+' vergi motoru ve kural dosyası doğrulandı.');
}
