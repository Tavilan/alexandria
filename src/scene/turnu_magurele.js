// Strada Turnu Măgurele (Iterația 3), după fotografiile din 2026-09 (poza_6829, poza_0689, poza_6891, poza_6921, poza_0045):
// depozitul verde-oliv cu hală și balustradă verde, service-ul auto cu blocul alb-lime vizavi,
// pavilionul Trattoria cu parcarea de dube și turnul telecom, și gardul gri curbat de la stația OMV.
// Nu se suprapune cu tm_crang, tm_santier, tm_curte sau nv_galbena din src/scene/negru_voda.js.
import * as THREE from 'three';
import {S} from '../materiale.js';
import {corp,latura} from '../fatade.js';
import {zidGol,geam} from '../scena.js';
import {DESENE,txt} from '../desene.js';
import {alea,dr,doua,V3} from './ghica.js';
import {V,T,m,r_,lat,ape,coama,casa,sir} from './negru_voda.js';

// Culoare locală (fără hex() la nivel top-level ca să evităm TDZ la import circular)
const rgb=h=>{const c=new THREE.Color(h);return[c.r,c.g,c.b]};
// Cadru local cu originea o=[x,z] și azimut az (grade; s înainte, d la dreapta)
const cadru=(o,az)=>{const A=az*Math.PI/180,sn=Math.sin(A),cs=Math.cos(A);const Q=(s,d)=>[o[0]+s*sn+d*cs,o[1]-s*cs+d*sn];Q.ang=Math.PI/2-A;return Q};
const pol=(Q,P)=>P.map(([s,d])=>Q(s,d));

// Firme locale desenate procedural
Object.assign(DESENE,{
  tm_depozit(x,w,h){r_(x,0,0,w,h,'#1857a0');r_(x,0,h*.74,w,h*.26,'#eef1f5');txt(x,'DEPOZIT',w*.5,h*.36,h*.42,'#ffffff',{lat:w*.82});txt(x,'MATERIALE CONSTRUCȚII',w*.5,h*.87,h*.14,'#1857a0',{lat:w*.9})},
  tm_trattoria(x,w,h){r_(x,0,0,w,h,'#1b1e22');r_(x,w*.04,h*.08,w*.92,h*.84,'#252930');txt(x,'Trattoria',w*.5,h*.48,h*.52,'#e9e6de',{lat:w*.72});txt(x,'CAFEA • PIZZA • TERASĂ',w*.5,h*.82,h*.14,'#b9b4a8',{lat:w*.72})},
  tm_omv(x,w,h){r_(x,0,0,w,h,'#15589e');r_(x,0,h*.72,w,h*.28,'#e9eef2');txt(x,'OMV',w*.5,h*.38,h*.46,'#ffffff',{lat:w*.72});txt(x,'STAȚIE CARBURANȚI • CAFE',w*.5,h*.86,h*.14,'#15589e',{lat:w*.88})}
});

// ================================================ 1. Depozitul verde-oliv și hala de materiale (poza_6829, b[3650] + b[3651])
const Q1=cadru([-1565.0,-604.0],62.0);
const OLIV=rgb('#b6be86'),OLIV_D=m(OLIV,.84),GRI_T=rgb('#5a6065'),TAB_D=rgb('#2b3035'),CREM=rgb('#ddd1a7');

