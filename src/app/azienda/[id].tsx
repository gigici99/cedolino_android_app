import { router, Stack, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useState } from 'react';
import { Alert, Text } from 'react-native';
import { Button, Card, Field, ListItem, Screen } from '@/components/ui';
import { deleteCompany, getCompany, listContracts, saveCompany, type ContractWithCompany } from '@/db/repo';
import { toDisplay } from '@/lib/dates';
import { eur } from '@/lib/format';
import { colors } from '@/theme';

export default function AziendaEdit() {
  const db = useSQLiteContext();
  const { id } = useLocalSearchParams<{ id: string }>();
  const isNew = id === 'new';
  const [name, setName] = useState('');
  const [vat, setVat] = useState('');
  const [notes, setNotes] = useState('');
  const [contracts, setContracts] = useState<ContractWithCompany[]>([]);
  const [loaded, setLoaded] = useState(isNew);

  useFocusEffect(
    useCallback(() => {
      if (isNew) return;
      (async () => {
        const c = await getCompany(db, Number(id));
        if (c && !loaded) {
          setName(c.name);
          setVat(c.vat ?? '');
          setNotes(c.notes ?? '');
          setLoaded(true);
        }
        setContracts(await listContracts(db, Number(id)));
      })();
    }, [db, id, isNew, loaded])
  );

  async function save() {
    if (!name.trim()) {
      Alert.alert('Nome mancante', "Inserisci il nome dell'azienda.");
      return;
    }
    const newId = await saveCompany(db, {
      id: isNew ? undefined : Number(id),
      name: name.trim(),
      vat: vat.trim() || null,
      notes: notes.trim() || null,
    });
    if (isNew) {
      // Flusso guidato: subito al contratto
      router.replace({ pathname: '/contratto/[id]', params: { id: 'new', companyId: String(newId) } });
    } else {
      router.back();
    }
  }

  function remove() {
    Alert.alert(
      'Eliminare azienda?',
      'Verranno eliminati anche contratti, cedolini, presenze e movimenti TFR collegati. Operazione irreversibile.',
      [
        { text: 'Annulla', style: 'cancel' },
        {
          text: 'Elimina tutto',
          style: 'destructive',
          onPress: async () => {
            await deleteCompany(db, Number(id));
            router.back();
          },
        },
      ]
    );
  }

  return (
    <Screen>
      <Stack.Screen options={{ title: isNew ? 'Nuova azienda' : name || 'Azienda' }} />
      <Card title="Dati azienda">
        <Field label="Nome azienda *" value={name} onChangeText={setName} placeholder="Es. Rossi S.p.A." autoFocus={isNew} />
        <Field label="P. IVA / Codice fiscale" value={vat} onChangeText={setVat} />
        <Field label="Note" value={notes} onChangeText={setNotes} multiline />
      </Card>

      {!isNew && (
        <Card
          title="Contratti"
          right={
            <Button
              small
              variant="ghost"
              icon="add"
              title="Contratto"
              onPress={() => router.push({ pathname: '/contratto/[id]', params: { id: 'new', companyId: id } })}
            />
          }
        >
          {contracts.length === 0 && <Text style={{ color: colors.muted }}>Nessun contratto.</Text>}
          {contracts.map((c) => (
            <ListItem
              key={c.id}
              icon="document-outline"
              title={[c.role, c.level && `Liv. ${c.level}`].filter(Boolean).join(' · ') || 'Contratto'}
              subtitle={`${toDisplay(c.start_date)} → ${c.end_date ? toDisplay(c.end_date) : 'in corso'} · ${c.contract_type}`}
              right={eur(c.ral, 0)}
              rightSub="RAL"
              onPress={() => router.push(`/contratto/${c.id}`)}
            />
          ))}
          <Text style={{ color: colors.muted, fontSize: 12, marginTop: 6 }}>
            Promozione o cambio livello? Chiudi il contratto precedente con una data di fine e creane uno nuovo: lo storico
            resta separato.
          </Text>
        </Card>
      )}

      <Button title={isNew ? 'Avanti: contratto' : 'Salva'} icon={isNew ? 'arrow-forward' : 'checkmark'} onPress={save} />
      {!isNew && <Button title="Elimina azienda" variant="danger" icon="trash-outline" onPress={remove} />}
    </Screen>
  );
}
