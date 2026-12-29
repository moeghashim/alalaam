-- ALALAAM database. PostgreSQL.
-- Rule 1: the database records what a book SAYS. It does not record what is true.
-- Rule 2: Arabic quotations are never typed or stored. They are cut from a saved page by position.
-- Rule 3: agents write drafts. Only a review can publish.
create extension if not exists pg_trgm;
-- one spelling for search and matching: no vowel marks, one alef, one ya, one ha
create function plain_ar(t text) returns text language sql immutable parallel safe as $$
  select btrim(regexp_replace(translate(regexp_replace(coalesce(t,''), '[\u064B-\u065F\u0670\u0640]', '', 'g'), 'أإآٱىةؤئ', 'اااايهوي'), '[^\u0621-\u064Aa-zA-Z0-9]+', ' ', 'g')) $$;
create type review_state as enum ('draft','checked','published','rejected');

-- ========== 0. WHO DID THE WORK ==========
create table run (                     -- one agent job, or one person's editing session
  id bigint generated always as identity primary key,
  actor text not null,                 -- 'agent:chain-parser' or 'human:moe'
  model text, prompt_version text, started_at timestamptz not null default now());

-- ========== 1. LIBRARY: the text, exactly as found ==========
create table person (                  -- also authors and narrators, known or not
  id bigint generated always as identity primary key,
  slug text unique,                    -- only people with a page on the site
  kind text not null default 'known' check (kind in ('known','unidentified','unnamed')),
  field text,                          -- main field. All of them are claims of kind 'role'
  died_ah int,                         -- quick value for sorting. The evidence is a claim of kind 'died'
  note text,
  merged_into bigint references person, -- two records were the same man: keep both, point one to the other
  run_id bigint references run);
create table person_name (
  id bigint generated always as identity primary key,
  person_id bigint not null references person, lang text not null check (lang in ('ar','en')),
  name text not null, kind text not null default 'display' check (kind in ('display','full','kunya','laqab','nisba','variant')),
  plain text generated always as (lower(plain_ar(name))) stored);
create index on person_name using gin (plain gin_trgm_ops);
create index on person_name (plain);
create table person_ref (             -- the number that another system gives this person
  person_id bigint not null references person, system text not null, key text not null, primary key (system, key));  -- 'shamela_author', '381'

create table work (id bigint generated always as identity primary key, code text unique not null,
  title_ar text not null, title_en text, author_id bigint references person,
  author_died_ah int);                 -- to put sources in order: who could copy whom
create table edition (id bigint generated always as identity primary key, work_id bigint not null references work,
  editor text, publisher text, origin text not null, origin_key text, -- 'shamela', '736'
  rights text not null default 'unknown',
  read_order int,                      -- which book to pull first. Empty = not in the plan
  covers_from_ah int, covers_to_ah int, covers_what text); -- 'physicians', 'Andalus', 'all'

create table page (id bigint generated always as identity primary key, edition_id bigint not null references edition,
  vol int not null, page int not null, body text not null, footnotes text, -- editor's notes stay apart from the old text
  checksum text generated always as (md5(body)) stored,
  fetched_at timestamptz not null default now(), unique (edition_id, vol, page));
create table entry (id bigint generated always as identity primary key, -- one biography (tarjama) in one book
  edition_id bigint not null references edition, person_id bigint not null references person,
  first_page bigint not null references page, last_page bigint not null references page, entry_no text);

-- ========== 1b. PULLING FROM THE MCP: a list of small jobs, so a stop loses nothing ==========
create table pull (
  id bigint generated always as identity primary key, tool text not null, args jsonb not null, -- 'shamela_get_book_section', {"book_id":10906}
  state text not null default 'todo' check (state in ('todo','doing','done','failed')), tries int not null default 0, error text,
  answer jsonb,                        -- the raw answer, kept: we can read it again without a new call
  priority int not null default 5, made_at timestamptz not null default now(), done_at timestamptz, run_id bigint references run,
  unique (tool, args));                -- the same call is never made twice