corp[3650]=(z,det)=>{
  // Corpul principal verde-oliv cu două niveluri (partea de sud-vest a depozitului)
  const B1=[-15,-3,-31,-19],H1=7.2;
  const NE={c:'#eef0ec',canat:2},US={c:'#252a2e',canat:2};
  casa(z,det,Q1,B1,H1,OLIV,[
    [[1.4,3.4,1.0,2.8,NE],[5.6,7.6,1.0,2.8,NE],[2.2,4.2,4.1,5.6,NE],[6.4,8.4,4.1,5.6,NE]],
    [[1.8,4.0,.05,2.8,US],[6.2,8.4,.9,2.6,NE],[1.8,4.2,4.2,5.6,NE],[6.6,8.8,4.2,5.6,NE]],
    [[2.0,4.2,1.0,2.8,NE],[6.4,8.8,1.0,2.8,NE],[3.0,5.4,4.1,5.6,NE]],
    [[1.8,3.6,1.0,2.6,NE],[6.0,8.2,4.1,5.6,NE]]
  ],{soclu:[.45,rgb('#7e8372')],corn:OLIV_D});
  coama(z,Q1,B1,H1,1.65,'v',TAB_D,OLIV,.45,S.TABLA,m(TAB_D,.75),TAB_D);

  // Hala joasă și șopronul deschis din tablă cutată, prelungite spre nord-est
  const B2=[-3,21,-33,-19],H2=4.2,L2=lat(Q1,B2),r=alea(3650);
  // Perete fundal, lateral NE și stâlpi frontali la șopronul deschis
  L2[0].pan(z,0,L2[0].w,0,0,H2,S.TABLA,m(GRI_T,.9),GRI_T);
  L2[3].pan(z,0,L2[3].w,0,0,H2,S.TABLA,m(GRI_T,.85),GRI_T);
  for(let u=0;u<=L2[2].w+.05;u+=4.0)L2[2].cut(z,Math.min(u,L2[2].w),H2/2,-.08,.12,H2/2,.12,V,TAB_D);
  // O parte închisă cu tablă cutată și panou albastru la front
  const n=Math.round(12/.38);
  for(let i=0;i<n;i++)L2[2].cut(z,12+(i+.5)*12/n,H2/2-.1,i%2?.025:0,12/n/2,H2/2-.1,.015,S.TABLA,m(GRI_T,.82+r()*.26));
  const q=(s,d,y)=>V3(Q1(s,d),y);
  doua(z,q(B2[0]-.4,B2[2]-.4,H2+.7),q(B2[1]+.4,B2[2]-.4,H2+.7),q(B2[1]+.4,B2[3]+.5,H2-.1),q(B2[0]-.4,B2[3]+.5,H2-.1),S.TABLA,m(GRI_T,.95),TAB_D);
  // Paleți cu materiale (izolație albă/albastră/crem) stivuiți în fața colțului
  const pal=(s,d,h,c)=>z.cutie(Q1(s,d)[0],h/2+.12,Q1(s,d)[1],Q1.ang,1.1,h/2,.9,V,c);
  pal(-16.6,-21.2,2.2,rgb('#e7e8ea'));
  pal(-16.6,-23.4,1.8,rgb('#d8d6cf'));
  pal(-18.8,-21.4,1.6,rgb('#5880a8'));
  pal(-18.8,-23.6,2.4,rgb('#e2e4e6'));
  pal(-14.2,-17.2,1.3,rgb('#c7b99e'));
};

corp[3651]=(z,det)=>{
  const B=[-29,-11,-55,-43],H=7.4,AL={c:'#f0efe9',canat:2};
  casa(z,det,Q1,B,H,CREM,[
    sir(18,4.0,1.5,[[1.0,2.5],[4.2,5.8]],AL),
    sir(12,3.6,1.4,[[1.0,2.5],[4.2,5.8]],AL),
    sir(18,4.0,1.5,[[1.0,2.5],[4.2,5.8]],AL),
    sir(12,3.6,1.4,[[1.0,2.5],[4.2,5.8]],AL)
  ],{soclu:[.5,rgb('#7e7768')],corn:m(CREM,.9)});
  ape(z,Q1,B,H,2.1,rgb('#463830'),.45,0);
};

