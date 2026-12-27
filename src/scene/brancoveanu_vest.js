// Strada Constantin Brâncoveanu, capătul de la Negru Vodă până la calea ferată, după fotografii: gardul cu bare și casa albă cu ferestre negre, academia de balet, inspectoratul galben cu fronton,
// casa gri din spatele porții vișinii, zidul alb cu poartă arcuită, oțetarii și nucul, vulcanizarea din colțul cu Mircea cel Bătrân și hala cu ferme roșii de lângă barieră. Strada merge pe v, u e spre răsărit.
import {S} from '../materiale.js';import {corp,latura} from '../fatade.js';import {DESENE,txt} from '../desene.js';import * as THREE from 'three';
import {loc,alea,dr,AZ} from './ghica.js';import {V,T,m,lat,casa,coama,ape} from './negru_voda.js';import {cutat} from './mircea.js';import {bare,st} from './horea.js';import {cut3,cos,panouri,pete,stratTufe} from './filipescu.js';
import {est,vest,plin,zid,tabla,casuta,benzi,gv,AL,LE,NE,B,TR} from './balcescu.js';import {inele,poarta,ALB} from './antonescu.js';import {zo,kerb,cutie,sorti,lamele,CR,PI} from './decembrie.js';
const V3K=THREE.Vector3,umple=(x,w,h,c)=>{x.fillStyle=c;x.fillRect(0,0,w,h)};
Object.assign(DESENE,{
  bv_isctr(x,w,h){umple(x,w,h,'#b9744c');x.fillStyle='#1d2f78';x.fillRect(w*.02,h*.78,w*.96,h*.2);x.beginPath();x.arc(w*.16,h*.42,h*.4,0,7);x.fill();x.fillStyle='#c9a23c';x.beginPath();x.arc(w*.16,h*.42,h*.27,0,7);x.fill();x.fillStyle='#8c2f28';x.fillRect(w*.13,h*.3,w*.06,h*.28);txt(x,'ISCTR',w*.64,h*.41,h*.66,'#e9e9ee',{lat:w*.68});txt(x,'ISCTR',w*.635,h*.4,h*.62,'#1d2f78',{lat:w*.66});txt(x,'INSPECTORATUL DE STAT PENTRU CONTROLUL ÎN TRANSPORTUL RUTIER',w*.5,h*.88,h*.1,'#eceef4',{lat:w*.92})},
  bv_balet(x,w,h){umple(x,w,h,'#6a1f26');txt(x,'BALLET ACADEMY',w*.5,h*.52,h*.62,'#d8c4c0',{lat:w*.9})},
  bv_art(x,w,h){umple(x,w,h,'#e6e4e0');txt(x,'ART CORE',w*.5,h*.82,h*.24,'#241f20',{lat:w*.94});x.strokeStyle='#241f20';x.lineWidth=h*.035;x.beginPath();x.moveTo(w*.52,h*.62);x.lineTo(w*.5,h*.3);x.lineTo(w*.62,h*.06);x.moveTo(w*.5,h*.3);x.lineTo(w*.36,h*.12);x.moveTo(w*.5,h*.45);x.lineTo(w*.7,h*.5);x.stroke();x.fillStyle='#241f20';x.beginPath();x.arc(w*.47,h*.2,h*.05,0,7);x.fill()},
  bv_vulcan(x,w,h){umple(x,w,h,'#d3d7da');txt(x,'VULCANIZARE AUTO',w*.5,h*.52,h*.8,'#1d2b45',{lat:w*.96})},
  bv_spal(x,w,h){umple(x,w,h,'#a7a04e');txt(x,'SPĂLĂTORIE AUTO',w*.54,h*.52,h*.6,'#a32a22',{lat:w*.84})},
  bv_spatii(x,w,h){umple(x,w,h,'#cfc4ba');['ÎNCHIRIEM','SPAȚII','COMERCIALE'].forEach((s,i)=>txt(x,s,w*.5,h*(.2+i*.3),h*.24,'#9c3a34',{lat:w*.88}))},
  bv_plazza(x,w,h){umple(x,w,h,'#8d2436');x.fillStyle='#4c5354';x.fillRect(0,0,w*.52,h*.3);x.fillRect(w*.08,h*.5,w*.34,h*.2);x.fillRect(w*.55,h*.02,w*.2,h*.12);txt(x,'CITY PLAZZA',w*.5,h*.47,h*.5,'#1c1b1e',{lat:w*.93});txt(x,'CITY PLAZZA',w*.495,h*.45,h*.48,'#d9cfae',{lat:w*.91});x.fillStyle='#4c5354';x.fillRect(w*.3,h*.36,w*.13,h*.2);x.fillRect(w*.02,h*.3,w*.05,h*.3);txt(x,'Alexandria',w*.8,h*.84,h*.2,'#e6dfd2',{lat:w*.34})},
  bv_mobila(x,w,h){umple(x,w,h,'#d8d4da');x.save();x.translate(w*.5,h*.6);x.rotate(-Math.PI/2);txt(x,'DEPOZITUL DE',0,-w*.26,w*.2,'#54607c',{lat:h*.6});txt(x,'MOBILĂ',0,w*.16,w*.46,'#8a5a86',{lat:h*.68});x.restore()},
  bv_intrare(x,w,h){umple(x,w,h,'#7c2420');txt(x,'INTRARE',w*.5,h*.52,h*.66,'#e8dcd8',{lat:w*.86})},
  bv_taverna(x,w,h){umple(x,w,h,'#d9dbdd');x.strokeStyle='#2a2a2c';x.lineWidth=h*.006;x.beginPath();x.ellipse(w*.5,h*.22,w*.36,h*.15,0,0,7);x.stroke();x.beginPath();x.ellipse(w*.5,h*.22,w*.33,h*.13,0,0,7);x.stroke();x.fillStyle='#2a2a2c';x.fillRect(w*.45,h*.13,w*.1,h*.03);x.beginPath();x.arc(w*.5,h*.12,w*.07,0,7);x.fill();txt(x,'La Taverna',w*.5,h*.24,h*.075,'#2a2a2c',{lat:w*.56});txt(x,'Events',w*.5,h*.47,h*.14,'#2a2a2c',{lat:w*.7});for(let i=0;i<6;i++){const a=w*(.1+i*.145);x.beginPath();x.moveTo(a+w*.06,h*.6);x.lineTo(a,h*.625);x.lineTo(a+w*.06,h*.65);x.fill()}x.fillStyle='#b3372f';x.beginPath();x.moveTo(w*.8,h*.7);x.lineTo(w*.98,h*.8);x.lineTo(w*.8,h*.93);x.fill();txt(x,'BALINEX',w*.42,h*.755,h*.09,'#b3372f',{lat:w*.72});x.fillStyle='#6a6e74';for(const a of[.1,.36,.6])x.fillRect(w*a,h*.83,w*.14,h*.11)}});
