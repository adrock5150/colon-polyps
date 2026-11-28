// usage: node render.mjs <html> <out.pdf>
// Playwright is not a dependency of this project; PLAYWRIGHT_MODULE_ROOT
// points at a folder whose node_modules holds it (an npx cache works).
import { createRequire } from 'module';
import { pathToFileURL } from 'url';
const root = process.env.PLAYWRIGHT_MODULE_ROOT;
const pw = await import(pathToFileURL(createRequire(root).resolve('playwright')).href);
const { chromium } = pw.default ?? pw;
const [html, out] = process.argv.slice(2);
const b = await chromium.launch();
const p = await b.newPage();
await p.goto(pathToFileURL(html).href, { waitUntil: 'networkidle', timeout: 90000 });
await p.evaluate(() => document.fonts.ready);
const fams = await p.evaluate(() => [...document.fonts].filter(f => f.status === 'loaded').map(f => f.family + ' ' + f.weight));
console.log('fonts loaded:', [...new Set(fams)].join(', '));
// Overflow check: content that runs into the page footer (.rf).
const over = await p.evaluate(() => [...document.querySelectorAll('.page')].map((pg, i) => {
  const f = pg.querySelector('.rf'); if (!f) return null;
  const lim = f.getBoundingClientRect().top - 4;
  let max = 0;
  pg.querySelectorAll(':scope > *:not(.rf)').forEach(el => { max = Math.max(max, el.getBoundingClientRect().bottom); });
  return max > lim ? `page ${i + 1} overflows by ${Math.round(max - lim)}px` : null;
}).filter(Boolean));
console.log(over.length ? over.join('\n') : 'no overflow');
await p.pdf({ path: out, format: 'Letter', printBackground: true, preferCSSPageSize: true, tagged: true });
await b.close();
