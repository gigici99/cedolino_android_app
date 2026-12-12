import Ionicons from '@expo/vector-icons/Ionicons';
import { router, Stack, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useEffect, useState } from 'react';
import { Alert, Linking, Pressable, Text, View } from 'react-native';
import { CcnlPicker } from '@/components/CcnlPicker';
import { SpecialLeavesEditor } from '@/components/SpecialLeavesEditor';
import {
  Button,
  Card,
  DateField,
  Field,
  FieldRow,
  NumField,
  Row,
  Screen,
  Segmented,
} from '@/components/ui';
import {
  clearPayslipsAccrued,
  countPayslipsWithAccrued,
  deleteContract,
  getContract,
  saveContract,
  type ContractType,
  type TfrDestination,
} from '@/db/repo';
import {
  apprenticeTimeline,
  parseApprenticeSteps,
  parseRalIncreases,
  parseWorkDays,
  type ApprenticeStep,
  type RalIncrease,
} from '@/lib/calc';
import { fromDisplay, toDisplay, todayYmd } from '@/lib/dates';
import { eur, parseNum, toInput, WEEKDAYS_SHORT } from '@/lib/format';
import { pensionDeductionLimit } from '@/lib/tfr';
import { buildPrefill, mergeLeaves, parseSpecialLeaves, type CcnlTemplate, type SpecialLeave } from '@/lib/ccnl';
import { loadCcnlTemplates } from '@/lib/ccnlStore';
import { colors } from '@/theme';

const WEEK_ORDER = [1, 2, 3, 4, 5, 6, 0];

type StepDraft = { months: string; percent: string };
type IncDraft = { date: string; monthly: string; note: string };

/** Aumenti dal modulo: righe vuote ignorate; 'invalid' se data o importo non validi. */
function parseIncDrafts(drafts: IncDraft[]): RalIncrease[] | 'invalid' {
  const out: RalIncrease[] = [];
  for (const d of drafts) {
    if (!d.date.trim() && !d.monthly.trim() && !d.note.trim()) continue;
    const date = fromDisplay(d.date);
    const monthly = parseNum(d.monthly);
    if (!date || monthly == null || monthly === 0) return 'invalid';
    out.push({ date, monthly, ...(d.note.trim() ? { note: d.note.trim() } : {}) });
  }
  return out.sort((a, b) => a.date.localeCompare(b.date));
}

/** Scaglioni dal modulo: righe completamente vuote ignorate; 'invalid' se una riga è incompleta o fuori range. */
function parseStepDrafts(drafts: StepDraft[]): ApprenticeStep[] | 'invalid' {
  const out: ApprenticeStep[] = [];
  for (const d of drafts) {
    if (!d.months.trim() && !d.percent.trim()) continue;
    const months = parseNum(d.months);
    const percent = parseNum(d.percent);
    if (months == null || months <= 0 || !Number.isInteger(months) || percent == null || percent <= 0 || percent > 100) {
      return 'invalid';
    }
    out.push({ months, percent });
  }
  return out;
}
/** Valori iniziali del modulo contratto (anche delle versioni precedenti dell'app). */
const DEFAULT_VACATION = 20;
const DEFAULT_PERMITS = 104;

