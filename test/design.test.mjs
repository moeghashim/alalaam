/* The rules of the database design: the name matching and the approvals. */
import test from 'node:test'; import assert from 'node:assert/strict';
import { d1 } from './d1.mjs'; import { migrate } from '../db/schema.js'; import { plainAr, linkHeadings, nextPull } from '../src/pipeline.js';
const start = async () => { const db = d1(); await migrate(db); await migrate(db); const run = (s, ...a) => db.prepare(s).bind(...a).run(), one = (s, ...a) => db.prepare(s).bind(...a).first(); return { db, run, one, no: (p, why) => assert.rejects(p, why) }; };

test('one spelling for a name', () => { assert.equal(plainAr('  أَحْمَد بن حنبلـ، الإمامُ '), 'احمد بن حنبل الامام'); assert.equal(plainAr('مُؤمن الرِّئة ٱلهُدىٰ'), 'مومن الريه الهدي'); assert.equal(plainAr("Yahya ibn Ma'in"), 'yahya ibn ma in'); });
test('the database refuses a name that did not go through plainAr, and finds a part of a name', async () => {
  const { run, one, db, no } = await start(); await run("insert into person (id) values (1)");
  for (const p of ['أحمد', 'مُحمد', 'هدى', 'فاطمة', 'Ahmad']) await no(run("insert into person_name (person_id, lang, name, plain) values (1, 'ar', 'x', ?)", p), /CHECK/);
  await run("insert into person_name (person_id, lang, name, plain) values (1, 'ar', 'يحيى بن معين', ?)", plainAr('يحيى بن معين'));
  assert.equal((await db.prepare("select rowid from name_search where plain like ?").bind(`%${plainAr('معين')}%`).all()).results.length, 1); assert.equal((await one("select rowid as id from name_search where name_search match ?", plainAr('يحيى'))).id, 1);
  await run("update person_name set plain = 'سفيان'"); assert.equal(await one("select rowid from name_search where name_search match 'يحي'"), null);
});
test('contents lines become people, and two people with one name are never joined', async () => {
  const { db, run } = await start(), add = (ed, k, t) => run('insert into heading (edition_id, origin_key, title, plain) values (?, ?, ?, ?)', ed, k, t, plainAr(t)), get = async () => (await db.prepare('select match, person_id as p from heading order by id').all()).results.map((x) => `${x.match}:${x.p}`);
  await add(1, 'a', 'أحمد بن حنبل'); await add(1, 'b', 'محمد بن أحمد'); await add(1, 'c', 'محمّد بن احمد'); await add(1, 'd', 'الطبقة الأولى'); await run("update heading set match = 'not_a_person' where origin_key = 'd'");
  await linkHeadings(db, 1); assert.deepEqual(await get(), ['linked:1', 'linked:2', 'look:null', 'not_a_person:null']);
  await add(2, 'a', 'احمد بن حنبل'); await add(2, 'b', 'رجل جديد'); await linkHeadings(db, 2); await linkHeadings(db, 2); assert.deepEqual((await get()).slice(4), ['look:1', 'linked:3']);
});
test('a job is taken once, best first', async () => { const { db, run } = await start(); for (const [a, p] of [['1', 5], ['2', 1]]) await run("insert into pull (tool, args, priority) values ('t', ?, ?)", a, p); assert.equal((await nextPull(db)).args, '2'); assert.equal((await nextPull(db)).args, '1'); assert.equal(await nextPull(db), null); });

