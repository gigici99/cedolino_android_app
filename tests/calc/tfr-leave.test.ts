// Test dei calcoli puri: ferie/permessi a catena per anno, TFR per anno/mese/azienda, fondo pensione deducibile.
// Eseguire con: npm run test:calc
import { carryForBalanceAt, dropUntrackedYears, leaveHistory } from '../../src/lib/leave';
import { buildTfrEntries, pensionYear, tfrAtMonth, tfrByYear, tfrCompanyBalance, tfrAccrued, sumTfr } from '../../src/lib/tfr';
const ok = (c: boolean, m: string) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) process.exitCode = 1; };
const base: any = { role: null, ccnl: null, level: null, contract_type: 'indeterminato', ral: 30000, monthly_payments: 13, weekly_hours: 40,
  work_days: '1,2,3,4,5', vacation_days_year: 26, permit_hours_year: 104, patron_day: null, patron_name: null, tfr_destination: 'azienda',
  notes: null, apprentice_steps: null, ral_increases: null, pension_fund: null, pension_start: null, pension_employee_pct: null,
  pension_employer_pct: null, pension_employer_fixed: null };

// --- Ferie a catena: azienda 1 con 2 contratti (promozione 2025-07-01), 26 gg/anno
const c1 = { ...base, id: 1, company_id: 1, start_date: '2024-01-01', end_date: '2025-06-30' };
const c2 = { ...base, id: 2, company_id: 1, start_date: '2025-07-01', end_date: null, vacation_days_year: 24 };
const ps: any[] = [];
// 2024: cedolini con ferie godute 20 in totale (agosto 15, dicembre 5)
ps.push({ contract_id: 1, year: 2024, month: 8, vacation_accrued: null, vacation_taken: 15, permit_accrued: null, permit_taken: 40 });
ps.push({ contract_id: 1, year: 2024, month: 12, vacation_accrued: null, vacation_taken: 5, permit_accrued: null, permit_taken: 20 });
// 2025: godute 24 (8 con c1, 16 con c2)
ps.push({ contract_id: 1, year: 2025, month: 4, vacation_accrued: null, vacation_taken: 8, permit_accrued: null, permit_taken: null });
ps.push({ contract_id: 2, year: 2025, month: 8, vacation_accrued: null, vacation_taken: 16, permit_accrued: null, permit_taken: null });
const h = leaveHistory([c2, c1], [], ps, [], 2026);
const y24 = h.find((x) => x.year === 2024)!, y25 = h.find((x) => x.year === 2025)!, y26 = h.find((x) => x.year === 2026)!;
ok(Math.abs(y24.vacation.yearEnd - 6) < 1e-9, `2024: maturate 26 − godute 20 = saldo ${y24.vacation.yearEnd}`);
ok(Math.abs(y25.vacation.carry - 6) < 1e-9 && !y25.vacation.carryManual, `2025: residuo automatico ${y25.vacation.carry}`);
ok(Math.abs(y25.vacation.accruedYearEnd - 25) < 1e-9, `2025: maturate 6 mesi × 26/12 + 6 × 24/12 = ${y25.vacation.accruedYearEnd}`);
ok(Math.abs(y25.vacation.yearEnd - 7) < 1e-9, `2025: 6 + 25 − 24 = ${y25.vacation.yearEnd}`);
ok(Math.abs(y26.vacation.carry - 7) < 1e-9, `2026: residuo ${y26.vacation.carry}`);
ok(Math.abs(y24.permits.yearEnd - 44) < 1e-9, `2024 permessi: 104 − 60 = ${y24.permits.yearEnd} h`);
// correzione manuale 2025 (residuo inserito dall'utente in passato)
const h2 = leaveHistory([c1, c2], [], ps, [{ contract_id: 2, year: 2025, vacation_carry: 3, permit_carry: 10 }], 2026);
const z25 = h2.find((x) => x.year === 2025)!, z26 = h2.find((x) => x.year === 2026)!;
ok(z25.vacation.carry === 3 && z25.vacation.carryManual && Math.abs(z25.vacation.carryAuto - 6) < 1e-9, `correzione 2025: 3 (automatico era ${z25.vacation.carryAuto})`);
ok(Math.abs(z26.vacation.carry - 4) < 1e-9, `2026 riparte dalla correzione: 3 + 25 − 24 = ${z26.vacation.carry}`);
// presenze nei mesi senza cedolino
const h3 = leaveHistory([c1], [{ id: 1, contract_id: 1, date: '2024-03-04', type: 'ferie', hours: null, note: null } as any], [], [], 2024);
ok(h3[0].vacation.taken === 1, 'presenze contano nei mesi senza cedolino');

// --- TFR: 2 aziende, la seconda con fondo dal 2026-03
const fc = { ...base, id: 3, company_id: 2, start_date: '2026-01-01', end_date: null, tfr_destination: 'fondo', pension_start: '2026-03-01',
  pension_employee_pct: 1, pension_employer_pct: 2, pension_employer_fixed: 10 };
