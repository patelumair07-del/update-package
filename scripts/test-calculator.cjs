const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const html = fs.readFileSync("index.html", "utf8");
const netlifyConfig = fs.readFileSync("netlify.toml", "utf8");
const publishedHtml = fs.readFileSync("public/index.html", "utf8");
const robots = fs.readFileSync("public/robots.txt", "utf8");
const sitemap = fs.readFileSync("public/sitemap.xml", "utf8");
const favicon = fs.readFileSync("public/favicon.svg", "utf8");
const open = html.lastIndexOf("<script>");
const close = html.lastIndexOf("</script>");
assert.ok(open >= 0 && close > open, "homepage should contain its calculator script");
const source = html.slice(open + 8, close);

class Element {
  constructor(id, value = "") {
    this.id = id;
    this._value = String(value);
    this.defaultValue = String(value);
    this.textContent = "";
    this.disabled = false;
    this.dataset = {};
    this.attributes = {};
    this.listeners = {};
    this.validity = { badInput: false };
  }
  get value() { return this._value; }
  set value(value) { this._value = String(value); }
  addEventListener(type, callback) { (this.listeners[type] ||= []).push(callback); }
  dispatch(type, extra = {}) {
    const event = { preventDefault() {}, ...extra };
    for (const callback of this.listeners[type] || []) callback.call(this, event);
  }
  setAttribute(name, value) { this.attributes[name] = String(value); }
  focus() {}
  select() {}
  get valueAsNumber() { return this.value.trim() === "" ? NaN : Number(this.value); }
  checkValidity() {
    if (this.value.trim() === "") return false;
    const n = this.valueAsNumber;
    if (!Number.isFinite(n)) return false;
    if (this.min !== undefined && n < Number(this.min)) return false;
    if (this.max !== undefined && n > Number(this.max)) return false;
    if (this.step !== undefined && Math.abs(n / Number(this.step) - Math.round(n / Number(this.step))) > 1e-7) return false;
    return true;
  }
}

const defaults = { hours: 4, rate: 20, other: 20, margin: 20, buffer: 0, quote: "" };
const elements = Object.fromEntries(Object.entries(defaults).map(([id, value]) => [id, new Element(id, value)]));
for (const [id, min, max, step] of [
  ["hours", 0, 10000, 0.01], ["rate", 0, 100000, 0.01],
  ["other", 0, 1000000, 0.01], ["margin", 0, 90, 0.01],
  ["buffer", 0, 100, 0.01], ["quote", 0, 25000000000, 0.01]
]) Object.assign(elements[id], { min, max, step });

const form = new Element("calc");
elements.calc = form;
form.checkValidity = () => ["hours", "rate", "other", "margin", "buffer"].every(id => elements[id].checkValidity());
form.reportValidity = () => {};
const ids = ["calcstatus", "price", "breakdown", "labour-cost", "other-cost", "reserve-cost",
  "effective", "summarytext", "copyestimate", "printestimate", "summarystatus", "comparison", "year"];
for (const id of ids) if (!elements[id]) elements[id] = new Element(id);
elements.copyestimate.disabled = true;
elements.printestimate.disabled = true;

// The proposed-price field is optional in the real HTML form. Native browser
// constraint validation treats an empty optional number input as valid.
elements.quote.checkValidity = function () {
  if (this.value.trim() === "") return true;
  return Element.prototype.checkValidity.call(this);
};

const names = ["cleaning", "detailing", "freelance"];
const presetButtons = names.map(name => { const e = new Element(name); e.dataset.preset = name; return e; });
const presetLinks = names.map(name => { const e = new Element(name); e.dataset.loadPreset = name; return e; });
const document = {
  getElementById(id) { return elements[id]; },
  querySelectorAll(selector) {
    if (selector === "[data-preset]") return presetButtons;
    if (selector === "[data-load-preset]") return presetLinks;
    return [];
  }
};
const navigator = { clipboard: { writeText: async () => {} } };
const window = { print() {} };
vm.runInNewContext(source, { document, navigator, window, Intl, BigInt, Number, Math, String, Error });

