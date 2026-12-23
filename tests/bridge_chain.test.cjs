const A=require('node:assert/strict'),C=require('../src/collaboration.js');let n=0;
const check=(name,f)=>{f();n++;console.log('PASS '+name)},j=g=>JSON.stringify(g.report()),sub=(g,id,a)=>A.equal(g.submit(id,a,g.report().tasks.find(t=>t.id===id).token).accepted,true);
const LOOK='LOOKUP_MEMBERSHIP_TO_INTEGER_SUM/1',COUNTS='INTEGER_BINARY_SUMS_TO_OBS_COUNTS/1';
function inst(){const g=C.createInstrument();for(const [id,v] of [['W01','2:0,4:1,6:2,8:3'],['W02','1,0,1,0,1,0'],['W03','3,1,2,0'],['W06','3,3,0'],['W07','0,1,0']])sub(g,id,v);return g;}
function mid(){const g=C.createComparison();g.reviseValues('A',[1,0,1],1);g.reviseValues('B',[0,1,0],1);return g;}
const rows=[...[1,0,1].map((outcome,i)=>({id:'A'+i,group:'A',outcome})),...[0,1,0].map((outcome,i)=>({id:'B'+i,group:'B',outcome})),{id:'COPY',group:'A',outcome:1,copyOf:'A0'}];
function obs(rs=rows,ready=true){const g=C.createObservational();g.reviseRecords(rs,1);if(ready){sub(g,'V01','COMPARE_RATES');sub(g,'V03',rs.filter(x=>!x.copyOf).map(x=>x.id).sort().join(','));}return g;}
const g=mid(),o=obs(),i=inst(),first=C.queryBridge(LOOK,j(g),j(i));sub(g,'U01','2');sub(g,'U02','1');const next=(x=o,y=g)=>C.queryBridge(COUNTS,j(x),j(y)),second=next(),chain=(a=first,b=second)=>C.composeBridges(JSON.stringify(a),JSON.stringify(b));
check('existing binary originals map to full count tuple, copies excluded',()=>{A.deepEqual(second.results.map(x=>[x.taskId,x.answer,x.decision]),[['V04','2,0,3,1,0,3','PROPOSE_VALUE'],['V05','2,0,3,1,0,3','PROPOSE_VALUE']]);A.equal(second.results[0].originalIds.length,6)});
check('two step composition records both intermediate acceptances',()=>{const r=chain();A.deepEqual(r.intermediate.map(x=>[x.taskId,x.answer]),[['U01','2'],['U02','1']]);A.equal(r.status,'REVALIDATED_PROPOSAL_CHAIN');A.equal(r.independence,'UNKNOWN');A.equal(r.steps.length,2)});
check('receipt does not prove use or mutate sessions',()=>{const before=[j(i),j(g),j(o)];const r=chain();A.ok(r.limitation.includes('No proof of proposal use'));A.deepEqual([j(i),j(g),j(o)],before);A.equal(o.report().tasks.find(x=>x.id==='V04').status,'READY')});
check('proposal alone cannot satisfy intermediate acceptance',()=>A.throws(()=>chain(first,next(o,mid()))));
check('one accepted sum insufficient',()=>{const m=mid();sub(m,'U01','2');A.throws(()=>chain(first,next(o,m)))});
check('same numerical totals but different order rejected',()=>{const r=obs(rows.map(x=>x.id==='A1'?{...x,outcome:1}:x.id==='A2'?{...x,outcome:0}:x));A.equal(next(r).results[0].decision,'PROJECTION_MISMATCH');A.throws(()=>chain(first,next(r)))});
check('missing outcome never becomes zero',()=>{const r=obs(rows.map(x=>x.id==='B0'?{...x,outcome:null}:x));A.equal(next(r).results[0].decision,'MISSING_OUTCOME');A.throws(()=>chain(first,next(r)))});
check('target dependencies must be current',()=>{const r=next(obs(rows,false));A.equal(r.results[0].decision,'TARGET_DEPENDENCY_BLOCKED');A.throws(()=>chain(first,r))});
check('revised and reverted middle source requires new receipt',()=>{const m=mid();m.reviseValues('A',[2],2);m.reviseValues('A',[1,0,1],3);sub(m,'U01','2');sub(m,'U02','1');A.throws(()=>chain(first,next(o,m)))});
check('different trace prefix rejected despite equal values',()=>{const m=C.createComparison();m.reviseValues('B',[0,1,0],1);m.reviseValues('A',[1,0,1],1);sub(m,'U01','2');sub(m,'U02','1');A.throws(()=>chain(first,next(o,m)))});
check('already accepted first target not a new proposal',()=>{const m=mid();sub(m,'U01','2');const f=C.queryBridge(LOOK,j(m),j(i));sub(m,'U02','1');A.throws(()=>chain(f,next(o,m)))});
check('target already current not a new complete chain',()=>{const r=obs();sub(r,'V04','2,0,3,1,0,3');A.throws(()=>chain(first,next(r)))});
check('wrong direction and cycles unsupported',()=>{A.throws(()=>chain(second,first));A.throws(()=>chain(first,first));A.throws(()=>C.queryBridge(COUNTS,j(g),j(o)))});
check('both receipt and chain replay exact',()=>{A.deepEqual(C.verifyBridgeReceipt(JSON.stringify(second)),second);const r=chain();A.deepEqual(C.verifyBridgeChain(JSON.stringify(r)),r)});
check('altered receipt or intermediate linkage rejected',()=>{for(const edit of [r=>r.intermediate[0].submissionIndex=0,r=>r.steps[1].results[0].answer='9',r=>r.status='ACCEPTED',r=>r.steps.reverse()]){const r=chain();edit(r);A.throws(()=>C.verifyBridgeChain(JSON.stringify(r)))}});
check('size guard and malformed chain',()=>{A.throws(()=>C.composeBridges('x'.repeat(1000001),'{}'));A.throws(()=>C.verifyBridgeChain('{}'))});
console.log(n+' chain checks passed');
