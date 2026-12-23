from pathlib import Path
import json
from playwright.sync_api import sync_playwright,expect
root=Path(__file__).resolve().parents[1]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);page=b.new_page(offline=True,viewport={'width':1280,'height':900},accept_downloads=True);page.set_default_timeout(8000);errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.set_content((root/'index.html').read_text())
 page.locator('[data-area="learn"]').click();page.locator('#collab-panel > summary').click();page.locator('#collab-graph').select_option('comparison');science=page.evaluate('JSON.stringify(s)')
 page.locator('#collab-answer-U01').fill('12');page.locator('[data-collab-submit="U01"]').click();before=page.evaluate('JSON.stringify(collab.report())')
 def panel(pg):
  q=pg.locator('#knowledge-ledger-panel');q.locator('summary').click() if not q.evaluate('e=>e.open') else None
 panel(page);msg=page.locator('#ledger-message');page.locator('#ledger-append').click();expect(msg).to_contain_text('Históricas: 1 · Vigentes: 1');page.locator('#ledger-append').click();expect(msg).to_contain_text('NO_DELTA');expect(msg).to_contain_text('Puntos de control: 1');print('PASS record and idempotent append',flush=True)
 page.locator('#ledger-track').fill('E002');page.locator('#ledger-append').click();expect(msg).to_contain_text('Nuevas unidades: 0');expect(page.locator('#ledger-results')).to_contain_text('E001, E002');print('PASS shared unit and distinct track membership',flush=True)
 with page.expect_download() as event:page.locator('#ledger-export').click()
 payload=Path(event.value.path()).read_text();assert len(json.loads(payload)['entries'])==2
 bad=json.loads(payload);bad['entries'][0]['trace']['tasks'][0]['last']['answer']='999';page.locator('#ledger-json').fill(json.dumps(bad));page.locator('#ledger-import').click();expect(msg).to_contain_text('Ledger rechazado');page.locator('#ledger-summary').click();expect(msg).to_contain_text('Puntos de control: 2');assert page.evaluate('JSON.stringify(collab.report())')==before;assert page.evaluate('JSON.stringify(s)')==science;print('PASS failed import leaves ledger and research unchanged',flush=True)
 q=b.new_page(offline=True,accept_downloads=True);q.set_default_timeout(8000);q.on('pageerror',lambda e:errors.append(str(e)));q.set_content((root/'index.html').read_text());q.locator('[data-area="learn"]').click();q.locator('#collab-panel > summary').click();panel(q);q.locator('#ledger-json').fill(payload);q.locator('#ledger-import').click();expect(q.locator('#ledger-message')).to_contain_text('Históricas: 1 · Vigentes: 1');with_download=q.expect_download()
 with with_download as event:q.locator('#ledger-export').click()
 assert Path(event.value.path()).read_text()==payload;print('PASS portable ledger restores and reexports byte exact',flush=True)
 q.locator('#guide-language').select_option('en');q.set_viewport_size({'width':390,'height':844});panel(q);q.locator('#ledger-summary').click();expect(q.locator('#ledger-message')).to_contain_text('Historical: 1 · Current: 1');assert q.evaluate('document.documentElement.scrollWidth<=innerWidth');assert not errors,errors;print('PASS English mobile view and ledger survives language change',flush=True);b.close()
