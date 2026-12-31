/* ALALAAM database. Cloudflare D1 (SQLite). One string = one statement. The Worker runs them at the first sign-in.
   Rule 1: the database records what a book SAYS. It does not record what is true.
   Rule 2: Arabic quotations are never typed or stored. They are cut from a saved page by position.
   Rule 3: agents write drafts. Only a review by a person can publish.
   To change the design later: add a new list at the end of MIGRATIONS. Never edit a list that already ran. */
import { SEED } from './seed.js';

const STATE = `state text not null default 'draft' check (state in ('draft','checked','published','rejected')), version int not null default 1`;
// `plain` is the search spelling. src/pipeline.js makes it (plainAr). The check refuses a text that did not go through it.
const PLAIN = `plain text not null check (plain = lower(plain) and plain not glob '*[ً-ٰٟـأإآٱىةؤئ]*')`;
const NOW = `(strftime('%Y-%m-%d %H:%M:%f','now'))`;

const tables = [
  // ===== 0. who did the work: one agent job, or one person's editing session. actor = 'agent:chain-parser' or 'human:moe'
  `create table run (id integer primary key, actor text not null, model text, prompt_version text, started_at text not null default ${NOW}) strict`,

  // ===== 1. library: people and books. slug = only people with a page on the site. first_heading = the contents line that made this record
  // merged_into: two records were the same man. Keep both, point one to the other
  `create table person (id integer primary key, slug text unique, kind text not null default 'known' check (kind in ('known','unidentified','unnamed')), field text, died_ah int, note text,
    merged_into int references person, first_heading int unique, run_id int references run) strict`,
  `create table person_name (id integer primary key, person_id int not null references person, lang text not null check (lang in ('ar','en')), name text not null,
    kind text not null default 'display' check (kind in ('display','full','kunya','laqab','nisba','variant')), ${PLAIN}) strict`,
  `create index person_name_plain on person_name (plain)`,
  `create index person_name_person on person_name (person_id)`,
  // finds a part of a name
  `create virtual table name_search using fts5 (plain, content='person_name', content_rowid='id', tokenize='trigram')`,
  `create trigger name_search_add after insert on person_name begin insert into name_search(rowid, plain) values (new.id, new.plain); end`,
  `create trigger name_search_del after delete on person_name begin insert into name_search(name_search, rowid, plain) values ('delete', old.id, old.plain); end`,
  `create trigger name_search_upd after update on person_name begin insert into name_search(name_search, rowid, plain) values ('delete', old.id, old.plain);
    insert into name_search(rowid, plain) values (new.id, new.plain); end`,
  // the number that another system gives this person: 'shamela_author', '381'
  `create table person_ref (person_id int not null references person, system text not null, key text not null, primary key (system, key)) strict`,

  // a book. No book belongs to one century: work_century holds any set of centuries. A row there = the book covers that century
  // rating: 1 weak, 2 good, 3 strong, empty = not rated. Ratings and comments are private
  // checked: a person compared the details with the book. details_from: where the title, author and years came from
  // names_first: take the names of this book before the others. on_site: the public pages show it
  `create table work (id integer primary key, title_ar text not null check (title_ar <> ''), title_en text not null default '',
    author_ar text not null default '', author_en text not null default '', author_id int references person, author_died_ah int check (author_died_ah between 1 and 1500),
    about_ar text not null default '', about_en text not null default '', status text not null default 'planned' check (status in ('planned','used')),
    names_first int not null default 0 check (names_first in (0,1)), on_site int not null default 0 check (on_site in (0,1)),
    checked int not null default 0 check (checked in (0,1)), details_from text not null default '', rating int check (rating between 1 and 3), changed_at text not null default ${NOW}) strict`,
  `create table work_century (work_id int not null references work on delete cascade, century int not null check (century between 1 and 15),
    rating int check (rating between 1 and 3), primary key (work_id, century)) strict, without rowid`,
  `create table work_comment (id integer primary key, work_id int not null references work on delete cascade, body text not null check (body <> ''), at text not null default ${NOW}) strict`,
  `create index work_comment_work on work_comment (work_id)`,
  // one copy of a book, and where to get it
  `create table edition (id integer primary key, work_id int not null references work on delete cascade, editor text, publisher text,
    origin text not null default 'shamela' check (origin in ('shamela','other')), origin_key text not null default '', url text not null default '', rights text not null default 'unknown') strict`,
  `create index edition_work on edition (work_id)`,
  // the text, exactly as found. The editor's notes stay apart from the old text
  `create table page (id integer primary key, edition_id int not null references edition, vol int not null, page int not null, body text not null, footnotes text,
    fetched_at text not null default ${NOW}, unique (edition_id, vol, page)) strict`,
  // one biography (tarjama) in one book
  `create table entry (id integer primary key, edition_id int not null references edition, person_id int not null references person,
    first_page int not null references page, last_page int not null references page, entry_no text) strict`,

  // ===== 1b. pulling from the MCP: a list of small jobs, so a stop loses nothing. The same call is never made twice
  // answer: the raw answer, kept. We can read it again without a new call
  `create table pull (id integer primary key, tool text not null, args text not null check (json_valid(args)),
    state text not null default 'todo' check (state in ('todo','doing','done','failed')), tries int not null default 0, error text, answer text check (json_valid(answer)),
    priority int not null default 5, made_at text not null default ${NOW}, done_at text, run_id int references run, unique (tool, args)) strict`,
  // one line from a contents list = one possible person. match 'look' = a person must decide
  `create table heading (id integer primary key, edition_id int not null references edition, origin_key text not null, title text not null, ${PLAIN}, vol int, page int,
    person_id int references person, match text not null default 'new' check (match in ('new','linked','look','not_a_person')), pull_id int references pull, unique (edition_id, origin_key)) strict`,
  `create index heading_plain on heading (plain)`,
  `create index heading_person on heading (person_id)`,

  // ===== 2. evidence: pieces cut from the text
  `create table quote (id integer primary key, run_id int references run) strict`,
  `create table quote_part (quote_id int not null references quote on delete cascade, seq int not null, page_id int not null references page,
    from_char int not null check (from_char >= 0), to_char int not null, primary key (quote_id, seq), check (to_char > from_char)) strict`,
  // family: tellings that go back to one saying or event. report: one telling in one book. The same words in three books = three rows
  `create table family (id integer primary key autoincrement, code text unique, root_person int references person, ${STATE}, run_id int references run) strict`,
  `create table report (id integer primary key autoincrement, quote_id int not null references quote, family_id int references family, version_no int, about_person int references person,
    kind text not null check (kind in ('event','saying','opinion','date','dream','poem')), ${STATE}, run_id int references run) strict`,
  `create index report_quote on report (quote_id)`,
  // complete 0: the book leaves names out. chain_step: position 0 = the first speaker; the last step is nearest to the book
  `create table chain (id integer primary key, report_id int not null references report on delete cascade, complete int not null check (complete in (0,1))) strict`,
  `create table chain_step (chain_id int not null references chain on delete cascade, pos int not null, person_id int references person, via_edition int references edition,
    as_written text, link_word text, match text not null default 'proposed' check (match in ('proposed','sure','disputed')), primary key (chain_id, pos),
    check ((person_id is not null) + (via_edition is not null) = 1)) strict`,
  `create index chain_step_person on chain_step (person_id)`,
  `create table family_part (id integer primary key, family_id int not null references family, seq int not null, label_en text, label_ar text) strict`,
  `create table report_part (report_id int not null references report on delete cascade, part_id int not null references family_part, primary key (report_id, part_id)) strict`,

  // ===== 3. claims: what the evidence says, in a form that a computer can compare. A date is a range. No evidence, no claim
  `create table place (id integer primary key, code text unique, parent_id int references place, name_ar text not null, name_en text not null, lat real, lon real) strict`,
  `create table question (id integer primary key, code text, about_person int not null references person, ask_en text not null, ask_ar text not null, unique (about_person, code)) strict`,
  `create table position (id integer primary key, question_id int not null references question, letter text not null, label_en text, label_ar text, unique (question_id, letter)) strict`,
  `create table claim (id integer primary key autoincrement, subject_id int not null references person,
    kind text not null check (kind in ('born','died','stay','taught','met','served','peer','rival','family','role','wrote','other')),
    object_id int references person, place_id int references place, from_min int, from_max int, to_min int, to_max int,
    calendar text not null default 'AH' check (calendar in ('AH','CE')), position_id int references position,
    report_id int references report, quote_id int references quote, web_url text, ${STATE}, run_id int references run,
    check ((report_id is not null) + (quote_id is not null) + (web_url is not null) >= 1),
    check (from_min <= from_max and to_min <= to_max and from_min <= to_max), check (kind <> 'stay' or place_id is not null)) strict`,
  `create index claim_subject on claim (subject_id, kind)`,
  `create index claim_place on claim (place_id, from_min, to_max)`,
  `create index claim_quote on claim (quote_id)`,
  // a scholar's verdict, always quoted. The site itself never gives one
  `create table judgement (id integer primary key, by_person int not null references person, quote_id int not null references quote,
    on_report int references report, on_position int references position, on_person int references person,
    check ((on_report is not null) + (on_position is not null) + (on_person is not null) = 1)) strict`,
  // which answer the timeline draws when sources disagree, and why
  `create table pick (question_id int primary key references question, position_id int not null references position, why text not null, run_id int not null references run) strict`,

  // ===== 4. words for the reader, and the reviews. review.version = the exact version that the person read
  `create table wording (id integer primary key autoincrement, target text not null check (target in ('quote','question','family','person','judgement')), target_id int not null,
    role text not null check (role in ('translation','note','biography','title')), lang text not null, body text not null, ${STATE}, run_id int references run) strict`,
  `create table review (id integer primary key, target text not null check (target in ('report','claim','family','wording')), target_id int not null, version int not null,
    decision text not null check (decision in ('checked','published','rejected')), reviewer text not null check (reviewer like 'human:%'), note text, at text not null default ${NOW}) strict`,
  `create index review_target on review (target, target_id, version)`,
];

