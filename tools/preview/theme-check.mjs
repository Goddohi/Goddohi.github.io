import fs from 'node:fs'; import path from 'node:path';
import { chromium } from 'playwright'; import { startServer } from './serve.mjs';
import { fileURLToPath } from 'node:url';
import pathMod from 'node:path';
const REPO=pathMod.resolve(pathMod.dirname(fileURLToPath(import.meta.url)),'../..');
const out=`${REPO}/_preview/captures/wave3-themeb`; fs.mkdirSync(out,{recursive:true});
const srv=await startServer(path.resolve(`${REPO}/_preview/site`)); const origin=`http://127.0.0.1:${srv.address().port}`;
const b=await chromium.launch(); const res=[];
const pages=['/','/apps/duty-setter/','/apps/file-renamer/','/news/','/about/','/posts/file-renamer/','/posts/duty-setter-2-2-0/'];
for (const scheme of ['light','dark']) for (const w of [360,1440]) {
  const ctx=await b.newContext({viewport:{width:w,height:900},colorScheme:scheme});
  await ctx.addInitScript(()=>{ if(!sessionStorage.getItem('x')){localStorage.setItem('dohi-theme','b');sessionStorage.setItem('x','1');} });
  for (const p of pages){ const pg=await ctx.newPage(); const ext=[];
    pg.on('request',r=>{if(!r.url().startsWith(origin)&&!r.url().startsWith('data:'))ext.push(r.url())});
    await pg.goto(origin+p,{waitUntil:'networkidle'}); await pg.waitForTimeout(200);
    const m=await pg.evaluate(()=>({theme:document.documentElement.dataset.theme,pressed:document.querySelector('.theme-toggle')?.getAttribute('aria-pressed'),
      accent:getComputedStyle(document.body).getPropertyValue('--accent').trim(),paper:getComputedStyle(document.body).backgroundColor,
      overflow:document.documentElement.scrollWidth>innerWidth}));
    res.push({p,w,scheme,...m,ext:ext.length});
    await pg.screenshot({path:path.join(out,`${w}-${scheme}-${p==='/'?'home':p.replace(/^\/|\/$/g,'').replace(/\//g,'_')}.png`),fullPage:true}); await pg.close(); }
  await ctx.close();
}
// toggle behaviour (fresh context, theme A default)
const ctx=await b.newContext({viewport:{width:1024,height:800}}); const pg=await ctx.newPage();
await pg.goto(origin+'/news/'); const s=[];
s.push(['initial',await pg.evaluate(()=>[document.documentElement.dataset.theme,document.querySelector('.theme-toggle').getAttribute('aria-pressed')])]);
await pg.focus('.theme-toggle'); await pg.keyboard.press('Enter');
s.push(['after Enter',await pg.evaluate(()=>[document.documentElement.dataset.theme,document.querySelector('.theme-toggle').getAttribute('aria-pressed'),localStorage.getItem('dohi-theme')])]);
await pg.reload(); s.push(['after reload',await pg.evaluate(()=>[document.documentElement.dataset.theme,document.querySelector('.theme-toggle').getAttribute('aria-pressed')])]);
await pg.keyboard.press('Tab'); 
await pg.focus('.theme-toggle'); await pg.keyboard.press('Space');
s.push(['after Space',await pg.evaluate(()=>[document.documentElement.dataset.theme,document.querySelector('.theme-toggle').getAttribute('aria-pressed'),localStorage.getItem('dohi-theme')])]);
await pg.evaluate(()=>localStorage.setItem('dohi-theme','b'));
const nojs=await b.newContext({javaScriptEnabled:false}); const np=await nojs.newPage(); await np.goto(origin+'/');
s.push(['js off',await np.evaluate?.call ? 'n/a':'']);
const html=await np.content(); s.push(['js off data-theme', /<html[^>]*data-theme="(\w)"/.exec(html)[1]]);
s.push(['js off toggle visibility', await np.$eval('.theme-toggle',e=>getComputedStyle(e).visibility).catch(e=>'eval blocked')]);
console.log(JSON.stringify(res.map(r=>`${r.p}@${r.w}-${r.scheme} theme=${r.theme} pressed=${r.pressed} accent=${r.accent} bg=${r.paper} ov=${r.overflow} ext=${r.ext}`),null,1));
console.log(s);
await b.close(); srv.close();
