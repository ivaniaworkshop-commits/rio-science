from pathlib import Path
from tempfile import TemporaryDirectory
import json,os
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
with sync_playwright() as p, TemporaryDirectory() as td:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'])
 page=b.new_context(offline=True,accept_downloads=True,viewport={'width':1280,'height':900}).new_page();page.set_default_timeout(7000);errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.set_content((root/'index.html').read_text());before=page.evaluate('guideSnapshot()');page.locator('[data-area="learn"]').click();page.locator('#collab-panel > summary').click()
 def submit(id,answer):
  page.locator('#collab-answer-'+id).fill(answer);page.locator('[data-collab-submit="'+id+'"]').click()
 submit('T01','A,C');parity=page.evaluate('collab.report()');page.locator('#collab-graph').select_option('comparison');assert page.locator('[data-collab-submit="U03"]').is_disabled();submit('U01','12');submit('U02','9');submit('U03','21');submit('U04','A_GT');submit('U05','21,A_GT');assert '5/5' in page.locator('#collab-content').inner_text();print('PASS graph UI: alternative graph, independent branches, complete contract chain')
 a=page.evaluate('collab.report().tasks[0]');page.locator('#collab-revise').click();assert '1/5' in page.locator('#collab-content').inner_text();assert page.evaluate('collab.report().tasks[0]')==a;assert page.evaluate('collab.report().trace.at(-1).invalidated')==['U02','U03','U04','U05'];assert page.locator('[data-collab-submit="U03"]').is_disabled();submit('U02','12');submit('U03','24');submit('U04','EQUAL');submit('U05','24,EQUAL');assert '5/5' in page.locator('#collab-content').inner_text();print('PASS graph UI: selective invalidation, retained acceptance, corrected conclusion')
 page.locator('#collab-graph').select_option('parity');assert page.evaluate('collab.report()')==parity;page.locator('#collab-answer-T02').fill('1,2');page.locator('#collab-graph').select_option('comparison');page.locator('#guide-language').select_option('en');assert page.locator('#collab-graph').input_value()=='comparison';assert '5/5' in page.locator('#collab-content').inner_text();page.locator('#collab-graph').select_option('parity');assert page.locator('#collab-answer-T02').input_value()=='1,2';page.locator('#collab-graph').select_option('comparison');print('PASS graph UI: isolated missions, bilingual navigation, draft preservation')
 with page.expect_download() as d:page.locator('#collab-export').click()
 f=Path(td)/'trace.json';d.value.save_as(f);r=json.loads(f.read_text());assert r==page.evaluate('collab.report()');assert r['graphId']=='comparison';assert page.evaluate('guideSnapshot()')==before
 if os.environ.get('RIO_GRAPH_EXPORT'):Path(os.environ['RIO_GRAPH_EXPORT']).write_bytes(f.read_bytes())
 page.set_viewport_size({'width':390,'height':844});assert page.evaluate('document.documentElement.scrollWidth<=innerWidth');assert not errors,errors;print('PASS graph UI: export readback, dossier isolation, mobile and no JS errors');b.close()
