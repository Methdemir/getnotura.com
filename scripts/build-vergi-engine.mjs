import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';
import assert from 'node:assert/strict';
import { dart } from './vergi-dart.mjs';

const check = process.argv.includes('--check');
const mobile = process.argv.slice(2).find(arg=>arg !== '--check') || process.env.VH_MOBILE;
if (!mobile) throw Error('Mobil repo yolunu belirtin (VH_MOBILE veya npm run vergi:verify -- <mobil-repo>).');
const run = (args) => execFileSync(dart,args,{cwd:'tax-engine',stdio:'inherit'});
const target = 'public/vergi-hesabim/tax-engine.js';
run(['pub','get','--enforce-lockfile']);
run(['analyze','--fatal-infos']);
const temp = mkdtempSync(resolve('tax-engine/.dart_tool/verify-'));
try {
  const output = resolve(temp,'tax-engine.js');
  run(['compile','js','-O3','--no-source-maps','-o',output,'bin/browser.dart']);
  execFileSync(process.execPath,['scripts/test-vergi-engine.mjs',mobile],
    {stdio:'inherit',env:{...process.env,VH_JS:output}});
  const fresh = readFileSync(output,'utf8');
  if (check) {
    assert.ok(fresh === readFileSync(target,'utf8').replaceAll('\r\n','\n'),
      'JS çıktısı eşleşmedi. Dart SDK sürümünü ve kaynak revizyonunu kontrol edin.');
  } else {
    writeFileSync(target,fresh);
  }
  execFileSync(process.execPath,['scripts/verify-vergi-artifacts.mjs',...(check ? [] : ['--record'])],{stdio:'inherit'});
} finally {
  rmSync(temp,{recursive:true,force:true});
}
