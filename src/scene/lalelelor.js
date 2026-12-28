// Aleea Lalelelor & Strada Viitorului NV, după fotografii:
// colțul cu zidul alb nr. 67, intersecția în cruce de pe Aleea Lalelelor,
// vilele moderne cu gard gri ondulat și gard cărămiziu și colțul cu gard de șipci orizontale pe soclu alb.
import {S} from '../materiale.js';
import {zidGol,geam} from '../scena.js';
import {alea,inel,dr,V3} from './ghica.js';
import {V,T,m,lat,ape,coama,casa,sir} from './negru_voda.js';
import {cutat,cont} from './mircea.js';
import {lo} from './vedea.js';

const B=S.BETON,TB=S.TABLA,TG=S.TIGLA2;

// placă număr casă / cutie electrică pe gard (Canvas texture local, fără hex TDZ)
const placa=(text,bg='#1b1e22',fg='#f2f0ea')=>{
  const c=document.createElement('canvas');c.width=96;c.height=96;
  const x=c.getContext('2d');
  x.fillStyle=bg;x.fillRect(0,0,96,96);
  x.strokeStyle=fg;x.lineWidth=4;x.strokeRect(6,6,84,84);
  x.fillStyle=fg;x.font='bold 46px sans-serif';x.textAlign='center';x.textBaseline='middle';
  x.fillText(text,48,50);
  return c;
};

// gard cu șipci orizontale de lemn pe soclu de beton/tencuială
const gardOrizontal=(z,K,hSoc,hTot,cSoc,cLemn,cStalp=cSoc,pas=2.4)=>{
  const n=Math.max(1,Math.round(K.w/pas)),l=K.w/n;
  K.cut(z,K.w/2,hSoc/2,0,K.w/2,hSoc/2,.12,T,cSoc);
  K.cut(z,K.w/2,hSoc+.03,0,K.w/2+.04,.035,.15,B,m(cSoc,.92));
  for(let i=0;i<=n;i++){
    const u=Math.min(K.w,i*l);
    K.cut(z,u,hTot/2+.04,0,.11,hTot/2+.04,.14,T,cStalp);
    K.cut(z,u,hTot+.10,0,.14,.03,.17,B,m(cStalp,.85));
  }
  const hPan=hTot-hSoc-.12;
  const nr=Math.max(4,Math.round(hPan/.17));
  for(let i=0;i<n;i++){
    const uc=(i+.5)*l;
    for(let j=0;j<nr;j++){
      const y=hSoc+.12+(j+.5)*(hPan/nr);
      K.cut(z,uc,y,0,l/2-.12,.055,.022,V,m(cLemn,.92+(j%2)*.10));
    }
  }
};

// gard de șipci verticale metalice sau de lemn cu soclu și stâlpi
const gardVertical=(z,K,hSoc,hTot,cSoc,cSipca,cStalp,pasSip=.16,pasSt=2.5)=>{
  const n=Math.max(1,Math.round(K.w/pasSt)),l=K.w/n;
  if(hSoc>0){
    K.cut(z,K.w/2,hSoc/2,0,K.w/2,hSoc/2,.11,T,cSoc);
    K.cut(z,K.w/2,hSoc+.025,0,K.w/2+.02,.03,.14,B,m(cSoc,.9));
  }
  for(let i=0;i<=n;i++){
    const u=Math.min(K.w,i*l);
    K.cut(z,u,(hTot+.06)/2,0,.11,(hTot+.06)/2,.13,T,cStalp);
  }
  for(const yr of[hSoc+.22,hTot-.22]){
    K.cut(z,K.w/2,yr,0,K.w/2,.025,.025,V,m(cSipca,.82));
  }
  const y0=hSoc+.06,hh=(hTot-y0)/2;
  for(let u=pasSip/2;u<K.w;u+=pasSip){
    K.cut(z,u,y0+hh,0,pasSip*.32,hh,.015,V,cSipca);
  }
};

