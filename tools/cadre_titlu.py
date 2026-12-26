#!/usr/bin/env python3
"""Cadrele de pe ecranul de start: capturi 1920x1080 din joc (J.poza), cu o gradare ușoară, în titlu/*.webp (și *_mic.webp pentru telefon).
Folosire: cadre_titlu.py DOSAR, unde sunt F_pietonala.png, F_catedrala.png, F_padure.png, F_sus.png, F_fantana.png."""
import sys, pathlib
from PIL import Image, ImageEnhance
R = pathlib.Path(__file__).resolve().parent.parent / 'titlu'; R.mkdir(exist_ok=True)
G = {'pietonala': (1.06, 1.0, .90, 1.10, 1.22), 'catedrala': (1.03, 1.0, .97, 1.10, 1.18), 'sus': (1.04, 1.0, .95, 1.14, 1.22), 'fantana': (1.0, 1.0, 1.04, 1.08, 1.25), 'padure': (1.0, 1.0, 1.04, 1.08, 1.2)}
for n, (r, g, b, contrast, culoare) in G.items():
    f = pathlib.Path(sys.argv[1]) / f'F_{n}.png'
    if not f.exists(): print('lipsește', f); continue
    im = Image.open(f).convert('RGB')
    im = Image.merge('RGB', [c.point([min(255, int(v * k)) for v in range(256)]) for c, k in zip(im.split(), (r, g, b))])
    im = ImageEnhance.Color(ImageEnhance.Contrast(im).enhance(contrast)).enhance(culoare)
    im.save(R / f'{n}.webp', quality=80, method=6); im.resize((1440, 810), Image.LANCZOS).save(R / f'{n}_mic.webp', quality=78, method=6)
    print(n, (R / f'{n}.webp').stat().st_size, (R / f'{n}_mic.webp').stat().st_size)
