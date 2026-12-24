"""R042: real localStorage on a real HTTP origin (loopback), with real cross-tab storage events."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
import json
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
KEY, PREF = 'rio-science.draft.2', 'rio-science.guide.2'


class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


server = ThreadingHTTPServer(('127.0.0.1', 0), partial(Quiet, directory=str(root)))
Thread(target=server.serve_forever, daemon=True).start()
url = f'http://127.0.0.1:{server.server_port}/index.html'
errors = []


def tab(ctx):
    page = ctx.new_page()
    page.set_default_timeout(10000)
    page.dialogs = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('dialog', lambda d: (page.dialogs.append(d.message), d.accept()))
    page.goto(url)
    page.locator('#guide-files').evaluate('e => { e.open = true; }')
    return page


def title(page):
    return page.locator('[data-path="article.title"]')


def stored(page):
    return page.evaluate("k => { const v = localStorage.getItem(k); return v === null ? null : JSON.parse(v).s.article.title; }", KEY)


def status(page, text):
    page.wait_for_function("t => document.getElementById('guide-storage-status').textContent.includes(t)", arg=text)


def click(page, name):
    page.locator('#guide-' + name).evaluate('e => { const d = e.closest("details"); if (d) d.open = true; }')
    page.locator('#guide-' + name).click()


with sync_playwright() as p:
    b = p.chromium.launch(executable_path=('/usr/bin/chromium' if Path('/usr/bin/chromium').exists() else None), headless=True, args=['--no-sandbox'])

    ctx = b.new_context()
    a = tab(ctx)
    click(a, 'storage'); title(a).fill('A1')
    assert stored(a) == 'A1' and a.locator('#guide-restore').is_enabled()
    a.reload()
    assert title(a).input_value() == 'A1' and 'recuperada' in a.locator('#status').inner_text()
    print('PASS origen real: guardado voluntario y recuperación tras recargar')
    ctx.close()

    ctx = b.new_context()
    a, c = tab(ctx), tab(ctx)
    click(a, 'storage'); title(a).fill('A1')
    status(c, 'Hay una copia anterior')
    assert c.locator('#guide-restore').is_enabled()
    title(c).fill('B1'); click(c, 'storage')
    assert 'Sustituirá la copia local anterior' in c.dialogs[-1] and stored(c) == 'B1'
    status(a, 'suspendido')
    assert a.locator('#guide-storage').inner_text() == 'Reactivar guardado local' and a.locator('#guide-storage').get_attribute('aria-pressed') == 'false'
    print('PASS origen real: una pestaña antigua detecta la copia ajena y avisa antes de sustituirla')

    title(a).fill('A2'); assert stored(a) == 'B1'
    title(c).fill('B2'); assert stored(c) == 'B2'
    click(a, 'restore'); assert title(a).input_value() == 'B2'
    click(a, 'undo'); assert title(a).input_value() == 'A2' and stored(a) == 'B2'
    click(a, 'storage'); assert 'Sustituirá' in a.dialogs[-1] and stored(a) == 'A2'
    status(c, 'suspendido')
    print('PASS origen real: el conflicto no sobrescribe, recupera la copia vigente y se reactiva con aviso')
    ctx.close()

    ctx = b.new_context()
    a = tab(ctx)
    broken = '{"s":{"roto":1}'
    a.evaluate("([k, v, p]) => { localStorage.setItem(k, v); localStorage.setItem(p, '{\"storage\":true}'); }", [KEY, broken, PREF])
    a.reload(); a.locator('#guide-files').evaluate('e => { e.open = true; }')
    assert 'no puede leer' in a.locator('#guide-storage-status').inner_text()
    title(a).fill('Sin tocar'); assert a.evaluate('k => localStorage.getItem(k)', KEY) == broken
    click(a, 'storage'); assert 'no puede leer' in a.dialogs[-1] and stored(a) == 'Sin tocar'
    print('PASS origen real: una copia ilegible se anuncia, se conserva y sólo se sustituye con aviso')
    ctx.close()

    ctx = b.new_context()
    c, a = tab(ctx), tab(ctx)
    click(a, 'storage'); title(a).fill('A1')
    c.locator('#guide-language').select_option('en')
    pref = json.loads(c.evaluate('k => localStorage.getItem(k)', PREF))
    assert pref['storage'] is True and pref['lang'] == 'en', pref
    a.reload(); assert title(a).input_value() == 'A1'
    print('PASS origen real: cambiar idioma en otra pestaña no desactiva el guardado')
    ctx.close()

    ctx = b.new_context()
    a, c = tab(ctx), tab(ctx)
    click(a, 'storage'); title(a).fill('A1'); status(c, 'Hay una copia anterior')
    c.evaluate('localStorage.clear()'); status(a, 'suspendido')
    title(a).fill('A2'); assert stored(a) is None
    click(a, 'storage'); assert stored(a) == 'A2'
    status(c, 'Hay una copia anterior'); click(c, 'clear'); status(a, 'suspendido')
    title(a).fill('A3'); assert stored(a) is None and title(a).input_value() == 'A3'
    print('PASS origen real: borrar en otra pestaña no se revierte y conserva el expediente abierto')
    ctx.close()
    b.close()

server.shutdown()
assert not errors, errors
