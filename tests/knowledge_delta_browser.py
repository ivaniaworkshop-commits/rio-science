from pathlib import Path
import json
from playwright.sync_api import sync_playwright,expect
root=Path(__file__).resolve().parents[1]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);page=b.new_page(offline=True,viewport={'width':1280,'height':900});page.set_default_timeout(8000);errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.set_content((root/'index.html').read_text())
 page.locator('[data-area="learn"]').click();page.locator('#collab-panel > summary').click();page.locator('#collab-graph').select_option('comparison');science=page.evaluate('JSON.stringify(s)')
 for id,v in [('U01','12'),('U02','9')]:
  page.locator('#collab-answer-'+id).fill(v);page.locator('[data-collab-submit="'+id+'"]').click()
 before=page.evaluate('JSON.stringify(collab.report())');data=page.evaluate('''()=>{const C=RioCollaboration,g=C.createComparison();g.submit('U01','12',g.report().tasks[0].token);return JSON.stringify([g.report(),g.report()])}''')
 page.locator('#knowledge-delta-panel > summary').click();baseline=page.locator('#knowledge-baseline');msg=page.locator('#knowledge-message');out=page.locator('#knowledge-results');query=page.locator('#knowledge-query');baseline.fill(data);query.click();expect(msg).to_contain_text('Unidades marginales: 1');expect(msg).to_contain_text('Base única: 1');expect(out).to_contain_text('U01 · BASELINE_AVAILABLE');expect(out).to_contain_text('U02 · NEW_TO_BASELINE');print('PASS baseline deduplication and marginal count',flush=True)
 baseline.fill('['+before+']');expect(out).to_be_empty();query.click();expect(msg).to_contain_text('Unidades marginales: 0');print('PASS repeated query yields zero marginal against updated baseline',flush=True)
 baseline.fill('[]');query.click();expect(msg).to_contain_text('Unidades marginales: 2');expect(out).to_contain_text('Novedad científica: desconocida');print('PASS explicit empty baseline distinct from missing evidence',flush=True)
 bad=json.loads(before);bad['tasks'][0]['last']['answer']='999';baseline.fill(json.dumps([bad]));query.click();expect(msg).to_contain_text('Base rechazada');expect(out).to_be_empty();assert page.evaluate('JSON.stringify(collab.report())')==before;assert page.evaluate('JSON.stringify(s)')==science;print('PASS tampered baseline rejected atomically',flush=True)
 page.locator('#guide-language').select_option('en');page.set_viewport_size({'width':390,'height':844});panel=page.locator('#knowledge-delta-panel');panel.locator('summary').click() if not panel.evaluate('e=>e.open') else None;page.locator('#knowledge-baseline').fill('[]');page.locator('#knowledge-query').click();expect(page.locator('#knowledge-message')).to_contain_text('Marginal units: 2');assert page.evaluate('document.documentElement.scrollWidth<=innerWidth');assert not errors,errors;print('PASS English mobile marginal view',flush=True)
 b.close()
