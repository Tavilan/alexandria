// Drumul, parcările, terenurile de sport, gardurile, pomii și felinarele de pe circuitul de la Pădure. s spre nord, d spre est, în metri, de la punctul (571.1, −965.3) din joc: x=571.1+d, z=−965.3−s.
// Asfaltul și insulele vin din dalele hărții (padure_sol.js, scris de tools/10_padure.py), la înălțimea 0; geometria proprie e în src/padure_teren.js.
import {DALE_PADURE,LINII_PARCARE,LOCURI,AX_PADURE} from './padure_sol.js';import {construiestePadurea,liniiBaschet} from '../padure_teren.js';
const O=[571.1,-965.3],M=(x,z)=>[O[1]-z,x-O[0]],L=P=>P.map(p=>M(...p)),ob=(t,x,z,a=0,s=1,h=0,c)=>[t,...M(x,z),a,s,h,c];
// un obiect rotit cu unghiul a față de est, în grade (z local privește spre (sin a, cos a))
const rot=(t,x,z,a,s=1,h=0)=>ob(t,x,z,90-a,s,h);
// o mașină în locul de parcare cel mai apropiat de punct
const parcat=(t,x,z,c,intoarsa)=>{const [s,d]=M(x,z);let b=1e9,q;for(const l of LOCURI){const e=(l[0]-s)**2+(l[1]-d)**2;if(e<b){b=e;q=l}}return[t,q[0],q[1],q[2]+(intoarsa?180:0),1,0,c]};
// pomii: tipul din src/natura.js, mărimea în sutimi, 1 = trunchi văruit
const pom=(t,x,z,m=100,v=0)=>[t,...M(x,z),m,v],SALCIE=1,PLOP=3,POM=4,PRUN=6,TANAR=9,PAULOWNIA=10,ARTAR=12,STEJAR=13,MESTEACAN=14,BRAD=2,CARPEN=8;
const cercP=(x,z,r)=>[...Array(32)].map((_,i)=>M(x+Math.cos(i/32*6.2832)*r,z+Math.sin(i/32*6.2832)*r));
const zar=(()=>{let u=20261226;return()=>(u=(u*16807)%2147483647)/2147483647})();
// ax întrerupt, șters: 3 m linie, 5 m pauză, de la intrare până la terasă
const linii=[...LINII_PARCARE];for(let i=30;i+3<AX_PADURE.length;i+=8){const a=AX_PADURE[i],b=AX_PADURE[i+3];if(a[0]>-60)break;linii.push([...a,...b,.12])}
const ALB='#dcdad2';
// liniile terenurilor, în cadrul fiecăruia: cadru [s,d,grade]
const inCadru=([s0,d0,g])=>{const a=g*Math.PI/180,S=Math.sin(a),C=Math.cos(a);return(s,d)=>[s0+s*C-d*S,d0+s*S+d*C]};
const teren=(cad,h,w=.05)=>{const f=inCadru(cad);return(...q)=>{for(let i=0;i+3<q.length;i+=2)linii.push([...f(q[i],q[i+1]),...f(q[i+2],q[i+3]),w,ALB,h])}};
const baschet=[...M(482.3,-803),-1.26],fotbal=[...M(532.03,-827.9),-5.85],fotbalDim=[16,41.2],tenis=[...M(577.9,-813.2),-6.6],tenisDim=[37.6,50.9];
{const t=teren(fotbal,.062,.06),[w,l]=fotbalDim;t(.8,1.6,.8,l-1.6,w-.8,l-1.6,w-.8,1.6,.8,1.6);t(.8,l/2,w-.8,l/2);for(const e of[0,1]){const d=v=>e?l-1.6-v:1.6+v;t(w/2-4,d(0),w/2-4,d(5),w/2+4,d(5),w/2+4,d(0))}const c=[];for(let i=0;i<=20;i++)c.push(w/2+2.6*Math.cos(i*.31416),l/2+2.6*Math.sin(i*.31416));t(...c)}
{const t=teren(tenis,.077),[l,w]=tenisDim;for(let i=0;i<3;i++){const m=w/6*(1+2*i),a=l/2-11.885,b=l/2+11.885;t(a,m-5.485,b,m-5.485,b,m+5.485,a,m+5.485,a,m-5.485);for(const e of[-4.115,4.115])t(a,m+e,b,m+e);for(const e of[-6.4,6.4])t(l/2+e,m-4.115,l/2+e,m+4.115);t(l/2-6.4,m,l/2+6.4,m)}}
{const f=inCadru(baschet);liniiBaschet((a,b)=>linii.push([...f(...a),...f(...b),.055,ALB,.112]))}
const fT=inCadru(tenis),fF=inCadru(fotbal),fB=inCadru(baschet),VERDE='#2f7d5a',[tl,tw]=tenisDim,[fw,fl]=fotbalDim;
const garduri=[
  // baschet: stâlpi gri și plasă, intrare pe latura de nord
  {p:[fB(-.9,17),fB(-.9,-1.1),fB(32.7,-1.1),fB(32.7,16.6)],h:3,c:'#9aa0a2'},{p:[fB(32.7,19.4),fB(32.7,37.9),fB(-.9,37.9),fB(-.9,17)],h:3,c:'#9aa0a2'},
  // fotbal: înalt la capete, jos spre drum
  {p:[fF(fw+.3,0),fF(fw+.3,18.5)],h:1.4,c:'#5d6a62'},{p:[fF(fw+.3,20.5),fF(fw+.3,fl)],h:1.4,c:'#5d6a62'},{p:[fF(.1,-.2),fF(fw+.3,-.2)],h:5,c:VERDE,ochi:.12},{p:[fF(.1,fl+.2),fF(fw+.3,fl+.2)],h:5,c:VERDE,ochi:.12},
  // tenis: trei terenuri despărțite prin plasă
  {p:[fT(tl,24.4),fT(tl,0),fT(0,0),fT(0,tw),fT(tl,tw),fT(tl,26.4)],h:4,c:VERDE,ochi:.09},...[1,2].flatMap(i=>[{p:[fT(0,tw/3*i),fT(tl/2-1,tw/3*i)],h:4,c:VERDE,ochi:.09},{p:[fT(tl/2+1,tw/3*i),fT(tl,tw/3*i)],h:4,c:VERDE,ochi:.09}]),
  // marginea de sud a parcării mari
  {p:L([[398,-797],[416,-797],[430,-798]]),h:1.7,c:'#6a4a3a',st:'#5a3b2c'},{p:L([[451.5,-799.2],[474,-799.2]]),t:'orizontal',h:1.9,c:'#5b2a2c',pas:2.5},{p:L([[440.6,-800.6],[450.6,-800.6]]),t:'poarta',h:2,c:'#5b3330',pas:1.7},
  // intrarea: plăci de beton pe dreapta, zidul pictat pe stânga
  {p:L([[344.6,-727],[350.4,-740.6]]),t:'placi',h:1.6,c:'#dcdad2',umbrar:1},{p:L([[350.4,-740.6],[356.6,-755],[362.2,-771],[367.4,-781]]),t:'placi',h:1.6,c:'#a9a8a2'}];
