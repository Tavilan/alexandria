// Zona Turnu Nord Ext (x = -1740..-1320, z = -490..-255), după fotografiile din 2026:
//   1. tn_rosu        (poza_3431, poza_9452): casa roșie din cărămidă la roșu pe colț, grămada de nisip, gard gri/alb și cadrul portal de beton peste drum
//   2. tn_vile_arc    (poza_9310): vila alb-antracit cubică (stânga) și vila crem cu arc vitrat la etaj, gard gri și pubele (dreapta)
//   3. tn_vile_noi    (poza_9394): două vile albe moderne P+1 cu acoperiș plat lângă trecerea de pietoni și colțul verde cu pom pe dreapta
//   4. tn_case_nord   (poza_8166): casa bej cu gard maro și 3 mașini parcate (stânga), casa albă cu gard gri și stâlpișori galben-negru (dreapta)
//   5. tn_intersectie (poza_3413): intersecția cu casa gri și gard cărămiziu, duba albă + sedan + break parcate și stâlpi cu console
import * as THREE from 'three';
import {S} from '../materiale.js';
import {corp,latura} from '../fatade.js';
import {zidGol,geam} from '../scena.js';
import {alea,dr,doua,V3} from './ghica.js';
import {V,T,m,lat,ape,coama,casa,sir} from './negru_voda.js';

// Culoare locală (fără hex() la nivel top-level pentru a evita TDZ la import circular)
const rgb=h=>{const c=new THREE.Color(h);return[c.r,c.g,c.b]};
const cadru=(o,az)=>{
  const A=az*Math.PI/180,sn=Math.sin(A),cs=Math.cos(A);
  const Q=(s,d)=>[o[0]+s*sn+d*cs,o[1]-s*cs+d*sn];
  Q.ang=Math.PI/2-A;
  return Q;
};

// Stâlp subțire de iluminat stradal (metal gri)
const stalpStr=(z,p,h=7.2,br=1.1,dir=1)=>{
  const GR=rgb('#7d848b'),CO=rgb('#5f666d');
  z.strung(p[0],p[1],[[.09,0],[.065,h]],8,V,GR);
  z.cutie(p[0]+dir*br*.45,h-.15,p[1],0,br*.55,.045,.045,V,GR);
  z.cutie(p[0]+dir*br*.88,h-.2,p[1],0,.26,.05,.12,V,CO);
};

// Stâlp de beton cu consolă (traverse + izolatori)
const stalpBeton=(z,p,ang=0,h=8.4)=>{
  const BT=rgb('#a4a29b'),FE=rgb('#3d4044'),IZ=rgb('#cfd3d6');
  z.strung(p[0],p[1],[[.17,0],[.12,h]],8,S.BETON,BT);
  for(const y of[h-.35,h-.95]){
    z.cutie(p[0],y,p[1],ang,.95,.045,.045,V,FE);
    for(const o of[-.75,-.25,.25,.75]){
      const cx=p[0]+Math.cos(ang)*o,cz=p[1]-Math.sin(ang)*o;
      z.cutie(cx,y+.11,cz,ang,.045,.08,.045,V,IZ);
    }
  }
};

// Gard modern cu stâlpi de beton deschis și lamele orizontale gri
const gardLamele=(z,det,Q,p0,p1,h=1.85,cSt='#d8d7d2',cLam='#4f5458',pas=2.8)=>{
  const K=latura(Q(...p0),Q(...p1)),ST=rgb(cSt),LM=rgb(cLam),SOC=rgb('#b8b6b0');
  K.cut(z,K.w/2,.18,0,K.w/2,.18,.11,S.BETON,SOC);
  const n=Math.max(1,Math.round(K.w/pas)),bw=K.w/n;
  for(let i=0;i<=n;i++)K.cut(z,i*bw,h/2,0,.15,h/2,.14,T,ST);
  for(let i=0;i<n;i++){
    const u0=i*bw+.16,u1=(i+1)*bw-.16,um=(u0+u1)/2,lw=(u1-u0)/2;
    for(let y=.42;y<h-.08;y+=.17)K.cut(det,um,y,0,lw,.065,.025,V,LM);
  }
};

