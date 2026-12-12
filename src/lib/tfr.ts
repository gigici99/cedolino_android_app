import type { Contract, TfrMovement, TfrPayslipRow } from '@/db/repo';
import { effectiveRal } from '@/lib/calc';
import { daysInMonth, ym, ymd } from '@/lib/dates';

/**
 * TFR e fondo pensione: funzioni pure (niente DB né grafica).
 * Fonti: cedolini (quota TFR mensile e contributi al fondo) + movimenti TFR (saldo iniziale, rivalutazioni,
 * anticipi, liquidazioni). La quota del mese va "in azienda" o "al fondo" secondo il contratto e la data di adesione.
 */

export type TfrContract = Pick<
  Contract,
  | 'id' | 'company_id' | 'start_date' | 'end_date' | 'tfr_destination' | 'pension_start' | 'pension_employee_pct'
  | 'pension_employer_pct' | 'pension_employer_fixed' | 'ral' | 'contract_type' | 'apprentice_steps'
  | 'monthly_payments' | 'ral_increases'
>;

export type TfrEntryKind = 'quota_azienda' | 'quota_fondo' | TfrMovement['type'];

export type TfrEntry = { companyId: number; ym: number; kind: TfrEntryKind; amount: number };

/** Il TFR del mese va al fondo se il contratto lo prevede e il mese è dalla data di adesione in poi. */
export function tfrGoesToFund(c: Pick<Contract, 'tfr_destination' | 'pension_start'>, year: number, month: number) {
  if (c.tfr_destination !== 'fondo') return false;
  if (!c.pension_start) return true;
  return ym(year, month) >= Number(c.pension_start.slice(0, 4)) * 100 + Number(c.pension_start.slice(5, 7));
}

export function buildTfrEntries(
  rows: TfrPayslipRow[],
  contracts: Pick<Contract, 'id' | 'tfr_destination' | 'pension_start'>[],
  movements: Pick<TfrMovement, 'company_id' | 'date' | 'type' | 'amount'>[]
): TfrEntry[] {
  const byId = new Map(contracts.map((c) => [c.id, c]));
  const out: TfrEntry[] = [];
  for (const r of rows) {
    if (!r.tfr_quota) continue;
    const c = byId.get(r.contract_id);
    const fund = c ? tfrGoesToFund(c, r.year, r.month) : false;
    out.push({ companyId: r.company_id, ym: ym(r.year, r.month), kind: fund ? 'quota_fondo' : 'quota_azienda', amount: r.tfr_quota });
  }
  for (const m of movements) {
    out.push({ companyId: m.company_id, ym: Number(m.date.slice(0, 4)) * 100 + Number(m.date.slice(5, 7)), kind: m.type, amount: m.amount });
  }
  return out.sort((a, b) => a.ym - b.ym);
}

export type TfrTotals = {
  quotaAzienda: number;
  quotaFondo: number;
  iniziale: number;
  rivalutazione: number;
  anticipo: number;
  liquidazione: number;
};

const ZERO: TfrTotals = { quotaAzienda: 0, quotaFondo: 0, iniziale: 0, rivalutazione: 0, anticipo: 0, liquidazione: 0 };

const KEY: Record<TfrEntryKind, keyof TfrTotals> = {
  quota_azienda: 'quotaAzienda',
  quota_fondo: 'quotaFondo',
  iniziale: 'iniziale',
  rivalutazione: 'rivalutazione',
  anticipo: 'anticipo',
  liquidazione: 'liquidazione',
};

export function sumTfr(entries: TfrEntry[], filter: { companyId?: number | null; fromYm?: number; toYm?: number } = {}) {
  const t = { ...ZERO };
  for (const e of entries) {
    if (filter.companyId != null && e.companyId !== filter.companyId) continue;
    if (filter.fromYm != null && e.ym < filter.fromYm) continue;
    if (filter.toYm != null && e.ym > filter.toYm) continue;
    t[KEY[e.kind]] += e.amount;
  }
  return t;
}

/** TFR ancora in azienda (da percepire): iniziale + quote in azienda + rivalutazioni − anticipi − liquidazioni. */
export const tfrCompanyBalance = (t: TfrTotals) => t.iniziale + t.quotaAzienda + t.rivalutazione - t.anticipo - t.liquidazione;
/** Maturato complessivo (in azienda + al fondo), senza togliere quanto già percepito. */
export const tfrAccrued = (t: TfrTotals) => t.iniziale + t.quotaAzienda + t.quotaFondo + t.rivalutazione;

export type TfrYear = TfrTotals & { year: number; balanceEnd: number; fundEnd: number; accruedEnd: number };

/** Una riga per anno, dal primo anno con dati all'anno indicato: movimenti dell'anno e saldi cumulati a fine anno. */
export function tfrByYear(entries: TfrEntry[], companyId: number | null, toYear: number): TfrYear[] {
  const own = entries.filter((e) => companyId == null || e.companyId === companyId);
  if (!own.length) return [];
  const first = Math.floor(own[0].ym / 100);
  const out: TfrYear[] = [];
  for (let y = first; y <= toYear; y++) {
    const t = sumTfr(own, { fromYm: ym(y, 1), toYm: ym(y, 12) });
    const cum = sumTfr(own, { toYm: ym(y, 12) });
    out.push({ ...t, year: y, balanceEnd: tfrCompanyBalance(cum), fundEnd: cum.quotaFondo, accruedEnd: tfrAccrued(cum) });
  }
  return out;
}

export type TfrMonth = {
  month: TfrTotals;
  yearToMonth: TfrTotals;
  cumulative: TfrTotals;
};