for(const g of garduri)g.t??='plasa';
const zidPictat=[[327.4,-727],[336.4,-743],[343,-757.5],[348.8,-775],[352.6,-795]];garduri.push({p:L(zidPictat),t:'zid',h:1.5,c:'#c9ccd0'});
// ------------------------------------------------ pomii
const pomi=[];{
  // păduricea de plopi de la intrare: trunchiuri vopsite, amestecat
  for(const [x,z] of[[383,-812],[391,-815],[399,-818.5],[405,-824],[388,-824],[396,-829],[409,-831],[402,-837],[391,-838],[414,-840],[407,-846],[397,-847],[419,-849],[412,-855],[386,-832],[423,-857],[380,-822]])pomi.push(pom(PLOP,x,z,88+zar()*28|0));
  // gazonul dintre drum și Potcoava
  for(let x=469,i=0;x<556;x+=7.4,i++){pomi.push(pom(i%3===1?TANAR:ARTAR,x+zar()*2,-874.5-zar()*2.5,i%3===1?92:72+zar()*22|0,1));if(i%2)pomi.push(pom(ARTAR,x+3+zar()*2,-883-zar()*5,80+zar()*28|0,1))}
  pomi.push(pom(PAULOWNIA,450,-866,96),pom(PAULOWNIA,457,-868,88),pom(STEJAR,556,-886,86),pom(STEJAR,545,-889,70));
  // insulele parcării mari: meri cu frunza vișinie, cireși văruiți, un mesteacăn
  for(const [x,z,t,m] of[[445,-833,PRUN,72],[445,-826,POM,66],[445,-818.6,PRUN,78],[445,-811.4,POM,62],[463,-831,POM,64],[463,-824,PRUN,74],[463,-817,POM,68],[463,-810.6,MESTEACAN,56]])pomi.push(pom(t,x,z,m,t===MESTEACAN?0:1));pomi.push(pom(SALCIE,466.9,-838,42));
  pomi.push(pom(STEJAR,428.6,-814.4,78),pom(POM,434.5,-810.7,70,1));
  // prunii vișinii dinspre terenul de fotbal, cu puieți între ei
  for(let i=0;i<7;i++){const t=(i+.6)/7,x=529+t*41,z=-848.9-t*3.6;pomi.push(pom(PRUN,x,z,68+zar()*14|0));if(i<6)pomi.push(pom(POM,x+3,z-.4,46))}
  for(const x of[584,589,594.5,609,613.5])pomi.push(pom(POM,x,-858.6-(x-584)*.09,60,1));
  // sud: sălcii peste gardul viu, plopi în spatele fotbalului
  for(const [x,m] of[[417,78],[424,84],[431,76],[438.5,80]])pomi.push(pom(SALCIE,x,-799,m));for(const x of[545,549.5,554,558.5])pomi.push(pom(PLOP,x,-804.5,112));
  for(const [x,z] of[[524.5,-812],[525.5,-822],[526,-832],[525,-841]])pomi.push(pom(PLOP,x,z,84+zar()*18|0));
  // lângă terasă, spre lac, pe insulă
  pomi.push(pom(ARTAR,590.2,-899,66),pom(ARTAR,586.4,-885,74,1),pom(MESTEACAN,563,-926,96),pom(MESTEACAN,566,-929.5,104),pom(MESTEACAN,560.5,-930.5,92),pom(ARTAR,581,-867.8+-6.5,54,1),pom(STEJAR,559,-994.5,96),pom(STEJAR,569.5,-994.8,88),pom(BRAD,599,-995,92),pom(BRAD,602.5,-996.4,104),pom(BRAD,606,-995.2,84));
  for(const [x,z,m] of[[633.5,-868,92],[634.4,-849,84],[634,-832,96],[635.6,-896.5,104],[643.4,-908.5,98]])pomi.push(pom(SALCIE,x,z,m));for(const [x,z] of[[627.5,-866],[629,-901.5],[626,-908]])pomi.push(pom(PLOP,x,z,96));
  for(const [x,z,t,m] of[[671.8,-884.5,SALCIE,88],[676.4,-880.4,ARTAR,62],[669.4,-880.2,MESTEACAN,58]])pomi.push(pom(t,x,z,m));
  // intrarea: tuia în spatele zidului, un cireș pe pajiște
  for(let i=0;i<14;i++)pomi.push(pom(CARPEN,331.8+i*1.12-1.8,-739.5-i*2.7,50+zar()*12|0));pomi.push(pom(POM,371,-776,84),pom(POM,373.5,-783,70));
}
// ------------------------------------------------ obiectele
const spreDrum=(x,z)=>{let b=1e9,r=0;const [s,d]=M(x,z);for(let i=1;i<AX_PADURE.length;i++){const [a,c]=AX_PADURE[i],q=(a-s)**2+(c-d)**2;if(q<b){b=q;const p=AX_PADURE[i-1];r=Math.atan2(a-p[0],c-p[1])}}return r*180/Math.PI};
const FEL=[[386,-805.6],[400,-812.6],[411.2,-826],[421.6,-842.8],[432.2,-859.8],[466,-868.6],[497,-870.4],[526,-871.9],[549,-873],[566.5,-874.5],[573.8,-891],[576.6,-904.5],[574.8,-920],[588,-874.6],[443,-801.9],[412,-802.6],[475,-802.4]],
  obiecte=[...FEL.map(([x,z])=>ob('felinar2',x,z,-spreDrum(x,z))),
  ...[[520.4,-837.4,-20],[520.6,-802,200],[573.2,-831.2,-140],[531,-829.6,140],[627.6,-838,-83]].map(([x,z,a])=>rot('nocturna',x,z,a)),
  // spre parcări: proiectoarele de pe margini și lămpile stradale, toate alb rece
  ...[[480.4,-837.6,215],[480.8,-801.6,-60],[500,-838.2,180],[571.9,-851,200],[552,-850.4,185],[531.2,-847.8,180],[590.5,-856,187],[608.5,-858.6,187]].map(([x,z,a])=>rot('nocturna_p',x,z,a)),
  ...[[441.2,-801.2,90],[464,-801.2,90],[423.2,-844.6,-32],[445,-825.2,0],[463,-820.4,180],[622.6,-884.4,180],[588.6,-893,0],[611,-903.8,95]].map(([x,z,a])=>rot('lampa_rece',x,z,a)),
  ...[[-14,-22.2,8],[24,-27,-40],[27.4,15.4,-120]].map(([s,d,a])=>['brat_rece',s,d-.05,90-a,1,0]),
  // brațul lămpii spre drum: unghiul e direcția brațului față de est
  ...[[397,-810.4,-50],[434.4,-860,-45],[474.75,-863.4,-87],[517.5,-865,-87],[561,-866.8,-70],[576.4,-912,-5],[597.4,-908,-120]].map(([x,z,a])=>rot('stalp_alb',x,z,a)),ob('stalp_negru',446.9,-838.9,0),
  ...[[408,-829],[430,-860.6],[478,-868.8],[507,-870.9],[536,-872.3],[557.6,-873.4],[445,-829.4],[445,-815],[463,-827.4],[463,-813.6],[480.3,-808],[480.3,-829],[588.6,-889]].map(([x,z])=>ob('cos_vis',x,z)),
  ...[[480.4,-812,-90],[480.4,-822,-90],[453,-801.9,180],[466,-801.9,180],[588.2,-881.5,90],[589.8,-890,90],[590.6,-895.4,90],[590.4,-870.2,0],[596.5,-857.6,7],[611,-859.4,7]].map(([x,z,a])=>rot('banca_vis',x,z,a)),
  ...[0,1,2,3,4,5,6,7,8].map(i=>ob('suport_flori',528.4+i*5,-850.7-i*.42)),rot('rastel',459.9,-840,90),
  ob('clopot_v',411,-801.2),ob('clopot_v',412.7,-801.3),ob('clopot_a',414.4,-801.4),ob('clopot_g',416.1,-801.5),ob('container',566,-931.6,10),ob('container',567.8,-932.2,10),
  // gardul viu și tufele
  ...[0,1,2].map(i=>rot('gardviu',431.8+i*3,-801.4,0,1,-.05)),...[0,1,2,3,4,5,6].map(i=>rot('gardviu',453+i*3,-800.4,0,1,-.05)),
  ...[-836,-830,-828,-823.4,-821.5,-814,-812.6].map(z=>ob('tufis',445,z,z*7,.72)),...[-833.4,-828.8,-826,-821,-819,-812.4].map(z=>ob('tufis',463,z,z*5,.74)),...[[427.9,-817.4],[431.4,-812],[434,-811]].map(([x,z])=>ob('tufis',x,z,x,.8)),
  ...[...Array(20)].map((_,i)=>ob('roze',467+i*4.6,-869.6-i*.235,87,1,-.02)),...[[478,-869.8],[514,-871.7],[552,-873.8]].map(([x,z])=>ob('iris',x,z,87,1,-.02)),
  // ziua parcările sunt aproape goale; mașinile de noapte le aduce src/tura.js
  parcat('logan',428.9,-842.4,'#e9e9e6'),parcat('clio',441.5,-831.3,'#a8181c'),parcat('duba',477.2,-815.4,'#eeeeec'),parcat('hatch',491.4,-840.9,'#1c2f86'),parcat('sedan',538.7,-867.3,'#9fa5a9'),parcat('break_',618.6,-877.2,'#30353a')];
{const c=['vis','por','alb','roz','var'];pomi.slice(0,17).forEach((p,i)=>obiecte.push(['trunchi_'+c[(i*3+(i>>2))%5],p[1],p[2],0,p[3]*.0122,0]))}
// stâlpișorii de pe trotuarul de la intrare
{const A=[[331.8,-721.6],[340.6,-735.8],[347.4,-751.6],[351.8,-764.8]];let r=0;for(let i=0;i<3;i++){const [a,b]=[A[i],A[i+1]],n=Math.hypot(b[0]-a[0],b[1]-a[1]);for(;r<n;r+=1.7)obiecte.push(ob('stalpisor_n',a[0]+(b[0]-a[0])*r/n-.5,a[1]+(b[1]-a[1])*r/n));r-=n}}
// ------------------------------------------------ semnele: [desen, s, d, azimutul din care se citește, opțiuni]
const sm=(n,x,z,az,o)=>[n,...M(x,z),az,o],semne=[sm('stop',472,-845.4,0),sm('stop',457.2,-844.6,0),sm('zece',441.6,-839.2,35),sm('stop',441.4,-840.6,0),sm('zece',563.6,-867.6,215),sm('zece',570.4,-930,160),sm('semafor',365.2,-792.6,205),
  sm('pizza',371,-806.6,30,{dim:[3,2,1.4],stalpi:'#5a1f22'}),sm('alb',361,-799,20,{dim:[1.8,1.2,1.3],stalpi:'#8d9092'}),sm('info',525,-852.2,174,{dim:[2.4,1.5,1.0],stalpi:'#5a3a24'}),sm('depozit',409,-797.2,180,{dim:[5,.8,3.4],stalpi:'#5a3b2c'}),
  sm('cafea',440.4,-859.3,0),sm('racoritoare',508.4,-838.3,180)];
