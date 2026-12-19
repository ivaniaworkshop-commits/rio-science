"""Offline release integration, embedded local HTML, synthetic input only."""
from pathlib import Path
from tempfile import TemporaryDirectory
import json
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
with sync_playwright() as p, TemporaryDirectory() as td:
    b=p.chromium.launch(executable_path=('/usr/bin/chromium' if Path('/usr/bin/chromium').exists() else None),headless=True,args=['--no-sandbox'])
    ctx=b.new_context(offline=True,accept_downloads=True,viewport={'width':1280,'height':900})
    page=ctx.new_page(); errors=[]; dialogs=[]; requests=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('request',lambda r:requests.append(r.url))
    def dialog(d): dialogs.append(d.message);d.accept()
    page.on('dialog',dialog)
    page.set_content((root/'index.html').read_text());page.get_by_role('button',name='Auditar',exact=True).click()
    assert 'v2.6' in page.locator('header .eyebrow').text_content(),repr(page.locator('header').inner_text())
    src=root/'tests/fixtures'; s=json.loads((src/'refutation.json').read_text());s['gaps']=json.loads((src/'priority.json').read_text())['gaps'];s['article'].update(profiles={'COMPUTATIONAL':True,'EXPERIMENTAL':True},profileReason='Caso sintético de integración');s['reviews']=[];s['lessons']=[]
    path=Path(td)/'integrated.json';path.write_text(json.dumps(s))
    page.locator('#file').set_input_files(path);page.wait_for_function("document.querySelector('#status').textContent === 'Expediente importado.'")
    assert '1/4' in page.locator('#metrics').inner_text()
    for tab in ['Inicio','Perfiles','Catálogo','Afirmaciones','Evidencias','Brechas','Relaciones','Refutación','Prioridades','Calibración','Calidad y cierre','Manual']:
        page.get_by_role('button',name=tab,exact=True).click();assert page.locator('#view h2').count()>=1
    assert not [x for x in requests if x.startswith(('http://','https://'))],requests
    print('PASS Chromium: HTML generado offline, 12 pestañas, módulos combinados, sin solicitudes HTTP(S) observadas')
    page.get_by_role('button',name='Calibración',exact=True).click();page.locator('#reviewer-name').fill('Evaluador A');page.locator('#review-basis').fill('M1');page.locator('#capture-review').click()
    assert '1 revisiones registradas' in page.locator('#view').inner_text()
    s['reviews']=[]
    with page.expect_download() as d:page.get_by_role('button',name='Exportar expediente JSON',exact=True).click()
    good=Path(td)/'good.json';d.value.save_as(good);data=json.loads(good.read_text());assert len(data['reviews'])==1
    # A JSON object in title previously passed validation and could break String(value).
    bad=Path(td)/'bad.json';malformed=json.loads(good.read_text());malformed['article']['title']={'toString':0};bad.write_text(json.dumps(malformed))
    n=len(dialogs);page.locator('#file').set_input_files(bad);page.wait_for_function("document.querySelector('#file').value === ''");assert len(dialogs)==n+1 and 'article.title' in dialogs[-1];assert '1 revisiones registradas' in page.locator('#view').inner_text()
    print('PASS Chromium: objeto no textual rechazado, expediente activo conservado')
    with page.expect_download() as d:page.get_by_role('button',name='Exportar informe Markdown',exact=True).click()
    report=Path(td)/'report.md';d.value.save_as(report);r=report.read_text();assert '[object Object]' not in r and '"COMPUTATIONAL":true' in r and '## Calibración y aprendizaje' in r
    page.locator('#file').set_input_files(good);page.wait_for_function("document.querySelector('#status').textContent === 'Expediente importado.'")
    with page.expect_download() as d:page.get_by_role('button',name='Exportar expediente JSON',exact=True).click()
    again=Path(td)/'again.json';d.value.save_as(again);assert json.loads(again.read_text())==data
    print('PASS Chromium: informe estructurado y roundtrip del expediente integrado')
    assert not errors,errors
    b.close()
