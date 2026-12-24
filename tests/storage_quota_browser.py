"""R043: full, blocked and shared localStorage on a real HTTP origin (loopback).

Runs on Chromium. Pass --engine firefox to repeat it on Firefox (playwright install firefox).
"""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
import sys
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
engine = sys.argv[sys.argv.index('--engine') + 1] if '--engine' in sys.argv else 'chromium'
KEY = 'rio-science.draft.2'
FILL = """() => { let n = 1 << 20, i = 0; while (n >= 1) { try { localStorage.setItem('fill' + i, 'x'.repeat(n)); i++; } catch { n = Math.floor(n / 2); } } }"""
FREE = """() => { for (const k of Object.keys(localStorage)) if (k.startsWith('fill')) localStorage.removeItem(k); }"""
BLOCK = "Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('blocked', 'SecurityError'); } });"


class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


server = ThreadingHTTPServer(('127.0.0.1', 0), partial(Quiet, directory=str(root)))
Thread(target=server.serve_forever, daemon=True).start()
url = f'http://127.0.0.1:{server.server_port}/index.html'
errors = []


def tab(ctx, init=None):
    page = ctx.new_page()
    page.set_default_timeout(10000)
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('dialog', lambda d: d.accept())
    if init:
        page.add_init_script(init)
    page.goto(url)
    return page


def title(page):
    return page.locator('[data-path="article.title"]')


def stored(page):
    return page.evaluate("k => { const v = localStorage.getItem(k); return v === null ? null : JSON.parse(v).s.article.title; }", KEY)


def click(page, name):
    page.locator('#guide-files').evaluate('e => { e.open = true; }')
    page.locator('#guide-' + name).click()


def text(page, name):
    return page.locator('#guide-' + name).text_content()


with sync_playwright() as p:
    system = '/usr/bin/chromium' if engine == 'chromium' and Path('/usr/bin/chromium').exists() else None
    b = getattr(p, engine).launch(executable_path=system, headless=True, args=['--no-sandbox'] if engine == 'chromium' else [])

    ctx = b.new_context(); a = tab(ctx); a.evaluate(FILL)
    click(a, 'storage')
    assert text(a, 'storage') == 'Activar guardado local' and 'no activado' in text(a, 'storage-status')
    assert 'copia anterior' not in text(a, 'storage-status') and stored(a) is None
    a.evaluate(FREE); click(a, 'storage'); title(a).fill('A1')
    assert text(a, 'storage') == 'Guardado local activo' and stored(a) == 'A1' and text(a, 'storage-alert') == ''
    print(f'PASS cuota {engine}: sin espacio no se declara activo; se activa al liberar espacio')
    ctx.close()

    ctx = b.new_context(); a = tab(ctx); click(a, 'storage'); title(a).fill('A1'); a.evaluate(FILL)
    a.locator('#guide-files').evaluate('e => { e.open = false; }')
    title(a).fill('A2' + 'y' * 5000)
    assert stored(a) == 'A1' and a.locator('#guide-storage-alert').is_visible() and 'no se están guardando' in text(a, 'storage-alert')
    a.locator('[data-area="audit"]').click(); a.locator('[data-area="investigate"]').click()
    assert a.locator('#guide-storage-alert').is_visible() and text(a, 'storage') == 'Guardado local con error'
    assert 'Se conserva la copia anterior' in text(a, 'storage-status')
    a.evaluate(FREE); title(a).fill('A3')
    assert stored(a) == 'A3' and not a.locator('#guide-storage-alert').is_visible() and text(a, 'storage') == 'Guardado local activo'
    print(f'PASS cuota {engine}: el fallo queda visible con el panel cerrado, conserva la copia y se recupera solo')
    ctx.close()

    ctx = b.new_context(); a = tab(ctx, BLOCK)
    click(a, 'storage'); assert 'no permite almacenamiento' in text(a, 'storage-status') and text(a, 'storage') == 'Activar guardado local'
    title(a).fill('Sigue editable'); assert title(a).input_value() == 'Sigue editable'
    print(f'PASS cuota {engine}: con almacenamiento bloqueado se informa y se puede seguir editando')
    ctx.close()

    ctx = b.new_context(); a, c = tab(ctx), tab(ctx)
    click(a, 'storage'); title(a).fill('A1')
    c.wait_for_function("() => document.getElementById('guide-storage-status').textContent.includes('copia anterior')")
    title(c).fill('C1'); click(c, 'storage')
    a.wait_for_function("() => document.getElementById('guide-storage-alert').textContent.includes('suspendido')")
    title(a).fill('A2'); assert stored(a) == 'C1' and text(a, 'storage') == 'Reactivar guardado local'
    click(a, 'storage'); assert stored(a) == 'A2' and text(a, 'storage-alert') == ''
    print(f'PASS cuota {engine}: el conflicto entre pestañas también se avisa fuera del panel')
    ctx.close()
    b.close()

server.shutdown()
assert not errors, errors
