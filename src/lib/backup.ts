import * as DocumentPicker from 'expo-document-picker';
import { File, Paths } from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import { deserializeDatabaseAsync, type SQLiteDatabase } from 'expo-sqlite';
import { DATABASE_VERSION, migrateDbIfNeeded, TABLES } from '@/db/schema';
import { setSetting } from '@/db/repo';

const SQLITE_HEADER = 'SQLite format 3\u0000';

/**
 * Il DB dell'app usa journal_mode=WAL e l'intestazione del file lo riporta (byte 18-19 = 2).
 * Un file con WAL nell'intestazione aperto in memoria (deserialize) o senza il suo file -wal
 * fallisce con SQLITE_CANTOPEN (errore 14). Riportiamo l'intestazione alla modalità classica (1):
 * il contenuto è identico, cambia solo il tipo di journal.
 */
function toRollbackJournal(bytes: Uint8Array): Uint8Array {
  if (bytes.length < 100 || (bytes[18] !== 2 && bytes[19] !== 2)) return bytes;
  const out = new Uint8Array(bytes);
  out[18] = 1;
  out[19] = 1;
  return out;
}

function stamp(): string {
  const d = new Date();
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}`;
}

/**
 * Esporta l'intero database in un file .db e apre il foglio di condivisione di sistema:
 * l'utente sceglie dove salvarlo (File/iCloud, Google Drive, email, cartella locale, ...).
 */
export async function exportBackup(db: SQLiteDatabase): Promise<void> {
  // Assicura che il WAL sia riversato nel file principale prima di serializzare.
  await db.execAsync('PRAGMA wal_checkpoint(FULL);');
  // File di backup autonomo e portabile: niente modalità WAL nell'intestazione.
  const bytes = toRollbackJournal(await db.serializeAsync('main'));
  const file = new File(Paths.cache, `cedolino-backup-${stamp()}.db`);
  if (file.exists) file.delete();
  file.create();
  await file.write(bytes);

  if (!(await Sharing.isAvailableAsync())) {
    throw new Error('Condivisione non disponibile su questo dispositivo.');
  }
  await Sharing.shareAsync(file.uri, {
    mimeType: 'application/x-sqlite3',
    UTI: 'public.database',
    dialogTitle: 'Salva backup Cedolino',
  });
  await setSetting(db, 'last_backup', new Date().toISOString());
}

export type RestoreResult = { ok: true; rows: number } | { ok: false; canceled?: boolean; error?: string };

/**
 * Ripristina un backup scelto dall'utente, sostituendo TUTTI i dati correnti.
 * Il file viene validato, aperto in memoria, migrato allo schema corrente e copiato tabella per tabella
 * in un'unica transazione (in caso di errore nulla viene modificato).
 */
export async function pickAndRestoreBackup(db: SQLiteDatabase): Promise<RestoreResult> {
  const pick = await DocumentPicker.getDocumentAsync({ type: '*/*', copyToCacheDirectory: true, multiple: false });
  if (pick.canceled || !pick.assets?.length) return { ok: false, canceled: true };

  let bytes: Uint8Array;
  try {
    bytes = await new File(pick.assets[0].uri).bytes();
  } catch (e) {
    return { ok: false, error: `Impossibile leggere il file: ${e instanceof Error ? e.message : String(e)}` };
  }
  const header = String.fromCharCode(...bytes.slice(0, 16));
  if (header !== SQLITE_HEADER) return { ok: false, error: 'Il file scelto non è un backup valido di Cedolino.' };

  // I backup esportati dalle versioni precedenti hanno WAL nell'intestazione: senza questa correzione → errore 14.
  let src: SQLiteDatabase;
  try {
    src = await deserializeDatabaseAsync(toRollbackJournal(bytes));
  } catch (e) {
    return { ok: false, error: `Impossibile aprire il backup: ${e instanceof Error ? e.message : String(e)}` };
  }
  try {
    const ver = await src.getFirstAsync<{ user_version: number }>('PRAGMA user_version');
    if ((ver?.user_version ?? 0) > DATABASE_VERSION) {
      return { ok: false, error: "Il backup proviene da una versione più recente dell'app. Aggiorna l'app e riprova." };
    }
    const names = new Set(
      (await src.getAllAsync<{ name: string }>("SELECT name FROM sqlite_master WHERE type = 'table'")).map((r) => r.name)
    );
    if (!names.has('companies') || !names.has('payslips')) {
      return { ok: false, error: 'Il file non contiene le tabelle di Cedolino.' };
    }
    await migrateDbIfNeeded(src, { wal: false });

    let rows = 0;
    await db.execAsync('PRAGMA foreign_keys = OFF;');
    try {
      await db.withTransactionAsync(async () => {
        for (const t of [...TABLES].reverse()) await db.execAsync(`DELETE FROM ${t};`);
        for (const t of TABLES) {
          const cols = (await db.getAllAsync<{ name: string }>(`PRAGMA table_info(${t})`)).map((c) => c.name);
          const data = await src.getAllAsync<Record<string, string | number | null>>(`SELECT * FROM ${t}`);
          if (!data.length) continue;
          const use = cols.filter((c) => c in data[0]);
          const sql = `INSERT INTO ${t}(${use.join(', ')}) VALUES (${use.map(() => '?').join(', ')})`;
          for (const r of data) {
            await db.runAsync(sql, use.map((c) => r[c] ?? null));
            rows++;
          }
        }
      });
    } finally {
      await db.execAsync('PRAGMA foreign_keys = ON;');
    }
    return { ok: true, rows };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : String(e) };
  } finally {
    await src.closeAsync();
  }
}