const seg=(Q,U)=>(a,b)=>U>0?est(Q,U,a,b):vest(Q,U,a,b),VI=[.27,.075,.085];
const pin=(z,Q,u,v,h,c,l=.17)=>cut3(z,Q,u,v,h/2,l,h/2,l,T,c);
// bară înclinată între două puncte de pe o față, la distanța o de perete
const diag=(z,K,u0,y0,u1,y1,o,g,c)=>{const l=Math.hypot(u1-u0,y1-y0),a=-(y1-y0)/l*g,b=(u1-u0)/l*g,p=(u,y)=>{const [x,q]=K.p(u,o);return new V3K(x,y,q)},A=p(u0-a,y0-b),C=p(u1-a,y1-b),D=p(u1+a,y1+b),E=p(u0+a,y0+b);z.quad(A,C,D,E,V,c);z.quad(E,D,C,A,V,c)};
// stâlp zăbrelit, ca la hala de lângă barieră
const ferma=(z,K,u,H,c)=>{for(const s of[-.42,.42]){K.cut(z,u+s,H/2,.62,.06,H/2,.06,V,c);K.cut(z,u+s,H/2,.1,.05,H/2,.05,V,m(c,.8))}for(let y=0,i=0;y<H-.4;y+=.85,i++){const e=i%2?.42:-.42;diag(z,K,u-e,y,u+e,Math.min(H,y+.85),.64,.035,m(c,.92));K.cut(z,u-.42,y+.4,.36,.03,.03,.26,V,m(c,.85))}};
// ================================================ gardul cu bare și casa albă cu ferestre negre; peste drum, academia de balet și casa somon
const A=loc(126,501),A1=[10.5,25,7.8,20.2],A2=[-26.7,-7.1,13.8,21.7],A3=[-27.8,-8.9,-3.6,7.9],NG=[.05,.05,.055];
casuta(7467,A,A1,5.9,[.80,.79,.75],[[[2,3.6,1,2.7,NG],[2,3.6,3.7,5.1,NG]],[[1.5,3.9,1,2.8,NG],[5.4,7,1,2.8,NG],[8.6,11.2,1,2.8,NG],[1.5,3.9,3.7,5.1,NG],[5.4,7,3.7,5.1,NG],[8.6,11.2,3.7,5.1,NG]],[],[]],2,[.30,.20,.17],'ape',(z,det,L)=>{const K=L[1];for(const u of[8,11.9])K.cut(z,u,2.95,.09,.05,2.95,.05,V,[.12,.12,.12]);K.cut(z,9.9,3.3,.25,.4,.28,.16,V,ALB)},{soclu:[.45,[.10,.10,.10]]});
casuta(7476,A,A2,3.4,[.30,.055,.07],[[],[],[],[[2,3.4,1,2.3,NG]]],1.9,[.16,.13,.27],'tabla',(z,det,L)=>{const K=L[0];K.cut(z,1.75,1.65,.03,1.5,1.2,.02,V,[.80,.79,.77]);K.cut(z,.95,1.65,.06,.42,.5,.02,V,NG);K.cut(z,2,1.4,.06,.3,.95,.02,V,NG);L[3].cut(z,L[3].w/2,1.7,.02,L[3].w/2-.5,1.15,.02,V,[.80,.79,.77]);L[3].cut(z,2.7,1.65,.05,.75,.7,.02,V,[.12,.05,.06]);L[3].cut(z,2.7,1.65,.07,.62,.56,.02,V,[.10,.13,.16])},{soclu:null});
casuta(7469,A,A3,3.7,[.72,.52,.42],[[],[],[[1,2,1,2.2,AL]],[[2.4,4.1,1,2.6,AL],[5.4,6.6,1,2.6,AL]]],1.8,[.45,.2,.16],'tabla');
const balet={id:'bv_balet',o:[126,501],az:AZ,inloc:[7468],faraFirme:['Frizeria Viostyle','Ady Expert Detailing'],goleste:[zo(0,10.6,-9,22),zo(0,-8.6,-9,22),dr(10,30,-9,7.6),dr(-19,-7,8,14)],garduri:[],faraStalpi:[-9,24],harta(D){inele(D,A,{7467:A1,7476:A2,7469:A3})},ziduri:[[10.4,10.8,-9,7.6],[-15.6,-10.2,13.5,13.9]],
  firme:[{pct:[[-7.35,13.7],[-10.3,13.7]],w:2.95,h:.34,y:2.92,d:'bv_balet'},{pct:[[-9.15,13.68],[-10.35,13.68]],w:1.2,h:1.7,y:.7,d:'bv_art'}],
  sol:[...benzi(10.5,4.8,7.6,22,[],'pamant','#7d6a50'),{m:'asfalt_vechi',h:.14,c:TR,p:dr(3.4,30,-9,7.6)},{m:'asfalt_vechi',h:.14,c:'#a59f95',p:dr(-8.8,-3.3,3.4,22)},{m:'pamant',h:.137,c:'#6b6152',p:dr(-8.8,-3.3,-9,3.4)},{m:'asfalt_vechi',h:.138,c:'#a59f95',p:dr(-16,-8.8,7.9,13.8)}],
  pomi:[[7,7.7,6.4,116],[7,6.8,12.4,72,1],[7,7,15.6,84,1],[16,16.4,4.8,52],[16,15.2,6.4,60],[1,20,5.6,44],[0,-7.4,2.6,112],[4,-8.2,-1.6,84],[4,-8.4,-4.8,80],[0,-6.8,15.6,82],[0,-6.4,19.2,84]],
  obiecte:[['logan',-6,6,90,1.02,.14,'#a80f18'],['stalp_b',-6.6,8.4],...gv(-8,-6,2.6,2),...stratTufe(-7.6,-4.4,-6,2,8,.5,alea(4328)),['semn_trecere',5.4,21,0]],
  anume({z,det}){const K=est(A,10.6,-9,7.5);bare(z,K,0,K.w,.1,2.45,VI,.13);K.cut(z,K.w/2,1.2,0,K.w/2,.02,.018,V,VI);for(const u of[.1,3.4,6.6,9.6,10.1,12.6,16.3])K.cut(z,u,1.25,0,.05,1.25,.05,V,VI);kerb(z,A,4.8,[[7.8,22]]);
    // poarta neagră și zăbrelele cu olane dintre cele două case
    const W=latura(A(-10.6,13.7),A(-15.4,13.7));cutat(z,latura(A(-10.5,13.6),A(-11.6,13.6)),2,NG,[],.12);W.cut(z,W.w/2+.6,.35,0,W.w/2-.6,.35,.1,T,[.66,.42,.3]);for(let u=1.2;u<W.w;u+=.28)for(const s of[-1,1])diag(z,W,u-.35*s,.7,u+.35*s,1.9,.05,.025,[.62,.42,.3]);for(let u=1.2;u<W.w;u+=.18)W.cut(z,u,1.97,0,.08,.06,.16,S.TIGLA2,[1,.45,.3])}};
