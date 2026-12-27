"""Strada Mihail Kogălniceanu, din spatele Prefecturii până la capăt, după fotografii. Se rulează o dată, după 33_kogalniceanu.py, și modifică data/oras.json și data/fise.json:
- pomii care ar crește prin casele și șantierul din scene pleacă (LB);
- gardurile din fișe care stau peste scenele străzii pleacă (ZO).
Rulare: python3 tools/34_kogalniceanu_sud.py"""
import json
F='data/oras.json';D=json.load(open(F));fac=D.setdefault('gradini',[])
if 'kogalniceanu_sud' in fac:raise SystemExit('făcut deja')
fac.append('kogalniceanu_sud')
LB=[(-108,73,4,23,6.6,27),(-158,109,-37.5,-11.6,-4,5),(-158,109,-30.5,-11.4,16.4,27),(-199,155,11,32.5,-7.4,3.6),(-199,155,20.6,38.4,9.6,23.6),(-199,155,24.4,38.6,28.4,43.6),(-199,155,-34.6,-11.2,5,15.2),(-250,206,18.6,36,10,19.6),(-250,206,-24.4,-9.4,11.6,20.8),(-250,206,-13,-7,23,32),(-288,255,21.6,36.6,-0.4,8),(-288,255,18.4,38,10,24),(-288,255,17.4,34.6,-9.6,0.3),(-288,255,-42.6,-10.8,-3.2,5.2),(-288,255,-32.6,-14.4,19.8,27.6),(-327,301,13.6,38,-12.4,-2.8),(-327,301,14.4,40.6,20,29.6),(-327,301,-34.6,-12.3,7,13.8),(-368,347,-24,-10.6,10,21.8),(-368,347,17,39,15,23.2),(-368,347,-31.2,-13,-8.4,1),(-368,347,18.8,42,25.7,38),(-408,392,-30.2,-13.6,-0.2,8.1),(-408,392,-34.4,-14.4,-14.2,-5.4),(-408,392,15,37.2,-0.9,7.2),(-408,392,15.6,35.7,9.3,17.3),(-408,392,-24.6,-13,22.4,31.6)]
ZO=[(-108,73,3,24,4,28),(-158,109,4,12.4,-14,28),(-158,109,-12,-2.6,-9,28),(-199,155,4,12.2,-9,36),(-199,155,-12,-2.8,-9,28),(-250,206,8,40,1,9.8),(-250,206,8,16.4,1,28),(-250,206,-34,1,1,9.8),(-250,206,-7.4,1,1,30),(-288,255,4,13.8,-9,28),(-288,255,-12.2,-2.6,-9,30),(-327,301,2.8,14.8,-9,30),(-327,301,-13.8,-3.8,-9,28),(-368,347,3.6,14.2,-9,28),(-368,347,-13.6,-3,-12,28),(-408,392,5.5,13.8,-9,28),(-408,392,-13,-1,-14,28)]
def inz(X,Y,L):
    for x,z,a,b,c,e in L:
        u,v=(X-x)*.7468+(Y-z)*.665,-(X-x)*.665+(Y-z)*.7468
        if a<u<b and c<v<e:return True
n=len(D['tr']);D['tr']=[t for t in D['tr'] if not inz(t[0]/10,-t[1]/10,LB)];print('pomi scoși',n-len(D['tr']))
json.dump(D,open(F,'w'),separators=(',',':'),ensure_ascii=False)
G='data/fise.json';f=json.load(open(G));n=len(f['f']);f['f']=[q for q in f['f'] if not inz((q[0]+q[2])/20,-(q[1]+q[3])/20,ZO)];print('garduri din fișe scoase',n-len(f['f']))
json.dump(f,open(G,'w'),separators=(',',':'),ensure_ascii=False)
