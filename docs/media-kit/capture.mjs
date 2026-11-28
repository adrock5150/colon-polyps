// usage: node capture.mjs <outDir> <name>=<url>[#selector] ...
// Screenshots live pages at 1280px wide, 2x. Analytics requests are aborted
// so the captures do not count as visits; the consent prompt is declined.
import { createRequire } from 'module';
import { pathToFileURL } from 'url';
import fs from 'fs';
import path from 'path';
const root = process.env.PLAYWRIGHT_MODULE_ROOT;
const pw = await import(pathToFileURL(createRequire(root).resolve('playwright')).href);
const { chromium } = pw.default ?? pw;
const [outDir, ...jobs] = process.argv.slice(2);
fs.mkdirSync(outDir, { recursive: true });
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: 1280, height: 860 }, deviceScaleFactor: 2, locale: 'en-US', userAgent: 'Mozilla/5.0 (compatible; site-check)' });
await ctx.route(/(_vercel\/insights|_vercel\/speed-insights|google-analytics|googletagmanager|doubleclick)/, r => r.abort());
for (const job of jobs) {
  const eq = job.indexOf('=');
  const name = job.slice(0, eq);
  let [url, sel] = job.slice(eq + 1).split('#');
  const p = await ctx.newPage();
  await p.goto(url, { waitUntil: 'networkidle', timeout: 90000 });
  for (const re of [/decline/i, /reject/i]) {
    const btn = p.getByRole('button', { name: re });
    if (await btn.count()) { try { await btn.first().click({ timeout: 3000 }); await p.waitForTimeout(400); } catch {} break; }
  }
  await p.evaluate(() => document.fonts.ready);
  const file = path.join(outDir, name + '.png');
  if (sel) {
    const el = p.locator(sel).first();
    await el.scrollIntoViewIfNeeded();
    await p.waitForTimeout(300);
    await el.screenshot({ path: file });
  } else {
    await p.screenshot({ path: file });
  }
  console.log('saved', name);
  await p.close();
}
await b.close();
