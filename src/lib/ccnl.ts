import type { Contract } from '@/db/repo';
import type { RalIncrease } from '@/lib/calc';

/**
 * Modelli CCNL: dati di riferimento per precompilare il contratto. Quelli inclusi nell'app stanno in src/data/ccnl.ts
 * (con fonti e data di validità); quelli personali dell'utente nella tabella ccnl_templates (JSON nello stesso formato).
 * I valori precompilati restano modificabili nel contratto: il modello è solo un punto di partenza.
 */

export type CcnlLevel = {
  code: string;
  name: string;
  /** Minimo tabellare mensile lordo (paga base), null se non disponibile */
  monthly_minimum: number | null;
};

export type LeaveUnit = 'giorni' | 'ore';
export type LeavePer = 'evento' | 'anno' | 'mese' | 'triennio';

export type SpecialLeave = {
  key: string;
  label: string;
  /** Quantità spettante (null = "il tempo necessario", es. seggio elettorale) */
  amount: number | null;
  unit: LeaveUnit;
  paid: boolean;
  per: LeavePer;
  note?: string;
  /** Origine: legge o CCNL */
  source?: 'legge' | 'ccnl';
};

export type CcnlSource = { url: string; title?: string; covers?: string };

export type CcnlTemplate = {
  id: string;
  name: string;
  full_name?: string | null;
  signatories?: string | null;
  cnel_code?: string | null;
  validity?: { from?: string | null; to?: string | null } | null;
  last_renewal?: string | null;
  monthly_payments: number | null;
  weekly_hours: number | null;
  work_days: number | null;
  vacation_days: number | null;
  vacation_note?: string | null;
  rol_hours: number | null;
  ex_holiday_hours: number | null;
  permits_note?: string | null;
  levels: CcnlLevel[];
  minimums_valid_from?: string | null;
  /** Tranche future già firmate: dalla data indicata i minimi per livello */
  minimum_steps?: { from: string; levels: Record<string, number> }[] | null;
  minimums_note?: string | null;
  pension_fund?: {
    name: string | null;
    employee_pct: number | null;
    employer_pct: number | null;
    base?: string | null;
    note?: string | null;
  } | null;
  special_leaves: SpecialLeave[];
  sources: CcnlSource[];
  confidence?: 'alta' | 'media' | 'bassa' | null;
  notes?: string | null;
  /** Solo modelli personali */
  custom?: boolean;
  base_id?: string | null;
};

/**
 * Permessi previsti dalla legge per tutti i lavoratori dipendenti (il CCNL può migliorarli: in quel caso
 * vale la voce del CCNL con la stessa chiave).
 */
export const LEGAL_LEAVES: SpecialLeave[] = [
  {
    key: 'donazione_sangue',
    label: 'Donazione sangue / emocomponenti',
    amount: 1,
    unit: 'giorni',
    paid: true,
    per: 'evento',
    source: 'legge',
    note: 'Giornata della donazione retribuita (L. 219/2005, art. 8).',
  },
  {
    key: 'donazione_midollo',
    label: 'Donazione midollo osseo',
    amount: null,
    unit: 'giorni',
    paid: true,
    per: 'evento',
    source: 'legge',
    note: 'Giornate necessarie per prelievo e accertamenti, retribuite (L. 52/2001).',
  },
  {
    key: 'lutto',
    label: 'Lutto / grave infermità familiare',
    amount: 3,
    unit: 'giorni',
    paid: true,
    per: 'anno',
    source: 'legge',
    note: '3 giorni lavorativi l’anno per decesso o grave infermità di coniuge, parente entro il 2° grado o convivente (L. 53/2000, art. 4).',
  },
  {
    key: 'legge104',
    label: 'Permessi L. 104/1992',
    amount: 3,
    unit: 'giorni',
    paid: true,
    per: 'mese',
    source: 'legge',
    note: '3 giorni al mese (anche frazionabili in ore) per assistenza a familiare con disabilità grave; indennizzati INPS (L. 104/1992, art. 33).',
  },
  {
    key: 'seggio',
    label: 'Seggio elettorale',
    amount: null,
    unit: 'giorni',
    paid: true,
    per: 'evento',
    source: 'legge',
    note: 'Giorni delle operazioni elettorali; festivi o non lavorativi recuperati con riposo o retribuzione (L. 53/1990, art. 11).',
  },
];

