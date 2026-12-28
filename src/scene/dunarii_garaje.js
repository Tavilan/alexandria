// Strada Dunării NV — curțile interioare și garajele, după fotografii:
// 1. dg_curte (poza_9124.jpg, b[6521]/b[6522]): curtea asfaltată deschisă cu garaje de tablă albastru-gri și roșu-teracotă + punctul de transformare central
// 2. dg_peco_garaje (poza_5305.jpg, b[3347]/b[3348]/b[3403]): șirurile de garaje ruginii și bej cu parcare de asfalt lângă blocul P+7
// 3. dg_banci (poza_6917.jpg, lângă b[3482]/b[3484]): aleea de pavele roșii cu bănci față în față, gard de fier forjat și arbori între blocurile P+3
// 4. dg_pavilion (poza_0029.jpg, b[3489]/b[3490]): pavilionul crem cu acoperiș în patru ape, lăzi de marfă și parcare cu marcaje diagonale
import {S} from '../materiale.js';
import {corp,latura} from '../fatade.js';
import {patruApe,dreptunghi} from '../oras.js';
import {alea,dr,V3} from './ghica.js';
import {V,T,m,lat} from './negru_voda.js';
import {cutat} from './mircea.js';
import {lo} from './vedea.js';

const AZD=41.68;

// helper: contur din b[5] (delta-encoded, 1/10 m) -> puncte [x, z] în metri
const contur=b=>{const P=[];let x=0,y=0;for(let k=0;k<b[5].length;k+=2){x+=b[5][k];y+=b[5][k+1];P.push([x/10,-y/10])}return P};

// helper: ușă dublă de garaj din tablă ondulată cu nervuri, dungă de rugină, rost central și lacăt
const usaGaraj=(z,det,F,a,b,H,col,r)=>{
  const bw=b-a,cx=(a+b)/2;
  F.pan(z,a+.04,b-.04,0,0,H,S.TABLA,m(col,.86),m(col,1.08));
  for(let u=a+.18;u<b-.12;u+=.24)F.cut(det,u,H/2,.024,.018,H/2-.06,.016,S.TABLA,m(col,.74));
  // traversă diagonală ușoară pe uși albastru-gri / vechi
  F.cut(det,cx,.20,.032,bw/2-.06,.18,.008,V,m(col,.48));
  F.cut(det,cx,H/2,.038,.018,H/2-.04,.014,V,[.09,.08,.08]);
  F.cut(det,cx+.10,1.06,.048,.045,.055,.024,V,[.08,.08,.09]);
  F.cut(z,a,H/2,.03,.048,H/2,.048,V,m(col,.55));
  if(r&&r()<.45)F.cut(det,a+.25+r()*(bw-.5),.28+r()*(H-.65),.035,.16+r()*.28,.07+r()*.10,.005,S.TABLA,m([.34,.14,.08],.75+r()*.4));
};

// helper: îmbracă toate laturile unui poligon de garaj cu uși de tablă pe laturile lungi și pereți cutați pe capete
const garajPoligon=(z,det,b,H,culori,seed,{doarLungi=false,streasina=[.26,.22,.20]}={})=>{
  const P=contur(b),r=alea(seed);
  P.forEach((p,i)=>{
    const K=latura(p,P[(i+1)%P.length]);
    if(K.w<1.2)return;
    const n=Math.max(1,Math.round(K.w/3.15));
    const peUsi=!doarLungi||K.w>6.5;
    if(peUsi){
      const bw=K.w/n;
      for(let j=0;j<n;j++)usaGaraj(z,det,K,j*bw,(j+1)*bw,H,culori[(i+j)%culori.length],r);
      K.cut(z,K.w,H/2,.03,.048,H/2,.048,V,m(culori[0],.55));
    }else{
      cutat(z,K,H,culori[0],[],.38);
    }
    // pazie / streașină metalică ondulată deasupra
    K.cut(z,K.w/2,H+.07,.16,K.w/2+.16,.06,.16,S.TABLA,streasina,{jos:1});
  });
  // placă acoperiș plată din tablă ușor ondulată
  const R=P.map(p=>[p[0],p[1]]);
  z.plan([R],H+.05,S.TABLA,[.40,.38,.36]);
  return P;
};

