"""Strada Vedea, după fotografii. Se rulează o dată, după 34_kogalniceanu_sud.py, și modifică data/oras.json: pomii care ar crește prin casele din scene pleacă (LB).
Fiecare rând: originea scenei x, z, azimutul cadrului, apoi u0, u1, v0, v1. Gardurile din fișe lipsesc prin `faraFise`.
Rulare: python3 tools/35_vedea.py"""
import json,math
F='data/oras.json';D=json.load(open(F));fac=D.setdefault('gradini',[])
if 'vedea' in fac:raise SystemExit('făcut deja')
fac.append('vedea')
M=(357,-695,41.68);A=(357,-695,0);C=(417.3,-695.5,0);K=(489.6,-696.5,0);P=(561.4,-701.1,0);R=(633.4,-706.1,-4);S=(692.6,-717.1,-16);B=(751.6,-733.8,-16);Z=(818.6,-747.2,-12);H=(925.4,-778.3,-18)
LB=[(M,-22.4,-12.8,-5.5,24.8),(M,-26,-14,27,34),(A,15.2,28.8,-9.6,-1.1),(A,16.4,36,8.4,24.4),(C,14.4,36,-16,-5),(C,13.6,28,-2.6,5.4),(C,13.6,26,-25.7,-17),(C,-31,-18,-14,-3.6),(C,-46,-27,5.5,15.5),(C,-26,-15.6,-38,-16.4),(C,-38,-19,14.6,29),(K,15,38,-13.4,3.6),(K,19,26,11.4,31),(K,24,44,32,39),(K,-34,-24,-40,-24),(P,14,31,-21.4,1.9),(P,-23.2,-12.4,-46.6,-18.6),(R,17,33,-20.4,4.9),(R,19.2,36,14.4,30),(S,-44,-23.6,-14,20),(S,18,30,3.3,10.8),(S,20,28,-16,-4.5),(B,14.6,30,-7,12),(B,14.4,30,24.6,62),(B,-42,-36,6,24),(Z,12,24.4,2,16.4),(H,-17.6,-6.9,-15,5.6)]
def inz(X,Y):
    for (x,z,az),a,b,c,e in LB:
        t=math.radians(az);s,k=math.sin(t),math.cos(t);u,v=(X-x)*s-(Y-z)*k,(X-x)*k+(Y-z)*s
        if a-.5<u<b+.5 and c-.5<v<e+.5:return True
n=len(D['tr']);D['tr']=[t for t in D['tr'] if not inz(t[0]/10,-t[1]/10)];print('pomi scoși',n-len(D['tr']))
json.dump(D,open(F,'w'),separators=(',',':'),ensure_ascii=False)