test('only a person can publish, and only the text that the person read', async () => {
  const { run, one, no } = await start();
  await run("insert into person (id) values (1), (2)"); await run("insert into page (id, edition_id, vol, page, body) values (1, 1, 1, 1, 'قال يحيى بن معين كذا')"); await run('insert into quote (id) values (1), (2)'); await run('insert into quote_part values (1, 1, 1, 4, 16)'); assert.equal((await one('select ar from quote_text')).ar, 'يحيى بن معين');
  await no(run('insert into quote_part values (2, 1, 1, 0, 999)'), /past the end/); await no(run("update page set body = 'x'"), /has quotes/);
  await no(run("insert into report (quote_id, kind, state) values (1, 'saying', 'published')"), /draft/); await run("insert into report (id, quote_id, kind) values (1, 1, 'saying')");
  const v = async (t = 'report') => (await one(`select version as v from ${t} where id = 1`)).v, ok = async (d = 'published', who = 'human:moe', t = 'report', ver) => run('insert into review (target, target_id, version, decision, reviewer) values (?, 1, ?, ?, ?)', t, ver ?? (await v(t)), d, who), publish = (t = 'report') => run(`update ${t} set state = 'published' where id = 1`);
  await no(publish(), /no person approved/); await no(ok('published', 'agent:x'), /CHECK/); await no(ok('published', 'human:moe', 'report', 7), /read it again/); await ok();
  await run("update report set kind = 'date' where id = 1"); assert.equal(await v(), 2); await no(publish(), /no person approved/); // changed after the approval
  await no(run('update report set version = 1'), /only goes up/); await ok(); await run('insert into chain (id, report_id, complete) values (1, 1, 1)'); await no(publish(), /no person approved/); // so do its parts
  await ok(); await run("insert into chain_step (chain_id, pos, person_id) values (1, 0, 1)"); await no(publish(), /no person approved/); await ok(); await run('update quote_part set to_char = 12'); await no(publish(), /no person approved/);
  await ok(); await ok('rejected'); await no(publish(), /no person approved/); await ok(); await no(run("update report set kind = 'dream', state = 'published'"), /one step/); await publish(); assert.equal((await one('select state from report')).state, 'published');
  for (const s of ["update report set kind = 'dream'", 'update report set version = version + 1', 'update quote_part set to_char = 14', 'delete from quote_part', 'update chain_step set person_id = 2', 'delete from chain_step', 'insert into chain (report_id, complete) values (1, 0)', 'delete from chain', "update review set decision = 'checked'"]) await no(run(s), /published|never changed/);
  await run("update report set state = 'draft'"); await run("update report set kind = 'dream'"); await no(publish(), /no person approved/);
  await run("insert into claim (id, subject_id, kind, quote_id) values (1, 1, 'died', 1)"); await ok('published', 'human:moe', 'claim'); await run('update quote_part set to_char = 13'); await no(publish('claim'), /no person approved/); await ok('published', 'human:moe', 'claim'); await publish('claim'); await no(run('delete from quote_part'), /published/);
  await no(run("insert into claim (subject_id, kind) values (1, 'died')"), /CHECK/); await no(run("insert into claim (subject_id, kind, web_url) values (1, 'stay', 'x')"), /CHECK/);
  for (const [t, s] of [['family', "insert into family (id) values (1)"], ['wording', "insert into wording (id, target, target_id, role, lang, body) values (1, 'quote', 1, 'note', 'en', 'x')"]]) { await run(s); await no(publish(t), /no person approved/); await ok('published', 'human:moe', t); await publish(t); }
});
test('years and meetings are worked out', async () => {
  const { run, one, db } = await start(); await run("insert into person (id, slug, died_ah) values (1, 'a', 233), (2, 'b', 200)"); await run("insert into place (id, name_ar, name_en) values (1, 'بغداد', 'Baghdad')");
  await run("insert into claim (subject_id, kind, place_id, from_min, to_max, web_url) values (1, 'stay', 1, 200, 233, 'x')"); await run("insert into claim (subject_id, kind, place_id, from_min, to_max, calendar, web_url) values (2, 'stay', 1, 830, 840, 'CE', 'x')");
  assert.deepEqual(await one('select y1, y2 from stay where subject_id = 1'), { y1: 815, y2: 848 }); assert.deepEqual(await one('select p1, p2, y1, y2 from could_have_met'), { p1: 1, p2: 2, y1: 830, y2: 840 }); assert.deepEqual((await db.prepare('select * from century_count').all()).results, [{ century: 2, people: 1 }, { century: 3, people: 1 }]); assert.equal((await one('select people from city_year where y = 835')).people, 2); assert.equal((await one('select level from figure_card where id = 1')).level, 2);
  await run("insert into claim (subject_id, kind, object_id, web_url) values (2, 'taught', 1, 'x')"); assert.equal(await one('select 1 from could_have_met'), null);
});
test('a new text never takes the approval of a deleted one', async () => {
  const { run, one, no } = await start(); await run('insert into person (id) values (1)'); await run("insert into page (id, edition_id, vol, page, body) values (1, 1, 1, 1, 'x')"); await run('insert into quote (id) values (1)');
  const add = { report: "insert into report (quote_id, kind) values (1, 'saying')", family: 'insert into family (code) values (null)', claim: "insert into claim (subject_id, kind, web_url) values (1, 'died', 'x')", wording: "insert into wording (target, target_id, role, lang, body) values ('quote', 1, 'note', 'en', 'x')" };
  for (const [t, sql] of Object.entries(add)) {
    const last = async () => (await one(`select max(id) as id from ${t}`)).id; await run(sql); const old = await last(); await run("insert into review (target, target_id, version, decision, reviewer) values (?, ?, 1, 'published', 'human:moe')", t, old);
    await run(`delete from ${t} where id = ?`, old); await run(sql); assert.notEqual(await last(), old, t); await no(run(`update ${t} set state = 'published' where id = ?`, await last()), /no person approved/);
    await no(run(sql.replace(' (', ' (id, ').replace('values (', `values (${old}, `)), /old review/);
  }
});
