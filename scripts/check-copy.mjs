// Stops the build when a language is missing a line, or a form field has no label.
import assert from 'node:assert';
import { readFileSync } from 'node:fs';
import site from '../site.config.mjs';

const problems = (main, other) => [
  ...Object.keys(main).filter((k) => !other[k]?.trim()).map((k) => `missing ${k}`),
  ...Object.keys(other).filter((k) => !(k in main)).map((k) => `unknown ${k}`),
];
assert.deepEqual(problems({ a: 'x', b: 'y' }, { a: 'x', c: 'z' }), ['missing b', 'unknown c']);

const load = (l) => JSON.parse(readFileSync(new URL(`../src/copy/${l}.json`, import.meta.url)));
const [main, ...others] = site.languages.map((l) => l.code);
const found = others.flatMap((l) => problems(load(main), load(l)).map((p) => `${l}: ${p}`));
// English is always there: the labels in the client's email come from it.
for (const l of new Set([main, 'en'])) for (const f of site.fields) if (!load(l)[`field.${f.name}`]) found.push(`${l}: missing field.${f.name}`);
for (const page of ['privacy', 'accessibility']) for (const l of [main, ...others]) {
  const p = load(page)[l];
  if (!p || p.sections.length !== load(page)[main].sections.length || [p.title, p.back, p.updated, p.intro, p.contact, ...p.sections.flat()].some((x) => !x?.trim())) found.push(`${page}, ${l}: a part is missing`);
}
if (found.length) { console.error(found.join('\n')); process.exit(1); }
