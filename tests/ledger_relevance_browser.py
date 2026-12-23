from pathlib import Path
from playwright.sync_api import sync_playwright,expect
root=Path(__file__).resolve().parents[1]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);page=b.new_page(offline=True,viewport={'width':1280,'height':900});page.set_default_timeout(8000);errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.set_content((root/'index.html').read_text())
 page.locator('[data-area="learn"]').click();page.locator('#collab-panel > summary').click();page.locator('#collab-graph').select_option('comparison');science=page.evaluate('JSON.stringify(s)')
 payload=page.evaluate('''()=>{const l=RioCollaboration.createKnowledgeLedger(),g=RioCollaboration.createComparison(),h=RioCollaboration.create();for(let i=0;i<24;i++){if(i)g.reviseValues('A',[i,12-i],i);g.submit('U01','12',g.report().tasks[0].token);}l.append('COMP',JSON.stringify(g.report()));h.submit('T01','A,C',h.report().tasks[0].token);h.submit('T02','1,2',h.report().tasks[1].token);l.append('PAR',JSON.stringify(h.report()));return l.export()}''')
 def panel():
  q=page.locator('#knowledge-ledger-panel');q.locator('summary').click() if not q.evaluate('e=>e.open') else None
 def rank(id='U01',track='',n=1):
  panel();page.locator('#ledger-explore-target').fill(id);page.locator('#ledger-rank-track').fill(track);page.locator('#ledger-rank-page').fill(str(n));page.locator('#ledger-rank').click()
 panel();page.locator('#ledger-json').fill(payload);page.locator('#ledger-import').click();before=page.evaluate('JSON.stringify(collab.report())');rank();expect(page.locator('#ledger-message')).to_contain_text('Relevancia: 25');expect(page.locator('[data-ledger-ranked]')).to_have_count(20);expect(page.locator('[data-ledger-ranked]').first).to_contain_text('EXACT_FOOTPRINT_REVALIDATION_REQUIRED');print('PASS ranked first page with exact historical result',flush=True)
 rank(n=2);expect(page.locator('[data-ledger-ranked]')).to_have_count(5);expect(page.locator('#ledger-message')).to_contain_text('Página 2 / 2');print('PASS next page without silent truncation',flush=True)
 rank(track='PAR');expect(page.locator('[data-ledger-ranked]')).to_have_count(1);expect(page.locator('[data-ledger-ranked]')).to_contain_text('UNKNOWN');print('PASS provenance filter and unknown dimensions',flush=True)
 rank(track='MISSING');expect(page.locator('#ledger-message')).to_contain_text('Relevancia rechazada');assert page.evaluate('knowledgeLedger.export()')==payload;assert page.evaluate('JSON.stringify(collab.report())')==before;print('PASS invalid filter preserves ledger and research',flush=True)
 page.locator('#ledger-query').click();expect(page.locator('[data-ledger-use="0"]')).to_be_visible();rank();assert page.locator('[data-ledger-use]').count()==0;assert page.evaluate('ledgerProposals.length')==0;print('PASS rank inspection clears actionable proposals',flush=True)
 page.locator('#guide-language').select_option('en');page.set_viewport_size({'width':390,'height':844});rank();expect(page.locator('#ledger-message')).to_contain_text('Relevance:');assert page.evaluate('document.documentElement.scrollWidth<=innerWidth');assert page.evaluate('JSON.stringify(s)')==science;assert not errors,errors;print('PASS bilingual mobile ranking',flush=True);b.close()
