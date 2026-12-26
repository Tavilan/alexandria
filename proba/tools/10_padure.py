#!/usr/bin/env python3
"""Zona Pădure: mută marginile asfaltului în dalele hărții și scrie circuitul și locurile de parcare.
Intrare: data/oras.json (drumul, terenurile și lacul din hartă). Ieșire: src/scene/padure_sol.js, data/padure_tura.json.
Cere shapely și numpy. Coordonatele sunt cele din joc: x spre est, z spre sud, în metri."""
import json, math, os
from shapely.geometry import Polygon, LineString, Point, box
from shapely.ops import unary_union
from shapely.geometry.polygon import orient
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
D = json.load(open(R + '/data/oras.json'))
O = (571.1, -965.3)                                   # originea descrierilor din src/scene/padure*.js
CS, DALE = 200, ('2,4', '3,4')
la = lambda s, d, az=1.: (O[0] + s * math.sin(math.radians(az)) + d * math.cos(math.radians(az)), O[1] - s * math.cos(math.radians(az)) + d * math.sin(math.radians(az)))

# ---------------------------------------------------------------- axul și benzile
AXA = [(334.3, -717.3), (343, -731.9), (347.3, -741.3), (352.1, -752.8), (357.9, -770.6), (366, -787.4), (379.7, -798.4), (394.4, -803.8), (404.9, -808.3), (416.4, -814.9),
       (425.2, -824.4), (434.6, -838.8), (442.8, -848.9), (456.5, -853.2), (480, -856.4), (512, -858.7), (545, -861), (560, -862.6), (568.2, -867.2), (574, -875.2),
       (579, -889), (581.3, -904), (579.6, -920), (574.4, -934), (570.2, -944), (569.3, -951), (569.3, -957), (570.6, -966)]
BUCLA = [(572.2, -972.5), (571.4, -979.6), (568.4, -982.9), (564.6, -983), (562, -980.2), (562, -976.8), (564.4, -974.7), (567.2, -973)]
def neted(P, pas=1.):
    """Catmull-Rom centripet, citit la pas egal."""
    Q = [(2 * P[0][0] - P[1][0], 2 * P[0][1] - P[1][1])] + list(P) + [(2 * P[-1][0] - P[-2][0], 2 * P[-1][1] - P[-2][1])]
    o = []
    for i in range(1, len(Q) - 2):
        p = Q[i - 1:i + 3]; t = [0.]
        for a, b in zip(p, p[1:]): t.append(t[-1] + max(1e-6, math.dist(a, b)) ** .5)
        L = lambda a, b, ta, tb, u: tuple(((tb - u) * v + (u - ta) * w) / (tb - ta) for v, w in zip(a, b))
        for k in range(24):
            u = t[1] + (t[2] - t[1]) * k / 24
            A = [L(p[j], p[j + 1], t[j], t[j + 1], u) for j in range(3)]
            B = [L(A[j], A[j + 1], t[j], t[j + 2], u) for j in range(2)]
            o.append(L(B[0], B[1], t[1], t[2], u))
    l = LineString(o + [P[-1]]); n = max(1, round(l.length / pas))
    return [l.interpolate(i / n, normalized=True).coords[0] for i in range(n + 1)]
def paralel(P, d):
    """La d metri în dreapta mersului (x spre est, z spre sud)."""
    o = []
    for i, p in enumerate(P):
        a, b = P[max(0, i - 1)], P[min(len(P) - 1, i + 1)]; l = math.dist(a, b); o.append((p[0] - (b[1] - a[1]) / l * d, p[1] + (b[0] - a[0]) / l * d))
    return o
axa = neted(AXA); dus = paralel(axa, 1.6); intors = paralel(axa, -1.6)[::-1]
bucla = neted([dus[-1]] + BUCLA + [intors[0]])

