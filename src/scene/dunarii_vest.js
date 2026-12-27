// Strada Dunării NV, după fotografii: colțul cu bistroul și pergola cu jardiniere de tuia,
// șirul de garaje de tablă ruginie și crem, blocul P+3 alb-maro cu parcare diagonală și vila neoclasică albă.
import {S} from '../materiale.js';
import {corp,latura} from '../fatade.js';
import {zidGol,geam} from '../scena.js';
import {alea,inel,dr,V3} from './ghica.js';
import {V,T,m,lat,ape,coama,casa,sir} from './negru_voda.js';
import {cutat,cont} from './mircea.js';
import {lo} from './vedea.js';

const AZD=41.68;

// ================================================ 1. dn_bistro (poza_1437.jpg, lângă b[6710])
// b[6710]: u=[-14.9,15.4], v=[-10.1,9.7] | e[1418] Dunării w=11 la u≈25.6 (bordura u=20.1)
// e[1337] Tudor Vladimirescu w=4 la v≈25.0 (bordura v=23.0)
const BI=lo(-241.3,-104.3,AZD);
const bistro={
  id:'dn_bistro',o:[-241.3,-104.3],az:AZD,
  goleste:[dr(6.2,19.7,9.9,22.2)],
  garduri:[],
  sol:[
    {m:'pavele',h:.13,c:'#b2aba0',p:dr(6.4,19.6,10.0,22.0)},
    {m:'asfalt_vechi',h:.12,c:'#a49f96',p:dr(15.5,19.6,9.8,10.2)}
  ],
  pomi:[[4,7.4,11.6,72],[4,13.6,20.8,56]],
  obiecte:[
    ['banca',8.4,16.8,0,1,.02],
    ['banca',10.2,16.8,180,1,.02],
    ['banca',8.4,14.6,0,1,.02],
    ['banca',10.2,14.6,180,1,.02],
    ['tufis',18.8,19.2,20,.65,.02],
    ['tufis',17.6,20.4,80,.6,.02],
    ['cos',18.8,12.2,0,1,.02]
  ],
  anume({z,det}){
    const NE=[.075,.060,.055],BR=[.17,.11,.08],CR=[.74,.70,.62],TR=[.56,.34,.22];
    const KBOX=[11.4,18.8,10.8,15.6],H=2.95;
    // chioșcul de bistro maro-închis/negru
    const [F,L,S2,D]=lat(BI,KBOX);
    for(const K of[F,L,S2,D]){
      cutat(z,K,H,NE,[],.32);
      K.cut(z,K.w/2,.18,.04,K.w/2,.18,.06,T,BR);
      K.cut(z,K.w/2,H-.08,.16,K.w/2+.22,.20,.20,V,m(NE,.75),{jos:1});
      K.cut(det,K.w/2,H-.28,.34,K.w/2+.22,.025,.025,V,CR);
    }
    // ferestre de servire și tăblițe meniu pe latura spre stradă (L) și spre colț (S2)
    for(const K of[L,S2]){
      const nw=K.w>6?2:1;
      for(let i=0;i<nw;i++){
        const u=nw>1?2.2+i*2.8:K.w/2;
        K.pan(z,u-1.0,u+1.0,.05,1.05,2.25,V,[.09,.10,.12],[.22,.25,.28]);
        K.cut(z,u,1.03,.18,1.12,.04,.22,V,BR);
        K.cut(det,u,2.30,.07,1.08,.05,.04,V,CR);
      }
    }
    // copertină/acoperiș plat
    const pc=BI((KBOX[0]+KBOX[1])/2,(KBOX[2]+KBOX[3])/2);
    z.cutie(pc[0],H+.08,pc[1],BI.ang,3.95,.10,2.65,S.TABLA,m(NE,.9));
    // pergole terasă (lemn închis) lângă chioșc
    const PU=[7.2,11.2,13.0,18.4];
    for(const u of[PU[0]+.15,PU[1]-.15])for(const v of[PU[2]+.15,PU[3]-.15]){
      const p=BI(u,v);
      z.cutie(p[0],1.40,p[1],BI.ang,.07,1.40,.07,V,BR);
    }
    for(let v=PU[2]+.2;v<=PU[3]-.1;v+=.52){
      const p=BI((PU[0]+PU[1])/2,v);
      z.cutie(p[0],2.78,p[1],BI.ang,(PU[1]-PU[0])/2+.2,.06,.05,V,m(BR,.9));
    }
    for(const u of[PU[0]+.15,PU[1]-.15]){
      const p=BI(u,(PU[2]+PU[3])/2);
      z.cutie(p[0],2.66,p[1],BI.ang,.06,.08,(PU[3]-PU[2])/2+.2,V,m(BR,.8));
    }
    // mese simple de lemn sub pergolă
    for(const [u,v] of[[9.3,14.6],[9.3,16.8]]){
      const p=BI(u,v);
      z.cutie(p[0],.74,p[1],BI.ang,.55,.04,.38,V,TR);
      z.cutie(p[0],.37,p[1],BI.ang,.06,.37,.06,V,NE);
    }
    // jardiniere de teracotă cu tuia conice pe marginea dinspre stradă (strict în interiorul u<=19.4, v<=21.2)
    const tuia=[[19.0,11.2],[19.0,13.4],[19.0,15.6],[19.0,17.6],[17.8,18.6],[15.8,18.6],[13.8,18.6],[11.8,18.6]];
    for(const [u,v] of tuia){
      const p=BI(u,v);
      z.strung(p[0],p[1],[[.22,0],[.28,.46],[.25,.52],[0,.52]],8,T,TR);
      det.strung(p[0],p[1],[[.26,.50],[.32,.85],[.22,1.25],[.12,1.58],[0,1.82]],8,V,[.18,.26,.11]);
    }
  }
};

