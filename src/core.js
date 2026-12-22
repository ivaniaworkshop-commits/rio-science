/* Deterministic bookkeeping, not a scientific fact checker. */
const Science = (() => {
  const support = ['UNKNOWN','SUPPORTED','INSUFFICIENT','NO_EVIDENCE','REFUTED','CONFLICT'];
  const gateIds = ['G01','G05','G03','G04'];
  const has = v => typeof v === 'string' && v.trim().length > 0;
  const valid = (v,m) => Number.isInteger(v) && v>=0 && v<=m;
  const list = s => (typeof s==='string'?s:'').split(/[,\s]+/).map(v=>v.trim()).filter(Boolean);
  const unique = a => [...new Set(a)];
  const scoreRange = (values,max) => {const n=values.length, u=values.filter(v=>!valid(v,max)).length, sum=values.reduce((s,v)=>s+(valid(v,max)?v:0),0);return {n,u,sum,max:n*max,low:n?100*sum/(n*max):null,high:n?100*(sum+u*max)/(n*max):null,coverage:n?100*(n-u)/n:null};};
  const excluded = c => (c.app==='NOT_APPLICABLE' && has(c.appReason)) || (c.stage==='DEFERRED' && has(c.stageReason));
  function documentScore(c) { if (!c || !valid(c.d,4) || !has(c.reason)) return null; if(c.presence==='ABSENT')return c.d===0?0:null; if(c.presence!=='PRESENT'||!has(c.content)||c.d===0)return null; return c.d; }
  function getRefs(s,ids){return unique(list(ids)).map(id=>s.evidence.find(e=>e.id===id));}
  function verified(e){return !!e && has(e.source)&&has(e.locator)&&e.access==='DIRECT'&&e.verification==='PASS'&&has(e.notes);}
  // Explicit mandatory dependencies and source ancestry. Legacy narrative fields remain intact.
  function graphCheck(records,field,label){
    const byId=new Map(records.map(x=>[x.id,x])), pending=new Map(), downstream=new Map();
    for(const x of records){const parents=unique(list(x[field]));pending.set(x.id,parents.length);for(const id of parents){if(!byId.has(id))throw Error(label+': referencia inexistente '+id);if(!downstream.has(id))downstream.set(id,[]);downstream.get(id).push(x.id);}}
    const queue=[...pending].filter(([,n])=>n===0).map(([id])=>id);for(let i=0;i<queue.length;i++){for(const d of downstream.get(queue[i])||[]){pending.set(d,pending.get(d)-1);if(pending.get(d)===0)queue.push(d);}}
    if(queue.length!==records.length)throw Error(label+': ciclo de dependencias '+[...pending].filter(([,n])=>n>0).map(([id])=>id).join(', '));
    return queue;
  }
  function ancestry(e,s){
    const byId=new Map(s.evidence.map(x=>[x.id,x])), seen=new Set(), roots=new Map(), stack=e?[e]:[];let ok=!!e,complete=!!e;
    // Validate acyclicity, including during incomplete edits.
    try{graphCheck(s.evidence,'parentIds','Genealogía');}catch{ok=false;complete=false;}
    while(stack.length){const x=stack.pop();if(seen.has(x.id))continue;seen.add(x.id);if(!verified(x))ok=false;const parents=unique(list(x.parentIds));if(!has(x.lineageNote))complete=false;
      if(!parents.length){if(!has(x.originKey))complete=false;else roots.set(x.id,{key:normalize(x.originKey),source:normalize(x.source),locator:normalize(x.locator)});}
      else{if(has(x.originKey))complete=false;for(const id of parents){const parent=byId.get(id);if(parent)stack.push(parent);else{ok=false;complete=false;}}}}
    return {verified:ok,complete:ok&&complete&&roots.size>0,roots:[...roots.values()],ancestors:[...seen]};
  }
  function verifiedLineage(e,s){return ancestry(e,s).verified;}
  function independentPair(refs,s){const a=refs.map(e=>ancestry(e,s)).filter(x=>x.complete);for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++){const x=a[i],y=a[j];if(x.ancestors.some(id=>y.ancestors.includes(id)))continue;if(x.roots.some(r=>y.roots.some(t=>r.key===t.key||r.source===t.source||(/^(https?:|doi:|10\.)/.test(r.locator)&&r.locator===t.locator))))continue;return true;}return false;}
  const challengeKinds=['COUNTEREVIDENCE','ALTERNATIVE_EXPLANATION','METHODOLOGY','SENSITIVITY','PROTOCOL','GENERALIZATION','OTHER'];
  const materialFields=['comparable','admissible','incompatible','relevant'];
  function challengeDecision(x,s){
    const fields=materialFields.map(k=>x[k]||'UNKNOWN');
    const material=fields.every(v=>v==='YES');
    const nonmaterial=fields.includes('NO');
    const refs=getRefs(s,x.evidenceIds);
    const verified=refs.length>0&&validRefs(s,x.evidenceIds)&&refs.every(e=>verifiedLineage(e,s));
    const complete=has(x.description)&&has(x.test)&&has(x.outcome)&&has(x.reason)&&has(x.reviewer)&&has(x.date)&&verified;
    if(x.state==='RECONCILED_VERIFIED'&&complete){
      if(x.disposition==='NON_MATERIAL'&&nonmaterial)return 'PASS';
      if(x.disposition==='RECONCILED_SUPPORT'&&!nonmaterial&&fields.every(v=>v==='YES'))return 'PASS';
      if(x.disposition==='RECONCILED_AGAINST'&&material)return 'BLOQUEA';
    }
    return material&&verified?'BLOQUEA':'UNKNOWN';
  }
  function refutation(c,s){const xs=(s.challenges||[]).filter(x=>x.claimId===c.id);const decisions=xs.map(x=>challengeDecision(x,s));return {n:xs.length,pass:decisions.filter(x=>x==='PASS').length,blocked:decisions.filter(x=>x==='BLOQUEA').length,unknown:decisions.filter(x=>x==='UNKNOWN').length,status:!xs.length?'NOT_EVALUATED':decisions.includes('BLOQUEA')?'BLOQUEA':decisions.includes('UNKNOWN')?'UNKNOWN':'PASS'};}
  function claimScore(c,s){if(duplicateClaim(c,s)||!validRefs(s,c.evidenceIds)||!validRefs(s,c.counterIds))return null;const e=c.e,st=c.support;if(!has(c.statement)||!has(c.reason)||st==='UNKNOWN'||!valid(e,4))return null;const refs=getRefs(s,c.evidenceIds), counter=getRefs(s,c.counterIds);if(st==='NO_EVIDENCE')return e===0?0:null;if(st==='REFUTED')return e===0 && counter.some(x=>verifiedLineage(x,s))&&valid(c.counterScore,4)&&c.counterScore>=3?0:null;if(st==='CONFLICT')return e>=1&&e<=2&&refs.some(Boolean)&&counter.some(Boolean)?e:null;if(st==='INSUFFICIENT')return e>=1&&e<=2&&(refs.some(Boolean)||counter.some(Boolean))?e:null;if(st==='SUPPORTED'){if(['BLOQUEA','UNKNOWN'].includes(refutation(c,s).status))return null;if(e<3||!refs.length||!refs.every(x=>verifiedLineage(x,s))||c.conflict!=='CLEAR')return null;if(e===4&&(!c.independent||!has(c.independentNote)||!independentPair(refs,s)))return null;return e;}return null;}
  function gate(c,g,s){const x=c.gates?.[g]||{};if(!validRefs(s,x.evidenceIds))return 'UNKNOWN';if(x.status==='NOT_APPLICABLE')return has(x.reason)?'NOT_APPLICABLE':'UNKNOWN';if(x.status==='BLOQUEA')return has(x.reason)?'BLOQUEA':'UNKNOWN';if(x.status!=='PASS'||!has(x.reason)||!has(x.decider)||!has(x.scope))return 'UNKNOWN';const refs=getRefs(s,x.evidenceIds);if(!refs.length||!refs.every(x=>verifiedLineage(x,s)))return 'UNKNOWN';if(g==='G04'&&(!has(s.article.target)||!has(s.article.type)||!has(s.article.requirements)))return 'UNKNOWN';return 'PASS';}
  function allDecisions(s){
    // Topological evaluation prevents recursion/cycles and propagates only explicit mandatory links.
    let order;try{order=graphCheck(s.claims,'requiresClaims','Afirmaciones');}catch{return new Map();}
    const byId=new Map(s.claims.map(x=>[x.id,x])), done=new Map();
    for(const id of order){const x=byId.get(id), result={};for(const g of gateIds)result[g]=gate(x,g,s);const e=claimScore(x,s);
      result.G02=e===null?'UNKNOWN':e>=3&&x.support==='SUPPORTED'?'PASS':'BLOQUEA';
      if(x.support==='SUPPORTED'&&refutation(x,s).status==='BLOQUEA')result.G02='BLOQUEA';
      if(result.G02==='PASS'&&x.deps!=='PASS')result.G02=x.deps==='BLOQUEA'?'BLOQUEA':'UNKNOWN';
      if(x.independenceRequired&&(!x.independent||!has(x.independentNote)||!independentPair(getRefs(s,x.evidenceIds),s))&&result.G02==='PASS')result.G02='UNKNOWN';
      const prerequisites=unique(list(x.requiresClaims)).flatMap(k=>{const d=done.get(k);return d?[d.G01,d.G05,d.G02,d.G03]:['UNKNOWN'];});
      if(prerequisites.includes('BLOQUEA'))result.G02='BLOQUEA';else if(result.G02==='PASS'&&prerequisites.some(v=>!['PASS','NOT_APPLICABLE'].includes(v)))result.G02='UNKNOWN';
      if(result.G03==='PASS'){const deps=[result.G05,result.G02];if(deps.includes('BLOQUEA'))result.G03='BLOQUEA';else if(deps.some(v=>!['PASS','NOT_APPLICABLE'].includes(v)))result.G03='UNKNOWN';}
      if(result.G04==='PASS'){const deps=[result.G01,result.G05,result.G02,result.G03];if(deps.includes('BLOQUEA'))result.G04='BLOQUEA';else if(deps.some(v=>!['PASS','NOT_APPLICABLE'].includes(v)))result.G04='UNKNOWN';}
      done.set(id,result);
    }return done;
  }
  function decisions(c,s){return allDecisions(s).get(c.id)||Object.fromEntries([...gateIds,'G02'].map(g=>[g,'UNKNOWN']));}
  function impact(s,kind,id){const seen=new Set([id]), affected=new Set();if(kind==='evidence'){let changed=true;while(changed){changed=false;for(const x of s.evidence)if(!seen.has(x.id)&&list(x.parentIds).some(k=>seen.has(k))){seen.add(x.id);changed=true;}}for(const c of s.claims)if([c.evidenceIds,c.counterIds,...Object.values(c.gates||{}).map(g=>g.evidenceIds)].some(v=>list(v).some(k=>seen.has(k))))affected.add(c.id);for(const x of s.challenges||[])if(list(x.evidenceIds).some(k=>seen.has(k))&&x.claimId)affected.add(x.claimId);}else affected.add(id);
    let changed=true;while(changed){changed=false;for(const c of s.claims)if(!affected.has(c.id)&&list(c.requiresClaims).some(k=>affected.has(k))){affected.add(c.id);changed=true;}}
    return {evidence:kind==='evidence'?[...seen]:[],claims:[...affected]};
  }
  function gapScore(g){if(!has(g.description)||!has(g.location))return 0;if(!has(g.dependencies)||!has(g.next)||!has(g.priority))return 1;if(!has(g.decision)||!has(g.alternative)||!has(g.trigger))return 2;return 3;}
  function resolved(g,s){return validRefs(s,g.evidenceIds)&&g.state==='RECONCILED_VERIFIED'&&has(g.decision)&&getRefs(s,g.evidenceIds).some(x=>verifiedLineage(x,s));}
  // Work ordering only: never consulted by claimScore or any scientific gate.
  function gapPriority(g,s){
    const a=g.planning||{}, ids=unique(list(a.claimIds)), affected=new Set();
    const result={id:g.id,status:'UNKNOWN',reason:'',score:null,numerator:null,cost:null,affected:[],factors:null};
    const stop=(status,reason)=>({...result,status,reason});
    if(resolved(g,s))return stop('RESOLVED','Resolución verificada');
    if(g.state==='DEFERRED')return stop('DEFERRED','Requiere reentrada explícita');
    if(a.readiness==='BLOCKED')return stop('BLOCKED','Acción no viable o no autorizada según registro');
    if(g.state==='RECONCILED_VERIFIED')return stop('UNKNOWN','Cierre declarado sin verificación vigente');
    if(a.readiness!=='READY'||!has(a.readinessReason)||!has(g.next)||!has(g.description)||!has(g.location))return stop('UNKNOWN','Faltan acción concreta o justificación de viabilidad/autorización');
    if(!['LOCAL','CLAIMS'].includes(a.scope)||typeof (a.claimIds??'')!=='string'||(a.scope==='LOCAL'&&ids.length)||(a.scope==='CLAIMS'&&(!ids.length||ids.some(id=>!s.claims.some(c=>c.id===id)))))return stop('UNKNOWN','Alcance de impacto no delimitado');
    try{graphCheck(s.claims,'requiresClaims','Afirmaciones');}catch{return stop('UNKNOWN','Grafo inválido');}
    for(const id of ids)for(const x of impact(s,'claim',id).claims)affected.add(x);
    result.affected=[...affected].sort();
    const c={CRITICAL:5,IMPORTANT:3,OPTIONAL:1}[g.priority],i=Math.min(5,Math.max(1,affected.size));
    const u=a.uncertainty,f=a.feasibility,k=a.cost;
    if(!Number.isInteger(c)||![u,f,k].every(v=>Number.isInteger(v)&&v>=1&&v<=5)||!has(a.rationale))return stop('UNKNOWN','Faltan factores o justificación de estimaciones');
    const numerator=c*i*u*f;
    return {...result,status:'RANKED',reason:'Prioridad heurística; no autorización ni evidencia',score:numerator/k,numerator,cost:k,factors:{c,i,u,f,k}};
  }
  function priorityQueue(s){const rows=s.gaps.map(g=>gapPriority(g,s));const lex=(a,b)=>a.id<b.id?-1:a.id>b.id?1:0;return {ranked:rows.filter(r=>r.status==='RANKED').sort((a,b)=>b.numerator*a.cost-a.numerator*b.cost||lex(a,b)),unranked:rows.filter(r=>r.status!=='RANKED').sort(lex)};}
  function summarize(s,catalog){const computed=allDecisions(s);const units=catalog.families.flatMap(f=>f.components).filter(c=>c.score_unit).filter(c=>!excluded(s.components[c.id]||{}));const claims=uniqueClaims(s.claims);const critical=claims.filter(c=>c.central||c.priority==='CRITICAL'||(claimKey(c)!==null&&s.claims.some(x=>claimKey(x)===claimKey(c)&&(x.central||x.priority==='CRITICAL'))));const values=critical.map(c=>claimScore(c,s));const byPriority={};for(const p of ['CRITICAL','IMPORTANT','OPTIONAL'])byPriority[p]={D:scoreRange(units.filter(c=>(s.components[c.id]?.effective||c.priority)===p).map(c=>documentScore(s.components[c.id])),4),E:scoreRange(claims.filter(c=>(c.priority||'IMPORTANT')===p).map(c=>claimScore(c,s)),4)};return {refutation:{reviewed:claims.filter(c=>refutation(c,s).n>0).length,cleared:claims.filter(c=>refutation(c,s).status==='PASS').length,unreviewed:claims.filter(c=>refutation(c,s).status==='NOT_EVALUATED').length,blocked:claims.filter(c=>refutation(c,s).status==='BLOQUEA').length,unknown:claims.filter(c=>refutation(c,s).status==='UNKNOWN').length},byPriority,D:scoreRange(units.map(c=>documentScore(s.components[c.id])),4),E:scoreRange(claims.map(c=>claimScore(c,s)),4),R:scoreRange(s.gaps.map(gapScore),3),central:values.length?(values.includes(null)?null:Math.min(...values)):null,centralCount:values.length,resolved:s.gaps.filter(g=>resolved(g,s)).length,open:s.gaps.filter(g=>!resolved(g,s)).length,accredited:claims.filter(c=>{const g=computed.get(c.id)||{};return g.G02==='PASS'&&g.G03==='PASS'&&['PASS','NOT_APPLICABLE'].includes(g.G01)&&['PASS','NOT_APPLICABLE'].includes(g.G05);}).length};}
  // Advisory profiles: never mutate applicability, priority, scores or gates.
  function profileReview(s,catalog){
    const selected=(catalog.profiles||[]).filter(p=>s.article.profiles?.[p.id]===true);
    const map=new Map();
    for(const p of selected)for(const check of p.checks)for(const id of check.ids){if(!map.has(id))map.set(id,[]);map.get(id).push({profile:p.id,guidance:check.guidance});}
    const rows=[...map].sort(([a],[b])=>a<b?-1:a>b?1:0).map(([id,guidance])=>{const c=s.components[id]||{};const app=c.app||'UNKNOWN';const state=excluded(c)?'EXCLUDED_REVIEW':app!=='APPLIES'||c.stage!=='DUE'||documentScore(c)===null?'PENDING':'RECORDED';return {id,guidance,app,state};});
    return {selected:selected.map(p=>p.id),reasonRecorded:has(s.article.profileReason),rows};
  }
  // Calibration is observational bookkeeping only; neither comparison nor lessons affect scientific gates.
  function captureReview(s,catalog,meta){
    validate(s,catalog);
    if(!has(meta.reviewer)||!has(meta.basis)||!has(meta.date)||!has(meta.id))throw Error('Revisión: identificador, evaluador, versión del expediente y fecha obligatorios');
    if(!s.claims.length||s.claims.some(c=>!claimKey(c)))throw Error('Revisión: se requieren afirmaciones no vacías');
    const ds=allDecisions(s);
    return {id:meta.id,reviewer:meta.reviewer,basis:meta.basis,date:meta.date,rows:s.claims.map(c=>({id:c.id,statement:c.statement,context:c.context||'',support:c.support||'UNKNOWN',e:claimScore(c,s),reason:c.reason||'',gates:ds.get(c.id),evidenceIds:c.evidenceIds||'',counterIds:c.counterIds||''}))};
  }
  function compareReviews(a,b){
    if(!a||!b||a.id===b.id||!has(a.basis)||a.basis!==b.basis)return {comparable:false,reason:'Seleccione dos revisiones distintas de la misma versión declarada del expediente.'};
    const lookup=new Map(b.rows.map(x=>[claimKey(x),x])), keysA=new Set(a.rows.map(claimKey));
    const pairs=a.rows.filter(x=>lookup.has(claimKey(x))).map(x=>{const y=lookup.get(claimKey(x));return {left:x.id,right:y.id,statement:x.statement,context:x.context,supportA:x.support,supportB:y.support,eA:x.e,eB:y.e,gateA:x.gates.G02,gateB:y.gates.G02};});
    const n=pairs.length, complete=pairs.filter(x=>x.supportA!=='UNKNOWN'&&x.supportB!=='UNKNOWN'&&x.eA!==null&&x.eB!==null);
    const matrix=Object.fromEntries(support.map(x=>[x,Object.fromEntries(support.map(y=>[y,0]))]));
    for(const p of pairs)matrix[p.supportA][p.supportB]++;
    const agree=pairs.filter(p=>p.supportA===p.supportB).length;
    const expected=n?support.reduce((z,x)=>z+support.reduce((m,y)=>m+matrix[x][y],0)*support.reduce((m,y)=>m+matrix[y][x],0),0)/(n*n):null;
    const accredited=x=>x.gateA==='PASS';
    return {comparable:true,n,onlyA:a.rows.filter(x=>!lookup.has(claimKey(x))).map(x=>x.id),onlyB:b.rows.filter(x=>!keysA.has(claimKey(x))).map(x=>x.id),agreement:n?agree/n:null,kappa:n&&expected<1?(agree/n-expected)/(1-expected):null,complete:complete.length,agreementEvaluated:complete.length?complete.filter(p=>p.supportA===p.supportB).length/complete.length:null,g02Agreement:n?pairs.filter(p=>p.gateA===p.gateB).length/n:null,passOnlyA:pairs.filter(p=>accredited(p)&&p.gateB!=='PASS').length,passOnlyB:pairs.filter(p=>!accredited(p)&&p.gateB==='PASS').length,sameReviewer:normalize(a.reviewer)===normalize(b.reviewer),matrix,pairs};
  }
  function lessonDecision(x,s){
    const a=(s.reviews||[]).find(r=>r.id===x.reviewA),b=(s.reviews||[]).find(r=>r.id===x.reviewB),q=compareReviews(a,b),pair=q.pairs?.find(p=>p.left===x.claimId);
    if(!pair||!has(x.error)||!has(x.rule)||!has(x.result)||!has(x.reviewer)||!has(x.date)||!has(x.action))return 'OPEN';
    if(pair.supportA===pair.supportB&&pair.eA===pair.eB&&pair.gateA===pair.gateB)return 'OPEN';
    if(x.state!=='RECONCILED_VERIFIED'||!validRefs(s,x.evidenceIds)||!getRefs(s,x.evidenceIds).some(e=>verifiedLineage(e,s)))return 'OPEN';
    return 'RECONCILED_VERIFIED'; // local, conditional on recorded evidence; not external certification
  }
  function blank(){return {format:'rio-science-assessment/1',article:{title:'',authors:'',type:'',scope:'',mode:'CREATE',target:'',protocol:'',reviewer:''},components:{},claims:[],evidence:[],gaps:[],challenges:[],reviews:[],lessons:[],dimensions:{},journal:'',sequence:0};}
  // Conservative textual duplicate detection; paraphrases require human review.
  const normalize = v => typeof v==='string'?v.normalize('NFKC').toLocaleLowerCase('es').replace(/\s+/gu,' ').trim().replace(/[.!?。]+$/u,'').trim():'';
  const claimKey = c => normalize(c.statement)?JSON.stringify([normalize(c.statement),normalize(c.context)]):null;
  function duplicateClaim(c,s){const key=claimKey(c);return key!==null&&s.claims.filter(x=>claimKey(x)===key).length>1;}
  function uniqueClaims(claims){const seen=new Set();return claims.filter(c=>{const key=claimKey(c);if(key===null)return true;if(seen.has(key))return false;seen.add(key);return true;});}
  function validRefs(s,ids){return ids==null||(typeof ids==='string'&&list(ids).every(id=>s.evidence.some(e=>e.id===id)));}
  const object = x => x!==null&&typeof x==='object'&&!Array.isArray(x);
  const priorities=['CRITICAL','IMPORTANT','OPTIONAL'];
  const access=['UNKNOWN','DIRECT','INDIRECT','SHADOW'];
  const statuses=['UNKNOWN','PASS','BLOQUEA','NOT_APPLICABLE'];
  const types=['UNKNOWN','FACT','OBSERVATION','EVIDENCE','INFERENCE','HYPOTHESIS','PREDICTION','OBJECTIVE','PLAN','EXECUTION','RESULT'];
  // Missing optional values are legitimate draft fields; explicit invalid values are not.
  function validate(s,catalog){
    if(!object(s)||s.format!=='rio-science-assessment/1'||!object(s.article)||!object(s.components)||!object(s.dimensions))throw Error('Formato incompatible');
    // Known fields consumed by the UI and engine have explicit scalar types.
    // Extra metadata is preserved; omitted optional fields remain legal.
    function typed(x,fields,type,path){for(const f of fields.split(' '))if(Object.hasOwn(x,f)&&typeof x[f]!==type)throw Error(path+'.'+f+': se espera '+type);}
    typed(s,'journal','string','expediente');
    typed(s.article,'title id date authors type target reviewer scope protocol experiments corrections requirements stop profileReason','string','article');
    const allowed=new Set(catalog.families.flatMap(f=>f.components).map(c=>c.id));
    const ids={};
    for(const k of ['claims','evidence','gaps',...(Object.hasOwn(s,'challenges')?['challenges']:[])]){if(!Array.isArray(s[k]))throw Error('Registro inválido: '+k);ids[k]=new Set();for(const x of s[k]){if(!object(x)||!has(x.id)||/[,\s]/u.test(x.id)||ids[k].has(x.id))throw Error('ID ausente, inválido o duplicado: '+k);ids[k].add(x.id);}}
    function enums(x,fields,path){for(const [f,values] of Object.entries(fields))if(Object.hasOwn(x,f)&&!values.includes(x[f]))throw Error(path+'.'+f+': estado inválido '+JSON.stringify(x[f]));}
    function scores(x,fields,path){for(const [f,max] of Object.entries(fields))if(Object.hasOwn(x,f)&&x[f]!==null&&!valid(x[f],max))throw Error(path+'.'+f+': puntuación inválida; se espera NULL o entero 0–'+max);}
    function refs(x,f,set,path){if(!Object.hasOwn(x,f))return;if(typeof x[f]!=='string')throw Error(path+'.'+f+': vínculo inválido');for(const id of list(x[f]))if(!set.has(id))throw Error(path+'.'+f+': referencia inexistente '+id);}
    function ev(x,path){refs(x,'evidenceIds',ids.evidence,path);refs(x,'counterIds',ids.evidence,path);}
    const seen=new Map();
    for(const c of s.claims){const path='claims.'+c.id;typed(c,'statement context dependencies independentNote reason originClaimId originNote','string',path);typed(c,'central independent independenceRequired','boolean',path);const key=claimKey(c);if(key!==null){if(seen.has(key))throw Error(path+': afirmación duplicada de '+seen.get(key)+'; conciliar antes de continuar');seen.set(key,c.id);}enums(c,{support,type:types,priority:priorities,conflict:['UNKNOWN','CLEAR','CONFLICT'],deps:['UNKNOWN','PASS','BLOQUEA']},path);scores(c,{e:4,counterScore:4},path);ev(c,path);refs(c,'requiresClaims',ids.claims,path);if(Object.hasOwn(c,'originClaimId')){if(!has(c.originClaimId)||list(c.originClaimId).length!==1||!ids.claims.has(c.originClaimId))throw Error(path+'.originClaimId: referencia de origen inexistente o inválida');enums(c,{originRelation:['UNKNOWN','TESTS','OBSERVES','INTERPRETS','REPORTS','REVISES','OTHER']},path);}else if(Object.hasOwn(c,'originRelation')||Object.hasOwn(c,'originNote'))throw Error(path+': relación de origen sin afirmación de origen');if(Object.hasOwn(c,'typeHistory')){if(!Array.isArray(c.typeHistory))throw Error(path+'.typeHistory inválido');for(const h of c.typeHistory){if(!object(h)||!types.includes(h.from)||!types.includes(h.to)||h.from===h.to||!has(h.statement)||typeof h.context!=='string'||!has(h.date)||!has(h.reason))throw Error(path+'.typeHistory: corrección inválida');}}if(Object.hasOwn(c,'gates')){if(!object(c.gates))throw Error(path+'.gates inválido');for(const [g,x] of Object.entries(c.gates)){if(!gateIds.includes(g)||!object(x))throw Error(path+'.gates.'+g+': puerta inválida');typed(x,'decider scope reason release','string',path+'.'+g);enums(x,{status:statuses},path+'.'+g);ev(x,path+'.'+g);}}}
    for(const [id,x] of Object.entries(s.components)){if(!allowed.has(id)||!object(x))throw Error('Componente inválido: '+id);const path='components.'+id;typed(x,'appReason stageReason content reason notes dependencies','string',path);enums(x,{app:['UNKNOWN','APPLIES','NOT_APPLICABLE'],stage:['UNKNOWN','DUE','DEFERRED'],effective:priorities,presence:['UNKNOWN','PRESENT','ABSENT'],access:[...access,'NOT_APPLICABLE'],support},path);scores(x,{d:4},path);ev(x,path);refs(x,'claimIds',ids.claims,path);}
    for(const x of s.evidence){const path='evidence.'+x.id;typed(x,'source locator date nature notes content','string',path);enums(x,{access,verification:['NOT_CHECKED','PASS','FAIL','PARTIAL']},path);refs(x,'parentIds',ids.evidence,path);for(const f of ['originKey','lineageNote'])if(Object.hasOwn(x,f)&&typeof x[f]!=='string')throw Error(path+'.'+f+': texto inválido');if(list(x.parentIds).length&&has(x.originKey))throw Error(path+': un derivado no puede declarar origen propio');}
    graphCheck(s.claims,'requiresClaims','Afirmaciones');graphCheck(s.claims,'originClaimId','Origen de afirmaciones');graphCheck(s.evidence,'parentIds','Genealogía');
    for(const x of s.gaps){const path='gaps.'+x.id;typed(x,'description location dependencies next attempts decision alternative trigger','string',path);enums(x,{priority:['',...priorities],state:['OPEN','BOUNDED_UNRESOLVED','BLOCKED_LOCAL','DEFERRED','RECONCILED_VERIFIED']},path);ev(x,path);if(Object.hasOwn(x,'planning')){const a=x.planning;if(!object(a))throw Error(path+'.planning inválido');enums(a,{readiness:['UNKNOWN','READY','BLOCKED'],scope:['UNKNOWN','LOCAL','CLAIMS']},path+'.planning');refs(a,'claimIds',ids.claims,path+'.planning');for(const f of ['uncertainty','feasibility','cost'])if(Object.hasOwn(a,f)&&a[f]!==null&&(!Number.isInteger(a[f])||a[f]<1||a[f]>5))throw Error(path+'.planning.'+f+': se espera NULL o entero 1–5');for(const f of ['rationale','readinessReason'])if(Object.hasOwn(a,f)&&typeof a[f]!=='string')throw Error(path+'.planning.'+f+': texto inválido');if(a.scope==='LOCAL'&&list(a.claimIds).length)throw Error(path+'.planning: alcance LOCAL incompatible con vínculos');}}
    for(const x of s.challenges||[]){const path='challenges.'+x.id;
      enums(x,{kind:challengeKinds,state:['OPEN','BOUNDED_UNRESOLVED','RECONCILED_VERIFIED'],disposition:['UNKNOWN','NON_MATERIAL','RECONCILED_SUPPORT','RECONCILED_AGAINST'],...Object.fromEntries(materialFields.map(k=>[k,['YES','NO','UNKNOWN']]))},path);
      for(const f of ['claimId','description','test','outcome','reason','reviewer','date'])if(Object.hasOwn(x,f)&&typeof x[f]!=='string')throw Error(path+'.'+f+': texto inválido');
      if(!has(x.claimId)||!ids.claims.has(x.claimId))throw Error(path+'.claimId: referencia inexistente o sin asignar');ev(x,path);
    }
    for(const [id,x] of Object.entries(s.dimensions)){if(!/^(0|[1-9]\d*)$/.test(id)||Number(id)>=catalog.dimensions.length||!object(x))throw Error('Dimensión inválida: '+id);typed(x,'notes','string','dimensions.'+id);enums(x,{state:[...support,'NOT_APPLICABLE']},'dimensions.'+id);}
    enums(s.article,{mode:catalog.modes},'article');
    if(Object.hasOwn(s.article,'profiles')){if(!object(s.article.profiles))throw Error('article.profiles inválido');for(const [id,v] of Object.entries(s.article.profiles))if(!(catalog.profiles||[]).some(p=>p.id===id)||typeof v!=='boolean')throw Error('Perfil inválido: '+id);}
    if(Object.hasOwn(s.article,'profileReason')&&typeof s.article.profileReason!=='string')throw Error('article.profileReason inválido');
    for(const k of ['reviews','lessons'])if(Object.hasOwn(s,k)&&!Array.isArray(s[k]))throw Error(k+': registro inválido');
    const reviewIds=new Set(),lessonIds=new Set();
    for(const r of s.reviews||[]){const path='reviews.'+r?.id;if(!object(r)||!has(r.id)||/[,\s]/u.test(r.id)||reviewIds.has(r.id)||!has(r.reviewer)||!has(r.basis)||!has(r.date)||!Array.isArray(r.rows)||!r.rows.length)throw Error(path+': revisión inválida');reviewIds.add(r.id);const keys=new Set(),rowIds=new Set();for(const x of r.rows){const key=object(x)?claimKey(x):null;if(!key||!has(x.id)||rowIds.has(x.id)||keys.has(key)||!support.includes(x.support)||!(x.e===null||valid(x.e,4))||!object(x.gates)||![...gateIds,'G02'].every(g=>statuses.includes(x.gates[g])))throw Error(path+': fila inválida o duplicada');typed(x,'statement context reason evidenceIds counterIds','string',path+'.rows.'+x.id);if(x.e!==null&&(x.support==='UNKNOWN'||(['REFUTED','NO_EVIDENCE'].includes(x.support)&&x.e!==0)||(['INSUFFICIENT','CONFLICT'].includes(x.support)&&![1,2].includes(x.e))||(x.support==='SUPPORTED'&&x.e<3)))throw Error(path+': estado y puntuación incompatibles');if(x.gates.G02==='PASS'&&(x.support!=='SUPPORTED'||x.e===null||x.e<3))throw Error(path+': G02 incompatible');rowIds.add(x.id);keys.add(key);}}
    for(const x of s.lessons||[]){const path='lessons.'+x?.id;if(!object(x)||!has(x.id)||/[,\s]/u.test(x.id)||lessonIds.has(x.id))throw Error(path+': lección inválida');lessonIds.add(x.id);enums(x,{state:['OPEN','RECONCILED_VERIFIED']},path);ev(x,path);for(const f of ['reviewA','reviewB','claimId','error','rule','action','result','reviewer','date'])if(Object.hasOwn(x,f)&&typeof x[f]!=='string')throw Error(path+'.'+f+': texto inválido');for(const f of ['reviewA','reviewB'])if(has(x[f])&&!reviewIds.has(x[f]))throw Error(path+': revisión inexistente');if(has(x.claimId)&&has(x.reviewA)&&!(s.reviews||[]).find(r=>r.id===x.reviewA)?.rows.some(r=>r.id===x.claimId))throw Error(path+': afirmación histórica inexistente');}
    if(!Number.isSafeInteger(s.sequence)||s.sequence<0)throw Error('Secuencia inválida');return s;
  }
  return {support,gateIds,scoreRange,documentScore,claimScore,decisions,gapScore,resolved,summarize,blank,validate,excluded,ancestry,independentPair,impact,allDecisions,challengeDecision,refutation,challengeKinds,materialFields,gapPriority,priorityQueue,profileReview,captureReview,compareReviews,lessonDecision};
})();
if(typeof module!=='undefined')module.exports=Science;
