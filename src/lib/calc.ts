import type { Attendance, Contract, Holiday, Payslip } from '@/db/repo';
import { currentYearMonth, daysInMonth, weekday, ymd } from './dates';
import { easterSunday } from './holidays';

export function parseWorkDays(s: string | null | undefined): number[] {
  if (!s) return [1, 2, 3, 4, 5];
  return s
    .split(',')
    .map((x) => Number(x.trim()))
    .filter((n) => Number.isInteger(n) && n >= 0 && n <= 6);
}

export function dailyHours(c: Pick<Contract, 'weekly_hours' | 'work_days'>): number {
  const n = parseWorkDays(c.work_days).length || 5;
  return c.weekly_hours > 0 ? c.weekly_hours / n : 8;
}

function inContract(c: Pick<Contract, 'start_date' | 'end_date'>, date: string): boolean {
  return date >= c.start_date && (!c.end_date || date <= c.end_date);
}

export type DayInfo = {
  date: string;
  day: number;
  weekday: number;
  inContract: boolean;
  /** Giorno lavorativo da contratto, non festivo */
  isWorkDay: boolean;
  holiday?: string;
  /** La festività conta ai fini del cedolino (Pasqua esclusa, cade sempre di domenica) */
  holidayCounts: boolean;
  att?: Attendance;
};

/** Costruisce i giorni del mese con festività nazionali + santo patrono del contratto. */
export function buildMonth(
  c: Contract,
  year: number,
  month: number,
  holidays: Holiday[],
  attendance: Attendance[]
): DayInfo[] {
  const workDays = parseWorkDays(c.work_days);
  const hmap = new Map(holidays.map((h) => [h.date, h.name]));
  if (c.patron_day && /^\d{2}-\d{2}$/.test(c.patron_day)) {
    const [pm, pd] = c.patron_day.split('-').map(Number);
    const pDate = ymd(year, pm, pd);
    if (pm === month && !hmap.has(pDate)) hmap.set(pDate, c.patron_name ? `Patrono: ${c.patron_name}` : 'Santo patrono');
  }
  const amap = new Map(attendance.map((a) => [a.date, a]));
  const easter = easterSunday(year);
  const out: DayInfo[] = [];
  for (let d = 1; d <= daysInMonth(year, month); d++) {
    const date = ymd(year, month, d);
    const wd = weekday(year, month, d);
    const holiday = hmap.get(date);
    const inC = inContract(c, date);
    out.push({
      date,
      day: d,
      weekday: wd,
      inContract: inC,
      isWorkDay: inC && workDays.includes(wd) && !holiday,
      holiday,
      holidayCounts: !!holiday && date !== easter,
      att: amap.get(date),
    });
  }
  return out;
}

export type MonthSummary = {
  workingDays: number;
  workedDays: number;
  workedHours: number;
  vacationDays: number;
  permitHours: number;
  sickDays: number;
  smartDays: number;
  absenceDays: number;
  overtimeHours: number;
  holidaysEnjoyed: number;
  holidaysNotEnjoyed: number;
  holidaysWorked: number;
  holidayNames: { date: string; name: string; status: 'goduta' | 'non goduta' | 'lavorata' }[];
  /** Ore previste da contratto nel mese (giorni lavorativi × ore giornaliere) */
  expectedHours: number;
  /** Giorni/ore lavorati in festivo o giorno di riposo */
  holidayWorkedDays: number;
  holidayWorkedHours: number;
  /** Permessi speciali (donazione sangue, lutto, L.104, matrimonio…): non scalano ferie né ROL */
  specialDays: number;
  specialHours: number;
};

/**
 * Riepilogo mensile.
 * - Festività "godute": cadono in un giorno lavorativo e non si è lavorato.
 * - Festività "non godute": cadono in un giorno di riposo (es. domenica) → di norma pagate in più (dipende dal CCNL).
 * - Festività "lavorate": segnate come "Lavoro festivo" nelle presenze.
 */
