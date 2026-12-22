from pathlib import Path
import json, os
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'])
 page=b.new_context(offline=True,accept_downloads=True,viewport={'width':1280,'height':900}).new_page();page.set_default_timeout(8000);errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.set_content((root/'index.html').read_text());before=page.evaluate('guideSnapshot()');page.locator('[data-area="learn"]').click();page.locator('#collab-panel > summary').click();page.locator('#collab-staffing > summary').click();page.locator('#collab-staffing').get_by_text('T01',exact=True).wait_for();assert 'Archivista' in page.locator('#collab-staffing').inner_text();assert 'Contratos con evidencia sintética: 18' in page.locator('#collab-staffing').inner_text();print('PASS guild UI: evidence-scoped role proposal and catalog',flush=True)
 page.locator('#collab-graph').select_option('comparison');page.locator('#collab-target').select_option('U01');panel=page.locator('#collab-staffing');assert 'Matemático' in panel.inner_text();assert 'U02' not in panel.inner_text();page.locator('#collab-answer-U01').fill('12');page.locator('[data-collab-submit="U01"]').click();assert 'REUSE_RESULT' in panel.inner_text();assert 'Propuestas de roles listos: 0' in panel.inner_text();page.locator('#collab-target').select_option('U05');assert 'PROPOSE_ROLE' in panel.inner_text() and 'WAIT_DEPENDENCIES' in panel.inner_text();print('PASS guild UI: partial target, reuse, and blocked descendants',flush=True)
 with page.expect_download() as dl:page.locator('#collab-staff-export').click()
 data=json.loads(dl.value.path().read_text());assert data['plan']['reuse']==['U01'];assert data['staffing']['proposedRoles']==['mathematician'];assert len(data['staffing']['tasks'])==5;assert data['staffing']['tasks'][0]['decision']=='REUSE_RESULT';print('PASS guild UI: JSON export readback',flush=True)
 page.locator('#guide-language').select_option('en');assert 'Mathematician' in panel.inner_text();assert 'Ready role proposals: 1' in panel.inner_text();page.set_viewport_size({'width':390,'height':844});assert page.evaluate('document.documentElement.scrollWidth<=innerWidth');assert page.evaluate('guideSnapshot()')==before;assert not errors,errors;print('PASS guild UI: bilingual continuity, mobile width, scientific state unchanged',flush=True)
 if os.environ.get('RIO_GUILD_EXPORT'):Path(os.environ['RIO_GUILD_EXPORT']).write_text(json.dumps(data,ensure_ascii=False,indent=2))
 b.close()
