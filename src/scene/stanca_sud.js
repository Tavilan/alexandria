// Strada Doctor Stâncă Sud, continuare spre sud-vest dincolo de blocul din capăt (iteration 3), după fotografiile poza_5301, poza_5323, poza_0630 și poza_0647.
// În toate cadrele u privește spre sud-est (azimut 131,2), iar v merge de-a lungul străzii spre sud-vest. Pista de biciclete dublu-sens cu separatoare galben-negre merge pe latura vestică (u negativ).
import {S} from '../materiale.js';
import {corp} from '../fatade.js';
import {alea,dr} from './ghica.js';
import {V,T,m,lat,casa,coama,ape} from './negru_voda.js';
import {cutat} from './mircea.js';
import {bare} from './horea.js';
import {cut3,stratTufe} from './filipescu.js';
import {zid,casuta,AL,NE,B} from './balcescu.js';
import {inele} from './antonescu.js';
import {lo} from './vedea.js';
import {asf,bet,pav,ia,bordura,cazute,placi} from './abatorului.js';
import {uscat,pam} from './mai_est.js';
import {iarbaV,contor,F,viu,sipci,lamele,stalpi} from './stanca.js';

const AZ=131.2,MA={c:'#4a2a1e',canat:2},GR=[.14,.15,.16],CB=[.60,.58,.53];

// pista dublu-sens de biciclete de pe latura NW, cu dungi albe de margine și ax întrerupt
const pista=(z,Q,u0,u1,v0,v1)=>{
  const um=(u0+u1)/2;
  for(const u of[u0+.06,u1-.06])cut3(z,Q,u,(v0+v1)/2,.142,.045,.003,(v1-v0)/2,V,[.88,.89,.87]);
  for(let v=v0+.4;v<v1-.4;v+=1.6)cut3(z,Q,um,v,.142,.03,.003,.42,V,[.88,.89,.87]);
};
// pată verde vopsită pe pista de biciclete la traversări/colțuri, cu săgeți albe
const pataVerde=(z,Q,u0,u1,v0,v1)=>{
  const um=(u0+u1)/2,vm=(v0+v1)/2;
  cut3(z,Q,um,vm,.143,(u1-u0)/2-.05,.003,(v1-v0)/2-.05,V,[.20,.56,.39]);
  for(const [u,s] of[[u0+(u1-u0)*.28,1],[u0+(u1-u0)*.72,-1]]){
    cut3(z,Q,u,vm,.145,.045,.002,.55,V,[.92,.93,.90]);
    cut3(z,Q,u-.08,vm+s*.42,.145,.04,.002,.18,V,[.92,.93,.90]);
    cut3(z,Q,u+.08,vm+s*.42,.145,.04,.002,.18,V,[.92,.93,.90]);
  }
};
// separatoare galben-negre cu stâlpișori flexibili între carosabil și pista de biciclete
const bollarzi=(z,Q,u,v0,v1,pas=2.4)=>{
  for(let v=v0;v<=v1;v+=pas){
    cut3(z,Q,u,v,.175,.11,.045,.42,V,[.09,.09,.10]);
    cut3(z,Q,u,v,.222,.085,.008,.18,V,[.86,.70,.12]);
    z.strung(...Q(u,v),[[.042,.22],[.036,.68]],8,V,[.09,.09,.10]);
    z.strung(...Q(u,v),[[.04,.46],[.038,.58]],8,V,[.90,.74,.14]);
  }
};

