// Theme check: force themes B and C on every page (light/dark, 360/1440), then test the
// toggle cycle A -> B -> C -> A with keyboard, persistence and JS-off fallback.
// Run `npm run check` first so _preview/site exists.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { startServer } from './serve.mjs';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const out = `${REPO}/_preview/captures/themes`;
fs.mkdirSync(out, { recursive: true });
const srv = await startServer(path.resolve(`${REPO}/_preview/site`));
const origin = `http://127.0.0.1:${srv.address().port}`;
const b = await chromium.launch();
const pages = ['/', '/apps/duty-setter/', '/apps/file-renamer/', '/news/', '/about/',
  '/posts/file-renamer/', '/posts/duty-setter-2-2-0/', '/posts/duty-setter-2-3-0/',
  '/duty-setter/', '/duty-setter/support/', '/duty-setter/privacy/',
  '/file-renamer/', '/file-renamer/support/', '/file-renamer/privacy/'];
const bad = [];
let count = 0;

for (const theme of ['b', 'c']) for (const scheme of ['light', 'dark']) for (const w of [360, 1440]) {
  const ctx = await b.newContext({ viewport: { width: w, height: 900 }, colorScheme: scheme });
  await ctx.addInitScript((t) => localStorage.setItem('dohi-theme', t), theme);
  for (const p of pages) {
    const pg = await ctx.newPage();
    const ext = [];
    const errors = [];
    pg.on('request', (r) => { if (!r.url().startsWith(origin) && !r.url().startsWith('data:')) ext.push(r.url()); });
    pg.on('pageerror', (e) => errors.push(String(e)));
    await pg.goto(origin + p, { waitUntil: 'networkidle' });
    const m = await pg.evaluate(() => ({
      theme: document.documentElement.dataset.theme,
      label: document.querySelector('.theme-toggle')?.textContent.trim(),
      overflow: document.documentElement.scrollWidth > innerWidth,
    }));
    count++;
    if (m.theme !== theme || m.overflow || ext.length || errors.length) bad.push({ p, theme, scheme, w, ...m, ext, errors });
    const name = p === '/' ? 'home' : p.replace(/^\/|\/$/g, '').replace(/\//g, '_');
    if (w === 1440 || p === '/') await pg.screenshot({ path: path.join(out, `${theme}-${scheme}-${w}-${name}.png`), fullPage: true });
    await pg.close();
  }
  await ctx.close();
}

// Toggle cycle on a fresh context (default theme A).
const ctx = await b.newContext({ viewport: { width: 1024, height: 800 } });
const pg = await ctx.newPage();
await pg.goto(origin + '/news/');
const state = () => pg.evaluate(() => [document.documentElement.dataset.theme,
  document.querySelector('.theme-toggle').getAttribute('aria-label'), localStorage.getItem('dohi-theme')]);
const cycle = [['initial', await state()]];
for (const key of ['Enter', 'Space', 'Enter']) {
  await pg.focus('.theme-toggle');
  await pg.keyboard.press(key);
  cycle.push([key, await state()]);
}
await pg.keyboard.press('Space'); // -> b
await pg.reload();
cycle.push(['reload keeps b', await state()]);
const nojs = await b.newContext({ javaScriptEnabled: false });
const np = await nojs.newPage();
await np.goto(origin + '/');
cycle.push(['js off data-theme', /<html[^>]*data-theme="(\w)"/.exec(await np.content())[1]]);

console.log(`theme pages checked: ${count}, bad: ${bad.length}`);
if (bad.length) console.log(JSON.stringify(bad, null, 1));
for (const row of cycle) console.log(JSON.stringify(row));
await b.close();
srv.close();