// Casă modernă P+1 cubică albă cu accent antracit și acoperiș plat
const vilaCub=(z,det,Q,B,H,cAlb='#e9e8e3',cAcc='#35383c')=>{
  const AL=rgb(cAlb),AC=rgb(cAcc),NE={c:'#202327',canat:1};
  const [a,b,c,d]=B,wS=b-a,wD=d-c;
  const G=[
    [[1.4,3.0,1.0,2.5,NE],[wS-3.4,wS-1.8,1.0,2.5,NE],[1.4,3.0,4.0,5.4,NE],[wS-3.6,wS-1.6,4.0,5.4,NE]],
    [[1.5,3.2,.9,2.5,NE],[wD-3.4,wD-1.4,4.0,5.4,NE]],
    [[1.2,3.4,.05,2.5,NE],[wS-3.6,wS-1.6,.9,2.5,NE],[1.2,3.2,4.0,5.4,NE],[wS-3.6,wS-1.6,4.0,5.4,NE]],
    [[1.4,3.0,4.0,5.4,NE],[wD-3.2,wD-1.4,1.0,2.5,NE]]
  ];
  const Ls=casa(z,det,Q,B,H,AL,G,{soclu:[.35,rgb('#787878')],corn:m(AL,1.04)});
  // Bandă verticală antracit decorativă pe colțul vizibil
  Ls[0].cut(z,wS*.48,H/2,.08,.75,H/2,.09,T,AC);
  Ls[2].cut(z,wS*.52,H/2,.08,.75,H/2,.09,T,AC);
  const P=[Q(a,c),Q(b,c),Q(b,d),Q(a,d)];
  z.plan([P],H+.02,S.BITUM,rgb('#2f3236'));
  // Atic perimetral mic
  for(const K of Ls)K.cut(z,K.w/2,H+.18,0,K.w/2,.2,.14,T,m(AL,.95));
};

// ================================================ 1. Casa roșie la roșu și cadrul portal (poza_3431, poza_9452)
const Q1=cadru([-1509.9,-446.2],133.3);

