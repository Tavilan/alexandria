"""Harta mare a jocului: baza Sentinel-2 (Copernicus, 10 m/pixel, 8 iunie 2025), stilizată, cu străzile, casele și copacii din data/oras.json desenate deasupra.
Folosire: python3 tools/8_harta_satelit.py s2.npy   (s2.npy: 3x1050x1200, B04/B03/B02, 4 m/pixel, colțul NV la x=-2400, y=1800)"""
import json,sys,random,numpy as np
from PIL import Image,ImageDraw,ImageFilter,ImageChops
S=2;W,H=4800*S,4200*S
D=json.load(open('data/oras.json'));X=lambda v:(v/10+2400)*S;Y=lambda v:(1800-v/10)*S
o=np.load(sys.argv[1]);v=np.clip(o/np.array([2500,2250,2050])[:,None,None],0,1)**(1/1.8);v=v.transpose(1,2,0)
g=v.mean(2,keepdims=True);v=np.clip(g+(v-g)*1.12,0,1);v=np.clip((v-.5)*1.0+.43,0,1)*np.array([1.0,1.0,.94])
im=Image.fromarray((v*255).astype('uint8')).resize((W,H),Image.BICUBIC)
rn=np.random.default_rng(3);z=np.zeros((H//4,W//4),np.float32)
for k,a in((1,5),(4,5),(16,6)):
    q=rn.normal(0,1,(H//4//k+1,W//4//k+1)).astype(np.float32);z+=np.asarray(Image.fromarray(q).resize((W//4,H//4),Image.BICUBIC))*a
zg=Image.fromarray(np.clip(128+z,0,255).astype('uint8')).resize((W,H),Image.BICUBIC);im=ImageChops.overlay(im.filter(ImageFilter.GaussianBlur(1)),Image.merge('RGB',(zg,)*3));CM=Image.new('L',(W//8,H//8),0);cd=ImageDraw.Draw(CM)
for b in D['b']:
    x,y=X(b[5][0])/8,Y(b[5][1])/8;cd.ellipse([x-9,y-9,x+9,y+9],fill=170)
CM=CM.filter(ImageFilter.GaussianBlur(4)).resize((W,H),Image.BILINEAR);im=Image.composite(ImageChops.overlay(Image.new('RGB',(W,H),(116,124,82)),Image.merge('RGB',(zg,)*3)),im,CM);d=ImageDraw.Draw(im)
def inel(r):
    a=b=0;P=[]
    for i in range(0,len(r),2):a+=r[i];b+=r[i+1];P.append((X(a),Y(b)))
    return P
strat={'park':(104,132,62),'wood':(62,92,44),'verge':(112,134,70),'ground':None,'pitch':(92,146,74),'track':(170,92,70),'water':(74,104,112),'walk':(176,170,160),'ped':(214,205,192),'bici':(92,86,86),'road':(98,98,100),'farm':None,'rail':(132,122,112)}
for n in['park','wood','verge','pitch','track','water','walk','ped','bici','road','rail']:
    m=Image.new('L',(W,H),0);dm=ImageDraw.Draw(m)
    for t in D['t'].values():
        for p in t.get(n,[]):
            dm.polygon(inel(p[0]),fill=255)
            for q in p[1:]:dm.polygon(inel(q),fill=0)
    c=Image.new('RGB',(W,H),strat[n]);
    if n in('park','wood','verge','water'):c=Image.blend(c,im,.35);
    c=ImageChops.overlay(c,Image.merge('RGB',(zg,)*3));im.paste(c,(0,0),m)
d=ImageDraw.Draw(im)
def drum(e):
    A,B=D['n'][e[0]],D['n'][e[1]];q=e[4];return[(X(A[0]),Y(A[1]))]+[(X(q[i]),Y(q[i+1])) for i in range(0,len(q),2)]+[(X(B[0]),Y(B[1]))]
for e in D['e']:
    if e[2]<3:d.line(drum(e),fill=(226,224,214),width=1)
for r in D['rail']:
    P=[(X(r[i]),Y(r[i+1])) for i in range(0,len(r),2)];d.line(P,fill=(118,108,98),width=9);d.line(P,fill=(70,64,60),width=3)
for a,b,c,e,*_ in D['f']:d.line([(X(a),Y(b)),(X(c),Y(e))],fill=(120,112,100),width=1)
# umbre, apoi copaci joși, clădiri, copaci
um=Image.new('L',(W,H),0);du=ImageDraw.Draw(um);C=[]
for b in D['b']:
    P=inel(b[5]);h=max(2.6,b[1]/10 if b[0]!=7 else 2.4);k=min(h,40)*S*.62;C.append((b,P,h))
    for i in range(6):du.polygon([(x-k*i/5*.72,y-k*i/5) for x,y in P],fill=120)
for x,y,t,s,*_ in D['tr']:
    r=(2.6 if t in(0,5,7) else 2 if t!=3 else 1.5)*s/100*S*1.15;X0,Y0=X(x)-r*1.3,Y(y)-r*1.8;du.ellipse([X0-r,Y0-r,X0+r,Y0+r],fill=95)
um=um.filter(ImageFilter.GaussianBlur(1.2));im=Image.composite(Image.new('RGB',(W,H),(22,26,38)),im,um);d=ImageDraw.Draw(im)
TIG=[(168,88,62),(150,76,54),(178,104,74),(132,70,54),(120,84,70),(148,140,132),(112,112,114),(96,62,52)];BIT=[(142,138,132),(120,118,116),(160,154,146),(104,102,102)]
def um2(c,k):return tuple(int(max(0,min(255,q*k))) for q in c)
for b,P,h in sorted(C,key=lambda q:q[2]):
    r=random.Random(b[5][0]*7+b[5][1]);u=b[0]
    if u in(0,7) or (u==1 and len(P)<9 and h<8):
        c=r.choice(TIG if u==0 else TIG[3:]+BIT);d.polygon(P,fill=c)
        n=len(P);cx=sum(p[0] for p in P)/n;cy=sum(p[1] for p in P)/n
        if n==4:
            L=[((P[i][0]-P[i-1][0])**2+(P[i][1]-P[i-1][1])**2)**.5 for i in range(4)];j=1 if L[1]<L[2] else 2 # laturile scurte
            A,B=[((P[(j-1+q)%4][0]+P[(j+q)%4][0])/2,(P[(j-1+q)%4][1]+P[(j+q)%4][1])/2) for q in(0,2)]
            A=(A[0]*.75+B[0]*.25,A[1]*.75+B[1]*.25);B=(B[0]*.75+A[0]*.25,B[1]*.75+A[1]*.25);E=[P[(j-1)%4],P[j%4],P[(j+1)%4],P[(j+2)%4]]
            for F in([E[0],E[1],A],[E[1],E[2],B,A],[E[2],E[3],B],[E[3],E[0],A,B]):
                x=sum(p[0] for p in F)/len(F)-cx;y=sum(p[1] for p in F)/len(F)-cy;l=(x*x+y*y)**.5 or 1;d.polygon(F,fill=um2(c,1+.26*(x*.55+y*.83)/l))
        else:d.line(P+[P[0]],fill=um2(c,1.18),width=1)
    else:
        c=r.choice(BIT);d.polygon(P,fill=c,outline=um2(c,1.4));d.line(P+[P[0]],fill=um2(c,1.35),width=2)
        x0,x1=min(p[0] for p in P),max(p[0] for p in P);y0,y1=min(p[1] for p in P),max(p[1] for p in P)
        m=Image.new('L',(int(x1-x0)+2,int(y1-y0)+2),0);ImageDraw.Draw(m).polygon([(x-x0,y-y0) for x,y in P],fill=255);m=m.filter(ImageFilter.MinFilter(7)) if min(m.size)>16 else None
        if m:
            q=Image.new('RGB',m.size,c);dq=ImageDraw.Draw(q)
            for _ in range(int((x1-x0)*(y1-y0)/900)+1):
                a,e=r.uniform(0,x1-x0),r.uniform(0,y1-y0);w=r.uniform(2,6);dq.rectangle([a,e,a+w,e+w],fill=um2(c,r.choice([.7,1.25,1.35])))
            im.paste(q,(int(x0),int(y0)),m)
LV=[(74,104,48),(120,144,84),(48,78,46),(92,124,56),(98,128,58),(70,98,46),(112,58,58),(72,104,46),(84,116,48)]
for x,y,t,s,*_ in D['tr']:
    r=random.Random(x*3+y);R=(2.7 if t in(0,5,7) else 2.1 if t!=3 else 1.5)*s/100*S*1.15;c=um2(LV[t],r.uniform(.86,1.14));px,py=X(x),Y(y);d.ellipse([px-R,py-R,px+R,py+R],fill=um2(c,.78));d.ellipse([px-R*.7+R*.2,py-R*.7+R*.25,px+R*.7+R*.2,py+R*.7+R*.25],fill=c);d.ellipse([px-R*.1,py,px+R*.6,py+R*.65],fill=um2(c,1.2))
im=im.resize((4800,4200),Image.LANCZOS);im.save('data/harta.webp',quality=80,method=5);im.resize((2400,2100),Image.LANCZOS).save('data/harta_mica.webp',quality=78,method=5)
im.crop((2100,1300,3300,2200)).save('/tmp/h1.png');im.resize((1200,900),Image.LANCZOS).save('/tmp/h0.png')
