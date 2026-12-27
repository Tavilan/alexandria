#!/usr/bin/env python3
"""Strada București, în afara centrului, după fotografii:
- înălțimi și culori corectate la blocurile 1261, 1257, 1407, 1808, 888;
- pomi mai luminoși și mai potriviți ca mărime în fața blocurilor;
- mare parte din gardurile vii transformate în plasă joasă cu stâlpi albi (plasuta).
Modifică data/oras.json și data/fise.json pe loc, o singură dată (cheia 'bucuresti_afara').
Rulare: python3 tools/45_bucuresti.py"""
import json, math, random

FO = 'data/oras.json'
FF = 'data/fise.json'
D = json.load(open(FO))
F = json.load(open(FF))
fac = D.setdefault('gradini', [])
if 'bucuresti_afara' in fac:
    raise SystemExit('făcut deja')
fac.append('bucuresti_afara')

# 1. Corecții de blocuri (poza_0217, poza_0741, poza_0728, poza_6457, poza_6454)
FB = F['b']
# b[1261] (619.6, 253.4): era 6.3m / 2 etaje; în poză e bloc P+7 gri-bej
FB['1261'] = {'c': '#c6c4ba', 'et': 7, 'fel': 'bloc', 'bal': '#dcdcd6', 'pet': ['#d4d2c8', '#b8b6ac']}
D['b'][1261][0] = 1
D['b'][1261][2] = 7
D['b'][1261][1] = 238

# b[1257] (658.1, 251.6): bloc P+7 crem/alb cu dungi cărămizii
FB['1257'] = {'c': '#e4ddd2', 'et': 7, 'fel': 'bloc', 'dungi': '#b85032', 'bal': '#e4ddd2', 'acc': '#b85032'}
D['b'][1257][2] = 7
D['b'][1257][1] = 238

# b[1407] (641.7, 160.4): bloc P+4 crem-alb
if '1407' in FB:
    FB['1407']['et'] = 4
    FB['1407']['c'] = '#e4dfd4'
D['b'][1407][2] = 4
D['b'][1407][1] = 152

# b[1808] (968.4, -259.2): bloc P+4 cald piersică/teracotă cu balcoane crem/gri
FB['1808'] = {'c': '#cc9f78', 'et': 4, 'fel': 'bloc', 'acc': '#ba784c', 'bal': '#dedad0', 'pet': ['#e4dccb', '#c68254'], 'eav': '#4a4040'}

# b[888] (1021.5, -169.7): bloc P+4 bej-crem deschis cu panouri gri/albe
FB['888'] = {'c': '#d4cab4', 'et': 4, 'fel': 'bloc', 'bal': '#cfd0cc', 'pet': ['#e4e2da', '#c4bba4'], 'eav': '#4a4642'}

# 2. Coridorul Strada București în afara centrului
AX, AZ = 553.2, 287.8
BX, BZ = 1061.6, -285.1
L = math.hypot(BX - AX, BZ - AZ)
UX, UZ = (BX - AX) / L, (BZ - AZ) / L

def pe_coridor(x, z):
    if x < 540:
        return None
    s = (x - AX) * UX + (z - AZ) * UZ
    d = (x - AX) * (-UZ) + (z - AZ) * UX
    if -10 <= s <= L + 10 and abs(d) < 22:
        return (s, d)
    return None

rng = random.Random(45)
DARK_BIG = {2, 12, 5, 15, 6, 3}
BRIGHT_SP = [4]*4 + [14]*3 + [8]*3 + [0]*3 + [13] + [1]
SCALE_RANGE = {
    4: (92, 118),
    8: (72, 92),
    0: (56, 76),
    1: (62, 80),
    14: (48, 66),
    13: (42, 54),
}

kept_pos = []
new_tr = []
n_recolored = n_scaled = n_thinned = 0
for t in D['tr']:
    x, z = t[0] / 10, -t[1] / 10
    p = pe_coridor(x, z)
    if p is None:
        new_tr.append(t)
        continue
    # Rărim ușor perechile foarte înghesuite (< 4.2m)
    if any(math.hypot(x - kx, z - kz) < 4.2 for kx, kz in kept_pos) and rng.random() < 0.22:
        n_thinned += 1
        continue
    t = list(t)
    if t[2] in DARK_BIG:
        t[2] = rng.choice(BRIGHT_SP)
        n_recolored += 1
    if t[2] in SCALE_RANGE:
        lo, hi = SCALE_RANGE[t[2]]
        t[3] = rng.randint(lo, hi)
        n_scaled += 1
    else:
        t[3] = min(t[3], 82)
        n_scaled += 1
    kept_pos.append((x, z))
    new_tr.append(t)

D['tr'] = new_tr

# 3. ~85% din gardurile vii de pe coridorul Strada București -> plasă joasă (plasuta, al 4-lea câmp = 1)
sides = {0: [], 1: []}
for idx, g in enumerate(D['gv']):
    x, z = g[0] / 10, -g[1] / 10
    p = pe_coridor(x, z)
    if p is not None:
        sides[1 if p[1] >= 0 else 0].append((p[0], idx))

n_plasuta = n_gardviu = 0
for sd, items in sides.items():
    items.sort()
    k = 0
    while k < len(items):
        run = rng.randint(4, 10)
        is_plasuta = rng.random() < 0.85
        for _, idx in items[k:k + run]:
            g = D['gv'][idx]
            if is_plasuta:
                D['gv'][idx] = [g[0], g[1], g[2], 1]
                n_plasuta += 1
            else:
                D['gv'][idx] = [g[0], g[1], g[2]]
                n_gardviu += 1
        k += run

json.dump(D, open(FO, 'w'), separators=(',', ':'), ensure_ascii=False)
json.dump(F, open(FF, 'w'), separators=(',', ':'), ensure_ascii=False)
print(f'bucuresti_afara: pomi schimbați {n_recolored}, redimensionați {n_scaled}, răriți {n_thinned}; gv -> plasuta {n_plasuta}, gardviu {n_gardviu}')