const tnRosu={
  id:'tn_rosu',o:[-1509.9,-446.2],az:133.3,
  goleste:[dr(-8,36,-18,-5.2),dr(-8,36,5.2,23)],
  garduri:[
    // Gard modern gri-alb extins în spatele casei în construcție
    {p:[[10.5,7.4],[32.0,7.4]],t:'zid',h:1.85,c:'#c9c9c5',soclu:[.25,'#9e9e9a']}
  ],
  ziduri:[[-3.5,6.5,10.0,19.5]],
  sol:[
    {m:'pavele',h:.12,p:dr(-7.5,35.5,5.0,8.2)},
    {m:'pavele',h:.12,p:dr(-7.5,35.5,-8.0,-5.0)}
  ],
  pomi:[
    [5,28,12.5,76],
    [12,24,11.2,72],
    [5,-5,-12.5,82],
    [12,20,-15.5,68]
  ],
  obiecte:[
    ['tufis',24,10.2,30,.9,.02],
    ['tufis',-4,-9.8,120,.85,.02],
    ['logan',28,6.2,0,1,.02,'#dcdedf'],
    ['hatch',33,-6.2,180,1,.02,'#e2e4e6']
  ],
  anume({z,det}){
    // --- Casa roșie din cărămidă în construcție (la roșu) pe colțul din dreapta ---
    const B=[-3.5,6.5,10.0,19.5],H=6.3;
    const CAR=rgb('#b8593c'),CAR_D=m(CAR,.82),BET=rgb('#aba8a0'),LEMN=rgb('#9b7042'),GOL=rgb('#1b1817');
    const Ls=lat(Q1,B);
    // Pereți din cărămidă cu goluri întunecate neechipate
    const G=[
      [[1.6,3.4,1.0,2.5],[5.6,7.4,1.0,2.5],[1.6,3.4,3.8,5.1],[5.6,7.4,3.8,5.1]],
      [[1.4,3.6,.05,2.4],[5.2,7.2,.95,2.45],[1.4,3.6,3.7,5.2],[5.6,7.0,3.8,5.0]],
      [[1.8,3.6,1.0,2.5],[5.6,7.4,1.0,2.5],[1.8,3.6,3.8,5.1]],
      [[1.6,3.2,.9,2.4],[5.4,7.0,3.8,5.0]]
    ];
    Ls.forEach((K,i)=>{
      const g=G[i].filter(q=>q[1]<K.w-.1);
      zidGol(z,K,0,H,S.CARAMIDA,CAR,g);
      for(const [u0,u1,y0,y1] of g){
        K.pan(det,u0,u1,-.18,y0,y1,V,GOL,GOL);
        // Buiandrug din beton armat deasupra fiecărui gol
        K.cut(z,(u0+u1)/2,y1+.11,.02,(u1-u0)/2+.16,.11,.13,S.BETON,BET);
      }
      // Centură și planșeu de beton între parter și etaj + sus
      K.cut(z,K.w/2,3.15,.03,K.w/2,.16,.14,S.BETON,BET);
      K.cut(z,K.w/2,H-.14,.03,K.w/2,.14,.14,S.BETON,BET);
    });
    // Balcon consolă din beton pe fațada de colț (Ls[1], spre strada transversală)
    Ls[1].cut(z,2.5,3.15,.72,1.55,.12,.72,S.BETON,BET,{jos:1});
    // Acoperiș în două ape cu astereală / căpriori vizibili din lemn
    coama(z,Q1,B,H,2.05,'v',CAR_D,CAR,.55,S.CARAMIDA,LEMN,LEMN);
    // Grămadă de nisip galben și palet alb înfoliat în fața colțului
    const ns=Q1(-2.4,8.6);
    z.strung(ns[0],ns[1],[[2.0,0],[1.45,.45],[.6,.95],[.12,1.15]],10,S.PIETRIS,rgb('#cdb48a'));
    const pl=Q1(-5.2,7.8);
    z.cutie(pl[0],.62,pl[1],Q1.ang+.2,.78,.62,.68,V,rgb('#e7e8ea'));
    z.cutie(pl[0]+.1,1.02,pl[1]-.05,Q1.ang+.2,.76,.08,.66,V,rgb('#4a9d78'));

    // --- Cadrul portal/gantry uriaș din beton de pe stânga (poza_3431, poza_9452) ---
    const pA=Q1(6.5,-13.5),pB=Q1(18.5,-13.5);
    z.cutie(pA[0],3.2,pA[1],Q1.ang,.42,3.2,.42,S.BETON,BET);
    z.cutie(pB[0],3.2,pB[1],Q1.ang,.42,3.2,.42,S.BETON,BET);
    const pM=Q1(12.5,-13.5);
    z.cutie(pM[0],6.45,pM[1],Q1.ang,6.4,.52,.44,S.BETON,BET);
    z.cutie(pM[0],6.98,pM[1],Q1.ang,6.5,.09,.48,V,rgb('#6f716e'));

    // Detaliu lamele pe gardul din spatele casei
    gardLamele(z,det,Q1,[10.5,7.35],[32.0,7.35],1.82,'#d4d4d0','#54585c',2.6);

    // Stâlpi de iluminat stradal
    stalpStr(z,Q1(-1.5,5.7),7.0,1.0,-1);
    stalpStr(z,Q1(18.0,5.7),7.0,1.0,-1);
    stalpStr(z,Q1(15.0,-5.7),7.0,1.0,1);
  }
};

// ================================================ 2. Vila cubică alb-antracit & vila cu arc vitrat (poza_9310)
const Q2=cadru([-1507.7,-402.2],239.6);

