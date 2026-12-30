// Usage: node capture.mjs --label baseline [--pages /,/news/] [--widths 360,390,1024,1440] [--site <dir>] [--out <captures dir>]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
import { chromium } from 'playwright';
import { startServer } from './serve.mjs';
const a = (n, d) => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : d; };
const REPO = REPO_ROOT;
const label = a('--label', 'run');
const pages = a('--pages', '/,/apps/duty-setter/,/apps/file-renamer/,/news/,/tags/,/about/,/posts/file-renamer/,/posts/duty-setter-2-2-0/,/posts/duty-setter-2-3-0/,/file-renamer/,/file-renamer/support/,/file-renamer/privacy/,/duty-setter/,/duty-setter/support/,/duty-setter/privacy/').split(',');
const widths = a('--widths', '360,390,1024,1440').split(',').map(Number);
const site = path.resolve(a('--site', `${REPO}/_preview/site`));
const outDir = path.resolve(a('--out', `${REPO}/_preview/captures`), label);
const srv = await startServer(site);
const origin = `http://127.0.0.1:${srv.address().port}`;
const browser = await chromium.launch();
const report = [];
const name = (p) => (p === '/' ? 'home' : p.replace(/^\/|\/$/g, '').replace(/\//g, '_'));
for (const scheme of ['light', 'dark']) for (const w of widths) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, colorScheme: scheme });
  for (const p of pages) {
    const page = await ctx.newPage();
    const external = new Set(), consoleErrors = [], failed = [];
    page.on('request', (r) => { if (!r.url().startsWith(origin) && !r.url().startsWith('data:') && !r.url().startsWith('blob:')) external.add(r.url()); });
    page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text()); });
    page.on('pageerror', (e) => consoleErrors.push('pageerror: ' + e.message));
    const resp = await page.goto(origin + p, { waitUntil: 'networkidle' }).catch((e) => ({ status: () => 'ERR ' + e.message }));
    await page.waitForTimeout(250);
    const m = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth, innerWidth: window.innerWidth,
      accent: getComputedStyle(document.body).getPropertyValue('--accent').trim(),
      offenders: [...document.querySelectorAll('body *')].filter((e) => e.getBoundingClientRect().right > window.innerWidth + 1).slice(0, 5).map((e) => e.tagName.toLowerCase() + (e.className && typeof e.className === 'string' ? '.' + e.className.trim().split(/\s+/).join('.') : '')),
    }));
    const dir = path.join(outDir, `${w}-${scheme}`);
    fs.mkdirSync(dir, { recursive: true });
    await page.screenshot({ path: path.join(dir, name(p) + '.png'), fullPage: true });
    report.push({ page: p, width: w, scheme, status: resp.status(), overflow: m.scrollWidth > m.innerWidth, scrollWidth: m.scrollWidth, innerWidth: m.innerWidth, offenders: m.offenders, externalRequests: [...external], consoleErrors, accent: m.accent });
    await page.close();
  }
  await ctx.close();
}
await browser.close(); srv.close();
fs.writeFileSync(path.join(outDir, 'report.json'), JSON.stringify(report, null, 2));
const ov = report.filter((r) => r.overflow), ex = report.filter((r) => r.externalRequests.length), ce = report.filter((r) => r.consoleErrors.length), bad = report.filter((r) => r.status !== 200);
console.log(`captured ${report.length} shots -> ${outDir}`);
console.log(`overflow: ${ov.length}`, ov.map((r) => `${r.page}@${r.width}-${r.scheme}(${r.scrollWidth}>${r.innerWidth}) ${r.offenders.join('|')}`));
console.log(`external requests:`, [...new Set(ex.flatMap((r) => r.externalRequests))]);
console.log(`console errors: ${ce.length}`, ce.slice(0, 5).map((r) => `${r.page}: ${r.consoleErrors[0]}`));
console.log(`non-200: ${bad.length}`, bad.map((r) => `${r.page}=${r.status}`));
console.log(`--accent values:`, [...new Set(report.map((r) => `${r.scheme}:${r.accent || '(unset)'}`))]);
