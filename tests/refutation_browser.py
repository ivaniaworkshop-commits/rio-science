from pathlib import Path
from tempfile import TemporaryDirectory
import json
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
with sync_playwright() as p, TemporaryDirectory() as td:
 b=p.chromium.launch(executable_path=('/usr/bin/chromium' if Path('/usr/bin/chromium').exists() else None),headless=True,args=['--no-sandbox']); ctx=b.new_context(offline=True,accept_downloads=True); page=ctx.new_page(); errors=[]; dialogs=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 def dialog(d): dialogs.append(d.message);d.accept()
 page.on('dialog',dialog);page.set_content((root/'index.html').read_text());page.get_by_role('button',name='Auditar',exact=True).click();page.locator('#file').set_input_files(root/'tests/fixtures/relations.json');page.wait_for_function("document.querySelector('#status').textContent === 'Expediente importado.'")
 page.get_by_role('button',name='Refutación',exact=True).click();assert page.locator('[data-refutation-claim]').all_text_contents()==['NOT_EVALUATED']*4
 page.locator('[data-challenge="A-1"]').click();ch=page.locator('details[data-record^="CH-"]');assert ch.count()==1
 def states(): return page.locator('[data-decision$=":G02"]').all_text_contents()
 page.get_by_role('button',name='Afirmaciones',exact=True).click();assert states()==['UNKNOWN','UNKNOWN','UNKNOWN','PASS'];print('PASS Chromium: contraste nuevo UNKNOWN y rama independiente intacta')
 page.get_by_role('button',name='Refutación',exact=True).click();ch.locator(':scope > summary').click()
 for label in ['Comparable','Admisible','Incompatible','Relevante para la conclusión']:ch.get_by_label(label,exact=True).select_option('YES')
 for label,val in [('Objeción, contraejemplo o explicación alternativa','Objeción registrada'),('Prueba discriminante / criterio de rechazo','Prueba'),('Resultado observado y límites','Resultado'),('IDs de evidencia del contraste','EV-1'),('Justificación de decisión y alcance','Explicación'),('Evaluador responsable','Auditor de prueba'),('Fecha de revisión','2026-12-17')]:ch.get_by_label(label,exact=True).fill(val)
 assert ch.locator('[data-challenge-status]').inner_text()=='BLOQUEA';assert page.locator('[data-refutation-claim="A-1"]').inner_text()=='BLOQUEA'
 page.get_by_role('button',name='Afirmaciones',exact=True).click();assert states()==['BLOQUEA','BLOQUEA','BLOQUEA','PASS'];print('PASS Chromium: objeción material propaga bloqueo')
 page.get_by_role('button',name='Refutación',exact=True).click();ch.locator(':scope > summary').click();ch.get_by_label('Estado de reconciliación',exact=True).select_option('RECONCILED_VERIFIED');ch.get_by_label('Decisión de contraste',exact=True).select_option('RECONCILED_SUPPORT');assert ch.locator('[data-challenge-status]').inner_text()=='PASS'
 page.get_by_role('button',name='Afirmaciones',exact=True).click();assert states()==['PASS']*4;print('PASS Chromium: reconciliación documentada recupera puertas')
 with page.expect_download() as d:page.get_by_role('button',name='Exportar expediente JSON',exact=True).click()
 f=Path(td)/'exp.json';d.value.save_as(f);data=json.loads(f.read_text());assert data['challenges'][0]['claimId']=='A-1'
 with page.expect_download() as d:page.get_by_role('button',name='Exportar informe Markdown',exact=True).click()
 report=Path(td)/'report.md';d.value.save_as(report);assert '## Refutación registrada' in report.read_text()
 page.locator('#file').set_input_files(f);page.wait_for_function("document.querySelector('#status').textContent === 'Expediente importado.'");page.get_by_role('button',name='Refutación',exact=True).click();assert page.locator('[data-refutation-claim="A-1"]').inner_text()=='PASS';print('PASS Chromium: exportación JSON, informe y readback del contraste')
 data['challenges'][0]['claimId']='A-404';bad=Path(td)/'bad.json';bad.write_text(json.dumps(data));n=len(dialogs);page.locator('#file').set_input_files(bad);page.wait_for_function("document.querySelector('#file').value === ''");assert len(dialogs)==n+1 and 'No se importó' in dialogs[-1];assert page.locator('[data-refutation-claim="A-1"]').inner_text()=='PASS';print('PASS Chromium: referencia inválida no sobrescribe expediente')
 page.set_viewport_size({'width':390,'height':844});assert page.evaluate('document.documentElement.scrollWidth <= window.innerWidth');assert not errors,errors;print('PASS Chromium: vista móvil y ausencia de errores JS');b.close()