const tnVileArc={
  id:'tn_vile_arc',o:[-1507.7,-402.2],az:239.6,
  inloc:[3643,3619],
  goleste:[dr(-22,28,5.2,24),dr(-18,30,-24,-5.2)],
  garduri:[],
  ziduri:[[-3.5,9.5,11.0,21.5],[13.5,24.5,-21.5,-11.0]],
  sol:[
    {m:'pavele',h:.12,p:dr(-20,24,5.0,7.6)},
    {m:'pavele',h:.12,p:dr(-12,26,-7.6,-5.0)}
  ],
  pomi:[
    [5,-16,-11.5,82],
    [12,30,-14.0,70],
    [5,26,14.5,76]
  ],
  obiecte:[
    // Mașini parcate în afara carosabilului (e[145] hw=3.5m -> clearance >= 5.0m)
    ['hatch',-5.2,5.9,180,1,.02,'#1e2024'],
    ['sedan',-15.5,5.9,180,1,.02,'#8d9399'],
    ['sedan',3.5,-6.0,0,1,.02,'#adb2b7'],
    // 3 pubele de reciclare la gard (galben, maro, gri)
    ['pubela',-2.2,6.45,0,1,.02,'#d4ad2e'],
    ['pubela',-1.45,6.45,0,1,.02,'#6e4e35'],
    ['pubela',-.7,6.45,0,1,.02,'#505458'],
    ['tufis',4.2,8.4,20,.75,.02],
    ['tufis',6.8,8.4,90,.75,.02]
  ],
  anume({z,det}){
    // --- Vila crem P+1 cu arc vitrat mare la etaj (dreapta) ---
    const B=[-3.5,9.5,11.0,21.5],H=6.6;
    const CR=rgb('#ede6d6'),BR=rgb('#3d322c'),GR={c:'#363a3e',canat:2};
    const Ls=casa(z,det,Q2,B,H,CR,[
      [[1.5,3.5,.8,2.5,GR],[5.2,7.8,.05,2.5,GR],[9.4,11.4,.8,2.5,GR],[1.5,3.4,4.0,5.5,GR],[9.4,11.4,4.0,5.5,GR]],
      [[1.8,3.8,.9,2.5,GR],[6.2,8.2,.9,2.5,GR],[2.2,4.2,4.0,5.5,GR]],
      [[1.8,3.8,.9,2.5,GR],[6.8,8.8,.9,2.5,GR],[1.8,3.8,4.0,5.5,GR]],
      [[1.8,3.8,.9,2.5,GR],[6.2,8.2,.9,2.5,GR]]
    ],{soclu:[.45,rgb('#8d877d')],corn:m(CR,.94)});
    // Acoperiș în 4 ape maro-închis
    ape(z,Q2,B,H,2.15,BR,.55,0);
    // Fereastră semicirculară / arc vitrat iconic pe fațada spre stradă (Ls[0])
    const F=Ls[0],um=F.w*.5;
    F.cut(z,um,4.95,.05,1.85,1.15,.08,T,rgb('#b7b2a6'));
    F.cut(z,um,4.95,.1,1.65,.95,.04,V,rgb('#202b36'));
    F.cut(z,um,4.95,.14,1.65,.04,.03,V,rgb('#3d4248'));
    F.cut(z,um,4.95,.14,.04,.95,.03,V,rgb('#3d4248'));
    // Balcon cu balustradă și jardiniere verzi sub arcul vitrat
    F.cut(z,um,3.35,.55,2.85,.12,.55,T,m(CR,.92),{jos:1});
    F.cut(z,um,4.25,1.02,2.85,.045,.045,V,rgb('#34383c'));
    for(let u=um-2.7;u<=um+2.7;u+=.32)F.cut(det,u,3.82,1.02,.02,.42,.02,V,rgb('#34383c'));
    F.cut(det,um-1.4,4.28,.98,.48,.11,.14,V,rgb('#3f6b32'));
    F.cut(det,um+1.4,4.28,.98,.48,.11,.14,V,rgb('#467638'));

    // Gard orizontal gri-antracit cu stâlpi albi
    gardLamele(z,det,Q2,[-13.5,7.0],[12.5,7.0],1.85,'#e2e2de','#474d52',2.9);

    // --- Vila cubică modernă alb-antracit (stânga) ---
    vilaCub(z,det,Q2,[13.5,24.5,-21.5,-11.0],6.6,'#ecece8','#32363b');
    gardLamele(z,det,Q2,[11.5,-8.8],[26.0,-8.8],1.55,'#dadad6','#2e3236',3.0);

    stalpStr(z,Q2(14.5,6.2),7.2,1.0,-1);
    stalpStr(z,Q2(-12.0,6.2),7.2,1.0,-1);
  }
};

