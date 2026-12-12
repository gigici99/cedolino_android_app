import Ionicons from '@expo/vector-icons/Ionicons';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useEffect, useState } from 'react';
import { Alert, Pressable, Text, View } from 'react-native';
import {
  Button,
  Card,
  Chip,
  ChipGroup,
  Empty,
  Field,
  FieldRow,
  NumField,
  Row,
  Screen,
  Segmented,
  Stepper,
} from '@/components/ui';
import {
  deletePayslip,
  findPayslip,
  getPayslip,
  getPreviousPayslip,
  listAttendance,
  listContracts,
  listHolidaysBetween,
  listPayslipItems,
  savePayslip,
  type ContractWithCompany,
  type Payslip,
  type PayslipItem,
  type PayslipKind,
} from '@/db/repo';
import { buildMonth, estimateTfrQuota, summarizeMonth } from '@/lib/calc';
import { currentYearMonth, daysInMonth, ymd } from '@/lib/dates';
import { eur, MONTHS_SHORT, parseNum, toInput } from '@/lib/format';
import { colors } from '@/theme';

type ItemDraft = { description: string; kind: 'competenza' | 'trattenuta'; quantity: string; amount: string };

type NumKey =
  | 'gross' | 'net' | 'social_contrib' | 'irpef' | 'local_taxes' | 'tfr_quota' | 'worked_days' | 'worked_hours'
  | 'overtime_hours' | 'vacation_accrued' | 'vacation_taken' | 'permit_accrued' | 'permit_taken'
  | 'holidays_enjoyed' | 'holidays_not_enjoyed' | 'holidays_worked'
  | 'regional_tax' | 'municipal_tax' | 'municipal_advance'
  | 'fund_employee' | 'fund_employer' | 'fund_voluntary';

const NUM_KEYS: NumKey[] = [
  'gross', 'net', 'social_contrib', 'irpef', 'local_taxes', 'tfr_quota', 'worked_days', 'worked_hours',
  'overtime_hours', 'vacation_accrued', 'vacation_taken', 'permit_accrued', 'permit_taken', 'holidays_enjoyed',
  'holidays_not_enjoyed', 'holidays_worked', 'regional_tax', 'municipal_tax', 'municipal_advance',
  'fund_employee', 'fund_employer', 'fund_voluntary',
];

/** Addizionali separate: la loro somma va in local_taxes (usato dai riepiloghi). */
const LOCAL_KEYS = ['regional_tax', 'municipal_tax', 'municipal_advance'] as const;

/** Voci frequenti da aggiungere con un tocco. */
const QUICK_ITEMS: { description: string; kind: ItemDraft['kind'] }[] = [
  { description: 'Straordinari', kind: 'competenza' },
  { description: 'Superminimo', kind: 'competenza' },
  { description: 'Trattamento integrativo', kind: 'competenza' },
  { description: 'Premio di risultato', kind: 'competenza' },
  { description: 'Buoni pasto', kind: 'competenza' },
  { description: 'Fondo pensione', kind: 'trattenuta' },
  { description: 'Trattenuta sindacale', kind: 'trattenuta' },
  { description: 'Conguaglio IRPEF', kind: 'trattenuta' },
];

/** Contratto attivo nel mese indicato (se più contratti), altrimenti il più recente. */
function contractForMonth(list: ContractWithCompany[], year: number, month: number) {
  const first = ymd(year, month, 1);
  const last = ymd(year, month, daysInMonth(year, month));
  return list.find((c) => c.start_date <= last && (!c.end_date || c.end_date >= first)) ?? list[0];
}

