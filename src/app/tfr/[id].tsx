import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useEffect, useState } from 'react';
import { Alert, Text } from 'react-native';
import { Button, Card, Chip, ChipGroup, DateField, Empty, Field, NumField, Screen, Segmented } from '@/components/ui';
import {
  deleteTfrMovement,
  getActiveContract,
  getTfrMovement,
  listCompanies,
  saveTfrMovement,
  type Company,
  type TfrMovementType,
} from '@/db/repo';
import { fromDisplay, toDisplay, todayYmd } from '@/lib/dates';
import { parseNum, toInput } from '@/lib/format';
import { colors } from '@/theme';

const HINTS: Record<TfrMovementType, string> = {
  iniziale: 'TFR già maturato prima di iniziare a usare l’app (lo trovi sul cedolino o sul prospetto TFR).',
  rivalutazione: 'Rivalutazione annuale (1,5% + 75% inflazione), di solito esposta nel cedolino di dicembre/gennaio.',
  anticipo: 'Anticipo TFR ricevuto (es. acquisto casa, spese mediche).',
  liquidazione: 'TFR liquidato a fine rapporto.',
};

export default function TfrEdit() {
  const db = useSQLiteContext();
  const { id } = useLocalSearchParams<{ id: string }>();
  const isNew = id === 'new';
  const [companies, setCompanies] = useState<Company[]>([]);
  const [companyId, setCompanyId] = useState<number | null>(null);
  const [type, setType] = useState<TfrMovementType>('iniziale');
  const [date, setDate] = useState(toDisplay(todayYmd()));
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');

  useEffect(() => {
    (async () => {
      setCompanies(await listCompanies(db));
      if (isNew) {
        const c = await getActiveContract(db);
        if (c) setCompanyId(c.company_id);
      } else {
        const m = await getTfrMovement(db, Number(id));
        if (m) {
          setCompanyId(m.company_id);
          setType(m.type);
          setDate(toDisplay(m.date));
          setAmount(toInput(m.amount));
          setNote(m.note ?? '');
        }
      }
    })();
  }, [db, id, isNew]);

  async function save() {
    const d = fromDisplay(date);
    const a = parseNum(amount);
    if (!companyId) return Alert.alert('Azienda', 'Seleziona un’azienda.');
    if (!d) return Alert.alert('Data non valida', 'Usa il formato GG/MM/AAAA.');
    if (a == null) return Alert.alert('Importo mancante', 'Inserisci un importo.');
    await saveTfrMovement(db, {
      id: isNew ? undefined : Number(id),
      company_id: companyId,
      type,
      date: d,
      amount: Math.abs(a),
      note: note.trim() || null,
    });
    router.back();
  }

  if (!companies.length) {
    return (
      <Screen>
        <Empty icon="business-outline" title="Nessuna azienda" text="Aggiungi prima un’azienda." />
      </Screen>
    );
  }

  return (
    <Screen>
      <Stack.Screen options={{ title: isNew ? 'Nuovo movimento TFR' : 'Movimento TFR' }} />
      <Card title="Azienda">
        <ChipGroup>
          {companies.map((c) => (
            <Chip key={c.id} label={c.name} active={c.id === companyId} onPress={() => setCompanyId(c.id)} />
          ))}
        </ChipGroup>
      </Card>
      <Card title="Movimento">
        <Segmented<TfrMovementType>
          value={type}
          onChange={setType}
          options={[
            { value: 'iniziale', label: 'Iniziale' },
            { value: 'rivalutazione', label: 'Rivalut.' },
            { value: 'anticipo', label: 'Anticipo' },
            { value: 'liquidazione', label: 'Liquid.' },
          ]}
        />
        <Text style={{ color: colors.muted, fontSize: 13, marginBottom: 12 }}>{HINTS[type]}</Text>
        <DateField label="Data" value={date} onChangeText={setDate} />
        <NumField label="Importo" value={amount} onChangeText={setAmount} suffix="€" />
        <Field label="Nota" value={note} onChangeText={setNote} />
      </Card>
      <Button title="Salva" icon="checkmark" onPress={save} />
      {!isNew && (
        <Button
          title="Elimina"
          variant="danger"
          icon="trash-outline"
          onPress={() =>
            Alert.alert('Eliminare il movimento?', '', [
              { text: 'Annulla', style: 'cancel' },
              {
                text: 'Elimina',
                style: 'destructive',
                onPress: async () => {
                  await deleteTfrMovement(db, Number(id));
                  router.back();
                },
              },
            ])
          }
        />
      )}
    </Screen>
  );
}