// ================================================ 2. dn_garaje (poza_5398.jpg, lângă b[3155]/3160/3159)
// b[3155]: u=[-3.2,3.2], v=[-6.8,6.8] | b[3160]: u=[-2.6,2.9], v=[7.2,15.4]
// e[1082] alee w=7 la u≈6.9 (bordura vest u=3.4, bordura est u=10.4) | b[3159] la u=[12.7,29.6]
const GR=lo(-983.2,-749.4,AZD);
const garajRow=(z,det,X)=>{
  const H=2.45,r=alea(3155);
  const cul=[[0.36,0.16,0.09],[0.74,0.70,0.62],[0.56,0.20,0.11],[0.20,0.16,0.14],[0.68,0.64,0.56],[0.48,0.18,0.10]];
  const L=lat(GR,X);
  // peretele dinspre alee (L[1], u=X[1]) împărțit în boxe de ~3.1m
  const F=L[1],n=Math.max(2,Math.round(F.w/3.1)),bw=F.w/n;
  for(let i=0;i<n;i++){
    const a=i*bw,b=(i+1)*bw,c=cul[i%cul.length];
    F.pan(z,a+.04,b-.04,0,0,H,S.TABLA,m(c,.85),m(c,1.08));
    // nervuri verticale pe ușile duble
    for(let u=a+.18;u<b-.12;u+=.24)F.cut(det,u,H/2,.025,.02,H/2-.06,.018,S.TABLA,m(c,.72));
    // dungă de umezeală/rugină jos
    F.cut(det,(a+b)/2,.18,.032,bw/2-.06,.18,.008,V,m(c,.45));
    // rost central și mâner/lacăt
    F.cut(det,(a+b)/2,H/2,.038,.018,H/2-.04,.014,V,[.09,.08,.08]);
    F.cut(det,(a+b)/2+.10,1.05,.048,.05,.06,.025,V,[.08,.08,.09]);
    // montant între boxe
    F.cut(z,a,H/2,.03,.05,H/2,.05,V,[.18,.12,.09]);
  }
  F.cut(z,F.w,H/2,.03,.05,H/2,.05,V,[.18,.12,.09]);
  for(const K of[L[0],L[2],L[3]])cutat(z,K,H,[.26,.17,.12],[],.42);
  // acoperiș înclinat ușor spre vest cu tablă ruginită
  const q=(u,v,y)=>V3(GR(u,v),y);
  z.quad(q(X[0]-.25,X[2]-.15,H-.15),q(X[1]+.20,X[2]-.15,H+.12),q(X[1]+.20,X[3]+.15,H+.12),q(X[0]-.25,X[3]+.15,H-.15),S.TABLA,[.38,.22,.14]);
  F.cut(z,F.w/2,H+.10,.16,F.w/2+.16,.05,.06,V,[.28,.14,.09]);
  for(let i=0;i<14;i++)F.cut(det,r()*F.w,.15+r()*(H-.3),.035,.15+r()*.35,.06+r()*.12,.005,S.TABLA,m([.34,.14,.08],.7+r()*.5));
};
corp[3155]=(z,det)=>garajRow(z,det,[-3.1,3.1,-6.8,6.8]);
corp[3160]=(z,det)=>garajRow(z,det,[-2.6,3.0,7.2,15.4]);
const garaje={
  id:'dn_garaje',o:[-983.2,-749.4],az:AZD,
  goleste:[dr(-3.4,3.3,-24.0,15.6)],
  garduri:[],
  harta(D){
    D.b[3155][5]=cont(GR,[-3.1,3.1,-6.8,6.8]);D.b[3155][2]=1;
    D.b[3160][5]=cont(GR,[-2.6,3.0,7.2,15.4]);D.b[3160][2]=1;
  },
  sol:[
    {m:'pietris',h:.12,c:'#c2bcb0',p:dr(-3.5,3.35,-24.0,15.8)},
    {m:'iarba',h:.12,p:dr(10.6,12.6,-16.0,14.0)}
  ],
  pomi:[[5,-6.2,-12.0,96],[4,-6.4,2.0,88],[12,-5.8,14.5,92],[5,11.8,-4.0,104]],
  obiecte:[
    ['tufis',11.6,4.0,20,.65,.02],
    ['tufis',11.8,-10.0,60,.6,.02]
  ],
  anume({z,det}){
    // continuare a șirului de garaje spre sud (-22.0 .. -7.0), strict u<=3.1
    garajRow(z,det,[-3.1,3.1,-22.0,-7.0]);
  }
};

