// Strada Ion Creangă, după fotografii: pista de biciclete cu separatoare galben-negre, casa albă din colțul cu Alexandru Ghica, casele vechi cu gardul roșu dintre ele,
// vila cu streașină lată de lângă bancă, clădirea de sticlă (lipsea din hartă), zidul școlii și terasa cu magazin mixt. Strada merge pe v, u e spre răsărit.
import {S} from '../materiale.js';import {corp,latura,aer} from '../fatade.js';import {zidGol,geam} from '../scena.js';import {DESENE,txt} from '../desene.js';
import {loc,alea,dr,doua,V3,ANG,AZ} from './ghica.js';import {V,T,m,lat,ape,coama,casa,sir} from './negru_voda.js';import {cont,cutat} from './mircea.js';import {bare,st} from './horea.js';
const NG=[.03,.03,.032],ALB=[.74,.74,.72],GAL=[.80,.52,.02],MA={c:'#5a3c30',canat:2},NE={c:'#2a2624',canat:2},FI=[.04,.04,.045],P3=(Q,u,v,y)=>{const p=Q(u,v);return[p[0],y,p[1]]};
// tencuială căzută: pete neregulate din bucăți mici, mai dese jos; F = intervale fără pete (uși, ferestre)
const coji=(z,K,r,n,c,ym,F=[])=>{for(let i=0;i<n;i++){const u=.4+r()*(K.w-.8),y=.4+Math.pow(r(),1.8)*ym,t=.6+r()*.9,k=.85+r()*.3;if(F.some(q=>u>q[0]-.5&&u<q[1]+.5))continue;for(let j=0;j<11;j++){const a=r()*6.283,d=Math.sqrt(r())*.3*t;K.cut(z,u+Math.cos(a)*d*1.5,y+Math.sin(a)*d*.6,.003,.03+r()*.1,.02+r()*.05,.003+j*.0004,T,m(c,k*(.93+r()*.14)))}}};
Object.assign(DESENE,{
  cr_parcati(x,w,h){x.clearRect(0,0,w,h);txt(x,'NU',w*.4,h*.24,h*.3,'#e8e2dc',{lat:w*.4});txt(x,'PARCAȚI',w/2,h*.68,h*.3,'#e8e2dc',{lat:w*.9})},cr_76(x,w,h){x.clearRect(0,0,w,h);txt(x,'76',w/2,h/2,h*.8,'#e8e2dc',{lat:w*.9})},
  cr_mixt(x,w,h){x.fillStyle='#f2ece6';x.fillRect(0,0,w,h);txt(x,'MAGAZIN MIXT',w/2,h*.52,h*.56,'#b02a2a',{lat:w*.9})},
  cr_primaria(x,w,h){x.clearRect(0,0,w,h);txt(x,'PRIMĂRIA ALEXANDRIA',w/2,h/2,h*.8,'#cfe0d4',{lat:w*.96})},
  cr_panou(x,w,h){x.fillStyle='#e58aa8';x.fillRect(0,0,w,h);x.fillStyle='#f4ecee';x.fillRect(0,h*.62,w,h*.38);txt(x,'0,65 mm',w*.5,h*.36,h*.26,'#ffffff',{lat:w*.7});txt(x,'GROSIME',w*.5,h*.14,h*.12,'#fff',{lat:w*.5});txt(x,'TABLĂ · ȚIGLĂ · JGHEABURI',w/2,h*.8,h*.13,'#8a2a48',{lat:w*.9})}});
