// Roșiori Nord (Aleea Trandafirilor, Aleea Serelor, Aleea Crizantemelor, Aleea Gladiolelor, Aleea Lalelelor),
// după fotografiile poza_1601, poza_7409, poza_1616, poza_7368, poza_7396 și poza_7421.
// 5 scene distincte de-a lungul cartierului de vile noi, cu garduri cu șipci orizontale/verticale,
// vile crem/ocru/roșu-alb/gri modern, garaj dublu, terenuri virane împrejmuite, pomi și mașini parcate.
import {S} from '../materiale.js';
import {zidGol,geam} from '../scena.js';

const B=S.BETON,T=S.TENCUIALA,V=S.VOPSEA,TB=S.TABLA,TG=S.TIGLA2,CT=S.CURTE;
const m=(c,k)=>[c[0]*k,c[1]*k,c[2]*k];
const cHex=h=>{const n=parseInt(h.slice(1),16);return[((n>>16)&255)/255,((n>>8)&255)/255,(n&255)/255]};
const lum=(h,k)=>m(cHex(h),k);
const alea=n=>{let a=(n*2654435761)>>>0;return()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};

// gard cu șipci orizontale de metal/lemn pe soclu tencuit cu stâlpi
const gardOriz=(z,lat,A,B,hSoc,hTot,cSoc,cSip,cStalp=cSoc,pas=2.6)=>{
  const K=lat(A,B),w=K.w,n=Math.max(1,Math.round(w/pas)),l=w/n;
  const sC=cHex(cSoc),pC=cHex(cStalp),lC=cHex(cSip);
  K.cut(z,w/2,hSoc/2,0,w/2,hSoc/2,.12,T,sC);
  K.cut(z,w/2,hSoc+.03,0,w/2+.03,.032,.15,B,m(sC,.9));
  for(let i=0;i<=n;i++){
    const u=Math.min(w,i*l);
    K.cut(z,u,(hTot+.08)/2,0,.12,(hTot+.08)/2,.14,T,pC);
    K.cut(z,u,hTot+.10,0,.15,.032,.17,B,m(pC,.86));
  }
  const hPan=hTot-hSoc-.14,nr=Math.max(5,Math.round(hPan/.14));
  for(let i=0;i<n;i++){
    const uc=(i+.5)*l;
    for(let j=0;j<nr;j++){
      const y=hSoc+.11+(j+.5)*(hPan/nr);
      K.cut(z,uc,y,0,l/2-.13,.046,.018,V,m(lC,.90+(j%2)*.14));
    }
  }
};

// gard din șipci verticale pe soclu tencuit cu stâlpi albi/crem
const gardVert=(z,lat,A,B,hSoc,hTot,cSoc,cSip,cStalp,pasSip=.14,pasSt=2.5)=>{
  const K=lat(A,B),w=K.w,n=Math.max(1,Math.round(w/pasSt)),l=w/n;
  const sC=cHex(cSoc),pC=cHex(cStalp),lC=cHex(cSip);
  if(hSoc>0){
    K.cut(z,w/2,hSoc/2,0,w/2,hSoc/2,.11,T,sC);
    K.cut(z,w/2,hSoc+.025,0,w/2+.02,.03,.14,B,m(sC,.9));
  }
  for(let i=0;i<=n;i++){
    const u=Math.min(w,i*l);
    K.cut(z,u,(hTot+.06)/2,0,.11,(hTot+.06)/2,.13,T,pC);
    K.cut(z,u,hTot+.09,0,.14,.03,.16,B,m(pC,.88));
  }
  for(const yr of[hSoc+.22,hTot-.22])K.cut(z,w/2,yr,0,w/2,.024,.024,V,m(lC,.8));
  const y0=hSoc+.06,hh=(hTot-y0)/2;
  for(let u=pasSip/2;u<w;u+=pasSip)K.cut(z,u,y0+hh,0,pasSip*.30,hh,.014,V,lC);
};

// gard de șantier cu plasă verde de umbrire pe soclu jos de beton
const gardPlasaVerde=(z,lat,A,B,H=1.85,cPlasa='#2f7d57',pas=2.6)=>{
  const K=lat(A,B),w=K.w,n=Math.max(1,Math.round(w/pas)),l=w/n;
  const pC=cHex(cPlasa);
  K.cut(z,w/2,.14,0,w/2,.14,.10,B,[.68,.66,.62]);
  K.cut(z,w/2,(H+.26)/2,0,w/2,(H-.26)/2,.025,V,pC);
  for(let i=0;i<=n;i++){
    const u=Math.min(w,i*l);
    K.cut(z,u,H/2,0,.032,H/2,.032,V,m(pC,.55));
  }
};

