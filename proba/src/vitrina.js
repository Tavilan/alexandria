// Pietonala veche, bucată cu bucată: rondourile cu borduri de beton, castanii văruiți, băncile, pergolele și fântâna.
// Coordonate pe ax: s crește de la Ion Creangă spre București, q > 0 e spre Dunării, q < 0 spre blocuri.
import * as THREE from 'three';import {S} from './materiale.js';
const X0=-109.4,Z0=-216.2,C=.7431,D=.6692;export const UNGHI=Math.atan2(-D,C);
export const loc=(s,q)=>[X0+s*C-q*D,Z0+s*D+q*C],peAx=(x,z)=>[(x-X0)*C+(z-Z0)*D,-(x-X0)*D+(z-Z0)*C];
const CS=200,BUCATI=[[-2,328],[349,642],[662,816]],Q0=-20,Q1=13.6;export const FANTANA=[487,9];
export const inVitrina=(x,z)=>{const [s,q]=peAx(x,z);return Math.abs(q)<14&&BUCATI.some(b=>s>b[0]&&s<b[1])};
const alea=n=>{let a=(n*2654435761)>>>0;return()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
// taie un poligon convex la marginile unei dale și îl scrie ca în oras.json: decimetri, diferențe, y = -z
export function taie(P,i,j){for(const [k,m,sg] of[[0,i*CS,1],[0,(i+1)*CS,-1],[1,-(j+1)*CS,1],[1,-j*CS,-1]]){const O=[];P.forEach((a,n)=>{const b=P[(n+1)%P.length],u=(a[k]-m)*sg,v=(b[k]-m)*sg;if(u>=0)O.push(a);if(u*v<0){const t=u/(u-v);O.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}});P=O;if(P.length<3)return null}
  let x=0,y=0;const r=[];for(const p of P){const a=Math.round(p[0]*10),b=Math.round(-p[1]*10);r.push(a-x,b-y);x=a;y=b}return r}
const peDale=(P,f)=>{const X=P.map(p=>p[0]),Z=P.map(p=>p[1]);for(let i=Math.floor(Math.min(...X)/CS);i<=Math.floor(Math.max(...X)/CS);i++)for(let j=Math.floor(-Math.max(...Z)/CS);j<=Math.floor(-Math.min(...Z)/CS);j++){const r=taie(P,i,j);if(r)f(i+','+j,r)}};
const colturi=(s0,s1,q0,q1,t)=>[[s0+t,q1],[s1-t,q1],[s1,q1-t],[s1,q0+t],[s1-t,q0],[s0+t,q0],[s0,q0+t],[s0,q1-t]];
const POL=[];// amprentele clădirilor din jur, în (s, q)
const inauntru=(P,s,q)=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++)if((P[i][1]>q)!==(P[j][1]>q)&&s<(P[j][0]-P[i][0])*(q-P[i][1])/(P[j][1]-P[i][1])+P[i][0])c=!c;return c};
const zidit=(s0,s1,q0,q1)=>{for(let s=s0;s<=s1+.01;s+=1)for(let q=q0;q<=q1+.01;q+=.8)if(POL.some(P=>inauntru(P,s,q)))return true;return false};
export const vitrina={insule:[],mob:new Map(),locuri:[],zid:[],fant:null};
// pavajul nou, rondourile și mobilierul; se cheamă înainte de a ridica orașul
export function pregateste(DD){const V=vitrina,mob=(t,s,q,a=0,h=0,sc=1)=>{const [x,z]=loc(s,q),k=Math.floor(x/CS)+','+Math.floor(-z/CS);(V.mob.get(k)||V.mob.set(k,[]).get(k)).push([t,x,z,UNGHI+a,sc,h])},pom=(tip,s,q,m)=>{const [x,z]=loc(s,q);DD.tr.push([Math.round(x*10),Math.round(-z*10),tip,m,1])};
  for(const b of DD.b){let x=0,y=0;const P=[];for(let k=0;k<b[5].length;k+=2){x+=b[5][k];y+=b[5][k+1];P.push(peAx(x/10,-y/10))}if(P.some(p=>p[0]>-10&&p[0]<830&&Math.abs(p[1])<30))POL.push(P)}
  for(const [a,b] of BUCATI)peDale([[a,Q1],[b,Q1],[b,Q0],[a,Q0]].map(p=>loc(...p)),(k,r)=>{const T=DD.t[k]??={};(T.vit??=[]).push([r])});
  DD.tr=DD.tr.filter(t=>{const [s,q]=peAx(t[0]/10,-t[1]/10);return!(q>Q0&&q<Q1&&BUCATI.some(b=>s>b[0]-3&&s<b[1]+3))});
  // locurile unde stă lumea: pe bănci, câte unul sau doi, și la povești în picioare
  const sade=alea(515),loc_=(s,q,a,k)=>{const [x,z]=loc(s,q);V.locuri.push({x,z,a:UNGHI+a,k})},banca=(s,q,a,dl=0)=>{mob('banca',s,q,a,0,1.05);const t=sade();if(t>.62)return;const U=dl?[0,1]:[1,0],n=t<.3?[-.42,.42]:[sade()<.5?-.4:.35];for(const e of n)loc_(s+U[0]*e,q+U[1]*e,a,'sit_chair_idle_neutral')},sfat=(s,q,a)=>{const x=Math.cos(a)*.5,y=Math.sin(a)*.5;loc_(s+x,q+y,-a-Math.PI/2,'gestic_talk_neutral');loc_(s-x,q-y,-a+Math.PI/2,sade()<.5?'idle_neutral':'gestic_talk_neutral')};
  const insula=(s0,s1,sd,n)=>{let q0=7.7,q1=12.3;if(sd<0)[q0,q1]=[-q1,-q0];if(sd<0&&s1>239&&s0<259)return 0;if(sd>0&&s1>478&&s0<497)return 0;if(zidit(s0-1.2,s1+1.2,q0-1.4,q1+1.4)){// loc strâmt: rondoul se îngustează spre alee sau dispare
      if(sd<0){q0=-10.6}else q1=10.6;if(zidit(s0-1,s1+1,q0-1.2,q1+1.2))return 0}
    const P=colturi(s0,s1,q0,q1,1.15),r=alea(n*7+(sd>0?3:0)),I={P,s0,s1,q0,q1,n};V.insule.push(I);const m=(s0+s1)/2,c=(q0+q1)/2,lat=q1-q0;
    peDale(colturi(s0+.3,s1-.3,q0+.3,q1-.3,1).map(p=>loc(...p)),(k,e)=>{(DD.t[k].ins??=[]).push([e])});P.forEach((p,i)=>V.zid.push([loc(...p),loc(...P[(i+1)%8])]));
    const fel=(n+(sd>0?1:0))%4,h=.27,spre=sd>0?q0:q1,sp=Math.sign(c-spre),dos=sd>0?q1:q0;
    const gard=(q,a,b)=>{const L=b-a,k=Math.max(1,Math.round(L/2.75));for(let i=0;i<k;i++)mob('gardviu',a+(i+.5)*L/k,q,0,h-.06,L/k/2.92)};
    if(fel!==2)gard(spre+sp*.78,s0+1.1,s1-1.1);else{for(let s=s0+1.6;s<s1-1.2;s+=2.35)mob(r()<.5?'roze':'iris',s,spre+sp*.7,0,h,1);}
    if(lat>3.5&&fel!==1)gard(dos-sp*.78,s0+1.1,s1-1.1);
    for(const [s,g] of fel===3?[[m-3.9,1],[m+3.9,1]]:[[m,1]]){pom(r()<.62?7:r()<.5?0:8,s+r()-.5,c+(lat>3.5?0:sp*.5),sd>0&&s>424&&s<482?62+r()*8:92+r()*26)}
    if(fel===0||fel===2)for(const s of[s0+1.9,s1-1.9])pom(2,s,c+sp*.2,30+r()*10);
    // covor de plante argintii și flori între garduri
    for(let s=s0+2.6;s<s1-2;s+=2.5)if(Math.abs(s-m)>1.2)mob(r()<.62?'covor':'roze',s,c+(r()-.5)*.5,(r()-.5)*.3,h,.95+r()*.2);return 1};
  let n=0;for(const [B,a,b] of[[0,3.5,327],[1,351.5,641],[2,664.5,815]]){const PAS=21.5,st=B?a:1.75;for(let s=st;s<b;s+=PAS){const s0=Math.max(a,s),s1=Math.min(b,s+16);n++;if(s1-s0>7)for(const sd of[1,-1])insula(s0,s1,sd,n);
      const g=s+16+2.75;if(g>b-1.5)continue;
      for(const sd of[1,-1]){const in_=(q0,q1)=>!zidit(g-2.6,g+2.6,Math.min(q0*sd,q1*sd),Math.max(q0*sd,q1*sd)),rot=sd>0?Math.PI:0;if(sd<0&&g>236&&g<262||sd>0&&g>474&&g<500)continue;
        if(B===0&&Math.abs(g-63)<4&&sd>0){mob('cos_l',g+1.75,7,0);continue}// aici stă nea Gică
        if((n+(B?1:0))%3===1&&in_(7,12.4)){mob('pergola',g,9.6*sd,rot);for(const e of[-1,1])mob('jardin_r',g+e*2.05,8.1*sd,Math.PI/2)}
        else if(in_(6,9)){banca(g,7.35*sd,rot);if((n+sd)%2)banca(g,10.2*sd,rot);if(sade()<.3)sfat(g+(sade()-.5)*2,5.3*sd,sade()*6.28);mob('cos_l',g+(sd>0?1.5:-1.5),7.3*sd,0)}
        if(in_(6,8)&&(n+(sd>0?1:0))%2===0){mob('felinar',g-2.15*sd,7.1*sd,.4);mob('podoaba',g-2.15*sd,7.1*sd,0)}}}}
  // fântâna: bazinul oprește mersul
  const F=FANTANA,k=16,R=4.15;for(let i=0;i<k;i++){const p=i=>loc(F[0]+Math.cos(i/k*6.2832)*R,F[1]+Math.sin(i/k*6.2832)*R);V.zid.push([p(i),p(i+1)])}for(const e of[-1,1]){mob('felinar',F[0]+e*7.1,F[1]-5.2,.4);mob('podoaba',F[0]+e*7.1,F[1]-5.2);banca(F[0]+e*6.2,F[1]+.4,e>0?-Math.PI/2:Math.PI/2,1);mob('jardin_r',F[0]+e*6.4,F[1]-2.6,Math.PI/2)}
  return V}