// ================================================ pista de biciclete de pe partea dinspre răsărit
const ax=v=>-.3+v*.0021,KS=.7468,KC=.665,pe=(u,v)=>[329+u*KS-v*KC,-710+u*KC+v*KS],BUC=[[5.6,72],[72,136],[136,200],[200,264],[264,326],[326,384],[402,456],[456,511],[530,579],[597,650],[671,717],[734,780]];
const roata=(z,Q,u,v,r=.3)=>{for(let i=0;i<10;i++){const a=i/10*6.283;z.cutie(...P3(Q,u+Math.cos(a)*r,v+Math.sin(a)*r,.158),ANG-a,.022,.004,.1,V,ALB)}};
const bic=(z,Q,u,v,s)=>{roata(z,Q,u,v-.48);roata(z,Q,u,v+.48);for(const [a,b,c,d] of[[0,-.48,.42,-.12],[.42,-.12,.42,.4],[.42,.4,0,.48],[0,-.48,.02,.05],[.02,.05,.42,.4],[.42,-.12,.02,.05],[.42,-.12,.55,-.2],[.42,.4,.62,.36]]){const du=(c-a)*s,dv=d-b,l=Math.hypot(du,dv);z.cutie(...P3(Q,u+(a+c)/2*s,v+(b+d)/2,.158),ANG-Math.atan2(dv,du),l/2,.004,.022,V,ALB)}};
const pista=BUC.map(([a,b],n)=>{const o=pe(0,(a+b)/2),Q=loc(...o),M=(a+b)/2,L=b-a,A=v=>ax(v+M),u0=A(0),centru=M>598,r=alea(3491+n),h=L/2,mg=[[u0+3.82,-h],[u0+7.25,-h],[u0+7.25,h],[u0+3.82,h]],pomi=[],ob=[];
  if(!centru)for(let v=-h+5+r()*3,i=0;v<h-3;v+=7+r()*4,i++)pomi.push([[0,12,4,5,0,4][(i+n*2)%6],u0+8.15,v,52+r()*26|0]);
  return{id:'cr_pista'+n,o,az:AZ,goleste:[dr(u0+3.7,u0+(centru?7.4:9),-h-1,h+1)],garduri:[],sol:[{m:'asfalt',h:.145,c:'#45464b',p:mg},...(centru?[]:[{m:'pamant',h:.12,c:'#8d8068',p:[[u0+7.3,-h],[u0+8.75,-h],[u0+8.75,h],[u0+7.3,h]]}])],pomi,obiecte:ob,
  anume({z,det}){for(const u of[4.72,6.05])det.cutie(...P3(Q,u0+u,0,.152),ANG,.055,.004,h,V,ALB);
    for(let v=-h+1;v<h-.6;v+=2.9){const p=y=>P3(Q,u0+4.18,v,y);det.cutie(...p(.19),ANG,.13,.06,.92,V,NG);det.cutie(...p(.255),ANG,.07,.012,.9,V,GAL);for(const e of[-.62,.62])det.cutie(...P3(Q,u0+4.18,v+e,.2),ANG,.136,.062,.1,V,GAL);[[.36,.1,GAL],[.5,.045,NG],[.6,.055,GAL],[.69,.035,NG]].forEach(([y,k,c])=>det.cutie(...p(y),ANG,.045,k,.045,V,c))}
    // dreptunghiurile verzi cu biciclete, la capete
    for(const v of n%2?[h-3]:[-h+3,h-3]){det.cutie(...P3(Q,u0+6,v,.148),ANG,1.24,.004,1.5,V,[.045,.27,.2]);bic(det,Q,u0+5.2,v,1);bic(det,Q,u0+6.45,v,-1)}for(const v of[-h+.7,h-.7])det.cutie(...P3(Q,u0+5.98,v,.149),ANG,.55,.004,.4,V,[.5,.05,.05])}}});
// ================================================ casa albă scorojită din colțul cu Alexandru Ghica
const C1=loc(329,-710),AL=[11.4,23,3.3,17];
corp[5076]=(z,det)=>{const c=[.80,.80,.79],F=casa(z,det,C1,AL,4,c,[[[2.4,3.6,1.2,2.6,MA]],[],[[3,4.2,1.2,2.6,MA]],[]],{soclu:[.35,[.42,.41,.39]],corn:null}),r=alea(3491);ape(z,C1,AL,4,2.1,[.62,.92,1.1],.55);
  // tencuiala căzută, ca o bandă neregulată deasupra soclului
  for(const K of[F[0],F[1]]){coji(z,K,r,30,[.60,.585,.56],1.5);K.cut(z,K.w/2,3.86,.03,K.w/2+.05,.07,.05,V,[.34,.11,.07])}
  aer(z,det,F[1],11.6,3,.02,r);F[1].cut(det,9.8,.75,.01,.2,.13,.02,V,FI);F[1].cut(det,13.35,2.1,.05,.045,1.9,.045,V,[.5,.5,.48])};
const colt={id:'cr_colt',o:[329,-710],az:AZ,goleste:[dr(8.8,11.3,3,24)],garduri:[],harta(D){D.b[5076][5]=cont(C1,AL)},ziduri:[[11.3,11.5,17,21.2]],sol:[{m:'pavele',h:.13,p:dr(8.5,11.4,6.8,24)}],obiecte:[['semafor',7.9,3.3,0,1,.02]],
  anume({z,det}){const K=latura(C1(11.4,21.2),C1(11.4,17));cutat(z,K,2.5,[.46,.10,.065],[],.28);for(const u of[0,2.1,4.2])K.cut(z,u,1.3,-.03,.06,1.3,.05,V,[.3,.07,.05])}};
// ================================================ casele vechi și gardul roșu dintre ele
const C2=loc(-48,-287),CV=[-31,-8,-17,-10.4],CG=[-29,-8,6.2,11];
corp[5482]=(z,det)=>{const c=[.70,.65,.56],cl=[.62,.52,.38],L=lat(C2,CV),H=5.7;L.forEach((K,i)=>{const G=i===2?[2.2,6.2,14.4,18.4].flatMap(u=>[[u,u+1.3,1.5,3.7,NE]]).concat([[10.2,11.8,.5,3.5,{c:'#4a3a30',canat:2}]]):[];zidGol(z,K,.5,H,T,i===3?cl:c,G);for(const q of G)geam(z,det,K,q,c);K.cut(z,K.w/2,.25,.05,K.w/2+.05,.25,.08,T,[.07,.075,.07]);
    // colțurile în bosaj și cornișa în trepte
    for(const u of[.34,K.w-.34])for(let y=.68;y<4.8;y+=.42)K.cut(z,u,y,.02,.32,.19,.05,T,m(c,1.06+(y*7%1)*.12));K.cut(z,K.w/2,4.95,.03,K.w/2+.03,.05,.07,T,m(c,1.1));for(const [y,n,q] of[[5.3,.05,.12],[5.48,.12,.07],[5.62,.2,.07]])K.cut(z,K.w/2,y,n/2,K.w/2+n,q,.05+n/2,T,m(c,1.08),{jos:1});for(const q of G){K.cut(z,(q[0]+q[1])/2,q[3]+.3,.08,.95,.06,.1,T,m(c,1.1));for(const s of[q[0]-.12,q[1]+.12])K.cut(z,s,(q[2]+q[3])/2,.03,.09,(q[3]-q[2])/2,.05,T,m(c,1.08))}});
  // atic cu trei coronamente spre curte
  const F=L[2];for(const u of[8.6,11,13.4]){F.cut(z,u,6.35,-.1,.7,.65,.3,T,c);F.cut(z,u,7.05,-.1,.85,.09,.38,T,m(c,1.1))}F.cut(z,11,6.05,-.1,3,.35,.25,T,m(c,.95));ape(z,C2,CV,5.7,.9,[.30,.26,.24],.3);const r=alea(1573);for(let i=0;i<26;i++)L[3].cut(z,.8+r()*5,.7+r()*3.9,.003,.1+r()*.4,.03+r()*.1,.004,T,m(cl,.95+r()*.07))};
