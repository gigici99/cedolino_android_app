import type { SQLiteDatabase } from 'expo-sqlite';
import { listContracts, listLeaveBalances, listLeaveData, type Contract } from '@/db/repo';
import { leaveHistory } from '@/lib/leave';

/** Storico ferie/permessi dell'azienda del contratto (tutti i suoi contratti in sequenza). */
export async function loadLeaveHistory(db: SQLiteDatabase, contract: Pick<Contract, 'company_id'>, toYear?: number) {
  const contracts = await listContracts(db, contract.company_id);
  const ids = contracts.map((c) => c.id);
  const [{ attendance, payslips }, overrides] = await Promise.all([listLeaveData(db, ids), listLeaveBalances(db, ids)]);
  return { contractIds: ids, history: leaveHistory(contracts, attendance, payslips, overrides, toYear) };
}
