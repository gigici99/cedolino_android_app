import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router';
import type { ColorValue } from 'react-native';
import type { IconName } from '@/components/ui';
import { colors } from '@/theme';

function icon(name: IconName) {
  return function TabIcon({ color, size }: { color: ColorValue; size: number }) {
    return <Ionicons name={name} size={size} color={String(color)} />;
  };
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.grey,
        headerStyle: { backgroundColor: colors.bg },
        headerShadowVisible: false,
        headerTitleStyle: { color: colors.text, fontWeight: '800', fontSize: 20 },
        tabBarStyle: { backgroundColor: colors.card, borderTopColor: colors.border },
        sceneStyle: { backgroundColor: colors.bg },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Home', headerTitle: 'Il mio cedolino', tabBarIcon: icon('home-outline') }} />
      <Tabs.Screen name="cedolini" options={{ title: 'Cedolini', tabBarIcon: icon('document-text-outline') }} />
      <Tabs.Screen name="presenze" options={{ title: 'Presenze', tabBarIcon: icon('calendar-outline') }} />
      <Tabs.Screen name="riepilogo" options={{ title: 'Riepilogo', tabBarIcon: icon('stats-chart-outline') }} />
      <Tabs.Screen name="impostazioni" options={{ title: 'Impostazioni', tabBarIcon: icon('settings-outline') }} />
    </Tabs>
  );
}
