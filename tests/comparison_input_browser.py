from pathlib import Path
import json,os
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'])
 page=b.new_context(offline=True,accept_downloads=True,viewport={'width':1280,'height':900}).new_page();page.set_default_timeout(8000);errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.set_content((root/'index.html').read_text());before=page.evaluate('guideSnapshot()');page.locator('[data-area="learn"]').click();page.locator('#collab-panel > summary').click();page.locator('#collab-graph').select_option('comparison')
 def report():return page.evaluate('collab.report()')
 def edit(id,v):
  page.locator('#comparison-values-'+id).fill(v);page.locator('[data-comparison-revise="'+id+'"]').click()
 def submit(id,v):
  page.locator('#collab-answer-'+id).fill(v);page.locator('[data-collab-submit="'+id+'"]').click()
 r=report();edit('A','1e4,2');assert report()==r;assert 'inválidos' in page.locator('#comparison-error').inner_text();print('PASS comparison input UI: invalid edit has no effects',flush=True)
 edit('A','-5,0,2');edit('B','1,3');assert report()['sources']['A']['value']==[-5,0,2] and report()['sources']['B']['value']==[1,3]
 for id,v in [('U01','-3'),('U02','4'),('U03','1'),('U04','B_GT'),('U05','1,B_GT')]:submit(id,v)
 r1=report();assert all(x['status']=='ACCEPTED' for x in r1['tasks']);print('PASS comparison input UI: custom signed arrays complete original five contracts',flush=True)
 edit('B','1,3');assert report()==r1;edit('B','-10');r2=report();assert r2['trace'][-1]['invalidated']==['U02','U03','U04','U05'];assert r2['tasks'][0]==r1['tasks'][0];assert 'Reutilizar: 1' in page.locator('#collab-plan').inner_text()
 for id,v in [('U02','-10'),('U03','-13'),('U04','A_GT'),('U05','-13,A_GT')]:submit(id,v)
 r3=report();assert r3['trace'][:len(r1['trace'])]==r1['trace'];assert r3['tasks'][-1]['last']['answer']=='-13,A_GT';print('PASS comparison input UI: no-op, selective revalidation and preserved history',flush=True)
 page.locator('#guide-language').select_option('en');assert 'Compare your own data' in page.locator('#collab-content').inner_text();page.locator('#collab-graph').select_option('parity');page.locator('#collab-graph').select_option('comparison');assert report()==r3
 with page.expect_download() as dl:page.locator('#collab-export').click()
 assert json.loads(dl.value.path().read_text())==r3
 page.set_viewport_size({'width':390,'height':844});assert page.evaluate('document.documentElement.scrollWidth<=innerWidth');assert page.evaluate('guideSnapshot()')==before;assert not errors,errors;print('PASS comparison input UI: export, language, isolated state and mobile width',flush=True)
 if os.environ.get('RIO_COMPARISON_EXPORT'):Path(os.environ['RIO_COMPARISON_EXPORT']).write_text(json.dumps({'initial':r1,'afterRevision':r2,'final':r3},ensure_ascii=False,indent=2))
 b.close()
