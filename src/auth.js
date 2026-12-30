/* The login. Cloudflare Access asks for the email and the code, before a request reaches this Worker. It then adds a signed pass.
   This file checks the pass again, so the admin area stays shut if Access is missing or set up wrong. There is no password here to steal.
   ACCESS_TEAM: https://<team>.cloudflareaccess.com   ACCESS_AUD: the application's audience tag (more than one: put commas between them) */
let keys = { team: '', at: 0, list: [] };
const bytes = (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));
const json = (s) => JSON.parse(new TextDecoder().decode(bytes(s)));

async function key(team, kid) {
  const find = () => keys.team === team && keys.list.find((k) => k.kid === kid), age = Date.now() - keys.at;
  if ((!find() && (keys.team !== team || age > 60e3)) || age > 3600e3) { // a new key can appear at any time, but ask at most once a minute
    const r = await fetch(`${team}/cdn-cgi/access/certs`); if (!r.ok) throw new Error(`Access keys: HTTP ${r.status}`);
    keys = { team, at: Date.now(), list: (await r.json()).keys };
  }
  return find();
}

/* Gives { email } for a valid pass, or { why }. */
export async function who(request, env) {
  if (!env.ACCESS_TEAM || !env.ACCESS_AUD) return { why: 'not-set-up' };
  const pass = request.headers.get('Cf-Access-Jwt-Assertion'); if (!pass) return { why: 'no-pass' };
  try {
    const [h, p, s] = pass.split('.'), head = json(h), team = env.ACCESS_TEAM.replace(/\/+$/, '');
    if (head.alg !== 'RS256') return { why: 'bad-pass' };
    const k = await key(team, head.kid); if (!k) return { why: 'bad-pass' };
    const rsa = { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, pub = await crypto.subtle.importKey('jwk', { kty: k.kty, n: k.n, e: k.e }, rsa, false, ['verify']);
    if (!(await crypto.subtle.verify(rsa.name, pub, bytes(s), new TextEncoder().encode(`${h}.${p}`)))) return { why: 'bad-pass' };
    const c = json(p), now = Date.now() / 1000, aud = env.ACCESS_AUD.split(',').map((x) => x.trim()).filter(Boolean);
    if (c.iss !== team || ![].concat(c.aud).some((a) => aud.includes(a)) || !(c.exp > now) || c.nbf > now + 60) return { why: 'bad-pass' };
    return c.email ? { email: c.email } : { why: 'bad-pass' }; // a machine token has no email: only a person is an admin
  } catch (e) { console.error('admin pass:', e.message); return { why: 'bad-pass' }; }
}
