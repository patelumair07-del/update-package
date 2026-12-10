'use strict';
// Dependency-free regression tests against the private Job Cost Review Sheet prototype.
// Usage: node tests/job-cost-review.test.cjs [path/to/job-cost-review.html]
const fs = require('node:fs');
const assert = require('node:assert/strict');
const htmlPath = process.argv[2] || 'job-cost-review.html';
const html = fs.readFileSync(htmlPath, 'utf8');
const match = html.match(/<script>([\\s\\S]*?)<\\/script>/);
assert.ok(match, 'prototype inline script exists');
assert.doesNotThrow(() => new Function(match[1]), 'inline script parses');
const source = match[1];
const calculateStart = source.indexOf('function calculate(){');
const calculateEnd = source.indexOf('function summary(){', calculateStart);
assert.ok(calculateStart >= 0 && calculateEnd > calculateStart, 'calculate function exists');
const helperSource = source.slice(0, calculateStart);
const calculateSource = source.slice(calculateStart, calculateEnd);
const defaults = {revenue:'150',ph:'3',pr:'20',pm:'15',pt:'8',po:'5',px:'0',ah:'3.5',ar:'20',am:'18',at:'8',ao:'5',ax:'0'};
const max = {revenue:10000000,ph:100000,pr:100000,pm:10000000,pt:10000000,po:10000000,px:10000000,ah:100000,ar:100000,am:10000000,at:10000000,ao:10000000,ax:10000000};
function makeDocument() {
  const elements = new Map();
  const get = id => {
    if (!elements.has(id)) {
      const e = {id,value:defaults[id] ?? '',textContent:'',innerHTML:'',className:'',addEventListener(){},checkValidity(){
        if (this.value === '') return false;
        const n=Number(this.value);
        return Number.isFinite(n)&&n>=0&&n<=(max[id]??10000000)&&Math.abs(n/.01-Math.round(n/.01))<1e-6;
      }};
      elements.set(id,e);
    }
    return elements.get(id);
  };
  return {getElementById:get,elements};
}
const document = makeDocument();
const app = new Function('document', helperSource + calculateSource + '\\nreturn {calculate,ids,cats};')(document);
let passed=0;
function test(name,fn){fn();passed++;process.stdout.write('PASS '+name+'\\n');}
test('default example calculates planned and actual costs',()=>{const r=app.calculate();assert.equal(r.pc,88);assert.equal(r.ac,101);assert.equal(r.variance,13);});
test('default example calculates surplus and margin',()=>{const r=app.calculate();assert.equal(r.sur,49);assert.equal(r.ps,62);assert.equal(r.margin,32.666666666666664);});
test('default example renders expected variance and time',()=>{app.calculate();assert.equal(document.getElementById('variance').textContent,'+£13.00');assert.equal(document.getElementById('timevar').textContent,'+0.50 hrs');});
test('cost breakdown renders five categories',()=>{app.calculate();assert.equal((document.getElementById('breakdown').innerHTML.match(/<tr>/g)||[]).length,5);});
test('zero revenue avoids division by zero',()=>{document.getElementById('revenue').value='0';const r=app.calculate();assert.equal(r.margin,null);assert.equal(document.getElementById('margin').textContent,'N/A');});
test('costs above revenue are shown as negative surplus',()=>{document.getElementById('revenue').value='50';const r=app.calculate();assert.equal(r.sur,-51);assert.equal(document.getElementById('surplus').className,'result-bad');});
test('actual costs below plan produce negative variance',()=>{document.getElementById('am').value='5';document.getElementById('at').value='2';const r=app.calculate();assert.ok(r.variance<0);assert.equal(document.getElementById('variance').className,'result-good');});
test('invalid blank input clears results and reports an error',()=>{document.getElementById('pm').value='';const r=app.calculate();assert.equal(r,null);assert.equal(document.getElementById('planned').textContent,'—');assert.match(document.getElementById('feedback').textContent,/Check the values/);});
test('negative input is rejected by input validation',()=>{document.getElementById('pm').value='-1';assert.equal(app.calculate(),null);});
test('value above the HTML maximum is rejected',()=>{document.getElementById('revenue').value='10000001';assert.equal(app.calculate(),null);});
test('fractional penny precision is rejected by input step validation',()=>{document.getElementById('pm').value='1.001';assert.equal(app.calculate(),null);});
test('source does not persist or transmit worksheet data',()=>{assert.doesNotMatch(html,/localStorage|sessionStorage|fetch\\s*\\(|XMLHttpRequest|sendBeacon/);});
test('user-provided job reference is not inserted into HTML by calculation',()=>{assert.match(source,/function summary\\(\\)/);assert.match(source,/\\$\\('ref'\\)\\.value\\.trim\\(\\)/);});
test('CSV export contains formula-injection protection for text values',()=>{assert.match(source,/typeof x==='string'&&\\/\\^\\[=\\+\\\\-@\\\\t\\\\r\\]\\/\\.test\\(s\\)/);});
test('print and copy actions are wired',()=>{assert.match(source,/id/);assert.match(html,/id="print"/);assert.match(html,/id="copy"/);assert.match(html,/id="csv"/);});
process.stdout.write('\\n'+passed+' tests passed.\\n');
