// Draws the picture that apps show when someone sends the link: public/link-<lang>.png, with the name and what they do, in the chosen look.
// Run it again when either changes, and raise v at og:image in src/components/Base.astro. Needs a build first.
import { homes, launch, origin, serve } from './browser.mjs';

const browser = await launch();
await Promise.all(homes.map(async (l) => {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: 'reduce' });
  await serve(page);
  await page.goto(origin + l.home);
  // Some apps cut a square from the middle, so everything stays inside the middle 630 pixels.
  await page.addStyleTag({ content: `.bar, .backdrop, .stop, .hero .button { display: none !important; }
    .hero { display: grid !important; grid-template-columns: 1fr !important; place-items: center !important; min-height: 630px !important; background: var(--deep) !important; color: var(--on-deep) !important; text-align: center !important; }
    .hero-text { max-width: 630px; padding: 20px !important; justify-items: center !important; } h1 { font-size: 92px !important; } .hero-text p { font-size: 34px !important; }` });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `public/link-${l.code}.png` });
}));
await browser.close();
