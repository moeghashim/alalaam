/* The Worker. It answers only /admin and /live. Every other address is a file from public/, and never comes here. */
import { migrate } from '../db/schema.js';
import { who } from './auth.js';
import * as books from './books.js';

const SAFE = { 'Content-Security-Policy': "default-src 'none'; script-src 'self'; style-src 'self'; font-src 'self'; img-src 'self' data:; connect-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'", 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'same-origin', 'X-Robots-Tag': 'noindex', 'Cache-Control': 'private, no-store' };
const reply = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...SAFE, 'Content-Type': 'application/json; charset=utf-8' } });
const WHY = { 'not-set-up': 'The login is not set up yet. Follow the steps in README.md.', 'no-pass': 'Cloudflare Access did not check this visit. Open /admin on the main address of the site.', 'bad-pass': 'Your pass is not valid. Sign in again.' };

export default {
  async fetch(request, env) {
    const url = new URL(request.url), path = url.pathname;
    if (path === '/live/books.js') return live(env);
    if (path !== '/admin' && !path.startsWith('/admin/')) return env.ASSETS.fetch(request);
    const me = await who(request, env), api = path.startsWith('/admin/api/');
    if (!me.email) return api ? reply({ error: WHY[me.why] }, 403) : new Response(`This area is locked.\n${WHY[me.why]}\n`, { status: 403, headers: { ...SAFE, 'Content-Type': 'text/plain; charset=utf-8' } });
    if (api) return answer(request, env, url);
    const file = await env.ASSETS.fetch(request), out = new Response(file.body, file); Object.entries(SAFE).forEach(([k, v]) => out.headers.set(k, v)); return out;
  },
};

/* The public list. If the database is missing or fails, the pages keep the list from public/about/books.js. */
async function live(env) {
  let js = '/* no database: the page uses the list in the site files */';
  if (env.DB) try { js = `window.BOOKS=${JSON.stringify(books.shown(await books.list(env.DB)))};`; } catch (e) { if (!/no such table/.test(e.message)) console.error('live books:', e.message); }
  return new Response(js, { headers: { 'Content-Type': 'text/javascript; charset=utf-8', 'Cache-Control': 'public, max-age=60', 'X-Content-Type-Options': 'nosniff', 'X-Robots-Tag': 'noindex' } });
}

async function answer(request, env, url) {
  const { method } = request, [what, idText, part, ...rest] = url.pathname.slice('/admin/api/'.length).split('/'), id = Number(idText), db = env.DB;
  if (!db) return reply({ error: 'The database is not connected yet.' }, 503);
  if (method !== 'GET' && request.headers.get('Origin') !== url.origin) return reply({ error: 'This request came from another site.' }, 403);
  if (rest.length || (idText !== undefined && !(Number.isInteger(id) && id > 0))) return reply({ error: 'Not found' }, 404);
  const text = async (max) => { const t = await request.text(); if (t.length > max) throw new books.Bad('The file is too large'); return t; };
  const body = async () => { try { const b = JSON.parse(await text(1e5)); if (b && typeof b === 'object') return b; } catch (e) { if (e instanceof books.Bad) throw e; } throw new books.Bad('The request is not valid JSON'); };
  const found = (x) => (x ? reply(x === true ? { ok: true } : x) : reply({ error: 'This item no longer exists. Reload the page.' }, 404));
  try {
    await migrate(db);
    const route = `${method} ${what}${idText ? '/id' : ''}${part ? `/${part}` : ''}`;
    if (route === 'GET books') return reply({ books: await books.list(db) });
    if (route === 'POST books') return reply({ id: await books.save(db, null, await body()) }, 201);
    if (route === 'PUT books/id') return found((await books.save(db, id, await body())) && { id });
    if (route === 'DELETE books/id') return found(await books.remove(db, id));
    if (route === 'POST books/id/comments') return found(await books.comment(db, id, await body()));
    if (route === 'POST books/id/contents') return found(await books.contents(db, id, await text(8e6)));
    if (route === 'DELETE comments/id') return found((await db.prepare('delete from work_comment where id = ? returning id').bind(id).all()).results.length > 0);
    return reply({ error: 'Not found' }, 404);
  } catch (e) {
    if (e instanceof books.Bad) return reply({ error: e.message }, 400);
    console.error('admin:', method, url.pathname, e.stack); return reply({ error: 'The server had a fault. Nothing was saved.' }, 500);
  }
}