// ================================================ inspectoratul galben cu fronton; peste drum, casa galbenă veche și gardul de beton
const C=loc(88,543),C1=[14,23.6,-17.5,.4],C2=[13.4,30.6,14.2,20.6],C3=[-26.2,-10.7,3.4,10.6],CI=[13.5,24,1.1,10.7];
casuta(7460,C,C2,3.2,[.80,.77,.69],[[[2,3.2,1.1,2.3,AL],[6,7.2,1.1,2.3,AL]],[[1.4,2.6,1,2.3,AL],[4,5.2,1,2.3,AL]],[],[]],1.9,[.22,.21,.23],'ape');
casuta(7484,C,C3,4,[.80,.62,.36],[[],[],[],[[1.8,3.3,1.5,2.8,[.42,.26,.14]]]],1.6,[.62,.38,.3],'ape',(z,det,L)=>{pete(det,L[3],1.3,[.62,.53,.42],alea(7484),130);const K=L[0];K.cut(z,K.w/2,2,.02,K.w/2,1.95,.02,T,[.80,.76,.64]);for(let u=.3;u<K.w;u+=2.5)K.cut(z,u,2,.05,.17,1.95,.05,T,[.82,.78,.68]);K.cut(z,K.w/2,3.65,.07,K.w/2,.12,.07,T,[.82,.78,.68]);cos(z,C,-18,7,5)},{soclu:[.55,[.55,.47,.38]]});
const isctr={id:'bv_isctr',o:[88,543],az:AZ,goleste:[zo(.8,12.8,-9,27),zo(.8,-10.2,-9,27),dr(12,24,.4,14)],garduri:[],faraStalpi:[-9,28],harta(D){inele(D,C,{7465:C1,7460:C2,7484:C3})},ziduri:[CI,[12.5,12.9,-9,5.4],[12.5,12.9,12.9,27],[-10.9,-10.5,-3.4,3.2],[-10.9,-10.5,11,27]],
  firme:[{pct:[[13.05,3.5],[13.05,7.1]],w:3.6,h:1.35,y:3.82,d:'bv_isctr'}],
  sol:[...benzi(12.6,4.3,-9,27,[[4.8,12.6]],'iarba'),{m:'beton',h:.139,p:dr(12.6,30,10.7,14.2)},...benzi(-10.7,-2.8,-9,27,[[-3.4,-.4]],'pamant','#8a7d64')],
  pomi:[[7,7.4,-3.4,104],[7,7.6,13,84,1],[7,7.4,19.4,76,1],[4,8,6.4,46],[0,-8.7,5.6,124],[4,-13,-1.4,88],[4,-15,-3,84],[5,-9,18,98]],
  obiecte:[['hatch',-6.7,1.4,4,1.04,.14,'#101114'],['pubela',12,12.7,90,1,.13],['stalp_b',5.8,24.6],['tufis',-7.3,12,30,1.7,.02],['tufis',-7.8,13.6,80,1.4,.02],...gv(-10.4,11.4,16.4,1.1),...stratTufe(-9.6,-4,-1,24,14,.35,alea(4118)),...stratTufe(9,12,13.4,25,10,.6,alea(4119))],
  anume({z,det}){const g=[.82,.62,.30],L=casa(z,det,C,CI,3.6,g,[[[1.6,2.8,1,2.3,AL]],[[2.7,5.6,1.35,3.05,AL],[6.8,8.4,.25,3,AL]],[],[]],{soclu:[.4,[.55,.45,.35]],corn:null});coama(z,C,CI,3.6,2.3,'u',[.40,.07,.10],[.62,.31,.17],.7);const K=L[1];K.cut(z,.15,1.8,.1,.06,1.8,.06,V,[.3,.16,.12]);K.cut(z,K.w/2,3.62,.05,K.w/2,.05,.05,V,[.32,.16,.1]);
    const E_=seg(C,12.7),br=[.20,.15,.13];for(const [a,b] of[[-9,-6],[-5.7,-2],[-1.7,2.2],[2.5,5.4]])plin(z,E_(a,b),1.7,br,{so:0,st:4,pas:.15,l:.065});for(const v of[-5.85,-1.85,2.35,5.5])pin(z,C,12.7,v,1.95,[.72,.62,.46]);
    const G=E_(5.6,12.5);bare(z,G,0,G.w,.12,2.45,[.10,.085,.08],.11);for(const u of[.05,3.4,5.6,G.w-.05])G.cut(z,u,1.25,0,.045,1.25,.045,V,[.1,.085,.08]);
    const F=E_(12.9,27);F.cut(z,F.w/2,.28,0,F.w/2,.28,.13,S.PIATRA,[.95,.86,.68]);for(let u=0,i=0;u<F.w-1;u+=2.35,i++){F.cut(z,u+.2,1,0,.2,1,.17,T,[.80,.77,.69]);if(i%3===1)F.cut(z,u+1.38,1.15,0,.98,.6,.09,T,[.80,.77,.69]);else for(let y=.75;y<1.8;y+=.24)F.cut(z,u+1.38,y,0,.98,.075,.02,V,[.10,.11,.13])}cutie(z,F,1.5,1.3);
    const W=vest(C,-10.7,-3.4,3.2),cb=[.47,.45,.40];panouri(z,W,1.6,2.2,cb,alea(4120));for(let u=.14;u<W.w;u+=.2)W.cut(z,u,1.86,0,.035,.26,.05,T,m(cb,1.08));W.cut(z,W.w/2,2.16,0,W.w/2,.05,.09,T,m(cb,1.1));
    const N=vest(C,-10.7,11,27);bare(z,N,0,5.4,.3,1.2,[.25,.42,.26],.12);N.cut(z,2.7,.15,0,2.7,.15,.12,T,[.7,.68,.62]);plin(z,vest(C,-10.7,11,21.4),1.7,[.24,.13,.10],{});kerb(z,C,4.3,[[-9,4.6],[12.8,27]]);kerb(z,C,-2.8,[[-9,-3.6],[-.2,27]])}};
