from pathlib import Path
from tempfile import TemporaryDirectory
import json
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
fixture=root/'tests/fixtures/relations.json'
with sync_playwright() as p, TemporaryDirectory() as tmp:
    b=p.chromium.launch(executable_path=('/usr/bin/chromium' if Path('/usr/bin/chromium').exists() else None),headless=True,args=['--no-sandbox'])
    ctx=b.new_context(accept_downloads=True,offline=True,viewport={'width':1280,'height':900})
    page=ctx.new_page(); errors=[]; dialogs=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    def dialog(d):
        dialogs.append(d.message);d.accept()
    page.on('dialog',dialog)
    page.set_content((root/'index.html').read_text());page.get_by_role('button',name='Auditar',exact=True).click()
    page.locator('#file').set_input_files(fixture)
    page.wait_for_function("document.querySelector('#status').textContent === 'Expediente importado.'")
    page.get_by_role('button',name='Relaciones',exact=True).click()
    assert page.locator('tbody tr').count()==8
    assert 'A-1, A-2, A-3' in page.locator('tbody tr').filter(has_text='EV-1 ·').inner_text()
    page.get_by_role('button',name='Afirmaciones',exact=True).click()
    def states(): return page.locator('[data-decision$=":G02"]').all_text_contents()
    assert states()==['PASS']*4
    page.get_by_role('button',name='Evidencias',exact=True).click()
    ev=page.locator('details[data-record="EV-1"]');ev.locator(':scope > summary').click();ev.get_by_label('Verificación registrada',exact=True).select_option('FAIL')
    page.get_by_role('button',name='Afirmaciones',exact=True).click();assert states()==['UNKNOWN','UNKNOWN','UNKNOWN','PASS'],states()
    print('PASS Chromium: invalidar raíz restringe descendientes y conserva rama independiente')
    page.get_by_role('button',name='Evidencias',exact=True).click();ev=page.locator('details[data-record="EV-1"]');ev.locator(':scope > summary').click();ev.get_by_label('Verificación registrada',exact=True).select_option('PASS')
    page.get_by_role('button',name='Afirmaciones',exact=True).click();assert states()==['PASS']*4
    a=page.locator('details[data-record="A-1"]');a.locator('summary').first.click();a.get_by_label('Afirmaciones previas obligatorias (IDs)',exact=True).fill('A-3');assert 'ciclo' in page.locator('#metrics').inner_text()
    n=len(dialogs);page.get_by_role('button',name='Exportar expediente JSON',exact=True).click();assert len(dialogs)==n+1 and 'No se exportó' in dialogs[-1]
    a.get_by_label('Afirmaciones previas obligatorias (IDs)',exact=True).fill('');assert states()==['PASS']*4
    print('PASS Chromium: ciclo editado suspende exportación y se recupera al corregirlo')
    with page.expect_download() as dl:page.get_by_role('button',name='Exportar expediente JSON',exact=True).click()
    out=Path(tmp)/'valid.json';dl.value.save_as(out);data=json.loads(out.read_text());assert data==json.loads(fixture.read_text())
    with page.expect_download() as dl:page.get_by_role('button',name='Exportar informe Markdown',exact=True).click()
    out=Path(tmp)/'report.md';dl.value.save_as(out);assert '## Relaciones e impacto' in out.read_text()
    bad=json.loads(fixture.read_text());bad['evidence'][0]['parentIds']='EV-3';bad['evidence'][0]['originKey']='';path=Path(tmp)/'bad.json';path.write_text(json.dumps(bad));n=len(dialogs);page.locator('#file').set_input_files(path);page.wait_for_function("document.querySelector('#file').value === ''");assert len(dialogs)==n+1 and 'ciclo' in dialogs[-1];assert states()==['PASS']*4
    print('PASS Chromium: exportación de relaciones, igualdad JSON, rechazo de ciclo genealógico sin sobrescribir')
    page.get_by_role('button',name='Relaciones',exact=True).click();page.set_viewport_size({'width':390,'height':844});assert page.evaluate('document.documentElement.scrollWidth <= window.innerWidth');assert not errors,errors
    print('PASS Chromium: vista de relaciones móvil sin errores JS')
    b.close()
