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
// R018: bounded integer inputs; reject invalid revisions before graph mutation.
function comparisonValues(value){
 if(!Array.isArray(value)||value.length<1||value.length>64||!Array.from(value).every(x=>Number.isSafeInteger(x)&&Math.abs(x)<=1000000))throw Error('Invalid comparison values');
 return Array.from(value,x=>x===0?0:x);
}
function parseComparison(text){if(typeof text!=='string'||text.length>768)throw Error('Invalid comparison values');const parts=text.split(',').map(s=>s.trim());if(parts.some(s=>!/^[-+]?\d+$/.test(s)))throw Error('Invalid comparison values');return comparisonValues(parts.map(Number));}
function createComparison(a=[2,4,6],b=[1,3,5]){const engine=createGraph({id:'comparison',sources:{A:comparisonValues(a),B:comparisonValues(b)},tasks:[
 task('U01',['Calculador A','Calculator A'],[],['A'],['Suma de A','Sum of A'],({sources:s})=>String(sum(s.A))),
 task('U02',['Calculador B','Calculator B'],[],['B'],['Suma de B','Sum of B'],({sources:s})=>String(sum(s.B))),
 task('U03',['Auditor','Auditor'],['U01','U02'],[],['Suma conjunta','Combined sum'],({inputs:i})=>String(Number(i.U01)+Number(i.U02))),
 task('U04',['Refutador','Refuter'],['U01','U02'],[],['A_GT, B_GT o EQUAL','A_GT, B_GT or EQUAL'],({inputs:i})=>Number(i.U01)>Number(i.U02)?'A_GT':Number(i.U01)<Number(i.U02)?'B_GT':'EQUAL'),
 task('U05',['Reconciliador','Reconciler'],['U03','U04'],[],['Total,relación (p. ej. 10,EQUAL)','Total,relation (e.g. 10,EQUAL)'],({inputs:i})=>i.U03+','+i.U04)]});
 return {report:engine.report,submit:engine.submit,plan:engine.plan,reviseValues(id,values,expectedRevision){if(!['A','B'].includes(id))throw Error('Invalid comparison source');return engine.reviseSource(id,comparisonValues(values),expectedRevision);},revise(){const b=engine.report().sources.B;engine.reviseSource('B',b.value[2]===5?[1,3,8]:[1,3,5],b.revision);return engine.report();}};
}
// R019: bounded typed observational records, including reconciled direct copies.
function observationalRecords(value){
 if(!Array.isArray(value)||value.length<2||value.length>32)throw Error('Invalid observational records');
 const byId=new Map();
 const rows=Array.from(value,r=>{
  if(!r||Object.getPrototypeOf(r)!==Object.prototype||Object.keys(r).some(k=>!['id','group','outcome','copyOf'].includes(k))||typeof r.id!=='string'||! /^[A-Z][A-Z0-9_]{0,7}$/.test(r.id)||byId.has(r.id)||!['A','B'].includes(r.group)||![0,1,null].includes(r.outcome)||('copyOf' in r&&typeof r.copyOf!=='string'))throw Error('Invalid observational row');
  const row={id:r.id,group:r.group,outcome:r.outcome,...('copyOf' in r?{copyOf:r.copyOf}:{})};byId.set(row.id,row);return row;
 });
 for(const r of rows)if('copyOf' in r){const original=byId.get(r.copyOf);if(!original||'copyOf' in original||r.group!==original.group||r.outcome!==original.outcome)throw Error('Unreconciled copy');}
 const originals=rows.filter(r=>!('copyOf' in r));
 if(!['A','B'].every(g=>originals.some(r=>r.group===g))||originals.map(r=>r.id).join(',').length>128)throw Error('Missing group or original ID list too long');
 return rows;
}
function parseObservational(text){if(typeof text!=='string'||text.length>8192)throw Error('Invalid observational records');return observationalRecords(JSON.parse(text));}
function createObservational(initialRecords){
 const protocol={question:'COMPARE_RATES',design:'OBSERVATIONAL',allocation:'NOT_RANDOMIZED',outcome:'BINARY_OR_MISSING'};
 const records=b2=>[{id:'A1',group:'A',outcome:1},{id:'A2',group:'A',outcome:1},{id:'A3',group:'A',outcome:null},{id:'B1',group:'B',outcome:0},{id:'B2',group:'B',outcome:b2},{id:'B3',group:'B',outcome:null},{id:'COPY_B1',group:'B',outcome:0,copyOf:'B1'}];
 const selected=(s,i)=>s.records.filter(x=>i.V03.split(',').includes(x.id));
 function countRows(s,i){const counts={A:[0,0,0],B:[0,0,0]};for(const x of selected(s,i)){const g=counts[x.group];g[2]++;if(x.outcome===1)g[0]++;if(x.outcome===null)g[1]++;}return [...counts.A,...counts.B].join(',');}
 function replicateRows(s,i){const rows=selected(s,i);return ['A','B'].flatMap(g=>{const r=rows.filter(x=>x.group===g);return [r.filter(x=>x.outcome===1).length,r.filter(x=>x.outcome===null).length,r.length];}).join(',');}
 const graph=createGraph({id:'observational',sources:{protocol,records:observationalRecords(initialRecords===undefined?records(0):initialRecords)},tasks:[
 task('V01',['Investigador','Researcher'],[],['protocol'],['Objetivo: COMPARE_RATES','Objective: COMPARE_RATES'],({sources:s})=>s.protocol.question),
 task('V02',['Metodólogo','Methodologist'],['V01'],['protocol'],['Diseño: OBSERVATIONAL o RANDOMIZED','Design: OBSERVATIONAL or RANDOMIZED'],({sources:s})=>s.protocol.design),
 task('V03',['Bibliotecario','Librarian'],[],['records'],['IDs originales, separados por comas (excluye copias)','Original IDs, comma-separated (exclude copies)'],({sources:s})=>s.records.filter(r=>!r.copyOf).map(r=>r.id).sort().join(','),x=>normalize(x).split(',').sort().join(',')),
 task('V04',['Experimentador','Experimenter'],['V01','V03'],['records'],['A: positivos,faltantes,total; B: positivos,faltantes,total (6 enteros separados por comas)','A: positive,missing,total; B: positive,missing,total (6 comma-separated integers)'],({sources:s,inputs:i})=>countRows(s,i)),
 task('V05',['Replicador','Replicator'],['V01','V03'],['records'],['Recalcula A y B por separado: positivos,faltantes,total (6 enteros separados por comas)','Recalculate A and B separately: positive,missing,total (6 comma-separated integers)'],({sources:s,inputs:i})=>replicateRows(s,i)),
 task('V06',['Auditor','Auditor'],['V04','V05'],[],['Límites de positivos A mín,máx; B mín,máx (4 enteros separados por comas)','Positive count bounds A min,max; B min,max (4 comma-separated integers)'],({inputs:i})=>{if(i.V04!==i.V05)throw Error('Replication discrepancy');const [a,am,an,b,bm,bn]=i.V04.split(',').map(Number);if(an===0||bn===0||a+am>an||b+bm>bn)throw Error('Invalid denominators');return [a,a+am,b,b+bm].join(',');}),
 task('V07',['Epistemólogo','Epistemologist'],['V02'],['protocol'],['DESCRIPTIVE_ONLY o CAUSAL_PROVEN','DESCRIPTIVE_ONLY or CAUSAL_PROVEN'],({sources:s,inputs:i})=>{if(i.V02!=='OBSERVATIONAL'||s.protocol.allocation!=='NOT_RANDOMIZED')throw Error('Outside finite observational contract');return 'DESCRIPTIVE_ONLY';}),
 task('V08',['Reconciliador','Reconciler'],['V04','V06','V07'],[],['A_STRICT_GT o STRICT_A_GT_NOT_GUARANTEED,DESCRIPTIVE_ONLY','A_STRICT_GT or STRICT_A_GT_NOT_GUARANTEED,DESCRIPTIVE_ONLY'],({inputs:i})=>{const [al,au,bl,bu]=i.V06.split(',').map(Number);const [,,an,,,bn]=i.V04.split(',').map(Number);return (al*bn>bu*an?'A_STRICT_GT':'STRICT_A_GT_NOT_GUARANTEED')+','+i.V07;})
 ]});
 return {report:graph.report,submit:graph.submit,plan:graph.plan,reviseRecords(value,expectedRevision){return graph.reviseSource('records',observationalRecords(value),expectedRevision);},revise(){const r=graph.report().sources.records;graph.reviseSource('records',records(r.value.find(x=>x.id==='B2')?.outcome===0?1:0),r.revision);return graph.report();}};
}
// R017: finite instrumentation exercise; cost units are abstract probes, not time.
function createInstrument(){
 const keys=[2,4,6,8], practice=[2,5,8];
 const cases=last=>({practice,transfer:[1,4,last]});
 const all=s=>[...s.cases.practice,...s.cases.transfer];
 function linear(keys,q){let probes=0;for(const k of keys){probes++;if(k===q)return {bit:1,probes};}return {bit:0,probes};}
 function binary(keys,q){let lo=0,hi=keys.length-1,probes=0;while(lo<=hi){const mid=Math.floor((lo+hi)/2);probes++;if(keys[mid]===q)return {bit:1,probes};if(keys[mid]<q)lo=mid+1;else hi=mid-1;}return {bit:0,probes};}
 const bits=(keys,qs,fn)=>qs.map(q=>fn(keys,q).bit).join(',');
 const graph=createGraph({id:'instrument',sources:{keys,cases:cases(10)},tasks:[
 task('W01',['Relacionador','Relator'],[],['keys'],['Pares clave:posición (índice base cero, separados por comas)','Key:position pairs (zero-based, comma-separated)'],({sources:s})=>s.keys.map((k,i)=>k+':'+i).join(',')),
 task('W02',['Programador','Programmer'],['W01'],['keys','cases'],['Vector 0/1 de búsqueda binaria: práctica seguida de transferencia','Binary lookup 0/1 vector: practice then transfer'],({sources:s})=>bits(s.keys,all(s),binary)),
 task('W03',['Calibrador','Calibrator'],['W02'],['keys','cases'],['Regla ingenua «par = presente»: TP,FP,TN,FN frente a pertenencia exacta','Naive rule “even = present”: TP,FP,TN,FN versus exact membership'],({sources:s,inputs:i})=>{const actual=all(s).map(q=>Number(s.keys.includes(q)));if(actual.join(',')!==i.W02)throw Error('Oracle discrepancy');const c=[0,0,0,0];all(s).forEach((q,j)=>{const p=q%2===0;c[p?(actual[j]?0:1):(actual[j]?3:2)]++;});return c.join(',');}),
 task('W04',['Optimizador','Optimizer'],['W02'],['keys','cases'],['Sondas totales lineales,binarias,LINEAR o BINARY (desempate LINEAR)','Total linear,binary probes,LINEAR or BINARY (tie LINEAR)'],({sources:s,inputs:i})=>{const qs=all(s);if(bits(s.keys,qs,linear)!==i.W02)throw Error('Non-equivalent outputs');const l=qs.reduce((n,q)=>n+linear(s.keys,q).probes,0),b=qs.reduce((n,q)=>n+binary(s.keys,q).probes,0);return [l,b,b<l?'BINARY':'LINEAR'].join(',');}),
 task('W05',['Innovador','Innovator'],['W04'],['keys','cases'],['Costo índice: una unidad por clave y por consulta; costo,INDEX o algoritmo ganador (sólo si menor)','Index cost: one unit per key and query; cost,INDEX or winning algorithm (only if lower)'],({sources:s,inputs:i})=>{const [l,b,best]=i.W04.split(','),qs=all(s),idx=new Set(s.keys);if(qs.some(q=>idx.has(q)!==!!binary(s.keys,q).bit))throw Error('Index discrepancy');const c=s.keys.length+qs.length;return c+','+(c<Math.min(Number(l),Number(b))?'INDEX':best);}),
 task('W06',['Pedagogo','Pedagogue'],[],['cases'],['Cantidad de práctica,transferencia,solapamientos de valores','Practice count,transfer count,overlapping distinct values'],({sources:s})=>[s.cases.practice.length,s.cases.transfer.length,new Set(s.cases.practice.filter(q=>s.cases.transfer.includes(q))).size].join(',')),
 task('W07',['Principiante','Beginner'],['W06'],['keys','cases'],['Vector 0/1 sólo de las consultas de transferencia','0/1 vector for transfer queries only'],({sources:s})=>s.cases.transfer.map(q=>Number(s.keys.includes(q))).join(',')),
 task('W08',['Orquestador','Orchestrator'],['W03','W05','W07'],[],['Algoritmo seleccionado,FP de regla ingenua,FINITE_ONLY','Selected algorithm,naive rule FP,FINITE_ONLY'],({inputs:i})=>i.W05.split(',')[1]+','+i.W03.split(',')[1]+',FINITE_ONLY')
 ]});
 return {report:graph.report,submit:graph.submit,plan:graph.plan,revise(){const c=graph.report().sources.cases;graph.reviseSource('cases',cases(c.value.transfer[2]===10?6:10),c.revision);return graph.report();}};
}
// R021: reconstruct a supported UI session from its default genesis and replay every event.
// Equality is structural; claims about who performed an event cannot be verified locally.
function equalReport(a,b,depth=0){
 if(depth>24)return false;
 if(a===b)return true;
 if(!a||!b||typeof a!=='object'||typeof b!=='object'||Array.isArray(a)!==Array.isArray(b))return false;
 const ak=Object.keys(a),bk=Object.keys(b);
 return ak.length===bk.length&&ak.every(k=>Object.hasOwn(b,k)&&equalReport(a[k],b[k],depth+1));
}
function replay(text,stop,onEvent){
 if(typeof text!=='string'||text.length>1000000)throw Error('Invalid session size');
 const saved=JSON.parse(text),factories={parity:create,comparison:createComparison,observational:createObservational,instrument:createInstrument};
 if(!saved||saved.schema!=='rio-collaboration/2'||!Object.hasOwn(factories,saved.graphId)||!Array.isArray(saved.trace)||saved.trace.length>500)throw Error('Unsupported session');
 const engine=factories[saved.graphId]();
 if(stop!==undefined&&(!Number.isInteger(stop)||stop<0||stop>saved.trace.length))throw Error('Invalid replay prefix');
 for(const ev of saved.trace.slice(0,stop===undefined?saved.trace.length:stop)){
  if(!ev||typeof ev!=='object'||Array.isArray(ev))throw Error('Invalid event');
  const before=engine.report();
  if(ev.event==='SOURCE_REVISION'){
   if(saved.graphId==='comparison'){
    if(!['A','B'].includes(ev.id))throw Error('Invalid comparison revision');
    engine.reviseValues(ev.id,ev.value,before.sources[ev.id].revision);
   }else if(saved.graphId==='observational'){
    if(ev.id!=='records')throw Error('Invalid record revision');
    engine.reviseRecords(ev.value,before.sources.records.revision);
   }else engine.revise();
  }else if(ev.event==='SUBMISSION'){
   const t=before.tasks.find(x=>x.id===ev.id);
   if(!t||typeof ev.answer!=='string')throw Error('Invalid submission event');
   // Older reports omit the offered token. STALE_INPUT is reproducible as a rejection,
   // but the originally offered token itself cannot be recovered.
   engine.submit(t.id,ev.answer,ev.reason==='STALE_INPUT'?'':t.token);
  }else throw Error('Unknown event');
  const after=engine.report();
  if(after.trace.length!==before.trace.length+1||!equalReport(after.trace.at(-1),ev))throw Error('Event replay mismatch');
  if(onEvent)onEvent(after,ev);
 }
 if(stop===undefined&&!equalReport(engine.report(),saved))throw Error('Session replay mismatch');
 return engine;
}
function restore(text){return replay(text);}
// R022: memory proposals compare replay-validated local contract inputs, not revision IDs.
// Both reports must reproduce from a trusted built-in genesis. No acceptance is copied.
function memory(targetText,archiveText,targets){
 return memoryReports(restore(targetText),restore(archiveText).report(),targets);
}
function memoryReports(live,a,targets){
 const t=live.report();
 if(t.graphId!==a.graphId)throw Error('Incompatible mission');
 const required=new Set(live.plan(targets===undefined?t.tasks.map(x=>x.id):targets).required);
 const tm=new Map(t.tasks.map(x=>[x.id,x])),am=new Map(a.tasks.map(x=>[x.id,x]));
 const value=(r,k)=>r.graphId==='parity'&&k==='corpus'?r.sources:r.sources[k].value;
 const sourcesEqual=id=>tm.get(id).sourceKeys.every(k=>equalReport(value(t,k),value(a,k)));
 const memo=new Map();
 function compatibleAccepted(id){
  if(memo.has(id))return memo.get(id);
  const x=tm.get(id),y=am.get(id);
  const ok=x.status==='ACCEPTED'&&y.status==='ACCEPTED'&&x.last.answer===y.last.answer&&sourcesEqual(id)&&x.deps.every(compatibleAccepted);
  memo.set(id,ok);return ok;
 }
 const tasks=t.tasks.map(x=>{
  const y=am.get(x.id);
  const decision=!required.has(x.id)?'OUT_OF_SCOPE':x.status==='ACCEPTED'?'CURRENT':x.status==='BLOCKED'?'BLOCKED':y.status!=='ACCEPTED'?'ARCHIVE_NOT_CURRENT':!sourcesEqual(x.id)?'DIFFERENT_SOURCES':!x.deps.every(compatibleAccepted)?'DIFFERENT_DEPENDENCIES':'PROPOSE_DRAFT';
  return {id:x.id,decision,...(decision==='PROPOSE_DRAFT'?{answer:y.last.answer,archiveRevision:y.last.revision,targetToken:x.token}:{})};
 });
 return {schema:'rio-guild-memory/1',graphId:t.graphId,tasks,limitation:'Same built-in contracts and structurally equal inputs, including transitive dependencies. Proposals only. No real-world source identity, authorship, or independent evidence established.'};
}
// R023: bounded, explicitly exported experience index. Local IDs are not source identities.
const INDEX_LIMIT=1000000, INDEX_COUNT=12;
function createExperienceIndex(){
 const records=[];
 const snapshot=()=>({schema:'rio-experience-index/1',entries:records.map(r=>({id:r.id,trace:clone(r.trace)}))});
 function add(text){
  const trace=restore(text).report();
  const existing=records.find(r=>equalReport(r.trace,trace));
  if(existing)return {id:existing.id,added:false};
  if(records.length>=INDEX_COUNT)throw Error('Index entry limit');
  const id='E'+String(records.length+1).padStart(3,'0');
  if(JSON.stringify({schema:'rio-experience-index/1',entries:[...records,{id,trace}]}).length>INDEX_LIMIT)throw Error('Index size limit');
  records.push({id,trace});return {id,added:true};
 }
 function catalog(){return records.map(({id,trace:r})=>({id,graphId:r.graphId,sourceRevision:r.sourceRevision,events:r.trace.length,current:r.tasks.filter(t=>t.status==='ACCEPTED').map(t=>t.id),pending:r.tasks.filter(t=>t.status!=='ACCEPTED').map(t=>({id:t.id,status:t.status})),rejections:r.trace.filter(e=>e.event==='SUBMISSION'&&!e.accepted).map(e=>({id:e.id,reason:e.reason,sourceRevision:e.sourceRevision})),limitation:'Local replay-validated trace; no authentication or independent evidence.'}));}
 function query(targetText,targets){
  const live=restore(targetText),graphId=live.report().graphId;
  // Validate even when there are no matching records.
  live.plan(targets===undefined?live.report().tasks.map(t=>t.id):targets);
  const matches=records.filter(r=>r.trace.graphId===graphId),proposals=[];
  for(const r of matches){const result=memoryReports(live,r.trace,targets);for(const t of result.tasks)if(t.decision==='PROPOSE_DRAFT')proposals.push({...t,experienceId:r.id});}
  return {schema:'rio-experience-query/1',graphId,examined:matches.length,excluded:records.length-matches.length,proposals};
 }
 return {add,catalog,query,trace(id){const r=records.find(x=>x.id===id);if(!r)throw Error('Unknown experience');return JSON.stringify(r.trace);},export:()=>JSON.stringify(snapshot())};
}
function importExperienceIndex(text){
 if(typeof text!=='string'||text.length>INDEX_LIMIT)throw Error('Invalid index size');
 const saved=JSON.parse(text);
 if(!saved||saved.schema!=='rio-experience-index/1'||!Array.isArray(saved.entries)||saved.entries.length>INDEX_COUNT)throw Error('Invalid index');
 const next=createExperienceIndex();
 for(const r of saved.entries){if(!r||typeof r.id!=='string'||!r.trace)throw Error('Invalid entry');const added=next.add(JSON.stringify(r.trace));if(!added.added||added.id!==r.id)throw Error('Duplicate or mismatched entry ID');}
 if(!equalReport(JSON.parse(next.export()),saved))throw Error('Index replay mismatch');
 return next;
}
// R024: portable reuse genealogy. A declared copy is not proof of authorship.
// Retain the entire validated origin instead of depending on an index-local ID.
function captureReuse(targetText,archiveText,taskId,experienceId=null){
 const live=restore(targetText),archive=restore(archiveText).report();
 if(experienceId!==null&&(typeof experienceId!=='string'||!/^E[0-9]{3}$/.test(experienceId)))throw Error('Invalid experience label');
 const proposal=memoryReports(live,archive,[taskId]).tasks.find(t=>t.id===taskId);
 if(proposal?.decision!=='PROPOSE_DRAFT')throw Error('Incompatible reuse');
 return {target:live.report(),archive,taskId,experienceId};
}
function deriveLink(sessionText,archive,taskId,experienceId,copyCount,submissionIndex){
 if(!Number.isInteger(copyCount)||!Number.isInteger(submissionIndex)||copyCount<0||submissionIndex<copyCount)throw Error('Invalid genealogy position');
 const copiedAt=replay(sessionText,copyCount),before=replay(sessionText,submissionIndex),full=JSON.parse(sessionText);
 const p=memoryReports(copiedAt,archive,[taskId]).tasks.find(t=>t.id===taskId),t=before.report().tasks.find(t=>t.id===taskId),event=full.trace[submissionIndex];
 if(p?.decision!=='PROPOSE_DRAFT'||!t||t.token!==p.targetToken||t.status==='ACCEPTED'||event?.event!=='SUBMISSION'||event.id!==taskId||event.reason==='STALE_INPUT'||event.reason==='DEPENDENCY_BLOCKED')throw Error('Genealogy contract changed');
 if(experienceId!==null&&(typeof experienceId!=='string'||!/^E[0-9]{3}$/.test(experienceId)))throw Error('Invalid experience label');
 return {taskId,experienceId,copyCount,submissionIndex,archiveRevision:p.archiveRevision,sourceAnswer:p.answer,submittedAnswer:event.answer,relation:event.answer===p.answer?'COPIED':'MODIFIED',accepted:event.accepted,acceptedRevision:event.accepted?event.revision:null};
}
function recordReuse(capture,sessionText){
 const final=restore(sessionText).report(),n=final.trace.length-1,copyCount=capture.target.trace.length;
 if(!equalReport(replay(sessionText,copyCount).report(),capture.target))throw Error('Different target history');
 const archive=restore(JSON.stringify(capture.archive)).report();
 const result={archive,link:deriveLink(sessionText,archive,capture.taskId,capture.experienceId,copyCount,n)};
 if(capture.ancestry!==undefined){const a=parseAncestry(capture.ancestry);if(!equalReport(a.nodes.at(-1).session,archive))throw Error('Ancestry origin mismatch');result.ancestry=capture.ancestry;}
 return result;
}
// Bundle deduplicates identical archived reports; links never depend on the mutable index.
function genealogyBundle(sessionText,records){
 const session=restore(sessionText).report(),archives=[],links=[];
 if(!Array.isArray(records)||records.length>32)throw Error('Genealogy link limit');
 for(const r of records){
  if(r.ancestry!==undefined&&parseAncestry(r.ancestry).nodes.length>1)throw Error('Use multigeneration format');
  const archive=restore(JSON.stringify(r.archive)).report(),l=r.link;
  const expected=deriveLink(sessionText,archive,l.taskId,l.experienceId,l.copyCount,l.submissionIndex);
  if(!equalReport(expected,l)||links.some(x=>x.submissionIndex===l.submissionIndex))throw Error('Invalid genealogy link');
  let origin=archives.findIndex(a=>equalReport(a,archive));if(origin<0){origin=archives.length;archives.push(archive);}
  links.push({...expected,origin});
 }
 const text=JSON.stringify({schema:'rio-reuse-genealogy/1',session,archives,links});
 if(text.length>1000000)throw Error('Genealogy size limit');return text;
}
function importGenealogy(text){
 if(typeof text!=='string'||text.length>1000000)throw Error('Invalid genealogy size');
 const saved=JSON.parse(text);
 if(!saved||saved.schema!=='rio-reuse-genealogy/1'||!Array.isArray(saved.links)||!Array.isArray(saved.archives)||saved.links.length>32||saved.archives.length>32)throw Error('Invalid genealogy');
 const records=saved.links.map(({origin,...link})=>{if(!Number.isInteger(origin)||!saved.archives[origin])throw Error('Missing archive');return {archive:saved.archives[origin],link};});
 const sessionText=JSON.stringify(saved.session),canonical=genealogyBundle(sessionText,records);
 if(!equalReport(JSON.parse(canonical),saved))throw Error('Genealogy replay mismatch');
 return {engine:restore(sessionText),records:clone(records)};
}
// R025: explicit, bounded DAG of declared reuse. Node identity includes history AND parent links.
const ANCESTRY_SCHEMA='rio-reuse-ancestry/1', ANCESTRY_NODES=64, ANCESTRY_EDGES=128, ANCESTRY_DEPTH=16;
function ancestryOrder(nodes,root){const visited=new Set(),order=[];function visit(i){if(visited.has(i))return;visited.add(i);for(const l of nodes[i].links)visit(l.origin);order.push(i);}visit(root);return order;}
function ancestrySubgraph(nodes,root){const order=ancestryOrder(nodes,root),map=new Map(order.map((v,i)=>[v,i]));return {schema:ANCESTRY_SCHEMA,nodes:order.map(i=>({session:nodes[i].session,links:nodes[i].links.map(l=>({...l,origin:map.get(l.origin)}))})),root:order.length-1};}
function parseAncestry(text){
 if(typeof text!=='string'||text.length>1000000)throw Error('Invalid ancestry size');
 const v=JSON.parse(text);
 if(!v||v.schema!==ANCESTRY_SCHEMA||!Array.isArray(v.nodes)||!v.nodes.length||v.nodes.length>ANCESTRY_NODES||v.root!==v.nodes.length-1||Object.keys(v).length!==3)throw Error('Invalid ancestry graph');
 const nodes=[],depths=[];let edges=0;
 for(const [i,node] of v.nodes.entries()){
  if(!node||Object.keys(node).length!==2||!node.session||!Array.isArray(node.links)||node.links.length>32)throw Error('Invalid ancestry node');
  const sessionText=JSON.stringify(node.session),session=restore(sessionText).report(),links=[],used=new Set();let depth=0;
  for(const l of node.links){
   if(!l||!Number.isInteger(l.origin)||l.origin<0||l.origin>=i||used.has(l.submissionIndex)||++edges>ANCESTRY_EDGES)throw Error('Invalid ancestry edge');
   const {origin,...link}=l,expected=deriveLink(sessionText,nodes[origin].session,link.taskId,link.experienceId,link.copyCount,link.submissionIndex);
   if(!equalReport(expected,link))throw Error('Ancestry link mismatch');
   links.push({...expected,origin});used.add(link.submissionIndex);depth=Math.max(depth,depths[origin]+1);
  }
  const normalized={session,links};if(depth>ANCESTRY_DEPTH||nodes.some(n=>equalReport(n,normalized))||!equalReport(node,normalized))throw Error('Invalid or duplicate ancestry node');
  nodes.push(normalized);depths.push(depth);
 }
 const order=ancestryOrder(nodes,v.root);if(order.length!==nodes.length||order.some((n,i)=>n!==i))throw Error('Noncanonical or unreachable ancestry node');
 return {schema:ANCESTRY_SCHEMA,nodes,root:v.root};
}
function ancestryBundle(sessionText,records){
 const session=restore(sessionText).report(),nodes=[];
 if(!Array.isArray(records)||records.length>32)throw Error('Genealogy link limit');
 function intern(node){const i=nodes.findIndex(n=>equalReport(n,node));if(i>=0)return i;if(nodes.length>=ANCESTRY_NODES)throw Error('Ancestry node limit');nodes.push(node);return nodes.length-1;}
 const links=[];
 for(const r of records){
  const archive=restore(JSON.stringify(r.archive)).report(),l=r.link,expected=deriveLink(sessionText,archive,l.taskId,l.experienceId,l.copyCount,l.submissionIndex);
  if(!equalReport(l,expected)||links.some(x=>x.submissionIndex===l.submissionIndex))throw Error('Invalid ancestry record');
  let origin;
  if(r.ancestry!==undefined){const a=parseAncestry(r.ancestry),map=[];if(!equalReport(a.nodes[a.root].session,archive))throw Error('Ancestry origin mismatch');for(const n of a.nodes)map.push(intern({session:n.session,links:n.links.map(x=>({...x,origin:map[x.origin]}))}));origin=map[a.root];}
  else origin=intern({session:archive,links:[]});
  links.push({...expected,origin});
 }
 const root=intern({session,links}),text=JSON.stringify(ancestrySubgraph(nodes,root));parseAncestry(text);return text;
}
function importAncestry(text){
 const v=parseAncestry(text),root=v.nodes[v.root];
 return {engine:restore(JSON.stringify(root.session)),records:root.links.map(({origin,...link})=>({archive:clone(v.nodes[origin].session),link:clone(link),...(v.nodes[origin].links.length?{ancestry:JSON.stringify(ancestrySubgraph(v.nodes,origin))}:{})})),summary:{nodes:v.nodes.length,edges:v.nodes.reduce((n,x)=>n+x.links.length,0),unrecordedOrigins:v.nodes.filter(n=>!n.links.length).length}};
}
function ancestryQuery(targetText,text,targets){const a=parseAncestry(text);return memoryReports(restore(targetText),a.nodes[a.root].session,targets);}
// R026: search all validated nodes; distance is shortest recorded path, not credibility.
function ancestrySearch(targetText,text,targets){
 const a=parseAncestry(text),live=restore(targetText),r=live.report();
 live.plan(targets===undefined?r.tasks.map(t=>t.id):targets);
 if(r.graphId!==a.nodes[a.root].session.graphId)throw Error('Incompatible mission');
 const distance=Array(a.nodes.length).fill(Infinity);distance[a.root]=0;
 for(let i=a.root;i>=0;i--)for(const l of a.nodes[i].links)distance[l.origin]=Math.min(distance[l.origin],distance[i]+1);
 const proposals=[];
 for(let i=0;i<a.nodes.length;i++){const n=a.nodes[i];for(const t of memoryReports(live,n.session,targets).tasks)if(t.decision==='PROPOSE_DRAFT')proposals.push({...t,origin:i,distance:distance[i]});}
 proposals.sort((a,b)=>a.distance-b.distance||b.origin-a.origin||a.id.localeCompare(b.id));
 return {schema:'rio-ancestry-search/1',graphId:r.graphId,examined:a.nodes.length,edges:a.nodes.reduce((n,x)=>n+x.links.length,0),proposals};
}
function captureAncestry(targetText,text,taskId,origin){const a=parseAncestry(text),i=origin===undefined?a.root:origin;if(!Number.isInteger(i)||i<0||i>=a.nodes.length)throw Error('Invalid ancestry origin');return {...captureReuse(targetText,JSON.stringify(a.nodes[i].session),taskId),ancestry:JSON.stringify(ancestrySubgraph(a.nodes,i))};}
// R027: merge validated genealogies without treating their count as independent evidence.
const FOREST_SCHEMA='rio-reuse-forest/1',FOREST_ROOTS=12;
function mergeAncestries(texts){
 if(!Array.isArray(texts)||!texts.length||texts.length>FOREST_ROOTS||texts.some(t=>typeof t!=='string')||texts.reduce((n,t)=>n+t.length,0)>INDEX_LIMIT)throw Error('Forest input limit');
 const nodes=[],roots=[];let edges=0;
 for(const text of texts){const a=parseAncestry(text),map=[];
  for(const n of a.nodes){const node={session:n.session,links:n.links.map(l=>({...l,origin:map[l.origin]}))};let id=nodes.findIndex(x=>equalReport(x,node));if(id<0){if(nodes.length>=ANCESTRY_NODES||edges+node.links.length>ANCESTRY_EDGES)throw Error('Forest graph limit');id=nodes.length;nodes.push(node);edges+=node.links.length;}map.push(id);}
  const root=map[a.root];if(!roots.includes(root))roots.push(root);
 }
 const result=JSON.stringify({schema:FOREST_SCHEMA,nodes,roots});if(result.length>INDEX_LIMIT)throw Error('Forest size limit');return result;
}
function parseForest(text){
 if(typeof text!=='string'||text.length>INDEX_LIMIT)throw Error('Forest size limit');const v=JSON.parse(text);
 if(!v||v.schema!==FOREST_SCHEMA||Object.keys(v).length!==3||!Array.isArray(v.nodes)||!v.nodes.length||v.nodes.length>ANCESTRY_NODES||!Array.isArray(v.roots)||!v.roots.length||v.roots.length>FOREST_ROOTS||new Set(v.roots).size!==v.roots.length||!v.roots.every(i=>Number.isInteger(i)&&i>=0&&i<v.nodes.length))throw Error('Invalid forest');
 let edges=0;for(const [i,n] of v.nodes.entries()){if(!n||!n.session||!Array.isArray(n.links)||n.links.length>32)throw Error('Invalid forest node');for(const l of n.links)if(!l||!Number.isInteger(l.origin)||l.origin<0||l.origin>=i||++edges>ANCESTRY_EDGES)throw Error('Invalid forest edge');}
 // Revalidate each distinct rooted subgraph. A shared ancestor is interned only by complete node identity.
 const nodes=[],maps=[];let total=0;
 for(const root of v.roots){const a=parseAncestry(JSON.stringify(ancestrySubgraph(v.nodes,root))),map=[];for(const n of a.nodes){const node={session:n.session,links:n.links.map(l=>({...l,origin:map[l.origin]}))};let id=nodes.findIndex(x=>equalReport(x,node));if(id<0){id=nodes.length;nodes.push(node);}map.push(id);}maps.push(map[a.root]);}
 const normalized={schema:FOREST_SCHEMA,nodes,roots:maps};if(!equalReport(normalized,v))throw Error('Forest replay mismatch');return normalized;
}
function forestSummary(text){
 const f=parseForest(text),coverage=f.nodes.map(()=>[]);for(const root of f.roots)for(const i of ancestryOrder(f.nodes,root))coverage[i].push(root);
 const divergences=[];for(let i=0;i<f.roots.length;i++)for(let j=i+1;j<f.roots.length;j++){const a=f.nodes[f.roots[i]].session,b=f.nodes[f.roots[j]].session;if(a.graphId!==b.graphId)continue;for(const t of a.tasks){const u=b.tasks.find(x=>x.id===t.id);if(t.status==='ACCEPTED'&&u?.status==='ACCEPTED'&&t.last.answer!==u.last.answer)divergences.push({graphId:a.graphId,taskId:t.id,roots:[f.roots[i],f.roots[j]],answers:[t.last.answer,u.last.answer],status:'DIVERGENT_RESULTS_CONTEXT_REQUIRED'});}}
 return {schema:'rio-forest-summary/1',nodes:f.nodes.length,edges:f.nodes.reduce((n,x)=>n+x.links.length,0),roots:f.roots,shared:coverage.map((roots,id)=>({id,roots})).filter(x=>x.roots.length>1),divergences,independence:'UNKNOWN'};
}
function forestSearch(targetText,text,targets){
 const f=parseForest(text),live=restore(targetText),r=live.report();live.plan(targets===undefined?r.tasks.map(t=>t.id):targets);
 const coverage=f.nodes.map(()=>[]);for(const root of f.roots)for(const i of ancestryOrder(f.nodes,root))coverage[i].push(root);
 const proposals=[];let excluded=0;for(const [i,n] of f.nodes.entries()){if(n.session.graphId!==r.graphId){excluded++;continue;}for(const t of memoryReports(live,n.session,targets).tasks)if(t.decision==='PROPOSE_DRAFT')proposals.push({...t,origin:i,roots:coverage[i]});}
 return {schema:'rio-forest-search/1',graphId:r.graphId,examined:f.nodes.length-excluded,excluded,proposals,independence:'UNKNOWN'};
}
function captureForest(targetText,text,taskId,origin){const f=parseForest(text);if(!Number.isInteger(origin)||origin<0||origin>=f.nodes.length)throw Error('Invalid forest origin');return captureAncestry(targetText,JSON.stringify(ancestrySubgraph(f.nodes,origin)),taskId);}
// R028: reconcile current results, context and trace extension as separate axes.
function forestReconcile(text){
 const f=parseForest(text),pairs=[];
 const value=(r,k)=>r.graphId==='parity'&&k==='corpus'?r.sources:r.sources[k].value;
 const allValues=r=>r.graphId==='parity'?r.sources:Object.fromEntries(Object.entries(r.sources).map(([k,v])=>[k,v.value]));
 const prefix=(a,b)=>a.trace.length<b.trace.length&&a.trace.every((e,i)=>equalReport(e,b.trace[i]));
 for(let i=0;i<f.roots.length;i++)for(let j=i+1;j<f.roots.length;j++){
  const roots=[f.roots[i],f.roots[j]],a=f.nodes[roots[0]].session,b=f.nodes[roots[1]].session;
  if(a.graphId!==b.graphId){pairs.push({roots,missions:[a.graphId,b.graphId],coverage:'COMPARABILITY_UNKNOWN',traceRelation:'NOT_COMPARED',tasks:[]});continue;}
  const extension=prefix(a,b)?1:prefix(b,a)?0:null,traceRelation=extension===null?(equalReport(a.trace,b.trace)?'EQUAL_TRACE':'NO_PREFIX_RELATION'):extension===1?'RIGHT_EXTENDS_LEFT':'LEFT_EXTENDS_RIGHT';
  const am=new Map(a.tasks.map(t=>[t.id,t])),bm=new Map(b.tasks.map(t=>[t.id,t])),memo=new Map();
  function footprint(id){if(!memo.has(id)){const t=am.get(id);memo.set(id,[...new Set([...t.sourceKeys,...t.deps.flatMap(footprint)])].sort());}return memo.get(id);}
  const tasks=[];let left=0,right=0,overlap=0;
  for(const t of a.tasks){const u=bm.get(t.id),keys=footprint(t.id),differentSources=keys.filter(k=>!equalReport(value(a,k),value(b,k))),context=differentSources.length?'DIFFERENT_INPUTS':'EQUAL_INPUTS';
   const x=t.status==='ACCEPTED',y=u.status==='ACCEPTED';if(x&&y)overlap++;else if(x)left++;else if(y)right++;
   const answers=[x?t.last.answer:null,y?u.last.answer:null],answerRelation=x&&y?(answers[0]===answers[1]?'EQUAL':'DIFFERENT'):'NOT_COMPARABLE';
   let relation=!x&&!y?'NO_CURRENT_RESULTS':x&&!y?'ONLY_LEFT_CURRENT':!x&&y?'ONLY_RIGHT_CURRENT':context==='DIFFERENT_INPUTS'?'CONTEXT_DIFFERS':answerRelation==='EQUAL'?'EQUIVALENT_CONTRACT_RESULT':'INVARIANT_CONFLICT';
   let revision=null;
   if(x&&y&&extension!==null){const earlier=extension===1?a:b,later=extension===1?b:a,old=extension===1?t:u,next=extension===1?u:t;const invalidations=later.trace.slice(earlier.trace.length).map((e,k)=>({e,index:k+earlier.trace.length})).filter(({e})=>e.event==='SOURCE_REVISION'&&e.invalidated.includes(t.id)).map(({index})=>index);
    if(invalidations.length&&next.last.revision!==old.last.revision){revision={earlier:roots[1-extension],later:roots[extension],invalidations,previousRevision:old.last.revision,currentRevision:next.last.revision};if(relation!=='INVARIANT_CONFLICT')relation='SUPERSESSION_IN_REPLAY';}
   }
   tasks.push({taskId:t.id,context,differentSources,answers,answerRelation,relation,revision});
  }
  const sameMissionInputs=equalReport(allValues(a),allValues(b));
  const coverage=sameMissionInputs&&left&&right?'COMPLEMENTARY_COVERAGE':sameMissionInputs?'SHARED_CONTEXT':'DIFFERENT_MISSION_INPUTS';
  pairs.push({roots,missions:[a.graphId,b.graphId],coverage,traceRelation,counts:{left,right,overlap},tasks});
 }
 return {schema:'rio-forest-reconciliation/1',pairs,independence:'UNKNOWN',limitation:'Contract-local comparison of replayed inputs, current outputs and recorded trace prefixes. No real source identity, authorship, scientific contradiction or authority established. Complementary coverage is not evidence independence. Supersession in replay is not cross-investigation authority.'};
}
// R029: directed, finite projection. A count of positive binary originals is a sum,
// not a rate. Preserve both replayed traces; never transfer acceptance or source identity.
function semanticBridge(targetText,sourceText){
 const target=restore(targetText).report(),source=restore(sourceText).report();
 if(target.graphId!=='comparison'||source.graphId!=='observational')throw Error('Unsupported bridge direction');
 const tasks=new Map(source.tasks.map(t=>[t.id,t]));
 const audited=['V03','V04','V05'].every(id=>tasks.get(id).status==='ACCEPTED');
 const originals=source.sources.records.value.filter(r=>!Object.hasOwn(r,'copyOf'));
 const results=['A','B'].map((group,i)=>{
  const rows=originals.filter(r=>r.group===group),values=rows.map(r=>r.outcome),t=target.tasks.find(x=>x.id===['U01','U02'][i]);
  const info={group,taskId:t.id,originalIds:rows.map(r=>r.id),projectedValues:values,targetValues:target.sources[group].value,targetToken:t.token};
  if(!audited)return {...info,decision:'SOURCE_NOT_CURRENT'};
  if(values.includes(null))return {...info,decision:'MISSING_OUTCOME'};
  if(!equalReport(values,info.targetValues))return {...info,decision:'PROJECTION_MISMATCH'};
  const counts=tasks.get('V04').last.answer.split(',').map(Number),replica=tasks.get('V05').last.answer.split(',').map(Number),offset=i*3;
  if(!equalReport(counts,replica)||counts[offset+1]!==0||counts[offset+2]!==values.length||counts[offset]!==sum(values))throw Error('Bridge invariant mismatch');
  return {...info,sourceCount:counts[offset],sourceRevisions:Object.fromEntries(['V03','V04','V05'].map(id=>[id,tasks.get(id).last.revision])),decision:t.status==='ACCEPTED'?'TARGET_ALREADY_CURRENT':'PROPOSE_VALUE',answer:String(counts[offset])};
 });
 const receipt={schema:'rio-semantic-bridge/1',bridge:'OBS_BINARY_ORIGINALS_TO_INTEGER_SUM/1',source,target,results,independence:'UNKNOWN',limitation:'Directed count-to-sum projection over identical ordered complete binary originals; no rate, causal claim, real source identity, authorship, or acceptance transfer. Receipt records a proposal, not use.'};
 if(JSON.stringify(receipt).length>INDEX_LIMIT)throw Error('Bridge receipt size limit');return receipt;
}
// R030: versioned, closed registry of explicit directed transformations.
// Metadata is descriptive; only the registered implementations can evaluate a bridge.
const BRIDGE_OBS='OBS_BINARY_ORIGINALS_TO_INTEGER_SUM/1',BRIDGE_LOOKUP='LOOKUP_MEMBERSHIP_TO_INTEGER_SUM/1';
function lookupBridge(targetText,sourceText){
 const target=restore(targetText).report(),source=restore(sourceText).report();
 if(target.graphId!=='comparison'||source.graphId!=='instrument')throw Error('Unsupported bridge direction');
 const tasks=new Map(source.tasks.map(t=>[t.id,t])),cases=source.sources.cases.value,keys=source.sources.keys.value;
 const results=['A','B'].map((group,i)=>{
  const queries=i===0?cases.practice:cases.transfer,t=target.tasks.find(x=>x.id===['U01','U02'][i]);
  const required=i===0?['W02','W03']:['W02','W03','W07'];
  const info={group,taskId:t.id,partition:i===0?'practice':'transfer',queries,keys,targetValues:target.sources[group].value,targetToken:t.token};
  if(!required.every(id=>tasks.get(id).status==='ACCEPTED'))return {...info,decision:'SOURCE_NOT_CURRENT'};
  const bits=tasks.get('W02').last.answer.split(',').map(Number),all=[...cases.practice,...cases.transfer],oracle=all.map(q=>Number(keys.includes(q)));
  if(!equalReport(bits,oracle))throw Error('Bridge invariant mismatch');
  const projectedValues=i===0?bits.slice(0,cases.practice.length):bits.slice(cases.practice.length);
  if(i===1&&!equalReport(projectedValues,tasks.get('W07').last.answer.split(',').map(Number)))throw Error('Bridge invariant mismatch');
  const projection={...info,projectedValues};
  if(!equalReport(projectedValues,info.targetValues))return {...projection,decision:'PROJECTION_MISMATCH'};
  return {...projection,sourceCount:sum(projectedValues),sourceRevisions:Object.fromEntries(required.map(id=>[id,tasks.get(id).last.revision])),decision:t.status==='ACCEPTED'?'TARGET_ALREADY_CURRENT':'PROPOSE_VALUE',answer:String(sum(projectedValues))};
 });
 const receipt={schema:'rio-semantic-bridge/1',bridge:BRIDGE_LOOKUP,source,target,results,independence:'UNKNOWN',limitation:'Directed lookup membership-to-sum projection: A=practice, B=transfer, ordered binary outputs. Not query values, probe cost, rate, human learning, independent evidence, source identity, or acceptance transfer. Receipt records a proposal, not use.'};
 if(JSON.stringify(receipt).length>INDEX_LIMIT)throw Error('Bridge receipt size limit');return receipt;
}
// R031: binary vector sums can propose descriptive counts for existing records.
const BRIDGE_COUNTS='INTEGER_BINARY_SUMS_TO_OBS_COUNTS/1';
function countsBridge(targetText,sourceText){
 const target=restore(targetText).report(),source=restore(sourceText).report();
 if(target.graphId!=='observational'||source.graphId!=='comparison')throw Error('Unsupported bridge direction');
 const sm=new Map(source.tasks.map(t=>[t.id,t])),tm=new Map(target.tasks.map(t=>[t.id,t]));
 const rows=target.sources.records.value.filter(r=>!Object.hasOwn(r,'copyOf'));
 const vectors=['A','B'].map(g=>rows.filter(r=>r.group===g).map(r=>r.outcome));
 const inputs=['A','B'].map(g=>source.sources[g].value);
 const ids=['U01','U02'], ready=ids.every(id=>sm.get(id).status==='ACCEPTED');
 const result=['V04','V05'].map(taskId=>{
  const t=tm.get(taskId),info={taskId,targetToken:t.token,projectedValues:vectors,sourceValues:inputs,originalIds:rows.map(r=>r.id)};
  if(!ready)return {...info,decision:'SOURCE_NOT_CURRENT'};
  if(vectors.some(v=>v.includes(null)))return {...info,decision:'MISSING_OUTCOME'};
  if(!equalReport(vectors,inputs))return {...info,decision:'PROJECTION_MISMATCH'};
  if(t.status==='BLOCKED')return {...info,decision:'TARGET_DEPENDENCY_BLOCKED'};
  const counts=inputs.flatMap((v,i)=>{const n=Number(sm.get(ids[i]).last.answer);if(!v.every(x=>x===0||x===1)||n!==sum(v))throw Error('Bridge invariant mismatch');return [n,0,v.length];});
  return {...info,decision:t.status==='ACCEPTED'?'TARGET_ALREADY_CURRENT':'PROPOSE_VALUE',answer:counts.join(','),sourceRevisions:Object.fromEntries(ids.map(id=>[id,sm.get(id).last.revision]))};
 });
 const receipt={schema:'rio-semantic-bridge/1',bridge:BRIDGE_COUNTS,source,target,results:result,independence:'UNKNOWN',limitation:'Existing complete binary records only; no generated observations, rates, causal inference, independence, authorship or acceptance transfer. Receipt records a proposal, not use.'};
 if(JSON.stringify(receipt).length>INDEX_LIMIT)throw Error('Bridge receipt size limit');return receipt;
}
const BRIDGE_REGISTRY=[
 {id:BRIDGE_OBS,source:'observational',target:'comparison',label:['Originales binarios → suma','Binary originals → sum'],input:['Vigencia V03/V04/V05; grupo sin faltantes','Current V03/V04/V05; complete group'],projection:['Excluir copias; conservar orden de resultados por grupo A/B','Exclude copies; retain outcome order by group A/B'],invariant:['Conteo de positivos = suma binaria; réplica concordante','Positive count = binary sum; matching replication'],exclusions:['Sin tasas, causalidad ni aceptación','No rates, causality or acceptance'],evaluate:semanticBridge},
 {id:BRIDGE_LOOKUP,source:'instrument',target:'comparison',label:['Pertenencia de búsqueda → suma','Lookup membership → sum'],input:['W02/W03 vigentes; B requiere W07 vigente','Current W02/W03; B requires current W07'],projection:['A = bits de práctica; B = bits de transferencia, en orden','A = practice bits; B = transfer bits, in order'],invariant:['Pertenencia exacta = vector comprobado; suma de bits','Exact membership = verified vector; sum of bits'],exclusions:['Sin costos, valores de consulta, aprendizaje ni aceptación','No costs, query values, learning or acceptance'],evaluate:lookupBridge},
 {id:BRIDGE_COUNTS,source:'comparison',target:'observational',label:['Sumas binarias → conteos descriptivos','Binary sums → descriptive counts'],input:['U01/U02 vigentes; V01/V03 vigentes; originales completos','Current U01/U02 and V01/V03; complete originals'],projection:['Igualdad de vectores A/B ordenados; positivos,0,total','Equal ordered A/B vectors; positives,0,total'],invariant:['Suma binaria = positivos; total = longitud','Binary sum = positives; total = length'],exclusions:['Sin generar observaciones, tasas, independencia ni aceptación','No generated observations, rates, independence or acceptance'],evaluate:countsBridge}
];
// R034: an independently validated direct alternative; no intermediate acceptance is fabricated.
const BRIDGE_DIRECT='LOOKUP_MEMBERSHIP_TO_OBS_COUNTS/1';
function directLookupCounts(targetText,sourceText){
 const target=restore(targetText).report(),source=restore(sourceText).report();
 if(target.graphId!=='observational'||source.graphId!=='instrument')throw Error('Unsupported bridge direction');
 const sm=new Map(source.tasks.map(t=>[t.id,t])),tm=new Map(target.tasks.map(t=>[t.id,t]));
 const required=['W02','W03','W07'],cases=source.sources.cases.value,keys=source.sources.keys.value;
 const rows=target.sources.records.value.filter(r=>!Object.hasOwn(r,'copyOf'));
 const vectors=['A','B'].map(g=>rows.filter(r=>r.group===g).map(r=>r.outcome));
 const queries=[...cases.practice,...cases.transfer],bits=queries.map(q=>Number(keys.includes(q)));
 const expected=[bits.slice(0,cases.practice.length),bits.slice(cases.practice.length)];
 const results=['V04','V05'].map(taskId=>{
  const t=tm.get(taskId),info={taskId,targetToken:t.token,projectedValues:expected,targetValues:vectors,originalIds:rows.map(r=>r.id)};
  if(!required.every(id=>sm.get(id).status==='ACCEPTED'))return {...info,decision:'SOURCE_NOT_CURRENT'};
  if(!equalReport(bits,sm.get('W02').last.answer.split(',').map(Number))||!equalReport(expected[1],sm.get('W07').last.answer.split(',').map(Number)))throw Error('Bridge invariant mismatch');
  if(vectors.some(v=>v.includes(null)))return {...info,decision:'MISSING_OUTCOME'};
  if(!equalReport(vectors,expected))return {...info,decision:'PROJECTION_MISMATCH'};
  if(t.status==='BLOCKED')return {...info,decision:'TARGET_DEPENDENCY_BLOCKED'};
  return {...info,decision:t.status==='ACCEPTED'?'TARGET_ALREADY_CURRENT':'PROPOSE_VALUE',answer:expected.flatMap(v=>[sum(v),0,v.length]).join(','),sourceRevisions:Object.fromEntries(required.map(id=>[id,sm.get(id).last.revision]))};
 });
 const receipt={schema:'rio-semantic-bridge/1',bridge:BRIDGE_DIRECT,source,target,results,independence:'UNKNOWN',limitation:'Direct projection of verified lookup bits to counts of existing matching binary records. No generated observations, intermediate acceptance, rates, causality, authorship, independence or final acceptance. Receipt records a proposal, not use.'};
 if(JSON.stringify(receipt).length>INDEX_LIMIT)throw Error('Bridge receipt size limit');return receipt;
}
const EXTENDED_BRIDGE_REGISTRY=[...BRIDGE_REGISTRY,{id:BRIDGE_DIRECT,source:'instrument',target:'observational',label:['Pertenencia → conteos directos','Lookup membership → direct counts'],input:['W02/W03/W07 y V01/V03 vigentes; originales completos','Current W02/W03/W07 and V01/V03; complete originals'],projection:['Comparar bits ordenados de práctica/transferencia con A/B; positivos,0,total','Match ordered practice/transfer bits to A/B; positives,0,total'],invariant:['Pertenencia exacta y réplica de transferencia; suma binaria y cardinalidad','Exact membership and transfer replication; binary sum and cardinality'],exclusions:['Sin crear observaciones ni aceptación intermedia o final','No generated observations or intermediate or final acceptance'],evaluate:directLookupCounts}];
// The default catalog and planner preserve R030–R033 compatibility; opt in to alternatives.
function bridgeCatalog(extended=false){return clone((extended?EXTENDED_BRIDGE_REGISTRY:BRIDGE_REGISTRY).map(({evaluate,...metadata})=>metadata));}
function queryBridge(id,targetText,sourceText){const entry=EXTENDED_BRIDGE_REGISTRY.find(x=>x.id===id);if(!entry)throw Error('Unknown bridge');return entry.evaluate(targetText,sourceText);}
function verifyBridgeReceipt(text){
 if(typeof text!=='string'||text.length>INDEX_LIMIT)throw Error('Bridge receipt size limit');const r=JSON.parse(text);
 if(!r||r.schema!=='rio-semantic-bridge/1'||!r.source||!r.target)throw Error('Invalid bridge receipt');
 const expected=queryBridge(r.bridge,JSON.stringify(r.target),JSON.stringify(r.source));if(!equalReport(expected,r))throw Error('Bridge receipt mismatch');return expected;
}
// Composition is bounded to two verified transitions, not proof that a person used a proposal.
function composeBridges(firstText,secondText){
 if(typeof firstText!=='string'||typeof secondText!=='string'||firstText.length+secondText.length>INDEX_LIMIT)throw Error('Bridge chain size limit');
 const first=verifyBridgeReceipt(firstText),second=verifyBridgeReceipt(secondText);
 if(first.bridge!==BRIDGE_LOOKUP||second.bridge!==BRIDGE_COUNTS)throw Error('Unsupported bridge chain');
 const a=first.target,b=second.source;
 if(a.graphId!==b.graphId||a.trace.length>=b.trace.length||!a.trace.every((e,i)=>equalReport(e,b.trace[i]))||!equalReport(replay(JSON.stringify(b),a.trace.length).report(),a))throw Error('Intermediate trace mismatch');
 const suffix=b.trace.slice(a.trace.length);
 if(suffix.some(e=>e.event==='SOURCE_REVISION'))throw Error('Intermediate revision requires new receipt');
 const links=['U01','U02'].map(id=>{
  const proposal=first.results.find(x=>x.taskId===id),task=b.tasks.find(x=>x.id===id);
  if(proposal?.decision!=='PROPOSE_VALUE'||task.status!=='ACCEPTED'||task.last.answer!==proposal.answer||task.token!==proposal.targetToken)throw Error('Intermediate acceptance missing');
  const index=suffix.findIndex(e=>e.event==='SUBMISSION'&&e.id===id&&e.accepted&&e.answer===proposal.answer&&e.revision===task.last.revision);
  if(index<0)throw Error('Intermediate acceptance not recorded');
  return {taskId:id,answer:proposal.answer,submissionIndex:a.trace.length+index,revision:task.last.revision};
 });
 if(!second.results.every(x=>x.decision==='PROPOSE_VALUE'))throw Error('Final proposals not ready');
 const receipt={schema:'rio-semantic-chain/1',steps:[first,second],intermediate:links,independence:'UNKNOWN',status:'REVALIDATED_PROPOSAL_CHAIN',limitation:'Two registered projections with replayed intermediate acceptances. No proof of proposal use, observation generation, independence, authorship or final acceptance.'};
 if(JSON.stringify(receipt).length>INDEX_LIMIT)throw Error('Bridge chain size limit');return receipt;
}
function verifyBridgeChain(text){if(typeof text!=='string'||text.length>INDEX_LIMIT)throw Error('Bridge chain size limit');const r=JSON.parse(text);if(!r||r.schema!=='rio-semantic-chain/1'||!Array.isArray(r.steps)||r.steps.length!==2)throw Error('Invalid bridge chain');const expected=composeBridges(...r.steps.map(x=>JSON.stringify(x)));if(!equalReport(expected,r))throw Error('Bridge chain mismatch');return expected;}
// R032: finite simple routes; topology is not evidence of executability.
function semanticRoutes(source,target,traces={},firstReceipt=null,extended=false){
 const missions=['parity','comparison','observational','instrument'];
 if(!missions.includes(source)||!missions.includes(target)||!traces||typeof traces!=='object'||Array.isArray(traces))throw Error('Invalid route request');
 const keys=Object.keys(traces);if(keys.some(k=>!missions.includes(k)||typeof traces[k]!=='string')||(firstReceipt!==null&&typeof firstReceipt!=='string')||keys.reduce((n,k)=>n+traces[k].length,0)+(firstReceipt?.length||0)>INDEX_LIMIT)throw Error('Route evidence limit');
 const reports=new Map();for(const k of keys){const r=restore(traces[k]).report();if(r.graphId!==k)throw Error('Route mission mismatch');reports.set(k,r);}
 const first=firstReceipt===null?null:verifyBridgeReceipt(firstReceipt);
 if(first&&(!reports.has(source)||!equalReport(first.source,reports.get(source))))throw Error('First receipt source mismatch');
 const paths=[];function visit(at,vertices,edges){if(at===target){if(edges.length)paths.push({vertices,edges});return;}for(const e of (extended?EXTENDED_BRIDGE_REGISTRY:BRIDGE_REGISTRY).filter(e=>e.source===at)){if(!vertices.includes(e.target))visit(e.target,[...vertices,e.target],[...edges,e]);}}
 visit(source,[source],[]);
 const routes=paths.map(({vertices,edges})=>{const evaluated=edges.map(e=>{const missing=[e.source,e.target].filter(k=>!reports.has(k));const r=missing.length?null:queryBridge(e.id,traces[e.target],traces[e.source]);return {bridge:e.id,source:e.source,target:e.target,missing,decisions:r?r.results.map(x=>({taskId:x.taskId,decision:x.decision})):[],receipt:r};});
  let status='EVIDENCE_REQUIRED',chain=null;
  if(evaluated.every(e=>e.receipt)){const decisions=evaluated.flatMap(e=>e.decisions.map(x=>x.decision));const admissible=d=>d==='PROPOSE_VALUE'||d==='TARGET_ALREADY_CURRENT';
   if(edges.length===1)status=decisions.every(d=>d==='TARGET_ALREADY_CURRENT')?'ALREADY_CURRENT':decisions.every(admissible)?'DIRECT_PROPOSAL':decisions.some(admissible)?'PARTIAL_PROPOSAL':'BLOCKED';
   else if(edges.length===2&&edges[0].id===BRIDGE_LOOKUP&&edges[1].id===BRIDGE_COUNTS){if(!decisions.every(admissible))status='BLOCKED';else if(!first)status='INTERMEDIATE_RECEIPT_REQUIRED';else {try{chain=composeBridges(firstReceipt,JSON.stringify(evaluated[1].receipt));status='REVALIDATED_PROPOSAL_CHAIN';}catch{status='CHAIN_PRECONDITION_FAILED';}}}
   else status='COMPOSITION_UNSUPPORTED';
  }
  return {vertices,bridges:edges.map(e=>e.id),hops:edges.length,steps:evaluated.map(({receipt,...step})=>step),status,chain};
 }).sort((a,b)=>a.hops-b.hops||a.bridges.join('|').localeCompare(b.bridges.join('|')));
 return {schema:'rio-semantic-routes/1',source,target,status:source===target?'IDENTITY_NO_TRANSFER':routes.length?'ROUTES_FOUND':'NO_ROUTE',routes,independence:'UNKNOWN',limitation:'Simple directed routes in the closed registry. Hop count is not time or scientific quality. No automatic execution, observations or acceptance; no inferred lossless inverse.'};
}
// R033: explicit cost model, no soft penalty can compensate for a failed contract.
const COST_WEIGHTS={D:1,V:1,P:1,R:1};
const COST_MODEL={
 [BRIDGE_OBS]:{source:['V03','V04','V05'],target:[],outputs:['U01','U02'],omissions:['ROW_IDENTITY','WITHIN_GROUP_ORDER','RATES','CAUSAL_CLAIMS']},
 [BRIDGE_LOOKUP]:{source:['W02','W03','W07'],target:[],outputs:['U01','U02'],omissions:['QUERY_VALUES','KEY_IDENTITY','WITHIN_GROUP_ORDER','PROBE_COST','HUMAN_LEARNING']},
 [BRIDGE_COUNTS]:{source:['U01','U02'],target:['V01','V03'],outputs:['V04','V05'],omissions:['ROW_IDENTITY','WITHIN_GROUP_ORDER','RATES','CAUSAL_CLAIMS']},
 [BRIDGE_DIRECT]:{source:['W02','W03','W07'],target:['V01','V03'],outputs:['V04','V05'],omissions:['QUERY_VALUES','KEY_IDENTITY','WITHIN_GROUP_ORDER','PROBE_COST','HUMAN_LEARNING','ROW_IDENTITY','RATES','CAUSAL_CLAIMS']}
};
function semanticRouteCosts(source,target,traces={},firstReceipt=null,weights=COST_WEIGHTS,extended=false){
 const dims=['D','V','P','R'];
 if(!weights||Object.getPrototypeOf(weights)!==Object.prototype||Object.keys(weights).length!==4||!dims.every(k=>Object.hasOwn(weights,k)&&Number.isInteger(weights[k])&&weights[k]>=0&&weights[k]<=100)||!dims.some(k=>weights[k]>0))throw Error('Invalid cost weights');
 const w=Object.fromEntries(dims.map(k=>[k,weights[k]||0]));
 const plan=semanticRoutes(source,target,traces,firstReceipt,extended);
 // Replay validated inputs rather than using externally supplied status fields.
 const reports=new Map(Object.entries(traces).map(([k,v])=>[k,restore(v).report()]));
 const residual=['AUTHORSHIP_UNAUTHENTICATED','REAL_SOURCE_IDENTITY_UNKNOWN','INDEPENDENCE_UNKNOWN'];
 const routes=plan.routes.map(route=>{
  const required=new Map(),outputs=new Map(),omissions=new Set();
  const add=(map,m,ids)=>{if(!map.has(m))map.set(m,new Set());for(const id of ids)map.get(m).add(id);};
  for(const step of route.steps){const model=COST_MODEL[step.bridge];if(!model)throw Error('Unmodelled bridge');add(required,step.source,model.source);add(required,step.target,model.target);add(outputs,step.target,model.outputs);model.omissions.forEach(x=>omissions.add(x));}
  const pending=[],unknown=[],outputPending=[];
  for(const [mission,ids] of required){if(!ids.size)continue;const report=reports.get(mission);if(!report){unknown.push(mission);continue;}const tasks=new Map(report.tasks.map(t=>[t.id,t])),seen=new Set();function walk(id){if(seen.has(id))return;seen.add(id);const t=tasks.get(id);if(!t)throw Error('Cost task missing');t.deps.forEach(walk);if(t.status!=='ACCEPTED')pending.push(mission+':'+id);}ids.forEach(walk);}
  let outputUnknown=false;for(const [mission,ids] of outputs){const report=reports.get(mission);if(!report){outputUnknown=true;continue;}for(const id of ids){const t=report.tasks.find(t=>t.id===id);if(!t)throw Error('Cost output missing');if(t.status!=='ACCEPTED')outputPending.push(mission+':'+id);}}
  // One abstract receipt verification per edge, one composition check for multi-hop,
  // one prospective submission validation per non-current output. Not seconds or CPU.
  const baseChecks=route.hops+Number(route.hops>1),counts={D:unknown.length?null:pending.length,V:outputUnknown?null:baseChecks+outputPending.length,P:omissions.size,R:residual.length};
  const eligibility=route.status==='ALREADY_CURRENT'?'NO_NEW_TRANSFER_REQUIRED':['DIRECT_PROPOSAL','REVALIDATED_PROPOSAL_CHAIN'].includes(route.status)?'ADMISSIBLE_PROPOSAL':'NOT_ADMISSIBLE_FOR_RANKING';
  const score=eligibility==='ADMISSIBLE_PROPOSAL'&&dims.every(k=>counts[k]!==null)?dims.reduce((n,k)=>n+w[k]*counts[k],0):null;
  return {...route,cost:{model:'rio-route-cost/1',counts,weights:w,score,eligibility,details:{pendingDependencies:pending.sort(),unknownDependencyMissions:unknown.sort(),baseValidationChecks:baseChecks,pendingOutputValidations:outputPending.sort(),unknownOutputEvidence:outputUnknown,nonTransferredCategories:[...omissions].sort(),unresolvedAssurances:[...residual]},provenance:{D:'REPLAY_STATUS_COUNT',V:'MODELED_VALIDATION_UNITS',P:'DECLARED_PROJECTION_OMISSIONS',R:'UNRESOLVED_ASSURANCE_COUNT',elapsedTime:null,actualRisk:null}}};
 });
 // Ranking only applies to admissible proposals; topology and blocked paths remain visible.
 routes.sort((a,b)=>(a.cost.score===null?1:0)-(b.cost.score===null?1:0)||(a.cost.score??0)-(b.cost.score??0)||a.hops-b.hops||a.bridges.join('|').localeCompare(b.bridges.join('|')));
 return {...plan,schema:'rio-semantic-route-costs/1',weights:w,routes,recommendation:routes.find(r=>r.cost.eligibility==='NO_NEW_TRANSFER_REQUIRED')?null:routes.find(r=>r.cost.score!==null)?.bridges??null,limitation:'Abstract weighted decision model, not measured time, information entropy, probability of harm or scientific quality. Counts omissions in the projected output, not lost trace bytes. Unknown counts stay null even with zero weight. Blocked and incomplete routes are not ranked. No execution or acceptance.'};
}
// Compare only eligible proposals for the same destination task set. Equal vectors survive.
function paretoFrontier(vectors){
 const dims=['D','V','P','R'];
 if(!Array.isArray(vectors)||vectors.length>64||!vectors.every(v=>v&&Object.keys(v).length===4&&dims.every(k=>Object.hasOwn(v,k)&&Number.isSafeInteger(v[k])&&v[k]>=0)))throw Error('Invalid Pareto vectors');
 return vectors.map((v,i)=>i).filter(i=>!vectors.some((v,j)=>i!==j&&dims.every(k=>v[k]<=vectors[i][k])&&dims.some(k=>v[k]<vectors[i][k])));
}
function semanticRoutePareto(source,target,traces={},firstReceipt=null,weights=COST_WEIGHTS){
 const plan=semanticRouteCosts(source,target,traces,firstReceipt,weights,true);
 const eligible=plan.routes.filter(r=>r.cost.eligibility==='ADMISSIBLE_PROPOSAL'&&r.cost.score!==null);
 const groups=new Map();for(const r of eligible){const last=r.steps[r.steps.length-1];const objective=last.decisions.filter(d=>d.decision==='PROPOSE_VALUE').map(d=>d.taskId).sort().join(',');if(!groups.has(objective))groups.set(objective,[]);groups.get(objective).push(r);}
 const frontiers=[];for(const [objective,rs] of groups){const indices=paretoFrontier(rs.map(r=>r.cost.counts));frontiers.push({objective:objective.split(','),routes:indices.map(i=>rs[i].bridges)});}
 const routes=plan.routes.map(r=>({...r,pareto:!eligible.includes(r)?'EXCLUDED':frontiers.some(f=>f.routes.some(b=>equalReport(b,r.bridges)))?'NON_DOMINATED':'DOMINATED'}));
 // Weighted recommendation is separate; equal vectors and alternate provenance remain visible.
 const recommendation=frontiers.length===1&&!routes.some(r=>r.cost.eligibility==='NO_NEW_TRANSFER_REQUIRED')?routes.find(r=>r.pareto==='NON_DOMINATED')?.bridges??null:null;
 return {...plan,schema:'rio-semantic-route-pareto/1',routes,frontiers,recommendation,limitation:'Pareto dominance over four abstract costs for the same pending destination tasks, not evidence quality. Routes with distinct output coverage are not compared. Intermediate audit history is not a scored dimension. No execution or acceptance.'};
}
// R035: audit coverage is an explicit benefit, not information entropy or discovery.
function semanticRouteValue(source,target,traces={},firstReceipt=null,weights=COST_WEIGHTS,auditWeight=1){
 if(!Number.isInteger(auditWeight)||auditWeight<0||auditWeight>100)throw Error('Invalid audit weight');
 const plan=semanticRoutePareto(source,target,traces,firstReceipt,weights);
 const routes=plan.routes.map(r=>{
  const eligible=r.cost.eligibility==='ADMISSIBLE_PROPOSAL'&&r.cost.score!==null;
  const links=r.chain?.intermediate??[];
  const keys=[...new Set(links.map(x=>x.taskId))].sort();
  const A=eligible?keys.length:null;
  return {...r,information:{model:'rio-route-audit-value/1',A,recordedIntermediateContracts:keys,baselineNewAcceptances:0,novelScientificKnowledge:null,potentialFinalOutputs:r.steps.at(-1).decisions.filter(x=>x.decision==='PROPOSE_VALUE').map(x=>x.taskId),provenance:'REPLAYED_INTERMEDIATE_LINK_COUNT',netCost:eligible?r.cost.score-auditWeight*A:null}};
 });
 const groups=new Map();for(const r of routes.filter(r=>r.information.netCost!==null)){const objective=r.information.potentialFinalOutputs.slice().sort().join(',');if(!groups.has(objective))groups.set(objective,[]);groups.get(objective).push(r);}
 const dims=['D','V','P','R'];
 const dominates=(a,b)=>dims.every(k=>a.cost.counts[k]<=b.cost.counts[k])&&a.information.A>=b.information.A&&(dims.some(k=>a.cost.counts[k]<b.cost.counts[k])||a.information.A>b.information.A);
 const valueFrontiers=[...groups].map(([objective,rs])=>({objective:objective.split(','),routes:rs.filter(b=>!rs.some(a=>a!==b&&dominates(a,b))).map(r=>r.bridges)}));
 const classified=routes.map(r=>({...r,valuePareto:r.information.netCost===null?'EXCLUDED':valueFrontiers.some(f=>f.routes.some(b=>equalReport(b,r.bridges)))?'NON_DOMINATED':'DOMINATED'}));
 const candidates=classified.filter(r=>r.valuePareto==='NON_DOMINATED');
 const min=candidates.length?Math.min(...candidates.map(r=>r.information.netCost)):null;
 const recommendations=valueFrontiers.length===1&&!classified.some(r=>r.cost.eligibility==='NO_NEW_TRANSFER_REQUIRED')?candidates.filter(r=>r.information.netCost===min).map(r=>r.bridges):[];
 return {...plan,schema:'rio-semantic-route-value/1',routes:classified,auditWeight,valueFrontiers,recommendations,limitation:'Minimize D,V,P,R and maximize A: distinct replayed intermediate contract links. A counts existing recorded audit coverage, not new acceptance, independent evidence, learning, or information entropy. Net cost is normative; prior four-dimensional Pareto remains separate. No execution.'};
}
function knowledgeFootprints(r){
  const tasks=new Map(r.tasks.map(t=>[t.id,t])),memo=new Map();
  function footprint(id){if(!memo.has(id)){const t=tasks.get(id);memo.set(id,[...new Set([...t.sourceKeys,...t.deps.flatMap(footprint)])].sort());}return memo.get(id);}
  return r.tasks.map(t=>({mission:r.graphId,taskId:t.id,sources:Object.fromEntries(footprint(t.id).map(k=>[k,r.graphId==='parity'&&k==='corpus'?r.sources:r.sources[k].value]))}));
 }