export default function ContrattoEdit() {
  const db = useSQLiteContext();
  const params = useLocalSearchParams<{ id: string; companyId?: string }>();
  const isNew = params.id === 'new';

  const [companyId, setCompanyId] = useState<number | null>(params.companyId ? Number(params.companyId) : null);
  const [companyName, setCompanyName] = useState('');
  const [role, setRole] = useState('');
  const [ccnl, setCcnl] = useState('');
  const [level, setLevel] = useState('');
  const [type, setType] = useState<ContractType>('indeterminato');
  const [start, setStart] = useState(toDisplay(todayYmd()));
  const [end, setEnd] = useState('');
  const [ral, setRal] = useState('');
  const [payments, setPayments] = useState(13);
  const [weeklyHours, setWeeklyHours] = useState('40');
  const [workDays, setWorkDays] = useState<number[]>([1, 2, 3, 4, 5]);
  const [vacation, setVacation] = useState('20');
  const [permits, setPermits] = useState('104');
  const [patronDay, setPatronDay] = useState('');
  const [patronName, setPatronName] = useState('');
  const [tfrDest, setTfrDest] = useState<TfrDestination>('azienda');
  const [fundName, setFundName] = useState('');
  const [fundStart, setFundStart] = useState('');
  const [fundEmpPct, setFundEmpPct] = useState('');
  const [fundErPct, setFundErPct] = useState('');
  const [fundErFixed, setFundErFixed] = useState('');
  const [notes, setNotes] = useState('');
  const [origLeave, setOrigLeave] = useState({ vacation: DEFAULT_VACATION, permits: DEFAULT_PERMITS });
  const [steps, setSteps] = useState<StepDraft[]>([]);
  const [incs, setIncs] = useState<IncDraft[]>([]);
  const [templates, setTemplates] = useState<CcnlTemplate[]>([]);
  const [ccnlId, setCcnlId] = useState<string | null>(null);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [leaves, setLeaves] = useState<SpecialLeave[]>(() => mergeLeaves([]));

  // Ricarica i modelli al ritorno dalla gestione modelli
  useFocusEffect(
    useCallback(() => {
      loadCcnlTemplates(db).then(setTemplates);
    }, [db])
  );

  useEffect(() => {
    if (isNew) return;
    (async () => {
      const c = await getContract(db, Number(params.id));
      if (!c) return;
      setCompanyId(c.company_id);
      setCompanyName(c.company_name);
      setRole(c.role ?? '');
      setCcnl(c.ccnl ?? '');
      setLevel(c.level ?? '');
      setType(c.contract_type);
      setStart(toDisplay(c.start_date));
      setEnd(toDisplay(c.end_date));
      setRal(toInput(c.ral));
      setPayments(c.monthly_payments);
      setWeeklyHours(toInput(c.weekly_hours));
      setWorkDays(parseWorkDays(c.work_days));
      setVacation(toInput(c.vacation_days_year));
      setPermits(toInput(c.permit_hours_year));
      setOrigLeave({ vacation: c.vacation_days_year, permits: c.permit_hours_year });
      if (c.patron_day) {
        const [m, d] = c.patron_day.split('-');
        setPatronDay(`${d}/${m}`);
      }
      setPatronName(c.patron_name ?? '');
      setTfrDest(c.tfr_destination);
      setCcnlId(c.ccnl_id);
      // Contratti creati prima dei modelli CCNL: permessi di legge come base
      setLeaves(c.special_leaves ? parseSpecialLeaves(c.special_leaves) : mergeLeaves([]));
      setFundName(c.pension_fund ?? '');
      setFundStart(toDisplay(c.pension_start));
      setFundEmpPct(toInput(c.pension_employee_pct));
      setFundErPct(toInput(c.pension_employer_pct));
      setFundErFixed(toInput(c.pension_employer_fixed));
      setNotes(c.notes ?? '');
      setSteps(parseApprenticeSteps(c.apprentice_steps).map((s) => ({ months: String(s.months), percent: toInput(s.percent) })));
      setIncs(
        parseRalIncreases(c.ral_increases).map((i) => ({ date: toDisplay(i.date), monthly: toInput(i.monthly), note: i.note ?? '' }))
      );
    })();
  }, [db, isNew, params.id]);

  async function save() {
    const s = fromDisplay(start);
    const e = end.trim() ? fromDisplay(end) : null;
    if (!companyId) return Alert.alert('Errore', 'Azienda non trovata.');
    if (!s) return Alert.alert('Data inizio non valida', 'Usa il formato GG/MM/AAAA.');
    if (end.trim() && !e) return Alert.alert('Data fine non valida', 'Usa il formato GG/MM/AAAA o lascia vuoto.');
    if (e && e < s) return Alert.alert('Date non valide', 'La data di fine è precedente all’inizio.');
    let patron: string | null = null;
    if (patronDay.trim()) {
      const m = patronDay.trim().match(/^(\d{1,2})[\/\-.](\d{1,2})$/);
      if (!m || Number(m[2]) < 1 || Number(m[2]) > 12 || Number(m[1]) < 1 || Number(m[1]) > 31) {
        return Alert.alert('Santo patrono', 'Usa il formato GG/MM, es. 19/09.');
      }
      patron = `${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}`;
    }
    if (!workDays.length) return Alert.alert('Giorni lavorativi', 'Seleziona almeno un giorno.');
    let apprenticeSteps: string | null = null;
    if (type === 'apprendistato') {
      const parsed = parseStepDrafts(steps);
      if (parsed === 'invalid') {
        return Alert.alert('Scaglioni apprendistato', 'Ogni scaglione deve avere mesi (> 0) e percentuale tra 1 e 100.');
      }
      apprenticeSteps = parsed.length ? JSON.stringify(parsed) : null;
    }
    const isFund = tfrDest === 'fondo';
    const pensionStart = isFund && fundStart.trim() ? fromDisplay(fundStart) : null;
    if (isFund && fundStart.trim() && !pensionStart) {
      return Alert.alert('Data adesione fondo', 'Usa il formato GG/MM/AAAA o lascia vuoto (= dall’inizio del contratto).');
    }
    const pctOk = (v: string) => !v.trim() || ((parseNum(v) ?? -1) >= 0 && (parseNum(v) ?? 101) <= 100);
    if (isFund && (!pctOk(fundEmpPct) || !pctOk(fundErPct))) {
      return Alert.alert('Fondo pensione', 'Le percentuali devono essere tra 0 e 100.');
    }
    const parsedIncs = parseIncDrafts(incs);
    if (parsedIncs === 'invalid') {
      return Alert.alert('Aumenti CCNL', 'Ogni aumento deve avere una data (GG/MM/AAAA) e un importo mensile.');
    }
    const newVacation = parseNum(vacation) ?? 0;
    const newPermits = parseNum(permits) ?? 0;
    const contractId = await saveContract(db, {
      id: isNew ? undefined : Number(params.id),
      company_id: companyId,
      role: role.trim() || null,
      ccnl: ccnl.trim() || null,
      level: level.trim() || null,
      contract_type: type,
      start_date: s,
      end_date: e,
      ral: parseNum(ral) ?? 0,
      monthly_payments: payments,
      weekly_hours: parseNum(weeklyHours) ?? 40,
      work_days: [...workDays].sort().join(','),
      vacation_days_year: newVacation,
      permit_hours_year: newPermits,
      patron_day: patron,
      patron_name: patronName.trim() || null,
      tfr_destination: tfrDest,
      notes: notes.trim() || null,
      apprentice_steps: apprenticeSteps,
      ral_increases: parsedIncs.length ? JSON.stringify(parsedIncs) : null,
      // Dati del fondo conservati solo se il TFR va al fondo
      pension_fund: isFund ? fundName.trim() || null : null,
      pension_start: pensionStart,
      pension_employee_pct: isFund ? parseNum(fundEmpPct) : null,
      pension_employer_pct: isFund ? parseNum(fundErPct) : null,
      pension_employer_fixed: isFund ? parseNum(fundErFixed) : null,
      ccnl_id: ccnlId,
      special_leaves: JSON.stringify(leaves.filter((l) => l.label.trim())),
    });
    if (isNew) {
      router.back();
      return;
    }

    // Cedolini con "maturate" precompilate da un valore annuo diverso da quello attuale
    // (il vecchio valore del contratto o i default 20 gg / 104 h delle versioni precedenti).
    const monthly = (annual: number[], current: number) =>
      [...new Set(annual)].filter((a) => Math.abs(a - current) > 0.001).map((a) => Math.round((a / 12) * 100) / 100);
    const vVals = monthly([origLeave.vacation, DEFAULT_VACATION], newVacation);
    const pVals = monthly([origLeave.permits, DEFAULT_PERMITS], newPermits);
    const [nv, np] = await Promise.all([
      countPayslipsWithAccrued(db, contractId, 'vacation_accrued', vVals),
      countPayslipsWithAccrued(db, contractId, 'permit_accrued', pVals),
    ]);
    if (nv + np === 0) {
      router.back();
      return;
    }
    const parts = [
      nv ? `${nv} cedolin${nv === 1 ? 'o ha' : 'i hanno'} ferie maturate ${vVals.map((v) => toInput(v)).join(' / ')} gg al mese` : '',
      np ? `${np} cedolin${np === 1 ? 'o ha' : 'i hanno'} permessi maturati ${pVals.map((v) => toInput(v)).join(' / ')} h al mese` : '',
    ].filter(Boolean);
    Alert.alert(
      'Aggiornare i cedolini?',
      `${parts.join('\n')}\n\nSono valori calcolati dal vecchio contratto. Vuoi che seguano il nuovo valore ` +
        `(${toInput(newVacation / 12)} gg e ${toInput(newPermits / 12)} h al mese)?\n` +
        'Se invece sono i valori reali scritti sulla busta, scegli “Lascia così”.',
      [
        { text: 'Lascia così', style: 'cancel', onPress: () => router.back() },
        {
          text: 'Aggiorna',
          onPress: async () => {
            if (nv) await clearPayslipsAccrued(db, contractId, 'vacation_accrued', vVals);
            if (np) await clearPayslipsAccrued(db, contractId, 'permit_accrued', pVals);
            router.back();
          },
        },
      ]
    );
  }

  function remove() {
    Alert.alert('Eliminare il contratto?', 'Verranno eliminati anche cedolini e presenze collegati. Operazione irreversibile.', [
      { text: 'Annulla', style: 'cancel' },
      {
        text: 'Elimina',
        style: 'destructive',
        onPress: async () => {
          await deleteContract(db, Number(params.id));
          router.back();
        },
      },
    ]);
  }

  const template = templates.find((t) => t.id === ccnlId) ?? null;

  /** Precompila il contratto dal modello CCNL (e dal livello, se scelto), dopo conferma. */
  function applyTemplate(t: CcnlTemplate, levelCode: string | null) {
    const p = buildPrefill(t, levelCode, fromDisplay(start) ?? todayYmd());
    const apply = () => {
      setCcnlId(t.id);
      if (p.ccnl) setCcnl(p.ccnl);
      if (p.level) setLevel(p.level);
      if (p.weekly_hours != null) setWeeklyHours(toInput(p.weekly_hours));
      if (p.work_days) setWorkDays(parseWorkDays(p.work_days));
      if (p.monthly_payments != null) setPayments(p.monthly_payments);
      if (p.vacation_days_year != null) setVacation(toInput(p.vacation_days_year));
      if (p.permit_hours_year != null) setPermits(toInput(p.permit_hours_year));
      if (p.ral != null) setRal(toInput(p.ral));
      if (p.ral_increases.length) {
        setIncs(p.ral_increases.map((i) => ({ date: toDisplay(i.date), monthly: toInput(i.monthly), note: i.note ?? '' })));
      }
      if (p.pension_fund) {
        setFundName(p.pension_fund);
        setFundEmpPct(toInput(p.pension_employee_pct ?? null));
        setFundErPct(toInput(p.pension_employer_pct ?? null));
      }
      setLeaves(p.special_leaves);
    };
    Alert.alert(
      levelCode ? `${t.name} · ${p.level}` : t.name,
      'Verranno impostati:\n• ' + p.summary.join('\n• ') + (p.warnings.length ? '\n\n⚠ ' + p.warnings.join('\n⚠ ') : '') +
        '\n\nPotrai modificare ogni valore prima di salvare.',
      [
        { text: 'Annulla', style: 'cancel' },
        { text: 'Precompila', onPress: apply },
      ]
    );
  }

  const ralN = parseNum(ral);
  const monthly = ralN && payments ? ralN / payments : null;
  const isApprentice = type === 'apprendistato';
  const parsedSteps = isApprentice ? parseStepDrafts(steps) : [];
  const startYmd = fromDisplay(start);
  const parsedIncs = parseIncDrafts(incs);
  const incsJson = parsedIncs !== 'invalid' && parsedIncs.length ? JSON.stringify(parsedIncs) : null;
  const updInc = (i: number, patch: Partial<IncDraft>) => setIncs(incs.map((x, j) => (j === i ? { ...x, ...patch } : x)));
  const timeline =
    isApprentice && parsedSteps !== 'invalid' && parsedSteps.length && startYmd && ralN
      ? apprenticeTimeline(
          {
            ral: ralN,
            contract_type: 'apprendistato',
            apprentice_steps: JSON.stringify(parsedSteps),
            start_date: startYmd,
            monthly_payments: payments,
            ral_increases: incsJson,
          },
          todayYmd()
        )
      : [];
  const totalMonths = parsedSteps === 'invalid' ? 0 : parsedSteps.reduce((s, x) => s + x.months, 0);
  const updStep = (i: number, patch: Partial<StepDraft>) =>
    setSteps(steps.map((s, j) => (j === i ? { ...s, ...patch } : s)));
  const preset = (months: number[]) =>
    setSteps(months.map((m, i) => ({ months: String(m), percent: steps[i]?.percent ?? '' })));

  return (
    <Screen>
      <Stack.Screen options={{ title: isNew ? 'Nuovo contratto' : `Contratto ${companyName}` }} />

      <Card title="Inquadramento">
        <Field label="Mansione / qualifica" value={role} onChangeText={setRole} placeholder="Es. Impiegato tecnico" />
        <Pressable
          onPress={() => setPickerOpen(true)}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: 10,
            padding: 12,
            borderRadius: 12,
            backgroundColor: colors.primarySoft,
            marginBottom: 12,
          }}
        >
          <Ionicons name="library-outline" size={22} color={colors.primary} />
          <View style={{ flex: 1 }}>
            <Text style={{ fontWeight: '700', color: colors.primary }}>
              {template ? template.name : 'Scegli il CCNL per precompilare'}
            </Text>
            <Text style={{ color: colors.muted, fontSize: 12 }}>
              {template
                ? template.custom
                  ? 'Modello personale'
                  : `Dati ${template.minimums_valid_from ? 'aggiornati al ' + toDisplay(template.minimums_valid_from) : 'di riferimento'} · tocca per cambiare`
                : 'Livelli, minimi, ferie, permessi, fondo pensione'}
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color={colors.primary} />
        </Pressable>
        {template && template.levels.length > 0 && (
          <View style={{ marginBottom: 12 }}>
            <Text style={{ fontSize: 13, fontWeight: '600', color: colors.muted, marginBottom: 6 }}>
              Livello (tocca per precompilare la RAL minima)
            </Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
              {template.levels.map((l) => {
                const active = level === l.name || level === l.code;
                return (
                  <Pressable
                    key={l.code}
                    onPress={() => applyTemplate(template, l.code)}
                    style={{
                      paddingVertical: 6,
                      paddingHorizontal: 10,
                      borderRadius: 10,
                      backgroundColor: active ? colors.primary : colors.greySoft,
                    }}
                  >
                    <Text style={{ fontWeight: '700', color: active ? '#fff' : colors.text }}>{l.code}</Text>
                    {l.monthly_minimum != null && (
                      <Text style={{ fontSize: 11, color: active ? '#fff' : colors.muted }}>{eur(l.monthly_minimum, 0)}</Text>
                    )}
                  </Pressable>
                );
              })}
            </View>
          </View>
        )}
        <FieldRow>
          <Field label="CCNL" value={ccnl} onChangeText={setCcnl} placeholder="Es. Commercio" />
          <Field label="Livello" value={level} onChangeText={setLevel} placeholder="Es. 3°" />
        </FieldRow>
        {template && (
          <View style={{ marginBottom: 8 }}>
            {!!(template.vacation_note || template.permits_note || template.minimums_note || template.notes) && (
              <Text style={{ color: colors.muted, fontSize: 12, marginBottom: 4 }}>
                {[template.minimums_note, template.vacation_note, template.permits_note, template.notes]
                  .filter(Boolean)
                  .join(' ')}
              </Text>
            )}
            {template.sources.slice(0, 3).map((src) => (
              <Pressable key={src.url} onPress={() => Linking.openURL(src.url)}>
                <Text style={{ color: colors.primary, fontSize: 12 }} numberOfLines={1}>
                  Fonte: {src.title || src.url}
                </Text>
              </Pressable>
            ))}
          </View>
        )}
        <Segmented<ContractType>
          label="Tipo di contratto"
          value={type}
          onChange={setType}
          options={[
            { value: 'indeterminato', label: 'Indet.' },
            { value: 'determinato', label: 'Determ.' },
            { value: 'apprendistato', label: 'Apprend.' },
            { value: 'altro', label: 'Altro' },
          ]}
        />
        <FieldRow>
          <DateField label="Data assunzione *" value={start} onChangeText={setStart} />
          <DateField label="Data fine" value={end} onChangeText={setEnd} hint="Vuoto se in corso" />
        </FieldRow>
      </Card>

      <Card title="Retribuzione">
        <NumField
          label={isApprentice ? 'RAL piena (a fine apprendistato)' : 'RAL (lordo annuo)'}
          value={ral}
          onChangeText={setRal}
          suffix="€"
          hint={
            (isApprentice ? 'La RAL di ogni periodo si calcola dagli scaglioni qui sotto. ' : '') +
            'Inserisci la RAL di partenza (all’assunzione): gli aumenti CCNL successivi si aggiungono sotto. ' +
            'Se qui metti già la RAL attuale, non ripetere gli aumenti passati.'
          }
        />
        <Segmented<number>
          label="Mensilità"
          value={payments}
          onChange={setPayments}
          options={[
            { value: 12, label: '12' },
            { value: 13, label: '13' },
            { value: 14, label: '14' },
          ]}
        />
        {monthly != null && (
          <Row label={isApprentice ? 'Lordo per mensilità (RAL piena)' : 'Lordo per mensilità'} value={eur(monthly)} />
        )}
        <Segmented<TfrDestination>
          label="Destinazione TFR"
          value={tfrDest}
          onChange={setTfrDest}
          options={[
            { value: 'azienda', label: 'In azienda / INPS' },
            { value: 'fondo', label: 'Fondo pensione' },
          ]}
        />
      </Card>

      {tfrDest === 'fondo' && (
        <Card title="Fondo pensione">
          <Field label="Nome del fondo" value={fundName} onChangeText={setFundName} placeholder="Es. Cometa, Fon.Te., Arco…" />
          <DateField
            label="Data di adesione"
            value={fundStart}
            onChangeText={setFundStart}
            hint="Da questa data il TFR va al fondo; prima resta in azienda. Vuota = dall’inizio del contratto."
          />
          <FieldRow>
            <NumField label="Contributo tuo" value={fundEmpPct} onChangeText={setFundEmpPct} suffix="%" placeholder="es. 1" />
            <NumField label="Contributo datore" value={fundErPct} onChangeText={setFundErPct} suffix="%" placeholder="es. 2" />
          </FieldRow>
          <NumField
            label="Contributo datore fisso (facoltativo)"
            value={fundErFixed}
            onChangeText={setFundErFixed}
            suffix="€/mese"
            hint="Se il datore versa una cifra fissa al mese (in aggiunta o al posto della %)."
          />
          <Text style={{ color: colors.muted, fontSize: 12 }}>
            Percentuali sul lordo del cedolino: servono a stimare i mesi senza importi. Nei cedolini puoi inserire gli
            importi reali, che hanno la precedenza. Di solito il contributo del datore spetta solo se versi almeno il minimo
            a tuo carico previsto dal CCNL. Il contributo tuo e quello del datore sono deducibili fino a{' '}
            {eur(pensionDeductionLimit(new Date().getFullYear()), 2)} l’anno; il TFR versato al fondo non rientra nel limite.
          </Text>
        </Card>
      )}

      <Card
        title="Aumenti CCNL"
        right={
          <Button
            small
            variant="ghost"
            icon="add"
            title="Aumento"
            onPress={() => setIncs([...incs, { date: '', monthly: '', note: '' }])}
          />
        }
      >
        <Text style={{ color: colors.muted, fontSize: 13, marginBottom: 10 }}>
          Aggiungi gli aumenti dei minimi previsti dai rinnovi del CCNL (es. metalmeccanici a giugno). Indica la data di
          decorrenza e l’aumento in € lordi al mese: la RAL cresce di importo × {payments} mensilità. Se hai un superminimo
          che assorbe l’aumento, non inserirlo.
        </Text>
        {incs.length === 0 && <Text style={{ color: colors.muted }}>Nessun aumento inserito.</Text>}
        {incs.map((inc, i) => {
          const p = parseIncDrafts([inc]);
          const ok = p !== 'invalid' && p.length === 1;
          const after =
            ok && ralN && parsedIncs !== 'invalid'
              ? ralN + parsedIncs.filter((x) => x.date <= p[0].date).reduce((s, x) => s + x.monthly * payments, 0)
              : null;
          return (
            <View
              key={i}
              style={{ borderTopWidth: i ? 1 : 0, borderTopColor: colors.border, paddingTop: i ? 12 : 0, marginBottom: 4 }}
            >
              <View style={{ flexDirection: 'row', gap: 10, alignItems: 'flex-start' }}>
                <DateField label="Decorrenza" value={inc.date} onChangeText={(v) => updInc(i, { date: v })} />
                <NumField label="€ lordi/mese" value={inc.monthly} onChangeText={(v) => updInc(i, { monthly: v })} suffix="€" />
                <Pressable onPress={() => setIncs(incs.filter((_, j) => j !== i))} style={{ paddingTop: 34 }} hitSlop={8}>
                  <Ionicons name="trash-outline" size={20} color={colors.red} />
                </Pressable>
              </View>
              <Field label="Nota" value={inc.note} onChangeText={(v) => updInc(i, { note: v })} placeholder="Es. Rinnovo CCNL, tranche giugno" />
              {after != null && ok && (
                <Text style={{ color: colors.green, fontSize: 13, marginTop: -6, marginBottom: 8 }}>
                  +{eur(p[0].monthly * payments)} l’anno · RAL piena da {toDisplay(p[0].date)}: {eur(after, 0)}
                </Text>
              )}
            </View>
          );
        })}
        {parsedIncs === 'invalid' && (
          <Text style={{ color: colors.red, fontSize: 13 }}>Completa data (GG/MM/AAAA) e importo di ogni aumento.</Text>
        )}
      </Card>

      {isApprentice && (
        <Card
          title="Scaglioni apprendistato"
          right={
            <Button
              small
              variant="ghost"
              icon="add"
              title="Scaglione"
              onPress={() => setSteps([...steps, { months: '', percent: '' }])}
            />
          }
        >
          <Text style={{ color: colors.muted, fontSize: 13, marginBottom: 10 }}>
            Indica per ogni periodo la durata e la percentuale della RAL piena che percepisci. Dopo l’ultimo scaglione si
            considera il 100%.
          </Text>
          <View style={{ flexDirection: 'row', gap: 8, marginBottom: 12 }}>
            <Button small variant="secondary" title="36 mesi (3×12)" onPress={() => preset([12, 12, 12])} />
            <Button small variant="secondary" title="18 mesi (3×6)" onPress={() => preset([6, 6, 6])} />
          </View>
          {steps.map((s, i) => (
            <View key={i} style={{ flexDirection: 'row', gap: 10, alignItems: 'flex-start' }}>
              <Text style={{ paddingTop: 36, fontWeight: '700', color: colors.muted, width: 18 }}>{i + 1}.</Text>
              <NumField label="Durata" value={s.months} onChangeText={(v) => updStep(i, { months: v })} suffix="mesi" />
              <NumField label="% della RAL" value={s.percent} onChangeText={(v) => updStep(i, { percent: v })} suffix="%" />
              <Pressable onPress={() => setSteps(steps.filter((_, j) => j !== i))} style={{ paddingTop: 34 }} hitSlop={8}>
                <Ionicons name="trash-outline" size={20} color={colors.red} />
              </Pressable>
            </View>
          ))}
          {parsedSteps === 'invalid' && (
            <Text style={{ color: colors.red, fontSize: 13 }}>Completa mesi e percentuale (1–100) di ogni scaglione.</Text>
          )}
          {totalMonths > 0 && (
            <Text style={{ color: colors.muted, fontSize: 13, marginBottom: 8 }}>
              Durata totale: {totalMonths} mesi ({toInput(totalMonths / 12)} anni)
            </Text>
          )}
          {timeline.map((p) => (
            <View
              key={p.index}
              style={{
                borderRadius: 10,
                padding: 10,
                marginTop: 6,
                backgroundColor: p.current ? colors.primarySoft : colors.greySoft,
              }}
            >
              <Text style={{ fontWeight: '700', color: colors.text }}>
                {p.percent === 100 && !p.to ? 'Qualifica piena' : `Scaglione ${p.index}`} · {toInput(p.percent)}%
                {p.current ? '  (attuale)' : ''}
              </Text>
              <Text style={{ color: colors.muted, fontSize: 13 }}>
                {toDisplay(p.from)} → {p.to ? toDisplay(p.to) : 'in poi'}
              </Text>
              <Text style={{ color: colors.text, fontSize: 13, marginTop: 2 }}>
                RAL {eur(p.ral, 0)} · {eur(p.monthlyGross)} lordi per mensilità
              </Text>
            </View>
          ))}
        </Card>
      )}

      <Card title="Orario">
        <NumField label="Ore settimanali" value={weeklyHours} onChangeText={setWeeklyHours} suffix="h" />
        <Text style={{ fontSize: 13, fontWeight: '600', color: colors.muted, marginBottom: 6 }}>Giorni lavorativi</Text>
        <View style={{ flexDirection: 'row', gap: 6, marginBottom: 12 }}>
          {WEEK_ORDER.map((d) => {
            const on = workDays.includes(d);
            return (
              <Pressable
                key={d}
                onPress={() => setWorkDays(on ? workDays.filter((x) => x !== d) : [...workDays, d])}
                style={{
                  flex: 1,
                  paddingVertical: 10,
                  borderRadius: 10,
                  alignItems: 'center',
                  backgroundColor: on ? colors.primary : colors.greySoft,
                }}
              >
                <Text style={{ fontWeight: '700', fontSize: 12, color: on ? '#fff' : colors.muted }}>
                  {WEEKDAYS_SHORT[d]}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </Card>

      <Card title="Ferie, permessi e festività">
        <FieldRow>
          <NumField label="Ferie annue" value={vacation} onChangeText={setVacation} suffix="gg" />
          <NumField label="Permessi annui (ROL + ex fest.)" value={permits} onChangeText={setPermits} suffix="h" />
        </FieldRow>
        <Text style={{ color: colors.muted, fontSize: 12, marginTop: -6, marginBottom: 12 }}>
          Valori tipici: 20 gg ferie su 5 giorni (26 su 6). Permessi: dipende dal CCNL (es. 72 h ROL + 32 h ex festività).
          Verifica sul tuo cedolino.
        </Text>
        <FieldRow>
          <Field label="Santo patrono (GG/MM)" value={patronDay} onChangeText={setPatronDay} placeholder="Es. 19/09" keyboardType="numbers-and-punctuation" />
          <Field label="Patrono di" value={patronName} onChangeText={setPatronName} placeholder="Es. Napoli" />
        </FieldRow>
      </Card>

      <Card title="Permessi speciali">
        <Text style={{ color: colors.muted, fontSize: 12, marginBottom: 8 }}>
          Permessi che non scalano ferie e ROL (donazione sangue, lutto, matrimonio, studio…). Puoi segnarli nel calendario
          presenze come “Permesso speciale”. Correggi quantità o aggiungi quelli del tuo accordo aziendale.
        </Text>
        <SpecialLeavesEditor leaves={leaves} onChange={setLeaves} />
      </Card>

      <Card title="Note">
        <Field label="Note" value={notes} onChangeText={setNotes} multiline />
      </Card>

      {!isNew && (
        <Button
          title="Situazione iniziale (TFR, ferie, permessi)"
          variant="secondary"
          icon="time-outline"
          onPress={() => router.push(`/situazione/${params.id}`)}
        />
      )}
      <Button title="Salva contratto" icon="checkmark" onPress={save} />
      {!isNew && <Button title="Elimina contratto" variant="danger" icon="trash-outline" onPress={remove} />}
      <CcnlPicker
        visible={pickerOpen}
        templates={templates}
        selectedId={ccnlId}
        onClose={() => setPickerOpen(false)}
        onManage={() => {
          setPickerOpen(false);
          router.push('/ccnl');
        }}
        onSelect={(t) => {
          setPickerOpen(false);
          if (!t) {
            setCcnlId(null);
            return;
          }
          applyTemplate(t, null);
        }}
      />
    </Screen>
  );
}