corp[5483]=(z,det)=>{const c=[.72,.52,.30],L=casa(z,det,C2,CG,4.7,c,[[],[],[],[[3.2,4.15,1.5,2.7,{c:'#3a2418',canat:1}],[1.2,2.3,.15,2.45,{c:'#4a2c24',canat:1}]]],{soclu:null,corn:null}),K=L[3],r=alea(1572);
  K.pan(z,1.2,2.3,-.05,.15,2.45,V,[.13,.07,.06],[.16,.09,.075]);for(const k of L){K&&k.cut(z,k.w/2,4.55,.1,k.w/2+.16,.09,.16,T,m(c,1.12),{jos:1});k.cut(z,k.w/2,4.3,.04,k.w/2+.05,.07,.07,T,m(c,1.05))}for(const u of[.3,K.w-.3])for(let y=.6;y<4;y+=.38)K.cut(z,u,y,.02,.27,.17,.04,T,m(c,1.05));K.cut(z,3.65,3.35,.06,.95,.05,.08,T,m(c,1.15));K.cut(z,1.75,3.35,.06,.75,.05,.08,T,m(c,1.15));
  coji(z,K,r,14,[.50,.44,.36],.9,[[1.2,2.3]]);ape(z,C2,CG,4.7,1.1,[.38,.22,.18],.45);K.cut(det,4.7,2.3,.09,.05,2.2,.05,V,[.25,.22,.2])};
const rosu={id:'cr_rosu',o:[-48,-287],az:AZ,inloc:[],goleste:[dr(-9.4,-2.8,-27,21),dr(-30,-8,-10.3,6.1)],garduri:[],harta(D){D.b[5482][5]=cont(C2,CV);D.b[5483][5]=cont(C2,CG)},ziduri:[[-8.1,-7.9,-10.4,6.2],[-8.1,-7.9,-26,-17],[-8.3,-7.9,11,19]],
  sol:[{m:'pavele',h:.13,p:dr(-7.95,-5.5,-27,21)},{m:'pavele',h:.13,p:dr(-5.5,-2.75,-16.5,-9)},{m:'pamant',h:.12,c:'#8a745a',p:dr(-5.5,-2.75,-9,13)},{m:'pamant',h:.12,c:'#8a745a',p:dr(-5.5,-2.75,-27,-16.5)}],
  pomi:[[15,-4,12.6,46],[15,-3.9,17.4,52],[4,-4.2,3.4,34],[2,-13,17,125],[4,-13,-6,60],[5,-17,0,70],[4,-20,-6.4,62],[4,-13,3.6,55],[5,-4.2,-20.6,84]],obiecte:Array.from({length:9},(_,i)=>[i%2?'tufis_alb':'tufis',-8.9-i%3*.9,-9+i*1.8,i*41,.9,.02]).concat([13.6,15.6,17.6,19.4].map(v=>['gardviu',-8.6,v,90,1.15,.02])),
  firme:[{pct:[[-7.82,-2.2],[-7.82,-3.5]],w:1.3,h:.5,y:1.75,d:'cr_parcati'},{pct:[[-7.82,-6.6],[-7.82,-7.1]],w:.42,h:.3,y:1.85,d:'cr_76'}],
  anume({z,det}){const R=[.50,.028,.03];cutat(z,latura(C2(-8,6.2),C2(-8,-10.4)),2.6,R,[],.22);const K=latura(C2(-8,-17),C2(-8,-26));for(let u=.15;u<K.w;u+=2.2)st(z,K,u,2,[.74,.68,.62],T,.13);for(let u=.3;u<K.w-1;u+=2.2)cutat(z,latura(K.p(u),K.p(u+1.95)),1.85,[.035,.036,.04],[],.12,.25);K.cut(z,K.w/2,.12,0,K.w/2,.12,.1,T,[.3,.12,.09]);
    // gardul viu de lângă casa galbenă
    const E=latura(C2(-8,12.6),C2(-8,11));bare(det,E,0,E.w,.1,1.7,FI,.12)}};
