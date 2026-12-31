// Checks the site before it goes live. No packages needed. Any fault stops with exit code 1.
import fs from 'node:fs'; import path from 'node:path'; import vm from 'node:vm';
const R = 'public', bad = [], err = (...a) => bad.push(a.join(' ')), walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)])), files = walk(R);
// 1. every script parses
for (const f of files.filter((x) => x.endsWith('.js'))) try { new vm.Script(fs.readFileSync(f, 'utf8'), { filename: f }); } catch (e) { err(f, e.message); }
// 2. the data agrees with itself
const w = {}, ctx = vm.createContext({ window: w }); for (const f of ['crossings/data.js', 'crossings/bios.js', 'crossings/narrations.js', 'crossings/sayings.js', 'about/books.js']) vm.runInContext(fs.readFileSync(path.join(R, f), 'utf8'), ctx);
const { P, CITIES, FIELDS, TIES, SRC } = w.CX;
for (const p of Object.values(P)) { if (!FIELDS[p.field]) err(p.id, 'unknown field'); if (!w.BIOS[p.id]) err(p.id, 'no biography'); p.src.forEach((s) => SRC[s] || err(p.id, 'unknown source', s)); p.stays.forEach((s) => { if (!CITIES[s[0]]) err(p.id, 'unknown city', s[0]); if (s[1] > s[2]) err(p.id, 'years in the wrong order', s); if (s[1] < p.life[0] || s[2] > p.life[1]) err(p.id, 'stay outside the life', s); }); }
TIES.forEach((t) => { if (!P[t[0]] || !P[t[1]]) err('tie with an unknown person', t[0], t[1]); if (!SRC[t[4]]) err('tie without a source', t[0], t[1]); });
for (const [id, N] of Object.entries(w.NARR)) { const known = (x) => N.who[x] || N.books[x]; const chain = (n, c) => c.forEach((k) => { if (!N.books[k.b]) err(id, n, 'unknown book', k.b); (k.v || []).forEach((x) => known(x) || err(id, n, 'unknown narrator', x)); });
  N.qs.forEach((q) => q.r.forEach((r) => { known(r.w) || err(id, q.id, 'unknown narrator', r.w); chain(q.id, r.c); })); (N.said || []).forEach((s) => { known(s.s) || err(id, 'unknown speaker', s.s); chain('saying', s.c); }); (N.vers || []).forEach((v) => v.vs.forEach((x) => x.path.forEach((y) => known(y) || err(id, v.id, 'unknown narrator', y)))); }
// 3. every link and file on our own site exists (the Worker answers /live, Cloudflare answers /cdn-cgi); no draft or private link is left
const page = (u) => { const c = u.split('#')[0].split('?')[0]; return c === '/' ? 'index.html' : /\.\w+$/.test(c) ? c.slice(1) : c.slice(1) + '.html'; };
for (const f of files.filter((x) => /\.(html|js|css)$/.test(x))) { const s = fs.readFileSync(f, 'utf8'); if (/claude\.ai/.test(s)) err(f, 'has a claude.ai link'); if (s.includes('src="/about/books.js"') && !/src="\/about\/books\.js"><\/script>\s*<script src="\/live\/books\.js"/.test(s)) err(f, 'does not read the book list from the database'); if (/(Home|About|Plan|Crossings)\.html/.test(s)) err(f, 'has an old page name');
  for (const m of s.matchAll(/(?:href|src)\s*=\s*"(\/[^"]*)"|url\((\/[^)]*)\)/g)) { const u = m[1] || m[2]; if (!/^\/(live|cdn-cgi)\//.test(u) && !fs.existsSync(path.join(R, page(u)))) err(f, 'dead link', u); } }
// 4. every public page has the menus of the homepage: the same links, in the same order, with the same words. The admin page is a private work area with its own menu
const menus = (f) => { const s = fs.readFileSync(path.join(R, f), 'utf8'), nav = (re) => [...((s.match(re) || [])[1] || '').matchAll(/<a\b[^>]*>/g)].map(([a]) => ['href', 'data-t'].map((k) => (a.match(new RegExp(` ${k}="([^"]*)"`)) || [])[1]).join(' ')).join(', '); return [nav(/<nav class="h-nav">(.*?)<\/nav>/s), nav(/<footer class="site">.*?<nav>(.*?)<\/nav>/s)]; };
const words = (f) => { const s = fs.readFileSync(path.join(R, f), 'utf8'); return ['brand', 'brandSub', 'people', 'cities', 'told', 'about', 'plan'].map((k) => (s.match(new RegExp(`\\b${k}: (\\["[^"]*", "[^"]*"\\])`)) || [])[1]).join(' '); };
for (const f of files.filter((x) => x.endsWith('.html')).map((x) => path.relative(R, x)).filter((x) => x !== 'admin.html')) menus(f).forEach((m, i) => { if (!m || m !== menus('index.html')[i]) err(f, `the ${['top', 'bottom'][i]} menu is not the menu of the homepage:`, m || 'none'); });
for (const f of ['crossings/crossings.js', 'about/about.js', 'plan/plan.js', '404.js']) if (words(f) !== words('home/home.js')) err(f, 'the words of the menu are not those of the homepage:', words(f));
if (bad.length) { console.error(bad.join('\n') + `\n\n${bad.length} fault(s)`); process.exit(1); }
console.log(`OK: ${Object.keys(P).length} people, ${TIES.length} ties, ${w.BOOKS.length} books, ${files.length} files`);
