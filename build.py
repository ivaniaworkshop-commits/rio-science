from pathlib import Path
import json
root=Path(__file__).resolve().parent
src=root/'src'
catalog=json.loads((src/'catalog.json').read_text())
# Escape literal less-than to prevent script termination even in embedded data.
data=json.dumps(catalog,ensure_ascii=False).replace('<','\\u003c').replace('\u2028','\\u2028').replace('\u2029','\\u2029')
def safe_data(x):
    return json.dumps(x,ensure_ascii=False).replace('<','\\u003c').replace('\u2028','\\u2028').replace('\u2029','\\u2029')
guide_data='const GUIDE_EXAMPLES = '+safe_data(json.loads((src/'examples.es.json').read_text()))+'; const GUIDE_IRIS = '+safe_data(json.loads((root/'examples/iris/expediente.json').read_text()))+';'
training_data='const RIO_TRAINING_BANK = '+safe_data(json.loads((src/'training.json').read_text()))+';\n'+(src/'training.js').read_text()
html=(src/'shell.html').read_text().replace('/*CATALOG*/','const CATALOG = '+data+';').replace('/*CORE*/',(src/'core.js').read_text()).replace('/*GUIDE_DATA*/',guide_data).replace('/*TRAINING*/',training_data).replace('/*MISSIONS*/',(src/'missions.js').read_text()+'\n'+(src/'collaboration.js').read_text()+'\n'+(src/'guild.js').read_text()).replace('/*GUIDE*/',(src/'guide.js').read_text()).replace('/*APP*/',(src/'app.js').read_text())
(root/'index.html').write_text(html,encoding='utf-8',newline='\n')