// gard din panouri prefabricate de beton (tip dale)
const gardBeton=(z,K,H,c,r,pas=2.4)=>{
  const n=Math.max(1,Math.round(K.w/pas)),l=K.w/n,rd=4,h=H/rd;
  for(let i=0;i<n;i++){
    const uc=(i+.5)*l;
    for(let j=0;j<rd;j++){
      const k=.88+r()*.20;
      K.cut(z,uc,(j+.5)*h,0,l/2-.06,h/2-.018,.045,B,m(c,k));
      K.cut(z,uc,(j+1)*h-.015,0,l/2-.06,.02,.055,B,m(c,.62));
    }
  }
  for(let i=0;i<=n;i++){
    const u=Math.min(K.w,i*l);
    K.cut(z,u,(H+.08)/2,0,.09,(H+.08)/2,.09,B,m(c,1.03));
  }
};

// semn STOP octogonal pe stâlp
const semnStop=(z,p,y,ang)=>{
  const r=.38,dx=Math.sin(ang)*r,dz=-Math.cos(ang)*r,nx=Math.cos(ang)*.02,nz=Math.sin(ang)*.02;
  const pts=[];
  for(let i=0;i<8;i++){
    const a=Math.PI/8+i*Math.PI/4;
    const c=Math.cos(a),s=Math.sin(a);
    pts.push([p[0]+Math.sin(ang)*c*r,y+s*r,p[1]-Math.cos(ang)*c*r]);
  }
  const cF=V3([p[0]+nx,p[1]+nz],y),cB=V3([p[0]-nx,p[1]-nz],y);
  for(let i=0;i<8;i++){
    const j=(i+1)%8;
    const A=V3([pts[i][0]+nx,pts[i][2]+nz],pts[i][1]);
    const B_=V3([pts[j][0]+nx,pts[j][2]+nz],pts[j][1]);
    z.tri(cF,A,B_,V,[.78,.10,.10],[0,0],[.5,0],[.5,.5]);
    const A2=V3([pts[i][0]-nx,pts[i][2]-nz],pts[i][1]);
    const B2=V3([pts[j][0]-nx,pts[j][2]-nz],pts[j][1]);
    z.tri(cB,B2,A2,V,[.80,.80,.78],[0,0],[.5,0],[.5,.5]);
  }
};