// ================================================ 1. casa galbenă cu balcon și acoperiș în două ape; peste drum, gardul roșcat cu arce de fier (poza_5301)
const QS1=lo(-1104.5,-765.6,AZ);
const s1a=[-22,-9.7,-5.4,4.6],s1b=[13.6,33.5,-9.6,-3.2],s1c=[17.4,33.8,0,6.3];
corp[3402]=(z,det)=>{
  const ga=[.76,.62,.36],bc=[.52,.44,.32],gr=[.14,.15,.16],L=casa(z,det,QS1,s1a,5.6,ga,[[],[],[],[[1.8,3.2,1.1,2.5,AL],[4.6,6.4,3.4,5.1,AL],[7.2,8.6,1.1,2.5,AL]]],{soclu:[.55,[.46,.44,.40]],corn:null});
  const K=L[3],W=K.w;
  coama(z,QS1,s1a,5.6,2.8,'u',[.22,.16,.13],ga,.55);
  // balconul etajului de pe fațada spre stradă (latura 3, u=-9.7)
  K.cut(z,W*.54,3.15,.62,2.1,.11,.65,B,bc,{jos:1});
  K.cut(z,W*.54,4.15,1.22,2.1,.035,.035,V,gr);
  for(let u=W*.54-2;u<=W*.54+2.01;u+=.28)K.cut(z,u,3.68,1.22,.02,.46,.02,V,gr);
  for(const s of[-2.05,2.05])K.cut(z,W*.54+s,3.68,.62,.025,.46,.62,V,gr);
  // scara exterioară laterală și ușa de la mansardă
  for(let i=0;i<9;i++)cut3(z,QS1,-9.1+i*.06,-4.4+i*.25,.25+i*.32,.36,.06,.18,B,[.52,.50,.46]);
  K.cut(z,W*.54,4.2,.03,.95,.95,.03,V,[.88,.88,.85]);
  K.cut(z,W*.54,4.2,.065,.82,.82,.01,V,[.20,.26,.30]);
};
corp[3360]=(z,det)=>{
  const c=[.78,.68,.52];
  casa(z,det,QS1,s1b,3.8,c,[[],[[1.4,2.8,1.2,2.5,AL],[4.2,5.4,1.2,2.5,AL]],[],[]],{soclu:[.45,[.50,.48,.44]],corn:m(c,1.06)});
  ape(z,QS1,s1b,3.8,2.2,[.18,.20,.24],.55,0);
};
casuta(3401,QS1,[-24.4,-15.2,-18.9,-8.1],3.6,[.72,.48,.44],[[],[],[],[[2.2,3.6,1.2,2.6,AL],[6.4,7.8,1.2,2.6,AL]]],2.1,[.28,.16,.14],'ape');
casuta(3395,QS1,[-24.3,-13,9.2,20.1],3.5,[.74,.68,.56],[],2.2,[.34,.20,.14],'ape');
casuta(3361,QS1,s1c,3.6,[.70,.64,.54],[],2.2,[.28,.17,.13],'ape');
casuta(3397,QS1,[9.5,25.7,13.8,20.3],3.4,[.72,.66,.58],[],2,[.36,.20,.15],'u');

