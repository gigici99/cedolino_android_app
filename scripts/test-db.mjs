#!/usr/bin/env node
// Test di compatibilità del database: la versione BASE (default: branch main = app installata) contro il codice CORRENTE.
//   npm run test:db                 base = main
//   DB_BASE=v1.0 npm run test:db    base = un altro branch/tag/commit
//   KEEP=1 npm run test:db          conserva la cartella temporanea con DB e backup generati
//
// Il codice gira in Node (node:sqlite) al posto dei moduli nativi Expo, tramite gli stub in tests/db-compat/stubs.
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const base = process.env.DB_BASE || 'main';
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'cedolino-db-compat-'));
const fwd = (p) => p.split(path.sep).join('/');
const tests = path.join(root, 'tests', 'db-compat');
const stubs = fwd(path.join(tests, 'stubs'));

// 1. estrae src/ della versione base
const baseDir = path.join(tmp, 'base');
fs.mkdirSync(baseDir);
const git = (args) => execFileSync('git', args, { cwd: root, maxBuffer: 64 << 20 });
for (const f of git(['ls-tree', '-r', '--name-only', base, 'src']).toString().split('\n').filter(Boolean)) {
  const out = path.join(baseDir, f);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, git(['show', `${base}:${f}`]));
}

// 2. tsconfig per base e corrente: stessi stub, sorgenti diversi
function tsconfig(name, srcRoot) {
  const file = path.join(tmp, `tsconfig.${name}.json`);
  const paths = {
    '@/*': [`${fwd(srcRoot)}/src/*`],
    ...Object.fromEntries(
      ['expo-sqlite', 'expo-file-system', 'expo-sharing', 'expo-document-picker'].map((m) => [m, [`${stubs}/${m}.ts`]])
    ),
  };
  fs.writeFileSync(
    file,
    JSON.stringify({ compilerOptions: { target: 'ES2022', module: 'ESNext', moduleResolution: 'bundler', skipLibCheck: true, paths } })
  );
  return file;
}
const cfg = { base: tsconfig('base', baseDir), current: tsconfig('current', root) };

// 3. scenari in sequenza (ognuno usa i file prodotti dal precedente)
const tsx = path.join(root, 'node_modules', 'tsx', 'dist', 'cli.mjs');
const steps = [
  ['base', '1-base-export.ts'],
  ['current', '2-current-import.ts'],
  ['base', '3-base-reads-current.ts'],
];
console.log(`Compatibilità DB: base "${base}" -> codice corrente\n`);
let failed = false;
for (const [which, file] of steps) {
  const r = spawnSync(process.execPath, [tsx, '--tsconfig', cfg[which], path.join(tests, file)], {
    cwd: tmp,
    env: { ...process.env, COMPAT_DIR: fwd(tmp) },
    stdio: 'inherit',
  });
  if (r.status !== 0) {
    failed = true;
    break;
  }
}

if (process.env.KEEP) console.log(`\nFile generati: ${tmp}`);
else fs.rmSync(tmp, { recursive: true, force: true });
console.log(failed ? '\nTEST DB FALLITI' : '\nTEST DB OK');
process.exit(failed ? 1 : 0);
