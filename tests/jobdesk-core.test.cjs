'use strict';
// Dependency-free regression tests against the actual functions in jobdesk.html.
// Usage: node tests/jobdesk-core.test.cjs [path/to/jobdesk.html]
// Default: tracked private baseline at internal/jobdesk/jobdesk-v0.10.html
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const sourcePath = process.argv[2] || process.env.JOBDESK_HTML || require('node:path').join(__dirname, '..', 'internal', 'jobdesk', 'jobdesk-v0.10.html');
const source = fs.readFileSync(sourcePath, 'utf8');

function extract(start, end) {
  const a = source.indexOf(start);
  assert.notEqual(a, -1, 'Missing source anchor: ' + start);
  const b = source.indexOf(end, a + start.length);
  assert.notEqual(b, -1, 'Missing source end anchor: ' + end);
  return source.slice(a, b) + ' }';
}
function evaluate(parts, expression) {
  return vm.runInNewContext(parts.join('\n') + '\n' + expression, {Intl, BigInt, Math, Number, String, Array, Map, Set});
}
const constants = 'const limits=[10000,10000,1000000,1000000,100,95]; const steps=[.25,.01,.01,.01,.1,.1];';
const calc = extract('function calc(v){', '}function values');
const valid = extract('function valid(v){', '}function renderEstimate');
const validJob = extract('function validJob(j){', '}function validList');
const validList = extract('function validList(x){', '}function cleanJobs');
const sameJob = extract('function sameJob(a,b){', '}function planMerge');
const planMerge = extract('function planMerge(current,incoming){', '}let importEpoch');
const varianceStats = extract('function varianceStats(j){', '}function renderPerformance');
const csvStart = source.indexOf('function csv(x){');
const csvEnd = source.indexOf('function csvDocument', csvStart);
assert.ok(csvStart !== -1 && csvEnd !== -1, 'Missing CSV escape helper');
const csv = source.slice(csvStart, csvEnd);
const csvDocumentSource = extract('function csvDocument(rows){', "}$('export')");
const core = evaluate([constants, calc, valid, validJob, validList, sameJob, planMerge, csv, csvDocumentSource, varianceStats], '({calc,valid,validJob,validList,planMerge,csv,csvDocument,varianceStats})');

// Storage-write guard tests: execute the actual persist() function with a controlled
// localStorage double. These are deterministic simulations, not browser acceptance.
const cleanJobsSource = source.slice(source.indexOf('function cleanJobs(jobs){'), source.indexOf('let raw=null;'));
const persistSource = source.slice(source.indexOf('function persist(next){'), source.indexOf('function showUIFailure'));
function makePersistHarness(overrides = {}) {
  const store = new Map([['calderform-jobdesk-v1', '[]']]);
  let writes = 0;
  const localStorage = {
    getItem(key) {
      return overrides.getItem ? overrides.getItem(key, store) : (store.has(key) ? store.get(key) : null);
    },
    setItem(key, value) {
      writes++;
      if (overrides.setItem) return overrides.setItem(key, value, store);
      store.set(key, String(value));
    }
  };
  const code = [
    "const key='calderform-jobdesk-v1'; let data=[],raw='[]',writable=true,probeBlocked=" + Boolean(overrides.probeBlocked) + ";",
    "const canWrite=()=>writable&&!probeBlocked;",
    constants, valid, validJob, validList, cleanJobsSource, persistSource,
    "({persist,state:()=>({data,raw,writable,probeBlocked})})"
  ].join('\n');
  const app = vm.runInNewContext(code, {
    Intl, BigInt, Math, Number, String, Array, Map, Set, JSON, localStorage,
    renderJobs: () => {}, renderEstimate: () => {}, showUIFailure: () => {},
    $: () => ({textContent: ''})
  });
  return {app, store, get writes() { return writes; }};
}

const baseline = [4,20,15,5,10,20];
const jobA = {id:'job-1',name:'Driveway detail',v:baseline,actual:null};
const jobB = {id:'job-2',name:'Interior clean',v:[2,20,5,3,10,20],actual:{revenue:10000,cost:7000}};