const galbena={
  id:'st_galbena',o:[-1104.5,-765.6],az:AZ,faraFise:1,faraStalpi:[-19,19],
  goleste:[dr(4.2,22,-18.5,19),dr(-22,-5.6,-18.5,19)],garduri:[],
  harta(D){inele(D,QS1,{3402:s1a,3401:[-24.4,-15.2,-18.9,-8.1],3395:[-24.3,-13,9.2,20.1],3360:s1b,3361:s1c,3397:[9.5,25.7,13.8,20.3]})},
  ziduri:[[10.6,11.1,-18.5,19],[-10.2,-9.7,-18.5,19]],
  sol:[
    ...asf([4.2,5.6,-18.5,19],[-5.8,-3.2,-18.5,19]),
    ...pav([5.6,10.8,-10.5,-3.6],[-9.9,-5.8,-8.8,-2.2]),
    ...bet([5.6,10.8,-3.6,4.2],[-9.9,-5.8,4.6,11.2]),
    ...pam('#7c6d56',[5.6,10.6,-18.5,-10.5],[5.6,10.6,4.2,19],[-9.8,-5.8,-18.5,-8.8],[-9.8,-5.8,-2.2,4.6],[-9.8,-5.8,11.2,19]),
  ],
  pomi:[[4,8.2,-11.2,128],[4,7.9,-1.8,96],[4,8.4,7.8,118],[4,7.8,15.6,104],[4,-8.2,-6.4,100],[4,-8.6,8.4,116],[4,-17,5.2,92],[4,16,-14,88]],
  obiecte:[['sedan',7.2,8.4,90,1,.14,'#3a3e44'],['break_',7.3,15.2,90,1,.14,'#1b1d20'],['stalp_b',8.9,-3.2],['stalp_b',-8.9,-10.2],...stratTufe(-8.4,-6.4,-1.8,3.6,8,.8,alea(3011))],
  anume({z}){
    const r=alea(3012),ga=[.76,.62,.36],gc=[.54,.53,.50],ru=[.36,.16,.11],fe=[.14,.14,.15];
    // latura NW (u=-9.9): gard galben tencuit cu stâlpi gri și poartă culisantă gri cu lamele
    const W=-9.9;
    {const K=F(QS1,W,-8.2,-1.6);zid(z,K,2.05,ga);K.cut(z,K.w/2,2.1,0,K.w/2,.05,.16,B,gc);stalpi(z,K,[.18,K.w/2,K.w-.18],2.2,gc,.20,B)}
    {const K=F(QS1,W,-1.4,3.8);lamele(z,K,.12,2.1,[.28,.30,.32],.14);stalpi(z,K,[.08,K.w-.08],2.18,gc,.18,B)}
    {const K=F(QS1,W,-18.5,-8.6);zid(z,K,1.95,m(ga,.92));stalpi(z,K,[.2,K.w*.5,K.w-.2],2.05,gc,.16,B)}
    sipci(z,F(QS1,W,4.2,19),2.05,ru,.14,.08,.7);
    contor(z,QS1,-9.55,3.4,1.35,1);
    // latura SE (u=10.8): gard de cărămidă maro-roșcat cu panouri negre în arc și poartă dublă neagră
    const U=10.8;
    {const K=F(QS1,U,-18.5,-10.2);zid(z,K,.65,ru);bare(z,K,0,K.w,.65,1.95,fe,.13);stalpi(z,K,[.15,K.w*.33,K.w*.66,K.w-.15],2.08,ru,.17,B)}
    {const K=F(QS1,U,-9.8,-4.2);K.cut(z,K.w/2,1.1,0,K.w/2,1.02,.02,V,fe);for(let q=0;q<12;q++){const t=(q+.5)/12*2-1,h=.22*Math.sqrt(1-t*t);K.cut(z,K.w/2+t*K.w/2,2.12+h/2,0,K.w/24+.004,h/2+.02,.02,V,fe)}stalpi(z,K,[.06,K.w-.06],2.25,ru,.18,B)}
    {const K=F(QS1,U,-3.8,19);K.cut(z,K.w/2,.42,0,K.w/2,.42,.11,B,ru);sipci(z,K,2.05,[.38,.14,.10],.15,.5,.62);stalpi(z,K,Array.from({length:7},(_,i)=>.15+i*(K.w-.3)/6),2.15,ru,.15,B)}
    // pista de biciclete și separatoarele galben-negre
    pista(z,QS1,-5.8,-3.2,-18.5,19);
    bollarzi(z,QS1,-3.1,-16,17,3.2);
    bordura(z,QS1,4.2,[[-18.5,19]],[.60,.58,.54]);
    bordura(z,QS1,-5.8,[[-18.5,19]],[.70,.68,.64]);
    uscat(z,QS1,r,5.8,10.4,-18,-10.8,320,.14);
    uscat(z,QS1,r,5.8,10.4,4.6,18,460,.16);
    cazute(z,QS1,r,-9.6,-6,-17,17,320,[.54,.40,.22]);
  }
};

