from pathlib import Path
from playwright.sync_api import sync_playwright,expect
root=Path(__file__).resolve().parents[1]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);page=b.new_page(offline=True,viewport={'width':1280,'height':900});page.set_default_timeout(8000);errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.set_content((root/'index.html').read_text())
 page.locator('[data-area="learn"]').click();page.locator('#collab-panel > summary').click();page.locator('#collab-graph').select_option('comparison');science=page.evaluate('JSON.stringify(s)')
 payload=page.evaluate('''()=>{const l=RioCollaboration.createKnowledgeLedger(),g=RioCollaboration.createComparison(),h=RioCollaboration.create();g.submit('U01','12',g.report().tasks[0].token);l.append('COMP',JSON.stringify(g.report()));h.submit('T01','A,C',h.report().tasks[0].token);h.submit('T02','1,2',h.report().tasks[1].token);l.append('PAR',JSON.stringify(h.report()));return l.export()}''')
 def panel():
  q=page.locator('#knowledge-ledger-panel');q.locator('summary').click() if not q.evaluate('e=>e.open') else None
 def explore(id):
  panel();page.locator('#ledger-explore-target').fill(id);page.locator('#ledger-explore').click()
 panel();page.locator('#ledger-json').fill(payload);page.locator('#ledger-import').click();before=page.evaluate('JSON.stringify(collab.report())');explore('U01');expect(page.locator('#ledger-message')).to_contain_text('Antecedentes relacionados: 2');expect(page.locator('#ledger-results')).to_contain_text('EXACT_FOOTPRINT_REVALIDATION_REQUIRED');expect(page.locator('#ledger-results')).to_contain_text('RELATED_ONLY');assert page.locator('[data-ledger-use]').count()==0;print('PASS exact and secondary relations separated in UI',flush=True)
 page.locator('#ledger-query').click();expect(page.locator('#ledger-message')).to_contain_text('Propuestas compatibles: 1');expect(page.locator('[data-ledger-use="0"]')).to_be_visible();explore('U01');assert page.locator('[data-ledger-use]').count()==0;assert page.evaluate('ledgerProposals.length')==0;print('PASS exploration clears actionable proposals',flush=True)
 explore('BAD');expect(page.locator('#ledger-message')).to_contain_text('Exploración rechazada');assert page.evaluate('JSON.stringify(collab.report())')==before;assert page.evaluate('knowledgeLedger.export()')==payload;print('PASS invalid target preserves state',flush=True)
 page.locator('#collab-graph').select_option('observational');explore('V04');expect(page.locator('#ledger-results')).to_contain_text('BRIDGE_HYPOTHESIS');assert page.locator('[data-ledger-use]').count()==0;assert page.evaluate('JSON.stringify(s)')==science;print('PASS bridge hypothesis is inspection only',flush=True)
 page.locator('#guide-language').select_option('en');page.set_viewport_size({'width':390,'height':844});explore('V04');expect(page.locator('#ledger-message')).to_contain_text('Related antecedents:');assert page.evaluate('document.documentElement.scrollWidth<=innerWidth');assert not errors,errors;print('PASS mobile bilingual exploration',flush=True);b.close()
