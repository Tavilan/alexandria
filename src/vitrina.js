// Pietonala veche, bucată cu bucată: rondourile cu borduri de beton, castanii văruiți, băncile, pergolele și fântâna.
// Rondourile și nodurile cu pergole au locul și mărimea măsurate din fotografii (la fel ca mozaicul din pavaj.js).
// Coordonate pe ax: s crește de la Ion Creangă spre București, q > 0 e spre Dunării, q < 0 spre blocuri.
import * as THREE from 'three';import {S} from './materiale.js';import {inel} from './fatade.js';import {FANTANA,NODURI,axa,dep} from './pavaj.js';import {TIP_POM,POMI,POMI_NOD,POMI_LIBERI} from './pomi_centru.js';
const X0=-109.4,Z0=-216.2,C=.7431,D=.6692;export const UNGHI=Math.atan2(-D,C);
export const loc=(s,q)=>[X0+s*C-q*D,Z0+s*D+q*C],peAx=(x,z)=>[(x-X0)*C+(z-Z0)*D,-(x-X0)*D+(z-Z0)*C];
const CS=200,BUCATI=[[-2,328],[349,642],[662,816]],Q0=-20,Q1=13.6;export {FANTANA};
// rondourile obișnuite, din fotografii: [s0, s1, marginea dinspre mozaic, marginea din spate, felul, pergolă la s]
// felul: g gard viu pe margine · i iarbă cu pomi · p pământ cu tuia și castani · t tufe pline · h gard viu cu o tufă tunsă în mijloc, fără pomi
const RONDOURI=[[83.5,90.5,9.2,16.3,'t'],[95.5,115.5,9.3,16,'i'],[119,125,9.8,16.5,'i'],[142.6,169.5,9.6,16,'i'],[179.2,213.4,10.3,14,'g'],[238,252.8,9,17,'g'],[258,264.2,8.7,16,'i'],[267.5,284.5,8.6,16,'p'],[300,319.5,8.4,15,'i'],[322.2,329,4.6,10.6,'i'],
  [83,91.3,-1.2,-12,'t'],[93,118,-.5,-9.5,'g'],[119.6,125,-1,-8.5,'t'],[72.5,79.5,-10.2,-17,'t'],[154,169,-.5,-13,'i'],[174.7,190.3,-.3,-10,'i'],[195.5,212.7,-1,-9.5,'i'],[229,247.3,-1.2,-8.3,'p'],[255.3,268,-2.5,-12,'i'],[280,285.6,-1.3,-7.7,'i'],[300,305.6,-1.3,-7.7,'g'],
  [346.6,354.6,3.2,10,'p'],[359.5,377,3,15,'p'],[380.7,391.3,3,15,'p'],[395.5,411.5,3.2,14,'p'],[416.2,420.9,3,9,'t'],[425.1,430.8,3,9,'t'],[432.7,438.8,4.3,10.6,'g'],[441.6,447.8,4.1,10.6,'h'],[452.3,458.4,4.3,10.6,'i'],[461.2,469.4,4,11,'h'],[471.6,478.4,4,10.6,'g',475],
  [512,518,2.8,12,'h'],[520.5,526.2,3,12,'h'],[543.8,563,3.6,11,'i'],[568,580,3.7,10.5,'i'],[602,612.8,3.7,10,'i'],[618.5,629.8,2.8,12,'g'],[636.2,645,4,13,'t'],[676.3,685,3.6,9,'i'],[688,694.2,3.8,8,'i'],[697,705.8,3.6,9,'i'],[725.4,731,2.9,9,'p'],[733.6,740.4,2.9,10,'g'],[742.6,749.6,3,9,'g'],[752.2,758,3,11,'t'],[763.6,769.6,3,10,'i'],[772.2,777.4,3.4,9,'i'],[794.3,800.4,3.2,10,'i'],[803.2,809.6,3.2,10.5,'i'],[812.4,818,3.4,10,'i'],
  [354.6,358.6,-9.4,-16,'p'],[363.7,371.8,-9.4,-16,'g'],[377.8,391,-9.2,-16,'i',384.6],[397.5,402.6,-9.2,-16,'i'],[410,416.8,-9.8,-16,'p'],[431.5,436.2,-8.6,-16,'p'],[440,453.6,-8.4,-16.6,'p'],[461,478.4,-8.7,-16.6,'i',475],[482.2,488.2,-14.2,-20,'t'],[502.2,506.6,-14.8,-21,'i'],[511,515.6,-8.8,-17.5,'h'],[517.8,525.4,-8.8,-17.5,'h'],[549,564.4,-9,-16,'p'],[567.6,581,-9,-16,'i'],[599,604.4,-9,-16,'i'],[606.8,613.8,-9,-16,'t'],[617.8,624.4,-9.2,-17,'t'],[627.2,634.6,-8.5,-15,'p'],[636.8,641.4,-9.4,-16,'t'],
  [664.4,669.6,-7.2,-11.4,'i'],[674.8,681.4,-7,-11.3,'t'],[684.6,691.8,-7,-10.4,'p'],[694,699.8,-7,-10.4,'t'],[728.4,732.2,-7.3,-13,'p'],[734.4,740.6,-7.6,-13.2,'g'],[743.6,749.6,-7.6,-13.2,'p'],[752,758,-7.6,-13,'p'],[761.4,768.6,-7.6,-12.8,'i'],[771.4,777.2,-7.6,-12.6,'i'],[794.2,800.4,-7.6,-11.6,'t'],[803.6,809.8,-7.4,-11,'i'],[812.6,818,-7.4,-12.6,'i']];
