// MirrorCraft — Universal Site Extractor (Playwright)
// Usage: node scripts/extract-site.mjs <url> [outputDir]
import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

let chromium;
try {
  ({ chromium } = await import('playwright'));
} catch {
  const fallback = process.env.PLAYWRIGHT_PATH || path.resolve('.tools/extractor/node_modules/playwright/index.mjs');
  ({ chromium } = await import(pathToFileURL(fallback).href));
}

const targetUrl = process.argv[2];
if (!targetUrl) {
  console.error('Usage: node scripts/extract-site.mjs <url> [outputDir]');
  process.exit(1);
}

const hostname = new URL(targetUrl).hostname.replace(/[^a-z0-9.-]/gi, '_');
const outDir = path.resolve(process.argv[3] || `cloned-${hostname}`);
const sourceDir = path.join(outDir, 'docs', 'source');
const refDir = path.join(outDir, 'docs', 'design-references');
const assetsDir = path.join(outDir, 'public');

await fs.mkdir(sourceDir, { recursive: true });
await fs.mkdir(refDir, { recursive: true });
await fs.mkdir(path.join(assetsDir, 'css'), { recursive: true });
await fs.mkdir(path.join(assetsDir, 'images'), { recursive: true });

let browser;
try {
  browser = await chromium.launch({ headless: true });
} catch {
  browser = await chromium.launch({ channel: 'chrome', headless: true });
}
const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await context.newPage();

const apiResponses = [];
page.on('response', async (res) => {
  try {
    const ct = res.headers()['content-type'] || '';
    if (ct.includes('application/json') && res.status() < 400) {
      const body = await res.json().catch(() => null);
      if (body) apiResponses.push({ url: res.url(), status: res.status(), body });
    }
  } catch { /* ignore */ }
});

try {
  await page.goto(targetUrl, { waitUntil: 'networkidle', timeout: 45000 });
  await page.waitForTimeout(1000);

  const rawHtml = await page.content();
  const hydratedDom = await page.evaluate(() => document.documentElement.outerHTML);
  const inlineCss = await page.evaluate(() => {
    const rules = [];
    for (const sheet of document.styleSheets) {
      try {
        for (const r of sheet.cssRules) rules.push(r.cssText);
      } catch { /* cross-origin fetched below */ }
    }
    return rules.join('\n');
  });

  const metadata = await page.evaluate(() => ({
    title: document.title,
    lang: document.documentElement.lang,
    stylesheets: [...document.querySelectorAll('link[rel="stylesheet"]')].map(l => ({ href: l.href, media: l.media || '' })),
    images: [...document.querySelectorAll('img')].map(i => ({ src: i.currentSrc || i.src, alt: i.alt, width: i.naturalWidth, height: i.naturalHeight })),
    fonts: [...document.fonts].map(f => ({ family: f.family, weight: f.weight, style: f.style, status: f.status }))
  }));

  await fs.writeFile(path.join(sourceDir, 'raw.html'), rawHtml);
  await fs.writeFile(path.join(sourceDir, 'hydrated-dom.html'), hydratedDom);
  await fs.writeFile(path.join(sourceDir, 'styles.css'), inlineCss);
  await fs.writeFile(path.join(sourceDir, 'meta.json'), JSON.stringify(metadata, null, 2));
  await fs.writeFile(path.join(sourceDir, 'network-api.json'), JSON.stringify(apiResponses, null, 2));

  // Download accessible external stylesheets
  for (let i = 0; i < metadata.stylesheets.length; i += 1) {
    const sheet = metadata.stylesheets[i];
    try {
      const res = await context.request.get(sheet.href);
      if (res.ok()) {
        await fs.writeFile(path.join(assetsDir, 'css', `${i}-${path.basename(new URL(sheet.href).pathname) || 'style.css'}`), await res.text());
      }
    } catch { /* skip blocked */ }
  }

  // Capture Desktop & Mobile reference screenshots
  await page.screenshot({ path: path.join(refDir, 'desktop-1440.png'), fullPage: true });
  await page.setViewportSize({ width: 768, height: 1024 });
  await page.waitForTimeout(400);
  await page.screenshot({ path: path.join(refDir, 'tablet-768.png'), fullPage: true });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(400);
  await page.screenshot({ path: path.join(refDir, 'mobile-390.png'), fullPage: true });

  console.log(`MirrorCraft extraction complete -> ${outDir}`);
  console.log(`Stylesheets: ${metadata.stylesheets.length}, Images: ${metadata.images.length}, JSON APIs: ${apiResponses.length}`);
} finally {
  await browser.close();
}
