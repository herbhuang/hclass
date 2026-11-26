"""Print the module Design Structure Matrix; fail on an import cycle or a module missing from index.html's modulepreload list.

Run from the repo root: python3 tools/dsm.py
"""
import glob, os, re, sys

LAYERS = ['core', 'panes', 'shell', '.']
files = sorted(glob.glob('core/*.js') + glob.glob('panes/*.js') + glob.glob('shell/*.js') + ['main.js'])
name = lambda f: f[:-3]
dep = {name(f): set() for f in files}
for f in files:
    for p in re.findall(r"^import .*?'(\.{1,2}/[\w/]+)\.js'", open(f).read(), re.M):
        dep[name(f)].add(os.path.normpath(os.path.join(os.path.dirname(f), p)))

order, seen = [], set()
def visit(m, path=()):
    if m in path: sys.exit('cycle: ' + ' -> '.join(path + (m,)))
    if m in seen: return
    for d in sorted(dep[m], key=lambda d: LAYERS.index(os.path.dirname(d) or '.')): visit(d, path + (m,))
    seen.add(m); order.append(m)
for m in sorted(dep, key=lambda m: LAYERS.index(os.path.dirname(m) or '.')): visit(m)

print('| | ' + ' | '.join(str(i + 1) for i in range(len(order))) + ' |')
print('|---|' + '---|' * len(order))
for i, m in enumerate(order):
    print(f'| {i + 1} `{m}` | ' + ' | '.join('■' if i == j else 'x' if o in dep[m] else '' for j, o in enumerate(order)) + ' |')

pre = set(re.findall(r'modulepreload" href="([\w/]+)\.js"', open('index.html').read()))
missing, extra = set(order) - pre - {'main'}, pre - set(order)
if missing or extra: sys.exit(f'index.html modulepreload: missing {sorted(missing)}, stale {sorted(extra)}')