// ================================================ 2. gardul roșu/corai lung și duba roșie; peste drum, poarta gri-verzuie (poza_5323)
const QS2=lo(-1161.1,-701.9,AZ);
const s2a=[-19.5,-7.8,-13.2,-6],s2b=[-34.3,-17.1,-3.1,4.2],s2c=[7.7,28.9,2.9,10.4],s2d=[10.4,30.1,-5.5,0];
corp[3430]=(z,det)=>{
  const c=[.60,.64,.58];
  casa(z,det,QS2,s2a,3.6,c,[[],[],[],[[1.4,2.8,1.1,2.4,AL],[4.6,5.8,1.1,2.4,AL]]],{soclu:[.45,[.46,.46,.44]],corn:m(c,1.06)});
  ape(z,QS2,s2a,3.6,2,[.22,.24,.22],.5,0);
};
corp[3431]=(z,det)=>{
  const c=[.82,.78,.70];
  casa(z,det,QS2,s2b,6.2,c,[[],[],[],[[1.2,2.6,3.8,5.2,AL],[4,5.4,3.8,5.2,AL]]],{soclu:[.45,[.48,.46,.42]],corn:m(c,1.05)});
  ape(z,QS2,s2b,6.2,2.2,[.34,.20,.14],.5,0);
};
casuta(3433,QS2,[-28.5,-15.8,13.1,23.1],3.4,[.78,.76,.72],[],2.1,[.32,.18,.14],'u');
casuta(3387,QS2,s2d,3.5,[.74,.70,.62],[],2.1,[.32,.19,.15],'u');
casuta(3384,QS2,s2c,3.6,[.70,.66,.58],[],2.2,[.36,.22,.16],'ape');
casuta(3386,QS2,[19.5,39.5,-15.3,-8.2],3.4,[.72,.68,.60],[],2,[.30,.18,.14],'ape');

const corai={
  id:'st_corai',o:[-1161.1,-701.9],az:AZ,faraFise:1,faraStalpi:[-19,16],
  goleste:[dr(4.2,20,-19,15.5),dr(-22,-5.8,-19,15.5)],garduri:[],
  harta(D){inele(D,QS2,{3430:s2a,3431:s2b,3433:[-28.5,-15.8,13.1,23.1],3387:s2d,3384:s2c,3386:[19.5,39.5,-15.3,-8.2]})},
  ziduri:[[10.6,11.1,-19,15.5],[-10.2,-9.7,-19,15.5]],
  sol:[
    ...asf([4.2,5.6,-19,15.5],[-5.8,-3.2,-19,15.5]),
    ...pav([5.6,10.8,-7.8,2.4],[-9.9,-5.8,-15.2,-9.2]),
    ...bet([-9.9,-5.8,-9.2,15.5],[5.6,10.8,2.4,15.5]),
    ...pam('#7b6d58',[5.6,10.6,-19,-7.8],[-9.8,-5.8,-19,-15.2]),
  ],
  pomi:[[4,8.2,-12.4,124],[4,8.4,-4.2,102],[4,8.0,9.4,112],[4,-8.2,-10.2,126],[4,-8.4,3.4,108],[4,-8.0,11.8,96],[4,-15,8.2,84],[4,16,4.2,92]],
  obiecte:[['duba',-7.4,-11.8,180,1,.14,'#d23b2c'],['hatch',7.3,-11.2,90,1,.14,'#b8bcbe'],['stalp_b',8.8,-5.8],['stalp_b',-8.9,-13.4]],
  anume({z}){
    const r=alea(3022),co=[.66,.22,.16],gv=[.46,.52,.50],al=[.88,.87,.84];
    // latura NW (u=-9.9): perete alb de colț cu contor + gard lung roșu/corai din tablă cutată
    const W=-9.9;
    {const K=F(QS2,W,-15.6,-9.8);zid(z,K,2.15,al);K.cut(z,K.w/2,2.2,0,K.w/2,.05,.15,B,[.48,.48,.46])}
    contor(z,QS2,-9.55,-12.8,1.4,1);
    {const K=F(QS2,W,-9.4,15.5);K.cut(z,K.w/2,.35,0,K.w/2,.35,.1,B,[.52,.50,.47]);cutat(z,K,2.05,co,[],.14,.84);for(const y of[.72,1.98])K.cut(z,K.w/2,y,.045,K.w/2,.035,.018,V,m(co,.72));stalpi(z,K,Array.from({length:8},(_,i)=>i*3.4),2.12,m(co,.82),.06,V)}
    // latura SE (u=10.8): poartă dublă gri-verzuie și gard de plăci de beton
    const U=10.8;
    {const K=F(QS2,U,-6.4,-.4);K.cut(z,K.w/2,1.02,0,K.w/2,.96,.02,V,gv);for(let u=.1;u<K.w;u+=.28)K.cut(z,u,1.02,.026,.022,.94,.012,V,m(gv,.72));for(const u of[.06,K.w/2,K.w-.06])K.cut(z,u,1.04,.032,.045,1,.025,V,m(gv,.65));stalpi(z,K,[-.14,K.w+.14],2.15,CB,.18,B)}
    placi(z,F(QS2,U,-19,-6.8),2.05,r,{n:5,c:[.52,.50,.45]});
    placi(z,F(QS2,U,0,15.5),2.05,r,{n:6,c:[.50,.53,.49]});
    // pista de biciclete cu pată verde vopsită și separatoare
    pista(z,QS2,-5.8,-3.2,-19,15.5);
    pataVerde(z,QS2,-5.8,-3.2,8.5,14.8);
    bollarzi(z,QS2,-3.1,-16,13.5,3.2);
    bordura(z,QS2,4.2,[[-19,15.5]],[.60,.58,.54]);
    bordura(z,QS2,-5.8,[[-19,15.5]],[.72,.70,.66]);
    uscat(z,QS2,r,5.8,10.4,-18,-8.2,280,.15);
    iarbaV(z,QS2,r,-9.5,-6.2,-18.5,-15.5,120,.28);
    cazute(z,QS2,r,6,10,-15,12,260,[.52,.38,.20]);
  }
};

