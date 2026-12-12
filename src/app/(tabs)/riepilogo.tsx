import { router, useFocusEffect } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { Button, Card, Divider, Grid, ListItem, Row, Screen, SectionTitle, Stat, Stepper } from '@/components/ui';
import {
  getActiveContract,
  getMonthlySeries,
  getTfrSummary,
  getTotals,
  getTotalsByCompany,
  listTfrMovements,
  type ContractWithCompany,
  type TfrMovement,
  type TfrSummary,
  type Totals,
} from '@/db/repo';
import { effectiveRal, expectedGrossFromRal, fullRalAt, ralPercentAt } from '@/lib/calc';
import { currentYearMonth, splitYmd, toDisplay, todayYmd, ym } from '@/lib/dates';
import { eur, fmtNum, MONTHS, MONTHS_SHORT } from '@/lib/format';
import { colors } from '@/theme';

type CompanyTotals = Totals & { company_id: number; name: string; first_ym: number | null; last_ym: number | null };

type Data = {
  contract: ContractWithCompany | null;
  ytd: Totals;
  sinceHire: Totals;
  career: Totals;
  series: { month: number; gross: number; net: number }[];
  byCompany: CompanyTotals[];
  tfr: TfrSummary[];
  moves: (TfrMovement & { company_name: string })[];
};

const TFR_LABEL: Record<string, string> = {
  iniziale: 'Saldo iniziale',
  rivalutazione: 'Rivalutazione',
  anticipo: 'Anticipo',
  liquidazione: 'Liquidazione',
};

function ymLabel(v: number | null) {
  if (!v) return '';
  return `${MONTHS_SHORT[(v % 100) - 1]} ${Math.floor(v / 100)}`;
}

function TotalsBlock({ t }: { t: Totals }) {
  const deductions = t.social + t.irpef + t.local;
  // Parte delle addizionali inserita come importo unico (cedolini precedenti alla suddivisione).
  const unsplit = Math.max(0, t.local - t.regional - t.municipal - t.advance);
  const localHint = [
    t.regional > 0 ? `regionale ${eur(t.regional)}` : '',
    t.municipal > 0 ? `comunale ${eur(t.municipal)}` : '',
    t.advance > 0 ? `acconto com. ${eur(t.advance)}` : '',
    unsplit >= 0.01 ? `non suddivise ${eur(unsplit)}` : '',
  ]
    .filter(Boolean)
    .join(' · ');
  return (
    <>
      <Row label="Lordo" value={eur(t.gross)} />
      <Row label="Netto" value={eur(t.net)} bold color={colors.green} />
      {deductions > 0 && (
        <>
          <Row
            label="Trattenute (INPS + IRPEF + add.)"
            value={eur(deductions)}
            hint={`INPS ${eur(t.social)} · IRPEF ${eur(t.irpef)} · Add. ${eur(t.local)}`}
          />
          {t.local > 0 && <Row label="Addizionali" value={eur(t.local)} hint={localHint || undefined} />}
        </>
      )}
      <Row label="TFR maturato" value={eur(t.tfr)} color={colors.teal} />
      {t.gross > 0 && <Row label="Netto / lordo" value={`${fmtNum((t.net / t.gross) * 100, 1)} %`} />}
      <Text style={{ color: colors.muted, fontSize: 12, marginTop: 4 }}>{t.count} cedolini</Text>
    </>
  );
}

