import { router, useFocusEffect } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useMemo, useState } from 'react';
import { Text, View } from 'react-native';
import {
  Bar,
  Button,
  Card,
  Chip,
  ChipGroup,
  Divider,
  Empty,
  Grid,
  Row,
  Screen,
  SectionTitle,
  Stat,
  Stepper,
} from '@/components/ui';
import { currentYearMonth } from '@/lib/dates';
import { eur, MONTHS } from '@/lib/format';
import {
  pensionYear,
  sumTfr,
  tfrAccrued,
  tfrAtMonth,
  tfrByYear,
  tfrCompanyBalance,
  type TfrTotals,
} from '@/lib/tfr';
import { loadTfrData, type TfrData } from '@/lib/tfrData';
import { colors } from '@/theme';

/** Righe di un blocco di movimenti TFR (mostra solo le voci presenti). */
function TfrLines({ t, showFund }: { t: TfrTotals; showFund: boolean }) {
  return (
    <>
      {t.iniziale !== 0 && <Row label="Saldo iniziale" value={eur(t.iniziale)} />}
      <Row label="Quote in azienda" value={eur(t.quotaAzienda)} />
      {(showFund || t.quotaFondo !== 0) && <Row label="Quote al fondo pensione" value={eur(t.quotaFondo)} />}
      {t.rivalutazione !== 0 && <Row label="Rivalutazioni" value={eur(t.rivalutazione)} />}
      {t.anticipo !== 0 && <Row label="Anticipi" value={`− ${eur(t.anticipo)}`} />}
      {t.liquidazione !== 0 && <Row label="Liquidato" value={`− ${eur(t.liquidazione)}`} />}
    </>
  );
}