const V3=(p,y)=>new THREE.Vector3(p[0],y,p[1]);
export function ridica(k,z,det){const acasa=(s,q)=>{const [x,y]=loc(s,q);return Math.floor(x/CS)+','+Math.floor(-y/CS)===k};
  for(const I of vitrina.insule){if(!acasa((I.s0+I.s1)/2,(I.q0+I.q1)/2))continue;const r=alea(I.n*31+(I.q0>0?5:0)),b=.13,h=.46,inl=(d,t)=>colturi(I.s0+d,I.s1-d,I.q0+d,I.q1-d,1.15-d*.4),A=I.P,B=inl(.035),E=inl(.26),pt=p=>loc(...p);
    A.forEach((a,i)=>{const j=(i+1)%8,L=Math.hypot(A[j][0]-a[0],A[j][1]-a[1]),n=Math.max(1,Math.round(L/1.35)),lp=(P,t)=>pt([P[i][0]+(P[j][0]-P[i][0])*t,P[i][1]+(P[j][1]-P[i][1])*t]);
      for(let e=0;e<n;e++){const t0=e/n,t1=(e+1)/n,v=.80+r()*.20,g=r(),c=[.93*v,.875*v,.755*v],cj=c.map(q=>q*(.52+.2*g)),a0=lp(A,t0),a1=lp(A,t1),b0=lp(B,t0),b1=lp(B,t1),e0=lp(E,t0),e1=lp(E,t1),dy=(r()-.5)*.012;
        z.quad(V3(a0,b-.05),V3(a1,b-.05),V3(a1,b+.14),V3(a0,b+.14),S.PIATRA,cj);z.quad(V3(a0,b+.14),V3(a1,b+.14),V3(a1,h-.03+dy),V3(a0,h-.03+dy),S.PIATRA,c);z.quad(V3(a0,h-.03+dy),V3(a1,h-.03+dy),V3(b1,h+dy),V3(b0,h+dy),S.PIATRA,c);z.quad(V3(b0,h+dy),V3(b1,h+dy),V3(e1,h+dy),V3(e0,h+dy),S.PIATRA,c.map(q=>q*.94));z.quad(V3(e1,.38),V3(e0,.38),V3(e0,h+dy),V3(e1,h+dy),S.PIATRA,cj);
        // șanțuri orizontale, ca la travertin, și rostul dintre bucăți
        const mx=(a0[0]+a1[0])/2,mz=(a0[1]+a1[1])/2,an=Math.atan2(-(a1[1]-a0[1]),a1[0]-a0[0]),l=Math.hypot(a1[0]-a0[0],a1[1]-a0[1])/2;for(const y of[.21,.285,.36])det.cutie(mx,y,mz,an,l*(.86+r()*.12),.007+r()*.004,.004,S.VOPSEA,[.26,.23,.18]);det.cutie(a1[0],(b+h)/2,a1[1],an,.009,(h-b)/2,.006,S.VOPSEA,[.12,.105,.085]);
        if(r()<.16){const q=r(),x=a0[0]+(a1[0]-a0[0])*q,w=a0[1]+(a1[1]-a0[1])*q;det.cutie(x,h-.022+dy,w,an+.2,.05+r()*.09,.028,.012,S.BETON,[.42,.39,.34])}}});
    z.plan([E.map(pt)],.40,S.CURTE,[.62,.50,.38])}
  const [fs,fq]=FANTANA;if(acasa(fs,fq)){const [x,y]=loc(fs,fq),T=[1.02,.90,.66],T2=[.86,.70,.46],N=40;
    z.strung(x,y,[[4.12,.05],[4.12,.16,S.PIATRA,T2],[4.0,.17],[3.97,.52,S.PIATRA,T],[4.06,.55],[4.08,.62],[4.03,.68],[3.62,.68],[3.56,.63],[3.54,.20]],N,S.PIATRA,T);// peretele și buza rotunjită
    {const c=[...Array(N)].map((_,i)=>{const a=-i/N*6.2832;return[x+Math.cos(a)*3.56,y+Math.sin(a)*3.56]});z.plan([c],.24,S.TENCUIALA,[.50,.68,.76])}
    for(let i=0;i<N;i++){const a=i/N*6.2832;det.cutie(x+Math.cos(a)*4.0,.35,y-Math.sin(a)*4.0,a+Math.PI/2,.007,.17,.008,S.VOPSEA,[.26,.17,.09]);if(i%3===0)det.cutie(x+Math.cos(a+.05)*3.99,.44-(i%4)*.02,y-Math.sin(a+.05)*3.99,a+.05+Math.PI/2,.022+(i%5)*.008,.09+(i%4)*.02,.012,S.PIATRA,[.70,.50,.30])}
    z.strung(x,y,[[.95,.22],[.80,.34],[.42,.62],[.33,1.0],[.38,1.32],[.70,1.62],[1.42,1.80],[1.50,1.88],[1.44,1.93],[.2,1.84],[.2,2.02],[0,2.04]],28,S.BETON,[.90,.88,.82]);
    for(let i=0;i<10;i++){const a=i/10*6.2832;det.strung(x+Math.cos(a)*2.7,y-Math.sin(a)*2.7,[[.03,.24],[.022,.46],[0,.47]],6,S.VOPSEA,[.36,.25,.16])}}}