const tmDepozit={
  id:'tm_depozit',o:[-1565.0,-604.0],az:62.0,
  goleste:[dr(-28,24,-18,-7.4),dr(-28,24,7.4,17.5)],
  garduri:[],
  ziduri:[],
  sol:[
    {m:'pavele',h:.13,p:dr(-27,23,-17.5,-7.6)},
    {m:'pavele',h:.13,p:dr(-27,23,7.6,16.5)}
  ],
  pomi:[
    [5,-24,-18.4,88],[12,-14,-18.2,78],[5,-4,-18.2,82],[12,10,-18.2,80],[5,19,-18.4,86],
    [5,-22,12.2,92],[12,-10,12.4,96],[4,2,12.0,90],[12,14,12.5,88],[5,22,12.2,84]
  ],
  firme:[
    {pct:[[-13.5,-18.85],[-8.5,-18.85]],w:5.0,h:1.4,y:3.55,d:'tm_depozit'}
  ],
  obiecte:[
    // Mașini parcate pe trotuarul/marginea nordică (d=-8.5, >3m liber față de axul drumului)
    ['logan',-19,-8.5,0,1,.02,'#dcdedf'],
    ['sedan',-12,-8.6,0,1,.02,'#26292e'],
    ['suv',-4,-8.5,0,1,.02,'#e5e6e4'],
    ['hatch',8,-8.6,0,1,.02,'#505860'],
    ['break_',15,-8.5,0,1,.02,'#8d9296'],
    // Mașini parcate pe partea sudică (d=8.5, >3m liber față de drum)
    ['sedan',-16,8.5,180,1,.02,'#1e2024'],
    ['hatch',-8,8.5,180,1,.02,'#c7cbce'],
    ['logan',14,8.5,180,1,.02,'#e8e9ea'],
    ['tufis',-23,11.2,40,.9,.02],
    ['tufis',6,11.4,110,.85,.02],
    ['lampa',-18,-7.8,90,1,.02],
    ['lampa',10,-7.8,90,1,.02]
  ],
  anume({z,det}){
    // Balustrada metalică verde de la marginea trotuarului depozitului
    const G=latura(Q1(-22,-11.9),Q1(22,-11.9)),VE=rgb('#1d5c3e'),NG=rgb('#2a2d30');
    for(let u=0;u<=G.w;u+=2.4)G.cut(z,u,.52,0,.045,.52,.045,V,VE);
    G.cut(z,G.w/2,.92,0,G.w/2,.045,.045,V,VE);
    G.cut(z,G.w/2,.42,0,G.w/2,.03,.03,V,VE);
    // Poarta culisantă de tablă închisă în dreptul curții (mijlocul fațadei)
    const P=latura(Q1(-2,-12.5),Q1(14,-12.5));
    for(let u=0;u<P.w;u+=.16)P.cut(det,u+.08,.95,0,.018,.9,.018,V,NG);
    for(const y of[.25,1.0,1.75])P.cut(z,P.w/2,y,0,P.w/2,.035,.03,V,NG);
    // Stâlp cu cabluri electrice
    const st=Q1(20.5,-10.2);z.strung(st[0],st[1],[[.18,.08],[.13,8.6]],8,S.BETON,rgb('#a8a59c'));
  }
};

// ================================================ 2. Service-ul auto și blocul alb-lime (poza_0689, b[3533], b[3540], b[3542])
const Q2=cadru([-1430.0,-678.0],58.0);
const SERV_G=rgb('#c9cccb'),SERV_B=rgb('#1f5b9e'),ORANJ=rgb('#9a4f2b'),ALB2=rgb('#eaeae5'),LIME=rgb('#8cb644');

corp[3533]=(z,det)=>{
  const B=[-24,6,-34,-19],H=4.1,L=lat(Q2,B),r=alea(3533);
  L.forEach((K,i)=>{
    const n=Math.max(1,Math.round(K.w/.42));
    for(let j=0;j<n;j++)K.cut(z,(j+.5)*K.w/n,H/2,j%2?.02:0,K.w/n/2,H/2,.015,S.TABLA,m(SERV_G,.86+r()*.2));
    K.cut(z,K.w/2,H-.16,.05,K.w/2,.16,.06,V,SERV_B);
    K.cut(z,K.w/2,.2,.03,K.w/2,.2,.05,S.BETON,rgb('#8d8c86'));
  });
  // Uși largi de service auto pe latura dinspre stradă (L[2])
  const F=L[2];
  for(const u of[6.5,14.5,22.5]){
    F.cut(z,u,1.5,.04,2.1,1.5,.04,V,rgb('#2b3036'));
    for(let y=.45;y<2.8;y+=.45)F.cut(det,u,y,.085,2.05,.02,.015,V,rgb('#485058'));
  }
  const q=(s,d,y)=>V3(Q2(s,d),y);
  doua(z,q(B[0]-.4,B[2]-.4,H+.65),q(B[1]+.4,B[2]-.4,H+.65),q(B[1]+.4,B[3]+.5,H-.05),q(B[0]-.4,B[3]+.5,H-.05),S.TABLA,m(SERV_G,.82),rgb('#42464a'));
};

