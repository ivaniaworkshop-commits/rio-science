/* R012: deterministic synthetic collaboration; no independent agents or scientific certification. */
const RioCollaboration=(()=>{
'use strict';
const clone=x=>JSON.parse(JSON.stringify(x));
const tasks=[
 {id:'T01',role:['Archivista','Archivist'],deps:[],label:['Fuentes originales (IDs separados por comas)','Original sources (comma-separated IDs)']},
 {id:'T02',role:['Estadístico','Statistician'],deps:['T01'],label:['Pares,total (dos enteros separados por coma)','Even,total (two integers separated by comma)']},
 {id:'T03',role:['Refutador','Refuter'],deps:['T01'],label:['ID del contraejemplo a «todos son pares», o NONE','Counterexample ID to “all are even”, or NONE']},
 {id:'T04',role:['Auditor','Auditor'],deps:['T02','T03'],label:['REFUTED o SUPPORTED_FINITE','REFUTED or SUPPORTED_FINITE']},
 {id:'T05',role:['Reconciliador','Reconciler'],deps:['T04'],label:['REFUTED_IN_CORPUS o SUPPORTED_IN_CORPUS','REFUTED_IN_CORPUS or SUPPORTED_IN_CORPUS']}
];
function create(){let sourceRevision=1,sequence=0,rows=[],trace=[],c=7;
 const sources=()=>[{id:'A',root:'R1',value:2},{id:'B',root:'R1',value:2,copyOf:'A'},{id:'C',root:'R2',value:c}];
 const active=id=>{const t=tasks.find(t=>t.id===id);const r=rows.find(r=>r.id===id);return !!r&&r.sourceRevision===sourceRevision&&t.deps.every(d=>active(d)&&rows.find(x=>x.id===d).revision===r.inputs[d]);};
 const inputs=t=>Object.fromEntries(t.deps.map(d=>[d,active(d)?rows.find(x=>x.id===d).revision:null]));
 const token=t=>JSON.stringify([sourceRevision,inputs(t)]);
 const accepted=id=>rows.find(r=>r.id===id).answer;
 function reference(t){switch(t.id){case'T01':return sources().filter(x=>!x.copyOf).map(x=>x.id).sort().join(',');case'T02':{const a=sources().filter(x=>accepted('T01').split(',').includes(x.id));return a.filter(x=>x.value%2===0).length+','+a.length;}case'T03':return sources().find(x=>accepted('T01').split(',').includes(x.id)&&x.value%2!==0)?.id||'NONE';case'T04':{const [even,total]=accepted('T02').split(',').map(Number);const counter=accepted('T03');if((even<total)!==(counter!=='NONE'))throw Error('Inconsistent accepted inputs');return counter==='NONE'?'SUPPORTED_FINITE':'REFUTED';}case'T05':return accepted('T04')==='REFUTED'?'REFUTED_IN_CORPUS':'SUPPORTED_IN_CORPUS';}}
 const snapshot=()=>({schema:'rio-collaboration/1',sourceRevision,sources:sources(),tasks:tasks.map(t=>{const r=rows.find(x=>x.id===t.id);return {...clone(t),token:token(t),status:active(t.id)?'ACCEPTED':t.deps.some(d=>!active(d))?'BLOCKED':r?'STALE':'READY',last:r?clone(r):null};}),trace:clone(trace),limitation:'Synthetic sequential role simulation, unsigned trace; not independent scientific accreditation.'});
 return {report:snapshot,revise(){c=c===7?8:7;sourceRevision++;trace.push({event:'SOURCE_REVISION',sourceRevision,sources:sources()});return snapshot();},submit(id,answer,expectedToken){const t=tasks.find(x=>x.id===id);if(!t||typeof answer!=='string'||answer.length>128)throw Error('Invalid submission');let v=answer.trim().toUpperCase().replace(/\s*,\s*/g,',');if(id==='T01')v=v.split(',').sort().join(',');let reason=t.deps.some(d=>!active(d))?'DEPENDENCY_BLOCKED':expectedToken!==token(t)?'STALE_INPUT':v!==reference(t)?'INCORRECT':null;const previous=rows.find(x=>x.id===id);const event={event:'SUBMISSION',id,sourceRevision,inputs:inputs(t),answer:v,reason,accepted:!reason};if(!reason){if(active(id)&&previous.answer===v){event.revision=previous.revision;event.idempotent=true;}else{event.revision=++sequence;rows=rows.filter(x=>x.id!==id);rows.push({id,answer:v,sourceRevision,inputs:inputs(t),revision:sequence});}}trace.push(event);return clone(event);}};
}
return {create};})();
if(typeof module!=='undefined'&&module.exports)module.exports=RioCollaboration;
