import type { SQLiteDatabase } from 'expo-sqlite';
import { todayYmd } from '@/lib/dates';

// ---------- Tipi ----------

export type Company = {
  id: number;
  name: string;
  vat: string | null;
  notes: string | null;
};

export type ContractType = 'indeterminato' | 'determinato' | 'apprendistato' | 'altro';
export type TfrDestination = 'azienda' | 'fondo';

export type Contract = {
  id: number;
  company_id: number;
  role: string | null;
  ccnl: string | null;
  level: string | null;
  contract_type: ContractType;
  start_date: string;
  end_date: string | null;
  ral: number;
  monthly_payments: number;
  weekly_hours: number;
  work_days: string;
  vacation_days_year: number;
  permit_hours_year: number;
  patron_day: string | null;
  patron_name: string | null;
  tfr_destination: TfrDestination;
  notes: string | null;
  /** JSON degli scaglioni di apprendistato, vedi lib/calc parseApprenticeSteps */
  apprentice_steps: string | null;
  /** JSON degli aumenti CCNL, vedi lib/calc parseRalIncreases */
  ral_increases: string | null;
  /** Fondo pensione (se tfr_destination = 'fondo') */
  pension_fund: string | null;
  /** Data di adesione al fondo: prima di questa data il TFR resta in azienda. Vuota = dall'inizio del contratto. */
  pension_start: string | null;
  /** Contributo dell'aderente, % sul lordo */
  pension_employee_pct: number | null;
  /** Contributo del datore, % sul lordo */
  pension_employer_pct: number | null;
  /** Contributo del datore, € fissi al mese (in aggiunta o in alternativa alla %) */
  pension_employer_fixed: number | null;
  /** Id del modello CCNL usato per precompilare (incluso nell'app o personale) */
  ccnl_id: string | null;
  /** JSON dei permessi speciali del contratto, vedi lib/ccnl SpecialLeave */
  special_leaves: string | null;
};

export type ContractWithCompany = Contract & { company_name: string };

export type PayslipKind = 'mensile' | 'tredicesima' | 'quattordicesima' | 'altro';

export type Payslip = {
  id: number;
  contract_id: number;
  year: number;
  month: number;
  kind: PayslipKind;
  gross: number;
  net: number;
  social_contrib: number | null;
  irpef: number | null;
  /** Totale addizionali (= regionale + comunale + acconto comunale, o importo unico nei cedolini vecchi). */
  local_taxes: number | null;
  regional_tax: number | null;
  municipal_tax: number | null;
  municipal_advance: number | null;
  tfr_quota: number | null;
  /** Fondo pensione: contributo aderente, datore, versamenti volontari extra (importi del cedolino) */
  fund_employee: number | null;
  fund_employer: number | null;
  fund_voluntary: number | null;
  worked_days: number | null;
  worked_hours: number | null;
  overtime_hours: number | null;
  vacation_accrued: number | null;
  vacation_taken: number | null;
  permit_accrued: number | null;
  permit_taken: number | null;
  holidays_enjoyed: number | null;
  holidays_not_enjoyed: number | null;
  holidays_worked: number | null;
  notes: string | null;
};

export type PayslipRow = Payslip & { company_name: string };

export type PayslipItem = {
  id?: number;
  payslip_id?: number;
  description: string;
  kind: 'competenza' | 'trattenuta';
  quantity: number | null;
  amount: number;
};

export type AttendanceType =
  | 'ferie'
  | 'permesso'
  | 'malattia'
  | 'smart'
  | 'lavoro_festivo'
  | 'straordinario'
  | 'assenza'
  | 'permesso_speciale';

export type Attendance = {
  id: number;
  contract_id: number;
  date: string;
  type: AttendanceType;
  hours: number | null;
  note: string | null;
  /** Per i permessi speciali: chiave del permesso (vedi contracts.special_leaves) */
  leave_key?: string | null;
};

