'use strict';
// Dependency-free tests for JobDesk's actual localStorage persistence guard.
// Usage: node tests/jobdesk-storage.test.cjs [path/to/jobdesk-v0.10.html]
const fs = require('node:fs');
const assert = require('node:assert/strict');
const htmlPath = process.argv[2] || 'internal/jobdesk/jobdesk-v0.10.html';
const html = fs.readFileSync(htmlPath, 'utf8');
const start = html.indexOf('function persist(next){');
const end = html.indexOf('function showUIFailure(){', start);
assert.ok(start >= 0 && end > start, 'persist function exists');
const persistSource = html.slice(start, end);
const makeHarness = new Function('initial','storage','renderers',
  "let raw=initial.raw,data=initial.data,writable=initial.writable,probeBlocked=initial.probeBlocked;\n"+
  "const key='calderform-jobdesk-v1';\n"+
  "const canWrite=()=>writable&&!probeBlocked;\n"+
  "const validList=x=>Array.isArray(x);\n"+
  "const cleanJobs=x=>x.map(v=>({...v}));\n"+
  "const localStorage=storage;\n"+
  "const $=id=>({textContent:''});\n"+
  "const renderEstimate=renderers.renderEstimate||(()=>{});\n"+
  "const renderJobs=renderers.renderJobs||(()=>{});\n"+
  "const showUIFailure=renderers.showUIFailure||(()=>{});\n"+
  persistSource+
  "\nreturn {persist,state:()=>({raw,data,writable,probeBlocked})};"
);
let passed=0;
function test(name,fn){fn();passed++;process.stdout.write('PASS '+name+'\n');}
test('successful save writes, reads back and updates in-memory data',()=>{
  const storage={value:null,getItem(){return this.value},setItem(k,v){this.value=v}};
  const h=makeHarness({raw:null,data:[],writable:true,probeBlocked:false},storage,{});
  const next=[{id:'one'}];
  assert.equal(h.persist(next),true);
  const s=h.state();
  assert.equal(s.raw,JSON.stringify(next));
  assert.equal(s.data.length,1);
});
test('external storage change blocks overwrite and preserves external data',()=>{
  const storage={value:'[{"id":"external"}]',getItem(){return this.value},setItem(){throw Error('must not write')}};
  const h=makeHarness({raw:'[]',data:[],writable:true,probeBlocked:false},storage,{});
  assert.equal(h.persist([{id:'local'}]),false);
  assert.equal(h.state().writable,false);
  assert.equal(h.state().data.length,0);
  assert.ok(storage.value.includes('external'));
});
test('storage write exception disables further writes',()=>{
  const storage={value:'[]',getItem(){return this.value},setItem(){throw Error('quota')}};
  const h=makeHarness({raw:'[]',data:[],writable:true,probeBlocked:false},storage,{});
  assert.equal(h.persist([{id:'one'}]),false);
  assert.equal(h.state().writable,false);
});
test('read-back mismatch disables further writes',()=>{
  const storage={value:'[]',getItem(){return this.value},setItem(){}};
  const h=makeHarness({raw:'[]',data:[],writable:true,probeBlocked:false},storage,{});
  assert.equal(h.persist([{id:'one'}]),false);
  assert.equal(h.state().writable,false);
});
test('read-only state refuses to touch browser storage',()=>{
  let calls=0;
  const storage={value:'[]',getItem(){calls++;return this.value},setItem(){calls++}};
  const h=makeHarness({raw:'[]',data:[],writable:false,probeBlocked:false},storage,{});
  assert.equal(h.persist([{id:'one'}]),false);
  assert.equal(calls,0);
});
test('failed storage probe refuses to touch browser storage',()=>{
  let calls=0;
  const storage={value:'[]',getItem(){calls++;return this.value},setItem(){calls++}};
  const h=makeHarness({raw:'[]',data:[],writable:true,probeBlocked:true},storage,{});
  assert.equal(h.persist([{id:'one'}]),false);
  assert.equal(calls,0);
});
test('display failure after save invokes emergency UI guard without discarding committed data',()=>{
  const storage={value:'[]',getItem(){return this.value},setItem(k,v){this.value=v}};
  let guarded=false;
  const h=makeHarness({raw:'[]',data:[],writable:true,probeBlocked:false},storage,{renderJobs(){throw Error('render failed')},showUIFailure(){guarded=true}});
  assert.equal(h.persist([{id:'one'}]),false);
  assert.equal(guarded,true);
  assert.equal(h.state().data.length,1);
});
process.stdout.write('\n'+passed+' tests passed.\n');