/** Situazione al mese scelto: movimenti del mese, progressivo da inizio anno e cumulato totale a fine mese. */
export function tfrAtMonth(entries: TfrEntry[], companyId: number | null, year: number, month: number): TfrMonth {
  const f = { companyId };
  return {
    month: sumTfr(entries, { ...f, fromYm: ym(year, month), toYm: ym(year, month) }),
    yearToMonth: sumTfr(entries, { ...f, fromYm: ym(year, 1), toYm: ym(year, month) }),
    cumulative: sumTfr(entries, { ...f, toYm: ym(year, month) }),
  };
}

// ---------- Fondo pensione: limite deducibile ----------

/**
 * Limite annuo di deducibilità dei contributi alla previdenza complementare (art. 8 D.Lgs. 252/2005):
 * 5.164,57 € fino al 2025, 5.300 € dal 2026 (L. 199/2025, art. 1 c. 201).
 * Nel limite contano i contributi dell'aderente e del datore di lavoro; il TFR conferito è escluso.
 */
export function pensionDeductionLimit(year: number): number {
  return year >= 2026 ? 5300 : 5164.57;
}

export type FundSource = 'cedolino' | 'stima_cedolino' | 'previsione';

export type FundMonth = {
  year: number;
  month: number;
  contractId: number;
  employee: number;
  employer: number;
  voluntary: number;
  source: FundSource;
};

export type PensionYear = {
  year: number;
  limit: number;
  months: FundMonth[];
  /** Somme per origine del dato */
  real: { employee: number; employer: number; voluntary: number };
  estimated: { employee: number; employer: number; voluntary: number };
  projected: { employee: number; employer: number; voluntary: number };
  /** Contributi deducibili: già versati (reali + stimati dai cedolini) e previsione a fine anno */
  paidSoFar: number;
  totalYearEnd: number;
  /** Quanto si può ancora versare (es. volontario a dicembre) per arrivare al limite; negativo = oltre il limite */
  remaining: number;
  /** TFR conferito al fondo nell'anno (non deducibile, solo informativo) */
  tfrToFund: number;
  /** Nessun contratto aderente al fondo nell'anno */
  noFund: boolean;
};

function enrolled(c: TfrContract, year: number, month: number) {
  const first = ymd(year, month, 1);
  const last = ymd(year, month, daysInMonth(year, month));
  if (c.start_date > last || (c.end_date && c.end_date < first)) return false;
  return tfrGoesToFund(c, year, month);
}

/**
 * Prospetto annuale dei contributi deducibili. Per ogni mese di adesione:
 * - importi reali del cedolino se presenti;
 * - altrimenti stima con le % del contratto sul lordo del cedolino;
 * - mesi senza cedolino (futuri o non inseriti): stima con le % sulla RAL del mese (RAL / 12) + € fissi del datore.
 */
export function pensionYear(
  year: number,
  rows: TfrPayslipRow[],
  contracts: TfrContract[],
  entries: TfrEntry[] = []
): PensionYear {
  const months: FundMonth[] = [];
  const pct = (v: number | null) => (v ?? 0) / 100;
  for (const c of contracts) {
    for (let m = 1; m <= 12; m++) {
      if (!enrolled(c, year, m)) continue;
      const ps = rows.filter((r) => r.contract_id === c.id && r.year === year && r.month === m);
      const withReal = ps.filter((r) => r.fund_employee != null || r.fund_employer != null || r.fund_voluntary != null);
      if (withReal.length) {
        months.push({
          year, month: m, contractId: c.id, source: 'cedolino',
          employee: withReal.reduce((s, r) => s + (r.fund_employee ?? 0), 0),
          employer: withReal.reduce((s, r) => s + (r.fund_employer ?? 0), 0),
          voluntary: withReal.reduce((s, r) => s + (r.fund_voluntary ?? 0), 0),
        });
      } else if (ps.length) {
        const gross = ps.reduce((s, r) => s + r.gross, 0);
        const fixed = ps.some((r) => r.kind === 'mensile') ? c.pension_employer_fixed ?? 0 : 0;
        months.push({
          year, month: m, contractId: c.id, source: 'stima_cedolino',
          employee: gross * pct(c.pension_employee_pct),
          employer: gross * pct(c.pension_employer_pct) + fixed,
          voluntary: 0,
        });
      } else {
        // Mese senza cedolino (futuro o non ancora inserito): stima dalla RAL del mese.
        const base = effectiveRal(c, ymd(year, m, 1)) / 12;
        months.push({
          year, month: m, contractId: c.id, source: 'previsione',
          employee: base * pct(c.pension_employee_pct),
          employer: base * pct(c.pension_employer_pct) + (c.pension_employer_fixed ?? 0),
          voluntary: 0,
        });
      }
    }
  }
  const sum = (src: FundSource) => {
    const ms = months.filter((x) => x.source === src);
    return {
      employee: ms.reduce((s, x) => s + x.employee, 0),
      employer: ms.reduce((s, x) => s + x.employer, 0),
      voluntary: ms.reduce((s, x) => s + x.voluntary, 0),
    };
  };
  const real = sum('cedolino');
  const estimated = sum('stima_cedolino');
  const projected = sum('previsione');
  const tot = (x: { employee: number; employer: number; voluntary: number }) => x.employee + x.employer + x.voluntary;
  const paidSoFar = tot(real) + tot(estimated);
  const totalYearEnd = paidSoFar + tot(projected);
  const limit = pensionDeductionLimit(year);
  return {
    year,
    limit,
    months,
    real,
    estimated,
    projected,
    paidSoFar,
    totalYearEnd,
    remaining: limit - totalYearEnd,
    tfrToFund: sumTfr(entries, { fromYm: ym(year, 1), toYm: ym(year, 12) }).quotaFondo,
    noFund: !contracts.some((c) => Array.from({ length: 12 }, (_, i) => i + 1).some((m) => enrolled(c, year, m))),
  };
}