export type LeaveBalance = { contract_id: number; year: number; vacation_carry: number; permit_carry: number };

export type TfrMovementType = 'iniziale' | 'rivalutazione' | 'anticipo' | 'liquidazione';
export type TfrMovement = {
  id: number;
  company_id: number;
  date: string;
  type: TfrMovementType;
  amount: number;
  note: string | null;
};

export type Holiday = { date: string; name: string; year: number; source: string };

// ---------- Settings ----------

export async function getSetting(db: SQLiteDatabase, key: string): Promise<string | null> {
  const r = await db.getFirstAsync<{ value: string | null }>('SELECT value FROM settings WHERE key = ?', key);
  return r?.value ?? null;
}

export async function setSetting(db: SQLiteDatabase, key: string, value: string | null) {
  await db.runAsync(
    'INSERT INTO settings(key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value',
    key,
    value
  );
}

// ---------- Aziende ----------

export function listCompanies(db: SQLiteDatabase) {
  return db.getAllAsync<Company>('SELECT id, name, vat, notes FROM companies ORDER BY name COLLATE NOCASE');
}

export function getCompany(db: SQLiteDatabase, id: number) {
  return db.getFirstAsync<Company>('SELECT id, name, vat, notes FROM companies WHERE id = ?', id);
}

export async function saveCompany(db: SQLiteDatabase, c: Omit<Company, 'id'> & { id?: number }): Promise<number> {
  if (c.id) {
    await db.runAsync('UPDATE companies SET name = ?, vat = ?, notes = ? WHERE id = ?', c.name, c.vat, c.notes, c.id);
    return c.id;
  }
  const r = await db.runAsync('INSERT INTO companies(name, vat, notes) VALUES (?, ?, ?)', c.name, c.vat, c.notes);
  return r.lastInsertRowId;
}

export async function deleteCompany(db: SQLiteDatabase, id: number) {
  await db.runAsync('DELETE FROM companies WHERE id = ?', id);
}

// ---------- Contratti ----------

const CONTRACT_COLS = `c.id, c.company_id, c.role, c.ccnl, c.level, c.contract_type, c.start_date, c.end_date, c.ral,
  c.monthly_payments, c.weekly_hours, c.work_days, c.vacation_days_year, c.permit_hours_year, c.patron_day,
  c.patron_name, c.tfr_destination, c.notes, c.apprentice_steps, c.ral_increases, c.pension_fund, c.pension_start,
  c.pension_employee_pct, c.pension_employer_pct, c.pension_employer_fixed, c.ccnl_id, c.special_leaves`;

export function listContracts(db: SQLiteDatabase, companyId?: number) {
  if (companyId != null) {
    return db.getAllAsync<ContractWithCompany>(
      `SELECT ${CONTRACT_COLS}, co.name AS company_name FROM contracts c JOIN companies co ON co.id = c.company_id
       WHERE c.company_id = ? ORDER BY c.start_date DESC`,
      companyId
    );
  }
  return db.getAllAsync<ContractWithCompany>(
    `SELECT ${CONTRACT_COLS}, co.name AS company_name FROM contracts c JOIN companies co ON co.id = c.company_id
     ORDER BY c.start_date DESC`
  );
}

export function getContract(db: SQLiteDatabase, id: number) {
  return db.getFirstAsync<ContractWithCompany>(
    `SELECT ${CONTRACT_COLS}, co.name AS company_name FROM contracts c JOIN companies co ON co.id = c.company_id
     WHERE c.id = ?`,
    id
  );
}