function knowledgeUnits(r){return knowledgeFootprints(r).filter((u,i)=>r.tasks[i].status==='ACCEPTED').map(u=>({...u,answer:r.tasks.find(t=>t.id===u.taskId).last.answer}));}
// R036: marginal knowledge is relative to an explicit, replayed baseline, not global novelty.
function knowledgeDelta(baselineText,currentText,receiptText=null){
 if(typeof baselineText!=='string'||typeof currentText!=='string'||(receiptText!==null&&typeof receiptText!=='string')||baselineText.length+currentText.length+(receiptText?.length||0)>INDEX_LIMIT)throw Error('Knowledge evidence limit');
 const raw=JSON.parse(baselineText);if(!Array.isArray(raw)||raw.length>INDEX_COUNT)throw Error('Invalid knowledge baseline');
 const baseline=raw.map(r=>restore(JSON.stringify(r)).report()),current=restore(currentText).report();

 const prior=[];for(const [i,r] of baseline.entries())for(const unit of knowledgeUnits(r)){const found=prior.find(x=>equalReport(x.unit,unit));if(found)found.baselineIndices.push(i);else prior.push({unit,baselineIndices:[i]});}
 const prefix=(a,b)=>a.graphId===b.graphId&&a.trace.length<=b.trace.length&&a.trace.every((e,i)=>equalReport(e,b.trace[i]));
 const derived=new Map();if(receiptText!==null){const receipt=verifyBridgeReceipt(receiptText),a=receipt.target;if(!prefix(a,current)||!equalReport(replay(currentText,a.trace.length).report(),a))throw Error('Knowledge receipt target mismatch');
  const suffix=current.trace.slice(a.trace.length);for(const q of receipt.results){const task=current.tasks.find(t=>t.id===q.taskId);if(q.decision!=='PROPOSE_VALUE'||task.status!=='ACCEPTED'||task.last.answer!==q.answer||task.token!==q.targetToken)continue;
   const i=suffix.findIndex(e=>e.event==='SUBMISSION'&&e.id===task.id&&e.accepted&&!e.idempotent&&e.revision===task.last.revision&&e.answer===q.answer);if(i>=0)derived.set(task.id,{bridge:receipt.bridge,submissionIndex:a.trace.length+i});}
 }
 const rows=knowledgeUnits(current).map(unit=>{const match=prior.find(x=>equalReport(x.unit,unit)),task=current.tasks.find(t=>t.id===unit.taskId),retained=match?.baselineIndices.some(i=>prefix(baseline[i],current)&&baseline[i].tasks.find(t=>t.id===unit.taskId).last.revision===task.last.revision)??false;
  return {unit,classification:retained?'BASELINE_AVAILABLE':match?'RECOVERY_COMPATIBLE':derived.has(unit.taskId)?'DERIVATION_COMPATIBLE':'NEW_TO_BASELINE',baselineIndices:match?.baselineIndices??[],derivation:derived.get(unit.taskId)??null};});
 const counts=Object.fromEntries(['BASELINE_AVAILABLE','RECOVERY_COMPATIBLE','DERIVATION_COMPATIBLE','NEW_TO_BASELINE'].map(k=>[k,rows.filter(x=>x.classification===k).length]));
 return {schema:'rio-knowledge-delta/1',baselineReports:baseline.length,baselineUnique:prior.length,currentUnique:rows.length,counts,marginalUnits:counts.DERIVATION_COMPATIBLE+counts.NEW_TO_BASELINE,baselineOnly:prior.filter(x=>!rows.some(y=>equalReport(x.unit,y.unit))).length,rows,newAcceptancesByQuery:0,scientificNovelty:null,independence:'UNKNOWN',limitation:'Only current accepted built-in contract units, compared to explicit replayed baseline. Recovery/derivation compatibility does not prove actual use. Local absence is not global novelty. Read-only.'};
}
// R037: explicit append-only checkpoints; historical identity is not current validity.
const LEDGER_SCHEMA='rio-knowledge-ledger/1';
// R039: conservative, reviewed contract families. These tags are navigation, not equivalence.
const KNOWLEDGE_FAMILIES=Object.freeze({
 T01:'SOURCE_SELECTION',T02:'AGGREGATION',T03:'REFUTATION',T04:'AUDIT',T05:'SYNTHESIS',
 U01:'AGGREGATION',U02:'AGGREGATION',U03:'AGGREGATION',U04:'COMPARISON',U05:'SYNTHESIS',
 V01:'DESIGN',V02:'DESIGN',V03:'SOURCE_SELECTION',V04:'AGGREGATION',V05:'AGGREGATION',V06:'AUDIT',V07:'EPISTEMIC_SCOPE',V08:'SYNTHESIS',
 W01:'INDEXING',W02:'MEMBERSHIP',W03:'CALIBRATION',W04:'OPTIMIZATION',W05:'OPTIMIZATION',W06:'PEDAGOGY',W07:'MEMBERSHIP',W08:'SYNTHESIS'
});
const LEDGER_EXPLORE_LIMIT=100;

