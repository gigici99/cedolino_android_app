// Scenario 2 — gira con il codice CORRENTE (branch di lavoro): aggiornamento dell'app sul DB del telefono,
// import dei backup esportati dalla base, round-trip export/import con la versione corrente.
import fs from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { wrap } from 'expo-sqlite';
import { DATABASE_VERSION, migrateDbIfNeeded, TABLES } from '@/db/schema';
import { getTfrSummary, getTotals, listContracts, listLeaveBalances, listLeaveData, savePayslip } from '@/db/repo';
import { leaveHistory } from '@/lib/leave';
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
      // tabella nata in una versione successiva alla base: per il confronto è vuota
      if (!cs.length) return [t, []];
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
    // Residui inseriti a mano nella base: restano e valgono come correzione del calcolo a catena
    const w = wrap(d);
    const cs = await listContracts(w, 2);
    const ids = cs.map((c) => c.id);
    const ld = await listLeaveData(w, ids);
    const ov = await listLeaveBalances(w, ids);
    const y26 = leaveHistory(cs, ld.attendance, ld.payslips, ov, 2026).find((h) => h.year === 2026);
    ok(y26?.vacation.carry === 5.5 && y26.vacation.carryManual && y26.permits.carry === 12, `${n}. residui della base conservati come correzione (5,5 gg / 12 h)`);
    const tfr = (await getTfrSummary(w)).find((t) => t.company_id === 2);
    ok(tfr?.fund === 0 && Math.abs((tfr?.quotas ?? 0) - 11 * 193.73) < 0.01, `${n}. TFR base tutto in azienda (nessun fondo)`);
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
  // Funzioni della v4: fondo pensione dal 1/6/2026 su contratto 2, importi reali nel cedolino di dicembre
  src.exec(`UPDATE contracts SET tfr_destination = 'fondo', pension_fund = 'Fon.Te.', pension_start = '2026-06-01',
    pension_employee_pct = 1, pension_employer_pct = 2, pension_employer_fixed = 10 WHERE id = 2`);
  src.exec(`UPDATE payslips SET fund_employee = 26.15, fund_employer = 62.3, fund_voluntary = 500 WHERE contract_id = 2 AND month = 12`);
  // Funzioni della v5: modello CCNL personale, CCNL e permessi speciali nel contratto, permesso speciale in presenze
  src.exec(`INSERT INTO ccnl_templates(id, name, data, base_id, updated_at)
    VALUES ('custom-test', 'Commercio aziendale', '{"id":"custom-test","name":"Commercio aziendale","levels":[{"code":"3","name":"3° livello","monthly_minimum":1900}],"special_leaves":[],"sources":[],"custom":true}', 'commercio-terziario', '2026-12-12')`);
  src.exec(`UPDATE contracts SET ccnl_id = 'custom-test',
    special_leaves = '[{"key":"donazione_sangue","label":"Donazione sangue","amount":1,"unit":"giorni","paid":true,"per":"evento"}]' WHERE id = 2`);
  src.exec(`INSERT INTO attendance(contract_id, date, type, hours, note, leave_key) VALUES (2, '2026-04-14', 'permesso_speciale', NULL, NULL, 'donazione_sangue')`);
  const tfrSrc = (await getTfrSummary(wrap(src))).find((t) => t.company_id === 2)!;
  ok(Math.abs(tfrSrc.fund - 7 * 193.73) < 0.01 && Math.abs(tfrSrc.quotas - 5 * 193.73) < 0.01, '4. TFR al fondo da giugno, prima in azienda');
  await exportBackup(wrap(src));
  fs.copyFileSync((globalThis as any).__lastShared as string, `${dir}/backup-current.db`);
  const dst = await freshCurrent('roundtrip-dst');
  pick('backup-current.db');
  const r = await pickAndRestoreBackup(wrap(dst));
  ok(r.ok === true, `4. round-trip export/import: ${JSON.stringify(r)}`);
  ok(same(dump(dst), dump(src)), '4. round-trip: tutte le tabelle e colonne identiche');
  const t4 = await getTotals(wrap(dst), {});
  ok(t4.count === refPayslips.n + 1 && t4.regional === 30.25 && t4.advance === 10, '4. addizionali separate presenti dopo import');
  const c2 = (await listContracts(wrap(dst), 2))[0];
  const p12 = dst.prepare('SELECT fund_employee, fund_employer, fund_voluntary FROM payslips WHERE contract_id = 2 AND month = 12').get() as any;
  ok(c2.pension_fund === 'Fon.Te.' && c2.pension_start === '2026-06-01' && p12.fund_voluntary === 500, '4. dati fondo pensione presenti dopo import');
  const tpl = dst.prepare("SELECT name FROM ccnl_templates WHERE id = 'custom-test'").get() as any;
  const ps = dst.prepare("SELECT leave_key FROM attendance WHERE type = 'permesso_speciale'").get() as any;
  ok(tpl?.name === 'Commercio aziendale' && c2.ccnl_id === 'custom-test' && ps?.leave_key === 'donazione_sangue',
    '4. modello CCNL personale, CCNL del contratto e permesso speciale presenti dopo import');
  fs.writeFileSync(`${dir}/current-version.txt`, String(DATABASE_VERSION));

  console.log(fails ? `\n${fails} TEST FALLITI` : '');
  process.exitCode = fails ? 1 : 0;
})();