export default function Riepilogo() {
  const db = useSQLiteContext();
  const now = currentYearMonth();
  const [year, setYear] = useState(now.year);
  const [upTo, setUpTo] = useState(now.month);
  const [data, setData] = useState<Data | null>(null);

  useFocusEffect(
    useCallback(() => {
      let alive = true;
      (async () => {
        const toYm = ym(year, upTo);
        const contract = await getActiveContract(db);
        const startYm = contract ? (() => { const s = splitYmd(contract.start_date); return ym(s.year, s.month); })() : undefined;
        const [ytd, sinceHire, career, series, byCompany, tfr, moves] = await Promise.all([
          getTotals(db, { fromYm: ym(year, 1), toYm }),
          contract ? getTotals(db, { fromYm: startYm, toYm, companyId: contract.company_id }) : getTotals(db, { fromYm: 999999 }),
          getTotals(db, { toYm }),
          getMonthlySeries(db, year),
          getTotalsByCompany(db, toYm),
          getTfrSummary(db),
          listTfrMovements(db),
        ]);
        if (alive) setData({ contract, ytd, sinceHire, career, series, byCompany, tfr, moves });
      })();
      return () => {
        alive = false;
      };
    }, [db, year, upTo])
  );

  if (!data) return <Screen>{null}</Screen>;

  const c = data.contract;
  // RAL attesa pro-rata nei mesi di servizio dell'anno, fino al mese selezionato
  // (con apprendistato usa la RAL dello scaglione in vigore in ciascun mese)
  const expected = c ? expectedGrossFromRal(c, year, upTo) : { amount: 0, months: 0 };
  const ralMonths = expected.months;
  const ralExpected = expected.amount;
  const refDate = ym(year, upTo) >= ym(now.year, now.month) ? todayYmd() : `${year}-${String(upTo).padStart(2, '0')}-15`;
  const ralPct = c ? ralPercentAt(c, refDate) : 100;
  const maxBar = Math.max(1, ...data.series.map((s) => s.gross));
  const tfrTotal = data.tfr.reduce((s, t) => s + t.accrued, 0);
  const tfrBalance = data.tfr.reduce((s, t) => s + t.balance, 0);

  return (
    <Screen>
      <Stepper label={String(year)} onPrev={() => setYear(year - 1)} onNext={() => setYear(year + 1)} />
      <View>
        <Text style={{ color: colors.muted, fontWeight: '600', fontSize: 13, marginBottom: 6 }}>Fino al mese</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
          {MONTHS_SHORT.map((m, i) => (
            <Pressable
              key={m}
              onPress={() => setUpTo(i + 1)}
              style={{
                paddingHorizontal: 14,
                paddingVertical: 8,
                borderRadius: 999,
                backgroundColor: upTo === i + 1 ? colors.primary : colors.card,
              }}
            >
              <Text style={{ fontWeight: '700', color: upTo === i + 1 ? '#fff' : colors.text }}>{m}</Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      <Grid>
        <Stat label={`Lordo gen–${MONTHS_SHORT[upTo - 1].toLowerCase()}`} value={eur(data.ytd.gross, 0)} color={colors.primary} />
        <Stat label={`Netto gen–${MONTHS_SHORT[upTo - 1].toLowerCase()}`} value={eur(data.ytd.net, 0)} color={colors.green} />
      </Grid>

      <Card title={`Da inizio anno · fino a ${MONTHS[upTo - 1]} ${year}`}>
        <TotalsBlock t={data.ytd} />
        {c && c.ral > 0 && ralMonths > 0 && (
          <>
            <Divider />
            <Row
              label={ralPct < 100 ? `RAL ${c.company_name} (${fmtNum(ralPct, 0)}%)` : `RAL ${c.company_name}`}
              value={eur(effectiveRal(c, refDate), 0)}
              hint={
                [
                  ralPct < 100 ? `Apprendistato · RAL piena ${eur(fullRalAt(c, refDate), 0)}` : '',
                  fullRalAt(c, refDate) !== c.ral ? `aumenti CCNL inclusi (partenza ${eur(c.ral, 0)})` : '',
                ]
                  .filter(Boolean)
                  .join(' · ') || undefined
              }
            />
            <Row
              label="Lordo atteso pro-rata"
              value={eur(ralExpected, 0)}
              hint={
                `${ralMonths}/12 della RAL` +
                (c.contract_type === 'apprendistato' ? ' dello scaglione di ogni mese' : '') +
                ' (le mensilità aggiuntive arrivano a giugno/dicembre)'
              }
            />
            <Row
              label="Differenza effettivo − atteso"
              value={eur(data.ytd.gross - ralExpected, 0)}
              color={data.ytd.gross - ralExpected >= 0 ? colors.green : colors.orange}
            />
          </>
        )}
      </Card>

      {data.series.length > 0 && (
        <Card title={`Andamento ${year}`}>
          {data.series.map((s) => (
            <View key={s.month} style={{ marginBottom: 10 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text style={{ fontWeight: '600', color: colors.text }}>{MONTHS_SHORT[s.month - 1]}</Text>
                <Text style={{ color: colors.muted, fontSize: 13 }}>
                  {eur(s.net, 0)} / {eur(s.gross, 0)}
                </Text>
              </View>
              <View style={{ height: 10, backgroundColor: colors.greySoft, borderRadius: 5, marginTop: 4, overflow: 'hidden' }}>
                <View style={{ width: `${(s.gross / maxBar) * 100}%`, height: '100%', backgroundColor: colors.primarySoft }}>
                  <View
                    style={{ width: `${s.gross ? (s.net / s.gross) * 100 : 0}%`, height: '100%', backgroundColor: colors.green, borderRadius: 5 }}
                  />
                </View>
              </View>
            </View>
          ))}
          <Text style={{ color: colors.muted, fontSize: 12 }}>Verde = netto · azzurro = lordo</Text>
        </Card>
      )}

      {c && (
        <Card title={`${c.company_name} · dall'assunzione`}>
          <Text style={{ color: colors.muted, fontSize: 12, marginBottom: 6 }}>
            Dal {toDisplay(c.start_date)} a {MONTHS[upTo - 1]} {year}
          </Text>
          <TotalsBlock t={data.sinceHire} />
        </Card>
      )}

      <Card title={`Carriera · fino a ${MONTHS[upTo - 1]} ${year}`}>
        <TotalsBlock t={data.career} />
      </Card>

      {data.byCompany.length > 1 && (
        <Card title="Per azienda">
          {data.byCompany.map((b) => (
            <ListItem
              key={b.company_id}
              icon="business-outline"
              title={b.name}
              subtitle={b.count ? `${ymLabel(b.first_ym)} – ${ymLabel(b.last_ym)} · lordo ${eur(b.gross, 0)}` : 'Nessun cedolino'}
              right={eur(b.net, 0)}
              rightSub="netto"
            />
          ))}
        </Card>
      )}

      <SectionTitle>TFR</SectionTitle>
      <Grid>
        <Stat label="Maturato in carriera" value={eur(tfrTotal, 0)} color={colors.teal} icon="layers-outline" />
        <Stat label="Ancora da percepire" value={eur(tfrBalance, 0)} color={colors.teal} icon="hourglass-outline" />
      </Grid>
      <Card
        title="TFR per azienda"
        right={<Button small variant="ghost" icon="add" title="Movimento" onPress={() => router.push('/tfr/new')} />}
      >
        {data.tfr.length === 0 && <Text style={{ color: colors.muted }}>Nessuna azienda.</Text>}
        {data.tfr.map((t, i) => (
          <View key={t.company_id}>
            {i > 0 && <Divider />}
            <Text style={{ fontWeight: '700', fontSize: 15, color: colors.text, marginBottom: 4 }}>
              {t.name}
              {t.destination === 'fondo' ? '  · fondo pensione' : ''}
            </Text>
            <Row label="Quote in azienda" value={eur(t.quotas)} />
            {t.fund !== 0 && <Row label="Quote al fondo pensione" value={eur(t.fund)} />}
            {t.initial !== 0 && <Row label="Saldo iniziale" value={eur(t.initial)} />}
            {t.revaluations !== 0 && <Row label="Rivalutazioni" value={eur(t.revaluations)} />}
            {t.advances !== 0 && <Row label="Anticipi" value={`− ${eur(t.advances)}`} />}
            {t.settlements !== 0 && <Row label="Liquidato" value={`− ${eur(t.settlements)}`} />}
            <Row label="In azienda" value={eur(t.balance)} bold color={colors.teal} />
          </View>
        ))}
        <Button
          small
          variant="secondary"
          icon="bar-chart-outline"
          title="Per anno, per mese e fondo pensione"
          onPress={() => router.push('/tfr')}
        />
        <Text style={{ color: colors.muted, fontSize: 12, marginTop: 8 }}>
          Le quote arrivano dai cedolini. Aggiungi un movimento per saldo pregresso, rivalutazione annuale, anticipi o
          liquidazione a fine rapporto.
        </Text>
      </Card>

      {data.moves.length > 0 && (
        <Card title="Movimenti TFR">
          {data.moves.map((m) => (
            <ListItem
              key={m.id}
              icon={m.type === 'anticipo' || m.type === 'liquidazione' ? 'arrow-down-circle-outline' : 'arrow-up-circle-outline'}
              iconColor={colors.teal}
              iconBg={colors.tealSoft}
              title={`${TFR_LABEL[m.type]} · ${m.company_name}`}
              subtitle={toDisplay(m.date) + (m.note ? ` · ${m.note}` : '')}
              right={eur(m.amount)}
              onPress={() => router.push(`/tfr/${m.id}`)}
            />
          ))}
        </Card>
      )}
    </Screen>
  );
}