// gard din fier forjat (bare negre/gri) pe soclu înalt tencuit
const gardFier=(z,lat,A,B,hSoc,hTot,cSoc,cFier,cStalp,pasSt=2.7)=>{
  const K=lat(A,B),w=K.w,n=Math.max(1,Math.round(w/pasSt)),l=w/n;
  const sC=cHex(cSoc),pC=cHex(cStalp),fC=cHex(cFier);
  K.cut(z,w/2,hSoc/2,0,w/2,hSoc/2,.12,T,sC);
  K.cut(z,w/2,hSoc+.03,0,w/2+.03,.03,.15,B,m(sC,.9));
  for(let i=0;i<=n;i++){
    const u=Math.min(w,i*l);
    K.cut(z,u,(hTot+.12)/2,0,.12,(hTot+.12)/2,.14,T,pC);
    K.cut(z,u,hTot+.14,0,.15,.03,.17,B,m(pC,.88));
  }
  const y0=hSoc+.08,hh=(hTot-y0)/2;
  for(const yr of[y0+.15,hTot-.16])K.cut(z,w/2,yr,0,w/2,.018,.02,V,fC);
  for(let u=.14;u<w;u+=.13)K.cut(z,u,y0+hh,0,.01,hh,.01,V,fC);
};

// gard din plasă simplă zincată cu soclu mic de beton (pentru terenurile virane)
const gardTeren=(z,lat,A,B,H=1.7,pas=2.8)=>{
  const K=lat(A,B),w=K.w,n=Math.max(1,Math.round(w/pas)),l=w/n;
  K.cut(z,w/2,.12,0,w/2,.12,.09,B,[.72,.70,.66]);
  for(let i=0;i<=n;i++){
    const u=Math.min(w,i*l);
    K.cut(z,u,H/2,0,.028,H/2,.028,V,[.45,.47,.46]);
  }
  for(const y of[.55,1.05,H-.1])K.cut(z,w/2,y,0,w/2,.008,.008,V,[.55,.57,.56]);
};

// semn STOP octogonal pe stâlp
const semnStop=(z,p,y,ang,V3)=>{
  const r=.36,pts=[];
  for(let i=0;i<8;i++){
    const a=Math.PI/8+i*Math.PI/4;
    const c=Math.cos(a),s=Math.sin(a);
    pts.push([p[0]+Math.sin(ang)*c*r,y+s*r,p[1]-Math.cos(ang)*c*r]);
  }
  z.cutie(p[0],y/2,p[1],ang,.028,y/2,.028,V,[.58,.60,.61]);
  const nx=Math.cos(ang)*.018,nz=Math.sin(ang)*.018;
  const f=pts.map(([x,yy,zz])=>V3([x+nx,zz],yy));
  const b=pts.map(([x,yy,zz])=>V3([x-nx,zz],yy));
  for(let i=1;i<7;i++){
    z.tri(f[0],f[i],f[i+1],V,cHex('#b81d18'),[0,0],[1,0],[0,1]);
    z.tri(b[0],b[i+1],b[i],V,[.5,.52,.52],[0,0],[1,0],[0,1]);
  }
};

