// Minimal Jekyll emulator. Usage: node render.mjs [--src <repo>] [--out <dir>]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
import { Liquid } from 'liquidjs';
import MarkdownIt from 'markdown-it';
import * as yaml from 'js-yaml';

const arg = (n, d) => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : d; };
const SRC = path.resolve(arg('--src', REPO_ROOT));
const OUT = path.resolve(arg('--out', path.join(SRC, '_preview/site')));
const warnings = [], errors = [];
const warn = (m) => { warnings.push(m); console.warn('WARN  ' + m); };
const err = (m) => { errors.push(m); console.error('ERROR ' + m); };

const Y = (s) => yaml.load(s, { schema: yaml.CORE_SCHEMA });
const config = Y(fs.readFileSync(path.join(SRC, '_config.yml'), 'utf8'));
const baseurl = config.baseurl || '';
const siteUrl = (config.url || '').replace(/\/$/, '');
const md = new MarkdownIt({ html: true, linkify: false });

const fm = (text) => {
  const m = text.match(/^\uFEFF?---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  return m ? { data: Y(m[1]) || {}, body: m[2], has: true } : { data: {}, body: text, has: false };
};

const engine = new Liquid({ timezoneOffset: -540, dateFormat: '%Y-%m-%d', outputEscape: undefined });
const xmlEsc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');
const toDate = (v) => (v instanceof Date ? v : new Date(String(v).replace(/^(\S+) (\S+) ([+-]\d{2})(\d{2})$/, '$1T$2$3:$4')));
const pad = (n) => String(n).padStart(2, '0');
const kst = (d) => new Date(d.getTime() + 9 * 3600e3);
engine.registerFilter('relative_url', (v) => (v == null ? '' : baseurl + (String(v).startsWith('/') ? '' : '/') + v));
engine.registerFilter('absolute_url', (v) => (v == null ? '' : siteUrl + baseurl + (String(v).startsWith('/') ? '' : '/') + v));
engine.registerFilter('xml_escape', xmlEsc);
engine.registerFilter('cgi_escape', (v) => encodeURIComponent(v));
engine.registerFilter('uri_escape', (v) => encodeURI(v));
engine.registerFilter('jsonify', (v) => JSON.stringify(v));
engine.registerFilter('normalize_whitespace', (v) => String(v).replace(/\s+/g, ' ').trim());
engine.registerFilter('number_of_words', (v) => String(v).split(/\s+/).filter(Boolean).length);
engine.registerFilter('slugify', (v) => String(v).toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, ''));
engine.registerFilter('markdownify', (v) => md.render(String(v)));
engine.registerFilter('date_to_xmlschema', (v) => { const d = toDate(v); const k = kst(d); return `${k.getUTCFullYear()}-${pad(k.getUTCMonth() + 1)}-${pad(k.getUTCDate())}T${pad(k.getUTCHours())}:${pad(k.getUTCMinutes())}:${pad(k.getUTCSeconds())}+09:00`; });
engine.registerFilter('date_to_rfc822', (v) => { const d = toDate(v); const k = kst(d); const D = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'], M = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']; return `${D[k.getUTCDay()]}, ${pad(k.getUTCDate())} ${M[k.getUTCMonth()]} ${k.getUTCFullYear()} ${pad(k.getUTCHours())}:${pad(k.getUTCMinutes())}:${pad(k.getUTCSeconds())} +0900`; });
engine.registerFilter('date_to_string', (v) => { const k = kst(toDate(v)); return `${pad(k.getUTCDate())} ${['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][k.getUTCMonth()]} ${k.getUTCFullYear()}`; });

// STUB tags (real jekyll-seo-tag / jekyll-feed are not emulated)
let stubUsed = new Set();
engine.registerTag('seo', { render(ctx) {
  stubUsed.add('seo');
  const t = ctx.get(['page', 'title']), site = ctx.get(['site']);
  const title = t ? `${t} | ${site.title}` : site.title;
  const desc = ctx.get(['page', 'description']) || site.description;
  return `<!-- STUB jekyll-seo-tag --><title>${xmlEsc(title)}</title><meta name="description" content="${xmlEsc(desc)}">`;
} });
engine.registerTag('feed_meta', { render() { stubUsed.add('feed_meta'); return '<!-- STUB jekyll-feed -->'; } });

const knownFilters = () => new Set(Object.keys(engine.filters ?? {}));
const checkTemplate = (text, where) => {
  const filters = knownFilters();
  for (const m of text.matchAll(/\{\{([\s\S]*?)\}\}|\{%([\s\S]*?)%\}/g)) {
    const inner = (m[1] ?? m[2]).replace(/"[^"]*"|'[^']*'/g, '""');
    if (m[2] !== undefined) {
      const tag = inner.trim().split(/\s+/)[0];
      if (tag && !engine.tags[tag] && !/^(end\w+|else|elsif|when|break|continue|comment|raw|case|include|render)$/.test(tag)) warn(`unknown tag {% ${tag} %} in ${where}`);
    }
    for (const f of inner.matchAll(/\|\s*([a-z_0-9]+)/g)) if (!filters.has(f[1])) warn(`unknown filter "${f[1]}" in ${where}`);
  }
};

// --- data
const data = {};
const dataDir = path.join(SRC, '_data');
if (fs.existsSync(dataDir)) for (const f of fs.readdirSync(dataDir)) if (/\.ya?ml$/.test(f)) data[f.replace(/\.ya?ml$/, '')] = Y(fs.readFileSync(path.join(dataDir, f), 'utf8'));
const site = { ...config, data, time: new Date(), url: siteUrl, baseurl };

