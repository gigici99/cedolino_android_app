import { router, useFocusEffect } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useState } from 'react';
import { Button, Card, Empty, ListItem, Row, Screen, Stepper } from '@/components/ui';
import { listPayslips, type PayslipRow } from '@/db/repo';
import { eur, MONTHS } from '@/lib/format';
import { colors } from '@/theme';

const KIND_LABEL: Record<string, string> = {
  mensile: '',
  tredicesima: 'Tredicesima',
  quattordicesima: 'Quattordicesima',
  altro: 'Altro',
};

export default function Cedolini() {
  const db = useSQLiteContext();
  const [year, setYear] = useState(new Date().getFullYear());
  const [rows, setRows] = useState<PayslipRow[]>([]);

  useFocusEffect(
    useCallback(() => {
      listPayslips(db, year).then(setRows);
    }, [db, year])
  );

  const gross = rows.reduce((s, r) => s + r.gross, 0);
  const net = rows.reduce((s, r) => s + r.net, 0);

  return (
    <Screen>
      <Stepper label={String(year)} onPrev={() => setYear(year - 1)} onNext={() => setYear(year + 1)} />
      <Button
        title="Nuovo cedolino"
        icon="add-circle-outline"
        onPress={() => router.push({ pathname: '/cedolino/[id]', params: { id: 'new', year: String(year) } })}
      />
      {rows.length === 0 ? (
        <Empty
          icon="document-text-outline"
          title={`Nessun cedolino nel ${year}`}
          text="Aggiungi il primo cedolino: bastano lordo e netto, il resto è facoltativo."
        />
      ) : (
        <>
          <Card title={`Totale ${year}`}>
            <Row label="Lordo" value={eur(gross)} />
            <Row label="Netto" value={eur(net)} bold color={colors.green} />
          </Card>
          <Card>
            {rows.map((r) => (
              <ListItem
                key={r.id}
                icon={r.kind === 'mensile' ? 'document-text-outline' : 'gift-outline'}
                iconColor={r.kind === 'mensile' ? colors.primary : colors.orange}
                iconBg={r.kind === 'mensile' ? colors.primarySoft : colors.orangeSoft}
                title={`${MONTHS[r.month - 1]}${KIND_LABEL[r.kind] ? ' · ' + KIND_LABEL[r.kind] : ''}`}
                subtitle={`${r.company_name} · lordo ${eur(r.gross)}`}
                right={eur(r.net)}
                rightSub="netto"
                onPress={() => router.push(`/cedolino/${r.id}`)}
              />
            ))}
          </Card>
        </>
      )}
    </Screen>
  );
}
