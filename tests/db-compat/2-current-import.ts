// Scenario 2 — gira con il codice CORRENTE (branch di lavoro): aggiornamento dell'app sul DB del telefono,
// import dei backup esportati dalla base, round-trip export/import con la versione corrente.
import fs from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { wrap } from 'expo-sqlite';
import { DATABASE_VERSION, migrateDbIfNeeded, TABLES } from '@/db/schema';
import { getTotals, savePayslip } from '@/db/repo';
import { exportBackup, pickAndRestoreBackup } from '@/lib/backup';

const dir = process.env.COMPAT_DIR!;
let fails = 0;
const ok = (c: boolean, m: string) => {
  console.log((c ? 'ok   ' : 'FAIL ') + m);
  if (!c) fails++;
};
const colsOf = (d: DatabaseSync) => (t: string) =>
  (d.prepare(`PRAGMA table_info(${t})`).all() as any[]).map((c) => c.name as string);
// last_backup viene scritto dopo la creazione del file di backup: non fa parte del contenuto esportato.
const dump = (d: DatabaseSync, cols: (t: string) => string[] = colsOf(d)) =>
  Object.fromEntries(
    TABLES.map((t) => {
      const cs = cols(t);
      const where = t === 'settings' ? "WHERE key <> 'last_backup'" : '';
      return [t, d.prepare(`SELECT ${cs.join(',')} FROM ${t} ${where} ORDER BY ${cs.join(',')}`).all()];
    })
  );
const ver = (d: DatabaseSync) => (d.prepare('PRAGMA user_version').get() as any).user_version as number;
const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);
const pick = (f: string) => ((globalThis as any).__pick = `${dir}/${f}`);

async function freshCurrent(name: string) {
  const f = `${dir}/${name}.db`;
  for (const x of [f, `${f}-wal`, `${f}-shm`]) fs.rmSync(x, { force: true });
  const d = new DatabaseSync(f);
  await migrateDbIfNeeded(wrap(d));
  d.exec(`INSERT INTO companies(name) VALUES ('Dati da sovrascrivere')`);
  return d;
}

(async () => {
  const baseVersion = Number(fs.readFileSync(`${dir}/base-version.txt`, 'utf8'));
  console.log(`corrente: schema v${DATABASE_VERSION} (base v${baseVersion})`);
  const ref = new DatabaseSync(`${dir}/backup-base.db`);
  const refCols = colsOf(ref);
  const refDump = dump(ref);
  const refPayslips = ref.prepare('SELECT COUNT(*) AS n FROM payslips').get() as { n: number };
  // Addizionali separate introdotte in v3: se la base non le ha, i cedolini vecchi devono restare a importo unico.
  const baseHasSplit = refCols('payslips').includes('regional_tax');

  // 1) Aggiornamento dell'app: la nuova versione apre il DB del telefono (stesso file, WAL incluso).
  for (const ext of ['', '-wal', '-shm']) {
    if (fs.existsSync(`${dir}/phone-base.db${ext}`)) fs.copyFileSync(`${dir}/phone-base.db${ext}`, `${dir}/phone-upgraded.db${ext}`);
  }
  const up = new DatabaseSync(`${dir}/phone-upgraded.db`);
  await migrateDbIfNeeded(wrap(up));
  ok(ver(up) === DATABASE_VERSION, `1. aggiornamento app: DB telefono v${baseVersion} -> v${ver(up)}`);
  ok(same(dump(up, refCols), refDump), '1. aggiornamento app: tutti i dati della base intatti');
  const t = await getTotals(wrap(up), {});
  ok(t.count === refPayslips.n && Math.abs(t.local - 11 * 48.3) < 0.01, `1. totali: ${t.count} cedolini, addizionali ${t.local.toFixed(2)}`);
  up.close();

  // 2) e 3) Import dei backup esportati dalla base (attuale e con intestazione WAL).
  for (const [n, file] of [['2', 'backup-base.db'], ['3', 'backup-base-wal-header.db']] as const) {
    const d = await freshCurrent(`restore${n}`);
    pick(file);
    const r = await pickAndRestoreBackup(wrap(d));
    ok(r.ok === true, `${n}. import ${file}: ${JSON.stringify(r)}`);
    ok(ver(d) === DATABASE_VERSION, `${n}. DB dopo import v${ver(d)}`);
    ok(same(dump(d, refCols), refDump), `${n}. dati identici al backup (dati precedenti sostituiti)`);
    if (!baseHasSplit) {
      const p = d.prepare('SELECT local_taxes, regional_tax FROM payslips LIMIT 1').get() as any;
      ok(p.local_taxes === 48.3 && p.regional_tax === null, `${n}. addizionali della base conservate come importo unico`);
    }
    ok((d.prepare('PRAGMA foreign_key_check').all() as any[]).length === 0, `${n}. integrità chiavi esterne`);
    d.close();
  }

  // 4) Uso della versione corrente, export e import: tutte le tabelle e colonne devono tornare identiche.
  const src = await freshCurrent('roundtrip-src');
  pick('backup-base.db');
  await pickAndRestoreBackup(wrap(src));
  await savePayslip(
    wrap(src),
    {
      contract_id: 2, year: 2026, month: 12, kind: 'mensile', gross: 2615.38, net: 1900, social_contrib: 240.2,
      irpef: 410.5, local_taxes: 60.5, regional_tax: 30.25, municipal_tax: 20.25, municipal_advance: 10, tfr_quota: 193.73,
    } as any,
    [{ description: 'Fondo pensione', kind: 'trattenuta', quantity: null, amount: 50 }]
  );
  await exportBackup(wrap(src));
  fs.copyFileSync((globalThis as any).__lastShared as string, `${dir}/backup-current.db`);
  const dst = await freshCurrent('roundtrip-dst');
  pick('backup-current.db');
  const r = await pickAndRestoreBackup(wrap(dst));
  ok(r.ok === true, `4. round-trip export/import: ${JSON.stringify(r)}`);
  ok(same(dump(dst), dump(src)), '4. round-trip: tutte le tabelle e colonne identiche');
  const t4 = await getTotals(wrap(dst), {});
  ok(t4.count === refPayslips.n + 1 && t4.regional === 30.25 && t4.advance === 10, '4. addizionali separate presenti dopo import');
  fs.writeFileSync(`${dir}/current-version.txt`, String(DATABASE_VERSION));

  console.log(fails ? `\n${fails} TEST FALLITI` : '');
  process.exitCode = fails ? 1 : 0;
})();