// ================================================ 1. dg_curte (poza_9124.jpg, b[6521] & b[6522])
// b[6521] la (-400.7,-343.3) în cadru AZ=41.68:
//   brațul lung vest u=[-13..-2], v=[-49..19] | brațul nord u=[-13..34], v=[-61..-49]
// e[1486] w=7 la u≈10.5..18.2 (bordura vest u=7.0) -> păstrăm toate obiectele/mașinile/transformatorul strict la u<=6.2!
const CU=lo(-400.7,-343.3,AZD);
const GRI_ALB=[.46,.52,.55],GRI_DES=[.56,.60,.62],GRI_INC=[.38,.43,.46];
const ROSU_TER=[.48,.16,.11],ROSU_INC=[.34,.11,.08],ROSU_CAL=[.54,.21,.13];

corp[6521]=(z,det,b)=>{
  // alternanță fidelă poza_9124.jpg: albastru-gri pe colț și stânga, roșu-teracotă pe brațele laterale
  const P=contur(b),r=alea(6521),H=2.45;
  P.forEach((p,i)=>{
    const K=latura(p,P[(i+1)%P.length]);
    if(K.w<1.2)return;
    const n=Math.max(1,Math.round(K.w/3.2)),bw=K.w/n;
    const estAlb=i===10||i===11;
    for(let j=0;j<n;j++){
      const c=estAlb?(j<Math.min(5,n/2)?[GRI_ALB,GRI_DES,GRI_INC][j%3]:[ROSU_TER,ROSU_CAL,ROSU_INC][j%3]):[ROSU_TER,ROSU_INC,ROSU_CAL][(i+j)%3];
      usaGaraj(z,det,K,j*bw,(j+1)*bw,H,c,r);
    }
    K.cut(z,K.w,H/2,.03,.048,H/2,.048,V,ROSU_INC);
    K.cut(z,K.w/2,H+.08,.18,K.w/2+.18,.07,.16,S.TABLA,[.28,.24,.22],{jos:1});
  });
  z.plan([P],H+.05,S.TABLA,[.38,.36,.35]);
};

corp[6522]=(z,det,b)=>{
  garajPoligon(z,det,b,2.45,[ROSU_INC,ROSU_TER,ROSU_CAL],6522,{streasina:[.24,.16,.13]});
};

const curte={
  id:'dg_curte',o:[-400.7,-343.3],az:AZD,
  goleste:[dr(-1.2,6.4,-48.0,16.0)],
  garduri:[],
  sol:[
    // asfalt deschis-bej al curții interioare, strict la vest de bordura e[1486] (u<=6.4)
    {m:'asfalt_vechi',h:.10,c:'#b7b3aa',p:dr(-1.2,6.4,-48.0,16.0)},
    // bandă îngustă de pământ/pietriș sub ușile garajelor
    {m:'pietris',h:.11,c:'#c2bbb0',p:dr(-1.2,.2,-46.0,14.0)}
  ],
  pomi:[[4,-15.5,-38.0,92],[5,-16.0,-10.0,88]],
  obiecte:[
    // mașinile din poza_9124.jpg (parcate în curte la u=3.2..5.4, strict în afara e[1486])
    ['suv',4.4,-28.0,18,1,.10,'#3f4348'],
    ['sedan',4.2,-22.5,24,1,.10,'#c6c8c9'],
    ['hatch',3.8,-6.0,92,1,.10,'#24355a'],
    ['tufis',.6,-44.0,30,.58,.10],
    ['tufis',.6,12.5,75,.55,.10],
    ['cos',1.0,-32.0,0,1,.10]
  ],
  anume({z,det}){
    // punctul de transformare central din poza_9124.jpg (cutie de tencuială bej cu soclu și acoperiș plat)
    const TX=2.6,TZ=-37.5,HW=1.85,HD=2.25,HT=4.25;
    const BEJ=[.69,.61,.49],SOC=[.48,.44,.38],US=[.22,.20,.18];
    const q=CU(TX,TZ);
    z.cutie(q[0],HT/2,q[1],CU.ang,HW,HT/2,HD,T,BEJ);
    z.cutie(q[0],.35,q[1],CU.ang,HW+.04,.35,HD+.04,T,SOC);
    z.cutie(q[0],HT+.08,q[1],CU.ang,HW+.14,.08,HD+.14,S.BETON,[.46,.44,.40],{jos:1});
    // ușă metalică + grilaj de ventilație pe latura dinspre curte (sud)
    const pf=CU(TX,TZ+HD+.03);
    det.cutie(pf[0],1.15,pf[1],CU.ang,.58,1.05,.04,V,US);
    det.cutie(pf[0],3.25,pf[1],CU.ang,.72,.28,.04,V,[.18,.18,.19]);
    // pete de umiditate jos
    for(const dx of[-1.1,.8]){
      const pp=CU(TX+dx,TZ+HD+.025);
      det.cutie(pp[0],.55,pp[1],CU.ang,.32,.40,.01,T,m(BEJ,.78));
    }
    // stâlpul înalt de iluminat (în stânga-spate în poza_9124.jpg, strict lângă colțul garajelor)
    const st=CU(-.5,-46.8);
    z.strung(st[0],st[1],[[.15,0],[.13,2.5],[.10,6.5],[.08,8.8]],8,S.BETON,[.66,.65,.62]);
    // braț curbat + corp de iluminat
    const b1=CU(-.5,-46.0);
    det.cutie(b1[0],8.95,b1[1],CU.ang,.04,.04,.85,V,[.32,.33,.35]);
    const b2=CU(-.5,-45.2);
    det.cutie(b2[0],9.02,b2[1],CU.ang,.16,.07,.32,V,[.78,.78,.74]);
  }
};

