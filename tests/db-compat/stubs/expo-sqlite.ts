import { DatabaseSync } from 'node:sqlite';
export type SQLiteDatabase = any;
export function wrap(d: DatabaseSync): any {
  const n = (a: any[]) => (a.length === 1 && Array.isArray(a[0]) ? a[0] : a);
  return {
    raw: d,
    execAsync: async (s: string) => { d.exec(s); },
    getFirstAsync: async (s: string, ...a: any[]) => d.prepare(s).get(...n(a)) ?? null,
    getAllAsync: async (s: string, ...a: any[]) => d.prepare(s).all(...n(a)),
    runAsync: async (s: string, ...a: any[]) => { const r = d.prepare(s).run(...n(a)); return { lastInsertRowId: Number(r.lastInsertRowid), changes: Number(r.changes) }; },
    withTransactionAsync: async (f: () => Promise<void>) => { d.exec('BEGIN'); try { await f(); d.exec('COMMIT'); } catch (e) { d.exec('ROLLBACK'); throw e; } },
    serializeAsync: async () => new Uint8Array((d as any).serialize('main')),
    closeAsync: async () => d.close(),
  };
}
export async function deserializeDatabaseAsync(bytes: Uint8Array) {
  const d = new DatabaseSync(':memory:');
  (d as any).deserialize(bytes);
  return wrap(d);
}
