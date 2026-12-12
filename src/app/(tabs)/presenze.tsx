import Ionicons from '@expo/vector-icons/Ionicons';
import { router, useFocusEffect } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useMemo, useState } from 'react';
import { Alert, Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import {
  Bar,
  Button,
  Card,
  Chip,
  ChipGroup,
  Divider,
  Empty,
  Field,
  NumField,
  Row,
  Screen,
  Stat,
  Stepper,
  Grid,
  type IconName,
} from '@/components/ui';
import {
  clearAttendance,
  clearLeaveBalances,
  listAttendance,
  listContracts,
  listHolidaysBetween,
  setAttendance,
  setLeaveBalance,
  type Attendance,
  type AttendanceType,
  type ContractWithCompany,
  type Holiday,
  type LeaveBalance,
} from '@/db/repo';
import { buildMonth, dailyHours, summarizeMonth, type DayInfo } from '@/lib/calc';
import type { LeaveYear } from '@/lib/leave';
import { loadLeaveHistory } from '@/lib/leaveData';
import { leaveAllowanceYear, mergeLeaves, parseSpecialLeaves, type SpecialLeave } from '@/lib/ccnl';
import { currentYearMonth, daysInMonth, toDisplay, todayYmd, ymd } from '@/lib/dates';
import { fmtQty, MONTHS, parseNum, toInput } from '@/lib/format';
import { ensureHolidays } from '@/lib/holidays';
import { colors, radius } from '@/theme';

type TypeMeta = { label: string; short: string; color: string; bg: string; icon: IconName; hours?: 'required' | 'optional' };

const TYPES: Record<AttendanceType, TypeMeta> = {
  ferie: { label: 'Ferie', short: 'F', color: colors.orange, bg: colors.orangeSoft, icon: 'sunny-outline', hours: 'optional' },
  permesso: { label: 'Permesso (ROL/ex fest.)', short: 'P', color: colors.purple, bg: colors.purpleSoft, icon: 'time-outline', hours: 'required' },
  malattia: { label: 'Malattia', short: 'M', color: colors.red, bg: colors.redSoft, icon: 'medkit-outline' },
  smart: { label: 'Smart working', short: 'SW', color: colors.teal, bg: colors.tealSoft, icon: 'laptop-outline' },
  straordinario: { label: 'Straordinario', short: 'S+', color: colors.primary, bg: colors.primarySoft, icon: 'flash-outline', hours: 'required' },
  lavoro_festivo: { label: 'Lavoro in festivo', short: 'LF', color: colors.green, bg: colors.greenSoft, icon: 'briefcase-outline', hours: 'optional' },
  permesso_speciale: { label: 'Permesso speciale (lutto, sangue, 104…)', short: 'PS', color: colors.green, bg: colors.greenSoft, icon: 'heart-outline', hours: 'optional' },
  assenza: { label: 'Altra assenza', short: 'A', color: colors.muted, bg: colors.greySoft, icon: 'remove-circle-outline' },
};

// Lunedì come primo giorno della settimana
const WEEK_HEAD = ['L', 'M', 'M', 'G', 'V', 'S', 'D'];

export default function Presenze() {
  const db = useSQLiteContext();
  const now = currentYearMonth();
  const [year, setYear] = useState(now.year);
  const [month, setMonth] = useState(now.month);
  const [contracts, setContracts] = useState<ContractWithCompany[]>([]);
  const [contractId, setContractId] = useState<number | null>(null);
  const [holidays, setHolidays] = useState<Holiday[]>([]);
  const [att, setAtt] = useState<Attendance[]>([]);
  const [history, setHistory] = useState<LeaveYear[]>([]);
  const [yearSpecial, setYearSpecial] = useState<Attendance[]>([]);
  const [companyContractIds, setCompanyContractIds] = useState<number[]>([]);
  const [selected, setSelected] = useState<DayInfo | null>(null);
  const [editCarry, setEditCarry] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const contract = contracts.find((c) => c.id === contractId) ?? null;

  const load = useCallback(async () => {
    const list = await listContracts(db);
    setContracts(list);
    const first = ymd(year, month, 1);
    const last = ymd(year, month, daysInMonth(year, month));
    // contratto attivo nel mese visualizzato (se non scelto manualmente)
    let cid = contractId;
    if (!cid || !list.some((c) => c.id === cid)) {
      cid = (list.find((c) => c.start_date <= last && (!c.end_date || c.end_date >= first)) ?? list[0])?.id ?? null;
      setContractId(cid);
    }
    let hol = await listHolidaysBetween(db, first, last);
    if (!hol.length) {
      try {
        await ensureHolidays(db, year);
        hol = await listHolidaysBetween(db, first, last);
      } catch {}
    }
    setHolidays(hol);
    const cur = list.find((c) => c.id === cid);
    if (cur) {
      const [a, lh, ya] = await Promise.all([
        listAttendance(db, cur.id, first, last),
        loadLeaveHistory(db, cur, year),
        listAttendance(db, cur.id, `${year}-01-01`, `${year}-12-31`),
      ]);
      setAtt(a);
      setYearSpecial(ya.filter((x) => x.type === 'permesso_speciale'));
      setHistory(lh.history);
      setCompanyContractIds(lh.contractIds);
    }
    setLoaded(true);
  }, [db, year, month, contractId]);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load])
  );

  const days = useMemo(
    () => (contract ? buildMonth(contract, year, month, holidays, att) : []),
    [contract, year, month, holidays, att]
  );
  const summary = useMemo(() => (contract ? summarizeMonth(contract, days) : null), [contract, days]);
  const leave = useMemo(() => history.find((h) => h.year === year) ?? null, [history, year]);
  /** Permessi speciali del contratto (contratti creati prima dei modelli CCNL: quelli di legge). */
  const specialLeaves = useMemo<SpecialLeave[]>(
    () => (contract?.special_leaves ? parseSpecialLeaves(contract.special_leaves) : mergeLeaves([])),
    [contract]
  );

  function shiftMonth(delta: number) {
    let m = month + delta;
    let y = year;
    if (m < 1) { m = 12; y--; }
    if (m > 12) { m = 1; y++; }
    setMonth(m);
    setYear(y);
  }

  if (!loaded) return <Screen>{null}</Screen>;
  if (!contract) {
    return (
      <Screen>
        <Empty
          icon="calendar-outline"
          title="Nessun contratto"
          text="Configura un contratto per tenere traccia di presenze, ferie e permessi."
          action={<Button title="Configura" onPress={() => router.push('/azienda/new')} />}
        />
      </Screen>
    );
  }

  const leadingBlanks = (days[0].weekday + 6) % 7;
  const today = todayYmd();

  return (
    <Screen>
      {contracts.length > 1 && (
        <ChipGroup>
          {contracts.map((c) => (
            <Chip key={c.id} label={c.company_name} active={c.id === contractId} onPress={() => setContractId(c.id)} />
          ))}
        </ChipGroup>
      )}
      {leave && (
        <Grid>
          <Stat
            label={`Ferie rimanenti ${year}`}
            value={`${fmtQty(leave.vacation.available)} gg`}
            sub={`${fmtQty(leave.vacation.available * leave.dailyHours)} h · usate ${fmtQty(leave.vacation.taken)} gg (${fmtQty(leave.vacation.taken * leave.dailyHours)} h)`}
            icon="sunny-outline"
            color={leave.vacation.available < 0 ? colors.red : colors.orange}
          />
          <Stat
            label={`Permessi rimanenti ${year}`}
            value={`${fmtQty(leave.permits.available)} h`}
            sub={`usati ${fmtQty(leave.permits.taken)} h su ${fmtQty(leave.permits.carry + leave.permits.accrued)} h maturati`}
            icon="time-outline"
            color={leave.permits.available < 0 ? colors.red : colors.purple}
          />
        </Grid>
      )}

      <Stepper label={`${MONTHS[month - 1]} ${year}`} onPrev={() => shiftMonth(-1)} onNext={() => shiftMonth(1)} />

      <Card>
        <View style={s.week}>
          {WEEK_HEAD.map((d, i) => (
            <Text key={i} style={[s.weekHead, i >= 5 && { color: colors.red }]}>{d}</Text>
          ))}
        </View>
        <View style={s.week}>
          {Array.from({ length: leadingBlanks }).map((_, i) => (
            <View key={`b${i}`} style={s.cell} />
          ))}
          {days.map((d) => {
            const meta = d.att ? TYPES[d.att.type] : null;
            const isHoliday = !!d.holiday;
            const off = !d.inContract;
            const restDay = !d.isWorkDay && !isHoliday;
            return (
              <Pressable
                key={d.date}
                disabled={off}
                onPress={() => setSelected(d)}
                style={[
                  s.cell,
                  s.dayCell,
                  meta && { backgroundColor: meta.bg },
                  !meta && isHoliday && { backgroundColor: colors.redSoft },
                  !meta && restDay && { backgroundColor: colors.greySoft },
                  d.date === today && { borderColor: colors.primary, borderWidth: 2 },
                  off && { opacity: 0.3 },
                ]}
              >
                <Text
                  style={[
                    s.dayNum,
                    (isHoliday || d.weekday === 0) && { color: colors.red },
                    restDay && !isHoliday && d.weekday !== 0 && { color: colors.muted },
                  ]}
                >
                  {d.day}
                </Text>
                {meta ? (
                  <Text style={[s.dayTag, { color: meta.color }]}>
                    {meta.short}
                    {d.att?.hours ? fmtQty(d.att.hours) : ''}
                  </Text>
                ) : isHoliday ? (
                  <View style={s.dot} />
                ) : null}
              </Pressable>
            );
          })}
        </View>
        <View style={s.legend}>
          {(Object.keys(TYPES) as AttendanceType[]).map((t) => (
            <View key={t} style={s.legendItem}>
              <View style={[s.legendDot, { backgroundColor: TYPES[t].color }]} />
              <Text style={s.legendText}>{TYPES[t].label.split(' (')[0]}</Text>
            </View>
          ))}
          <View style={s.legendItem}>
            <View style={[s.legendDot, { backgroundColor: colors.red }]} />
            <Text style={s.legendText}>Festività</Text>
          </View>
        </View>
        <Text style={{ color: colors.muted, fontSize: 12, marginTop: 8 }}>
          I giorni lavorativi senza segnalazioni contano come lavorati. Tocca un giorno per segnare ferie, permessi…
        </Text>
      </Card>

      {summary && (
        <Card title={`Riepilogo ${MONTHS[month - 1]}`}>
          <Row label="Giorni lavorativi" value={fmtQty(summary.workingDays)} />
          <Row label="Giorni lavorati" value={fmtQty(summary.workedDays)} bold />
          <Row label="Ore previste da contratto" value={`${fmtQty(summary.expectedHours)} h`} />
          <Row label="Ore lavorate" value={`${fmtQty(summary.workedHours)} h`} bold />
          <Row
            label="Ferie usate"
            value={`${fmtQty(summary.vacationDays)} gg · ${fmtQty(summary.vacationDays * dailyHours(contract))} h`}
            color={colors.orange}
          />
          <Row label="Permessi usati" value={`${fmtQty(summary.permitHours)} h`} color={colors.purple} />
          {summary.holidayWorkedDays > 0 && (
            <Row label="Lavoro in festivo/riposo" value={`${summary.holidayWorkedDays} gg · ${fmtQty(summary.holidayWorkedHours)} h`} />
          )}
          {summary.sickDays > 0 && <Row label="Malattia" value={`${summary.sickDays} gg`} color={colors.red} />}
          {summary.smartDays > 0 && <Row label="Smart working" value={`${summary.smartDays} gg`} color={colors.teal} />}
          {summary.absenceDays > 0 && <Row label="Altre assenze" value={`${summary.absenceDays} gg`} />}
          {(summary.specialDays > 0 || summary.specialHours > 0) && (
            <Row
              label="Permessi speciali"
              value={[summary.specialDays ? `${summary.specialDays} gg` : '', summary.specialHours ? `${fmtQty(summary.specialHours)} h` : '']
                .filter(Boolean)
                .join(' · ')}
              color={colors.green}
            />
          )}
          {summary.overtimeHours > 0 && <Row label="Straordinari" value={`${fmtQty(summary.overtimeHours)} h`} />}
          <Row label="Festività godute" value={String(summary.holidaysEnjoyed)} />
          <Row
            label="Festività non godute"
            value={String(summary.holidaysNotEnjoyed)}
            hint="Cadute di domenica/riposo: di norma retribuite in più"
          />
          {summary.holidaysWorked > 0 && <Row label="Festività lavorate" value={String(summary.holidaysWorked)} />}
          {summary.holidayNames.map((h) => (
            <Text key={h.date} style={{ color: colors.muted, fontSize: 13, marginTop: 2 }}>
              • {toDisplay(h.date)} {h.name} — {h.status}
            </Text>
          ))}
        </Card>
      )}

      {leave && (
        <Card
          title={`Saldo ${year}`}
          right={<Button small variant="ghost" icon="create-outline" title="Residui" onPress={() => setEditCarry(true)} />}
        >
          <LeaveBlock
            title="Ferie"
            unit="gg"
            hoursPerUnit={leave.dailyHours}
            color={colors.orange}
            carryManual={leave.vacation.carryManual ? leave.vacation.carryAuto : null}
            carry={leave.vacation.carry}
            accrued={leave.vacation.accrued}
            yearEnd={leave.vacation.accruedYearEnd}
            taken={leave.vacation.taken}
            available={leave.vacation.available}
          />
          <View style={{ height: 16 }} />
          <LeaveBlock
            title="Permessi"
            unit="h"
            color={colors.purple}
            carryManual={leave.permits.carryManual ? leave.permits.carryAuto : null}
            carry={leave.permits.carry}
            accrued={leave.permits.accrued}
            yearEnd={leave.permits.accruedYearEnd}
            taken={leave.permits.taken}
            available={leave.permits.available}
          />
          <Text style={{ color: colors.muted, fontSize: 12, marginTop: 12 }}>
            Per ogni mese valgono i dati del cedolino (ferie/permessi maturati e goduti); nei mesi senza cedolino si usano
            il calendario presenze e la maturazione da contratto ({fmtQty(contract.vacation_days_year)} gg ferie,{' '}
            {fmtQty(contract.permit_hours_year)} h permessi/anno).
            {leave.payslipMonths > 0 ? ` Mesi presi dai cedolini: ${leave.payslipMonths}.` : ''} Il residuo dell’anno
            precedente è calcolato in automatico (saldo di fine anno precedente, stessa azienda): con “Residui” puoi
            correggerlo se la busta riporta un valore diverso.
          </Text>
        </Card>
      )}

      {history.length > 1 && (
        <Card title="Storico per anno">
          {[...history].reverse().map((h, i) => (
            <Pressable key={h.year} onPress={() => setYear(h.year)}>
              {i > 0 && <Divider />}
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <Text style={{ fontWeight: '800', fontSize: 16, color: h.year === year ? colors.primary : colors.text }}>
                  {h.year}
                  {h.when === 'corrente' ? ' · in corso' : h.when === 'futuro' ? ' · futuro' : ''}
                </Text>
                <Text style={{ color: colors.muted, fontSize: 12 }}>
                  {h.vacation.carryManual || h.permits.carryManual ? 'residuo corretto' : ''}
                </Text>
              </View>
              <HistoryLine label="Ferie" unit="gg" b={h.vacation} color={colors.orange} current={h.when !== 'passato'} />
              <HistoryLine label="Permessi" unit="h" b={h.permits} color={colors.purple} current={h.when !== 'passato'} />
            </Pressable>
          ))}
          <Text style={{ color: colors.muted, fontSize: 12, marginTop: 8 }}>
            Residuo + maturate − godute = saldo di fine anno, che diventa il residuo dell’anno dopo (* = residuo corretto a
            mano). Tocca un anno per vederne il dettaglio.
          </Text>
        </Card>
      )}

      {yearSpecial.length > 0 && (
        <Card title={`Permessi speciali ${year}`}>
          {specialLeaves
            .map((l) => {
              const used = yearSpecial.filter((a) => a.leave_key === l.key);
              if (!used.length) return null;
              const dh = dailyHours(contract);
              const qty =
                l.unit === 'ore'
                  ? used.reduce((s2, a) => s2 + (a.hours ?? dh), 0)
                  : used.reduce((s2, a) => s2 + (a.hours ? a.hours / dh : 1), 0);
              const allow = leaveAllowanceYear(l);
              return (
                <Row
                  key={l.key}
                  label={l.label}
                  value={`${fmtQty(qty)}${allow != null ? ' / ' + fmtQty(allow) : ''} ${l.unit}`}
                  hint={
                    allow != null
                      ? `rimangono ${fmtQty(Math.max(0, allow - qty))} ${l.unit}${l.per === 'mese' ? ' (spettanza mensile × 12)' : ''}`
                      : `${used.length} volte nell’anno`
                  }
                  color={allow != null && qty > allow ? colors.red : colors.green}
                />
              );
            })
            .filter(Boolean)}
          {yearSpecial.some((a) => !specialLeaves.some((l) => l.key === a.leave_key)) && (
            <Row
              label="Altri permessi speciali"
              value={`${yearSpecial.filter((a) => !specialLeaves.some((l) => l.key === a.leave_key)).length} gg`}
            />
          )}
          <Text style={{ color: colors.muted, fontSize: 12, marginTop: 6 }}>
            Non scalano ferie e permessi ROL. Le spettanze vengono dal contratto (scheda contratto → Permessi speciali).
          </Text>
        </Card>
      )}

      <DayModal
        day={selected}
        dailyH={dailyHours(contract)}
        onClose={() => setSelected(null)}
        leaves={specialLeaves}
        onSave={async (type, hours, note, leaveKey) => {
          if (!selected) return;
          if (type == null) await clearAttendance(db, contract.id, selected.date);
          else await setAttendance(db, { contract_id: contract.id, date: selected.date, type, hours, note, leave_key: leaveKey });
          setSelected(null);
          load();
        }}
      />

      {leave && (
        <CarryModal
          visible={editCarry}
          year={year}
          contractId={contract.id}
          leave={leave}
          onClose={() => setEditCarry(false)}
          onSave={async (b) => {
            await clearLeaveBalances(db, companyContractIds, year);
            await setLeaveBalance(db, b);
            setEditCarry(false);
            load();
          }}
          onReset={async () => {
            await clearLeaveBalances(db, companyContractIds, year);
            setEditCarry(false);
            load();
          }}
        />
      )}
    </Screen>
  );
}

