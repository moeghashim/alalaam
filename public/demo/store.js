/* Trial copy only: keeps everything in this browser tab. A reload starts again. Never merge this branch. */
(function () {
  let next = 100; const read = "We took reports from this book for the life of Yahya ibn Ma'in. The centuries are approximate.", guess = "From the AI assistant's own knowledge. Never compared with Shamela.";
  const books = window.BOOKS.map((b, i) => ({ id: i + 1, title_ar: b.ar, title_en: b.en, author_ar: b.by[1], author_en: b.by[0], author_died_ah: b.d, about_ar: b.on[1], about_en: b.on[0], status: b.read ? 'used' : 'planned', names_first: b.first ? 1 : 0, on_site: 1, checked: 0, details_from: b.read ? read : guess, rating: null, origin: 'shamela', origin_key: b.first ? '10906' : '', url: '', headings: 0, comments: [], centuries: Object.fromEntries(Array.from({ length: b.c[1] - b.c[0] + 1 }, (_, k) => [b.c[0] + k, null])) }));
  const ok = (x) => new Response(JSON.stringify(x)), no = (e) => new Response(JSON.stringify({ error: e }), { status: 400 });
  window.fetch = async (u, { method = 'GET', body } = {}) => {
    const [what, id, part] = u.replace('/admin/api/', '').split('/'), at = books.findIndex((b) => b.id === Number(id)), b = books[at];
    if (method === 'GET') return ok({ books });
    if (what === 'comments') { books.forEach((x) => { x.comments = x.comments.filter((c) => c.id !== Number(id)); }); return ok({ ok: true }); }
    if (part === 'comments') { const t = JSON.parse(body).body.trim(); if (!t) return no('Write a comment first'); b.comments.push({ id: next++, body: t, at: new Date().toISOString().slice(0, 23).replace('T', ' ') }); return ok({}); }
    if (part === 'contents') { const n = body.trim().split('\n').length - 1; b.headings += n; return ok({ lines: n, added: n, total: b.headings }); }
    if (method === 'DELETE') { books.splice(at, 1); return ok({ ok: true }); }
    const n = JSON.parse(body); if (!n.title_ar.trim()) return no('Write the Arabic title');
    if (method === 'POST') { n.id = next++; books.push(n); } else books[at] = { ...n, comments: b.comments, headings: b.headings }; return ok({ id: n.id });
  };
})();
