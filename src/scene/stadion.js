// Împrejurimile stadionului: plasa verde de șantier de pe stradă, gardul din plăci de beton și cel de fier din spate, turnichetele, pământul bătătorit.
import {S} from '../materiale.js';import {VEST,EST} from '../stadion.js';
const O=[580.4,-600.8],SI=.743,CO=.669,L=(x,z)=>{const a=x-O[0],b=z-O[1];return[a*SI+b*CO,-a*CO+b*SI]},W=102.9;
const STR=[[-58,73.6],[57,73.6],[57,50]],PLACI=[L(603,-697),L(648,-700.5),L(690,-706)],FIER=[L(548,-692),L(556,-688)],FIER2=[L(564,-692.8),L(579,-695),L(601,-690.5),L(603,-697)];
const lung=(p,q)=>Math.hypot(q[0]-p[0],q[1]-p[1]),imparte=(p,q,l)=>{const n=Math.max(1,Math.round(lung(p,q)/l));return[...Array(n)].map((_,i)=>[0,1].map(e=>[0,1].map(k=>p[k]+(q[k]-p[k])*(i+e)/n)))},siruri=(P,l)=>P.slice(1).flatMap((q,i)=>imparte(P[i],q,l));
export const stadionScena={id:'stadion',o:O,az:132,inloc:[1615,1616,1645,2043,2044,2045,2046,2078],
  goleste:[[[-61,-68],[-61,79],[57.5,79],[57.5,-68]],[L(540,-697.6),L(603,-697.8),L(648,-699.8),L(640,-680),L(560,-660)]],
  sol:[{m:'pamant',c:'#a8957a',h:.055,p:[[-60,-66],[-60,74],[57,74],[57,-66]]},{m:'pietris',c:'#b9a88c',h:.137,p:[[-60,73],[-60,77.6],[57,77.6],[57,73]]},{m:'pietris',c:'#a89878',h:.137,p:[L(546,-697.4),L(604,-697.8),L(612,-684),L(560,-670)]},{m:'beton',h:.07,p:[[-60.3,-70],[-60.3,-60],[42,-60],[42,-70]]},{m:'beton',h:.07,p:[[-53,58],[-53,69],[51,69],[51,58]]}],
  ziduri:[[VEST[0],VEST[0]+W,40,65.5],[EST[0],EST[0]+W,-67.4,-43]],
  pomi:[[608,-693,5,96],[617,-694,0,112],[626,-693.5,5,108],[634,-694.5,0,104],[643,-695,5,112],[652,-697,12,90],[661,-698,0,108],[670,-700,5,96],[599,-692,3,56]].map(([x,z,t,k])=>[t,...L(x,z),k]),
  firme:siruri(STR,3.7).map(([p,q],i)=>({d:'plasa_verde',pct:[q,p],h:1.95,y:.08,dublu:1,arg:{k:i%5}})),
  obiecte:[['clio',...L(588,-701.5),0,1,0,'#15171c'],['logan',...L(612,-703.4),0,1,0,'#5a4030'],['suv',...L(619,-703.8),0,1,0,'#dfe1e2'],['hatch',...L(634,-704.4),0,1,0,'#8d8f90'],['sedan',...L(641,-704.7),0,1,0,'#c9cbcc']].map(o=>{o[3]=-42;return o}),
  garduri:[STR,PLACI,FIER,FIER2].map(p=>({p,t:'fara'})),
  anume({z,det,K}){const V=S.VOPSEA,cut=(zz,s,d,y,u,a,b,c,L_,C)=>{const [x,q]=K.la(s,d);zz.cutie(x,y,q,u,a,b,c,L_,C,{jos:1})},ung=(p,q)=>{const A=K.la(...p),B=K.la(...q);return Math.atan2(-(B[1]-A[1]),B[0]-A[0])};
    for(const [p,q] of siruri(STR,3.7))cut(z,...p,1.12,.3,.055,1.12,.055,V,[.36,.17,.08]);
    // plăcile ondulate de beton, îngălbenite, între stâlpi
    for(const [p,q] of siruri(PLACI,2.6)){const u=ung(p,q),l=lung(p,q),c=[(p[0]+q[0])/2,(p[1]+q[1])/2];for(let e=0;e<5;e++)cut(z,...c,.24+e*.42,u,l/2,.2,.045+(e%2)*.02,S.BETON,e<1?[1.15,1.1,1.0]:[1.32,1.02-(e%2)*.05,.62]);cut(z,...p,1.12,u,.08,1.12,.09,S.BETON,[1.2,1.05,.8])}
    const fier=(P,H=1.75)=>{for(const [p,q] of siruri(P,2.5)){const u=ung(p,q),l=lung(p,q);cut(z,...p,H/2+.1,u,.035,H/2+.1,.035,V,[.55,.57,.58]);for(const y of[.22,H-.08])cut(z,(p[0]+q[0])/2,(p[1]+q[1])/2,y,u,l/2,.02,.02,V,[.6,.62,.63]);const n=Math.round(l/.14);for(let i=1;i<n;i++)cut(det,p[0]+(q[0]-p[0])*i/n,p[1]+(q[1]-p[1])*i/n,H/2+.05,u,.012,H/2,.012,V,[.62,.64,.65])}};fier(FIER);fier(FIER2);
    // turnichetele: cuști cu brațe orizontale
    for(const [x,q] of[[564.6,-689.4],[561,-688.6]]){const p=L(x,q),u=ung([0,0],[1,-.8]);cut(z,...p,2.28,u,1.15,.09,.75,V,[.62,.64,.65]);for(const [a,b] of[[-1,-.6],[1,-.6],[-1,.6],[1,.6],[0,0]])cut(z,p[0]+a,p[1]+b,1.1,u,.05,1.1,.05,V,[.62,.64,.65]);for(let y=.3;y<2.1;y+=.17){cut(det,...p,y,u,1.05,.018,.018,V,[.66,.68,.69]);cut(det,...p,y,u+1.57,.6,.018,.018,V,[.66,.68,.69])}}
    // toaleta de șantier roșie și paleții de sub folie galbenă
    cut(z,...L(572,-684),1.15,.3,.55,1.15,.55,V,[.52,.04,.045]);cut(z,...L(572,-684),2.36,.3,.6,.07,.6,V,[.8,.8,.78]);for(const [x,q,h] of[[553,-690,.55],[557.5,-692,.3]]){const p=L(x,q);cut(z,...p,h/2+.14,.4,.6,h/2,.45,S.BETON,[1.1,1.1,1.05]);if(h>.5)cut(z,...p,h+.2,.4,.63,.09,.48,V,[.78,.74,.10]);cut(z,...p,.07,.4,.62,.06,.5,V,[.4,.28,.16])}}};