// ================================================ vila cu streașină lată și stratul cu pietriș alb
const C3=loc(-175,-143),VL=[-21,-8.5,11.5,23.2],VJ=[-29.8,-21,9,17];
corp[6705]=(z,det)=>{const c=[.86,.855,.83],G=[.36,.38,.40],R={c:'#7c3a34',canat:2,arc:.2},H=6.1,TI=[1.35,.62,.42],L=lat(C3,VL);L.forEach((K,i)=>{
    // pe fața dinspre stradă: fereastra mare cu ochiuri în dreapta colțului și trei ferestre înguste mai la stânga (v mare = u mare)
    const O=i===3?[[1.3,2,1.5,3.6,R],[2.6,3.3,1.5,3.6,R],[3.9,4.6,1.5,3.6,R],[7,9.4,1.1,3.7,{c:'#7c3a34',canat:4}]]:i===2?[[2,2.9,1.5,3.6,R],[4,4.9,1.5,3.6,R],[8.6,9.9,.6,3.4,R]]:i===0?[[3,4.2,1.4,3.4,R],[7,8.2,1.4,3.4,R]]:[];zidGol(z,K,0,H,T,c,O);for(const q of O){geam(z,det,K,q,c);K.cut(z,(q[0]+q[1])/2,q[2]-.12,.07,(q[1]-q[0])/2+.14,.08,.09,T,m(c,.9))}
    K.cut(z,K.w/2,.3,.03,K.w/2+.03,.3,.05,T,m(c,.82));K.cut(z,K.w/2,4.5,.02,K.w/2+.02,.22,.04,T,G);K.cut(z,K.w/2,5.75,.02,K.w/2+.02,.18,.04,T,G);for(let u=.45;u<K.w;u+=.8)K.cut(z,u,H-.06,.55,.05,.06,.6,V,[.30,.09,.06]);if(i>1)for(const u of i===3?[7.8,8.6]:[2.35,3.15]){K.cut(z,u,5.2,.0,.24,.28,.03,V,[.04,.045,.05])}
    for(const u of i===3?[.12,6,K.w-.1]:[.12])K.cut(det,u,3,.09,.055,3,.055,V,[.42,.13,.08]);
  {const a=K.p(-1.05,1.05),b=K.p(K.w+1.05,1.05),c=K.p(K.w,0),d=K.p(0,0);doua(z,V3(a,H-.74),V3(b,H-.74),V3(c,H-.08),V3(d,H-.08),V,[.34,.13,.09])}});
  const F=L[3];for(let u=7.1;u<9.4;u+=.3)F.cut(det,u,.95,.06,.012,.3,.012,V,[.42,.12,.1]);aer(z,det,L[0],1.2,2.6,.02,alea(9112));ape(z,C3,VL,H,3.4,TI,1.15);
  casa(z,det,C3,VJ,3.9,c,[sir(8.8,2.4,.9,[[1.2,3]],R),[],sir(8.8,2.4,.9,[[1.2,3]],R),[]]);ape(z,C3,VJ,3.9,1.9,TI,.7);
  // pridvorul spre intersecție, cu trepte
  const K=L[2];K.cut(z,9.2,.28,1,1.6,.28,1,S.PIATRA,[.6,.58,.55]);for(let i=0;i<3;i++)K.cut(z,9.2,.22-i*.08,2.1+i*.32,1.2,.22-i*.08,.17,S.PIATRA,[.6,.58,.55]);for(const u of[7.9,10.5])K.cut(z,u,2,1.8,.16,1.5,.16,T,m(c,1.05));K.cut(z,9.2,3.7,1,1.7,.24,1.05,T,c,{jos:1})};
