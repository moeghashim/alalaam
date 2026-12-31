/* A small stand-in for Cloudflare D1, on the SQLite that comes with Node. For tests only. */
import { DatabaseSync } from 'node:sqlite';
export function d1() {
  const db = new DatabaseSync(':memory:');
  const stmt = (sql, args = []) => ({ sql, args, bind: (...a) => stmt(sql, a), all: async () => ({ results: db.prepare(sql).all(...args).map((r) => ({ ...r })) }),
    first: async () => { const r = db.prepare(sql).get(...args); return r ? { ...r } : null; }, run: async () => { const r = db.prepare(sql).run(...args); return { meta: { changes: Number(r.changes), last_row_id: Number(r.lastInsertRowid) } }; } });
  return { prepare: (sql) => stmt(sql), batch: async (list) => { db.exec('begin'); try { const out = []; for (const s of list) { const p = db.prepare(s.sql), rows = p.all(...s.args).map((r) => ({ ...r })); out.push({ results: rows, meta: { changes: Number(db.prepare('select changes() as c').get().c) } }); } db.exec('commit'); return out; } catch (e) { db.exec('rollback'); throw e; } } };
}
