from pathlib import Path
import json,os
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'])
 page=b.new_context(offline=True,accept_downloads=True,viewport={'width':1280,'height':900}).new_page();page.set_default_timeout(8000);errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.set_content((root/'index.html').read_text());before=page.evaluate('guideSnapshot()');page.locator('[data-area="learn"]').click();page.locator('#collab-panel > summary').click();page.locator('#collab-graph').select_option('observational')
 def report():return page.evaluate('collab.report()')
 def edit(r):
  page.locator('#observational-records').fill(json.dumps(r));page.locator('#observational-apply').click()
 def submit(id,v):
  page.locator('#collab-answer-'+id).fill(v);page.locator('[data-collab-submit="'+id+'"]').click()
 r0=report();edit([{'id':'X','group':'A','outcome':1}]);assert report()==r0;assert 'inválidos' in page.locator('#observational-error').inner_text();print('PASS observational input: invalid input atomic',flush=True)
 rows=[{'id':'A1','group':'A','outcome':1},{'id':'A2','group':'A','outcome':1},{'id':'A3','group':'A','outcome':0},{'id':'B1','group':'B','outcome':1},{'id':'C','group':'B','outcome':1,'copyOf':'B1'}]
 edit(rows);assert report()['sources']['records']['value']==rows
 for id,v in [('V01','COMPARE_RATES'),('V02','OBSERVATIONAL'),('V03','A1,A2,A3,B1'),('V04','2,0,3,1,0,1'),('V05','2,0,3,1,0,1'),('V06','2,2,1,1'),('V07','DESCRIPTIVE_ONLY')]:submit(id,v)
 submit('V08','A_STRICT_GT,DESCRIPTIVE_ONLY');assert report()['trace'][-1]['reason']=='INCORRECT';submit('V08','STRICT_A_GT_NOT_GUARANTEED,DESCRIPTIVE_ONLY');r1=report();assert all(t['status']=='ACCEPTED' for t in r1['tasks']);print('PASS observational input: unequal denominators, duplicate and count-only error rejected',flush=True)
 edit(rows);assert report()==r1;rows=[{'id':'A1','group':'A','outcome':1},{'id':'B1','group':'B','outcome':1},{'id':'B2','group':'B','outcome':1},{'id':'B3','group':'B','outcome':0}];edit(rows);r2=report();assert r2['trace'][-1]['invalidated']==['V03','V04','V05','V06','V08'];assert 'Reutilizar: 3' in page.locator('#collab-plan').inner_text()
 for id,v in [('V03','A1,B1,B2,B3'),('V04','1,0,1,2,0,3'),('V05','1,0,1,2,0,3'),('V06','1,1,2,2'),('V08','A_STRICT_GT,DESCRIPTIVE_ONLY')]:submit(id,v)
 r3=report();assert all(t['status']=='ACCEPTED' for t in r3['tasks']);assert r3['trace'][:len(r1['trace'])]==r1['trace'];print('PASS observational input: no-op, selective revision and inverse count-only error',flush=True)
 page.locator('#guide-language').select_option('en');assert 'Use your own records' in page.locator('#collab-content').inner_text();page.locator('#collab-graph').select_option('parity');page.locator('#collab-graph').select_option('observational');assert report()==r3
 with page.expect_download() as dl:page.locator('#collab-export').click()
 assert json.loads(dl.value.path().read_text())==r3;page.set_viewport_size({'width':390,'height':844});assert page.evaluate('document.documentElement.scrollWidth<=innerWidth');assert page.evaluate('guideSnapshot()')==before;assert not errors,errors;print('PASS observational input: export, bilingual, mobile, isolated dossier',flush=True)
 if os.environ.get('RIO_OBS_INPUT_EXPORT'):Path(os.environ['RIO_OBS_INPUT_EXPORT']).write_text(json.dumps({'first':r1,'revision':r2,'final':r3},ensure_ascii=False,indent=2))
 b.close()
