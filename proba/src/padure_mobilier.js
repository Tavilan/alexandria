// Mobilierul de pe circuitul de la Pădure: piese repetate, desenate cu instanțe din src/strada.js. Originea e la baza piesei, y în sus.
import {S} from './materiale.js';
const N=[.030,.032,.034],GRI=[.40,.42,.43],VIS=[.20,.035,.040],V=S.VOPSEA;
// de unde vine lumina noaptea: [dx, y, dz, felul (3 stradal alb rece, 4 glob alb rece; vezi puneFelinare), mărimea becului]
// la parcările de la Pădure toate lămpile dau lumină alb rece
export const LUMINI={felinar2:[[.36,3.27,0,4,1.75],[-.36,3.27,0,4,1.75]],stalp_alb:[[1.62,7.52,0,3,.8]],lampa_rece:[[1.5,8.1,0,3,.7]],brat_rece:[[2.9,7.7,0,3,.7]],nocturna_p:[[.42,9.45,.2,3,.8],[-.42,9.45,.2,4,.8]]};
export function mobilierPadure(nou){
  // felinar negru cu vârf ascuțit și două globuri mate
  nou('felinar2',40,q=>{q.strung(0,0,[[.15,0],[.15,.06],[.10,.10],[.085,.55],[.10,.58],[.10,.63],[.045,.70],[.036,2.92],[.06,2.95],[.06,3.02],[.03,3.06],[.028,3.40],[.045,3.43],[.02,3.50],[0,3.66]],10,V,N);
    q.cutie(0,3.0,0,0,.37,.018,.018,V,N);for(const e of[-1,1]){q.cutie(e*.17,2.93,0,0,.012,.07,.012,V,N);q.strung(e*.36,0,[[.03,2.98],[.075,3.05],[.085,3.10],[.04,3.115]],10,V,N);const g=[];for(let i=0;i<=8;i++){const t=.35+i/8*(Math.PI-.35);g.push([.16*Math.sin(t),3.265-.16*Math.cos(t)])}q.strung(e*.36,0,g,14,V,[1.02,1.01,.97])}});
  // nocturnă: stâlp gri subțire, două proiectoare dreptunghiulare
  for(const n of['nocturna','nocturna_p'])nou(n,20,q=>{q.cutie(0,.02,0,0,.2,.02,.2,V,GRI);q.strung(0,0,[[.10,0],[.095,3.3],[.075,3.35],[.07,6.6],[.05,6.65],[.045,9.6],[0,9.62]],10,V,GRI);q.cutie(0,9.45,0,0,.62,.03,.03,V,GRI);for(const e of[-.42,.42]){q.cutie(e,9.56,.10,0,.23,.17,.07,V,[.10,.105,.11]);q.cutie(e,9.54,.175,0,.20,.14,.006,V,[.72,.76,.78]);q.cutie(e,9.44,.02,0,.02,.10,.02,V,GRI)}q.cutie(.10,1.5,0,0,.05,.16,.09,V,[.5,.51,.5])});
  // stâlp de beton văruit, cu braț și lampă
  nou('stalp_alb',16,q=>{const b=[1.18,1.17,1.12];q.strung(0,0,[[.21,0],[.21,1.1],[.20,1.12],[.115,8.5],[0,8.52]],4,S.BETON,b,{fatetat:1,a0:.785});q.cutie(0,8.15,0,0,.06,.05,.85,S.BETON,[.85,.84,.8]);q.cutie(0,7.75,0,0,.05,.05,.55,S.BETON,[.85,.84,.8]);for(const z of[-.8,-.4,.4,.8])q.strung(0,z,[[.045,8.2],[.06,8.26],[.03,8.34],[0,8.35]],8,V,[.12,.07,.05]);q.cutie(.75,7.60,0,0,.75,.025,.025,V,GRI);q.cutie(1.62,7.62,0,0,.30,.05,.12,V,[.42,.43,.44]);q.cutie(1.62,7.565,0,0,.22,.008,.09,V,[.95,.93,.85])});
  // lampă stradală cu corp plat, lumină alb rece: pe stâlp gri, sau numai brațul, prins de un stâlp de beton
  const cap=(q,y)=>{q.cutie(.72,y+.12,0,0,.72,.028,.028,V,GRI);q.cutie(1.5,y+.13,0,0,.34,.035,.13,V,[.30,.31,.32]);q.cutie(1.5,y+.085,0,0,.26,.012,.10,V,[.9,.93,.95])};
  nou('lampa_rece',20,q=>{q.cutie(0,.02,0,0,.18,.02,.18,V,GRI);q.strung(0,0,[[.09,0],[.085,2.6],[.065,2.65],[.05,8.25],[0,8.27]],10,V,GRI);cap(q,8.1)});
  nou('brat_rece',10,q=>{q.cutie(0,7.82,0,0,.16,.05,.2,V,GRI);for(const x of[.7,2.1])q.cutie(x,7.82,0,0,.7,.028,.028,V,GRI);q.cutie(2.9,7.83,0,0,.34,.035,.13,V,[.30,.31,.32]);q.cutie(2.9,7.785,0,0,.26,.012,.10,V,[.9,.93,.95])});
  // stâlp dublu din lemn înnegrit
  nou('stalp_negru',4,q=>{const l=[.055,.042,.034];for(const e of[-1,1])q.strung(e*.16,0,[[.13,0],[.10,7.4],[0,7.45]],9,V,l);for(const y of[1.6,4.4,6.9])q.cutie(0,y,0,0,.30,.05,.05,V,l);q.cutie(0,7.1,0,0,.06,.05,.6,V,l);for(const z of[-.5,0,.5])q.strung(0,z,[[.04,7.15],[.05,7.21],[0,7.28]],8,V,[.5,.48,.42])});
  // bancă de scânduri vișinii, cu spătar
  nou('banca_vis',24,q=>{for(const x of[-.72,.72]){q.cutie(x,.21,.15,0,.035,.21,.035,V,VIS);q.cutie(x,.44,-.20,0,.035,.44,.035,V,VIS);q.cutie(x,.40,-.02,0,.03,.03,.22,V,VIS)}for(const z of[-.10,.03,.16])q.cutie(0,.445,z,0,.9,.018,.055,V,VIS.map(v=>v*1.25));for(const y of[.62,.78])q.cutie(0,y,-.175,0,.9,.055,.016,V,VIS.map(v=>v*1.25))});
  // coș de gunoi din șipci vișinii
  nou('cos_vis',24,q=>{q.strung(0,0,[[.20,.06],[.20,.92],[.17,.92],[.17,.70],[0,.70]],12,V,[.05,.05,.05]);for(let i=0;i<14;i++){const a=i/14*6.2832;q.cutie(Math.cos(a)*.222,.5,-Math.sin(a)*.222,a+Math.PI/2,.040,.45,.012,V,VIS.map(v=>v*(1+.25*(i%3))))}for(const y of[.22,.80])q.strung(0,0,[[.238,y],[.238,y+.035]],14,V,N)});
  // suport de flori: stâlp negru cu patru brațe curbate și ghivece
  nou('suport_flori',16,q=>{q.strung(0,0,[[.16,0],[.16,.02],[.03,.05],[.024,1.12],[.04,1.15],[0,1.3]],8,V,N);for(let k=0;k<4;k++){const a=k*Math.PI/2+.4,c=Math.cos(a),s=-Math.sin(a);for(let i=0;i<6;i++){const t=(i+.5)/6,r=.04+.34*t,y=.86+.24*Math.sin(t*Math.PI*.8);q.cutie(c*r,y,s*r,a,.04,.011,.011,V,N)}const x=c*.38,z=s*.38;q.strung(x,z,[[.05,.88],[.09,1.04],[.10,1.05],[.07,1.05],[0,1.04]],9,V,[.42,.20,.12]);for(let i=0;i<7;i++){const b=i*2.4,r=.018*i;q.cutie(x+Math.cos(b)*r,1.08+.012*(i%3),z+Math.sin(b)*r,b,.032,.026,.028,V,i%3===2?[.10,.22,.05]:[[.75,.08,.16],[.85,.35,.05],[.62,.12,.45],[.9,.75,.12]][k])}}});
  // container de gunoi cu capac bombat
  nou('container',6,q=>{const v=[.045,.16,.07];q.cutie(0,.62,0,0,.60,.42,.46,V,v,{jos:1});q.cutie(0,1.06,0,0,.66,.03,.52,V,v.map(k=>k*1.2));q.cutie(0,1.13,0,0,.60,.05,.40,V,v.map(k=>k*.9));for(const x of[-.48,.48])for(const z of[-.36,.36])q.strung(x,z,[[.06,.02],[.09,.08],[.06,.16],[0,.17]],8,V,[.03,.03,.03]);for(const x of[-.66,.66])q.cutie(x,.86,0,0,.04,.03,.10,V,GRI)});
  // rastel roșu de biciclete
  nou('rastel',4,q=>{const r=[.55,.03,.03];for(const y of[.06,.62])q.cutie(0,y,0,0,1.25,.022,.022,V,r);for(let i=0;i<=8;i++)q.cutie(-1.2+i*.3,.34,0,0,.012,.28,.012,V,r);for(const x of[-1.25,1.25]){q.cutie(x,.31,0,0,.022,.31,.022,V,r);q.cutie(x,.025,0,0,.025,.025,.28,V,r)}});
  // stâlpișor negru cu inele roșu-alb
  nou('stalpisor_n',40,q=>{q.strung(0,0,[[.055,0],[.055,.62],[.057,.62],[.057,.70,V,[.62,.03,.03]],[.057,.78,V,[1,1,1]],[.057,.86,V,[.62,.03,.03]],[.04,.90],[0,.92]],10,V,N)});
  // trunchiuri vopsite: manșon colorat peste scoarță
  for(const [n,c] of Object.entries({vis:[.24,.03,.05],por:[.80,.22,.03],alb:[.035,.09,.34],roz:[.75,.25,.36],var:[.9,.9,.86]}))nou('trunchi_'+n,30,q=>q.strung(0,0,[[.30,-.1],[.262,.25],[.248,1.28]],14,V,c))}
