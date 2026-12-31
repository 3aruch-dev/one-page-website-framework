// Checks the built pages in Chrome. A request is sent to the receiver or not sent at all, never lost.
import assert from 'node:assert';
import site from '../site.config.mjs';
import { read } from '../requests/index.js';
import { homes, launch, origin, serve } from './browser.mjs';

const values = { text: 'Test', tel: '972500000000', email: 'test@example.com', date: '2099-06-10', long: 'Hello' };
const browser = await launch();
const open = async (path, options = {}, width = 390) => {
  const page = await browser.newPage({ viewport: { width, height: 844 }, reducedMotion: 'reduce' });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await serve(page, options);
  await page.goto(origin + path);
  return { page, errors };
};
const press = async (path, scripts, answer = 204) => {
  const posts = [];
  const { page, errors } = await open(path, { scripts, onPost: (p, r) => { posts.push(p); if (p === '/api/request') assert.ok(read(r.postDataJSON()), 'the receiver refuses what the page sends'); return p === '/api/request' ? answer : 405; } });
  await page.evaluate((v) => v.forEach(([n, x]) => { document.querySelector(`form [name="${n}"]`).value = x; }), site.fields.map((f) => [f.name, values[f.type]]));
  await page.locator('form [type=submit]').click({ force: true, timeout: 1500 }).catch(() => {});
  await page.waitForTimeout(300);
  const said = await page.locator('form [role=status]').textContent();
  const kept = await page.locator(`form [name="${site.fields[0].name}"]`).inputValue();
  await page.close();
  return { posts, said, kept, errors };
};
const visit = async (l) => {
  for (const width of [360, 1440]) {
    const { page, errors } = await open(l.home, {}, width);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, `${l.home} scrolls sideways at ${width}`);
    assert.equal(await page.getAttribute('html', 'dir'), l.dir);
    await page.locator('.hero .button').click();
    assert.ok(!page.url().includes('#'), `${l.home} adds # to the address`);
    assert.ok(await page.evaluate(() => Math.abs(document.querySelector('#contact').getBoundingClientRect().top) < innerHeight / 2), `${l.home} Contact does not reach the form`);
    await page.reload();
    assert.equal(await page.evaluate(() => scrollY), 0, `${l.home} does not start at the top after a refresh`);
    assert.deepEqual(errors, []);
    await page.close();
  }
  const early = await press(l.home, false);
  assert.ok(early.posts.every((p) => p === '/api/request'), `${l.home} left the page before its script was ready`);
  const sent = await press(l.home, true);
  assert.deepEqual([sent.posts, sent.kept, sent.errors], [['/api/request'], '', []]);
  const failed = await press(l.home, true, 502);
  assert.notEqual(failed.said, sent.said);
  assert.equal(failed.kept, values[site.fields[0].type], 'a failed request must keep what was typed');
};
try {
  await Promise.all(homes.map(visit));
  console.log('page ok');
} finally { await browser.close(); }
