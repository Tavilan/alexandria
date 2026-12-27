"""Strada Aviator Colfescu, după fotografii. Se rulează o dată, după 36_unirii.py, și modifică data/oras.json: pomii care ar crește prin casele din scene pleacă (LB).
Fiecare rând: originea scenei x, z, azimutul cadrului, apoi dreptunghiurile u0, u1, v0, v1 ale caselor.
Rulare: python3 tools/37_aviator.py"""
import json,math
F='data/oras.json';D=json.load(open(F));fac=D.setdefault('gradini',[])
if 'aviator' in fac:raise SystemExit('făcut deja')
fac.append('aviator')
LB=[(11.2,162.8,131.68,[(-51,-15,-26,3.2),(9.4,43.4,14.6,29),(22.7,34,29,45)]),(-27.6,199,131.68,[(11.3,26,-5.1,3.8),(-28,-14.5,-11,2.6),(-38,-13.5,8,17),(11.6,34,8.2,16.6)]),
(-67.7,245.3,131.68,[(-27,-10.2,-6.5,10.2),(10.2,30,1.9,6.4),(10.2,25,11.5,20.5),(14,40,-22,-9.5),(32,45,-8,1),(-34,-20,-17,-9.6)]),
(-104.2,288.4,131.68,[(16.8,42.3,-23.1,19.1),(29.6,72,-2,16),(-32,-10.9,7.3,20),(-25,-11.4,-2.1,3.9),(-26,-14.4,-12.4,-3.2)]),(-142.6,329.5,131.68,[(14.8,32,-15.4,-5),(-36,-12.3,7,13.6),(27,37.5,-5,9.6)]),
(-183.2,374.9,131.68,[(12.7,42,4.7,17.6),(-44,-27,-13,-1.6),(15,21.2,-4.4,3)]),(-223.9,421,131.68,[(19,38,-11,-1),(20,33,2.8,14),(-37,-11.6,-2,3.6)]),
(-264.5,467,131.68,[(13,27,-14.2,-4.4),(27,36,-9,-4),(-28,-11.5,-11.2,1.9),(17,58,2.4,13)]),(-304.1,513.6,131.68,[(10.8,32,-5.8,3.5),(11.3,30,-13.6,-5.9),(-24,-11.2,1,7.4),(-23,-11.6,-16,-1.1)])]
def inz(X,Y):
    for x,z,az,L in LB:
        t=math.radians(az);s,k=math.sin(t),math.cos(t);u,v=(X-x)*s-(Y-z)*k,(X-x)*k+(Y-z)*s
        if any(a-.5<u<b+.5 and c-.5<v<e+.5 for a,b,c,e in L):return True
n=len(D['tr']);D['tr']=[t for t in D['tr'] if not inz(t[0]/10,-t[1]/10)];print('pomi scoși',n-len(D['tr']))
json.dump(D,open(F,'w'),separators=(',',':'),ensure_ascii=False)