function LeaveBlock(p: {
  title: string;
  unit: string;
  /** Se valorizzato (ferie in giorni), mostra anche l'equivalente in ore */
  hoursPerUnit?: number;
  color: string;
  /** Se il residuo è corretto a mano: valore del calcolo automatico */
  carryManual?: number | null;
  carry: number;
  accrued: number;
  yearEnd: number;
  taken: number;
  available: number;
}) {
  const total = p.carry + p.yearEnd;
  const fmt = (n: number) =>
    `${fmtQty(n)} ${p.unit}` + (p.hoursPerUnit ? ` · ${fmtQty(n * p.hoursPerUnit)} h` : '');
  return (
    <View>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <Text style={{ fontWeight: '700', fontSize: 15, color: colors.text }}>{p.title}</Text>
        <Text style={{ fontWeight: '800', fontSize: 18, color: p.available < 0 ? colors.red : p.color }}>
          {fmtQty(p.available)} {p.unit} rimanenti
        </Text>
      </View>
      <View style={{ flexDirection: 'row', marginVertical: 8 }}>
        <Bar value={p.taken} max={total} color={p.color} />
      </View>
      <Row
        label="Residuo anno precedente"
        value={fmt(p.carry)}
        hint={p.carryManual != null ? `corretto a mano (calcolato: ${fmt(p.carryManual)})` : 'calcolato in automatico'}
      />
      <Row label="Maturate ad oggi" value={fmt(p.accrued)} hint={`A fine anno: ${fmt(p.yearEnd)}`} />
      <Row label="Utilizzate" value={fmt(p.taken)} bold />
      <Row label="Rimanenti" value={fmt(p.available)} bold color={p.available < 0 ? colors.red : p.color} />
    </View>
  );
}

