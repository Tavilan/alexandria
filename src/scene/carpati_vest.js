// Carpați & Independenței Vest (după pozele poza_4572, poza_4584, poza_4754, poza_6393, poza_5543, poza_5614).
// Cuprinde:
// 1. cv_salon       — blocurile P+4 de pe Str. Dunării (BODY BEAUTY SALON crem/gri + blocul gri-albăstrui de vizavi)
// 2. cv_curte       — curtea interioară: blocul P+7 cu calcanul crem arcuit (stânga 6393) + blocul P+4 piersică/bej (dreapta 6393)
// 3. cv_turn        — turnul P+8 alb/teracotă de la intersecția cu aleile interioare (4754/4572)
// 4. cv_case_garaje — colțul de case cu garduri metalice și stâlpi de beton (5543) + șirul lung de garaje din tablă ruginită (5614)
import {S} from '../materiale.js';
import {h,dr,lum,sir} from './curte.js';

const AZ=132,V=S.VOPSEA,T=S.TENCUIALA,B=S.BETON,TB=S.TABLA;
const AL='#e4e6e6',RAM_G='#cfd4d8',RAM_M='#5a4538',RAM_N='#23262a';
const WIN_C=(s,k)=>((Math.abs(Math.round(s*3))+k)%4===0?RAM_M:(Math.abs(Math.round(s))+k)%3===0?RAM_G:AL);

// coloană verticală de ferestre de bloc
const col=(u0,u1,Y,k0=0,k1=4,wh=1.22,o={})=>sir(k1-k0+1,j=>{
  const k=k0+j;
  return[u0,u1,Y(k),Y(k)+wh,{c:o.c||WIN_C(u0,k),canat:o.canat||(u1-u0>1.5?3:u1-u0>1.05?2:1),ad:o.ad??.14}];
});
// coloană de logii/balcoane închise cu parapet de beton/tencuială
const balc=(u0,u1,Y,k0=1,k1=4,par='#c8b8a4',ram=AL)=>{
  const g=sir(k1-k0+1,j=>{
    const k=k0+j;
    return[u0+.06,u1-.06,Y(k)-.05,Y(k)+1.28,{c:ram,canat:Math.max(2,Math.round((u1-u0)/.9)),ad:.08,sus:k%2?.35:0}];
  });
  const ct=sir(k1-k0+1,j=>{
    const k=k0+j;
    return[(u0+u1)/2,Y(k)-.56,.08,(u1-u0)/2,.52,.10,'ten',par];
  });
  return[g,ct];
};
// brâuri orizontale de etaj
const braie=(w,Ys,c,d=.03,hh=.05)=>Ys.map(y=>[w/2,y,d,w/2,hh,d,'ten',c]);

