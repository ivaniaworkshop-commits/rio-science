from pathlib import Path
import json,sys
from tempfile import TemporaryDirectory
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1];tmp=TemporaryDirectory();out=Path(tmp.name)
A=[2,4,6];B=[1,3,5];C=A[:]
assert all(x%2==0 for x in A) and all(x%2==1 for x in B) and all(x>0 for x in A+B)
calc={'A':A,'copia_A':C,'B':B,'n_real':len(A+B),'n_con_copia':len(A+B+C),'pares_reales':sum(x%2==0 for x in A+B),'pares_con_copia':sum(x%2==0 for x in A+B+C)}
(out/'calculo.json').write_text(json.dumps(calc,indent=2))
# Build a controlled fixture, not a complete UI-from-zero investigation.
s=json.loads((root/'tests/fixtures/relations.json').read_text());s['article']={'title':'Fuentes sintéticas: paridad y positividad','type':'Matemática y computación','mode':'AUDIT','scope':'A=[2,4,6], B=[1,3,5]','protocol':'Enumeración finita; no contar copias dos veces','profiles':{'MATHEMATICAL':True,'COMPUTATIONAL':True}};s['components']={};s['claims']=[];s['evidence']=[];s['gaps']=[];s['challenges']=[];s['sequence']=3
for i,name,vals,key,parents in [(1,'Original A',A,'sintetico-a',''),(2,'Copia A',C,'','EV-1'),(3,'Original B',B,'sintetico-b','')]:
 s['evidence'].append(dict(id=f'EV-{i}',source=name,locator=name+' lista sintética',access='DIRECT',verification='PASS',notes='Inspección local',content=str(vals),originKey=key,parentIds=parents,lineageNote='Raíz declarada' if key else 'Copia de A'))
for i,statement in [(1,'Todos los elementos de A y B son pares.'),(2,'Todos los elementos de A y B son positivos.')]:
 s['claims'].append(dict(id=f'A-{i}',statement=statement,context='Listas finitas sintéticas A y B',type='HYPOTHESIS',support='SUPPORTED',e=4,conflict='CLEAR',deps='PASS',priority='IMPORTANT',independent=True,independentNote='Raíces declaradas; prueba funcional, no independencia externa',reason='Juicio provisional; revisar B',evidenceIds='EV-1, EV-2',gates={}))