// ================================================ poarta vișinie și casa gri cu tablă; peste drum, zidul alb cu porți arcuite și vilele cu acoperiș antracit
const F=loc(8,635),F1=[14.2,34,10.5,19.6],F2=[-41,-20.2,24.9,34.9],F3=[-37,-24.9,14.5,22.9],F4=[-37,-14.3,-5.8,1.2],GC=[.31,.285,.265];
casuta(7433,F,F1,4.1,GC,[[[1.8,3.2,1.2,2.7,AL],[7,8.4,1.2,2.7,AL],[11,12.4,1.2,2.7,AL]],[[2.2,3.6,1.2,2.7,AL],[5.6,7,1.2,2.7,AL]],[],[]],3,[.40,.40,.42],'tabla',(z,det,L)=>{for(const k of[0,1]){const K=L[k];K.cut(z,K.w/2,3.8,.09,K.w/2,.22,.09,T,m(GC,1.15));for(const u of k?[2.9,6.3]:[2.5,7.7,11.7]){for(const s of[-.85,.85])K.cut(z,u+s,1.95,.05,.12,.95,.05,T,[.56,.53,.48]);K.cut(z,u,2.95,.05,.97,.13,.06,T,[.56,.53,.48])}}for(let i=0;i<6;i++)L[0].cut(z,9.4,2.85+Math.sin((i+.5)/6*3.14)*.3,.25+i*.14,.8,.05,.09,V,[.42,.34,.24])});
casuta(7428,F,F2,6,[.82,.82,.81],[[[2,2.8,3.8,5.2,LE]],[[3,5,3.6,5.2,NG],[6.4,8.4,.8,2.4,NG]],[],[]],2.2,[.085,.09,.10],'ape',(z,det,L)=>{const K=L[1];K.cut(z,4,4.4,.03,1.6,1.5,.03,T,[.42,.41,.40]);K.cut(z,4,4.4,.07,1,.8,.02,V,NG)});
casuta(7429,F,F3,5.4,[.82,.82,.81],[[[1.6,2.6,3.4,4.8,NG]],[[1.4,3,3.3,4.8,NG]],[],[]],2.4,[.085,.09,.10],'ape');
casuta(7431,F,F4,3.3,[.62,.55,.45],[[],[],[[1.6,2.8,1.1,2.3,LE]],[[1.6,2.8,1.1,2.3,LE]]],2,[.85,.5,.36],'ape');
const visinie={id:'bv_visinie',o:[8,635],az:AZ,inloc:[7430],goleste:[zo(0,12.2,-9,27),zo(0,-12,-9,27),dr(12,14,-9,24)],garduri:[],faraStalpi:[-9,27],harta(D){inele(D,F,{7433:F1,7428:F2,7429:F3,7431:F4})},ziduri:[[11.9,12.3,-9,27],[-12.2,-11.8,-9,27]],
  sol:[...benzi(12.1,5,9.2,27,[],'iarba'),{m:'asfalt_vechi',h:.14,c:TR,p:dr(3.4,12.1,-9,9.2)},...benzi(-12,-4.8,3.4,27,[],'pamant','#8a7a58'),{m:'pamant',h:.139,c:'#a5917a',p:dr(-12,-3.4,-9,3.4)}],
  pomi:[[0,7.4,12.2,112],[4,7.6,19,92],[4,16,1,76],[4,18,5,84],[4,24,4,92],[14,-8.5,5.4,60],[14,-14.6,7.6,54],[4,-14.4,5.2,56],[4,-14,3,56],[5,-7.6,18.6,72]],
  obiecte:[['hatch',-8.6,1.4,182,1.02,.14,'#eceeee'],['stalp_b',6,20.6],...stratTufe(-10,-5.6,4.4,13,34,.6,alea(4093)),...stratTufe(5.6,10,10,24,22,.5,alea(4094))],
  anume({z,det}){const E_=seg(F,12.1),r=[.25,.045,.055],al=[.80,.79,.76];cutat(z,E_(-9,2.9),2.35,r,[],.17);for(const u of[3,6,9])E_(-9,2.9).cut(z,u,1.2,.05,.05,1.2,.04,V,m(r,.6));pin(z,F,12.1,3.1,2.35,[.72,.60,.46],.2);
    // poarta: jos tablă, sus șipci, cu ornamente rotunde pe muchie
    for(const [a,b] of[[3.4,5.8],[5.85,8.4],[8.5,10]]){const K=E_(a,b);cutat(z,K,.85,r,[],.4);for(let u=.06;u<K.w;u+=.12)K.cut(z,u,1.35,0,.045,.52,.012,V,m(r,.9));for(const y of[.08,.86,1.86])K.cut(z,K.w/2,y,.02,K.w/2,.03,.03,V,m(r,.7));for(const u of[.03,K.w-.03])K.cut(z,u,.98,.02,.035,.98,.035,V,m(r,.6));for(let u=.2;u<K.w-.1;u+=.42)K.cut(det,u,1.94,.02,.13,.045,.012,V,m(r,.8))}
    const P=E_(10,27);cutat(z,P,1.85,r,[],.17);{const [x,q]=F(11.75,10.5);cut3(z,F,11.75,10.5,1.35,.14,.36,.3,V,[.66,.67,.64]);z.strung(x,q,[[.03,.13],[.03,1]],6,V,[.7,.6,.2])}
    const W_=seg(F,-12),wl=W_(15.8,27);wl.cut(z,wl.w/2,.3,0,wl.w/2,.3,.13,T,al);for(let u=0;u<wl.w;u+=2.8){wl.cut(z,u+.2,1.1,0,.2,1.1,.18,T,al);if(u+2.8<wl.w)for(let y=.75;y<2.05;y+=.2)wl.cut(z,u+1.6,y,0,1.2,.07,.02,V,NG)}
    pin(z,F,-12,15.5,2.5,al,.26);poarta(z,W_(11.2,15.2),2.05,.42,NG,0,.1);const u0=W_(11.2,15.2);u0.cut(z,u0.w/2,1.05,-.03,u0.w/2,.95,.008,V,[.07,.075,.085]);pin(z,F,-12,10.95,2.65,al,.28);poarta(z,W_(9.7,10.7),2.15,.2,NG,0,.1);
    const Z=W_(3.9,9.6);zid(z,Z,2.45,al);Z.cut(z,Z.w/2,2.48,0,Z.w/2,.05,.17,T,m(al,1.05));for(const y of[.8,1.6])Z.cut(det,Z.w/2,y,.122,Z.w/2,.008,.004,T,m(al,.8));Z.cut(z,5.2,1.7,.14,.12,.17,.015,V,[.6,.08,.08]);pin(z,F,-12,3.7,2.85,al,.27);
    const br=[.42,.26,.17],G=W_(-.5,3.4);for(let y=.2;y<2.15;y+=.17)G.cut(z,G.w/2,y,0,G.w/2,.065,.02,V,br);for(const u of[.04,1.35,2.65,G.w-.04])G.cut(z,u,1.1,.02,.05,1.12,.035,V,[.06,.055,.055]);pin(z,F,-12,-.8,2.3,al,.27);zid(z,W_(-9,-1),1.9,[.66,.60,.50]);
    kerb(z,F,5,[[9.4,27]],PI);kerb(z,F,-4.8,[[3.6,27]]);cut3(z,F,-8,3.5,.1,3.2,.09,.09,B,[.9,.3,.24])}};
