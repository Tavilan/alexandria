#!/usr/bin/env python3
"""Pune în index.html o versiune pentru fiecare modul și fișier de date (?v=amprenta conținutului).
GitHub Pages ține fișierele 10 minute în cache, iar fără versiuni un telefon amesteca module vechi cu noi și jocul nu pornea.
Se rulează înainte de fiecare publicare."""
import hashlib, json, pathlib, re
R = pathlib.Path(__file__).resolve().parent.parent
def v(f): return hashlib.sha1(f.read_bytes()).hexdigest()[:8]
imp = {"three": "./vendor/three/three.module.min.js", "three/addons/": "./vendor/jsm/", "three/examples/jsm/": "./vendor/jsm/", "postprocessing": "./src/gol.js"}
for f in sorted((R / 'src').rglob('*.js')):
    n = './' + f.relative_to(R).as_posix(); imp[n] = f'{n}?v={v(f)}'
imp['postprocessing'] = imp['./src/gol.js']
date = {f.relative_to(R).as_posix(): v(f) for f in sorted((R / 'data').rglob('*.json'))}
t = (R / 'index.html').read_text()
t, a = re.subn(r'<script type="importmap">.*?</script>', lambda m: '<script type="importmap">' + json.dumps({"imports": imp}, separators=(',', ':')) + '</script>', t, flags=re.S)
t, b = re.subn(r'src="src/main\.js[^"]*"', f'src="{imp["./src/main.js"][2:]}"', t)
t, c = re.subn(r'window\.VER=\{.*?\}', lambda m: 'window.VER=' + json.dumps(date, separators=(',', ':')), t)
assert a == b == c == 1, (a, b, c)
(R / 'index.html').write_text(t)
