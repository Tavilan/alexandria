// Clădiri cunoscute refăcute după fotografii, cu goluri adevărate: banca de pe strada Dunării, vila cu țiglă de lângă ea,
// aripile Finanțelor și biserica Sfinții Apostoli. Măsurile vin din contururile hărții și din proporțiile din poze.
import * as THREE from 'three';import {S} from './materiale.js';import {corp,latura} from './fatade.js';import {geam} from './crinuri.js';import {FISE} from './fise.js';
const V=(p,y)=>new THREE.Vector3(p[0],y,p[1]),m=(c,k)=>c.map(v=>v*k);
// conturul clădirii, întors astfel încât normala laturilor să iasă din clădire
export function contur(b){let x=0,y=0,A=0;const P=[];for(let k=0;k<b[5].length;k+=2){x+=b[5][k];y+=b[5][k+1];P.push([x/10,-y/10])}P.forEach((p,i)=>{const q=P[(i+1)%P.length];A+=p[0]*q[1]-q[0]*p[1]});return A>0?P.reverse():P}
const laturi=P=>P.map((p,i)=>latura(p,P[(i+1)%P.length]));
// gol în zid: glafuri, geam cu montanți și, dacă e cazul, boltă turtită. o: {ad,ram,st,pas,oriz,arc,L}
function ochi(z,det,K,u0,u1,y0,y1,c,o={}){const ad=o.ad??.25,q=(u,n,y)=>V(K.p(u,n),y),L=o.L??S.TENCUIALA,g=m(c,.72);
  z.quad(q(u0,0,y0),q(u0,-ad,y0),q(u0,-ad,y1),q(u0,0,y1),L,g);z.quad(q(u1,-ad,y0),q(u1,0,y0),q(u1,0,y1),q(u1,-ad,y1),L,g);z.quad(q(u0,-ad,y1),q(u1,-ad,y1),q(u1,0,y1),q(u0,0,y1),L,m(c,.5));z.quad(q(u0,0,y0),q(u1,0,y0),q(u1,-ad,y0),q(u0,-ad,y0),L,m(c,.95));
  geam(z,det,K,u0,u1,-ad,y0,y1,o.pas||.9,o.ram||[.09,.09,.10],o.st||[.04,.055,.07],o.oriz||[]);
  if(o.arc){const N=12,w=u1-u0,f=t=>y1-o.arc+o.arc*Math.sqrt(Math.max(0,1-(2*t-1)**2));for(let i=0;i<N;i++){const a=i/N,e=(i+1)/N;z.quad(q(u0+a*w,.003,f(a)),q(u0+e*w,.003,f(e)),q(u0+e*w,.003,y1+.01),q(u0+a*w,.003,y1+.01),L,c);z.quad(q(u0+a*w,-ad,f(a)),q(u0+e*w,-ad,f(e)),q(u0+e*w,0,f(e)),q(u0+a*w,0,f(a)),L,m(c,.55))}}}
// perete pe travee: T=[{w,g:[[jumătate de lățime,y0,y1,opțiuni]…]}…]; plinul se face în jurul golurilor
function travee(z,det,K,T,y0,y1,L,c){const s=T.reduce((a,t)=>a+t.w,0),k=K.w/s;let u=0;for(const t of T){const u1=u+t.w*k,um=(u+u1)/2;if(!t.g?.length){K.pan(z,u,u1,0,y0,y1,L,m(c,.9),c);u=u1;continue}
    let y=y0;const G=[...t.g].sort((a,b)=>a[1]-b[1]);for(const [h,a,b,o] of G){K.pan(z,u,u1,0,y,a,L,m(c,.92),c);K.pan(z,u,um-h,0,a,b,L,c,c);K.pan(z,um+h,u1,0,a,b,L,c,c);ochi(z,det,K,um-h,um+h,a,b,c,{L,...o});y=b}K.pan(z,u,u1,0,y,y1,L,c,c);u=u1}}
const acoperis=(z,P,y,h,c,L=S.TENCUIALA)=>{z.plan([[...P].reverse()],y,S.BITUM,[1,1,1]);laturi(P).forEach(K=>{K.pan(z,0,K.w,0,y,y+h,L,c);K.cut(z,K.w/2,y+h,-.12,K.w/2+.1,.05,.2,S.TABLA,[.5,.48,.45])})};