// ================================================ 3. colțul cu Negru Vodă: gardul piersică în arc și traversarea verde a pistei (poza_0630)
// Strada Negru Vodă traversează perpendicular la v=-9.7, așa că toate gardurile și clădirile rămân strict la v >= -3.0!
const QS3=lo(-1209.9,-645.9,AZ);
const s3a=[20.3,30,-.6,16.7],s3b=[-25,-17.3,-.7,14.9];
corp[3438]=(z,det)=>{
  const c=[.84,.81,.75];
  casa(z,det,QS3,s3a,4.1,c,[[],[],[],[]],{soclu:[.45,[.50,.48,.44]],corn:m(c,1.06)});
  ape(z,QS3,s3a,4.1,2.4,[.46,.47,.48],.55,1);
};
casuta(3439,QS3,s3b,3.6,[.78,.76,.72],[],2.2,[.28,.22,.18],'ape');
casuta(3449,QS3,[-31.8,-27.5,15.4,27.3],2.7,[.74,.70,.64],[],1.7,[.40,.22,.16],'u');

const arcSud={
  id:'st_arc_sud',o:[-1209.9,-645.9],az:AZ,faraFise:1,faraStalpi:[-3,19],
  goleste:[dr(4.2,20,-3,19),dr(-20,-5.8,-3,19)],garduri:[],
  harta(D){inele(D,QS3,{3438:s3a,3439:s3b,3449:[-31.8,-27.5,15.4,27.3]})},
  // Toate zidurile încep la v >= -2.8, lăsând Strada Negru Vodă (v=-16..-4) complet liberă!
  ziduri:[[10.6,11.1,-2.6,19],[-10.2,-9.7,-2.6,19]],
  sol:[
    ...asf([4.2,5.6,-3.2,19],[-5.8,-3.2,-3.2,19]),
    ...pav([5.6,10.8,-3.2,.6],[-9.9,-5.8,-3.2,.8]),
    ...pam('#6f694e',[5.6,10.6,.6,19],[-9.8,-5.8,.8,19]),
  ],
  pomi:[[4,8.6,6.8,116],[4,8.8,13.6,128],[4,16.4,11.2,102],[4,-8.4,12.4,122],[4,-14.8,6.4,96],[4,-16.2,14.8,92]],
  obiecte:[['stalp_b',8.6,-2.4],['stalp_b',-8.8,-2.2],...stratTufe(5.8,9.8,1.2,6.4,12,.95,alea(3031)),...stratTufe(-9.2,-6.4,1.2,6.2,10,.8,alea(3032))],
  anume({z}){
    const r=alea(3033),pi=[.74,.58,.47],tc=[.48,.22,.14],lm=[.24,.23,.20];
    // latura SE (u=10.8): gard tencuit piersică în arce line cu coamă de țiglă teracotă
    const U=10.8;
    {const K=F(QS3,U,-2.6,19),n=7,l=K.w/n;
      for(let i=0;i<n;i++){
        const c0=(i+.5)*l;
        K.cut(z,c0,.92,0,l/2-.1,.92,.12,T,pi);
        for(let q=0;q<9;q++){
          const t=(q+.5)/9*2-1,h=.24*Math.sqrt(1-t*t);
          K.cut(z,c0+t*(l/2-.1),1.84+h/2,0,(l/2-.1)/9+.004,h/2+.02,.12,T,pi);
          K.cut(z,c0+t*(l/2-.1),1.88+h,0,(l/2-.1)/9+.008,.045,.17,T,tc);
        }
      }
      stalpi(z,K,Array.from({length:n+1},(_,i)=>Math.min(K.w-.12,Math.max(.12,i*l))),2.02,m(pi,1.08),.16,T);
    }
    // latura NW (u=-9.9): gard închis din șipci verticale de lemn maro-gri
    const W=-9.9;
    {const K=F(QS3,W,-2.6,19);K.cut(z,K.w/2,.25,0,K.w/2,.25,.1,B,[.46,.45,.42]);sipci(z,K,2.05,lm,.13,.3,.72);stalpi(z,K,Array.from({length:7},(_,i)=>.1+i*(K.w-.2)/6),2.12,m(lm,1.2),.08,V)}
    // strat dens de arbuști și iarbă înaltă pe colțuri
    viu(z,QS3,r,5.8,10.2,1.6,5.8,.95,[.18,.30,.08]);
    iarbaV(z,QS3,r,-9.4,-6.2,1.2,18,520,.38,[.28,.40,.12]);
    // pista de biciclete + traversare verde cu săgeți + separatoare galben-negre
    pista(z,QS3,-5.8,-3.2,-3.2,19);
    pataVerde(z,QS3,-5.8,-3.2,-3.0,2.8);
    bollarzi(z,QS3,-3.1,-1.8,17.2,2.8);
    bordura(z,QS3,4.2,[[-3.2,19]],[.60,.58,.54]);
    bordura(z,QS3,-5.8,[[-3.2,19]],[.72,.70,.66]);
  }
};

