import crypto from 'crypto';
const mem = globalThis.__mem || (globalThis.__mem = new Map());
const U = process.env.UPSTASH_REDIS_REST_URL, T = process.env.UPSTASH_REDIS_REST_TOKEN;
const WINDOW = Number(process.env.LIMIT_WINDOW_DAYS || 30) * 86400;
export const MAX_GEN = Number(process.env.MAX_GENERATIONS || 2);
export const MAX_MAIL = Number(process.env.MAX_EMAILS || 2);
const DAILY_CAP = Number(process.env.DAILY_CAP || 300);

async function redis(cmd) {
  const r = await fetch(U, { method: 'POST', headers: { Authorization: `Bearer ${T}` }, body: JSON.stringify(cmd) });
  return (await r.json()).result;
}
async function get(k) {
  if (U) return Number((await redis(['GET', k])) || 0);
  const e = mem.get(k); return e && e.exp > Date.now() ? e.n : 0;
}
async function incr(k, ttl, by = 1) {
  if (U) { const n = await redis(['INCRBY', k, by]); if (by > 0) await redis(['EXPIRE', k, ttl]); return n; }
  const n = (await get(k)) + by; mem.set(k, { n: Math.max(n, 0), exp: Date.now() + ttl * 1000 }); return n;
}
const h = (s) => crypto.createHash('sha256').update(String(s)).digest('hex').slice(0, 24);

export function identify(request) {
  const ip = (request.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'local';
  const m = (request.headers.get('cookie') || '').match(/(?:^|;\s*)cid=([\w-]{10,})/);
  const cid = m ? m[1] : crypto.randomUUID();
  return { ids: [h('ip:' + ip), h('cid:' + cid)], cid, isNew: !m };
}
export async function remaining(kind, ids, max) {
  const c = await Promise.all(ids.map((i) => get(`${kind}:${i}`)));
  return Math.max(0, max - Math.max(...c));
}
export async function consume(kind, ids, max) {
  const left = await remaining(kind, ids, max);
  if (left <= 0) return { ok: false, left: 0 };
  const day = new Date().toISOString().slice(0, 10);
  if ((await incr(`global:${day}`, 90000)) > DAILY_CAP) return { ok: false, left, busy: true };
  await Promise.all(ids.map((i) => incr(`${kind}:${i}`, WINDOW)));
  return { ok: true, left: left - 1 };
}
export async function refund(kind, ids) {
  await Promise.all(ids.map((i) => incr(`${kind}:${i}`, WINDOW, -1)));
}
export function withCookie(res, who) {
  if (who.isNew) res.cookies.set('cid', who.cid, { httpOnly: true, sameSite: 'lax', path: '/', maxAge: 31536000 });
  return res;
}