// banca: placaj deschis, trei travee cu bolți turtite și intrare adâncă, scară lată de piatră gri
corp[6706]=(z,det,b)=>{const P=contur(b),C=[1.62,1.56,1.44],H=12.8,R=[.13,.10,.09],AB=[.42,.68,.86];laturi(P).forEach(K=>{const fata=K.w>16&&K.p(0,1)[0]<K.p(0,0)[0]&&K.p(0,1)[1]>K.p(0,0)[1];
    K.pan(z,0,K.w,.05,0,.6,S.PIATRA,[.6,.58,.55]);
    if(fata){const sus=[.98,9.7,11.2,{ram:R,pas:1}],ing=[[.62,1.6,3.9,{ram:R}],[.62,5.4,8.1,{ram:R}],sus],mare=[[1.42,1.2,4.05,{ad:2.2,ram:[.12,.12,.13],pas:1.4}],[1.36,5.05,8.35,{ram:R,arc:.72,pas:.9,oriz:[7.2]}],sus];
      travee(z,det,K,[{w:3.7,g:ing},{w:3.8,g:mare},{w:3.8,g:mare},{w:3.8,g:mare},{w:3.7,g:ing}],.6,H,S.PIATRA,C);
      K.cut(z,K.w/2,9.0,.05,K.w/2+.05,.10,.12,S.PIATRA,m(C,.9));for(let i=1;i<4;i++)K.cut(z,K.w*(3.7+3.8*(i-.5))/18.8,4.52,.10,1.62*K.w/18.8,.42,.10,S.VOPSEA,AB);
      for(let i=0;i<7;i++){const h=(1.2-i*.17)/2;K.cut(z,K.w/2,h,.3+i*.38,K.w*.36,h,.22+(i?0:.3),S.PIATRA,[.8,.8,.81])}for(const e of[-1,-.33,.33,1])for(const [n,y] of[[.4,1.75],[2.6,.85]])K.cut(det,K.w/2+e*K.w*.34,y,n,.03,.5,.03,S.VOPSEA,[.75,.76,.78])}
    else if(K.w>7){const n=Math.max(2,Math.round(K.w/3.9)),g=j=>[[.55,1.6,3.6,{ram:R}],[j%3===1?1.1:.6,5.3,8,{ram:R,arc:j%3===1?.6:0}],[.9,9.7,11.1,{ram:R}]];travee(z,det,K,Array.from({length:n},(_,j)=>({w:1,g:g(j)})),.6,H,S.PIATRA,C);K.cut(z,K.w/2,9.0,.05,K.w/2+.05,.10,.12,S.PIATRA,m(C,.9))}
    else K.pan(z,0,K.w,0,.6,H,S.PIATRA,m(C,.9),C)});acoperis(z,P,H,.7,C,S.PIATRA)};

