import type { Attendance, Contract, LeaveBalance, LeavePayslip } from '@/db/repo';
import { dailyHours, leaveStatus, monthsActive, type LeaveBucket } from '@/lib/calc';
import { currentYearMonth } from '@/lib/dates';

/**
 * Storico ferie e permessi per anno, per un'azienda (uno o più contratti in sequenza, es. promozioni).
 * Il residuo di ogni anno è il saldo di fine anno precedente (calcolo a catena), salvo correzione dell'utente
 * (righe di leave_balances, comprese quelle inserite prima di questa funzione). Cambiando azienda si riparte da zero:
 * le ferie non godute vengono liquidate.
 */

export type LeaveYearBucket = LeaveBucket & {
  /** Residuo corretto a mano per questo anno */
  carryManual: boolean;
  /** Residuo che avrebbe il calcolo automatico (utile per confronto quando corretto a mano) */
  carryAuto: number;
  /** Saldo a fine anno (residuo + maturate a fine anno − godute) = residuo dell'anno dopo */
  yearEnd: number;
};

export type LeaveYear = {
  year: number;
  vacation: LeaveYearBucket;
  permits: LeaveYearBucket;
  dailyHours: number;
  payslipMonths: number;
  /** Anno passato (dati completi), corrente o futuro */
  when: 'passato' | 'corrente' | 'futuro';
};

const activeInYear = (c: Pick<Contract, 'start_date' | 'end_date'>, y: number) =>
  c.start_date <= `${y}-12-31` && (!c.end_date || c.end_date >= `${y}-01-01`);

export function leaveHistory(
  contracts: Contract[],
  attendance: Attendance[],
  payslips: LeavePayslip[],
  overrides: LeaveBalance[],
  toYear?: number
): LeaveYear[] {
  if (!contracts.length) return [];
  const now = currentYearMonth();
  const firstYear = Math.min(...contracts.map((c) => Number(c.start_date.slice(0, 4))));
  const lastData = Math.max(
    now.year,
    ...payslips.map((p) => p.year),
    ...attendance.map((a) => Number(a.date.slice(0, 4))),
    ...overrides.map((o) => o.year)
  );
  const last = Math.max(toYear ?? lastData, firstYear);
  // contratto più recente prima: in caso di più correzioni nello stesso anno vale la sua
  const byRecent = [...contracts].sort((a, b) => b.start_date.localeCompare(a.start_date));

  const out: LeaveYear[] = [];
  let prevV = 0;
  let prevP = 0;
  for (let y = firstYear; y <= last; y++) {
    const inYear = byRecent.filter(
      (c) =>
        activeInYear(c, y) ||
        payslips.some((p) => p.contract_id === c.id && p.year === y) ||
        attendance.some((a) => a.contract_id === c.id && a.date.startsWith(`${y}-`))
    );
    let vAcc = 0, vEnd = 0, vTaken = 0, pAcc = 0, pEnd = 0, pTaken = 0, payslipMonths = 0;
    for (const c of inYear) {
      const s = leaveStatus(
        c,
        y,
        { vacation: 0, permits: 0 },
        attendance.filter((a) => a.contract_id === c.id && a.date.startsWith(`${y}-`)),
        payslips.filter((p) => p.contract_id === c.id && p.year === y)
      );
      vAcc += s.vacation.accrued;
      vEnd += s.vacation.accruedYearEnd;
      vTaken += s.vacation.taken;
      pAcc += s.permits.accrued;
      pEnd += s.permits.accruedYearEnd;
      pTaken += s.permits.taken;
      payslipMonths += s.payslipMonths;
    }
    const ov = byRecent.map((c) => overrides.find((o) => o.contract_id === c.id && o.year === y)).find(Boolean);
    const r2 = (n: number) => Math.round(n * 100) / 100;
    const bucket = (auto: number, manual: number | undefined, acc: number, end: number, taken: number): LeaveYearBucket => {
      const carry = manual ?? auto;
      return {
        carry,
        carryAuto: auto,
        carryManual: manual != null,
        accrued: acc,
        accruedYearEnd: end,
        taken,
        available: r2(carry + acc - taken),
        yearEnd: r2(carry + end - taken),
      };
    };
    const vacation = bucket(prevV, ov?.vacation_carry, vAcc, vEnd, vTaken);
    const permits = bucket(prevP, ov?.permit_carry, pAcc, pEnd, pTaken);
    const dhContract = inYear[0] ?? byRecent[0];
    out.push({
      year: y,
      vacation,
      permits,
      dailyHours: dailyHours(dhContract),
      payslipMonths,
      when: y < now.year ? 'passato' : y === now.year ? 'corrente' : 'futuro',
    });
    prevV = vacation.yearEnd;
    prevP = permits.yearEnd;
  }
  return out;
}

