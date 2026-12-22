from pathlib import Path
import json, os
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'])
 page=b.new_context(offline=True,viewport={'width':1280,'height':900}).new_page();page.set_default_timeout(8000);errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.set_content((root/'index.html').read_text());before=page.evaluate('guideSnapshot()');page.locator('[data-area="learn"]').click();page.locator('#collab-panel > summary').click();page.locator('#collab-graph').select_option('comparison');page.locator('#collab-target').select_option('U01');assert 'Fuera de alcance: 4' in page.locator('#collab-plan').inner_text();page.locator('#collab-go-next').click();assert page.evaluate('document.activeElement.id')=='collab-answer-U01';print('PASS planner UI: scoped objective, recommendation and keyboard focus',flush=True)
 def submit(id,answer):
  page.locator('#collab-answer-'+id).fill(answer);page.locator('[data-collab-submit="'+id+'"]').click()
 submit('U01','12');assert 'Objetivo vigente' in page.locator('#collab-plan').inner_text();page.locator('#collab-target').select_option('U05');assert 'Reutilizar: 1' in page.locator('#collab-plan').inner_text();assert page.locator('#collab-go-next').get_attribute('data-plan-next')=='U02';print('PASS planner UI: reuse and replan after explicit acceptance',flush=True)
 for id,a in [('U02','9'),('U03','21'),('U04','A_GT'),('U05','21,A_GT')]:submit(id,a)
 assert 'Objetivo vigente' in page.locator('#collab-plan').inner_text();page.locator('#collab-revise').click();assert 'Reutilizar: 1' in page.locator('#collab-plan').inner_text();assert page.locator('#collab-go-next').get_attribute('data-plan-next')=='U02';page.locator('#collab-target').select_option('U01');assert 'Objetivo vigente' in page.locator('#collab-plan').inner_text();page.locator('#collab-target').select_option('U05');print('PASS planner UI: selective revision and preserved independent target',flush=True)
 page.locator('#guide-language').select_option('en');assert page.locator('#collab-target').input_value()=='U05';assert 'Reuse: 1' in page.locator('#collab-plan').inner_text();page.locator('#collab-graph').select_option('parity');assert page.locator('#collab-target').input_value()=='T05';page.locator('#collab-graph').select_option('comparison');assert page.locator('#collab-target').input_value()=='U05';assert page.evaluate('guideSnapshot()')==before;assert not errors,errors;page.set_viewport_size({'width':390,'height':844});assert page.evaluate('document.documentElement.scrollWidth<=innerWidth');print('PASS planner UI: language, independent sessions, scientific state unchanged and mobile',flush=True)
 if os.environ.get('RIO_PLAN_EXPORT'):Path(os.environ['RIO_PLAN_EXPORT']).write_text(json.dumps(page.evaluate('({report:collab.report(),plan:collab.plan(["U05"])})'),ensure_ascii=False,indent=2))
 b.close()
