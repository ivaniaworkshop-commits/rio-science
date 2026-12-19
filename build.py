from pathlib import Path
import json
root=Path(__file__).resolve().parent
src=root/'src'
catalog=json.loads((src/'catalog.json').read_text())
# Escape literal less-than to prevent script termination even in embedded data.
data=json.dumps(catalog,ensure_ascii=False).replace('<','\\u003c').replace('\u2028','\\u2028').replace('\u2029','\\u2029')
html=(src/'shell.html').read_text().replace('/*CATALOG*/','const CATALOG = '+data+';').replace('/*CORE*/',(src/'core.js').read_text()).replace('/*APP*/',(src/'app.js').read_text())
(root/'index.html').write_text(html,encoding='utf-8')
