/* R013: reusable deterministic contracts, selective invalidation. Local, unsigned simulation. */
const RioCollaboration=(()=>{
'use strict';
const clone=x=>JSON.parse(JSON.stringify(x));
const validId=x=>typeof x==='string'&&/^[A-Za-z][A-Za-z0-9_-]{0,63}$/.test(x)&&!['constructor','prototype','__proto__'].includes(x);
const normalize=x=>x.trim().toUpperCase().replace(/\s*,\s*/g,',');
function createGraph(def){
 if(!def||!validId(def.id)||!def.sources||Object.getPrototypeOf(def.sources)!==Object.prototype||!Array.isArray(def.tasks)||!def.tasks.length||def.tasks.length>100)throw Error('Invalid graph');
 const graphId=def.id, sources=new Map(), tasks=new Map(), order=[], rows=new Map(), trace=[];
 let sourceRevision=1,sequence=0;
 function jsonValue(x,seen=new Set()){if(x===null||typeof x==='string'||typeof x==='boolean'||(typeof x==='number'&&Number.isFinite(x)))return true;if(!x||typeof x!=='object'||seen.has(x))return false;seen.add(x);const ok=Array.isArray(x)?Array.from(x).every(v=>jsonValue(v,seen)):Object.getPrototypeOf(x)===Object.prototype&&Object.keys(x).every(k=>!['__proto__','constructor','prototype'].includes(k)&&jsonValue(x[k],seen));seen.delete(x);return ok;}
 for(const [id,value] of Object.entries(def.sources)){if(!validId(id)||!jsonValue(value))throw Error('Invalid source');sources.set(id,{value:clone(value),revision:1});}
 for(const t of def.tasks){if(!validId(t.id)||tasks.has(t.id)||typeof t.reference!=='function'||(t.normalize!=null&&typeof t.normalize!=='function')||!Array.isArray(t.deps)||!Array.isArray(t.sources)||!Array.isArray(t.role)||!Array.isArray(t.label)||t.role.length!==2||t.label.length!==2||![...t.role,...t.label].every(x=>typeof x==='string')||new Set(t.deps).size!==t.deps.length||new Set(t.sources).size!==t.sources.length||!t.sources.every(s=>sources.has(s)))throw Error('Invalid task');tasks.set(t.id,{id:t.id,deps:[...t.deps],sources:[...t.sources],role:[...t.role],label:[...t.label],reference:t.reference,normalize:t.normalize||normalize});}
 for(const t of tasks.values())if(!t.deps.every(d=>tasks.has(d)))throw Error('Unknown dependency');
 // Topological order computed once; freshness calculated once per graph operation.
 const pending=new Set(tasks.keys());while(pending.size){const ready=[...pending].filter(id=>tasks.get(id).deps.every(d=>!pending.has(d)));if(!ready.length)throw Error('Dependency cycle');for(const id of ready){order.push(id);pending.delete(id);}}
 const sourceVersions=t=>Object.fromEntries(t.sources.map(id=>[id,sources.get(id).revision]));
 function states(){const current=new Map();for(const id of order){const t=tasks.get(id),r=rows.get(id);current.set(id,!!r&&t.sources.every(s=>r.sourceVersions[s]===sources.get(s).revision)&&t.deps.every(d=>current.get(d)&&r.inputs[d]===rows.get(d).revision));}return current;}
 const inputs=(t,current)=>Object.fromEntries(t.deps.map(d=>[d,current.get(d)?rows.get(d).revision:null]));
 const token=(t,current)=>JSON.stringify([graphId,t.id,sourceVersions(t),inputs(t,current)]);
 function report(){const current=states();return {schema:'rio-collaboration/2',graphId,sourceRevision,sources:Object.fromEntries([...sources].map(([k,v])=>[k,clone(v)])),tasks:[...tasks.values()].map(t=>{const r=rows.get(t.id);return {id:t.id,role:[...t.role],label:[...t.label],deps:[...t.deps],sourceKeys:[...t.sources],token:token(t,current),status:current.get(t.id)?'ACCEPTED':t.deps.some(d=>!current.get(d))?'BLOCKED':r?'STALE':'READY',last:r?clone(r):null};}),trace:clone(trace),limitation:'Synthetic sequential role simulation, unsigned trace; not independent scientific accreditation.'};}
 function reviseSource(id,value,expectedRevision){const old=sources.get(id);if(!old||!jsonValue(value))throw Error('Invalid source revision');if(old.revision!==expectedRevision)return {accepted:false,reason:'STALE_SOURCE'};if(JSON.stringify(old.value)===JSON.stringify(value))return {accepted:true,idempotent:true,revision:old.revision};const before=states();sources.set(id,{value:clone(value),revision:old.revision+1});sourceRevision++;const after=states();const event={event:'SOURCE_REVISION',id,sourceRevision,revision:old.revision+1,value:clone(value),invalidated:order.filter(k=>before.get(k)&&!after.get(k))};trace.push(event);return {accepted:true,...clone(event)};}
 function submit(id,answer,expectedToken){const t=tasks.get(id);if(!t||typeof answer!=='string'||answer.length>128)throw Error('Invalid submission');const current=states(),v=t.normalize(answer);if(typeof v!=='string'||v.length>128)throw Error('Invalid normalized submission');let reason=t.deps.some(d=>!current.get(d))?'DEPENDENCY_BLOCKED':expectedToken!==token(t,current)?'STALE_INPUT':null;if(!reason){const ctx={sources:Object.fromEntries(t.sources.map(s=>[s,clone(sources.get(s).value)])),inputs:Object.fromEntries(t.deps.map(d=>[d,rows.get(d).answer]))};try{if(v!==t.reference(ctx))reason='INCORRECT';}catch{reason='CONTRACT_ERROR';}}
 const previous=rows.get(id),event={event:'SUBMISSION',id,sourceRevision,sourceVersions:sourceVersions(t),inputs:inputs(t,current),answer:v,reason,accepted:!reason};if(!reason){if(current.get(id)&&previous.answer===v){event.revision=previous.revision;event.idempotent=true;}else{event.revision=++sequence;rows.set(id,{id,answer:v,sourceRevision,sourceVersions:sourceVersions(t),inputs:inputs(t,current),revision:sequence});}}trace.push(event);return clone(event);}
 // Read-only plan for explicitly selected targets, using actual current contracts.
 function plan(targets){
  if(!Array.isArray(targets)||!targets.length||new Set(targets).size!==targets.length||!targets.every(id=>tasks.has(id)))throw Error('Invalid targets');
  const required=new Set();function visit(id){if(required.has(id))return;required.add(id);for(const d of tasks.get(id).deps)visit(d);}targets.forEach(visit);
  const current=states(),needed=order.filter(id=>required.has(id)&&!current.get(id));
  const affected=new Map();for(const id of [...order].reverse()){const descendants=new Set();for(const child of tasks.values())if(required.has(child.id)&&child.deps.includes(id)){if(!current.get(child.id))descendants.add(child.id);for(const x of affected.get(child.id)||[])descendants.add(x);}affected.set(id,descendants);}
  const ready=needed.filter(id=>tasks.get(id).deps.every(d=>current.get(d))).sort((a,b)=>affected.get(b).size-affected.get(a).size||order.indexOf(a)-order.indexOf(b));
  const describe=id=>({id,role:[...tasks.get(id).role],token:token(tasks.get(id),current),pendingDescendants:affected.get(id).size});
  return {graphId,targets:[...targets],required:order.filter(id=>required.has(id)),reuse:order.filter(id=>required.has(id)&&current.get(id)),ready:ready.map(describe),blocked:needed.filter(id=>!ready.includes(id)).map(id=>({id,role:[...tasks.get(id).role],waitingFor:tasks.get(id).deps.filter(d=>!current.get(d))})),outOfScope:order.filter(id=>!required.has(id)),complete:needed.length===0};
 }
 return {report,reviseSource,submit,plan};
}
const corpus=c=>[{id:'A',root:'R1',value:2},{id:'B',root:'R1',value:2,copyOf:'A'},{id:'C',root:'R2',value:c}];
const sum=a=>a.reduce((x,y)=>x+y,0);
const task=(id,role,deps,sources,label,reference,normalizer)=>({id,role,deps,sources,label,reference,normalize:normalizer});
function create(){const engine=createGraph({id:'parity',sources:{corpus:corpus(7)},tasks:[
 task('T01',['Archivista','Archivist'],[],['corpus'],['Fuentes originales (IDs separados por comas)','Original sources (comma-separated IDs)'],({sources:s})=>s.corpus.filter(x=>!x.copyOf).map(x=>x.id).sort().join(','),x=>normalize(x).split(',').sort().join(',')),
 task('T02',['Estadístico','Statistician'],['T01'],['corpus'],['Pares,total (dos enteros separados por coma)','Even,total (two integers separated by comma)'],({sources:s,inputs:i})=>{const a=s.corpus.filter(x=>i.T01.split(',').includes(x.id));return a.filter(x=>x.value%2===0).length+','+a.length;}),
 task('T03',['Refutador','Refuter'],['T01'],['corpus'],['ID del contraejemplo a «todos son pares», o NONE','Counterexample ID to “all are even”, or NONE'],({sources:s,inputs:i})=>s.corpus.find(x=>i.T01.split(',').includes(x.id)&&x.value%2!==0)?.id||'NONE'),
 task('T04',['Auditor','Auditor'],['T02','T03'],[],['REFUTED o SUPPORTED_FINITE','REFUTED or SUPPORTED_FINITE'],({inputs:i})=>{const [even,total]=i.T02.split(',').map(Number);if((even<total)!==(i.T03!=='NONE'))throw Error('Inconsistent accepted inputs');return i.T03==='NONE'?'SUPPORTED_FINITE':'REFUTED';}),
 task('T05',['Reconciliador','Reconciler'],['T04'],[],['REFUTED_IN_CORPUS o SUPPORTED_IN_CORPUS','REFUTED_IN_CORPUS or SUPPORTED_IN_CORPUS'],({inputs:i})=>i.T04==='REFUTED'?'REFUTED_IN_CORPUS':'SUPPORTED_IN_CORPUS') ]});
 return {report(){const r=engine.report();return {...r,sources:r.sources.corpus.value};},submit:engine.submit,plan:engine.plan,revise(){const s=engine.report().sources.corpus;engine.reviseSource('corpus',corpus(s.value[2].value===7?8:7),s.revision);return this.report();}};
}
function createComparison(){const engine=createGraph({id:'comparison',sources:{A:[2,4,6],B:[1,3,5]},tasks:[
 task('U01',['Calculador A','Calculator A'],[],['A'],['Suma de A','Sum of A'],({sources:s})=>String(sum(s.A))),
 task('U02',['Calculador B','Calculator B'],[],['B'],['Suma de B','Sum of B'],({sources:s})=>String(sum(s.B))),
 task('U03',['Auditor','Auditor'],['U01','U02'],[],['Suma conjunta','Combined sum'],({inputs:i})=>String(Number(i.U01)+Number(i.U02))),
 task('U04',['Refutador','Refuter'],['U01','U02'],[],['A_GT, B_GT o EQUAL','A_GT, B_GT or EQUAL'],({inputs:i})=>Number(i.U01)>Number(i.U02)?'A_GT':Number(i.U01)<Number(i.U02)?'B_GT':'EQUAL'),
 task('U05',['Reconciliador','Reconciler'],['U03','U04'],[],['Total,relación (p. ej. 10,EQUAL)','Total,relation (e.g. 10,EQUAL)'],({inputs:i})=>i.U03+','+i.U04)]});
 return {report:engine.report,submit:engine.submit,plan:engine.plan,revise(){const b=engine.report().sources.B;engine.reviseSource('B',b.value[2]===5?[1,3,8]:[1,3,5],b.revision);return engine.report();}};
}
return {create,createGraph,createComparison};})();
if(typeof module!=='undefined'&&module.exports)module.exports=RioCollaboration;
