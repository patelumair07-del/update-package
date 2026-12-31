#!/usr/bin/env node
// Optional real-browser acceptance suite for the current single-page candidate.
// Requires Playwright and an installed Chromium browser; neither is bundled here.
import assert from 'node:assert/strict';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const root = path.resolve(process.argv[2] || '.');
const homepage = path.join(root, 'index.html');
if (!fs.existsSync(homepage)) throw new Error('Candidate homepage not found: ' + homepage);
const mime = { '.html': 'text/html; charset=utf-8', '.svg': 'image/svg+xml', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml' };
const server = http.createServer((req, res) => {
  let pathname;
  try { pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname); }
  catch { res.writeHead(400).end('Bad request'); return; }
  const relative = pathname === '/' ? '/index.html' : pathname;
  const target = path.resolve(root, '.' + relative);
  if (target !== root && !target.startsWith(root + path.sep)) { res.writeHead(403).end('Forbidden'); return; }
  fs.readFile(target, (error, data) => {
    if (error) { res.writeHead(404).end('Not found'); return; }
    res.writeHead(200, { 'Content-Type': mime[path.extname(target)] || 'application/octet-stream', 'X-Content-Type-Options': 'nosniff' });
    res.end(data);
  });
});
const listen = () => new Promise((resolve, reject) => {
  server.once('error', reject);
  server.listen(0, '127.0.0.1', () => resolve(server.address().port));
});
const failures = [];
const record = (name, passed, detail = '') => {
  console.log((passed ? 'PASS ' : 'FAIL ') + name + (detail ? ' — ' + detail : ''));
  if (!passed) failures.push(name + (detail ? ': ' + detail : ''));
};
const check = async (name, action) => {
  try { await action(); record(name, true); }
  catch (error) { record(name, false, error.message); }
};
let browser;
try {
  const port = await listen();
  const base = `http://127.0.0.1:${port}`;
  browser = await chromium.launch({ headless: true, args: ['--no-sandbox'] });
  const context = await browser.newContext({ viewport: { width: 1440, height: 960 }, permissions: ['clipboard-read', 'clipboard-write'] });
  const page = await context.newPage();
  const pageErrors = [];
  const externalRequests = [];
  page.on('pageerror', error => pageErrors.push(error.message));
  page.on('request', request => { if (new URL(request.url()).origin !== base) externalRequests.push(request.url()); });

  await check('single-page candidate loads successfully', async () => {
    const response = await page.goto(base + '/', { waitUntil: 'domcontentloaded' });
    assert.equal(response.status(), 200);
    assert.match(await page.title(), /Calderform/i);
    assert.equal(await page.locator('main#main-content').count(), 1);
    assert.equal(await page.locator('#calc').count(), 1);
  });

  await check('desktop layout has no horizontal page overflow', async () => {
    await page.setViewportSize({ width: 1440, height: 960 });
    await page.reload();
    const sizes = await page.evaluate(() => ({ viewport: innerWidth, document: document.documentElement.scrollWidth }));
    assert.ok(sizes.document <= sizes.viewport, JSON.stringify(sizes));
    assert.equal(await page.locator('.calculator-shell').evaluate(el => getComputedStyle(el).gridTemplateColumns.split(' ').length), 2);
  });

  await check('tablet and mobile widths have no horizontal page overflow', async () => {
    for (const width of [1024, 768, 390, 375, 320]) {
      await page.setViewportSize({ width, height: 844 });
      await page.reload();
      const sizes = await page.evaluate(() => ({ viewport: innerWidth, document: document.documentElement.scrollWidth }));
      assert.ok(sizes.document <= sizes.viewport, `${width}px viewport overflow: ${JSON.stringify(sizes)}`);
      if (width <= 680) {
        const columns = await page.locator('.hero-grid').evaluate(el => getComputedStyle(el).gridTemplateColumns.split(' ').length);
        assert.equal(columns, 1, `${width}px hero should be one column`);
      }
    }
  });

  await check('calculator presets and recalculation work in a real browser', async () => {
    await page.setViewportSize({ width: 1440, height: 960 });
    await page.goto(base + '/#calculator');
    assert.equal(await page.locator('#price').textContent(), '£125.00');
    await page.getByRole('button', { name: 'Cleaning', exact: true }).click();
    assert.equal(await page.locator('#price').textContent(), '£96.80');
    assert.equal(await page.locator('[data-preset="cleaning"]').getAttribute('aria-pressed'), 'true');
    await page.locator('#hours').fill('3.5');
    assert.equal(await page.locator('#price').textContent(), '—');
    await page.getByRole('button', { name: 'Calculate my price' }).click();
    assert.notEqual(await page.locator('#price').textContent(), '—');
  });

  await check('proposed quote comparison uses the updated estimate', async () => {
    await page.goto(base + '/#calculator');
    await page.locator('#quote').fill('100');
    assert.match(await page.locator('#comparison').textContent(), /surplus: £/);
    await page.locator('#hours').fill('5');
    assert.match(await page.locator('#comparison').textContent(), /Calculate your updated estimate/);
  });

  await check('pricing method disclosure opens and explains margin versus markup', async () => {
    await page.goto(base + '/#calculator');
    const disclosure = page.locator('.calc-method');
    assert.equal(await disclosure.locator('summary').textContent(), 'How the estimate is calculated');
    await disclosure.locator('summary').click();
    assert.equal(await disclosure.evaluate(el => el.open), true);
    const explanation = await disclosure.textContent();
    assert.match(explanation, /contingency percentage is applied/);
    assert.match(explanation, /not a markup on cost/);
    assert.match(explanation, /rounded up to the next penny/);
  });

  await check('keyboard skip link and focus indicators are usable', async () => {
    await page.goto(base + '/');
    await page.keyboard.press('Tab');
    assert.equal(await page.evaluate(() => document.activeElement.classList.contains('skip-link')), true);
    const outline = await page.locator('.skip-link').evaluate(el => getComputedStyle(el).outlineStyle);
    assert.notEqual(outline, 'none');
    for (const id of ['hours', 'rate', 'other', 'margin', 'buffer', 'quote', 'summarytext']) {
      assert.equal(await page.locator(`label[for="${id}"]`).count(), 1, `${id} must have one associated label`);
      const describedBy = await page.locator('#' + id).getAttribute('aria-describedby');
      assert.ok(describedBy, `${id} must reference explanatory help text`);
      assert.ok(await page.locator('#' + describedBy).count() === 1, `${id} help text target must exist`);
    }
  });

  await check('copy summary uses clipboard or the documented manual fallback', async () => {
    await page.goto(base + '/#calculator');
    await page.getByRole('button', { name: 'Cleaning', exact: true }).click();
    await page.getByRole('button', { name: 'Copy summary' }).click();
    await page.waitForFunction(() => /copied|Automatic copying is unavailable/i.test(document.querySelector('#summarystatus')?.textContent || ''), null, { timeout: 5000 });
    const status = await page.locator('#summarystatus').textContent();
    assert.match(status, /copied|Automatic copying is unavailable/i);
    if (/unavailable/i.test(status)) {
      const selected = await page.locator('#summarytext').evaluate(el => document.activeElement === el && el.selectionEnd > el.selectionStart);
      assert.equal(selected, true);
    } else {
      const clipboard = await page.evaluate(() => navigator.clipboard.readText());
      assert.match(clipboard, /Suggested selling price: £96\.80/);
    }
  });

  await check('print stylesheet isolates the estimate output', async () => {
    await page.goto(base + '/#calculator');
    await page.emulateMedia({ media: 'print' });
    assert.equal(await page.locator('.site-header').evaluate(el => getComputedStyle(el).display), 'none');
    assert.notEqual(await page.locator('.calc-result').evaluate(el => getComputedStyle(el).display), 'none');
    assert.equal(await page.locator('.summary-tools').first().evaluate(el => getComputedStyle(el).display), 'none');
    assert.equal(await page.locator('.calc-method').evaluate(el => getComputedStyle(el).display), 'none');
    await page.emulateMedia({ media: 'screen' });
  });

  await check('calculator does not create browser storage or cookies', async () => {
    await page.goto(base + '/');
    const state = await page.evaluate(() => ({ local: localStorage.length, session: sessionStorage.length, cookies: document.cookie }));
    assert.deepEqual(state, { local: 0, session: 0, cookies: '' });
  });

  await check('candidate makes no third-party requests or uncaught browser errors', async () => {
    assert.deepEqual(externalRequests, []);
    assert.deepEqual(pageErrors, []);
  });

  await context.close();
} catch (error) {
  failures.push(error.stack || error.message);
  console.error(error.stack || error.message);
} finally {
  if (browser) await browser.close();
  await new Promise(resolve => server.close(resolve));
}
console.log(`\nBrowser smoke test failures: ${failures.length}`);
if (failures.length) process.exit(1);
console.log('PASS: current single-page browser smoke suite completed.');