// ===== guards: the approval rules. A change of the text gives it a new version, and an old approval does not count for a new version
// The tables with a review use autoincrement: a deleted number never comes back, so a new text cannot take an old approval
const REVIEWED = {
  report: ['quote_id', 'family_id', 'version_no', 'about_person', 'kind'], family: ['code', 'root_person'], wording: ['target', 'target_id', 'role', 'lang', 'body'],
  claim: ['subject_id', 'kind', 'object_id', 'place_id', 'from_min', 'from_max', 'to_min', 'to_max', 'calendar', 'position_id', 'report_id', 'quote_id', 'web_url'],
};
const guards = Object.entries(REVIEWED).flatMap(([t, cols]) => [
  `create trigger ${t}_new before insert on ${t} when new.state = 'published' or new.version <> 1 begin select raise(abort, 'a new ${t} starts as a draft'); end`,
  `create trigger ${t}_reused before insert on ${t} when exists (select 1 from review where target = '${t}' and target_id = new.id) begin select raise(abort, 'this number has an old review: let the database choose the number'); end`,
  `create trigger ${t}_locked before update of ${cols.join(', ')}, version on ${t} when old.state = 'published' or new.state = 'published' begin
    select raise(abort, 'do not change a published ${t}, and do not change and publish in one step: move it back to draft first'); end`,
  `create trigger ${t}_forward before update of version on ${t} when new.version <> old.version + 1 begin select raise(abort, 'the version only goes up'); end`,
  `create trigger ${t}_changed after update of ${cols.join(', ')} on ${t} begin update ${t} set version = old.version + 1 where id = new.id; end`,
  `create trigger ${t}_publish before update of state on ${t} when new.state = 'published' and old.state <> 'published'
    and coalesce((select decision from review where target = '${t}' and target_id = new.id and version = new.version order by id desc limit 1), '') <> 'published' begin
    select raise(abort, 'no person approved the latest version of this ${t}'); end`,
]);
guards.push(
  `create trigger review_current before insert on review when new.version is not (case new.target ${Object.keys(REVIEWED).map((t) => `when '${t}' then (select version from ${t} where id = new.target_id)`).join(' ')} end) begin
    select raise(abort, 'the text changed after it was read: read it again'); end`,
  `create trigger review_fixed before update on review begin select raise(abort, 'a review is never changed: add a new one'); end`,
  `create trigger page_locked before update of body on page when new.body is not old.body and exists (select 1 from quote_part where page_id = old.id) begin
    select raise(abort, 'this page has quotes: save a new edition, do not change the text'); end`,
  ...['insert', 'update'].map((op) => `create trigger quote_inside_${op} before ${op} on quote_part when new.to_char > (select length(body) from page where id = new.page_id) begin
    select raise(abort, 'the quote goes past the end of the page'); end`),
);
// the parts of a report count as its text: they are locked with it, and a change gives it a new version
const PARTS = {
  quote_part: (r) => [['report', `quote_id = ${r}.quote_id`], ['claim', `quote_id = ${r}.quote_id`]],
  chain: (r) => [['report', `id = ${r}.report_id`]],
  chain_step: (r) => [['report', `id = (select report_id from chain where id = ${r}.chain_id)`]],
};
for (const [t, owners] of Object.entries(PARTS)) for (const [op, rows] of [['insert', ['new']], ['update', ['old', 'new']], ['delete', ['old']]]) {
  const own = rows.flatMap(owners), names = [...new Set(own.map(([o]) => o))];
  guards.push(`create trigger ${t}_part_${op} before ${op} on ${t} begin
    select raise(abort, 'this belongs to a published text: move it back to draft first') where ${own.map(([o, w]) => `exists (select 1 from ${o} where state = 'published' and ${w})`).join(' or ')};
    ${names.map((o) => `update ${o} set version = version + 1 where ${own.filter((x) => x[0] === o).map((x) => x[1]).join(' or ')};`).join('\n    ')} end`);
}

