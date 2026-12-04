#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawnSync } from 'node:child_process';

const root = path.resolve(process.argv[2] || 'multipage');
const expectedPages = [
  'index.html', 'products.html', 'calculator.html', 'approach.html',
  'who-its-for.html', 'faq.html', 'contact.html', 'privacy.html',
  'terms.html', 'refunds.html', 'cleaning-quote-checklist.html', 'cleaning-job-review.html', 'cleaning-quote-template.html', 'how-to-price-cleaning-jobs.html'
];
const errors = [];
const report = [];
const read = (file) => fs.readFileSync(file, 'utf8');
const attr = (tag, name) => {
  const pattern = '\\b' + name + '\\s*=\\s*"([^"]*)"';
  const match = tag.match(new RegExp(pattern, 'i'));
  return match ? match[1] : null;
};
const fail = (file, message) => errors.push(file + ': ' + message);
const extractFunction = (source, name) => {
  const start = source.indexOf('function ' + name + '(');
  if (start < 0) return '';
  const next = source.indexOf('\n }', start);
  return next < 0 ? source.slice(start) : source.slice(start, next + 3);
};
const requirePattern = (source, pattern, file, message) => {
  if (!pattern.test(source)) fail(file, message);
};


if (!fs.existsSync(root)) {
  console.error('Multipage directory not found: ' + root);
  process.exit(1);
}

