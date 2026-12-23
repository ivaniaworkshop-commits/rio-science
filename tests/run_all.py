"""Run local release checks; browser suite needs Playwright and Chromium."""
from pathlib import Path
import subprocess, sys, hashlib
root=Path(__file__).resolve().parents[1]
commands=[[sys.executable,'build.py'],['node','tests/core.test.cjs'],['node','tests/training.test.cjs'],['node','tests/missions.test.cjs'],['node','tests/collaboration.test.cjs'],['node','tests/graph.test.cjs'],['node','tests/planner.test.cjs'],['node','tests/guild.test.cjs'],['node','tests/observational.test.cjs'],['node','tests/instrument.test.cjs'],['node','tests/comparison_input.test.cjs'],['node','tests/observational_input.test.cjs'],['node','tests/restore.test.cjs'],['node','tests/memory.test.cjs'],['node','tests/experience.test.cjs'],['node','tests/genealogy.test.cjs'],['node','tests/ancestry.test.cjs'],['node','tests/ancestry_search.test.cjs'],['node','tests/forest.test.cjs'],['node','tests/reconciliation.test.cjs'],['node','tests/bridge.test.cjs'],['node','tests/bridge_catalog.test.cjs'],['node','tests/bridge_chain.test.cjs'],['node','tests/semantic_routes.test.cjs'],['node','tests/semantic_costs.test.cjs'],['node','tests/semantic_pareto.test.cjs'],['node','tests/semantic_value.test.cjs'],['node','tests/knowledge_delta.test.cjs'],['node','tests/knowledge_ledger.test.cjs'],['node','tests/ledger_query.test.cjs'],['node','tests/ledger_explore.test.cjs'],['node','tests/ledger_relevance.test.cjs'],['node','tests/ledger_history.test.cjs']]
if '--core-only' not in sys.argv:
    commands += [[sys.executable,str(p.relative_to(root))] for p in sorted((root/'tests').glob('*browser.py'))]
for command in commands:
    print('\n=== '+' '.join(command)+' ===',flush=True)
    subprocess.run(command,cwd=root,check=True)
print('\nSHA-256 index.html:',hashlib.sha256((root/'index.html').read_bytes()).hexdigest(),flush=True)
print('PASS suite completa seleccionada',flush=True)