// ================================================ 1. ll_colt67 (poza_1265.jpg)
// Drumul e[1394] trece prin u=0 (halfw=3.5m). Tot ce construim stă strict la |u| >= 6.0.
const AZ1=41.9;
const Q1=lo(-162.1,-1158.1,AZ1);
const colt67={
  id:'ll_colt67',o:[-162.1,-1158.1],az:AZ1,inloc:[4388,4829,4383],
  goleste:[dr(6.0,28.0,-16.0,10.5),dr(-24.0,-6.0,11.5,19.0)],
  garduri:[],
  sol:[
    {m:'pavele',h:.12,c:'#c6c0b4',p:dr(6.0,10.2,-15.5,2.5)},
    {m:'pavele',h:.12,c:'#beb8ac',p:dr(-10.2,-6.0,-6.0,16.5)}
  ],
  pomi:[
    [4,14.5,-4.0,68],[4,7.5,7.2,58],[3,-7.8,10.5,56],[3,-7.5,-3.2,48]
  ],
  obiecte:[
    // bancă lemn lângă zidul alb 67
    ['banca',7.4,-8.2,90,1,.02],
    // mașini parcate pe platformă / acostament (strict în afara axei drumului |u|>=4.6)
    ['lux',6.2,-2.2,180,1,.01],
    ['clio',5.2,6.4,0,1,.01],
    ['furgon',-5.2,10.5,180,1,.01],
    ['hatch',-5.0,-3.5,0,1,.01],
    ['stalp_l',-6.2,13.0,0,1,.01]
  ],
  anume({z,det}){
    const ALB=[.92,.91,.89],ROZ=[.84,.72,.76],GRI=[.42,.45,.48],GRIG=[.24,.25,.27];
    const MARO=[.24,.15,.11],BEJ=[.86,.82,.74],ROS=[.56,.26,.22];
    // Zidul alb colțar iconic cu nr. 67 (dreapta, u=8.2, v=-14.5..-5.5)
    const zAlb=lat(Q1,[8.1,8.4,-14.5,-5.5]);
    zAlb[1].cut(z,zAlb[1].w/2,1.02,0,zAlb[1].w/2,1.02,.13,T,ALB);
    zAlb[1].cut(z,zAlb[1].w/2,2.08,0,zAlb[1].w/2+.02,.05,.16,B,m(ALB,.9));
    // stâlpi albi și placă 67
    zAlb[1].cut(z,.14,1.15,0,.15,1.15,.17,T,ALB);
    zAlb[1].cut(z,zAlb[1].w-.14,1.15,0,.15,1.15,.17,T,ALB);
    zAlb[1].cut(det,.58,1.55,.15,.22,.22,.02,V,[.14,.15,.17]);
    // Poartă metalică cu șipci verticale gri-închis + zid roz pal (v=-5.5..2.8)
    const zPoarta=lat(Q1,[8.1,8.35,-5.5,-0.5]);
    gardVertical(z,zPoarta[1],.0,2.05,GRIG,GRIG,m(ALB,.98),.13,2.5);
    const zRoz=lat(Q1,[8.1,8.4,-0.5,2.8]);
    zRoz[1].cut(z,zRoz[1].w/2,.98,0,zRoz[1].w/2,.98,.12,T,ROZ);
    zRoz[1].cut(z,zRoz[1].w/2,2.00,0,zRoz[1].w/2+.02,.04,.15,B,m(ROZ,.85));

    // Casa principală b[4388] din spatele zidului 67 (P+1 acoperiș maro închis)
    const B1=[8.9,27.5,-15.8,-9.5];
    casa(z,det,Q1,B1,6.0,BEJ,[
      sir(6.3,2.8,1.2,[[1.0,2.2],[3.8,5.0]],-.14),
      sir(18.6,3.4,1.3,[[1.0,2.2],[3.8,5.0]],-.14),
      sir(6.3,2.8,1.2,[[1.0,2.2],[3.8,5.0]],-.14),
      sir(18.6,3.4,1.3,[[1.0,2.2],[3.8,5.0]],-.14)
    ]);
    ape(z,Q1,B1,6.0,2.6,MARO,.55,0);

    // Casa parter b[4829] (acoperiș țiglă maro-roșcat)
    const B2=[9.3,34.5,-2.5,9.8];
    casa(z,det,Q1,B2,3.4,m(BEJ,.94),[
      sir(12.3,3.5,1.2,[[1.0,2.2]],-.14),
      sir(25.2,4.2,1.3,[[1.0,2.2]],-.14),
      [],
      sir(25.2,4.2,1.3,[[1.0,2.2]],-.14)
    ]);
    ape(z,Q1,B2,3.4,2.4,m(MARO,1.15),.5,0);

    // Gard stânga: tablă cutată gri (v=6..15.5) + gard roșu (v=-3..6)
    const gGri=lat(Q1,[-8.4,-8.2,6.0,15.5]);
    cutat(z,gGri[3],1.95,GRI,[],.35);
    gGri[3].cut(z,gGri[3].w/2,1.98,0,gGri[3].w/2,.03,.06,V,m(GRI,.75));
    const gRos=lat(Q1,[-8.4,-8.2,-3.0,6.0]);
    gardVertical(z,gRos[3],.35,1.85,m(ROS,.65),ROS,m(ROS,.7),.18,2.6);

    // Casa b[4383] stânga (parter alb-crem, acoperiș țiglă maro)
    const B3=[-22.9,-13.4,13.3,17.8];
    casa(z,det,Q1,B3,3.2,ALB,[
      sir(4.5,2.4,1.1,[[1.0,2.1]],-.12),
      sir(9.5,3.2,1.2,[[1.0,2.1]],-.12),
      [],
      sir(9.5,3.2,1.2,[[1.0,2.1]],-.12)
    ]);
    ape(z,Q1,B3,3.2,1.8,m(MARO,1.2),.45,0);
  }
};

