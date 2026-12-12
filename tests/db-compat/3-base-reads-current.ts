// Scenario 3 — gira con il codice della BASE: un backup creato dalla versione corrente importato nell'app vecchia.
// Atteso: se lo schema corrente è più recente, l'import viene rifiutato con un messaggio chiaro e i dati restano intatti;
// se lo schema è lo stesso, l'import riesce.
import fs from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { wrap } from 'expo-sqlite';
import { DATABASE_VERSION, migrateDbIfNeeded } from '@/db/schema';
import { pickAndRestoreBackup } from '@/lib/backup';

(async () => {
  const dir = process.env.COMPAT_DIR!;
  const current = Number(fs.readFileSync(`${dir}/current-version.txt`, 'utf8'));
  const d = new DatabaseSync(':memory:');
  await migrateDbIfNeeded(wrap(d), { wal: false });
  d.exec(`INSERT INTO companies(name) VALUES ('dati esistenti')`);
  (globalThis as any).__pick = `${dir}/backup-current.db`;
  const r = await pickAndRestoreBackup(wrap(d));
  const kept = (d.prepare('SELECT COUNT(*) AS n FROM companies').get() as { n: number }).n;
  const pass = current > DATABASE_VERSION ? !r.ok && kept === 1 : r.ok;
  const what = current > DATABASE_VERSION ? 'rifiutato, dati intatti' : 'stesso schema, import riuscito';
  console.log(`${pass ? 'ok  ' : 'FAIL'} 5. app base (v${DATABASE_VERSION}) + backup corrente (v${current}): ${what} -> ${JSON.stringify(r)}`);
  process.exitCode = pass ? 0 : 1;
})();