// ============================================================================
// 1. cv_salon — Strada Dunării (poza_4584.jpg), inloc: [6415, 6408]
// e[1278] Strada Dunării (w=12.6m): axa la d ≈ 5.0..6.2 → carosabil d ≈ [-1.3, 12.5]
// b[6415] (dreapta pozei): s=[-34.6, 35.8], d=[23.4, 37.6]
// b[6408] (stânga pozei):  s=[-34.4, 35.4], d=[-30.0, -15.2]
// ============================================================================
const Y4=k=>3.55+k*2.82;
const CREM_S='#d6cab6',CREM_S2='#c4b7a3',GRI_S='#c6cbd0',GRI_S2='#aeb6be',FASC='#2f3235',TER='#a66a4c';
const cv_salon={
  id:'cv_salon',o:[-640,-515],az:AZ,faraFise:1,inloc:[6415,6408],faraFirme:[],
  goleste:[dr(-36,37,13.2,39),dr(-36,37,-31.5,-1.8)],
  sol:[
    {m:'pavele',h:.13,c:'#b2ada4',p:dr(-35.5,36.5,13.2,17.2)},
    {m:'iarba',h:.11,c:'#5a6d42',p:dr(-35.5,36.5,17.2,23.6)},
    {m:'pavele',h:.13,c:'#ada8a0',p:dr(-35.5,36.5,-15.4,-11.2)},
    {m:'iarba',h:.11,c:'#56693e',p:dr(-35.5,36.5,-11.2,-2.2)}
  ],
  linii:[],ziduri:[],
  garduri:[
    {p:[[-34.5,17.3],[-4.2,17.3]],h:.95,t:'mesh',c:'#626b68'},
    {p:[[5.8,17.3],[35.5,17.3]],h:.95,t:'mesh',c:'#626b68'},
    {p:[[-34.0,-11.3],[34.5,-11.3]],h:.95,t:'mesh',c:'#5a6468'}
  ],
  pomi:[
    [0,-29,20.2,108],[4,-19,20.0,96],[12,-10,20.5,84],[0,9,20.4,102],[4,20,20.1,112],[12,30,20.6,92],
    [0,-28,-11.8,98],[4,-17,-11.9,106],[12,-4,-12.0,90],[0,8,-11.8,104],[4,21,-11.9,96],[12,31,-11.8,88]
  ],
  obiecte:[
    ['logan',14.5,14.8,90,1,.14,'#a8aca8'],
    ['hatch',-16.0,14.8,90,1,.14,'#2d333b'],
    ['furgon',-11.5,-12.8,-90,1,.14,'#e8eaec'],
    ['clio',6.5,-12.8,-90,1,.14,'#8b262a'],
    ['sedan',22.0,-12.8,-90,1,.14,'#252930'],
    ...sir(10,i=>['tufis',-31+i*2.6,18.2+h(i,2)*.8,i*47,.62,.11]),
    ...sir(9,i=>['tufis',9+i*2.8,18.4+h(i,3)*.7,i*53,.6,.11]),
    ...sir(8,i=>['tufis',-29+i*7.5,-12.6,i*61,.58,.11]),
    ['banca',0.8,16.4,180,1,.13],
    ['cos',4.8,16.4,0,1,.13]
  ],
  cladiri:[
    // b[6415] — blocul P+4 crem/gri cu BODY BEAUTY SALON la parter
    {id:'csR',R:[-34.6,35.8,23.4,37.6],H:15.4,per:['ten',CREM_S],soclu:[.55,'#7f7a72','ten'],acop:[{t:'terasa',atic:.18,am:'ten',ac:'#8f8476'}],lat:{
      3:{per:['ten',CREM_S],
        goluri:[
          // ferestre etaje 1..4 (travei regulate)
          ...[3.5,9.5,17.5,23.5,31.5,37.5,45.5,51.5,59.5,65.5].flatMap(u=>col(u,u+1.45,Y4,0,3,1.25)),
          // logii/balcoane închise pe 4 travei
          ...[12.2,26.2,40.2,54.2].flatMap(u=>balc(u,u+3.9,Y4,0,3,CREM_S2,AL)[0]),
          // parter: vitrine comerciale BODY BEAUTY SALON + intrări
          [26.5,33.5,.55,3.05,{c:'#1f2226',canat:4,vit:1}],
          [34.2,37.8,.55,3.05,{c:'#1f2226',canat:2,vit:1}],
          [38.8,40.4,.18,2.75,{c:'#3a302b',canat:1,geam:.6},'u'],
          [14.0,19.4,.65,2.95,{c:'#262a2e',canat:3,vit:1}],
          [48.0,53.2,.65,2.95,{c:'#262a2e',canat:3,vit:1}],
          [8.0,9.5,.18,2.75,{c:'#4b3b32',canat:1,geam:.5},'u'],
          [60.0,61.5,.18,2.75,{c:'#4b3b32',canat:1,geam:.5},'u']
        ],
        cutii:[
          ...[12.2,26.2,40.2,54.2].flatMap(u=>balc(u,u+3.9,Y4,0,3,CREM_S2,AL)[1]),
          // fascia închisă a salonului la parter
          [32.2,3.28,.12,6.2,.40,.14,'vop',FASC],
          [16.7,3.18,.08,2.9,.28,.10,'vop','#4e4a44'],
          [50.6,3.18,.08,2.8,.28,.10,'vop','#4e4a44'],
          // accent teracotă între traveile de balcoane
          [14.15,9.2,.04,1.95,5.9,.05,'ten',TER],
          [56.15,9.2,.04,1.95,5.9,.05,'ten',TER],
          ...braie(70.4,[3.45,6.3,9.12,11.94,14.78],'#afa390',.035,.05)
        ],
        aer:[[11.4,Y4(1)-.35],[25.4,Y4(2)-.35],[39.4,Y4(0)+.15],[53.4,Y4(3)-.35],[64.6,Y4(1)-.35]]
      },
      1:{goluri:[...[6,14,22,30,38,46,54,62].flatMap(u=>col(u,u+1.4,Y4,0,3,1.2))],cutii:braie(70.4,[3.45,9.12,14.78],'#b0a490')},
      0:{goluri:[...col(3.0,4.2,Y4,1,3,1.15),...col(9.8,11.0,Y4,1,3,1.15)],cutii:braie(14.2,[3.45,9.12,14.78],'#b0a490')},
      2:{goluri:[...col(3.0,4.2,Y4,1,3,1.15),...col(9.8,11.0,Y4,1,3,1.15)],cutii:braie(14.2,[3.45,9.12,14.78],'#b0a490')}
    }},
    // b[6408] — blocul P+4 gri-albăstrui de peste drum
    {id:'csL',R:[-34.4,35.4,-30.0,-15.2],H:15.2,per:['ten',GRI_S],soclu:[.55,'#6f757c','ten'],acop:[{t:'terasa',atic:.16,am:'ten',ac:'#7e868e'}],lat:{
      1:{per:['ten',GRI_S],
        goluri:[
          ...[4,10.5,18.5,25,33,39.5,47.5,54,62].flatMap(u=>col(u,u+1.45,Y4,0,3,1.25)),
          ...[13.2,27.7,42.2,56.7].flatMap(u=>balc(u,u+3.8,Y4,0,3,GRI_S2,AL)[0]),
          [16.0,21.5,.6,3.0,{c:'#21262c',canat:3,vit:1}],
          [31.0,37.0,.6,3.0,{c:'#21262c',canat:3,vit:1}],
          [46.5,51.2,.6,3.0,{c:'#21262c',canat:2,vit:1}],
          [23.2,24.6,.18,2.75,{c:'#2f353b',canat:1,geam:.5},'u']
        ],
        cutii:[
          ...[13.2,27.7,42.2,56.7].flatMap(u=>balc(u,u+3.8,Y4,0,3,GRI_S2,AL)[1]),
          [18.75,3.2,.10,3.0,.30,.12,'vop','#2d5b8a'],
          [34.0,3.2,.10,3.2,.30,.12,'vop','#3a3f44'],
          [48.85,3.2,.10,2.5,.30,.12,'vop','#3b5e4c'],
          ...braie(69.8,[3.4,6.25,9.08,11.9,14.7],'#9ca4ac',.035,.05)
        ],
        aer:[[12.4,Y4(1)-.3],[26.8,Y4(2)-.3],[41.4,Y4(0)+.2],[55.8,Y4(3)-.3]]
      },
      3:{goluri:[...[6,15,24,33,42,51,60].flatMap(u=>col(u,u+1.4,Y4,0,3,1.2))]},
      0:{goluri:[...col(3.2,4.4,Y4,1,3,1.15),...col(10.0,11.2,Y4,1,3,1.15)]},
      2:{goluri:[...col(3.2,4.4,Y4,1,3,1.15),...col(10.0,11.2,Y4,1,3,1.15)]}
    }}
  ],
  firme:[],
  anume({z,det,K}){
    const c=(q,s,y,d,hs,hy,hd,L,k)=>{const e=K.la(s,d);q.cutie(e[0],y,e[1],K.ang(0),hs,hy,hd,L,k)};
    // placă albă de firmă stilizată pentru BODY BEAUTY SALON
    c(det,3.2,3.28,23.22,5.6,.34,.04,V,lum('#22262a',1.0));
    c(det,3.2,3.28,23.17,4.9,.14,.02,V,lum('#dcd6c8',1.0));
    // trepte de beton la intrarea salonului și ale blocului de vizavi
    for(let i=0;i<3;i++)c(z,-3.6,.12+i*.12,22.9-i*.28,1.5,.10,.16,B,[.78,.75,.70]);
    for(let i=0;i<3;i++)c(z,17.2,.12+i*.12,22.9-i*.28,1.5,.10,.16,B,[.78,.75,.70]);
    for(let i=0;i<3;i++)c(z,-11.0,.12+i*.12,-14.7+i*.28,1.4,.10,.16,B,[.74,.74,.72]);
  }
};