const vila={id:'cr_vila',o:[-175,-143],az:AZ,goleste:[dr(-9.6,-2.6,-16,28),dr(-20,-8.4,-13,11.4)],garduri:[],harta(D){D.b[6705][5]=cont(C3,VL)},ziduri:[[-29.8,-21,9,17],[-8.6,-8.4,-12,2.6],[-8.6,-8.4,6.8,11.5]],
  sol:[{m:'pavele',h:.13,p:dr(-8.4,-6.3,-16,28)},{m:'pietris',h:.15,c:'#b9acaa',p:[[-6.3,-8.4],[-2.9,-8.4],[-2.9,25],[-4,27.4],[-6.3,27.4]]},{m:'pavele',h:.13,p:dr(-6.3,-2.8,-16,-8.4)},{m:'asfalt_vechi',h:.12,p:dr(-20,-8.6,-13,9)}],
  pomi:[[0,-4.6,-2.2,96],[4,-4.9,3.6,34],[4,-4.9,8.6,34],[0,-4.8,-7,40],[4,-4.9,14,36],[0,-4.7,-13,88]],obiecte:[['suv',-13.4,2,100,1,.1,'#1f2e28'],['sedan',-13.4,-3.5,95,1,.1,'#e4e6e6'],['sedan',-13.2,-8.4,95,1,.1,'#8f9498'],['tufis',-5.7,6,10,.45,.05],['tufis',-3.8,4.6,50,.4,.05],['tufis',-5.6,-.6,80,.4,.05]],
  anume({z,det}){for(const [a,b] of[[11.4,6.8],[2.6,-12]]){const K=latura(C3(-8.5,a),C3(-8.5,b));for(let u=.1;u<=K.w+.1;u+=2.6)st(z,K,Math.min(K.w-.1,u),1.35,[.72,.71,.68],S.BETON,.13);bare(det,K,.1,K.w-.1,.12,1.15,FI,.13)}
    // iarba de pampas: smocuri rotunde cu fire lungi, arcuite
    const r=alea(9112),smoc=(u0,v0,k,cul,N)=>{for(let i=0;i<N;i++){const a=r()*6.283,b=a+(r()-.5)*.9,s0=Math.sqrt(r())*.3*k,e=r(),l=(.12+e*.62)*k,h=(1.15-e*.55+r()*.2)*k,w=.011+r()*.009,c=m(cul,.65+r()*.8),x=u0+Math.cos(b)*s0,y0=v0+Math.sin(b)*s0;let p=[0,.1];for(let j=1;j<=4;j++){const t=j/4,q=[l*(t*.45+t*t*.55),.1+h*(1.25*t-.5*t*t*(.3+e*.7))];const P=(e,s)=>V3(C3(x+Math.cos(a)*e[0]-Math.sin(a)*w*s,y0+Math.sin(a)*e[0]+Math.cos(a)*w*s),e[1]),f=1-t*.85,g=1-(j-1)/4*.85;doua(det,P(p,-g),P(p,g),P(q,f),P(q,-f),V,c,m(c,.8));p=q}}};
    // pietre albe și roz peste strat
    for(let i=0;i<900;i++){const v=-8+r()*34,g=.022+r()*.028;det.cutie(...P3(C3,-6.2+r()*3.2,v,.16),r()*3,g*1.3,g*.7,g,S.PIATRA,m([[.92,.88,.86],[.86,.76,.74],[.78,.77,.76]][i%3],.85+r()*.3))}
    smoc(-4.7,17.6,1.95,[.62,.72,.36],460);smoc(-4.6,1.4,2.1,[.62,.72,.36],480);smoc(-4.8,21.6,1.75,[.64,.70,.36],340);smoc(-4.6,11,1.3,[.70,.74,.42],240);smoc(-4,7.2,1.2,[.82,.82,.50],220);for(const [u,v] of[[-3.7,12.6],[-5.6,12.2],[-3.6,9.4],[-5.5,-3.4],[-3.7,-4.6]])smoc(u,v,.42,[.5,.6,.58],60)}};