export function parseTemplate(json: string | null | undefined): CcnlTemplate | null {
  if (!json) return null;
  try {
    const t = JSON.parse(json) as CcnlTemplate;
    return t && typeof t.id === 'string' && Array.isArray(t.levels) ? { ...t, special_leaves: t.special_leaves ?? [], sources: t.sources ?? [] } : null;
  } catch {
    return null;
  }
}

export function parseSpecialLeaves(json: string | null | undefined): SpecialLeave[] {
  if (!json) return [];
  try {
    const v = JSON.parse(json);
    return Array.isArray(v) ? v.filter((x) => x && typeof x.key === 'string' && typeof x.label === 'string') : [];
  } catch {
    return [];
  }
}

/** Permessi del CCNL + quelli di legge non già coperti dal CCNL (stessa chiave). */
export function mergeLeaves(ccnlLeaves: SpecialLeave[]): SpecialLeave[] {
  const keys = new Set(ccnlLeaves.map((l) => l.key));
  return [...ccnlLeaves.map((l) => ({ source: 'ccnl' as const, ...l })), ...LEGAL_LEAVES.filter((l) => !keys.has(l.key))];
}

/** Minimo mensile di un livello alla data indicata (tiene conto delle tranche già firmate). */
export function minimumAt(t: CcnlTemplate, levelCode: string, date: string): number | null {
  let value = t.levels.find((l) => l.code === levelCode)?.monthly_minimum ?? null;
  for (const s of [...(t.minimum_steps ?? [])].sort((a, b) => a.from.localeCompare(b.from))) {
    if (s.from <= date && s.levels[levelCode] != null) value = s.levels[levelCode];
  }
  return value;
}

export type ContractPrefill = Partial<
  Pick<
    Contract,
    | 'ccnl' | 'level' | 'weekly_hours' | 'monthly_payments' | 'vacation_days_year' | 'permit_hours_year' | 'ral'
    | 'pension_fund' | 'pension_employee_pct' | 'pension_employer_pct' | 'work_days'
  >
> & {
  ral_increases: RalIncrease[];
  special_leaves: SpecialLeave[];
  /** Descrizione dei campi che verranno sovrascritti (per la conferma) */
  summary: string[];
  /** Avvisi da mostrare (dati mancanti, minimi non aggiornati...) */
  warnings: string[];
};

const WORK_DAYS: Record<number, string> = { 5: '1,2,3,4,5', 6: '1,2,3,4,5,6' };

/**
 * Valori da applicare al contratto scegliendo CCNL e livello.
 * RAL = minimo del livello alla data di inizio × mensilità; le tranche successive diventano "aumenti CCNL".
 */
