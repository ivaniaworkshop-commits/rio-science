from pathlib import Path
from playwright.sync_api import sync_playwright, expect
import json
root=Path(__file__).resolve().parents[1]; html=(root/'index.html').read_text()
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']); errors=[]
 def new():
  page=b.new_page(offline=True,viewport={'width':1280,'height':900},accept_downloads=True);page.on('pageerror',lambda e:errors.append(str(e)));page.set_default_timeout(6000);page.set_content(html);page.locator('[data-area="learn"]').click();page.locator('#collab-panel > summary').click();page.locator('#collab-graph').select_option('comparison');return page
 def open_panel(id):
  if not page.locator('#'+id).evaluate('e=>e.open'):page.locator('#'+id+' > summary').click()
 def click(id):page.locator('#'+id).click()
 def state():return page.evaluate('collab.report()')
 def archive():return page.evaluate('''()=>{const g=RioCollaboration.createComparison();for(const [id,a] of [['U01','12'],['U02','9']])g.submit(id,a,g.report().tasks.find(t=>t.id===id).token);return g.report()}''')
 def idx_copy(id):
  open_panel('experience-index');click('experience-query');page.locator('[data-experience-use="'+id+'"]').click()
 def submit(id):page.locator('[data-collab-submit="'+id+'"]').click()
 page=new();base=state();dossier=page.evaluate('guideSnapshot()');other=page.evaluate('collabSessions.parity.report()');raw=archive();open_panel('experience-index');page.locator('#experience-json').fill(json.dumps(raw));click('experience-add-trace');idx_copy('U01');assert state()==base;expect(page.locator('#collab-answer-U01')).to_have_value('12');submit('U01');expect(page.locator('#collab-status')).to_contain_text('COPIED');assert page.evaluate('collabGenealogy.comparison[0].link.accepted');print('PASS explicit indexed copy, acceptance and historical origin',flush=True)
 idx_copy('U02');page.locator('#collab-answer-U02').fill('99');submit('U02');expect(page.locator('#collab-status')).to_contain_text('MODIFIED');assert page.evaluate('collabGenealogy.comparison[1].link.accepted')==False;print('PASS edited draft rejection retains provenance',flush=True)
 # replace the index with empty archive; evidence must survive.
 open_panel('experience-index');page.locator('#experience-json').fill('{"schema":"rio-experience-index/1","entries":[]}');click('experience-import');open_panel('genealogy-panel');with_before=state()
 with page.expect_download() as d:click('genealogy-export')
 saved=Path(d.value.path()).read_text();value=json.loads(saved);assert len(value['archives'])==1 and len(value['links'])==2;assert value['session']==with_before;assert value['archives'][0]==raw;print('PASS portable bundle preserves full source after index replacement',flush=True)
 page.close();page=new();open_panel('genealogy-panel');page.locator('#genealogy-json').fill(saved);click('genealogy-import');expect(page.locator('#collab-status')).to_contain_text('genealogía recuperadas');assert state()==with_before;assert page.evaluate('RioCollaboration.genealogyBundle(JSON.stringify(collab.report()),collabGenealogy.comparison)')==saved;assert page.evaluate('guideSnapshot()')==dossier;assert page.evaluate('collabSessions.parity.report()')==other;print('PASS new page replays bundle; unrelated states unchanged',flush=True)
 bad=json.loads(saved);bad['links'][0]['accepted']=False;open_panel('genealogy-panel');page.locator('#genealogy-json').fill(json.dumps(bad));click('genealogy-import');expect(page.locator('#genealogy-message')).to_contain_text('rechazada');assert state()==with_before;assert page.evaluate('collabGenealogy.comparison.length')==2;print('PASS tampered import rejected atomically',flush=True)
 # Direct memory path, then clear draft: no link to the discarded copy.
 open_panel('collab-restore-panel');page.locator('#collab-restore-json').fill(json.dumps(raw));click('collab-memory-query');page.locator('[data-memory-use="U02"]').click() if page.locator('[data-memory-use="U02"]').count() else None
 # Existing rejected draft is retained on restore only as a recorded attempt, not a UI draft.
 expect(page.locator('#collab-answer-U02')).to_have_value('9');page.locator('#collab-answer-U02').fill('');page.locator('#collab-answer-U02').fill('9');submit('U02');assert page.evaluate('collabGenealogy.comparison.length')==2;print('PASS clearing copied draft discards unsubmitted origin',flush=True)
 page.locator('#guide-language').select_option('en');page.set_viewport_size({'width':390,'height':844});open_panel('genealogy-panel');expect(page.locator('#genealogy-export')).to_have_text('Export session and genealogy');assert page.evaluate('document.documentElement.scrollWidth<=innerWidth');assert not errors,errors;print('PASS mobile, English and no JS errors',flush=True);b.close()
