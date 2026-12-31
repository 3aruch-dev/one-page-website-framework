// Run: node requests/test.mjs. Uses the fields in site.config.mjs, plus a fixed list for the rules themselves.
import assert from 'node:assert';
import site from '../site.config.mjs';
import worker, { read } from './index.js';
import { compose } from './email.js';

const fields = [
  { name: 'name', type: 'text', max: 100, required: true }, { name: 'phone', type: 'tel', max: 40, required: true },
  { name: 'email', type: 'email', max: 200, required: true }, { name: 'date', type: 'date', max: 10, required: true },
  { name: 'city', type: 'text', max: 200 }, { name: 'note', type: 'long', max: 3000 },
];
const good = { name: 'Dana', phone: '+972 50-000-0000', email: 'dana@example.com', date: '2027-06-10' };
assert.equal(read(good, fields).city, '');
for (const bad of [null, 'x', {}, { ...good, name: ' ' }, { ...good, phone: '12' }, { ...good, email: 'nope' }, { ...good, email: 'a@b.com, c@d.com' },
  { ...good, date: 'soon' }, { ...good, date: '2027-13-40' }, { ...good, date: '2027-02-30' }, { ...good, note: 'x'.repeat(3001) }, { ...good, city: 5 }])
  assert.equal(read(bad, fields), null);
assert.equal(read({ ...good, name: 'Dana\r\nBcc: x@y.z' }, fields).name, 'Dana Bcc: x@y.z');
assert.equal(read({ ...good, name: '\u202eDana\u202c' }, fields).name, 'Dana');

// From here on: the form this site really has.
const sample = { text: 'Dana', tel: '+972 50-000-0000', email: 'dana@example.com', date: '2027-06-10', long: 'Hello' };
const filled = Object.fromEntries(site.fields.map((x) => [x.name, sample[x.type]]));
const call = async (body, { origin = `https://${site.domain}`, method = 'POST', allowed = true, fails = false } = {}) => {
  const sent = [];
  const text = JSON.stringify(body);
  const request = new Request(`https://${site.domain}/api/request`, { method, ...(method === 'POST' && { body: text }), headers: { Origin: origin, 'Content-Length': String(text.length) } });
  const env = { LIMIT: { limit: async () => ({ success: allowed }) }, EMAIL: { send: async (m) => { if (fails) throw new Error('down'); sent.push(m); } } };
  return [(await worker.fetch(request, env)).status, sent];
};
const [status, [mail]] = await call(filled);
assert.equal(status, 204);
assert.equal(mail.to, site.requests.to);
assert.ok(!/undefined|null/.test(mail.subject + mail.text + mail.html));
assert.equal((await call({}))[0], 400);
assert.equal((await call(filled, { origin: 'https://evil.example' }))[0], 403);
assert.equal((await call(filled, { method: 'GET' }))[0], 405);
assert.equal((await call(filled, { allowed: false }))[0], 429);
const quiet = console.error; console.error = () => {};
assert.equal((await call(filled, { fails: true }))[0], 502); // Never claims success.
console.error = quiet;

const nasty = '<img src=x onerror="a()">\'<a href="https://evil.example">';
const hostile = compose(Object.fromEntries(site.fields.map((x) => [x.name, ['text', 'long'].includes(x.type) ? nasty : sample[x.type]])));
assert.ok(!/<(img|script)[\s>]/.test(hostile.html) && !hostile.html.includes('href="https://evil'));
assert.ok(!/[\r\n]/.test(hostile.subject));
console.log('requests ok');