const tests = [];
function test(name, fn) { fn(); tests.push(name); }
test("Netlify deploy config sets a restrictive Content Security Policy", () => {
  assert.ok(netlifyConfig.includes("Content-Security-Policy ="), "CSP header should be configured");
  for (const directive of ["default-src 'self'", "base-uri 'self'", "object-src 'none'", "frame-ancestors 'none'", "form-action 'self'", "script-src 'self' 'unsafe-inline'", "style-src 'self' 'unsafe-inline'", "connect-src 'self'"]) {
    assert.ok(netlifyConfig.includes(directive), "CSP should include " + directive);
  }
});
test("Netlify deploy config disables unused camera, microphone and location permissions", () => {
  assert.ok(netlifyConfig.includes('Permissions-Policy = "camera=(), microphone=(), geolocation=()"'));
});
test("homepage heading outline does not skip from H1 to H3", () => {
  const headings = [...html.matchAll(/<h([1-6])\b[^>]*>/gi)].map(match => Number(match[1]));
  const firstH1 = headings.indexOf(1);
  assert.notEqual(firstH1, -1, "homepage should contain an H1");
  const nextHeading = headings.slice(firstH1 + 1).find(level => level > 1);
  assert.equal(nextHeading, 2, "first heading after the H1 should be an H2");
});
test("calculator explicitly prompts users to include regular overheads", () => {
  assert.match(html, /Products, travel, overheads and other costs/);
  assert.match(html, /fair share of regular overheads/);
});
test("calculator explains that surplus is not take-home pay or guaranteed profit", () => {
  assert.match(html, /hourly value of time is treated as a job cost/i);
  assert.match(html, /estimated surplus is not take-home pay or guaranteed profit/i);
  assert.match(html, /before tax and any costs you have not included/i);
});
test("homepage form controls have associated labels", () => {
  const controls = [...html.matchAll(/<(?:input|textarea|select)\b[^>]*>/gi)].map(match => match[0]);
  const labelTargets = [...html.matchAll(/<label\b[^>]*for="([^"]+)"/gi)].map(match => match[1]);
  for (const control of controls) {
    const id = (control.match(/\bid="([^"]+)"/i) || [])[1];
    assert.ok(id, "every form control should have an id");
    assert.ok(labelTargets.includes(id), "form control " + id + " should have an associated label");
  }
});
test("homepage has unique IDs and no broken in-page links", () => {
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  assert.equal(new Set(ids).size, ids.length, "IDs should be unique");
  const missing = [...html.matchAll(/href="#([^"]+)"/g)].map(match => match[1]).filter(id => !ids.includes(id));
  assert.deepEqual([...new Set(missing)], [], "in-page links should point to existing IDs");
});
test("calculator feedback opens a pre-addressed email without attaching calculation data", () => {
  assert.match(html, /<a class="small-btn" href="mailto:calderform\.digital@gmail\.com\?subject=Job%20Pricing%20Calculator%20feedback&amp;body=/);
  assert.match(html, /Email calculator feedback/);
  assert.match(html, /Your calculation is not attached or sent automatically\./);
  assert.match(html, /Please%20do%20not%20include%20customer%20records%20or%20sensitive%20information\./);
  const feedbackLink = html.match(/<a class="small-btn" href="(mailto:[^"]+)"[^>]*>Email calculator feedback<\/a>/);
  assert.ok(feedbackLink, "feedback link should be a static email link");
  assert.doesNotMatch(feedbackLink[1], /(?:hours|rate|margin|quote)=/i, "calculation fields must not be encoded into the email link");
});
test("keyboard users receive visible focus indicators", () => {
  assert.match(html, /a:focus-visible,button:focus-visible,input:focus-visible/);
  assert.match(html, /outline:\s*3px solid/);
});
test("read-only estimate textarea has a visible keyboard focus indicator", () => {
  assert.match(html, /textarea:focus-visible/);
  assert.match(html, /a:focus-visible,button:focus-visible,input:focus-visible,textarea:focus-visible,summary:focus-visible/);
});
test("reduced-motion preference disables non-essential animation", () => {
  assert.match(html, /prefers-reduced-motion:\s*reduce/);
  assert.match(html, /animation:none!important/);
  assert.match(html, /scroll-behavior:auto/);
});
test("calculation and comparison feedback use polite live regions", () => {
  assert.match(html, /id="result" aria-live="polite"/);
  assert.match(html, /id="calcstatus" class="status" role="status"/);
  assert.match(html, /id="comparison" role="status" aria-live="polite"/);
});
function setValues(values) {
  for (const [id, value] of Object.entries(values)) {
    elements[id].value = String(value);
    form.dispatch("input");
  }
}
function submit() { form.dispatch("submit"); }