let passed = 0;
function test(name, fn) { fn(); passed++; process.stdout.write('PASS ' + name + '\n'); }
test('storage persistence writes and verifies before updating in-memory data', () => {
  const h=makePersistHarness(), r=h.app.persist([jobA]), state=h.app.state();
  assert.equal(r,true); assert.equal(state.data.length,1);
  assert.equal(state.raw,h.store.get('calderform-jobdesk-v1'));
});
test('storage persistence refuses to overwrite a concurrent external change', () => {
  const h=makePersistHarness({getItem:(key,store)=>key==='calderform-jobdesk-v1'?'external-change':(store.has(key)?store.get(key):null)});
  assert.equal(h.app.persist([jobA]),false);
  assert.equal(h.app.state().writable,false); assert.equal(h.app.state().data.length,0);
});
test('storage write exception disables further editing without changing in-memory data', () => {
  const h=makePersistHarness({setItem:()=>{throw Error('quota')}});
  assert.equal(h.app.persist([jobA]),false);
  assert.equal(h.app.state().writable,false); assert.equal(h.app.state().data.length,0);
});
test('storage read-back mismatch disables editing and does not report success', () => {
  let reads=0;
  const h=makePersistHarness({getItem:(key,store)=>{if(key!=='calderform-jobdesk-v1')return store.has(key)?store.get(key):null;reads++;return reads===1?store.get(key):'tampered';}});
  assert.equal(h.app.persist([jobA]),false);
  assert.equal(h.app.state().writable,false); assert.equal(h.app.state().data.length,0);
});
test('invalid records are rejected before storage is written', () => {
  const h=makePersistHarness();
  assert.equal(h.app.persist([{...jobA,v:[1]}]),false);
  assert.equal(h.writes,0); assert.equal(h.app.state().writable,true);
});
test('a failed storage probe blocks writes before localStorage is touched', () => {
  const h=makePersistHarness({probeBlocked:true});
  assert.equal(h.app.persist([jobA]),false);
  assert.equal(h.writes,0); assert.equal(h.app.state().writable,true);
});


test('baseline quote uses margin, not markup', () => {
  const r = core.calc(baseline);
  assert.equal(r.lab, 8000); assert.equal(r.cont, 1000); assert.equal(r.cost, 11000);
  assert.equal(r.price, 13750); assert.equal(r.profit, 2750);
  assert.equal((r.profit / r.price) * 100, 20);
});
test('zero margin returns cost as price', () => {
  const r = core.calc([1,10,0,0,0,0]); assert.equal(r.cost, 1000); assert.equal(r.price, 1000);
});
test('maximum supported margin remains finite', () => {
  const r = core.calc([1,10,0,0,0,95]); assert.equal(r.price, 20000);
});
test('quarter-hour labour is rounded to whole pence', () => {
  const r = core.calc([0.25,0.01,0,0,0,0]); assert.equal(r.lab, 0);
});
test('half-penny labour rounding is half up', () => {
  const r = core.calc([0.25,0.02,0,0,0,0]); assert.equal(r.lab, 1);
});
test('contingency rounds to nearest penny', () => {
  const r = core.calc([0,0,0.05,0,10,0]); assert.equal(r.cost, 6);
});
test('valid baseline inputs accepted', () => assert.equal(core.valid(baseline), true));
test('negative input rejected', () => assert.equal(core.valid([4,-1,15,5,10,20]), false));
test('input above documented maximum rejected', () => assert.equal(core.valid([10001,20,15,5,10,20]), false));
test('unsupported precision rejected', () => assert.equal(core.valid([4.1,20,15,5,10,20]), false));
test('NaN and Infinity rejected', () => { assert.equal(core.valid([NaN,20,15,5,10,20]), false); assert.equal(core.valid([Infinity,20,15,5,10,20]), false); });

test('actual cost variance is positive when job exceeds estimated cost', () => {
  const r=core.varianceStats({...jobA,actual:{revenue:15000,cost:12000}});
  assert.equal(r.estimated,11000); assert.equal(r.actual,12000); assert.equal(r.variance,1000);
});
test('actual cost variance is negative when job costs less than estimate', () => {
  const r=core.varianceStats({...jobA,actual:{revenue:15000,cost:9000}});
  assert.equal(r.variance,-2000);
});
test('actual cost variance stays unrecorded for estimate-only jobs', () => {
  const r=core.varianceStats(jobA);
  assert.equal(r.actual,null); assert.equal(r.variance,null); assert.equal(r.estimated,11000);
});
test('the primary screen visibly warns that saved jobs are local-only and not auto-backed up', () => {
  assert.match(source, /aria-label="Important data storage warning"/);
  assert.match(source, /not backed up automatically/i);
  assert.match(source, /Clearing browser data or losing this device can permanently erase your records/i);
});

