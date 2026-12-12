export const MONTHS = [
  'Gennaio', 'Febbraio', 'Marzo', 'Aprile', 'Maggio', 'Giugno',
  'Luglio', 'Agosto', 'Settembre', 'Ottobre', 'Novembre', 'Dicembre',
];
export const MONTHS_SHORT = ['Gen', 'Feb', 'Mar', 'Apr', 'Mag', 'Giu', 'Lug', 'Ago', 'Set', 'Ott', 'Nov', 'Dic'];
export const WEEKDAYS_SHORT = ['Dom', 'Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab'];

function groupThousands(intPart: string): string {
  return intPart.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

/** Formatta un numero in stile italiano: 1.234,56 */
export function fmtNum(n: number | null | undefined, decimals = 2): string {
  if (n == null || !isFinite(n)) return '–';
  const neg = n < 0;
  const [i, d] = Math.abs(n).toFixed(decimals).split('.');
  return (neg ? '-' : '') + groupThousands(i) + (d ? ',' + d : '');
}

export function eur(n: number | null | undefined, decimals = 2): string {
  if (n == null || !isFinite(n)) return '–';
  return fmtNum(n, decimals) + ' €';
}

/** Numero compatto senza decimali inutili: 1,5 / 20 */
export function fmtQty(n: number | null | undefined): string {
  if (n == null || !isFinite(n)) return '–';
  const r = Math.round(n * 100) / 100;
  return Number.isInteger(r) ? fmtNum(r, 0) : fmtNum(r, 2).replace(/0$/, '');
}

/**
 * Converte input utente in numero. Accetta "1.234,56", "1234,56", "1234.56".
 * Ritorna null se vuoto o non valido.
 */
export function parseNum(s: string | null | undefined): number | null {
  if (s == null) return null;
  let t = s.trim().replace(/\s|€/g, '');
  if (!t) return null;
  if (t.includes(',')) t = t.replace(/\./g, '').replace(',', '.');
  const n = Number(t);
  return isFinite(n) ? n : null;
}

/** Valore numerico -> stringa per TextInput (virgola decimale). */
export function toInput(n: number | null | undefined): string {
  if (n == null) return '';
  return String(Math.round(n * 100) / 100).replace('.', ',');
}