export function summarizeMonth(c: Contract, days: DayInfo[]): MonthSummary {
  const workDays = parseWorkDays(c.work_days);
  const dh = dailyHours(c);
  const s: MonthSummary = {
    workingDays: 0, workedDays: 0, workedHours: 0, vacationDays: 0, permitHours: 0, sickDays: 0, smartDays: 0,
    absenceDays: 0, overtimeHours: 0, holidaysEnjoyed: 0, holidaysNotEnjoyed: 0, holidaysWorked: 0, holidayNames: [],
    expectedHours: 0, holidayWorkedDays: 0, holidayWorkedHours: 0, specialDays: 0, specialHours: 0,
  };
  for (const d of days) {
    if (!d.inContract) continue;
    const a = d.att;
    if (d.holiday && d.holidayCounts) {
      let status: 'goduta' | 'non goduta' | 'lavorata';
      if (a?.type === 'lavoro_festivo') { s.holidaysWorked++; status = 'lavorata'; }
      else if (workDays.includes(d.weekday)) { s.holidaysEnjoyed++; status = 'goduta'; }
      else { s.holidaysNotEnjoyed++; status = 'non goduta'; }
      s.holidayNames.push({ date: d.date, name: d.holiday, status });
    }
    if (d.isWorkDay) s.workingDays++;
    if (!a) continue;
    // Le assenze contano solo nei giorni lavorativi (ferie di domenica o festivi non scalano nulla).
    if (!d.isWorkDay && a.type !== 'lavoro_festivo' && a.type !== 'straordinario') continue;
    switch (a.type) {
      case 'ferie': s.vacationDays += a.hours ? a.hours / dh : 1; break;
      case 'permesso': s.permitHours += a.hours ?? dh; break;
      case 'malattia': s.sickDays++; break;
      case 'assenza': s.absenceDays++; break;
      case 'smart': s.smartDays++; break;
      case 'straordinario': s.overtimeHours += a.hours ?? 0; break;
      // Permesso speciale: con ore è parziale (come un permesso), senza ore vale l'intera giornata.
      case 'permesso_speciale':
        if (a.hours) s.specialHours += a.hours;
        else s.specialDays++;
        break;
      case 'lavoro_festivo':
        // Le ore indicate sostituiscono la giornata standard (prima venivano sommate due volte).
        s.holidayWorkedDays++;
        s.holidayWorkedHours += a.hours ?? dh;
        break;
    }
  }
  const ordinaryDays = s.workingDays - s.vacationDays - s.sickDays - s.absenceDays - s.specialDays;
  s.expectedHours = s.workingDays * dh;
  s.workedDays = Math.max(0, ordinaryDays + s.holidayWorkedDays);
  s.workedHours = Math.max(0, ordinaryDays * dh - s.permitHours - s.specialHours) + s.holidayWorkedHours + s.overtimeHours;
  return s;
}

/** Mesi (1..upTo) dell'anno in cui il contratto è attivo almeno un giorno. */
export function monthsActive(c: Pick<Contract, 'start_date' | 'end_date'>, year: number, upTo: number): number {
  let n = 0;
  for (let m = 1; m <= upTo; m++) {
    const first = ymd(year, m, 1);
    const last = ymd(year, m, daysInMonth(year, m));
    if (c.start_date <= last && (!c.end_date || c.end_date >= first)) n++;
  }
  return n;
}

export type LeaveBucket = { carry: number; accrued: number; accruedYearEnd: number; taken: number; available: number };
export type LeaveStatus = {
  vacation: LeaveBucket;
  permits: LeaveBucket;
  monthsAccrued: number;
  /** Ore di una giornata: per mostrare le ferie anche in ore */
  dailyHours: number;
  /** Mesi in cui i goduti arrivano dal cedolino (negli altri mesi: dal calendario presenze) */
  payslipMonths: number;
};

type PayslipLeave = Pick<Payslip, 'month' | 'vacation_accrued' | 'vacation_taken' | 'permit_accrued' | 'permit_taken'>;

function sumField(list: PayslipLeave[], k: keyof Omit<PayslipLeave, 'month'>): number | null {
  const vals = list.map((p) => p[k]).filter((v): v is number => v != null);
  return vals.length ? vals.reduce((s, v) => s + v, 0) : null;
}

/**
 * Saldo ferie (giorni) e permessi (ore) per l'anno, mese per mese.
 * Per ogni mese:
 * - se il cedolino del mese riporta maturate/godute, valgono quelle (dato ufficiale);
 * - altrimenti maturazione 1/12 da contratto e godute dal calendario presenze.
 */