// ================================================ 2. dg_peco_garaje (poza_5305.jpg, b[3347], b[3348], b[3403])
// e[1133] w=7 la (-1107.4,-834.7)..(-1107.0,-841.3) -> în cadrul G2 (-1105.8,-830.1, AZ=133.7) e[1133] e la sud-vest de origine.
// Păstrăm mașinile și stâlpul strictly la nord/est de garaje (pe platoul deschis din jurul b[3347]/b[3348]).
const G2=lo(-1105.8,-830.1,133.7);
const RUG=[.46,.15,.08],RUG_D=[.30,.10,.06],BEJ_G=[.66,.62,.54],GRI_G=[.50,.50,.48];

corp[3347]=(z,det,b)=>{
  garajPoligon(z,det,b,2.40,[RUG,RUG_D,[.52,.19,.10]],3347,{streasina:[.28,.12,.08]});
};
corp[3403]=(z,det,b)=>{
  garajPoligon(z,det,b,2.40,[RUG_D,RUG,[.42,.14,.08]],3403,{streasina:[.25,.12,.08]});
};
corp[3348]=(z,det,b)=>{
  garajPoligon(z,det,b,2.40,[BEJ_G,GRI_G,[.58,.55,.49]],3348,{streasina:[.30,.29,.27]});
};

const garajePeco={
  id:'dg_peco_garaje',o:[-1105.8,-830.1],az:133.7,
  goleste:[dr(4.5,14.5,-6.0,16.0)],
  garduri:[],
  sol:[
    // platoul de asfalt cu locuri de parcare din fața garajelor (poza_5305.jpg)
    {m:'asfalt_vechi',h:.09,c:'#9e9b95',p:dr(4.5,14.5,-6.0,16.0)}
  ],
  pomi:[[4,16.0,-10.0,104],[5,-18.0,-8.0,96],[4,-19.5,4.0,92]],
  obiecte:[
    // rândul de mașini parcate din poza_5305.jpg (pe platoul de la est, clar față de e[1133])
    ['break_',8.2,-2.2,90,1,.09,'#3a2e28'],
    ['hatch',8.2,.6,90,1,.09,'#9e9f9d'],
    ['logan',8.2,3.4,90,1,.09,'#c8cacb'],
    ['sedan',8.2,6.2,90,1,.09,'#23262b'],
    ['sedan',8.2,9.0,90,1,.09,'#6c7075'],
    ['hatch',8.2,11.8,90,1,.09,'#24355a'],
    ['duba',12.8,13.5,180,1,.09,'#f0f0ed'],
    ['tufis',13.6,-4.0,45,.62,.09]
  ],
  anume({z,det}){
    // marcaje albe de parcare pe platou
    for(let v=-3.6;v<=13.2;v+=2.8){
      const K=latura(G2(5.6,v),G2(10.6,v));
      K.cut(z,K.w/2,.098,0,K.w/2,.005,.048,V,[.88,.88,.84]);
    }
    // stâlpul de iluminat din fundalul parcării (poza_5305.jpg)
    const p=G2(4.8,-5.2);
    z.strung(p[0],p[1],[[.13,0],[.11,3.5],[.08,7.4]],8,S.BETON,[.62,.61,.58]);
    const b1=G2(5.4,-5.2);
    det.cutie(b1[0],7.55,b1[1],G2.ang,.62,.04,.04,V,[.30,.31,.33]);
    det.cutie(b1[0],7.62,b1[1],G2.ang,.24,.06,.14,V,[.78,.78,.74]);
  }
};

