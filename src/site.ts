// The settings, the copy and the media, in the shape the pages need.
import site from '../site.config.mjs';
import list from './media/media.json';

const copies = import.meta.glob<Record<string, any>>('./copy/*.json', { eager: true, import: 'default' });
const files = import.meta.glob<string>('./media/*.{mp4,webm,jpg,jpeg,png,webp,avif}', { eager: true, query: '?url', import: 'default' });

export { site };
export const copy = (name: string) => copies[`./copy/${name}.json`];
export const languages = site.languages.map((l, n) => ({ ...l, home: n ? `/${l.code}/` : '/' }));
// One path for each language; the main language has none.
export const paths = () => languages.map((l, n) => ({ params: { lang: n ? l.code : undefined }, props: { l } }));

type Item = { file: string; slot: string; poster?: string; focus?: string; to?: number; alt?: Record<string, string>; href?: string };
// The media for one place on the page, in the order of src/media/media.json.
export const media = (slot: string) => (list as Item[]).filter((m) => m.slot === slot).map((m) => {
  const url = (file: string) => files[`./media/${file}`] ?? (() => { throw new Error(`src/media/${file} is in media.json but not in the folder`); })();
  return { ...m, src: url(m.file), poster: m.poster && url(m.poster), video: /\.(mp4|webm)$/.test(m.file), style: `object-position: ${m.focus ?? '50% 50%'}` };
});
export const social = Object.entries(site.social).filter(([, href]) => href) as [string, string][];
export const bar = site.bar.map((n) => social.find(([s]) => s === n)).filter((x) => !!x);