// ================================================ 3. Cartierul de vile albe noi lângă trecere (poza_9394)
const Q3=cadru([-1440.3,-387.0],310.2);

const tnVileNoi={
  id:'tn_vile_noi',o:[-1440.3,-387.0],az:310.2,
  goleste:[dr(-6,32,5.0,22),dr(4,34,-26,-11.5)],
  garduri:[],
  ziduri:[[12.5,22.5,-22.5,-12.0],[24.5,34.5,-23.0,-12.5]],
  sol:[
    {m:'pavele',h:.12,p:dr(6,35,-11.8,-9.0)}
  ],
  pomi:[
    [5,12.5,7.8,82],
    [12,26.0,14.5,68],
    [5,36.0,-16.5,72]
  ],
  obiecte:[
    ['tufis',16.5,9.5,45,.85,.02],
    ['tufis',19.2,12.0,110,.9,.02],
    ['sedan',15.0,-10.4,90,1,.02,'#26292e'],
    ['logan',26.5,-10.4,90,1,.02,'#dfe1e3']
  ],
  anume({z,det}){
    // Două vile moderne albe cu acoperiș plat/antracit (păstrând distanța față de e[49] și e[125]/e[126])
    vilaCub(z,det,Q3,[12.5,22.5,-22.5,-12.0],6.4,'#eeede8','#373b40');
    vilaCub(z,det,Q3,[24.5,34.5,-23.0,-12.5],6.5,'#e7e6e0','#3b3f44');
    gardLamele(z,det,Q3,[11.5,-11.0],[35.0,-11.0],1.65,'#dcdcd8','#44494e',3.0);

    // Marcaj pietonal (zebra) pe ramura stângă în fața vilelor
    for(let i=0;i<5;i++){
      const p=Q3(-2.5+i*1.15,-6.6);
      z.cutie(p[0],.03,p[1],Q3.ang,.28,.015,1.4,V,rgb('#e6e6e2'));
    }
    // Indicator albastru trecere de pietoni
    const ind=Q3(4.5,-5.8);
    z.strung(ind[0],ind[1],[[.035,0],[.035,2.4]],6,V,rgb('#8b9094'));
    z.cutie(ind[0],2.55,ind[1],Q3.ang,.28,.28,.025,V,rgb('#1e64b4'));

    // Stâlpi de iluminat și stâlpi de lemn pe câmpul verde din dreapta
    stalpStr(z,Q3(6.5,-9.8),7.2,1.0,1);
    stalpStr(z,Q3(21.5,-9.8),7.2,1.0,1);
    stalpBeton(z,Q3(20.0,17.5),Q3.ang,8.2);
    stalpBeton(z,Q3(24.5,21.0),Q3.ang,8.2);
  }
};

// ================================================ 4. Colțul cu case și curți verzi (poza_8166)
const Q4=cadru([-1375.3,-458.5],221.4);

