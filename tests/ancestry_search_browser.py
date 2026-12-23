from pathlib import Path
from playwright.sync_api import sync_playwright,expect
import json
root=Path(__file__).resolve().parents[1];html=(root/'index.html').read_text()
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);page=b.new_page(offline=True,viewport={'width':1280,'height':900},accept_downloads=True);errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.set_default_timeout(7000);page.set_content(html)
 page.locator('[data-area="learn"]').click();page.locator('#collab-panel > summary').click();page.locator('#collab-graph').select_option('comparison');page.locator('#ancestry-panel > summary').click()
 graph=page.evaluate('''()=>{const C=RioCollaboration,j=g=>JSON.stringify(g.report()),s=(g,id,a)=>g.submit(id,a,g.report().tasks.find(t=>t.id===id).token);const a=C.createComparison();s(a,'U01','12');s(a,'U02','9');const t=C.ancestryBundle(j(a),[]);const g=C.createComparison(),c=C.captureAncestry(j(g),t,'U01');s(g,'U01','12');return C.ancestryBundle(j(g),[C.recordReuse(c,j(g))]);}''')
 initial=page.evaluate('collab.report()');page.locator('#ancestry-json').fill(graph);page.locator('#ancestry-query').click();expect(page.locator('#ancestry-origin-U01 option')).to_have_count(2);expect(page.locator('#ancestry-origin-U01')).to_have_value('1');expect(page.locator('#ancestry-origin-U02')).to_have_value('0');assert page.evaluate('collab.report()')==initial;print('PASS all-node query; nearest recommended, ancestor-only answer available')
 page.locator('#ancestry-origin-U01').select_option('0');page.locator('[data-ancestry-use="U01"]').click();expect(page.locator('#collab-answer-U01')).to_have_value('12');assert page.evaluate('collab.report()')==initial;page.locator('[data-collab-submit="U01"]').click();expect(page.locator('#collab-status')).to_contain_text('COPIED');print('PASS explicit alternative copied, then accepted')
 if not page.locator('#ancestry-panel').evaluate('e=>e.open'):page.locator('#ancestry-panel > summary').click()
 with page.expect_download() as d:page.locator('#ancestry-export').click()
 v=json.loads(Path(d.value.path()).read_text());assert len(v['nodes'])==2 and len(v['nodes'][0]['session']['trace'])==2 and v['nodes'][1]['links'][0]['origin']==0;print('PASS selected ancestor retained without unrelated descendant')
 page.locator('#ancestry-json').fill(graph);page.locator('#ancestry-query').click();expect(page.locator('#ancestry-origin-U02')).to_have_value('0');page.locator('[data-ancestry-use="U02"]').click();expect(page.locator('#collab-answer-U02')).to_have_value('9');print('PASS ancestor-only proposal copied in real UI')
 page.locator('#guide-language').select_option('en');page.set_viewport_size({'width':390,'height':844});assert page.evaluate('document.documentElement.scrollWidth<=innerWidth');assert not errors,errors;print('PASS mobile bilingual no JS errors');b.close()
