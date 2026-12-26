// Fața unui bloc înalt, descrisă pe coloane: ferestre, balcoane închise fiecare altfel, fâșii de mozaic, benzi de culoare.
// Se pune pe o latură de clădire prin `laturi` din scene: fata({...}) întoarce (z,det,K,H,sm). u merge de la stânga la dreapta, văzut din stradă.
import * as THREE from 'three';import {S} from './materiale.js';import {gol,aer,antena,latura,pv} from './fatade.js';
const cul=new Map(),hex=h=>{if(typeof h!=='string')return h;let c=cul.get(h);if(!c){const q=new THREE.Color(h);cul.set(h,c=[q.r,q.g,q.b])}return c},m=(c,k)=>hex(c).map(v=>v*k),V3=(p,y)=>new THREE.Vector3(p[0],y,p[1]);
export const amestec=n=>{let a=(n*2654435761)>>>0;return()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
export const MOZAIC=[S.CARAMIDA,[.62,1.05,.42]],MOZ_BRUN=[S.CARAMIDA,[1.35,1.25,.62]];
const ALB=[.80,.80,.78],MARO=[.30,.17,.09],GRIT=[.42,.43,.43];
// perete plin din care se scot ferestrele
const zid=(z,K,u0,u1,y0,y1,n,L,c,G)=>{const X=[u0,u1];for(const g of G)if(g[3]>y0&&g[2]<y1)for(const u of[g[0],g[1]])if(u>u0+.005&&u<u1-.005)X.push(u);X.sort((a,b)=>a-b);for(let i=0;i<X.length-1;i++){const a=X[i],b=X[i+1];if(b-a<.005)continue;const q=(a+b)/2;let y=y0;for(const g of G.filter(g=>g[0]<q&&g[1]>q&&g[3]>y0&&g[2]<y1).sort((p,r)=>p[2]-r[2])){if(g[2]>y)K.pan(z,a,b,n,y,g[2],L,c,c,undefined,y);y=Math.max(y,g[3])}if(y<y1)K.pan(z,a,b,n,y,y1,L,c,c,undefined,y)}};
// un etaj de balcon: parapet, tâmplărie, plafon; colțurile tăiate oblic lasă ochiul octogonal din poze
function etaj(z,det,K,[u0,u1,o],y,h,q,r){const n=o.n??.9,tl=o.tl??0,tr=o.tr??0,P=[...(o.fara?.[0]?[]:[[u0,0]]),[u0+tl,n],[u1-tr,n],...(o.fara?.[1]?[]:[[u1,0]])],par=q.hp??.98,yl=y+h-(q.lint??.28),c=hex(q.par),cl=q.clint?hex(q.clint):c,des=q.deschis,t=q.t||ALB,oct=q.oct||0,fr=o.fara?.[0]?0:1;
  const plan=(yy,jos,L,k)=>{const Q=(o.fara?.[0]?[[u0,0],...P]:P).concat(o.fara?.[1]?[[u1,0]]:[]),W=Q.map(p=>V3(K.p(...p),yy));for(let i=1;i+1<W.length;i++)jos?z.tri(W[0],W[i+1],W[i],L,k,[0,0],[1,0],[0,1]):z.tri(W[0],W[i],W[i+1],L,k,[0,0],[1,0],[0,1])};
  plan(y-.06,1,S.BETON,[.46,.44,.40]);if(des)plan(y+.05,0,S.BETON,[.5,.48,.44]);
  for(let i=0;i+1<P.length;i++){const a=K.p(...P[i]),b=K.p(...P[i+1]),J=latura(a,b),w=J.w,f=i===fr;if(w<.05)continue;const Lp=q.Lp??S.TENCUIALA;
    J.pan(z,0,w,0,y-.06,y+par,Lp,m(c,.82),c,undefined,y);J.pan(z,0,w,0,yl,y+h-.06,S.TENCUIALA,m(cl,.8),m(cl,.95));
    if(q.dungi)for(const e of q.dy||[.16,.44])J.cut(det,w/2,y+e+.06,.008,w/2+.004,.065,.014,S.TENCUIALA,hex(q.dungi),{jos:1});
    if(q.brau)J.cut(det,w/2,y+par-.02,.02,w/2+.03,.05,.05,S.TENCUIALA,hex(q.brau),{jos:1});
    if(des){J.cut(det,w/2,y+par+.02,-.05,w/2,.03,.07,S.BETON,m(c,.7));for(const e of[.04,w-.04])J.pan(z,e-.04,e+.04,-.01,y+par,yl,S.TENCUIALA,cl,cl)}
    else{const alb=q.sem>.28;J.pan(z,0,w,-.09,y+par,yl,S.VOPSEA,[1,1,1],[1,1,1],[6,1,0,q.sem]);const N=Math.max(1,Math.round(w/(o.pas??.78)));for(let e=0;e<=N;e++)J.cut(det,Math.max(.03,Math.min(w-.03,w*e/N)),(y+par+yl)/2,-.07,.032,(yl-y-par)/2,.03,S.VOPSEA,t);for(const e of[y+par+.03,yl-.04,...(q.sus?[yl-.42]:[])])J.cut(det,w/2,e,-.07,w/2,.035,.03,S.VOPSEA,t);
      if(q.rulou&&f)J.pan(det,.05,w-.05,-.05,yl-(yl-y-par)*q.rulou,yl,S.VOPSEA,q.crul||[.42,.20,.09],q.crul||[.42,.20,.09])}
    if(oct&&f){const a_=.72,b_=.62,cc=q.coct?hex(q.coct):c,T=(p,q_,s)=>{const A=[p,q_,s].map(([u,v])=>V3(J.p(u,.004),v)),B=A.map((_,i)=>[[p,q_,s][i][0],[p,q_,s][i][1]]);z.tri(...A,S.TENCUIALA,cc,...B)};if(oct&1)T([0,yl],[0,yl-b_],[a_,yl]);if(oct&2)T([w,yl],[w-a_,yl],[w,yl-b_]);if(oct&4)T([0,y+par],[a_,y+par],[0,y+par+b_]);if(oct&8)T([w,y+par],[w,y+par+b_],[w-a_,y+par]);
      if(q.ochi){const x=q.ochi<0?.2:w-1.1,D=(u,v)=>V3(J.p(u,.008),v),s=[[x,y+.28],[x+.9,y+.28],[x+(q.ochi<0?.2:.7),y+.78]];det.tri(...s.map(p=>D(...p)),S.VOPSEA,[.13,.11,.09],[0,0],[1,0],[0,1])}}}
  if(des){K.pan(z,u0,u1,.012,y,yl,S.TENCUIALA,m(cl,.45),m(cl,.5));K.pan(z,u0+.5,u1-.5,.03,y+.1,y+2.2,S.VOPSEA,[1,1,1],[1,1,1],[6,2,0,.45]);if(r()<.55)for(let e=u0+.3;e<u1-.4;){const l=.14+r()*.2,hh=.2+r()*.25;K.cut(det,e+l,y+2-hh,n-.14,l,hh,.01,S.TENCUIALA,[[.75,.75,.72],[.4,.08,.07],[.12,.17,.34],[.7,.6,.42],[.30,.45,.52]][r()*5|0]);e+=l*2+.05}}}
/* O: Y pervazul primului etaj, PAS, FL, jos (de unde începe peretele), c(k) culoarea peretelui la etajul k sau text, L materialul,
   fer [[u,lățime,{h,rosu(k),rama(k),t}]], balc [[u0,u1,{n,tl,tr,fara,fel(k,r)}]], fas [[u0,u1,[material,culoare],{y0,y1,n}]], benzi(k) [[de la,până la pervaz,mat,culoare]],
   linii(k) culoarea rostului, streasina, plus(z,det,K,H,r) */
export const fata=O=>(z,det,K,H,sm)=>{const r=amestec(sm*17+(O.sem||3)),{Y,PAS,FL}=O,y0=O.jos??0,w=K.w,G=[],et=Array.from({length:FL},(_,k)=>k),col=k=>typeof O.c==='function'?O.c(k):O.c,Lz=O.L??S.TENCUIALA;
  const cat=k=>Y+k*PAS-.95;for(const [u,l,o={}] of O.fer||[])for(const k of et){if(o.et&&!o.et(k))continue;const a=Y+k*PAS+(o.dy||0);G.push([u-l/2,u+l/2,a,a+(o.h??1.38),o,k])}
  for(const [a,b,yy,h,o={}] of O.goluri||[])G.push([a,b,yy,h,o,-1]);
  // peretele, pe etaje
  const Y_=[y0,...et.slice(1).map(cat),H];for(let k=0;k<FL;k++){const B=O.benzi?.(k);if(B){let y=Y_[k];for(const [e,L,c] of B){const t=e===null?Y_[k+1]:Math.min(Y_[k+1],Y+k*PAS+e);if(t>y)zid(z,K,0,w,y,t,0,L??Lz,hex(c),G);y=Math.max(y,t)}}else zid(z,K,0,w,Y_[k],Y_[k+1],0,Lz,hex(col(k)),G)}
  for(const [a,b,[L,c],o={}] of O.fas||[]){const n=o.n??.05;zid(z,K,a,b,o.y0??y0,o.y1??H,n,L,c,G);for(const e of[a,b])K.cut(det,e,((o.y0??y0)+(o.y1??H))/2,n/2,.012,((o.y1??H)-(o.y0??y0))/2,n/2,L,m(c,.8))}
  for(const g of G){const [a,b,y1,y2,o,k]=g,c=o.per||col(Math.max(0,k)),tm=r()<(o.maro??.16)?MARO:o.t?hex(o.t):ALB,q=r();gol(z,det,K,a,b,y1,y2,0,hex(c),()=>q<.8?.32+q*.8:q*.25,{ad:.13});for(let i=0,N=b-a>1.7?3:b-a>.95?2:1;i<=N;i++)K.cut(det,Math.max(a+.03,Math.min(b-.03,a+(b-a)*i/N)),(y1+y2)/2,-.10,.034,(y2-y1)/2,.02,S.VOPSEA,tm);for(const e of[y1+.03,y2-.03])K.cut(det,(a+b)/2,e,-.10,(b-a)/2,.035,.02,S.VOPSEA,tm);
    if(k<0)continue;if(r()<.12)K.pan(det,a+.04,b-.04,-.07,y2-(y2-y1)*(.35+r()*.6),y2,S.VOPSEA,tm===MARO?[.36,.19,.10]:[.78,.77,.73],tm===MARO?[.36,.19,.10]:[.78,.77,.73]);
    const ro=o.rosu?.(k);if(ro&&k)K.pan(z,a-.06,b+.06,.02,y1-PAS+(o.h??1.38)+.06,y1-.05,S.TENCUIALA,m(ro,.88),hex(ro));const e=r();if(e<.24)aer(z,det,K,b+.5<w&&!(O.balc||[]).some(([p,q])=>b+1>p&&b<q)?b+.5:a+.2,y1-.42-r()*.2,.02,r);else if(e<.28)antena(det,K,a-.05,y1+.2,0,r);
    if(r()<.3)for(const u of[a-.04,b-.08])K.pan(det,u,u+.12,.028,y1-.7,y1-.03,S.TENCUIALA,m(c,.95),m(c,.68))}
  // chenarele de faianță, în trepte, dintre două ferestre: [u0,u1,k0,k1,culoare]
  for(const [a,b,k0,k1,c] of O.trepte||[])for(let k=k0;k<k1;k++){const y=Y+k*PAS,s=(k-k0)%2,mj=(a+b)/2,[p,q]=s?[a,mj]:[mj,b],bara=(u0,u1,v0,v1)=>K.pan(z,Math.min(u0,u1),Math.max(u0,u1),.018,v0,v1,S.CARAMIDA,c,c);bara(p,q,y-.32,y-.14);bara(mj-.09,mj+.09,y-.32,y+PAS-.95);bara(s?mj:a,s?b:mj,y+1.55,y+1.72)}
  for(const [a,b,k,c] of O.placi||[]){const y=Y+k*PAS;zid(z,K,a,b,y-.3,y+1.65,.018,S.CARAMIDA,c,G)}
  for(const B of O.balc||[]){const [a,b,o]=B;for(const k of et){if(o.et&&!o.et(k))continue;const q=o.fel(k,r);q.sem??=r()<.78?.3+r()*.68:r()*.27;q.t??=r()<.2?MARO:r()<.12?GRIT:ALB;etaj(z,det,K,B,cat(k),PAS,q,r);if(r()<.10)aer(z,det,K,a+.7+r()*(b-a-1.4),cat(k)+.5,(o.n??.9)+.02,r);if(r()<.10)antena(det,K,a+.5,cat(k)+1.5,o.n??.9,r)}if(!o.faracap){const y=cat(FL-1)+PAS,n=o.n??.9;K.cut(z,(a+b)/2,y+.04,n/2+.05,(b-a)/2+.12,.09,n/2+.12,S.TABLA,[.42,.38,.35],{jos:1})}}
  const cr=O.rost??[.42,.40,.36];for(let k=0;k<=FL;k++){const c=O.linii?.(k);K.cut(det,w/2,cat(k),.004,w/2,c?.07:.012,c?.02:.006,S.TENCUIALA,c?hex(c):m(col(Math.min(FL-1,k)),.6))}
  // apa care se scurge de sus
  if(!O.curat)for(let u=.4;u<w-.4;u+=.9+r()*2.2){const h=.5+r()*2.2;K.pan(det,u,u+.08+r()*.2,.006,H-h,H,S.TENCUIALA,m(col(FL-1),.97),m(col(FL-1),.66))}
  const ca=O.atic??m(col(FL-1),.92);K.pan(z,0,w,.02,H,H+.55,S.TENCUIALA,m(ca,.95),hex(ca));K.cut(z,w/2,H+.62,O.sn?O.sn/2-.1:.1,w/2+.12,.06,O.sn?O.sn/2+.1:.26,S.TABLA,hex(O.streasina||'#3a322d'),{jos:1});
  O.parter?.(z,det,K,r);O.plus?.(z,det,K,H,r)};
// parter vitrat: bucăți [fel, u0, u1, opțiuni]
export const parter=(B,o={})=>(z,det,K,r)=>{const H=o.h??3.6,n=o.n??.03;for(const [t,a,b,q={}] of B){const c=q.c||'#4b4f52',w=b-a,um=(a+b)/2;
  if(t==='plin'){K.pan(z,a,b,n,0,H,q.L??S.VOPSEA,m(c,.9),hex(c));if(q.dale)for(let y=q.dale;y<H-.1;y+=q.dale)K.cut(det,um,y,n+.004,w/2,.008,.004,S.VOPSEA,m(c,.45));if(q.pas)for(let u=a+q.pas;u<b-.1;u+=q.pas)K.cut(det,u,H/2,n+.004,.008,H/2,.004,S.VOPSEA,m(c,.45))}
  else{const y=q.y??.25,s=q.sus??2.95;K.pan(z,a,b,n,0,y,S.BETON,[.5,.48,.45]);K.pan(z,a,b,n,s,H,S.VOPSEA,hex(c),hex(c));K.pan(z,a,b,n-.12,y,s,S.VOPSEA,[1,1,1],[1,1,1],[3,1,0,q.sem??r()],.28);const N=q.canat??Math.max(1,Math.round(w/1.35)),tc=hex(q.t||'#d9dbdb');for(let i=0;i<=N;i++)K.cut(z,Math.max(a+.03,Math.min(b-.03,a+w*i/N)),(y+s)/2,n-.05,.035,(s-y)/2,.05,S.VOPSEA,tc);for(const e of[y+.03,s-.03,...(q.bara?[q.bara]:[])])K.cut(z,um,e,n-.05,w/2,.035,.05,S.VOPSEA,tc);if(t==='usa'){K.cut(z,um,.09,n+.45,w/2+.3,.09,.45,S.PIATRA,[.66,.64,.6]);K.cut(det,um+.1,1.15,n+.04,.015,.25,.02,S.VOPSEA,[.3,.3,.3])}}}};
