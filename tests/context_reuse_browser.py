from pathlib import Path
from playwright.sync_api import sync_playwright,expect
import sys,json
root=Path(sys.argv[1]) if len(sys.argv)>1 else Path(__file__).resolve().parents[1];html=(root/'index.html').read_text()
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);page=b.new_page(offline=True,viewport={'width':1280,'height':900});errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.set_default_timeout(6000);page.set_content(html)
 def click(s):page.locator(s).click()
 def field(p):return page.locator(f'[data-path="{p}"]')
 def state():return page.evaluate('JSON.parse(JSON.stringify(s))')
 click('[data-area="audit"]');click('[data-tab="Afirmaciones"]');click('[data-add="claims"]');assert page.locator('[data-context-copy]').count()==0;print('PASS no copy if source absent')
 click('[data-tab="Inicio"]');scope='Población de prueba; alcance específico, <literal> y áéí.';field('article.scope').fill(scope);click('[data-tab="Afirmaciones"]');click('details[data-record] > summary');target=field('claims.0.context');copy=page.locator('[data-context-copy="claims.0.context"]');before=state();expect(copy).to_be_enabled();copy.focus();page.keyboard.press('Enter');expect(target).to_have_value(scope);expect(copy).to_be_disabled();after=state();before['claims'][0]['context']=scope;assert before==after;assert page.evaluate('document.activeElement.dataset.path')=='claims.0.context';print('PASS explicit keyboard copy only changes destination, literal characters preserved, focus restored')
 click('#guide-undo');click('details[data-record] > summary');expect(target).to_have_value('');click('#guide-redo');click('details[data-record] > summary');expect(target).to_have_value(scope);print('PASS undo redo')
 target.fill('Contexto diferente');expect(copy).to_be_disabled();assert state()['claims'][0]['context']=='Contexto diferente';click('[data-tab="Inicio"]');field('article.scope').fill('Nuevo alcance');click('[data-tab="Afirmaciones"]');click('details[data-record] > summary');expect(target).to_have_value('Contexto diferente');expect(copy).to_be_disabled();print('PASS nonempty destination protected, no silent synchronization')
 target.fill('');expect(copy).to_be_enabled();click('[data-context-copy="claims.0.context"]');expect(target).to_have_value('Nuevo alcance');assert state()['claims'][0]['support']=='UNKNOWN';print('PASS deliberate new copy from current source, no support change')
 click('[data-tab="Inicio"]');field('article.scope').fill('');click('[data-tab="Afirmaciones"]');click('details[data-record] > summary');expect(target).to_have_value('Nuevo alcance');assert page.locator('[data-context-copy]').count()==0;assert not errors,errors;print('PASS source removal preserves destination; no JS errors')
 b.close()