// ================================================ 3. dg_banci (poza_6917.jpg, curtea dintre b[3482] și b[3484])
// b[3482] la (-1249.5,-853.0), az=-58.3 | b[3484] la (-1218.3,-871.0), az=-58.1
// niciun drum D['e'] nu trece prin (-1240.7,-869.7) — cel mai apropiat e la >33m!
const B3=lo(-1240.7,-869.7,-58.2);
const banciCurte={
  id:'dg_banci',o:[-1240.7,-869.7],az:-58.2,
  goleste:[dr(-8.0,8.0,-10.0,6.0)],
  garduri:[],
  sol:[
    // aleea de pavele cărămizii din fața intrării b[3482] (poza_6917.jpg)
    {m:'pavele',h:.13,c:'#a86c5c',p:dr(-5.2,3.4,-6.8,-3.0)},
    // zona de parcare asfaltată adiacentă
    {m:'asfalt_vechi',h:.10,c:'#9b9995',p:dr(-7.6,7.6,-2.8,5.6)},
    // fâșia verde cu gard negru din fața blocului b[3484]
    {m:'iarba',h:.12,p:dr(-7.2,6.8,-9.8,-7.2)}
  ],
  pomi:[[4,-5.8,-8.4,86],[12,2.4,-8.2,78],[4,6.4,-8.5,82]],
  obiecte:[
    // băncile de lemn roșu-brun față în față pe aleea de pavele (poza_6917.jpg)
    ['banca',-3.6,-3.8,90,1,.13],
    ['banca',-1.2,-3.8,90,1,.13],
    ['banca',-3.6,-6.0,-90,1,.13],
    ['banca',-1.2,-6.0,-90,1,.13],
    // mașinile parcate
    ['sedan',-4.8,2.2,0,1,.10,'#8d9195'],
    ['sedan',.6,2.8,0,1,.10,'#1e2c4a'],
    ['hatch',3.8,2.8,0,1,.10,'#c6c8ca'],
    // tufe și coș de gunoi
    ['tufis',-1.8,-8.2,30,.58,.12],
    ['tufis_alb',4.8,-8.0,65,.52,.12],
    ['cos',2.6,-3.5,0,1,.13]
  ],
  anume({z,det}){
    // gardul negru din fier forjat pe bordură de beton în fața fâșiei verzi
    const FI=[.09,.09,.10],PL=[.56,.54,.50];
    const G=latura(B3(-7.0,-7.2),B3(6.6,-7.2));
    G.cut(z,G.w/2,.18,0,G.w/2,.18,.10,T,PL);
    const n=Math.round(G.w/2.7),l=G.w/n;
    for(let i=0;i<=n;i++)G.cut(z,i*l,.92,0,.045,.92,.045,V,FI);
    for(let u=.2;u<G.w-.15;u+=.16)det.cutie(...(()=>{const p=G.p(u,0);return[p[0],.96,p[1]]})(),G.ang,.012,.60,.012,V,FI);
    for(const y of[.46,1.52])G.cut(z,G.w/2,y,0,G.w/2,.024,.02,V,FI);
    // stâlpul de iluminat din colțul aleii cu pavele + indicator albastru parcare
    const st=B3(3.2,-3.2);
    z.strung(st[0],st[1],[[.12,0],[.10,3.2],[.08,6.8]],8,S.BETON,[.64,.62,.58]);
    det.cutie(st[0],2.6,st[1]+.14,B3.ang,.24,.32,.02,V,[.10,.28,.64]);
    const lb=B3(3.2,-2.5);
    det.cutie(lb[0],6.92,lb[1],B3.ang,.04,.04,.65,V,[.32,.32,.34]);
    det.cutie(lb[0],6.98,lb[1],B3.ang,.14,.06,.26,V,[.78,.78,.74]);
  }
};