test("default inputs produce £125.00 and show estimated margin after reserve", () => {
  assert.equal(elements.price.textContent, "£125.00");
  assert.equal(elements.effective.textContent, "Estimated margin after reserve: 20.00%");
  assert.match(elements.summarytext.value, /Estimated margin after reserve: 20.00%/);
});
test("generated estimate summary uses real line breaks", () => {
  const summary = elements.summarytext.value;
  assert.ok(summary.startsWith("CALDERFORM — JOB PRICE ESTIMATE"));
  assert.ok(summary.includes("\n"), "summary should contain actual line breaks");
  assert.ok(!summary.includes("\\n"), "summary should not contain literal backslash-n text");
  assert.match(summary, /Estimated surplus before tax and unlisted costs:/);
  assert.match(elements.breakdown.textContent, /Estimated surplus before tax and unlisted costs:/);
});
test("cleaning preset produces £96.80 and updates its pressed state", () => { presetButtons[0].dispatch("click"); assert.equal(elements.price.textContent, "£96.80"); assert.equal(presetButtons[0].attributes["aria-pressed"], "true"); });
test("detailing preset produces £110.00", () => { presetButtons[1].dispatch("click"); assert.equal(elements.price.textContent, "£110.00"); });
test("freelance preset produces £224.00", () => { presetButtons[2].dispatch("click"); assert.equal(elements.price.textContent, "£224.00"); });
test("zero-cost and zero-margin boundary produces £0.00", () => {
  setValues({ hours: 0, rate: 0, other: 0, margin: 0, buffer: 0 }); submit();
  assert.equal(elements.price.textContent, "£0.00");
});
test("zero-price estimate summary reports a not-applicable margin instead of NaN", () => {
  setValues({ hours: 0, rate: 0, other: 0, margin: 0, buffer: 0 }); submit();
  assert.match(elements.summarytext.value, /Estimated margin after reserve: not applicable/);
  assert.doesNotMatch(elements.summarytext.value, /NaN/);
});
test("one-penny cost rounds correctly", () => {
  setValues({ hours: 0, rate: 0, other: 0.01, margin: 0, buffer: 0 }); submit();
  assert.equal(elements.price.textContent, "£0.01");
});
test("90% margin boundary remains finite", () => {
  setValues({ hours: 1, rate: 10, other: 0, margin: 90, buffer: 0 }); submit();
  assert.equal(elements.price.textContent, "£100.00");
});
test("manual edits clear preset selection and disable stale-result actions", () => {
  elements.hours.value = "2"; form.dispatch("input");
  assert.equal(elements.price.textContent, "—");
  assert.ok(presetButtons.every(button => button.attributes["aria-pressed"] === "false"));
  assert.equal(elements.copyestimate.disabled, true);
  assert.equal(elements.printestimate.disabled, true);
});
test("reset restores defaults and recalculates", () => {
  form.dispatch("reset");
  assert.equal(elements.price.textContent, "£125.00");
  assert.equal(elements.hours.value, "4");
});
test("optional blank proposed price shows the correct prompt", () => {
  elements.quote.value = "";
  elements.quote.dispatch("input");
  assert.equal(elements.comparison.textContent, "Enter a proposed price to compare.");
});
test("proposed-price comparison uses the current estimate and becomes stale after edits", () => {
  elements.quote.value = "150";
  elements.quote.dispatch("input");
  assert.match(elements.comparison.textContent, /meets or exceeds your estimated target price/);
  elements.hours.value = "2";
  form.dispatch("input");
  assert.equal(elements.comparison.textContent, "Calculate your updated estimate before comparing a price.");
  form.dispatch("reset");
});
test("invalid margin is rejected without replacing last valid result", () => {
  elements.margin.value = "91"; submit();
  assert.equal(elements.price.textContent, "£125.00");
});