export function buildPrefill(t: CcnlTemplate, levelCode: string | null, startDate: string): ContractPrefill {
  const p: ContractPrefill = { ral_increases: [], special_leaves: mergeLeaves(t.special_leaves ?? []), summary: [], warnings: [] };
  const fmt = (n: number) => n.toLocaleString('it-IT', { maximumFractionDigits: 2 });
  p.ccnl = t.name;
  if (t.weekly_hours != null) { p.weekly_hours = t.weekly_hours; p.summary.push(`Orario: ${fmt(t.weekly_hours)} h/settimana`); }
  if (t.work_days != null && WORK_DAYS[t.work_days]) { p.work_days = WORK_DAYS[t.work_days]; p.summary.push(`Giorni lavorativi: ${t.work_days} a settimana`); }
  if (t.monthly_payments != null) { p.monthly_payments = t.monthly_payments; p.summary.push(`Mensilità: ${t.monthly_payments}`); }
  if (t.vacation_days != null) { p.vacation_days_year = t.vacation_days; p.summary.push(`Ferie: ${fmt(t.vacation_days)} giorni/anno`); }
  if (t.vacation_days != null && t.work_days === 6) {
    p.warnings.push(`Ferie e settimana su 6 giorni come da CCNL: se lavori su 5 giorni imposta 5 giorni e ferie ${fmt(Math.round((t.vacation_days * 5) / 6 * 100) / 100)}.`);
  }
  if (t.rol_hours != null || t.ex_holiday_hours != null) {
    p.permit_hours_year = (t.rol_hours ?? 0) + (t.ex_holiday_hours ?? 0);
    p.summary.push(`Permessi: ${fmt(p.permit_hours_year)} h/anno (ROL ${fmt(t.rol_hours ?? 0)} + ex festività ${fmt(t.ex_holiday_hours ?? 0)})`);
  }
  if (t.pension_fund?.name) {
    p.pension_fund = t.pension_fund.name;
    p.pension_employee_pct = t.pension_fund.employee_pct;
    p.pension_employer_pct = t.pension_fund.employer_pct;
    p.summary.push(
      `Fondo pensione: ${t.pension_fund.name}` +
        (t.pension_fund.employee_pct != null ? ` (${fmt(t.pension_fund.employee_pct)}% tuo, ${fmt(t.pension_fund.employer_pct ?? 0)}% datore)` : '') +
        ' – usato solo se scegli TFR al fondo'
    );
  }
  if (levelCode) {
    const lv = t.levels.find((l) => l.code === levelCode);
    p.level = lv?.name ?? levelCode;
    const firstKnown = t.minimums_valid_from ?? null;
    const ref = firstKnown && startDate < firstKnown ? firstKnown : startDate;
    const min = minimumAt(t, levelCode, ref);
    const payments = t.monthly_payments ?? 13;
    if (min != null) {
      p.ral = Math.round(min * payments * 100) / 100;
      p.summary.push(`RAL minima: ${fmt(p.ral)} € (${fmt(min)} € × ${payments})`);
      if (firstKnown && startDate < firstKnown) {
        p.warnings.push(
          `Minimi disponibili dal ${firstKnown.split('-').reverse().join('/')}: la RAL è calcolata su quella data, non sull’assunzione.`
        );
      }
      // Tranche future rispetto alla data di riferimento → aumenti CCNL mensili
      let prev = min;
      for (const s of [...(t.minimum_steps ?? [])].sort((a, b) => a.from.localeCompare(b.from))) {
        const v = s.levels[levelCode];
        if (s.from <= ref || v == null) continue;
        const diff = Math.round((v - prev) * 100) / 100;
        if (diff !== 0) p.ral_increases.push({ date: s.from, monthly: diff, note: `Tranche ${t.name}` });
        prev = v;
      }
      if (p.ral_increases.length) p.summary.push(`Aumenti CCNL futuri: ${p.ral_increases.length} tranche`);
    } else {
      p.warnings.push('Minimo del livello non disponibile: inserisci la RAL dalla tua busta o lettera di assunzione.');
    }
  }
  if (t.special_leaves?.length) p.summary.push(`Permessi speciali: ${t.special_leaves.length} del CCNL + quelli di legge`);
  else p.summary.push('Permessi speciali: quelli di legge');
  return p;
}

/** Quanti "periodi" di un permesso cadono in un anno (per confrontare usati e spettanti). */
export function leaveAllowanceYear(l: SpecialLeave): number | null {
  if (l.amount == null) return null;
  if (l.per === 'anno') return l.amount;
  if (l.per === 'mese') return l.amount * 12;
  if (l.per === 'triennio') return l.amount / 3;
  return null; // per evento: non c'è un tetto annuo
}
