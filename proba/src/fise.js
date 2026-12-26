// Fațadele din restul orașului, după fișele pe clădire (data/fise.json): goluri de fereastră adevărate, soclu, ancadramente,
// jaluzele, gratii, firide de gaz și tencuială căzută. Ce nu scrie în fișă se alege după regulile de cartier.
import * as THREE from 'three';import {S} from './materiale.js';import {gol,antena,aer} from './fatade.js';
export const FISE={b:{},f:{}};
const V3=(p,y)=>new THREE.Vector3(p[0],y,p[1]),m=(c,k)=>c.map(v=>v*k),hex=h=>{const c=new THREE.Color(h);return[c.r,c.g,c.b]};
const alea=n=>{let a=(n*2654435761)>>>0;return()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const CAR=[.36,.115,.055],peste=(c,b)=>c.map((v,i)=>Math.min(2.2,.25+.75*v/b[i]));
export const perete=(f,c)=>{const k=f?.mat;return k==='caramida'?[S.CARAMIDA,f.c?peste(hex(f.c),CAR):[1,.8,.7]]:k==='bca'?[S.BETON,m(f.c?hex(f.c):[.62,.62,.6],1.3)]:k==='piatra'?[S.PIATRA,m(f.c?hex(f.c):[.5,.47,.42],1.5)]:k==='tabla'?[S.TABLA,m(hex(f.c||'#8f9496'),1.6)]:[S.TENCUIALA,f?.c?hex(f.c):c]};
// acoperișul: [material, culoare]
export const invelis=(a,L,c)=>{if(!a)return[L,c];const M={tabla:S.TABLA,tabla_tigla:S.TIGLA2,tigla:S.TIGLA,azbociment:S.TABLA}[a.mat]??(a.c?S.TABLA:L);if(!a.c)return[M,a.mat==='azbociment'?[.62,.60,.56]:M===L?c:M===S.TABLA?[.8,.8,.8]:[1,1,1]];const h=hex(a.c);return[M,M===S.TABLA?m(h,1.7):peste(h,[.42,.13,.06])]};
// ce are casa asta spre stradă; aceeași casă iese la fel de fiecare dată
export function chip(i,f,fl,w,H){const r=alea(i*17+3),g=f?.geam||{},vechi=f?.uz!==undefined?f.uz:Math.max(0,r()*1.25-.35),nou=vechi<.12,usa=f?.usa??(r()<.42&&w>7?'strada':'curte');const k=w<3.2?1:Math.max(1,Math.round((w-.7)/(g.tip==='late'?3.3:2.75))),n=Math.min(Math.max(1,Math.floor(w/1.35)),g.n?g.n+(usa==='strada'||usa==='poarta'?1:0):k),D=f?.decor;
  return{r,n,j:usa==='strada'?(n>2?1+(i%(n-2)):n-1):-1,usa,uz:vechi,late:g.tip==='late'||!g.tip&&r()<.25,ing:g.tip==='inguste',lemn:g.tip==='lemn'||!g.tip&&vechi>.45,jal:g.jal??(nou&&r()<.6||r()<.18),gratii:g.gratii??r()<.07,rama:g.rama?hex(g.rama):null,tamp:g.c?hex(g.c):null,
    anc:D?D.includes('ancadrament')||D.includes('stuc'):r()<.34,cor:D?D.includes('cornisa')||D.includes('stuc'):r()<.30,brau:D?D.includes('brau'):fl>1&&r()<.5,pil:D?D.includes('pilastri'):r()<.13,bos:D?D.includes('bosaje'):r()<.06,soclu:f?.soclu?hex(f.soclu):[[.36,.33,.29],[.50,.47,.42],[.27,.13,.09],[.33,.34,.35]][r()*4|0]}}
// tencuiala căzută: o pată neregulată prin care se vede cărămida
function pata(det,K,u,y,rx,ry,r,Lb,cb){const N=11,q=k=>{const a=k/N*6.2832,e=.62+.38*R[k%N];return V3(K.p(u+Math.cos(a)*rx*e,.008),Math.max(.42,y+Math.sin(a)*ry*e))},R=Array.from({length:N},r),c=V3(K.p(u,.008),y);for(let k=0;k<N;k++){const a=q(k),b=q(k+1);det.tri(c,a,b,Lb,cb,[u,y],[u+a.distanceTo(c)*Math.cos(k/N*6.28),a.y],[u+b.distanceTo(c)*Math.cos((k+1)/N*6.28),b.y])}}
// fața dinspre stradă a unei case
export function fatadaCasa(z,det,K,H,fl,C,L,c){const {w}=K,{r,n,j}=C,bw=w/n,fh=2.9,cj=m(c,.86),alb=C.rama||(C.r()<.6?[.80,.78,.72]:m(c,1.18).map(v=>Math.min(.95,v))),top=H;
  K.pan(z,-.03,w+.03,.035,0,.50,S.BETON,m(C.soclu,.8),C.soclu);z.quad(V3(K.p(-.03,.035),.5),V3(K.p(w+.03,.035),.5),V3(K.p(w+.03,-.05),.5),V3(K.p(-.03,-.05),.5),S.BETON,m(C.soclu,1.1));
  const gw=Math.min(C.late?2.0:C.ing?.85:1.22,bw-.38),gh=C.ing?1.72:1.42,sb=C.ing?.82:.98;
  for(let e=0;e<n;e++){const u=e*bw,u1=u+bw,g0=u+bw/2-gw/2,g1=g0+gw,orb=gw<.45;
    if(orb){K.pan(z,u,u1,0,.45,top,L,cj,c,undefined,.45);continue}
    K.pan(z,u,g0,0,.45,top,L,cj,c,undefined,.45);K.pan(z,g1,u1,0,.45,top,L,cj,c,undefined,.45);let y=.45;
    for(let q=0;q<fl;q++){if(e===j)continue;const ya=q*fh+sb,yb=Math.min(ya+gh,H-.2),sd=r();K.pan(z,g0,g1,0,y,ya,L,q?c:cj,c,undefined,y);y=yb;gol(z,det,K,g0,g1,ya,yb,0,c,()=>C.lemn?sd*.27:.31+sd*.68,{ad:.17});
      if(C.tamp){for(const s of[g0+.035,g1-.035])K.cut(det,s,(ya+yb)/2,-.14,.035,(yb-ya)/2,.03,S.VOPSEA,C.tamp);for(const s of[ya+.035,yb-.035])K.cut(det,(g0+g1)/2,s,-.14,gw/2,.035,.03,S.VOPSEA,C.tamp)}
      if(C.anc){for(const s of[g0-.07,g1+.07])K.cut(det,s,(ya+yb)/2,.012,.075,(yb-ya)/2+.02,.03,S.TENCUIALA,alb);K.cut(det,(g0+g1)/2,yb+.09,.02,gw/2+.19,.075,.045,S.TENCUIALA,alb);if(C.cor)K.cut(det,(g0+g1)/2,yb+.19,.05,gw/2+.25,.03,.08,S.TENCUIALA,alb)}
      if(C.jal&&sd<.7){const h=(yb-ya)*(.12+sd*1.1),cu=C.tamp||[.72,.71,.68];K.pan(det,g0+.03,g1-.03,-.09,yb-h,yb,S.VOPSEA,cu,cu);K.cut(det,(g0+g1)/2,yb-.08,-.05,gw/2,.08,.06,S.VOPSEA,cu);for(let a=yb-h+.05;a<yb-.16;a+=.055)K.cut(det,(g0+g1)/2,a,-.088,gw/2-.03,.004,.004,S.VOPSEA,m(cu,.6))}
      if(C.gratii&&!q){for(let a=g0+.08;a<g1;a+=.13)K.cut(det,a,(ya+yb)/2,.03,.008,(yb-ya)/2+.04,.008,S.VOPSEA,[.06,.06,.06]);for(const a of[ya+.1,(ya+yb)/2,yb-.1])K.cut(det,(g0+g1)/2,a,.03,gw/2+.04,.01,.01,S.VOPSEA,[.06,.06,.06])}
      if(C.uz>.3)for(const s of[g0-.01,g1-.13])if(r()<.7)K.pan(det,s,s+.14,.006,Math.max(.5,ya-.8),ya-.02,L,m(c,.92),m(c,.55),undefined,ya-.8);
      if(sd>.86)aer(z,det,K,g1+.35<w-.4?g1+.45:g0-.45,ya+gh-.1,.02,r)}
    K.pan(z,g0,g1,0,y,top,L,y<1?cj:c,c,undefined,y)}
  if(C.pil||C.bos)for(const e of[.16,w-.16])if(C.bos)for(let y=.55;y<H-.3;y+=.44)K.cut(det,e+(e<1?.04:-.04)*(Math.round(y/.44)%2),y+.19,.01,.2,.185,.04,S.TENCUIALA,alb);else K.cut(det,e,H/2+.2,.01,.17,H/2-.25,.05,S.TENCUIALA,alb);
  if(C.brau&&fl>1)K.cut(det,w/2,fh+.18,.01,w/2,.10,.05,S.TENCUIALA,alb);
  if(C.cor){K.cut(det,w/2,H-.20,.02,w/2+.02,.12,.06,S.TENCUIALA,alb);K.cut(det,w/2,H-.05,.06,w/2+.05,.05,.11,S.TENCUIALA,alb)}
  // apa sărită din trotuar și igrasia urcă din soclu
  if(C.uz>.12)for(let u=0;u<w-.3;){const l=.6+r()*1.8,e=Math.min(w,u+l);K.pan(det,u,e,.004,.5,.72+r()*.8*C.uz,L,m(c,.70),c,undefined,.5);u=e}
  if(C.uz>.42){const N=Math.round(w*C.uz*.5);for(let k=0;k<N;k++){const jos=r()<.75;pata(det,K,.5+r()*(w-1),jos?.6+r()*.35:H-.5-r()*.5,.25+r()*.75*C.uz,.18+r()*.45*C.uz,r,r()<.7?S.CARAMIDA:S.BETON,r()<.7?[.95,.78,.7]:[.55,.53,.49])}}
  // firida galbenă de gaz, contorul și țeava pe sub ferestre
  if(r()<.55){const u=r()<.5?.45:w-.45,gb=[.70,.45,.03],a=r()<.5;K.cut(det,u,.95,.09,.24,.30,.10,S.VOPSEA,a?[.72,.71,.66]:gb);K.cut(det,u,.32,.09,.016,.32,.016,S.VOPSEA,gb);if(r()<.5){K.cut(det,w/2,H-.42,.05,w/2-.4,.014,.014,S.VOPSEA,gb);K.cut(det,u,(H+.85)/2,.05,.014,(H-1.6)/2,.014,S.VOPSEA,gb)}}
  if(r()<.4)K.cut(det,r()<.5?.95:w-.95,1.75,.06,.17,.24,.07,S.VOPSEA,[.62,.62,.60]);if(r()<.18)antena(det,K,r()<.5?.5:w-.5,H-.55,0,r);
  if(w>4)K.cut(det,Math.min(w-.5,(C.j<0?.5:(C.j+.5)*bw+.9)),2.05,.03,.13,.085,.012,S.VOPSEA,[.03,.07,.30])}
// triunghiul dintre cele două ape, pe capetele acoperișului
export function timpan(z,det,R,y,as,L,c,f,r){const C=Math.cos(R.ang),s=Math.sin(R.ang),V=(a,h,b)=>new THREE.Vector3(R.cx+a*C+b*s,h,R.cz-a*s+b*C);for(const e of[-1,1]){const p=[V(e*R.hx,y,R.hz),V(e*R.hx,y,-R.hz),V(e*R.hx,y+as*.95,0)];z.tri(...(e>0?p:[p[1],p[0],p[2]]),L,c,[0,y],[R.hz*2,y],[R.hz,y+as]);if(R.hz>2.2){const q=V(e*(R.hx+.02),y+as*.36,0);det.cutie(q.x,q.y,q.z,R.ang+1.5708,.36,.30,.03,S.VOPSEA,[.70,.68,.62]);det.cutie(V(e*(R.hx+.05),0,0).x,q.y,V(e*(R.hx+.05),0,0).z,R.ang+1.5708,.29,.23,.02,S.VOPSEA,[.05,.06,.07])}}}
