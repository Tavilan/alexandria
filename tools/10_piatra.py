"""Texturile de zid de la Pădure, calculate de la zero: lespezi cu rost lat, bolovani colțuroși și șindrilă în solzi.
python3 tools/10_piatra.py  scrie tex/padure/{lespezi,bolovani,solzi}_{d,n}.webp (fără fotografii ca sursă)."""
import numpy as np,os
from PIL import Image
OUT=os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'tex','padure');os.makedirs(OUT,exist_ok=True)
def zgomot(N,r,oct=(6,12,24,48,96,192),k=.6):
    """zgomot neted care se repetă la margini"""
    s=np.zeros((N,N),np.float32);a=1;t=0;x=np.arange(N)/N
    for n in oct:
        G=r.random((n,n),dtype=np.float32);u=x*n;i=u.astype(int);f=u-i;f=(f*f*(3-2*f)).astype(np.float32);j=(i+1)%n
        A=G[i][:,i]*(1-f)+G[i][:,j]*f;B=G[j][:,i]*(1-f)+G[j][:,j]*f;s+=a*(A*(1-f[:,None])+B*f[:,None]);t+=a;a*=k
    return s/t
def normale(H,k):
    dx=(np.roll(H,-1,1)-np.roll(H,1,1))*k;dy=(np.roll(H,-1,0)-np.roll(H,1,0))*k;l=np.sqrt(dx*dx+dy*dy+1)
    return np.stack([-dx/l,dy/l,1/l],-1)*.5+.5
def salveaza(n,rgb,nor):
    Image.fromarray((np.clip(rgb,0,1)*255).astype(np.uint8)).save(f'{OUT}/{n}_d.webp',quality=82,method=6);Image.fromarray((np.clip(nor,0,1)*255).astype(np.uint8)).save(f'{OUT}/{n}_n.webp',quality=86,method=6)
def moale(H,p):
    for _ in range(p):H=(H*2+np.roll(H,1,0)+np.roll(H,-1,0)+np.roll(H,1,1)+np.roll(H,-1,1))/6
    return H
def celule(N,n,r,stramb,intins):
    """Voronoi neregulat: fiecare piatră are propria întindere și direcție, marginile sunt frânte de un zgomot mărunt"""
    v,u=np.mgrid[0:N,0:N].astype(np.float32)/N;wa=zgomot(N,r,(8,20,50,110),.62)-.5;wb=zgomot(N,r,(8,20,50,110),.62)-.5;u=u+wa*stramb/n;v=v+wb*stramb/n
    cx=(np.arange(n)[None]+.06+.88*r.random((n,n)))/n;cy=(np.arange(n)[:,None]+.06+.88*r.random((n,n)))/n;an=r.random((n,n))*np.pi;e=1+intins*r.random((n,n));mas=.82+.36*r.random((n,n))
    a=np.floor(u*n).astype(int);b=np.floor(v*n).astype(int);d1=np.full((N,N),9.,np.float32);d2=d1.copy();id=np.zeros((N,N),int);dx1=np.zeros((N,N),np.float32);dy1=dx1.copy()
    for q in range(-2,3):
        for w in range(-2,3):
            i=(a+w)%n;j=(b+q)%n;X=u-(cx[j,i]+np.floor((a+w)/n));Y=v-(cy[j,i]+np.floor((b+q)/n));c=np.cos(an[j,i]);s=np.sin(an[j,i]);P=(X*c+Y*s)/e[j,i];Q=-X*s+Y*c
            # distanță între rotund și colțuros: pietrele ies cu laturi drepte
            d=(.55*np.hypot(P,Q)+.45*np.maximum(np.abs(P),np.abs(Q))*1.12)*n/mas[j,i];m=d<d1;m2=~m&(d<d2);d2=np.where(m,d1,np.where(m2,d,d2));d1=np.where(m,d,d1);id=np.where(m,j*n+i,id);dx1=np.where(m,X*n,dx1);dy1=np.where(m,Y*n,dy1)
    return d2-d1,id,dx1,dy1