// ================================================ 2. ll_lalele_nord (poza_1346.jpg + poza_4422.jpg)
// Intersecție în cruce exactă la (0,0): u=0 (e[1394]/e[1397]), v=0 (e[1395]/e[1398]), toate halfw=3.5m.
// Tot ce construim stă strict la |u|>=6.5, |v|>=6.5.
const AZ2=41.9;
const Q2=lo(-232.7,-1219.7,AZ2);
const laleleNord={
  id:'ll_lalele_nord',o:[-232.7,-1219.7],az:AZ2,inloc:[4406,4403,4418,4404],
  goleste:[
    dr(-14.5,-6.8,11.2,22.5),
    dr(8.0,25.5,8.0,16.0),
    dr(-23.5,-11.0,-22.8,-9.8),
    dr(10.2,37.0,-21.0,-11.2)
  ],
  garduri:[],
  sol:[
    {m:'pavele',h:.12,c:'#c8c0b4',p:dr(6.2,15.0,6.2,9.2)},
    {m:'pavele',h:.12,c:'#bfb8ac',p:dr(-14.0,-6.2,6.2,11.8)}
  ],
  pomi:[
    [4,-9.2,8.6,66],[4,-11.8,10.2,52],[4,10.5,7.8,64],
    [3,-10.2,-9.2,58],[3,11.2,-8.8,54]
  ],
  obiecte:[
    ['banca',10.6,7.1,0,1,.02],
    ['suv',13.5,-6.2,90,1,.01],
    ['clio',18.2,-6.0,90,1,.01],
    ['stalp_b',-7.4,-7.4,0,1,.01],
    ['cos',7.2,7.2,0,1,.02]
  ],
  anume({z,det}){
    const r=alea(1346);
    const ALB=[.91,.90,.87],CREM=[.86,.80,.68],ROZ=[.82,.72,.68];
    const ROSU=[.62,.24,.18],MARO=[.34,.22,.14],TIGL=[.48,.28,.19],BET=[.68,.67,.64];
    const FIER=[.10,.11,.12];

    // Colț NV: b[4406] (casă albă cu acoperiș țiglă + gard lemn maro)
    const NV=[-13.7,-7.1,11.8,22.0];
    casa(z,det,Q2,NV,3.3,ALB,[
      sir(10.2,3.0,1.2,[[1.0,2.1]],-.14),
      sir(6.6,2.8,1.1,[[1.0,2.1]],-.14),
      sir(10.2,3.0,1.2,[[1.0,2.1]],-.14),
      []
    ]);
    ape(z,Q2,NV,3.3,2.2,TIGL,.48,1);
    const gNV=lat(Q2,[-14.5,-6.8,7.2,11.6]);
    gardVertical(z,gNV[0],.30,1.72,m(CREM,.85),MARO,m(MARO,.75),.15,2.5);
    gardVertical(z,gNV[3],.30,1.72,m(CREM,.85),MARO,m(MARO,.75),.15,2.5);

    // Colț NE: b[4403] (casă crem cu acoperiș țiglă roșcată + zid crem cu romburi și gard roșu)
    const NE=[8.5,25.1,8.6,15.5];
    casa(z,det,Q2,NE,3.4,CREM,[
      sir(6.9,2.8,1.1,[[1.0,2.2]],-.14),
      sir(16.6,3.4,1.2,[[1.0,2.2]],-.14),
      sir(6.9,2.8,1.1,[[1.0,2.2]],-.14),
      sir(16.6,3.4,1.2,[[1.0,2.2]],-.14)
    ]);
    ape(z,Q2,NE,3.4,2.3,m(TIGL,1.08),.5,0);
    // zid crem cu ornamente romb pe colț NE + poartă fier forjat
    const gNE=lat(Q2,[7.6,16.5,7.4,8.6]);
    gNE[0].cut(z,gNE[0].w/2,.98,0,gNE[0].w/2,.98,.13,T,CREM);
    gNE[0].cut(z,gNE[0].w/2,1.98,0,gNE[0].w/2+.02,.04,.16,B,m(CREM,.88));
    for(const u of[2.0,4.5,7.0]){
      gNE[0].cut(det,u,1.05,.14,.28,.28,.025,T,m(ROSU,.95));
    }
    const gNEr=lat(Q2,[16.5,25.2,7.4,7.65]);
    gardVertical(z,gNEr[0],.35,1.80,m(ROSU,.75),ROSU,m(CREM,.9),.18,2.6);
    const gNEp=lat(Q2,[7.4,7.65,7.4,12.5]);
    gardVertical(z,gNEp[1],.25,1.95,m(CREM,.85),FIER,m(CREM,.92),.14,2.4);

    // Colț SV: b[4418] (gard panouri prefabricate beton + semn STOP pe stâlp)
    const SV=[-23.1,-11.5,-22.3,-10.4];
    casa(z,det,Q2,SV,3.3,m(CREM,.92),[
      sir(11.9,3.2,1.2,[[1.0,2.1]],-.14),
      sir(11.6,3.2,1.2,[[1.0,2.1]],-.14),
      [],
      sir(11.6,3.2,1.2,[[1.0,2.1]],-.14)
    ]);
    ape(z,Q2,SV,3.3,2.2,m(MARO,1.15),.45,0);
    const gSV=lat(Q2,[-22.5,-7.6,-16.0,-7.6]);
    gardBeton(z,gSV[2],1.85,BET,r,2.4);
    gardBeton(z,gSV[3],1.85,BET,r,2.4);
    semnStop(z,Q2(-7.2,-7.4),2.45,Q2.ang);

    // Colț SE: b[4404] (casă roz-bej cu acoperiș maro + zid jos alb)
    const SE=[10.8,36.5,-20.6,-11.9];
    casa(z,det,Q2,SE,3.2,ROZ,[
      sir(8.7,3.0,1.2,[[1.0,2.1]],-.14),
      sir(25.7,4.2,1.3,[[1.0,2.1]],-.14),
      sir(8.7,3.0,1.2,[[1.0,2.1]],-.14),
      sir(25.7,4.2,1.3,[[1.0,2.1]],-.14)
    ]);
    ape(z,Q2,SE,3.2,2.4,m(MARO,1.1),.5,0);
    const gSE=lat(Q2,[7.8,24.0,-11.8,-7.6]);
    gSE[2].cut(z,gSE[2].w/2,.82,0,gSE[2].w/2,.82,.13,T,ALB);
    gSE[2].cut(z,gSE[2].w/2,1.67,0,gSE[2].w/2+.02,.04,.16,B,m(ALB,.88));
    gSE[1].cut(z,gSE[1].w/2,.82,0,gSE[1].w/2,.82,.13,T,ALB);
  }
};

