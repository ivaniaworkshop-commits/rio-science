"""Source picker tests through UI; no direct changes to scientific state."""
from pathlib import Path
from tempfile import TemporaryDirectory
import json
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
with sync_playwright() as p, TemporaryDirectory() as tmp:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);ctx=b.new_context(offline=True,accept_downloads=True,viewport={'width':1280,'height':900});page=ctx.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.on('dialog',lambda d:d.accept());page.set_content((root/'index.html').read_text());page.get_by_role('button',name='Auditar',exact=True).click()
 source=json.loads((root/'tests/fixtures/relations.json').read_text());file=Path(tmp)/'case.json';file.write_text(json.dumps(source));page.locator('#file').set_input_files(file);page.wait_for_function("document.querySelector('#status').textContent === 'Expediente importado.'")
 page.get_by_role('button',name='Afirmaciones',exact=True).click();page.locator('details[data-record]').first.locator(':scope > summary').click()
 field=page.locator('[data-path="claims.0.evidenceIds"]');original=field.input_value();panel=page.locator('[data-picker-path="claims.0.evidenceIds"]');panel.locator(':scope > summary').click();search=panel.locator('[data-picker-search]');search.fill('nada_que_coincida');assert panel.locator('[data-picker-choice]:visible').count()==0;search.fill(source['evidence'][0]['source']);assert panel.locator('[data-picker-choice]:visible').count()>=1;search.fill('');assert panel.locator('[data-picker-choice]').count()==len(source['evidence']);assert field.input_value()==original
 for ev in source['evidence']:
  box=panel.locator(f'[data-picker-choice="{ev["id"]}"]');assert box.is_checked()==(ev['id'] in original.replace(',',' ').split());assert box.locator('xpath=ancestor::div[contains(@class,"help-field")][1]').locator('.guide-info').count()==1
 print('PASS selector: búsqueda por título, ningún cambio al buscar, estados sincronizados y ayuda contextual')
 unused=next(e['id'] for e in source['evidence'] if e['id'] not in original.replace(',',' ').split());box=panel.locator(f'[data-picker-choice="{unused}"]');box.focus();page.keyboard.press('Space');assert unused in field.input_value().replace(',',' ').split();assert box.evaluate('(x)=>document.activeElement===x');page.keyboard.press('Space');assert field.input_value().replace(',',' ').split()==original.replace(',',' ').split()
 field.fill(original+', EV-UNKNOWN');assert panel.locator('[data-picker-choice="EV-UNKNOWN"]').is_checked();assert 'referencia inexistente' in page.locator('#metrics').inner_text().lower();panel.locator('[data-picker-choice="EV-UNKNOWN"]').uncheck();assert 'EV-UNKNOWN' not in field.input_value();assert field.input_value().replace(',',' ').split()==original.replace(',',' ').split()
 print('PASS selector: teclado, altas y bajas explícitas, referencias desconocidas conservadas y corregibles')
 page.get_by_role('button',name='Evidencias',exact=True).click();page.locator('details[data-record]').first.locator(':scope > summary').click();parents=page.locator('[data-picker-path="evidence.0.parentIds"]');parents.locator(':scope > summary').click();assert parents.locator(f'[data-picker-choice="{source["evidence"][0]["id"]}"]').count()==0
 page.get_by_role('button',name='Afirmaciones',exact=True).click();page.locator('details[data-record]').first.locator(':scope > summary').click();field=page.locator('[data-path="claims.0.evidenceIds"]');panel=page.locator('[data-picker-path="claims.0.evidenceIds"]');panel.locator(':scope > summary').click();panel.locator(f'[data-picker-choice="{unused}"]').check();expected=field.input_value();page.locator('#guide-undo').click();assert page.locator('[data-path="claims.0.evidenceIds"]').input_value().replace(',',' ').split()==original.replace(',',' ').split();page.locator('#guide-redo').click();assert page.locator('[data-path="claims.0.evidenceIds"]').input_value()==expected
 with page.expect_download() as d:page.locator('#save').click()
 path=Path(tmp)/'out.json';d.value.save_as(path);result=json.loads(path.read_text());source['claims'][0]['evidenceIds']=expected;assert result==source
 assert not errors,errors
 print('PASS selector: evita proponer autorreferencia, deshacer/rehacer y exportación sin cambios colaterales')
 b.close()