function DayModal({
  day,
  dailyH,
  leaves,
  onClose,
  onSave,
}: {
  day: DayInfo | null;
  dailyH: number;
  leaves: SpecialLeave[];
  onClose: () => void;
  onSave: (type: AttendanceType | null, hours: number | null, note: string | null, leaveKey: string | null) => void;
}) {
  const [type, setType] = useState<AttendanceType | null>(null);
  const [leaveKey, setLeaveKey] = useState<string | null>(null);
  const [hours, setHours] = useState('');
  const [note, setNote] = useState('');
  const [lastDate, setLastDate] = useState<string | null>(null);

  // reset dello stato quando si apre un giorno diverso
  if (day && day.date !== lastDate) {
    setLastDate(day.date);
    setType(day.att?.type ?? null);
    setHours(toInput(day.att?.hours ?? null));
    setNote(day.att?.note ?? '');
    setLeaveKey(day.att?.leave_key ?? null);
  }

  if (!day) return null;
  const meta = type ? TYPES[type] : null;

  function confirm() {
    const h = parseNum(hours);
    if (meta?.hours === 'required' && (h == null || h <= 0)) {
      Alert.alert('Ore mancanti', 'Indica il numero di ore.');
      return;
    }
    if (type === 'permesso_speciale' && !leaveKey) {
      Alert.alert('Quale permesso?', 'Scegli il tipo di permesso speciale.');
      return;
    }
    onSave(type, meta?.hours ? h : null, note.trim() || null, type === 'permesso_speciale' ? leaveKey : null);
  }

  return (
    <Modal visible animationType="slide" transparent onRequestClose={onClose}>
      <Pressable style={s.backdrop} onPress={onClose} />
      <View style={s.sheet}>
        <ScrollView keyboardShouldPersistTaps="handled">
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <View>
              <Text style={{ fontSize: 18, fontWeight: '800', color: colors.text }}>{toDisplay(day.date)}</Text>
              {day.holiday && <Text style={{ color: colors.red, fontWeight: '600' }}>{day.holiday}</Text>}
              {!day.holiday && !day.isWorkDay && <Text style={{ color: colors.muted }}>Giorno non lavorativo</Text>}
            </View>
            <Pressable onPress={onClose} hitSlop={10}>
              <Ionicons name="close" size={26} color={colors.muted} />
            </Pressable>
          </View>

          <Pressable onPress={() => setType(null)} style={[s.typeRow, type == null && s.typeRowActive]}>
            <Ionicons name="checkmark-circle-outline" size={20} color={colors.text} />
            <Text style={s.typeText}>{day.isWorkDay ? 'Lavoro normale' : 'Nessuna segnalazione'}</Text>
          </Pressable>
          {(Object.keys(TYPES) as AttendanceType[]).map((t) => (
            <Pressable
              key={t}
              onPress={() => setType(t)}
              style={[s.typeRow, type === t && { backgroundColor: TYPES[t].bg, borderColor: TYPES[t].color }]}
            >
              <Ionicons name={TYPES[t].icon} size={20} color={TYPES[t].color} />
              <Text style={s.typeText}>{TYPES[t].label}</Text>
            </Pressable>
          ))}

          {type === 'permesso_speciale' && (
            <View style={{ marginTop: 12 }}>
              <Text style={{ fontWeight: '600', color: colors.muted, marginBottom: 6 }}>Tipo di permesso</Text>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
                {leaves.map((l) => (
                  <Chip key={l.key} label={l.label} active={leaveKey === l.key} onPress={() => setLeaveKey(l.key)} color={colors.green} />
                ))}
              </View>
              {leaves.length === 0 && (
                <Text style={{ color: colors.muted }}>Nessun permesso speciale nel contratto: aggiungili dalla scheda contratto.</Text>
              )}
            </View>
          )}
          {meta?.hours && (
            <View style={{ marginTop: 12 }}>
              <NumField
                label={meta.hours === 'required' ? 'Ore' : 'Ore (vuoto = giornata intera)'}
                value={hours}
                onChangeText={setHours}
                suffix="h"
                hint={`Giornata standard: ${fmtQty(dailyH)} h`}
              />
            </View>
          )}
          {type && <Field label="Nota" value={note} onChangeText={setNote} />}
          <View style={{ marginTop: 8 }}>
            <Button title="Salva" icon="checkmark" onPress={confirm} />
          </View>
        </ScrollView>
      </View>
    </Modal>
  );
}

