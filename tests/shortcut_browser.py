"""UI guards for the single-source shortcut; explicit user choice only."""
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
import sys, json
root=Path(__file__).resolve().parents[1];
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);page=b.new_page(offline=True);errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.on('dialog',lambda d:d.accept());page.set_content((root/'index.html').read_text())
 def tab(t):page.get_by_role('button',name=t,exact=True).click()
 def open_first():page.locator('details[data-record]').first.locator(':scope > summary').click()
 def field():return page.locator('[data-path="claims.0.evidenceIds"]')
 def quick():return page.locator('[data-path="claims.0.evidenceIds"]').locator('xpath=ancestor::div[contains(@class,"evidence-field")][1]').locator('[data-picker-quick]')
 tab('Auditar');tab('Afirmaciones');page.locator('[data-add="claims"]').click();page.locator('[data-path="claims.0.statement"]').fill('Una afirmación de prueba');assert quick().count()==0
 tab('Evidencias');page.locator('[data-add="evidence"]').click();page.locator('[data-path="evidence.0.source"]').fill('Fuente única sin verificar');eid=page.locator('details[data-record]').first.get_attribute('data-record');assert page.locator('[data-picker-quick]').count()==0
 tab('Afirmaciones');open_first();assert quick().count()==1 and not quick().is_checked() and field().input_value()=='';assert 'UNKNOWN' in page.locator('[data-decision="0:G02"]').inner_text();assert quick().locator('xpath=ancestor::div[contains(@class,"help-field")][1]').locator('.guide-info').count()==1
 quick().focus();page.keyboard.press('Space');assert field().input_value()==eid and quick().is_checked();assert 'UNKNOWN' in page.locator('[data-decision="0:G02"]').inner_text();assert page.locator('[data-path="claims.0.support"]').input_value()=='UNKNOWN';page.keyboard.press('Space');assert field().input_value()=='';print('PASS atajo: ausencia inicial, fuente no verificada, acción explícita, teclado y ayuda; no cambia sustento')
 field().fill('EV-MISSING');assert not quick().is_checked();quick().check();assert field().input_value()=='EV-MISSING, '+eid;quick().uncheck();assert field().input_value()=='EV-MISSING';assert 'referencia inexistente' in page.locator('#metrics').inner_text().lower();field().fill('');quick().check();page.locator('#guide-undo').click();assert field().input_value()=='' and not quick().is_checked();page.locator('#guide-redo').click();assert field().input_value()==eid and quick().is_checked();print('PASS atajo: preserva referencias desconocidas y sincroniza deshacer/rehacer')
 tab('Evidencias');page.locator('[data-add="evidence"]').click();page.locator('[data-path="evidence.1.source"]').fill('Segunda fuente');tab('Afirmaciones');open_first();assert quick().count()==0 and field().input_value()==eid;panel=page.locator('[data-picker-path="claims.0.evidenceIds"]');panel.locator(':scope > summary').click();expect(panel.locator('[data-picker-choice]')).to_have_count(2);assert not errors,errors;print('PASS atajo: múltiples fuentes conservan selector general y vínculo anterior, sin errores JS');b.close()