s['journal']='Datos sintéticos; no evidencia externa.'
(out/'fixture.json').write_text(json.dumps(s,ensure_ascii=False,indent=2))
with sync_playwright() as pw:
 br=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);page=br.new_page(offline=True,accept_downloads=True);page.set_default_timeout(7000);errors=[];dialogs=[];trace=[];states={};page.on('pageerror',lambda e:errors.append(str(e)));page.on('dialog',lambda d:(dialogs.append(d.message),d.accept()));page.set_content((root/'index.html').read_text())
 def click(x):page.locator(x).click();trace.append(['click',x])
 def tab(t):page.get_by_role('button',name=t,exact=True).click();trace.append(['tab',t])
 def f(p):return page.locator(f'[data-path="{p}"]')
 def fill(p,v):f(p).fill(v);trace.append(['fill',p])
 def sel(p,v):f(p).select_option(v);trace.append(['select',p,v])
 def openrec(id):
  r=page.locator(f'details[data-record="{id}"]')
  if not r.evaluate('(e)=>e.open'):click(f'details[data-record="{id}"] > summary')
 def pick(p,id,checked=True):
  pan=page.locator(f'[data-picker-path="{p}"]')
  if not pan.evaluate('(e)=>e.open'):click(f'[data-picker-path="{p}"] > summary')
  pan.locator(f'[data-picker-choice="{id}"]').set_checked(checked);trace.append(['pick',p,id,checked]);return pan
 def snap(label):
  v=page.locator('[data-decision$=":G02"]').all_text_contents();states[label]=v;return v
 tab('Auditar');page.locator('#file').set_input_files(out/'fixture.json');page.wait_for_function("document.querySelector('#status').textContent === 'Expediente importado.'");trace.append(['import','fixture.json']);tab('Afirmaciones');assert snap('shared')==['UNKNOWN','UNKNOWN'];openrec('A-1');pan=page.locator('[data-picker-path="claims.0.evidenceIds"]');click('[data-picker-path="claims.0.evidenceIds"] > summary');assert 'Origen compartido detectado' in pan.locator('[data-picker-status]').inner_text();assert 'sintetico-a' in pan.locator('[data-picker-list]').inner_text();sel('claims.0.e','3');openrec('A-2');pan=pick('claims.1.evidenceIds','EV-2',False);pick('claims.1.evidenceIds','EV-3');assert 'no demuestra independencia' in pan.locator('[data-picker-status]').inner_text();assert page.locator('[data-score="1"]').inner_text()=='E 4';assert snap('before')==['PASS','PASS'];print('PASS: copia no satisface E4; dos raíces declaradas distintas y aviso no demuestra independencia',flush=True)
 tab('Refutación');click('[data-challenge="A-1"]');ch=page.locator('details[data-record^="CH-"]');chid=ch.get_attribute('data-record')
 for k,v in {'description':'B contiene tres impares.','test':'Evaluar x mod 2.','outcome':'Tres contraejemplos dentro del dominio.','reason':'Universal refutada.','reviewer':'Evaluación local emulada','date':'2026-12-20'}.items():fill('challenges.0.'+k,v)
 for k in ['comparable','admissible','incompatible','relevant']:sel('challenges.0.'+k,'YES')
 pick('challenges.0.evidenceIds','EV-3');assert ch.locator('[data-challenge-status]').inner_text()=='BLOQUEA';tab('Afirmaciones');assert snap('material')==['BLOQUEA','PASS'];print('PASS: contradicción material bloquea sólo rama afectada',flush=True)
 openrec('A-1');pick('claims.0.counterIds','EV-3');sel('claims.0.counterScore','3');sel('claims.0.support','REFUTED');sel('claims.0.e','0');sel('claims.0.conflict','CONFLICT');fill('claims.0.reason','Refutada por B: 1,3,5 impares.');tab('Refutación');openrec(chid);sel('challenges.0.state','RECONCILED_VERIFIED');sel('challenges.0.disposition','RECONCILED_AGAINST');assert ch.locator('[data-challenge-status]').inner_text()=='BLOQUEA';tab('Afirmaciones');assert snap('reconciled_against')==['BLOQUEA','PASS'];assert page.locator('[data-score="0"]').inner_text()=='E 0';print('PASS: cierre contra hipótesis preserva refutación',flush=True)
 tab('Evidencias');openrec('EV-3');sel('evidence.2.verification','NOT_CHECKED');tab('Afirmaciones');assert snap('B_unverified')==['UNKNOWN','UNKNOWN'];tab('Evidencias');openrec('EV-3');sel('evidence.2.verification','PASS');tab('Afirmaciones');assert snap('B_restored')==['BLOQUEA','PASS'];print('PASS: invalidación y restauración de B',flush=True)
 click('[data-area="investigate"]');click('[data-step="3"]');assert 'axiomas' in page.locator('#guide-profile-tasks').inner_text() and 'oráculo' in page.locator('#guide-profile-tasks').inner_text();click('[data-step="4"]');assert 'premisas' in page.locator('#guide-profile-tasks').inner_text();click('[data-step="5"]');assert 'coste teórico' in page.locator('#guide-profile-tasks').inner_text();click('[data-step="6"]');assert 'contraejemplos' in page.locator('#guide-profile-tasks').inner_text();print('PASS: ruta mixta en cuatro etapas',flush=True)
 if not page.locator('#save').is_visible():click('#guide-files summary')
 with page.expect_download() as dl:click('#save')
 dl.value.save_as(out/'expediente.json');data=json.loads((out/'expediente.json').read_text());assert len(data['evidence'])==3 and data['evidence'][1]['parentIds']=='EV-1' and data['claims'][0]['support']=='REFUTED' and data['claims'][1]['e']==4;assert not errors,errors
 (out/'telemetria.json').write_text(json.dumps({'actions':len(trace),'trace':trace,'G02':states,'errors':errors,'method':'UI Chromium offline; fixture import; synthetic, no human participant'},ensure_ascii=False,indent=2));print('PASS: exportación y lectura JSON; acciones',len(trace),flush=True);br.close()