// =========================================================================
// 1. Aleea Trandafirilor Vest (poza_1601) — o=[-1529.4, -1376.0], az=131.5
// Vilă crem cu obloane maro și gard viu des pe dreapta-spate,
// punct termic / anexă joasă crem cu coș ruginit pe colț, mașini parcate.
// =========================================================================
const s1_trandafirilor_vest={
  o:[-1529.4,-1376.0],az:131.5,
  inloc:[3742,3743],
  goleste:[
    [[-16,28],[-16,-22],[28,-22],[28,28]],
  ],
  sol:[
    // trotuar beton sub vila crem și anexă
    {m:'beton',h:.12,c:'#c2beb5',bord:'#9d9991',p:[[-4,-2.2],[24,-2.2],[24,-19.5],[-4,-19.5]]},
    // curtea verde a vilelor 3743/3742
    {m:'iarba',h:.125,p:[[-2.5,-3.2],[23,-3.2],[23,-18],[-2.5,-18]]},
    // platformă beton la punctul termic (partea dreaptă a pozei)
    {m:'beton',h:.11,c:'#b7b2a8',bord:'#949087',p:[[-13,7.5],[9,7.5],[9,22],[-13,22]]},
  ],
  cladiri:[
    // b[3743]: vilă crem cu etaj, obloane maro, acoperiș în două ape
    {id:'rn_v3743',R:[-0.5,9.0,-16.5,-4.0],H:6.2,per:['ten','#e6dcc4'],soclu:[.55,'#9e978b','bet'],
      acop:[{t:'2',ax:'d',mat:'tig',c:'#7e3826',h:2.5,ov:.45,pazie:'#5a3525'}],
      lat:{
        2:{goluri:[
          [1.6,3.2,1.1,2.6,{c:'#693f2b'}],[6.0,7.6,1.1,2.6,{c:'#693f2b'}],
          [1.6,3.2,3.6,5.0,{c:'#693f2b'}],[6.0,7.6,3.6,5.0,{c:'#693f2b'}],
        ]},
        1:{goluri:[
          [2.0,3.6,1.1,2.6,{c:'#693f2b'}],[5.4,7.0,1.1,2.6,{c:'#693f2b'}],
          [3.2,5.6,3.6,5.1,{c:'#693f2b',canat:2}],
        ]},
        3:{goluri:[[3.5,5.0,1.1,2.5,{c:'#693f2b'}],[3.5,5.0,3.6,5.0,{c:'#693f2b'}]]},
        0:{goluri:[[3.0,4.6,1.1,2.5,{c:'#693f2b'}],[3.0,4.6,3.6,5.0,{c:'#693f2b'}]]},
      }},
    // b[3742]: vilă bej-crem învecinată cu acoperiș roșcat-maro
    {id:'rn_v3742',R:[12.2,21.8,-16.6,-3.2],H:6.3,per:['ten','#d9cdb2'],soclu:[.55,'#928b80','bet'],
      acop:[{t:'4',ax:'d',mat:'tig',c:'#85422e',h:2.6,ov:.45,pazie:'#5a3828'}],
      lat:{
        2:{goluri:[
          [1.5,3.1,1.1,2.6,{c:'#5d3c2a'}],[6.2,7.8,1.1,2.6,{c:'#5d3c2a'}],
          [1.5,3.1,3.6,5.0,{c:'#5d3c2a'}],[6.2,7.8,3.6,5.0,{c:'#5d3c2a'}],
        ]},
        3:{goluri:[[2.5,4.2,1.1,2.5,{c:'#5d3c2a'}],[7.0,8.7,1.1,2.5,{c:'#5d3c2a'}],[4.5,6.2,3.6,5.0,{c:'#5d3c2a'}]]},
      }},
    // Punct termic / centrală joasă crem pe dreapta (ca în poza_1601)
    {id:'rn_pt1601',R:[-11.0,6.5,11.0,20.5],H:3.8,per:['ten','#ded8c8'],soclu:[.45,'#959188','bet'],
      acop:[{t:'sopron',jos:3,mat:'tab',c:'#7a3b2a',h:.75,ov:.35,pazie:'#542b20'}],
      lat:{
        3:{goluri:[[2.2,3.8,2.1,3.0,{c:'#4d3b32'}],[8.2,11.0,.0,2.5,{c:'#6a645a'},'u']]},
        2:{goluri:[[3.5,6.2,2.0,3.1,{c:'#4d3b32'}]]},
        0:{goluri:[[2.0,3.6,2.0,3.0,{c:'#4d3b32'}]]},
      }},
  ],
  garduri:[
    {p:[[-2.5,-3.6],[11.0,-3.6]],t:'fara',h:1.75},
    {p:[[11.0,-3.6],[23.2,-3.6]],t:'fara',h:1.75},
    {p:[[-2.5,-18.0],[-2.5,-3.6]],t:'fara',h:1.75},
  ],
  pomi:[
    // gard viu / tufe dese în fața vilelor și salcie / foios lângă bloc
    [9,-1.2,-3.6,1.1,0],
    [10,10.5,-3.6,1.3,1],
    [14,17.0,-3.8,1.4,0],
    [11,-9.8,19.2,1.3,2],
  ],
  obiecte:[
    // mașini parcate diagonal lângă punctul termic (albă mică + argintie sedan + neagră)
    ['matiz',-6.2,9.2,115,1,0,'#e8e9e4'],
    ['sedan',-2.2,9.6,115,1,0,'#b8bdc2'],
    ['hatch',1.8,9.8,115,1,0,'#2b2e33'],
    ['stalp_b',-1.8,-3.5,221,1,0],
    ['gardviu',2.2,-3.5,0,1.0,0],
    ['gardviu',5.2,-3.5,0,1.0,0],
    ['gardviu',8.2,-3.5,0,1.0,0],
    ['tufis',14.5,-3.5,0,1.0,0],
    ['tufis',18.2,-3.5,0,1.0,0],
    ['cos',-8.5,8.2,0,1,0],
  ],
  anume({z,K,latura}){const lat=(a,b)=>latura(K.la(...a),K.la(...b));
    // coș înalt ruginit al punctului termic (reper iconic din poza_1601)
    z.cutie(7.1,5.2,11.6,0,.48,5.2,.48,T,cHex('#cac4b8'));
    z.cutie(7.1,11.5,11.6,0,.32,1.4,.32,V,cHex('#7a4b32'));
    // gard cu stâlpi albi și panouri metalice gri + soclu alb la vilele 3743/3742
    gardVert(z,lat,[-2.5,-3.6],[11.0,-3.6],.50,1.65,'#ecebe6','#55595c','#ecebe6',.15,2.4);
    gardVert(z,lat,[11.0,-3.6],[23.2,-3.6],.50,1.65,'#ecebe6','#55595c','#ecebe6',.15,2.4);
    gardVert(z,lat,[-2.5,-18.0],[-2.5,-3.6],.50,1.65,'#ecebe6','#55595c','#ecebe6',.15,2.4);
  },
  fire:[
    [[-1.8,-3.5,7.7],[18.0,-3.5,7.7],.45],
    [[-1.8,-3.5,7.1],[-10.5,8.5,4.2],.55],
  ],
};