// ================================================ oțetarii din fața casei cu olane; peste drum, nucul mare și gardul de șipci albe
const G=loc(-34,679),G1=[14.6,39,.2,6.6],G2=[-30,-14.6,4,10],G3=[-30,-14.4,-7,0];
casuta(8279,G,G1,3.2,[.55,.44,.30],[[],[[2.2,3.6,1,2.3,LE]],[],[]],2.3,[.62,.42,.33],'ape',(z,det,L)=>{cos(z,G,18,2.4,4.4);L[0].cut(z,3,2.5,.5,1.3,.03,.5,V,[.55,.58,.6])},{soclu:[.5,[.36,.16,.13]]});
corp[8282]=(z,det)=>{const g=[.55,.51,.42],L=casa(z,det,G,G2,3,g,[[],[],[],[[2.4,3.4,1.1,2.2,AL]]],{corn:null});coama(z,G,G2,3,1.9,'u',[.46,.4,.36],g,.5);pete(det,L[3],2.6,g,alea(8282),40)};
casuta(7425,G,G3,3.2,[.80,.56,.24],[[],[],[[1.2,2.6,1,2.4,LE]],[[1.2,2.6,1,2.4,LE],[4.4,5.6,1,2.4,LE]]],2,[.52,.34,.28],'ape',(z,det,L)=>{for(const u of[3,4])L[3].cut(z,u,1.5,.5,.12,1.5,.12,T,[.85,.8,.68])});
const otetar={id:'bv_otetar',o:[-34,679],az:AZ,goleste:[zo(2.3,12.2,-9,28),zo(2.3,-12.7,-9,28),dr(-17,-12,-8,4)],garduri:[],faraStalpi:[-9,28],harta(D){inele(D,G,{8279:G1,8282:G2,7425:G3})},ziduri:[[12,12.4,-9,11.8],[-12.9,-12.5,-9,28]],
  sol:[...benzi(12.2,6,-9,28,[[-8.6,-.8],[6.8,9.6]],'pamant','#6b5a45'),...benzi(-12.7,-1.6,-9,28,[[-3.4,2.8]],'pamant','#7c6a4c')],
  pomi:[[4,9.8,1.6,60],[4,9.6,4,64],[4,10.2,6.2,58],[0,8.2,11.6,98,1],[4,8.6,18.6,88],[5,-7,8.8,118,1],[4,-8.4,6,80],[4,-8.8,9.6,84],[4,-7,4.4,66],[5,-7.4,16,92],[4,-14,-3,74],[4,18,-4,84]],
  obiecte:[['hatch',7,22.4,90,1,.14,'#e4e6e8'],['stalp_l',26,9.6],...[[8.4,.6],[8.8,2.2],[8.2,3.6],[8.9,5],[10.6,.4],[10.8,3.2]].map(([u,v],i)=>['tufis',u,v,i*53,2.6+i%3*.35,.02]),...Array.from({length:16},(_,i)=>['iris',7+i%3*.7,i<8?-.6+i*.35:8.8+i*.42,i*47,1.4,.02]),...stratTufe(-10.4,-4,3.4,10,22,1.5,alea(4095)),...Array.from({length:6},(_,i)=>['iris',-5-i%3*.8,9.6+i*.4,i*40,1.3,.02])],
  anume({z,det}){const E_=seg(G,12.2),W_=seg(G,-12.7),vi=[.23,.045,.05],r=alea(4096);plin(z,E_(-9,-1.1),1.75,[.10,.30,.17],{so:.25,cs:[.12,.28,.18],pas:.14,l:.045});pin(z,G,12.2,-.9,2,[.42,.40,.36]);cutat(z,E_(-.7,11.8),1.9,vi,[],.17);zid(z,E_(20.2,22.2),1.8,[.5,.46,.4]);
    // spicele roșii ale oțetarilor
    for(let i=0;i<34;i++){const [x,q]=G(7.8+r()*3.2,.2+r()*6.4),y=2.35+r()*.9;z.strung(x,q,[[.02,y-.1],[.055,y],[.04,y+.14],[0,y+.24]],5,V,m([.34,.05,.06],.8+r()*.5))}
    const al=[.70,.68,.64],K=W_(1.4,12);for(let u=.08;u<K.w;u+=.19)K.cut(z,u,1.06+r()*.05,0,.075,.93,.014,V,m(al,.8+r()*.3));for(const y of[.5,1.6])K.cut(z,K.w/2,y,-.04,K.w/2,.04,.02,V,m(al,.7));pin(z,G,-12.7,1.2,2.1,[.74,.71,.66],.17);
    const cr=[.72,.60,.42],P=W_(-1.6,1);P.cut(z,P.w/2,.5,0,P.w/2,.42,.02,V,cr);bare(z,P,0,P.w,.9,1.85,cr,.11);for(const u of[.03,P.w/2,P.w-.03])P.cut(z,u,.98,.02,.035,.95,.03,V,m(cr,.9));for(const s of[-1,1])for(const u of[P.w*.25,P.w*.75])diag(z,P,u-s*.5,.15,u+s*.5,.85,.04,.02,m(cr,.8));pin(z,G,-12.7,-1.8,2.1,cr,.17);zid(z,W_(-9,-2),1.6,[.62,.5,.34]);plin(z,W_(12.2,28),1.7,[.26,.12,.09],{});
    kerb(z,G,6,[[-.6,6.6],[9.8,28]],PI);kerb(z,G,-1.6,[[3,28]])}};