// ============================================================================
// 2. cv_curte — Curtea interioară (poza_6393.jpg), inloc: [6414, 3046]
// e[1262] aleea interioară (w=3.0m): d ≈ -0.1 (s<3), apoi coboară spre d ≈ -7.5 (s>17)
// b[6414] (stânga 6393): P+7 crem/bej cu calcan celebru și ferestre mici de scară
// b[3046] (dreapta 6393): P+4 piersică/bej cu balcoane închise și parcare perpendiculară
// ============================================================================
const Y7=k=>2.95+k*2.82;
const CREM_C='#dfd2bc',CREM_C2='#cdbfa8',PEACH='#d4a688',PEACH2='#bf9072',SOC_C='#5c5650';
const cv_curte={
  id:'cv_curte',o:[-735,-515],az:AZ,faraFise:1,inloc:[6414,3046],faraFirme:[],
  goleste:[dr(-35,48,2.2,33),dr(-16,15,-36.5,-2.5)],
  sol:[
    // platforma de parcare perpendiculară din fața blocului piersică (curte 6393)
    {m:'asfalt_vechi',h:.12,c:'#7e7a74',p:dr(-34,47,2.4,9.8)},
    // trotuar și grădină în fața blocului piersică
    {m:'pavele',h:.14,c:'#aca69e',p:dr(-34,47,9.8,11.6)},
    {m:'iarba',h:.12,c:'#5a6c3e',p:dr(-34,47,11.6,15.8)},
    // trotuar perimetral lângă calcanul P+7
    {m:'pavele',h:.13,c:'#a49e96',p:dr(-15.6,14.8,-36.0,-2.8)}
  ],
  linii:[],ziduri:[],
  garduri:[
    {p:[[-32.5,11.7],[-5.0,11.7]],h:.95,t:'mesh',c:'#626b66'},
    {p:[[2.0,11.7],[28.0,11.7]],h:.95,t:'mesh',c:'#626b66'},
    {p:[[33.0,11.7],[45.5,11.7]],h:.95,t:'mesh',c:'#626b66'}
  ],
  pomi:[
    [0,-26,13.6,96],[4,-14,13.4,104],[12,12,13.8,92],[0,24,13.5,86],[4,38,13.7,110],
    [0,-14.8,-10.5,84],[12,14.4,-20.0,78]
  ],
  obiecte:[
    // mașinile din poza_6393.jpg: dubiță argintie + sedan roșu lângă calcan, Dacia albă + sedan alb în parcare
    ['furgon',-9.8,-2.8,0,1,.13,'#b6bcc2'],
    ['sedan',-2.2,-2.9,0,1,.13,'#a92228'],
    ['logan',-6.5,5.8,180,1,.12,'#eceee8'],
    ['sedan',3.5,5.8,180,1,.12,'#e8eaec'],
    ['hatch',14.0,5.8,180,1,.12,'#262b32'],
    ['sedan',25.0,5.8,180,1,.12,'#1e2329'],
    ['clio',34.5,5.8,180,1,.12,'#34425c'],
    ['hatch',-20.5,5.8,180,1,.12,'#b8bcc0'],
    ...sir(10,i=>['tufis',-29+i*3.4,13.2+h(i,4)*.8,i*43,.68,.12]),
    ...sir(8,i=>['tufis',8+i*4.2,13.4+h(i,5)*.6,i*59,.66,.12])
  ],
  cladiri:[
    // b[6414] — blocul P+7 crem/bej (aripa sud/vest cu calcanul iconic + aripa nord/est)
    {id:'ccT1',R:[-14.2,-0.6,-25.0,-3.6],H:23.6,per:['ten',CREM_C],soclu:[.65,SOC_C,'ten'],acop:[{t:'terasa',atic:.22,am:'ten',ac:'#7a4f38'}],lat:{
      // fața dinspre aleea interioară (calcanul văzut în poza_6393.jpg): perete masiv crem cu ferestre mici de scară
      1:{per:['ten',CREM_C],
        goluri:sir(7,k=>[5.9,7.1,Y7(k)-.15,Y7(k)+.55,{c:'#5d564e',canat:1,ad:.16}]),
        cutii:[
          // soclu bej cald la parter
          [6.8,1.55,.04,6.8,1.55,.05,'ten','#e2c9a6'],
          // brâuri orizontale de relief tipice blocului
          ...braie(13.6,[3.1,8.7,14.3,19.9,22.8],'#efe8da',.045,.08),
          [6.8,23.5,.16,6.8,.12,.18,'tab','#6b4430']
        ]},
      3:{per:['ten',CREM_C2],goluri:[...col(2.0,3.4,Y7,0,6,1.2),...col(6.2,7.6,Y7,0,6,1.2),...col(10.2,11.6,Y7,0,6,1.2)]},
      0:{per:['ten',CREM_C],goluri:[...col(3.0,4.5,Y7,0,6,1.22),...col(9.0,10.5,Y7,0,6,1.22),...col(15.0,16.5,Y7,0,6,1.22)],cutii:braie(21.4,[3.1,8.7,14.3,19.9],'#cbbda6')},
      2:{per:['ten',CREM_C2],goluri:[...col(3.2,4.6,Y7,0,6,1.2),...col(12.2,13.6,Y7,0,6,1.2)]}
    }},
    {id:'ccT2',R:[-1.0,13.7,-35.5,-12.2],H:23.6,per:['ten',CREM_C],soclu:[.65,SOC_C,'ten'],acop:[{t:'terasa',atic:.22,am:'ten',ac:'#7a4f38'}],lat:{
      1:{per:['ten',CREM_C],
        goluri:sir(7,k=>[6.4,7.5,Y7(k)-.15,Y7(k)+.55,{c:'#5d564e',canat:1,ad:.16}]),
        cutii:[
          [7.35,1.55,.04,7.35,1.55,.05,'ten','#e2c9a6'],
          ...braie(14.7,[3.1,8.7,14.3,19.9,22.8],'#efe8da',.045,.08)
        ]},
      3:{per:['ten',CREM_C2],goluri:[...col(2.4,3.8,Y7,0,6,1.2),...col(7.0,8.4,Y7,0,6,1.2),...col(11.2,12.6,Y7,0,6,1.2)]},
      2:{per:['ten',CREM_C],goluri:[...col(3.4,4.9,Y7,0,6,1.22),...col(10.0,11.5,Y7,0,6,1.22),...col(16.6,18.1,Y7,0,6,1.22)],cutii:braie(23.3,[3.1,8.7,14.3,19.9],'#cbbda6')},
      0:{per:['ten',CREM_C2],goluri:[...col(4.0,5.4,Y7,0,6,1.2),...col(12.0,13.4,Y7,0,6,1.2)]}
    }},
    // b[3046] — blocul P+4 piersică/bej cu balcoane închise și parcare în față
    {id:'ccP',R:[-33.1,46.2,15.6,31.3],H:15.2,per:['ten',PEACH],soclu:[.55,'#6b6258','ten'],acop:[{t:'terasa',atic:.18,am:'ten',ac:'#7b5a46'}],lat:{
      3:{per:['ten',PEACH],
        goluri:[
          ...[2.6,10.2,18.8,26.4,35.0,42.6,51.2,58.8,67.4,74.8].flatMap(u=>col(u,u+1.4,Y4,0,3,1.25)),
          ...[5.4,13.2,21.6,29.4,37.8,45.6,54.0,61.8,70.2].flatMap(u=>balc(u,u+3.8,Y4,0,3,PEACH2,AL)[0]),
          // parter: uși și ferestre mici
          [11.8,13.2,.18,2.65,{c:'#4b382e',canat:1,geam:.45},'u'],
          [32.4,35.8,.72,2.72,{c:'#2a2624',canat:2,vit:1}],
          [56.2,57.6,.18,2.65,{c:'#4b382e',canat:1,geam:.45},'u'],
          [64.0,67.6,.72,2.72,{c:'#2a2624',canat:2,vit:1}],
          [20.2,22.0,1.0,2.35,{c:AL,canat:2}],
          [44.0,45.8,1.0,2.35,{c:AL,canat:2}]
        ],
        cutii:[
          ...[5.4,13.2,21.6,29.4,37.8,45.6,54.0,61.8,70.2].flatMap(u=>balc(u,u+3.8,Y4,0,3,PEACH2,AL)[1]),
          ...braie(79.3,[3.4,6.22,9.04,11.86,14.68],'#bd8e70',.04,.05)
        ],
        aer:[[4.8,Y4(1)-.3],[12.6,Y4(2)-.35],[28.8,Y4(0)+.1],[45.0,Y4(3)-.3],[61.0,Y4(1)-.3],[73.8,Y4(2)-.3]]
      },
      1:{goluri:[...[6,16,26,36,46,56,66,74].flatMap(u=>col(u,u+1.4,Y4,0,3,1.2))]},
      0:{goluri:[...col(3.2,4.4,Y4,1,3,1.15),...col(10.8,12.0,Y4,1,3,1.15)]},
      2:{goluri:[...col(3.2,4.4,Y4,1,3,1.15),...col(10.8,12.0,Y4,1,3,1.15)]}
    }}
  ],
  firme:[],
  anume({z,det,K}){
    const c=(q,s,y,d,hs,hy,hd,L,k)=>{const e=K.la(s,d);q.cutie(e[0],y,e[1],K.ang(0),hs,hy,hd,L,k)};
    // liniile albe ale locurilor de parcare perpendiculare (poza_6393.jpg)
    for(let s=-24;s<=40;s+=3.0){
      c(det,s,.135,5.9,.055,.01,2.8,V,[.88,.88,.86]);
    }
    // bordură trotuar față de parcare
    c(z,6.5,.16,9.85,40.0,.06,.12,B,[.76,.74,.70]);
  }
};

