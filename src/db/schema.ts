import type { SQLiteDatabase } from 'expo-sqlite';

export const DB_NAME = 'cedolino.db';
export const DATABASE_VERSION = 5;

/** Tabelle in ordine "genitori prima dei figli" (usato da backup/ripristino). */
export const TABLES = [
  'settings',
  'holidays',
  'ccnl_templates',
  'companies',
  'contracts',
  'payslips',
  'payslip_items',
  'attendance',
  'leave_balances',
  'tfr_movements',
] as const;

const V1 = `
CREATE TABLE IF NOT EXISTS settings (
  key TEXT PRIMARY KEY NOT NULL,
  value TEXT
);

CREATE TABLE IF NOT EXISTS holidays (
  date TEXT PRIMARY KEY NOT NULL,
  name TEXT NOT NULL,
  year INTEGER NOT NULL,
  source TEXT NOT NULL DEFAULT 'local'
);

CREATE TABLE IF NOT EXISTS companies (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  vat TEXT,
  notes TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS contracts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  company_id INTEGER NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  role TEXT,
  ccnl TEXT,
  level TEXT,
  contract_type TEXT NOT NULL DEFAULT 'indeterminato',
  start_date TEXT NOT NULL,
  end_date TEXT,
  ral REAL NOT NULL DEFAULT 0,
  monthly_payments INTEGER NOT NULL DEFAULT 13,
  weekly_hours REAL NOT NULL DEFAULT 40,
  work_days TEXT NOT NULL DEFAULT '1,2,3,4,5',
  vacation_days_year REAL NOT NULL DEFAULT 20,
  permit_hours_year REAL NOT NULL DEFAULT 104,
  patron_day TEXT,
  patron_name TEXT,
  tfr_destination TEXT NOT NULL DEFAULT 'azienda',
  notes TEXT
);

CREATE TABLE IF NOT EXISTS payslips (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  contract_id INTEGER NOT NULL REFERENCES contracts(id) ON DELETE CASCADE,
  year INTEGER NOT NULL,
  month INTEGER NOT NULL,
  kind TEXT NOT NULL DEFAULT 'mensile',
  gross REAL NOT NULL DEFAULT 0,
  net REAL NOT NULL DEFAULT 0,
  social_contrib REAL,
  irpef REAL,
  local_taxes REAL,
  tfr_quota REAL,
  worked_days REAL,
  worked_hours REAL,
  overtime_hours REAL,
  vacation_accrued REAL,
  vacation_taken REAL,
  permit_accrued REAL,
  permit_taken REAL,
  holidays_enjoyed REAL,
  holidays_not_enjoyed REAL,
  holidays_worked REAL,
  notes TEXT,
  UNIQUE(contract_id, year, month, kind)
);
CREATE INDEX IF NOT EXISTS idx_payslips_period ON payslips(year, month);

CREATE TABLE IF NOT EXISTS payslip_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  payslip_id INTEGER NOT NULL REFERENCES payslips(id) ON DELETE CASCADE,
  description TEXT NOT NULL,
  kind TEXT NOT NULL DEFAULT 'competenza',
  quantity REAL,
  amount REAL NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS attendance (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  contract_id INTEGER NOT NULL REFERENCES contracts(id) ON DELETE CASCADE,
  date TEXT NOT NULL,
  type TEXT NOT NULL,
  hours REAL,
  note TEXT,
  UNIQUE(contract_id, date)
);
CREATE INDEX IF NOT EXISTS idx_attendance_date ON attendance(date);

CREATE TABLE IF NOT EXISTS leave_balances (
  contract_id INTEGER NOT NULL REFERENCES contracts(id) ON DELETE CASCADE,
  year INTEGER NOT NULL,
  vacation_carry REAL NOT NULL DEFAULT 0,
  permit_carry REAL NOT NULL DEFAULT 0,
  PRIMARY KEY (contract_id, year)
);

CREATE TABLE IF NOT EXISTS tfr_movements (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  company_id INTEGER NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  date TEXT NOT NULL,
  type TEXT NOT NULL,
  amount REAL NOT NULL DEFAULT 0,
  note TEXT
);
`;

