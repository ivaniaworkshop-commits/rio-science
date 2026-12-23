from pathlib import Path
import json
from playwright.sync_api import sync_playwright,expect
root=Path(__file__).resolve().parents[1];html=(root/'index.html').read_text()
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);page=b.new_page(offline=True,viewport={'width':1280,'height':900});errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.set_default_timeout(7000);page.set_content(html);page.locator('[data-area="learn"]').click();page.locator('#collab-panel > summary').click();page.locator('#collab-graph').select_option('comparison')
 archive=page.evaluate('''()=>{const g=RioCollaboration.createComparison();for(const [id,a] of [['U01','12'],['U02','9'],['U03','21'],['U04','A_GT'],['U05','21,A_GT']])g.submit(id,a,g.report().tasks.find(t=>t.id===id).token);return g.report()}''');raw=json.dumps(archive)
 def q(data=raw):
  if not page.locator('#collab-restore-panel').evaluate('(x)=>x.open'):page.locator('#collab-restore-panel > summary').click()
  page.locator('#collab-restore-json').fill(data);page.locator('#collab-memory-query').click()
 def state():return page.evaluate('collab.report()')
 def submit(id,v=None):
  if v is not None:page.locator('#collab-answer-'+id).fill(v)
  page.locator('[data-collab-submit="'+id+'"]').click()
 before=state();dossier=page.evaluate('guideSnapshot()');other=page.evaluate('collabSessions.parity.report()');q();expect(page.locator('#collab-memory-results')).to_contain_text('U01 · PROPOSE_DRAFT');assert page.locator('[data-memory-use]').count()==2;assert state()==before;print('PASS memory UI: read-only query proposes two ready roots',flush=True)
 page.locator('#collab-answer-U01').fill('draft');page.locator('[data-memory-use="U01"]').click();expect(page.locator('#collab-memory-results')).to_contain_text('borrador existente');expect(page.locator('#collab-answer-U01')).to_have_value('draft');assert state()==before;print('PASS memory UI: existing draft protected',flush=True)
 page.locator('#collab-answer-U01').fill('');q();page.locator('[data-memory-use="U01"]').click();expect(page.locator('#collab-answer-U01')).to_have_value('12');assert state()==before;submit('U01');assert state()['tasks'][0]['status']=='ACCEPTED';q();expect(page.locator('#collab-memory-results')).to_contain_text('U01 · CURRENT');print('PASS memory UI: explicit draft copy and separate submission',flush=True)
 submit('U02','9');q();expect(page.locator('#collab-memory-results')).to_contain_text('U03 · PROPOSE_DRAFT');page.locator('[data-memory-use="U03"]').click();expect(page.locator('#collab-answer-U03')).to_have_value('21');submit('U03');assert state()['tasks'][2]['status']=='ACCEPTED';print('PASS memory UI: dependent reuse requires accepted compatible inputs',flush=True)
 q();saved=state();bad=json.loads(raw);bad['tasks'][0]['last']['answer']='999';page.locator('#collab-restore-json').fill(json.dumps(bad));page.locator('[data-memory-use="U04"]').click();expect(page.locator('#collab-memory-results')).to_contain_text('No se copió');assert state()==saved;assert page.locator('#collab-answer-U04').input_value()=='';q(json.dumps(other));expect(page.locator('#collab-memory-results')).to_contain_text('No se pudo revalidar');assert state()==saved;print('PASS memory UI: changed archive and incompatible mission rejected atomically',flush=True)
 page.locator('#comparison-values-A').fill('12');page.locator('[data-comparison-revise="A"]').click();submit('U01','12');q();expect(page.locator('#collab-memory-results')).to_contain_text('U03 · DIFFERENT_DEPENDENCIES');assert page.locator('[data-memory-use="U03"]').count()==0;assert page.evaluate('guideSnapshot()')==dossier;assert page.evaluate('collabSessions.parity.report()')==other;page.locator('#guide-language').select_option('en');page.set_viewport_size({'width':390,'height':844});q();assert page.locator('#collab-memory-query').inner_text()=='Query target memory';assert page.evaluate('document.documentElement.scrollWidth<=innerWidth');assert not errors,errors;print('PASS memory UI: equal sum does not collapse origins; dossier, other session, English and mobile preserved',flush=True)
 b.close()