test("fractional labour below one penny rounds up to one penny", () => {
  setValues({ hours: 0.01, rate: 0.01, other: 0, margin: 0, buffer: 0 }); submit();
  assert.equal(elements["labour-cost"].textContent, "£0.01");
  assert.equal(elements.price.textContent, "£0.01");
});
test("100% contingency reserve doubles a one-penny base cost", () => {
  setValues({ hours: 0, rate: 0, other: 0.01, margin: 0, buffer: 100 }); submit();
  assert.equal(elements["reserve-cost"].textContent, "£0.01");
  assert.equal(elements.price.textContent, "£0.02");
});
test("proposed price below estimated costs reports a shortfall", () => {
  form.dispatch("reset");
  elements.quote.value = "99.99"; elements.quote.dispatch("input");
  assert.match(elements.comparison.textContent, /below your estimated costs/);
  assert.match(elements.comparison.textContent, /shortfall: £0.01/);
});
test("proposed price covering costs but below target is distinguished", () => {
  form.dispatch("reset");
  elements.quote.value = "110"; elements.quote.dispatch("input");
  assert.match(elements.comparison.textContent, /covers estimated costs, but is below your target price/);
});
test("proposed price equal to target is accepted", () => {
  form.dispatch("reset");
  elements.quote.value = "125"; elements.quote.dispatch("input");
  assert.match(elements.comparison.textContent, /meets or exceeds your estimated target price/);
});
test("zero proposed price reports no cost coverage", () => {
  form.dispatch("reset");
  elements.quote.value = "0"; elements.quote.dispatch("input");
  assert.match(elements.comparison.textContent, /A zero price does not cover any job costs/);
});



test("negative hours are rejected without replacing the last valid estimate", () => {
  form.dispatch("reset");
  const last = elements.price.textContent;
  elements.hours.value = "-1";
  submit();
  assert.equal(elements.price.textContent, last);
});
test("hours above the configured maximum are rejected", () => {
  form.dispatch("reset");
  const last = elements.price.textContent;
  elements.hours.value = "10000.01";
  submit();
  assert.equal(elements.price.textContent, last);
});
test("non-numeric input is rejected", () => {
  form.dispatch("reset");
  const last = elements.price.textContent;
  elements.hours.value = "not-a-number";
  submit();
  assert.equal(elements.price.textContent, last);
});
test("fractional values that violate the 0.01 step are rejected", () => {
  form.dispatch("reset");
  const last = elements.price.textContent;
  elements.hours.value = "1.001";
  submit();
  assert.equal(elements.price.textContent, last);
});
test("proposed quote rejects negative and over-precision values", () => {
  form.dispatch("reset");
  elements.quote.value = "-1";
  elements.quote.dispatch("input");
  assert.match(elements.comparison.textContent, /Enter a valid non-negative price/);
  elements.quote.value = "10.123";
  elements.quote.dispatch("input");
  assert.match(elements.comparison.textContent, /Enter a valid non-negative price/);
});
test("maximum allowed inputs remain finite and calculate exactly", () => {
  setValues({ hours: 10000, rate: 100000, other: 1000000, margin: 90, buffer: 100 });
  submit();
  assert.equal(elements.price.textContent, "£20,020,000,000.00");
});
test("reset clears a previously entered proposed quote", () => {
  form.dispatch("reset");
  elements.quote.value = "150";
  elements.quote.dispatch("input");
  form.dispatch("reset");
  assert.equal(elements.quote.value, "");
  assert.equal(elements.price.textContent, "£125.00");
});