const date={baschet,fotbal,fotbalDim,tenis,tenisDim,rondou:M(518.2,-845.4),semne,garduri:garduri.filter(g=>g.t!=='zid'),cabane:[[...M(445,-842.3),0],[...M(463,-839.9),1]],mural:L([[338.7,-748],[343,-757.5],[348.8,-775]]),pod:L([[655.9,-912.2],[668.8,-888.4]]),foisor:M(633,-881.5),joaca:M(409.8,-876.2),
  peJos:[['rezervata',...M(439,-856.1),0,4.2,1.8],['sageata',...M(569.6,-950),180,.9,3],['sageata',...M(573.8,-956),0,.9,3],['sageata',...M(454,-814),0,.9,3],['sageata',...M(454,-833),180,.9,3],['sageata',...M(471.8,-822),0,.9,3],['sageata',...M(600,-885),0,.9,3],['sageata',...M(612.6,-880),180,.9,3]]};
export const padureTeren={id:'padure_teren',o:O,az:0,hl:.018,inloc:[2102],
  harta(D){for(const k in DALE_PADURE)D.t[k]={...D.t[k],...DALE_PADURE[k]}},
  goleste:[L([[376,-804],[392,-797.4],[400,-796],[478,-796],[520,-797],[528,-797],[566,-801],[632,-808],[637,-862],[640,-900],[652,-912],[640,-913],[622,-912],[604,-909],[592,-914],[589,-934],[577,-936],[556,-936],[556,-912],[542,-891],[500,-891],[470,-886],[458,-869],[434,-863],[428,-868],[424,-884],[410,-892],[396,-884],[396,-866],[388,-852],[370,-830]]),
    L([[322,-722],[330.6,-719],[343,-738],[357,-778],[366,-796],[374,-803],[372,-812],[352,-798],[344,-776],[334,-752]]),L([[342,-722],[346,-724],[370,-780],[380,-792],[374,-791],[364,-779],[353,-748]]),L([[664,-876],[682,-876],[682,-892],[664,-892]]),L([[582,-993],[612,-993],[612,-1000],[555,-1000],[555,-993]])],
  linii,pomi,obiecte,garduri,
  // aleea rondoului cu iarba din mijloc, covorul locului de joacă
  sol:[{m:'pavele',h:.13,p:cercP(518.2,-845.4,5.7),c:'#a58a7c'},{m:'iarba',h:.145,p:cercP(518.2,-845.4,3.4)},{m:'asfalt',h:.135,p:cercP(409.8,-876.2,9),c:'#6e4f4c'}],
  fire:[...[0,.25,.5].flatMap(o=>[[397,-810.4],[434.4,-860],[474.75,-863.4],[517.5,-865],[561,-866.8],[576.4,-912]].map((p,i,A)=>i&&[[...M(...A[i-1]),8.2-o],[...M(...p),8.2-o],1.1]).filter(Boolean)),[[...M(434.4,-860),7.8],[...M(446.9,-838.9),7.1],.6],
    ...[[588,-930],[589,-910],[592,-897],[598,-885]].map((p,i,A)=>i&&[[...M(...A[i-1]),4.8],[...M(...p),4.8],.3]).filter(Boolean)],
  anume(c){construiestePadurea(c,date)}};