// ================================================ 3. ll_viit_2852 (poza_2852.jpg)
// Drumul e[1246] trece prin v≈1.0 (halfw=3.0m). Tot ce construim stă strict la v<=-4.8 sau v>=6.5.
const AZ3=40.7;
const Q3=lo(-850.4,-1230.3,AZ3);
const viit2852={
  id:'ll_viit_2852',o:[-850.4,-1230.3],az:AZ3,inloc:[3984,3983,3980,3981,3917],
  goleste:[
    dr(-4.5,5.0,-24.6,-5.2),
    dr(-17.2,-4.6,-31.2,-13.4),
    dr(-3.5,17.6,9.2,28.0)
  ],
  garduri:[],
  sol:[
    {m:'pavele',h:.12,c:'#beb9b0',p:dr(-18.0,10.0,-8.5,-4.8)},
    {m:'pavele',h:.12,c:'#c2bbb0',p:dr(-8.0,18.0,6.5,10.2)}
  ],
  pomi:[
    [4,-10.0,11.0,68],[4,5.5,10.8,56],[3,-12.0,-10.2,48]
  ],
  obiecte:[
    // mașini parcate lângă bordură (strict în afara benzii carosabile)
    ['sedan',-7.8,-4.2,90,1,.01],
    ['sedan',4.5,-4.2,90,1,.01],
    ['suv',10.5,-4.4,90,1,.01],
    ['hatch',-5.2,6.0,90,1,.01],
    ['sedan',6.5,6.2,270,1,.01],
    ['stalp_l',-14.5,7.2,0,1,.01]
  ],
  anume({z,det}){
    const ALB=[.92,.91,.89],CREM=[.89,.86,.78],GRI=[.66,.68,.71],GRID=[.36,.38,.40];
    const TERAC=[.62,.31,.21],PIATRA=[.68,.58,.44],ALBSTR=[.18,.34,.58],ROZ=[.68,.38,.32];
    const FIER=[.10,.11,.12];

    // Stânga (v<=-5.0): gard gri ondulat de tablă pe colț
    const gGri=lat(Q3,[-18.0,8.5,-5.8,-5.5]);
    cutat(z,gGri[2],1.92,GRI,[],.32);
    gGri[2].cut(z,gGri[2].w/2,1.95,0,gGri[2].w/2,.03,.05,V,m(GRI,.75));

    // Anexă gri tencuită b[3984]
    const AN=[-2.6,1.3,-9.5,-5.6];
    casa(z,det,Q3,AN,3.2,m(GRID,1.35),[[],sir(3.9,2.2,.9,[[1.1,2.0]],-.12),[],[]]);
    ape(z,Q3,AN,3.2,1.3,GRID,.35,0);

    // Vila albă P+1 cu acoperiș teracotă b[3983]
    const V1=[-3.7,4.4,-24.1,-12.2];
    casa(z,det,Q3,V1,6.0,ALB,[
      sir(11.9,3.2,1.3,[[1.0,2.2],[3.8,5.0]],-.14),
      sir(8.1,2.8,1.3,[[1.0,2.2],[3.8,5.0]],-.14),
      sir(11.9,3.2,1.3,[[1.0,2.2],[3.8,5.0]],-.14),
      sir(8.1,2.8,1.3,[[1.0,2.2],[3.8,5.0]],-.14)
    ]);
    coama(z,Q3,V1,6.0,2.8,'v',TERAC,ALB,.55,TG);
    // balcon metalic negru la etaj
    const bl=lat(Q3,V1)[1];
    bl.cut(z,bl.w/2,3.12,.55,2.2,.08,.55,B,ALB);
    for(let u=bl.w/2-2.0;u<=bl.w/2+2.0;u+=.24)bl.cut(z,u,3.62,1.02,.018,.46,.018,V,FIER);
    bl.cut(z,bl.w/2,4.08,1.02,2.1,.025,.03,V,FIER);

    // Vila modernă gri cu acoperiș plat b[3917]
    const V2=[-16.7,-5.1,-30.8,-13.9];
    casa(z,det,Q3,V2,6.2,m(GRI,.92),[
      sir(16.9,3.6,1.5,[[1.0,2.2],[3.8,5.0]],-.16),
      sir(11.6,3.2,1.4,[[1.0,2.2],[3.8,5.0]],-.16),
      sir(16.9,3.6,1.5,[[1.0,2.2],[3.8,5.0]],-.16),
      sir(11.6,3.2,1.4,[[1.0,2.2],[3.8,5.0]],-.16)
    ]);
    const pV2=Q3((V2[0]+V2[1])/2,(V2[2]+V2[3])/2);
    z.cutie(pV2[0],6.35,pV2[1],Q3.ang,6.1,.28,8.7,B,GRID);

    // Dreapta (v>=7.0): gard cărămiziu-teracotă + stâlpi piatră
    const gRoz=lat(Q3,[-6.0,18.0,7.2,7.5]);
    gardVertical(z,gRoz[0],.38,1.88,PIATRA,ROZ,PIATRA,.16,2.8);

    // Casă crem P+1 cu bordură albastră la acoperiș b[3980]
    const V3=[-3.0,5.8,12.6,27.4];
    casa(z,det,Q3,V3,5.8,CREM,[
      sir(14.8,3.6,1.3,[[1.0,2.2],[3.8,5.0]],-.14),
      sir(8.8,3.0,1.2,[[1.0,2.2],[3.8,5.0]],-.14),
      sir(14.8,3.6,1.3,[[1.0,2.2],[3.8,5.0]],-.14),
      sir(8.8,3.0,1.2,[[1.0,2.2],[3.8,5.0]],-.14)
    ]);
    coama(z,Q3,V3,5.8,2.6,'v',m(GRI,.85),CREM,.52,TB,undefined,ALBSTR);

    // Anexă albă cu acoperiș albastru b[3981]
    const AN2=[7.3,17.2,9.8,23.7];
    casa(z,det,Q3,AN2,3.1,ALB,[
      sir(13.9,3.5,1.2,[[1.0,2.1]],-.12),
      sir(9.9,3.2,1.2,[[1.0,2.1]],-.12),
      [],[]
    ]);
    ape(z,Q3,AN2,3.1,1.6,ALBSTR,.4,0,TB);
  }
};

