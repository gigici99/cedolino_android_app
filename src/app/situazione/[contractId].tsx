import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useEffect, useState } from 'react';
import { Alert, Text } from 'react-native';
import { Button, Card, DateField, Empty, FieldRow, NumField, Row, Screen } from '@/components/ui';
import {
  getContract,
  listTfrMovements,
  saveTfrMovement,
  setLeaveBalance,
  type Contract,
  type TfrMovement,
} from '@/db/repo';
import { daysInMonth, fromDisplay, toDisplay, todayYmd, ymd } from '@/lib/dates';
import { fmtQty, parseNum, toInput } from '@/lib/format';
import { computeInitialCarry } from '@/lib/leaveData';
import { colors } from '@/theme';

/** Ultimo giorno del mese precedente: di solito la data dell'ultimo cedolino ricevuto. */
function endOfPrevMonth() {
  const t = todayYmd();
  let y = Number(t.slice(0, 4));
  let m = Number(t.slice(5, 7)) - 1;
  if (m === 0) {
    m = 12;
    y--;
  }
  return ymd(y, m, daysInMonth(y, m));
}

/**
 * Situazione a una data per chi inizia a usare l'app con anni di servizio alle spalle:
 * TFR già accumulato in azienda (movimento "iniziale") e residui ferie/permessi (correzione del riporto dell'anno).
 */
export default function InitialSituation() {
  const db = useSQLiteContext();
  const { contractId } = useLocalSearchParams<{ contractId: string }>();
  const [contract, setContract] = useState<Contract | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [date, setDate] = useState(toDisplay(endOfPrevMonth()));
  const [tfr, setTfr] = useState('');
  const [tfrMov, setTfrMov] = useState<TfrMovement | null>(null);
  const [vac, setVac] = useState('');
  const [perm, setPerm] = useState('');
  const [preview, setPreview] = useState<{ vacation: number | null; permits: number | null } | null>(null);

  useEffect(() => {
    (async () => {
      const c = await getContract(db, Number(contractId));
      setContract(c);
      if (c) {
        const mov = (await listTfrMovements(db)).find((m) => m.company_id === c.company_id && m.type === 'iniziale') ?? null;
        setTfrMov(mov);
        if (mov) {
          setTfr(toInput(mov.amount));
          setDate(toDisplay(mov.date));
        }
      }
      setLoaded(true);
    })();
  }, [db, contractId]);

  const d = fromDisplay(date);
  const vN = parseNum(vac);
  const pN = parseNum(perm);

  // anteprima del riporto al 1° gennaio che verrà salvato
  useEffect(() => {
    if (!contract || !d || (vN == null && pN == null)) return;
    let alive = true;
    computeInitialCarry(db, contract, d, { vacation: vN, permits: pN }).then((r) => alive && setPreview(r));
    return () => {
      alive = false;
    };
  }, [db, contract, d, vN, pN]);

  if (!loaded) return <Screen>{null}</Screen>;
  if (!contract) {
    return (
      <Screen>
        <Empty icon="document-text-outline" title="Contratto non trovato" text="" />
      </Screen>
    );
  }
  const year = d ? Number(d.slice(0, 4)) : null;
  const tfrToFund = contract.tfr_destination === 'fondo';

  async function save() {
    if (!contract) return;
    if (!d) return Alert.alert('Data non valida', 'Usa il formato GG/MM/AAAA.');
    if (d < contract.start_date) return Alert.alert('Data', 'La data è precedente all’inizio del contratto.');
    if ((vN == null) !== (pN == null)) {
      return Alert.alert('Ferie e permessi', 'Inserisci sia le ferie sia i permessi residui (anche 0).');
    }
    const tfrN = parseNum(tfr);
    if (tfrN == null && vN == null) return Alert.alert('Niente da salvare', 'Inserisci il TFR o i residui di ferie e permessi.');

    if (tfrN != null) {
      await saveTfrMovement(db, {
        id: tfrMov?.id,
        company_id: contract.company_id,
        type: 'iniziale',
        date: d,
        amount: Math.abs(tfrN),
        note: tfrMov?.note ?? 'Situazione iniziale',
      });
    }
    if (vN != null && pN != null) {
      const carry = await computeInitialCarry(db, contract, d, { vacation: vN, permits: pN });
      const y = Number(d.slice(0, 4));
      await setLeaveBalance(db, { contract_id: contract.id, year: y, vacation_carry: carry.vacation ?? 0, permit_carry: carry.permits ?? 0 });
    }
    Alert.alert('Salvato', 'Da questa data l’app continua il conto con cedolini, presenze e maturazione mensile.', [
      { text: 'OK', onPress: () => router.back() },
    ]);
  }

  return (
    <Screen>
      <Stack.Screen options={{ title: 'Situazione iniziale' }} />
      <Card>
        <Text style={{ color: colors.muted }}>
          Lavori qui da prima di usare l’app? Inserisci i valori a una data, presi dall’ultimo cedolino (di solito in fondo:
          “residuo ferie”, “residuo permessi/ROL”, “fondo TFR”). Da quella data in poi l’app continua il conto da sola.
        </Text>
      </Card>

      <Card title="Data di riferimento">
        <DateField
          label="Valori aggiornati al"
          value={date}
          onChangeText={setDate}
          hint="Es. ultimo giorno del mese dell’ultimo cedolino. Il mese indicato si considera già maturato."
        />
      </Card>

      <Card title="TFR">
        <NumField
          label="TFR accumulato in azienda"
          value={tfr}
          onChangeText={setTfr}
          suffix="€"
          hint={
            tfrToFund
              ? 'Il TFR di questo contratto va al fondo pensione: inserisci solo l’eventuale TFR rimasto in azienda (es. maturato prima dell’adesione).'
              : 'Lordo, rivalutazioni comprese. Le quote dei cedolini successivi si aggiungono a questo importo.'
          }
        />
        {tfrMov && <Text style={{ color: colors.muted, fontSize: 12 }}>Aggiorna il saldo iniziale già inserito il {toDisplay(tfrMov.date)}.</Text>}
      </Card>

      <Card title="Ferie e permessi residui">
        <FieldRow>
          <NumField label="Ferie residue" value={vac} onChangeText={setVac} suffix="gg" />
          <NumField label="Permessi residui" value={perm} onChangeText={setPerm} suffix="h" />
        </FieldRow>
        <Text style={{ color: colors.muted, fontSize: 12, marginBottom: 6 }}>
          Permessi = ROL + ex festività, in ore. Se il cedolino mostra le ferie in ore, dividile per le ore giornaliere.
        </Text>
        {preview && year && (vN != null || pN != null) && (
          <>
            <Row label={`Riporto ferie al 1/1/${year}`} value={`${fmtQty(preview.vacation ?? 0)} gg`} />
            <Row
              label={`Riporto permessi al 1/1/${year}`}
              value={`${fmtQty(preview.permits ?? 0)} h`}
              hint="Calcolato togliendo il maturato e aggiungendo il goduto da gennaio alla data. Correggibile anche da Presenze."
            />
          </>
        )}
      </Card>

      <Button title="Salva situazione" icon="checkmark" onPress={save} />
    </Screen>
  );
}
