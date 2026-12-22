from pathlib import Path
from tempfile import TemporaryDirectory
import json
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
with sync_playwright() as p, TemporaryDirectory() as td:
    b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'])
    page=b.new_context(offline=True,accept_downloads=True,viewport={'width':1280,'height':900}).new_page()
    errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.on('dialog',lambda d:d.accept())
    page.set_content((root/'index.html').read_text());page.get_by_label('Título',exact=True).fill('Control de aislamiento');page.locator('#guide-review').click()
    before=page.evaluate('guideSnapshot()');page.locator('[data-area="learn"]').click();page.locator('#training-panel > summary').click()
    assert page.locator('#training-content').is_visible();assert page.locator('[data-training-answer]').count()==3
    first=page.locator('[data-training-answer="1"]');first.focus();page.keyboard.press('Enter');assert 'Revisa la explicación' in page.locator('#training-focus').inner_text();assert page.locator('#training-focus').evaluate('(e)=>document.activeElement===e')
    assert page.locator('#training-content .guide-info').count()>=2
    page.locator('#guide-language').select_option('en');assert page.locator('#training-panel').get_attribute('open') is not None;assert 'Review the explanation' in page.locator('#training-focus').inner_text();page.locator('#training-next').click()
    print('PASS adaptive UI: wrong answer, keyboard focus, help, bilingual state continuity')
    while page.locator('[data-training-answer]').count():
        page.locator('[data-training-answer="0"]').click();page.locator('#training-next').click()
    assert page.locator('#training-transfer').is_visible();page.locator('#training-transfer').click();ids=[]
    while page.locator('[data-training-answer]').count():
        ids.append(page.locator('[data-training-answer]').first.get_attribute('data-training-case'));page.locator('[data-training-answer="0"]').click();assert page.locator('#training-next').count()==0
    assert len(ids)==len(set(ids))==12;assert page.locator('#training-finish').is_visible();assert page.locator('#training-export').count()==0
    page.locator('#training-finish').click();assert '12/12' in page.locator('#training-focus').inner_text();print('PASS adaptive UI: all six competencies, distinct transfer cases, delayed reference feedback')
    with page.expect_download() as d:page.locator('#training-export').click()
    f=Path(td)/'training.json';d.value.save_as(f);r=json.loads(f.read_text());assert r['phase']=='complete';assert all(v['threshold'] for v in r['practice'].values());assert sum(v['correct'] for v in r['transfer'].values())==12;assert page.evaluate('guideSnapshot()')==before
    page.locator('[data-area="investigate"]').click();assert page.get_by_label('Título',exact=True).input_value()=='Control de aislamiento';page.locator('[data-area="learn"]').click();assert '12/12' in page.locator('#training-focus').inner_text();page.locator('#training-reset').click();assert page.locator('[data-training-answer]').count()==3;assert page.evaluate('guideSnapshot()')==before
    page.set_viewport_size({'width':390,'height':844});assert page.evaluate('document.documentElement.scrollWidth<=innerWidth');assert not errors,errors
    print('PASS adaptive UI: JSON readback, dossier byte identity, navigation, reset, mobile width and no JS errors');b.close()