create table heading (                 -- one line from a book's table of contents = one possible person
  id bigint generated always as identity primary key, edition_id bigint not null references edition, origin_key text not null,
  title text not null, plain text generated always as (lower(plain_ar(title))) stored, vol int, page int,
  person_id bigint references person,
  match text not null default 'new' check (match in ('new','linked','look','not_a_person')),  -- 'look' = more than one possible person
  pull_id bigint references pull, unique (edition_id, origin_key));
create index on heading (plain); create index on heading (match);
create function next_pull() returns setof pull language sql as $$   -- two workers can never take the same job
  update pull set state = 'doing', tries = tries + 1 where id = (select id from pull where state = 'todo' or (state = 'failed' and tries < 4)
    order by priority, id for update skip locked limit 1) returning * $$;
create function link_heading(h bigint) returns text language plpgsql as $$ -- an exact and only match is linked. Anything else waits for a person
declare n int; p bigint; x heading; begin
  select * into x from heading where id = h; select count(distinct person_id), min(person_id) into n, p from person_name where plain = x.plain;
  if n = 0 then insert into person(kind) values ('known') returning id into p; insert into person_name(person_id, lang, name, kind) values (p, 'ar', x.title, 'full');
    update heading set person_id = p, match = 'linked' where id = h; return 'new person';
  elsif n = 1 and not exists (select 1 from heading where person_id = p and edition_id = x.edition_id) then update heading set person_id = p, match = 'look' where id = h; return 'one guess';
  else update heading set match = 'look' where id = h; return 'not sure'; end if; end $$;

-- ========== 2. EVIDENCE: pieces cut from the text ==========
create table quote (id bigint generated always as identity primary key, run_id bigint references run);
create table quote_part (quote_id bigint not null references quote on delete cascade, seq int not null,
  page_id bigint not null references page, from_char int not null check (from_char >= 0), to_char int not null,
  primary key (quote_id, seq), check (to_char > from_char));
-- the words are always read from the page, so they cannot be wrong
create view quote_text as select q.quote_id,
  string_agg(substr(p.body, q.from_char + 1, q.to_char - q.from_char), ' … ' order by q.seq) as ar,
  min(p.vol) as vol, min(p.page) as page, min(p.edition_id) as edition_id
  from quote_part q join page p on p.id = q.page_id group by q.quote_id;

create table family (                  -- "one report": tellings that go back to one saying or event
  id bigint generated always as identity primary key, code text unique, root_person bigint references person,
  state review_state not null default 'draft', changed_at timestamptz not null default clock_timestamp(), run_id bigint references run);
create table report (                  -- one telling in one book. The same words in three books = three rows
  id bigint generated always as identity primary key, quote_id bigint not null references quote,
  family_id bigint references family, version_no int,
  about_person bigint references person, kind text not null check (kind in ('event','saying','opinion','date','dream','poem')),
  state review_state not null default 'draft', changed_at timestamptz not null default clock_timestamp(), run_id bigint references run);
create table chain (                   -- one report can come with more than one chain
  id bigint generated always as identity primary key, report_id bigint not null references report on delete cascade,
  complete boolean not null);          -- false: the book leaves names out
create table chain_step (              -- position 0 = the first speaker; the last step is nearest to the book
  chain_id bigint not null references chain on delete cascade, pos int not null,
  person_id bigint references person,  -- who we think it is
  via_edition bigint references edition, -- "I found it in al-Khatib": a book as a step
  as_written text,                     -- the name as the book writes it
  link_word text,                      -- haddathana, akhbarana, sami'tu, 'an, qala
  match text not null default 'proposed' check (match in ('proposed','sure','disputed')),
  primary key (chain_id, pos), check (num_nonnulls(person_id, via_edition) = 1));
create index on chain_step (person_id);
create table family_part (id bigint generated always as identity primary key, family_id bigint not null references family,
  seq int not null, label_en text, label_ar text);
create table report_part (report_id bigint references report on delete cascade, part_id bigint references family_part, primary key (report_id, part_id));

-- ========== 3. CLAIMS: what the evidence says, in a form that a computer can compare ==========
create table place (id bigint generated always as identity primary key, code text unique, parent_id bigint references place,
  name_ar text not null, name_en text not null, lat numeric, lon numeric);