const rows: any[] = [];
for (let m = 1; m <= 12; m++) rows.push({ contract_id: 1, company_id: 1, company_name: 'A', year: 2024, month: m, kind: 'mensile', gross: 2000, tfr_quota: 148, fund_employee: null, fund_employer: null, fund_voluntary: null });
for (let m = 1; m <= 6; m++) rows.push({ contract_id: 3, company_id: 2, company_name: 'B', year: 2026, month: m, kind: 'mensile', gross: 2500, tfr_quota: 185,
  fund_employee: m === 6 ? 25 : null, fund_employer: m === 6 ? 60 : null, fund_voluntary: m === 6 ? 100 : null });
const moves: any[] = [{ company_id: 1, date: '2024-12-31', type: 'rivalutazione', amount: 40 }, { company_id: 1, date: '2025-02-15', type: 'liquidazione', amount: 1816 }];
const e = buildTfrEntries(rows, [c1, fc], moves);
const all = sumTfr(e);
ok(all.quotaAzienda === 12 * 148 + 2 * 185 && all.quotaFondo === 4 * 185, `TFR azienda ${all.quotaAzienda}, al fondo ${all.quotaFondo} (fondo da marzo)`);
ok(tfrCompanyBalance(sumTfr(e, { companyId: 1 })) === 0, 'azienda A liquidata: saldo 0');
ok(tfrAccrued(all) === 1776 + 40 + 370 + 740, `maturato carriera ${tfrAccrued(all)}`);
const yrs = tfrByYear(e, null, 2026);
ok(yrs.map((y) => y.year).join() === '2024,2025,2026' && yrs[0].balanceEnd === 1816 && yrs[1].balanceEnd === 0, 'per anno: 2024 saldo 1816, 2025 liquidato');
ok(yrs[2].balanceEnd === 370 && yrs[2].fundEnd === 740, `2026: in azienda ${yrs[2].balanceEnd}, al fondo ${yrs[2].fundEnd}`);
const am = tfrAtMonth(e, 2, 2026, 4);
ok(am.month.quotaFondo === 185 && am.yearToMonth.quotaAzienda === 370 && am.yearToMonth.quotaFondo === 370, 'aprile 2026: mese al fondo, progressivo 370 + 370');

// --- Fondo pensione 2026 (oggi = dicembre 2026: nessun mese futuro)
const py = pensionYear(2026, rows, [c1, fc], e);
ok(py.limit === 5300, 'limite 2026 = 5300');
ok(py.months.filter((m) => m.source === 'cedolino').length === 1 && py.real.voluntary === 100, 'giugno: importi reali dal cedolino');
const estEmp = 3 * 2500 * 0.01, estEr = 3 * (2500 * 0.02 + 10);
ok(Math.abs(py.estimated.employee - estEmp) < 1e-9 && Math.abs(py.estimated.employer - estEr) < 1e-9, `mar-mag stimati dal lordo: ${py.estimated.employee} + ${py.estimated.employer}`);
ok(Math.abs(py.paidSoFar - (185 + estEmp + estEr)) < 1e-9, `versato deducibile ${py.paidSoFar.toFixed(2)} (TFR escluso)`);
ok(py.tfrToFund === 740, 'TFR al fondo 740 non deducibile');
ok(pensionYear(2025, rows, [c1, fc], e).limit === 5164.57 && pensionYear(2025, rows, [c1, fc], e).noFund, '2025: limite 5164,57, nessun fondo');

// --- Situazione iniziale: assunto nel 2015, inizia a usare l'app con il cedolino di novembre 2026
const old = { ...base, id: 9, company_id: 9, start_date: '2015-03-01', end_date: null, vacation_days_year: 24, permit_hours_year: 96 };
// ferie del 3/11 segnate in presenze (prima della data) e del 15/12 (dopo: non conta)
const attOld: any[] = [
  { id: 1, contract_id: 9, date: '2026-11-03', type: 'ferie', hours: null, note: null },
  { id: 2, contract_id: 9, date: '2026-12-15', type: 'ferie', hours: null, note: null },
];
const carry = carryForBalanceAt([old], attOld, [], '2026-11-30', { vacation: 30, permits: 50 });
// maturato gen-nov: 24/12*11 = 22 gg, 96/12*11 = 88 h; goduto 1 gg → riporto 30 - 22 + 1 = 9; 50 - 88 = -38
ok(carry.vacation === 9 && carry.permits === -38, `riporto da residuo alla data: ${carry.vacation} gg, ${carry.permits} h`);
const ov = [{ contract_id: 9, year: 2026, vacation_carry: carry.vacation!, permit_carry: carry.permits! }];
const hOld = leaveHistory([old], attOld, [], ov, 2026);
const yOld = hOld.find((h) => h.year === 2026)!;
// a fine anno: riporto + 24 - 2 godute = 9 + 24 - 2 = 31 → a novembre era 30 (+2 maturate a dic, -1 del 15/12)
ok(yOld.vacation.yearEnd === 31 && yOld.permits.yearEnd === 58, `saldo fine 2026 coerente: ${yOld.vacation.yearEnd} gg, ${yOld.permits.yearEnd} h`);
const shown = dropUntrackedYears(hOld, ov, attOld, []);
ok(shown.length === 1 && shown[0].year === 2026, `anni 2015-2025 non tracciati nascosti (${hOld.length} → ${shown.length})`);
ok(dropUntrackedYears(h, [], [], ps).length === h.length, 'senza correzioni lo storico resta intero');
