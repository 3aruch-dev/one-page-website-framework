// Opens the built site in Chrome from dist/. Nothing leaves this machine.
import { readFile } from 'node:fs/promises';
import { chromium } from 'playwright-core';
import site from '../site.config.mjs';

export const origin = `https://${site.domain}`;
export const homes = site.languages.map((l, n) => ({ ...l, home: n ? `/${l.code}/` : '/' }));
const types = { html: 'text/html', js: 'text/javascript', css: 'text/css', svg: 'image/svg+xml', woff2: 'font/woff2', mp4: 'video/mp4', webm: 'video/webm' };
// Uses the Chrome that is installed. CHROME=/path/to/chrome points at another one, for example in a container.
const args = ['--no-proxy-server', '--host-resolver-rules=MAP * ~NOTFOUND'];
export const launch = () => chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME, args: [...args, '--no-sandbox'] } : { channel: 'chrome', args });
export const serve = (page, { scripts = true, onPost = () => 204 } = {}) => page.route('**/*', async (route) => {
  const request = route.request();
  const { pathname } = new URL(request.url());
  if (request.method() !== 'GET') return route.fulfill({ status: onPost(pathname, request) });
  if (!scripts && request.resourceType() === 'script') return route.abort();
  const body = await readFile(new URL(`../dist${pathname.endsWith('/') ? `${pathname}index.html` : pathname}`, import.meta.url)).catch(() => null);
  return body ? route.fulfill({ body, contentType: types[pathname.endsWith('/') ? 'html' : pathname.split('.').pop()] ?? 'application/octet-stream' }) : route.fulfill({ status: 404 });
});