create table question (id bigint generated always as identity primary key, code text, about_person bigint not null references person,
  ask_en text not null, ask_ar text not null, unique (about_person, code));
create table position (id bigint generated always as identity primary key, question_id bigint not null references question,
  letter text not null, label_en text, label_ar text, unique (question_id, letter));
create table claim (id bigint generated always as identity primary key,
  subject_id bigint not null references person,
  kind text not null check (kind in ('born','died','stay','taught','met','served','peer','rival','family','role','wrote','other')),
  object_id bigint references person, place_id bigint references place,
  from_min int, from_max int, to_min int, to_max int,   -- a date is a range: earliest and latest year possible
  calendar text not null default 'AH' check (calendar in ('AH','CE')), -- keep the book's calendar; convert when shown
  position_id bigint references position,
  report_id bigint references report, quote_id bigint references quote, web_url text, -- the evidence
  state review_state not null default 'draft', changed_at timestamptz not null default clock_timestamp(), run_id bigint references run,
  check (num_nonnulls(report_id, quote_id, web_url) >= 1),       -- no evidence, no claim
  check (from_min <= from_max and to_min <= to_max and from_min <= to_max),
  check (kind <> 'stay' or place_id is not null));
create index on claim (subject_id, kind); create index on claim (place_id, from_min, to_max);
create table judgement (               -- a scholar's verdict, always quoted. The site itself never gives one
  id bigint generated always as identity primary key, by_person bigint not null references person, quote_id bigint not null references quote,
  on_report bigint references report, on_position bigint references position, on_person bigint references person,
  check (num_nonnulls(on_report, on_position, on_person) = 1));
create table pick (                    -- which answer the timeline draws when sources disagree, and why
  question_id bigint primary key references question, position_id bigint not null references position, why text not null, run_id bigint not null references run);

-- ========== 4. WORDS FOR THE READER ==========
create table wording (id bigint generated always as identity primary key, -- our own writing: translations, notes, biographies
  target text not null check (target in ('quote','question','family','person','judgement')), target_id bigint not null,
  role text not null check (role in ('translation','note','biography','title')), lang text not null, body text not null,
  state review_state not null default 'draft', changed_at timestamptz not null default clock_timestamp(), run_id bigint references run);
create table review (id bigint generated always as identity primary key, target text not null, target_id bigint not null,
  decision review_state not null, reviewer text not null check (reviewer like 'human:%'), note text, at timestamptz not null default clock_timestamp());

-- ========== GUARDS ==========
create function page_locked() returns trigger language plpgsql as $$ begin
  if new.body is distinct from old.body and exists (select 1 from quote_part where page_id = old.id) then
    raise exception 'page % has quotes: save a new edition, do not change the text', old.id; end if; return new; end $$;
create trigger page_locked before update on page for each row execute function page_locked();
create function quote_inside() returns trigger language plpgsql as $$ begin
  if new.to_char > (select length(body) from page where id = new.page_id) then raise exception 'quote goes past the end of the page'; end if; return new; end $$;
create trigger quote_inside before insert or update on quote_part for each row execute function quote_inside();
create function need_review() returns trigger language plpgsql as $$ begin
  if tg_op = 'UPDATE' and old.state = 'published' and new.state = 'published' then
    raise exception '% % is published: move it back to draft before you change it', tg_table_name, old.id; end if;
  if new.state = 'published' then
    if tg_op = 'UPDATE' then
      if (to_jsonb(new) - 'state' - 'changed_at') is distinct from (to_jsonb(old) - 'state' - 'changed_at') then
        raise exception '% %: do not change the text and publish it in one step', tg_table_name, new.id; end if;
      new.changed_at := old.changed_at; end if;
    if not exists (select 1 from review r where r.target = tg_table_name and r.target_id = new.id and r.decision = 'published' and r.at > new.changed_at)
    then raise exception '% % has no human review of its latest text', tg_table_name, new.id; end if;
  else new.changed_at := clock_timestamp(); end if;
  return new; end $$;
