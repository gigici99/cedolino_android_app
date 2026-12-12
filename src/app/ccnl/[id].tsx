import Ionicons from '@expo/vector-icons/Ionicons';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useEffect, useState } from 'react';
import { Alert, Linking, Pressable, Text, View } from 'react-native';
import { leaveSummary, SpecialLeavesEditor } from '@/components/SpecialLeavesEditor';
import { Button, Card, DateField, Divider, Field, FieldRow, NumField, Row, Screen, Segmented } from '@/components/ui';
import { mergeLeaves, type CcnlTemplate, type SpecialLeave } from '@/lib/ccnl';
import { deleteCustomTemplate, duplicateTemplate, loadCcnlTemplates, saveCustomTemplate } from '@/lib/ccnlStore';
import { fromDisplay, toDisplay } from '@/lib/dates';
import { eur, fmtQty, parseNum, toInput } from '@/lib/format';
import { colors } from '@/theme';

type LevelDraft = { code: string; name: string; min: string };

export default function CcnlDetail() {
  const db = useSQLiteContext();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [t, setT] = useState<CcnlTemplate | null>(null);
  const [loaded, setLoaded] = useState(false);

  // bozza (solo modelli personali)
  const [name, setName] = useState('');
  const [fullName, setFullName] = useState('');
  const [payments, setPayments] = useState(13);
  const [hours, setHours] = useState('');
  const [days, setDays] = useState(5);
  const [vacation, setVacation] = useState('');
  const [rol, setRol] = useState('');
  const [exFest, setExFest] = useState('');
  const [minFrom, setMinFrom] = useState('');
  const [levels, setLevels] = useState<LevelDraft[]>([]);
  const [fund, setFund] = useState('');
  const [fundEmp, setFundEmp] = useState('');
  const [fundEr, setFundEr] = useState('');
  const [leaves, setLeaves] = useState<SpecialLeave[]>([]);
  const [notes, setNotes] = useState('');

  useEffect(() => {
    (async () => {
      const found = (await loadCcnlTemplates(db)).find((x) => x.id === decodeURIComponent(String(id))) ?? null;
      setT(found);
      if (found) {
        setName(found.name);
        setFullName(found.full_name ?? '');
        setPayments(found.monthly_payments ?? 13);
        setHours(toInput(found.weekly_hours));
        setDays(found.work_days ?? 5);
        setVacation(toInput(found.vacation_days));
        setRol(toInput(found.rol_hours));
        setExFest(toInput(found.ex_holiday_hours));
        setMinFrom(toDisplay(found.minimums_valid_from ?? null));
        setLevels(found.levels.map((l) => ({ code: l.code, name: l.name, min: toInput(l.monthly_minimum) })));
        setFund(found.pension_fund?.name ?? '');
        setFundEmp(toInput(found.pension_fund?.employee_pct ?? null));
        setFundEr(toInput(found.pension_fund?.employer_pct ?? null));
        setLeaves(found.special_leaves ?? []);
        setNotes(found.notes ?? '');
      }
      setLoaded(true);
    })();
  }, [db, id]);

  if (!loaded) return <Screen>{null}</Screen>;
  if (!t) {
    return (
      <Screen>
        <Text style={{ color: colors.muted }}>Modello non trovato.</Text>
      </Screen>
    );
  }

  async function duplicate() {
    if (!t) return;
    const copy = duplicateTemplate(t);
    await saveCustomTemplate(db, copy);
    router.replace(`/ccnl/${encodeURIComponent(copy.id)}`);
  }

  async function save() {
    if (!t) return;
    if (!name.trim()) return Alert.alert('Nome mancante', 'Dai un nome al modello.');
    const from = minFrom.trim() ? fromDisplay(minFrom) : null;
    if (minFrom.trim() && !from) return Alert.alert('Data non valida', 'Usa il formato GG/MM/AAAA.');
    const lv = levels
      .filter((l) => l.code.trim())
      .map((l) => ({ code: l.code.trim(), name: l.name.trim() || l.code.trim(), monthly_minimum: parseNum(l.min) }));
    if (new Set(lv.map((l) => l.code)).size !== lv.length) return Alert.alert('Livelli', 'Ogni livello deve avere un codice diverso.');
    const next: CcnlTemplate = {
      ...t,
      name: name.trim(),
      full_name: fullName.trim() || null,
      monthly_payments: payments,
      weekly_hours: parseNum(hours),
      work_days: days,
      vacation_days: parseNum(vacation),
      rol_hours: parseNum(rol),
      ex_holiday_hours: parseNum(exFest),
      minimums_valid_from: from,
      // le tranche future del modello originale non valgono più se i minimi vengono modificati a mano
      minimum_steps: t.minimum_steps?.filter(() => from === (t.minimums_valid_from ?? null)) ?? null,
      levels: lv,
      pension_fund: fund.trim()
        ? { name: fund.trim(), employee_pct: parseNum(fundEmp), employer_pct: parseNum(fundEr), base: t.pension_fund?.base ?? null }
        : null,
      special_leaves: leaves.filter((l) => l.label.trim()),
      notes: notes.trim() || null,
      custom: true,
    };
    await saveCustomTemplate(db, next);
    router.back();
  }

  function remove() {
    if (!t) return;
    Alert.alert('Eliminare il modello?', 'I contratti già compilati non cambiano.', [
      { text: 'Annulla', style: 'cancel' },
      {
        text: 'Elimina',
        style: 'destructive',
        onPress: async () => {
          await deleteCustomTemplate(db, t.id);
          router.back();
        },
      },
    ]);
  }

  // ---------- Modello dell'app: sola lettura ----------
  if (!t.custom) {
    return (
      <Screen>
        <Stack.Screen options={{ title: t.name }} />
        <Card title={t.full_name ?? t.name}>
          {!!t.signatories && <Text style={{ color: colors.muted, fontSize: 12, marginBottom: 8 }}>{t.signatories}</Text>}
          {t.validity?.from && (
            <Row
              label="Vigenza"
              value={`${toDisplay(t.validity.from)} – ${t.validity.to ? toDisplay(t.validity.to) : '…'}`}
            />
          )}
          {t.monthly_payments != null && <Row label="Mensilità" value={String(t.monthly_payments)} />}
          {t.weekly_hours != null && <Row label="Orario" value={`${fmtQty(t.weekly_hours)} h/sett. su ${t.work_days ?? 5} gg`} />}
          {t.vacation_days != null && <Row label="Ferie" value={`${fmtQty(t.vacation_days)} giorni`} hint={t.vacation_note ?? undefined} />}
          {(t.rol_hours != null || t.ex_holiday_hours != null) && (
            <Row
              label="Permessi"
              value={`${fmtQty((t.rol_hours ?? 0) + (t.ex_holiday_hours ?? 0))} h`}
              hint={`ROL ${fmtQty(t.rol_hours ?? 0)} h + ex festività ${fmtQty(t.ex_holiday_hours ?? 0)} h${t.permits_note ? '. ' + t.permits_note : ''}`}
            />
          )}
          {t.pension_fund?.name && (
            <Row
              label="Fondo pensione"
              value={t.pension_fund.name}
              hint={
                t.pension_fund.employee_pct != null
                  ? `${fmtQty(t.pension_fund.employee_pct)}% lavoratore · ${fmtQty(t.pension_fund.employer_pct ?? 0)}% datore${t.pension_fund.base ? ' su ' + t.pension_fund.base : ''}`
                  : t.pension_fund.note ?? undefined
              }
            />
          )}
          {t.confidence && <Row label="Affidabilità dei dati" value={t.confidence} />}
        </Card>

        {t.levels.length > 0 && (
          <Card title={`Minimi tabellari${t.minimums_valid_from ? ' dal ' + toDisplay(t.minimums_valid_from) : ''}`}>
            {t.levels.map((l) => (
              <Row key={l.code} label={l.name} value={l.monthly_minimum != null ? eur(l.monthly_minimum) : '—'} />
            ))}
            {(t.minimum_steps ?? []).map((s) => (
              <Text key={s.from} style={{ color: colors.muted, fontSize: 12, marginTop: 4 }}>
                Tranche dal {toDisplay(s.from)}: {Object.entries(s.levels).map(([k, v]) => `${k} ${eur(v, 0)}`).join(' · ')}
              </Text>
            ))}
            {!!t.minimums_note && <Text style={{ color: colors.muted, fontSize: 12, marginTop: 6 }}>{t.minimums_note}</Text>}
          </Card>
        )}

        <Card title="Permessi speciali">
          {mergeLeaves(t.special_leaves ?? []).map((l, i) => (
            <View key={l.key}>
              {i > 0 && <Divider />}
              <Text style={{ fontWeight: '700', color: colors.text }}>{l.label}</Text>
              <Text style={{ color: colors.muted, fontSize: 12 }}>
                {leaveSummary(l)} · {l.source === 'legge' ? 'legge' : 'CCNL'}
                {l.note ? ` — ${l.note}` : ''}
              </Text>
            </View>
          ))}
        </Card>

        {(t.notes || t.sources.length > 0) && (
          <Card title="Fonti e note">
            {!!t.notes && <Text style={{ color: colors.muted, fontSize: 12, marginBottom: 8 }}>{t.notes}</Text>}
            {t.sources.map((s) => (
              <Pressable key={s.url} onPress={() => Linking.openURL(s.url)} style={{ flexDirection: 'row', gap: 6, marginBottom: 6 }}>
                <Ionicons name="open-outline" size={14} color={colors.primary} style={{ marginTop: 2 }} />
                <Text style={{ color: colors.primary, fontSize: 12, flex: 1 }}>
                  {s.title || s.url}
                  {s.covers ? <Text style={{ color: colors.muted }}> · {s.covers}</Text> : null}
                </Text>
              </Pressable>
            ))}
          </Card>
        )}

        <Button title="Duplica e modifica" icon="copy-outline" onPress={duplicate} />
        <Text style={{ color: colors.muted, fontSize: 12 }}>
          I modelli dell’app non si modificano (vengono aggiornati con l’app): duplicali per crearne una versione tua, ad
          esempio con un accordo aziendale o minimi più recenti.
        </Text>
      </Screen>
    );
  }

  // ---------- Modello personale: modificabile ----------
  const updLevel = (i: number, patch: Partial<LevelDraft>) => setLevels(levels.map((x, j) => (j === i ? { ...x, ...patch } : x)));
  return (
    <Screen>
      <Stack.Screen options={{ title: 'Modello personale' }} />
      <Card title="Contratto">
        <Field label="Nome *" value={name} onChangeText={setName} />
        <Field label="Nome completo" value={fullName} onChangeText={setFullName} />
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
        <FieldRow>
          <NumField label="Ore settimanali" value={hours} onChangeText={setHours} />
          <View style={{ flex: 1 }}>
            <Segmented<number>
              label="Giorni a settimana"
              value={days}
              onChange={setDays}
              options={[
                { value: 5, label: '5' },
                { value: 6, label: '6' },
              ]}
            />
          </View>
        </FieldRow>
        <FieldRow>
          <NumField label="Ferie (giorni/anno)" value={vacation} onChangeText={setVacation} />
          <NumField label="ROL (h/anno)" value={rol} onChangeText={setRol} />
        </FieldRow>
        <NumField label="Ex festività (h/anno)" value={exFest} onChangeText={setExFest} />
      </Card>

      <Card
        title="Livelli e minimi"
        right={
          <Button small variant="ghost" icon="add" title="Livello" onPress={() => setLevels([...levels, { code: '', name: '', min: '' }])} />
        }
      >
        <DateField label="Minimi validi dal" value={minFrom} onChangeText={setMinFrom} />
        {levels.map((l, i) => (
          <FieldRow key={i}>
            <Field label="Codice" value={l.code} onChangeText={(s) => updLevel(i, { code: s })} />
            <Field label="Descrizione" value={l.name} onChangeText={(s) => updLevel(i, { name: s })} />
            <NumField label="Minimo €/mese" value={l.min} onChangeText={(s) => updLevel(i, { min: s })} />
            <Pressable onPress={() => setLevels(levels.filter((_, j) => j !== i))} style={{ paddingTop: 30 }} hitSlop={8}>
              <Ionicons name="trash-outline" size={18} color={colors.red} />
            </Pressable>
          </FieldRow>
        ))}
        {levels.length === 0 && <Text style={{ color: colors.muted }}>Nessun livello.</Text>}
      </Card>

      <Card title="Fondo pensione">
        <Field label="Nome del fondo" value={fund} onChangeText={setFund} placeholder="Es. Cometa" />
        <FieldRow>
          <NumField label="% lavoratore" value={fundEmp} onChangeText={setFundEmp} suffix="%" />
          <NumField label="% datore" value={fundEr} onChangeText={setFundEr} suffix="%" />
        </FieldRow>
      </Card>

      <Card title="Permessi speciali del contratto">
        <Text style={{ color: colors.muted, fontSize: 12, marginBottom: 8 }}>
          Quelli di legge (donazione sangue, lutto, L. 104, seggio…) si aggiungono da soli se non li ridefinisci qui.
        </Text>
        <SpecialLeavesEditor leaves={leaves} onChange={setLeaves} />
      </Card>

      <Card title="Note">
        <Field label="Note" value={notes} onChangeText={setNotes} multiline />
      </Card>

      <Button title="Salva modello" icon="checkmark" onPress={save} />
      <Button title="Elimina modello" variant="danger" icon="trash-outline" onPress={remove} />
    </Screen>
  );
}
