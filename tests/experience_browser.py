from pathlib import Path
from playwright.sync_api import sync_playwright, expect
import json
root=Path(__file__).resolve().parents[1];html=(root/'index.html').read_text()
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);errors=[]
 def new():
  page=b.new_page(offline=True,viewport={'width':1280,'height':900},accept_downloads=True);page.on('pageerror',lambda e:errors.append(str(e)));page.set_default_timeout(6000);page.set_content(html);page.locator('[data-area="learn"]').click();page.locator('#collab-panel > summary').click();page.locator('#collab-graph').select_option('comparison');page.locator('#experience-index > summary').click();return page
 def btn(id):page.locator('#'+id).click()
 def state():return page.evaluate('collab.report()')
 def archive(wrong=False):return page.evaluate('''wrong=>{const g=RioCollaboration.createComparison();if(wrong)g.submit('U01','999',g.report().tasks[0].token);for(const [id,a] of [['U01','12'],['U02','9'],['U03','21'],['U04','A_GT'],['U05','21,A_GT']])g.submit(id,a,g.report().tasks.find(t=>t.id===id).token);return g.report()}''',wrong)
 def add(raw):page.locator('#experience-json').fill(json.dumps(raw));btn('experience-add-trace')
 page=new();before=state();dossier=page.evaluate('guideSnapshot()');other=page.evaluate('collabSessions.parity.report()');raw=archive();add(raw);add(raw);expect(page.locator('#experience-message')).to_contain_text('Ya archivada');expect(page.locator('#experience-catalog')).to_contain_text('1/12');add(archive(True));expect(page.locator('#experience-catalog')).to_contain_text('2/12');assert state()==before;print('PASS experience UI: dedup, distinct history, no session mutation',flush=True)
 btn('experience-query');assert page.locator('[data-experience-use="U01"]').count()==2;page.locator('#collab-answer-U01').fill('existing');page.locator('[data-experience-use="U01"]').first.click();expect(page.locator('#experience-message')).to_contain_text('rechazada');expect(page.locator('#collab-answer-U01')).to_have_value('existing');assert state()==before;page.locator('#collab-answer-U01').fill('');page.locator('[data-experience-use="U01"]').first.click();expect(page.locator('#collab-answer-U01')).to_have_value('12');assert state()==before;print('PASS experience UI: two origins, draft protection, no implicit acceptance',flush=True)
 with page.expect_download() as d:btn('experience-export')
 saved=Path(d.value.path()).read_text();assert len(json.loads(saved)['entries'])==2;assert saved==page.evaluate('experienceIndex.export()');print('PASS experience UI: exact exported index readback',flush=True)
 page.close();page=new();expect(page.locator('#experience-catalog')).to_contain_text('0/12');page.locator('#experience-json').fill(saved);btn('experience-import');expect(page.locator('#experience-catalog')).to_contain_text('2/12');assert page.evaluate('experienceIndex.export()')==saved;assert state()==before;btn('experience-query');assert page.locator('[data-experience-use="U01"]').count()==2;print('PASS experience UI: fresh-page recovery and query',flush=True)
 bad=json.loads(saved);bad['entries'][0]['trace']['tasks'][0]['last']['answer']='999';page.locator('#experience-json').fill(json.dumps(bad));btn('experience-import');expect(page.locator('#experience-message')).to_contain_text('rechazada');assert page.evaluate('experienceIndex.export()')==saved;assert state()==before;assert page.evaluate('guideSnapshot()')==dossier;assert page.evaluate('collabSessions.parity.report()')==other;print('PASS experience UI: tampered replacement rejected, dossier and other session untouched',flush=True)
 page.locator('#guide-language').select_option('en');page.set_viewport_size({'width':390,'height':844});if_closed=not page.locator('#experience-index').evaluate('e=>e.open');
 if if_closed:page.locator('#experience-index > summary').click()
 expect(page.locator('#experience-query')).to_have_text('Search for target');btn('experience-query');assert page.locator('[data-experience-use="U01"]').count()==2;assert page.evaluate('document.documentElement.scrollWidth<=innerWidth');assert not errors,errors;print('PASS experience UI: English, mobile and no JS errors',flush=True)
 b.close()
