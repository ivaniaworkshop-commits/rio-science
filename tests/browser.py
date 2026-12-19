from pathlib import Path
from tempfile import TemporaryDirectory
import json
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
with sync_playwright() as p, TemporaryDirectory() as tmp:
    b=p.chromium.launch(executable_path=('/usr/bin/chromium' if Path('/usr/bin/chromium').exists() else None),headless=True,args=['--no-sandbox'])
    ctx=b.new_context(accept_downloads=True, offline=True, viewport={'width':1280,'height':900})
    page=ctx.new_page(); errors=[]; page.on('pageerror',lambda e:errors.append(str(e)))
    page.set_content((root/'index.html').read_text());page.get_by_role('button',name='Auditar',exact=True).click();page.get_by_label('Título',exact=True).fill('Prueba funcional')
    page.get_by_role('button',name='Catálogo',exact=True).click();assert page.locator('#count').inner_text()=='150 criterios';page.locator('#filter').fill('C055');assert page.locator('#count').inner_text()=='1 criterios';page.locator('#component-list summary').first.click();page.get_by_label('Presencia',exact=True).select_option('PRESENT');page.get_by_label('Contenido sustantivo',exact=True).fill('Muestra definida');page.get_by_label('Justificación de evaluación',exact=True).fill('Criterio documental');page.get_by_label('D · Desarrollo documental',exact=True).select_option('2')
    page.get_by_role('button',name='Evidencias',exact=True).click();page.get_by_role('button',name='+ Evidencia',exact=True).click();page.get_by_label('Fuente / referencia',exact=True).fill('Fuente de ejemplo');page.get_by_label('DOI / URL / página / localizador',exact=True).fill('p. 4');page.get_by_label('Acceso',exact=True).select_option('DIRECT');page.get_by_label('Verificación registrada',exact=True).select_option('PASS');page.get_by_label('Qué se verificó, evaluador, fecha y limitaciones',exact=True).fill('Prueba sintética')
    page.get_by_role('button',name='Afirmaciones',exact=True).click();page.get_by_role('button',name='+ Afirmación',exact=True).click();page.get_by_label('Proposición exacta',exact=True).fill('Una afirmación de prueba');page.get_by_label('Sustento',exact=True).select_option('SUPPORTED');page.get_by_label('Evidencias favorables (IDs)',exact=True).fill('EV-001');page.get_by_label('Puntuación E propuesta',exact=True).select_option('3');page.get_by_label('Contradicción material',exact=True).select_option('CLEAR');page.get_by_label('Dependencias críticas comprobadas',exact=True).select_option('PASS');page.get_by_label('Justificación probatoria, limitaciones y reconciliación',exact=True).fill('Prueba sintética');assert page.locator('[data-decision="0:G02"]').inner_text()=='PASS'
    with page.expect_download() as dl:page.get_by_role('button',name='Exportar expediente JSON',exact=True).click()
    path=Path(tmp)/'data.json';dl.value.save_as(path);data=json.loads(path.read_text());assert data['article']['title']=='Prueba funcional';assert data['claims'][0]['e']==3;assert data['components']['C055']['d']==2
    page.on('dialog',lambda dialog:dialog.accept());page.get_by_role('button',name='Nuevo expediente',exact=True).click();page.locator('#file').set_input_files(path);page.wait_for_function("document.querySelector('#status').textContent === 'Expediente importado.'");assert page.get_by_label('Título',exact=True).input_value()=='Prueba funcional'
    with page.expect_download() as dl:page.get_by_role('button',name='Exportar informe Markdown',exact=True).click()
    path=Path(tmp)/'report.md';dl.value.save_as(path);assert 'Una afirmación de prueba' in path.read_text();assert 'C150' in path.read_text();assert not errors,errors
    page.set_viewport_size({'width':390,'height':844});assert page.evaluate('document.documentElement.scrollWidth <= window.innerWidth');b.close()
print('PASS Chromium offline: formulario, filtro, cálculo, puertas, exportación, importación, informe, ancho móvil y ausencia de errores JS')
