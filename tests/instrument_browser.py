from pathlib import Path
import json, os
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'])
 page=b.new_context(offline=True,accept_downloads=True,viewport={'width':1280,'height':900}).new_page();page.set_default_timeout(8000);errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.set_content((root/'index.html').read_text());before=page.evaluate('guideSnapshot()');page.locator('[data-area="learn"]').click();page.locator('#collab-panel > summary').click();page.locator('#collab-graph').select_option('instrument');page.locator('#collab-staffing > summary').click();panel=page.locator('#collab-staffing');assert 'Contratos con evidencia sintética: 26' in panel.inner_text();assert 'Relacionador' in panel.inner_text() and 'Pedagogo' in panel.inner_text();assert page.locator('[data-collab-submit="W08"]').is_disabled();print('PASS instrument UI: scoped role mapping and blocked synthesis',flush=True)
 def submit(id,v):
  page.locator('#collab-answer-'+id).fill(v);page.locator('[data-collab-submit="'+id+'"]').click()
 first={'W01':'2:0,4:1,6:2,8:3','W02':'1,0,1,0,1,0','W03':'3,1,2,0','W04':'19,13,BINARY','W05':'10,INDEX','W06':'3,3,0','W07':'0,1,0','W08':'INDEX,1,FINITE_ONLY'}
 submit('W01',first['W01']);submit('W02','1,0,1,0,1,1');assert 'INCORRECT' in page.locator('#collab-content [role="status"]').inner_text()
 for id,v in list(first.items())[1:]:submit(id,v)
 r1=page.evaluate('collab.report()');assert 'Objetivo vigente' in page.locator('#collab-plan').inner_text();print('PASS instrument UI: first revision completed after wrong output rejected',flush=True)
 page.locator('#collab-revise').click();r2=page.evaluate('collab.report()');assert len(r2['trace'][-1]['invalidated'])==7;assert 'Reutilizar: 1' in page.locator('#collab-plan').inner_text();assert r2['tasks'][0]['last']==r1['tasks'][0]['last'];print('PASS instrument UI: query revision preserves key mapping',flush=True)
 second={'W02':'1,0,1,0,1,1','W03':'4,0,2,0','W04':'18,12,BINARY','W05':'10,INDEX','W06':'3,3,0','W07':'0,1,1','W08':'INDEX,0,FINITE_ONLY'}
 for id,v in second.items():submit(id,v)
 assert 'Objetivo vigente' in page.locator('#collab-plan').inner_text();
 with page.expect_download() as dl:page.locator('#collab-export').click()
 r3=json.loads(dl.value.path().read_text());assert r3['trace'][:len(r1['trace'])]==r1['trace'];assert all(t['status']=='ACCEPTED' for t in r3['tasks']);assert r3['tasks'][-1]['last']['answer']=='INDEX,0,FINITE_ONLY'
 with page.expect_download() as dl:page.locator('#collab-staff-export').click()
 staff=json.loads(dl.value.path().read_text());assert len(staff['plan']['reuse'])==8 and staff['staffing']['proposedRoles']==[];print('PASS instrument UI: revised contract, trace and staffing export readback',flush=True)
 page.locator('#guide-language').select_option('en');assert 'Target current' in page.locator('#collab-plan').inner_text();page.locator('#collab-graph').select_option('observational');page.locator('#collab-graph').select_option('instrument');assert page.evaluate('collab.report()')==r3;page.set_viewport_size({'width':390,'height':844});assert page.evaluate('document.documentElement.scrollWidth<=innerWidth');assert page.evaluate('guideSnapshot()')==before;assert not errors,errors;print('PASS instrument UI: language, isolated sessions, mobile width and scientific state',flush=True)
 if os.environ.get('RIO_INSTRUMENT_EXPORT'):Path(os.environ['RIO_INSTRUMENT_EXPORT']).write_text(json.dumps({'revision1':r1,'afterCorrection':r2,'final':r3,'staffing':staff},ensure_ascii=False,indent=2))
 b.close()
