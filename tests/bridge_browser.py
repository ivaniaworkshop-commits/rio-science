from pathlib import Path
from playwright.sync_api import sync_playwright,expect
import json
root=Path(__file__).resolve().parents[1];html=(root/'index.html').read_text()
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);page=b.new_page(offline=True,viewport={'width':1280,'height':900},accept_downloads=True);errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.set_default_timeout(7000);page.set_content(html)
 page.locator('[data-area="learn"]').click();page.locator('#collab-panel > summary').click();page.locator('#collab-graph').select_option('comparison')
 data=page.evaluate('''()=>{const C=RioCollaboration,g=C.createObservational();g.reviseRecords([{id:'A1',group:'A',outcome:1},{id:'A2',group:'A',outcome:0},{id:'B1',group:'B',outcome:1},{id:'C1',group:'A',outcome:1,copyOf:'A1'}],1);for(const [id,a] of [['V01','COMPARE_RATES'],['V03','A1,A2,B1'],['V04','1,0,2,1,0,1'],['V05','1,0,2,1,0,1']])g.submit(id,a,g.report().tasks.find(t=>t.id===id).token);return JSON.stringify(g.report())}''')
 for k,v in [('A','1,0'),('B','1')]:
  page.locator('#comparison-values-'+k).fill(v);page.locator('[data-comparison-revise="'+k+'"]').click()
 page.locator('#bridge-panel > summary').click();before=page.evaluate('JSON.stringify(collab.report())');science=page.evaluate('JSON.stringify(s)');page.locator('#bridge-json').fill(data);page.locator('#bridge-query').click();out=page.locator('#bridge-results');expect(out).to_contain_text('U01 · Propuesta de valor · 1');expect(out).to_contain_text('U02 · Propuesta de valor · 1');assert page.evaluate('JSON.stringify(collab.report())')==before;assert page.locator('#collab-answer-U01').input_value()=='';print('PASS bridge query read-only with no draft or acceptance transfer')
 with page.expect_download() as d:page.locator('#bridge-export').click()
 saved=Path(d.value.path()).read_text();assert page.evaluate('(x)=>JSON.stringify(RioCollaboration.verifyBridgeReceipt(x))===x',saved);print('PASS bridge receipt downloaded and replay verified byte-exact')
 page.locator('#bridge-json').fill('{}');expect(out).to_be_empty();page.locator('#bridge-query').click();expect(page.locator('#bridge-message')).to_contain_text('rechazada');assert page.evaluate('JSON.stringify(collab.report())')==before and page.evaluate('JSON.stringify(s)')==science;print('PASS invalid input rejects atomically and clears old proposal')
 page.locator('#guide-language').select_option('en');page.set_viewport_size({'width':390,'height':844});page.locator('#bridge-panel > summary').click() if not page.locator('#bridge-panel').evaluate('e=>e.open') else None;page.locator('#bridge-json').fill(data);page.locator('#bridge-query').click();expect(page.locator('#bridge-results')).to_contain_text('Value proposal');assert page.evaluate('document.documentElement.scrollWidth<=innerWidth');assert not errors,errors;print('PASS English mobile bridge with no JavaScript errors')
 b.close()
