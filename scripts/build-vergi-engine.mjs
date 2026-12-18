import { execFileSync } from 'node:child_process';
import { rmSync } from 'node:fs';
import { join } from 'node:path';

const dart = process.env.VH_DART || (process.platform === 'win32' && process.env.FLUTTER_ROOT
  ? join(process.env.FLUTTER_ROOT, 'bin/cache/dart-sdk/bin/dart.exe') : 'dart');
execFileSync(dart, ['pub', 'get', '--enforce-lockfile'], { cwd: 'tax-engine', stdio: 'inherit' });
execFileSync(dart, ['compile', 'js', '-O3', '--no-source-maps', '-o', '../public/vergi-hesabim/tax-engine.js', 'bin/browser.dart'], { cwd: 'tax-engine', stdio: 'inherit' });
rmSync('public/vergi-hesabim/tax-engine.js.deps', { force: true });