corp[3540]=(z,det)=>{
  const B=[10,22,-27,-16],H=3.9,G={c:'#202428',canat:2};
  casa(z,det,Q2,B,H,rgb('#e0dfda'),[
    sir(12,4.0,1.6,[[.9,2.5]],G),
    sir(11,3.8,1.5,[[.9,2.5]],G),
    [[1.4,3.4,.05,2.6,G],[5.2,9.2,.9,2.6,{c:'#e8e9ea',canat:3}]],
    sir(11,3.8,1.5,[[.9,2.5]],G)
  ],{soclu:[.4,rgb('#82817b')],corn:rgb('#c6c5bf')});
  z.plan([pol(Q2,[[B[0],B[2]],[B[1],B[2]],[B[1],B[3]],[B[0],B[3]]])],H,S.BITUM,rgb('#3d3f42'));
};

// Blocul alb cu benzi verticale verde-lime de pe partea sudică (poza_0689, stânga)
corp[3542]=(z,det)=>{
  const B=[-10,18,26,48],H=14.8,WM={c:'#f2f3f0',canat:2},WM3={c:'#f2f3f0',canat:3};
  const Y=[2.2,5.3,8.4,11.5].map(y=>[y,y+1.65]),L=lat(Q2,B);
  L.forEach((K,i)=>{
    const G=sir(K.w,3.5,1.65,Y,K.w>20?WM3:WM,1.4);
    zidGol(z,K,0,H,T,ALB2,G);
    for(const g of G)geam(z,det,K,g,ALB2);
    // Benzi verticale verde-lime caracteristice blocului reabilitat
    for(const f of[.12,.52,.88])K.cut(z,K.w*f,H/2,.055,1.4,H/2,.06,T,LIME);
    K.cut(z,K.w/2,.4,.03,K.w/2,.4,.06,T,rgb('#5e625c'));
    K.cut(z,K.w/2,H-.1,.1,K.w/2+.1,.14,.14,T,m(ALB2,.95),{jos:1});
  });
  z.plan([pol(Q2,[[B[0],B[2]],[B[1],B[2]],[B[1],B[3]],[B[0],B[3]]])],H-.08,S.BITUM,rgb('#3a3c3f'));
};

const tmService={
  id:'tm_service',o:[-1430.0,-678.0],az:58.0,
  // Curăță doar partea de nord (fără suprapunere cu tm_curte pe sud) și zona blocului 3542
  goleste:[dr(-26,24,-18,-7.4),dr(-10,20,22,49)],
  garduri:[],
  ziduri:[],
  sol:[
    {m:'pavele',h:.13,p:dr(-26,24,-18.5,-7.6)},
    {m:'beton',h:.12,c:'#b2aea6',p:dr(-10,20,22.5,26.2)}
  ],
  pomi:[
    [5,-22,-18.8,72],[12,8,-18.6,76],
    [5,-10,24.2,94],[12,-1,24.0,98],[4,10,24.2,90],[12,18,24.5,86]
  ],
  obiecte:[
    ['duba',-16,-10.2,0,1,.02,'#e5e7e8'],
    ['sedan',-8,-10.0,15,1,.02,'#9ba0a4'],
    ['hatch',-1,-10.2,0,1,.02,'#26292d'],
    ['logan',14,-10.0,0,1,.02,'#dfe2e5'],
    ['tufis',-6,24.6,25,1.0,.02],
    ['tufis',4,24.8,85,.9,.02],
    ['tufis',14,24.5,140,1.0,.02],
    ['gardviu',-4,24.4,0,2.8,.0],
    ['gardviu',8,24.4,0,2.8,.0],
    ['lampa',-14,-7.9,90,1,.02],
    ['lampa',12,-7.9,90,1,.02]
  ],
  anume({z}){
    // Gard de tablă maro-portocaliu în lungul curții service-ului
    const G=latura(Q2(-24,-13.0),Q2(22,-13.0)),r=alea(689);
    for(let u=0;u<G.w;u+=.34)G.cut(z,u+.17,.95,((u/.34)|0)%2?.02:0,.17,.95+r()*.03,.014,S.TABLA,m(ORANJ,.82+r()*.28));
    for(let u=0;u<=G.w;u+=3.2)G.cut(z,Math.min(u,G.w),1.02,-.05,.055,1.02,.055,V,rgb('#352a25'));
  }
};

