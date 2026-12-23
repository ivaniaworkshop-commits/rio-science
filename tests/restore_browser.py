from pathlib import Path
import json
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]; html=(root/'index.html').read_text()
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);ctx=b.new_context(offline=True,accept_downloads=True,viewport={'width':1280,'height':900}); errors=[]
 def open_page():
  pg=ctx.new_page();pg.on('pageerror',lambda e:errors.append(str(e)));pg.set_default_timeout(8000);pg.set_content(html);pg.locator('[data-area="learn"]').click();pg.locator('#collab-panel > summary').click();pg.locator('#collab-graph').select_option('comparison');return pg
 def submit(pg,id,v):pg.locator('#collab-answer-'+id).fill(v);pg.locator('[data-collab-submit="'+id+'"]').click()
 def restore(pg,raw):
  if not pg.locator('#collab-restore-panel').evaluate('(x)=>x.open'):pg.locator('#collab-restore-panel > summary').click()
  pg.locator('#collab-restore-json').fill(raw);pg.locator('#collab-restore').click()
 pg=open_page();submit(pg,'U01','12');submit(pg,'U02','9');submit(pg,'U03','21');submit(pg,'U04','A_GT');submit(pg,'U05','21,A_GT');pg.locator('#collab-revise').click();saved=pg.evaluate('collab.report()')
 with pg.expect_download() as dl:pg.locator('#collab-export').click()
 raw=dl.value.path().read_text();assert json.loads(raw)==saved;pg.close()
 pg=open_page();before=pg.evaluate('guideSnapshot()');other=pg.evaluate('collabSessions.parity.report()');restore(pg,raw);assert pg.evaluate('collab.report()')==saved;assert 'recuperada y revalidada' in pg.locator('#collab-status').inner_text();assert 'Reutilizar: 1' in pg.locator('#collab-plan').inner_text();print('PASS restore UI: exported partial session resumes in fresh page',flush=True)
 bad=json.loads(raw);bad['tasks'][0]['last']['answer']='999';restore(pg,json.dumps(bad));assert 'no cambió' in pg.locator('#collab-restore-message').inner_text();assert pg.evaluate('collab.report()')==saved;print('PASS restore UI: tampered checkpoint leaves active state untouched',flush=True)
 restore(pg,json.dumps(other));assert pg.evaluate('collab.report()')==saved;assert pg.evaluate('collabSessions.parity.report()')==other;print('PASS restore UI: other mission rejected without side effects',flush=True)
 for id,v in [('U02','12'),('U03','24'),('U04','EQUAL'),('U05','24,EQUAL')]:submit(pg,id,v)
 final=pg.evaluate('collab.report()');assert all(t['status']=='ACCEPTED' for t in final['tasks']);assert final['trace'][:len(saved['trace'])]==saved['trace'];assert pg.evaluate('guideSnapshot()')==before;assert pg.evaluate('collabSessions.parity.report()')==other;print('PASS restore UI: continue only stale tasks, preserve dossier and other mission',flush=True)
 pg.locator('#guide-language').select_option('en');pg.set_viewport_size({'width':390,'height':844});assert pg.evaluate('document.documentElement.scrollWidth<=innerWidth');assert 'Restore exported session' in pg.locator('#collab-restore-panel > summary').inner_text();assert not errors,errors;print('PASS restore UI: bilingual and mobile layout, no JavaScript errors',flush=True)
 b.close()