// mobilierul care există numai aici
export function mobilier(nou){const lemn=[[.62,.36,.14],[.55,.31,.12],[.68,.41,.17]],n=[.045,.045,.048];
  nou('cos_l',120,q=>{q.strung(0,0,[[.045,0],[.045,1.02],[0,1.03]],8,S.VOPSEA,n);q.strung(0,0,[[.17,0],[.17,.03],[0,.035]],12,S.VOPSEA,n);q.strung(0,0,[[.24,1.03],[.24,1.06],[0,1.07]],16,S.VOPSEA,n);for(let i=0;i<14;i++){const a=i/14*6.2832;q.cutie(Math.cos(a)*.205,.56,-Math.sin(a)*.205,a+Math.PI/2,.041,.29,.011,S.VOPSEA,lemn[i%3])}for(const y of[.32,.8])q.strung(0,0,[[.192,y],[.192,y+.03]],16,S.VOPSEA,n);q.strung(0,0,[[.19,.3],[0,.301]],12,S.VOPSEA,n)});
  nou('jardin_r',120,q=>{const c=[.52,.115,.09];for(const [y,h,a,b] of[[.09,.09,.40,.22],[.25,.08,.46,.27],[.41,.08,.52,.32],[.535,.045,.57,.37]])q.cutie(0,y,0,0,a,h,b,S.BETON,c.map(v=>v*1.35),{jos:1,sus:y>.5?S.CURTE:S.BETON,csus:y>.5?[.45,.34,.26]:c})});
  nou('covor',420,q=>q.cutie(0,.02,0,0,1.2,.03,.62,S.CURTE,[.40,.40,.33])).castShadow=false;
  // podoaba de Crăciun rămasă pe stâlp tot anul: un inel de sârmă cu o stea
  nou('podoaba',60,q=>{const c=[.62,.60,.55];for(let i=0;i<18;i++){const a=(i+.5)/18*6.2832;q.cutie(.52+Math.cos(a)*.42,2.45+Math.sin(a)*.42,0,0,.013,.013+.075*Math.abs(Math.cos(a)),.013,S.VOPSEA,c);q.cutie(.52+Math.cos(a)*.42,2.45+Math.sin(a)*.42,0,0,.013+.075*Math.abs(Math.sin(a)),.013,.013,S.VOPSEA,c)}for(let i=0;i<5;i++){const a=i/5*6.2832+1.57;for(let e=1;e<5;e++)q.cutie(.52+Math.cos(a)*.065*e,2.45+Math.sin(a)*.065*e,0,0,.026,.026,.008,S.VOPSEA,[.75,.62,.22])}for(const y of[2.1,2.8])q.cutie(.14,y,0,0,.14,.01,.01,S.VOPSEA,c)}).castShadow=false}
