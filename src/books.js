/* The book list: read, check, save. */
import { plainAr } from './pipeline.js';

export class Bad extends Error {} // the message goes to the admin page
const TEXT = { title_ar: 300, title_en: 300, author_ar: 200, author_en: 200, about_ar: 500, about_en: 500, details_from: 500 };

function clean(b) {
  const o = {}, rating = (v, what) => { if (v === null || v === undefined) return null; if (![1, 2, 3].includes(v)) throw new Bad(`${what}: the rating must be 1, 2 or 3`); return v; };
  for (const [k, max] of Object.entries(TEXT)) { o[k] = String(b[k] ?? '').trim(); if (o[k].length > max) throw new Bad(`${k}: use ${max} characters at most`); }
  if (!o.title_ar) throw new Bad('Write the Arabic title');
  o.author_died_ah = b.author_died_ah ?? null; if (o.author_died_ah !== null && !(Number.isInteger(o.author_died_ah) && o.author_died_ah >= 1 && o.author_died_ah <= 1500)) throw new Bad('The year of death must be a Hijri year from 1 to 1500');
  o.status = b.status ?? 'planned'; if (!['planned', 'used'].includes(o.status)) throw new Bad('Unknown status');
  for (const k of ['names_first', 'on_site', 'checked']) o[k] = b[k] ? 1 : 0;
  o.rating = rating(b.rating, 'Book');
  const cs = Object.entries(b.centuries ?? {}).map(([c, r]) => { const n = Number(c); if (!Number.isInteger(n) || n < 1 || n > 15) throw new Bad('A century must be from 1 to 15'); return [n, rating(r, `Century ${n}`)]; });
  const e = { origin: b.origin ?? 'shamela', key: String(b.origin_key ?? '').trim(), url: String(b.url ?? '').trim() };
  if (!['shamela', 'other'].includes(e.origin)) throw new Bad('Unknown source');
  if (e.origin === 'shamela' && e.key && !/^\d{1,9}$/.test(e.key)) throw new Bad('A Shamela book number has digits only'); if (e.key.length > 200) throw new Bad('The book number is too long');
  if (e.url && !(/^https?:\/\//.test(e.url) && URL.canParse(e.url) && e.url.length <= 1000)) throw new Bad('The link must start with https:// or http://');
  return { o, cs, e };
}

const FIRST_EDITION = '(select min(id) from edition where work_id = w.id)';
export async function list(db) {
  const [w, c, m] = await db.batch([
    db.prepare(`select w.*, e.origin, e.origin_key, e.url, (select count(*) from heading h join edition x on x.id = h.edition_id where x.work_id = w.id) as headings
      from work w left join edition e on e.id = ${FIRST_EDITION} order by w.id`),
    db.prepare('select work_id, century, rating from work_century order by century'), db.prepare('select id, work_id, body, at from work_comment order by id')]);
  const all = new Map(w.results.map((b) => [b.id, { ...b, centuries: {}, comments: [] }]));
  c.results.forEach((x) => { all.get(x.work_id).centuries[x.century] = x.rating; }); m.results.forEach(({ work_id, ...x }) => all.get(work_id).comments.push(x));
  return [...all.values()];
}

export async function save(db, id, body) {
  const { o, cs, e } = clean(body), k = Object.keys(o), now = `strftime('%Y-%m-%d %H:%M:%f','now')`;
  if (id && !(await db.prepare('select 1 from work where id = ?').bind(id).first())) return null;
  const me = id ? '?1' : '(select max(id) from work)', q = (s, ...a) => db.prepare(s).bind(...(id ? [id, ...a] : a)), n = id ? 1 : 0; // a new book is always the last one
  const r = await db.batch([
    id ? db.prepare(`update work set ${k.map((x) => `${x} = ?`).join(', ')}, changed_at = ${now} where id = ? returning id`).bind(...Object.values(o), id)
      : db.prepare(`insert into work (${k.join(', ')}) values (${k.map(() => '?').join(', ')}) returning id`).bind(...Object.values(o)),
    q(`insert into edition (work_id) select w.id from work w where w.id = ${me} and not exists (select 1 from edition where work_id = w.id)`),
    q(`update edition set origin = ?${n + 1}, origin_key = ?${n + 2}, url = ?${n + 3} where id = (select min(id) from edition where work_id = ${me})`, e.origin, e.key, e.url),
    q(`delete from work_century where work_id = ${me}`),
    q(`insert into work_century (work_id, century, rating) select ${me}, value ->> 0, value ->> 1 from json_each(?${n + 1})`, JSON.stringify(cs)),
  ]);
  return r[0].results[0].id;
}

export async function remove(db, id) {
  const used = await db.prepare(`select 1 from edition e where e.work_id = ?1 and (exists (select 1 from heading where edition_id = e.id) or exists (select 1 from page where edition_id = e.id) or exists (select 1 from entry where edition_id = e.id) or exists (select 1 from chain_step where via_edition = e.id))`).bind(id).first();
  if (used) throw new Bad('This book already has data, so you can\'t delete it. Take it off the site instead');
  return (await db.prepare('delete from work where id = ? returning id').bind(id).all()).results.length > 0;
}

export async function comment(db, id, body) {
  const t = String(body.body ?? '').trim(); if (!t) throw new Bad('Write a comment first'); if (t.length > 4000) throw new Bad('Use 4,000 characters at most');
  return db.prepare('insert into work_comment (work_id, body) select id, ?2 from work where id = ?1 returning id, body, at').bind(id, t).first();
}

/* A contents list from Shamela: a CSV file with title_id, heading, volume, page. The same line is never saved twice. */
export function csv(text) {
  const rows = []; let row = [], cell = '', quoted = false; const s = text.replace(/^\uFEFF/, ''), end = () => { row.push(cell); cell = ''; }, line = () => { end(); if (row.some((x) => x.trim())) rows.push(row); row = []; };
  for (let i = 0; i < s.length; i++) { const c = s[i];
    if (quoted) { if (c !== '"') cell += c; else if (s[i + 1] === '"') { cell += '"'; i++; } else quoted = false; }
    else if (c === '"') quoted = true; else if (c === ',') end(); else if (c === '\n') line(); else if (c !== '\r') cell += c; }
  if (quoted) throw new Bad('The file ends inside a quoted cell. It may be cut off'); if (cell || row.length) line();
  return rows;
}
export async function contents(db, id, text) {
  const [head = [], ...rows] = csv(text), at = ['title_id', 'heading', 'volume', 'page'].map((n) => head.findIndex((h) => h.trim().toLowerCase() === n));
  if (at[0] < 0 || at[1] < 0) throw new Bad('The first line must name the columns: title_id, heading, volume, page');
  const num = (v, i) => { const t = (v ?? '').trim(); if (!t) return null; if (!/^\d+$/.test(t)) throw new Bad(`Line ${i + 2}: "${t}" is not a number`); return Number(t); };
  const data = rows.map((r, i) => { const key = (r[at[0]] ?? '').trim(), t = (r[at[1]] ?? '').trim(); if (!key || !t) throw new Bad(`Line ${i + 2}: title_id or heading is empty`); return [key, t, plainAr(t), num(r[at[2]], i), num(r[at[3]], i)]; });
  if (!data.length) throw new Bad('The file has no lines');
  const ed = await db.prepare('select min(id) as id from edition where work_id = ?').bind(id).first(); if (!ed.id) return null;
  const count = async () => (await db.prepare('select count(*) as n from heading where edition_id = ?').bind(ed.id).first()).n, before = await count(), part = [];
  for (let i = 0; i < data.length; i += 2000) part.push(db.prepare(`insert into heading (edition_id, origin_key, title, plain, vol, page) select ?1, value ->> 0, value ->> 1, value ->> 2, value ->> 3, value ->> 4 from json_each(?2) where true on conflict (edition_id, origin_key) do nothing`).bind(ed.id, JSON.stringify(data.slice(i, i + 2000))));
  await db.batch(part); const total = await count();
  return { lines: data.length, added: total - before, total };
}

/* What the public pages get: the same shape as public/about/books.js, but with a free set of centuries (cs). No rating and no comment. */
export const shown = (books) => books.filter((b) => b.on_site).map((b) => ({ read: b.status === 'used', first: !!b.names_first, cs: Object.keys(b.centuries).map(Number), ar: b.title_ar, en: b.title_en, by: [b.author_en, b.author_ar], d: b.author_died_ah, on: [b.about_en, b.about_ar] }));