export default function TfrScreen() {
  const db = useSQLiteContext();
  const now = currentYearMonth();
  const [data, setData] = useState<TfrData | null>(null);
  const [companyId, setCompanyId] = useState<number | null>(null);
  const [year, setYear] = useState(now.year);
  const [month, setMonth] = useState(now.month);
  const [fundYear, setFundYear] = useState(now.year);

  useFocusEffect(
    useCallback(() => {
      let alive = true;
      loadTfrData(db).then((d) => alive && setData(d));
      return () => {
        alive = false;
      };
    }, [db])
  );

  const view = useMemo(() => {
    if (!data) return null;
    const { entries } = data;
    const total = sumTfr(entries, { companyId });
    return {
      total,
      atMonth: tfrAtMonth(entries, companyId, year, month),
      years: tfrByYear(entries, companyId, Math.max(now.year, year)).reverse(),
      perCompany: data.companies
        .map((co) => ({ co, t: sumTfr(entries, { companyId: co.id }) }))
        .filter((x) => tfrAccrued(x.t) !== 0 || x.t.anticipo !== 0 || x.t.liquidazione !== 0),
      hasFund: data.contracts.some((c) => c.tfr_destination === 'fondo'),
    };
  }, [data, companyId, year, month, now.year]);

  const pension = useMemo(() => {
    if (!data) return null;
    const contracts = data.contracts.filter((c) => companyId == null || c.company_id === companyId);
    return pensionYear(fundYear, data.rows, contracts, data.entries.filter((e) => companyId == null || e.companyId === companyId));
  }, [data, companyId, fundYear]);

  if (!data || !view || !pension) return <Screen>{null}</Screen>;

  if (!data.companies.length) {
    return (
      <Screen>
        <Empty icon="layers-outline" title="Nessuna azienda" text="Configura azienda e contratto per tenere traccia del TFR." />
      </Screen>
    );
  }

  function shiftMonth(delta: number) {
    let m = month + delta;
    let y = year;
    if (m < 1) { m = 12; y--; }
    if (m > 12) { m = 1; y++; }
    setMonth(m);
    setYear(y);
  }

  const { total, atMonth, years, perCompany, hasFund } = view;
  const companyName = companyId == null ? 'Tutte le aziende' : data.companies.find((c) => c.id === companyId)?.name ?? '';
  const pTot = (x: { employee: number; employer: number; voluntary: number }) => x.employee + x.employer + x.voluntary;
  const nEst = pension.months.filter((m) => m.source === 'stima_cedolino').length;
  const nProj = pension.months.filter((m) => m.source === 'previsione').length;

  return (
    <Screen>
      {data.companies.length > 1 && (
        <ChipGroup>
          <Chip label="Tutte" active={companyId == null} onPress={() => setCompanyId(null)} />
          {data.companies.map((c) => (
            <Chip key={c.id} label={c.name} active={companyId === c.id} onPress={() => setCompanyId(c.id)} />
          ))}
        </ChipGroup>
      )}

      <Grid>
        <Stat
          label="In azienda (da percepire)"
          value={eur(tfrCompanyBalance(total), 0)}
          icon="business-outline"
          color={colors.teal}
        />
        <Stat
          label={hasFund ? 'Versato al fondo' : 'Maturato totale'}
          value={eur(hasFund ? total.quotaFondo : tfrAccrued(total), 0)}
          sub={hasFund ? `maturato totale ${eur(tfrAccrued(total), 0)}` : undefined}
          icon={hasFund ? 'umbrella-outline' : 'layers-outline'}
          color={colors.teal}
        />
      </Grid>

      <SectionTitle>Mese scelto · {companyName}</SectionTitle>
      <Stepper label={`${MONTHS[month - 1]} ${year}`} onPrev={() => shiftMonth(-1)} onNext={() => shiftMonth(1)} />
      <Card>
        <Row
          label="Quota del mese"
          value={eur(atMonth.month.quotaAzienda + atMonth.month.quotaFondo)}
          hint={atMonth.month.quotaFondo ? `al fondo ${eur(atMonth.month.quotaFondo)}` : undefined}
        />
        <Row
          label={`Progressivo gen – ${MONTHS[month - 1].toLowerCase()}`}
          value={eur(atMonth.yearToMonth.quotaAzienda + atMonth.yearToMonth.quotaFondo)}
          hint={atMonth.yearToMonth.quotaFondo ? `al fondo ${eur(atMonth.yearToMonth.quotaFondo)}` : undefined}
        />
        <Divider />
        <Text style={{ fontWeight: '700', color: colors.text, marginBottom: 4 }}>Totale a fine mese</Text>
        <TfrLines t={atMonth.cumulative} showFund={hasFund} />
        <Row label="In azienda" value={eur(tfrCompanyBalance(atMonth.cumulative))} bold color={colors.teal} />
        <Row label="Maturato totale" value={eur(tfrAccrued(atMonth.cumulative))} />
      </Card>

      <SectionTitle>Per anno · {companyName}</SectionTitle>
      <Card>
        {years.length === 0 && <Text style={{ color: colors.muted }}>Nessuna quota TFR nei cedolini.</Text>}
        {years.map((y, i) => (
          <View key={y.year}>
            {i > 0 && <Divider />}
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <Text style={{ fontWeight: '800', fontSize: 16, color: colors.text }}>{y.year}</Text>
              <Text style={{ color: colors.teal, fontWeight: '700' }}>
                + {eur(y.quotaAzienda + y.quotaFondo + y.rivalutazione)}
              </Text>
            </View>
            <TfrLines t={y} showFund={hasFund} />
            <Row label="In azienda a fine anno" value={eur(y.balanceEnd)} bold color={colors.teal} />
            {y.fundEnd !== 0 && <Row label="Al fondo (cumulato)" value={eur(y.fundEnd)} />}
          </View>
        ))}
      </Card>

      {companyId == null && perCompany.length > 0 && (
        <>
          <SectionTitle>Per azienda</SectionTitle>
          <Card>
            {perCompany.map(({ co, t }, i) => (
              <View key={co.id}>
                {i > 0 && <Divider />}
                <Text style={{ fontWeight: '700', fontSize: 15, color: colors.text, marginBottom: 4 }}>{co.name}</Text>
                <TfrLines t={t} showFund={t.quotaFondo !== 0} />
                <Row label="In azienda" value={eur(tfrCompanyBalance(t))} bold color={colors.teal} />
                <Row label="Maturato totale" value={eur(tfrAccrued(t))} />
              </View>
            ))}
          </Card>
        </>
      )}

      <SectionTitle>Fondo pensione · deducibilità</SectionTitle>
      <Stepper label={String(fundYear)} onPrev={() => setFundYear(fundYear - 1)} onNext={() => setFundYear(fundYear + 1)} />
      <Card>
        {pension.noFund ? (
          <Text style={{ color: colors.muted }}>
            Nessun contratto con TFR al fondo pensione nel {fundYear}. Imposta “Fondo pensione” come destinazione del TFR nel
            contratto per vedere il prospetto.
          </Text>
        ) : (
          <>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <Text style={{ fontWeight: '700', color: colors.text }}>Limite deducibile {fundYear}</Text>
              <Text style={{ fontWeight: '800', fontSize: 16, color: colors.text }}>{eur(pension.limit)}</Text>
            </View>
            <View style={{ flexDirection: 'row', marginVertical: 8 }}>
              <Bar value={pension.totalYearEnd} max={pension.limit} color={pension.remaining < 0 ? colors.red : colors.teal} />
            </View>
            <Row
              label="Già versato"
              value={eur(pension.paidSoFar)}
              hint={`tuo ${eur(pension.real.employee + pension.estimated.employee)} · datore ${eur(
                pension.real.employer + pension.estimated.employer
              )} · volontari ${eur(pension.real.voluntary)}`}
            />
            {pTot(pension.projected) > 0 && (
              <Row
                label="Stima mesi senza cedolino"
                value={eur(pTot(pension.projected))}
                hint={`${nProj} mesi, dalle % del contratto sulla RAL`}
              />
            )}
            <Row label="Totale previsto a fine anno" value={eur(pension.totalYearEnd)} bold />
            <Row
              label={pension.remaining >= 0 ? 'Puoi ancora versare (deducibile)' : 'Oltre il limite (non deducibile)'}
              value={eur(Math.abs(pension.remaining))}
              bold
              color={pension.remaining >= 0 ? colors.green : colors.red}
            />
            <Divider />
            <Row label="TFR versato al fondo" value={eur(pension.tfrToFund)} hint="Non rientra nel limite deducibile" />
            <Text style={{ color: colors.muted, fontSize: 12, marginTop: 8 }}>
              Nel limite contano il contributo tuo, quello del datore e i versamenti volontari; il TFR no.
              {nEst > 0 ? ` ${nEst} mesi stimati dalle % sul lordo del cedolino (inserisci gli importi reali per precisione).` : ''}{' '}
              Il versamento volontario extra si può fare entro il 31/12, di solito tramite il fondo o la busta paga.
              Limite: 5.164,57 € fino al 2025, 5.300 € dal 2026 (L. 199/2025). Verifica con il tuo fondo o un CAF.
            </Text>
          </>
        )}
      </Card>

      <Button title="Aggiungi movimento TFR" variant="secondary" icon="add" onPress={() => router.push('/tfr/new')} />
      <Text style={{ color: colors.muted, fontSize: 12 }}>
        Le quote arrivano dai cedolini (campo “Quota TFR”). Con un movimento registri saldo pregresso, rivalutazione
        annuale, anticipi o liquidazione a fine rapporto.
      </Text>
    </Screen>
  );
}
