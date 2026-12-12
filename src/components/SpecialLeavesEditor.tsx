import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Button, Divider, Field, FieldRow, NumField, Segmented } from '@/components/ui';
import type { LeavePer, LeaveUnit, SpecialLeave } from '@/lib/ccnl';
import { fmtQty, parseNum, toInput } from '@/lib/format';
import { colors } from '@/theme';

const PER_LABEL: Record<LeavePer, string> = { evento: 'a evento', anno: 'l’anno', mese: 'al mese', triennio: 'nel triennio' };

export function leaveSummary(l: SpecialLeave) {
  const qty = l.amount == null ? 'il tempo necessario' : `${fmtQty(l.amount)} ${l.unit}`;
  return `${qty} ${l.amount == null ? '' : PER_LABEL[l.per]}${l.paid ? '' : ' · non retribuito'}`.trim();
}

/** Elenco modificabile dei permessi speciali (matrimonio, lutto, donazione sangue, studio…). */
export function SpecialLeavesEditor({
  leaves,
  onChange,
}: {
  leaves: SpecialLeave[];
  onChange: (l: SpecialLeave[]) => void;
}) {
  const [open, setOpen] = useState<number | null>(null);
  const upd = (i: number, patch: Partial<SpecialLeave>) => onChange(leaves.map((x, j) => (j === i ? { ...x, ...patch } : x)));

  return (
    <View>
      {leaves.map((l, i) => (
        <View key={`${l.key}-${i}`}>
          {i > 0 && <Divider />}
          <Pressable onPress={() => setOpen(open === i ? null : i)} style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <View style={{ flex: 1 }}>
              <Text style={{ fontWeight: '700', color: colors.text }}>{l.label}</Text>
              <Text style={{ color: colors.muted, fontSize: 12 }}>
                {leaveSummary(l)}
                {l.source === 'legge' ? ' · legge' : l.source === 'ccnl' ? ' · CCNL' : ''}
              </Text>
            </View>
            <Ionicons name={open === i ? 'chevron-up' : 'create-outline'} size={18} color={colors.primary} />
          </Pressable>
          {open === i && (
            <View style={{ marginTop: 10 }}>
              <Field label="Nome" value={l.label} onChangeText={(s) => upd(i, { label: s })} />
              <FieldRow>
                <NumField
                  label="Quantità"
                  value={toInput(l.amount)}
                  onChangeText={(s) => upd(i, { amount: s.trim() ? parseNum(s) : null })}
                  placeholder="vuoto = necessario"
                />
                <View style={{ flex: 1 }}>
                  <Segmented<LeaveUnit>
                    label="Unità"
                    value={l.unit}
                    onChange={(u) => upd(i, { unit: u })}
                    options={[
                      { value: 'giorni', label: 'Giorni' },
                      { value: 'ore', label: 'Ore' },
                    ]}
                  />
                </View>
              </FieldRow>
              <Segmented<LeavePer>
                label="Spettanza"
                value={l.per}
                onChange={(p) => upd(i, { per: p })}
                options={[
                  { value: 'evento', label: 'Evento' },
                  { value: 'anno', label: 'Anno' },
                  { value: 'mese', label: 'Mese' },
                  { value: 'triennio', label: 'Triennio' },
                ]}
              />
              <Segmented<'si' | 'no'>
                label="Retribuito"
                value={l.paid ? 'si' : 'no'}
                onChange={(v) => upd(i, { paid: v === 'si' })}
                options={[
                  { value: 'si', label: 'Sì' },
                  { value: 'no', label: 'No' },
                ]}
              />
              <Field label="Note" value={l.note ?? ''} onChangeText={(s) => upd(i, { note: s || undefined })} multiline />
              <Button
                small
                variant="danger"
                icon="trash-outline"
                title="Rimuovi"
                onPress={() => {
                  onChange(leaves.filter((_, j) => j !== i));
                  setOpen(null);
                }}
              />
            </View>
          )}
          {open !== i && !!l.note && (
            <Text style={{ color: colors.muted, fontSize: 11, marginTop: 2 }} numberOfLines={2}>
              {l.note}
            </Text>
          )}
        </View>
      ))}
      <Button
        small
        variant="ghost"
        icon="add"
        title="Aggiungi permesso"
        onPress={() => {
          onChange([
            ...leaves,
            { key: `custom_${Date.now().toString(36)}`, label: 'Nuovo permesso', amount: 1, unit: 'giorni', paid: true, per: 'evento' },
          ]);
          setOpen(leaves.length);
        }}
      />
    </View>
  );
}
