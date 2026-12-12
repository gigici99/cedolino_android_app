const pad = (n: number) => String(n).padStart(2, '0');

/** Date sono sempre salvate come stringhe 'YYYY-MM-DD' (nessun fuso orario). */
export function ymd(year: number, month: number, day: number): string {
  return `${year}-${pad(month)}-${pad(day)}`;
}

export function todayYmd(): string {
  const d = new Date();
  return ymd(d.getFullYear(), d.getMonth() + 1, d.getDate());
}

export function splitYmd(s: string): { year: number; month: number; day: number } {
  const [y, m, d] = s.split('-').map(Number);
  return { year: y, month: m, day: d };
}

export function daysInMonth(year: number, month: number): number {
  return new Date(year, month, 0).getDate();
}

/** 0 = domenica ... 6 = sabato */
export function weekday(year: number, month: number, day: number): number {
  return new Date(year, month - 1, day).getDay();
}

/** 'GG/MM/AAAA' -> 'YYYY-MM-DD' oppure null se non valida. */
export function fromDisplay(s: string): string | null {
  const m = s.trim().match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4})$/);
  if (!m) return null;
  const d = Number(m[1]);
  const mo = Number(m[2]);
  const y = Number(m[3]);
  if (mo < 1 || mo > 12 || d < 1 || d > daysInMonth(y, mo)) return null;
  return ymd(y, mo, d);
}

/** 'YYYY-MM-DD' -> 'GG/MM/AAAA' */
export function toDisplay(s: string | null | undefined): string {
  if (!s) return '';
  const { year, month, day } = splitYmd(s);
  return `${pad(day)}/${pad(month)}/${year}`;
}

/** Chiave numerica anno-mese per confronti: 202611 */
export function ym(year: number, month: number): number {
  return year * 100 + month;
}

export function currentYearMonth(): { year: number; month: number } {
  const d = new Date();
  return { year: d.getFullYear(), month: d.getMonth() + 1 };
}