test("single public product is presented in a balanced responsive grid", () => {
  assert.ok(html.includes(".product-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr));gap:16px;max-width:760px}"));
  assert.ok(html.includes("<h3>Job Pricing Calculator</h3>"));
  assert.ok(html.includes("currently our only public product"));
});
test("product grid can expand naturally when more products become available", () => {
  assert.ok(html.includes("repeat(auto-fit,minmax(min(100%,340px),1fr))"));
});
test("published homepage matches the canonical source exactly", () => {
  assert.equal(publishedHtml, html, "public/index.html must be generated from the tested root source");
});
test("canonical and Open Graph URLs use the Calderform hostname", () => {
  assert.equal([...html.matchAll(/<link rel="canonical" href="([^"]+)"/g)].length, 1);
  assert.match(html, /<link rel="canonical" href="https:\/\/calderform\.netlify\.app\/">/);
  assert.match(html, /<meta property="og:url" content="https:\/\/calderform\.netlify\.app\/">/);
  assert.doesNotMatch(html, /update-package\.netlify\.app/);
});
test("robots and sitemap publish one canonical homepage", () => {
  assert.match(robots, /^User-agent: \*\nAllow: \/\n\nSitemap: https:\/\/calderform\.netlify\.app\/sitemap\.xml\n$/);
  assert.match(sitemap, /<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">/);
  assert.equal([...sitemap.matchAll(/<loc>/g)].length, 1);
  assert.match(sitemap, /<loc>https:\/\/calderform\.netlify\.app\/<\/loc>/);
  assert.doesNotMatch(sitemap, /update-package\.netlify\.app/);
});
test("published favicon is validly referenced", () => {
  assert.match(html, /<link rel="icon" type="image\/svg\+xml" href="\/favicon\.svg">/);
  assert.match(favicon, /<svg\b/);
  assert.match(favicon, /<\/svg>/);
});
test("public catalogue contains only the free calculator, not internal concepts", () => {
  const section = html.match(/<section class="section product-section" id="tools">([\s\S]*?)<\/section>/);
  assert.ok(section, "public product section should exist");
  assert.equal([...section[1].matchAll(/<article class="product-card\b/g)].length, 1);
  assert.match(section[1], /<h3>Job Pricing Calculator<\/h3>/);
  assert.doesNotMatch(html, /\b(?:JobDesk|Job Scope & Change Pack|Quote Follow-up Tracker|Job Cost Review Sheet|TaxDesk|ParcelDesk)\b/i);
});
test("public contact links use the approved Calderform mailbox only", () => {
  assert.match(html, /mailto:calderform\.digital@gmail\.com/);
  assert.doesNotMatch(html, /patel\.umair07@gmail\.com/i);
});
test("calculator source does not store or transmit entered figures", () => {
  assert.doesNotMatch(source, /\b(?:fetch|XMLHttpRequest|sendBeacon|localStorage|sessionStorage)\b/);
  assert.doesNotMatch(html, /<form\b[^>]*\baction=/i);
  assert.doesNotMatch(html, /<script\b[^>]*\bsrc=/i);
});
test("single-product layout has a one-column mobile fallback", () => {
  assert.match(html, /@media\s*\(max-width:\s*680px\)[\s\S]*?\.product-grid\{grid-template-columns:1fr\}/);
});
test("small text colour pairs meet WCAG AA contrast in their intended backgrounds", () => {
  const linear = value => { const channel = parseInt(value, 16) / 255; return channel <= 0.04045 ? channel / 12.92 : Math.pow((channel + 0.055) / 1.055, 2.4); };
  const luminance = hex => { const value = hex.replace("#", ""); return 0.2126 * linear(value.slice(0,2)) + 0.7152 * linear(value.slice(2,4)) + 0.0722 * linear(value.slice(4,6)); };
  const contrast = (foreground, background) => { const values = [luminance(foreground), luminance(background)].sort((a,b) => b-a); return (values[0] + 0.05) / (values[1] + 0.05); };
  const pairs = [
    ["eyebrow on page paper", "#526d58", "#f5f5ef"],
    ["eyebrow on calculator section", "#526d58", "#e9eee4"],
    ["eyebrow on product section", "#526d58", "#f0f0e8"],
    ["point number on white", "#596c60", "#fffefa"],
    ["field help on white", "#65766a", "#fffefa"],
    ["price-card label on white", "#596c60", "#fffefa"],
    ["sample label on white", "#65766a", "#fffefa"],
    ["product availability on white", "#596c60", "#fffefa"],
    ["math arrow on white", "#596c60", "#fffefa"],
    ["principles eyebrow on dark", "#d8f27b", "#122c26"],
    ["featured product availability on dark", "#d8f27b", "#122c26"]
  ];
  for (const [name, foreground, background] of pairs) assert.ok(contrast(foreground, background) >= 4.5, name + " is below 4.5:1");
  assert.match(html, /\.eyebrow\{[^}]*color:#526d58\}/);
  assert.match(html, /\.principles \.eyebrow\{color:var\(--lime\)\}/);
  assert.match(html, /\.point-num\{[^}]*color:#596c60/);
  assert.match(html, /\.field-help\{[^}]*color:#65766a/);
  assert.match(html, /\.price-card-top\{[^}]*color:#596c60/);
  assert.match(html, /\.price-card \.sample-label\{[^}]*color:#65766a/);
  assert.match(html, /\.product-card \.availability\{[^}]*color:#596c60/);
  assert.match(html, /\.math-arrow\{color:#596c60\}/);
});
test("10,000 deterministic input combinations preserve exact penny-rounding invariants", () => {
  let state = 0x5eed1234;
  const next = () => { state = (Math.imul(state, 1664525) + 1013904223) >>> 0; return state; };
  const ceil = (a, b) => (a + b - 1n) / b;
  const displayedPence = () => BigInt(elements.price.textContent.replace(/[^0-9]/g, ""));
  for (let i = 0; i < 10000; i++) {
    const H = BigInt(1 + (next() % 1000000));
    const R = BigInt(next() % 10000001);
    const O = BigInt(next() % 100000001);
    const M = BigInt(next() % 9001);
    const B = BigInt(next() % 10001);
    const labour = ceil(H * R, 100n);
    const base = labour + O;
    const cost = ceil(base * (10000n + B), 10000n);
    const expected = ceil(cost * 10000n, 10000n - M);
    setValues({ hours: Number(H) / 100, rate: Number(R) / 100, other: Number(O) / 100, margin: Number(M) / 100, buffer: Number(B) / 100 });
    submit();
    assert.equal(displayedPence(), expected, "formula mismatch at deterministic case " + i);
  }
});
test("public privacy, tax-scope and complaints disclosures remain explicit", () => {
  assert.match(html, /does not determine VAT or tax obligations/i);
  assert.match(html, /does not save or send your job details/i);
  assert.match(html, /Hosting providers may process technical request information/i);
  assert.match(html, /not financial, accounting or tax advice/i);
  assert.match(html, /privacy questions or complaints/i);
  assert.match(html, /No response time is guaranteed/i);
  const mailboxes = [...html.matchAll(/mailto:([^?" ]+)/g)].map(match => match[1]);
  assert.ok(mailboxes.length >= 3, "enquiry and calculator-feedback routes should remain available");
  assert.ok(mailboxes.every(address => address === "calderform.digital@gmail.com"), "all public mail routes must use the approved business mailbox");
});

test("homepage has one H1 and complete semantic page landmarks", () => {
  assert.equal([...html.matchAll(/<h1\b/gi)].length, 1, "homepage should have exactly one H1");
  assert.match(html, /<header\b[^>]*class="site-header"/);
  assert.match(html, /<main\b[^>]*id="main-content"/);
  assert.match(html, /<footer\b[^>]*class="site-footer"/);
});
test("calculator fields retain explicit numeric constraints and required state", () => {
  for (const [id, min, max] of [
    ["hours", "0", "10000"], ["rate", "0", "100000"], ["other", "0", "1000000"],
    ["margin", "0", "90"], ["buffer", "0", "100"]
  ]) {
    const field = html.match(new RegExp('<(?:input|textarea)\\b(?=[^>]*\\bid="' + id + '")[^>]*>'));
    assert.ok(field, id + " control should exist");
    assert.match(field[0], /type="number"/);
    assert.match(field[0], /required/);
    assert.match(field[0], new RegExp('min="' + min + '"'));
    assert.match(field[0], new RegExp('max="' + max + '"'));
    assert.match(field[0], /step="0\.01"/);
  }
});
test("Netlify security headers include anti-framing and referrer protections", () => {
  assert.match(netlifyConfig, /X-Content-Type-Options = "nosniff"/);
  assert.match(netlifyConfig, /Referrer-Policy = "strict-origin-when-cross-origin"/);
  assert.match(netlifyConfig, /X-Frame-Options = "DENY"/);
  assert.match(netlifyConfig, /frame-ancestors 'none'/);
});
test("public site has no payment, checkout or account infrastructure", () => {
  assert.doesNotMatch(html, /stripe|paypal|checkout|payment link|subscription portal/i);
  assert.doesNotMatch(html, /<form\b[^>]*\baction=/i);
  assert.doesNotMatch(html, /<input\b[^>]*type="password"/i);
});
test("candidate does not embed analytics, advertising pixels or third-party scripts", () => {
  assert.doesNotMatch(html, /googletagmanager|google-analytics|gtag\s*\(|hotjar|clarity\.ms|mixpanel|segment\.com|posthog|facebook\.net\/en_US\/fbevents/i);
  assert.doesNotMatch(html, /<script\b[^>]*\bsrc=/i);
  assert.doesNotMatch(html, /<iframe\b/i);
});
test("homepage title, description and language metadata are present", () => {
  assert.match(html, /<html lang="en-GB">/);
  assert.match(html, /<title>Calderform — Practical tools for service businesses<\/title>/);
  assert.match(html, /<meta name="description" content="[^"]{50,}">/);
});
test("calculator explains its cost, contingency and target-margin method", () => {
  assert.match(html, /How the estimate is calculated/);
  assert.match(html, /Labour allowance is your hours multiplied by the hourly value of your time/);
  assert.match(html, /contingency percentage is applied to create an estimated cost/);
  assert.match(html, /estimated cost divided by one minus your target profit margin/);
  assert.match(html, /rounded up to the next penny/);
  assert.match(html, /not a markup on cost/);
});
test("calculator numeric inputs reference explanatory help text", () => {
  for (const id of ["hours", "rate", "other", "margin", "buffer", "quote", "summarytext"]) {
    const field = html.match(new RegExp('<(?:input|textarea)\\b(?=[^>]*\\bid="' + id + '")[^>]*>'));
    assert.ok(field, id + " control should exist");
    const describedBy = (field[0].match(/aria-describedby="([^"]+)"/) || [])[1];
    assert.ok(describedBy, id + " should reference help text");
    const help = html.match(new RegExp('<(?:small|p)\\b(?=[^>]*\\bid="' + describedBy + '")[^>]*>([\\s\\S]*?)<\\/(?:small|p)>'));
    assert.ok(help, id + " help target should exist");
    assert.ok(help[1].trim().length > 0, id + " help text should not be empty");
  }
});
console.log("PASS: " + tests.length + " calculator behaviour tests");
tests.forEach(name => console.log(" - " + name));
