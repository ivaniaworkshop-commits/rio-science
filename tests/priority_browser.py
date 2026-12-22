from pathlib import Path
from tempfile import TemporaryDirectory
import json
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
with sync_playwright() as p, TemporaryDirectory() as td:
 b=p.chromium.launch(executable_path=('/usr/bin/chromium' if Path('/usr/bin/chromium').exists() else None),headless=True,args=['--no-sandbox']);ctx=b.new_context(offline=True,accept_downloads=True);page=ctx.new_page();errors=[];dialogs=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 def dialog(d):dialogs.append(d.message);d.accept()
 page.on('dialog',dialog);page.set_content((root/'index.html').read_text());page.get_by_role('button',name='Auditar',exact=True).click();page.locator('#file').set_input_files(root/'tests/fixtures/priority.json');page.wait_for_function("document.querySelector('#status').textContent === 'Expediente importado.'")
 page.get_by_role('button',name='Prioridades',exact=True).click();rows=page.locator('[data-ranked]');assert rows.count()==2;assert '150.00' in rows.nth(0).inner_text();assert '30.00' in rows.nth(1).inner_text();assert page.locator('[data-unranked="GAP-3"]').count()==1;print('PASS Chromium: cola, impacto transitivo y brecha sin estimar')
 g=page.locator('details[data-record="GAP-1"]');g.locator(':scope > summary').click();g.get_by_label('Viabilidad de próxima acción',exact=True).select_option('BLOCKED');assert rows.count()==1;g.get_by_label('Viabilidad de próxima acción',exact=True).select_option('READY');g.get_by_label('K · Coste relativo',exact=True).select_option('5');assert '60.00' in rows.nth(0).inner_text();print('PASS Chromium: recalcula cola sin perder edición')
 with page.expect_download() as d:page.get_by_role('button',name='Exportar expediente JSON',exact=True).click()
 f=Path(td)/'exp.json';d.value.save_as(f);data=json.loads(f.read_text());assert data['gaps'][0]['planning']['cost']==5
 with page.expect_download() as d:page.get_by_role('button',name='Exportar informe Markdown',exact=True).click()
 f2=Path(td)/'report.md';d.value.save_as(f2);assert '## Prioridad de trabajo' in f2.read_text()
 page.locator('#file').set_input_files(f);page.wait_for_function("document.querySelector('#status').textContent === 'Expediente importado.'");page.get_by_role('button',name='Prioridades',exact=True).click();assert '60.00' in rows.nth(0).inner_text();print('PASS Chromium: exportación, informe y readback')
 data['gaps'][0]['planning']['cost']=0;bad=Path(td)/'bad.json';bad.write_text(json.dumps(data));n=len(dialogs);page.locator('#file').set_input_files(bad);page.wait_for_function("document.querySelector('#file').value === ''");assert len(dialogs)==n+1 and 'No se importó' in dialogs[-1];assert '60.00' in rows.nth(0).inner_text();print('PASS Chromium: importación inválida no sobrescribe cola')
 page.set_viewport_size({'width':390,'height':844});assert page.evaluate('document.documentElement.scrollWidth <= window.innerWidth');assert not errors,errors;print('PASS Chromium: vista móvil y ausencia de errores JS');b.close()
