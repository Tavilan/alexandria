#!/usr/bin/env python3
"""Iterația 2: corecții de înălțimi și culori pentru 1 Mai (1326, 1327, 1324, 1325) și Dunării NV (3159).
Modifică data/oras.json și data/fise.json pe loc, o singură dată (cheia 'iter2_multi').
Rulare: python3 tools/46_iter2.py"""
import json

FO = 'data/oras.json'
FF = 'data/fise.json'
D = json.load(open(FO))
F = json.load(open(FF))
fac = D.setdefault('gradini', [])
if 'iter2_multi' in fac:
    raise SystemExit('făcut deja')
fac.append('iter2_multi')

FB = F['b']

# 1326: era P+3 (12.3m), în poze e P+4 (15.2m)
D['b'][1326][2] = 4
D['b'][1326][1] = 152
FB['1326'] = {'c': '#e4dcb0', 'et': 4, 'fel': 'bloc', 'pet': ['#d8dcd8', '#ece0a0']}

# 1327: era P+1 (6.3m), în poze e punct termic parter (~3.5m)
D['b'][1327][2] = 1
D['b'][1327][1] = 35

# 1324: crem-gălbui cald + peticele curții
FB['1324'] = {'c': '#dfd3a8', 'et': 4, 'fel': 'bloc', 'bal': '#ecece8', 'pet': ['#e6cbb0', '#ecebe6', '#b06246', '#bdbab2'], 'eav': '#7a4a40'}

# 1325: fațadă curte gri-bej + piersică jos
FB['1325'] = {'c': '#b4b0a6', 'et': 4, 'fel': 'bloc', 'bal': '#ecece8', 'pet': ['#e2c6a6', '#dcd4bc']}

# 3159 (Dunării NV, poza_5398): era P+8 (26.6m), în poze e P+3 / 4 niveluri (15.2m)
D['b'][3159][2] = 4
D['b'][3159][1] = 152
FB['3159'] = {'c': '#c8c4ba', 'et': 4, 'fel': 'bloc', 'acc': '#b86e54', 'bal': '#dcdad2'}

json.dump(D, open(FO, 'w'), separators=(',', ':'), ensure_ascii=False)
json.dump(F, open(FF, 'w'), separators=(',', ':'), ensure_ascii=False)
print('iter2_multi: actualizat 1326, 1327, 1324, 1325, 3159')