neted=lambda x,a,b:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def lin(h):h=h.lstrip('#');return np.array([int(h[i:i+2],16)/255 for i in(0,2,4)],np.float32)
def zid(nume,N,n,seed,stramb,intins,rost,moale_,pal,mortar,relief,tilt,bruma,k):
    r=np.random.default_rng(seed);e,id,dx,dy=celule(N,n,r,stramb,intins);M=n*n;t=zgomot(N,r);f=zgomot(N,r,(60,130,260,512),.75);g=zgomot(N,r,(4,9,18,40))
    s=neted(e+(f-.5)*.10,rost,rost+moale_);sus=neted(e,rost,rost+moale_*3.2)
    tx=(r.random(M)-.5)*2;ty=(r.random(M)-.5)*2;h0=r.random(M)
    # fiecare piatră: înălțime proprie, față înclinată, cioplituri
    ciob=np.abs(zgomot(N,r,(14,30,60),.7)-.5)*2
    H=s*(.42+.35*h0[id]+tilt*(tx[id]*dx+ty[id]*dy)+.30*sus+.55*(ciob-.25)*relief)+.22*f*relief*(.35+.65*s)
    H=moale(H,1);amb=np.clip((moale(H,18)-H)*1.5,-.4,.8)
    P=np.stack([lin(c) for c in pal]);c1=P[r.integers(0,len(pal),M)];v=(.80+.40*r.random(M))[:,None];C=(c1*v)[id]*(.66+.42*t+.26*f)[...,None]
    vene=neted(np.abs(zgomot(N,r,(10,26,52))-.5),.0,.05);C*=(.86+.14*vene)[...,None];lich=neted(g*f,.36,.46)*bruma;C=C*(1-lich[...,None])+lin('#c9c6ba')*lich[...,None]
    Mo=lin(mortar)*(.72+.34*t+.22*f)[...,None];ss=s[...,None];rgb=Mo*(1-ss)+C*ss;rgb*=(1-.75*np.clip(amb,-.12,.7))[...,None];rgb*=(1-.30*(1-sus)*s)[...,None]
    salveaza(nume,rgb,normale(H,k));return e
def solzi(N,nx,ny,seed):
    r=np.random.default_rng(seed);t=zgomot(N,r);f=zgomot(N,r,(100,220,420,640),.85);v,u=np.mgrid[0:N,0:N].astype(np.float32)/N;v=(1-v)*ny;u=u*nx
    A=np.full((N,N),-1.);R=np.zeros((N,N),int);E=np.zeros((N,N),np.float32)
    # rândul de deasupra acoperă: solzul coboară cu 0,55 dintr-un rând și are colțurile teșite
    for q in(0,1):
        row=np.floor(v).astype(int)+q;du=u+(row%2)*.5;col=np.floor(du).astype(int);x=np.abs(du-col-.5)*2;jos=-.60*(1-neted(x,.30,1.02));a=(v-row)-jos;ok=(a>=0)if q else np.ones((N,N),bool);A=np.where(ok,a,A);R=np.where(ok,(row%ny)*nx+col%nx,R);E=np.where(ok,x,E)
    w=r.random(nx*ny)[R];um=neted(A,0,.10);rost=neted(1-E,.0,.05)*1.;P=np.stack([lin(c) for c in('#8f5046','#874a41','#97574b','#8b4c45')])[r.integers(0,4,nx*ny)[R]]
    rgb=P*(.86+.26*w)[...,None]*(.74+.30*t+.24*f)[...,None]*(.50+.50*um)[...,None]*(.80+.20*rost)[...,None];g=r.random((N,N));rgb*=(.90+.20*g)[...,None];rgb+=(neted(A,.0,.05)*(1-neted(A,.05,.16)))[...,None]*.03
    H=um*.8-A*.42+f*.22+w*.12;salveaza('solzi',rgb,normale(moale(H,1),2.2))
if __name__=='__main__':
    zid('lespezi',1024,11,5,.62,.95,.065,.08,['#77756f','#8d857a','#6a6c6e','#9a8f7c','#7d7468','#83878a','#5f5f60','#a39a88'],'#b9b2a3',.55,.18,.25,2.6)
    zid('bolovani',1024,17,8,1.05,.9,.015,.16,['#a3a19a','#94928c','#b0ada4','#9b978d','#868684','#a8a294'],'#716e67',1.15,.55,.5,3.4)
    solzi(768,8,12,3)
