/* The admin area. It reads and writes /admin/api. The login is Cloudflare Access, before this page. */
(function () {
  const $ = (id) => document.getElementById(id), LEVEL = { '-': 'Not covered', 0: 'Covers it, not rated', 1: 'Weak', 2: 'Good', 3: 'Strong' }, RATE = { 0: 'Not rated', 1: 'Weak', 2: 'Good', 3: 'Strong' };
  let books = [], now = null, dirty = false; // now = the book in the form. Its id is null for a new book
  const el = (tag, props = {}, ...kids) => { const x = document.createElement(tag); for (const [k, v] of Object.entries(props)) { if (k.startsWith('on')) x.addEventListener(k.slice(2), v); else if (k in x && k !== 'list') x[k] = v; else x.setAttribute(k, v); } x.append(...kids.filter((k) => k !== null)); return x; };
  const level = (b, c) => (c in b.centuries ? b.centuries[c] ?? 0 : '-'), box = (v) => el('i', { className: `lv lv-${v}` });
  async function api(method, path, body, type = 'application/json') {
    let r; try { r = await fetch(`/admin/api/${path}`, { method, headers: body === undefined ? {} : { 'Content-Type': type }, body: body === undefined || typeof body === 'string' ? body : JSON.stringify(body) }); } catch (e) { throw new Error('No answer from the site. Check your connection, or reload the page to sign in again.'); }
    const j = await r.json().catch(() => null); if (!r.ok || !j) throw new Error(j?.error ?? 'Your sign-in ended. Reload the page.'); return j;
  }
  const copy = (b) => ({ ...b, centuries: { ...b.centuries } }), blank = () => ({ id: null, title_ar: '', title_en: '', author_ar: '', author_en: '', author_died_ah: null, about_ar: '', about_en: '', details_from: '', status: 'planned', names_first: 0, on_site: 0, checked: 0, rating: null, origin: 'shamela', origin_key: '', url: '', centuries: {}, comments: [], headings: 0 });

  async function load(id) { books = (await api('GET', 'books')).books; $('grid').hidden = $('add').hidden = false; const b = books.find((x) => x.id === id); show(b ? copy(b) : null); }
  function show(b) { now = b; dirty = false; $('grid').classList.toggle('open', !!b); drawList(); drawEdit(); }
  function open(b) { if (dirty) return say('Save or discard your changes first.', true); show(b); $('edit').querySelector('h2')?.focus(); if (matchMedia('(max-width:980px)').matches) scrollTo(0, 0); }
  function say(t, bad) { const s = $('say'); if (!s) return; s.textContent = t; s.className = bad ? 'a-say bad' : 'a-say'; }
  function touch() { dirty = true; $('save').disabled = $('undo').disabled = false; say('Not saved yet'); }

  function drawList() {
    const open_ = books.filter((b) => !b.checked).length; $('sum').textContent = `${books.length} ${books.length === 1 ? 'book' : 'books'}. ${open_ ? `${open_} not checked against the book.` : 'All are checked.'}`;
    $('list').replaceChildren(...books.map((b) => { const cs = el('span', { className: 'mini', 'aria-hidden': 'true' }), tags = el('span', { className: 'a-tags' }), tag = (t, c = '') => tags.append(el('span', { className: c }, t));
      for (let c = 1; c <= 15; c++) cs.append(box(level(b, c)));
      if (!b.checked) tag('Not checked', 'warn'); if (!b.on_site) tag('Not on the site', 'warn'); if (b.status === 'used') tag('Used'); tag(b.rating ? `Rated ${RATE[b.rating].toLowerCase()}` : 'Not rated'); if (b.comments.length) tag(b.comments.length === 1 ? '1 comment' : `${b.comments.length} comments`);
      return el('li', {}, el('button', { type: 'button', 'aria-current': String(now?.id === b.id), onclick: () => (now?.id === b.id ? null : open(copy(b))) }, el('b', { lang: 'ar', dir: 'rtl' }, b.title_ar), el('small', {}, [b.title_en, b.author_en].filter(Boolean).join(', ')), cs, tags)); }));
  }

  function field(label, key, o = {}) { const { wide, tag = 'input', ...rest } = o, id = `f-${key}`; return el('div', { className: wide ? 'f wide' : 'f' }, el('label', { htmlFor: id }, label), el(tag, { id, value: now[key] ?? '', ...rest, oninput: (e) => { const v = e.target.value; now[key] = o.type === 'number' ? (v === '' ? null : Number(v)) : v; touch(); } })); }
  function choice(name, map, value, pick, boxes) { return el('div', { className: 'pickers', role: 'radiogroup', 'aria-label': name }, ...Object.entries(map).sort(([a], [b]) => (a === '-') - (b === '-')).map(([v, t]) => el('label', {}, el('input', { type: 'radio', name, value: v, checked: String(value) === v, onchange: () => pick(v) }), boxes ? box(v) : null, t))); }
  const tick = (key, text, hint) => el('label', { className: 'tick' }, el('input', { type: 'checkbox', checked: !!now[key], onchange: (e) => { now[key] = e.target.checked ? 1 : 0; touch(); } }), el('span', {}, text, el('small', {}, hint)));
  const part = (title, ...kids) => el('section', { className: 'a-part' }, el('h3', {}, title), ...kids), hint = (t) => el('p', { className: 'a-hint' }, t);

  let brush = '0';
  function centuries() {
    const cells = el('div', { className: 'cells' }), set = (c) => { if (brush === '-') delete now.centuries[c]; else now.centuries[c] = Number(brush) || null; };
    const draw = () => [...cells.children].forEach((x, i) => { const v = level(now, i + 1); x.lastChild.className = `lv lv-${v}`; x.setAttribute('aria-label', `Century ${i + 1}: ${LEVEL[v]}`); });
    for (let c = 1; c <= 15; c++) cells.append(el('button', { type: 'button', onclick: () => { set(c); draw(); touch(); } }, String(c), box('-'))); draw();
    return el('fieldset', {}, el('legend', {}, 'Centuries'), hint('First choose how strong the book is. Then press each Hijri century that this is true for. A book can cover any centuries.'), choice('Strength', LEVEL, brush, (v) => { brush = v; }, true), cells,
      el('div', { className: 'row' }, el('button', { type: 'button', className: 'b-text', onclick: () => { for (let c = 1; c <= 15; c++) set(c); draw(); touch(); } }, 'Use this for all 15 centuries')));
  }

  function drawEdit() {
    const box_ = $('edit'), b = now; if (!b) return box_.replaceChildren(el('h2', {}, 'Choose a book'), hint('Press a book in the list to rate it, comment on it or change it.'));
    const ar = { lang: 'ar', dir: 'rtl' };
    box_.replaceChildren(el('button', { type: 'button', className: 'b-text back', onclick: () => open(null) }, 'Back to the list'), el('h2', { tabIndex: -1, ...(b.id ? ar : {}) }, b.id ? b.title_ar : 'New book'),
      centuries(),
      el('fieldset', {}, el('legend', {}, 'Rating of the whole book'), choice('Rating', RATE, b.rating ?? 0, (v) => { b.rating = Number(v) || null; touch(); }), hint('Only you see the ratings and the comments. The public pages show which centuries a book covers, not how strong it is.')),
      el('fieldset', {}, el('legend', {}, 'Details'), b.details_from ? hint(b.details_from) : null, el('div', { className: 'f2' },
        field('Arabic title', 'title_ar', { ...ar, wide: true, maxLength: 300 }), field('English title', 'title_en', { wide: true, maxLength: 300 }), field('Author in Arabic', 'author_ar', { ...ar, maxLength: 200 }), field('Author in English', 'author_en', { maxLength: 200 }),
        field('Who is in it, in Arabic', 'about_ar', { ...ar, maxLength: 500 }), field('Who is in it, in English', 'about_en', { maxLength: 500 }), field('Author died, year AH', 'author_died_ah', { type: 'number', min: 1, max: 1500 })),
        tick('checked', 'I checked these details', 'You compared the title, the author, the year and the centuries with the book.')),
      el('fieldset', {}, el('legend', {}, 'On the site'), tick('on_site', 'Show this book on the public pages', 'It appears on the About page and the plan page. The homepage does not change.'), tick('names_first', 'Take the names of this book first', 'The plan page puts it at the top.'),
        choice('State', { planned: 'We plan to use it', used: 'We already used it' }, b.status, (v) => { b.status = v; touch(); })),
      el('fieldset', {}, el('legend', {}, 'Where to get it'), hint('This tells us where the text is. The site can\'t fetch from Shamela by itself yet, because Shamela is not connected to it.'), choice('Source', { shamela: 'Shamela', other: 'Another place' }, b.origin, (v) => { b.origin = v; touch(); }),
        el('div', { className: 'f2' }, field('Book number in Shamela, or its name there', 'origin_key', { maxLength: 200 }), field('Link', 'url', { type: 'url', maxLength: 1000, placeholder: 'https://' }))),
      el('div', { className: 'a-save' }, el('button', { type: 'button', className: 'b-main', id: 'save', disabled: true, onclick: save }, b.id ? 'Save' : 'Add this book'), el('button', { type: 'button', className: 'b-text', id: 'undo', disabled: true, onclick: () => show(b.id ? copy(books.find((x) => x.id === b.id)) : null) }, 'Discard changes'), el('span', { className: 'a-say', id: 'say', role: 'status' })),
      ...(b.id ? [comments(), contents(), removal()] : []));
  }
  async function save() {
    const b = now, btn = $('save'), form = $('edit'); btn.disabled = true; form.inert = true; say('Saving…'); // no edits while it saves: the answer replaces the form
    try { const { id } = await api(b.id ? 'PUT' : 'POST', b.id ? `books/${b.id}` : 'books', b); await load(id); say('Saved'); } catch (e) { btn.disabled = false; say(e.message, true); } finally { form.inert = false; }
  }
  /* these three act at once. They keep the unsaved changes of the form */
  async function act(out, work, done) { out.className = 'a-say'; out.textContent = 'Working…'; try { const r = await work(), fresh = (await api('GET', 'books')).books; books = fresh; const f = books.find((x) => x.id === now.id); if (f) { now.comments = f.comments; now.headings = f.headings; } drawList(); done(r); } catch (e) { out.className = 'a-say bad'; out.textContent = e.message; } }
  function comments() {
    const out = el('span', { className: 'a-say', role: 'status' }), t = el('textarea', { id: 'f-new', maxLength: 4000, dir: 'auto' }), again = () => { const n = comments(); p.replaceWith(n); return n; };
    const p = part('Comments', now.comments.length ? null : hint('No comments yet.'), el('ul', { className: 'a-com' }, ...now.comments.map((c) => el('li', {}, el('p', { dir: 'auto' }, c.body), el('div', {}, new Date(`${c.at.replace(' ', 'T')}Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }), el('button', { type: 'button', className: 'b-text', 'aria-label': 'Delete this comment', onclick: (e) => sure(e.target, 'Delete it?', () => act(out, () => api('DELETE', `comments/${c.id}`), again)) }, 'Delete'))))),
      el('div', { className: 'f' }, el('label', { htmlFor: 'f-new' }, 'New comment'), t), el('div', { className: 'row' }, el('button', { type: 'button', className: 'b-line', onclick: () => act(out, () => api('POST', `books/${now.id}/comments`, { body: t.value }), () => again().querySelector('textarea').focus()) }, 'Add comment'), out)); return p;
  }
  function contents() {
    const out = el('span', { className: 'a-say', role: 'status' }), n = el('p', { className: 'a-hint' }), count = () => { n.textContent = now.headings ? `${now.headings.toLocaleString('en')} lines are saved.` : 'Nothing is saved yet.'; }, f = el('input', { type: 'file', id: 'f-csv', accept: '.csv,text/csv' }); count();
    f.addEventListener('change', () => { const file = f.files[0]; if (!file) return; act(out, async () => { if (file.size > 8e6) throw new Error('The file is too large. The limit is 8 MB.'); return api('POST', `books/${now.id}/contents`, await file.text(), 'text/csv'); }, (r) => { count(); out.textContent = `Added ${r.added.toLocaleString('en')} of ${r.lines.toLocaleString('en')} lines.${r.added < r.lines ? ' The others were here already.' : ''}`; }).finally(() => { f.value = ''; }); });
    return part('Contents list', hint('This is how you bring in the names today. Export the contents list of the book from Shamela as a CSV file, with the columns title_id, heading, volume and page. Then load it here.'), n, el('div', { className: 'f' }, el('label', { htmlFor: 'f-csv' }, 'CSV file'), f), el('div', { className: 'row' }, out));
  }
  const removal = () => { const out = el('span', { className: 'a-say', role: 'status' }); return part('Delete this book', hint('This also deletes its ratings and comments. To hide a book, take it off the site instead.'), el('div', { className: 'row' }, el('button', { type: 'button', className: 'b-line', onclick: (e) => sure(e.target, 'Delete it for good?', async () => { try { await api('DELETE', `books/${now.id}`); dirty = false; await load(null); } catch (x) { out.className = 'a-say bad'; out.textContent = x.message; } }) }, 'Delete the book'), out)); };
  /* the second press does it. The question goes away after 5 seconds */
  function sure(btn, question, go) { const back = () => { btn.textContent = btn.dataset.was; delete btn.dataset.sure; }; if (btn.dataset.sure) { clearTimeout(Number(btn.dataset.sure)); back(); return go(); } btn.dataset.was = btn.textContent; btn.textContent = question; btn.dataset.sure = setTimeout(back, 5000); }

  $('add').onclick = () => { open(blank()); };
  addEventListener('beforeunload', (e) => { if (dirty) e.preventDefault(); });
  load(null).catch((e) => { $('sum').textContent = e.message; });
})();
