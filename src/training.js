/* Adaptive practice, separate from scientific dossier and scientific scoring. */
const RioTraining=(()=>{
 'use strict';
 function create(bank){
  const keys=Object.keys(bank), all=keys.flatMap(k=>bank[k].cases.map((c,i)=>({...c,domain:k,order:[0,1,2].map(j=>(j+i+keys.indexOf(k))%3)})));
  const practice=all.filter(c=>c.phase==='practice'),transfer=all.filter(c=>c.phase==='transfer');
  let phase='practice', trace=[], pending=null;
  function status(){return Object.fromEntries(keys.map(k=>{const rows=trace.filter(x=>x.domain===k&&x.phase==='practice');let streak=0;for(const r of rows)streak=r.correct?streak+1:0;return [k,{attempts:rows.length,errors:rows.filter(r=>!r.correct).length,streak,threshold:streak>=2}];}));}
  function next(){if(pending)return pending;const used=new Set(trace.map(r=>r.id));if(phase==='transfer')return pending=transfer.find(c=>!used.has(c.id))||null;if(phase!=='practice')return null;const st=status();const eligible=keys.filter(k=>!st[k].threshold&&practice.some(c=>c.domain===k&&!used.has(c.id)));if(!eligible.length)return null;const unseen=eligible.filter(k=>st[k].attempts===0),last=trace.at(-1);let k;if(unseen.length)k=unseen[0];else if(last&&!last.correct&&eligible.includes(last.domain)&&trace.at(-2)?.domain!==last.domain)k=last.domain;else k=[...eligible].sort((a,b)=>st[a].attempts-st[b].attempts||st[b].errors-st[a].errors||keys.indexOf(a)-keys.indexOf(b))[0];return pending=practice.find(c=>c.domain===k&&!used.has(c.id));}
  function submit(id,choice){const c=next();if(!c||id!==c.id||!Number.isInteger(choice)||choice<0||choice>2)throw Error('Invalid, repeated or out-of-turn training answer');const row={id:c.id,domain:c.domain,phase,choice,correct:choice===0};trace.push(row);pending=null;return {...row};}
  function startTransfer(){if(phase!=='practice'||next())throw Error('Finish practice first');phase='transfer';pending=null;}
  function finish(){if(phase!=='transfer'||next())throw Error('Finish transfer first');phase='complete';}
  function report(){return {schema:'rio-science-training/1',phase,practice:status(),transfer:phase==='complete'?Object.fromEntries(keys.map(k=>{const a=trace.filter(r=>r.domain===k&&r.phase==='transfer');return [k,{correct:a.filter(r=>r.correct).length,total:a.length}];})):null,trace:trace.map(r=>phase!=='complete'&&r.phase==='transfer'?{id:r.id,domain:r.domain,phase:r.phase,choice:r.choice}:{...r}),limitation:'Synthetic instructional practice; not independent or human competency certification.'};}
  return {next,submit,startTransfer,finish,report,phase:()=>phase,counts:()=>({practice:practice.length,transfer:transfer.length}),caseById:id=>all.find(c=>c.id===id)};
 }
 return {create};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=RioTraining;