export default function CedolinoEdit() {
  const db = useSQLiteContext();
  const params = useLocalSearchParams<{ id: string; year?: string }>();
  const isNew = params.id === 'new';
  const now = currentYearMonth();

  const [loaded, setLoaded] = useState(false);
  const [contracts, setContracts] = useState<ContractWithCompany[]>([]);
  const [contractId, setContractId] = useState<number | null>(null);
  const [year, setYear] = useState(params.year ? Number(params.year) : now.year);
  const [month, setMonth] = useState(now.month);
  const [kind, setKind] = useState<PayslipKind>('mensile');
  const [vals, setVals] = useState<Record<NumKey, string>>(
    Object.fromEntries(NUM_KEYS.map((k) => [k, ''])) as Record<NumKey, string>
  );
  const [notes, setNotes] = useState('');
  const [items, setItems] = useState<ItemDraft[]>([]);
  const [showDetails, setShowDetails] = useState(false);
  /** Cedolino inserito prima delle addizionali separate: importo unico in local_taxes. */
  const [legacyLocal, setLegacyLocal] = useState(false);

  const set = (k: NumKey) => (s: string) => setVals((v) => ({ ...v, [k]: s }));

  useEffect(() => {
    (async () => {
      const list = await listContracts(db);
      setContracts(list);
      if (isNew) {
        const c = contractForMonth(list, year, month);
        // Le maturate non vengono precompilate: se restano vuote vale il contratto (vedi placeholder).
        if (c) setContractId(c.id);
      } else {
        const p = await getPayslip(db, Number(params.id));
        if (p) {
          setContractId(p.contract_id);
          setYear(p.year);
          setMonth(p.month);
          setKind(p.kind);
          setNotes(p.notes ?? '');
          setVals(Object.fromEntries(NUM_KEYS.map((k) => [k, toInput(p[k])])) as Record<NumKey, string>);
          setLegacyLocal(p.local_taxes != null && LOCAL_KEYS.every((k) => p[k] == null));
          const its = await listPayslipItems(db, p.id);
          setItems(
            its.map((i) => ({
              description: i.description,
              kind: i.kind,
              quantity: toInput(i.quantity),
              amount: toInput(i.amount),
            }))
          );
          setShowDetails(true);
        }
      }
      setLoaded(true);
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [db, params.id]);

  const contract = contracts.find((c) => c.id === contractId) ?? null;

  async function fillFromAttendance() {
    if (!contract) return;
    const from = ymd(year, month, 1);
    const to = ymd(year, month, daysInMonth(year, month));
    const [hol, att] = await Promise.all([
      listHolidaysBetween(db, from, to),
      listAttendance(db, contract.id, from, to),
    ]);
    const s = summarizeMonth(contract, buildMonth(contract, year, month, hol, att));
    setVals((v) => ({
      ...v,
      worked_days: toInput(s.workedDays),
      worked_hours: toInput(s.workedHours),
      overtime_hours: toInput(s.overtimeHours),
      vacation_taken: toInput(s.vacationDays),
      permit_taken: toInput(s.permitHours),
      holidays_enjoyed: toInput(s.holidaysEnjoyed),
      holidays_not_enjoyed: toInput(s.holidaysNotEnjoyed),
      holidays_worked: toInput(s.holidaysWorked),
    }));
    setShowDetails(true);
    const names = s.holidayNames.map((h) => `• ${h.name} (${h.status})`).join('\n');
    Alert.alert(
      'Compilato da presenze',
      `Giorni lavorativi: ${s.workingDays}\nGiorni lavorati: ${toInput(s.workedDays)}` + (names ? `\n\nFestività del mese:\n${names}` : '')
    );
  }

  async function copyFromPrevious() {
    if (!contract) return;
    const prev = await getPreviousPayslip(db, contract.id, year, month);
    if (!prev) {
      Alert.alert('Nessun cedolino precedente', 'Non ci sono cedolini prima di questo mese per il contratto.');
      return;
    }
    const keys = ['social_contrib', 'irpef', ...LOCAL_KEYS, 'fund_employee', 'fund_employer'] as const;
    if (LOCAL_KEYS.every((k) => prev[k] == null) && prev.local_taxes != null) {
      Alert.alert(
        'Addizionali non suddivise',
        `Nel cedolino di ${MONTHS_SHORT[prev.month - 1]} ${prev.year} le addizionali sono un importo unico (${eur(prev.local_taxes)}): inseriscile a mano.`
      );
    }
    setVals((v) => ({
      ...v,
      ...Object.fromEntries(keys.filter((k) => prev[k] != null).map((k) => [k, toInput(prev[k])])),
    }));
  }

  async function save() {
    if (!contract) {
      Alert.alert('Manca il contratto', 'Configura prima azienda e contratto dalle Impostazioni.');
      return;
    }
    const gross = parseNum(vals.gross);
    const net = parseNum(vals.net);
    if (gross == null || net == null) {
      Alert.alert('Dati mancanti', 'Inserisci almeno lordo e netto.');
      return;
    }
    const dup = await findPayslip(db, contract.id, year, month, kind);
    if (dup && (isNew || dup.id !== Number(params.id))) {
      Alert.alert('Già presente', `Esiste già un cedolino ${kind} per ${MONTHS_SHORT[month - 1]} ${year}.`);
      return;
    }
    const p: Omit<Payslip, 'id'> & { id?: number } = {
      id: isNew ? undefined : Number(params.id),
      contract_id: contract.id,
      year,
      month,
      kind,
      notes: notes.trim() || null,
      ...(Object.fromEntries(NUM_KEYS.map((k) => [k, parseNum(vals[k])])) as Record<NumKey, number | null>),
      gross,
      net,
    };
    const parts = LOCAL_KEYS.map((k) => p[k]);
    if (parts.some((x) => x != null)) {
      p.local_taxes = Math.round(parts.reduce<number>((a, x) => a + (x ?? 0), 0) * 100) / 100;
    } else if (!legacyLocal) {
      p.local_taxes = null;
    }
    const its: PayslipItem[] = items
      .filter((i) => i.description.trim() && parseNum(i.amount) != null)
      .map((i) => ({
        description: i.description.trim(),
        kind: i.kind,
        quantity: parseNum(i.quantity),
        amount: parseNum(i.amount) ?? 0,
      }));
    try {
      await savePayslip(db, p, its);
      router.back();
    } catch (e) {
      Alert.alert('Errore', e instanceof Error ? e.message : String(e));
    }
  }

  function remove() {
    Alert.alert('Eliminare il cedolino?', 'Questa operazione non si può annullare.', [
      { text: 'Annulla', style: 'cancel' },
      {
        text: 'Elimina',
        style: 'destructive',
        onPress: async () => {
          await deletePayslip(db, Number(params.id));
          router.back();
        },
      },
    ]);
  }

  if (!loaded) return <Screen>{null}</Screen>;

  if (!contracts.length) {
    return (
      <Screen>
        <Empty
          icon="briefcase-outline"
          title="Nessun contratto"
          text="Prima di inserire un cedolino configura azienda e contratto."
          action={<Button title="Configura ora" onPress={() => router.replace('/azienda/new')} />}
        />
      </Screen>
    );
  }

  const g = parseNum(vals.gross);
  const num = (k: NumKey) => parseNum(vals[k]) ?? 0;
  const localSplit = LOCAL_KEYS.some((k) => parseNum(vals[k]) != null);
  const localTotal = localSplit ? LOCAL_KEYS.reduce((a, k) => a + num(k), 0) : legacyLocal ? num('local_taxes') : 0;
  const deductions = num('social_contrib') + num('irpef') + localTotal;
  const itemsSum = (k: ItemDraft['kind']) =>
    items.filter((i) => i.kind === k).reduce((a, i) => a + (parseNum(i.amount) ?? 0), 0);
  const otherDeductions = itemsSum('trattenuta');
  const otherEarnings = itemsSum('competenza');
  // Fondo pensione: stime dal lordo con le % del contratto (suggerimento nei campi vuoti)
  const fundShown =
    contract?.tfr_destination === 'fondo' ||
    (['fund_employee', 'fund_employer', 'fund_voluntary'] as const).some((k) => vals[k].trim() !== '');
  const fundEst = (pct: number | null | undefined, fixed = 0) =>
    g != null && g > 0 && (pct || fixed) ? `stima: ${toInput(Math.round((g * (pct ?? 0)) / 100 * 100) / 100 + fixed)}` : undefined;

  return (
    <Screen>
      <Stack.Screen options={{ title: isNew ? 'Nuovo cedolino' : 'Modifica cedolino' }} />

      {contracts.length > 1 && (
        <Card title="Contratto">
          <ChipGroup>
            {contracts.map((c) => (
              <Chip
                key={c.id}
                label={`${c.company_name}${c.role ? ' · ' + c.role : ''}`}
                active={c.id === contractId}
                onPress={() => setContractId(c.id)}
              />
            ))}
          </ChipGroup>
        </Card>
      )}

      <Card title="Periodo">
        <Stepper label={String(year)} onPrev={() => setYear(year - 1)} onNext={() => setYear(year + 1)} />
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginVertical: 12 }}>
          {MONTHS_SHORT.map((m, i) => (
            <Pressable
              key={m}
              onPress={() => setMonth(i + 1)}
              style={{
                width: '22%',
                flexGrow: 1,
                paddingVertical: 10,
                borderRadius: 10,
                alignItems: 'center',
                backgroundColor: month === i + 1 ? colors.primary : colors.greySoft,
              }}
            >
              <Text style={{ fontWeight: '700', color: month === i + 1 ? '#fff' : colors.text }}>{m}</Text>
            </Pressable>
          ))}
        </View>
        <Segmented<PayslipKind>
          value={kind}
          onChange={setKind}
          options={[
            { value: 'mensile', label: 'Mensile' },
            { value: 'tredicesima', label: '13ª' },
            { value: 'quattordicesima', label: '14ª' },
            { value: 'altro', label: 'Altro' },
          ]}
        />
      </Card>

      <Card title="Importi">
        <FieldRow>
          <NumField label="Lordo (tot. competenze)" value={vals.gross} onChangeText={set('gross')} suffix="€" />
          <NumField label="Netto in busta" value={vals.net} onChangeText={set('net')} suffix="€" />
        </FieldRow>
        <NumField label="Quota TFR del mese" value={vals.tfr_quota} onChangeText={set('tfr_quota')} suffix="€" />
        {g != null && g > 0 && (
          <Button
            small
            variant="ghost"
            icon="calculator-outline"
            title={`Stima TFR (lordo / 13,5 = ${eur(estimateTfrQuota(g))})`}
            onPress={() => set('tfr_quota')(toInput(estimateTfrQuota(g)))}
          />
        )}
      </Card>

      <Card
        title="Trattenute"
        right={<Button small variant="ghost" icon="copy-outline" title="Mese prec." onPress={copyFromPrevious} />}
      >
        <FieldRow>
          <NumField label="Contributi INPS" value={vals.social_contrib} onChangeText={set('social_contrib')} suffix="€" />
          <NumField label="IRPEF" value={vals.irpef} onChangeText={set('irpef')} suffix="€" />
        </FieldRow>
        <FieldRow>
          <NumField label="Add. regionale" value={vals.regional_tax} onChangeText={set('regional_tax')} suffix="€" />
          <NumField label="Add. comunale" value={vals.municipal_tax} onChangeText={set('municipal_tax')} suffix="€" />
        </FieldRow>
        <NumField
          label="Acconto add. comunale"
          value={vals.municipal_advance}
          onChangeText={set('municipal_advance')}
          suffix="€"
          hint="Regionale e comunale sono il saldo dell’anno precedente, rateizzato; l’acconto riguarda l’anno in corso."
        />
        {legacyLocal && !localSplit && (
          <NumField
            label="Addizionali (importo unico, inserito prima)"
            value={vals.local_taxes}
            onChangeText={set('local_taxes')}
            suffix="€"
            hint="Se compili i campi separati sopra, questo importo viene sostituito dalla loro somma."
          />
        )}
        {deductions > 0 && (
          <>
            <Row
              label="Totale trattenute"
              value={eur(deductions)}
              bold
              hint={`INPS ${eur(num('social_contrib'))} · IRPEF ${eur(num('irpef'))} · Addizionali ${eur(localTotal)}`}
            />
            {otherDeductions > 0 && <Row label="+ altre trattenute (voci)" value={eur(otherDeductions)} />}
          </>
        )}
      </Card>

      {fundShown && (
        <Card title={`Fondo pensione${contract?.pension_fund ? ' · ' + contract.pension_fund : ''}`}>
          <FieldRow>
            <NumField
              label="Contributo tuo"
              value={vals.fund_employee}
              onChangeText={set('fund_employee')}
              suffix="€"
              placeholder={fundEst(contract?.pension_employee_pct)}
            />
            <NumField
              label="Contributo datore"
              value={vals.fund_employer}
              onChangeText={set('fund_employer')}
              suffix="€"
              placeholder={fundEst(contract?.pension_employer_pct, kind === 'mensile' ? contract?.pension_employer_fixed ?? 0 : 0)}
            />
          </FieldRow>
          <NumField
            label="Versamento volontario extra"
            value={vals.fund_voluntary}
            onChangeText={set('fund_voluntary')}
            suffix="€"
            hint="Importi del cedolino: contano nel limite deducibile. Il TFR versato al fondo è la “Quota TFR” sopra e non conta. Se lasci vuoto vale la stima dalle % del contratto."
          />
        </Card>
      )}

      <Card
        title="Presenze, ferie e festività"
        right={
          <Pressable onPress={() => setShowDetails(!showDetails)} hitSlop={10}>
            <Ionicons name={showDetails ? 'chevron-up' : 'chevron-down'} size={22} color={colors.primary} />
          </Pressable>
        }
      >
        <Button
          variant="secondary"
          icon="sparkles-outline"
          title="Compila da presenze e calendario"
          onPress={fillFromAttendance}
        />
        {showDetails && (
          <View style={{ marginTop: 16 }}>
            <FieldRow>
              <NumField label="Giorni lavorati" value={vals.worked_days} onChangeText={set('worked_days')} />
              <NumField label="Ore lavorate" value={vals.worked_hours} onChangeText={set('worked_hours')} />
            </FieldRow>
            <NumField label="Ore straordinario" value={vals.overtime_hours} onChangeText={set('overtime_hours')} />
            <FieldRow>
              <NumField
                label="Ferie maturate (gg)"
                value={vals.vacation_accrued}
                onChangeText={set('vacation_accrued')}
                placeholder={contract ? `da contratto: ${toInput(contract.vacation_days_year / 12)}` : undefined}
              />
              <NumField label="Ferie godute (gg)" value={vals.vacation_taken} onChangeText={set('vacation_taken')} />
            </FieldRow>
            <FieldRow>
              <NumField
                label="Permessi maturati (h)"
                value={vals.permit_accrued}
                onChangeText={set('permit_accrued')}
                placeholder={contract ? `da contratto: ${toInput(contract.permit_hours_year / 12)}` : undefined}
              />
              <NumField label="Permessi goduti (h)" value={vals.permit_taken} onChangeText={set('permit_taken')} />
            </FieldRow>
            <FieldRow>
              <NumField label="Festività godute" value={vals.holidays_enjoyed} onChangeText={set('holidays_enjoyed')} />
              <NumField
                label="Festività non godute"
                value={vals.holidays_not_enjoyed}
                onChangeText={set('holidays_not_enjoyed')}
              />
            </FieldRow>
            <NumField
              label="Festività lavorate"
              value={vals.holidays_worked}
              onChangeText={set('holidays_worked')}
              hint="Non godute = festività cadute di domenica/riposo, di norma pagate in più (verifica il tuo CCNL)."
            />
            <Text style={{ color: colors.muted, fontSize: 12 }}>
              Ferie e permessi: lascia vuoto “maturati” per usare il valore del contratto. I valori inseriti qui hanno la
              precedenza sul calendario presenze per il saldo.
            </Text>
          </View>
        )}
      </Card>

      <Card
        title="Altre voci del cedolino"
        right={
          <Button
            small
            variant="ghost"
            icon="add"
            title="Voce"
            onPress={() => setItems([...items, { description: '', kind: 'competenza', quantity: '', amount: '' }])}
          />
        }
      >
        {items.length === 0 && (
          <Text style={{ color: colors.muted, marginBottom: 8 }}>
            Facoltativo, solo promemoria: lordo e netto restano i valori usati nei totali.
          </Text>
        )}
        <ChipGroup>
          {QUICK_ITEMS.filter((q) => !items.some((i) => i.description.trim() === q.description)).map((q) => (
            <Chip
              key={q.description}
              label={`${q.kind === 'competenza' ? '+' : '−'} ${q.description}`}
              onPress={() => setItems([...items, { description: q.description, kind: q.kind, quantity: '', amount: '' }])}
            />
          ))}
        </ChipGroup>
        {items.map((it, idx) => {
          const upd = (patch: Partial<ItemDraft>) => setItems(items.map((x, j) => (j === idx ? { ...x, ...patch } : x)));
          return (
            <View key={idx} style={{ borderTopWidth: idx ? 1 : 0, borderTopColor: colors.border, paddingTop: idx ? 12 : 0 }}>
              <FieldRow>
                <Field label="Descrizione" value={it.description} onChangeText={(s) => upd({ description: s })} />
                <Pressable onPress={() => setItems(items.filter((_, j) => j !== idx))} style={{ paddingTop: 30 }} hitSlop={8}>
                  <Ionicons name="trash-outline" size={20} color={colors.red} />
                </Pressable>
              </FieldRow>
              <Segmented
                value={it.kind}
                onChange={(k) => upd({ kind: k })}
                options={[
                  { value: 'competenza', label: 'Competenza (+)' },
                  { value: 'trattenuta', label: 'Trattenuta (−)' },
                ]}
              />
              <FieldRow>
                <NumField label="Quantità / ore" value={it.quantity} onChangeText={(s) => upd({ quantity: s })} />
                <NumField label="Importo" value={it.amount} onChangeText={(s) => upd({ amount: s })} suffix="€" />
              </FieldRow>
            </View>
          );
        })}
        {(otherEarnings > 0 || otherDeductions > 0) && (
          <View style={{ marginTop: 8 }}>
            {otherEarnings > 0 && <Row label="Totale voci competenza" value={eur(otherEarnings)} color={colors.green} />}
            {otherDeductions > 0 && <Row label="Totale voci trattenuta" value={eur(otherDeductions)} color={colors.red} />}
          </View>
        )}
      </Card>

      <Card title="Note">
        <Field label="Note" value={notes} onChangeText={setNotes} multiline placeholder="Es. conguaglio IRPEF, premio…" />
      </Card>

      <Button title="Salva cedolino" icon="checkmark" onPress={save} />
      {!isNew && <Button title="Elimina" variant="danger" icon="trash-outline" onPress={remove} />}
    </Screen>
  );
}
