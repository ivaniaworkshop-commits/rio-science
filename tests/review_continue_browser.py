from pathlib import Path
from playwright.sync_api import sync_playwright, expect
import sys
root=Path(sys.argv[1]) if len(sys.argv)>1 else Path(__file__).resolve().parents[1];html=(root/'index.html').read_text()
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);page=b.new_page(offline=True,viewport={'width':390,'height':844});errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.set_default_timeout(3500);page.set_content(html)
 def click(sel):page.locator(sel).click()
 def step(n):expect(page.locator('[aria-current="step"]')).to_have_attribute('data-step',str(n))
 def reviews(n):expect(page.locator('.guide-progress')).to_contain_text(f'{n}/10')
 def state():return page.evaluate('JSON.stringify(s)')
 initial=state();step(0);reviews(0);click('#guide-next');step(1);reviews(0);assert state()==initial;click('#guide-back');step(0);print('PASS advance without marking remains available')
 page.locator('#guide-review-next').focus();page.keyboard.press('Enter');step(1);reviews(1);assert state()==initial;assert page.evaluate('document.activeElement.id')=='view';print('PASS explicit keyboard action marks only current step, advances and focuses workspace')
 click('#guide-files summary');click('#guide-undo');reviews(0);assert state()==initial;click('#guide-redo');reviews(1);assert state()==initial;print('PASS undo/redo preserves scientific data')
 click('[data-step="0"]');click('#guide-review-next');step(1);reviews(1);assert state()==initial;print('PASS repeated reviewed step is idempotent')
 click('[data-step="0"]');page.locator('[data-path="article.title"]').fill('Cambio posterior');reviews(0);click('#guide-review-next');reviews(1);step(1);print('PASS editing reopens review; explicit action can mark again')
 click('[data-step="9"]');assert page.locator('#guide-review-next').count()==0;assert page.locator('#guide-next').is_disabled();click('#guide-review');reviews(2);assert state()!=initial;print('PASS final step does not wrap or implicitly mark other steps')
 click('[data-step="0"]');page.locator('#guide-language').select_option('en');expect(page.locator('#guide-review-next')).to_have_text('Mark reviewed and continue');assert page.locator('#guide-review-next').get_attribute('data-help-bound') is not None;assert page.evaluate('document.documentElement.scrollWidth <= innerWidth');assert not errors,errors;print('PASS English label, contextual help binding, mobile width and no JS errors')
 b.close()