// ===== worked out, never typed. A Hijri year touches two CE years: right to within 1 year
const ce = (y, last) => `case when calendar = 'CE' then ${y} else cast(${last ? `(${y} + 1)` : y} * 0.970224 + 621.5774 as int) end`;
const views = [
  // the words are always read from the page, so they cannot be wrong
  `create view quote_text as select q.quote_id, group_concat(substr(p.body, q.from_char + 1, q.to_char - q.from_char), ' … ' order by q.seq) as ar,
    min(p.vol) as vol, min(p.page) as page, min(p.edition_id) as edition_id from quote_part q join page p on p.id = q.page_id group by q.quote_id`,
  `create view stay as select id, subject_id, place_id, ${ce('from_min')} as y1, ${ce('to_max', true)} as y2, state from claim where kind = 'stay'`,
  // same city, same years, and no recorded link
  `create view could_have_met as select a.subject_id as p1, b.subject_id as p2, a.place_id, max(a.y1, b.y1) as y1, min(a.y2, b.y2) as y2
    from stay a join stay b on a.place_id = b.place_id and a.subject_id < b.subject_id
     and (min(a.y2, b.y2) > max(a.y1, b.y1) or (min(a.y2, b.y2) = max(a.y1, b.y1) and (a.y2 - a.y1 <= 1 or b.y2 - b.y1 <= 1)))
    where not exists (select 1 from claim t where t.object_id is not null and ((t.subject_id = a.subject_id and t.object_id = b.subject_id) or (t.subject_id = b.subject_id and t.object_id = a.subject_id)))`,
  // for the search. level: 1 named, 2 placed, 3 narrated
  `create view figure_card as select p.id, p.slug, p.field, p.died_ah,
    case when exists (select 1 from report r where r.about_person = p.id) then 3 when exists (select 1 from claim c where c.subject_id = p.id and c.kind = 'stay') then 2 else 1 end as level,
    (select max(name) from person_name where person_id = p.id and lang = 'ar') as name_ar, (select max(name) from person_name where person_id = p.id and lang = 'en') as name_en
    from person p where p.merged_into is null and (p.slug is not null or exists (select 1 from heading h where h.person_id = p.id))`,
  `create view century_count as select (died_ah + 99) / 100 as century, count(*) as people from figure_card where died_ah > 0 group by 1`,
  `create view city_year as with recursive y(n) as (select min(y1) from stay union all select n + 1 from y where n < (select max(y2) from stay))
    select s.place_id, y.n as y, count(distinct s.subject_id) as people from stay s join y on y.n between s.y1 and s.y2 group by 1, 2`,
];

export const MIGRATIONS = [[...tables, ...guards, ...views, ...SEED]];

/* Brings the database up to date. All statements of one list run together or not at all. */
export async function migrate(db) {
  await db.prepare('create table if not exists schema_version (version integer primary key) strict').run();
  const at = async () => (await db.prepare('select coalesce(max(version), 0) as v from schema_version').first()).v;
  for (let v = await at(); v < MIGRATIONS.length; v = await at()) {
    try { await db.batch([db.prepare('insert into schema_version (version) values (?)').bind(v + 1), ...MIGRATIONS[v].map((s) => db.prepare(s))]); }
    catch (e) { if ((await at()) === v) throw e; } // another request did the same work first
  }
}