# ---------------------------------------------------------------- locurile de parcare
locuri, linii = [], []
def rand(nume, a, b, sus, adanc=5., pas=2.5, T=True):
    """Șir de locuri: bordura din fața botului merge de la a la b, locurile se întind spre `sus` (vector) dinspre ea."""
    L = math.dist(a, b); n = int(L / pas + .05); u = ((b[0] - a[0]) / L, (b[1] - a[1]) / L); l = math.hypot(*sus); v = (sus[0] / l, sus[1] / l)
    for i in range(n + 1):
        p = (a[0] + u[0] * pas * i, a[1] + u[1] * pas * i); q = (p[0] + v[0] * adanc, p[1] + v[1] * adanc); linii.append((*p, *q, .11))
        if T: linii.append((q[0] - u[0] * .28, q[1] - u[1] * .28, q[0] + u[0] * .28, q[1] + u[1] * .28, .11))
        if i < n:
            m = pas * (i + .5); c = (a[0] + u[0] * m + v[0] * (adanc / 2 + .1), a[1] + u[1] * m + v[1] * (adanc / 2 + .1))
            locuri.append({'rand': nume, 'x': round(c[0], 2), 'z': round(c[1], 2), 'a': round(math.atan2(-v[1], v[0]), 3)})
pe = lambda A, B, t: (A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t)
NV = ((412.2, -820.3), (436, -858.7)); rand('nord-vest', pe(*NV, .1), pe(*NV, .9), (.85, .527))
rand('insula de vest, apus', (444.1, -810), (444.1, -837.6), (-1, 0)); rand('insula de vest, răsărit', (445.9, -810), (445.9, -837.6), (1, 0))
rand('insula de est, apus', (462.1, -810), (462.1, -835.1), (-1, 0)); rand('insula de est, răsărit', (463.9, -810), (463.9, -835.1), (1, 0))
rand('lângă baschet', (479.6, -806.6), (479.6, -836.7), (-1, 0))
N0, N1 = (461.1, -865.9), (557.5, -871.); nx = lambda x: (x, N0[1] + (N1[1] - N0[1]) * (x - N0[0]) / (N1[0] - N0[0]))
rand('nord, apus', nx(463), nx(473.1), (.053, 1)); rand('nord, mijloc', nx(476.4), nx(515), (.053, 1)); rand('nord, răsărit', nx(520), nx(557.6), (.053, 1))
rand('la nord de baschet', (480, -838.0), (510.3, -839), (-.03, -1))
S0, S1 = (525.8, -850.1), (566.4, -853.5); rand('lângă fotbal', pe(S0, S1, .06), pe(S0, S1, .99), (.083, -1))
E0, E1 = (578.4, -859.2), (614.4, -863.1); rand('lângă tenis, apus', pe(E0, E1, .03), pe(E0, E1, .6), (-.11, -1)); rand('lângă tenis, răsărit', pe(E0, E1, .73), pe(E0, E1, .955), (-.11, -1))
rand('lac, nord', (600, -901), (613.2, -902.4), (-.1, 1)); rand('lac, apus', (589.7, -878.6), (593.2, -893.6), (1, 0), 4.6)
rand('lac, răsărit', (620.7, -873.5), (621.5, -896.5), (-1, 0)); rand('lac, mijloc apus', (605.8, -874.8), (605.8, -888.6), (-1, 0), 4.7, 2.7, False); rand('lac, mijloc răsărit', (605.8, -874.8), (605.8, -888.6), (1, 0), 4.7, 2.7, False)
linii.append((605.8, -874.8, 605.8, -888.3, .12))
drL = [p for p in paralel(axa, 3.3 + 4.8) if -911 < p[1] < -894.5]; rand('lângă terasă', drL[0], drL[-1], (-1, -.03), 4.8)
# parcarea de sus are marcajele în src/scene/padure.js; aici numai locurile
def sus(nume, L, bot):
    for (a, b), (c, d) in zip(L, L[1:]):
        P = [la(*a), la(*b), la(*c), la(*d)]; m = (sum(p[0] for p in P) / 4, sum(p[1] for p in P) / 4); f, s = ((la(*a), la(*b)) if bot == 0 else (la(*b), la(*a))); v = (f[0] - s[0], f[1] - s[1])
        locuri.append({'rand': nume, 'x': round(m[0], 2), 'z': round(m[1], 2), 'a': round(math.atan2(v[1], -v[0]), 3)})
