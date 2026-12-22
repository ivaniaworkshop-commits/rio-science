from pathlib import Path
from tempfile import TemporaryDirectory
import json, copy
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
fixture=root/'tests/fixtures/iris.json'
original=json.loads(fixture.read_text())
with sync_playwright() as p, TemporaryDirectory() as tmp:
    b=p.chromium.launch(executable_path=('/usr/bin/chromium' if Path('/usr/bin/chromium').exists() else None),headless=True,args=['--no-sandbox'])
    ctx=b.new_context(accept_downloads=True,offline=True,viewport={'width':1280,'height':900}); page=ctx.new_page(); errors=[]; dialogs=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    def handle(d):
        dialogs.append(d.message);d.accept()
    page.on('dialog',handle);page.set_content((root/'index.html').read_text());page.get_by_role('button',name='Auditar',exact=True).click();page.locator('#file').set_input_files(fixture);page.wait_for_function("document.querySelector('#status').textContent === 'Expediente importado.'")
    initial=page.locator('#metrics').inner_text()
    def duplicate(s):
        c=copy.deepcopy(s['claims'][0]); c['id']='DUP';c['statement']='  '+c['statement'].upper()+'  ';s['claims'].append(c)
    cases=[('duplicado',duplicate,'duplicada'),('referencia',lambda s:s['claims'][0].update(evidenceIds='EV-RES EV-404'),'referencia inexistente'),('estado',lambda s:s['claims'][0].update(support='INVALID'),'estado inválido'),('puntuación',lambda s:s['claims'][0].update(e=9),'puntuación inválida')]
    for name,mutate,msg in cases:
        bad=copy.deepcopy(original);mutate(bad);f=Path(tmp)/'bad.json';f.write_text(json.dumps(bad));n=len(dialogs);page.locator('#file').set_input_files(f);page.wait_for_function("document.querySelector('#file').value === ''");assert len(dialogs)==n+1 and msg in dialogs[-1],dialogs;assert page.locator('#metrics').inner_text()==initial
        print('PASS Chromium: importación rechazada sin sobrescribir expediente: '+name)
    page.get_by_role('button',name='Catálogo',exact=True).click();assert page.locator('#component-list > details[data-record]').count()==150
    page.get_by_role('button',name='Afirmaciones',exact=True).click();assert page.locator('[data-decision$=":G02"]').all_text_contents()==['PASS']*4+['BLOQUEA']*3+['UNKNOWN']
    with page.expect_download() as dl:page.get_by_role('button',name='Exportar expediente JSON',exact=True).click()
    f=Path(tmp)/'roundtrip.json';dl.value.save_as(f);assert json.loads(f.read_text())==original
    with page.expect_download() as dl:page.get_by_role('button',name='Exportar informe Markdown',exact=True).click()
    f=Path(tmp)/'report.md';dl.value.save_as(f);r=f.read_text();assert sum(line.startswith('### C') for line in r.splitlines())==150;assert all(f'### P{i:02d}' in r for i in range(1,9))
    print('PASS Chromium: Iris, 150 fichas, 8 decisiones G02 conservadas, JSON equivalente, Markdown completo')
    # Duplicate via the actual editing form; indicators and export fail closed, then recover.
    page.get_by_role('button',name='+ Afirmación',exact=True).click();record=page.locator('details.record').last
    record.get_by_label('Proposición exacta',exact=True).fill(original['claims'][0]['statement']);record.get_by_label('Contexto, población, comparador, desenlace y alcance',exact=True).fill(original['claims'][0]['context']);assert 'duplicada' in page.locator('#metrics').inner_text();assert page.locator('[data-decision="0:G02"]').text_content()=='UNKNOWN',page.locator('[data-decision="0:G02"]').text_content();n=len(dialogs);page.get_by_role('button',name='Exportar expediente JSON',exact=True).click();assert len(dialogs)==n+1 and 'No se exportó' in dialogs[-1]
    record.get_by_role('button',name='Eliminar afirmación',exact=True).click();assert page.locator('#metrics').inner_text()==initial
    print('PASS Chromium: duplicado editado suspende métricas y exportación; recuperación tras corregir')
    assert not errors,errors;b.close()
