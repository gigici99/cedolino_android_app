import { Stack } from 'expo-router';
import { SQLiteProvider, useSQLiteContext } from 'expo-sqlite';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { DB_NAME, migrateDbIfNeeded } from '@/db/schema';
import { ensureHolidays } from '@/lib/holidays';
import { colors } from '@/theme';

/** Aggiorna in background le festività dell'anno corrente (e del successivo a dicembre). */
function HolidaySync() {
  const db = useSQLiteContext();
  useEffect(() => {
    const now = new Date();
    const years = [now.getFullYear()];
    if (now.getMonth() === 11) years.push(now.getFullYear() + 1);
    (async () => {
      for (const y of years) {
        try {
          await ensureHolidays(db, y);
        } catch {
          // offline o errore: si riprova al prossimo avvio
        }
      }
    })();
  }, [db]);
  return null;
}

export default function RootLayout() {
  return (
    <SQLiteProvider databaseName={DB_NAME} onInit={(db) => migrateDbIfNeeded(db)}>
      <StatusBar style="dark" />
      <HolidaySync />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.bg },
          headerShadowVisible: false,
          headerTintColor: colors.primary,
          headerTitleStyle: { color: colors.text, fontWeight: '700' },
          contentStyle: { backgroundColor: colors.bg },
          headerBackTitle: 'Indietro',
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="cedolino/[id]" options={{ title: 'Cedolino', presentation: 'modal' }} />
        <Stack.Screen name="azienda/[id]" options={{ title: 'Azienda' }} />
        <Stack.Screen name="contratto/[id]" options={{ title: 'Contratto' }} />
        <Stack.Screen name="situazione/[contractId]" options={{ title: 'Situazione iniziale' }} />
        <Stack.Screen name="ccnl/index" options={{ title: 'Modelli CCNL' }} />
        <Stack.Screen name="ccnl/[id]" options={{ title: 'CCNL' }} />
        <Stack.Screen name="tfr/index" options={{ title: 'TFR e fondo pensione' }} />
        <Stack.Screen name="tfr/[id]" options={{ title: 'Movimento TFR', presentation: 'modal' }} />
      </Stack>
    </SQLiteProvider>
  );
}