// ============================================================================
// 3. cv_turn — Turnul P+8 alb/teracotă (poza_4754.jpg, poza_4572.jpg), inloc: [6413]
// Strada Dunării e[1278]: d ≈ 35.0..36.2 (bordura ≈ 28.7)
// e[1280] alee interioară: d ≈ -24.3 (bordura ≈ -21.6)
// b[6413]: s=[-15.2, 16.1], d=[-16.6, 17.0]
// ============================================================================
const Y8=k=>2.9+k*2.82;
const ALB_T='#e5e1d8',ALB_T2='#d3cec4',TER_T='#a45c44';
const cv_turn={
  id:'cv_turn',o:[-674,-586],az:AZ,faraFise:1,inloc:[6413],faraFirme:[],
  goleste:[dr(-19.5,20.5,-20.5,24.5)],
  sol:[
    {m:'iarba',h:.12,c:'#5a6c3e',p:dr(-19.0,20.0,-20.0,23.5)},
    {m:'pavele',h:.14,c:'#b2ada4',p:dr(-18.5,19.5,17.0,22.0)},
    {m:'pavele',h:.14,c:'#aca69e',p:dr(-18.5,19.5,-20.2,-16.6)}
  ],
  linii:[],ziduri:[],
  garduri:[
    {p:[[-18.8,23.2],[19.8,23.2]],h:.95,t:'mesh',c:'#6a726e'},
    {p:[[-18.8,23.2],[-18.8,-19.8]],h:.95,t:'mesh',c:'#6a726e'},
    {p:[[19.8,23.2],[19.8,-19.8]],h:.95,t:'mesh',c:'#6a726e'}
  ],
  pomi:[
    [0,-16.6,20.2,106],[4,-6.5,20.6,96],[12,8.5,20.4,112],[0,17.0,19.8,88],
    [4,-16.8,-10.0,90],[12,17.4,-8.5,96]
  ],
  obiecte:[
    ['suv',10.5,25.4,90,1,.08,'#eceee8'],
    ['clio',-8.0,25.4,90,1,.08,'#b5262c'],
    ['banca',-1.5,21.0,180,1,.14],
    ...sir(7,i=>['tufis',-15+i*5.0,22.0,i*47,.62,.12])
  ],
  cladiri:[
    // aripa sud/vest
    {id:'ctA',R:[-15.2,0.4,-16.6,6.0],H:26.6,per:['ten',ALB_T],soclu:[.65,'#6f6a64','ten'],acop:[{t:'terasa',atic:.24,am:'ten',ac:'#7a4836'}],lat:{
      1:{per:['ten',ALB_T],
        goluri:[...col(1.8,3.2,Y8,0,7,1.25),...balc(5.0,9.8,Y8,0,7,TER_T,AL)[0],...col(11.6,13.0,Y8,0,7,1.25)],
        cutii:[...balc(5.0,9.8,Y8,0,7,TER_T,AL)[1],...braie(15.6,[2.85,8.5,14.15,19.8,25.45],'#c8c2b6',.04,.06)],
        aer:[[4.4,Y8(2)-.3],[10.4,Y8(4)-.3],[11.0,Y8(6)-.3]]},
      3:{per:['ten',ALB_T2],goluri:[...col(2.4,3.8,Y8,0,7,1.2),...col(7.0,8.4,Y8,0,7,1.2),...col(11.6,13.0,Y8,0,7,1.2)]},
      0:{per:['ten',ALB_T],goluri:[...col(3.0,4.5,Y8,0,7,1.22),...col(9.8,11.3,Y8,0,7,1.22),...col(16.6,18.1,Y8,0,7,1.22)],cutii:braie(22.6,[2.85,8.5,14.15,19.8],'#ccc6ba')},
      2:{per:['ten',ALB_T2],goluri:[...col(4.0,5.5,Y8,0,7,1.2),...col(14.0,15.5,Y8,0,7,1.2)]}
    }},
    // aripa nord/est
    {id:'ctB',R:[0.4,16.1,-6.2,17.0],H:26.6,per:['ten',ALB_T],soclu:[.65,'#6f6a64','ten'],acop:[{t:'terasa',atic:.24,am:'ten',ac:'#7a4836'}],lat:{
      1:{per:['ten',ALB_T],
        goluri:[...col(1.8,3.2,Y8,0,7,1.25),...balc(5.0,9.8,Y8,0,7,TER_T,AL)[0],...col(11.6,13.0,Y8,0,7,1.25)],
        cutii:[...balc(5.0,9.8,Y8,0,7,TER_T,AL)[1],...braie(15.7,[2.85,8.5,14.15,19.8,25.45],'#c8c2b6',.04,.06)],
        aer:[[4.4,Y8(1)-.3],[10.4,Y8(3)-.3],[11.0,Y8(5)-.3]]},
      3:{per:['ten',ALB_T2],goluri:[...col(2.4,3.8,Y8,0,7,1.2),...col(7.0,8.4,Y8,0,7,1.2),...col(11.6,13.0,Y8,0,7,1.2)]},
      2:{per:['ten',ALB_T],goluri:[...col(3.0,4.5,Y8,0,7,1.22),...col(9.8,11.3,Y8,0,7,1.22),...col(16.6,18.1,Y8,0,7,1.22)],cutii:braie(23.2,[2.85,8.5,14.15,19.8],'#ccc6ba')},
      0:{per:['ten',ALB_T2],goluri:[...col(4.0,5.5,Y8,0,7,1.2),...col(14.0,15.5,Y8,0,7,1.2)]}
    }}
  ],
  firme:[],
  anume({z,det,K}){
    const c=(q,s,y,d,hs,hy,hd,L,k)=>{const e=K.la(s,d);q.cutie(e[0],y,e[1],K.ang(0),hs,hy,hd,L,k)};
    // accent vertical de cărămidă/teracotă la casa scării
    c(det,16.18,13.5,5.4,.12,12.5,1.25,T,lum(TER_T,1.0));
    c(det,-15.28,13.5,-5.3,.12,12.5,1.25,T,lum(TER_T,1.0));
  }
};