// =========================================================================
// 2. Aleea Serelor Vest (poza_7409) — o=[-1534.2, -1426.8], az=131.5
// Casă galben-muștar cu acoperiș verde și zid galben curb pe stânga,
// vilă modernă gri-alb cu acoperiș plat, gard gri fier forjat și șir de tuia pe dreapta.
// =========================================================================
const s2_serelor_vest={
  o:[-1534.2,-1426.8],az:131.5,
  inloc:[3752,3753,3754],
  goleste:[
    [[-18,36],[-18,-28],[26,-28],[26,36]],
  ],
  sol:[
    // curtea casei galbene 3754 (departe de e[181]/e[183]/e[184])
    {m:'beton',h:.12,c:'#c2bbb0',bord:'#9b958c',p:[[-15,-6.5],[1.5,-6.5],[1.5,-26],[-15,-26]]},
    {m:'iarba',h:.125,p:[[-13.5,-8.0],[0.5,-8.0],[0.5,-24.5],[-13.5,-24.5]]},
    // curtea vilei moderne gri 3753/3752
    {m:'beton',h:.12,c:'#c8c9c6',bord:'#9f9f9c',p:[[-11,10.5],[24,10.5],[24,33],[-11,33]]},
    {m:'iarba',h:.125,p:[[-9.5,12.0],[22.5,12.0],[22.5,31.5],[-9.5,31.5]]},
  ],
  cladiri:[
    // b[3754]: casă galben-muștar cu etaj și acoperiș verde de tablă
    {id:'rn_v3754',R:[-9.5,-0.9,-22.6,-10.8],H:5.8,per:['ten','#e4cc78'],soclu:[.50,'#a09168','bet'],
      acop:[{t:'2',ax:'d',mat:'tab',c:'#356343',h:2.5,ov:.45,pazie:'#2a4d34'}],
      lat:{
        2:{goluri:[
          [1.6,3.2,1.1,2.6,{c:'#e8e6e0'}],[5.0,6.6,1.1,2.6,{c:'#e8e6e0'}],
          [2.0,3.6,3.5,4.9,{c:'#e8e6e0'}],[5.0,6.6,3.5,4.9,{c:'#e8e6e0'}],
        ]},
        1:{goluri:[[2.8,4.4,1.1,2.5,{c:'#e8e6e0'}],[7.0,8.6,1.1,2.5,{c:'#e8e6e0'}]]},
        0:{goluri:[[2.8,4.4,1.1,2.5,{c:'#e8e6e0'}]]},
      }},
    // anexă mică verde/galbenă în curtea casei galbene
    {id:'rn_anx3754',R:[-14.0,-10.2,-14.0,-8.6],H:2.8,per:['ten','#dfc56e'],soclu:[.35,'#9e9066','bet'],
      acop:[{t:'sopron',jos:0,mat:'tab',c:'#325d3f',h:.65,ov:.25,pazie:'#24432e'}],
      lat:{2:{goluri:[[1.0,2.4,.0,2.1,{c:'#485046'},'u']]}}},
    // b[3753]: vilă modernă alb-gri cu acoperiș plat (partea dreaptă a pozei 7409)
    {id:'rn_v3753',R:[-6.0,5.0,20.6,30.8],H:6.6,per:['ten','#d8d9d4'],soclu:[.50,'#7e8182','bet'],
      acop:[{t:'terasa',atic:.48,am:'ten',ac:'#e2e3df'}],
      lat:{
        0:{goluri:[
          [1.6,3.4,1.0,2.6,{c:'#3f3834'}],[6.6,8.4,1.0,2.6,{c:'#3f3834'}],
          [1.6,3.6,3.7,5.4,{c:'#3f3834'}],[6.2,8.4,3.7,5.4,{c:'#3f3834',canat:2}],
        ],cutii:[[5.0,3.45,.85,2.6,.12,.85,'bet','#cecfcb'],[5.0,4.0,1.65,2.6,.48,.05,'tab','#8a969c']]},
        3:{goluri:[[2.4,4.2,1.1,2.6,{c:'#3f3834'}],[6.2,8.0,3.7,5.3,{c:'#3f3834'}]]},
        1:{goluri:[[2.6,4.4,1.1,2.6,{c:'#3f3834'}],[6.4,8.2,3.7,5.3,{c:'#3f3834'}]]},
      }},
    // b[3752]: vilă clasică bej-crem cu acoperiș în patru ape lângă vila modernă
    {id:'rn_v3752',R:[11.0,21.2,19.0,31.6],H:6.2,per:['ten','#dfd3be'],soclu:[.55,'#938a7f','bet'],
      acop:[{t:'4',ax:'d',mat:'tig',c:'#7c3f2e',h:2.5,ov:.45,pazie:'#533326'}],
      lat:{
        0:{goluri:[
          [1.6,3.2,1.1,2.6,{c:'#644230'}],[6.2,7.8,1.1,2.6,{c:'#644230'}],
          [1.6,3.2,3.6,5.0,{c:'#644230'}],[6.2,7.8,3.6,5.0,{c:'#644230'}],
        ]},
      }},
  ],
  garduri:[
    {p:[[-14.5,-7.2],[0.5,-7.2]],t:'zid',h:1.75,c:'#e2c973',cap:'#8a5234'},
    {p:[[0.5,-7.2],[0.5,-24.5]],t:'zid',h:1.75,c:'#e2c973',cap:'#8a5234'},
    {p:[[-10.2,11.2],[23.2,11.2]],t:'fara',h:1.85},
    {p:[[-10.2,11.2],[-10.2,31.8]],t:'fara',h:1.85},
  ],
  pomi:[
    // șir de tuia / conifere înalte lângă vila modernă gri
    [13,-8.0,13.5,0.9,0],
    [13,-5.0,13.5,1.0,1],
    [13,-1.2,13.5,1.1,0],
    [13,4.2,13.5,1.0,1],
    [13,8.0,13.5,0.9,0],
    [9,14.5,13.8,1.2,1],
    [10,-12.5,-8.5,1.2,2],
  ],
  obiecte:[
    ['stalp_b',0.6,-6.8,131,1,0],
    ['tufis_alb',-7.8,12.5,0,.85,0],
    ['tufis',2.2,12.2,0,.95,0],
    ['cos',-9.5,10.0,0,1,0],
  ],
  anume({z,K,latura}){const lat=(a,b)=>latura(K.la(...a),K.la(...b));
    // gard gri deschis cu stâlpi tencuiți și fier forjat închis (exact poza_7409)
    gardFier(z,lat,[-10.2,11.2],[23.2,11.2],.65,1.85,'#cfd3d6','#383d42','#dfe3e6',2.6);
    gardFier(z,lat,[-10.2,11.2],[-10.2,31.8],.65,1.85,'#cfd3d6','#383d42','#dfe3e6',2.6);
  },
  fire:[
    [[0.6,-6.8,7.7],[0.6,-32.0,7.7],.45],
  ],
};