// în jurul fântânii: tufe rotunde și ghivece mari de beton cu flori [s, q, raza, felul]
const ROTUNDE=[[485.9,-6.1,2.2,'t'],[497.5,-10.6,2.3,'t'],[506.5,1.3,2.6,'t'],[491.3,5.8,2.6,'t'],[489.3,-11.3,1.7,'f'],[506.6,-6.4,1.8,'f'],[485.6,1.6,2.0,'f']];
// nodurile: ce stă în mijlocul rondoului, spre Dunării și spre blocuri (p pergolă, b bancă)
const LANGA={19.3:'bp',43.1:'bb',67.3:'pp',133.5:'pp',221.1:'bb',293.2:'pp',537:'pp',591.6:'pp',716.3:'pp',786.2:'pp'};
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
export function pregateste(DD){const V=vitrina,mob=(t,s,q,a=0,h=0,sc=1,c)=>{const [x,z]=loc(s,q),k=Math.floor(x/CS)+','+Math.floor(-z/CS);(V.mob.get(k)||V.mob.set(k,[]).get(k)).push([t,x,z,UNGHI+a,sc,h,c])},pom=(tip,s,q,m)=>{const [x,z]=loc(s,q);DD.tr.push([Math.round(x*10),Math.round(-z*10),tip,m,1,1])};
  // complexul Burnas: peretele e la 16 m de ax pe toată lungimea, iar copertina pe stâlpi rămâne deschisă pe dedesubt
  DD.b[5492][5]=inel([[66,-41],[61,-41],[61,-60],[17,-60],[17,-38],[11,-38],[11,-16],[66,-16]]);
  for(const b of DD.b){let x=0,y=0;const P=[];for(let k=0;k<b[5].length;k+=2){x+=b[5][k];y+=b[5][k+1];P.push(peAx(x/10,-y/10))}if(P.some(p=>p[0]>-10&&p[0]<830&&Math.abs(p[1])<30))POL.push(P)}
  for(const [a,b] of BUCATI)peDale([[a,Q1],[b,Q1],[b,Q0],[a,Q0]].map(p=>loc(...p)),(k,r)=>{const T=DD.t[k]??={};(T.vit??=[]).push([r])});
  DD.tr=DD.tr.filter(t=>{const [s,q]=peAx(t[0]/10,-t[1]/10);return!(q>Q0&&q<Q1&&BUCATI.some(b=>s>b[0]-3&&s<b[1]+3)||s>640&&s<664&&Math.abs(q)<62||s>-15&&s<9&&q>-60&&q<62)});
  // locurile unde stă lumea: pe bănci, câte unul sau doi, și la povești în picioare
  const sade=alea(515),loc_=(s,q,a,k)=>{const [x,z]=loc(s,q);V.locuri.push({x,z,a:UNGHI+a,k})},banca=(s,q,a,dl=0)=>{mob('banca',s,q,a,0,1.05);const t=sade();if(t>.62)return;const U=dl?[0,1]:[1,0],n=t<.3?[-.42,.42]:[sade()<.5?-.4:.35];for(const e of n)loc_(s+U[0]*e,q+U[1]*e,a,'sit_chair_idle_neutral')},sfat=(s,q,a)=>{const x=Math.cos(a)*.5,y=Math.sin(a)*.5;loc_(s+x,q+y,-a-Math.PI/2,'gestic_talk_neutral');loc_(s-x,q-y,-a+Math.PI/2,sade()<.5?'idle_neutral':'gestic_talk_neutral')};
  let nr=0;const arie=P=>P.reduce((A,p,i)=>{const q=P[(i+1)%P.length];return A+p[0]*q[1]-q[0]*p[1]},0);
  const rond=(P,bucati,h,tip,verde,pam=0)=>{if(arie(P)>0)P=P.slice().reverse();const S_=P.map(p=>p[0]),Q_=P.map(p=>p[1]),I={P,s0:Math.min(...S_),s1:Math.max(...S_),q0:Math.min(...Q_),q1:Math.max(...Q_),n:++nr,h,tip,pam};V.insule.push(I);for(const B of bucati)peDale(B.map(p=>loc(...p)),(k,e)=>{(DD.t[k][pam?'pam':'ins']??=[]).push([e])});P.forEach((p,i)=>V.zid.push([loc(...p),loc(...P[(i+1)%P.length])]));verde(I,alea(nr*7+3),h-.09)};
  const sir=(t,a,b,pas,q,h,sc=1,un=0)=>{const n=Math.max(1,Math.round((b-a)/pas));for(let i=0;i<n;i++)mob(t,a+(i+.5)*(b-a)/n,q,un,h,sc*(b-a)/n/pas)},stat=(t,q0,q1,pas,s,h)=>{const n=Math.max(1,Math.round((q1-q0)/pas));for(let i=0;i<n;i++)mob(t,s,q0+(i+.5)*(q1-q0)/n,Math.PI/2,h,(q1-q0)/n/pas)};
  // rondourile obișnuite, cu bordură joasă de beton
  for(const [s0,s1,a,b,fel,pg] of RONDOURI){let qa=a+dep((s0+s1)/2),qb=b+dep((s0+s1)/2);const sd=Math.sign(b-a);while(Math.abs(qb-qa)>3&&zidit(s0-.4,s1+.4,Math.min(qa,qb)-.7,Math.max(qa,qb)+.7))qb-=sd*.5;if(Math.abs(qb-qa)<=3)continue;const q0=Math.min(qa,qb),q1=Math.max(qa,qb),t=Math.min(1.6,(s1-s0)*.27,(q1-q0)*.3),cut=s0>725||s0>358&&s0<412&&a>0?.25:t,m=(s0+s1)/2,c=(q0+q1)/2;
    const una=(a0,a1)=>{const P=colturi(a0,a1,q0,q1,Math.min(cut,(a1-a0)*.3));rond(P,[P],.34,0,(I,r,h)=>{const L=a1-a0,W=q1-q0,x0=a0+cut*.8,x1=a1-cut*.8;
      if(fel==='g'||fel==='t'||fel==='h'){sir('gardviu',x0,x1,2.75,q0+.75,h);sir('gardviu',x0,x1,2.75,q1-.75,h);if(W>4.4){stat('gardviu',q0+1.4,q1-1.4,2.75,a0+.75,h);stat('gardviu',q0+1.4,q1-1.4,2.75,a1-.75,h)}if(fel==='t')for(let q=q0+2;q<q1-1.7;q+=1.25)sir('gardviu',a0+1.2,a1-1.2,2.75,q,h)}
      else for(let s=a0+1.5;s<a1-1.2;s+=3.4)if(r()<.45)mob(r()<.6?'roze':'iris',s,sd>0?q0+.8:q1-.8,0,h);
      if(fel==='h'){for(const e of[-.6,.6])mob('gardviu',(a0+a1)/2,c+e,0,h-.05,.75);return}for(const [s,f,mr,dq=0] of POMI[s0+(sd>0?'d':'b')]||[])if(s>a0+.4&&s<a1-.4)pom(TIP_POM[f],s,c+Math.max(-W/2+1,Math.min(W/2-1,dq)),mr)},(sd>0?(s0>245&&s0<640&&fel!=='h')||(s0>714&&s0<748):[431.5,440,461,549,567.6].includes(s0))?1:0)};
    if(pg){una(s0,pg-2.1);una(pg+2.1,s1);if(pg-2.1-s0<1.5)V.insule.pop();mob('pergola',pg,sd>0?q0+2.2:q1-2.2,sd>0?Math.PI:0);for(const e of[-1,1])mob('jardin_r',pg+e*1.75,(sd>0?q0:q1)-sd*.2,Math.PI/2)}else una(s0,s1)}
  // nodurile: zidul alb frânt în unghi, bancă sau pergolă în mijloc, plante argintii și tuia în spate
  for(const [s0] of NODURI){const c=axa(s0);for(const sd of[1,-1]){const cu=LANGA[s0][sd>0?0:1]==='p',m=p=>[s0+p[0],c+sd*p[1]];let sp=8.7;while(sp>6.6&&zidit(s0-6,s0+6,Math.min(c+sd*5,c+sd*(sp+.6)),Math.max(c+sd*5,c+sd*(sp+.6))))sp-=.4;
      for(const e of cu?[-1,1]:[0]){const st=e?[[1.95,4.95],[3.1,4.95],[4.4,3.65],[6.35,5.6],[4.8,sp],[1.95,sp]].map(([u,v])=>[u*e,v]):[[-6.35,5.6],[-4.4,3.65],[-3.1,4.95],[3.1,4.95],[4.4,3.65],[6.35,5.6],[4.8,sp],[-4.8,sp]];
        const B=e?[[[1.95,4.95],[3.1,4.95],[4.4,3.65],[6.35,5.6],[4.8,sp],[1.95,sp]].map(([u,v])=>[u*e,v])]:[[[-6.35,5.6],[-4.4,3.65],[-3.1,4.95],[-3.1,sp],[-4.8,sp]],[[-3.1,4.95],[3.1,4.95],[3.1,sp],[-3.1,sp]],[[3.1,4.95],[4.4,3.65],[6.35,5.6],[4.8,sp],[3.1,sp]]];
        rond(st.map(m),B.map(P=>P.map(m)),.50,1,(I,r,h)=>{for(const k of e?[e]:[-1,1]){for(const [u,v] of[[4.5,4.75],[3.5,5.7],[5.2,5.7]])mob(r()<.75?'covor':'roze',...m([u*k,v]),k*sd*.6+(r()-.5)*.5,h,.55+r()*.12);for(const [d,u,f,mr] of POMI_NOD[s0]||[])if(d===sd&&Math.sign(u)===k)pom(TIP_POM[f],s0+u,c+sd*Math.min(sp-.9,6.9),mr);mob('iris',...m([k*2.9,6.6]),0,h)}if(!e){for(const u of[-2,0,2])mob(r()<.6?'covor':'roze',...m([u,5.7]),0,h,.8);sir('gardviu',s0-2.6,s0+2.6,2.75,c+sd*7.3,h)}},s0>500?1:0)}
      const rot=sd>0?Math.PI:0;if(cu){mob('pergola',s0,c+sd*6.7,rot);for(const e of[-1,1])mob('jardin_r',s0+e*1.95,c+sd*4.55,Math.PI/2)}banca(s0-(cu?0:1.1),c+sd*(cu?5.6:4.35),rot);if(!cu)banca(s0+1.3,c+sd*4.35,rot);
      const l=s0+7.9*sd;if(!zidit(l-.3,l+.3,c+sd*5.9-.3,c+sd*5.9+.3)){mob('felinar',l,c+sd*5.9,.4);mob('podoaba',l,c+sd*5.9)}mob('cos',s0-7.2*sd,c+sd*5.4,rot);if(sade()<.45)sfat(s0+(sade()-.5)*3,c+sd*2.4,sade()*6.28)}}
  // felinarele și băncile dintre noduri, pe betonul de lângă mozaic
  const intr=(s,q)=>V.insule.some(I=>inauntru(I.P,s,q))||V.insule.some(I=>s>I.s0-.7&&s<I.s1+.7&&q>I.q0-.6&&q<I.q1+.6)||Math.hypot(s-FANTANA[0],q-FANTANA[1])<6||NODURI.some(n=>Math.abs(n[0]-s)<9);
  let al=0;for(let s=9;s<818;s+=11.5){if(s>324&&s<350||s>640&&s<669)continue;al++;const sd=al%2?1:-1,c=axa(s);for(const v of[6.6,5.9,5.2,4.6]){const q=c+sd*v;if(intr(s,q)||zidit(s-.5,s+.5,q-.6,q+.6))continue;if(al%4<2){mob('felinar',s,q,.4);mob('podoaba',s,q)}else if(Math.abs(s-55)>5||sd<0){banca(s,q,sd>0?Math.PI:0);mob('cos',s+1.7,q,sd>0?Math.PI:0);if(sade()<.3)sfat(s-1,c+sd*2.6,sade()*6.28)}break}}
  mob('cos_l',57.2,6.2,0);// aici stă nea Gică
  for(const [s,q,R,f] of ROTUNDE){const P=[...Array(8)].map((_,i)=>[s+Math.cos((i+.5)*Math.PI/4)*R,q+Math.sin((i+.5)*Math.PI/4)*R]);rond(P,[P],f==='f'?.40:.28,0,(I,r,h)=>{if(f==='f')for(let i=0;i<4;i++)mob(i%2?'roze':'iris',s+Math.cos(i*1.57)*R*.4,q+Math.sin(i*1.57)*R*.4,i,h,.7);else for(let v=-R+.7;v<R-.4;v+=1.05){const l=Math.sqrt(R*R-v*v)*2-.8;if(l>1)mob('gardviu',s,q+v,0,h-.52,l/2.92)}})}
  mob('pergola',423,9.2,Math.PI);
  // pergolele cu bancă de la intrarea dinspre piață
  for(const [q,sd] of[[3.6,1],[-6.1,-1]]){const a=sd>0?Math.PI:0;mob('pergola',665.6,q,a);banca(665.6,q+sd*.45,a);for(const e of[-1,1])mob('jardin_r',665.6+e*2.35,q-sd*.5,Math.PI/2)}
  {mob('pergola',509.8,-6.9,0);banca(509.8,-7.3,0);for(const e of[-1,1])mob('jardin_r',509.8+e*2.3,-6.4,Math.PI/2)}
  // stâlpișorii roșii și albi de la trecerile de pietoni
  for(let q=-6;q<61;q+=1.55)if(q<-3.2||q>3.4)mob((q*7|0)%2?'bol_r':'bol_a',8.6,q);for(const s of[641.6,664])for(let q=-6.6;q<9;q+=1.5)if(Math.abs(q)>3)mob((q*7|0)%2?'bol_r':'bol_a',s,q);
  // parcările de o parte și de alta a străzii Constantin Brâncoveanu, pline ca în fotografii: [s, de la q, la q, înclinarea]
  {const r=alea(663),FEL=['logan','logan','hatch','clio','sedan','sedan','break_','c1310','matiz','suv','furgon'];for(const [s,a,b,u] of[[660.4,8.6,66,.95],[645.9,14,48,2.2],[660.4,-62,-9.4,2.2],[645.9,-60,-19,.95],[5.5,9.5,62,.3],[-6.3,14,62,-.25],[332,13,27,.3],[346.3,17,60,-.3],[332,-60,-13,-.3],[346.3,-60,-13,.3]])for(let q=a;q<b;q+=2.95)if(r()<.9)mob(FEL[r()*FEL.length|0],s,q,u+(r()-.5)*.08+(r()<.25?Math.PI:0),0,1,r()*16|0)}for(const [s,q,f,mr] of POMI_LIBERI)pom(TIP_POM[f],s,q+(s<322?dep(s)*.4:0),mr);
  // fântâna: bazinul oprește mersul
  const F=FANTANA,k=16,R=4.15;for(let i=0;i<k;i++){const p=i=>loc(F[0]+Math.cos(i/k*6.2832)*R,F[1]+Math.sin(i/k*6.2832)*R);V.zid.push([p(i),p(i+1)])}mob('felinar',491.8,-12.2,.4);mob('felinar',500,6.4,.4);mob('felinar',482.8,4.6,.4);banca(492.6,-9,0);banca(488.9,1.1,Math.PI/2,1);banca(503.4,-4.6,-Math.PI/2,1);
  return V}
