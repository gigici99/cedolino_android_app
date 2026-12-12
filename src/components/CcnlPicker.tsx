import Ionicons from '@expo/vector-icons/Ionicons';
import { useMemo, useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Button } from '@/components/ui';
import type { CcnlTemplate } from '@/lib/ccnl';
import { colors, radius } from '@/theme';

/** Elenco dei modelli CCNL con ricerca: modelli personali in alto, poi quelli inclusi nell'app. */
export function CcnlPicker({
  visible,
  templates,
  selectedId,
  onSelect,
  onClose,
  onManage,
}: {
  visible: boolean;
  templates: CcnlTemplate[];
  selectedId: string | null;
  onSelect: (t: CcnlTemplate | null) => void;
  onClose: () => void;
  onManage?: () => void;
}) {
  const [q, setQ] = useState('');
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return s
      ? templates.filter((t) => `${t.name} ${t.full_name ?? ''} ${t.signatories ?? ''}`.toLowerCase().includes(s))
      : templates;
  }, [q, templates]);
  const custom = list.filter((t) => t.custom);
  const builtin = list.filter((t) => !t.custom);

  const item = (t: CcnlTemplate) => (
    <Pressable key={t.id} onPress={() => onSelect(t)} style={[st.item, t.id === selectedId && st.itemActive]}>
      <View style={{ flex: 1 }}>
        <Text style={st.title}>{t.name}</Text>
        {!!t.full_name && (
          <Text style={st.sub} numberOfLines={1}>
            {t.full_name}
          </Text>
        )}
        <Text style={st.sub}>
          {t.levels.length} livelli
          {t.minimums_valid_from ? ` · minimi dal ${t.minimums_valid_from.split('-').reverse().join('/')}` : ''}
          {t.confidence && !t.custom ? ` · affidabilità ${t.confidence}` : ''}
        </Text>
      </View>
      {t.id === selectedId && <Ionicons name="checkmark-circle" size={22} color={colors.primary} />}
    </Pressable>
  );

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <Pressable style={st.backdrop} onPress={onClose} />
      <View style={st.sheet}>
        <Text style={{ fontSize: 18, fontWeight: '800', color: colors.text, marginBottom: 8 }}>Scegli il CCNL</Text>
        <View style={st.search}>
          <Ionicons name="search" size={18} color={colors.muted} />
          <TextInput
            value={q}
            onChangeText={setQ}
            placeholder="Cerca (es. metalmeccanici, commercio)"
            placeholderTextColor={colors.grey}
            style={{ flex: 1, paddingVertical: 8, color: colors.text }}
          />
        </View>
        <ScrollView style={{ flexGrow: 0 }} keyboardShouldPersistTaps="handled">
          {custom.length > 0 && <Text style={st.group}>I tuoi modelli</Text>}
          {custom.map(item)}
          {builtin.length > 0 && <Text style={st.group}>Inclusi nell’app</Text>}
          {builtin.map(item)}
          {!list.length && <Text style={{ color: colors.muted, marginVertical: 12 }}>Nessun risultato.</Text>}
          <Pressable onPress={() => onSelect(null)} style={st.item}>
            <Text style={[st.title, { color: colors.muted }]}>Nessun modello (scrivo io il CCNL)</Text>
          </Pressable>
        </ScrollView>
        {onManage && <Button title="Gestisci i modelli" variant="ghost" icon="construct-outline" onPress={onManage} />}
      </View>
    </Modal>
  );
}

const st = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.35)' },
  sheet: {
    backgroundColor: colors.bg,
    borderTopLeftRadius: radius.lg + 4,
    borderTopRightRadius: radius.lg + 4,
    padding: 20,
    paddingBottom: 28,
    maxHeight: '88%',
  },
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: colors.card,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 10,
    marginBottom: 8,
  },
  group: { fontSize: 12, fontWeight: '700', color: colors.muted, textTransform: 'uppercase', marginTop: 12, marginBottom: 4 },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderRadius: radius.md,
  },
  itemActive: { backgroundColor: colors.primarySoft },
  title: { fontSize: 15, fontWeight: '700', color: colors.text },
  sub: { fontSize: 12, color: colors.muted },
});