// =========================================================================
// 3. Aleea Trandafirilor Centru (poza_1616) — o=[-1459.3, -1373.9], az=131.5
// Teren viran mare pe colț, împrejmuit cu plasă de sârmă și bordură joasă,
// trotuar beton perimetral, șir de pomi foioși și hatchback roșu parcat la bordură.
// =========================================================================
const s3_trandafirilor_centru={
  o:[-1459.3,-1373.9],az:131.5,
  inloc:[],
  goleste:[
    [[-34,-18],[24,-18],[24,26],[-34,26]],
  ],
  sol:[
    // teren viran înierbat de pe colț (la vest de Aleea Crizantemelor)
    {m:'iarba',h:.12,p:[[-31,-14.5],[-11,-14.5],[-11,16],[-31,16]]},
    // trotuar îngust perimetral de beton
    {m:'beton',h:.13,c:'#c1bdb3',bord:'#9b968e',p:[[-32,-16.5],[-10,-16.5],[-10,-14.8],[-32,-14.8]]},
    {m:'beton',h:.13,c:'#c1bdb3',bord:'#9b968e',p:[[-32,16.2],[-10,16.2],[-10,18.0],[-32,18.0]]},
    // trotuar și fâșie verde peste drum (dreapta pozei 1616)
    {m:'iarba',h:.125,p:[[-28,22.0],[-8,22.0],[-8,25.5],[-28,25.5]]},
  ],
  garduri:[
    {p:[[-30.5,-14.2],[-11.5,-14.2],[-11.5,15.5],[-30.5,15.5],[-30.5,-14.2]],t:'fara',h:1.7},
  ],
  pomi:[
    // șir bogat de foioși pe dreapta pozei 1616 și câteva tufe pe colțul terenului
    [10,-22.0,23.2,1.5,0],
    [11,-14.0,23.4,1.6,1],
    [14,-5.5,23.2,1.5,2],
    [10,12.5,23.1,1.4,0],
    [9,-28.0,-11.0,1.1,2],
    [9,-14.0,-10.0,1.2,1],
  ],
  obiecte:[
    // hatchback roșu distinctiv parcat la bordură (poza_1616)
    ['hatch',-8.0,20.0,0,1,0,'#c92a2a'],
    ['stalp_b',-19.5,22.2,0,1,0],
    ['stalp_b',14.5,22.2,0,1,0],
    ['tufis',-24.0,13.5,0,1.1,0],
    ['tufis',-16.5,13.0,0,0.9,0],
    ['tufis_alb',-13.0,12.8,0,1.0,0],
    ['gardviu',-16.0,24.8,0,1.0,0],
    ['gardviu',-12.0,24.8,0,1.0,0],
    ['gardviu',-8.0,24.8,0,1.0,0],
  ],
  anume({z,K,latura}){const lat=(a,b)=>latura(K.la(...a),K.la(...b));
    gardTeren(z,lat,[-30.5,-14.2],[-11.5,-14.2],1.7,3.0);
    gardTeren(z,lat,[-11.5,-14.2],[-11.5,15.5],1.7,3.0);
    gardTeren(z,lat,[-11.5,15.5],[-30.5,15.5],1.7,3.0);
    gardTeren(z,lat,[-30.5,15.5],[-30.5,-14.2],1.7,3.0);
    // gard de fier forjat cu soclu crem în spatele șirului de pomi
    gardFier(z,lat,[-28,25.2],[-6,25.2],.55,1.80,'#e8e2d4','#2d2f32','#ece6d8',2.8);
  },
  fire:[
    [[-19.5,22.2,7.7],[14.5,22.2,7.7],.5],
  ],
};