// ================================================ vulcanizarea și spălătoria din colțul cu Mircea cel Bătrân; gardul roșu și cel de scânduri vechi
const H=loc(-73,726),H1=[-30.5,-12,22.5,30];
corp[8301]=(z,det)=>{const g=[.56,.58,.61],bl=[.06,.15,.34],L=lat(H,H1),K=L[0];for(const k of L.slice(1))cutat(z,k,4.1,g,[],.3);const O=[[.7,4.2],[5.8,8],[10.2,13],[14.2,17]];cutat(z,K,4.1,g,O.map(([a,b])=>[a,b,0,3.1]),.3);for(const [a,b] of O){K.pan(z,a,b,-.12,.05,3.1,V,[.025,.027,.03],[.05,.05,.055]);for(const u of[a-.1,b+.1])K.cut(z,u,1.6,.05,.1,1.6,.07,V,bl)}K.cut(z,K.w/2,3.2,.05,K.w/2,.09,.07,V,bl);
  // porțile deschise și cauciucurile stivuite
  for(const u of[10.4,12.9])K.cut(z,u,1.45,.75,.03,1.4,.7,V,[.68,.70,.70]);for(const [u,n] of[[1.4,6],[2.1,5],[3.5,6],[6.4,5],[7.4,6]]){const [x,q]=K.p(u,.35);for(let i=0;i<n;i++)z.strung(x,q,[[.17,.15+i*.21],[.3,.14+i*.21],[.31,.32+i*.21],[.17,.33+i*.21]],10,V,[.035,.035,.04])}tabla(z,H,H1,4.1,.7,[.6,.6,.62],.4)};
