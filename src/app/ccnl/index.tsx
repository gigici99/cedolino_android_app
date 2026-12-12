import { router, useFocusEffect } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useState } from 'react';
import { Text } from 'react-native';
import { Button, Card, ListItem, Screen } from '@/components/ui';
import { CCNL_DATA_UPDATED } from '@/data/ccnl';
import type { CcnlTemplate } from '@/lib/ccnl';
import { emptyTemplate, loadCcnlTemplates, saveCustomTemplate } from '@/lib/ccnlStore';
import { toDisplay } from '@/lib/dates';
import { colors } from '@/theme';

export default function CcnlList() {
  const db = useSQLiteContext();
  const [list, setList] = useState<CcnlTemplate[]>([]);

  useFocusEffect(
    useCallback(() => {
      loadCcnlTemplates(db).then(setList);
    }, [db])
  );

  const custom = list.filter((t) => t.custom);
  const builtin = list.filter((t) => !t.custom);
  const row = (t: CcnlTemplate) => (
    <ListItem
      key={t.id}
      icon={t.custom ? 'create-outline' : 'library-outline'}
      title={t.name}
      subtitle={
        `${t.levels.length} livelli` +
        (t.minimums_valid_from ? ` · minimi dal ${toDisplay(t.minimums_valid_from)}` : '') +
        (t.custom && t.base_id ? ' · da modello dell’app' : '')
      }
      onPress={() => router.push(`/ccnl/${encodeURIComponent(t.id)}`)}
    />
  );

  return (
    <Screen>
      <Card
        title="I tuoi modelli"
        right={
          <Button
            small
            variant="ghost"
            icon="add"
            title="Nuovo"
            onPress={async () => {
              const t = emptyTemplate();
              await saveCustomTemplate(db, t);
              router.push(`/ccnl/${encodeURIComponent(t.id)}`);
            }}
          />
        }
      >
        {custom.length === 0 && (
          <Text style={{ color: colors.muted }}>
            Nessun modello personale. Apri un CCNL qui sotto e tocca “Duplica e modifica”, oppure creane uno nuovo (es.
            contratto aziendale o integrativo).
          </Text>
        )}
        {custom.map(row)}
      </Card>
      <Card title="Inclusi nell’app">
        {builtin.map(row)}
        <Text style={{ color: colors.muted, fontSize: 12, marginTop: 8 }}>
          Dati raccolti da fonti pubbliche (testi dei rinnovi, sindacati, associazioni, consulenti del lavoro), aggiornati
          al {toDisplay(CCNL_DATA_UPDATED)}. I minimi cambiano a ogni rinnovo: verifica sempre con la tua busta paga.
        </Text>
      </Card>
    </Screen>
  );
}
