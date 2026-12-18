import { existsSync } from 'node:fs';
import { join } from 'node:path';

// On Windows dart.bat cannot be invoked directly by execFile. Resolve the SDK executable instead.
function resolveDart() {
  if (process.env.VH_DART) return process.env.VH_DART;
  if (process.platform !== 'win32') return 'dart';
  const bin = process.env.FLUTTER_ROOT && join(process.env.FLUTTER_ROOT,'bin');
  for (const dir of [bin,...process.env.PATH.split(';')].filter(Boolean)) {
    for (const candidate of [join(dir,'dart.exe'),join(dir,'cache/dart-sdk/bin/dart.exe')]) {
      if (existsSync(candidate)) return candidate;
    }
  }
  throw Error('VH_DART ile Dart SDK çalıştırılabilir dosyasını belirtin.');
}
export const dart = resolveDart();