function createKnowledgeLedger(){
 let entries=[],known=[],heads=new Map(),deltas=[],occurrences=[],index=new Map(),currentIndex=new Map(),contractIndex=new Map(),familyIndex=new Map(),trackIndex=new Map();
 // R038: keys preserve array order and object structural equality. No hash collision shortcut.
 const stable=x=>x===null||typeof x!=='object'?JSON.stringify(x):Array.isArray(x)?'['+x.map(stable).join(',')+']':'{'+Object.keys(x).sort().map(k=>JSON.stringify(k)+':'+stable(x[k])).join(',')+'}';
 const key=u=>stable({mission:u.mission,taskId:u.taskId,sources:u.sources});
 function refreshIndex(){
  index=new Map();currentIndex=new Map();contractIndex=new Map();familyIndex=new Map();trackIndex=new Map();
  const add=(m,k,v)=>{if(!m.has(k))m.set(k,[]);m.get(k).push(v);};
  for(const item of known){const u=item.unit;add(index,key(u),item);add(contractIndex,u.mission+':'+u.taskId,item);add(familyIndex,KNOWLEDGE_FAMILIES[u.taskId],item);}
  for(const [track,h] of heads)for(const u of h.units)add(currentIndex,stable(u),track);
  for(const item of known)for(const track of new Set([item.firstSeen.track,...(currentIndex.get(stable(item.unit))??[])]))add(trackIndex,track,item);
 }
 // Secondary retrieval never supplies draft tokens or claims bridge preconditions passed.
 function explore(text,targets,track=null,ranking=null){
  if(ranking!==null&&(!Number.isInteger(ranking.page)||ranking.page<1||ranking.page>10000||!Number.isInteger(ranking.pageSize)||ranking.pageSize<1||ranking.pageSize>100))throw Error('Invalid relevance page');
  if(track!==null&&(typeof track!=='string'||!heads.has(track)))throw Error('Unknown ledger track');
  const live=restore(text),r=live.report(),ids=targets===undefined?r.tasks.map(t=>t.id):targets;
  const required=new Set(live.plan(ids).required),footprints=new Map(knowledgeFootprints(r).map(u=>[u.taskId,u]));
  const tasks=new Map(r.tasks.map(t=>[t.id,t])),selected=track===null?null:new Set(trackIndex.get(track)??[]),found=new Map();
  const stats={indexLookups:0,postingsVisited:0,uniqueCandidates:0,historicalUnique:known.length};
  function visit(map,k,target,relation,bridge=null){stats.indexLookups++;for(const item of map.get(k)??[]){stats.postingsVisited++;if(selected&&!selected.has(item))continue;let row=found.get(item);if(!row){row=[];found.set(item,row);}const rel={target,relation,bridge};if(!row.some(x=>equalReport(x,rel)))row.push(rel);}}
  // Transitive prerequisite links are computed from the actual target graph.
  const deps=id=>{const result=new Set();function walk(k){for(const d of tasks.get(k).deps)if(!result.has(d)){result.add(d);walk(d);}}walk(id);return result;};
  for(const id of ids){const f=footprints.get(id),family=KNOWLEDGE_FAMILIES[id];
   visit(index,key(f),id,'EXACT_FOOTPRINT');
   visit(contractIndex,r.graphId+':'+id,id,'SAME_CONTRACT');
   visit(familyIndex,family,id,'SHARED_FAMILY');
   for(const d of deps(id))visit(contractIndex,r.graphId+':'+d,id,'PREREQUISITE_OF_TARGET');
   for(const t of r.tasks)if(t.id!==id&&deps(t.id).has(id))visit(contractIndex,r.graphId+':'+t.id,id,'DEPENDS_ON_TARGET');
   for(const bridge of EXTENDED_BRIDGE_REGISTRY)if(bridge.target===r.graphId&&COST_MODEL[bridge.id].outputs.includes(id))for(const sourceTask of COST_MODEL[bridge.id].source)visit(contractIndex,bridge.source+':'+sourceTask,id,'REGISTERED_BRIDGE_INPUT',bridge.id);
  }
  stats.uniqueCandidates=found.size;
  const rows=[...found].map(([item,relations])=>{
   const currentTracks=currentIndex.get(stable(item.unit))??[];
   const exact=relations.some(x=>x.relation==='EXACT_FOOTPRINT');
   return {unit:item.unit,family:KNOWLEDGE_FAMILIES[item.unit.taskId],firstSeen:item.firstSeen,currentTracks,state:currentTracks.length?'LEDGER_CURRENT':'HISTORICAL_ONLY',classification:exact?'EXACT_FOOTPRINT_REVALIDATION_REQUIRED':relations.some(x=>x.relation==='SAME_CONTRACT')?'DIFFERENT_CONTEXT':relations.some(x=>x.relation==='REGISTERED_BRIDGE_INPUT')?'BRIDGE_HYPOTHESIS':'RELATED_ONLY',relations,action:'INSPECT_ONLY'};
  });
  const rank={EXACT_FOOTPRINT_REVALIDATION_REQUIRED:0,DIFFERENT_CONTEXT:1,BRIDGE_HYPOTHESIS:2,RELATED_ONLY:3};
  if(ranking!==null){
   // Distances are graph hops within the active mission, not semantic similarity.
   function distance(from,to){const queue=[[from,0]],seen=new Set([from]);for(let i=0;i<queue.length;i++){const [id,n]=queue[i];if(id===to)return n;for(const d of tasks.get(id).deps)if(!seen.has(d)){seen.add(d);queue.push([d,n+1]);}}return null;}
   for(const row of rows){const exact=row.classification==='EXACT_FOOTPRINT_REVALIDATION_REQUIRED';const ds=row.relations.map(rel=>rel.relation==='EXACT_FOOTPRINT'||rel.relation==='SAME_CONTRACT'?0:rel.relation==='PREREQUISITE_OF_TARGET'?distance(rel.target,row.unit.taskId):rel.relation==='DEPENDS_ON_TARGET'?distance(row.unit.taskId,rel.target):null).filter(d=>d!==null);
    const hops=ds.length?Math.min(...ds):null;
    row.relevance={compatibilityTier:rank[row.classification],dependencyHops:hops,currentAtCheckpoint:row.currentTracks.length>0,provenance:{firstSeen:row.firstSeen,recordedCurrentTracks:row.currentTracks.length},originReplayEvents:exact?row.firstSeen.eventIndex+1:null,marginalUniqueIfExact:exact?0:null,rankKey:[rank[row.classification],hops===null?Infinity:hops,row.currentTracks.length?0:1,exact?row.firstSeen.eventIndex+1:Infinity]};
   }
   const cmp=(a,b)=>{for(let i=0;i<a.length;i++){if(a[i]!==b[i])return a[i]<b[i]?-1:1;}return 0;};
   rows.sort((a,b)=>cmp(a.relevance.rankKey,b.relevance.rankKey)||a.firstSeen.checkpoint-b.firstSeen.checkpoint||a.firstSeen.eventIndex-b.firstSeen.eventIndex||a.unit.taskId.localeCompare(b.unit.taskId));
   // Unknown dimensions remain explicit nulls in the exported explanation.
   for(const row of rows)row.relevance.rankKey=row.relevance.rankKey.map(v=>Number.isFinite(v)?v:null);
   const start=(ranking.page-1)*ranking.pageSize;
   return clone({schema:'rio-ledger-relevance/1',mission:r.graphId,targets:ids,track,rows:rows.slice(start,start+ranking.pageSize),total:rows.length,page:ranking.page,pageSize:ranking.pageSize,totalPages:Math.ceil(rows.length/ranking.pageSize),work:stats,newAcceptances:0,independence:'UNKNOWN',limitation:'Lexicographic navigation only: compatibility tier, dependency hops (unknown last), recorded current state, exact-origin prefix events. Provenance counts are descriptive, not independence; marginal zero only for exact already-known unit, otherwise unknown. No bridge precondition or acceptance validated. Pages reflect current ledger and query, not a frozen snapshot.'});
  }
  rows.sort((a,b)=>rank[a.classification]-rank[b.classification]||a.firstSeen.checkpoint-b.firstSeen.checkpoint||a.firstSeen.eventIndex-b.firstSeen.eventIndex||a.unit.taskId.localeCompare(b.unit.taskId));
  return clone({schema:'rio-ledger-explore/1',mission:r.graphId,targets:ids,required:[...required],track,rows:rows.slice(0,LEDGER_EXPLORE_LIMIT),total:rows.length,truncated:rows.length>LEDGER_EXPLORE_LIMIT,limit:LEDGER_EXPLORE_LIMIT,work:stats,newAcceptances:0,independence:'UNKNOWN',limitation:'Secondary relations are navigation only. Exact footprints need query/capture revalidation. Bridge input membership is not compatibility or execution. Track filter is first recorded origin or current membership, not all historical occurrences.'});
 }
 function query(text,targets){
  const live=restore(text),r=live.report(),required=new Set(live.plan(targets===undefined?r.tasks.map(t=>t.id):targets).required),proposals=[],decisions=[],cache=new Map();let lookups=0,candidates=0,replays=0;
  function archive(item){const f=item.firstSeen,k=f.checkpoint+':'+f.eventIndex;if(!cache.has(k)){const saved=entries[f.checkpoint-1];if(saved.track!==f.track)throw Error('Ledger origin mismatch');cache.set(k,replay(JSON.stringify(saved.trace),f.eventIndex+1).report());replays++;}return cache.get(k);}
  for(const [i,u] of knowledgeFootprints(r).entries()){const t=r.tasks[i];let decision=!required.has(t.id)?'OUT_OF_SCOPE':t.status==='ACCEPTED'?'CURRENT':t.status==='BLOCKED'?'BLOCKED':'NO_COMPATIBLE_UNIT';
   if(decision==='NO_COMPATIBLE_UNIT'){lookups++;for(const item of index.get(key(u))??[]){candidates++;const a=archive(item),p=memoryReports(live,a,[t.id]).tasks.find(x=>x.id===t.id);if(p?.decision!=='PROPOSE_DRAFT'||p.answer!==item.unit.answer)continue;const currentTracks=currentIndex.get(stable(item.unit))??[];proposals.push({id:t.id,answer:p.answer,targetToken:p.targetToken,firstSeen:item.firstSeen,currentTracks,state:currentTracks.length?'LEDGER_CURRENT':'HISTORICAL_ONLY'});decision='PROPOSE_DRAFT';}}
   decisions.push({id:t.id,decision});}
  return clone({schema:'rio-ledger-query/1',mission:r.graphId,decisions,proposals,work:{indexLookups:lookups,candidateChecks:candidates,originPrefixReplays:replays,historicalUnique:known.length},newAcceptances:0,independence:'UNKNOWN'});
 }
 function capture(text,proposal){const q=query(text,[proposal.id]),p=q.proposals.find(x=>equalReport(x,proposal));if(!p)throw Error('Stale ledger proposal');const f=p.firstSeen,a=replay(JSON.stringify(entries[f.checkpoint-1].trace),f.eventIndex+1).report();return captureReuse(text,JSON.stringify(a),p.id);}

 // R041: a derived event history, not a new source of authority. Checkpoint prefixes are not replayed as new occurrences.
 function history(track=null,taskId=null,page=1,pageSize=20){
  if(track!==null&&(typeof track!=='string'||!heads.has(track)))throw Error('Unknown ledger track');
  if(taskId!==null&&(typeof taskId!=='string'||!Object.hasOwn(KNOWLEDGE_FAMILIES,taskId)))throw Error('Unknown ledger contract');
  if(!Number.isInteger(page)||page<1||page>10000||!Number.isInteger(pageSize)||pageSize<1||pageSize>100)throw Error('Invalid occurrence page');
  const selected=occurrences.filter(x=>(track===null||x.track===track)&&(taskId===null||x.unit.taskId===taskId));
  const counts=Object.fromEntries(['FIRST_ACQUISITION','FIRST_ON_TRACK','REACCEPTED_ON_TRACK','INVALIDATED','IDEMPOTENT_CONFIRMATION'].map(k=>[k,selected.filter(x=>x.kind===k).length]));
  const start=(page-1)*pageSize;
  return clone({schema:'rio-ledger-occurrences/1',track,taskId,counts,total:selected.length,uniqueUnits:new Set(selected.map(x=>stable(x.unit))).size,page,pageSize,totalPages:Math.ceil(selected.length/pageSize),rows:selected.slice(start,start+pageSize),newAcceptancesByQuery:0,independence:'UNKNOWN',limitation:'Recorded event occurrences by local track. Repeated trace prefixes are not new events on the same track; identical traces under different labels may share an origin. No causal recovery, external chronology or independent evidence is established. Pages reflect current ledger.'});
 }
 const encode=(es=entries)=>JSON.stringify({schema:LEDGER_SCHEMA,entries:es});
 const summary=()=>{const current=[];for(const [track,h] of heads)for(const u of h.units){let x=current.find(v=>equalReport(v.unit,u));if(!x){x={unit:u,tracks:[]};current.push(x);}x.tracks.push(track);}
  const rows=known.map(k=>({...k,currentTracks:current.find(x=>equalReport(x.unit,k.unit))?.tracks??[]}));
  return clone({schema:'rio-knowledge-ledger-summary/1',checkpoints:entries.length,tracks:heads.size,historicalUnique:known.length,currentUnique:current.length,historicalOnly:known.length-current.length,rows,deltas,scientificNovelty:null,independence:'UNKNOWN'});};
 function append(track,text){
  if(typeof track!=='string'||!/^[A-Za-z0-9_-]{1,24}$/.test(track)||typeof text!=='string'||text.length>INDEX_LIMIT)throw Error('Invalid ledger checkpoint');
  const saved=JSON.parse(text),head=heads.get(track),prev=head?.report;
  if(prev&&equalReport(prev,saved))return {status:'NO_DELTA',newUnits:0,checkpoint:entries.length};
  if(entries.length>=INDEX_COUNT)throw Error('Ledger checkpoint limit');
  if(prev&&(prev.graphId!==saved?.graphId||!Array.isArray(saved.trace)||prev.trace.length>=saved.trace.length||!prev.trace.every((e,i)=>equalReport(e,saved.trace[i]))))throw Error('Ledger track must extend its previous trace');
  const proposed=[...entries,{track,trace:saved}];if(encode(proposed).length>INDEX_LIMIT)throw Error('Ledger size limit');
  const nextKnown=known.slice(),fresh=[],observed=[],invalidations=[],newOccurrences=[];let index=0,lastUnits=head?.units??[];
  const seenOnTrack=new Set(occurrences.filter(x=>x.track===track&&['FIRST_ACQUISITION','FIRST_ON_TRACK','REACCEPTED_ON_TRACK'].includes(x.kind)).map(x=>stable(x.unit)));
  function occurrence(unit,kind,eventIndex,ev){newOccurrences.push({unit,kind,track,checkpoint:entries.length+1,eventIndex,event:ev.event,eventTaskOrSource:ev.id,sourceRevision:ev.sourceRevision,submissionRevision:ev.event==='SUBMISSION'?ev.revision??null:null});}
  const r=replay(text,undefined,(after,ev)=>{const eventIndex=index++;if(eventIndex<(prev?.trace.length??0))return;
   const now=knowledgeUnits(after);
   for(const u of lastUnits)if(!now.some(x=>equalReport(x,u))){invalidations.push({taskId:u.taskId,eventIndex,reason:ev.event});occurrence(u,'INVALIDATED',eventIndex,ev);}
   for(const u of now){const globallyKnown=nextKnown.some(x=>equalReport(x.unit,u)),k=stable(u);
    if(!globallyKnown){const item={unit:u,firstSeen:{track,checkpoint:entries.length+1,eventIndex}};nextKnown.push(item);fresh.push(item);}
    if(!lastUnits.some(x=>equalReport(x,u))){observed.push(u);occurrence(u,!globallyKnown?'FIRST_ACQUISITION':seenOnTrack.has(k)?'REACCEPTED_ON_TRACK':'FIRST_ON_TRACK',eventIndex,ev);seenOnTrack.add(k);}
    else if(ev.event==='SUBMISSION'&&ev.accepted&&ev.idempotent&&ev.id===u.taskId)occurrence(u,'IDEMPOTENT_CONFIRMATION',eventIndex,ev);
   }
   lastUnits=now;
  }).report();
  if(prev&&!equalReport(replay(text,prev.trace.length).report(),prev))throw Error('Ledger prefix mismatch');
  const current=knowledgeUnits(r),old=head?.units??[];
  const recovered=current.filter(u=>!old.some(x=>equalReport(x,u))&&known.some(x=>equalReport(x.unit,u))).length;
  const retained=current.filter(u=>old.some(x=>equalReport(x,u))).length;
  const removed=old.filter(u=>!current.some(x=>equalReport(x,u))).length;
  // A deterministic contract cannot validly disagree for the same footprint; do not declare scientific contradiction.
  const conflicts=[];for(const item of fresh)for(const other of nextKnown){const a=item.unit,b=other.unit;if(a.mission===b.mission&&a.taskId===b.taskId&&equalReport(a.sources,b.sources)&&a.answer!==b.answer)conflicts.push({mission:a.mission,taskId:a.taskId,classification:'INVARIANT_CONFLICT'});}
  if(conflicts.length)throw Error('Ledger invariant conflict');
  const delta={status:'APPENDED',track,checkpoint:entries.length+1,newUnits:fresh.length,recoveredCurrent:recovered,retainedCurrent:retained,removedCurrent:removed,invalidations,distinctNewlyCurrent:observed.filter((u,i)=>observed.findIndex(x=>equalReport(x,u))===i).length,scientificNovelty:null};
  entries=proposed;known=nextKnown;occurrences.push(...newOccurrences);heads.set(track,{report:r,units:current});deltas.push(delta);refreshIndex();return clone(delta);
 }
 return {append,summary,query,capture,explore,history,relevance:(text,targets,track=null,page=1,pageSize=20)=>explore(text,targets,track,{page,pageSize}),export:()=>encode()};
}
function importKnowledgeLedger(text){
 if(typeof text!=='string'||text.length>INDEX_LIMIT)throw Error('Ledger size limit');const data=JSON.parse(text);
 if(!data||data.schema!==LEDGER_SCHEMA||!Array.isArray(data.entries)||data.entries.length>INDEX_COUNT)throw Error('Invalid ledger');
 const ledger=createKnowledgeLedger();for(const e of data.entries){if(!e||ledger.append(e.track,JSON.stringify(e.trace)).status!=='APPENDED')throw Error('Invalid ledger checkpoint');}
 if(!equalReport(JSON.parse(ledger.export()),data))throw Error('Ledger mismatch');return ledger;
}
return {create,createGraph,createComparison,createObservational,createInstrument,parseComparison,parseObservational,restore,memory,createExperienceIndex,importExperienceIndex,captureReuse,recordReuse,genealogyBundle,importGenealogy,ancestryBundle,importAncestry,ancestryQuery,ancestrySearch,captureAncestry,mergeAncestries,forestSummary,forestSearch,captureForest,forestReconcile,semanticBridge,bridgeCatalog,queryBridge,verifyBridgeReceipt,composeBridges,verifyBridgeChain,semanticRoutes,semanticRouteCosts,paretoFrontier,semanticRoutePareto,semanticRouteValue,knowledgeDelta,createKnowledgeLedger,importKnowledgeLedger};})();
if(typeof module!=='undefined'&&module.exports)module.exports=RioCollaboration;