function HistoryLine(p: { label: string; unit: string; color: string; current: boolean; b: LeaveYear['vacation'] }) {
  const q = (n: number) => fmtQty(n);
  return (
    <View style={{ marginTop: 4 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <Text style={{ color: colors.text, fontWeight: '600' }}>{p.label}</Text>
        <Text style={{ fontWeight: '700', color: p.b.yearEnd < 0 ? colors.red : p.color }}>
          {p.current
            ? `${q(p.b.available)} ${p.unit} ora · ${q(p.b.yearEnd)} a fine anno`
            : `${q(p.b.yearEnd)} ${p.unit} a fine anno`}
        </Text>
      </View>
      <Text style={{ color: colors.muted, fontSize: 12 }}>
        residuo {q(p.b.carry)}
        {p.b.carryManual ? '*' : ''} + maturate {q(p.current ? p.b.accrued : p.b.accruedYearEnd)} − godute {q(p.b.taken)}
      </Text>
    </View>
  );
}

function CarryModal({
  visible,
  year,
  contractId,
  leave,
  onClose,
  onSave,
  onReset,
}: {
  visible: boolean;
  year: number;
  contractId: number;
  leave: LeaveYear;
  onClose: () => void;
  onSave: (b: LeaveBalance) => void;
  onReset: () => void;
}) {
  const [v, setV] = useState(toInput(leave.vacation.carry));
  const [p, setP] = useState(toInput(leave.permits.carry));
  const [key, setKey] = useState('');
  const k = `${contractId}-${year}-${visible}`;
  if (k !== key) {
    setKey(k);
    setV(toInput(leave.vacation.carry));
    setP(toInput(leave.permits.carry));
  }
  const manual = leave.vacation.carryManual || leave.permits.carryManual;
  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <Pressable style={s.backdrop} onPress={onClose} />
      <View style={s.sheet}>
        <Text style={{ fontSize: 18, fontWeight: '800', color: colors.text, marginBottom: 4 }}>Residui al 1/1/{year}</Text>
        <Text style={{ color: colors.muted, marginBottom: 16 }}>
          Calcolati dal saldo di fine {year - 1}: ferie {fmtQty(leave.vacation.carryAuto)} gg, permessi{' '}
          {fmtQty(leave.permits.carryAuto)} h. Correggili se il cedolino di dicembre (o gennaio) riporta valori diversi.
        </Text>
        <NumField label="Ferie residue" value={v} onChangeText={setV} suffix="gg" />
        <NumField label="Permessi residui" value={p} onChangeText={setP} suffix="h" />
        <Button
          title="Salva correzione"
          icon="checkmark"
          onPress={() =>
            onSave({ contract_id: contractId, year, vacation_carry: parseNum(v) ?? 0, permit_carry: parseNum(p) ?? 0 })
          }
        />
        {manual && <Button title="Usa il calcolo automatico" variant="ghost" icon="refresh" onPress={onReset} />}
      </View>
    </Modal>
  );
}

const s = StyleSheet.create({
  week: { flexDirection: 'row', flexWrap: 'wrap' },
  weekHead: { width: `${100 / 7}%`, textAlign: 'center', fontWeight: '700', color: colors.muted, marginBottom: 6 },
  cell: { width: `${100 / 7}%`, aspectRatio: 1, padding: 2 },
  dayCell: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  dayNum: { fontSize: 15, fontWeight: '600', color: colors.text },
  dayTag: { fontSize: 10, fontWeight: '800' },
  dot: { width: 5, height: 5, borderRadius: 3, backgroundColor: colors.red, marginTop: 2 },
  legend: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 12 },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  legendDot: { width: 8, height: 8, borderRadius: 4 },
  legendText: { fontSize: 12, color: colors.muted },
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.35)' },
  sheet: {
    backgroundColor: colors.bg,
    borderTopLeftRadius: radius.lg + 4,
    borderTopRightRadius: radius.lg + 4,
    padding: 20,
    paddingBottom: 36,
    maxHeight: '85%',
  },
  typeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
    marginBottom: 8,
  },
  typeRowActive: { borderColor: colors.primary, backgroundColor: colors.primarySoft },
  typeText: { fontSize: 15, fontWeight: '600', color: colors.text },
});