const tnCaseNord={
  id:'tn_case_nord',o:[-1375.3,-458.5],az:221.4,
  inloc:[3577,3590,3594],
  goleste:[dr(-22,22,-23,-5.2),dr(-20,22,5.2,23)],
  garduri:[
    {p:[[-20.0,-7.6],[-3.5,-7.6]],t:'scanduri',h:1.75,c:'#3e3531',soclu:[.28,'#9d9b94']}
  ],
  ziduri:[[-18.5,-6.5,-21.5,-11.5],[-6.0,7.5,11.5,21.5]],
  sol:[
    {m:'beton',h:.1,c:'#c9c6be',p:dr(-12.5,-2.5,-10.5,-5.3)},
    {m:'pavele',h:.12,p:dr(-18.0,18.0,5.2,8.2)}
  ],
  pomi:[
    [5,-17.5,-10.5,86],
    [12,-8.0,-10.2,68],
    [5,10.5,11.2,92],
    [12,16.5,10.8,76],
    [5,-14.5,12.5,78]
  ],
  obiecte:[
    // 3 mașini parcate pe platforma din stânga
    ['break_',-10.5,-6.4,15,1,.02,'#26292d'],
    ['hatch',-6.2,-6.5,15,1,.02,'#b8bdc2'],
    ['suv',-1.8,-6.6,15,1,.02,'#e5e6e4'],
    ['tufis',-13.0,-9.0,60,.85,.02],
    ['tufis',8.2,8.8,120,.85,.02]
  ],
  anume({z,det}){
    // --- Casa bej joasă cu acoperiș în 4 ape (stânga) ---
    const B1=[-18.5,-6.5,-21.5,-11.5],H1=3.6;
    const BE=rgb('#c9bca8'),AL={c:'#efeee9',canat:2},BR=rgb('#4f3c31');
    casa(z,det,Q4,B1,H1,BE,[
      sir(12,3.8,1.3,[[.95,2.2]],AL),
      sir(10,3.6,1.2,[[.95,2.2]],AL),
      sir(12,3.8,1.3,[[.95,2.2]],AL),
      sir(10,3.6,1.2,[[.95,2.2]],AL)
    ],{soclu:[.45,rgb('#827d74')],corn:m(BE,.92)});
    ape(z,Q4,B1,H1,2.0,BR,.5,0);

    // --- Casa albă modernă joasă cu acoperiș roșu (dreapta) ---
    const B2=[-6.0,7.5,11.5,21.5],H2=3.75;
    const AW=rgb('#eaeae5'),GR={c:'#36393d',canat:2},RS=rgb('#8b3e30');
    casa(z,det,Q4,B2,H2,AW,[
      sir(13.5,3.8,1.35,[[.9,2.3]],GR),
      sir(10,3.5,1.25,[[.9,2.3]],GR),
      sir(13.5,3.8,1.35,[[.9,2.3]],GR),
      sir(10,3.5,1.25,[[.9,2.3]],GR)
    ],{soclu:[.42,rgb('#76787a')],corn:m(AW,.95)});
    ape(z,Q4,B2,H2,2.1,RS,.5,0);
    gardLamele(z,det,Q4,[-10.5,7.6],[11.5,7.6],1.75,'#dcdcd8','#4e5358',2.8);

    // Șir de stâlpișori galben-negru la pista de biciclete (dreapta, d = 5.5m)
    for(let s=-12;s<=12;s+=2.4){
      const p=Q4(s,5.5);
      z.cutie(p[0],.38,p[1],Q4.ang,.045,.38,.045,V,rgb('#222426'));
      z.cutie(p[0],.58,p[1],Q4.ang,.048,.07,.048,V,rgb('#e2b824'));
    }

    stalpBeton(z,Q4(5.0,-6.4),Q4.ang,8.4);
    stalpStr(z,Q4(-13.0,6.2),7.2,1.0,-1);
  }
};

// ================================================ 5. Intersecția cu duba albă și gard cărămiziu (poza_3413)
const Q5=cadru([-1409.3,-419.5],221.4);