// --- layouts
const layouts = {};
const layDir = path.join(SRC, '_layouts');
for (const f of fs.readdirSync(layDir)) { const p = fm(fs.readFileSync(path.join(layDir, f), 'utf8')); layouts[f.replace(/\.html$/, '')] = p; checkTemplate(p.body, '_layouts/' + f); }

const rel = (p) => p.split(path.sep).join('/');
const excluded = new Set((config.exclude || []).map((e) => e.replace(/\/$/, '')));
const defaultsFor = (relPath) => Object.assign({}, ...(config.defaults || []).filter((d) => (d.scope?.path ?? '') === '' || relPath.startsWith(d.scope.path)).map((d) => d.values));

const renderDoc = async (p, relPath, extra = {}) => {
  checkTemplate(p.body, relPath);
  const isMd = /\.(md|markdown)$/.test(relPath);
  let page = { ...defaultsFor(relPath), ...p.data, ...extra, path: relPath };
  let content = await engine.parseAndRender(p.body, { site, page });
  if (isMd) content = md.render(content);
  return { page, content };
};
const wrap = async (page, content) => {
  let layoutName = page.layout; const seen = new Set();
  while (layoutName && layoutName !== 'null' && layouts[layoutName]) {
    if (seen.has(layoutName)) break; seen.add(layoutName);
    const l = layouts[layoutName];
    content = await engine.parseAndRender(l.body, { site, page, content, layout: l.data });
    layoutName = l.data.layout;
  }
  if (layoutName && layoutName !== 'null' && !layouts[layoutName]) warn(`layout "${layoutName}" not found (page ${page.path})`);
  return content;
};

// --- walk
const files = [];
const walk = (d) => {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    if (/^[._]/.test(e.name)) continue;
    const full = path.join(d, e.name), r = rel(path.relative(SRC, full));
    if (excluded.has(r) || excluded.has(e.name) || e.name === 'node_modules') continue;
    e.isDirectory() ? walk(full) : files.push({ full, r });
  }
};
walk(SRC);

// posts
const posts = [];
const postDir = path.join(SRC, '_posts');
if (fs.existsSync(postDir)) for (const f of fs.readdirSync(postDir)) {
  const m = f.match(/^(\d{4}-\d{2}-\d{2})-(.+)\.(md|markdown|html)$/);
  if (!m) { warn(`_posts/${f} has bad filename, skipped`); continue; }
  const raw = fm(fs.readFileSync(path.join(postDir, f), 'utf8'));
  const slug = m[2];
  const date = toDate(raw.data.date ?? m[1]);
  const url = raw.data.permalink || (config.permalink || '/:year/:month/:day/:title/').replace(':title', slug).replace(':year', m[1].slice(0, 4)).replace(':month', m[1].slice(5, 7)).replace(':day', m[1].slice(8));
  posts.push({ raw, f, slug, date, url });
}
posts.sort((a, b) => b.date - a.date);
site.posts = posts.map((p) => ({ ...defaultsFor('_posts/' + p.f), ...p.raw.data, date: p.date, url: p.url, id: p.url, path: '_posts/' + p.f, content: '' }));
for (let i = 0; i < posts.length; i++) { // pre-render content (excerpt-free) for site.posts[].content
  const { content } = await renderDoc(posts[i].raw, '_posts/' + posts[i].f, { date: posts[i].date, url: posts[i].url });
  site.posts[i].content = content;
}

const outPathFor = (url) => path.join(OUT, url.endsWith('/') ? url + 'index.html' : url);
const write = (url, html) => { const o = outPathFor(url); fs.mkdirSync(path.dirname(o), { recursive: true }); fs.writeFileSync(o, html); };

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

let nPages = 0, nStatic = 0;
const emitted = new Set();
const emit = (url, html, src) => { if (emitted.has(url)) warn(`duplicate output ${url} (${src})`); emitted.add(url); write(url, html); };
for (let i = 0; i < posts.length; i++) {
  const p = posts[i];
  try {
    const { page, content } = await renderDoc(p.raw, '_posts/' + p.f, { date: p.date, url: p.url, layout: p.raw.data.layout });
    emit(p.url, await wrap({ ...page, url: p.url, title: page.title }, content), p.f); nPages++;
  } catch (e) { err(`_posts/${p.f}: ${e.message}`); }
}
for (const { full, r } of files) {
  const text = fs.readFileSync(full);
  const isText = /\.(html?|xml|md|markdown|css|js|txt|json)$/i.test(r);
  const parsed = isText ? fm(text.toString('utf8')) : null;
  if (parsed?.has) {
    try {
      let url = parsed.data.permalink;
      if (!url) {
        const noext = r.replace(/\.(md|markdown|html?)$/, '');
        url = /(^|\/)index$/.test(noext) ? '/' + noext.replace(/index$/, '') : '/' + noext + '.html';
        if (!/\.(md|markdown|html?)$/.test(r)) url = '/' + r;
      }
      const { page, content } = await renderDoc(parsed, r, { url });
      emit(url, await wrap({ ...page, url }, content), r); nPages++;
    } catch (e) { err(`${r}: ${e.message}`); }
  } else {
    const o = path.join(OUT, r); fs.mkdirSync(path.dirname(o), { recursive: true }); fs.copyFileSync(full, o); nStatic++;
  }
}
console.log(`\nrendered ${nPages} pages, copied ${nStatic} static files -> ${OUT}`);
if (stubUsed.size) console.log(`NOTE: STUBBED tags (not real output): ${[...stubUsed].join(', ')}`);
console.log(`warnings: ${warnings.length}, errors: ${errors.length}`);
process.exit(errors.length ? 1 : 0);