// vila cu un nivel de pe colț: parter înalt, brâu gri sub streașină, ferestre înguste cu tâmplărie roșiatică, pridvor cu arcade
let ape=null;export const cuApe=f=>{ape=f};
corp[6705]=(z,det,b)=>{const P=contur(b),C=[1.0,.985,.95],G=[.42,.42,.45],R=[.42,.09,.06],H=5.7,T=[1.0,.66,.50];laturi(P).forEach(K=>{K.pan(z,0,K.w,.06,0,1.05,S.PIATRA,[.52,.50,.47]);
    const n=Math.round(K.w/2.5);if(K.w>3.4)travee(z,det,K,Array.from({length:n},()=>({w:1,g:[[.47,1.75,4.05,{ram:R,pas:.47,oriz:[3.2],arc:.22}]]})),1.05,4.75,S.TENCUIALA,C);else K.pan(z,0,K.w,0,1.05,4.75,S.TENCUIALA,C);
    K.pan(z,0,K.w,.03,4.75,H,S.TENCUIALA,G);K.cut(z,K.w/2,4.75,.05,K.w/2+.04,.07,.08,S.TENCUIALA,C);if(K.w>3.4)for(let i=0;i<n;i++)K.cut(det,(i+.5)*K.w/n,1.68,.08,.66,.06,.1,S.TENCUIALA,C)});
  // corpul mare și aripa joasă dinspre bancă, fiecare cu apele lui
  ape(z,{cx:-194.7,cz:-137.35,hx:7.1,hz:6.5,ang:-.712+Math.PI/2},H,4.8,S.TIGLA,T,.75);ape(z,{cx:-200.1,cz:-148.1,hx:7.7,hz:4,ang:-.712},H-.1,2.9,S.TIGLA,T,.6);
  // pridvorul de pe colțul dinspre intersecție
  const K=latura([-205,-134.9],[-198.2,-128.9]),u=K.w/2,D=2.5,W=3.1;K.cut(z,u,.5,D/2,W,.5,D/2,S.PIATRA,[.55,.53,.5]);for(let i=0;i<4;i++)K.cut(z,u,.12*(4-i),D+.18+i*.34,1.3,.12*(4-i),.2,S.PIATRA,[.6,.58,.55]);
  for(const e of[-1,-.36,.36,1]){const [x,y]=K.p(u+e*(W-.25),D-.28);z.strung(x,y,[[.26,1],[.26,1.2],[.17,1.3],[.16,3.1],[.27,3.35],[.27,3.5]],14,S.TENCUIALA,C)}
  const F=latura(K.p(u-W,D-.06),K.p(u+W,D-.06)),N=10,q=(t,n,y)=>V(F.p(t,n),y);for(const [a0,a1] of[[.25,2.0],[2.16,4.04],[4.2,5.95]])for(let i=0;i<N;i++){const f=t=>3.45+.8*Math.sqrt(Math.max(0,1-(2*t-1)**2)),x=i/N,y=(i+1)/N,l=a1-a0;for(const [n,s] of[[0,1],[-.34,0]]){const A=q(a0+x*l,n,f(x)),B=q(a0+y*l,n,f(y)),E=q(a0+y*l,n,4.75),I=q(a0+x*l,n,4.75);s?z.quad(A,B,E,I,S.TENCUIALA,C):z.quad(B,A,I,E,S.TENCUIALA,m(C,.7))}z.quad(q(a0+x*l,-.34,f(x)),q(a0+y*l,-.34,f(y)),q(a0+y*l,0,f(y)),q(a0+x*l,0,f(x)),S.TENCUIALA,m(C,.6))}
  for(const [x,h] of[[.12,.13],[2.08,.08],[4.12,.08],[6.08,.13]])F.cut(z,x,4.1,-.17,h,.65,.17,S.TENCUIALA,C);for(const e of[-1,1]){K.cut(z,u+e*(W-.12),4.35,D/2-.1,.12,.4,D/2,S.TENCUIALA,C);K.cut(z,u+e*(W-.1),1.45,D/2,.08,.42,D/2-.1,S.TENCUIALA,C);K.cut(z,u+e*(W+1.35)/2+e*.1,1.45,D-.12,(W-1.5)/2,.42,.08,S.TENCUIALA,C);K.cut(z,u+e*(W+1.35)/2+e*.1,1.9,D-.12,(W-1.5)/2+.05,.05,.13,S.TENCUIALA,R)}
  F.cut(z,W,5.2,-.17,W+.05,.45,.19,S.TENCUIALA,G);const c=K.p(u,D/2-.3);ape(z,{cx:c[0],cz:c[1],hx:W+.1,hz:D/2+.7,ang:K.ang},H,2.3,S.TIGLA,T,.55)};