// ================================================ 4. dg_pavilion (poza_0029.jpg, b[3489] & b[3490])
// b[3489] la (-1187.5,-931.4), az=-138.6 — pavilionul crem cu acoperiș în 4 ape din poza_0029.jpg
// cel mai apropiat drum D['e'] e[1188] e la >39m de (-1187.5,-913.6)!
const P4=lo(-1187.5,-913.6,AZD);
const CREM=[.82,.78,.69],MARO_A=[.34,.15,.12],SOC_P=[.46,.44,.40];

corp[3489]=(z,det,b)=>{
  const P=contur(b),H=3.35,r=alea(3489);
  P.forEach((p,i)=>{
    const K=latura(p,P[(i+1)%P.length]);
    K.pan(z,0,K.w,0,0,H,T,m(CREM,.92),CREM);
    K.cut(z,K.w/2,.24,.02,K.w/2,.24,.03,T,SOC_P);
    K.cut(z,K.w/2,H-.08,.12,K.w/2+.12,.08,.14,T,m(CREM,1.05),{jos:1});
    // vitrine / uși pe fațadele dinspre parcare
    if(i===1||i===2){
      for(let u=1.8;u<K.w-1.8;u+=3.4){
        K.pan(z,u-.95,u+.95,.04,.95,2.35,V,[.10,.12,.14],[.22,.26,.30]);
        K.cut(det,u,.92,.14,1.02,.04,.16,V,[.42,.40,.38]);
      }
      // ușă metalică vitrată la capăt
      if(K.w>6)K.pan(z,K.w-2.1,K.w-.9,.04,0,2.25,V,[.18,.20,.22],[.30,.33,.36]);
    }
    // mici pete de umezeală pe soclu
    for(let k=0;k<4;k++)K.cut(det,r()*K.w,.38,.032,.35+r()*.4,.18,.006,T,m(SOC_P,.82+r()*.2));
  });
  patruApe(z,dreptunghi(P),H,2.15,S.TIGLA2,MARO_A,.55);
};

const pavilion={
  id:'dg_pavilion',o:[-1187.5,-913.6],az:AZD,
  goleste:[dr(-10.0,10.0,-8.0,8.0)],
  garduri:[],
  sol:[
    // asfaltul curții și parcării dintre blocurile P+3 și pavilion (poza_0029.jpg)
    {m:'asfalt_vechi',h:.09,c:'#a8a49c',p:dr(-10.0,10.0,-8.0,8.0)}
  ],
  pomi:[[4,-7.8,2.2,118],[12,-8.4,-4.5,90]],
  obiecte:[
    // mașinile parcate stânga-față (poza_0029.jpg)
    ['hatch',-6.4,-1.8,0,1,.09,'#c2c4c6'],
    ['sedan',-4.2,2.8,14,1,.09,'#181a1e'],
    ['sedan',-1.6,3.4,12,1,.09,'#2044a8'],
    ['sedan',1.4,3.2,8,1,.09,'#bfc2c4'],
    // mașinile parcate diagonal pe dreapta (poza_0029.jpg)
    ['suv',5.6,-3.8,-115,1,.09,'#262422'],
    ['matiz',8.2,-4.0,-115,1,.09,'#ecece8'],
    ['sedan',3.2,-4.2,-115,1,.09,'#4b4e52'],
    // pubelă galbenă lângă pavilion
    ['pubela',-2.2,-6.8,20,1,.09,'#d4a628'],
    ['cos',-3.4,-6.4,0,1,.09]
  ],
  anume({z,det}){
    // marcaje albe diagonale pe partea dreaptă (poza_0029.jpg)
    for(let u=1.8;u<=9.2;u+=2.6){
      const K=latura(P4(u,-6.2),P4(u-1.2,-2.2));
      K.cut(z,K.w/2,.098,0,K.w/2,.005,.052,V,[.88,.88,.84]);
    }
    // lăzi din lemn / paleți lângă peretele pavilionului
    const LADA=[.58,.42,.24],RO=[.56,.16,.12];
    for(const [u,v,c] of[[-4.4,-6.8,LADA],[-3.8,-6.9,RO],[-4.1,-6.4,LADA]]){
      const p=P4(u,v);
      det.cutie(p[0],.34,p[1],P4.ang,.32,.24,.22,V,c);
    }
  }
};

export const dunariiGaraje=[curte,garajePeco,banciCurte,pavilion];
