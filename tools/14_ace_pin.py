# Rămurica de pin: două mănunchiuri de ace lungi, pictate, cu harta lor de normale -> tex/frunze/pin.webp, pin_n.webp și varianta mică de telefon din m/
import math,random
from PIL import Image,ImageDraw
W,H=1536,768;random.seed(41)
col=Image.new('RGB',(W,H),(58,82,44));al=Image.new('L',(W,H),0);nor=Image.new('RGB',(W,H),(128,128,255));dc,da,dn=map(ImageDraw.Draw,(col,al,nor))
def linie(p,q,c,g):
    dx,dy=q[0]-p[0],q[1]-p[1];l=math.hypot(dx,dy) or 1;t=random.uniform(-.7,.7);n=(int(128+127*t*-dy/l),int(128-127*t*dx/l),int(128+127*math.sqrt(1-t*t)))
    for d,v in((dc,c),(da,255),(dn,n)):d.line([p,q],fill=v,width=g)
for k in(0,1):
    cx=W/4+k*W/2;T=[]
    def creanga(x,y,a,l,g):
        p=(x,y);n=int(l/14)
        for i in range(n):
            a+=random.uniform(-.05,.05);q=(p[0]+math.sin(a)*14,p[1]-math.cos(a)*14);T.append((p,q,a,g*(1-.5*i/n),i/n));p=q
    creanga(cx,H-2,random.uniform(-.06,.06),H*.62,15)
    for y,s in((.74,-1),(.58,1)):creanga(cx,H*y,s*random.uniform(.85,1.1),H*random.uniform(.34,.4),9)
    for p,q,a,g,t in T:linie(p,q,(86,64,44),max(4,int(g)))
    N=[]
    for p,q,a,g,t in T:
        for _ in range(6 if t>.35 else 1):
            s=random.choice((-1,1));u=a+s*random.uniform(.3,1.0)*(1.15-.55*t);l=random.uniform(105,160)*(.8+.3*t);N.append((q,u,l))
    random.shuffle(N)
    for q,u,l in N:
        v=random.uniform(.62,1.35);c=(int(60*v),int(86*v),int(46*v));m=(q[0]+math.sin(u)*l*.5,q[1]-math.cos(u)*l*.5);w=u+random.uniform(-.12,.12);e=(m[0]+math.sin(w)*l*.5,m[1]-math.cos(w)*l*.5)
        lo,hi=k*W/2+6,(k+1)*W/2-6
        if lo<e[0]<hi and e[1]>6:linie(q,m,c,4);linie(m,e,tuple(int(x*1.15) for x in c),3)
im=col.copy();im.putalpha(al);im.save('tex/frunze/pin.webp',quality=86);no=nor.convert('RGBA');no.save('tex/frunze/pin_n.webp',quality=80)
for n,i in(('pin',im),('pin_n',no)):i.resize((512,256),Image.LANCZOS).save(f'tex/frunze/m/{n}.webp',quality=82)