// ================================================ 4. casa modernă albă cu gard gri și mimoza cu flori roz (poza_0647)
const QS4=lo(-1305.6,-538.2,AZ);
const s4a=[-23.7,-9.6,-8.3,-.9],s4b=[-33.1,-10.4,1.5,9.5],s4c=[10.6,38.2,-3.4,4.3];
corp[3562]=(z,det)=>{
  const al=[.88,.88,.86],gr=[.18,.20,.22];
  const L=casa(z,det,QS4,s4a,5.8,al,[[],[],[],[[1.2,2.8,1.1,2.6,AL],[4.2,5.8,1.1,2.6,AL],[1.6,3.2,3.6,5.0,AL],[4.6,6.0,3.6,5.0,AL]]],{soclu:[.45,gr],corn:m(al,1.02)});
  L[3].cut(z,L[3].w/2,5.9,.08,L[3].w/2+.15,.09,.2,V,gr,{jos:1});
  ape(z,QS4,s4a,5.8,1.6,gr,.45,0);
};
casuta(3563,QS4,s4b,3.4,[.78,.54,.48],[[],[],[],[[2,3.4,1.1,2.4,AL]]],2.1,[.36,.18,.14],'ape');
casuta(2685,QS4,s4c,3.6,[.78,.66,.54],[[],[[1.8,3.2,1.2,2.5,AL],[4.6,6,1.2,2.5,AL]],[],[]],2.2,[.44,.22,.16],'ape');
casuta(2686,QS4,[8.8,26.8,-17.3,-11.5],3.4,[.72,.66,.58],[],2.0,[.36,.20,.15],'u');
casuta(2684,QS4,[11.4,46.9,6.4,13.8],3.5,[.74,.68,.60],[],2.1,[.32,.19,.14],'ape');

