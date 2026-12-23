from pathlib import Path
from playwright.sync_api import sync_playwright,expect
import json
root=Path(__file__).resolve().parents[1];html=(root/'index.html').read_text()
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);page=b.new_page(offline=True,viewport={'width':1280,'height':900},accept_downloads=True);errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.set_default_timeout(7000);page.set_content(html)
 page.locator('[data-area="learn"]').click();page.locator('#collab-panel > summary').click();page.locator('#collab-graph').select_option('comparison');page.locator('#forest-panel > summary').click()
 data=page.evaluate('''()=>{const C=RioCollaboration,j=g=>JSON.stringify(g.report()),s=(g,id,a)=>g.submit(id,a,g.report().tasks.find(t=>t.id===id).token);const a=C.createComparison();s(a,'U01','12');s(a,'U02','9');const t=C.ancestryBundle(j(a),[]);function branch(id,v){const g=C.createComparison(),c=C.captureAncestry(j(g),t,id);s(g,id,v);return JSON.parse(C.ancestryBundle(j(g),[C.recordReuse(c,j(g))]));}return JSON.stringify([branch('U01','12'),branch('U02','9')]);}''')
 initial=page.evaluate('collab.report()');scientific=page.evaluate('JSON.stringify(s)');page.locator('#forest-json').fill(data);page.locator('#forest-query').click();expect(page.locator('#forest-results')).to_contain_text('Nodos: 3');expect(page.locator('#forest-results')).to_contain_text('Nodos compartidos: 1');expect(page.locator('#forest-origin-U01 option')).to_have_count(2);assert page.evaluate('collab.report()')==initial;print('PASS merge shared ancestor and read-only query')
 with page.expect_download() as d:page.locator('#forest-export').click()
 saved=Path(d.value.path()).read_text();v=json.loads(saved);assert len(v['nodes'])==3 and v['roots']==[1,2];print('PASS forest export contains unique nodes and both roots')
 page.locator('#forest-json').fill(saved);page.locator('#forest-query').click();page.locator('#forest-origin-U01').select_option('1');page.locator('[data-forest-use="U01"]').click();expect(page.locator('#collab-answer-U01')).to_have_value('12');assert page.evaluate('collab.report()')==initial;page.locator('[data-collab-submit="U01"]').click();expect(page.locator('#collab-status')).to_contain_text('COPIED');print('PASS explicit selected proposal and accepted lineage')
 if not page.locator('#ancestry-panel').evaluate('e=>e.open'):page.locator('#ancestry-panel > summary').click()
 with page.expect_download() as d:page.locator('#ancestry-export').click()
 lineage=json.loads(Path(d.value.path()).read_text());assert len(lineage['nodes'])==3 and lineage['nodes'][-1]['links'][0]['origin']==1;print('PASS selected subgraph excludes unrelated branch')
 if not page.locator('#forest-panel').evaluate('e=>e.open'):page.locator('#forest-panel > summary').click()
 state=page.evaluate('collab.report()');v['nodes'][0]['session']['tasks'][0]['last']['answer']='99';page.locator('#forest-json').fill(json.dumps(v));page.locator('#forest-query').click();expect(page.locator('#forest-message')).to_contain_text('rechazada');assert page.evaluate('collab.report()')==state and page.evaluate('JSON.stringify(s)')==scientific;print('PASS altered forest rejected without changing session or dossier')
 page.locator('#guide-language').select_option('en');page.set_viewport_size({'width':390,'height':844});assert page.evaluate('document.documentElement.scrollWidth<=innerWidth');assert not errors,errors;print('PASS bilingual mobile without JS errors');b.close()
