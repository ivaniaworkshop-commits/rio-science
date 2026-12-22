"""Guide/teaching coverage and recovery; no external services or scientific accreditation."""
from pathlib import Path
from tempfile import TemporaryDirectory
import json
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
with sync_playwright() as p, TemporaryDirectory() as td:
 b=p.chromium.launch(executable_path=('/usr/bin/chromium' if Path('/usr/bin/chromium').exists() else None),headless=True,args=['--no-sandbox'])
 ctx=b.new_context(accept_downloads=True,offline=True,viewport={'width':1280,'height':900})
 # about:blank cannot use real storage here. Inject a controlled in-memory Storage API.
 def local_html(data):
  seed=json.dumps(data,ensure_ascii=False).replace('<','\\u003c'); return html.replace('<head>','<head><script>const _store='+seed+';Object.defineProperty(window,"localStorage",{value:{getItem:k=>Object.hasOwn(_store,k)?_store[k]:null,setItem:(k,v)=>{_store[k]=String(v)},removeItem:k=>{delete _store[k]}}});</script>',1)
 page=ctx.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.on('dialog',lambda d:d.accept())
 page.set_content(local_html({}))
 assert page.locator('.guide-steps li').count()==10
 assert page.locator('[data-step][aria-current="step"]').get_attribute('data-step')=='0'
 assert page.locator('[data-path="article.scope"]').is_hidden()
 page.get_by_label('Título',exact=True).fill('Investigación didáctica');page.locator('#guide-review').click();assert '1/10' in page.locator('.guide-progress').inner_text()
 page.locator('#guide-next').click();page.get_by_label('Pregunta, objetivo y alcance',exact=True).fill('¿Qué diferencia se observa?');page.locator('#guide-back').click();assert page.get_by_label('Título',exact=True).input_value()=='Investigación didáctica'
 print('PASS guía: ruta inicial, divulgación progresiva, siguiente/anterior, marcas independientes y conservación de datos')
 def covered():
  missing=page.evaluate("""() => [...document.querySelectorAll('button:not(.guide-info):not([data-help-exempt]),input:not([type=file]):not([type=hidden]),select,textarea')].filter(x=>!x.dataset.helpBound||!x.parentElement.closest('.help-action,.help-field')?.querySelector('.guide-info')).map(x=>x.id||x.getAttribute('aria-label')||x.textContent)""")
  assert not missing,missing
 for i in range(10):
  page.locator(f'.guide-steps button[data-step="{i}"]').click();assert page.locator('[aria-current="step"]').get_attribute('data-step')==str(i);covered()
  for idx in range(page.locator('button[data-guide-tab]').count()):
   page.locator('button[data-guide-tab]').nth(idx).click();covered()
 print('PASS guía: 10 pasos, todas sus herramientas, ayudas en botones y campos renderizados')
 page.get_by_role('button',name='Auditar',exact=True).click();page.get_by_role('button',name='Catálogo',exact=True).click()
 assert page.locator('#component-list > details[data-record]').count()==150
 assert page.locator('#component-list .guide-example').count()==150
 assert page.locator('#component-list > details[data-record] > summary .guide-info').count()==150
 covered();page.locator('#filter').fill('C055');assert page.locator('#count').inner_text()=='1 criterios';covered()
 h=page.get_by_role('button',name='Ayuda: C055 · Muestra',exact=True);h.focus();page.keyboard.press('Enter');assert page.locator('#guide-dialog').is_visible();assert '20 unidades por grupo' in page.locator('#guide-dialog-body').inner_text();page.keyboard.press('Escape');assert not page.locator('#guide-dialog').is_visible()
 print('PASS guía: 150 ejemplos, búsqueda, diálogo de ayuda por teclado y Escape')
 page.get_by_role('button',name='Aprender',exact=True).click();
 for _ in range(4):page.locator('#guide-quiz-next').click()
 page.get_by_role('button',name='Sí, porque son dos artículos',exact=True).click();assert 'no acreditan dos orígenes' in page.locator('#guide-quiz-feedback').inner_text();page.get_by_role('button',name='No, comparten origen',exact=True).click();assert 'Correcto.' in page.locator('#guide-quiz-feedback').inner_text();assert '1/10 practicados' in page.locator('#guide-quiz-progress').inner_text();page.locator('#guide-search').fill('C055');page.locator('#guide-glossary summary').first.click();page.get_by_role('button',name='Abrir criterio',exact=True).click();assert page.locator('#count').inner_text()=='1 criterios'
 page.get_by_role('button',name='Aprender',exact=True).click();page.locator('#guide-example').click();assert 'Ejemplo Iris cargado' in page.locator('#status').inner_text()
 page.locator('#guide-files summary').click()
 with page.expect_download() as dl:page.locator('#save').click()
 f=Path(td)/'iris.json';dl.value.save_as(f);assert json.loads(f.read_text())==json.loads((root/'examples/iris/expediente.json').read_text())
 print('PASS guía: aprendizaje, ejercicio, glosario, ejemplo Iris idéntico al original')
 page.locator('#guide-undo').click();assert page.get_by_label('Título',exact=True).input_value()=='Investigación didáctica';page.locator('#guide-redo').click();assert page.get_by_label('Título',exact=True).input_value()==json.loads(f.read_text())['article']['title']
 page.locator('#guide-storage').click();page.get_by_label('Título',exact=True).fill('Copia local válida');assert page.evaluate("JSON.parse(localStorage.getItem('rio-science.draft.2')).s.article.title")=='Copia local válida'
 stored=page.evaluate('_store');page.close();page=ctx.new_page();page.on('pageerror',lambda e:errors.append(str(e)));page.on('dialog',lambda d:d.accept());page.set_content(local_html(stored));assert page.get_by_label('Título',exact=True).input_value()=='Copia local válida';assert 'recuperada' in page.locator('#status').inner_text();page.locator('#guide-files summary').click();page.locator('#guide-clear').click();assert page.evaluate("localStorage.getItem('rio-science.draft.2')") is None;assert page.get_by_label('Título',exact=True).input_value()=='Copia local válida'
 print('PASS guía: deshacer/rehacer, guardado voluntario, recuperación en nueva página con Storage simulado, borrado local sin perder expediente activo')
 page.locator('#guide-mode').select_option('expert');assert page.locator('[data-path="article.scope"]').is_visible();page.locator('#guide-language').select_option('en');assert page.get_by_role('button',name='Investigate',exact=True).is_visible();assert 'What do you want to discover?' in page.locator('.guide-head').inner_text();page.locator('#guide-language').select_option('es');page.locator('#guide-mode').select_option('beginner')
 page.set_viewport_size({'width':390,'height':844});assert page.evaluate('document.documentElement.scrollWidth <= innerWidth');assert not errors,errors
 print('PASS guía: niveles, navegación e instrucciones bilingües, ancho móvil, cero errores JS observados')
 # Populate the workspace from six original fixtures and verify every rendered control, not only empty states.
 page.get_by_role('button',name='Auditar',exact=True).click();seen=set();count=0
 for fixture,modules in [('iris.json',['Inicio','Catálogo','Afirmaciones','Evidencias','Calidad y cierre','Perfiles']),('priority.json',['Brechas','Prioridades']),('refutation.json',['Refutación','Relaciones']),('calibration.json',['Calibración','Manual'])]:
  page.locator('#file').set_input_files(root/'tests/fixtures'/fixture);page.wait_for_function("document.querySelector('#status').textContent === 'Expediente importado.'")
  for module in modules:
   page.get_by_role('button',name=module,exact=True).click();covered();seen.add(module);count+=page.locator('[data-help-bound]').count()
 assert len(seen)==12
 print(f'PASS guía: cobertura estructural en 12 módulos con fixtures poblados; {count} controles/indicadores inspeccionados (instancias, no únicos)')
 # A storage event from another tab must stop automatic writes; invalid drafts retain last valid copy.
 page.get_by_role('button',name='Inicio',exact=True).click();page.locator('#guide-storage').click();saved=page.evaluate("localStorage.getItem('rio-science.draft.2')");page.evaluate("window.dispatchEvent(new StorageEvent('storage',{key:'rio-science.draft.2',newValue:'external'}))");page.get_by_label('Título',exact=True).fill('No sobrescribir por concurrencia');assert page.evaluate("localStorage.getItem('rio-science.draft.2')")==saved;assert 'suspendido' in page.locator('#guide-storage-status').inner_text()
 print('PASS guía: evento de concurrencia simulado suspende guardado y conserva la copia anterior')
 b.close()
