// Scenario 1 — gira con il codice della versione BASE (branch main = app installata sul telefono).
// Crea il DB come fa l'app (file in WAL, migrazioni della base), lo riempie di dati realistici ed esporta il backup
// con la funzione vera di export. Produce in COMPAT_DIR:
//   phone-base.db               DB del telefono (con -wal/-shm)
//   backup-base.db              backup esportato dalla base
//   backup-base-wal-header.db   backup "vecchio stile" con WAL nell'intestazione (export prima del fix errore 14)
//
// Gli INSERT usano solo colonne presenti dalla v2: valgono per ogni versione base successiva (le migrazioni aggiungono e basta).
import fs from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { wrap } from 'expo-sqlite';
import { DATABASE_VERSION, migrateDbIfNeeded } from '@/db/schema';
import { savePayslip } from '@/db/repo';
import { exportBackup } from '@/lib/backup';

(async () => {
  const dir = process.env.COMPAT_DIR!;
  const file = `${dir}/phone-base.db`;
  for (const f of [file, `${file}-wal`, `${file}-shm`]) fs.rmSync(f, { force: true });
  const d = new DatabaseSync(file);
  const db = wrap(d);
  await migrateDbIfNeeded(db); // wal: true, come in app
  d.exec(`
    INSERT INTO settings VALUES ('theme', 'auto');
    INSERT INTO holidays(date, name, year, source) VALUES ('2026-12-25', 'Natale', 2026, 'api'), ('2026-10-04', 'San Francesco', 2026, 'local');
    INSERT INTO companies(name, vat, notes) VALUES ('Acme Spa', 'IT01234567890', 'prima azienda'), ('Beta Srl', NULL, 'àèìòù € test');
    INSERT INTO contracts(company_id, role, ccnl, level, contract_type, start_date, end_date, ral, monthly_payments, vacation_days_year, apprentice_steps, ral_increases)
      VALUES (1, 'Dev', 'Metalmeccanici', 'C2', 'apprendistato', '2024-09-01', '2025-12-31', 26000, 13, 24,
              '[{"months":12,"percent":70},{"months":12,"percent":80}]', '[{"date":"2025-06-01","monthly":27.7,"note":"Rinnovo"}]'),
             (2, 'Senior', 'Commercio', '2', 'indeterminato', '2026-01-01', NULL, 34000, 14, 26, NULL, NULL);
    INSERT INTO attendance(contract_id, date, type, hours, note) VALUES (2, '2026-03-10', 'ferie', NULL, NULL), (2, '2026-03-11', 'permesso', 4, 'medico');
    INSERT INTO leave_balances VALUES (2, 2026, 5.5, 12);
    INSERT INTO tfr_movements(company_id, date, type, amount, note) VALUES (1, '2025-12-31', 'liquidazione', 1800, NULL), (2, '2026-01-01', 'iniziale', 0, NULL);
  `);
  for (let m = 1; m <= 11; m++) {
    await savePayslip(
      db,
      {
        contract_id: 2, year: 2026, month: m, kind: 'mensile', gross: 2615.38, net: 1890 + m, social_contrib: 240.2,
        irpef: 410.5, local_taxes: 48.3, tfr_quota: 193.73, worked_days: 21, worked_hours: 168, overtime_hours: null,
        vacation_accrued: 2.17, vacation_taken: m === 3 ? 1 : 0, permit_accrued: 8.67, permit_taken: m === 3 ? 4 : null,
        holidays_enjoyed: null, holidays_not_enjoyed: null, holidays_worked: null, notes: m === 6 ? 'aumento CCNL' : null,
      } as any,
      m === 6 ? [{ description: 'Arretrati CCNL', kind: 'competenza', quantity: null, amount: 120 }] : []
    );
  }
  await exportBackup(db);
  fs.copyFileSync((globalThis as any).__lastShared as string, `${dir}/backup-base.db`);
  d.exec('PRAGMA wal_checkpoint(FULL)');
  fs.copyFileSync(file, `${dir}/backup-base-wal-header.db`);
  const b = fs.readFileSync(`${dir}/backup-base.db`);
  const w = fs.readFileSync(`${dir}/backup-base-wal-header.db`);
  console.log(`base: schema v${DATABASE_VERSION}, header export ${b[18]}/${b[19]}, header WAL ${w[18]}/${w[19]}`);
  fs.writeFileSync(`${dir}/base-version.txt`, String(DATABASE_VERSION));
  d.close();
})();