// ================================================ clădirea de sticlă cu turn alb și balcon curb
const C4=loc(-297,-3),STI=[.34,.56,.98],AB=[.70,.71,.72],CU=[[35,-1],[31.5,-.4],[27.6,.3],[24.2,1.9],[21.6,4.3],[19.9,7.2],[19,10],[18.6,12.5]],BA=[[20.6,3.2],[18.5,4.1],[16.8,5.7],[15.7,7.8],[15.1,10.1],[14.9,12.5]];
const sticla={id:'cr_sticla',o:[-297,-3],az:AZ,goleste:[dr(3.9,38,-7,18.6)],garduri:[],ziduri:[[13.2,35,12.5,17.6],[19,35,3.4,12.5],[23.5,35,.6,3.4],[11.2,11.4,-1.9,7.4],[11.2,11.4,9.4,18.4],[11.4,36,-2.1,-1.9]],
  sol:[{m:'pavele',h:.13,p:dr(9.4,11.3,-3,18.4)},{m:'pavele',h:.13,p:[[11.4,-1.8],[35,-1.8],[35,-.4],[24.2,1.9],[19,10],[18.6,12.5],[11.4,12.5]]},{m:'asfalt',h:.12,c:'#77757a',p:dr(3.9,9.4,-5.4,18.4)}],pomi:[[16,13.4,.2,40],[2,14.6,2.4,48],[16,20,-.8,36],[4,13,5.4,38],[16,26,-1,38],[0,34,18.4,96]],
  obiecte:[['sedan',6.7,-3.6,0,1,.12,'#e8eaeb'],['sedan',6.6,-.7,0,1,.12,'#1c2030'],['sedan',6.7,2.1,0,1,.12,'#20283c'],['suv',6.8,4.9,0,1,.12,'#1c1d20'],['suv',6.7,12.8,0,1,.12,'#eceeee'],['sedan',6.6,15.6,0,1,.12,'#24324c'],['tufis',12.4,3.4,20,.9,.05],['tufis',12.3,9.6,70,.8,.05],['tufis',12.2,-1,60,1.1,.05]],
  anume({z,det}){const H=12.7,B=[.24,.27,.31],pr=(P,y0,y1,f)=>{for(let i=0;i+1<P.length;i++)f(latura(C4(...P[i]),C4(...P[i+1])),y0,y1,i)};
    // peretele cortină, curb
    pr(CU,.3,H-.2,(K,a,b,i)=>{K.pan(z,0,K.w,0,a,b,V,STI,STI,[3,1,0,.62],.62);const n=Math.max(1,Math.round(K.w/1.25));for(let k=0;k<=n;k++)K.cut(det,K.w*k/n,(a+b)/2,.02,.028,(b-a)/2,.03,V,B);for(let y=a;y<=b+.05;y+=1.24)K.cut(det,K.w/2,y,.02,K.w/2,.028,.03,V,B);K.cut(z,K.w/2,H-.1,-.08,K.w/2+.05,.12,.16,V,AB)});
    // balconul alb pe două registre, cu banda de geam între ele
    pr(BA,0,0,K=>{for(const [y0,y1] of[[4.2,5.5],[7.6,8.95]]){K.pan(z,0,K.w,0,y0,y1,T,m(AB,.93),AB);K.cut(z,K.w/2,y1,-.1,K.w/2+.03,.04,.14,T,m(AB,1.05))}K.pan(z,0,K.w,-.1,5.5,7.6,V,STI,STI,[3,1,0,.62],.4);const n=Math.max(1,Math.round(K.w/1.1));for(let k=0;k<=n;k++)K.cut(det,K.w*k/n,6.55,-.08,.03,1.05,.03,V,B);K.cut(det,K.w/2,9.25,-.06,K.w/2,.02,.02,V,[.6,.6,.6])});
    for(const [y,s] of[[4.2,-1],[8.98,1]])for(let i=0;i+1<BA.length;i++){const q=p=>V3(C4(...p),y),a=BA[i],b=BA[i+1],e=CU[Math.min(CU.length-1,3+i)],f=i>3?[17.4,12.5]:CU[4+i];doua(z,q(a),q(b),q(f),q(e),T,m(AB,s<0?.5:.9))}
    // etajul alb retras, dintre sticlă și turn
    const R=latura(C4(18.4,8.9),C4(17.4,12.5));R.pan(z,0,R.w,0,8.9,H-.3,T,m(AB,.9),AB);R.pan(z,.4,R.w-.3,.03,10.2,11.6,V,STI,STI,[3,1,0,.62],.4);
    // turnul
    const TU=[13.2,35,12.5,17.6],L=lat(C4,TU);L.forEach((K,i)=>{const g=i===1?[[2.1,3.5,1.1,11.6,{c:'#3b4148',canat:2}]]:[];zidGol(z,K,0,H,T,AB,g);if(g[0]){K.pan(z,2.1,3.5,-.12,1.1,11.6,V,[.32,.46,.66],[.36,.52,.74],[3,1,0,.62],.3);for(let y=1.1;y<11.7;y+=1.75)K.cut(det,2.8,y,-.08,.7,.035,.04,V,B);for(const u of[2.13,2.8,3.47])K.cut(det,u,6.35,-.08,.03,5.25,.04,V,B)}K.cut(z,K.w/2,H+.05,-.05,K.w/2+.05,.06,.16,V,m(AB,.8))});
    const N=latura(C4(35,17.6),C4(35,-1));N.pan(z,0,N.w,0,0,H,T,m(AB,.85),AB);z.plan([[C4(13.2,12.5),C4(35,12.5),C4(35,17.6),C4(13.2,17.6)]],H,S.BITUM,[.6,.6,.6]);z.plan([[...CU.map(p=>C4(...p)),C4(35,12.5)]],H-.1,S.BITUM,[.6,.6,.6]);const r=alea(6534);aer(z,det,L[1],.9,1.9,.02,r);aer(z,det,L[1],.75,4.9,.02,r);
    // intrarea, steagurile
    const E=latura(C4(18.9,9.6),C4(17.6,12.5));E.cut(z,E.w/2,1.5,.2,.9,1.35,.06,V,[.05,.055,.06]);z.cutie(...P3(C4,15.6,11,.25),ANG,1.5,.25,1.5,S.PIATRA,[.6,.6,.58]);for(const [k,C] of[[0,[[.02,.06,.38],[.75,.55,.03],[.55,.03,.04]]],[1,[[.02,.05,.36]]]]){const K=latura(C4(13.1,12.6+k*.9),C4(12.1,12.6+k*.9));K.cut(det,.4,3.1,0,.5,.02,.02,V,ALB);C.forEach((c,i)=>K.cut(z,.2+i*.62/C.length+.31/C.length,2.55,0,.31/C.length,.6,.015,V,c))}
    // gardul scund cu stâlpi galbeni și fier
    const g=(p,q)=>{const K=latura(C4(...p),C4(...q)),c=[.62,.50,.30];K.cut(z,K.w/2,.24,0,K.w/2,.24,.12,T,m(c,.95));for(let u=.17;u<K.w+.2;u+=2.45)st(z,K,Math.min(K.w-.17,u),1.45,c,T,.17,m(c,1.15));bare(det,K,.2,K.w-.2,.5,1.3,FI,.13)};g([11.3,7.4],[11.3,-2]);g([11.3,18.4],[11.3,9.4]);g([11.3,-2],[36,-2]);
    // marcajele de parcare
    for(let v=-5;v<18.4;v+=2.75)det.cutie(...P3(C4,6.7,v,.135),ANG,2.5,.004,.05,V,ALB)}};
// ================================================ zidul alb al școlii, cu capac roșu și scrieri
const zidS=[[18.6,50],[50,82]].map(([a,b],n)=>{const M=(a+b)/2,Q=loc(-297-M*KC,-3+M*KS),h=(b-a)/2;return{id:'cr_zid'+n,o:[-297-M*KC,-3+M*KS],az:AZ,goleste:[dr(3.9,12.4,-h,h)],garduri:[],ziduri:[[10.4,10.7,-h,h]],sol:[{m:'pavele',h:.13,p:dr(7.6,10.5,-h,h)},{m:'pamant',h:.12,c:'#8c8062',p:dr(3.9,7.6,-h,h)}],
  pomi:Array.from({length:4},(_,i)=>[[3,0,4,0][i],6,-h+3.6+i*7.6,[92,66,56,84][(i+n)%4]]).concat([[0,14.6,-h+5,110],...(n?[]:[[5,15,-h+15,100]]),[0,14.6,-h+25,112]]),obiecte:[['tufis',9.6,-h+2,10,.7,.05],['tufis',5.2,h-3,60,.5,.02]],anume({z,det}){zid(z,det,latura(Q(10.5,-h),Q(10.5,h)),alea(6535+n))}}});
