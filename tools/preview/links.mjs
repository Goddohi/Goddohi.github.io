// Usage: node links.mjs [--site <dir>]   exits 1 if any internal link is broken
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const a = (n, d) => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : d; };
const site = path.resolve(a('--site', path.join(REPO_ROOT, '_preview/site')));
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
const exists = (p) => { if (!p.startsWith(site)) return false; if (fs.existsSync(p) && fs.statSync(p).isFile()) return true; return fs.existsSync(path.join(p, 'index.html')); };
const broken = []; let checked = 0;
for (const f of walk(site).filter((f) => /\.html?$/.test(f))) {
  const html = fs.readFileSync(f, 'utf8');
  const pageUrl = '/' + path.relative(site, f).split(path.sep).join('/');
  const refs = [...html.matchAll(/\b(?:href|src)\s*=\s*(?:"([^"]*)"|'([^']*)')/gi)].map((m) => m[1] ?? m[2]);
  const metaRefresh = [...html.matchAll(/http-equiv=["']refresh["'][^>]*content=["'][^"']*url=([^"']+)/gi)].map((m) => m[1]);
  for (let r of [...refs, ...metaRefresh]) {
    r = r.trim().replace(/&amp;/g, '&');
    if (!r || /^(https?:|mailto:|tel:|data:|javascript:|\/\/|#)/i.test(r)) continue;
    r = r.split('#')[0].split('?')[0]; if (!r) continue;
    let target;
    try { target = decodeURIComponent(new URL(r, 'http://x' + pageUrl).pathname); } catch { target = r; }
    checked++;
    if (!exists(path.join(site, target))) broken.push(`${pageUrl} -> ${r}`);
  }
}
console.log(`checked ${checked} internal refs, broken: ${broken.length}`);
broken.forEach((b) => console.log('  404 ' + b));
process.exit(broken.length ? 1 : 0);