create function parts_locked() returns trigger language plpgsql as $$ declare bad boolean; begin
  if tg_table_name = 'quote_part' then
    select exists (select 1 from report r where r.state = 'published' and r.quote_id = any (array[case when tg_op <> 'INSERT' then old.quote_id end, case when tg_op <> 'DELETE' then new.quote_id end])) into bad;
  else
    select exists (select 1 from report r join chain c on c.report_id = r.id where r.state = 'published' and c.id = any (array[case when tg_op <> 'INSERT' then old.chain_id end, case when tg_op <> 'DELETE' then new.chain_id end])) into bad; end if;
  if bad then raise exception 'this belongs to a published report: move the report back to draft first'; end if;
  if tg_op = 'DELETE' then return old; end if; return new; end $$;
create trigger parts_locked before insert or update or delete on quote_part for each row execute function parts_locked();
create trigger parts_locked before insert or update or delete on chain_step for each row execute function parts_locked();
create trigger need_review before insert or update on report for each row execute function need_review();
create trigger need_review before insert or update on claim for each row execute function need_review();
create trigger need_review before insert or update on family for each row execute function need_review();
create trigger need_review before insert or update on wording for each row execute function need_review();

-- ========== WORKED OUT, never typed ==========
create function ce(y int, cal text, last boolean) returns int language sql immutable as $$ -- a Hijri year touches two CE years; right to within 1 year
  select case when cal = 'CE' then y when last then floor((y + 1) * 0.970224 + 621.5774)::int else floor(y * 0.970224 + 621.5774)::int end $$;
create view stay as select id, subject_id, place_id, ce(from_min, calendar, false) y1, ce(to_max, calendar, true) y2, state from claim where kind = 'stay';
create view could_have_met as          -- same city, same years, and no recorded link
  select a.subject_id p1, b.subject_id p2, a.place_id, greatest(a.y1, b.y1) y1, least(a.y2, b.y2) y2
  from stay a join stay b on a.place_id = b.place_id and a.subject_id < b.subject_id
   and (least(a.y2, b.y2) > greatest(a.y1, b.y1) or (least(a.y2, b.y2) = greatest(a.y1, b.y1) and (a.y2 - a.y1 <= 1 or b.y2 - b.y1 <= 1)))
  where not exists (select 1 from claim t where t.object_id is not null and ((t.subject_id = a.subject_id and t.object_id = b.subject_id) or (t.subject_id = b.subject_id and t.object_id = a.subject_id)));

create view person_level as            -- the three numbers on the homepage
  select p.id, case when exists (select 1 from report r where r.about_person = p.id) then 3 when exists (select 1 from stay s where s.subject_id = p.id) then 2 else 1 end as level
  from person p where p.merged_into is null and (p.slug is not null or exists (select 1 from heading h where h.person_id = p.id));
create materialized view figure_card as -- what the homepage search reads. Refresh after each approved batch
  select p.id, p.slug, p.field, l.level, p.died_ah, max(n.name) filter (where n.lang = 'ar') name_ar, max(n.name) filter (where n.lang = 'en') name_en, string_agg(distinct n.plain, ' | ') find
  from person p join person_level l on l.id = p.id join person_name n on n.person_id = p.id group by p.id, p.slug, p.field, l.level, p.died_ah;
create unique index on figure_card (id); create index on figure_card using gin (find gin_trgm_ops);
create view century_count as           -- the row of 15 centuries on the homepage
  select ceil(died_ah / 100.0)::int as century, count(*)::int people from figure_card where died_ah > 0 group by 1;
create view city_year as               -- the bars on the homepage
  select s.place_id, y, count(distinct s.subject_id)::int people from stay s, generate_series(s.y1, s.y2) y group by 1, 2;

-- ========== RIGHTS: agents cannot approve their own work ==========
create role agent nologin;
grant select on all tables in schema public to agent;
grant insert on run, person, person_name, person_ref, pull, heading, work, edition, page, entry, quote, quote_part, family, report, chain, chain_step, family_part, report_part, place, question, position, claim, judgement, wording to agent;
grant update on pull, heading to agent;
grant update, delete on quote_part, family, report, chain, chain_step, claim, wording to agent;
-- no rights on review or pick, on purpose