// ================================================ 3. Pavilionul Trattoria, parcarea de dube și turnul telecom (poza_6891 + poza_6921)
const Q3=cadru([-1296.0,-833.0],32.5);
const ANT=rgb('#1d2024'),RO_T=rgb('#a82422'),ALB3=rgb('#e8e6e0'),VER_I=rgb('#1f593c'),MARO_AC=rgb('#3a251e');

corp[3481]=(z,det)=>{
  const B=[31,61,-26,-13],H=15.0,BL=rgb('#c9b884'),WM={c:'#efefeb',canat:2};
  const Y=[1.0,4.2,7.4,10.6].map(y=>[y,y+1.7]),L=lat(Q3,B);
  casa(z,det,Q3,B,H,BL,L.map(K=>sir(K.w,3.6,1.65,Y,WM,1.3)),{soclu:[.5,rgb('#6a645a')],corn:m(BL,.92)});
  ape(z,Q3,B,H,2.0,rgb('#464a4e'),.45,1);
};

// Clădirea albă cu acoperiș maro, copertină verde și turn telecom (poza_6921, b[3482])
corp[3482]=(z,det)=>{
  const B=[28,48,20,34],H=6.6,GE={c:'#ecebe6',canat:2};
  casa(z,det,Q3,B,H,ALB3,[
    sir(20,4.0,1.4,[[1.0,2.5],[4.0,5.5]],GE),
    sir(14,3.8,1.4,[[1.0,2.5],[4.0,5.5]],GE),
    sir(20,4.0,1.4,[[1.0,2.5],[4.0,5.5]],GE),
    [[1.4,2.8,.05,2.45,{c:'#1f593c',canat:2}],...sir(14,3.8,1.4,[[1.0,2.5],[4.0,5.5]],GE).filter(g=>g[0]>3.2)]
  ],{soclu:[.45,rgb('#8a8882')],corn:m(ALB3,.94)});
  ape(z,Q3,B,H,2.2,MARO_AC,.5,0);
  // Copertina verde de la intrarea dinspre stradă
  const F=lat(Q3,B)[3];
  F.cut(z,2.1,2.75,.95,1.8,.12,1.0,V,VER_I,{jos:1});
  for(const u of[.5,3.7])F.cut(z,u,1.35,1.75,.08,1.35,.08,V,VER_I);
};

