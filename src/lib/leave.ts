import type { Attendance, Contract, LeaveBalance, LeavePayslip } from '@/db/repo';
import { dailyHours, leaveStatus, type LeaveBucket } from '@/lib/calc';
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