// =========================================================================
// 4. Aleea Crizantemelor / Gladiolelor / Serelor (poza_7368 & poza_7396)
// o=[-1425.0, -1378.0], az=132.0
// Vilă neoclasică crem cu fronton triunghiular și poartă cu șipci orizontale maro (b[3727]),
// vilă modernă alb cu roșu-teracotă și balcon semicircular (b[3734]),
// gard cu plasă verde de șantier pe partea opusă, STOP, furgon/sedan parcate.
// =========================================================================
const s4_crizantemelor={
  o:[-1425.0,-1378.0],az:132.0,
  inloc:[3727,3734],
  goleste:[
    [[-22,-20],[30,-20],[30,28],[-22,28]],
  ],
  sol:[
    // curtea vilei neoclasice crem b[3727]
    {m:'beton',h:.12,c:'#c9c4ba',bord:'#9c978e',p:[[11.5,8.0],[29.5,8.0],[29.5,26.5],[11.5,26.5]]},
    {m:'iarba',h:.125,p:[[13.0,9.5],[28.0,9.5],[28.0,25.0],[13.0,25.0]]},
    // curtea vilei alb cu roșu-teracotă b[3734]
    {m:'beton',h:.12,c:'#c4bfb6',bord:'#98948b',p:[[-20.5,-17.5],[0.5,-17.5],[0.5,-1.5],[-20.5,-1.5]]},
    {m:'iarba',h:.125,p:[[-19.0,-16.0],[-1.0,-16.0],[-1.0,-3.0],[-19.0,-3.0]]},
    // terenul viran de pe colțul opus cu plasă verde
    {m:'pamant',h:.11,c:'#7b7162',bord:'#958f86',p:[[4.0,-18.0],[24.0,-18.0],[24.0,-4.5],[4.0,-4.5]]},
  ],
  cladiri:[
    // b[3727]: vilă neoclasică crem cu fronton central, balcon și acoperiș maro în patru ape
    {id:'rn_v3727',R:[15.2,25.8,11.8,23.2],H:6.8,per:['ten','#ebe4d2'],soclu:[.65,'#9e978b','bet'],
      acop:[
        {t:'4',ax:'s',mat:'tig',c:'#634332',h:2.8,ov:.5,pazie:'#4e3628'},
        {t:'2',ax:'d',R:[18.2,22.8,10.9,13.5],y:6.5,mat:'tig',c:'#634332',h:1.6,ov:.25,timpan:'#ebe4d2'},
      ],
      lat:{
        3:{goluri:[
          [1.6,3.4,1.1,2.7,{c:'#4d382c'}],[7.2,9.0,1.1,2.7,{c:'#4d382c'}],
          [4.2,6.4,.0,2.5,{c:'#3e2e24',canat:2},'u'],
          [1.6,3.4,3.8,5.4,{c:'#4d382c'}],[7.2,9.0,3.8,5.4,{c:'#4d382c'}],
          [4.2,6.4,3.8,5.6,{c:'#3e2e24',canat:2}],
        ],cutii:[
          [5.3,3.55,.95,2.5,.14,.95,'ten','#e6decc'],
          [5.3,4.15,1.82,2.5,.45,.04,'vop','#2d2b29'],
          [3.1,1.7,.9,1.1,1.7,.12,'ten','#e6decc'],
          [7.5,1.7,.9,1.1,1.7,.12,'ten','#e6decc'],
        ]},
        0:{goluri:[[2.2,4.0,1.1,2.7,{c:'#4d382c'}],[6.8,8.6,1.1,2.7,{c:'#4d382c'}],[4.2,6.0,3.8,5.4,{c:'#4d382c'}]]},
        1:{goluri:[[2.6,4.2,1.1,2.6,{c:'#4d382c'}],[6.8,8.4,3.8,5.3,{c:'#4d382c'}]]},
      }},
    // b[3734]: vilă modernă alb + roșu-teracotă cu balcon semicircular (poza_7396)
    {id:'rn_v3734',R:[-17.2,-3.4,-14.6,-4.4],H:6.8,per:['ten','#ecebe6'],soclu:[.65,'#9e4835','ten'],
      acop:[{t:'terasa',atic:.55,am:'ten',ac:'#ecebe6'}],
      lat:{
        2:{goluri:[
          [1.6,3.2,1.1,2.6,{c:'#3b2e2a'}],[9.6,11.6,1.1,2.6,{c:'#3b2e2a'}],
          [5.2,7.6,3.8,5.6,{c:'#3b2e2a',canat:2}],
          [1.8,3.2,3.9,5.3,{c:'#3b2e2a'}],[10.0,11.6,3.9,5.3,{c:'#3b2e2a'}],
        ],cutii:[
          [6.4,2.1,.10,2.5,1.8,.12,'ten','#b84e38'],
          [6.4,4.8,.08,2.4,1.9,.08,'ten','#b84e38'],
          [6.4,3.6,.95,1.8,.14,.95,'ten','#e6e4de'],
          [6.4,4.18,1.82,1.8,.44,.04,'vop','#5c5e60'],
        ]},
        1:{goluri:[[2.2,3.8,1.1,2.6,{c:'#3b2e2a'}],[6.2,7.8,3.9,5.3,{c:'#3b2e2a'}]],
          cutii:[[5.0,3.4,.08,5.2,3.4,.08,'ten','#b84e38']]},
      }},
  ],
  garduri:[
    {p:[[12.0,8.5],[28.8,8.5]],t:'fara',h:1.9},
    {p:[[12.0,8.5],[12.0,25.8]],t:'fara',h:1.9},
    {p:[[-20.0,-3.9],[-0.2,-3.9],[-0.2,-16.8]],t:'fara',h:1.85},
    {p:[[4.2,-4.8],[23.5,-4.8],[23.5,-17.5]],t:'fara',h:1.85},
  ],
  pomi:[
    [10,8.0,9.5,1.4,0],
    [11,2.0,10.5,1.5,1],
    [14,-4.5,-4.2,1.3,2],
    [10,21.0,-3.5,1.4,0],
    [9,16.5,10.5,0.9,1],
  ],
  obiecte:[
    // mașini ca în poza_7368 / poza_7396
    ['sedan',3.5,7.2,0,1,0,'#1c1e22'],
    ['furgon',-5.8,6.8,0,1,0,'#d4d6d8'],
    ['break_',-12.5,6.4,0,1,0,'#e2e4e6'],
    ['stalp_b',4.8,-4.2,0,1,0],
    ['cos',11.2,7.4,0,1,0],
  ],
  anume({z,K,latura,V3}){const lat=(a,b)=>latura(K.la(...a),K.la(...b));
    // gard cu șipci orizontale maro și stâlpi crem (vilă 3727)
    gardOriz(z,lat,[12.0,8.5],[28.8,8.5],.55,1.88,'#ece6d8','#5a3a28','#efeae0',2.8);
    gardOriz(z,lat,[12.0,8.5],[12.0,25.8],.55,1.88,'#ece6d8','#5a3a28','#efeae0',2.8);
    // gard cu șipci orizontale maro închis și stâlpi albi (vilă 3734)
    gardOriz(z,lat,[-20.0,-3.9],[-0.2,-3.9],.55,1.85,'#6b4c3b','#3d2a20','#eceae4',2.6);
    gardOriz(z,lat,[-0.2,-3.9],[-0.2,-16.8],.55,1.85,'#6b4c3b','#3d2a20','#eceae4',2.6);
    // gard verde de șantier pe colțul opus
    gardPlasaVerde(z,lat,[4.2,-4.8],[23.5,-4.8],1.85,'#2f7d57',2.6);
    gardPlasaVerde(z,lat,[23.5,-4.8],[23.5,-17.5],1.85,'#2f7d57',2.6);
    // indicator STOP la intersecție
    semnStop(z,[1.8,-3.5],2.35,0,V3);
  },
  fire:[
    [[4.8,-4.2,7.7],[-18.0,-4.2,7.7],.5],
  ],
};

