"""Strada Abatorului, după fotografii. Se rulează o dată, după 38_mestesugari.py, și modifică data/oras.json: pomii care ar crește prin casele din scene pleacă (LB).
Fiecare rând: originea scenei x, z, azimutul cadrului, apoi dreptunghiurile u0, u1, v0, v1 ale caselor.
Rulare: python3 tools/39_abatorului.py"""
import json,math
F='data/oras.json';D=json.load(open(F));fac=D.setdefault('gradini',[])
if 'abatorului' in fac:raise SystemExit('făcut deja')
fac.append('abatorului')
LB=[(1582.1,790.3,131.68,[(8.2,33,12.2,18.8),(-30,-19,-3.6,4.4),(-34,-23,6.6,16.2),(-35,-24,-25,-9.6)]),
(1632.4,841.1,45.7,[(-23,-11.8,7.6,22),(10.8,17.2,10,24)]),
(1616.6,912,133.5,[(-28,-17.4,0.2,6),(-28,-15,-15.4,-9.2)]),
(1567.1,963.2,131.1,[(-30,-18.4,-4.2,6),(-42,-18,15.3,22.1)]),
(1516.7,1015.2,131.1,[(-62,-31.6,-22,-3.4)]),
(1470.7,1069.8,131.1,[(11.6,22,5.4,20)])]
def inz(X,Y):
    for x,z,az,L in LB:
        t=math.radians(az);s,k=math.sin(t),math.cos(t);u,v=(X-x)*s-(Y-z)*k,(X-x)*k+(Y-z)*s
        if any(a-.5<u<b+.5 and c-.5<v<e+.5 for a,b,c,e in L):return True
n=len(D['tr']);D['tr']=[t for t in D['tr'] if not inz(t[0]/10,-t[1]/10)];print('pomi scoși',n-len(D['tr']))
json.dump(D,open(F,'w'),separators=(',',':'),ensure_ascii=False)