const pageData = new Map();
for (const name of expectedPages) {
  const file = path.join(root, name);
  if (!fs.existsSync(file)) {
    fail(name, 'required page is missing');
    continue;
  }
  const html = read(file);
  const ids = [...html.matchAll(/\bid=["']([^"']+)["']/gi)].map((m) => m[1]);
  const idSet = new Set(ids);
  const duplicateIds = ids.filter((id, index) => ids.indexOf(id) !== index);
  if (duplicateIds.length) fail(name, 'duplicate IDs: ' + [...new Set(duplicateIds)].join(', '));
  const h1Count = [...html.matchAll(/<h1\b/gi)].length;
  if (h1Count !== 1) fail(name, 'expected exactly one H1, found ' + h1Count);
  const title = (html.match(/<title>([\s\S]*?)<\/title>/i) || [])[1]?.trim() || '';
  const canonical = (html.match(/<link\b[^>]*rel=["']canonical["'][^>]*>/i) || [])[0];
  const canonicalUrl = canonical ? attr(canonical, 'href') : null;
  if (!title) fail(name, 'missing title');
  if (!canonicalUrl) fail(name, 'missing canonical URL');
  if (!/<meta\b[^>]*name=["']robots["'][^>]*content=["']noindex,nofollow["']/i.test(html)) {
    fail(name, 'missing noindex,nofollow release safeguard');
  }
  if (!/<main\b[^>]*id=["']main["']/i.test(html)) fail(name, 'missing main landmark with id=main');
  const footer = (html.match(/<nav\b[^>]*class=["']footer-links["'][\s\S]*?<\/nav>/i) || [])[0] || '';
  for (const target of expectedPages) {
    if (!footer.includes('href="' + target + '"')) fail(name, 'footer missing link to ' + target);
  }
  const menu = /<button\b[^>]*class=["']menu-toggle["'][^>]*aria-controls=["']primary-navigation["']/i.test(html);
  const nav = /<nav\b[^>]*id=["']primary-navigation["']/i.test(html);
  if (!menu || !nav) fail(name, 'mobile navigation button/nav relationship is missing');
  const labelFor = new Set([...html.matchAll(/<label\b[^>]*>/gi)].map((m) => attr(m[0], 'for')).filter(Boolean));
  for (const controlMatch of html.matchAll(/<(input|textarea|select)\b[^>]*>/gi)) {
    const tag = controlMatch[0];
    const id = attr(tag, 'id');
    if (!id || (!labelFor.has(id) && !attr(tag, 'aria-label') && !attr(tag, 'aria-labelledby'))) {
      fail(name, 'form control is missing an associated label: ' + tag.slice(0, 100));
    }
  }
  for (const buttonMatch of html.matchAll(/<button\b([^>]*)>([\s\S]*?)<\/button>/gi)) {
    const attributes = buttonMatch[1];
    const visibleName = buttonMatch[2].replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
    if (!visibleName && !/\baria-label\s*=|\btitle\s*=/i.test(attributes)) {
      fail(name, 'button is missing an accessible name');
    }
  }
  for (const navMatch of html.matchAll(/<nav\b[^>]*>/gi)) {
    if (!attr(navMatch[0], 'aria-label') && !attr(navMatch[0], 'aria-labelledby')) {
      fail(name, 'navigation landmark is missing an accessible name');
    }
  }
  const headingLevels = [...html.matchAll(/<h([1-6])\b/gi)].map((m) => Number(m[1]));
  if (headingLevels.some((level, index) => index > 0 && level > headingLevels[index - 1] + 1)) {
    fail(name, 'heading levels skip a hierarchy level');
  }
  const refs = [];
  for (const tagMatch of html.matchAll(/<(?:a|link|script|img|source)\b[^>]*>/gi)) {
    const tag = tagMatch[0];
    const value = attr(tag, 'href') ?? attr(tag, 'src');
    if (value) refs.push(value);
    const srcset = attr(tag, 'srcset');
    if (srcset) {
      for (const candidate of srcset.split(',')) {
        const candidateUrl = candidate.trim().split(/\s+/, 1)[0];
        if (candidateUrl && !/^data:/i.test(candidateUrl)) refs.push(candidateUrl);
      }
    }
  }
  for (const tagMatch of html.matchAll(/<[a-z][\w:-]*\b[^>]*>/gi)) {
    const tag = tagMatch[0];
    for (const attributeName of ['aria-describedby', 'aria-labelledby', 'aria-controls', 'aria-owns']) {
      const value = attr(tag, attributeName);
      if (value) {
        for (const id of value.trim().split(/\s+/)) {
          if (!idSet.has(id)) fail(name, 'missing referenced ID "' + id + '" in ' + attributeName);
        }
      }
    }
  }
  pageData.set(name, { html, ids: idSet, title, canonicalUrl, refs });
  report.push({ page: name, title, canonicalUrl });
}

// The primary navigation may only mark a page active when its link targets that page.
for (const [name, page] of pageData) {
  const primaryNav = (page.html.match(/<nav\b[^>]*id=["']primary-navigation["'][\s\S]*?<\/nav>/i) || [])[0] || '';
  for (const match of primaryNav.matchAll(/<a\b[^>]*aria-current=["']page["'][^>]*>/gi)) {
    const href = attr(match[0], 'href');
    if (href && href.split('#')[0].split('?')[0] !== name) {
      fail(name, 'primary navigation marks the wrong page as current: ' + href);
    }
  }
}

// Keep the first-customer proposition narrow and concrete until adjacent markets are validated.
const audiencePage = pageData.get('who-its-for.html')?.html || '';
for (const phrase of ['Regular domestic cleans', 'Deep cleans', 'End-of-tenancy work', 'Solo cleaners and small teams']) {
  if (!audiencePage.includes(phrase)) fail('who-its-for.html', 'first-customer use case missing: ' + phrase);
}
if (/Possible future audiences|mobile valeters &amp; detailers|Gardeners &amp; grounds care/.test(audiencePage)) {
  fail('who-its-for.html', 'unvalidated adjacent markets are presented in the first-customer section');
}

const titles = report.map((x) => x.title);
const canonicals = report.map((x) => x.canonicalUrl);
if (new Set(titles).size !== titles.length) fail('site', 'page titles are not unique');
if (new Set(canonicals).size !== canonicals.length) fail('site', 'canonical URLs are not unique');

for (const [name, page] of pageData) {
  for (const ref of page.refs) {
    const value = ref.trim();
    if (!value || /^(?:https?:|\/\/|mailto:|tel:|data:|javascript:|blob:)/i.test(value)) continue;
    const [pathname, fragment] = value.split('#', 2);
    const cleanPath = (pathname || '').split('?')[0];
    let targetName = name;
    if (cleanPath) {
      const resolved = path.resolve(root, path.dirname(name), cleanPath);
      if (!resolved.startsWith(root + path.sep) && resolved !== root) {
        fail(name, 'local reference escapes multipage directory: ' + value);
        continue;
      }
      if (!fs.existsSync(resolved)) {
        fail(name, 'missing local reference: ' + value);
        continue;
      }
      targetName = path.basename(resolved);
    }
    if (fragment && pageData.has(targetName)) {
      let decoded = fragment;
      try { decoded = decodeURIComponent(fragment); } catch {}
      if (!pageData.get(targetName).ids.has(decoded)) fail(name, 'missing fragment target: ' + value);
    }
  }
}

const cssPath = path.join(root, 'assets', 'site.css');
const jsPath = path.join(root, 'assets', 'site.js');
if (!fs.existsSync(cssPath)) fail('assets', 'site.css is missing');
if (!fs.existsSync(jsPath)) fail('assets', 'site.js is missing');
if (fs.existsSync(cssPath) && !/@media\s*\(/i.test(read(cssPath))) fail('assets/site.css', 'no responsive media query found');
if (fs.existsSync(cssPath) && !read(cssPath).includes('#use-price-in-quote[hidden]{display:none}')) fail('assets/site.css', 'calculator quote-transfer link must respect its hidden state');
if (fs.existsSync(cssPath)) {
  const css = read(cssPath);
  const printStart = css.search(/@media\s+print\s*\{/i);
  let printBlock = '';
  if (printStart >= 0) {
    const openingBrace = css.indexOf('{', printStart);
    let depth = 0;
    for (let i = openingBrace; i < css.length; i++) {
      if (css[i] === '{') depth++;
      else if (css[i] === '}') {
        depth--;
        if (depth === 0) {
          printBlock = css.slice(openingBrace + 1, i);
          break;
        }
      }
    }
  }
  if (!printBlock || !/\.summary-tools\{[^}]*display:block!important/.test(printBlock) || !/\.calc-panel>\*:not\(\.summary-tools\)/.test(printBlock)) {
    fail('assets/site.css', 'calculator print rules must isolate and display the estimate summary');
  }
}
if (fs.existsSync(jsPath)) {
  const js = read(jsPath);
  if (!/aria-expanded/.test(js) || !/addEventListener/.test(js)) fail('assets/site.js', 'mobile menu state handling is missing');
  const temp = path.join(os.tmpdir(), 'calderform-site-' + process.pid + '.js');
  fs.writeFileSync(temp, js);
  const check = spawnSync(process.execPath, ['--check', temp], { encoding: 'utf8' });
  fs.rmSync(temp, { force: true });
  if (check.status !== 0) fail('assets/site.js', 'JavaScript syntax check failed: ' + (check.stderr || check.stdout).trim());
}

const quoteTransferPage = pageData.get('cleaning-quote-template.html')?.html || '';
if (!quoteTransferPage.includes('new URLSearchParams(window.location.search)')) fail('cleaning-quote-template.html', 'quote worksheet must accept a calculator price transfer');
if (!quoteTransferPage.includes('const validPrice=/^(?:0|[1-9]\\d{0,7})(?:\\.\\d{1,2})?$/')) fail('cleaning-quote-template.html', 'quote worksheet must validate transferred prices to two decimal places');
if (!quoteTransferPage.includes('priceField.value=amount.toFixed(2)')) fail('cleaning-quote-template.html', 'quote worksheet must format a transferred amount to two decimal places');
if (!quoteTransferPage.includes('Suggested price transferred from the calculator') || !quoteTransferPage.includes('not a confirmed quote')) fail('cleaning-quote-template.html', 'quote worksheet must disclose that a transferred estimate is not a confirmed quote');
const calculatorPage = pageData.get('calculator.html')?.html || '';
if (!calculatorPage.includes('id="use-price-in-quote"') || !calculatorPage.includes('id="use-price-in-quote" href="cleaning-quote-template.html" hidden')) fail('calculator.html', 'quote transfer link must remain hidden until an estimate is calculated');
if (!calculatorPage.includes('quotedPrice=')) fail('calculator.html', 'calculator must pass its calculated price into the quote worksheet');

const reviewPage = pageData.get('cleaning-job-review.html')?.html || '';
if (!reviewPage.includes('id="use-actuals-in-calculator"') || !reviewPage.includes("reviewHours=") || !reviewPage.includes("reviewCosts=")) fail('cleaning-job-review.html', 'actual job figures must be transferable only after review inputs are completed');
if (!reviewPage.includes('transfer.hidden=!transferValid')) fail('cleaning-job-review.html', 'review transfer action must stay hidden until both actual figures are valid');
if (!reviewPage.includes('compare several similar jobs')) fail('cleaning-job-review.html', 'review transfer must caution against changing usual assumptions from one job');
const reviewTransferCalculator = pageData.get('calculator.html')?.html || '';
if (!reviewTransferCalculator.includes("transferParams.get('reviewHours')") || !reviewTransferCalculator.includes("transferParams.get('reviewCosts')")) fail('calculator.html', 'calculator must accept reviewed actual hours and costs');
if (!reviewTransferCalculator.includes("byId('hours').value=Number(reviewHours).toFixed(2)") || !reviewTransferCalculator.includes("byId('other').value=Number(reviewCosts).toFixed(2)")) fail('calculator.html', 'calculator must load actuals into the intended estimate fields');
if (!reviewTransferCalculator.includes('Number(reviewHours)<=10000') || !reviewTransferCalculator.includes('Number(reviewCosts)<=1000000')) fail('calculator.html', 'review transfer must enforce calculator field limits');
if (fs.existsSync(cssPath) && !read(cssPath).includes('#use-actuals-in-calculator[hidden]{display:none}')) fail('assets/site.css', 'review transfer action must respect its hidden state');

const reviewComparisonPage = pageData.get('cleaning-job-review.html')?.html || '';
if (!reviewComparisonPage.includes('id="similar-job-comparison"') || !reviewComparisonPage.includes('function median(values)')) fail('cleaning-job-review.html', 'similar-job comparison must calculate a median from completed job records');
if (!reviewComparisonPage.includes('complete.length<2')) fail('cleaning-job-review.html', 'similar-job comparison must require at least two complete pairs');
if (!reviewComparisonPage.includes("link.href='calculator.html?reviewHours='")) fail('cleaning-job-review.html', 'similar-job median must transfer typical hours and costs to calculator');
if (!reviewComparisonPage.includes('hoursField.checkValidity()') || !reviewComparisonPage.includes('costsField.checkValidity()')) fail('cleaning-job-review.html', 'similar-job comparison must validate numeric field constraints');
if (!reviewComparisonPage.includes('one-off differences')) fail('cleaning-job-review.html', 'similar-job comparison must caution users to review scope and one-off differences');

const calculator = pageData.get('calculator.html');
if (calculator) {
  const html = calculator.html;
  for (const id of ['calc', 'hours', 'rate', 'other', 'margin', 'buffer', 'quote', 'comparison', 'copyestimate', 'printestimate']) {
    if (!html.includes('id="' + id + '"') && !html.includes("id='" + id + "'")) {
      fail('calculator.html', 'required calculator element missing: ' + id);
    }
  }
  const inline = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]).filter((s) => s.trim());
  for (let i = 0; i < inline.length; i++) {
    const temp = path.join(os.tmpdir(), 'calderform-calculator-' + process.pid + '-' + i + '.js');
    fs.writeFileSync(temp, inline[i]);
    const check = spawnSync(process.execPath, ['--check', temp], { encoding: 'utf8' });
    fs.rmSync(temp, { force: true });
    if (check.status !== 0) fail('calculator.html', 'inline JavaScript syntax check failed: ' + (check.stderr || check.stdout).trim());
  }
  if (!/ceilDiv\(H\*R,100n\)/.test(html) || !/ceilDiv\(cost\*10000n,10000n-M\)/.test(html)) {
    fail('calculator.html', 'expected labour and target-margin formula signatures not found');
  }
  requirePattern(html, /<label for="other">Other job costs and overhead allowance \(£\)<\/label>/, 'calculator.html', 'other-cost field must explicitly include an optional overhead allowance');
  requirePattern(html, /fair share of ongoing overheads/, 'calculator.html', 'calculator must explain how an overhead allowance can be included');
  requirePattern(html, /short of covering the costs entered/, 'calculator.html', 'quote comparison must quantify a cost shortfall');
  requirePattern(html, /below your suggested target/, 'calculator.html', 'quote comparison must quantify the gap below the target');
  requirePattern(html, /matches your suggested target price/, 'calculator.html', 'quote comparison must identify an exact target match');
  requirePattern(html, /above your suggested target/, 'calculator.html', 'quote comparison must quantify a quote above the target');
  requirePattern(html, /before any overheads, tax or other costs you have not included in the estimate/, 'calculator.html', 'surplus explanation must distinguish entered and unentered costs');
  requirePattern(html, /£5 more other costs/, 'calculator.html', 'what-if scenario must use the same other-cost terminology as the calculator field');
  requirePattern(html, /new URLSearchParams\(window\.location\.search\)/, 'calculator.html', 'calculator must accept a transferred overhead allowance');
  requirePattern(html, /Added '\+fmt\(addedPence\)\+' to your existing other job costs/, 'calculator.html', 'transferred overhead must be added to, not replace, existing direct costs');
  requirePattern(html, /existingPence\+addedPence>100000000n/, 'calculator.html', 'overhead transfer must enforce the other-cost field maximum');
  requirePattern(html, /if\(!transferApplied\)calculate\(\)/, 'calculator.html', 'invalid overhead transfers must not suppress the normal estimate calculation');
  requirePattern(html, /if\(transferNotice\)byId\('calcstatus'\)\.textContent=transferNotice/, 'calculator.html', 'overhead transfer validation must report its result after calculation');

  const persist = extractFunction(html, 'persistTemplates');
  const save = extractFunction(html, 'saveTemplate');
  const remove = extractFunction(html, 'deleteTemplate');
  const clear = extractFunction(html, 'clearTemplates');
  const render = extractFunction(html, 'renderTemplates');
  const read = extractFunction(html, 'readSavedTemplates');
  requirePattern(persist, /localStorage\.setItem\(templateKey,JSON\.stringify\(nextTemplates\)\);savedTemplates=nextTemplates;/, 'calculator.html', 'saved setups must be persisted before replacing in-memory state');
  requirePattern(persist, /catch\(error\)[\s\S]*No saved changes were made[\s\S]*return false/, 'calculator.html', 'storage write failures must preserve state and report that no changes were made');
  requirePattern(save, /const nextTemplates=savedTemplates\.slice\(\)[\s\S]*persistTemplates\(nextTemplates\)/, 'calculator.html', 'saving must use a candidate list and persist it');
  requirePattern(remove, /savedTemplates\.filter\([\s\S]*persistTemplates\(nextTemplates\)/, 'calculator.html', 'deleting must use a filtered candidate list and persist it');
  requirePattern(clear, /persistTemplates\(\[\]\)/, 'calculator.html', 'clearing must persist an empty candidate list');
  requirePattern(save, /window\.confirm\(['"][\s\S]*Replace it with these figures\?/, 'calculator.html', 'overwriting a named setup must require explicit confirmation');
  requirePattern(remove, /window\.confirm\(['"][\s\S]*This cannot be undone/, 'calculator.html', 'deleting a saved setup must require explicit confirmation');
  requirePattern(clear, /window\.confirm\(['"][\s\S]*This cannot be undone/, 'calculator.html', 'clearing saved setups must require explicit confirmation');
  requirePattern(html, /id=["']templatename-help["'][\s\S]*Do not include customer names, addresses or other identifiable job details/, 'calculator.html', 'saved setup naming must discourage storing identifiable customer details');
  requirePattern(html, /id=["']templatename["'][^>]*aria-describedby=["']templatename-help["']/, 'calculator.html', 'saved setup privacy guidance must be programmatically associated with its input');
  if (/savedTemplates\.(?:push|splice)\(/.test(save + remove + clear) || /savedTemplates\s*=\s*\[\]/.test(clear)) {
    fail('calculator.html', 'save/delete/clear must not mutate the live list before persistence succeeds');
  }
  requirePattern(render, /name\.textContent=item\.name/, 'calculator.html', 'saved setup names must be rendered as text, not HTML');
  requirePattern(read, /Array\.isArray\(parsed\)[\s\S]*values\.length===5[\s\S]*slice\(0,5\)/, 'calculator.html', 'saved setup loading must validate shape and enforce the five-item limit');

}


const checklist = pageData.get('cleaning-quote-checklist.html');
if (checklist) {
  const html = checklist.html;
  const controls = [...html.matchAll(/<input\b[^>]*type=["']checkbox["'][^>]*>/gi)].map((m) => m[0]);
  const labels = new Set([...html.matchAll(/<label\b[^>]*for=["']([^"']+)["']/gi)].map((m) => m[1]));
  if (controls.length !== 24) fail('cleaning-quote-checklist.html', 'expected 24 checklist items, found ' + controls.length);
  for (const phrase of ['pets, occupants, alarms', 'fragile items, delicate finishes', 'arrival window', 'who removes or disposes of waste', 'how the customer accepts the quote']) {
    if (!html.toLowerCase().includes(phrase.toLowerCase())) fail('cleaning-quote-checklist.html', 'missing practical quote check: ' + phrase);
  }
  for (const tag of controls) {
    const id = attr(tag, 'id');
    if (!id || !labels.has(id)) fail('cleaning-quote-checklist.html', 'checklist checkbox is missing an associated label: ' + tag);
  }
  if (!/id=["']print-checklist["'][\s\S]*window\.print\(\)/.test(html)) fail('cleaning-quote-checklist.html', 'print/save PDF action is missing');
  if (!/id=["']clear-checklist["'][\s\S]*window\.confirm/.test(html)) fail('cleaning-quote-checklist.html', 'clear action must require confirmation');
  if (/<form\b/i.test(html)) fail('cleaning-quote-checklist.html', 'checklist must not submit user entries');
  if (!/@media print[\s\S]*?\.checklist-items/.test(html)) fail('cleaning-quote-checklist.html', 'print layout rules are missing');
}


const review = pageData.get('cleaning-job-review.html');
if (review) {
  const html = review.html;
  const controls = [...html.matchAll(/<(?:input|select|textarea)\b[^>]*>/gi)].map((m) => m[0]);
  const labels = new Set([...html.matchAll(/<label\b[^>]*for=["']([^"']+)["']/gi)].map((m) => m[1]));
  if (controls.length !== 11) fail('cleaning-job-review.html', 'expected 11 labelled worksheet fields, found ' + controls.length);
  for (const tag of controls) {
    const id = attr(tag, 'id');
    if (!id || !labels.has(id)) fail('cleaning-job-review.html', 'worksheet field is missing an associated label: ' + tag);
  }
  if (/<form\b/i.test(html)) fail('cleaning-job-review.html', 'worksheet must not submit user entries');
  if (/localStorage|sessionStorage|fetch\s*\(|XMLHttpRequest/i.test(html)) fail('cleaning-job-review.html', 'worksheet must not store or transmit user entries');
  if (!/id=["']print-review["'][\s\S]*window\.print\(\)/.test(html)) fail('cleaning-job-review.html', 'print/save PDF action is missing');
  if (!/id=["']clear-review["'][\s\S]*window\.confirm/.test(html)) fail('cleaning-job-review.html', 'clear action must require confirmation');
  if (!/Avoid customer names, addresses or other identifying details/.test(html)) fail('cleaning-job-review.html', 'privacy minimisation guidance is missing');
  requirePattern(html, /Include travel, setup, working, packing and job-related administration/, 'cleaning-job-review.html', 'review time guidance must match the calculator time definition');
  requirePattern(html, /id="estimated-hours"[^>]*step="0\.01"/, 'cleaning-job-review.html', 'estimated hours must allow hundredth-hour precision');
  requirePattern(html, /id="actual-hours"[^>]*step="0\.01"/, 'cleaning-job-review.html', 'actual hours must allow hundredth-hour precision');
  requirePattern(html, /id="review-adjustment"/, 'cleaning-job-review.html', 'next-estimate adjustment guidance output is missing');
  requirePattern(html, /similar scope and conditions/, 'cleaning-job-review.html', 'adjustment guidance must be limited to comparable jobs');
  requirePattern(html, /Do not reduce the allowance based on one job/, 'cleaning-job-review.html', 'single-job underestimates must not trigger automatic reductions');
}


const quoteTemplate = pageData.get('cleaning-quote-template.html');
if (quoteTemplate) {
  const html = quoteTemplate.html;
  const controls = [...html.matchAll(/<(?:input|select|textarea)\b[^>]*>/gi)].map((m) => m[0]);
  const labels = new Set([...html.matchAll(/<label\b[^>]*for=["']([^"']+)["']/gi)].map((m) => m[1]));
  if (controls.length !== 20) fail('cleaning-quote-template.html', 'expected 20 labelled quote fields, found ' + controls.length);
  for (const phrase of ['Pets, occupants, fragile items and site conditions', 'Service-day arrangements and waste']) {
    if (!html.includes(phrase)) fail('cleaning-quote-template.html', 'missing quote detail field: ' + phrase);
  }
  for (const tag of controls) {
    const id = attr(tag, 'id');
    if (!id || !labels.has(id)) fail('cleaning-quote-template.html', 'quote field is missing an associated label: ' + tag);
  }
  if (/<form\b/i.test(html)) fail('cleaning-quote-template.html', 'quote worksheet must not submit user entries');
  if (/localStorage|sessionStorage|fetch\s*\(|XMLHttpRequest/i.test(html)) fail('cleaning-quote-template.html', 'quote worksheet must not store or transmit user entries');
  if (!/id=["']print-quote["'][\s\S]*window\.print\(\)/.test(html)) fail('cleaning-quote-template.html', 'print/save PDF action is missing');
  if (!/id=["']clear-quote["'][\s\S]*window\.confirm/.test(html)) fail('cleaning-quote-template.html', 'clear action must require confirmation');
  if (!/VAT wording to review/.test(html) || !/does not calculate VAT/.test(html)) fail('cleaning-quote-template.html', 'VAT limitation must be explicit');
  if (!/does not save, submit or send them to Calderform/.test(html)) fail('cleaning-quote-template.html', 'entry handling disclosure is missing');
}


const pricingGuide = pageData.get('how-to-price-cleaning-jobs.html');
if (pricingGuide) {
  const html = pricingGuide.html;
  for (const id of ['scope', 'time', 'costs', 'margin', 'quote', 'review']) {
    if (!html.includes('id="' + id + '"')) fail('how-to-price-cleaning-jobs.html', 'missing pricing guide section: ' + id);
  }
  for (const id of ['overhead-calculator', 'overhead-form', 'monthly-overheads', 'monthly-billable-hours', 'job-hours', 'overhead-result']) {
    if (!html.includes('id="' + id + '"')) fail('how-to-price-cleaning-jobs.html', 'missing overhead calculator element: ' + id);
  }
  requirePattern(html, /ceilDiv\(monthlyPence\*jobHundredths,billableHundredths\)/, 'how-to-price-cleaning-jobs.html', 'overhead allocation must round up to whole pennies');
  requirePattern(html, /Other job costs and overhead allowance/, 'how-to-price-cleaning-jobs.html', 'overhead result must identify the correct calculator field');
  requirePattern(html, /id="use-overhead"[^>]*href="calculator\.html"[^>]*hidden/, 'how-to-price-cleaning-jobs.html', 'overhead transfer action must be hidden until a calculation is made');
  requirePattern(html, /calculator\.html\?addOverhead=/, 'how-to-price-cleaning-jobs.html', 'overhead allowance must transfer to the calculator without manual re-entry');
  for (const phrase of ['£69 ÷ (1 − 0.20) = £86.25', 'not net profit or take-home pay', 'not recommended UK rates', 'overheads', 'billable hours', '£300 of monthly overheads', 'avoid counting the same overhead twice', 'Other job costs and overhead allowance']) {
    if (!html.includes(phrase)) fail('how-to-price-cleaning-jobs.html', 'missing or unclear pricing guidance: ' + phrase);
  }
  for (const target of ['calculator.html', 'cleaning-quote-checklist.html', 'cleaning-quote-template.html', 'cleaning-job-review.html']) {
    if (!html.includes('href="' + target + '"')) fail('how-to-price-cleaning-jobs.html', 'missing customer journey link: ' + target);
  }
  if (!/<h1\b/i.test(html) || !/aria-label=["']On this page["']/.test(html)) fail('how-to-price-cleaning-jobs.html', 'guide heading or contents navigation is missing');
}

const productsPage = pageData.get('products.html');
if (productsPage) {
  const productsHtml = productsPage.html;
  requirePattern(productsHtml, /24 checks · Print or save as PDF/, 'products.html', 'products card must show the expanded 24-point checklist');
  requirePattern(productsHtml, /20 fields · Print or save as PDF/, 'products.html', 'products card must show the expanded 20-field quote template');
  requirePattern(productsHtml, /site conditions, service-day arrangements/, 'products.html', 'quote template description must reflect the added fields');
}

const faq = pageData.get('faq.html');
if (faq) {
  const html = faq.html;
  requirePattern(html, /How do I include business overheads\?/, 'faq.html', 'FAQ must explain overhead allocation');
  requirePattern(html, /Other job costs and overhead allowance/, 'faq.html', 'FAQ must point to the correct calculator field');
  requirePattern(html, /how-to-price-cleaning-jobs\.html#costs/, 'faq.html', 'FAQ must link to the overhead allocation guide section');
}


console.log('Calderform multipage static audit');
console.log('Pages checked: ' + pageData.size + '/' + expectedPages.length);
for (const item of report) console.log('PASS ' + item.page + ' — ' + item.title);
if (errors.length) {
  console.error('\nFAILURES (' + errors.length + ')');
  for (const error of errors) console.error(' - ' + error);
  process.exit(1);
}
console.log('\nPASS: metadata, local references, page structure, footer links, mobile navigation, CSS responsiveness, JavaScript syntax and saved-setup persistence safeguards.');
