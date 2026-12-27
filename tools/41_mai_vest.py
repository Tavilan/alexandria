"""Strada 1 Mai, de la Cuza Vodă spre vest, după fotografii. Se rulează o dată, după 40_mai_est.py, și modifică data/oras.json: pomii care ar crește prin casele din scene pleacă (LB).
Fiecare rând: originea scenei x, z, azimutul cadrului, apoi dreptunghiurile u0, u1, v0, v1 ale caselor.
Rulare: python3 tools/41_mai_vest.py"""
import json,math
F='data/oras.json';D=json.load(open(F));fac=D.setdefault('gradini',[])
if 'mai_vest' in fac:raise SystemExit('făcut deja')
fac.append('mai_vest')
LB=[(832,274.2,133.7,[(9, 24, -22, -9.8), (6, 15, 10.5, 31), (-40, -16, 14.5, 42), (-31, -21.6, -26, -9.2)]),
(777.2,329.4,133.7,[(14.2, 26, -28, -13.7), (20, 34, -13.7, -3.4), (14, 24, 5, 17), (-20, -9.9, -4.1, 0.3), (-30, -15, -26, -14)]),
(682.5,434.9,133.7,[(15.6, 28, -14.4, -2.2), (-26, -14.3, -7.4, 0.25), (-33, -18, -25, -10.5)]),
(488,653.6,133.7,[(15.4, 30, -0.4, 10), (-31, -18.6, -9.4, 5.6)]),
(434.3,714.7,133.7,[(15, 30, -15, -3.2), (14.6, 30, -1.6, 7), (16, 34, 11, 19), (8.7, 11.2, -2.7, -0.2), (-28, -14.6, -3, 4.4), (-36, -14.6, 9, 16), (-35, -14.6, -14, -5)]),
(387.4,768.8,133.7,[(14.4, 37, -21, -3.8), (-26, -16.4, -12, -4.6), (14, 34, -38, -28)]),
(333.2,827.2,133.7,[(-27, -15.4, 1.2, 7.4), (-33, -16, 9, 20), (-29, -17, -8, -1), (-37, -19, -20.6, -11)]),
(286.5,880.8,133.7,[(17, 36, 5.5, 18), (19, 39, -17, -8), (-27, -13, -20, -9.6), (-42, -24, -7, 1)]),
(238.7,933.3,133.7,[(15.2, 31, 1.8, 10), (-26, -16.6, -2, 7.4), (-29, -15, -20, -11)])]
def inz(X,Y):
    for x,z,az,L in LB:
        t=math.radians(az);s,k=math.sin(t),math.cos(t);u,v=(X-x)*s-(Y-z)*k,(X-x)*k+(Y-z)*s
        if any(a-.5<u<b+.5 and c-.5<v<e+.5 for a,b,c,e in L):return True
n=len(D['tr']);D['tr']=[t for t in D['tr'] if not inz(t[0]/10,-t[1]/10)];print('pomi scoși',n-len(D['tr']))
json.dump(D,open(F,'w'),separators=(',',':'),ensure_ascii=False)
