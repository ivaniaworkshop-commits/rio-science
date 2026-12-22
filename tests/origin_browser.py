"""End-to-end epistemic origin: browser interactions only, no scientific state mutation."""
from pathlib import Path
from tempfile import TemporaryDirectory
import json
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
with sync_playwright() as p, TemporaryDirectory() as tmp:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);ctx=b.new_context(offline=True,accept_downloads=True,viewport={'width':1280,'height':900});page=ctx.new_page();errors=[];dialogs=[];answers=[]
 def dialog(d):
  dialogs.append(d.message)
  if d.type=='prompt':
   if answers:d.accept(answers.pop(0))
   else:d.dismiss()
  else:d.accept()
 page.on('dialog',dialog);page.on('pageerror',lambda e:errors.append(str(e)));page.set_content((root/'index.html').read_text());page.get_by_role('button',name='Auditar',exact=True).click();page.get_by_role('button',name='Afirmaciones',exact=True).click();page.locator('[data-add="claims"]').click()
 def field(i,k):return page.locator(f'[data-path="claims.{i}.{k}"]')
 def record(i):return page.locator('details.record[data-record]').nth(i)
 def openrec(i):
  if not record(i).evaluate('(x)=>x.open'):record(i).locator(':scope > summary').click()
 def export(name):
  with page.expect_download() as d:page.locator('#save').click()
  f=Path(tmp)/name;d.value.save_as(f);return json.loads(f.read_text()),f
 assert record(0).locator('[data-derived]').is_disabled()
 field(0,'statement').fill('El método A es más rápido que B.');field(0,'context').fill('Caso computacional sintético');field(0,'type').select_option('HYPOTHESIS');assert record(0).locator('[data-derived]').is_enabled()
 field(0,'type').select_option('RESULT');assert field(0,'type').input_value()=='HYPOTHESIS';assert 'Hipótesis conservada' in record(0).locator('[data-origin-status]').inner_text()
 record(0).locator('[data-derived]').click();assert record(1).evaluate('(x)=>x.open');assert field(1,'statement').input_value()=='';assert field(1,'evidenceIds').input_value()=='';assert field(1,'requiresClaims').input_value()=='';assert field(1,'support').input_value()=='UNKNOWN';assert field(1,'e').input_value()==''
 field(1,'statement').fill('En la muestra, A usó menos operaciones que B.');field(1,'context').fill('Conteo de operaciones, no tiempo medido');field(1,'type').select_option('RESULT');field(1,'originRelation').select_option('TESTS');field(1,'originNote').fill('La comparación evalúa una consecuencia de la hipótesis; no mide velocidad.');assert 'UNKNOWN' in record(1).locator('[data-decision="1:G02"]').inner_text()
 data,f=export('exp.json');a,c=data['claims'];assert a['type']=='HYPOTHESIS' and c['originClaimId']==a['id'] and c['type']=='RESULT' and c['originRelation']=='TESTS' and not c.get('requiresClaims') and not c.get('evidenceIds') and c['support']=='UNKNOWN' and not c.get('e')
 print('PASS origen: hipótesis preservada, resultado distinto, vínculo explícito sin herencia de evidencia ni puertas')
 openrec(0);record(0).locator('[data-delete="claims:0"]').click();assert record(0).count()==1 and record(1).count()==1 and 'derivados' in dialogs[-1]
 field(0,'type').select_option('OBSERVATION');assert field(0,'type').input_value()=='HYPOTHESIS';answers.append('La clasificación inicial fue un error de captura.');field(0,'type').select_option('OBSERVATION');assert field(0,'type').input_value()=='OBSERVATION';corrected,_=export('corrected.json');hist=corrected['claims'][0]['typeHistory'];assert hist[0]['from']=='HYPOTHESIS' and hist[0]['to']=='OBSERVATION' and hist[0]['statement']==a['statement'];page.locator('#guide-undo').click();assert field(0,'type').input_value()=='HYPOTHESIS';page.locator('#guide-redo').click();assert field(0,'type').input_value()=='OBSERVATION'
 print('PASS origen: borrado de origen impedido, corrección explícita con histórico, deshacer y rehacer')
 page.locator('#file').set_input_files(f);page.wait_for_function("document.querySelector('#status').textContent === 'Expediente importado.'");page.get_by_role('button',name='Afirmaciones',exact=True).click();openrec(1);assert field(1,'originRelation').input_value()=='TESTS';assert 'Origen declarado' in record(1).inner_text();read,_=export('read.json');assert read==data
 with page.expect_download() as d:page.locator('#report').click()
 f=Path(tmp)/'out.md';d.value.save_as(f);assert 'originClaimId' in f.read_text() and 'TESTS' in f.read_text();assert not errors,errors
 print('PASS origen: readback JSON, informe, ausencia de errores JavaScript')
 b.close()