function zid(z,det,K,r,arc=0){const c=[.74,.72,.69];K.cut(z,K.w/2,1.15,-.05,K.w/2,1.15,.09,T,m(c,.9));K.cut(z,K.w/2,.12,.03,K.w/2,.12,.08,T,m(c,.62));for(let u=0;u<K.w+.1;u+=2.55)K.cut(z,Math.min(K.w-.16,u+.16),1.15,.05,.17,1.15,.08,T,c);K.cut(z,K.w/2,2.2,.05,K.w/2,.12,.08,T,c);K.cut(z,K.w/2,2.35,0,K.w/2+.04,.05,.22,S.TIGLA2,[.9,.2,.17]);
  if(arc)for(let u=.35;u+2.2<K.w;u+=2.55)for(let i=0;i<10;i++){const f=(i+.5)/10,y=2.1-(1-Math.sqrt(1-(2*f-1)**2))*.6;K.cut(z,u+f*2.2,(y+2.1)/2,.05,.115,(2.12-y)/2+.01,.07,T,c)}
  // scrieri cu spray: linii frânte, fără cuvinte
  for(let j=0;j<K.w/5;j++){let u=1+r()*(K.w-3),y=.8+r()*.8;const k=[[.05,.05,.06],[.05,.05,.06],[.04,.18,.14],[.35,.06,.08]][r()*4|0];for(let i=0;i<9;i++){const a=u+.06+r()*.14,b=.65+r()*1.1,x=(u+a)/2,l=Math.hypot(a-u,b-y),n=Math.max(1,l/.05|0);for(let t=0;t<n;t++)K.cut(det,u+(a-u)*t/n,y+(b-y)*t/n,.045,.017,.035,.003,V,k);u=a;y=b}}}
// ================================================ colțul cu terasa, magazinul mixt și clopotele de reciclare
const C5=loc(-363,72),SH=[-21.5,-7,2.8,11.2];
corp[6806]=(z,det)=>{const c=[.78,.78,.77],L=casa(z,det,C5,SH,4,c,[[],[],[[10.2,14,.75,2.75,{c:'#e6e6e2',canat:5,vit:1}],[5.6,7,.1,2.5,{c:'#e6e6e2',canat:2}]],[[.45,3.9,.75,2.75,{c:'#e6e6e2',canat:5,vit:1}],[4.9,6.4,.1,2.6,{c:'#2c2f33',canat:2}]]],{soclu:[.3,[.5,.5,.48]],corn:null}),K=L[3];z.plan([[C5(SH[0],SH[2]),C5(SH[1],SH[2]),C5(SH[1],SH[3]),C5(SH[0],SH[3])]],3.9,S.BITUM,[.6,.6,.6]);for(let u=1.02;u<3.9;u+=.575)K.cut(det,u,1.75,-.08,.02,1,.02,V,ALB);for(const y of[1.4,2.1])K.cut(det,2.17,y,-.08,1.72,.02,.02,V,ALB);L.forEach(k=>k.cut(z,k.w/2,3.95,0,k.w/2+.06,.09,.16,T,m(c,.92)));
  // panoul de pe acoperiș
  for(const u of[3.2,5.4])K.cut(z,u,4.3,-.5,.04,.5,.04,V,FI)};
