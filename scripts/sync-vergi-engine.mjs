import { checkRule } from './vergi-rule-review.mjs';
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync, readFileSync, readdirSync } from 'node:fs';
import assert from 'node:assert/strict';
import { dirname } from 'node:path';

// Copy from Git objects so local mobile edits cannot enter a web build.
const file = 'tax-engine/snapshot/revision.json';
const pinned = JSON.parse(readFileSync(file,'utf8'));
const verify = process.argv.includes('--check');
const [repo, ref = pinned.revision] = process.argv.slice(2).filter(arg=>arg !== '--check');
const outputs = new Map();
if (!repo) throw new Error('Usage: node scripts/sync-vergi-engine.mjs <mobile checkout> [ref]');
const git = (...args) => execFileSync('git', ['-C', repo, ...args], { encoding: 'utf8' });
const revision = git('rev-parse', '--verify', '--end-of-options', ref + '^{commit}').trim();
const list = git('ls-tree', '-r', '--name-only', revision, 'lib/core', 'lib/modules', 'lib/ai/turkish_amounts.dart', 'assets/rules').trim().split(/\r?\n/);
const rules = list.filter(path => /^assets\/rules\/rules_.*\.json$/.test(path));
const calculators = list.filter(path => /^lib\/modules\/[a-z_]+\/(?:[a-z_]+_calculator|tapu_doner|vuk_ceza_had_table)\.dart$/.test(path));
// UI assets are managed independently of fiscal rule updates.
const tracked = [...list.filter(path => path.startsWith('lib/core/') && path.endsWith('.dart') && !path.endsWith('/rules_loader.dart')), ...calculators, 'lib/ai/turkish_amounts.dart', ...rules];
const versions = {};
const fileVersions = {};
for (const path of tracked) {
  const data = git('show', revision + ':' + path);
  if (rules.includes(path)) {
    checkRule(path.split("/").at(-1).slice(0,-5),data);
    const {type, year, version} = JSON.parse(data);
    const key = type + ':' + year;
    if (!/^[a-z_0-9]+:\d{4}$/.test(key) || !/^[a-zA-Z_0-9.-]+$/.test(version) || key in versions) throw Error(path);
    versions[key] = version;
    fileVersions[path.split("/").at(-1).slice(0,-5)] = version;
  }
  const source = path === 'lib/core/core.dart'
    ? data.replace(/^export 'rules\/rules_loader\.dart';\r?\n/m, '')
    : data;
  const dest = path.startsWith('assets/') ? 'public/vergi-hesabim/' + path : 'tax-engine/lib/snapshot/' + path.slice(4);
  outputs.set(dest,source);
}
outputs.set('tax-engine/lib/versions.g.dart',
  '// Generated from the pinned mobile revision. Do not edit.\nconst versions = <String, String>{\n' +
  Object.entries(versions).map(([key,v]) => `  '${key}': '${v}',`).join('\n') + '\n};\n');
outputs.set(file, JSON.stringify({ revision, rules: rules.length, fileVersions, stems: rules.map(path=>path.split("/").at(-1).slice(0,-5)) }, null, 2) + '\n');


// Never silently keep a retired rule or delete a hand-edited snapshot.
for (const dir of ['tax-engine/lib/snapshot','public/vergi-hesabim/assets/rules']) {
  for (const name of readdirSync(dir,{recursive:true})) {
    if (!/\.(dart|json)$/.test(name)) continue;
    const path = dir + '/' + name.replaceAll('\\','/');
    if (!outputs.has(path)) throw Error('Kaynağı olmayan dosyayı inceleyin: ' + path);
  }
}
for (const [dest, source] of outputs) {
  if (verify) {
    assert.ok(readFileSync(dest,'utf8').replaceAll('\r\n','\n') === source, 'Mobil kaynakla eşleşmedi: ' + dest);
  } else {
    mkdirSync(dirname(dest), { recursive: true });
    writeFileSync(dest, source);
  }
}
console.log(revision + ' · ' + tracked.length + ' mobil dosya ' + (verify ? 'doğrulandı.' : 'aktarıldı.'));