export function leaveStatus(
  c: Contract,
  year: number,
  carry: { vacation: number; permits: number },
  yearAttendance: Attendance[],
  yearPayslips: PayslipLeave[] = []
): LeaveStatus {
  const { year: cy, month: cm } = currentYearMonth();
  const upTo = year < cy ? 12 : year > cy ? 0 : cm;
  const dh = dailyHours(c);
  const vMonth = c.vacation_days_year / 12;
  const pMonth = c.permit_hours_year / 12;

  let vAcc = 0, pAcc = 0, vAccEnd = 0, pAccEnd = 0, vTaken = 0, pTaken = 0;
  let monthsAccrued = 0;
  let payslipMonths = 0;

  for (let m = 1; m <= 12; m++) {
    const ps = yearPayslips.filter((p) => p.month === m);
    const active = monthsActive(c, year, m) - monthsActive(c, year, m - 1) > 0;
    const psVAcc = sumField(ps, 'vacation_accrued');
    const psPAcc = sumField(ps, 'permit_accrued');
    const psVTaken = sumField(ps, 'vacation_taken');
    const psPTaken = sumField(ps, 'permit_taken');

    // Maturato: cedolino se presente, altrimenti pro-rata (solo mesi di servizio)
    const mvAcc = psVAcc ?? (active ? vMonth : 0);
    const mpAcc = psPAcc ?? (active ? pMonth : 0);
    vAccEnd += mvAcc;
    pAccEnd += mpAcc;
    const hasPayslip = ps.length > 0;
    if (m <= upTo || hasPayslip) {
      vAcc += mvAcc;
      pAcc += mpAcc;
      if (active) monthsAccrued++;
    }

    // Goduto: cedolino se riporta il dato, altrimenti calendario presenze del mese
    const att = yearAttendance.filter((a) => Number(a.date.slice(5, 7)) === m);
    const attV = att.filter((a) => a.type === 'ferie').reduce((s, a) => s + (a.hours ? a.hours / dh : 1), 0);
    const attP = att.filter((a) => a.type === 'permesso').reduce((s, a) => s + (a.hours ?? dh), 0);
    vTaken += psVTaken ?? attV;
    pTaken += psPTaken ?? attP;
    if (psVTaken != null || psPTaken != null) payslipMonths++;
  }

  return {
    monthsAccrued,
    dailyHours: dh,
    payslipMonths,
    vacation: {
      carry: carry.vacation,
      accrued: vAcc,
      accruedYearEnd: vAccEnd,
      taken: vTaken,
      available: carry.vacation + vAcc - vTaken,
    },
    permits: {
      carry: carry.permits,
      accrued: pAcc,
      accruedYearEnd: pAccEnd,
      taken: pTaken,
      available: carry.permits + pAcc - pTaken,
    },
  };
}

// ---------- Apprendistato ----------

export type ApprenticeStep = { months: number; percent: number };

export function parseApprenticeSteps(s: string | null | undefined): ApprenticeStep[] {
  if (!s) return [];
  try {
    const v = JSON.parse(s);
    if (!Array.isArray(v)) return [];
    return v
      .map((x) => ({ months: Number(x?.months), percent: Number(x?.percent) }))
      .filter((x) => x.months > 0 && x.percent > 0);
  } catch {
    return [];
  }
}

/** Mesi interi trascorsi da `from` a `to` (date 'YYYY-MM-DD'). */
export function monthsBetween(from: string, to: string): number {
  const [y1, m1, d1] = from.split('-').map(Number);
  const [y2, m2, d2] = to.split('-').map(Number);
  return (y2 - y1) * 12 + (m2 - m1) - (d2 < d1 ? 1 : 0);
}

function addMonths(date: string, n: number): string {
  const [y, m, d] = date.split('-').map(Number);
  const total = m - 1 + n;
  const ny = y + Math.floor(total / 12);
  const nm = (total % 12 + 12) % 12 + 1;
  return ymd(ny, nm, Math.min(d, daysInMonth(ny, nm)));
}

function prevDay(date: string): string {
  const [y, m, d] = date.split('-').map(Number);
  const dt = new Date(y, m - 1, d - 1);
  return ymd(dt.getFullYear(), dt.getMonth() + 1, dt.getDate());
}

type RalContract = Pick<Contract, 'ral' | 'contract_type' | 'apprentice_steps' | 'start_date' | 'monthly_payments'> &
  Partial<Pick<Contract, 'ral_increases'>>;

// ---------- Aumenti CCNL ----------

/** Aumento contrattuale: dalla data `date`, `monthly` € lordi in più per ogni mensilità. */
export type RalIncrease = { date: string; monthly: number; note?: string };

