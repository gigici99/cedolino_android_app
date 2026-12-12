import type { SQLiteDatabase } from 'expo-sqlite';
import { listCompanies, listContracts, listTfrMovements, listTfrPayslipRows } from '@/db/repo';
import { buildTfrEntries } from '@/lib/tfr';

/** Carica tutto il necessario per TFR e fondo pensione (usato da Home, Riepilogo e schermata TFR). */
export async function loadTfrData(db: SQLiteDatabase) {
  const [companies, contracts, rows, movements] = await Promise.all([
    listCompanies(db),
    listContracts(db),
    listTfrPayslipRows(db),
    listTfrMovements(db),
  ]);
  return { companies, contracts, rows, movements, entries: buildTfrEntries(rows, contracts, movements) };
}

export type TfrData = Awaited<ReturnType<typeof loadTfrData>>;
