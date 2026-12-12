import { router, useFocusEffect } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useState } from 'react';
import { Text, View } from 'react-native';
import { Button, Card, Empty, Grid, ListItem, Row, Screen, SectionTitle, Stat } from '@/components/ui';
import {
  getActiveContract,
  getLastPayslip,
  getLeaveBalance,
  getNextHoliday,
  getTfrSummary,
  getTotals,
  listAttendance,
  listContractPayslips,
  type ContractWithCompany,
  type Holiday,
  type PayslipRow,
  type Totals,
} from '@/db/repo';
import { effectiveRal, fullRalAt, leaveStatus, ralPercentAt, type LeaveStatus } from '@/lib/calc';
import { currentYearMonth, toDisplay, todayYmd, ym } from '@/lib/dates';
import { eur, fmtQty, MONTHS } from '@/lib/format';
import { colors } from '@/theme';

type Data = {
  contract: ContractWithCompany | null;
  ytd: Totals;
  career: Totals;
  last: PayslipRow | null;
  leave: LeaveStatus | null;
  tfrCompany: number;
  tfrTotal: number;
  next: Holiday | null;
};

export default function Home() {
  const db = useSQLiteContext();
  const [data, setData] = useState<Data | null>(null);

  useFocusEffect(
    useCallback(() => {
      let alive = true;
      (async () => {
        const { year } = currentYearMonth();
        const contract = await getActiveContract(db);
        const [ytd, career, last, next, tfr] = await Promise.all([
          getTotals(db, { fromYm: ym(year, 1), toYm: ym(year, 12) }),
          getTotals(db),
          getLastPayslip(db),
          getNextHoliday(db),
          getTfrSummary(db),
        ]);
        let leave: LeaveStatus | null = null;
        if (contract) {
          const bal = await getLeaveBalance(db, contract.id, year);
          const att = await listAttendance(db, contract.id, `${year}-01-01`, `${year}-12-31`);
          const ps = await listContractPayslips(db, contract.id, year);
          leave = leaveStatus(contract, year, { vacation: bal.vacation_carry, permits: bal.permit_carry }, att, ps);
        }
        if (!alive) return;
        setData({
          contract,
          ytd,
          career,
          last,
          next,
          leave,
          tfrCompany: tfr.find((t) => t.company_id === contract?.company_id)?.balance ?? 0,
          tfrTotal: tfr.reduce((s, t) => s + t.accrued, 0),
        });
      })();
      return () => {
        alive = false;
      };
    }, [db])
  );

  if (!data) return <Screen>{null}</Screen>;

  if (!data.contract) {
    return (
      <Screen>
        <Empty
          icon="briefcase-outline"
          title="Benvenuto!"
          text={
            'Configura la tua azienda e il contratto di lavoro per iniziare.\n' +
            'Tutti i dati restano solo su questo telefono.'
          }
          action={<Button title="Configura azienda e contratto" icon="add" onPress={() => router.push('/azienda/new')} />}
        />
        <Card title="Come funziona">
          <ListItem icon="briefcase-outline" title="1. Azienda e contratto" subtitle="RAL, CCNL, ore, ferie e permessi annui" />
          <ListItem icon="document-text-outline" title="2. Cedolini mensili" subtitle="Lordo, netto, trattenute, TFR e voci principali" />
          <ListItem icon="calendar-outline" title="3. Presenze" subtitle="Ferie, permessi, malattia, festività (calendario aggiornato online)" />
          <ListItem icon="stats-chart-outline" title="4. Riepiloghi" subtitle="Guadagni da inizio anno, per azienda e in carriera" />
        </Card>
      </Screen>
    );
  }

  const c = data.contract;
  const { year } = currentYearMonth();
  const today = todayYmd();
  const ralPct = ralPercentAt(c, today);
  return (
    <Screen>
      <Card onPress={() => router.push(`/contratto/${c.id}`)}>
        <Text style={{ fontSize: 13, color: colors.muted, fontWeight: '600' }}>Contratto attivo</Text>
        <Text style={{ fontSize: 22, fontWeight: '800', color: colors.text, marginTop: 2 }}>{c.company_name}</Text>
        <Text style={{ fontSize: 14, color: colors.muted, marginTop: 2 }}>
          {[c.role, c.level && `Liv. ${c.level}`, c.ccnl].filter(Boolean).join(' · ') || 'Dettagli contratto'}
        </Text>
        <View style={{ flexDirection: 'row', marginTop: 12, gap: 16 }}>
          <View>
            <Text style={{ fontSize: 12, color: colors.muted }}>
              {ralPct < 100 ? `RAL attuale (${fmtQty(ralPct)}%)` : 'RAL'}
            </Text>
            <Text style={{ fontSize: 16, fontWeight: '700', color: colors.text }}>{eur(effectiveRal(c, today), 0)}</Text>
            {ralPct < 100 && <Text style={{ fontSize: 11, color: colors.muted }}>piena {eur(fullRalAt(c, today), 0)}</Text>}
          </View>
          <View>
            <Text style={{ fontSize: 12, color: colors.muted }}>Dal</Text>
            <Text style={{ fontSize: 16, fontWeight: '700', color: colors.text }}>{toDisplay(c.start_date)}</Text>
          </View>
          <View>
            <Text style={{ fontSize: 12, color: colors.muted }}>Mensilità</Text>
            <Text style={{ fontSize: 16, fontWeight: '700', color: colors.text }}>{c.monthly_payments}</Text>
          </View>
        </View>
      </Card>

      <Button title="Aggiungi cedolino" icon="add-circle-outline" onPress={() => router.push('/cedolino/new')} />

      <SectionTitle>Guadagni {year}</SectionTitle>
      <Grid>
        <Stat label="Lordo da inizio anno" value={eur(data.ytd.gross, 0)} icon="trending-up" color={colors.primary} />
        <Stat label="Netto da inizio anno" value={eur(data.ytd.net, 0)} icon="wallet-outline" color={colors.green} />
      </Grid>

      <SectionTitle>Ferie e permessi {year}</SectionTitle>
      {data.leave && (
        <Grid>
          <Stat
            label="Ferie rimanenti"
            value={`${fmtQty(data.leave.vacation.available)} gg`}
            sub={`${fmtQty(data.leave.vacation.available * data.leave.dailyHours)} h · usate ${fmtQty(data.leave.vacation.taken)} gg (${fmtQty(data.leave.vacation.taken * data.leave.dailyHours)} h)`}
            icon="sunny-outline"
            color={data.leave.vacation.available < 0 ? colors.red : colors.orange}
          />
          <Stat
            label="Permessi rimanenti"
            value={`${fmtQty(data.leave.permits.available)} h`}
            sub={`usati ${fmtQty(data.leave.permits.taken)} h su ${fmtQty(data.leave.permits.accrued + data.leave.permits.carry)} h maturati`}
            icon="time-outline"
            color={data.leave.permits.available < 0 ? colors.red : colors.purple}
          />
        </Grid>
      )}

      <SectionTitle>TFR</SectionTitle>
      <Grid>
        <Stat label={`TFR ${c.company_name}`} value={eur(data.tfrCompany, 0)} icon="business-outline" color={colors.teal} />
        <Stat label="TFR maturato in carriera" value={eur(data.tfrTotal, 0)} icon="layers-outline" color={colors.teal} />
      </Grid>

      <Card title="In breve">
        {data.last ? (
          <Row
            label={`Ultimo cedolino: ${MONTHS[data.last.month - 1]} ${data.last.year}`}
            value={eur(data.last.net)}
            hint={`Lordo ${eur(data.last.gross)}`}
          />
        ) : (
          <Row label="Ultimo cedolino" value="nessuno" />
        )}
        <Row label="Totale netto in carriera" value={eur(data.career.net, 0)} hint={`${data.career.count} cedolini registrati`} />
        {data.next && <Row label={`Prossima festività: ${data.next.name}`} value={toDisplay(data.next.date)} />}
      </Card>
    </Screen>
  );
}
