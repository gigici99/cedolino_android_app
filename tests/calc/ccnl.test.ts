// Test della precompilazione da modello CCNL e dei dati inclusi nell'app. Eseguire con: npm run test:calc
import { BUILTIN_CCNL } from '../../src/data/ccnl';
import { buildPrefill, leaveAllowanceYear, mergeLeaves, minimumAt, type CcnlTemplate } from '../../src/lib/ccnl';

const ok = (c: boolean, m: string) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) process.exitCode = 1; };

const t: CcnlTemplate = {
  id: 'test', name: 'Test', monthly_payments: 13, weekly_hours: 40, work_days: 5, vacation_days: 20, rol_hours: 72,
  ex_holiday_hours: 32, levels: [{ code: 'C3', name: 'C3', monthly_minimum: 2000 }], minimums_valid_from: '2025-06-01',
  minimum_steps: [{ from: '2026-06-01', levels: { C3: 2100 } }, { from: '2027-06-01', levels: { C3: 2150 } }],
  pension_fund: { name: 'Cometa', employee_pct: 1.2, employer_pct: 2.2 },
  special_leaves: [{ key: 'lutto', label: 'Lutto (CCNL)', amount: 5, unit: 'giorni', paid: true, per: 'anno' },
    { key: 'matrimonio', label: 'Matrimonio', amount: 15, unit: 'giorni', paid: true, per: 'evento' }],
  sources: [],
};
ok(minimumAt(t, 'C3', '2026-05-31') === 2000 && minimumAt(t, 'C3', '2026-06-01') === 2100, 'minimo per data con tranche');
const p = buildPrefill(t, 'C3', '2026-01-15');
ok(p.ral === 26000, `RAL minima all'assunzione: ${p.ral}`);
ok(p.ral_increases.length === 2 && p.ral_increases[0].date === '2026-06-01' && p.ral_increases[0].monthly === 100 && p.ral_increases[1].monthly === 50,
  'tranche future diventano aumenti CCNL (+100, +50)');
ok(p.permit_hours_year === 104 && p.vacation_days_year === 20 && p.weekly_hours === 40 && p.work_days === '1,2,3,4,5', 'ferie, permessi, orario');
ok(p.pension_fund === 'Cometa' && p.pension_employee_pct === 1.2, 'fondo pensione');
const old = buildPrefill(t, 'C3', '2020-03-01');
ok(old.ral === 26000 && old.warnings.length === 1, 'assunzione prima dei minimi noti: avviso');
const lv = mergeLeaves(t.special_leaves);
ok(lv.find((l) => l.key === 'lutto')?.amount === 5 && lv.some((l) => l.key === 'donazione_sangue'), 'CCNL migliora la legge (lutto 5), legge aggiunta (donazione)');
ok(leaveAllowanceYear({ ...lv[0], per: 'mese', amount: 3 }) === 36, 'spettanza mensile × 12');

// Dati inclusi nell'app: coerenza minima
const ids = new Set<string>();
for (const c of BUILTIN_CCNL) {
  const problems: string[] = [];
  if (ids.has(c.id)) problems.push('id duplicato');
  ids.add(c.id);
  if (!c.sources.length) problems.push('senza fonti');
  if (c.monthly_payments != null && ![12, 13, 14, 15].includes(c.monthly_payments)) problems.push('mensilità strane');
  if (c.weekly_hours != null && (c.weekly_hours < 20 || c.weekly_hours > 54)) problems.push('orario strano');
  if (c.vacation_days != null && (c.vacation_days < 15 || c.vacation_days > 40)) problems.push('ferie strane');
  for (const l of c.levels) if (l.monthly_minimum != null && (l.monthly_minimum < 500 || l.monthly_minimum > 9000)) problems.push(`minimo strano ${l.code}`);
  if (new Set(c.levels.map((l) => l.code)).size !== c.levels.length) problems.push('codici livello duplicati');
  for (const s of c.minimum_steps ?? []) for (const k of Object.keys(s.levels)) if (!c.levels.some((l) => l.code === k)) problems.push(`tranche su livello inesistente ${k}`);
  ok(problems.length === 0, `dati ${c.id}${problems.length ? ': ' + problems.join(', ') : ''}`);
}
console.log(`${BUILTIN_CCNL.length} CCNL inclusi`);
