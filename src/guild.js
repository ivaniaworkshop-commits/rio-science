/* R015: scope-bound staffing proposals. Contract evidence is not human qualification. */
const RioGuild=(()=>{
'use strict';
const clone=x=>JSON.parse(JSON.stringify(x));
const roles=[
 ['researcher','Investigador','Researcher'],['epistemologist','Epistemólogo','Epistemologist'],['methodologist','Metodólogo','Methodologist'],['mathematician','Matemático','Mathematician'],['experimenter','Experimentador','Experimenter'],['auditor','Auditor','Auditor'],['refuter','Refutador','Refuter'],['archivist','Archivista','Archivist'],['statistician','Estadístico','Statistician'],['librarian','Bibliotecario','Librarian'],['relator','Relacionador','Relator'],['reconciler','Reconciliador','Reconciler'],['programmer','Programador','Programmer'],['pedagogue','Pedagogo','Pedagogue'],['beginner','Principiante','Beginner'],['optimizer','Optimizador','Optimizer'],['calibrator','Calibrador','Calibrator'],['replicator','Replicador','Replicator'],['innovator','Innovador','Innovator'],['orchestrator','Orquestador','Orchestrator']
].map(([id,es,en])=>({id,label:[es,en],historicalStatus:['pedagogue','replicator'].includes(id)?'PARTIAL_REPORTED':'EXERCISED_REPORTED'}));
// Each binding is limited to a built-in tested contract, not a person's ability.
const bindings=[
 ['parity','T01','archivist','roots','Identificar originales','Identify originals','tests/collaboration.test.cjs'],
 ['parity','T02','statistician','parity-count','Contar pares del corpus','Count even values in corpus','tests/collaboration.test.cjs'],
 ['parity','T03','refuter','counterexample','Buscar contraejemplo finito','Find finite counterexample','tests/collaboration.test.cjs'],
 ['parity','T04','auditor','parity-audit','Conciliar conteo y contraejemplo','Reconcile count and counterexample','tests/collaboration.test.cjs'],
 ['parity','T05','reconciler','finite-conclusion','Limitar conclusión al corpus','Limit conclusion to corpus','tests/collaboration.test.cjs'],
 ['comparison','U01','mathematician','sum-A','Sumar fuente A','Sum source A','tests/planner.test.cjs'],
 ['comparison','U02','mathematician','sum-B','Sumar fuente B','Sum source B','tests/planner.test.cjs'],
 ['comparison','U03','auditor','combined-sum','Verificar suma conjunta','Verify combined sum','tests/planner.test.cjs'],
 ['comparison','U04','refuter','sum-relation','Contrastar relación de sumas','Contrast relation of sums','tests/planner.test.cjs'],
 ['comparison','U05','reconciler','combined-conclusion','Reconciliar total y relación','Reconcile total and relation','tests/planner.test.cjs'],
 ['observational','V01','researcher','finite-question','Identificar objetivo descriptivo','Identify descriptive objective','tests/observational.test.cjs'],
 ['observational','V02','methodologist','study-design','Clasificar diseño observacional','Classify observational design','tests/observational.test.cjs'],
 ['observational','V03','librarian','original-records','Excluir registros copiados','Exclude copied records','tests/observational.test.cjs'],
 ['observational','V04','experimenter','record-counts','Contabilizar registros sintéticos','Count synthetic records','tests/observational.test.cjs'],
 ['observational','V05','replicator','alternative-count','Replicar conteo por otro algoritmo','Replicate count by another algorithm','tests/observational.test.cjs'],
 ['observational','V06','auditor','missing-bounds','Contrastar conteos y límites','Check counts and bounds','tests/observational.test.cjs'],
 ['observational','V07','epistemologist','causal-limit','Delimitar inferencia descriptiva','Bound descriptive inference','tests/observational.test.cjs'],
 ['observational','V08','reconciler','bounded-conclusion','Reconciliar límites y conclusión','Reconcile bounds and conclusion','tests/observational.test.cjs'],
['instrument', 'W01', 'relator', 'key-position', 'Relacionar claves y posiciones', 'Map keys to positions', 'tests/instrument.test.cjs'],
['instrument', 'W02', 'programmer', 'binary-output', 'Calcular salida del algoritmo binario', 'Calculate binary algorithm output', 'tests/instrument.test.cjs'],
['instrument', 'W03', 'calibrator', 'confusion', 'Calcular matriz de confusión', 'Calculate confusion matrix', 'tests/instrument.test.cjs'],
['instrument', 'W04', 'optimizer', 'probe-comparison', 'Comparar sondas con equivalencia', 'Compare probes with equivalence', 'tests/instrument.test.cjs'],
['instrument', 'W05', 'innovator', 'index-cost', 'Contrastar candidato de índice', 'Contrast index candidate', 'tests/instrument.test.cjs'],
['instrument', 'W06', 'pedagogue', 'practice-transfer-partition', 'Comprobar separación de práctica', 'Check practice separation', 'tests/instrument.test.cjs'],
['instrument', 'W07', 'beginner', 'held-out-lookup', 'Resolver consultas de transferencia', 'Solve transfer queries', 'tests/instrument.test.cjs'],
['instrument', 'W08', 'orchestrator', 'bounded-instrument-summary', 'Conciliar selección finita', 'Reconcile finite selection', 'tests/instrument.test.cjs']
].map(([graphId,taskId,roleId,capabilityId,es,en,path])=>({graphId,taskId,roleId,capabilityId,label:[es,en],evidence:{kind:'SYNTHETIC_CONTRACT_TEST',commit:graphId==='instrument'?null:graphId==='observational'?'0db5c5615b6367b927a6aaf79afd1e3eb9c6c1a9':'265b30762fd8d74c37b4700036cfdd15522d2cc5',...(graphId==='instrument'?{release:'R017'}:graphId==='observational'?{release:'R016'}:{}),path}}));
function catalog(){return clone({roles,bindings,limitation:'Local synthetic contract mappings; no measured individual qualification or autonomous agent availability.'});}
function staffing(plan){
 if(!plan||typeof plan.graphId!=='string'||!Array.isArray(plan.required)||!Array.isArray(plan.reuse)||!Array.isArray(plan.ready)||!Array.isArray(plan.blocked)||!Array.isArray(plan.outOfScope))throw Error('Invalid plan');
 const ready=plan.ready.map(x=>x.id),blocked=plan.blocked.map(x=>x.id),all=[...plan.reuse,...ready,...blocked];
 if(new Set(all).size!==all.length||new Set(plan.required).size!==plan.required.length||all.length!==plan.required.length||!plan.required.every(x=>all.includes(x))||plan.outOfScope.some(x=>all.includes(x)))throw Error('Inconsistent plan');
 const tasks=plan.required.map(id=>{const b=bindings.find(x=>x.graphId===plan.graphId&&x.taskId===id);const state=plan.reuse.includes(id)?'REUSE':ready.includes(id)?'READY':'BLOCKED';return {id,state,binding:b?clone(b):null,role:b?clone(roles.find(x=>x.id===b.roleId)):null,decision:state==='REUSE'?'REUSE_RESULT':!b?'UNMAPPED':state==='READY'?'PROPOSE_ROLE':'WAIT_DEPENDENCIES'};});
 const proposed=tasks.filter(x=>x.decision==='PROPOSE_ROLE');return {schema:'rio-guild-staffing/1',graphId:plan.graphId,targets:clone(plan.targets||[]),tasks,proposedRoles:[...new Set(proposed.map(x=>x.role.id))],unmapped:tasks.filter(x=>!x.binding).map(x=>x.id),limitation:'Proposal from synthetic contract evidence; no execution, qualification, or transfer across domains.'};
}
return {catalog,staffing};})();
if(typeof module!=='undefined'&&module.exports)module.exports=RioGuild;
