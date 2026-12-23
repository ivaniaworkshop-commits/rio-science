from pathlib import Path
from playwright.sync_api import sync_playwright,expect
root=Path(__file__).resolve().parents[1]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);page=b.new_page(offline=True,viewport={'width':1280,'height':900},accept_downloads=True);page.set_default_timeout(8000);errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.set_content((root/'index.html').read_text())
 page.locator('[data-area="learn"]').click();page.locator('#collab-panel > summary').click();page.locator('#collab-graph').select_option('comparison');science=page.evaluate('JSON.stringify(s)')
 payload=page.evaluate('''()=>{const l=RioCollaboration.createKnowledgeLedger(),g=RioCollaboration.createComparison();g.submit('U01','12',g.report().tasks[0].token);g.reviseValues('A',[12],1);l.append('OLD',JSON.stringify(g.report()));return l.export()}''')
 def panel():
  q=page.locator('#knowledge-ledger-panel');q.locator('summary').click() if not q.evaluate('e=>e.open') else None
 def query():
  panel();page.locator('#ledger-query').click()
 panel();page.locator('#ledger-json').fill(payload);page.locator('#ledger-import').click();before=page.evaluate('JSON.stringify(collab.report())');query();expect(page.locator('#ledger-results')).to_contain_text('HISTORICAL_ONLY');expect(page.locator('#ledger-message')).to_contain_text('Propuestas compatibles: 1');assert page.evaluate('JSON.stringify(collab.report())')==before;print('PASS indexed historical proposal read-only',flush=True)
 page.locator('#collab-answer-U01').fill('999');page.locator('[data-ledger-use="0"]').click();expect(page.locator('#collab-answer-U01')).to_have_value('999');expect(page.locator('#ledger-message')).to_contain_text('Propuesta rechazada');print('PASS existing draft protected',flush=True)
 page.locator('#collab-answer-U01').fill('');query();page.locator('[data-ledger-use="0"]').click();expect(page.locator('#collab-answer-U01')).to_have_value('12');assert page.evaluate('JSON.stringify(collab.report())')==before;page.locator('[data-collab-submit="U01"]').click();assert page.evaluate('collab.report().tasks[0].status')=='ACCEPTED';assert page.evaluate('collabGenealogy[collabGraph][0].link.relation')=='COPIED';assert page.evaluate('collabGenealogy[collabGraph][0].archive.trace.length')==1;assert page.evaluate('JSON.stringify(s)')==science;print('PASS explicit acceptance preserves historical prefix genealogy',flush=True)
 query();expect(page.locator('#ledger-message')).to_contain_text('Propuestas compatibles: 0');assert page.evaluate('knowledgeLedger.export()')==payload;print('PASS accepted unit excluded and ledger unchanged',flush=True)
 page.locator('#guide-language').select_option('en');page.set_viewport_size({'width':390,'height':844});query();expect(page.locator('#ledger-message')).to_contain_text('Compatible proposals: 0');assert page.evaluate('document.documentElement.scrollWidth<=innerWidth');assert not errors,errors;print('PASS English mobile view',flush=True);b.close()