/**
 * Migrazioni incrementali basate su PRAGMA user_version.
 * Per aggiungere una versione: incrementa DATABASE_VERSION e aggiungi un blocco `if (v < N)`.
 * Usata anche sui backup in fase di ripristino, per portarli allo schema corrente.
 */
export async function migrateDbIfNeeded(db: SQLiteDatabase, opts: { wal?: boolean } = { wal: true }) {
  await db.execAsync('PRAGMA foreign_keys = ON;');
  const row = await db.getFirstAsync<{ user_version: number }>('PRAGMA user_version');
  let v = row?.user_version ?? 0;
  if (v >= DATABASE_VERSION) return;

  if (v < 1) {
    if (opts.wal) await db.execAsync(`PRAGMA journal_mode = 'wal';`);
    await db.execAsync(V1);
    v = 1;
  }
  if (v < 2) {
    // Scaglioni apprendistato: JSON [{ "months": 12, "percent": 70 }, ...]
    await db.execAsync(`ALTER TABLE contracts ADD COLUMN apprentice_steps TEXT;`);
    // Aumenti CCNL: JSON [{ "date": "2026-06-01", "monthly": 45.5, "note": "Rinnovo 2026" }, ...]
    await db.execAsync(`ALTER TABLE contracts ADD COLUMN ral_increases TEXT;`);
    v = 2;
  }
  if (v < 3) {
    // Addizionali separate. local_taxes resta come totale (somma delle tre) per i riepiloghi
    // e per i cedolini inseriti prima, dove l'addizionale era un unico importo.
    await db.execAsync(`ALTER TABLE payslips ADD COLUMN regional_tax REAL;`);
    await db.execAsync(`ALTER TABLE payslips ADD COLUMN municipal_tax REAL;`);
    await db.execAsync(`ALTER TABLE payslips ADD COLUMN municipal_advance REAL;`);
    v = 3;
  }
  if (v < 4) {
    // Fondo pensione nel contratto: data di adesione (prima di quella data il TFR resta in azienda),
    // contributo dell'aderente in % e del datore in % e/o € fissi al mese (stime per i mesi senza cedolino).
    await db.execAsync(`ALTER TABLE contracts ADD COLUMN pension_fund TEXT;`);
    await db.execAsync(`ALTER TABLE contracts ADD COLUMN pension_start TEXT;`);
    await db.execAsync(`ALTER TABLE contracts ADD COLUMN pension_employee_pct REAL;`);
    await db.execAsync(`ALTER TABLE contracts ADD COLUMN pension_employer_pct REAL;`);
    await db.execAsync(`ALTER TABLE contracts ADD COLUMN pension_employer_fixed REAL;`);
    // Importi reali del cedolino verso il fondo (contano nel limite deducibile; il TFR no).
    await db.execAsync(`ALTER TABLE payslips ADD COLUMN fund_employee REAL;`);
    await db.execAsync(`ALTER TABLE payslips ADD COLUMN fund_employer REAL;`);
    await db.execAsync(`ALTER TABLE payslips ADD COLUMN fund_voluntary REAL;`);
    v = 4;
  }
  if (v < 5) {
    // Modelli CCNL personali (JSON nello stesso formato dei modelli inclusi nell'app, vedi lib/ccnl).
    await db.execAsync(`CREATE TABLE IF NOT EXISTS ccnl_templates (
      id TEXT PRIMARY KEY NOT NULL,
      name TEXT NOT NULL,
      data TEXT NOT NULL,
      base_id TEXT,
      updated_at TEXT
    );`);
    // CCNL scelto (id del modello) e permessi speciali del contratto (JSON, modificabili).
    await db.execAsync(`ALTER TABLE contracts ADD COLUMN ccnl_id TEXT;`);
    await db.execAsync(`ALTER TABLE contracts ADD COLUMN special_leaves TEXT;`);
    // Presenze di tipo "permesso_speciale": quale permesso (chiave in special_leaves).
    await db.execAsync(`ALTER TABLE attendance ADD COLUMN leave_key TEXT;`);
    v = 5;
  }
  // if (v < 6) { await db.execAsync(`ALTER TABLE ...`); v = 6; }

  await db.execAsync(`PRAGMA user_version = ${DATABASE_VERSION}`);
}
