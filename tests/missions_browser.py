from pathlib import Path
from tempfile import TemporaryDirectory
import json, os
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
answers=[{'roots':'R2,R1','pairs':'B-C,A-C'},{'example':'7','square':'49'},{'aSuccess':'39','aTotal':'110','bSuccess':'82','bTotal':'110','causal':'UNKNOWN'},{'agree':'6','total':'8','kappa':'1/2'},{'low':'45','high':'85'},{'resolved':'GAP-1','pending':'GAP-2'}]
with sync_playwright() as p, TemporaryDirectory() as td:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'])
 page=b.new_context(offline=True,accept_downloads=True,viewport={'width':1280,'height':900}).new_page();page.set_default_timeout(7000);errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.on('dialog',lambda d:d.accept())
 page.set_content((root/'index.html').read_text());page.get_by_label('Título',exact=True).fill('Control de aislamiento');before=page.evaluate('guideSnapshot()');training_before=page.evaluate('trainingSession.report()');page.locator('[data-area="learn"]').click();page.locator('#mission-panel > summary').click()
 page.locator('[data-mission-field="roots"]').fill('R1');page.locator('[data-mission-field="pairs"]').fill('A-B');page.locator('#mission-submit').click();assert 'Revisión necesaria' in page.locator('#mission-last').inner_text();assert page.locator('#mission-focus').evaluate('(e)=>document.activeElement===e')
 page.locator('#guide-language').select_option('en');assert page.locator('#mission-panel').get_attribute('open') is not None;assert page.locator('[data-mission-field="roots"]').input_value()=='R1';assert 'Revision required' in page.locator('#mission-last').inner_text();print('PASS missions UI: incorrect submission, focus, bilingual continuity')
 for i,a in enumerate(answers):
  page.locator('#mission-select').select_option(str(i))
  for k,v in a.items():page.locator('[data-mission-field="'+k+'"]').fill(v)
  page.locator('#mission-submit').click();assert 'Deliverable correct' in page.locator('#mission-last').inner_text()
 assert '6/6' in page.locator('#mission-content').inner_text();print('PASS missions UI: six produced deliverables, no multiple choice')
 page.locator('[data-mission-field="pending"]').fill('GAP-1');assert 'not checked yet' in page.locator('#mission-draft-status').inner_text();assert 'Submitted: GAP-2' in page.locator('#mission-last').inner_text();page.locator('[data-mission-field="pending"]').fill('GAP-2');assert page.locator('#mission-draft-status').inner_text()=='';print('PASS missions UI: draft changes distinguished from last evaluated submission')
 with page.expect_download() as d:page.locator('#mission-export').click()
 f=Path(td)/'missions.json';d.value.save_as(f);r=json.loads(f.read_text());assert len(r['trace'])==7;assert r['trace'][0]['passed']==False;assert all(x['lastPassed'] for x in r['status'].values());assert page.evaluate('guideSnapshot()')==before;assert page.evaluate('trainingSession.report()')==training_before
 if os.environ.get('RIO_MISSION_EXPORT'): Path(os.environ['RIO_MISSION_EXPORT']).write_bytes(f.read_bytes())
 page.locator('#mission-reset').click();assert page.evaluate('missionSession.report().trace.length')==0;assert page.evaluate('guideSnapshot()')==before;page.set_viewport_size({'width':390,'height':844});assert page.evaluate('document.documentElement.scrollWidth<=innerWidth');assert not errors,errors;print('PASS missions UI: JSON readback, isolation, reset, mobile width and no JS errors');b.close()