const tnIntersectie={
  id:'tn_intersectie',o:[-1409.3,-419.5],az:221.4,
  inloc:[3584,3582],
  goleste:[dr(-26,-4,5.4,24),dr(-26,-4,-24,-5.4)],
  garduri:[
    // Gard cărămiziu/roșu pe partea dreaptă și gard maro închis pe stânga
    {p:[[-22.0,7.8],[-6.5,7.8]],t:'scanduri',h:1.65,c:'#9f4b3c',soclu:[.22,'#8d8780']},
    {p:[[-22.0,-7.8],[-6.5,-7.8]],t:'scanduri',h:1.8,c:'#3c322d',soclu:[.25,'#8d8a84']}
  ],
  ziduri:[[-20.5,-8.5,11.5,21.0],[-21.0,-9.5,-21.5,-12.0]],
  sol:[
    {m:'pavele',h:.12,p:dr(-24,-6.5,5.3,8.0)},
    {m:'pavele',h:.12,p:dr(-24,-6.5,-8.0,-5.3)}
  ],
  pomi:[
    [5,-8.0,10.2,92],
    [12,-18.5,12.2,80],
    [5,-8.5,-10.2,88],
    [12,-19.0,-12.0,76]
  ],
  obiecte:[
    // Duba albă, sedan și break parcate pe marginea dreaptă (retrase >=5.6m față de ax)
    ['duba',-11.5,6.1,180,1,.02,'#e9eaec'],
    ['sedan',-17.8,6.0,180,1,.02,'#2c3035'],
    ['break_',-23.5,6.0,180,1,.02,'#545b61'],
    // Mașină parcată pe stânga
    ['sedan',-14.5,-6.0,0,1,.02,'#1e2024'],
    ['tufis',-6.8,13.5,40,.9,.02]
  ],
  anume({z,det}){
    // --- Casa joasă gri-crem din spatele gardului cărămiziu (dreapta) ---
    const B1=[-20.5,-8.5,11.5,21.0],H1=3.3;
    const GR=rgb('#c9c5bc'),BR=rgb('#453d38'),AL={c:'#efeee9',canat:2};
    casa(z,det,Q5,B1,H1,GR,[
      sir(12,3.8,1.25,[[.9,2.1]],AL),
      sir(9.5,3.5,1.2,[[.9,2.1]],AL),
      sir(12,3.8,1.25,[[.9,2.1]],AL),
      sir(9.5,3.5,1.2,[[.9,2.1]],AL)
    ],{soclu:[.4,rgb('#7e7b74')],corn:m(GR,.92)});
    ape(z,Q5,B1,H1,1.9,BR,.5,0);

    // --- Casa joasă din stânga ---
    const B2=[-21.0,-9.5,-21.5,-12.0],H2=3.5;
    const BE=rgb('#d4c9b8'),RO=rgb('#754034');
    casa(z,det,Q5,B2,H2,BE,[
      sir(11.5,3.8,1.25,[[.95,2.2]],AL),
      sir(9.5,3.5,1.2,[[.95,2.2]],AL),
      sir(11.5,3.8,1.25,[[.95,2.2]],AL),
      sir(9.5,3.5,1.2,[[.95,2.2]],AL)
    ],{soclu:[.4,rgb('#827d75')],corn:m(BE,.92)});
    ape(z,Q5,B2,H2,1.95,RO,.5,0);

    // Bandă verde pistă de biciclete lângă trotuarul drept
    const bp=Q5(-15.0,5.25);
    z.cutie(bp[0],.03,bp[1],Q5.ang,9.5,.015,.55,V,rgb('#2c8b5e'));

    // Stâlpi de beton cu console pe ambele părți ale colțului
    stalpBeton(z,Q5(-6.2,6.4),Q5.ang,8.6);
    stalpBeton(z,Q5(-6.4,-6.4),Q5.ang,8.6);

    // Indicator rutier interzis / obligatoriu înainte la colț
    const sg=Q5(-5.6,5.8);
    z.strung(sg[0],sg[1],[[.035,0],[.035,2.6]],6,V,rgb('#8b9094'));
    z.cutie(sg[0],2.75,sg[1],Q5.ang,.24,.24,.02,V,rgb('#c62828'));
    z.cutie(sg[0],2.25,sg[1],Q5.ang,.22,.22,.02,V,rgb('#1565c0'));
  }
};

export const turnuNordExt=[tnRosu,tnVileArc,tnVileNoi,tnCaseNord,tnIntersectie];