const vulcan={id:'bv_vulcan',o:[-73,726],az:AZ,goleste:[zo(0,12.6,-9,8.4),zo(0,-12,-9,8.4),dr(11,30,2.6,9.6),dr(-32,-5,16.8,22.4)],garduri:[],faraStalpi:[-9,8.6],harta(D){inele(D,H,{8301:H1})},ziduri:[[12.4,12.8,-9,3],[-12.2,-11.8,-9,3.2]],
  firme:[{pct:[[-14,22.32],[-20.1,22.32]],w:6.1,h:.72,y:3.32,d:'bv_vulcan'},{pct:[[-23.2,22.32],[-28.2,22.32]],w:5,h:.6,y:3.36,d:'bv_spal'}],
  sol:[...benzi(12.6,4.2,-9,8.4,[],'iarba'),...benzi(-12,-4.2,-9,4.6,[],'iarba'),{m:'asfalt_vechi',h:.139,c:'#b9b4a8',p:dr(-12,-4,4.6,8.4)},{m:'pamant',h:.139,c:'#8d7c62',p:dr(5,9.6,2,8.4)},{m:'asfalt_vechi',h:.139,c:'#aaa59b',p:dr(-32,-5,16.6,22.5)}],
  pomi:[[14,13.8,4.9,66],[4,12.9,5.9,74],[4,14.4,1.4,62],[12,-13.8,1.8,112],[12,-14.2,-2.6,104],[4,15.6,19.6,64],[4,13.2,20.4,70],[4,10.6,20,66],[4,8.6,20.8,62]],
  obiecte:[['stalp_b',6.3,4],['stalp_b',5.85,4.3],['stalp_l',15.4,7.4],['stalp_b',-10.6,3.9],['sedan',-9,19.6,8,1,.14,'#eceeee'],...Array.from({length:18},(_,i)=>['iris',-13-i%6*.55,7.3+(i/6|0)*.5,i*61,1.5,.02]),...stratTufe(9,17,18.4,21.6,16,2.2,alea(4102)),...stratTufe(12.8,15,3.4,7.6,9,1.9,alea(4103)),...stratTufe(5,9,-6,7,12,.3,alea(4100)),...stratTufe(-10,-5,-8,3,14,.35,alea(4101))],
  anume({z,det}){const K=est(H,12.6,-9,3);sorti(z,K,2.15,[.30,.19,.18],4100);const W=vest(H,-12,-9,3.2);cutat(z,W,2.25,[.62,.03,.055],[],.17);W.cut(z,W.w/2,.12,0,W.w/2,.12,.13,T,[.5,.47,.42]);
    // plăcuțele galbene de avertizare de pe stâlpi
    for(let y=.9;y<8;y+=1.25)cut3(z,H,6.07,4.15,y,.2,.16,.1,B,[.52,.5,.46]);for(const [u,v] of[[6.3,4],[-10.6,3.9]])for(const y of[1,2.1])cut3(z,H,u,v,y,.19,.26,.19,V,y>2?[.72,.50,.05]:[.66,.47,.08]);kerb(z,H,4.2,[[-9,6.6]],PI);kerb(z,H,-4.2,[[-9,5]])}};
// ================================================ hala cu ferme roșii de lângă calea ferată; peste drum, câmpul cu panou și stâlpi de beton
const I=loc(-112,771),I1=[15.2,114.9,3,27.9],RF=[.40,.10,.085];
corp[8292]=(z,det)=>{const w=[.80,.80,.79],L=casa(z,det,I,I1,9.3,w,[[],[],[],[]],{soclu:null,corn:null}),K=L[1];tabla(z,I,I1,9.3,.5,[.6,.6,.6],.15);
  for(const k of L){k.cut(z,k.w/2,4.62,.04,k.w/2,.09,.05,V,[.42,.24,.15]);k.cut(z,k.w/2,9.25,.08,k.w/2,.1,.1,V,[.45,.3,.27])}
  K.cut(z,19.4,7,.03,5.4,2.3,.03,V,[.36,.06,.065]);for(let u=14.4;u<24.6;u+=1.2)K.cut(z,u,7,.07,.02,2.25,.01,V,[.26,.04,.045]);
  const geamuri=(a,b,n)=>{K.pan(z,a,b,.04,1,4.35,V,[.16,.22,.32],[.07,.10,.16]);const l=(b-a)/n;for(let i=0;i<=n;i++)K.cut(z,a+i*l,2.7,.08,i%2?.05:.12,1.72,.06,V,i%2?[.10,.16,.36]:w);for(const y of[1,2.6,4.35])K.cut(z,(a+b)/2,y,.08,(b-a)/2+.1,y===2.6?.12:.07,.06,V,w)};geamuri(3.5,8.7,8);geamuri(11.6,13.9,4);
  K.pan(z,14.9,17,.04,.1,2.9,V,[.10,.12,.14],[.05,.06,.07]);for(const u of[14.9,15.95,17])K.cut(z,u,1.5,.07,.05,1.45,.05,V,[.75,.75,.73]);K.cut(z,14.3,2.9,.22,.38,.28,.16,V,ALB);K.cut(z,19.6,3.85,.9,5,.12,.9,V,[.13,.06,.06]);
  for(let j=0;j<16;j++)for(let i=0;i<14;i++)K.cut(det,17.4+i*.5+(j%2)*.25,.18+j*.22,.03,.235,.095,.02,S.CARAMIDA,[.30,.17,.14]);for(const u of[.6,10.2,14.4,20.1,24.4])ferma(z,K,u,9.5,RF);for(let u=3;u<L[0].w;u+=9)ferma(z,L[0],u,9.5,RF);
  K.cut(z,.6,7.4,.3,.3,1.6,.04,V,[.10,.17,.40])};
