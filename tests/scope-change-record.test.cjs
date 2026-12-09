'use strict';
// Dependency-free tests for the private Scope & Change Record prototype.
// Usage: node tests/scope-change-record.test.cjs [path/to/prototype.html]
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const path = process.argv[2] || require('node:path').join(__dirname, '..', 'internal', 'prototypes', 'scope-change-record-v0.1.html');
const html = fs.readFileSync(path, 'utf8');
const match = html.match(/<script>([\s\S]*?)<\/script>/);
assert.ok(match, 'prototype should contain one inline script');
assert.doesNotThrow(() => new Function(match[1]), 'inline script should parse');
const coreStart = match[1].indexOf('const ScopeChangeCore=(()=>{');
const coreEnd = match[1].indexOf('window.ScopeChangeCore=ScopeChangeCore;', coreStart);
assert.ok(coreStart >= 0 && coreEnd > coreStart, 'pure calculation module should exist');
const coreSource = match[1].slice(coreStart, coreEnd + 'window.ScopeChangeCore=ScopeChangeCore;'.length);
const sandbox = { window: {} };
vm.runInNewContext(coreSource, sandbox);
const core = sandbox.window.ScopeChangeCore;
const recordStart = match[1].indexOf('function recordText(calc){');
const recordEnd = match[1].indexOf('function preparePrint(){', recordStart);
assert.ok(recordStart >= 0 && recordEnd > recordStart, 'record text formatter should exist');
const recordSource = match[1].slice(recordStart, recordEnd);
const makeRecordText = new Function('rows', 'let passed = 0;
function test(name, fn) { fn(); passed++; process.stdout.write('PASS ' + name + '\n'); }

test('zero pounds parses to zero pence', () => assert.equal(core.parseMoney('0'), 0));
test('one penny parses exactly', () => assert.equal(core.parseMoney('0.01'), 1));
test('one decimal place is padded correctly', () => assert.equal(core.parseMoney('12.3'), 1230));
test('two decimal places parse exactly', () => assert.equal(core.parseMoney('12.34'), 1234));
test('negative credit parses as negative pence', () => assert.equal(core.parseMoney('-5.25'), -525));
test('blank input is rejected', () => assert.equal(core.parseMoney(''), null));
test('comma thousands separators are rejected rather than misread', () => assert.equal(core.parseMoney('1,000.00'), null));
test('more than two decimal places are rejected', () => assert.equal(core.parseMoney('1.001'), null));
test('scientific notation is rejected', () => assert.equal(core.parseMoney('1e3'), null));
test('amount above configured limit is rejected', () => assert.equal(core.parseMoney('1000000.01'), null));
test('original quote with no changes remains unchanged', () => { const r=core.calculate(25000,[]); assert.equal(r.valid,true); assert.equal(r.total,25000); });
test('positive variation increases the revised amount', () => { const r=core.calculate(25000,[{description:'Extra materials',amountPence:1500}]); assert.equal(r.valid,true); assert.equal(r.delta,1500); assert.equal(r.total,26500); });
test('negative variation records a credit correctly', () => { const r=core.calculate(25000,[{description:'Removed task',amountPence:-500}]); assert.equal(r.valid,true); assert.equal(r.total,24500); });
test('zero revised total is permitted', () => { const r=core.calculate(500,[{description:'Full credit',amountPence:-500}]); assert.equal(r.valid,true); assert.equal(r.total,0); });
test('negative revised total is rejected', () => { const r=core.calculate(500,[{description:'Credit',amountPence:-501}]); assert.equal(r.valid,false); assert.equal(r.reason,'negative-total'); });
test('missing change description is rejected', () => assert.equal(core.calculate(1000,[{description:' ',amountPence:100}]).valid,false));
test('non-integer pence is rejected', () => assert.equal(core.calculate(1000,[{description:'Bad precision',amountPence:1.5}]).valid,false));
test('more than 100 changes is rejected by calculation boundary', () => assert.equal(core.calculate(1000,Array.from({length:101},()=>({description:'Item',amountPence:1}))).valid,false));
test('aggregate amount beyond limit is rejected', () => assert.equal(core.calculate(core.MAX_PENCE,[{description:'Over limit',amountPence:1}]).valid,false));
test('job label and scope fields are present', () => { assert.match(html,/id="jobLabel"/); assert.match(html,/id="included"/); assert.match(html,/id="excluded"/); assert.match(html,/id="assumptions"/); });
test('print and copy actions are present', () => { assert.match(html,/id="print"/); assert.match(html,/id="copy"/); assert.match(html,/window\.print\(\)/); });
test('prototype does not write to browser storage or transmit data', () => { assert.doesNotMatch(html,/localStorage|sessionStorage|fetch\s*\(|XMLHttpRequest|sendBeacon/); });
test('rendered user text is assigned through textContent, not innerHTML', () => { assert.match(match[1],/\.textContent=/); assert.doesNotMatch(match[1],/\.innerHTML\s*=/); });
test('print disclaimer avoids contract or acceptance claims', () => { assert.match(html,/not a contract, legal document, invoice/); assert.match(html,/does not prove acceptance or authorisation/); });
test('responsive and print styles are present', () => { assert.match(html,/@media\(max-width:760px\)/); assert.match(html,/@media print/); });


test('copied summary uses real line breaks rather than literal backslash-n text', () => {
  assert.ok(recordText.includes('SCOPE & CHANGE RECORD\\nJob:') === false);
  assert.ok(recordText.includes('SCOPE & CHANGE RECORD\nJob:'));
  assert.ok(!recordText.includes('\\\\n'));
});
test('multiple additions and credits produce the correct net change', () => {
  const r=core.calculate(25000,[{description:'Extra materials',amountPence:4500},{description:'Removed task',amountPence:-1000}]);
  assert.equal(r.valid,true); assert.equal(r.delta,3500); assert.equal(r.total,28500);
});
test('change description above 200 characters is rejected', () => assert.equal(core.calculate(1000,[{description:'x'.repeat(201),amountPence:100}]).valid,false));
test('UI caps the number of editable changes at 20', () => assert.match(match[1],/children\.length>=20/));
process.stdout.write('\n' + passed + ' tests passed.\n');
, 'money', 'ScopeChangeCore', recordSource + '\nreturn recordText;');
const recordText = makeRecordText(
  () => [{description:'Additional materials',amountText:'12.50'}],
  id => ({value:id === 'jobLabel' ? 'Driveway job' : ''}),
  pence => '£' + (pence / 100).toFixed(2),
  core
);
let passed = 0;
function test(name, fn) { fn(); passed++; process.stdout.write('PASS ' + name + '\n'); }

test('zero pounds parses to zero pence', () => assert.equal(core.parseMoney('0'), 0));
test('one penny parses exactly', () => assert.equal(core.parseMoney('0.01'), 1));
test('one decimal place is padded correctly', () => assert.equal(core.parseMoney('12.3'), 1230));
test('two decimal places parse exactly', () => assert.equal(core.parseMoney('12.34'), 1234));
test('negative credit parses as negative pence', () => assert.equal(core.parseMoney('-5.25'), -525));
test('blank input is rejected', () => assert.equal(core.parseMoney(''), null));
test('comma thousands separators are rejected rather than misread', () => assert.equal(core.parseMoney('1,000.00'), null));
test('more than two decimal places are rejected', () => assert.equal(core.parseMoney('1.001'), null));
test('scientific notation is rejected', () => assert.equal(core.parseMoney('1e3'), null));
test('amount above configured limit is rejected', () => assert.equal(core.parseMoney('1000000.01'), null));
test('original quote with no changes remains unchanged', () => { const r=core.calculate(25000,[]); assert.equal(r.valid,true); assert.equal(r.total,25000); });
test('positive variation increases the revised amount', () => { const r=core.calculate(25000,[{description:'Extra materials',amountPence:1500}]); assert.equal(r.valid,true); assert.equal(r.delta,1500); assert.equal(r.total,26500); });
test('negative variation records a credit correctly', () => { const r=core.calculate(25000,[{description:'Removed task',amountPence:-500}]); assert.equal(r.valid,true); assert.equal(r.total,24500); });
test('zero revised total is permitted', () => { const r=core.calculate(500,[{description:'Full credit',amountPence:-500}]); assert.equal(r.valid,true); assert.equal(r.total,0); });
test('negative revised total is rejected', () => { const r=core.calculate(500,[{description:'Credit',amountPence:-501}]); assert.equal(r.valid,false); assert.equal(r.reason,'negative-total'); });
test('missing change description is rejected', () => assert.equal(core.calculate(1000,[{description:' ',amountPence:100}]).valid,false));
test('non-integer pence is rejected', () => assert.equal(core.calculate(1000,[{description:'Bad precision',amountPence:1.5}]).valid,false));
test('more than 100 changes is rejected by calculation boundary', () => assert.equal(core.calculate(1000,Array.from({length:101},()=>({description:'Item',amountPence:1}))).valid,false));
test('aggregate amount beyond limit is rejected', () => assert.equal(core.calculate(core.MAX_PENCE,[{description:'Over limit',amountPence:1}]).valid,false));
test('job label and scope fields are present', () => { assert.match(html,/id="jobLabel"/); assert.match(html,/id="included"/); assert.match(html,/id="excluded"/); assert.match(html,/id="assumptions"/); });
test('print and copy actions are present', () => { assert.match(html,/id="print"/); assert.match(html,/id="copy"/); assert.match(html,/window\.print\(\)/); });
test('prototype does not write to browser storage or transmit data', () => { assert.doesNotMatch(html,/localStorage|sessionStorage|fetch\s*\(|XMLHttpRequest|sendBeacon/); });
test('rendered user text is assigned through textContent, not innerHTML', () => { assert.match(match[1],/\.textContent=/); assert.doesNotMatch(match[1],/\.innerHTML\s*=/); });
test('print disclaimer avoids contract or acceptance claims', () => { assert.match(html,/not a contract, legal document, invoice/); assert.match(html,/does not prove acceptance or authorisation/); });
test('responsive and print styles are present', () => { assert.match(html,/@media\(max-width:760px\)/); assert.match(html,/@media print/); });


test('multiple additions and credits produce the correct net change', () => {
  const r=core.calculate(25000,[{description:'Extra materials',amountPence:4500},{description:'Removed task',amountPence:-1000}]);
  assert.equal(r.valid,true); assert.equal(r.delta,3500); assert.equal(r.total,28500);
});
test('change description above 200 characters is rejected', () => assert.equal(core.calculate(1000,[{description:'x'.repeat(201),amountPence:100}]).valid,false));
test('UI caps the number of editable changes at 20', () => assert.match(match[1],/children\.length>=20/));
process.stdout.write('\n' + passed + ' tests passed.\n');
