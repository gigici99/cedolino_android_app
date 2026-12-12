import type { SQLiteDatabase } from 'expo-sqlite';
import { BUILTIN_CCNL } from '@/data/ccnl';
import { deleteCcnlTemplateRow, listCcnlTemplateRows, saveCcnlTemplateRow } from '@/db/repo';
import { parseTemplate, type CcnlTemplate } from '@/lib/ccnl';

/** Modelli disponibili: prima quelli personali (possono derivare da un modello dell'app), poi quelli inclusi. */
export async function loadCcnlTemplates(db: SQLiteDatabase): Promise<CcnlTemplate[]> {
  const rows = await listCcnlTemplateRows(db);
  const custom = rows
    .map((r) => parseTemplate(r.data))
    .filter((t): t is CcnlTemplate => !!t)
    .map((t) => ({ ...t, custom: true }));
  return [...custom, ...BUILTIN_CCNL];
}

export async function findCcnlTemplate(db: SQLiteDatabase, id: string | null | undefined) {
  if (!id) return null;
  return (await loadCcnlTemplates(db)).find((t) => t.id === id) ?? null;
}

export async function saveCustomTemplate(db: SQLiteDatabase, t: CcnlTemplate) {
  const data: CcnlTemplate = { ...t, custom: true };
  await saveCcnlTemplateRow(db, { id: t.id, name: t.name, data: JSON.stringify(data), base_id: t.base_id ?? null });
}

export const deleteCustomTemplate = deleteCcnlTemplateRow;

/** Copia modificabile di un modello (dell'app o personale). */
export function duplicateTemplate(t: CcnlTemplate): CcnlTemplate {
  return {
    ...JSON.parse(JSON.stringify(t)),
    id: `custom-${Date.now().toString(36)}`,
    name: `${t.name} (personale)`,
    custom: true,
    base_id: t.custom ? t.base_id ?? null : t.id,
  };
}

export function emptyTemplate(): CcnlTemplate {
  return {
    id: `custom-${Date.now().toString(36)}`,
    name: 'Nuovo contratto',
    monthly_payments: 13,
    weekly_hours: 40,
    work_days: 5,
    vacation_days: 20,
    rol_hours: null,
    ex_holiday_hours: null,
    levels: [],
    special_leaves: [],
    sources: [],
    custom: true,
  };
}
