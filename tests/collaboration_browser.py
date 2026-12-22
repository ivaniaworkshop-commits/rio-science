from pathlib import Path
from tempfile import TemporaryDirectory
import json,os
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
with sync_playwright() as p, TemporaryDirectory() as td:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'])
 page=b.new_context(offline=True,accept_downloads=True,viewport={'width':1280,'height':900}).new_page();page.set_default_timeout(7000);errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.set_content((root/'index.html').read_text());page.get_by_label('Título',exact=True).fill('Control de aislamiento');before=page.evaluate('guideSnapshot()');training=page.evaluate('trainingSession.report()');missions=page.evaluate('missionSession.report()');page.locator('[data-area="learn"]').click();page.locator('#collab-panel > summary').click()
 def submit(id,answer):
  page.locator('#collab-answer-'+id).fill(answer);page.locator('[data-collab-submit="'+id+'"]').click()
 assert page.locator('[data-collab-submit="T02"]').is_disabled();submit('T01','A,B,C');assert 'INCORRECT' in page.locator('#collab-content').inner_text();submit('T01','C,A');assert not page.locator('[data-collab-submit="T02"]').is_disabled();assert page.locator('[data-collab-submit="T04"]').is_disabled();print('PASS collaboration UI: rejection, source order, dependencies')
 page.locator('#collab-answer-T03').fill('C');page.locator('#guide-language').select_option('en');assert page.locator('#collab-panel').get_attribute('open') is not None;assert page.locator('#collab-answer-T03').input_value()=='C';submit('T02','1,2');assert page.locator('#collab-answer-T03').input_value()=='C';submit('T03','C');submit('T04','REFUTED');submit('T05','REFUTED_IN_CORPUS');assert '5/5' in page.locator('#collab-content').inner_text();print('PASS collaboration UI: complete first workflow, bilingual draft preservation')
 page.locator('#collab-revise').click();assert '0/5' in page.locator('#collab-content').inner_text();assert 'Not current' in page.locator('#collab-content').inner_text();assert page.locator('#collab-answer-T01').input_value()=='';assert page.locator('[data-collab-submit="T02"]').is_disabled();submit('T01','A,C');submit('T02','2,2');submit('T03','NONE');submit('T04','SUPPORTED_FINITE');submit('T05','SUPPORTED_IN_CORPUS');assert '5/5' in page.locator('#collab-content').inner_text();print('PASS collaboration UI: revision, invalidation, reconciliation')
 with page.expect_download() as d:page.locator('#collab-export').click()
 f=Path(td)/'trace.json';d.value.save_as(f);r=json.loads(f.read_text());assert len(r['trace'])==12;assert all(x['status']=='ACCEPTED' for x in r['tasks']);assert r['sourceRevision']==2;assert page.evaluate('guideSnapshot()')==before;assert page.evaluate('trainingSession.report()')==training;assert page.evaluate('missionSession.report()')==missions
 if os.environ.get('RIO_COLLAB_EXPORT'):Path(os.environ['RIO_COLLAB_EXPORT']).write_bytes(f.read_bytes())
 page.set_viewport_size({'width':390,'height':844});assert page.evaluate('document.documentElement.scrollWidth<=innerWidth');assert not errors,errors;print('PASS collaboration UI: export readback, isolation, mobile width and no JS errors');b.close()