// o aripă a Finanțelor: sticlă pe două niveluri între pilaștri, apoi un rând de ferestre și unul de ferestre mici, pătrate
export function aripa(z,det,a,b,H,c){const K=latura(a,b),n=Math.max(2,Math.round(K.w/4)),R=[.10,.09,.09];travee(z,det,K,Array.from({length:n},()=>({w:1,g:[[.8,.35,.95,{ram:R,ad:.3}],[1.35,1.9,7.7,{ram:R,ad:.45,pas:.9,oriz:[3.4,4.9,6.3],st:[.035,.05,.065]}],[1.15,8.8,10.7,{ram:R,pas:.8}],[.8,12.1,13.6,{ram:[.7,.7,.68],pas:.8}]]})),0,H,S.PIATRA,c);
  K.pan(z,0,K.w,.06,0,.3,S.PIATRA,m(c,.7));K.cut(z,K.w/2,1.45,.12,K.w/2,.12,.2,S.PIATRA,m(c,.9));for(let i=0;i<=n;i++)K.cut(z,Math.min(K.w-.32,Math.max(.32,i*K.w/n)),6.3,.18,.32,4.8,.32,S.PIATRA,m(c,1.06));for(let i=0;i<n;i++){const u=(i+.5)*K.w/n;for(const e of[-1,1])K.cut(det,u+e*.92,12.85,.05,.12,.98,.08,S.PIATRA,m(c,1.25));for(const y of[11.95,13.75])K.cut(det,u,y,.05,1.04,.12,.08,S.PIATRA,m(c,1.25));K.cut(z,u,8.25,.06,1.5,.42,.08,S.PIATRA,m(c,.96))}K.cut(z,K.w/2,11.25,.1,K.w/2,.12,.16,S.PIATRA,m(c,1.05))}
// locuri deschise în fața clădirilor cunoscute, unde harta punea copaci de stradă, și gardurile de fier ale bisericii
const LIBER=[[-222,-152,17],[-207,-131,17],[-196,-122,13],[-24,58,17],[-12,72,17],[0,84,15],[-62,58,14],[-44,48,14]];
export function curata(D){D.tr=D.tr.filter(t=>!LIBER.some(l=>Math.hypot(t[0]/10-l[0],-t[1]/10-l[1])<l[2]));for(const f of D.f)if([[-158,-304,38],[1375,-317,10]].some(q=>Math.hypot((f[0]+f[2])/20-q[0],-(f[1]+f[3])/20-q[1])<q[2])){f[4]=6;FISE.g.delete(f)}}

// clădirile publice crem de peste strada Ion Creangă: ferestre late în câmpuri adânci, nervuri de beton și cornișă
for(const [id,fl,H] of[[5494,4,15],[5495,3,13.2]])corp[id]=(z,det,b)=>{const P=contur(b),C=[1.0,.93,.74],N=[1.05,.99,.84],fh=(H-1.9)/fl;laturi(P).forEach((K,i)=>{const {w}=K,n=Math.max(1,Math.round(w/3.1)),bw=w/n;K.pan(z,0,w,.05,0,1.0,S.PIATRA,[.44,.42,.38],[.6,.57,.52]);
    if(w<7){K.pan(z,0,w,0,1.0,H,S.TENCUIALA,m(C,.88),C)}else travee(z,det,K,Array.from({length:n},()=>({w:bw,g:Array.from({length:fl},(_,f)=>[bw*.36,1.75+f*fh,1.75+f*fh+1.85,{ram:[.74,.74,.72],st:[.05,.07,.085],pas:1.1,oriz:[1.75+f*fh+1.3]}])})),1.0,H,S.TENCUIALA,C);
    if(w>=7)for(let j=0;j<=n;j++)K.cut(z,Math.min(w-.16,Math.max(.16,j*bw)),(H+1)/2,.10,.17,(H-1)/2,.13,S.TENCUIALA,N);for(let f=1;f<fl;f++)K.cut(det,w/2,1.2+f*fh,.02,w/2,.09,.05,S.BETON,m(C,.8),{jos:1});
    K.cut(z,w/2,H+.35,.18,w/2+.2,.42,.35,S.TENCUIALA,m(N,.96),{jos:1});K.cut(z,w/2,H+.82,.2,w/2+.25,.05,.38,S.TABLA,[.5,.48,.44]);for(let j=0;j<n;j++)if((i*5+j*3)%7===1)K.cut(det,(j+.5)*bw,1.4+((j*2)%fl)*fh,.2,.4,.27,.15,S.VOPSEA,[.88,.88,.85])});
  z.plan([[...P].reverse()],H+.3,S.BITUM,[1.15,1.15,1.15])};