test('job cards expose actual cost and cost variance labels', () => {
  assert.match(source,/\['Actual cost',variance\.actual\]/);
  assert.match(source,/\['Cost variance',variance\.variance\]/);
});

test('valid estimate-only job accepted', () => assert.equal(core.validJob(jobA), true));
test('valid job with actuals accepted', () => assert.equal(core.validJob(jobB), true));
test('invalid job ID rejected', () => assert.equal(core.validJob({...jobA,id:'../bad'}), false));
test('negative actual cost rejected', () => assert.equal(core.validJob({...jobA,actual:{revenue:100,cost:-1}}), false));
test('duplicate IDs rejected in a job list', () => assert.equal(core.validList([jobA,{...jobA,name:'Duplicate'}]), false));
test('empty job list accepted', () => assert.equal(core.validList([]), true));
test('merge adds new records without replacing conflicting IDs', () => {
  const changed={...jobA,name:'Edited elsewhere'}; const r=core.planMerge([jobA],[changed,jobB]);
  assert.equal(r.added,1); assert.equal(r.identical,0); assert.equal(r.conflicts,1);
  assert.equal(r.next.length,2); assert.equal(r.next[0].name,jobA.name); assert.equal(r.next[1].id,jobB.id);
});
test('merge recognises identical records', () => {
  const r=core.planMerge([jobA],[{...jobA,v:[...jobA.v]}]);
  assert.equal(r.added,0); assert.equal(r.identical,1); assert.equal(r.conflicts,0);
});
test('CSV escapes commas, quotes and newlines', () => {
  const cell=core.csv('Detail, "premium"\nsecond line');
  assert.equal(cell, '"Detail, ""premium""\nsecond line"');
});
test('CSV document includes a UTF-8 BOM and preserves non-ASCII labels', () => {
  const out=core.csvDocument([['Job','Quoted GBP'],['Café — façade','12.50']]);
  assert.equal(out.charCodeAt(0),0xFEFF);
  assert.match(out,/Café — façade/);
  assert.match(out,/\r\n/);
});
test('CSV prefixes formula-like text', () => {
  assert.equal(core.csv('=1+1'), '"\'=1+1"');
  assert.equal(core.csv('  @SUM(A1:A2)'), '"\'  @SUM(A1:A2)"');
  assert.equal(core.csv('\t=cmd'), '"\'\t=cmd"');
});

test('actual revenue above the safe storage ceiling is rejected', () => assert.equal(core.validJob({...jobB,actual:{revenue:100000000001,cost:1}}), false));
test('actual revenue must be a safe integer in pence', () => assert.equal(core.validJob({...jobB,actual:{revenue:1.5,cost:1}}), false));
test('actuals require both revenue and cost', () => assert.equal(core.validJob({...jobB,actual:{revenue:100}}), false));
test('job label longer than 80 characters is rejected', () => assert.equal(core.validJob({...jobA,name:'x'.repeat(81)}), false));
test('whitespace-only job label is rejected', () => assert.equal(core.validJob({...jobA,name:'   '}), false));
test('estimate with wrong number of input values is rejected', () => assert.equal(core.validJob({...jobA,v:[1,2,3]}), false));
test('job list above 1,000 records is rejected', () => assert.equal(core.validList(Array.from({length:1001},(_,i)=>({...jobA,id:'job-'+i}))), false));
test('two incoming records with same ID invalidate a merge', () => assert.throws(() => core.planMerge([], [jobA,{...jobA,name:'Second version'}])));
test('same ID with different actuals is treated as a conflict and current record is preserved', () => {
  const current={...jobB,actual:{revenue:12000,cost:7000}};
  const incoming={...jobB,actual:{revenue:13000,cost:7000}};
  const r=core.planMerge([current],[incoming]);
  assert.equal(r.conflicts,1); assert.equal(r.next[0].actual.revenue,12000);
});
test('same ID with identical actuals is counted as identical', () => {
  const r=core.planMerge([jobB],[{...jobB,actual:{...jobB.actual}}]);
  assert.equal(r.identical,1); assert.equal(r.added,0); assert.equal(r.conflicts,0);
});
test('quote details textarea has an explicit keyboard focus indicator', () => {
  assert.match(source,/button:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible,a:focus-visible/);
});
test('job cards explain the meaning of positive cost variance', () => {
  assert.match(source,/Cost variance = actual total cost minus estimated cost/);
  assert.match(source,/Positive values indicate an overrun/);
});
process.stdout.write('\n' + passed + ' tests passed.\n');