const V3=(p,y)=>new THREE.Vector3(p[0],y,p[1]);
export function ridica(k,z,det){const acasa=(s,q)=>{const [x,y]=loc(s,q);return Math.floor(x/CS)+','+Math.floor(-y/CS)===k};
  for(const I of vitrina.insule){if(!acasa((I.s0+I.s1)/2,(I.q0+I.q1)/2))continue;const r=alea(I.n*31),b=.13,h=I.h,nv=I.P.length,g=I.tip?.30:.20,inl=d=>I.P.map((p,i)=>{const a=I.P[(i+nv-1)%nv],c=I.P[(i+1)%nv],u=[p[0]-a[0],p[1]-a[1]],v=[c[0]-p[0],c[1]-p[1]],lu=Math.hypot(...u),lv=Math.hypot(...v),n1=[u[1]/lu,-u[0]/lu],n2=[v[1]/lv,-v[0]/lv],k=Math.max(.35,1+n1[0]*n2[0]+n1[1]*n2[1]);return[p[0]+(n1[0]+n2[0])*d/k,p[1]+(n1[1]+n2[1])*d/k]}),A=I.P,B=inl(.035),E=inl(g),pt=p=>loc(...p);
    A.forEach((a,i)=>{const j=(i+1)%nv,L=Math.hypot(A[j][0]-a[0],A[j][1]-a[1]),n=Math.max(1,Math.round(L/1.35)),lp=(P,t)=>pt([P[i][0]+(P[j][0]-P[i][0])*t,P[i][1]+(P[j][1]-P[i][1])*t]);
      for(let e=0;e<n;e++){const t0=e/n,t1=(e+1)/n,v=.80+r()*.20,g=r(),c=I.tip?[.95*v,.90*v,.80*v]:[.70*v,.69*v,.66*v],cj=c.map(q=>q*(.52+.2*g)),a0=lp(A,t0),a1=lp(A,t1),b0=lp(B,t0),b1=lp(B,t1),e0=lp(E,t0),e1=lp(E,t1),dy=(r()-.5)*.012;
        const jo=b+Math.min(.14,(h-b)*.4);z.quad(V3(a0,b-.05),V3(a1,b-.05),V3(a1,jo),V3(a0,jo),S.PIATRA,cj);z.quad(V3(a0,jo),V3(a1,jo),V3(a1,h-.03+dy),V3(a0,h-.03+dy),S.PIATRA,c);z.quad(V3(a0,h-.03+dy),V3(a1,h-.03+dy),V3(b1,h+dy),V3(b0,h+dy),S.PIATRA,c);z.quad(V3(b0,h+dy),V3(b1,h+dy),V3(e1,h+dy),V3(e0,h+dy),S.PIATRA,c.map(q=>q*.94));z.quad(V3(e1,h-.09),V3(e0,h-.09),V3(e0,h+dy),V3(e1,h+dy),S.PIATRA,cj);
        // șanțuri orizontale, ca la travertin, și rostul dintre bucăți
        const mx=(a0[0]+a1[0])/2,mz=(a0[1]+a1[1])/2,an=Math.atan2(-(a1[1]-a0[1]),a1[0]-a0[0]),l=Math.hypot(a1[0]-a0[0],a1[1]-a0[1])/2;if(I.tip)for(const y of[.21,.285,.36,.43])det.cutie(mx,y,mz,an,l*(.86+r()*.12),.007+r()*.004,.004,S.VOPSEA,[.26,.23,.18]);det.cutie(a1[0],(b+h)/2,a1[1],an,.009,(h-b)/2,.006,S.VOPSEA,[.12,.105,.085]);
        if(r()<.16){const q=r(),x=a0[0]+(a1[0]-a0[0])*q,w=a0[1]+(a1[1]-a0[1])*q;det.cutie(x,h-.022+dy,w,an+.2,.05+r()*.09,.028,.012,S.BETON,[.42,.39,.34])}}});
    z.plan([E.map(pt)],h-.06,S.CURTE,I.pam?[.25,.19,.15]:[.50,.42,.31],I.pam?[13,0,0,0]:undefined)}
  const [fs,fq]=FANTANA;if(acasa(fs,fq)){const [x,y]=loc(fs,fq),N=40,ALB=[.86,.86,.82],AB=[.07,.23,.44],P=(R,a)=>[x+Math.cos(a)*R,y-Math.sin(a)*R];
    z.strung(x,y,[[4.10,.05],[4.10,.17],[4.0,.18,S.TENCUIALA,ALB],[4.0,.60,S.TENCUIALA,ALB],[4.14,.62,S.TENCUIALA,ALB],[4.16,.72,S.TENCUIALA,ALB],[4.12,.76,S.TENCUIALA,[.93,.93,.90]],[3.60,.76,S.TENCUIALA,ALB],[3.56,.73],[3.54,.20]],N,S.VOPSEA,AB);// plăci albe, buză lată, bazin vopsit albastru
    {const c=[...Array(N)].map((_,i)=>{const a=-i/N*6.2832;return[x+Math.cos(a)*3.56,y+Math.sin(a)*3.56]});z.plan([c],.50,S.VOPSEA,[.09,.17,.18])}
    for(let i=0;i<N;i++){const a=i/N*6.2832,p=P(4.0,a);det.cutie(p[0],.39,p[1],a+Math.PI/2,.007,.205,.008,S.VOPSEA,[.36,.36,.34]);if(i%4===1){const q=P(3.99,a+.06);det.cutie(q[0],.52-(i%3)*.03,q[1],a+.06+Math.PI/2,.02+(i%5)*.008,.07,.012,S.TENCUIALA,[.60,.60,.55])}}
    for(let i=0;i<4;i++){const a=i*1.571+.7,p=P(2.5,a);det.cutie(p[0],.55,p[1],a+Math.PI/2,.22,.07,.13,S.TENCUIALA,ALB)}// reflectoarele din bazin
    z.strung(x,y,[[.92,.40],[.80,.72],[.78,1.02],[1.12,1.42]],28,S.VOPSEA,AB);z.strung(x,y,[[1.10,1.40],[1.72,1.44],[1.74,1.76],[1.66,1.80],[1.56,1.74],[0,1.72]],36,S.BETON,[.62,.60,.40]);z.strung(x,y,[[.04,1.7],[.03,2.05],[0,2.06]],8,S.VOPSEA,[.3,.3,.3]);
    // apa: două coroane de jeturi subțiri, din farfurie și peste marginea ei
    const jet=(R0,h0,R1,h1,sus,a,g)=>{const n=9;for(let i=0;i<n;i++){const u=(i+.5)/n,R=R0+(R1-R0)*u,h=h0+(h1-h0)*u+4*sus*u*(1-u),dR=(R1-R0)/n,dh=(h1-h0)/n+4*sus*(1-2*u)/n,l=Math.hypot(dR,dh)/2,w=g*(.7+u*.7),A=P(R-dR/2,a),B=P(R+dR/2,a),q=[-Math.sin(a)*w,-Math.cos(a)*w],V=(p,s,y)=>new THREE.Vector3(p[0]+q[0]*s,y,p[1]+q[1]*s);if(l){const c=[1.0,1.05,1.08],f=[V(A,-1,h-dh/2),V(A,1,h-dh/2),V(B,1,h+dh/2),V(B,-1,h+dh/2)];det.quad(...f,S.VOPSEA,c);det.quad(f[3],f[2],f[1],f[0],S.VOPSEA,c)}}};
    for(let i=0;i<26;i++){const a=i/26*6.2832;jet(.12,1.9,1.05+(i%2)*.3,1.76,.75+(i%2)*.18,a,.007)}for(let i=0;i<18;i++)jet(1.72,1.76,2.02+(i%3)*.12,.50,.02,i/18*6.2832+.1,.009)}}
