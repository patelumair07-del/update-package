#!/usr/bin/env node
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const root = path.resolve(process.argv[2] || 'multipage');
const pages = [
  'index.html', 'products.html', 'calculator.html', 'approach.html',
  'who-its-for.html', 'faq.html', 'contact.html', 'privacy.html',
  'terms.html', 'refunds.html', 'cleaning-quote-checklist.html', 'cleaning-job-review.html', 'cleaning-quote-template.html', 'how-to-price-cleaning-jobs.html'
];
const mime = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml'
};
if (!fs.existsSync(root)) throw new Error('Candidate directory not found: ' + root);

const server = http.createServer((req, res) => {
  let pathname;
  try { pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname); }
  catch { res.writeHead(400).end('Bad request'); return; }
  const relative = pathname === '/' ? '/index.html' : pathname;
  const target = path.resolve(root, '.' + relative);
  if (target !== root && !target.startsWith(root + path.sep)) {
    res.writeHead(403).end('Forbidden');
    return;
  }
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

let browser;
const failures = [];
const record = (name, passed, detail = '') => {
  console.log((passed ? 'PASS ' : 'FAIL ') + name + (detail ? ' — ' + detail : ''));
  if (!passed) failures.push(name + (detail ? ': ' + detail : ''));
};
const check = async (name, action) => {
  try { await action(); record(name, true); }
  catch (error) { record(name, false, error.message); }
};
const acceptNextDialog = (target) => target.once('dialog', dialog => dialog.accept());

try {
  const port = await listen();
  const base = 'http://127.0.0.1:' + port;
  browser = await chromium.launch({ headless: true, args: ['--no-sandbox'] });
  const context = await browser.newContext({ viewport: { width: 1365, height: 900 } });
  const page = await context.newPage();
  const pageErrors = [];
  page.on('pageerror', error => pageErrors.push(error.message));

  await check('all 14 pages load without HTTP errors', async () => {
    for (const name of pages) {
      const response = await page.goto(base + '/' + name, { waitUntil: 'domcontentloaded' });
      assert.equal(response.status(), 200, name + ' returned ' + response.status());
      assert.ok(await page.title(), name + ' has no title');
    }
  });


  await check('candidate pages make no third-party network requests', async () => {
    const externalRequests = [];
    const origin = new URL(base).origin;
    const trackRequest = request => {
      if (new URL(request.url()).origin !== origin) externalRequests.push(request.url());
    };
    page.on('request', trackRequest);
    try {
      for (const name of pages) {
        await page.goto(base + '/' + name, { waitUntil: 'networkidle' });
      }
    } finally {
      page.off('request', trackRequest);
    }
    assert.deepEqual(externalRequests, [], 'unexpected third-party requests: ' + externalRequests.join(', '));
  });

  await check('quote checklist is labelled, printable and clears only after confirmation', async () => {
    await page.goto(base + '/cleaning-quote-checklist.html');
    const boxes = page.locator('#quote-checklist input[type="checkbox"]');
    assert.equal(await boxes.count(), 24);
    const checklistText = (await page.locator('#quote-checklist').innerText()).toLowerCase();
    for (const phrase of ['pets, occupants, alarms', 'fragile items, delicate finishes', 'arrival window', 'who supplies equipment', 'how the customer accepts the quote']) assert.ok(checklistText.includes(phrase), phrase);
    for (let i = 0; i < await boxes.count(); i++) {
      const id = await boxes.nth(i).getAttribute('id');
      assert.ok(id);
      assert.equal(await page.locator('label[for="' + id + '"]').count(), 1);
    }
    await boxes.first().check();
    page.once('dialog', dialog => dialog.dismiss());
    await page.getByRole('button', { name: 'Clear ticks' }).click();
    assert.equal(await boxes.first().isChecked(), true);
    page.once('dialog', dialog => dialog.accept());
    await page.getByRole('button', { name: 'Clear ticks' }).click();
    assert.equal(await boxes.first().isChecked(), false);
    await page.emulateMedia({ media: 'print' });
    assert.equal(await page.locator('header').evaluate(el => getComputedStyle(el).display), 'none');
    assert.notEqual(await page.locator('#quote-checklist').evaluate(el => getComputedStyle(el).display), 'none');
    await page.emulateMedia({ media: 'screen' });
  });


  await check('after-job worksheet is labelled, private, printable and clears only after confirmation', async () => {
    await page.goto(base + '/cleaning-job-review.html');
    const fields = page.locator('#review-sheet input, #review-sheet select, #review-sheet textarea');
    assert.equal(await fields.count(), 11);
    for (let i = 0; i < await fields.count(); i++) {
      const id = await fields.nth(i).getAttribute('id');
      assert.ok(id);
      assert.equal(await page.locator('label[for="' + id + '"]').count(), 1);
    }
    await page.locator('#job-reference').fill('TEST-001');
    await page.locator('#estimated-hours').fill('3.5');
    await page.locator('#actual-hours').fill('4');
    await page.locator('#estimated-costs').fill('12');
    await page.locator('#actual-costs').fill('15.50');
    assert.match(await page.locator('#review-comparison').textContent(), /Time: 0\.50 hours above estimate/);
    assert.match(await page.locator('#review-comparison').textContent(), /Direct expenses: £3\.50 above estimate/);
    assert.match(await page.locator('#review-adjustment').textContent(), /consider testing an allowance 0\.50 hours higher/i);
    assert.match(await page.locator('#review-adjustment').textContent(), /consider testing an allowance £3\.50 higher/i);
    await page.locator('#actual-hours').fill('3.5');
    await page.locator('#actual-costs').fill('12');
    assert.match(await page.locator('#review-comparison').textContent(), /Time: actual matched the estimate/);
    assert.match(await page.locator('#review-adjustment').textContent(), /Time: the estimate matched this job/i);
    await page.locator('#estimated-hours').fill('3.17');
    await page.locator('#actual-hours').fill('3.25');
    assert.match(await page.locator('#review-comparison').textContent(), /Time: 0\.08 hours above estimate/);
    assert.match(await page.locator('#review-comparison').textContent(), /Direct expenses: actual matched the estimate/);
    await page.locator('#actual-hours').fill('3');
    assert.match(await page.locator('#review-adjustment').textContent(), /Do not reduce the allowance based on one job/i);
    page.once('dialog', dialog => dialog.dismiss());
    await page.getByRole('button', { name: 'Clear worksheet' }).click();
    assert.equal(await page.locator('#job-reference').inputValue(), 'TEST-001');
    page.once('dialog', dialog => dialog.accept());
    await page.getByRole('button', { name: 'Clear worksheet' }).click();
    assert.equal(await page.locator('#job-reference').inputValue(), '');
    assert.match(await page.locator('#review-comparison').textContent(), /enter both estimated and actual figures/i);
    await page.emulateMedia({ media: 'print' });
    assert.equal(await page.locator('header').evaluate(el => getComputedStyle(el).display), 'none');
    assert.notEqual(await page.locator('#review-sheet').evaluate(el => getComputedStyle(el).display), 'none');
    await page.emulateMedia({ media: 'screen' });
  });


  await check('calculator carries a valid suggested price into the quote worksheet', async () => {
    await page.goto(base + '/calculator.html');
    const transfer = page.locator('#use-price-in-quote');
    assert.equal(await transfer.isHidden(), true);
    await page.getByRole('button', { name: 'Domestic clean' }).click();
    assert.equal(await transfer.isVisible(), true);
    assert.match(await transfer.getAttribute('href'), /quotedPrice=96\\.80/);
    await transfer.click();
    assert.equal(await page.locator('#quoted-price').inputValue(), '96.80');
    assert.match(await page.locator('#price-transfer-status').innerText(), /Suggested price transferred from the calculator/i);
    assert.match(await page.locator('#price-transfer-status').innerText(), /not a confirmed quote/i);
  });

  await check('quote worksheet rejects invalid transferred prices and accepts zero', async () => {
    await page.goto(base + '/cleaning-quote-template.html?quotedPrice=12.345');
    assert.equal(await page.locator('#quoted-price').inputValue(), '');
    assert.match(await page.locator('#price-transfer-status').innerText(), /not valid/i);
    await page.goto(base + '/cleaning-quote-template.html?quotedPrice=10000001');
    assert.equal(await page.locator('#quoted-price').inputValue(), '');
    assert.match(await page.locator('#price-transfer-status').innerText(), /not valid/i);
    await page.goto(base + '/cleaning-quote-template.html?quotedPrice=0');
    assert.equal(await page.locator('#quoted-price').inputValue(), '0.00');
  });

  await check('after-job review carries actual hours and direct expenses into a comparable estimate', async () => {
    await page.goto(base + '/cleaning-job-review.html');
    const transfer = page.locator('#use-actuals-in-calculator');
    assert.equal(await transfer.isHidden(), true);
    await page.locator('#actual-hours').fill('4.25');
    assert.equal(await transfer.isHidden(), true);
    await page.locator('#actual-costs').fill('18.60');
    assert.equal(await transfer.isVisible(), true);
    assert.match(await transfer.getAttribute('href'), /reviewHours=4\\.25&reviewCosts=18\\.60/);
    await transfer.click();
    assert.equal(await page.locator('#hours').inputValue(), '4.25');
    assert.equal(await page.locator('#other').inputValue(), '18.60');
    assert.equal(await page.locator('#rate').inputValue(), '18');
    assert.equal(await page.locator('#margin').inputValue(), '25');
    assert.equal(await page.locator('#buffer').inputValue(), '10');
    assert.match(await page.locator('#calcstatus').innerText(), /compare several similar jobs/i);
  });

  await check('calculator rejects incomplete or invalid review transfers without applying them', async () => {
    await page.goto(base + '/calculator.html?reviewHours=4.25');
    assert.equal(await page.locator('#hours').inputValue(), '3');
    assert.equal(await page.locator('#other').inputValue(), '12');
    assert.match(await page.locator('#calcstatus').innerText(), /could not be transferred/i);
    await page.goto(base + '/calculator.html?reviewHours=-1&reviewCosts=18.60');
    assert.equal(await page.locator('#hours').inputValue(), '3');
    assert.equal(await page.locator('#other').inputValue(), '12');
    await page.goto(base + '/calculator.html?reviewHours=10001&reviewCosts=18.60');
    assert.equal(await page.locator('#hours').inputValue(), '3');
    await page.goto(base + '/calculator.html?reviewHours=4.25&reviewCosts=1000001');
    assert.equal(await page.locator('#other').inputValue(), '12');
  });

  await check('similar-job comparison requires two complete pairs and uses the median', async () => {
    await page.goto(base + '/cleaning-job-review.html');
    const summary = page.locator('#similar-job-summary');
    const transfer = page.locator('#use-similar-median');
    assert.equal(await transfer.isHidden(), true);
    await page.locator('#similar-hours-1').fill('3');
    await page.locator('#similar-costs-1').fill('10');
    assert.match(await summary.innerText(), /at least two complete/i);
    await page.locator('#similar-hours-2').fill('4');
    await page.locator('#similar-costs-2').fill('20');
    assert.equal(await transfer.isVisible(), true);
    assert.match(await summary.innerText(), /median actual time 3\.50 hours/i);
    assert.match(await summary.innerText(), /median direct expenses £15\.00/i);
    await page.locator('#similar-hours-3').fill('100');
    await page.locator('#similar-costs-3').fill('1000');
    assert.match(await summary.innerText(), /median actual time 4\.00 hours/i);
    assert.match(await summary.innerText(), /median direct expenses £20\.00/i);
    await transfer.click();
    assert.equal(await page.locator('#hours').inputValue(), '4.00');
    assert.equal(await page.locator('#other').inputValue(), '20.00');
  });

  await check('similar-job comparison rejects partial and out-of-range rows', async () => {
    await page.goto(base + '/cleaning-job-review.html');
    const transfer = page.locator('#use-similar-median');
    await page.locator('#similar-hours-1').fill('3');
    await page.locator('#similar-costs-1').fill('10');
    await page.locator('#similar-hours-2').fill('4');
    assert.equal(await transfer.isHidden(), true);
    assert.match(await page.locator('#similar-job-summary').innerText(), /enter both figures/i);
    await page.locator('#similar-costs-2').fill('20');
    assert.equal(await transfer.isVisible(), true);
    await page.locator('#similar-hours-3').fill('10001');
    await page.locator('#similar-costs-3').fill('30');
    assert.equal(await transfer.isHidden(), true);
    assert.match(await page.locator('#similar-job-summary').innerText(), /check each row/i);
  });

  await check('quote template has labelled fields, privacy disclosure, print layout and confirmed clear', async () => {
    await page.goto(base + '/cleaning-quote-template.html');
    const fields = page.locator('#quote-sheet input, #quote-sheet select, #quote-sheet textarea');
    assert.equal(await fields.count(), 20);
    assert.equal(await page.locator('label[for="site-conditions"]').innerText(), 'Pets, occupants, fragile items and site conditions');
    assert.equal(await page.locator('label[for="service-day"]').innerText(), 'Service-day arrangements and waste');
    for (let i = 0; i < await fields.count(); i++) {
      const id = await fields.nth(i).getAttribute('id');
      assert.ok(id);
      assert.equal(await page.locator('label[for="' + id + '"]').count(), 1);
    }
    const date = await page.locator('#quote-date').inputValue();
    assert.match(date, /^\d{4}-\d{2}-\d{2}$/);
    await page.locator('#business-name').fill('Example Cleaning');
    await page.locator('#customer-name').fill('Example Customer');
    await page.locator('#quoted-price').fill('125.50');
    page.once('dialog', dialog => dialog.dismiss());
    await page.getByRole('button', { name: 'Clear template' }).click();
    assert.equal(await page.locator('#business-name').inputValue(), 'Example Cleaning');
    page.once('dialog', dialog => dialog.accept());
    await page.getByRole('button', { name: 'Clear template' }).click();
    assert.equal(await page.locator('#business-name').inputValue(), '');
    assert.equal(await page.locator('#customer-name').inputValue(), '');
    assert.equal(await page.locator('#quoted-price').inputValue(), '');
    await page.emulateMedia({ media: 'print' });
    assert.equal(await page.locator('header').evaluate(el => getComputedStyle(el).display), 'none');
    assert.notEqual(await page.locator('#quote-sheet').evaluate(el => getComputedStyle(el).display), 'none');
    await page.emulateMedia({ media: 'screen' });
  });


  await check('cleaning pricing guide explains the method and links the customer journey', async () => {
    await page.goto(base + '/how-to-price-cleaning-jobs.html');
    assert.match(await page.getByRole('heading', { level: 1 }).textContent(), /Price the job/);
    assert.equal(await page.getByText('£69 ÷ (1 − 0.20) = £86.25').isVisible(), true);
    assert.equal(await page.getByText(/not net profit or take-home pay/).isVisible(), true);
    const guideText = (await page.locator('#costs').innerText()).replace(/\s+/g, ' ');
    assert.match(guideText, /£300 of monthly overheads ÷ 60 billable hours = £5 per billable hour/i);
    assert.match(guideText, /3 hours would carry a £15 overhead allowance/i);
    assert.match(guideText, /avoid counting the same overhead twice/i);
    assert.equal(await page.locator('#use-overhead').isHidden(), true);
    await page.locator('#monthly-overheads').fill('300');
    await page.locator('#monthly-billable-hours').fill('60');
    await page.locator('#job-hours').fill('3');
    await page.getByRole('button', { name: 'Calculate job overhead allowance' }).click();
    assert.match(await page.locator('#overhead-result').innerText(), /£15\.00/);
    await page.locator('#monthly-overheads').fill('450');
    await page.locator('#monthly-billable-hours').fill('75');
    await page.locator('#job-hours').fill('4');
    await page.getByRole('button', { name: 'Calculate job overhead allowance' }).click();
    assert.match(await page.locator('#overhead-result').innerText(), /£24\.00/);
    await page.locator('#monthly-overheads').fill('0');
    await page.getByRole('button', { name: 'Calculate job overhead allowance' }).click();
    assert.match(await page.locator('#overhead-result').innerText(), /£0\.00/);
    await page.locator('#monthly-overheads').fill('300');
    await page.locator('#monthly-billable-hours').fill('60');
    await page.locator('#job-hours').fill('3');
    await page.getByRole('button', { name: 'Calculate job overhead allowance' }).click();
    const transferHref = await page.locator('#use-overhead').getAttribute('href');
    assert.match(transferHref, /calculator\.html\?addOverhead=15\.00/);
    await page.getByRole('link', { name: 'Use this allowance in the calculator' }).click();
    assert.equal(await page.locator('#other').inputValue(), '27.00');
    assert.match(await page.locator('#calcstatus').innerText(), /Added £15\.00 to your existing other job costs/);
    assert.match(await page.locator('#breakdown').innerText(), /Estimated cost including reserve/);
    assert.equal(await page.locator('#calc').count(), 1);
    await page.goto(base + '/how-to-price-cleaning-jobs.html');
    await page.getByRole('link', { name: '4. Set a target margin' }).click();
    assert.equal(new URL(page.url()).hash, '#margin');
    for (const href of ['calculator.html', 'cleaning-quote-checklist.html', 'cleaning-quote-template.html', 'cleaning-job-review.html']) {
      assert.equal(await page.locator('a[href="' + href + '"]').count() > 0, true);
    }
    await page.goto(base + '/calculator.html?addOverhead=invalid');
    assert.equal(await page.locator('#other').inputValue(), '12');
    assert.equal(await page.locator('#price').innerText(), '£96.80');
    assert.match(await page.locator('#calcstatus').innerText(), /transferred overhead amount was not valid/i);
    await page.goto(base + '/calculator.html?addOverhead=1000000');
    assert.equal(await page.locator('#other').inputValue(), '12');
    assert.equal(await page.locator('#price').innerText(), '£96.80');
    assert.match(await page.locator('#calcstatus').innerText(), /combined other costs exceed the calculator limit/i);
  });

  await check('all pages expose consistent document and navigation landmarks', async () => {
    for (const name of pages) {
      await page.goto(base + '/' + name);
      assert.ok((await page.title()).trim().length > 0, name + ' must have a document title');
      assert.equal(await page.locator('main').count(), 1, name + ' must have one main landmark');
      assert.equal(await page.locator('h1').count(), 1, name + ' must have one primary heading');
      assert.equal(await page.locator('a.skip').getAttribute('href'), '#main', name + ' skip link must target main');
      assert.equal(await page.locator('main#main').count(), 1, name + ' skip link target must exist');
      assert.equal(await page.locator('nav[aria-label="Main navigation"]').count(), 1, name + ' must label main navigation');
      assert.equal(await page.locator('nav[aria-label="Footer navigation"]').count(), 1, name + ' must label footer navigation');
    }
  });

  await check('pre-launch indexing, product status and support boundaries stay explicit', async () => {
    for (const name of pages) {
      await page.goto(base + '/' + name);
      assert.equal(await page.locator('meta[name="robots"]').getAttribute('content'), 'noindex,nofollow',
        name + ' must remain excluded from indexing before launch');
    }
    await page.goto(base + '/index.html');
    assert.match(await page.locator('main').innerText(), /No paid products currently available/i);
    await page.goto(base + '/products.html');
    assert.match(await page.locator('main').innerText(), /Other tools remain in research or private testing and are not available to buy/i);
    await page.goto(base + '/faq.html');
    assert.match(await page.locator('main').innerText(), /JobDesk remains in private testing and is not available to buy/i);
    await page.goto(base + '/contact.html');
    assert.match(await page.locator('main').innerText(), /not a dedicated customer-support service/i);
    await page.goto(base + '/privacy.html');
    assert.match((await page.locator('h1').innerText()).replace(/\s+/g, ' '), /Privacy in progress/i);
    await page.goto(base + '/terms.html');
    assert.match((await page.locator('h1').innerText()).replace(/\s+/g, ' '), /Terms of use to be reviewed/i);
    await page.goto(base + '/refunds.html');
    assert.match((await page.locator('h1').innerText()).replace(/\s+/g, ' '), /Refunds and cancellations not yet applicable/i);
  });

  await check('all pages fit 768px tablet and 390px mobile viewports', async () => {
    for (const width of [768, 390]) {
      await page.setViewportSize({ width, height: 844 });
      for (const name of pages) {
        await page.goto(base + '/' + name, { waitUntil: 'domcontentloaded' });
        const widths = await page.evaluate(() => ({
          viewport: document.documentElement.clientWidth,
          content: document.documentElement.scrollWidth
        }));
        assert.ok(widths.content <= widths.viewport + 1, name + ' overflows at ' + width + 'px: ' + JSON.stringify(widths));
      }
    }
  });

  await check('mobile navigation opens and closes accessibly', async () => {
    await page.goto(base + '/index.html');
    const toggle = page.locator('.menu-toggle');
    const nav = page.locator('#primary-navigation');
    await toggle.click();
    assert.equal(await toggle.getAttribute('aria-expanded'), 'true');
    await assert.doesNotReject(() => nav.waitFor({ state: 'visible' }));
    await nav.getByRole('link', { name: 'Products' }).click();
    assert.equal(new URL(page.url()).pathname, '/products.html');
    assert.equal(await toggle.getAttribute('aria-expanded'), 'false');
  });

  await check('keyboard can reach the skip link and operate mobile navigation', async () => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(base + '/index.html');
    await page.keyboard.press('Tab');
    assert.equal(await page.evaluate(() => document.activeElement?.classList.contains('skip')), true,
      'first keyboard stop should be the skip link');
    assert.equal(await page.locator('.skip').getAttribute('href'), '#main');
    await page.keyboard.press('Tab');
    assert.equal(await page.evaluate(() => document.activeElement?.classList.contains('brand')), true,
      'brand link should follow the skip link');
    await page.keyboard.press('Tab');
    assert.equal(await page.evaluate(() => document.activeElement?.classList.contains('menu-toggle')), true,
      'mobile navigation toggle should be keyboard reachable');
    await page.keyboard.press('Enter');
    assert.equal(await page.locator('.menu-toggle').getAttribute('aria-expanded'), 'true');
    await page.keyboard.press('Tab');
    assert.equal(await page.evaluate(() => document.activeElement?.textContent.trim()), 'Products',
      'first mobile navigation link should receive keyboard focus');
    await page.keyboard.press('Enter');
    assert.equal(new URL(page.url()).pathname, '/products.html',
      'keyboard activation should navigate to Products');
    assert.equal(await page.locator('.menu-toggle').getAttribute('aria-expanded'), 'false',
      'navigation should close after selecting a link');
  });

  await check('homepage cleaning example matches calculator first-use figures', async () => {
    await page.goto(base + '/index.html');
    assert.match((await page.locator('h1').innerText()).replace(/\s+/g, ' '), /Build a clearer cleaning quote/i);
    assert.equal(await page.title(), 'Cleaning Quote Tools & Free Calculator | Calderform');
    assert.equal((await page.locator('.note-price').textContent()).trim(), '£96.80');
    const rows = await page.locator('.note-row').allTextContents();
    assert.ok(rows.some(value => /Time and labour\s*£54\.00/.test(value)));
    assert.ok(rows.some(value => /Job expenses\s*£12\.00/.test(value)));
    assert.ok(rows.some(value => /Cost reserve\s*£6\.60/.test(value)));
    assert.ok(rows.some(value => /Estimated surplus\s*£24\.20/.test(value)));
    assert.match(await page.locator('main').innerText(), /any overhead allowance/i);
  });

  await check('homepage presents the five-tool cleaning workflow clearly', async () => {
    await page.goto(base + '/index.html');
    const mainText = (await page.locator('main').innerText()).replace(/\s+/g, ' ');
    assert.match(mainText, /independent UK cleaning businesses/i);
    assert.match(mainText, /Starting with independent cleaners/i);
    assert.match(mainText, /domestic, deep-clean and end-of-tenancy cleaning businesses/i);
    assert.match(mainText, /One workflow\. Five useful tools/i);
    assert.equal(await page.locator('main .product-card').count(), 5);
    for (const href of ['calculator.html', 'how-to-price-cleaning-jobs.html', 'cleaning-quote-checklist.html', 'cleaning-quote-template.html', 'cleaning-job-review.html']) {
      assert.equal(await page.locator('main a[href="' + href + '"]').count() > 0, true, href + ' must be linked from the homepage');
    }
    assert.doesNotMatch(mainText, /Mobile valeters|Gardeners|Independent trades/);
  });
  await check('cleaning businesses are the first audience throughout the customer journey', async () => {
    await page.goto(base + '/who-its-for.html');
    assert.match(await page.locator('main').innerText(), /Calderform is starting with independent UK cleaning businesses/i);
    assert.match(await page.locator('main').innerText(), /potential future audiences, not markets Calderform currently claims to serve/i);
    await page.goto(base + '/products.html');
    const productsText = (await page.locator('main').innerText()).replace(/\s+/g, ' ');
    assert.match(productsText, /A connected set of free tools for independent UK cleaning businesses/i);
    assert.match(productsText, /Five practical tools\. One simple workflow/i);
    assert.match(productsText, /optional overhead allowance/i);
    assert.match(productsText, /24 checks · Print or save as PDF/);
    assert.match(productsText, /20 fields · Print or save as PDF/);
    assert.match(productsText, /site conditions, service-day arrangements/);
    for (const label of ['Job Pricing Calculator', 'Cleaning Pricing Guide', 'Cleaning Quote Checklist', 'Cleaning Quote Template', 'After-job Review']) {
      assert.ok(productsText.toLowerCase().includes(label.toLowerCase()), label + ' must be listed');
    }
    assert.match(productsText, /JobDesk remains in private testing and is not available to buy/i);
  });

  await check('cleaning example is the calculator first-use default', async () => {
    await page.goto(base + '/calculator.html');
    assert.equal(await page.locator('#hours').inputValue(), '3');
    assert.equal(await page.locator('label[for="other"]').innerText(), 'Other job costs and overhead allowance (£)');
    assert.match(await page.locator('#other').evaluate(el => el.parentElement.innerText), /fair share of ongoing overheads/i);
    assert.match(await page.locator('.result-explainer').innerText(), /other entered costs, any overhead allowance and reserve/i);
    assert.match(await page.locator('.result-explainer').innerText(), /other costs you have not included in the estimate/i);
    assert.equal(await page.locator('#rate').inputValue(), '18');
    assert.equal(await page.locator('#other').inputValue(), '12');
    assert.equal(await page.locator('#margin').inputValue(), '25');
    assert.equal(await page.locator('#buffer').inputValue(), '10');
    assert.equal(await page.getByRole('group', { name: 'Example cleaning job presets' }).count(), 1);
    assert.equal(await page.locator('[data-preset="domestic"]').getAttribute('aria-pressed'), 'true');
    assert.equal(await page.locator('#price').textContent(), '£96.80');
    assert.match(await page.locator('#breakdown').textContent(), /Estimated cost: £72\.60/);
    assert.match(await page.locator('#breakdown').textContent(), /Estimated surplus before unentered costs: £24\.20/);
  });

  await check('manual calculator edits clear the selected example preset', async () => {
    await page.goto(base + '/calculator.html');
    assert.equal(await page.locator('[data-preset="domestic"]').getAttribute('aria-pressed'), 'true');
    await page.locator('#hours').fill('3.5');
    assert.equal(await page.locator('[data-preset="domestic"]').getAttribute('aria-pressed'), 'false');
    assert.equal(await page.locator('#price').textContent(), '—');
  });

  await check('calculator presets match the first cleaning customer segment', async () => {
    await page.goto(base + '/calculator.html');
    const group = page.getByRole('group', { name: 'Example cleaning job presets' });
    assert.equal(await group.count(), 1);
    assert.match(await page.locator('.examples').innerText(), /illustrative only.*not market rates or recommended quotes/i);
    await page.getByRole('button', { name: 'Deep clean' }).click();
    assert.equal(await page.locator('#hours').inputValue(), '4.5');
    assert.equal(await page.locator('#other').inputValue(), '20');
    assert.equal(await page.locator('[data-preset="deep"]').getAttribute('aria-pressed'), 'true');
    await page.getByRole('button', { name: 'End-of-tenancy clean' }).click();
    assert.equal(await page.locator('#hours').inputValue(), '6');
    assert.equal(await page.locator('#other').inputValue(), '30');
    assert.equal(await page.locator('[data-preset="endOfTenancy"]').getAttribute('aria-pressed'), 'true');
    await page.getByRole('button', { name: 'Domestic clean' }).click();
    assert.equal(await page.locator('#hours').inputValue(), '3');
    assert.equal(await page.locator('[data-preset="domestic"]').getAttribute('aria-pressed'), 'true');
  });

  await check('calculator preset and three what-if scenarios', async () => {
    await page.goto(base + '/calculator.html');
    await page.getByRole('button', { name: 'Domestic clean' }).click();
    assert.equal(await page.locator('#price').textContent(), '£96.80');
    await page.getByRole('button', { name: '30 minutes longer' }).click();
    assert.match(await page.locator('#scenariooutput').textContent(), /£110\.00/);
    await page.getByRole('button', { name: '£5 more other costs' }).click();
    assert.match(await page.locator('#scenariooutput').textContent(), /£104\.14/);
    await page.getByRole('button', { name: '5 points more margin' }).click();
    assert.match(await page.locator('#scenariooutput').textContent(), /£103\.72/);
    assert.equal(await page.locator('#price').textContent(), '£96.80');
  });

  await check('quote comparison and reset behaviour', async () => {
    await page.locator('#quote').fill('100');
    assert.match(await page.locator('#comparison').textContent(), /surplus: £27\.40/);
    await page.getByRole('button', { name: 'Reset example' }).click();
    assert.equal(await page.locator('#price').textContent(), '£96.80');
    assert.equal(await page.locator('[data-preset="domestic"]').getAttribute('aria-pressed'), 'true');
    assert.equal(await page.locator('#quote').inputValue(), '');
  });

  await check('quote comparison explains the gap to the suggested target', async () => {
    await page.goto(base + '/calculator.html');
    await page.getByRole('button', { name: 'Domestic clean' }).click();
    await page.locator('#quote').fill('80');
    assert.match(await page.locator('#comparison').textContent(), /below your target price/i);
    assert.match(await page.locator('#comparison').textContent(), /£16\.80 below your suggested target/i);
    await page.locator('#quote').fill('96.80');
    assert.match(await page.locator('#comparison').textContent(), /matches your suggested target price/i);
    await page.locator('#quote').fill('100');
    assert.match(await page.locator('#comparison').textContent(), /£3\.20 above your suggested target/i);
    await page.locator('#quote').fill('72.59');
    assert.match(await page.locator('#comparison').textContent(), /£0\.01 short of covering the costs entered/i);
  });

  await check('calculator rejects out-of-range and over-precision inputs', async () => {
    await page.goto(base + '/calculator.html');
    await page.getByRole('button', { name: 'Domestic clean' }).click();
    await page.locator('#margin').fill('91');
    assert.equal(await page.locator('#margin').evaluate(el => el.validity.rangeOverflow), true);
    await page.getByRole('button', { name: 'Calculate my price' }).click();
    assert.equal(await page.locator('#price').textContent(), '—');
    await page.locator('#margin').fill('90');
    await page.locator('#hours').fill('3.001');
    assert.equal(await page.locator('#hours').evaluate(el => el.validity.stepMismatch), true);
    await page.getByRole('button', { name: 'Calculate my price' }).click();
    assert.equal(await page.locator('#price').textContent(), '—');
  });

  await check('calculator handles zero-cost and maximum-margin boundaries', async () => {
    await page.goto(base + '/calculator.html');
    await page.locator('#hours').fill('0');
    await page.locator('#rate').fill('0');
    await page.locator('#other').fill('0');
    await page.locator('#margin').fill('90');
    await page.locator('#buffer').fill('100');
    await page.getByRole('button', { name: 'Calculate my price' }).click();
    assert.equal(await page.locator('#price').textContent(), '£0.00');
    assert.match(await page.locator('#effective').textContent(), /not applicable/i);
    await page.locator('#quote').fill('0');
    assert.match(await page.locator('#comparison').textContent(), /zero price does not cover any job costs/i);
    await page.locator('#other').fill('12');
    await page.locator('#margin').fill('0');
    await page.locator('#buffer').fill('0');
    await page.getByRole('button', { name: 'Calculate my price' }).click();
    assert.equal(await page.locator('#price').textContent(), '£12.00');
    assert.match(await page.locator('#effective').textContent(), /0\.00%/);
  });

  await check('calculator rounds labour, reserve and margin safely to whole pennies', async () => {
    await page.goto(base + '/calculator.html');
    await page.locator('#hours').fill('0.01');
    await page.locator('#rate').fill('0.01');
    await page.locator('#other').fill('0');
    await page.locator('#buffer').fill('10');
    await page.locator('#margin').fill('10');
    await page.getByRole('button', { name: 'Calculate my price' }).click();
    assert.equal(await page.locator('#labour-cost').textContent(), '£0.01');
    assert.equal(await page.locator('#reserve-cost').textContent(), '£0.01');
    assert.equal(await page.locator('#price').textContent(), '£0.03');
    assert.match(await page.locator('#breakdown').textContent(), /Estimated cost including reserve: £0\.02/);
    assert.match(await page.locator('#breakdown').textContent(), /Estimated surplus before unentered costs: £0\.01/);
    await page.locator('#quote').fill('0.01');
    assert.match(await page.locator('#comparison').textContent(), /below your estimated costs/i);
    assert.match(await page.locator('#comparison').textContent(), /shortfall: £0\.01/);
  });

  await check('saved setup naming discourages storing identifiable customer details', async () => {
    await page.goto(base + '/calculator.html');
    const name = page.locator('#templatename');
    assert.equal(await name.getAttribute('aria-describedby'), 'templatename-help');
    assert.match(await page.locator('#templatename-help').textContent(), /Do not include customer names, addresses or other identifiable job details/i);
  });

  await check('cancelling overwrite, delete and clear preserves saved setups', async () => {
    await page.goto(base + '/calculator.html');
    await page.getByRole('button', { name: 'Domestic clean' }).click();
    await page.locator('#templatename').fill('QA protected');
    await page.getByRole('button', { name: 'Save setup' }).click();
    const original = await page.evaluate(() => JSON.parse(localStorage.getItem('calderform-calculator-templates-v1')));

    await page.locator('#rate').fill('22');
    await page.getByRole('button', { name: 'Calculate my price' }).click();
    await page.locator('#templatename').fill('qa protected');
    page.once('dialog', dialog => dialog.dismiss());
    await page.getByRole('button', { name: 'Save setup' }).click();
    assert.match(await page.locator('#templatestatus').textContent(), /Existing setup kept/);
    assert.deepEqual(await page.evaluate(() => JSON.parse(localStorage.getItem('calderform-calculator-templates-v1'))), original);

    page.once('dialog', dialog => dialog.dismiss());
    await page.getByRole('button', { name: 'Delete QA protected' }).click();
    assert.equal(await page.locator('#savedtemplates .saved-template').count(), 1);

    page.once('dialog', dialog => dialog.dismiss());
    await page.getByRole('button', { name: 'Clear all saved setups' }).click();
    assert.equal(await page.locator('#savedtemplates .saved-template').count(), 1);
    assert.match(await page.locator('#templatestatus').textContent(), /Saved setups kept/);
  });

  await check('saved setup survives reload and supports load, delete and clear', async () => {
    await page.getByRole('button', { name: 'Domestic clean' }).click();
    await page.locator('#templatename').fill('QA clean');
    await page.getByRole('button', { name: 'Save setup' }).click();
    assert.match(await page.locator('#savedtemplates').textContent(), /QA clean/);
    await page.reload();
    assert.match(await page.locator('#savedtemplates').textContent(), /QA clean/);
    await page.getByRole('button', { name: 'Load' }).click();
    assert.equal(await page.locator('#price').textContent(), '£96.80');
    acceptNextDialog(page);
    await page.getByRole('button', { name: 'Delete QA clean' }).click();
    assert.doesNotMatch(await page.locator('#savedtemplates').textContent(), /QA clean/);
    await page.getByRole('button', { name: 'Domestic clean' }).click();
    await page.locator('#templatename').fill('QA clear');
    await page.getByRole('button', { name: 'Save setup' }).click();
    acceptNextDialog(page);
    await page.getByRole('button', { name: 'Clear all saved setups' }).click();
    assert.equal((await page.locator('#savedtemplates').textContent()).trim(), '');
  });

  await check('saved pricing setups stay in sync across tabs', async () => {
    await page.goto(base + '/calculator.html');
    const secondPage = await page.context().newPage();
    await secondPage.goto(base + '/calculator.html');
    await page.getByRole('button', { name: 'Domestic clean' }).click();
    await page.locator('#templatename').fill('QA shared');
    await page.getByRole('button', { name: 'Save setup' }).click();
    await secondPage.locator('#savedtemplates [role="listitem"]').getByText('QA shared').waitFor();
    assert.equal(await page.locator('#savedtemplates').getAttribute('role'), 'list');
    assert.equal(await page.locator('#savedtemplates [role="listitem"]').count(), 1);

    await page.locator('#rate').fill('20');
    await page.getByRole('button', { name: 'Calculate my price' }).click();
    await page.locator('#templatename').fill('qa shared');
    await page.getByRole('button', { name: 'Save setup' }).click();
    await secondPage.locator('#savedtemplates [role="listitem"]').getByText('qa shared').waitFor();
    assert.equal(await secondPage.locator('#savedtemplates [role="listitem"]').count(), 1);

    acceptNextDialog(secondPage);
    await secondPage.getByRole('button', { name: 'Delete qa shared' }).click();
    await page.waitForFunction(() => document.querySelector('#savedtemplates').children.length === 0);

    await page.locator('#templatename').fill('QA clear');
    await page.getByRole('button', { name: 'Save setup' }).click();
    await secondPage.locator('#savedtemplates [role="listitem"]').getByText('QA clear').waitFor();
    acceptNextDialog(secondPage);
    await secondPage.getByRole('button', { name: 'Clear all saved setups' }).click();
    await page.waitForFunction(() => document.querySelector('#savedtemplates').children.length === 0);
    await secondPage.close();
  });

  await check('saved setups enforce the five-item cap and allow replacement by name', async () => {
    await page.goto(base + '/calculator.html');
    await page.getByRole('button', { name: 'Domestic clean' }).click();
    for (let i = 1; i <= 5; i++) {
      await page.locator('#templatename').fill('Setup ' + i);
      await page.getByRole('button', { name: 'Save setup' }).click();
    }
    assert.equal(await page.locator('#savedtemplates .saved-template').count(), 5);
    await page.locator('#templatename').fill('Setup 6');
    assert.equal(await page.locator('#savetemplate').isDisabled(), true);
    await page.locator('#templatename').fill('Setup 3');
    assert.equal(await page.locator('#savetemplate').isDisabled(), false);
    acceptNextDialog(page);
    await page.getByRole('button', { name: 'Save setup' }).click();
    assert.equal(await page.locator('#savedtemplates .saved-template').count(), 5);
    acceptNextDialog(page);
    await page.getByRole('button', { name: 'Clear all saved setups' }).click();
    assert.equal(await page.locator('#savedtemplates .saved-template').count(), 0);
  });

  await check('print media shows only the estimate summary', async () => {
    await page.goto(base + '/calculator.html');
    await page.getByRole('button', { name: 'Domestic clean' }).click();
    await page.emulateMedia({ media: 'print' });
    assert.equal(await page.locator('.summary-tools').evaluate(el => getComputedStyle(el).display), 'block');
    const hidden = await page.locator('.calc-panel > :not(.summary-tools)').evaluateAll(els => els.every(el => getComputedStyle(el).display === 'none'));
    assert.equal(hidden, true);
    assert.match(await page.locator('#summarytext').inputValue(), /Suggested selling price: £96\.80/);
  });

  await check('copy fallback selects the estimate when clipboard access is unavailable', async () => {
    await page.emulateMedia({ media: 'screen' });
    await page.addInitScript(() => {
      Object.defineProperty(navigator, 'clipboard', { configurable: true, get() { return undefined; } });
    });
    await page.goto(base + '/calculator.html');
    await page.getByRole('button', { name: 'Domestic clean' }).click();
    await page.getByRole('button', { name: 'Copy summary' }).click();
    await page.getByText('Automatic copying is unavailable.', { exact: false }).waitFor();
    const selection = await page.locator('#summarytext').evaluate(el => ({
      focused: document.activeElement === el,
      selected: el.selectionEnd - el.selectionStart,
      length: el.value.length
    }));
    assert.equal(selection.focused, true);
    assert.equal(selection.selected, selection.length);
  });

  await check('calculator remains usable when local storage is blocked', async () => {
    const blocked = await browser.newContext();
    await blocked.addInitScript(() => {
      Object.defineProperty(window, 'localStorage', { configurable: true, get() { throw new Error('Storage blocked by test'); } });
    });
    const blockedPage = await blocked.newPage();
    await blockedPage.goto(base + '/calculator.html');
    assert.match(await blockedPage.locator('#templatestatus').textContent(), /Saved setups are unavailable/);
    await blockedPage.getByRole('button', { name: 'Domestic clean' }).click();
    assert.equal(await blockedPage.locator('#price').textContent(), '£96.80');
    await blocked.close();
  });

  await check('calculator preserves existing setups when a storage write fails', async () => {
    const quotaContext = await browser.newContext();
    await quotaContext.addInitScript(() => {
      const key = 'calderform-calculator-templates-v1';
      const originalSetItem = Storage.prototype.setItem;
      originalSetItem.call(window.localStorage, key, JSON.stringify([
        { name: 'Existing setup', values: [3, 18, 12, 25, 10] }
      ]));
      Storage.prototype.setItem = function (name, value) {
        if (name === key) throw new DOMException('Quota exceeded', 'QuotaExceededError');
        return originalSetItem.call(this, name, value);
      };
    });
    const quotaPage = await quotaContext.newPage();
    quotaPage.on('pageerror', error => pageErrors.push(error.message));
    await quotaPage.goto(base + '/calculator.html');
    assert.match(await quotaPage.locator('#savedtemplates').textContent(), /Existing setup/);
    await quotaPage.getByRole('button', { name: 'Domestic clean' }).click();
    await quotaPage.locator('#templatename').fill('New setup');
    await quotaPage.getByRole('button', { name: 'Save setup' }).click();
    assert.match(await quotaPage.locator('#templatestatus').textContent(), /No saved changes were made/);
    assert.match(await quotaPage.locator('#savedtemplates').textContent(), /Existing setup/);
    assert.doesNotMatch(await quotaPage.locator('#savedtemplates').textContent(), /New setup/);
    await quotaContext.close();
  });

  record('no uncaught browser JavaScript errors', pageErrors.length === 0, pageErrors.join('; '));
  await context.close();
} catch (error) {
  failures.push(error.stack || error.message);
  console.error(error.stack || error.message);
} finally {
  if (browser) await browser.close();
  await new Promise(resolve => server.close(resolve));
}

console.log('\nBrowser smoke test failures: ' + failures.length);
if (failures.length) process.exit(1);
console.log('PASS: browser smoke suite completed.');