const tmTrattoria={
  id:'tm_trattoria',o:[-1296.0,-833.0],az:32.5,
  goleste:[dr(-22,18,-21,-9.5),dr(-24,24,9.2,22.5),dr(26,49,17.5,24)],
  garduri:[],
  ziduri:[[-18,12,-19.8,-10.6]],
  sol:[
    {m:'pavele',h:.13,p:dr(-22,18,-20.5,-9.6)},
    {m:'asfalt_vechi',h:.12,c:'#88847e',p:dr(-24,24,9.4,21.5)},
    {m:'pavele',h:.13,p:dr(26,49,17.5,21.8)}
  ],
  pomi:[
    [5,-20,21.8,96],[12,-12,22.2,92],[4,-4,22.0,98],[0,4,22.2,94],[12,12,21.8,90],[5,20,22.2,88],
    [5,28,23.5,82],[12,44,23.8,86],[4,16,-14.5,76]
  ],
  firme:[
    {pct:[[-9.2,-10.45],[-1.8,-10.45]],w:7.4,h:1.15,y:3.05,d:'tm_trattoria'}
  ],
  obiecte:[
    // Rândul de dube și mașini parcate cu botul spre stradă (poza_6891, dreapta)
    ['duba',-16,13.6,-90,1,.02,'#b8bcbe'],
    ['furgon',-11.8,13.6,-90,1,.02,'#eef0f1'],
    ['duba',-7.6,13.6,-90,1,.02,'#1e5da6'],
    ['hatch',-3.4,13.6,-90,1,.02,'#a82c2a'],
    ['sedan',.8,13.6,-90,1,.02,'#1f2328'],
    ['sedan',5.0,13.6,-90,1,.02,'#2d3238'],
    ['logan',9.2,13.6,-90,1,.02,'#eceee9'],
    ['coupe',13.4,13.6,-90,1,.02,'#d4d7da'],
    // Gard viu în jurul clădirii albe din colț (poza_6921)
    ['gardviu',29,19.4,0,2.8,.0],['gardviu',35,19.4,0,2.8,.0],['gardviu',41,19.4,0,2.8,.0],
    ['banca',-14,-11.2,90,1,.02],['banca',-2,-11.2,90,1,.02],
    ['cos',-16,-11.4,0,1,.02],['lampa',-8,-9.8,90,1,.02],['lampa',10,-9.8,90,1,.02]
  ],
  anume({z,det}){
    // Pavilionul modern antracit „Trattoria” cu pereți de sticlă și copertină lată
    const P=[-12,6,-19.2,-10.8],H=3.35,L=lat(Q3,P);
    L[0].pan(z,0,L[0].w,0,0,H,V,m(ANT,.9),ANT);
    L[1].pan(z,0,L[1].w,0,0,H,V,m(ANT,.9),ANT);
    L[3].pan(z,0,L[3].w,0,0,H,V,m(ANT,.9),ANT);
    const F=L[2];
    // Vitrine largi cu montanți negri și pazie neagră sus
    F.pan(z,0,F.w,.02,0,.35,V,ANT,ANT);
    F.pan(z,0,F.w,.02,2.55,H,V,ANT,ANT);
    F.pan(z,0,F.w,-.06,.35,2.55,V,rgb('#1e262c'),rgb('#26323a'));
    for(let u=.2;u<=F.w;u+=2.2)F.cut(det,Math.min(u,F.w),1.45,.04,.06,1.1,.06,V,ANT);
    // Copertina de terasă spre stradă
    F.cut(z,F.w/2,2.85,1.0,F.w/2+.3,.12,1.1,V,ANT,{jos:1});
    for(let u=1;u<F.w;u+=4.0)F.cut(det,u,1.4,1.9,.06,1.4,.06,V,ANT);
    z.plan([pol(Q3,[[P[0],P[2]],[P[1],P[2]],[P[1],P[3]],[P[0],P[3]]])],H,S.BITUM,ANT);

    // Magazinul mic cu copertină roșie lângă Trattoria
    const K=[-19.5,-12.5,-19.0,-12.4],KL=lat(Q3,K);
    KL.forEach(s=>s.pan(z,0,s.w,0,0,3.1,T,rgb('#dcd9d0'),rgb('#dcd9d0')));
    KL[2].cut(z,KL[2].w/2,2.6,.75,KL[2].w/2,.22,.8,V,RO_T,{jos:1});
    z.plan([pol(Q3,[[K[0],K[2]],[K[1],K[2]],[K[1],K[3]],[K[0],K[3]]])],3.1,S.BITUM,rgb('#3d3f42'));

    // Turnul telecom cu zăbrele din spatele clădirii albe (poza_6921)
    const tc=Q3(42,35.5),th=26,TG=rgb('#8d9398');
    for(const [dx,dz] of[[-1.1,-1.1],[1.1,-1.1],[1.1,1.1],[-1.1,1.1]]){
      z.cutie(tc[0]+dx*.7,th/2,tc[1]+dz*.7,0,.11,th/2,.11,V,TG);
    }
    for(let y=2;y<th;y+=3.2){
      const k=Math.max(.45,1-y/th*.55);
      det.cutie(tc[0],y,tc[1],0,1.2*k,.07,1.2*k,V,m(TG,1.06));
    }
    // Antene celulare albe la vârf
    for(let i=0;i<3;i++){const a=i*2.094;det.cutie(tc[0]+Math.cos(a)*.85,th-1.6,tc[1]+Math.sin(a)*.85,-a,.09,1.2,.2,V,rgb('#e5e8ec'))}
  }
};

// ================================================ 4. Gardul gri curbat, chioșcul OMV și trotuarul cu stâlpișori galbeni (poza_0045)
const Q4=cadru([-1226.2,-963.7],0.0);
const OM_G=rgb('#8d9296'),OM_B=rgb('#15589e'),OM_W=rgb('#dfe4e6'),GALB=rgb('#e2b824');