// mobilierul care există numai aici
export function mobilier(nou){const lemn=[[.62,.36,.14],[.55,.31,.12],[.68,.41,.17]],n=[.045,.045,.048];
  nou('cos_l',120,q=>{q.strung(0,0,[[.045,0],[.045,1.02],[0,1.03]],8,S.VOPSEA,n);q.strung(0,0,[[.17,0],[.17,.03],[0,.035]],12,S.VOPSEA,n);q.strung(0,0,[[.24,1.03],[.24,1.06],[0,1.07]],16,S.VOPSEA,n);for(let i=0;i<14;i++){const a=i/14*6.2832;q.cutie(Math.cos(a)*.205,.56,-Math.sin(a)*.205,a+Math.PI/2,.041,.29,.011,S.VOPSEA,lemn[i%3])}for(const y of[.32,.8])q.strung(0,0,[[.192,y],[.192,y+.03]],16,S.VOPSEA,n);q.strung(0,0,[[.19,.3],[0,.301]],12,S.VOPSEA,n)});
  for(const [t,c] of[['bol_r',[.62,.05,.05]],['bol_a',[.92,.92,.90]]])nou(t,120,q=>q.strung(0,0,[[.055,0],[.055,.52],[.04,.56],[0,.57]],8,S.VOPSEA,c));
  nou('jardin_r',120,q=>{const c=[.52,.115,.09];for(const [y,h,a,b] of[[.09,.09,.40,.22],[.25,.08,.46,.27],[.41,.08,.52,.32],[.535,.045,.57,.37]])q.cutie(0,y,0,0,a,h,b,S.BETON,c.map(v=>v*1.35),{jos:1,sus:y>.5?S.CURTE:S.BETON,csus:y>.5?[.45,.34,.26]:c})});
  nou('covor',420,q=>q.cutie(0,.02,0,0,1.2,.03,.62,S.CURTE,[.40,.40,.33])).castShadow=false;
  // podoaba de Crăciun rămasă pe stâlp tot anul: un inel de sârmă cu o stea
  nou('podoaba',60,q=>{const c=[.62,.60,.55];for(let i=0;i<18;i++){const a=(i+.5)/18*6.2832;q.cutie(.52+Math.cos(a)*.42,2.45+Math.sin(a)*.42,0,0,.013,.013+.075*Math.abs(Math.cos(a)),.013,S.VOPSEA,c);q.cutie(.52+Math.cos(a)*.42,2.45+Math.sin(a)*.42,0,0,.013+.075*Math.abs(Math.sin(a)),.013,.013,S.VOPSEA,c)}for(let i=0;i<5;i++){const a=i/5*6.2832+1.57;for(let e=1;e<5;e++)q.cutie(.52+Math.cos(a)*.065*e,2.45+Math.sin(a)*.065*e,0,0,.026,.026,.008,S.VOPSEA,[.75,.62,.22])}for(const y of[2.1,2.8])q.cutie(.14,y,0,0,.14,.01,.01,S.VOPSEA,c)}).castShadow=false}