const albSud={
  id:'st_alb_sud',o:[-1305.6,-538.2],az:AZ,faraFise:1,faraStalpi:[-19,19],
  goleste:[dr(4.2,20,-19,19),dr(-20,-5.8,-19,19)],garduri:[],
  harta(D){inele(D,QS4,{3562:s4a,3563:s4b,2685:s4c,2686:[8.8,26.8,-17.3,-11.5],2684:[11.4,46.9,6.4,13.8]})},
  ziduri:[[10.1,10.6,-19,19],[-9.7,-9.2,-19,19]],
  sol:[
    ...asf([4.2,5.6,-19,19],[-5.8,-3.2,-19,19]),
    ...pav([5.6,10.3,-6.2,3.4],[-9.4,-5.8,-10.2,-.8]),
    ...pam('#796e52',[5.6,10.1,-19,-6.2],[5.6,10.1,3.4,19],[-9.2,-5.8,-19,-10.2],[-9.2,-5.8,-.8,19]),
  ],
  pomi:[[4,7.8,-9.2,118],[4,8.2,1.6,96],[4,8.4,13.2,126],[4,-8.2,-11.4,134],[4,-8.0,2.8,116],[4,-7.8,11.2,102],[4,16,-4.2,92]],
  obiecte:[['hatch',-7.4,-8.2,180,1,.14,'#e4e6e4'],['suv',7.4,7.6,90,1,.14,'#e2e4e6'],['sedan',-7.3,12.4,180,1,.14,'#6d7278'],['stalp_b',8.6,-7.2],...stratTufe(5.8,9.2,-12.5,-8.4,8,.75,alea(3041))],
  anume({z}){
    const r=alea(3042),al=[.88,.88,.85],gr=[.18,.20,.22],br=[.38,.20,.14],fe=[.12,.12,.13];
    // latura NW (u=-9.4): gard modern alb cu stâlpi groși și lamele orizontale gri-antracit
    const W=-9.4;
    {const K=F(QS4,W,-10.6,-.4);K.cut(z,K.w/2,.35,0,K.w/2,.35,.12,B,al);lamele(z,K,.72,1.98,gr,.13);stalpi(z,K,[.15,K.w*.34,K.w*.67,K.w-.15],2.12,al,.20,T)}
    {const K=F(QS4,W,-19,-11);zid(z,K,1.9,al);stalpi(z,K,[.15,K.w/2,K.w-.15],2.0,al,.16,T)}
    bare(z,F(QS4,W,0,19),0,19,.1,1.75,[.32,.26,.22],.16);
    // latura SE (u=10.3): gard maro-cărămiziu cu panouri verticale de fier și coamă teracotă
    const U=10.3;
    {const K=F(QS4,U,-19,19);K.cut(z,K.w/2,.42,0,K.w/2,.42,.12,B,br);bare(z,K,0,K.w,.84,1.95,fe,.13);K.cut(z,K.w/2,2.02,0,K.w/2,.05,.15,T,m(br,1.1));stalpi(z,K,Array.from({length:9},(_,i)=>.15+i*(K.w-.3)/8),2.08,br,.16,B)}
    // accente roz de flori de mimoză pe colțul SE lângă alee
    for(let i=0;i<36;i++)cut3(z,QS4,7.4+(r()-.5)*2.8,-9.2+(r()-.5)*2.8,3.2+r()*1.6,.07,.06,.07,V,m([.82,.52,.60],.8+r()*.4));
    // pista de biciclete + pată verde + separatoare galben-negre
    pista(z,QS4,-5.8,-3.2,-19,19);
    pataVerde(z,QS4,-5.8,-3.2,-4.8,1.2);
    bollarzi(z,QS4,-3.1,-16.5,17,3.1);
    bordura(z,QS4,4.2,[[-19,19]],[.60,.58,.54]);
    bordura(z,QS4,-5.8,[[-19,19]],[.72,.70,.66]);
    iarbaV(z,QS4,r,-9.0,-6.2,1.2,18,380,.3,[.28,.40,.12]);
    uscat(z,QS4,r,5.8,9.9,3.8,18,320,.14);
    cazute(z,QS4,r,5.8,9.9,-18,-6.6,220,[.54,.38,.22]);
  }
};

export const stancaSud=[galbena,corai,arcSud,albSud];