export function parseRalIncreases(s: string | null | undefined): RalIncrease[] {
  if (!s) return [];
  try {
    const v = JSON.parse(s);
    if (!Array.isArray(v)) return [];
    return v
      .map((x) => ({ date: String(x?.date ?? ''), monthly: Number(x?.monthly), note: x?.note ? String(x.note) : undefined }))
      .filter((x) => /^\d{4}-\d{2}-\d{2}$/.test(x.date) && isFinite(x.monthly) && x.monthly !== 0)
      .sort((a, b) => a.date.localeCompare(b.date));
  } catch {
    return [];
  }
}

/**
 * RAL "piena" (100%) a una data: RAL del contratto + aumenti CCNL in vigore × mensilità.
 * Es. +27,70 €/mese da giugno con 13 mensilità = +360,10 € di RAL.
 */
export function fullRalAt(c: RalContract, date: string): number {
  const pays = c.monthly_payments || 13;
  const inc = parseRalIncreases(c.ral_increases)
    .filter((i) => i.date <= date)
    .reduce((s, i) => s + i.monthly * pays, 0);
  return c.ral + inc;
}

/** Percentuale della RAL piena in vigore a una data (100 fuori dall'apprendistato o dopo l'ultimo scaglione). */
export function ralPercentAt(c: RalContract, date: string): number {
  if (c.contract_type !== 'apprendistato') return 100;
  const steps = parseApprenticeSteps(c.apprentice_steps);
  if (!steps.length || date < c.start_date) return steps[0]?.percent ?? 100;
  const elapsed = monthsBetween(c.start_date, date);
  let acc = 0;
  for (const s of steps) {
    acc += s.months;
    if (elapsed < acc) return s.percent;
  }
  return 100;
}

/** RAL in vigore a una data: aumenti CCNL inclusi e, se apprendista, percentuale dello scaglione. */
export function effectiveRal(c: RalContract, date: string): number {
  return (fullRalAt(c, date) * ralPercentAt(c, date)) / 100;
}

export type ApprenticePhase = {
  index: number;
  from: string;
  to: string | null;
  percent: number;
  ral: number;
  monthlyGross: number;
  current: boolean;
};

/** Fasi dell'apprendistato con date, RAL e lordo per mensilità; l'ultima è la qualifica piena (100%). */
export function apprenticeTimeline(c: RalContract, today: string): ApprenticePhase[] {
  const steps = parseApprenticeSteps(c.apprentice_steps);
  if (c.contract_type !== 'apprendistato' || !steps.length) return [];
  const out: ApprenticePhase[] = [];
  let from = c.start_date;
  const pays = c.monthly_payments || 13;
  steps.forEach((s, i) => {
    const next = addMonths(c.start_date, steps.slice(0, i + 1).reduce((a, x) => a + x.months, 0));
    const ral = (fullRalAt(c, from) * s.percent) / 100;
    out.push({ index: i + 1, from, to: prevDay(next), percent: s.percent, ral, monthlyGross: ral / pays, current: today >= from && today < next });
    from = next;
  });
  const full = fullRalAt(c, from);
  out.push({ index: steps.length + 1, from, to: null, percent: 100, ral: full, monthlyGross: full / pays, current: today >= from });
  return out;
}

/**
 * Lordo atteso da RAL nei mesi 1..upTo dell'anno (pro-rata 1/12 per mese di servizio),
 * usando la RAL in vigore in ciascun mese.
 */
export function expectedGrossFromRal(
  c: RalContract & Pick<Contract, 'end_date'>,
  year: number,
  upTo: number
): { amount: number; months: number } {
  let amount = 0;
  let months = 0;
  for (let m = 1; m <= upTo; m++) {
    const first = ymd(year, m, 1);
    const last = ymd(year, m, daysInMonth(year, m));
    if (c.start_date > last || (c.end_date && c.end_date < first)) continue;
    months++;
    const ref = c.start_date > first ? c.start_date : first;
    amount += effectiveRal(c, ref) / 12;
  }
  return { amount, months };
}

/**
 * Stima quota TFR del mese: retribuzione utile / 13,5.
 * (Il cedolino può differire: in busta di norma si espone la quota al netto dello 0,50% contributo FPLD.)
 */
export function estimateTfrQuota(gross: number): number {
  return Math.round((gross / 13.5) * 100) / 100;
}