ax = lambda s, o=0: -8.75 - .13 * s + o
sus('sus, la restaurantul de piatră', [((8.1 + u * .991 + .02, 8.8 - u * .132 - .55), (8.1 + u * .991 - .62, 8.8 - u * .132 - 5.35)) for u in (-.6 - i * 2.75 for i in range(7))], 0)
sus('sus, mijloc', [((s, ax(s)), (s - .7, ax(s, 4.9))) for s in (10 - i * 2.75 for i in range(1, 13))], 0)
sus('sus, la gardul sălii albe', [((s, -19.9 - .13 * s), (s - .5, -15.3 - .13 * s)) for s in (10 - i * 2.75 for i in range(13))], 0)
sus('sus, la nord', [((25.6, d), (21, d + .4)) for d in (-14 + i * 2.6 for i in range(11))], 0)

# lângă camionul de la restaurant drumul e îngust: benzile calcă rândul din mijloc, deci locurile atinse nu se dau nimănui
def masina(q, l=2.2, w=.85):
    x, z, a = q['x'], q['z'], q['a']; return Polygon([(x + u * math.cos(a) + v * math.sin(a), z - u * math.sin(a) + v * math.cos(a)) for u, v in ((l, w), (l, -w), (-l, -w), (-l, w))])
benzi = unary_union([LineString(P).buffer(.95) for P in (dus, bucla, intors)])
locuri = [q for q in locuri if q['rand'] != 'sus, mijloc' or not benzi.intersects(masina(q))]

# ---------------------------------------------------------------- dalele hărții
def inel(r):
    a = b = 0; o = []
    for i in range(0, len(r), 2): a += r[i]; b += r[i + 1]; o.append((a / 10, -b / 10))
    return o
def strat(k, n): return unary_union([Polygon(inel(p[0]), [inel(q) for q in p[1:]]).buffer(0) for p in D['t'][k].get(n, [])])
capsula = lambda P, r: LineString(P).buffer(r, 6)
drept = lambda x0, z0, x1, z1, r=.6: box(x0 + r, z0 + r, x1 - r, z1 - r).buffer(r, 4)
sus_ = [[(26, -22), (26, 11), (17, 12.5), (9, 10), (-17, 13), (-17, 8.2), (-26, 8.6), (-34, 10.8), (-58, 14.6), (-58, 8), (-42, 6), (-31, .5), (-28.5, -6), (-27, -15.6), (-5, -19.6), (8, -21.6), (12, -26)], [(26, -22), (12, -26), (14, -50), (27, -50)]]
drum = unary_union([LineString([p for p in axa if p[0] > 555]).buffer(3.3, cap_style=2), box(476, -837.9, 479.6, -805.8).buffer(.3), Polygon([drL[0], drL[-1]] + [(p[0] - 6, p[1]) for p in drL[::-1][:1] + drL[:1]])] + [Polygon([la(*p) for p in P]).buffer(.05) for P in sus_]
    + [Polygon([(580, -992), (603, -992), (603, -970.5), (593.7, -970.5), (593.7, -975), (580, -973.4)]), Polygon([(575, -945), (583.4, -945), (585, -929.5), (579, -927.5), (572, -938)])])
insule = unary_union([capsula([(445, -845), (445, -809.6)], .9), drept(442.4, -846.4, 447.6, -838.6), capsula([(463, -842.6), (463, -809.6)], .9), drept(460.4, -843.9, 465.6, -836.1),
    capsula([(427.2, -819.8), (428.6, -812.8), (437.5, -809.8)], 1.0), drept(473.5, -867.4, 476, -861.8), drept(515.4, -869.5, 519.6, -863.4), capsula([(560.9, -866.8), (561.2, -866.4)], .9),
    Polygon([la(*p) for p in [(-26.6, -15.9), (8, -21.8), (8, -22.6), (-26.6, -16.8)]])])
