import { get, put, del, list } from '@vercel/blob';
import { randomBytes, createHash, scryptSync, timingSafeEqual } from 'node:crypto';

const allowedStudentEmails = new Set(['anzorusmanov111@gmail.com', 'abdaev.pvp@gmail.com', 'rajipov911@mail.ru', 'mansurhanakaev98@gmail.com', 'rajipov991@mail.ru', 'mejidovyakub15@icloud.com', 'mag0madov.7773@gmail.com', 'unusesuev@gmail.com', 'umarsulimanov117@gmail.com', 'enginoevmagomed6@gmail.com']);
const random = () => randomBytes(32).toString('base64url');
const hash = (value) => createHash('sha256').update(value).digest('hex');
const invitePath = (token) => `${namespace}invites/${hash(token)}.json`;
const revokedPath = (email) => `${namespace}revoked/${hash(email)}.json`;
const sessionPath = (token) => `${namespace}sessions/${hash(token)}.json`;
const options = { access: 'private', addRandomSuffix: false, contentType: 'application/json' };
const now = () => Date.now();
const namespace = process.env.VERCEL_ENV === 'production' ? 'prod/' : 'preview/';
async function read(path) {
  const result = await get(path, { access: 'private', useCache: false });
  if (!result || result.statusCode !== 200 || !result.stream) return null;
  const data = await new Response(result.stream).json();
  return { data, etag: result.blob.etag };
}
async function create(path, data) { return put(path, JSON.stringify(data), options); }
async function replace(path, data, etag) { return put(path, JSON.stringify(data), { ...options, allowOverwrite: true, ifMatch: etag }); }
function send(res, status, data) { res.status(status).setHeader('Cache-Control', 'no-store'); return res.json(data); }
function cookie(req) { const parts = (req.headers.cookie || '').split(';'); const item = parts.map(x => x.trim()).find(x => x.startsWith('__Host-focus=')); return item ? item.slice('__Host-focus='.length) : ''; }
function setSession(res, token) { res.setHeader('Set-Cookie', `__Host-focus=${token}; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=31536000`); }
async function session(req) {
  const token = cookie(req);
  if (!/^[A-Za-z0-9_-]{43}$/.test(token)) return null;
  const record = await read(sessionPath(token));
  if (!record || record.data.expires <= now()) return null;
  if (record.data.role === 'student') {
    const email = String(record.data.email || '').trim().toLowerCase();
    if (!allowedStudentEmails.has(email) || await read(revokedPath(email))) return null;
  }
  return record.data;
}
function passwordMatches(input) {
  const parts = (process.env.FOCUS_ADMIN_PASSWORD_HASH || '').split(':');
  if (parts.length !== 4 || parts[0] !== 'scrypt' || parts[1] !== 'v1' || typeof input !== 'string' || input.length > 256) return false;
  try { const expected = Buffer.from(parts[3], 'base64url'); const actual = scryptSync(input, Buffer.from(parts[2], 'base64url'), 64); return expected.length === actual.length && timingSafeEqual(expected, actual); } catch { return false; }
}
async function loginRateLimit() {
  const path = `${namespace}system/login-rate.json`;
  const current = await read(path);
  if (!current) { await create(path, { start: now(), count: 1 }); return; }
  const elapsed = now() - current.data.start;
  if (elapsed < 15 * 60 * 1000 && current.data.count >= 8) throw new Error('RATE_LIMIT');
  const updated = elapsed >= 15 * 60 * 1000 ? { start: now(), count: 1 } : { ...current.data, count: current.data.count + 1 };
  await replace(path, updated, current.etag);
}
export default async function handler(req, res) {
  try {
    const url = new URL(req.url, 'https://focus.invalid');
    const action = url.searchParams.get('action');
    if (req.method === 'GET' && action === 'me') { const user = await session(req); return send(res, user ? 200 : 401, user ? { user: { role: user.role, name: user.name, format: user.format } } : { error: 'Требуется вход' }); }
    if (req.method === 'GET' && action === 'students') {
      const user = await session(req); if (!user || user.role !== 'mentor') return send(res, 403, { error: 'Нет доступа' });
      let cursor; const entered = new Set();
      do {
        const page = await list({ prefix: `${namespace}sessions/`, cursor, limit: 100 });
        for (const blob of page.blobs) {
          const item = await read(blob.pathname);
          if (item?.data.role === 'student' && item.data.email) entered.add(String(item.data.email).trim().toLowerCase());
        }
        cursor = page.hasMore ? page.cursor : undefined;
      } while (cursor);
      const students = await Promise.all([...allowedStudentEmails].map(async email => ({
        email, entered: entered.has(email), revoked: Boolean(await read(revokedPath(email)))
      })));
      return send(res, 200, { students });
    }
    if (req.method !== 'POST') return send(res, 405, { error: 'Метод не поддерживается' });
    const origin = req.headers.origin; const host = req.headers['x-forwarded-host'] || req.headers.host;
    if (!origin || origin !== `https://${host}` || req.headers['sec-fetch-site'] === 'cross-site') return send(res, 403, { error: 'Недопустимый запрос' });
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    if (action === 'login') {
      try { await loginRateLimit(); } catch { return send(res, 429, { error: 'Слишком много попыток. Попробуй позже.' }); }
      const valid = String(body.email || '').trim().toLowerCase() === String(process.env.FOCUS_ADMIN_EMAIL || '').trim().toLowerCase() && passwordMatches(body.password);
      if (!valid) return send(res, 401, { error: 'Неверный логин или пароль' });
      const token = random(); await create(sessionPath(token), { role: 'mentor', name: 'Абубакар', expires: now() + 365 * 86400000 }); setSession(res, token); return send(res, 200, { ok: true });
    }
    if (action === 'invite') {
      const user = await session(req); if (!user || user.role !== 'mentor') return send(res, 403, { error: 'Нет доступа' });
      const name = String(body.name || '').trim(); const format = body.format;
      if (name.length < 2 || name.length > 80 || !['Личное','Групповое'].includes(format)) return send(res, 400, { error: 'Укажи имя и формат обучения' });
      const token = random(); await create(invitePath(token), { name, format, used: false, created: now(), expires: now() + 7 * 86400000 });
      return send(res, 200, { url: `${origin}/#invite=${token}` });
    }
    if (action === 'revoke-student') {
      const user = await session(req);
      if (!user || user.role !== 'mentor') return send(res, 403, { error: 'Нет доступа' });
      const email = String(body.email || '').trim().toLowerCase();
      if (!allowedStudentEmails.has(email)) return send(res, 404, { error: 'Ученик не найден' });
      if (!await read(revokedPath(email))) await create(revokedPath(email), { email, revokedAt: now() });
      return send(res, 200, { ok: true });
    }
    if (action === 'student-login') {
      const email = String(body.email || '').trim().toLowerCase();
      // Restore this student's access once, without overriding any later mentor revocation.
      if (email === 'mag0madov.7773@gmail.com') {
        const previousRevocation = await read(revokedPath(email));
        if (previousRevocation && Number(previousRevocation.data.revokedAt) <= 1796318561726) {
          await del(revokedPath(email));
        }
      }
      if (!allowedStudentEmails.has(email) || await read(revokedPath(email))) return send(res, 403, { error: 'Доступ для этой почты не открыт. Обратись к наставнику.' });
      const token = random();
      await create(sessionPath(token), { role: 'student', name: email, email, format: 'Групповое', expires: now() + 365 * 86400000 });
      setSession(res, token);
      return send(res, 200, { ok: true });
    }
    if (action === 'logout') { const token = cookie(req); if (/^[A-Za-z0-9_-]{43}$/.test(token)) await del(sessionPath(token)).catch(() => {}); res.setHeader('Set-Cookie', '__Host-focus=; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=0'); return send(res, 200, { ok: true }); }
    return send(res, 404, { error: 'Не найдено' });
  } catch (error) { console.error('FOCUS access request failed:', error?.name); return send(res, 503, { error: 'Не удалось обработать запрос. Попробуй позже.' }); }
}
