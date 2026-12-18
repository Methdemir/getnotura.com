import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

// Copy from Git objects so local mobile edits cannot enter a web build.
const [repo, ref = '5e971d3b7082d40cbc74e9943572b8dce02e05df'] = process.argv.slice(2);
if (!repo) throw new Error('Usage: node scripts/sync-vergi-engine.mjs <mobile checkout> [ref]');
const git = (...args) => execFileSync('git', ['-C', repo, ...args], { encoding: 'utf8' });
const revision = git('rev-parse', '--verify', ref + '^{commit}').trim();
const list = git('ls-tree', '-r', '--name-only', revision, 'lib/core', 'lib/modules/gmsi', 'assets/rules').trim().split(/\r?\n/);
const rules = list.filter(path => /^assets\/rules\/rules_.*\.json$/.test(path));
const calculator = 'lib/modules/gmsi/gmsi_calculator.dart';
// UI assets are managed independently of fiscal rule updates.
const tracked = [...list.filter(path => path.startsWith('lib/core/') && !path.endsWith('/rules_loader.dart')), calculator, ...rules];
for (const path of tracked) {
  const data = git('show', revision + ':' + path);
  const source = path === 'lib/core/core.dart'
    ? data.replace(/^export 'rules\/rules_loader\.dart';\r?\n/m, '')
    : data;
  const dest = path.startsWith('assets/') ? 'public/vergi-hesabim/' + path : 'tax-engine/lib/snapshot/' + path.slice(4);
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, source);
}
writeFileSync('tax-engine/snapshot/revision.json', JSON.stringify({ revision, rules: rules.length }, null, 2) + '\n');

