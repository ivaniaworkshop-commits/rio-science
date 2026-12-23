from pathlib import Path
from playwright.sync_api import sync_playwright,expect
import json
root=Path(__file__).resolve().parents[1];html=(root/'index.html').read_text()
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);errors=[]
 def new():
  page=b.new_page(offline=True,viewport={'width':1280,'height':900},accept_downloads=True);page.on('pageerror',lambda e:errors.append(str(e)));page.set_default_timeout(7000);page.set_content(html);page.locator('[data-area="learn"]').click();page.locator('#collab-panel > summary').click();page.locator('#collab-graph').select_option('comparison');return page
 def open_panel():
  if not page.locator('#ancestry-panel').evaluate('e=>e.open'):page.locator('#ancestry-panel > summary').click()
 def click(id):page.locator('#'+id).click()
 def state():return page.evaluate('collab.report()')
 def save():
  open_panel()
  with page.expect_download() as d:click('ancestry-export')
  return Path(d.value.path()).read_text()
 def use(text):
  open_panel();page.locator('#ancestry-json').fill(text);click('ancestry-query');page.locator('[data-ancestry-use="U01"]').click();expect(page.locator('#collab-answer-U01')).to_have_value('12')
 page=new();dossier=page.evaluate('guideSnapshot()');other=page.evaluate('collabSessions.parity.report()');base=state();leaf=page.evaluate('''()=>{const g=RioCollaboration.createComparison();g.submit('U01','12',g.report().tasks[0].token);return RioCollaboration.ancestryBundle(JSON.stringify(g.report()),[])}''');use(leaf);assert state()==base;page.locator('[data-collab-submit="U01"]').click();expect(page.locator('#collab-status')).to_contain_text('COPIED');first=save();assert len(json.loads(first)['nodes'])==2;print('PASS copy explicit, first generation archived',flush=True)
 page.close();page=new();base=state();use(first);assert state()==base;page.locator('[data-collab-submit="U01"]').click();second=save();v=json.loads(second);assert len(v['nodes'])==3;assert v['nodes'][2]['links'][0]['origin']==1 and v['nodes'][1]['links'][0]['origin']==0;assert v['nodes'][0]['session']==v['nodes'][2]['session'];print('PASS three generations in separate pages with equal reports kept apart',flush=True)
 target=state();page.close();page=new();open_panel();page.locator('#ancestry-json').fill(second);click('ancestry-import');expect(page.locator('#collab-status')).to_contain_text('multigeneracional recuperada');assert state()==target and save()==second;assert page.evaluate('guideSnapshot()')==dossier and page.evaluate('collabSessions.parity.report()')==other;print('PASS full restore and byte-exact export; unrelated states unchanged',flush=True)
 bad=json.loads(second);bad['nodes'][1]['links'][0]['origin']=1;open_panel();page.locator('#ancestry-json').fill(json.dumps(bad));click('ancestry-import');expect(page.locator('#ancestry-message')).to_contain_text('rechazada');assert state()==target and save()==second;print('PASS cyclic import rejected atomically',flush=True)
 # Old panel refuses lossy export.
 page.locator('#genealogy-panel > summary').click();click('genealogy-export');expect(page.locator('#genealogy-message')).to_contain_text('rechazada');assert state()==target;print('PASS legacy export refuses loss of deeper ancestry',flush=True)
 # Source edit invalidates visible proposals.
 open_panel();page.locator('#ancestry-json').fill(leaf);click('ancestry-query');page.locator('#ancestry-json').fill(second);assert page.locator('#ancestry-results').inner_text()=='';print('PASS edited source invalidates visible proposals',flush=True)
 # Old panel stays compatible, but new export is required to retain all generations.
 page.locator('#guide-language').select_option('en');page.set_viewport_size({'width':390,'height':844});open_panel();expect(page.locator('#ancestry-export')).to_have_text('Export full recorded ancestry');assert page.evaluate('document.documentElement.scrollWidth<=innerWidth');assert not errors,errors;print('PASS bilingual, mobile and no JS errors',flush=True);b.close()
