/* The parts of the design that PostgreSQL kept inside the database, and that SQLite cannot. */

/* One spelling for search and matching: no vowel marks, one alef, one ya, one ha. */
const ONE = { أ: 'ا', إ: 'ا', آ: 'ا', ٱ: 'ا', ى: 'ي', ة: 'ه', ؤ: 'و', ئ: 'ي' };
export const plainAr = (t) => String(t ?? '').replace(/[\u064B-\u065F\u0670\u0640]/g, '').replace(/[أإآٱىةؤئ]/g, (c) => ONE[c]).replace(/[^\u0621-\u064Aa-zA-Z0-9]+/g, ' ').trim().toLowerCase();

/* Takes the next job. One statement, so two workers can never take the same one. */
export const nextPull = (db) => db.prepare(`update pull set state = 'doing', tries = tries + 1 where id = (select id from pull where state = 'todo' or (state = 'failed' and tries < 4) order by priority, id limit 1) returning *`).first();

/* Turns the contents lines of one edition into people. First mark the lines that are not people (chapters).
   A name that nobody has yet makes a new person. A name that one person has is only a guess. Two people with one name are never joined. */
export async function linkHeadings(db, edition) {
  const first = `h.match = 'new' and h.edition_id = ?1 and not exists (select 1 from heading e where e.edition_id = ?1 and e.plain = h.plain and e.id < h.id and e.match <> 'not_a_person')`;
  const q = (s) => db.prepare(s).bind(edition);
  await db.batch([
    q(`update heading as h set match = 'look', person_id = (select min(person_id) from person_name where plain = h.plain)
       where ${first} and (select count(distinct person_id) from person_name where plain = h.plain) = 1
       and not exists (select 1 from heading o where o.edition_id = ?1 and o.person_id = (select min(person_id) from person_name where plain = h.plain))`),
    q(`insert into person (first_heading) select h.id from heading h where ${first} and h.plain <> '' and not exists (select 1 from person_name where plain = h.plain)`),
    q(`insert into person_name (person_id, lang, name, kind, plain) select p.id, 'ar', h.title, 'full', h.plain from heading h join person p on p.first_heading = h.id where h.edition_id = ?1 and h.match = 'new'`),
    q(`update heading as h set match = 'linked', person_id = (select id from person where first_heading = h.id) where h.edition_id = ?1 and h.match = 'new' and exists (select 1 from person where first_heading = h.id)`),
    q(`update heading set match = 'look' where edition_id = ?1 and match = 'new'`),
  ]);
}