// ================================================ 4. ll_viit_5347 (poza_5347.jpg)
// Intersecție în T exactă la (0,0): e[1069]/e[1124] pe v=0, e[1071] pe u=0, v>0 (toate halfw=3.0m).
// Tot ce construim stă strict la |v|>=6.2 (și pentru v>0, |u|>=6.2).
const AZ4=40.7;
const Q4=lo(-963.7,-1224.2,AZ4);
const viit5347={
  id:'ll_viit_5347',o:[-963.7,-1224.2],az:AZ4,inloc:[3919,3920,3932],
  goleste:[
    dr(8.6,19.2,11.0,32.5),
    dr(8.2,17.5,-29.6,-17.5),
    dr(18.0,29.8,-31.2,-16.5)
  ],
  garduri:[],
  sol:[
    {m:'pavele',h:.12,c:'#c6c0b6',p:dr(5.8,32.0,5.8,9.2)},
    {m:'pavele',h:.12,c:'#beb8ae',p:dr(5.8,32.0,-9.2,-5.8)}
  ],
  pomi:[
    [4,11.0,10.0,46],[4,22.0,12.2,52],[3,11.5,-14.5,60],[3,26.0,-16.5,58]
  ],
  obiecte:[
    ['stalp_l',7.0,7.0,0,1,.01],
    ['sedan',24.5,6.2,90,1,.01],
    ['tufis',14.5,9.5,30,.75,.02],
    ['tufis',17.2,10.0,110,.7,.02]
  ],
  anume({z,det}){
    const ALB=[.94,.93,.90],LEM=[.36,.22,.14],LEM2=[.24,.15,.10];
    const GALB=[.88,.76,.44],ROSU=[.62,.24,.18],MARO=[.28,.18,.12],PIATRA=[.56,.50,.42];

    // Colț NE iconic: soclu alb continuu cu gard de șipci orizontale maro
    const gNE=lat(Q4,[7.2,30.0,7.2,26.0]);
    gardOrizontal(z,gNE[0],.55,1.88,ALB,LEM,m(LEM,.8),2.5);
    gardOrizontal(z,gNE[1],.55,1.88,ALB,LEM,m(LEM,.8),2.5);

    // Casă albă P+1 b[3919] în spatele gardului orizontal
    const C1=[9.1,18.6,11.6,31.9];
    casa(z,det,Q4,C1,5.6,ALB,[
      sir(20.3,3.8,1.3,[[1.0,2.2],[3.7,4.9]],-.14),
      sir(9.5,3.2,1.2,[[1.0,2.2],[3.7,4.9]],-.14),
      sir(20.3,3.8,1.3,[[1.0,2.2],[3.7,4.9]],-.14),
      sir(9.5,3.2,1.2,[[1.0,2.2],[3.7,4.9]],-.14)
    ]);
    coama(z,Q4,C1,5.6,2.6,'v',MARO,ALB,.52,TG);

    // Sud: gard șipci verticale maro-închis pe soclu de piatră + casă crem b[3920]
    const gS=lat(Q4,[7.2,18.5,-16.5,-7.6]);
    gardVertical(z,gS[2],.48,1.92,PIATRA,LEM2,PIATRA,.14,2.6);
    const C2=[8.8,16.9,-29.1,-18.1];
    casa(z,det,Q4,C2,5.6,m(ALB,.96),[
      sir(11.0,3.2,1.2,[[1.0,2.2],[3.7,4.9]],-.14),
      sir(8.1,2.8,1.2,[[1.0,2.2],[3.7,4.9]],-.14),
      sir(11.0,3.2,1.2,[[1.0,2.2],[3.7,4.9]],-.14),
      sir(8.1,2.8,1.2,[[1.0,2.2],[3.7,4.9]],-.14)
    ]);
    coama(z,Q4,C2,5.6,2.5,'v',m(MARO,1.15),m(ALB,.96),.5,TG);

    // Casă galbenă P+1 cu acoperiș roșu b[3932] (în spatele terenului viran)
    const C3=[18.4,29.1,-30.6,-17.1];
    casa(z,det,Q4,C3,5.8,GALB,[
      sir(13.5,3.4,1.3,[[1.0,2.2],[3.7,4.9]],-.14),
      sir(10.7,3.2,1.3,[[1.0,2.2],[3.7,4.9]],-.14),
      sir(13.5,3.4,1.3,[[1.0,2.2],[3.7,4.9]],-.14),
      sir(10.7,3.2,1.3,[[1.0,2.2],[3.7,4.9]],-.14)
    ]);
    coama(z,Q4,C3,5.8,2.6,'v',ROSU,GALB,.52,TG);
  }
};

export const lalelelor=[colt67,laleleNord,viit2852,viit5347];