// ============================================================================
// 4. cv_case_garaje — Colțul de case (poza_5543.jpg) + garajele din tablă ruginită (poza_5614.jpg)
// inloc: [2561, 2557, 2556, 2558, 2562, 2553]
// Strada Viitorului e[1086/1087] (w=8.8m): axa la s ≈ 13.0..13.7 → marginea vest s ≈ 8.6
// Strada Mircea cel Bătrân e[1091/1218] (w=8.6m): axa la d ≈ 27.4..31.0 → marginea sud d ≈ 23.1
// Toate gardurile/casele/mașinile stau strict la s <= 7.4, d <= 21.8!
// ============================================================================
const ROOF_G='#404347',ROOF_B='#5e3226',ROOF_C='#7a382c';
const cv_case_garaje={
  id:'cv_case_garaje',o:[-1000,-100],az:AZ,faraFise:1,inloc:[2561,2557,2556,2558,2562,2553],faraFirme:[],
  goleste:[dr(-27.5,7.8,-35.5,22.2),dr(55.5,87.0,67.2,76.0)],
  sol:[
    {m:'iarba',h:.11,c:'#5a6b3e',p:dr(-27.0,7.2,-35.0,21.5)},
    {m:'beton',h:.12,c:'#ada8a0',p:dr(-6.0,7.4,19.4,21.8)},
    {m:'pamant',h:.10,c:'#a28d6e',p:dr(55.6,86.8,67.4,75.8)}
  ],
  linii:[],ziduri:[],
  garduri:[
    // gard metalic negru/gri cu stâlpi de beton, strict la s=7.2 și d=21.6
    {p:[[7.2,-34.0],[7.2,21.6],[-6.8,21.6]],h:1.55,t:'mesh',c:'#26282a',stalpi:[.12,1.6,'#b4aea4'],pas:2.8,soclu:[.45,'#b4aea4']},
    {p:[[-6.8,21.6],[-26.5,21.6]],h:1.5,t:'scanduri',c:'#5a3e2c',soclu:[.35,'#8a8278']}
  ],
  pomi:[
    [0,5.2,17.2,92],[4,-1.0,-8.5,84],[12,-14.0,11.5,78],[0,3.8,-22.5,88],[4,-19.5,10.0,74]
  ],
  obiecte:[
    // VW Passat argintiu pe colțul din poza_5543.jpg (în afara carosabilului!)
    ['sedan',6.4,20.0,45,1,.12,'#adb2b8'],
    ['tufis',6.0,14.0,20,.65,.12],
    ['tufis',5.6,8.0,65,.62,.12],
    ['tufis',-2.5,20.2,110,.58,.12],
    ['tufis_alb',4.2,18.2,40,.52,.12]
  ],
  cladiri:[
    // b[2561] — casa gri cu etaj (P+1)
    {id:'cg1',R:[-17.0,3.9,-19.5,-11.7],H:6.3,per:['ten','#c6c4be'],soclu:[.55,'#6b6964','ten'],
      acop:[{t:'patru',h:2.1,ov:.45,mat:'tab',c:ROOF_G,pazie:'#36383b'}],lat:{
        2:{goluri:[[1.4,2.8,1.1,2.5,{c:AL,canat:2}],[4.8,6.2,1.1,2.5,{c:AL,canat:2}],[1.4,2.8,3.9,5.3,{c:AL,canat:2}],[4.8,6.2,3.9,5.3,{c:AL,canat:2}]]},
        1:{goluri:[[3.0,4.6,1.1,2.5,{c:AL,canat:2}],[9.2,10.8,1.1,2.5,{c:AL,canat:2}],[15.2,16.8,1.1,2.5,{c:AL,canat:2}],[3.0,4.6,3.9,5.3,{c:AL,canat:2}],[9.2,10.8,3.9,5.3,{c:AL,canat:2}],[15.2,16.8,3.9,5.3,{c:AL,canat:2}]]},
        3:{goluri:[[4.2,5.6,1.1,2.5,{c:AL,canat:2}],[13.5,14.9,1.1,2.5,{c:AL,canat:2}],[4.2,5.6,3.9,5.3,{c:AL,canat:2}],[13.5,14.9,3.9,5.3,{c:AL,canat:2}]]},
        0:{goluri:[[2.8,4.2,1.1,2.5,{c:AL,canat:2}],[2.8,4.2,3.9,5.3,{c:AL,canat:2}]]}
      }},
    // b[2557] — bungalow bej/gri cu acoperiș în 4 ape
    {id:'cg2',R:[-12.1,5.0,0.1,8.0],H:3.5,per:['ten','#c9bfae'],soclu:[.5,'#6f685e','ten'],
      acop:[{t:'patru',h:2.25,ov:.45,mat:'tab',c:ROOF_G,pazie:'#3c3e42'}],lat:{
        2:{goluri:[[1.6,3.2,1.0,2.45,{c:RAM_M,canat:2}],[4.8,6.4,1.0,2.45,{c:RAM_M,canat:2}]]},
        1:{goluri:[[2.6,4.2,1.0,2.45,{c:RAM_M,canat:2}],[7.8,9.0,.2,2.35,{c:'#4a3224',canat:1,geam:.35},'u'],[11.4,13.0,1.0,2.45,{c:RAM_M,canat:2}]]},
        3:{goluri:[[3.5,5.1,1.0,2.45,{c:RAM_M,canat:2}],[11.0,12.6,1.0,2.45,{c:RAM_M,canat:2}]]},
        0:{goluri:[[2.8,4.2,1.0,2.45,{c:RAM_M,canat:2}]]}
      }},
    // b[2556] — casă mică gri/alb pe colț
    {id:'cg3',R:[-6.4,5.6,12.2,19.2],H:3.45,per:['ten','#d6d4ce'],soclu:[.5,'#72706b','ten'],
      acop:[{t:'patru',h:1.95,ov:.4,mat:'tab',c:ROOF_G,pazie:'#35373a'}],lat:{
        2:{goluri:[[1.5,3.1,1.0,2.4,{c:AL,canat:2}],[4.3,5.8,1.0,2.4,{c:AL,canat:2}]]},
        1:{goluri:[[2.2,3.8,1.0,2.4,{c:AL,canat:2}],[5.4,6.6,.2,2.3,{c:'#4a3a2e',canat:1,geam:.4},'u'],[8.2,9.8,1.0,2.4,{c:AL,canat:2}]]},
        3:{goluri:[[3.5,5.1,1.0,2.4,{c:AL,canat:2}]]},
        0:{goluri:[[2.4,3.8,1.0,2.4,{c:AL,canat:2}]]}
      }},
    // b[2558] — casă ocru/galben-pământiu
    {id:'cg4',R:[-25.9,-14.5,-6.7,5.4],H:3.5,per:['ten','#d4ad72'],soclu:[.5,'#6b5d4e','ten'],
      acop:[{t:'patru',h:2.15,ov:.45,mat:'tab',c:ROOF_B,pazie:'#42221a'}],lat:{
        2:{goluri:[[2.0,3.6,1.0,2.45,{c:RAM_M,canat:2}],[7.8,9.4,1.0,2.45,{c:RAM_M,canat:2}]]},
        1:{goluri:[[2.2,3.8,1.0,2.45,{c:RAM_M,canat:2}],[5.2,6.4,.2,2.35,{c:'#4e3222',canat:1},'u'],[7.8,9.4,1.0,2.45,{c:RAM_M,canat:2}]]},
        3:{goluri:[[4.4,6.0,1.0,2.45,{c:RAM_M,canat:2}]]},
        0:{goluri:[[4.6,6.2,1.0,2.45,{c:RAM_M,canat:2}]]}
      }},
    // b[2562] — casă caldă teracotă/bej
    {id:'cg5',R:[-16.1,4.1,-34.4,-22.4],H:3.5,per:['ten','#caa588'],soclu:[.5,'#6a584c','ten'],
      acop:[{t:'patru',h:2.3,ov:.45,mat:'tab',c:ROOF_C,pazie:'#4d241c'}],lat:{
        2:{goluri:[[2.4,4.0,1.0,2.45,{c:AL,canat:2}],[7.4,9.0,1.0,2.45,{c:AL,canat:2}]]},
        1:{goluri:[[3.5,5.1,1.0,2.45,{c:AL,canat:2}],[9.2,10.6,.2,2.35,{c:'#4a2e22',canat:1},'u'],[13.8,15.4,1.0,2.45,{c:AL,canat:2}]]},
        3:{goluri:[[4.5,6.1,1.0,2.45,{c:AL,canat:2}],[12.5,14.1,1.0,2.45,{c:AL,canat:2}]]},
        0:{goluri:[[4.5,6.1,1.0,2.45,{c:AL,canat:2}]]}
      }}
  ],
  firme:[],
  anume({z,det,K}){
    // b[2553] — șirul lung de garaje din tablă ruginită maro (poza_5614.jpg)
    // s = [56.6, 85.9], d = [68.7, 74.5]
    const S0=56.6,S1=85.9,D0=68.7,D1=74.5,H=2.55,n=9,bw=(S1-S0)/n;
    const c=(q,s,y,d,hs,hy,hd,L,k)=>{const e=K.la(s,d);q.cutie(e[0],y,e[1],K.ang(0),hs,hy,hd,L,k)};
    // corpul principal al șirului de garaje
    c(z,(S0+S1)/2,H/2,(D0+D1)/2,(S1-S0)/2,H/2,(D1-D0)/2,TB,lum('#5c2e20',1.0));
    // ușile duble de tablă ruginită pe latura dinspre alee (d = D0)
    const cul=['#662f20','#5a2b1e','#6e3524','#52261a','#612e20'];
    for(let i=0;i<n;i++){
      const s0=S0+i*bw,sc=s0+bw/2,colG=lum(cul[i%cul.length],1.0);
      c(det,sc,H/2-.06,D0-.05,bw/2-.06,H/2-.10,.03,TB,colG);
      // montant vertical între boxe
      c(z,s0,H/2,D0-.06,.05,H/2,.06,V,[.18,.11,.09]);
      // rost central ușă dublă + mâner/lacăt
      c(det,sc,H/2-.06,D0-.09,.02,H/2-.10,.015,V,[.14,.09,.08]);
      c(det,sc+.14,1.05,D0-.10,.06,.07,.025,V,[.10,.08,.08]);
    }
    c(z,S1,H/2,D0-.06,.05,H/2,.06,V,[.18,.11,.09]);
    // acoperiș ondulat de tablă/azbociment ușor ieșit în afară
    c(z,(S0+S1)/2,H+.08,(D0+D1)/2,(S1-S0)/2+.28,.09,(D1-D0)/2+.32,TB,lum('#787266',1.0));
    // borduri verticale laterale ruginite
    c(det,S0-.03,H/2,(D0+D1)/2,.04,H/2,(D1-D0)/2,TB,lum('#4e251a',1.0));
    c(det,S1+.03,H/2,(D0+D1)/2,.04,H/2,(D1-D0)/2,TB,lum('#4e251a',1.0));
  }
};

export const carpatiVest=[cv_salon,cv_curte,cv_turn,cv_case_garaje];