// ================================================ 3. dn_rosiori (poza_1594.jpg, b[3747] și b[3726])
// b[3747]: u=[-6.9,6.9], v=[-25.8,25.8] | b[3726]: u=[6.8,17.0], v=[14.4,25.6]
// e[111] w=4 la u≈23.3 (bordura vest u=21.3) | e[110] w=4 la v≈38.0 (bordura sud v=36.0)
const RO=lo(-1461.8,-1283.5,AZD);
const B47=[-6.8,6.8,-25.6,25.6],B26=[6.8,17.0,14.4,25.6];
corp[3747]=(z,det)=>{
  const H=12.2,AL=[.84,.82,.77],BR=[.46,.24,.15],MA={c:'#ebeae4',canat:2};
  const gs=w=>sir(w,3.8,1.5,[[1.0,2.5],[4.1,5.6],[7.2,8.7]],MA);
  const L=casa(z,det,RO,B47,H,AL,[gs(13.6),gs(51.2),gs(13.6),gs(51.2)],{soclu:[.5,[.48,.45,.40]],corn:BR});
  // bandă mansardă/atice maro-teracotă + lucarne triunghiulare pe fațadele lungi
  for(const K of[L[1],L[3]]){
    K.cut(z,K.w/2,H-.85,.04,K.w/2,.85,.05,T,BR);
    for(let u=5.5;u<K.w-4;u+=10.0){
      // lucarnă triunghiulară
      const p=(du,y)=>V3(K.p(u+du,.08),y);
      z.tri(p(-1.4,H),p(1.4,H),p(0,H+1.25),T,AL,[0,0],[2.8,0],[1.4,1.25]);
      K.cut(det,u,H+.45,.09,.55,.35,.04,V,[.18,.20,.22]);
      // balcon simplu P+1/P+2
      for(const y of[3.8,6.9]){
        K.cut(z,u,y,.45,1.8,.08,.45,S.BETON,[.78,.76,.72],{jos:1});
        K.cut(z,u,y+.55,.88,1.8,.48,.03,V,m(AL,.92));
      }
    }
  }
  ape(z,RO,B47,H,1.6,[.36,.20,.14],.35,1);
};
corp[3726]=(z,det)=>{
  const H=7.0,AL=[.90,.89,.86],BR=[.32,.18,.12],MA={c:'#3d2a20',canat:2};
  const gs=w=>sir(w,3.4,1.35,[[1.2,2.6],[4.4,5.8]],MA);
  const L=casa(z,det,RO,B26,H,AL,[gs(10.2),gs(11.2),gs(10.2),gs(11.2)],{soclu:[.55,[.40,.27,.22]],corn:m(AL,1.04)});
  // acoperiș în 4 ape din țiglă maro
  ape(z,RO,B26,H,2.4,[.30,.17,.12],.65,1);
  // porticul cu coloane gemene, arc și fronton triunghiular cu fereastră ovală (spre nord/stradă L[2])
  const F=L[2],cx=F.w/2;
  F.cut(z,cx,.30,1.15,2.45,.30,1.15,S.BETON,[.72,.70,.66]);
  // coloane gemene pe fiecare parte (jos și etaj)
  for(const dx of[-2.15,-1.65,1.65,2.15]){
    const p=F.p(cx+dx,1.85);
    z.strung(p[0],p[1],[[.20,.60],[.17,3.45],[.22,3.58]],12,T,AL);
    z.strung(p[0],p[1],[[.19,3.70],[.16,6.85],[.21,6.98]],12,T,AL);
  }
  // placa balconului etaj + balustradă neagră din fier forjat
  F.cut(z,cx,3.62,1.15,2.45,.12,1.15,S.BETON,[.82,.80,.76],{jos:1});
  for(let u=cx-2.3;u<=cx+2.3;u+=.24)F.cut(det,u,4.18,2.22,.015,.44,.015,V,[.09,.09,.10]);
  F.cut(z,cx,4.62,2.22,2.35,.035,.035,V,[.09,.09,.10]);
  // ușă arcuită și bandă decorativă deasupra
  F.pan(z,cx-.95,cx+.95,.05,3.75,6.0,V,[.14,.10,.08],[.24,.18,.14]);
  // acoperiș portic + fronton triunghiular cu ochi oval
  F.cut(z,cx,7.02,1.15,2.55,.12,1.25,T,m(AL,1.06),{jos:1});
  const pf=(dx,y)=>V3(F.p(cx+dx,2.22),y);
  z.tri(pf(-2.5,7.1),pf(2.5,7.1),pf(0,8.75),T,AL,[0,0],[5,0],[2.5,1.65]);
  z.quad(pf(-2.6,7.1),pf(0,8.85),V3(F.p(cx,0),8.85),V3(F.p(cx-2.6,0),7.1),S.TIGLA2,BR);
  z.quad(pf(0,8.85),pf(2.6,7.1),V3(F.p(cx+2.6,0),7.1),V3(F.p(cx,0),8.85),S.TIGLA2,BR);
  F.cut(det,cx,7.80,2.26,.42,.26,.04,V,[.12,.14,.16]);
};
const rosiori={
  id:'dn_rosiori',o:[-1461.8,-1283.5],az:AZD,
  goleste:[dr(-25.0,-8.0,-24.0,24.0),dr(7.0,20.6,12.2,34.0)],
  garduri:[],
  harta(D){
    D.b[3747][5]=cont(RO,B47);
    D.b[3726][5]=cont(RO,B26);
  },
  sol:[
    {m:'asfalt_vechi',h:.12,c:'#9f9a92',p:dr(-24.8,-8.2,-23.5,23.5)},
    {m:'iarba',h:.12,p:dr(7.2,20.2,12.6,33.4)},
    {m:'iarba',h:.12,p:dr(-9.4,-7.0,-23.0,23.0)}
  ],
  pomi:[[4,12.0,30.5,64],[12,18.2,29.0,58]],
  obiecte:[
    ['suv',-16.5,-16.0,115,1,.02,'#6f7378'],
    ['sedan',-16.5,-10.0,115,1,.02,'#26344f'],
    ['hatch',-16.5,-4.0,115,1,.02,'#dfe1e2'],
    ['logan',-16.5,2.0,115,1,.02,'#b8bbc0'],
    ['hatch',-16.5,8.0,115,1,.02,'#191c22'],
    ['tufis',9.6,27.8,20,.6,.02],
    ['tufis_alb',14.8,28.2,60,.55,.02]
  ],
  anume({z,det}){
    // locuri de parcare diagonale cu marcaj alb în fața blocului b[3747] (strict u ∈ [-22.5, -10.0])
    for(let v=-20;v<=20;v+=3.2){
      const K=latura(RO(-21.8,v),RO(-10.4,v+2.2));
      K.cut(z,K.w/2,.128,0,K.w/2,.006,.055,V,[.88,.88,.85]);
    }
    // gard din fier forjat pe soclu maro cu stâlpi albi în jurul vilei b[3726] (strict u<=20.6, v<=33.6)
    const AL=[.90,.89,.86],PL=[.42,.26,.20],FI=[.09,.09,.10];
    const segs=[
      [RO(7.2,33.2),RO(20.4,33.2)],
      [RO(20.4,33.2),RO(20.4,12.6)],
      [RO(20.4,12.6),RO(17.2,12.6)]
    ];
    for(const [a,b] of segs){
      const G=latura(a,b),n=Math.max(1,Math.round(G.w/3.2)),l=G.w/n;
      G.cut(z,G.w/2,.32,0,G.w/2,.32,.14,T,PL);
      for(let i=0;i<=n;i++){
        const u=i*l;
        G.cut(z,u,1.02,0,.19,1.02,.19,T,AL);
        G.cut(det,u,2.08,0,.24,.06,.24,T,PL);
      }
      for(let u=.26;u<G.w-.2;u+=.16){
        G.cut(det,u,1.25,0,.012,.60,.012,V,FI);
      }
      for(const y of[.74,1.80])G.cut(z,G.w/2,y,0,G.w/2,.024,.02,V,FI);
    }
  }
};

export const dunariiVest=[bistro,garaje,rosiori];
