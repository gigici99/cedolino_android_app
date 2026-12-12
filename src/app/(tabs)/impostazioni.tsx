import { router, useFocusEffect } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useState } from 'react';
import { ActivityIndicator, Alert, Linking, Text, View } from 'react-native';
import { Button, Card, ListItem, Screen, SectionTitle, Stepper } from '@/components/ui';
import {
  getSetting,
  listCompanies,
  listContracts,
  listHolidays,
  type Company,
  type ContractWithCompany,
  type Holiday,
} from '@/db/repo';
import { DONATE_URL } from '@/constants/donate';
import { exportBackup, pickAndRestoreBackup } from '@/lib/backup';
import { toDisplay, todayYmd } from '@/lib/dates';
import { eur } from '@/lib/format';
import { ensureHolidays } from '@/lib/holidays';
import { colors } from '@/theme';

export default function Impostazioni() {
  const db = useSQLiteContext();
  const [companies, setCompanies] = useState<Company[]>([]);
  const [contracts, setContracts] = useState<ContractWithCompany[]>([]);
  const [holYear, setHolYear] = useState(new Date().getFullYear());
  const [holidays, setHolidays] = useState<Holiday[]>([]);
  const [lastBackup, setLastBackup] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null);

  const load = useCallback(async () => {
    const [co, ct, h, lb] = await Promise.all([
      listCompanies(db),
      listContracts(db),
      listHolidays(db, holYear),
      getSetting(db, 'last_backup'),
    ]);
    setCompanies(co);
    setContracts(ct);
    setHolidays(h);
    setLastBackup(lb);
  }, [db, holYear]);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load])
  );

  async function refreshHolidays() {
    setBusy('hol');
    try {
      const r = await ensureHolidays(db, holYear, true);
      Alert.alert(
        'Festività aggiornate',
        r === 'api' ? 'Scaricate dal calendario online.' : 'Sei offline: usato il calendario calcolato sul telefono.'
      );
    } finally {
      setBusy(null);
      load();
    }
  }

  async function doExport() {
    setBusy('exp');
    try {
      await exportBackup(db);
      load();
    } catch (e) {
      Alert.alert('Backup non riuscito', e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(null);
    }
  }

  function doRestore() {
    Alert.alert(
      'Ripristinare un backup?',
      'Tutti i dati attuali su questo telefono verranno SOSTITUITI con quelli del backup. Consiglio: esporta prima un backup dei dati attuali.',
      [
        { text: 'Annulla', style: 'cancel' },
        {
          text: 'Scegli file',
          style: 'destructive',
          onPress: async () => {
            setBusy('res');
            try {
              const r = await pickAndRestoreBackup(db);
              if (r.ok) Alert.alert('Ripristino completato', `${r.rows} record importati.`);
              else if (!r.canceled) Alert.alert('Ripristino non riuscito', r.error ?? 'Errore sconosciuto');
            } finally {
              setBusy(null);
              load();
            }
          },
        },
      ]
    );
  }

  const today = todayYmd();

  return (
    <Screen>
      <SectionTitle>Lavoro</SectionTitle>
      <Card
        title="Aziende e contratti"
        right={<Button small variant="ghost" icon="add" title="Azienda" onPress={() => router.push('/azienda/new')} />}
      >
        {companies.length === 0 && (
          <Text style={{ color: colors.muted }}>Nessuna azienda. Aggiungi quella attuale per iniziare.</Text>
        )}
        {companies.map((co) => {
          const cts = contracts.filter((c) => c.company_id === co.id);
          const active = cts.some((c) => c.start_date <= today && (!c.end_date || c.end_date >= today));
          const cur = cts[0];
          return (
            <ListItem
              key={co.id}
              icon="business-outline"
              iconColor={active ? colors.primary : colors.grey}
              iconBg={active ? colors.primarySoft : colors.greySoft}
              title={co.name}
              subtitle={
                cur
                  ? `${cts.length} contratt${cts.length === 1 ? 'o' : 'i'} · RAL ${eur(cur.ral, 0)}${active ? ' · attivo' : ''}`
                  : 'Nessun contratto'
              }
              onPress={() => router.push(`/azienda/${co.id}`)}
            />
          );
        })}
      </Card>
      {(() => {
        const active = [...contracts].filter((c) => !c.end_date || c.end_date >= todayYmd()).sort((x, y) => y.start_date.localeCompare(x.start_date))[0];
        return active ? (
          <Card>
            <ListItem
              icon="time-outline"
              title="Situazione iniziale"
              subtitle={`TFR, ferie e permessi già maturati in ${active.company_name} prima di usare l’app`}
              onPress={() => router.push(`/situazione/${active.id}`)}
            />
          </Card>
        ) : null;
      })()}
      <Card>
        <ListItem
          icon="library-outline"
          title="Modelli CCNL"
          subtitle="Livelli, minimi, ferie, permessi e fondi dei CCNL più diffusi; i tuoi modelli personali"
          onPress={() => router.push("/ccnl")}
        />
      </Card>

      <SectionTitle>Festività nazionali</SectionTitle>
      <Card>
        <Stepper label={String(holYear)} onPrev={() => setHolYear(holYear - 1)} onNext={() => setHolYear(holYear + 1)} />
        <View style={{ marginTop: 8 }}>
          {holidays.length === 0 && (
            <Text style={{ color: colors.muted, marginVertical: 8 }}>Non ancora scaricate per il {holYear}.</Text>
          )}
          {holidays.map((h) => (
            <View key={h.date} style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 4 }}>
              <Text style={{ color: colors.text }}>{h.name}</Text>
              <Text style={{ color: colors.muted }}>{toDisplay(h.date)}</Text>
            </View>
          ))}
        </View>
        <View style={{ marginTop: 12 }}>
          <Button
            variant="secondary"
            icon="cloud-download-outline"
            title={busy === 'hol' ? 'Aggiornamento…' : 'Aggiorna dal calendario online'}
            disabled={!!busy}
            onPress={refreshHolidays}
          />
        </View>
        <Text style={{ color: colors.muted, fontSize: 12, marginTop: 8 }}>
          Scaricate automaticamente una volta l’anno (date.nager.at). Il santo patrono si imposta nel contratto.
        </Text>
      </Card>

      <SectionTitle>Backup e privacy</SectionTitle>
      <Card>
        <Text style={{ color: colors.text, lineHeight: 20 }}>
          I tuoi dati sono salvati solo su questo telefono. Nessun account, nessun server. Esporta un backup e salvalo
          dove preferisci (Drive, iCloud/File, email, PC…).
        </Text>
        <Text style={{ color: colors.muted, fontSize: 13, marginTop: 8 }}>
          Ultimo backup: {lastBackup ? new Date(lastBackup).toLocaleString('it-IT') : 'mai'}
        </Text>
        <View style={{ gap: 10, marginTop: 16 }}>
          <Button icon="share-outline" title="Esporta backup" onPress={doExport} disabled={!!busy} />
          <Button variant="secondary" icon="download-outline" title="Ripristina da backup" onPress={doRestore} disabled={!!busy} />
        </View>
        {(busy === 'exp' || busy === 'res') && <ActivityIndicator style={{ marginTop: 12 }} color={colors.primary} />}
      </Card>

      <SectionTitle>Sostieni il progetto</SectionTitle>
      <Card>
        <Text style={{ color: colors.text, lineHeight: 20 }}>
          Cedolino è gratuito, senza pubblicità e senza raccolta di dati. Se ti è utile puoi offrire un caffè allo
          sviluppatore con una donazione libera su PayPal.
        </Text>
        <View style={{ marginTop: 12 }}>
          <Button icon="heart-outline" title="Dona con PayPal" onPress={() => Linking.openURL(DONATE_URL)} />
        </View>
      </Card>
    </Screen>
  );
}