const PN=[[-6.6,8.5],[-8,7.5]];
const bariera={id:'bv_bariera',o:[-112,771],az:AZ,inloc:[8295,8299],faraFirme:['Taverna Viilor'],goleste:[dr(2.4,14.8,-13,27),dr(11,22,-24,-14),dr(-24,-5,-4,28)],garduri:[],faraStalpi:[-4,28],harta(D){inele(D,I,{8292:I1})},ziduri:[[11.8,12.8,2,14.4],[5.4,5.8,7.8,15],[-8.1,-6.5,7.4,8.6],[-21,-15,22.5,28],[13.6,18.6,-21,-17.2],[4.4,5.8,14.6,15.2]],
  firme:[{pct:[[6.7,15.45],[.8,16.85]],w:6,h:1.9,y:4.95,d:'bv_plazza'},{pct:[[5.75,14.75],[4.45,15.05]],w:1.33,h:4.7,y:.25,d:'bv_mobila'},{pct:PN,w:1.72,h:2.9,y:.62,d:'bv_taverna'},{pct:[[15.02,4.7],[15.02,6.9]],w:2.2,h:1.8,y:2.35,d:'bv_spatii'},{pct:[[15.05,18.0],[15.05,20.0]],w:2,h:.5,y:3.05,d:'bv_intrare'}],
  sol:[{m:'pamant',h:.137,c:'#75695a',p:dr(2.6,15.2,-3.6,27)},{m:'iarba',h:.139,p:dr(11.4,15.2,1.4,15)},{m:'beton',h:.139,p:dr(9,15.2,17.4,21)},{m:'iarba',h:.137,p:dr(-24,-6,-3.6,20)},{m:'pamant',h:.136,c:'#a3906c',p:dr(-24,-4.6,-3.6,28)}],
  pomi:[[15,10.4,21.6,86],[15,8.4,18.6,66],[16,16.4,.6,96],[16,18.4,1,90],[5,10,-21.4,84],[4,22,-21,92],[4,12,-25,96],[1,-13,27,56]],
  obiecte:[...gv(12.3,1.6,14.4,1.25),['tufis',10.4,19,20,1.6,.02],['tufis',11,17.4,70,1.3,.02],['stalp_l',-10.9,4.5],['duba',-11.4,21,60,1,.14,'#eceeee'],['sedan',-8.4,24.4,40,1,.14,'#15161a'],['break_',-14,15,86,1,.14,'#a9adb0'],...stratTufe(-15,-6,-2,14,16,.3,alea(4097))],
  anume({z,det}){const be=[.62,.58,.50];
    // panoul de reclamă, văzut din spate alb, pe patru picioare
    const N=latura(I(...PN[0]),I(...PN[1]));N.cut(z,N.w/2,2.07,-.06,N.w/2+.03,1.48,.04,V,[.78,.79,.8]);for(const u of[.06,.62,1.1,N.w-.06])N.cut(z,u,1.7,-.12,.03,1.7,.03,V,[.6,.6,.6]);
    // stâlpișorii de beton rămași de la vechiul gard
    const s=(u,v,h,l=.11,c=be)=>{cut3(z,I,u,v,h/2+.1,l,h/2,l,B,c);cut3(z,I,u,v,h*.72,l+.004,.04,l+.004,B,m(c,.5))};for(const [a,e,h] of[[255,14.5,1],[261,15.2,.55],[264,16.5,1.15],[271.5,17,.75],[278,18,1.3]]){const r=2.5/Math.tan(e*Math.PI/180),d=(a-131.68)*Math.PI/180;s(r*Math.cos(d),r*Math.sin(d),h)}s(7,3.8,.75,.16);s(7.6,-1.4,.7,.14);
    // bara roșu cu alb dintre stâlpi și țărușul de lemn
    for(const v of[8,11.4,14.8])cut3(z,I,5.6,v,.65,.13,.55,.13,B,v===11.4?be:[.34,.13,.10]);for(const y of[.55,.95])for(let i=0;i<9;i++)cut3(z,I,5.44,8.4+i*.76,y,.03,.045,.38,V,i%2?[.82,.80,.78]:[.60,.07,.06]);cut3(z,I,5.75,8,1.55,.07,1.45,.07,V,[.62,.40,.16]);
    // totemul City Plazza, cu panoul de sus ros de vânt
    {const k=latura(I(6.7,15.5),I(.8,16.9));k.cut(z,k.w/2,5.9,-.14,k.w/2+.04,.99,.1,V,[.3,.32,.33]);for(const u of[2.1,3.9])diag(z,k,2.1,4.2,u===2.1?.4:5.6,4.95,-.12,.04,[.4,.12,.1]);const q=latura(I(5.75,14.8),I(4.45,15.1));q.cut(z,q.w/2,2.7,-.14,q.w/2+.02,2.65,.12,V,[.72,.72,.74])}
    // cabina acarului, albă, cu ușă și două ferestre, peste linii
    const cb=[13.6,18.6,-21,-17.2],lc=casa(z,det,I,cb,2.8,[.82,.83,.84],[[],[],[[.6,1.5,.35,2.35,AL],[2.2,3.2,1,2.2,[.30,.15,.10]],[3.6,4.4,1,2.2,AL]],[[1.2,2.2,1,2.2,AL]]],{soclu:[.35,[.12,.12,.12]],corn:null});void lc;cut3(z,I,16.1,-19.1,2.9,2.95,.08,2.35,B,[.36,.31,.28]);cos(z,I,17,-19.6,3.3);
    // proptea stâlpului de lemn, grămada de pietriș și hala verde din fund
    const P=latura(I(-10.8,4.5),I(-11.3,2.6));diag(z,P,.1,7.6,P.w,.1,0,.1,[.17,.11,.08]);{const [x,q]=I(-11.6,9.6);z.strung(x,q,[[1.7,.12],[1.1,.55],[.4,.8],[0,.86]],11,B,[.5,.49,.46])}
    for(const k of lat(I,[-21,-15,22.5,28]))cutat(z,k,2.8,[.05,.13,.11],[],.3);tabla(z,I,[-21,-15,22.5,28],2.8,.3,[.2,.28,.26],.2)}};
export const brancoveanuVest=[balet,isctr,visinie,otetar,vulcan,bariera];
