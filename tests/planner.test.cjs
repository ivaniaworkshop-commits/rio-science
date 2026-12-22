const assert=require('node:assert/strict');const {createComparison,createGraph,create}=require('../src/collaboration.js');
let n=0;function check(name,f){f();n++;console.log('PASS '+name)}
const g=createComparison(),plan=(...ids)=>g.plan(ids),put=(id,a)=>g.submit(id,a,g.report().tasks.find(t=>t.id===id).token);
check('read-only plan and full closure',()=>{const b=g.report();const p=plan('U05');assert.deepEqual(p.required,['U01','U02','U03','U04','U05']);assert.deepEqual(p.ready.map(t=>t.id),['U01','U02']);assert.deepEqual(p.blocked.map(t=>t.id),['U03','U04','U05']);assert.deepEqual(g.report(),b);});
check('partial target excludes independent work',()=>{const p=plan('U01');assert.deepEqual(p.required,['U01']);assert.deepEqual(p.outOfScope,['U02','U03','U04','U05']);});
check('multiple targets deduplicate shared ancestors',()=>{assert.deepEqual(plan('U03','U04').required,['U01','U02','U03','U04']);});
check('reject invalid targets',()=>{for(const x of [[],['NO'],['U01','U01'],null])assert.throws(()=>g.plan(x),/Invalid targets/);});
check('valid acceptance reusable',()=>{assert(put('U01','12').accepted);assert.deepEqual(plan('U05').reuse,['U01']);assert.deepEqual(plan('U05').ready.map(t=>t.id),['U02']);assert(plan('U01').complete);});
check('reject incorrect result without changing plan',()=>{const p=plan('U05');assert(!put('U02','99').accepted);assert.deepEqual(plan('U05'),p);});
check('full completion reuses every result',()=>{for(const [id,a] of [['U02','9'],['U03','21'],['U04','A_GT'],['U05','21,A_GT']])assert(put(id,a).accepted);const p=plan('U05');assert(p.complete);assert.equal(p.reuse.length,5);assert.equal(p.ready.length,0);});
check('revision preserves unrelated target and replans descendants',()=>{g.revise();assert(plan('U01').complete);const p=plan('U05');assert(!p.complete);assert.deepEqual(p.reuse,['U01']);assert.deepEqual(p.ready.map(t=>t.id),['U02']);assert.equal(p.blocked.length,3);});
check('old plan token rejected after source revision',()=>{const p=plan('U02');g.revise();assert.equal(g.submit('U02','9',p.ready[0].token).reason,'STALE_INPUT');});
check('priority uses distinct pending descendants',()=>{const task=(id,deps)=>({id,deps,sources:[],role:[id,id],label:[id,id],reference:()=> 'OK'});const x=createGraph({id:'priority',sources:{},tasks:[task('B',[]),task('A',[]),task('C',['A']),task('D',['A','C']),task('Z',['B','D'])]});const p=x.plan(['Z']);assert.deepEqual(p.ready.map(t=>[t.id,t.pendingDescendants]),[['A',3],['B',1]]);});
check('parity original facade supports plan',()=>{assert.equal(create().plan(['T05']).ready[0].id,'T01');});
console.log(`${n}/${n} planner checks`);
