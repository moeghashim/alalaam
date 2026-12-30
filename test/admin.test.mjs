import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs';
import { d1 } from './d1.mjs'; import worker from '../src/worker.js'; import { migrate } from '../db/schema.js'; import { csv } from '../src/books.js';

const TEAM = 'https://team.example.com', AUD = 'aud-1', SITE = 'https://site.example';
const pair = await crypto.subtle.generateKey({ name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256', modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]) }, true, ['sign', 'verify']);
const jwk = { ...(await crypto.subtle.exportKey('jwk', pair.publicKey)), kid: 'k1' };
globalThis.fetch = async (u) => { assert.equal(String(u), `${TEAM}/cdn-cgi/access/certs`); return Response.json({ keys: [jwk] }); };
const b64 = (x) => Buffer.from(typeof x === 'string' ? x : JSON.stringify(x)).toString('base64url');
async function pass(claims = {}, head = {}) { const t = `${b64({ alg: 'RS256', kid: 'k1', ...head })}.${b64({ iss: TEAM, aud: [AUD], exp: Date.now() / 1000 + 600, email: 'admin@example.com', ...claims })}`; return `${t}.${Buffer.from(await crypto.subtle.sign('RSASSA-PKCS1-v1_5', pair.privateKey, new TextEncoder().encode(t))).toString('base64url')}`; }
const make = (over = {}) => ({ ACCESS_TEAM: TEAM, ACCESS_AUD: AUD, DB: d1(), ASSETS: { fetch: async (r) => new Response(`file ${new URL(r.url).pathname}`) }, ...over });
const good = await pass();
const call = async (env, method, path, body, { token = good, origin = SITE } = {}) => { const h = {}; if (token) h['Cf-Access-Jwt-Assertion'] = token; if (origin && method !== 'GET') h.Origin = origin; const r = await worker.fetch(new Request(SITE + path, { method, headers: h, body: body === undefined ? undefined : typeof body === 'string' ? body : JSON.stringify(body) }), env); const t = await r.text(); let j; try { j = JSON.parse(t); } catch { j = null; } return { status: r.status, text: t, json: j, headers: r.headers }; };
const book = { title_ar: 'كتاب', centuries: { 1: 3, 2: null, 9: 1, 15: 2 }, rating: 2, on_site: 1, status: 'planned' };

test('the admin area stays shut without a valid pass', async () => {
  const env = make(), t = good.split('.');
  const bad = { none: null, garbage: 'x', expired: await pass({ exp: 1 }), 'other app': await pass({ aud: ['x'] }), 'other team': await pass({ iss: 'https://evil.example' }), 'not yet': await pass({ nbf: Date.now() / 1000 + 900 }), machine: await pass({ email: undefined, common_name: 'bot' }), 'unknown key': await pass({}, { kid: 'k2' }), 'no signature': `${b64({ alg: 'none', kid: 'k1' })}.${t[1]}.`, 'changed text': `${t[0]}.${b64({ iss: TEAM, aud: [AUD], exp: 9e9, email: 'thief@example.com' })}.${t[2]}` };
  for (const [name, token] of Object.entries(bad)) for (const p of ['/admin', '/admin/admin.js', '/admin/api/books']) { const r = await call(env, 'GET', p, undefined, { token }); assert.equal(r.status, 403, `${name} ${p}`); assert.doesNotMatch(r.text, /file|title_ar/); }
  for (const over of [{ ACCESS_TEAM: undefined }, { ACCESS_AUD: undefined }, { ACCESS_AUD: ' , ' }]) assert.equal((await call(make(over), 'GET', '/admin/api/books')).status, 403);
});
test('a valid pass opens it, with safe headers', async () => {
  const r = await call(make(), 'GET', '/admin'); assert.equal(r.status, 200); assert.equal(r.text, 'file /admin'); assert.match(r.headers.get('Content-Security-Policy'), /default-src 'none'/); assert.match(r.headers.get('Cache-Control'), /no-store/);
  assert.equal((await call(make({ ACCESS_AUD: `other, ${AUD}` }), 'GET', '/admin/api/books')).status, 200);
});
test('another site cannot make a change', async () => { const env = make(); for (const origin of [null, 'https://evil.example']) assert.equal((await call(env, 'POST', '/admin/api/books', book, { origin })).status, 403); });
test('the database starts with the 12 books of the site files, none checked', async () => {
  const w = {}; new Function('window', fs.readFileSync('public/about/books.js', 'utf8'))(w); const env = make(), { books } = (await call(env, 'GET', '/admin/api/books')).json;
  assert.equal(books.length, w.BOOKS.length);
  books.forEach((b, i) => { const s = w.BOOKS[i]; assert.deepEqual([b.title_ar, b.title_en, b.author_en, b.author_ar, b.author_died_ah, b.about_en, b.about_ar, b.status === 'used', !!b.names_first], [s.ar, s.en, ...s.by, s.d, ...s.on, !!s.read, !!s.first]); assert.equal(b.checked, 0); assert.equal(b.rating, null); const c = Object.keys(b.centuries).map(Number); assert.deepEqual([c[0], c.at(-1), c.length], [s.c[0], s.c[1], s.c[1] - s.c[0] + 1]); });
});
test('a book: add, change, comment, delete', async () => {
  const env = make(), { json: { id }, status } = await call(env, 'POST', '/admin/api/books', { ...book, origin: 'shamela', origin_key: '736' }); assert.equal(status, 201); assert.equal(id, 13);
  const get = async () => (await call(env, 'GET', '/admin/api/books')).json.books.find((b) => b.id === id); let b = await get(); assert.deepEqual(b.centuries, book.centuries); assert.equal(b.origin_key, '736'); assert.equal(b.rating, 2);
  assert.equal((await call(env, 'PUT', `/admin/api/books/${id}`, { ...b, centuries: Object.fromEntries(Array.from({ length: 15 }, (_, i) => [i + 1, 3])), rating: null })).status, 200); b = await get(); assert.equal(Object.keys(b.centuries).length, 15); assert.equal(b.rating, null);
  const c = (await call(env, 'POST', `/admin/api/books/${id}/comments`, { body: ' جيد ' })).json; assert.equal(c.body, 'جيد'); assert.equal((await get()).comments.length, 1);
  assert.equal((await call(env, 'DELETE', `/admin/api/comments/${c.id}`)).status, 200); assert.equal((await call(env, 'DELETE', `/admin/api/comments/${c.id}`)).status, 404);
  assert.equal((await call(env, 'DELETE', `/admin/api/books/${id}`)).status, 200); assert.equal(await get(), undefined);
  for (const [m, p, x] of [['PUT', `/admin/api/books/${id}`, book], ['DELETE', `/admin/api/books/${id}`], ['POST', `/admin/api/books/${id}/comments`, { body: 'x' }], ['POST', `/admin/api/books/${id}/contents`, 'title_id,heading,volume,page\n1,a,1,1'], ['GET', '/admin/api/x'], ['PUT', '/admin/api/books/1/2/3', book], ['GET', '/admin/api/books/0']]) assert.equal((await call(env, m, p, x)).status, 404, `${m} ${p}`);
});
test('a wrong book is refused with a clear reason', async () => {
  const env = make(); for (const x of [{ title_ar: ' ' }, { centuries: { 16: 1 } }, { centuries: { 1: 4 } }, { rating: 5 }, { author_died_ah: 0 }, { author_died_ah: 1.5 }, { status: 'x' }, { url: 'javascript:alert(1)' }, { origin_key: 'abc' }, { origin: 'x' }, { title_en: 'x'.repeat(301) }]) { const r = await call(env, 'POST', '/admin/api/books', { ...book, ...x }); assert.equal(r.status, 400, JSON.stringify(x)); assert.ok(r.json.error); }
  assert.equal((await call(env, 'POST', '/admin/api/books', 'not json')).status, 400);
});
test('a contents list: saved once, and it protects the book from deletion', async () => {
  const env = make(), send = (t) => call(env, 'POST', '/admin/api/books/3/contents', t), file = '\uFEFFtitle_id,heading,volume,page\r\n1,"أحمد, ""الإمام""",1,5\r\n2,يحيى بن معين,11,71\r\n\r\n3,باب,,\r\n';
  assert.deepEqual((await send(file)).json, { lines: 3, added: 3, total: 3 }); assert.deepEqual((await send(`${file}4,جديد,1,9`)).json, { lines: 4, added: 1, total: 4 });
  const h = (await env.DB.prepare('select * from heading order by id').all()).results; assert.equal(h[0].title, 'أحمد, "الإمام"'); assert.equal(h[1].plain, 'يحيي بن معين'); assert.equal(h[2].vol, null);
  for (const t of ['', 'a,b\n1,2', 'title_id,heading,volume,page', 'title_id,heading,volume,page\n1,,1,1', 'title_id,heading,volume,page\n1,x,one,1', 'title_id,heading,volume,page\n1,"x,1,1']) assert.equal((await send(t)).status, 400, t);
  assert.equal((await call(env, 'DELETE', '/admin/api/books/3')).status, 400); assert.equal((await call(env, 'GET', '/admin/api/books')).json.books[2].headings, 4);
  const big = `title_id,heading,volume,page\n${Array.from({ length: 6500 }, (_, i) => `${i + 10},اسم ${i},1,${i}`).join('\n')}`; assert.equal((await send(big)).json.added, 6500);
  assert.deepEqual(csv('a,b'), [['a', 'b']]);
});
test('the public list has no rating, no comment and no hidden book, and never fails', async () => {
  const env = make(), read = async (e) => { const r = await call(e, 'GET', '/live/books.js', undefined, { token: null }); assert.equal(r.status, 200); const w = { BOOKS: 'site files' }; new Function('window', r.text)(w); return { text: r.text, books: w.BOOKS }; };
  assert.equal((await read(env)).books, 'site files'); assert.equal((await read(make({ DB: undefined }))).books, 'site files');
  await migrate(env.DB); await call(env, 'POST', '/admin/api/books', { ...book, title_ar: 'مخفي', on_site: 0 }); await call(env, 'POST', '/admin/api/books', { ...book, title_ar: 'ظاهر' }); await call(env, 'POST', '/admin/api/books/1/comments', { body: 'secret note' });
  const { text, books } = await read(env); assert.equal(books.length, 13); assert.deepEqual(books.at(-1).cs, [1, 2, 9, 15]); assert.doesNotMatch(text, /مخفي|secret note|rating|Never compared/);
});
