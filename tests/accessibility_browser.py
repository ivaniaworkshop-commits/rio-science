"""Keyboard and language-boundary checks, not a full WCAG or human screen-reader audit."""
from pathlib import Path
from tempfile import TemporaryDirectory
import json
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
with sync_playwright() as p, TemporaryDirectory() as td:
    b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'])
    ctx=b.new_context(offline=True,accept_downloads=True,viewport={'width':1280,'height':900})
    page=ctx.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.on('dialog',lambda d:d.accept())
    page.set_content((root/'index.html').read_text())
    page.keyboard.press('Tab');assert page.locator('#skip-work').evaluate('(el)=>el===document.activeElement');page.keyboard.press('Enter');assert page.locator('#view').evaluate('(el)=>el===document.activeElement')
    page.get_by_role('button',name='Auditar',exact=True).focus();page.keyboard.press('Enter');assert page.locator('button[data-area="audit"]').evaluate('(el)=>el===document.activeElement')
    page.get_by_role('button',name='Catálogo',exact=True).focus();page.keyboard.press('Enter');assert page.locator('[data-tab="Catálogo"]').evaluate('(el)=>el===document.activeElement');assert page.locator('[data-tab="Catálogo"]').get_attribute('aria-pressed')=='true'
    help_button=page.get_by_role('button',name='Ayuda: C055 · Muestra',exact=True);help_button.focus();page.keyboard.press('Enter');assert page.locator('#guide-dialog').is_visible();assert help_button.get_attribute('aria-haspopup')=='dialog';page.keyboard.press('Escape');assert not page.locator('#guide-dialog').is_visible();page.wait_for_function('document.activeElement.getAttribute("aria-label")==="Ayuda: C055 · Muestra"')
    print('PASS accessibility: skip link, stable keyboard focus for area and module, pressed state, modal and focus return')
    page.locator('#file').set_input_files(root/'tests/fixtures/iris.json');page.wait_for_function("document.querySelector('#status').textContent === 'Expediente importado.'")
    page.locator('#guide-language').focus();page.locator('#guide-language').select_option('en');assert page.locator('#guide-language').evaluate('(el)=>el===document.activeElement');assert page.locator('html').get_attribute('lang')=='en';assert page.locator('.scientific-form').get_attribute('lang')=='es';assert page.locator('#save').inner_text()=='Export JSON dossier';assert page.locator('h1').inner_text()=='Learn, investigate and audit'
    page.get_by_role('button',name='Learn',exact=True).click();assert page.get_by_role('heading',name='Learn RÍO Science').is_visible();assert page.get_by_role('button',name='Help: Next exercise',exact=True).get_attribute('aria-haspopup')=='dialog'
    for i in range(10):
        assert page.locator('#guide-quiz-panel h3').inner_text().startswith(f'Exercise {i+1}/10')
        page.locator('[data-quiz="wrong"]').click();assert page.locator('#guide-quiz-feedback').inner_text().startswith('Review the explanation.')
        page.locator('[data-quiz="right"]').click();assert page.locator('#guide-quiz-feedback').inner_text().startswith('Correct.')
        if i<9:page.locator('#guide-quiz-next').click()
    assert '10/10 practiced' in page.locator('#guide-quiz-progress').inner_text()
    page.locator('#guide-search').fill('hypothesis');page.get_by_text('Hypothesis',exact=True).first.click();assert page.get_by_text('A provisional testable answer; not a fact.',exact=True).is_visible()
    page.locator('#guide-search').fill('C055');assert page.locator('#guide-glossary summary[lang=es]').count()==1
    print('PASS localization: 10 exercises and feedback in English, English glossary search, Spanish canonical criteria language boundary')
    page.get_by_role('button',name='Investigate',exact=True).click();page.locator('#guide-language').select_option('es');assert page.locator('html').get_attribute('lang')=='es';assert page.locator('#save').text_content()=='Exportar expediente JSON',page.locator('#save').text_content()
    page.locator('#guide-files summary').click()
    with page.expect_download() as dl:page.locator('#save').click()
    path=Path(td)/'roundtrip.json';dl.value.save_as(path);assert json.loads(path.read_text())==json.loads((root/'tests/fixtures/iris.json').read_text())
    assert not errors,errors
    print('PASS localization: language roundtrip preserves original scientific dossier, zero observed JS errors')
    b.close()
