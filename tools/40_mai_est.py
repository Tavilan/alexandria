"""Strada 1 Mai, partea de est, după fotografii. Se rulează o dată, după 39_abatorului.py, și modifică data/oras.json: pomii care ar crește prin casele din scene pleacă (LB).
Fiecare rând: originea scenei x, z, azimutul cadrului, apoi dreptunghiurile u0, u1, v0, v1 ale caselor.
Rulare: python3 tools/40_mai_est.py"""
import json,math
F='data/oras.json';D=json.load(open(F));fac=D.setdefault('gradini',[])
if 'mai_est' in fac:raise SystemExit('făcut deja')
fac.append('mai_est')
LB=[(1333.8,-260.7,133.7,[(29, 48, 14, 26)]),
(1282.7,-211.8,133.7,[(28, 40, 10, 26.6)]),
(1231.2,-163.2,133.7,[(-17.6, -10.8, -13, 8.2)]),
(1117.3,-51.9,133.7,[(25, 38, -12.4, 9), (-46, -10.4, 12, 24), (-10.4, -6.2, -2.6, 1.7)]),
(1068.9,-0.3,133.7,[(8.4, 15, -0.5, 16), (-10.2, -4.2, -13.8, 8)]),
(1021.2,53.9,133.7,[(14.4, 24, -7.6, 0.9), (31, 43, 8, 20.6), (-34, -22, -2.6, 9.4)]),
(971.8,105.9,133.7,[(12, 25, -17, -6), (27, 37, -9, 1.6), (22, 37, 8.9, 20), (-41, -22.6, -1.6, 13.6), (-36, -21, -20, -9.6)]),
(925.4,158.5,133.7,[(23, 36, -5.7, 7.6), (17, 34, 9, 17), (15, 33, -21.4, -11.6), (-28, -16.6, -3.2, 5.6)]),
(880,213.2,133.7,[(13.4, 24, -5.4, 1.3), (13.7, 22, -12.2, -6.1), (17, 34, 2.2, 16), (-40, -25, 0.5, 11), (-29, -18.6, -12.6, -4)])]
def inz(X,Y):
    for x,z,az,L in LB:
        t=math.radians(az);s,k=math.sin(t),math.cos(t);u,v=(X-x)*s-(Y-z)*k,(X-x)*k+(Y-z)*s
        if any(a-.5<u<b+.5 and c-.5<v<e+.5 for a,b,c,e in L):return True
n=len(D['tr']);D['tr']=[t for t in D['tr'] if not inz(t[0]/10,-t[1]/10)];print('pomi scoși',n-len(D['tr']))
json.dump(D,open(F,'w'),separators=(',',':'),ensure_ascii=False)
