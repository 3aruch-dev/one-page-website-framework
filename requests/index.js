// Receives the contact form and emails it to the client. Nothing is stored or logged.
import site from '../site.config.mjs';
import { compose } from './email.js';

const hosts = [`https://${site.domain}`, `https://www.${site.domain}`];
const right = {
  tel: (v) => v.replace(/\D/g, '').length >= 7,
  email: (v) => /^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]+$/.test(v),
  // The last part refuses 30 February.
  date: (v) => /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v)) && new Date(v).toISOString().startsWith(v),
};

// Returns the cleaned fields, or null when something required is missing or wrong.
export const read = (body, fields = site.fields) => {
  if (!body || typeof body !== 'object') return null;
  const f = {};
  for (const { name, type, max, required } of fields) {
    const raw = body[name] ?? '';
    if (typeof raw !== 'string' || raw.length > max) return null;
    // Only long text may have line breaks, so nothing can slip into the email's headers or flip its text.
    const value = (type === 'long' ? raw : raw.replace(/[\u0000-\u001f\u007f-\u009f\u2028-\u202e\u2066-\u2069]+/g, ' ')).trim();
    if (value ? right[type] && !right[type](value) : required) return null;
    f[name] = value;
  }
  return f;
};

const reply = (status) => new Response(null, { status, headers: { 'Cache-Control': 'no-store' } });

export default {
  async fetch(request, env) {
    if (request.method !== 'POST') return reply(405);
    if (!hosts.includes(request.headers.get('Origin'))) return reply(403);
    const { success } = await env.LIMIT.limit({ key: request.headers.get('CF-Connecting-IP') ?? 'unknown' });
    if (!success) return reply(429);
    if (Number(request.headers.get('Content-Length') ?? Infinity) > 20000) return reply(413);
    const f = read(await request.json().catch(() => null));
    if (!f) return reply(400);
    try {
      await env.EMAIL.send({
        to: site.requests.to,
        from: { email: `website@${site.domain}`, name: site.domain },
        ...(f.email && { replyTo: f.email }),
        ...compose(f),
      });
    } catch (e) {
      console.error('send failed', e.code);
      return reply(502);
    }
    return reply(204);
  },
};
