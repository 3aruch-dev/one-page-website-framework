// Lists everything that must be real before the site goes live. Fails while one thing is left.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import site from '../site.config.mjs';

const at = (p) => new URL(`../${p}`, import.meta.url);
const found = [];
if (site.draft) found.push('site.config.mjs: draft is still true');
if (/(^|\.)example\.com$/.test(site.domain)) found.push('site.config.mjs: the domain is not set');
for (const key of [site.requests.to, site.privacyEmail]) if (/example\.com$/.test(key)) found.push('site.config.mjs: an email address is not set');
if (site.cloudflare.accountId === 'TODO') found.push('site.config.mjs: the Cloudflare account is not set');
if (readdirSync(at('src/styles/themes')).length > 1) found.push('src/styles/themes: delete the looks that were not chosen');

// The words this framework starts with. A real site has none of them.
const sample = /TODO|Studio Name|שם הסטודיו|Nombre del estudio|What you do, for whom|מה אתם עושים, ולמי|Qué haces y para quién|Based in the city|מהעיר שלכם|Desde tu ciudad|a friend would say|שחבר היה אומר|que diría un amigo|no competitor can say|שאף מתחרה|ningún competidor|(First|Second|Third) offer|שירות (ראשון|שני|שלישי)|(Primer|Segundo|Tercer) servicio|One real moment|רגע אמיתי אחד|Un momento real/;
const look = (value, where) => {
  if (typeof value === 'string') { if (sample.test(value)) found.push(`${where}: "${value.slice(0, 60)}"`); }
  else for (const [k, v] of Object.entries(value)) look(v, `${where} > ${k}`);
};
const load = (l) => JSON.parse(readFileSync(at(`src/copy/${l}.json`)));
for (const { code } of site.languages) {
  look(load(code), code);
  for (const page of ['privacy', 'accessibility']) look(load(page)[code], `${page}, ${code}`);
  if (!existsSync(at(`public/link-${code}.png`))) found.push(`public/link-${code}.png: run npm run link-preview`);
}
if (found.length) { console.error(`Not ready to launch. ${found.length} left:\n- ${found.join('\n- ')}`); process.exit(1); }
console.log('launch ok');
