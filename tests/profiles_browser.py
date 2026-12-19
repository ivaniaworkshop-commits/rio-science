from pathlib import Path
from tempfile import TemporaryDirectory
import json
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
with sync_playwright() as p, TemporaryDirectory() as td:
 b=p.chromium.launch(executable_path=('/usr/bin/chromium' if Path('/usr/bin/chromium').exists() else None),headless=True,args=['--no-sandbox']);ctx=b.new_context(offline=True,accept_downloads=True);page=ctx.new_page();errors=[];dialogs=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 def dialog(d):dialogs.append(d.message);d.accept()
 page.on('dialog',dialog);page.set_content((root/'index.html').read_text());page.get_by_role('button',name='Auditar',exact=True).click();page.locator('#file').set_input_files(root/'tests/fixtures/iris.json');page.wait_for_function("document.querySelector('#status').textContent === 'Expediente importado.'")
 before=page.locator('#metrics').inner_text();page.get_by_role('button',name='Perfiles',exact=True).click();assert page.locator('[data-profile-row]').count()==0
 page.get_by_label('Computacional e inteligencia artificial',exact=True).check();page.get_by_label('Experimental e intervencional',exact=True).check();rows=page.locator('[data-profile-row]');ids=rows.evaluate_all('(els)=>els.map(e=>e.dataset.profileRow)');assert len(ids)==len(set(ids)) and len(ids)>20;assert page.locator('[data-profile-row="C060"]').inner_text().count('Experimental e intervencional')==1;assert page.locator('#metrics').inner_text()==before;print('PASS Chromium: perfiles mixtos, deduplicación y métricas invariantes')
 page.get_by_label('Justificación y alcance',exact=True).fill('Benchmark computacional con controles experimentales.');assert 'Falta justificar' not in page.locator('#profile-results').inner_text()
 with page.expect_download() as d:page.get_by_role('button',name='Exportar expediente JSON',exact=True).click()
 f=Path(td)/'exp.json';d.value.save_as(f);data=json.loads(f.read_text());assert data['article']['profiles']=={'COMPUTATIONAL':True,'EXPERIMENTAL':True};assert data['article']['profileReason'].startswith('Benchmark');assert len(data['components'])==150
 with page.expect_download() as d:page.get_by_role('button',name='Exportar informe Markdown',exact=True).click()
 report=Path(td)/'report.md';d.value.save_as(report);assert '## Perfiles científicos' in report.read_text();assert 'COMPUTATIONAL' in report.read_text();print('PASS Chromium: exportación de selección, justificación y orientaciones')
 page.locator('#file').set_input_files(f);page.wait_for_function("document.querySelector('#status').textContent === 'Expediente importado.'");page.get_by_role('button',name='Perfiles',exact=True).click();assert page.get_by_label('Computacional e inteligencia artificial',exact=True).is_checked();assert rows.count()==len(ids);print('PASS Chromium: readback de perfiles sobre expediente Iris')
 data['article']['profiles']['INVALID']=True;bad=Path(td)/'bad.json';bad.write_text(json.dumps(data));n=len(dialogs);page.locator('#file').set_input_files(bad);page.wait_for_function("document.querySelector('#file').value === ''");assert len(dialogs)==n+1 and 'No se importó' in dialogs[-1];assert rows.count()==len(ids);print('PASS Chromium: rechazo de perfil inválido sin sobrescribir expediente')
 page.set_viewport_size({'width':390,'height':844});assert page.evaluate('document.documentElement.scrollWidth <= window.innerWidth');assert not errors,errors;print('PASS Chromium: vista móvil y ausencia de errores JS');b.close()
