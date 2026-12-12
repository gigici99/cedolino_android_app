import type { SQLiteDatabase } from 'expo-sqlite';
import { listContracts, listLeaveBalances, listLeaveData, type Contract } from '@/db/repo';
import { carryForBalanceAt, dropUntrackedYears, leaveHistory } from '@/lib/leave';

/** Storico ferie/permessi dell'azienda del contratto (tutti i suoi contratti in sequenza). */
export async function loadLeaveHistory(db: SQLiteDatabase, contract: Pick<Contract, 'company_id'>, toYear?: number) {
  const contracts = await listContracts(db, contract.company_id);
  const ids = contracts.map((c) => c.id);
  const [{ attendance, payslips }, overrides] = await Promise.all([listLeaveData(db, ids), listLeaveBalances(db, ids)]);
  const history = dropUntrackedYears(leaveHistory(contracts, attendance, payslips, overrides, toYear), overrides, attendance, payslips);
  return { contractIds: ids, history };
}

/** Riporto per l'anno di `date` dato il residuo a quella data (tutti i contratti dell'azienda attivi in quell'anno). */
export async function computeInitialCarry(
  db: SQLiteDatabase,
  contract: Pick<Contract, 'company_id'>,
  date: string,
  residual: { vacation: number | null; permits: number | null }
) {
  const year = Number(date.slice(0, 4));
  const contracts = (await listContracts(db, contract.company_id)).filter(
    (c) => c.start_date <= `${year}-12-31` && (!c.end_date || c.end_date >= `${year}-01-01`)
  );
  const { attendance, payslips } = await listLeaveData(db, contracts.map((c) => c.id));
  return carryForBalanceAt(contracts, attendance, payslips, date, residual);
}