corp[3492]=(z,det)=>{
  const B=[9.5,22.5,11.5,22.0],H=4.2,GL={c:'#1a1e22',canat:3};
  casa(z,det,Q4,B,H,OM_W,[
    [[1.4,4.2,.1,2.6,GL],[6.0,10.2,.7,2.6,GL]],
    [[1.4,4.2,.1,2.6,GL]],
    [[2.0,6.5,.7,2.6,GL]],
    [[1.2,5.0,.1,2.6,GL]]
  ],{soclu:[.4,rgb('#787e82')],corn:null});
  for(const K of lat(Q4,B))K.cut(z,K.w/2,H-.32,.08,K.w/2+.08,.32,.1,V,OM_B,{jos:1});
  z.plan([pol(Q4,[[B[0],B[2]],[B[1],B[2]],[B[1],B[3]],[B[0],B[3]]])],H,S.BITUM,rgb('#3d4044'));
};

const tmOmv={
  id:'tm_omv',o:[-1226.2,-963.7],az:0.0,
  // Curăță strict în interiorul trotuarelor, departe de carosabilul e[1174] și e[1188]
  goleste:[dr(-6,22,8.6,22),dr(-6,20,-10.2,-7.6)],
  garduri:[],
  ziduri:[[6,20,8.6,9.2],[-1,6,10.0,10.6]],
  sol:[
    {m:'pavele',h:.13,p:dr(-5,21,-10.2,-7.6)},
    {m:'beton',h:.12,c:'#a8a49c',p:[[20,8.8],[6,8.8],[-1,10.2],[-4.5,13.5],[-5.5,20],[20,20]]}
  ],
  pomi:[
    [5,2,14.5,82],[12,16,13.8,74],
    [5,2,-10.8,92],[12,10,-10.6,96],[4,18,-10.8,88]
  ],
  firme:[
    {pct:[[12.0,11.4],[18.0,11.4]],w:6.0,h:1.25,y:3.45,d:'tm_omv'}
  ],
  obiecte:[
    // Duba roșie parcată în colțul exterior al gardului gri (poza_0045, dreapta, >5m de ax)
    ['furgon',-8.0,10.5,125,1,.02,'#a61f22'],
    // Mașini aliniate pe trotuarul vestic (poza_0045, stânga, >4m de ax)
    ['logan',6.0,-8.5,90,1,.02,'#eceee9'],
    ['sedan',12.5,-8.5,90,1,.02,'#5e656c'],
    ['hatch',19.0,-8.5,90,1,.02,'#d4d8dc'],
    ['tufis',2.5,11.6,35,.9,.02],
    ['lampa',8,-7.8,90,1,.02],['lampa',18,9.0,0,1,.02]
  ],
  anume({z,det}){
    // Gardul gri curbat din lamele verticale pe soclu de beton (verificat >=3.6m de e[1174], e[1188], e[1160])
    const P=[[20,8.8],[6,8.8],[-1,10.2],[-4.5,13.5],[-5.5,20],[-3.5,30]];
    const seg=(a,b)=>{
      const K=latura(Q4(...a),Q4(...b));
      K.cut(z,K.w/2,.22,0,K.w/2,.22,.12,S.BETON,rgb('#9c9f9f'));
      for(let u=0;u<=K.w+.05;u+=2.6)K.cut(z,Math.min(u,K.w),1.05,0,.09,1.05,.09,V,m(OM_G,.82));
      for(let u=.12;u<K.w-.05;u+=.19)K.cut(det,u,1.15,0,.048,.76,.02,V,m(OM_G,.95+(u*17%1)*.15));
      for(const y of[.62,1.62])K.cut(z,K.w/2,y,0,K.w/2,.03,.025,V,m(OM_G,.78));
    };
    for(let i=0;i<P.length-1;i++)seg(P[i],P[i+1]);

    // Umbrela roșie de la terasa mică a stației (poza_0045)
    const u=Q4(13.5,13.2);
    z.strung(u[0],u[1],[[.05,0],[.05,2.5]],8,V,rgb('#303235'));
    z.strung(u[0],u[1],[[1.6,2.1],[.12,2.75]],10,V,rgb('#c62928'));

    // Stâlpișori galbeni de protecție pe trotuarul vestic
    for(let s=-4;s<=18;s+=2.2){
      const p=Q4(s,-7.75);
      det.cutie(p[0],.38,p[1],0,.055,.38,.055,V,GALB);
    }
  }
};

export const turnuMagurele=[tmDepozit,tmService,tmTrattoria,tmOmv];
