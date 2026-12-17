'use strict';
// Static safety and usability regression checks for the private JobDesk v0.10 artifact.
// Usage: node tests/jobdesk-static-review.test.cjs [path/to/jobdesk-v0.10.html]
const fs = require('node:fs');
const sourcePath = process.argv[2] || 'internal/jobdesk/jobdesk-v0.10.html';
const html = fs.readFileSync(sourcePath, 'utf8');
const tests = [];
function test(name, fn) { fn(); tests.push(name); }

test('no third-party scripts or embedded frames are loaded', () => {
  assert.doesNotMatch(html, /<script\\b[^>]*\\bsrc=/i);
  assert.doesNotMatch(html, /<iframe\\b/i);
});
test('no external HTTP(S) resources are referenced', () => {
  assert.doesNotMatch(html, /https?:\\/\\//i);
});
test('no network submission or realtime transport APIs are present', () => {
  assert.doesNotMatch(html, /\\bfetch\\s*\\(|XMLHttpRequest|WebSocket|EventSource|sendBeacon/);
});
test('no dynamic HTML injection sinks are used', () => {
  assert.doesNotMatch(html, /\\binnerHTML\\b|insertAdjacentHTML|outerHTML|document\\.write/);
});
test('localStorage is the only browser persistence API used', () => {
  assert.match(html, /localStorage/);
  assert.doesNotMatch(html, /sessionStorage|indexedDB|document\\.cookie/);
});
test('all form controls are nested inside a label', () => {
  const labels = [...html.matchAll(/<label\\b[^>]*>[\\s\\S]*?<\\/label>/gi)].map(m => m[0]);
  const controls = [...html.matchAll(/<(?:input|textarea|select)\\b[^>]*\\bid="([^"]+)"/gi)].map(m => m[1]);
  for (const id of controls) assert.ok(labels.some(label => label.includes('id="' + id + '"')), 'control ' + id + ' should be inside a label');
});
test('all element IDs are unique', () => {
  const ids = [...html.matchAll(/\\bid="([^"]+)"/g)].map(m => m[1]);
  assert.equal(new Set(ids).size, ids.length);
});
test('the interface clearly warns that saved jobs are browser-local and not automatically backed up', () => {
  assert.match(html, /Your saved jobs stay in this browser only/);
  assert.match(html, /They are not backed up automatically/);
});
test('job labels warn against storing client personal details', () => {
  assert.match(html, /Job label \\(avoid personal details\\)/);
  assert.match(html, /Do not enter client names or contact details/);
});
test('storage writes are blocked if another tab changed the saved record', () => {
  assert.match(html, /localStorage\\.getItem\\(key\\)!==raw/);
  assert.match(html, /window\\.addEventListener\\('storage'/);
});
test('storage write is read back before in-memory state is advanced', () => {
  const write = html.indexOf('localStorage.setItem(key,s)');
  const readBack = html.indexOf('localStorage.getItem(key)!==s', write);
  const advance = html.indexOf('raw=s;data=next', write);
  assert.ok(write >= 0 && readBack > write && advance > readBack);
});
test('raw stored-data rescue is exposed when normal saving is unavailable', () => {
  assert.match(html, /id="rescue"[^>]*>Rescue raw stored data/);
  assert.match(html, /jobdesk-raw-recovery\\.txt/);
});
test('JSON backups include an explicit schema version', () => {
  assert.match(html, /JSON\\.stringify\\(\\{version:1,jobs:data\\}/);
});
test('backup import enforces file-size, schema and record validation', () => {
  assert.match(html, /file\\.size>2000000/);
  assert.match(html, /b\\.version!==1/);
  assert.match(html, /!validList\\(b\\.jobs\\)/);
});
test('merge is the default import mode and conflicting IDs are preserved', () => {
  assert.match(html, /<option value="merge" selected>Merge/);
  assert.match(html, /conflicts\\+\\+/);
  assert.match(html, /conflicting \\(kept current\\)/);
});
test('CSV export neutralises formula-like values', () => {
  assert.match(html, /if\\(\\/\\^\\[\\s\\]\\*\\[=\\+\\-@\\]\\/\\.test\\(s\\)/);
});
test('CSV and JSON exports are explicitly user-triggered local downloads', () => {
  assert.match(html, /id="export"[^>]*>Export CSV/);
  assert.match(html, /id="backup"[^>]*>Back up jobs/);
  assert.match(html, /URL\\.createObjectURL/);
});
test('printable estimate omits internal cost, profit and margin fields', () => {
  const start = html.indexOf('<section id="quoteSheet"');
  const end = html.indexOf('</section>', start);
  assert.ok(start >= 0 && end > start);
  const quote = html.slice(start, end);
  assert.match(quote, /id="quotePrice"/);
  assert.doesNotMatch(quote, /id="(?:cost|profit|margin|labour|materials|buffer)"/);
});
test('print stylesheet isolates the customer-facing estimate', () => {
  assert.match(html, /@media print/);
  assert.match(html, /main>\\*:not\\(#quoteSheet\\)/);
});
test('keyboard focus and live status semantics are present', () => {
  assert.match(html, /:focus-visible/);
  assert.match(html, /role="status"/);
  assert.match(html, /role="alert"/);
});

console.log('PASS: ' + tests.length + ' JobDesk static safety/usability checks');
tests.forEach(name => console.log(' - ' + name));
