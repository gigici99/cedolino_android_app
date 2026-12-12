import type { SQLiteDatabase } from 'expo-sqlite';
import { ymd } from './dates';

type RawHoliday = { date: string; name: string };

/** Data della domenica di Pasqua (algoritmo di Meeus/Jones/Butcher). */
export function easterSunday(year: number): string {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return ymd(year, month, day);
}

function addDays(s: string, n: number): string {
  const [y, m, d] = s.split('-').map(Number);
  const dt = new Date(y, m - 1, d + n);
  return ymd(dt.getFullYear(), dt.getMonth() + 1, dt.getDate());
}

/** Festività nazionali italiane calcolate localmente (fallback offline). */
export function computeItalianHolidays(year: number): RawHoliday[] {
  const easter = easterSunday(year);
  const list: RawHoliday[] = [
    { date: ymd(year, 1, 1), name: 'Capodanno' },
    { date: ymd(year, 1, 6), name: 'Epifania' },
    { date: easter, name: 'Pasqua' },
    { date: addDays(easter, 1), name: "Lunedì dell'Angelo" },
    { date: ymd(year, 4, 25), name: 'Festa della Liberazione' },
    { date: ymd(year, 5, 1), name: 'Festa del Lavoro' },
    { date: ymd(year, 6, 2), name: 'Festa della Repubblica' },
    { date: ymd(year, 8, 15), name: 'Ferragosto' },
    { date: ymd(year, 11, 1), name: 'Ognissanti' },
    { date: ymd(year, 12, 8), name: 'Immacolata Concezione' },
    { date: ymd(year, 12, 25), name: 'Natale' },
    { date: ymd(year, 12, 26), name: 'Santo Stefano' },
  ];
  // San Francesco d'Assisi, festività nazionale reintrodotta dal 2026.
  if (year >= 2026) list.push({ date: ymd(year, 10, 4), name: "San Francesco d'Assisi" });
  return list.sort((x, y) => x.date.localeCompare(y.date));
}

/** Scarica le festività nazionali dall'API pubblica Nager.Date (nessuna chiave, nessun dato personale inviato). */
export async function fetchItalianHolidays(year: number, timeoutMs = 10000): Promise<RawHoliday[]> {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(`https://date.nager.at/api/v3/PublicHolidays/${year}/IT`, { signal: ctrl.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = (await res.json()) as { date: string; localName: string; global?: boolean }[];
    return data.filter((h) => h.global !== false).map((h) => ({ date: h.date, name: h.localName }));
  } finally {
    clearTimeout(t);
  }
}

export type HolidaySyncResult = 'cached' | 'api' | 'local';

/**
 * Garantisce che le festività dell'anno siano in cache nel DB.
 * Prova l'API online (una volta per anno, o se forzato); se offline usa il calcolo locale.
 * Le festività calcolate localmente mancanti nella risposta API vengono comunque aggiunte.
 */
export async function ensureHolidays(db: SQLiteDatabase, year: number, force = false): Promise<HolidaySyncResult> {
  if (!force) {
    const r = await db.getFirstAsync<{ n: number }>(
      "SELECT COUNT(*) AS n FROM holidays WHERE year = ? AND source = 'api'",
      year
    );
    if ((r?.n ?? 0) > 0) return 'cached';
  }

  const local = computeItalianHolidays(year);
  let fromApi: RawHoliday[] | null = null;
  try {
    fromApi = await fetchItalianHolidays(year);
  } catch {
    fromApi = null;
  }

  if (!fromApi) {
    const existing = await db.getFirstAsync<{ n: number }>('SELECT COUNT(*) AS n FROM holidays WHERE year = ?', year);
    if ((existing?.n ?? 0) > 0 && !force) return 'local';
  }

  const merged = new Map<string, { name: string; source: string }>();
  for (const h of local) merged.set(h.date, { name: h.name, source: 'local' });
  for (const h of fromApi ?? []) merged.set(h.date, { name: h.name, source: 'api' });

  await db.withTransactionAsync(async () => {
    await db.runAsync('DELETE FROM holidays WHERE year = ?', year);
    for (const [date, h] of merged) {
      await db.runAsync('INSERT INTO holidays(date, name, year, source) VALUES (?, ?, ?, ?)', date, h.name, year, h.source);
    }
  });
  return fromApi ? 'api' : 'local';
}
