// Checks src/media/media.json: every file exists and is light, no source shows twice, people agreed, and no clip flashes dangerously.
// The flash test follows the idea of WCAG 2.3.1 (three flashes in a second), measured on a grid. It is a warning light, not a certificate.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert';

const launch = process.argv.includes('--launch');
const G = 6; // The grid is 6 by 6. A flash counts when at least a quarter of it flashes in the same second.
const linear = Array.from({ length: 256 }, (_, v) => ((v / 255) <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4));

// The times at which one cell completes a flash: a change of 10% or more, and back.
const flashes = (levels, fps) => {
  const times = [];
  let low = levels[0], high = levels[0], last = 0;
  levels.forEach((v, n) => {
    low = Math.min(low, v); high = Math.max(high, v);
    const up = v - low >= 0.1 && low < 0.8, down = high - v >= 0.1 && v < 0.8;
    const now = up && last !== 1 ? 1 : down && last !== -1 ? -1 : 0;
    if (!now) return;
    if (last) times.push(n / fps);
    last = now; low = high = v;
  });
  return times; // Each entry is one change after the first, so two entries make one flash.
};
export const worst = (cells, fps) => {
  const each = cells.map((c) => flashes(c, fps));
  const starts = [...new Set(each.flat())];
  return Math.max(0, ...starts.map((s) => each.map((t) => Math.floor((t.filter((x) => x >= s && x < s + 1).length + 1) / 2)).sort((a, b) => b - a)[Math.ceil(cells.length / 4) - 1]));
};
const wave = (perSecond) => Array(G * G).fill(Array.from({ length: 120 }, (_, n) => (Math.floor((n / 60) * perSecond * 2) % 2 ? 0.9 : 0.1)));
assert.ok(worst(wave(8), 60) > 3 && worst(wave(1), 60) <= 3 && worst(Array(G * G).fill(Array(60).fill(0.5)), 60) === 0);

const measure = (file) => {
  const fps = 60;
  const raw = execFileSync('ffmpeg', ['-v', 'error', '-i', file, '-vf', `fps=${fps},scale=${G}:${G}:flags=area,format=gray`, '-f', 'rawvideo', '-'], { maxBuffer: 1e9 });
  return worst(Array.from({ length: G * G }, (_, c) => Array.from({ length: raw.length / (G * G) }, (_, n) => linear[raw[n * G * G + c]])), fps);
};

const at = (f) => fileURLToPath(new URL(`../src/media/${f}`, import.meta.url));
const list = JSON.parse(readFileSync(at('media.json')));
const found = [];
const sources = new Map();
if (launch && !list.some((m) => m.slot === 'hero')) found.push('nothing in the slot "hero"');
for (const m of list) {
  const say = (text) => found.push(`${m.file}: ${text}`);
  if (!existsSync(at(m.file))) { say('not in src/media/'); continue; }
  if (!m.source) say('no "source", the name of the original');
  else if (sources.has(m.source) && !m.again) say(`shows ${m.source} again, already in ${sources.get(m.source)}. Add "again": true if the client agreed`);
  sources.set(m.source, m.file);
  if (['about', 'offers', 'gallery'].includes(m.slot) && !/\.(mp4|webm)$/.test(m.file) && !m.alt) say('no "alt", the words for screen readers');
  if (!['yes', 'none', 'ask'].includes(m.people)) say('"people" must be yes (they agreed), none (nobody recognisable) or ask');
  if (launch && m.people === 'ask') say('people can be recognised and nobody has confirmed that they agreed');
  if (launch && m.stock) say('stock, not the client\'s own');
  const mb = statSync(at(m.file)).size / 1e6;
  if (mb > (/\.(mp4|webm)$/.test(m.file) ? 3 : 0.6)) say(`${mb.toFixed(1)} MB is too heavy`);
  if (/\.(mp4|webm)$/.test(m.file)) {
    if (!m.poster) say('no "poster", the still picture shown first');
    const n = measure(at(m.file));
    if (n > 3) say(`flashes about ${n} times in one second. Cut that part, soften it (ffmpeg deflicker) or leave it out`);
  }
}
if (found.length) { console.error(`Media, ${found.length} to fix:\n- ${found.join('\n- ')}`); process.exit(1); }
console.log(`media ok, ${list.length} files`);