const terasa={id:'cr_terasa',o:[-363,72],az:AZ,goleste:[dr(-9.8,-3.4,-26,19),dr(-26,-8,-11.9,2.7),dr(3.9,10.5,-16,16)],garduri:[],harta(D){D.b[6806][5]=cont(C5,SH)},ziduri:[[-8.2,-8,-2.9,2.8],[-7,-4.3,-8.7,-3.8],[-13,-8.4,-11.8,-4.2],[9.2,9.6,-19.5,-1.2],[9.2,9.6,1.4,4],[9.2,9.6,4,13]],
  sol:[{m:'asfalt_vechi',h:.12,c:'#a39d94',p:dr(-8,-3.6,-14,6)},{m:'asfalt_vechi',h:.12,c:'#8f8a83',p:dr(-20,-8,-4.2,2.8)},{m:'pavele',h:.12,p:dr(-7,-5.2,6,16)},{m:'asfalt_vechi',h:.12,c:'#8f8a83',p:dr(5.4,9.4,-1.6,13)},{m:'asfalt_vechi',h:.12,c:'#8f8a83',p:dr(7.6,9.4,-19,-1.6)}],
  pomi:[[0,-5.6,8.6,88],[0,-6.4,-11.8,84],[0,-6,-18.2,96],[4,-12.6,-1.6,46],[0,12.6,-6,92],[5,12.8,-14,96],[0,13,6,104]],obiecte:[['clopot_g',7,-2.6,0,1,.12],['clopot_a',7.1,4.7,40,1,.12],['clopot_g',7,6.6,80,1,.12],['clopot_a',7.1,8.3,20,1,.12],['clopot_v',7,11.4,60,1,.12],['tufis',-5,13.4,30,.9,.02],['tufis',5.4,-5.6,10,.35,.02],['tufis',5.4,-9.6,50,.35,.02],['suv',-4.6,6.8,90,1,.1,'#eceeef']],
  firme:[{pct:[[-6.95,8.4],[-6.95,5.4]],w:3,h:1.9,y:4.25,d:'cr_panou'},{pct:[[-8.2,-7.0],[-8.2,-9.0]],w:1.9,h:.5,y:2.95,d:'cr_mixt'},{pct:[[9.12,1.5],[9.12,3.9]],w:2.3,h:.19,y:2.02,d:'cr_primaria'}],
  anume({z,det}){const VE=[.03,.10,.075],MR=[.24,.075,.05],G=latura(C5(-8.1,2.8),C5(-8.1,-2.9));
    // poarta neagră și poarta albă de fier cu rozete
    bare(det,G,0,1.7,.08,2.2,FI,.1);const A=[.66,.70,.66];for(const [a,b] of[[1.75,2.95],[3,4.3],[4.35,5.65]]){bare(det,G,a,b,.08,1.95,A,.13);for(const y of[.75,1.35])for(let i=0;i<8;i++){const t=i/8*6.283;G.cut(det,(a+b)/2+Math.cos(t)*.24,y+Math.sin(t)*.24,.02,.05,.035,.01,V,A)}for(const u of[a,b])G.cut(det,u,1.02,0,.03,1,.03,V,A)}
    // umbrelele de terasă
    for(const [u,v] of[[-11,.6],[-14.2,-.9]]){det.cutie(...P3(C5,u,v,1.3),ANG,.03,1.3,.03,V,ALB);const t=V3(C5(u,v),3),q=[[-1.6,-1.6],[1.6,-1.6],[1.6,1.6],[-1.6,1.6]].map(([a,b])=>V3(C5(u+a,v+b),2.35));for(let i=0;i<4;i++){const a=q[i],b=q[(i+1)%4];z.tri(a,b,t,V,[.72,.70,.66],[0,0],[1,0],[.5,1]);z.tri(b,a,t,V,[.5,.49,.46],[0,0],[1,0],[.5,1])}det.cutie(...P3(C5,u,v,.72),ANG,.55,.03,.55,V,[.4,.25,.14])}
    // magazinul mixt: casă joasă de scândură, cu acoperiș roșiatic
    casa(z,det,C5,[-13,-8.4,-11.8,-4.2],2.5,MR,[[],[],[],[[2.8,3.9,.1,2.1,{c:'#20140f',canat:1}],[4.6,6.4,1,2,{c:'#e4ded4',canat:3}]]],{soclu:null,corn:null});coama(z,C5,[-13,-8.4,-11.8,-4.2],2.5,1.3,'v',[.75,.25,.2],MR,.45);
    // chioșcul îmbrăcat în iarbă artificială, cu folie sus
    const B=[-7,-4.3,-8.7,-3.8],L=lat(C5,B),r=alea(6541);L.forEach(K=>{K.cut(z,K.w/2,.85,-.04,K.w/2,.85,.05,V,[.02,.065,.02]);for(let i=0;i<K.w*170;i++)K.cut(det,r()*K.w,.05+r()*1.62,.03,.03,.045,.02,V,m([.035,.13,.035],.5+r()));K.pan(z,0,K.w,-.03,1.7,2.4,V,[.5,.52,.5],[.6,.62,.6]);for(let u=.04;u<K.w;u+=1.2)K.cut(det,u,2.05,0,.035,.37,.035,V,ALB)});z.plan([[C5(-7.25,-8.95),C5(-4.05,-8.95),C5(-4.05,-3.55),C5(-7.25,-3.55)]],2.52,S.TABLA,[.72,.72,.72]);L.forEach(K=>K.cut(z,K.w/2,2.45,.12,K.w/2+.2,.08,.1,V,[.62,.62,.62]));
    // zidul cu arcade și poarta verde a primăriei
    zid(z,det,latura(C5(9.4,-19.5),C5(9.4,-1.2)),alea(6544),1);zid(z,det,latura(C5(9.4,4),C5(9.4,13)),alea(6543),1);// poarta verde: un canat închis, celălalt deschis spre curte, fiindcă pe aici trece aleea școlii
    const P=latura(C5(9.2,-1.2),C5(9.2,4)),P1=latura(C5(9.2,1.4),C5(9.2,4)),P2=latura(C5(9.95,-3.9),C5(9.95,-1.3));for(const K of[P1,P2]){cutat(z,K,2.45,VE,[],.3);for(const u of[0,2.6])K.cut(z,u,1.25,.05,.05,1.25,.04,V,m(VE,1.5))}P.cut(z,0,1.25,.05,.05,1.25,.04,V,m(VE,1.5));P.cut(z,2.6,2.62,-.8,2.8,.05,1.1,S.TABLA,[.4,.45,.42]);P1.cut(det,.3,1.1,.06,.02,.12,.03,V,ALB)}};
export const creanga=[...pista,colt,rosu,vila,sticla,...zidS,terasa];
