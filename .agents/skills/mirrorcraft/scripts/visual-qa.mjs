import { createRequire } from 'node:module';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import assert from 'node:assert/strict';

let chromium;
try {
  ({ chromium } = await import('playwright'));
} catch {
  const fallback = process.env.PLAYWRIGHT_PATH || path.resolve('.tools/extractor/node_modules/playwright/index.mjs');
  ({ chromium } = await import(pathToFileURL(fallback).href));
}

const localUrl = process.argv[2] || 'http://127.0.0.1:8080';
const origin = new URL(localUrl).origin;
let browser;
try {
  browser = await chromium.launch({ headless: true });
} catch {
  browser = await chromium.launch({ channel: 'chrome', headless: true });
}
const context = await browser.newContext();
const page = await context.newPage();

const errors = [];
const externalRequests = [];
page.on('pageerror', err => errors.push(err.message));
page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
page.on('request', req => {
  const u = req.url();
  if (/^https?:/.test(u) && !u.startsWith(origin)) externalRequests.push(u);
});

try {
  for (const vp of [{ width: 1440, height: 900 }, { width: 768, height: 1024 }, { width: 390, height: 844 }]) {
    await page.setViewportSize(vp);
    await page.goto(localUrl, { waitUntil: 'networkidle' });
    const overflow = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth
    }));
    assert(overflow.scrollWidth <= overflow.innerWidth + 1, `Horizontal overflow at ${vp.width}px: ${overflow.scrollWidth} > ${overflow.innerWidth}`);
    console.log(`PASS viewport ${vp.width}x${vp.height} (no horizontal overflow)`);
  }

  assert.deepEqual(externalRequests, [], `Unexpected external requests: ${externalRequests.join(', ')}`);
  console.log('PASS zero external runtime requests');
  assert.deepEqual(errors, [], `Console/page errors: ${errors.join('; ')}`);
  console.log('PASS zero JS/console errors');
} finally {
  await browser.close();
}