insule = insule.difference(LineString(axa).buffer(3))
T = {}
for k in DALE:
    i, j = map(int, k.split(',')); cel = box(i * CS, -(j + 1) * CS, (i + 1) * CS, -j * CS); ap = strat(k, 'water'); V = {n: strat(k, n) for n in D['t'][k] if n not in ('water',)}
    add = drum.intersection(cel).difference(ap); isl = insule.intersection(cel); N = {}
    pod = V['ped'].intersection(box(655.6, -911.6, 668.6, -888.8)) if k == '3,4' else Polygon()   # podețul e construit aparte, deasupra apei
    if not pod.is_empty: V['ped'] = V['ped'].difference(pod.buffer(.05)); V['water'] = ap.union(pod.buffer(.15).difference(V['park']))
    for n, g in V.items():
        g = g.union(add) if n == 'road' else g if n == 'water' else g.difference(add)
        if n == 'road': g = g.difference(isl)
        if n == 'park': g = g.union(isl)
        N[n] = g.buffer(-.04, join_style=2).buffer(.04, join_style=2) if n in ('road', 'park') else g
    T[k] = {}
    for n, g in N.items():
        E = []
        for p in getattr(g, 'geoms', [g]):
            if p.is_empty or p.geom_type != 'Polygon' or p.area < .15: continue
            p = orient(p.simplify(.04), -1 if Polygon(inel(D['t'][k][n][0][0])).exterior.is_ccw is False else 1); X = []
            for r in [p.exterior, *p.interiors]:
                C = [(round(x * 10), round(-z * 10)) for x, z in list(r.coords)[:-1]]; C = [c for q, c in enumerate(C) if c != C[q - 1]]
                if len(C) > 2: a = b = 0; e = []; [e.extend((x - (C[q - 1][0] if q else 0), y - (C[q - 1][1] if q else 0))) for q, (x, y) in enumerate(C)]; X.append(e)
            if X: E.append(X)
        if E: T[k][n] = E
r2 = lambda P: [[round(x, 2), round(z, 2)] for x, z in P]
sd = lambda x, z: (round(O[1] - z, 2), round(x - O[0], 2))
L = [[*sd(a, b), *sd(c, d), w] for a, b, c, d, w in linii]
with open(R + '/src/scene/padure_sol.js', 'w') as f:
    f.write('// Scris de tools/10_padure.py: dalele hărții cu marginile asfaltului de la Pădure și liniile locurilor de parcare. Nu se modifică de mână.\nexport const DALE_PADURE=' + json.dumps(T, separators=(',', ':')) + ';\nexport const LINII_PARCARE=' + json.dumps(L, separators=(',', ':')) + ';\n// s, d și unghiul pentru `obiecte`\nexport const LOCURI=' + json.dumps([[*sd(q['x'], q['z']), round((270 - math.degrees(q['a'])) % 360, 1)] for q in locuri], separators=(',', ':')) + ';\nexport const AX_PADURE=' + json.dumps([list(sd(*p)) for p in axa[::1]], separators=(',', ':')) + ';\n')
json.dump({'despre': 'Circuitul de la Pădure, în coordonatele jocului (x spre est, z spre sud, metri), puncte la circa 1 m. dus: de la răscruce spre parcarea de sus; intoarcere: bucla din parcarea de sus; intors: înapoi spre oraș. Se merge în ordinea dus, intoarcere, intors. a: unghiul mașinii parcate, cu botul la bordură, în convenția din COORDONARE.md (înainte = (-cos a, sin a)).',
           'sol': 0, 'latime': 6.6, 'viteza_km_h': 10, 'axa': r2(axa), 'dus': r2(dus), 'intoarcere': r2(bucla), 'intors': r2(intors), 'parcare': locuri,
           'adunare': [{'nume': 'parcarea de sus', 'x': 567, 'z': -962}, {'nume': 'parcarea mare', 'x': 454, 'z': -824}, {'nume': 'parcarea de lângă lac', 'x': 606, 'z': -882}]}, open(R + '/data/padure_tura.json', 'w'), ensure_ascii=False, separators=(',', ':'))
print(len(locuri), 'locuri', len(L), 'linii', os.path.getsize(R + '/src/scene/padure_sol.js') // 1024, 'KB')
# verificare: nicio bandă nu trece peste un loc de parcare, o insulă sau o clădire
B = [Polygon(inel(b[5])).buffer(0) for i, b in enumerate(D['b']) if i not in (2102, 2027) and abs(b[5][0] / 10 - 560) < 250 and abs(b[5][1] / 10 - 870) < 200]
for n, P in (('dus', dus), ('intoarcere', bucla), ('intors', intors)):
    c = LineString(P).buffer(.95)
    for q in locuri:
        if c.intersects(masina(q)): print('peste loc', n, q)
    if c.intersects(insule): print('peste insulă', n, c.intersection(insule).centroid)
    for b in B:
        if c.intersects(b): print('peste clădire', n, b.centroid)
