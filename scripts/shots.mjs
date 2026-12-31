// Pictures of the whole page in each language, on a phone and a computer, in shots/. Look at them before you say a change is done.
import { homes, launch, origin, serve } from './browser.mjs';

const browser = await launch();
await Promise.all(homes.flatMap((l) => [390, 1440].map(async (width) => {
  const page = await browser.newPage({ viewport: { width, height: width < 500 ? 844 : 900 }, reducedMotion: 'reduce' });
  await serve(page);
  await page.goto(origin + l.home + (process.argv[2] ? `?theme=${process.argv[2]}` : ''));
  await page.evaluate(async () => {
    await document.fonts.ready;
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('in'));
    // Pictures further down wait for the visitor, and here nobody scrolls.
    await Promise.all([...document.images].map((i) => { i.loading = 'eager'; return i.decode().catch(() => {}); }));
  });
  await page.screenshot({ path: `shots/${process.argv[2] ?? 'page'}-${l.code}-${width}.png`, fullPage: true });
  await page.close();
})));
await browser.close();