/**
 * Riporto (residuo al 1° gennaio) da salvare per l'anno di `date` perché il residuo a quella data sia quello indicato
 * dall'utente (es. dall'ultimo cedolino): riporto = residuo − maturato fino al mese di `date` + goduto fino a `date`.
 * Serve a chi inizia a usare l'app a metà anno con anni di servizio alle spalle.
 */
export function carryForBalanceAt(
  contracts: Contract[],
  attendance: Attendance[],
  payslips: LeavePayslip[],
  date: string,
  residual: { vacation: number | null; permits: number | null }
): { vacation: number | null; permits: number | null } {
  const year = Number(date.slice(0, 4));
  const month = Number(date.slice(5, 7));
  let vAcc = 0, pAcc = 0, vTaken = 0, pTaken = 0;
  const sum = (list: LeavePayslip[], k: 'vacation_accrued' | 'vacation_taken' | 'permit_accrued' | 'permit_taken') => {
    const v = list.map((p) => p[k]).filter((x): x is number => x != null);
    return v.length ? v.reduce((a, b) => a + b, 0) : null;
  };
  for (const c of contracts) {
    const dh = dailyHours(c);
    for (let m = 1; m <= month; m++) {
      const ps = payslips.filter((p) => p.contract_id === c.id && p.year === year && p.month === m);
      const active = monthsActive(c, year, m) - monthsActive(c, year, m - 1) > 0;
      vAcc += sum(ps, 'vacation_accrued') ?? (active ? c.vacation_days_year / 12 : 0);
      pAcc += sum(ps, 'permit_accrued') ?? (active ? c.permit_hours_year / 12 : 0);
      const att = attendance.filter(
        (a) => a.contract_id === c.id && a.date <= date && a.date.startsWith(`${year}-${String(m).padStart(2, '0')}`)
      );
      vTaken += sum(ps, 'vacation_taken') ?? att.filter((a) => a.type === 'ferie').reduce((s, a) => s + (a.hours ? a.hours / dh : 1), 0);
      pTaken += sum(ps, 'permit_taken') ?? att.filter((a) => a.type === 'permesso').reduce((s, a) => s + (a.hours ?? dh), 0);
    }
  }
  const r2 = (n: number) => Math.round(n * 100) / 100;
  return {
    vacation: residual.vacation == null ? null : r2(residual.vacation - vAcc + vTaken),
    permits: residual.permits == null ? null : r2(residual.permits - pAcc + pTaken),
  };
}

/** Anni precedenti alla prima correzione e senza dati (cedolini/presenze): non tracciati nell'app, si nascondono. */
export function dropUntrackedYears(
  history: LeaveYear[],
  overrides: LeaveBalance[],
  attendance: Attendance[],
  payslips: LeavePayslip[]
): LeaveYear[] {
  if (!overrides.length) return history;
  const first = Math.min(...overrides.map((o) => o.year));
  const hasData = (y: number) => payslips.some((p) => p.year === y) || attendance.some((a) => a.date.startsWith(`${y}-`));
  return history.filter((h) => h.year >= first || hasData(h.year));
}