/** Contratto attivo oggi; in mancanza, il più recente. */
export async function getActiveContract(db: SQLiteDatabase): Promise<ContractWithCompany | null> {
  const today = todayYmd();
  const active = await db.getFirstAsync<ContractWithCompany>(
    `SELECT ${CONTRACT_COLS}, co.name AS company_name FROM contracts c JOIN companies co ON co.id = c.company_id
     WHERE c.start_date <= ? AND (c.end_date IS NULL OR c.end_date >= ?)
     ORDER BY c.start_date DESC LIMIT 1`,
    today,
    today
  );
  if (active) return active;
  return db.getFirstAsync<ContractWithCompany>(
    `SELECT ${CONTRACT_COLS}, co.name AS company_name FROM contracts c JOIN companies co ON co.id = c.company_id
     ORDER BY c.start_date DESC LIMIT 1`
  );
}

export async function saveContract(db: SQLiteDatabase, c: Omit<Contract, 'id'> & { id?: number }): Promise<number> {
  const vals = [
    c.company_id, c.role, c.ccnl, c.level, c.contract_type, c.start_date, c.end_date, c.ral, c.monthly_payments,
    c.weekly_hours, c.work_days, c.vacation_days_year, c.permit_hours_year, c.patron_day, c.patron_name,
    c.tfr_destination, c.notes, c.apprentice_steps, c.ral_increases, c.pension_fund ?? null, c.pension_start ?? null,
    c.pension_employee_pct ?? null, c.pension_employer_pct ?? null, c.pension_employer_fixed ?? null,
    c.ccnl_id ?? null, c.special_leaves ?? null,
  ];
  if (c.id) {
    await db.runAsync(
      `UPDATE contracts SET company_id = ?, role = ?, ccnl = ?, level = ?, contract_type = ?, start_date = ?, end_date = ?,
       ral = ?, monthly_payments = ?, weekly_hours = ?, work_days = ?, vacation_days_year = ?, permit_hours_year = ?,
       patron_day = ?, patron_name = ?, tfr_destination = ?, notes = ?, apprentice_steps = ?, ral_increases = ?,
       pension_fund = ?, pension_start = ?, pension_employee_pct = ?, pension_employer_pct = ?, pension_employer_fixed = ?,
       ccnl_id = ?, special_leaves = ? WHERE id = ?`,
      [...vals, c.id]
    );
    return c.id;
  }
  const r = await db.runAsync(
    `INSERT INTO contracts(company_id, role, ccnl, level, contract_type, start_date, end_date, ral, monthly_payments,
     weekly_hours, work_days, vacation_days_year, permit_hours_year, patron_day, patron_name, tfr_destination, notes,
     apprentice_steps, ral_increases, pension_fund, pension_start, pension_employee_pct, pension_employer_pct,
     pension_employer_fixed, ccnl_id, special_leaves)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    vals
  );
  return r.lastInsertRowId;
}

export async function deleteContract(db: SQLiteDatabase, id: number) {
  await db.runAsync('DELETE FROM contracts WHERE id = ?', id);
}

// ---------- Cedolini ----------

export function listPayslips(db: SQLiteDatabase, year: number) {
  return db.getAllAsync<PayslipRow>(
    `SELECT p.*, co.name AS company_name FROM payslips p
     JOIN contracts c ON c.id = p.contract_id JOIN companies co ON co.id = c.company_id
     WHERE p.year = ? ORDER BY p.month DESC, p.kind`,
    year
  );
}

export function listPayslipYears(db: SQLiteDatabase) {
  return db.getAllAsync<{ year: number }>('SELECT DISTINCT year FROM payslips ORDER BY year DESC');
}

type AccruedField = 'vacation_accrued' | 'permit_accrued';

/**
 * Cedolini del contratto con "maturate" pari a uno dei valori mensili dati (es. 20/12 = 1,67 precompilato
 * da versioni precedenti o da un vecchio valore del contratto). Tolleranza per l'arrotondamento a 2 decimali.
 */
export async function countPayslipsWithAccrued(
  db: SQLiteDatabase,
  contractId: number,
  field: AccruedField,
  monthlyValues: number[]
): Promise<number> {
  if (!monthlyValues.length) return 0;
  const cond = monthlyValues.map(() => `ABS(${field} - ?) < 0.006`).join(' OR ');
  const r = await db.getFirstAsync<{ n: number }>(
    `SELECT COUNT(*) AS n FROM payslips WHERE contract_id = ? AND ${field} IS NOT NULL AND (${cond})`,
    [contractId, ...monthlyValues]
  );
  return r?.n ?? 0;
}

/** Svuota le "maturate" di quei cedolini: da quel momento seguono il valore del contratto. */
export async function clearPayslipsAccrued(
  db: SQLiteDatabase,
  contractId: number,
  field: AccruedField,
  monthlyValues: number[]
) {
  if (!monthlyValues.length) return;
  const cond = monthlyValues.map(() => `ABS(${field} - ?) < 0.006`).join(' OR ');
  await db.runAsync(
    `UPDATE payslips SET ${field} = NULL WHERE contract_id = ? AND ${field} IS NOT NULL AND (${cond})`,
    [contractId, ...monthlyValues]
  );
}

/** Cedolini di un contratto in un anno (per saldo ferie/permessi). */
export function listContractPayslips(db: SQLiteDatabase, contractId: number, year: number) {
  return db.getAllAsync<Payslip>('SELECT * FROM payslips WHERE contract_id = ? AND year = ? ORDER BY month', contractId, year);
}

export function getPayslip(db: SQLiteDatabase, id: number) {
  return db.getFirstAsync<Payslip>('SELECT * FROM payslips WHERE id = ?', id);
}

export function getLastPayslip(db: SQLiteDatabase) {
  return db.getFirstAsync<PayslipRow>(
    `SELECT p.*, co.name AS company_name FROM payslips p
     JOIN contracts c ON c.id = p.contract_id JOIN companies co ON co.id = c.company_id
     ORDER BY p.year DESC, p.month DESC, p.id DESC LIMIT 1`
  );
}

/** Ultimo cedolino di un contratto precedente al mese indicato (per copiare le voci ricorrenti). */
export function getPreviousPayslip(db: SQLiteDatabase, contractId: number, year: number, month: number) {
  return db.getFirstAsync<Payslip>(
    `SELECT * FROM payslips WHERE contract_id = ? AND (year * 100 + month) < ?
     ORDER BY year DESC, month DESC, CASE kind WHEN 'mensile' THEN 0 ELSE 1 END, id DESC LIMIT 1`,
    contractId,
    year * 100 + month
  );
}

export function findPayslip(db: SQLiteDatabase, contractId: number, year: number, month: number, kind: PayslipKind) {
  return db.getFirstAsync<Payslip>(
    'SELECT * FROM payslips WHERE contract_id = ? AND year = ? AND month = ? AND kind = ?',
    contractId,
    year,
    month,
    kind
  );
}

export function listPayslipItems(db: SQLiteDatabase, payslipId: number) {
  return db.getAllAsync<PayslipItem>('SELECT * FROM payslip_items WHERE payslip_id = ? ORDER BY id', payslipId);
}

const PAYSLIP_FIELDS = [
  'contract_id', 'year', 'month', 'kind', 'gross', 'net', 'social_contrib', 'irpef', 'local_taxes', 'tfr_quota',
  'worked_days', 'worked_hours', 'overtime_hours', 'vacation_accrued', 'vacation_taken', 'permit_accrued',
  'permit_taken', 'holidays_enjoyed', 'holidays_not_enjoyed', 'holidays_worked', 'notes',
  'regional_tax', 'municipal_tax', 'municipal_advance', 'fund_employee', 'fund_employer', 'fund_voluntary',
] as const;

export async function savePayslip(
  db: SQLiteDatabase,
  p: Omit<Payslip, 'id'> & { id?: number },
  items: PayslipItem[]
): Promise<number> {
  let id = p.id ?? 0;
  await db.withTransactionAsync(async () => {
    const vals = PAYSLIP_FIELDS.map((f) => p[f] ?? null);
    if (id) {
      await db.runAsync(
        `UPDATE payslips SET ${PAYSLIP_FIELDS.map((f) => `${f} = ?`).join(', ')} WHERE id = ?`,
        [...vals, id]
      );
    } else {
      const r = await db.runAsync(
        `INSERT INTO payslips(${PAYSLIP_FIELDS.join(', ')}) VALUES (${PAYSLIP_FIELDS.map(() => '?').join(', ')})`,
        vals
      );
      id = r.lastInsertRowId;
    }
    await db.runAsync('DELETE FROM payslip_items WHERE payslip_id = ?', id);
    for (const it of items) {
      await db.runAsync(
        'INSERT INTO payslip_items(payslip_id, description, kind, quantity, amount) VALUES (?, ?, ?, ?, ?)',
        id,
        it.description,
        it.kind,
        it.quantity,
        it.amount
      );
    }
  });
  return id;
}

export async function deletePayslip(db: SQLiteDatabase, id: number) {
  await db.runAsync('DELETE FROM payslips WHERE id = ?', id);
}

// ---------- Totali / riepiloghi ----------

export type Totals = {
  count: number;
  gross: number;
  net: number;
  social: number;
  irpef: number;
  local: number;
  regional: number;
  municipal: number;
  advance: number;
  tfr: number;
};

const TOTALS_SELECT = `COUNT(*) AS count, COALESCE(SUM(p.gross),0) AS gross, COALESCE(SUM(p.net),0) AS net,
  COALESCE(SUM(p.social_contrib),0) AS social, COALESCE(SUM(p.irpef),0) AS irpef,
  COALESCE(SUM(p.local_taxes),0) AS local, COALESCE(SUM(p.regional_tax),0) AS regional,
  COALESCE(SUM(p.municipal_tax),0) AS municipal, COALESCE(SUM(p.municipal_advance),0) AS advance,
  COALESCE(SUM(p.tfr_quota),0) AS tfr`;

/** Somme dei cedolini in un intervallo anno-mese (estremi inclusi, formato 202601). */
export async function getTotals(
  db: SQLiteDatabase,
  opts: { fromYm?: number; toYm?: number; companyId?: number; contractId?: number } = {}
): Promise<Totals> {
  const where: string[] = [];
  const params: number[] = [];
  if (opts.fromYm != null) { where.push('(p.year * 100 + p.month) >= ?'); params.push(opts.fromYm); }
  if (opts.toYm != null) { where.push('(p.year * 100 + p.month) <= ?'); params.push(opts.toYm); }
  if (opts.companyId != null) { where.push('c.company_id = ?'); params.push(opts.companyId); }
  if (opts.contractId != null) { where.push('p.contract_id = ?'); params.push(opts.contractId); }
  const r = await db.getFirstAsync<Totals>(
    `SELECT ${TOTALS_SELECT} FROM payslips p JOIN contracts c ON c.id = p.contract_id
     ${where.length ? 'WHERE ' + where.join(' AND ') : ''}`,
    params
  );
  return r ?? { count: 0, gross: 0, net: 0, social: 0, irpef: 0, local: 0, regional: 0, municipal: 0, advance: 0, tfr: 0 };
}

export function getMonthlySeries(db: SQLiteDatabase, year: number) {
  return db.getAllAsync<{ month: number; gross: number; net: number }>(
    `SELECT month, SUM(gross) AS gross, SUM(net) AS net FROM payslips WHERE year = ? GROUP BY month ORDER BY month`,
    year
  );
}

export function getTotalsByCompany(db: SQLiteDatabase, toYm?: number) {
  return db.getAllAsync<Totals & { company_id: number; name: string; first_ym: number | null; last_ym: number | null }>(
    `SELECT co.id AS company_id, co.name AS name, ${TOTALS_SELECT},
       MIN(p.year * 100 + p.month) AS first_ym, MAX(p.year * 100 + p.month) AS last_ym
     FROM companies co
     LEFT JOIN contracts c ON c.company_id = co.id
     LEFT JOIN payslips p ON p.contract_id = c.id ${toYm != null ? 'AND (p.year * 100 + p.month) <= ?' : ''}
     GROUP BY co.id ORDER BY last_ym DESC, co.name`,
    toYm != null ? [toYm] : []
  );
}

// ---------- Presenze ----------

export function listAttendance(db: SQLiteDatabase, contractId: number, from: string, to: string) {
  return db.getAllAsync<Attendance>(
    'SELECT * FROM attendance WHERE contract_id = ? AND date >= ? AND date <= ? ORDER BY date',
    contractId,
    from,
    to
  );
}

export async function setAttendance(
  db: SQLiteDatabase,
  a: { contract_id: number; date: string; type: AttendanceType; hours: number | null; note: string | null; leave_key?: string | null }
) {
  await db.runAsync(
    `INSERT INTO attendance(contract_id, date, type, hours, note, leave_key) VALUES (?, ?, ?, ?, ?, ?)
     ON CONFLICT(contract_id, date) DO UPDATE SET type = excluded.type, hours = excluded.hours, note = excluded.note,
       leave_key = excluded.leave_key`,
    a.contract_id,
    a.date,
    a.type,
    a.hours,
    a.note,
    a.type === 'permesso_speciale' ? a.leave_key ?? null : null
  );
}

export async function clearAttendance(db: SQLiteDatabase, contractId: number, date: string) {
  await db.runAsync('DELETE FROM attendance WHERE contract_id = ? AND date = ?', contractId, date);
}

export async function getLeaveBalance(db: SQLiteDatabase, contractId: number, year: number): Promise<LeaveBalance> {
  const r = await db.getFirstAsync<LeaveBalance>(
    'SELECT * FROM leave_balances WHERE contract_id = ? AND year = ?',
    contractId,
    year
  );
  return r ?? { contract_id: contractId, year, vacation_carry: 0, permit_carry: 0 };
}

/** Tutte le correzioni dei residui per i contratti indicati (righe di leave_balances). */
export function listLeaveBalances(db: SQLiteDatabase, contractIds: number[]) {
  if (!contractIds.length) return Promise.resolve([] as LeaveBalance[]);
  return db.getAllAsync<LeaveBalance>(
    `SELECT * FROM leave_balances WHERE contract_id IN (${contractIds.map(() => '?').join(',')}) ORDER BY year`,
    contractIds
  );
}

/** Toglie la correzione del residuo per l'anno: torna il calcolo automatico. */
export async function clearLeaveBalances(db: SQLiteDatabase, contractIds: number[], year: number) {
  if (!contractIds.length) return;
  await db.runAsync(
    `DELETE FROM leave_balances WHERE year = ? AND contract_id IN (${contractIds.map(() => '?').join(',')})`,
    [year, ...contractIds]
  );
}

/** Ferie/permessi di tutti i contratti indicati: presenze (solo ferie e permessi) e campi dei cedolini. */
export async function listLeaveData(db: SQLiteDatabase, contractIds: number[]) {
  if (!contractIds.length) return { attendance: [] as Attendance[], payslips: [] as LeavePayslip[] };
  const ph = contractIds.map(() => '?').join(',');
  const [attendance, payslips] = await Promise.all([
    db.getAllAsync<Attendance>(
      `SELECT * FROM attendance WHERE contract_id IN (${ph}) AND type IN ('ferie', 'permesso') ORDER BY date`,
      contractIds
    ),
    db.getAllAsync<LeavePayslip>(
      `SELECT contract_id, year, month, vacation_accrued, vacation_taken, permit_accrued, permit_taken
       FROM payslips WHERE contract_id IN (${ph}) ORDER BY year, month`,
      contractIds
    ),
  ]);
  return { attendance, payslips };
}

export type LeavePayslip = Pick<
  Payslip,
  'contract_id' | 'year' | 'month' | 'vacation_accrued' | 'vacation_taken' | 'permit_accrued' | 'permit_taken'
>;

export async function setLeaveBalance(db: SQLiteDatabase, b: LeaveBalance) {
  await db.runAsync(
    `INSERT INTO leave_balances(contract_id, year, vacation_carry, permit_carry) VALUES (?, ?, ?, ?)
     ON CONFLICT(contract_id, year) DO UPDATE SET vacation_carry = excluded.vacation_carry, permit_carry = excluded.permit_carry`,
    b.contract_id,
    b.year,
    b.vacation_carry,
    b.permit_carry
  );
}

// ---------- TFR ----------

export function listTfrMovements(db: SQLiteDatabase) {
  return db.getAllAsync<TfrMovement & { company_name: string }>(
    `SELECT t.*, co.name AS company_name FROM tfr_movements t JOIN companies co ON co.id = t.company_id
     ORDER BY t.date DESC, t.id DESC`
  );
}

export function getTfrMovement(db: SQLiteDatabase, id: number) {
  return db.getFirstAsync<TfrMovement>('SELECT * FROM tfr_movements WHERE id = ?', id);
}

export async function saveTfrMovement(db: SQLiteDatabase, m: Omit<TfrMovement, 'id'> & { id?: number }) {
  if (m.id) {
    await db.runAsync(
      'UPDATE tfr_movements SET company_id = ?, date = ?, type = ?, amount = ?, note = ? WHERE id = ?',
      m.company_id, m.date, m.type, m.amount, m.note, m.id
    );
    return m.id;
  }
  const r = await db.runAsync(
    'INSERT INTO tfr_movements(company_id, date, type, amount, note) VALUES (?, ?, ?, ?, ?)',
    m.company_id, m.date, m.type, m.amount, m.note
  );
  return r.lastInsertRowId;
}

export async function deleteTfrMovement(db: SQLiteDatabase, id: number) {
  await db.runAsync('DELETE FROM tfr_movements WHERE id = ?', id);
}

/** Righe dei cedolini utili per TFR e fondo pensione, con contratto e azienda. */
export type TfrPayslipRow = {
  contract_id: number;
  company_id: number;
  company_name: string;
  year: number;
  month: number;
  kind: PayslipKind;
  gross: number;
  tfr_quota: number | null;
  fund_employee: number | null;
  fund_employer: number | null;
  fund_voluntary: number | null;
};

export function listTfrPayslipRows(db: SQLiteDatabase) {
  return db.getAllAsync<TfrPayslipRow>(
    `SELECT p.contract_id, c.company_id, co.name AS company_name, p.year, p.month, p.kind, p.gross, p.tfr_quota,
       p.fund_employee, p.fund_employer, p.fund_voluntary
     FROM payslips p JOIN contracts c ON c.id = p.contract_id JOIN companies co ON co.id = c.company_id
     ORDER BY p.year, p.month, p.id`
  );
}

export type TfrSummary = {
  company_id: number;
  name: string;
  destination: string | null;
  /** Quote rimaste in azienda */
  quotas: number;
  /** Quote versate al fondo pensione (dalla data di adesione) */
  fund: number;
  initial: number;
  revaluations: number;
  advances: number;
  settlements: number;
  /** Maturato totale = quote (azienda + fondo) + iniziale + rivalutazioni */
  accrued: number;
  /** Ancora in azienda = quote in azienda + iniziale + rivalutazioni - anticipi - liquidazioni */
  balance: number;
};

/** Condizione SQL (alias p = payslips, c = contracts): quota TFR del cedolino versata al fondo. Stessa regola di lib/tfr tfrGoesToFund. */
const TFR_TO_FUND = `c.tfr_destination = 'fondo' AND (c.pension_start IS NULL OR c.pension_start = ''
  OR (p.year * 100 + p.month) >= CAST(substr(c.pension_start, 1, 4) || substr(c.pension_start, 6, 2) AS INTEGER))`;

export async function getTfrSummary(db: SQLiteDatabase): Promise<TfrSummary[]> {
  const rows = await db.getAllAsync<Omit<TfrSummary, 'accrued' | 'balance'>>(
    `SELECT co.id AS company_id, co.name AS name,
       (SELECT c2.tfr_destination FROM contracts c2 WHERE c2.company_id = co.id ORDER BY c2.start_date DESC LIMIT 1) AS destination,
       (SELECT COALESCE(SUM(p.tfr_quota),0) FROM payslips p JOIN contracts c ON c.id = p.contract_id
         WHERE c.company_id = co.id AND NOT (${TFR_TO_FUND})) AS quotas,
       (SELECT COALESCE(SUM(p.tfr_quota),0) FROM payslips p JOIN contracts c ON c.id = p.contract_id
         WHERE c.company_id = co.id AND (${TFR_TO_FUND})) AS fund,
       (SELECT COALESCE(SUM(amount),0) FROM tfr_movements t WHERE t.company_id = co.id AND t.type = 'iniziale') AS initial,
       (SELECT COALESCE(SUM(amount),0) FROM tfr_movements t WHERE t.company_id = co.id AND t.type = 'rivalutazione') AS revaluations,
       (SELECT COALESCE(SUM(amount),0) FROM tfr_movements t WHERE t.company_id = co.id AND t.type = 'anticipo') AS advances,
       (SELECT COALESCE(SUM(amount),0) FROM tfr_movements t WHERE t.company_id = co.id AND t.type = 'liquidazione') AS settlements
     FROM companies co ORDER BY co.name COLLATE NOCASE`
  );
  return rows.map((r) => {
    const accrued = r.quotas + r.fund + r.initial + r.revaluations;
    return { ...r, accrued, balance: r.quotas + r.initial + r.revaluations - r.advances - r.settlements };
  });
}

// ---------- Festività ----------

export function listHolidays(db: SQLiteDatabase, year: number) {
  return db.getAllAsync<Holiday>('SELECT * FROM holidays WHERE year = ? ORDER BY date', year);
}

export function listHolidaysBetween(db: SQLiteDatabase, from: string, to: string) {
  return db.getAllAsync<Holiday>('SELECT * FROM holidays WHERE date >= ? AND date <= ? ORDER BY date', from, to);
}

export function getNextHoliday(db: SQLiteDatabase) {
  return db.getFirstAsync<Holiday>('SELECT * FROM holidays WHERE date >= ? ORDER BY date LIMIT 1', todayYmd());
}

// ---------- Modelli CCNL personali ----------

export type CcnlTemplateRow = { id: string; name: string; data: string; base_id: string | null; updated_at: string | null };

export function listCcnlTemplateRows(db: SQLiteDatabase) {
  return db.getAllAsync<CcnlTemplateRow>('SELECT * FROM ccnl_templates ORDER BY name COLLATE NOCASE');
}

export async function saveCcnlTemplateRow(db: SQLiteDatabase, r: Omit<CcnlTemplateRow, 'updated_at'>) {
  await db.runAsync(
    `INSERT INTO ccnl_templates(id, name, data, base_id, updated_at) VALUES (?, ?, ?, ?, ?)
     ON CONFLICT(id) DO UPDATE SET name = excluded.name, data = excluded.data, base_id = excluded.base_id,
       updated_at = excluded.updated_at`,
    r.id,
    r.name,
    r.data,
    r.base_id,
    new Date().toISOString()
  );
}

export async function deleteCcnlTemplateRow(db: SQLiteDatabase, id: string) {
  await db.runAsync('DELETE FROM ccnl_templates WHERE id = ?', id);
}
