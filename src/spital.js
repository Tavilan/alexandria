// Spitalul Județean și clădirile din jurul lui, după fotografiile lui Tavi din 2024–2026: lama lungă cu benzi de grătare,
// scara de incendiu, corpul nou alb cu gri și platforma de pe el, Casa de Pensii, pavilioanele de la Dunării.
import * as THREE from 'three';import {S} from './materiale.js';import {corp,latura,gol,aer} from './fatade.js';import {geam} from './crinuri.js';import {contur} from './repere_oras.js';
const V=(p,y)=>new THREE.Vector3(p[0],y,p[1]),m=(c,k)=>c.map(v=>v*k),laturi=P=>P.map((p,i)=>latura(p,P[(i+1)%P.length]));
const ALB=[1.16,1.17,1.15],GRI=[.20,.215,.235],GRID=[.10,.11,.125],OTEL=[.74,.76,.78],T=S.TENCUIALA,VO=S.VOPSEA;
const alea=n=>{let a=(n*2654435761)>>>0;return()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
// perete cu goluri pe rânduri: R=[[y0,y1,[[u0,u1,desen]…]]…], de jos în sus
function randuri(z,K,y0,y1,L,c,R){let y=y0;for(const [a,b,G] of R){if(a>y)K.pan(z,0,K.w,0,y,a,L,c,c,undefined,y);let u=0;for(const g of G){if(g[0]>u)K.pan(z,u,g[0],0,a,b,L,c,c,undefined,a);g[2]?.(g[0],g[1],a,b);u=g[1]}if(u<K.w)K.pan(z,u,K.w,0,a,b,L,c,c,undefined,a);y=b}if(y<y1)K.pan(z,0,K.w,0,y,y1,L,c,c,undefined,y)}
const rama=(z,K,u0,u1,y0,y1,c,ad,L=T)=>{const q=(u,n,y)=>V(K.p(u,n),y);z.quad(q(u0,0,y0),q(u0,-ad,y0),q(u0,-ad,y1),q(u0,0,y1),L,m(c,.75));z.quad(q(u1,-ad,y0),q(u1,0,y0),q(u1,0,y1),q(u1,-ad,y1),L,m(c,.75));z.quad(q(u0,-ad,y1),q(u1,-ad,y1),q(u1,0,y1),q(u0,0,y1),L,m(c,.5));z.quad(q(u0,0,y0),q(u1,0,y0),q(u1,-ad,y0),q(u0,-ad,y0),L,c)};
const fer=(z,det,K,c,r,o={})=>(a,b,y0,y1)=>gol(z,det,K,a,b,y0,y1,0,c,r,o);
// panglică de ferestre cu tâmplărie albă
const panglica=(z,det,K,c,pas=.95,ram=[.86,.87,.88],st=[.05,.075,.10])=>(a,b,y0,y1)=>{rama(z,K,a,b,y0,y1,c,.16);geam(z,det,K,a,b,-.16,y0,y1,pas,ram,st,[y0+(y1-y0)*.68])};
const terasa=(z,P,y,h,c)=>{z.plan([[...P].reverse()],y,S.BITUM,[1.1,1.1,1.1]);for(const K of laturi(P)){K.pan(z,0,K.w,0,y,y+h,T,c,c);z.perete(...K.p(K.w,-.22),...K.p(0,-.22),y,y+h,T,m(c,.8));K.cut(z,K.w/2,y+h,-.11,K.w/2,.03,.15,S.TABLA,[.6,.6,.6])}};
const rosturi=(det,K,y0,y1,py,pu,k=.55)=>{for(let y=y0+py;y<y1-.3;y+=py)K.cut(det,K.w/2,y,.002,K.w/2,.008,.004,VO,[k,k,k]);for(let u=pu;u<K.w-.5;u+=pu)K.cut(det,u,(y0+y1)/2,.002,.007,(y1-y0)/2,.004,VO,[k,k,k])};

// lama lungă: parter și șase rânduri de benzi, fiecare cu geam și grătare din lamele, pe rând
const HL=21.6,E0=4.15,EH=2.86,BH=1.5,RET=[62.4,67];
const banda=(z,det,K,r)=>(a,b,y0,y1)=>{rama(z,K,a,b,y0,y1,ALB,.24);const n=Math.max(1,Math.round((b-a)/1.55)),l=(b-a)/n;for(let i=0;i<n;i++){const u=a+i*l,g=u+l*(.36+r()*.1);K.pan(z,u,g,-.24,y0,y1,VO,[1,1,1],[1,1,1],[6,1,0,r()*.6]);K.pan(z,g,u+l,-.12,y0,y1,VO,[.36,.33,.25],[.40,.37,.29]);
    for(let j=0;j<7;j++){const y=y0+.10+j*.2;const q=(e,n,h)=>V(K.p(e,n),h);det.quad(q(g,-.02,y),q(u+l,-.02,y),q(u+l,-.09,y+.13),q(g,-.09,y+.13),VO,[.76,.70,.55])}for(const e of[g,u+l-.02])K.cut(det,e,(y0+y1)/2,-.07,.022,(y1-y0)/2,.06,VO,[.55,.52,.45])}};
corp[3863]=(z,det,b)=>{const P=contur(b),bej=[.80,.71,.55];laturi(P).forEach((K,i)=>{const r=alea(i*7+3),{w}=K,[nx,nz]=[K.p(0,1)[0]-K.p(0,0)[0],K.p(0,1)[1]-K.p(0,0)[1]];
    K.pan(z,0,w,.04,0,.7,S.PIATRA,[.55,.53,.5]);const et=[0,1,2,3,4,5].map(e=>E0+e*EH);
    if(nz>.8&&w>60){// fața dinspre strada Libertății
      const B=banda(z,det,K,r),f=fer(z,det,K,ALB,r),jos=[];for(let u=2;u<w-3;u+=3.1)if(Math.abs(u-58)>6)jos.push([u,u+1.7,fer(z,det,K,bej,r)]);
      K.pan(z,0,w,.012,.7,1.15,T,bej);randuri(z,K,.7,3.5,T,bej,[[1.2,2.7,[...jos.filter(g=>g[0]<53),[54,62.2,panglica(z,det,K,bej,1.3,[.75,.76,.77])],...jos.filter(g=>g[0]>62.3)]]]);
      randuri(z,K,3.5,HL,T,ALB,et.map(y=>[y,y+BH,[[1.0,5.5,B],[6.9,7.7,(a,c)=>{K.pan(z,a,c,0,y,y+.45,T,ALB);K.pan(z,a,c,0,y+1.2,y+BH,T,ALB);f(a,c,y+.45,y+1.2)}],[9.1,RET[0],B],[RET[1],w-1.3,B]]]));rosturi(det,K,3.5,HL,EH,3.1,.72);
      // turnul scării, gri închis, ieșit puțin din fațadă, cu o fâșie de geam
      const u=(RET[0]+RET[1])/2,h=(RET[1]-RET[0])/2;K.cut(z,u,(HL+2.6)/2,.22,h,(HL+2.6)/2,.24,T,GRI);for(let y=4.4;y<HL-1;y+=EH)K.cut(z,u,y+.7,.47,.55,.75,.012,VO,[.03,.04,.05]);
      // intrarea: copertină albă pe doi stâlpi
      K.cut(z,58,3.25,1.9,4.6,.22,1.9,T,ALB,{jos:1});for(const e of[-4.2,4.2])K.cut(z,58+e,1.55,3.5,.16,1.55,.16,T,ALB);K.cut(z,58,.12,2,4.8,.12,2,S.BETON,[.9,.88,.84]);return}
    if(w>15&&nx<-.8){// capătul dinspre Dunării: aproape orb, cu o coloană de ferestre mici
      const f=fer(z,det,K,ALB,r);randuri(z,K,.7,HL,T,ALB,[[1.3,2.2,[[5,6,f],[12,13,f]]],...et.map(y=>[y+.35,y+1.2,[[5.6,6.5,f]]])]);rosturi(det,K,.7,HL,EH,3.1,.72);return}
    if(nx>.8&&w>15){randuri(z,K,.7,HL,T,ALB,[]);rosturi(det,K,.7,HL,EH,3.1,.72);
      // scara de incendiu: stâlpi, podeste, rampe în zigzag și acoperiș rotunjit
      const c=w*.5,L=2.4,q=(u,n,y)=>V(K.p(u,n),y);for(const u of[c-L,c+L])for(const n of[.25,3.1])K.cut(z,u,(HL+.6)/2,n,.07,(HL+.6)/2,.07,VO,OTEL);K.cut(z,c,HL+.7,1.7,L+.5,.09,1.9,VO,OTEL,{jos:1});
      for(let e=0;e<14;e++){const y=e*1.47,s=e%2?1:-1,n0=e%2?.35:1.8,n1=n0+1.2;K.cut(z,c+s*(L-.5),y+1.47,1.7,.55,.04,1.45,VO,m(OTEL,.8),{jos:1});const A=[q(c-s*(L-1),n0,y),q(c-s*(L-1),n1,y),q(c+s*(L-1),n1,y+1.47),q(c+s*(L-1),n0,y+1.47)];for(const Q of[A,[...A].reverse()])z.quad(...Q,VO,m(OTEL,.62));for(const n of[n0,n1])for(const g of[.5,1]){const o=n+.02,a=[q(c-s*(L-1),o,y+g),q(c+s*(L-1),o,y+1.47+g),q(c+s*(L-1),o,y+1.51+g),q(c-s*(L-1),o,y+.04+g)];det.quad(...a,VO,OTEL);det.quad(...a.reverse(),VO,OTEL)}for(const g of[.5,1])K.cut(det,c+s*L,y+1.5+g,1.7,.02,.02,1.45,VO,OTEL)}return}
    // spatele: ferestre obișnuite, două câte două
    const f=fer(z,det,K,ALB,r),n=Math.floor((w-1)/3.05),o=(w-n*3.05)/2,G=[...Array(Math.max(0,n))].map((_,j)=>[o+j*3.05+.6,o+j*3.05+2.45,f]);randuri(z,K,.7,HL,T,ALB,w<4?[]:[[1.3,2.7,G],...et.map(y=>[y,y+1.45,G])])});
  terasa(z,P,HL,.75,ALB);
  // de pe acoperiș: camera liftului și tubulatura de tablă
  const K=laturi(P).find(k=>k.w>60);K.cut(z,64.7,HL+1.9,-4,3,1.9,3.2,T,GRI,{sus:S.BITUM});K.cut(z,46,HL+1.3,-7,4,1.3,3,T,ALB,{sus:S.BITUM});for(const [u,n,a,d] of[[40,-3,3.5,.45],[74,-4,4.2,.55],[79,-5.5,1.2,1.1],[52,-2.6,2.2,.4]]){K.cut(z,u,HL+1.35,n,a,.42,d,VO,[.78,.80,.82]);for(const e of[-.8,.8])K.cut(det,u+a*e,HL+.5,n,.06,.5,.3,VO,GRI);for(let e=-a+.6;e<a;e+=.9)K.cut(det,u+e,HL+1.35,n,.02,.45,d+.03,VO,[.6,.62,.64])}
  for(const u of[8,20,33])K.cut(det,u,HL+2.2,-6,.03,2.2,.03,VO,[.5,.5,.5])};

// corpul nou: placaj alb și gri închis, turn de scară negru, platformă de oțel pe acoperiș
corp[3855]=(z,det,b)=>{const P=contur(b),H=26.6,fh=3.7;laturi(P).forEach((K,i)=>{const r=alea(i*11+5),{w}=K,[nx,nz]=[K.p(0,1)[0]-K.p(0,0)[0],K.p(0,1)[1]-K.p(0,0)[1]],fw=fer(z,det,K,ALB,r,{ad:.22}),et=[0,1,2,3,4,5,6].map(e=>e*fh);
    if(nz>.8&&w>20){// spre stradă: o treime gri cu ferestre mici, apoi alb cu dungi late gri
      const g0=9.2,G=et.slice(1).map((y,e)=>[y+1,y+2.3,[[1.6,2.6,0],[e%2?4.6:5.4,e%2?5.6:6.4,0],[7.2,8.1,0]].map(a=>[a[0],a[1],fer(z,det,K,GRI,r)])]);
      const Kg={...K,w:g0};randuri(z,Kg,0,H-1.2,T,GRI,G);K.pan(z,g0,w,0,0,3.4,T,GRI);const A=et.slice(1).map((y,e)=>[y+1.2,y+2.7,e%2?[[g0+8.6,g0+11.6,panglica(z,det,K,ALB,1.0,GRID)]]:[[g0+7.8,g0+9.6,fw],[g0+11,g0+12.6,fw]]]);
      const D={w:w-g0,p:(u,n)=>K.p(u+g0,n),pan:(z,a,b,...o)=>K.pan(z,a+g0,b+g0,...o)};randuri(z,D,3.4,H-1.2,T,ALB,A.map(([a,b,G])=>[a,b,G.map(g=>[g[0]-g0,g[1]-g0,(p,q,y0,y1)=>g[2](p+g0,q+g0,y0,y1)])]));for(const y of[9.2,16.6])K.cut(z,g0+10.4,y,.03,3.6,.55,.03,T,GRI);K.cut(z,g0,H/2,.08,.12,H/2,.1,T,GRID)}
    else{const lung=w>30,n=Math.floor((w-.6)/3.4),o=(w-n*3.4)/2;randuri(z,K,0,3.4,T,GRI,w>6?[[1,2.6,[...Array(n)].map((_,j)=>[o+j*3.4+.7,o+j*3.4+2.7,fer(z,det,K,GRI,r)])]]:[]);
      randuri(z,K,3.4,H-1.2,T,ALB,et.slice(1).map(y=>[y+1.05,y+2.55,w<3?[]:[...Array(Math.max(0,n))].map((_,j)=>[o+j*3.4+.75,o+j*3.4+2.65,fw])]));if(lung)for(const y of et.slice(1,6))for(let j=0;j<n;j++)if((j*5+y|0)%3===0)K.cut(z,o+(j+1)*3.4,y+1.8,.02,.62,.75,.02,T,GRI)}
    K.pan(z,0,w,.05,H-1.2,H,T,GRI);if(w>6)rosturi(det,K,3.4,H-1.2,1.85,2.3,.62)});terasa(z,P,H,.7,GRI);
  const K=laturi(P).find(k=>k.w>20&&k.p(0,1)[1]>k.p(0,0)[1]+.8);K.cut(z,2.6,(H+4.5)/2,-2.4,2.7,(H+4.5)/2,2.6,T,GRID,{sus:S.BITUM});
  // platforma pentru elicopter: grinzi, stâlpi și podea
  const u=13,n=-24,y=H+4.2;K.cut(z,u,y,n,8.6,.18,8.6,VO,[.25,.26,.28],{jos:1});for(const a of[-7,0,7])for(const e of[-7,0,7])K.cut(z,u+a,H+2.1,n+e,.16,2.1,.16,VO,GRID);for(const a of[-7,-3.5,0,3.5,7]){K.cut(det,u+a,y-.4,n,.1,.22,8.4,VO,GRID);K.cut(det,u,y-.4,n+a,8.4,.22,.1,VO,GRID)}for(const s of[-1,1]){K.cut(det,u+s*9.4,y+.15,n,.9,.03,9.6,VO,[.42,.43,.44]);K.cut(det,u,y+.15,n+s*9.4,9.6,.03,.9,VO,[.42,.43,.44])}K.cut(z,u-3,H+1.5,n+13,4,1.5,3,T,GRI,{sus:S.BITUM})};

// corpul jos din spatele lamei: alb, cu fâșii negre verticale și scara de pisică a unui turn metalic
corp[3861]=(z,det,b)=>{const P=contur(b),H=12.8;laturi(P).forEach((K,i)=>{const {w}=K,r=alea(i+61),lat=w>18;K.pan(z,0,w,0,0,H,T,ALB,ALB);const n=lat?5:3;for(let j=0;j<n;j++){const u=w*(j+.7)/(n+.4);K.pan(z,u-.75,u+.75,.02,.9,H-1,VO,[.045,.05,.06],[.07,.08,.09]);for(let y=2.2;y<H-1;y+=1.3)K.cut(det,u,y,.03,.75,.03,.02,VO,[.3,.31,.32]);K.cut(z,u-.85,H/2,.05,.08,H/2-.5,.06,VO,[.8,.81,.82])}rosturi(det,K,.5,H,3.1,2.9,.7)});terasa(z,P,H,.5,ALB);const K=laturi(P).find(k=>k.p(0,1)[0]<k.p(0,0)[0]-.8);for(const [a,n] of[[1,.6],[2.4,.6],[1,2],[2.4,2]])K.cut(z,a,7.6,n,.05,7.6,.05,VO,OTEL);for(let y=1.2;y<15;y+=1.2){for(const n of[.6,2])K.cut(det,1.7,y,n,.7,.03,.03,VO,OTEL);for(const a of[1,2.4])K.cut(det,a,y,1.3,.03,.03,.7,VO,OTEL)}};

// Casa Județeană de Pensii și instituțiile din aceeași clădire: patru niveluri, panglici de geam, turnuri de sticlă, soclu cu rampă
corp[3859]=(z,det,b)=>{const P=contur(b),H=13.9,Y=[1.9,5.1,8.3,11.0],C=[.98,.95,.88],BEJ=[.92,.70,.42],ST=[.10,.19,.33];laturi(P).forEach((K,i)=>{const r=alea(i*5+9),{w}=K,c=C,pg=panglica(z,det,K,c),fata=w>60&&K.p(0,1)[0]<K.p(0,0)[0];K.pan(z,0,w,.05,0,1.25,S.PIATRA,[.50,.42,.40]);
    if(!fata){const n=Math.floor(w/4.4),o=(w-n*4.4)/2;randuri(z,K,1.25,H,T,c,Y.map((y,e)=>[y,y+(e===3?1.4:1.65),n<1?[]:[...Array(n)].map((_,j)=>[o+j*4.4+.8,o+j*4.4+3.6,pg])]));for(let k=0;k<w/14;k++)aer(z,det,K,2+r()*(w-4),Y[r()*4|0]-.5,.02,r);return}
    const gl=(a,b)=>[a,b,(p,q,y0,y1)=>{geam(z,det,K,p,q,.06,y0,y1,1.0,[.70,.74,.78],ST,[y0+(y1-y0)/2])}],G=[[1.2,5.4],[6.4,12.2],[13,17.6],[25,31.4],[32.2,35.6],[50,52.9],[54.2,57.1],[58.4,61.3],[62.6,65.2]];
    // turnurile de sticlă țin toată înălțimea, deci intră în fiecare rând și între ele
    const D=[[36.4,40.3],[46.3,49.2]],zid=(y0,y1)=>{let u=0;for(const [a,b] of D){K.pan(z,u,a,0,y0,y1,T,c,c,undefined,y0);u=b}K.pan(z,u,w,0,y0,y1,T,c,c,undefined,y0)};let y=1.25;for(const [e,a] of Y.entries()){const b=a+(e===3?1.4:1.65);zid(y,a);const L=[...G.map(g=>[...g,pg]),...D.map(d=>[...d,()=>{}])].filter(g=>!(e===0&&g[0]===13)).sort((p,q)=>p[0]-q[0]);let u=0;for(const g of L){K.pan(z,u,g[0],0,a,b,T,c,c,undefined,a);g[2](g[0],g[1],a,b);u=g[1]}K.pan(z,u,w,0,a,b,T,c,c,undefined,a);y=b}zid(y,H);
    for(const [a,b] of D){K.pan(z,a,b,-.02,.3,H,T,c);gl(a,b)[2](a,b,1.25,H);for(let y=2.6;y<H;y+=1.45)K.cut(det,(a+b)/2,y,.12,(b-a)/2,.03,.03,VO,[.70,.74,.78])}
    K.cut(z,18.5,10.6,.2,6,3.2,.22,T,BEJ,{jos:1});for(let j=0;j<6;j++)K.cut(z,13.4+j*2,11.7,.43,.55,.7,.015,VO,[.05,.075,.10]);
    // intrarea mare, în cadru bej, cu trepte late
    for(const u of[40.55,46.05])K.cut(z,u,H/2+.1,.45,.32,H/2+.1,.5,T,BEJ);K.cut(z,43.3,9.9,.45,3.0,1.0,.5,T,BEJ,{jos:1});K.cut(z,43.3,13.4,.45,3.0,.65,.5,T,BEJ,{jos:1});K.cut(z,43.3,5.0,.18,2.4,.42,.2,VO,[.05,.16,.42]);K.cut(z,43.3,2.7,.05,2.3,1.5,.05,VO,[.78,.78,.77]);for(let j=0;j<4;j++)K.cut(z,41.6+j*1.13,2.7,.10,.48,1.32,.02,VO,[.04,.055,.065]);for(let k=0;k<8;k++){const h=(1.2-k*.15)/2;K.cut(z,43.3,h,.9+k*.32,2.9,h,.17,S.PIATRA,[.80,.78,.74])}
    K.cut(z,20.8,4.6,1.0,2.6,.45,1.0,T,BEJ,{jos:1});K.cut(z,20.8,2.6,.05,1.3,1.35,.05,VO,[.80,.80,.79]);for(const e of[-.6,.6])K.cut(z,20.8+e,2.6,.10,.5,1.2,.02,VO,[.04,.055,.065]);for(let k=0;k<7;k++){const h=(1.2-k*.17)/2;K.cut(z,20.8,h,.6+k*.32,1.8,h,.17,S.PIATRA,[.82,.82,.84])}
    // rampa cu balustradă de inox
    for(const [a,b] of[[24,35],[50,62]]){const q=(u,n,y)=>V(K.p(u,n),y);z.quad(q(a,1.5,0),q(b,1.5,0),q(b,1.5,.15),q(a,1.5,1.2),S.PIATRA,[.50,.42,.40]);z.quad(q(a,1.5,1.2),q(b,1.5,.15),q(b,.05,.15),q(a,.05,1.2),S.BETON,[.8,.78,.74]);for(let u=a;u<=b;u+=1.1){const y=1.2-(u-a)/(b-a)*1.05;K.cut(det,u,y+.5,1.45,.02,.5,.02,VO,OTEL)}for(const h of[.4,.7,1]){const A=[q(a,1.46,1.2+h),q(b,1.46,.15+h),q(b,1.46,.19+h),q(a,1.46,1.24+h)];det.quad(...A,VO,OTEL);det.quad(...A.reverse(),VO,m(OTEL,.8))}}
    for(const [u,y] of[[30,4.6],[55,7.7],[10,4.5],[33.8,7.8]])aer(z,det,K,u,y,.02,r)});terasa(z,P,H,.8,C)};

// pavilionul de la stradă, farmacie și pariuri, sub acoperișul negru îndoit în trei creste
corp[3862]=(z,det,b)=>{const P=contur(b),L=laturi(P),K0=L.find(K=>K.w>15&&K.p(0,1)[1]>K.p(0,0)[1]+.8)||L[0],w0=K0.w,H=3.35,VERDE=[.13,.52,.07],ROS=[.36,.035,.05];
  for(const K of L){const {w}=K,front=K===K0,st=!front&&K.p(0,1)[0]<K.p(0,0)[0]-.8;K.pan(z,0,w,0,0,H,T,front||st?[.8,.8,.78]:[.62,.61,.58]);if(st){K.pan(z,w*.45,w,.03,0,H,T,VERDE);continue}if(!front)continue;const a=w*.42;K.pan(z,0,a,.03,0,H,VO,VERDE);for(const [u,l] of[[1.5,.95],[5.2,1.1]]){K.cut(z,u,1.45,.05,l,1.2,.04,VO,m(VERDE,.6));K.cut(z,u,1.45,.08,l-.12,1.08,.03,VO,[.035,.045,.05])}
    K.pan(z,a,w,.03,0,.5,VO,ROS);const n=5,l=(w-a)/n;for(let i=0;i<n;i++)if(i!==1)K.pan(z,a+i*l,a+(i+1)*l,.05,.5,2.6,VO,[.05,.055,.06]);K.cut(z,a+1.5*l,1.3,.06,l*.36,1.25,.05,VO,[.85,.85,.84]);K.cut(z,a+1.5*l,1.4,.10,l*.28,1.0,.02,VO,[.04,.05,.055]);for(let i=0;i<=n;i++)K.cut(z,a+i*l,1.55,.09,.06,1.1,.05,VO,[.82,.82,.80]);K.cut(z,(a+w)/2,.52,.25,(w-a)/2,.06,.3,VO,ROS);K.cut(z,(a+w)/2,2.95,.12,(w-a)/2,.32,.14,VO,[.09,.09,.10])}
  // creste: două fețe pe fiecare, cu streașina ieșită spre stradă, și timpanul umplut
  const N=3,ov=1.35,ad=P.reduce((s,p)=>Math.max(s,-((p[0]-K0.p(0,0)[0])*(K0.p(0,1)[0]-K0.p(0,0)[0])+(p[1]-K0.p(0,0)[1])*(K0.p(0,1)[1]-K0.p(0,0)[1]))),0),q=(u,n,y)=>V(K0.p(u,n),y),l=(w0+1.6)/N,NEG=[.07,.072,.078];for(let i=0;i<N;i++){const a=-.8+i*l,c=a+l/2,b=a+l,j=H+.05,s=H+1.75;for(const [u,yu,v,yv] of[[a,j,c,s],[c,s,b,j]]){z.quad(q(u,ov,yu),q(v,ov,yv),q(v,-ad-.5,yv),q(u,-ad-.5,yu),S.BITUM,[.55,.55,.57]);z.quad(q(v,ov,yv-.16),q(u,ov,yu-.16),q(u,-ad-.5,yu-.16),q(v,-ad-.5,yv-.16),VO,m(NEG,.8));z.quad(q(u,ov,yu-.2),q(v,ov,yv-.2),q(v,ov,yv),q(u,ov,yu),VO,[.34,.33,.31]);z.quad(q(v,-ad-.5,yv-.2),q(u,-ad-.5,yu-.2),q(u,-ad-.5,yu),q(v,-ad-.5,yv),VO,NEG)}
    for(const n of[.02,-ad-.02]){const A=[q(a,n,H-.05),q(b,n,H-.05),q(c,n,s-.1)],t=[[0,0],[l,0],[l/2,1.7]];if(n>0)z.tri(...A,VO,NEG,...t);else z.tri(A[1],A[0],A[2],VO,NEG,...t)}}K0.cut(z,w0*.62,2.95,.4,.42,.3,.2,VO,[.85,.85,.83])};
// cabina gri de la poarta mare
corp[3865]=(z,det,b)=>{const P=contur(b),H=3.2;for(const K of laturi(P)){K.pan(z,0,K.w,0,0,H,T,[.16,.165,.175]);K.cut(z,K.w/2,H+.16,.05,K.w/2+.35,.2,.4,T,[.12,.125,.13],{jos:1});if(K.p(0,1)[0]>K.p(0,0)[0]+.8){K.cut(z,2.2,1.9,.02,1.2,.65,.03,VO,[.8,.8,.79]);K.cut(z,2.2,1.9,.05,1.1,.55,.02,VO,[.04,.05,.06]);K.cut(z,4.8,1.2,.03,.5,1.15,.03,VO,[.75,.75,.74])}}z.plan([[...P].reverse()],H+.36,S.BITUM,[1,1,1])};
