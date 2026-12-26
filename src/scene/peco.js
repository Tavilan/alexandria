// Piața Peco, după fotografii: șirul de prăvălii cu aprozar, haine pe umerașe și țiglă veche; țarcul verde de reciclare; vila neterminată; mașinile de la Turnu Măgurele.
import * as THREE from 'three';import {S} from '../materiale.js';import {corp,latura,aer} from '../fatade.js';import {dreptunghi,patruApe} from '../oras.js';import {DESENE,txt} from '../desene.js';
const V=S.VOPSEA,O=[-1220,-840],M=(x,z)=>[O[1]-z,x-O[0]],V3=(p,y)=>new THREE.Vector3(p[0],y,p[1]);
const alea=n=>{let a=(n*2654435761)>>>0;return()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const contur=b=>{const P=[];let x=0,y=0;for(let k=0;k<b[5].length;k+=2){x+=b[5][k];y+=b[5][k+1];P.push([x/10,-y/10])}return P};
Object.assign(DESENE,{aprozar(x,w,h){x.fillStyle='#0f5a2c';x.fillRect(0,0,w,h);txt(x,'LEGUME · FRUCTE',w/2,h*.5,h*.62,'#bff0a0',{lat:w*.9})},
  haine(x,w,h){x.fillStyle='#d8cfae';x.fillRect(0,0,w,h);txt(x,'TOTUL LA 5 LEI*',w*.42,h*.42,h*.42,'#a3251c',{lat:w*.7});txt(x,'*unele la 10',w*.8,h*.8,h*.2,'#4a4538')}});
// prăvăliile: zid roșu la aprozar, mov-cenușiu la mijloc, crem la haine
corp[3340]=(z,det,b)=>{const P=contur(b),H=3.15,F=latura([-1132.8,-888],[-1147,-869]),{w}=F,RO=[.42,.085,.05],MO=[.20,.145,.21],CR=[.62,.57,.45],AL=[.86,.86,.85],r=alea(3340);
  const zone=[[0,11.8,RO],[11.8,19.2,MO],[19.2,w,CR]],G=[[.6,2.9,.9,2.5],[3.0,3.9,.1,2.5],[4.9,6.9,.1,2.5],[7.0,7.9,.1,2.5],[8.3,11.2,.75,2.5],[12.3,14.5,.85,2.5],[14.7,16.6,.1,2.5],[16.8,18.7,.85,2.5],[19.7,21,.6,2.4],[21.1,22.2,.1,2.4]];
  for(const [a,e,c] of zone){const j=c.map(v=>v*.75);let u=a;for(const g of G.filter(q=>q[0]>=a&&q[1]<=e)){F.pan(z,u,g[0],0,0,H,S.TENCUIALA,j,c);F.pan(z,g[0],g[1],0,0,g[2],S.TENCUIALA,j,j);F.pan(z,g[0],g[1],0,g[3],H,S.TENCUIALA,c,c);u=g[1]}F.pan(z,u,e,0,0,H,S.TENCUIALA,j,c)}
  G.forEach((g,i)=>{const usa=g[2]<.2,des=i===2||i===9;F.pan(z,g[0]-.05,g[1]+.05,des?-.6:-.1,g[2],g[3],V,des?[.02,.02,.02]:[1,1,1],des?[.02,.02,.02]:[1,1,1],des?undefined:[3,1,0,r()],.28);for(const e of[g[0]+.05,g[1]-.05,...(g[1]-g[0]>1.8&&!des?[(g[0]+g[1])/2]:[])])F.cut(det,e,(g[2]+g[3])/2,-.04,.055,(g[3]-g[2])/2,.04,V,AL);for(const y of[g[2]+.05,g[3]-.05])F.cut(det,(g[0]+g[1])/2,y,-.04,(g[1]-g[0])/2,.055,.04,V,AL);if(usa&&!des)F.cut(det,(g[0]+g[1])/2,.5,-.06,(g[1]-g[0])/2,.4,.03,V,AL)});
  P.forEach((p,i)=>{const K=latura(p,P[(i+1)%P.length]);const m=K.p(K.w/2,1);if(Math.abs(Math.hypot(p[0]+1132.8,p[1]+888))<1.2&&K.w>20)return;K.pan(z,0,K.w,-.02,0,H,S.TENCUIALA,[.5,.46,.4],[.55,.5,.43])});
  patruApe(z,dreptunghi(P),H,1.7,S.TIGLA2,[.74,.60,.50],.75);F.cut(det,w/2,H-.12,.66,w/2+.6,.09,.03,V,[.10,.065,.05]);for(const u of[3,8,14,20]){const p=F.p(u,-2);det.strung(p[0],p[1],[[.05,3.9],[.05,6.2]],6,V,[.12,.12,.13])}for(const u of[1.2,10.3,18.1,22.8])aer(z,det,F,u,2.72,.02,r);
  // copertinele cu volane
  const cop=(a,e,y,n,c,c2)=>{const q=(u,h,d)=>V3(F.p(u,d),h);for(const s of[1,-1]){const T=[q(a,y-.42,n),q(e,y-.42,n),q(e,y,.05),q(a,y,.05)];z.quad(...(s>0?T:T.reverse()),V,s>0?c:c.map(v=>v*.6))}const k=Math.round((e-a)/.22);for(let i=0;i<k;i++)F.cut(det,a+(i+.5)*(e-a)/k,y-.5-.03*(i%2),n,(e-a)/k/2,.09+.03*(i%2),.012,V,i%2?c2:c);for(const u of[a,e])F.cut(det,u,y-.22,n/2,.015,.2,n/2,V,c)};
  cop(.2,11.4,2.95,1.5,[.02,.035,.40],[.03,.045,.36]);cop(19.4,w-.2,2.85,1.3,[.06,.16,.36],[.55,.30,.12]);
  // lăzile cu marfă: legume în trepte, pepeni și varză pe jos
  const MF=[[.55,.03,.02],[.60,.16,.02],[.42,.30,.12],[.16,.30,.05],[.10,.03,.09],[.62,.42,.04],[.45,.52,.22]],LZ=[[.03,.07,.30],[.42,.30,.17],[.72,.70,.64],[.05,.25,.10]],an=F.ang;
  const lada=(u,n,y,m)=>{const c=LZ[r()*4|0];F.cut(z,u,y+.09,n,.3,.09,.2,V,c);const mare=m===6||m===3&&r()<.5;for(let i=0;i<(mare?6:15);i++){const p=F.p(u+(r()-.5)*.48,n+(r()-.5)*.3),q=mare?.1:.05+r()*.02,h=y+.17+(mare?.04:r()*.09);det.strung(p[0],p[1],[[0,h-q*.6],[q,h],[q*.7,h+q*.7],[0,h+q]],5,V,MF[m].map(v=>v*(.75+r()*.5)))}};
  for(const [a,e] of[[.7,4.6],[7.1,8.3]])for(let u=a;u<e;u+=.64)for(let k=0;k<4;k++){const y=.95-k*.26,n=.45+k*.42;F.cut(z,u,y/2,n,.3,y/2,.2,V,[.05,.06,.12]);lada(u,n,y,(r()*7)|0)}for(let u=8.9;u<12;u+=.66)lada(u,.55,.12,r()<.5?6:3);for(const u of[13.2,13.9])lada(u,.6,.12,1);
  // hainele pe bară
  F.cut(det,21.3,2.15,1.0,2.0,.018,.018,V,[.6,.6,.62]);const HA=[[.05,.06,.12],[.55,.52,.48],[.03,.22,.18],[.30,.07,.12],[.10,.10,.11],[.45,.28,.08],[.06,.12,.40]];for(let u=19.5;u<23.2;u+=.17){if(u>21.1&&u<22)continue;const h=.35+r()*.28;F.cut(det,u,2.1-h,1.0,.055+r()*.03,h,.2,V,HA[r()*7|0])}F.cut(z,w/2,.06,.95,w/2,.06,.95,S.BETON,[.62,.6,.58])};
// vila neterminată: etaj cu fronton, cărămidă încă netencuită sus, geamuri mari
corp[3442]=(z,det,b)=>{const P=contur(b),H=6.3,AL=[.88,.86,.82],CA=[1.55,.80,.55],NE=[.05,.06,.07];P.forEach((p,i)=>{const K=latura(p,P[(i+1)%P.length]),{w}=K,n=K.p(w/2,1),m=K.p(w/2,0),fa=(n[0]-m[0])<-.3&&(n[1]-m[1])>.3;K.pan(z,0,w,0,0,H,S.TENCUIALA,AL,AL);
    const ge=(a,e,y0,y1,k)=>{K.cut(z,(a+e)/2,(y0+y1)/2,.02,(e-a)/2,(y1-y0)/2,.03,V,[.07,.09,.10]);for(let j=0;j<=k;j++)K.cut(det,a+(e-a)*j/k,(y0+y1)/2,.06,.05,(y1-y0)/2,.03,V,NE);for(const y of[y0,y1])K.cut(det,(a+e)/2,y,.06,(e-a)/2,.05,.03,V,NE)};
    if(!fa){for(let u=2;u<w-1;u+=3.6)for(const y of[.9,4])ge(u-.6,u+.6,y,y+1.4,2);return}
    ge(.8,3.2,.8,2.5,1);ge(5.2,w-1,.3,2.6,4);ge(.8,3.2,4.0,5.5,1);ge(5,w-1.4,3.7,5.8,5);K.cut(z,w*.68,3.1,.75,w*.32,.12,.8,S.BETON,[.75,.73,.7],{jos:1});K.cut(z,w*.38,1.5,1.4,.16,1.5,.16,S.BETON,[.7,.68,.65]);K.cut(z,w-.3,1.5,1.4,.16,1.5,.16,S.BETON,[.7,.68,.65]);
    const r=alea(3442);for(let k=0;k<26;k++)K.cut(det,r()*w,3+r()*3,.005,.1+r()*.45,.08+r()*.25,.012,S.CARAMIDA,CA);
    for(let k=0;k<14;k++){const f=(k+.5)/14;K.cut(z,w/2,H+f*3,-.1,(w/2)*(1-f),.11,.1,S.CARAMIDA,CA)}for(const s of[-1,1])for(let k=0;k<14;k++){const f=(k+.5)/14;K.cut(z,w/2+s*((w/2)*(1-f)+.35),H+f*3+.1,.15,.42,.1,.55,S.TABLA,[.30,.17,.12],{jos:1})}});
  const R=dreptunghi(P);patruApe(z,R,H,3.1,S.TABLA,[.34,.2,.15],.5,1)};
// țarcul de reciclare
const C0=[-1286.5,-977],UA=[-.292,-.956],UN=[-.956,.292],T=(a,b)=>[C0[0]+UA[0]*a+UN[0]*b,C0[1]+UA[1]*a+UN[1]*b],AT=Math.atan2(-UA[1],UA[0]);
const TK=[-1306,-814],D1=[.866,.5],D2=[.5,-.866],K=(l,d)=>[TK[0]+D1[0]*d+D2[0]*l,TK[1]+D1[1]*d+D2[1]*l],drept=(f,a,b,c,d)=>[f(a,c),f(b,c),f(b,d),f(a,d)].map(p=>M(...p));
const LOC=[-15.6,-12.9,-10.2,-7.5,-4.8,5.4,8.1,10.8,13.5],CUL=['#8f9295','#17181b','#47535f','#cfc9bb','#7c868c','#e6e6e2','#1f2f55','#9a9da0','#7a1a17'],MD=['sedan','break_','hatch','clio','sedan','logan','suv','hatch','break_'];
const POMI=[...[-17,-13,-9,-5.4,6.2,10,14].map((l,i)=>[[0,8,0][i%3],...K(l,17.8+(i%2)*1.6),116+(i*17)%22]),...[-19,-11,8,16].map((l,i)=>[[8,0][i%2],...K(l,24+i),120]),[0,-1159.6,-886.1,96],[12,-1165.9,-889.5,104],[0,-1172.5,-894.4,100],[3,...T(6,17),92]];
export const peco={id:'peco',o:O,az:0,goleste:[drept(T,-5,5,-5.5,3),drept(K,-17.5,-2.3,5.4,16.4),drept(K,2.3,15.2,5.4,16.4)],
  harta(D){const lib=[[C0,UA,UN,-5,5,-5.5,3],[TK,D2,D1,-17.5,-3.4,8.6,27],[TK,D2,D1,4,17,8.6,27]],in_=(x,z,q)=>{const [o,u,n,a,b,c,d]=q,p=(x-o[0])*u[0]+(z-o[1])*u[1],s=(x-o[0])*n[0]+(z-o[1])*n[1];return p>a&&p<b&&s>c&&s<d},afara=t=>!lib.some(q=>in_(t[0]/10,-t[1]/10,q));for(const k of['tr','gv','pk','cp'])D[k]=D[k].filter(afara)},
  sol:[{m:'asfalt_vechi',h:.13,p:drept(K,-17.4,-2.4,5.4,16.2)},{m:'asfalt_vechi',h:.13,p:drept(K,2.4,15,5.4,16.2)},{m:'asfalt_vechi',h:.1,c:'#8f8b86',p:drept(T,-4.6,4.6,-5,2.4)}],
  garduri:[{t:'nimic',p:[...drept(T,-3.5,3.5,-1.7,1.7),M(...T(-3.5,-1.7))]},{t:'nimic',p:[...drept(T,-1.6,2.6,-4.2,-1.9),M(...T(-1.6,-4.2))]}],
  obiecte:LOC.map((l,i)=>[MD[i],...M(...K(l,12.3)),i%3===1?150:-30,1,.02,CUL[i]]),pomi:POMI.map(([t,x,z,m])=>[t,...M(x,z),m]),
  firme:[{pct:(()=>{const F=latura([-1132.8,-888],[-1147,-869]);return[M(...F.p(4.6,1.56)),M(...F.p(7.8,1.56))]})(),w:3.2,h:.34,y:2.6,d:'aprozar'},{pct:(()=>{const F=latura([-1132.8,-888],[-1147,-869]);return[M(...F.p(23.4,1.4)),M(...F.p(26.4,1.4))]})(),w:3,h:.9,y:2.3,d:'haine'}],
  anume({z,det}){const c=(q,a,y,b,ha,hy,hb,L,k,o)=>{const p=T(a,b);q.cutie(p[0],y,p[1],AT,ha,hy,hb,L,k,o)},VE=[.02,.10,.04],AL=[.80,.80,.78];
    for(const a of[-3.4,-1.7,0,1.7,3.4])for(const b of[-1.6,1.6])c(z,a,1.25,b,.05,1.25,.05,V,VE);c(z,0,2.6,0,3.65,.05,1.9,S.TABLA,[.10,.32,.16],{jos:1});
    // plasa: sârme verticale și orizontale
    for(const b of[-1.6,1.6]){for(let a=-3.3;a<3.4;a+=.16)c(det,a,1.25,b,.009,1.2,.009,V,VE);for(const y of[.1,.7,1.3,1.9,2.4])c(det,0,y,b,3.4,.02,.02,V,VE)}for(const a of[-3.4,3.4]){for(let b=-1.5;b<1.6;b+=.16)c(det,a,1.25,b,.009,1.2,.009,V,VE);for(const y of[.1,.7,1.3,1.9,2.4])c(det,a,y,0,.02,.02,1.6,V,VE)}
    for(const [a,k] of[[-2.6,[.55,.42,.03]],[-1.3,[.03,.10,.35]],[0,[.03,.20,.08]],[1.3,[.06,.06,.065]],[2.6,[.03,.10,.35]]]){c(z,a,.62,.6,.55,.5,.4,V,k);c(z,a,1.16,.6,.58,.05,.44,V,k.map(v=>v*.8))}
    // aparatul de reciclare: ladă albă deschisă, căptușită albastru, cu ușa dată la o parte
    c(z,.4,1.25,-1.9,1.1,1.25,.05,V,AL);for(const a of[-.7,1.5])c(z,a,1.25,-3.0,.05,1.25,1.1,V,AL);c(z,.4,2.45,-3.0,1.15,.05,1.15,V,AL);c(z,.4,2.1,-4.1,1.1,.36,.04,V,AL);c(det,.6,2.12,-4.16,.38,.16,.05,V,[.12,.12,.13]);c(det,.4,.95,-2.0,1.03,.85,.03,V,[.03,.16,.34]);for(const a of[-.62,1.42])c(det,a,.95,-3.0,.03,.85,1.05,V,[.03,.14,.30]);c(z,.4,.08,-3.0,1.05,.06,1.05,V,[.05,.17,.30]);c(z,2.55,.85,-3.9,1.05,.8,.04,S.TABLA,[1,1,1]);
    for(const [b,k] of[[-1.7,[.03,.16,.42]],[-1.05,[.10,.40,.07]]]){c(z,-1.4,1.1,b-1,.5,1.1,.32,V,AL);c(z,-1.4,2.3,b-1,.45,.14,.3,V,k)}for(const a of[-2.7,-3.9]){c(z,a,.72,-2.5,.52,.45,.42,V,[.42,.43,.44]);c(z,a,1.2,-2.5,.55,.05,.45,V,[.5,.51,.52])}}};