// =========================================================================
// 5. Aleea Lalelelor Sud (poza_7421) — o=[-1453.9, -1487.5], az=311.5
// Garaj dublu ocru/bej cu două uși gri antracit și SUV vișiniu parcat (b[3780]),
// vilă crem cu etaj și acoperiș maro, vilă pe colț cu gard roșu-cărămiziu și salcie mare.
// =========================================================================
const s5_lalelelor_sud={
  o:[-1453.9,-1487.5],az:311.5,
  inloc:[3736,3740,3775,3776,3780],
  goleste:[
    [[-24,-34],[26,-34],[26,26],[-24,26]],
  ],
  sol:[
    // alee beton în fața garajului dublu b[3780]
    {m:'beton',h:.12,c:'#ccc4b4',bord:'#9b9488',p:[[-8.5,3.5],[4.5,3.5],[4.5,22.0],[-8.5,22.0]]},
    // gazon verde îngrijit la vila b[3776]
    {m:'iarba',h:.125,p:[[5.5,5.5],[24.5,5.5],[24.5,24.5],[5.5,24.5]]},
    // curtea vilei de vis-a-vis b[3736] / b[3775]
    {m:'beton',h:.12,c:'#c2bbb0',bord:'#989288',p:[[-21.5,-32.0],[20.0,-32.0],[20.0,-6.5],[-21.5,-6.5]]},
    {m:'iarba',h:.125,p:[[-20.0,-30.5],[18.5,-30.5],[18.5,-8.0],[-20.0,-8.0]]},
  ],
  cladiri:[
    // garaj dublu ocru/bej cu acoperiș roșu de țiglă (exact poza_7421)
    {id:'rn_gar7421',R:[-6.4,2.8,5.8,11.6],H:3.2,per:['ten','#e0c38e'],soclu:[.40,'#8c7a60','bet'],
      acop:[{t:'4',ax:'s',mat:'tig',c:'#8f3b2b',h:1.4,ov:.35,pazie:'#5a3525'}],
      lat:{
        0:{goluri:[
          [1.0,4.0,.0,2.55,{c:'#26292e',geam:0},'u'],
          [5.2,8.2,.0,2.55,{c:'#26292e',geam:0},'u'],
        ]},
      }},
    // b[3780]: casă crem-maro în spatele garajului dublu
    {id:'rn_v3780',R:[-6.4,2.6,12.2,20.8],H:6.1,per:['ten','#dcc8a0'],soclu:[.50,'#7e7568','bet'],
      acop:[{t:'4',ax:'d',mat:'tig',c:'#5a4339',h:2.5,ov:.45,pazie:'#42322b'}],
      lat:{
        0:{goluri:[[1.6,3.2,3.6,5.0,{c:'#4b3b32'}],[5.6,7.2,3.6,5.0,{c:'#4b3b32'}]]},
        1:{goluri:[[2.0,3.6,1.1,2.6,{c:'#4b3b32'}],[5.2,6.8,3.6,5.0,{c:'#4b3b32'}]]},
      }},
    // b[3776]: vilă mare crem cu etaj, balcon cu balustradă neagră și acoperiș maro
    {id:'rn_v3776',R:[9.2,23.2,10.5,23.0],H:6.5,per:['ten','#e9dcbe'],soclu:[.60,'#8c8276','bet'],
      acop:[{t:'2',ax:'d',mat:'tig',c:'#5c3e30',h:2.7,ov:.48,pazie:'#442e24'}],
      lat:{
        0:{goluri:[
          [1.8,3.5,1.1,2.6,{c:'#423026'}],[9.2,11.0,1.1,2.6,{c:'#423026'}],
          [1.8,3.5,3.7,5.2,{c:'#423026'}],[5.6,7.8,3.7,5.4,{c:'#423026',canat:2}],
          [9.2,11.0,3.7,5.2,{c:'#423026'}],
        ],cutii:[[6.7,3.5,.85,1.9,.12,.85,'ten','#e2d4b6'],[6.7,4.05,1.62,1.9,.42,.04,'vop','#26282b']]},
        3:{goluri:[[2.4,4.2,1.1,2.6,{c:'#423026'}],[7.0,8.8,3.7,5.2,{c:'#423026'}]]},
      }},
    // b[3736]: vilă crem de pe colțul opus (în spatele salciei mari)
    {id:'rn_v3736',R:[-19.0,-4.2,-24.0,-9.5],H:6.2,per:['ten','#e5dece'],soclu:[.55,'#989084','bet'],
      acop:[{t:'2',ax:'s',mat:'tig',c:'#6e3a2c',h:2.6,ov:.45,pazie:'#4f2e24'}],
      lat:{
        2:{goluri:[
          [2.0,3.8,1.1,2.6,{c:'#5d3c2b'}],[9.0,10.8,1.1,2.6,{c:'#5d3c2b'}],
          [2.0,3.8,3.6,5.0,{c:'#5d3c2b'}],[9.0,10.8,3.6,5.0,{c:'#5d3c2b'}],
        ]},
      }},
    // b[3775]: casă crem-bej învecinată
    {id:'rn_v3775',R:[8.8,18.6,-23.2,-10.6],H:6.0,per:['ten','#dfd2ba'],soclu:[.50,'#8f877b','bet'],
      acop:[{t:'4',ax:'d',mat:'tig',c:'#6d3e2e',h:2.4,ov:.42,pazie:'#4e2e24'}],
      lat:{
        2:{goluri:[[2.0,3.6,1.1,2.5,{c:'#563a2a'}],[6.0,7.6,1.1,2.5,{c:'#563a2a'}],[4.0,5.6,3.5,4.9,{c:'#563a2a'}]]},
      }},
    // b[3740]: anexă gospodărească în spate
    {id:'rn_a3740',R:[0.2,7.2,-42.5,-35.8],H:2.8,per:['ten','#d6ccb8'],soclu:[.35,'#8d867c','bet'],
      acop:[{t:'sopron',jos:2,mat:'tab',c:'#6a5c50',h:.55,ov:.25,pazie:'#4a4038'}],
      lat:{}},
  ],
  garduri:[
    {p:[[4.8,5.8],[24.2,5.8],[24.2,24.2]],t:'fara',h:1.85},
    {p:[[-21.0,-7.0],[19.5,-7.0]],t:'fara',h:1.8},
    {p:[[-21.0,-7.0],[-21.0,-31.0]],t:'fara',h:1.8},
  ],
  pomi:[
    // salcia / copacul mare verde pe colțul stâng al pozei 7421
    [11,-5.8,-7.2,1.8,0],
    [9,-14.5,-7.2,1.2,1],
    [13,12.5,8.2,1.0,0],
    [13,17.0,8.2,1.0,1],
    [13,21.5,8.2,1.1,0],
  ],
  obiecte:[
    // SUV vișiniu parcat chiar în fața garajului dublu (poza_7421)
    ['suv',-3.8,3.9,90,1,0,'#6e1d27'],
    // mașină albă în fundal pe Aleea Lalelelor
    ['hatch',19.0,3.6,0,1,0,'#e8e9e6'],
    ['stalp_b',-16.2,-7.0,0,1,0],
    ['tufis',9.5,4.8,0,.95,0],
    ['tufis',14.5,4.8,0,.9,0],
    ['cos',4.2,4.4,0,1,0],
  ],
  anume({z,K,latura}){const lat=(a,b)=>latura(K.la(...a),K.la(...b));
    // gard fier forjat pe soclu maro-gri la vila crem b[3776]
    gardFier(z,lat,[4.8,5.8],[24.2,5.8],.65,1.85,'#755c4e','#26282b','#e6decb',2.7);
    gardFier(z,lat,[24.2,5.8],[24.2,24.2],.65,1.85,'#755c4e','#26282b','#e6decb',2.7);
    // gard cărămiziu din șipci verticale cu stâlpi albi peste drum (exact poza_7421)
    gardVert(z,lat,[-21.0,-7.0],[19.5,-7.0],.55,1.80,'#ece9e2','#7f3828','#ece9e2',.14,2.4);
    gardVert(z,lat,[-21.0,-7.0],[-21.0,-31.0],.55,1.80,'#ece9e2','#7f3828','#ece9e2',.14,2.4);
  },
  fire:[
    [[-16.2,-6.5,7.7],[18.0,-6.5,7.7],.45],
  ],
};

export const rosioriNord=[
  s1_trandafirilor_vest,
  s2_serelor_vest,
  s3_trandafirilor_centru,
  s4_crizantemelor,
  s5_lalelelor_sud,
];
