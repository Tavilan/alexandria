// Strada Mircea cel Bătrân și strada Viitorului, după fotografii: magazia cu fronton de OSB, câmpul de lângă calea ferată, depozitul cu rampă, spălătoria,
// depozitul de legume, curtea cu marmură, halele gri, centrala termică, casa portocalie cu turn, vila albă cu streașină roșie și casa cu romburi.
import {S} from '../materiale.js';import {corp,latura,aer} from '../fatade.js';import {zidGol,geam} from '../scena.js';import {DESENE,txt} from '../desene.js';
import {loc,alea,inel,dr,doua,V3,ANG,AZ} from './ghica.js';import {V,T,m,lat,ape,coama,casa,sir,col} from './negru_voda.js';
export const cont=(Q,[a,b,c,d])=>inel([[a,c],[b,c],[b,d],[a,d]].map(p=>Q(...p))),r_=(x,a,b,w,h,c)=>{x.fillStyle=c;x.fillRect(a,b,w,h)};
// tablă cutată pe un perete, cu goluri [u0,u1,y0,y1]
export const cutat=(z,K,H,c,G=[],pas=.4,y0=0)=>{const n=Math.round(K.w/pas),l=K.w/n;for(let i=0;i<n;i++){const u=(i+.5)*l,g=G.filter(q=>u>q[0]&&u<q[1]).sort((a,b)=>a[2]-b[2]),e=i%2?.03:0,k=m(c,i%2?1.06:.86);let y=y0;for(const q of [...g,[0,0,H,H]]){if(q[2]-y>.03)K.cut(z,u,(y+q[2])/2,e-.03,l/2+.004,(q[2]-y)/2,.03,V,k);y=q[3]}}};
export const rulou=(z,K,[a,b,y0,y1],c)=>{K.pan(z,a,b,-.1,y0,y1,V,m(c,.8),c);for(let y=y0+.2;y<y1;y+=.24)K.cut(z,(a+b)/2,y,-.08,(b-a)/2,.018,.02,V,m(c,.6))};
const grila=(z,det,K,[a,b,y0,y1],nu,ny,c)=>{K.pan(z,a,b,-.1,y0,y1,V,[.10,.13,.16],[.20,.27,.33]);for(let i=0;i<=nu;i++)K.cut(det,a+(b-a)*i/nu,(y0+y1)/2,-.06,.045,(y1-y0)/2,.04,V,c);for(let i=0;i<=ny;i++)K.cut(det,(a+b)/2,y0+(y1-y0)*i/ny,-.06,(b-a)/2,.045,.04,V,c)};
// smocuri de iarbă uscată, înalte până la brâu
export const fan=(z,Q,P,r,cul=[[.86,.64,.32],[.95,.74,.40],[.70,.50,.24],[.46,.47,.18]])=>{for(const [u,v,k] of P){const c=cul[r()*cul.length|0];for(let i=0;i<9;i++){const a=r()*6.28,l=.10+r()*.6,x=u+Math.cos(a)*l*k,y=v+Math.sin(a)*l*k,b=r()*6.28,w=.012+r()*.022,h=(.45+r()*.6)*k,t=[Math.cos(a)*.22*k,Math.sin(a)*.22*k],p=(s,e,o)=>V3(Q(x+Math.cos(b)*w*s+t[0]*e,y+Math.sin(b)*w*s+t[1]*e),.1+o),A=p(-1,0,0),B=p(1,0,0),C=p(.35,1,h),D=p(-.35,1,h);z.quad(A,B,C,D,V,c);}}};
const paleti=(z,p,n,a=ANG,c=[.55,.38,.20])=>{for(let i=0;i<n;i++){const y=.14+i*.15;for(const e of[-.42,-.21,0,.21,.42])z.cutie(p[0]-Math.sin(a)*e,y+.05,p[1]-Math.cos(a)*e,a,.6,.012,.07,V,m(c,.85+((i*7+e*10)%3)*.1));for(const e of[-.5,0,.5])z.cutie(p[0]+Math.cos(a)*e,y,p[1]-Math.sin(a)*e,a,.045,.045,.48,V,m(c,.7))}};
Object.assign(DESENE,{
  depozit_a(x,w,h){leg(x,w,h);txt(x,'DEPOZITUL',w*.46,h*.36,h*.30,'#c2562e',{lat:w*.62});txt(x,'DE LEGUME ȘI FRUCTE',w*.46,h*.62,h*.15,'#5a5a56',{lat:w*.58});viva(x,w*.87,h*.36,h*.3)},
  depozit_b(x,w,h){leg(x,w,h);txt(x,'DEPOZITUL',w*.5,h*.28,h*.22,'#c2562e',{lat:w*.86});txt(x,'DE LEGUME ȘI FRUCTE',w*.5,h*.46,h*.10,'#5a5a56',{lat:w*.8});viva(x,w*.5,h*.66,h*.22)},
  sens(x,w,h){x.clearRect(0,0,w,h);x.fillStyle='#1f5fc0';x.beginPath();x.arc(w/2,h/2,w*.48,0,7);x.fill();r_(x,w*.44,h*.34,w*.12,h*.42,'#fff');x.beginPath();x.moveTo(w*.5,h*.16);x.lineTo(w*.7,h*.42);x.lineTo(w*.3,h*.42);x.fill()}
});
function viva(x,a,b,l){x.strokeStyle='#c2562e';x.lineWidth=l*.05;x.beginPath();x.ellipse(a,b,l*.8,l*.46,0,0,7);x.stroke();txt(x,'VIVA',a,b,l*.46,'#c2562e')}
function leg(x,w,h){r_(x,0,0,w,h,'#e6e0d6');for(let i=0;i<46;i++){const e=i%2,q=(i*.6180)%1,a=e?w*q:w*(q<.5?q*.36:1-(1-q)*.36),b=e?h*(.90+((i*37)%7)*.012):h*(((i*37)%50)/50);if(!e&&b>h*.3&&b<h*.6)continue;x.fillStyle=['#d8a4a8','#8fa06a','#c9b45a','#b8787e','#7f9a78','#d9c3c0'][i%6];x.beginPath();x.arc(a,b,h*(.035+((i*13)%5)*.010),0,7);x.fill()}}
// ================================================ magazia cu fronton de OSB
const A=loc(-1212,-237),MG=[-1.6,5.4,-24,-7.6];
corp[2623]=(z,det)=>{const H=3.1,h=2.4,G=[.30,.30,.30],F=casa(z,det,A,MG,H,G,[],{corn:null,soclu:[.25,[.24,.24,.24]]})[2],r=alea(2623);coama(z,A,MG,H,h,'v',[.42,.36,.33],[.40,.18,.05],.35,S.TIGLA2,[.3,.2,.12],[.10,.08,.07]);for(let i=0;i<26;i++)F.cut(det,r()*(F.w-1)+.5,.3+r()*2.5,.004,.2+r()*.7,.02+r()*.12,.006,T,m(G,.86+r()*.3));F.cut(det,F.w/2,H+1.2,.014,.012,1.1,.006,V,[.26,.15,.06]);F.cut(det,F.w/2,H+.95,.014,1.9,.012,.006,V,[.26,.15,.06]);F.cut(z,F.w/2,H-.04,.03,F.w/2,.05,.04,V,[.30,.18,.08])};
const magazie={id:'mb_magazie',o:[-1212,-237],az:AZ,goleste:[dr(-24,16,-8.6,-2.6),dr(-26,30,3.6,9)],garduri:[],ziduri:[[-23,-1.8,-6.9,-6.6],[5.6,16,-7.6,-7.4]],sol:[{m:'asfalt_vechi',h:.13,c:'#c4beb2',p:dr(-2.4,7.2,-7.6,-6)}],pomi:[[4,-19.5,-6.2,48]],obiecte:[['tufis_alb',-3.4,-5.9,0,.5,.02],['sedan',-13.6,-4.2,2,1,.02,'#16181d'],['tufis',-9,-6,40,.6,.02],['tufis',-14,-6.1,120,.5,.02]],
  harta(D){D.b[2623][5]=cont(A,MG)},
  anume({z,det}){const F=latura(A(-23,-6.7),A(-3.6,-6.7)),BE=[.72,.60,.50],PO=[.55,.12,.03];F.cut(z,F.w/2,.42,0,F.w/2,.42,.1,T,BE);for(let u=0;u<=F.w+.1;u+=2.42){const q=Math.min(F.w-.15,Math.max(.15,u));F.cut(z,q,.98,0,.17,.98,.17,T,BE);F.cut(det,q,1.99,0,.22,.04,.22,T,m(BE,1.1))}
    for(let i=0;i<8;i++){const a=i*2.42+.2,n=11;for(let k=0;k<n;k++){const f=(k+.5)/n,t=1.45+.32*Math.sin(f*Math.PI);F.cut(z,a+f*2.02,(.84+t)/2,0,.088,(t-.84)/2,.015,V,m(PO,.85+(k%3)*.12))}}
    const G=latura(A(-3.5,-6.7),A(-1.7,-6.7));for(let u=.07;u<G.w;u+=.13)G.cut(z,u,.95,0,.055,.93+(u*7%1)*.05,.015,V,m([.13,.10,.08],.8+(u*31%1)*.5));const R=latura(A(5.6,-7.5),A(11,-7.5));cutat(z,R,2,[.42,.02,.05],[],.3);cutat(z,latura(A(11,-7.5),A(16,-7.5)),1.9,[.24,.25,.27],[],.34)}};
// ================================================ câmpul uscat dintre stradă și calea ferată, pe bucăți de o sută de metri
const camp=[0,1,2,3,4].map(i=>{const x=-1150+i*75.7,zz=-183+i*65.3,Q=loc(x,zz),ok=u=>i!==2||u<-28||u>-8;return{id:'mb_camp'+i,o:[x,zz],az:AZ,goleste:i===2?[dr(-50,-28,3.4,16),dr(-8,50,3.4,16)]:[dr(-50,50,3.4,16)],garduri:[],sol:(i===2?[[-50,-28],[-8,50]]:[[-50,50]]).map(([a,b])=>({m:'pamant',c:'#b99f68',h:.07,p:[[a,4],[b,4],[b,15.6],[a,15.6]]})),pomi:[[5,-34+i*3,13,62],[4,24-i*5,12,58]],obiecte:[-40,-33,14,33].map((u,k)=>['tufis',u+i*2-4,9+k%3*2,k*70,.9+k%2*.4,.02]),
  anume({det}){const r=alea(40+i),P=[];for(let k=0;k<1500;k++){const u=-50+r()*100;if(ok(u))P.push([u,4.6+Math.pow(r(),1.3)*11,.6+r()*.75])}fan(det,Q,P,r)}}});
// ================================================ depozitul cu rampă, spălătoria roșie și curtea pavată cu piatră
const B=loc(-142,683),DP=[-21,11.4,16,30],SP=[3.2,9.6,-25.5,-10.2];
corp[8311]=(z,det)=>{const c=[.17,.22,.33],F=casa(z,det,B,DP,6.1,c,[],{corn:null,soclu:null})[0],w=F.w,GR=[.55,.55,.53],r=alea(8311);
  F.cut(z,w*.86,3.6,.03,w*.14,2.5,.04,T,[.33,.24,.21]);for(const [a,b,y0,y1] of[[2.2,4.2,2.3,4],[4.5,6.2,2.3,4],[19,20.6,1.4,3.4]])F.cut(z,(a+b)/2,(y0+y1)/2,.05,(b-a)/2,(y1-y0)/2,.02,T,[.74,.74,.72]);for(const u of[24.6,26.6]){F.cut(z,u,4.6,.04,.75,.45,.03,V,[.07,.09,.11]);for(const e of[-.75,0,.75])F.cut(det,u+e,4.6,.08,.04,.47,.02,V,[.8,.8,.78])}for(const u of[9.4,17.2,31])aer(z,det,F,u,4.3,.02,r);
  // rampa de încărcare cu muchie roșie, copertina de beton cu grinzi, scara cu balustradă
  F.cut(z,w/2-.6,.55,1.3,w/2-.9,.55,1.3,S.BETON,[.75,.74,.71]);F.cut(z,w/2-.6,1.03,2.63,w/2-.9,.09,.03,V,[.50,.10,.06]);for(let u=2;u<w-2;u+=2.9)F.cut(det,u,.5,2.64,.10,.42,.04,V,[.03,.03,.035]);
  F.cut(z,w/2,5.85,1.35,w/2+.5,.12,1.55,S.BETON,[1.1,1.08,1.02],{jos:1});for(let u=1;u<w;u+=3.1)F.cut(z,u,5.62,1.3,.14,.16,1.4,S.BETON,[1,.98,.93],{jos:1});F.cut(z,w/2,6.12,-.4,w/2+.2,.16,.6,V,[.12,.17,.28]);
  for(let k=0;k<5;k++)F.cut(z,25.2+k*.3,.1+k*.11,3.3,.15,.1+k*.11,.6,S.BETON,[.7,.7,.67]);for(const n of[2.75,3.85])for(let k=0;k<3;k++)F.cut(det,25.2+k*.7,.95+k*.28,n,.025,.55,.025,V,[.5,.12,.07]);for(let u=7;u<15;u+=.9)if(r()<.7)F.cut(z,u,1.45,1.6+r()*.7,.3,.32,.25,V,[[.06,.10,.30],[.30,.05,.04],[.07,.07,.08]][r()*3|0]);
  ape(z,B,DP,6.1,1.2,[.42,.40,.39],.2,1);for(const u of[-8,3]){const p=B(u,24);z.cutie(p[0],7.1,p[1],ANG,1.6,.7,1.1,V,[.3,.32,.34])}};
corp[8310]=(z,det)=>{const H=3.5,PA=[.52,.53,.53],RS=[.66,.03,.03],[N,U,F,D]=lat(B,SP);// F spre stradă, U spre curte
  F.pan(z,0,F.w,0,.35,2.45,V,m(PA,.92),PA);F.cut(det,F.w/2,1.45,.01,.015,1.05,.01,V,m(PA,.6));F.cut(z,F.w/2,.17,.02,F.w/2,.17,.1,S.BETON,[.5,.5,.48]);D.pan(z,0,D.w,0,0,H-.4,V,m(PA,.9),PA);N.pan(z,0,N.w,0,0,H-.4,V,m(PA,.9),PA);
  const n=3,l=U.w/n;for(let i=0;i<=n;i++){U.cut(z,Math.min(U.w-.1,Math.max(.1,i*l)),1.4,-2.6,.06,1.4,2.6,V,PA);U.cut(z,Math.min(U.w-.25,Math.max(.25,i*l)),2.05,.1,.27,2.05,.2,V,RS)}U.pan(z,0,U.w,-5.6,0,H,V,[.25,.26,.27],[.42,.43,.44]);for(let i=0;i<n;i++){U.cut(z,(i+.5)*l,1.2,-5.2,.35,.7,.2,V,[.65,.06,.05]);U.cut(det,(i+.5)*l,2.9,-2.6,.04,.04,2.4,V,[.1,.1,.1])}for(const u of[.25,F.w-.25])F.cut(z,u,2.05,.08,.27,2.05,.2,V,RS);
  z.plan([[B(SP[0],SP[2]),B(SP[1],SP[2]),B(SP[1],SP[3]),B(SP[0],SP[3])]],.1,S.BETON,[.62,.62,.6]);const p=B((SP[0]+SP[1])/2,(SP[2]+SP[3])/2);z.cutie(p[0],H+.1,p[1],ANG,3.5,.26,7.9,V,m(PA,1.15),{jos:1})};
const depozit={id:'mb_depozit',inloc:[8306,8308,8307],o:[-142,683],az:AZ,goleste:[dr(-24,27,3,15.5),dr(-8.4,24,-27,-3.4)],faraFirme:[],harta(D){D.b[8311][5]=cont(B,DP);D.b[8311][2]=1;D.b[8310][5]=cont(B,SP)},
  sol:[{m:'pavele',h:.13,c:'#a09788',p:dr(-24,27,2.6,16)},{m:'asfalt_vechi',h:.13,c:'#bdb8ad',p:dr(-8.4,3.2,-27,-3)},{m:'asfalt_vechi',h:.12,c:'#bdb8ad',p:dr(9.6,17,-27,-3)},{m:'iarba',h:.13,p:dr(3.6,10.4,-8.6,-5)}],garduri:[],ziduri:[[-8.5,-8.3,-27,-8]],pomi:[[5,-22,-10,70],[4,-12.4,-6.4,56]],
  obiecte:[['camion',14,9.4,12,1,.02,'#0f6a4a'],['camion',-15.5,9.8,150,.8,.02,'#e6e8ea'],['suv',3.4,8.8,88,1,.02,'#101215'],['suv',.4,8.6,92,1,.02,'#a9591d'],['banca',-7.4,-12,90,1,.02],['banca',-7.4,-17,90,1,.02]],
  firme:[{pct:[[3.05,-9.95],[3.75,-9.95]],w:.62,h:.62,y:2.2,d:'sens'}],
  anume({z}){const G=latura(B(-8.4,-8),B(-8.4,-27));for(let y=.25;y<2.1;y+=.2)G.cut(z,G.w/2,y,0,G.w/2,.085,.02,V,[.055,.06,.07]);for(let u=0;u<=G.w;u+=2.4)G.cut(z,u,1.08,-.06,.05,1.08,.05,V,[.05,.05,.055])}};
// ================================================ depozitul de legume, casa cu fronton roșu și paleții
const C=loc(-43,769),DL=[-26.4,4.4,8.8,24],FR=[-.4,7.6,-25,-14.6];
corp[8288]=(z,det)=>{const H=8.4,AB=[.02,.09,.44],AL=[.80,.81,.80],[F,L,S2,D]=lat(C,DL),d1=[1.4,6.0,.1,4.1],d2=[7.2,11.8,.1,3.2],g3=[13.4,18.2,2.7,6.2],d3=[20.4,22.6,.1,2.3];cutat(z,F,H,AB,[d1,d2,g3,d3,[24,28.6,3,6]],.5);for(const K of[L,S2,D])cutat(z,K,H,AB,[],.7);
  rulou(z,F,[d2[0],d2[1],.1,3.2],[.62,.64,.65]);grila(z,det,F,g3,4,5,AL);grila(z,det,F,[24,28.6,3,6],4,4,AL);F.pan(z,d3[0],d3[1],-.1,.1,2.3,V,[.12,.14,.16],[.22,.26,.30]);
  // ușa ridicată: interiorul întunecat, plasele cu ceapă și transpaletul roșu
  const [a,b]=d1,q=(u,n,y)=>V3(F.p(u,n),y),NE=[.035,.035,.04];z.quad(q(a,-7,.1),q(b,-7,.1),q(b,-7,4.1),q(a,-7,4.1),V,NE);z.quad(q(a,0,.1),q(a,-7,.1),q(a,-7,4.1),q(a,0,4.1),V,m(NE,1.5));z.quad(q(b,-7,.1),q(b,0,.1),q(b,0,4.1),q(b,-7,4.1),V,m(NE,1.5));z.quad(q(a,-7,4.1),q(b,-7,4.1),q(b,0,4.1),q(a,0,4.1),V,m(NE,.7));z.quad(q(a,0,.12),q(b,0,.12),q(b,-7,.12),q(a,-7,.12),S.BETON,[.38,.37,.36]);rulou(z,F,[a,b,3.4,4.1],[.66,.68,.69]);
  const r=alea(8288);for(let i=0;i<5;i++)for(let j=0;j<4;j++)for(let k=0;k<3;k++)F.cut(z,a+.35+j*.42+(r()-.5)*.1,.3+i*.3,-1.4-k*.6,.22,.15,.28,V,m([.62,.24,.07],.7+r()*.6));F.cut(z,b-.7,.25,.9,.09,.05,.6,V,[.65,.04,.03]);F.cut(z,b-.7,.75,1.5,.03,.5,.03,V,[.65,.04,.03]);F.cut(z,b-.7,1.25,1.5,.16,.03,.03,V,[.05,.05,.05]);
  F.cut(z,F.w/2,H+.05,-.1,F.w/2+.1,.16,.2,V,m(AB,.6));ape(z,C,DL,H,1.1,[.5,.52,.55],.1);for(const u of[d1[0]-.15,d1[1]+.15])F.cut(z,u,2.05,.03,.1,2.05,.05,V,m(AB,1.8))};
corp[8290]=(z,det)=>{const X=[11.2,24.2,-27,-14.6],AL=[.76,.75,.72],CR=[.85,.45,.30],H=5.9,ne=[.05,.045,.04],K=lat(C,X);K.forEach((F,i)=>{const {w}=F,G=i===2?[[1.6,3.4,3.3,5],[4.4,6.6,3.0,5.2],[8.4,10.2,3.3,5],[1.8,3.4,.9,2.4],[8.6,10.4,.9,2.4]]:sir(w,3.6,1.5,[[.9,2.4],[3.6,5]],{});zidGol(z,F,0,H,T,AL,G);for(const g of G)F.pan(z,g[0],g[1],-.25,g[2],g[3],V,ne,m(ne,1.6));if(i===2){for(const g of G.slice(0,3)){for(const e of[g[0]-.22,g[1]+.22])F.cut(z,e,(g[2]+g[3])/2,.02,.2,(g[3]-g[2])/2+.2,.03,S.CARAMIDA,CR)}F.cut(z,.7,4.6,.01,.6,1.1,.03,S.CARAMIDA,CR);F.cut(z,w-.7,4.4,.01,.6,1.3,.03,S.CARAMIDA,CR)}F.cut(z,w/2,2.85,.03,w/2+.03,.12,.06,S.BETON,[.8,.78,.74])});coama(z,C,X,H,2.1,'v',[.30,.24,.22],AL,.7,S.TIGLA2,[.32,.22,.14])};
const legume={id:'mb_legume',inloc:[8289],o:[-43,769],az:AZ,goleste:[dr(-28,14,2.8,8.7),dr(-9,31,-26,-3.4)],harta(D){D.b[8288][5]=cont(C,DL);D.b[8288][1]=84},ziduri:[[...FR],[.4,9.2,-9.6,-8.4],[11,30,-8.9,-8.6]],garduri:[],
  sol:[{m:'asfalt_vechi',h:.13,c:'#aaa69c',p:dr(-28,14,2.7,8.8)},{m:'asfalt_vechi',h:.13,c:'#bbb6aa',p:dr(-9,11,-14,-3)},{m:'pamant',h:.12,p:dr(11,30,-8.6,-3.2)}],pomi:[[5,-7,-17,104],[12,-8,-24,96],[4,9.4,-20,80]],
  obiecte:[['duba',-5.2,6.4,6,1,.02,'#123b3d'],['duba',16,5.4,176,1,.02,'#e8e9ea'],['logan',-17,5,2,1,.02,'#26428a']],
  firme:[{pct:[[3.1,8.65],[-1.9,8.65]],w:5,h:1.75,y:4.4,d:'depozit_a'},{pct:[[-2.7,8.65],[-7.5,8.65]],w:4.8,h:3.4,y:3.3,d:'depozit_b'}],
  anume({z,det}){const F=casa(z,det,C,FR,2.8,[.62,.44,.36],[[],[],[],[]],{corn:null,soclu:[.3,[.4,.36,.33]]})[2];coama(z,C,FR,2.8,2.1,'v',[.50,.42,.40],[.42,.03,.05],.5,S.TIGLA2,[.62,.60,.57],[.70,.68,.64]);F.pan(z,0,F.w,.02,2.55,2.95,T,[.42,.03,.05],[.42,.03,.05]);for(const u of[1.2,2.0]){const p=C(u,-18);z.cutie(p[0],4.9,p[1],ANG,.22,.8,.22,S.CARAMIDA,[.8,.4,.27])}
    for(const [u,v,n] of[[4.6,-9,8],[6.0,-9,12],[7.4,-9.1,5],[8.7,-8.9,3]])paleti(z,C(u,v),n);const r=alea(77),bn=[[.80,.78,.70],[.06,.12,.42],[.75,.60,.10],[.45,.30,.16]];for(let i=0;i<4;i++)for(let j=0;j<7;j++){const p=C(.9+i*.62,-8.9);z.cutie(p[0],.3+j*.27,p[1],ANG,.29,.125,.42,V,bn[(i*3+j*2)%4]);z.cutie(p[0],.3+j*.27,p[1],ANG,.295,.035,.425,V,bn[(i+j)%2?0:1])}
    const G=latura(C(11,-8.75),C(30,-8.75)),AL=[.80,.79,.75];G.cut(z,G.w/2,.3,0,G.w/2,.3,.1,T,AL);for(let u=0;u<=G.w;u+=2.4)G.cut(z,Math.min(G.w-.15,u+.15),.9,0,.15,.9,.15,T,AL);for(let u=.3;u<G.w;u+=.16)G.cut(det,u,1.05,0,.012,.45,.012,V,[.07,.07,.075]);const E=latura(C(8.6,-10.5),C(11,-10.5));cutat(z,E,2.3,[.55,.57,.60],[],.25)}};
// ================================================ Viitorului, capătul industrial: curtea cu marmură și halele gri
const I=loc(-1315,-133),HA=[24.4,45.6,-16,43];
corp[2618]=(z,det)=>{const AB=[.02,.09,.40],H=6.6,L=lat(I,HA);L.forEach((K,i)=>{const G=i===1?Array.from({length:9},(_,k)=>[4+k*6,7+k*6,3.6,5]):[];cutat(z,K,H,AB,G,.7);for(const g of G)K.pan(z,g[0],g[1],-.08,g[2],g[3],V,[.08,.10,.13],[.20,.26,.32]);K.cut(z,K.w/2,H,.03,K.w/2+.05,.18,.08,V,m(AB,.6));K.cut(z,K.w/2,.35,.03,K.w/2,.35,.05,S.BETON,[.7,.7,.68])});ape(z,I,HA,H,1.2,[.42,.44,.48],.1,1);
  const U=L[1],GI=[.42,.07,.05];for(let u=6;u<50;u+=6)for(const n of[.5,6.4])U.cut(z,u,2.3,n,.09,2.3,.09,V,n>1?[.72,.72,.70]:GI);for(const n of[.5,6.4])U.cut(z,28,4.6,n,22.2,.16,.09,V,GI);for(let u=6;u<51;u+=3)U.cut(det,u,4.8,3.4,.05,.07,3.2,V,GI)};
const marmura={id:'vi_marmura',o:[-1315,-133],az:AZ,goleste:[[[8.6,1.6],[17.6,-15.4],[25,-24],[25,44],[23.4,30],[19.5,14.6]]],sol:[{m:'pamant',h:.12,p:[[10,1.4],[17,-14.6],[24.4,-16],[24.4,28],[20.6,14]]}],garduri:[{t:'zid',c:'#a8a296',h:1.15,p:[[24.2,-17],[17,-14.8],[9.8,1.4],[20.4,14.4],[24.2,29]]}],pomi:[[0,16.4,-17.4,62]],obiecte:[],
  anume({z,det}){const r=alea(6113),st=(u,v,a,w,h,n,c)=>{const p=I(u,v),g=ANG+a;for(let i=0;i<n;i++)z.cutie(p[0]+Math.sin(g)*i*.09,.35+h/2,p[1]+Math.cos(g)*i*.09,g,w/2,h/2-.02*i,.022,S.PIATRA,m(c,.9+r()*.25));for(const e of[-1,1])z.cutie(p[0]+Math.cos(g)*e*w*.3,.24,p[1]-Math.sin(g)*e*w*.3,g,.06,.14,.6,V,[.35,.24,.13])},AL=[1.45,1.42,1.36],RZ=[1.25,.86,.70];
    st(17.6,-10,1.1,2.4,1.6,9,AL);st(15.4,-6.4,1.1,2.2,1.7,8,RZ);st(13.4,-2.4,1.2,2.6,1.8,10,AL);st(12.4,1.2,2.2,2.2,1.6,7,AL);st(14.8,4.6,2.4,2.0,1.4,8,RZ);st(18.6,9.2,2.4,2.4,1.8,9,AL);st(20.6,-6,1.3,2.4,1.7,8,AL);for(const [u,v,n] of[[16.8,-3,9],[16,1.4,7],[17.6,5.4,10],[21.4,15,8],[19.4,1,6]])paleti(z,I(u,v),n,ANG+r());
    // silozul de tablă cu ciclon
    const p=I(22.4,20.5);z.strung(p[0],p[1],[[1.5,3.4],[1.5,8.2],[.9,8.9],[0,9]],16,S.TABLA,[1.2,1.25,1.3]);z.strung(p[0],p[1],[[.3,2.2],[1.5,3.4]],16,S.TABLA,[1,1.05,1.1]);for(const [a,b] of[[1,1],[1,-1],[-1,-1],[-1,1]])z.cutie(p[0]+a*1.25,2,p[1]+b*1.25,0,.08,2,.08,V,[.45,.47,.5]);for(let y=8.4;y<9.7;y+=.5)det.strung(p[0],p[1],[[1.55,y],[1.55,y+.05]],16,V,[.6,.62,.64])}};
const J=loc(-1184,-146),HN=[16,46,11.4,24];
const tablaGri=[.74,.77,.82],ANT=[.045,.05,.06];
corp[2616]=(z,det)=>{const B2=[-15.9,2.2,17.4,146],H=7,L=lat(J,B2);L.forEach((K,i)=>{const G=i===0?[[.9,5.6,.1,4.2],[7,9.8,4.6,5.8],[10.8,13.6,4.6,5.8],[14.5,17,4.6,5.8]]:i===1||i===3?Array.from({length:18},(_,k)=>[4+k*7,7+k*7,4.6,5.8]):[];cutat(z,K,H,tablaGri,G,i%2?.9:.45);for(const g of G)g[2]<1?rulou(z,K,g,[.07,.08,.10]):grila(z,det,K,g,3,1,ANT);for(const u of[.08,K.w-.08])K.cut(z,u,H/2,.03,.12,H/2,.06,V,ANT);K.cut(z,K.w/2,H,.04,K.w/2+.05,.14,.1,V,ANT)});coama(z,J,B2,H,1.1,'v',[.6,.62,.66],tablaGri,.05,S.TABLA)};
const hale={id:'vi_hale',o:[-1184,-146],az:AZ,goleste:[dr(-30,47,3.2,17),dr(-60,60,-13.6,-9.2),dr(-24,62,-24,-9.4)],garduri:[{t:'mesh',c:'#17181b',h:1.9,p:[[14.8,24],[14.8,8.4],[30,8.0]]}],ziduri:[[...HN]],
  sol:[{m:'asfalt_vechi',h:.12,c:'#b7ab98',p:dr(-17,14.6,3.6,17.4)},{m:'pietris',h:.12,c:'#b9ad9a',p:dr(14.8,47,4,11.4)}],pomi:[[5,-26,6,64],[4,-22,9.4,58],[5,52,3,72]],obiecte:[['duba',5.4,21,92,1,.02,'#d8602a'],['suv',40,5.4,4,1,.02,'#dfe1e2'],...[-52,-41,-20,8,27,48].map((u,i)=>['tufis',u,-11-i%2*3,i*50,.9,.02])],
  anume({z,det}){const H=6.6,L=lat(J,HN);L.forEach((K,i)=>{const G=i===0?[[23,28,.1,4],[14,18,3.9,5.2],[19,22.4,3.9,5.2],[5,9,3.9,5.2]]:i===1?[[4.4,7,3.2,4.9]]:[];cutat(z,K,H,tablaGri,G,.45);for(const g of G)g[2]<1?rulou(z,K,g,[.07,.08,.10]):grila(z,det,K,g,2,1,ANT);for(const u of[.08,K.w-.08])K.cut(z,u,H/2,.03,.16,H/2,.07,V,ANT);K.cut(z,K.w/2,H,.04,K.w/2+.05,.16,.1,V,ANT)});coama(z,J,HN,H,1.0,'u',[.6,.62,.66],tablaGri,.05,S.TABLA);
    for(const [u,v,n] of[[16.4,9.6,9],[17.7,9.5,11],[19,9.6,8]])paleti(z,J(u,v),n);const G=latura(J(30,8),J(14.8,8.4));for(let u=.1;u<G.w;u+=.14)G.cut(det,u,.95,0,.009,.85,.009,V,ANT);for(const y of[.2,1.75])G.cut(z,G.w/2,y,0,G.w/2,.025,.02,V,ANT);
    const P=latura(J(-21,13),J(-16.4,16.6));P.cut(z,P.w/2,1.1,0,P.w/2,1.1,.05,S.BETON,[.42,.35,.27]);const r=alea(5638),Q=[];for(let k=0;k<420;k++)Q.push([-58+r()*118,-10.4-Math.pow(r(),.8)*13,.6+r()*.7]);fan(det,J,Q.filter(q=>q[0]<-1||q[0]>16),r)}};
// ================================================ centrala termică roșie și parcarea dintre blocuri
const K2=loc(-691,-430),CT=[-22.3,-8.6,-36.5,-15.5];
corp[6416]=(z,det)=>{const RO=[.55,.19,.13],AL=[.60,.58,.55],H=4.8,L=lat(K2,CT);L.forEach((K,i)=>{const {w}=K,c=i===2?AL:RO,G=i===3?[[1.2,2.8,.1,2.7],[3.6,5.8,1.2,2.9],[7,9.2,1.2,2.9],[10.6,12.2,.1,2.7],[13.6,15.8,1.2,2.9],[17,19.2,1.2,2.9]]:i===2?[[9.4,10.6,3.1,3.7]]:[];zidGol(z,K,0,H,T,c,G);for(const g of G)g[2]<.5?K.pan(z,g[0],g[1],-.08,g[2],g[3],V,[.24,.25,.27],[.32,.33,.35]):grila(z,det,K,g,3,1,[.10,.22,.50]);cutat(z,K,H+.75,[.10,.11,.12],[],.3,H-.1);K.cut(z,w/2,.25,.03,w/2,.25,.05,T,[.42,.40,.38])});const r=alea(6416),E=L[2];for(let i=0;i<14;i++)E.cut(det,r()*(E.w-2)+1,.8+r()*3,.006,.2+r()*.6,.1+r()*.35,.006,T,m(AL,.8+r()*.35));
  // mâzgăleli pe tencuială și cutiile de gaz
  for(let i=0;i<16;i++)E.cut(det,2.2+i*.24,1.1+Math.sin(i*1.9)*.3,.012,.14,.028,.004,V,[.40,.06,.05]);for(let i=0;i<4;i++)L[3].cut(z,.35+i*.62-.1,.75,.35,.29,.7,.22,V,[.66,.66,.63]);z.plan([[K2(CT[0],CT[2]),K2(CT[1],CT[2]),K2(CT[1],CT[3]),K2(CT[0],CT[3])]],H+.1,S.BITUM,[1.1,1.1,1.1]);const p=K2(-19,-32);z.strung(...p,[[.55,0],[.5,17.5],[.58,17.6],[.58,17.9]],14,V,[.55,.56,.57])};
const centrala={id:'vi_centrala',o:[-691,-430],az:AZ,goleste:[dr(-24,-1.5,-38,3)],garduri:[],sol:[{m:'asfalt',h:.12,p:dr(-24,-2.6,-15.4,-2.4)},{m:'asfalt_vechi',h:.13,c:'#a39d93',p:dr(-8.6,-3.4,-37,-15.4)}],pomi:[[4,-22.8,-8,60]],
  obiecte:[['sedan',-13.4,-12.4,4,1,.02,'#121419'],['sedan',-6.4,-19.5,92,1,.02,'#17191e'],['hatch',-6.3,-25.4,90,1,.02,'#dfe1e2'],['suv',-6.4,-31.4,91,1,.02,'#d5d8da'],['duba',-18.8,-9.4,86,1,.02,'#1c2340']],anume({z}){for(const s of[0,2.6,5.2]){const L=latura(K2(-15+s,-3),K2(-15+s,-7.6));L.cut(z,L.w/2,.128,0,L.w/2,.004,.06,V,[.75,.75,.73])}}};
// ================================================ Cuza Vodă: casa portocalie cu turn semirotund
const L2=loc(-344,-823),PT=[-24.2,-12.1,-8.6,1.4];
corp[6061]=(z,det)=>{const c=[.72,.45,.20],MA={c:'#e9e7e0'},H=8.4,F=casa(z,det,L2,PT,H,c,[sir(12,3.8,1.4,[[1,2.4],[3.9,5.3]],MA),[],sir(12,3.8,1.4,[[1,2.4],[3.9,5.3]],MA),[[1.2,2.7,.1,2.4,MA],[3.6,4.9,.9,2.4,MA],[1.0,3.4,3.9,5.4,{...MA,canat:3}],[4.6,5.4,3.3,5.4,MA],[1.4,2.6,6.5,7.9,MA],[2.9,4.1,6.5,7.9,MA],[4.5,5.7,6.5,7.9,MA]]],{soclu:[.5,[.42,.22,.12]],corn:null})[3];
  coama(z,L2,PT,H,2.4,'u',[.22,.13,.11],c,.8,S.TIGLA2,[.30,.16,.09],[.16,.07,.04]);F.cut(z,3.4,3.1,.6,3.4,.09,.65,T,m(c,1.08),{jos:1});for(let u=.1;u<6.8;u+=.14)F.cut(det,u,3.62,1.18,.009,.42,.009,V,[.75,.62,.42]);F.cut(z,3.4,4.05,1.18,3.4,.025,.025,V,[.75,.62,.42]);
  // turnul: semicilindru cu ferestre înguste și pilaștri
  const p=L2(-12.3,-6.6),R=1.75;z.strung(...p,[[R,0],[R,9.6],[R+.16,9.7],[R+.16,10],[0,10.05]],24,T,c);for(let i=0;i<9;i++){const a=ANG+(-80+i*20)*Math.PI/180,q=[p[0]+Math.cos(a)*(R+.02),p[1]-Math.sin(a)*(R+.02)];if(i%2)z.cutie(q[0],5.4,q[1],a,.03,1.45,.2,V,[.05,.05,.06]);else z.cutie(q[0],6.2,q[1],a,.09,3.2,.09,T,m(c,1.1))}for(let i=0;i<9;i++){const a=ANG+(-80+i*20)*Math.PI/180;z.cutie(p[0]+Math.cos(a)*R,8.7,p[1]-Math.sin(a)*R,a,.04,.55,.12,V,[.42,.24,.10])}};
const turn={id:'vi_turn',o:[-344,-823],az:AZ,goleste:[dr(-12,-.9,-13,19)],harta(D){D.b[6061][5]=cont(L2,PT)},garduri:[],ziduri:[[-6.5,-6.2,-12.4,18.6]],sol:[{m:'asfalt_vechi',h:.13,c:'#a59f94',p:dr(-6.3,-2,-7,1)},{m:'iarba',h:.12,p:dr(-6.2,-1.6,1,17)}],pomi:[[0,-3.4,8.6,80],[5,-3.6,14.6,72],[0,-3,-10.8,70]],obiecte:[['break_',-3.4,-2.4,82,1,.02,'#1a2036'],['tufis',-4.6,-8.2,30,.8,.02],['tufis_alb',-4.8,-10,70,.5,.02],...[3,5,7,11,13].map((v,i)=>['tufis',-5.4,v,i*60,.45,.02])],
  anume({z,det}){const PO=[.62,.33,.14],LE=[.055,.032,.024],F=latura(L2(-6.35,4),L2(-6.35,-12.4)),w=F.w;for(const u of[.2,4.6,8.4,10.8,w-.2])F.cut(z,u,u===4.6||u===8.4?.55:1,0,.24,u===4.6||u===8.4?.55:1,.2,T,PO);F.cut(z,w/2,.25,0,w/2,.25,.12,T,PO);for(let u=.5;u<w-.3;u+=.115){const t=1.72+.14*Math.sin(u*.8);F.cut(z,u,(.5+t)/2+.02,.03,.05,(t-.5)/2,.014,V,m(LE,.8+(u*53%1)*.5))}
    const G=latura(L2(-6.35,18.6),L2(-6.35,4)),MR=[.27,.10,.05];G.cut(z,G.w/2,.95,0,G.w/2,.95,.12,T,PO);for(let u=.2;u<G.w;u+=2.85){G.cut(z,u,1.02,0,.2,1.02,.17,T,MR);if(u+2.8<G.w+.4){const p=(a,y)=>V3(G.p(u+1.42+a,.13),y);z.quad(p(-.62,1),p(0,.62),p(.62,1),p(0,1.38),T,m(PO,1.35));G.cut(z,u+1.42,1.72,.02,1.24,.09,.12,T,m(PO,1.2))}}G.cut(z,G.w/2,1.95,0,G.w/2,.06,.2,S.TIGLA2,[.6,.3,.22])}};
// ================================================ Viitorului × Unirii: vila albă cu streașină roșie și casa cu romburi
const W=loc(10,-1228),VA=[-20.4,-10.8,-5.2,6.8];
corp[4904]=(z,det)=>{const c=[.86,.85,.82],MA={c:'#ecebe6',canat:2},BR=[.50,.30,.20],H=6.6,Fz=[[1.5,2.7,4.1,5.5,MA],[5.2,6.8,4.1,5.5,MA],[9.6,11.2,4.1,5.5,MA],[7,8.4,1,2.4,MA],[9.4,11.2,1,2.4,MA]],L=casa(z,det,W,VA,H,c,[sir(9.6,3.4,1.4,[[1,2.4],[4.1,5.5]],MA),[],sir(9.6,3.4,1.4,[[1,2.4],[4.1,5.5]],MA),Fz],{soclu:[.4,[.5,.46,.42]],corn:null}),F=L[3],RS=[.52,.025,.03];
  for(const g of Fz){F.cut(det,(g[0]+g[1])/2,g[2]-.09,.03,(g[1]-g[0])/2+.14,.07,.05,T,BR);F.cut(det,(g[0]+g[1])/2,g[3]+.07,.02,(g[1]-g[0])/2+.14,.06,.03,T,BR);for(const u of[g[0]-.07,g[1]+.07])F.cut(det,u,(g[2]+g[3])/2,.02,.06,(g[3]-g[2])/2,.03,T,BR)}
  for(const K of L){K.cut(z,K.w/2,H+.02,.45,K.w/2+.55,.16,.5,V,RS,{jos:1});for(const u of[.15,K.w-.15,...(K===F?[7.6]:[])]){K.cut(det,u,H-.35,.45,.06,.35,.06,V,RS);K.cut(det,u,3.1,.1,.06,2.75,.06,V,RS)}}ape(z,W,VA,H+.1,1.5,[1.5,.22,.17],.95,1)};
corp[4906]=(z,det)=>{const c=[.70,.47,.24],MR=[.22,.10,.06],MA={c:'#ecebe6',canat:2},X1=[8.4,17,-4.6,11.6],X2=[10,17,-14.6,-4.6],g=[[2.4,3.9,1.2,2.6,MA],[7,8.6,1.2,2.6,MA],[11.8,13.4,1.2,2.6,MA]],L=casa(z,det,W,X1,3.5,c,[[],g.map(q=>[...q]),sir(8.6,4,1.4,[[1.2,2.6]],MA),[]],{corn:MR}),F=L[1];
  for(const q of g){F.cut(z,(q[0]+q[1])/2,q[2]-.12,.03,(q[1]-q[0])/2+.25,.12,.05,T,MR);F.cut(z,(q[0]+q[1])/2,q[3]+.12,.03,(q[1]-q[0])/2+.25,.12,.05,T,MR);for(const u of[q[0]-.13,q[1]+.13])F.cut(z,u,(q[2]+q[3])/2,.03,.12,(q[3]-q[2])/2,.05,T,MR)}aer(z,det,F,5.0,2.2,.02,alea(4906));for(const u of[.9,6,15.4])F.cut(det,u,1.75,.12,.05,1.75,.05,V,MR);ape(z,W,X1,3.5,1.5,[.36,.18,.14],.5,1);
  const M2=casa(z,det,W,X2,5.9,c,[[],[[3.4,5,3.6,5,{c:'#2a2422',canat:1}]],[],[]],{corn:MR,soclu:null})[1];for(const [a,b] of[[1,4.4],[5.2,8.8]])rulou(z,M2,[a,b,.05,2.6],[.035,.035,.04]),M2.cut(z,(a+b)/2,1.33,.02,(b-a)/2,1.28,.03,V,[.03,.03,.033]);for(let k=1;k<9;k++)for(const [a,b] of[[1,4.4],[5.2,8.8]])M2.cut(det,(a+b)/2,k*.29,.055,(b-a)/2,.012,.01,V,[.09,.09,.1]);coama(z,W,X2,5.9,1.8,'v',[.36,.18,.14],c,.5,S.TIGLA2,[.24,.12,.08],MR)};
const romburi={id:'vi_romburi',o:[10,-1228],az:AZ,goleste:[dr(-10.6,-2.4,-11,12.6),dr(3,8.3,-15,12.4)],harta(D){D.b[4904][5]=cont(W,VA);D.b[4906][5]=inel([[8.4,-4.6],[10,-4.6],[10,-14.6],[17,-14.6],[17,11.6],[8.4,11.6]].map(p=>W(...p)))},garduri:[],ziduri:[[-6.8,-6.5,-9.6,12],[5.7,6,-4.6,12]],
  sol:[{m:'asfalt_vechi',h:.13,c:'#b4aea2',p:dr(4,10,-14.6,-4.6)},{m:'asfalt_vechi',h:.13,c:'#b4aea2',p:dr(-6.4,-2.6,-9.4,-6.4)},{m:'pamant',h:.12,p:dr(-6.3,-2.6,-6.4,12)}],pomi:[[4,-4.6,-4.4,42],[4,-4.6,6.5,38]],obiecte:[-1,1.5,3.8,8,10].map((v,i)=>['tufis',-5.6,v,i*50,.4+i%2*.15,.02]),
  anume({z,det}){const F=latura(W(-6.65,12),W(-6.65,-6.6)),w=F.w,AL=[.70,.68,.63];F.cut(z,w/2,.95,0,w/2,.95,.12,T,AL);F.cut(z,w/2,1.98,0,w/2+.05,.07,.24,S.TIGLA2,[1.1,.30,.24]);for(let u=.6,k=0;u<w-1.2;u+=1.3,k++){const a=k%2?.75:1.55,b=k%2?1.55:.75,p=(q,y)=>V3(F.p(q,.135),y);z.quad(p(u,a-.05),p(u+1.3,b-.05),p(u+1.3,b+.05),p(u,a+.05),T,m(AL,.72))}cutat(z,latura(W(-6.65,-6.6),W(-6.65,-9.6)),2.1,[.52,.55,.58],[],.25);
    // gardul cu romburi maro și coronament festonat
    const G=latura(W(5.85,-4.6),W(5.85,12)),l=G.w,c=[.74,.50,.26],MR=[.22,.10,.06],n=5,b=l/n;G.cut(z,l/2,.95,0,l/2,.95,.12,T,c);for(let i=0;i<=n;i++)G.cut(z,Math.min(l-.2,Math.max(.2,i*b)),.98,0,.2,.98,.16,T,MR);G.cut(z,l/2,2.0,0,l/2+.05,.07,.26,S.TIGLA2,[.40,.20,.16]);for(let i=0;i<n;i++){const u=(i+.5)*b,p=(a,y)=>V3(G.p(u+a,.135),y);z.quad(p(-1.0,.92),p(0,.5),p(1.0,.92),p(0,1.34),T,MR);for(let k=0;k<12;k++){const x=-b/2+.2+(k+.5)*(b-.4)/12,h=.07+.12*(1-Math.abs(Math.sin((x+b/2-.2)/(b-.4)*Math.PI*3)));G.cut(z,u+x,1.92-h/2,.125,(b-.4)/24,h/2,.012,T,MR)}}}};
// cadru local rotit (fără import circular din vedea.js)
const lo2=(x,z,az)=>{const a=az*Math.PI/180,s=Math.sin(a),c=Math.cos(a),f=(u,v)=>[x+u*s+v*c,z-u*c+v*s];f.ang=Math.PI/2-a;return f};
// ================================================ Viitorului, curba cu magazii maro și parcare diagonală (poza_5469.jpg)
// b[3044]: u=[-5.8,5.8], v=[-17.6,17.7] | b[3043]: u=[-32.1,-25.8], v=[-12.6,21.9] | b[3042]: u=[-26.9,-19.8], v=[-55.7,23.4]
// e[1269] w=4 la u≈-14.0 (bordura vest u=-16.0, est u=-12.0) | e[1263] w=8 la v≈-24.6 (bordura nord v=-20.6)
const CB=lo2(-739.1,-424.8,41.68);
const C43=[-32.0,-25.8,-12.4,21.8],C42=[-26.8,-19.8,-19.8,23.2];
const shed=(z,det,X,colRoof,colWall)=>{const H=3.3,L=lat(CB,X);for(const K of L)cutat(z,K,H,colWall,[],.38);coama(z,CB,X,H,1.45,'v',colRoof,colWall,.35,S.TABLA)};
corp[3043]=(z,det)=>shed(z,det,C43,[.48,.12,.10],[.24,.10,.06]);
corp[3042]=(z,det)=>shed(z,det,C42,[.30,.15,.09],[.22,.10,.06]);
const curba={id:'vi_curba',o:[-739.1,-424.8],az:41.68,
  goleste:[dr(-19.6,-16.2,-19.5,28.0),dr(-11.4,-6.2,-19.5,18.5)],
  garduri:[],
  harta(D){D.b[3043][5]=cont(CB,C43);D.b[3043][2]=1;D.b[3042][5]=cont(CB,C42);D.b[3042][2]=1},
  sol:[
    {m:'asfalt_vechi',h:.12,c:'#9e9990',p:dr(-19.6,-16.1,-19.5,28.0)},
    {m:'iarba',h:.12,p:dr(-11.2,-6.0,-19.0,18.2)}
  ],
  pomi:[[4,-10.2,12.0,68],[5,-9.8,-10.5,84],[4,-24.0,26.0,72]],
  obiecte:[
    ['logan',-17.8,14.5,112,1,.02,'#dfe1e2'],
    ['sedan',-17.8,9.0,112,1,.02,'#191c22'],
    ['hatch',-17.8,3.5,112,1,.02,'#8d9096'],
    ['logan',-10.2,2.0,90,1,.02,'#ecebe6'],
    ['tufis',-9.6,-16.5,30,.55,.02]
  ],
  anume({z,det}){
    // gard din tablă cutată maro-închis în fața magaziilor, strict vest de bordura u=-16.0 (la u=-19.2)
    const G=latura(CB(-19.2,-19.6),CB(-19.2,23.2));
    cutat(z,G,2.25,[.21,.095,.058],[],.32);
    G.cut(z,G.w/2,2.28,.04,G.w/2+.05,.04,.06,V,[.14,.06,.04]);
    // marcaje albe diagonale pentru locurile de parcare de lângă gard (u ∈ [-19.1, -16.2])
    for(let v=-16;v<=22;v+=3.6){
      const L=latura(CB(-19.0,v),CB(-16.2,v+1.8));
      L.cut(z,L.w/2,.128,0,L.w/2,.006,.05,V,[.86,.86,.83]);
    }
    // gard ușor din plasă / sârmă în jurul curții blocului b[3044] (strict u>=-8.8, v>=-19.8)
    const segs=[[CB(-8.8,-19.6),CB(-8.8,18.2)],[CB(-8.8,-19.6),CB(5.8,-19.6)]];
    for(const [a,b] of segs){
      const F=latura(a,b);
      for(let u=.0;u<=F.w+.05;u+=2.6)F.cut(det,Math.min(F.w,u),.72,0,.028,.72,.028,V,[.55,.56,.54]);
      for(const y of[.28,.72,1.18,1.42])F.cut(det,F.w/2,y,0,F.w/2,.008,.010,V,[.62,.63,.60]);
    }
  }};
// ================================================ Viitorului, casa galbenă cu timpan crem și gard teracotă (poza_1196.jpg)
// b[5850]: u=[-3.0,3.0], v=[-13.9,13.9] | e[1393] w=4 la v≈-25 (mult spre nord)
const GL=lo2(-153.7,-998.8,41.68),HG=[-3.0,3.0,-13.9,13.9];
corp[5850]=(z,det)=>{
  const H=3.15,GA=[.82,.64,.30],CR=[.88,.85,.76],BR=[.28,.14,.09];
  const L=casa(z,det,GL,HG,H,GA,[[],[],[],[]],{soclu:[.42,[.44,.38,.30]],corn:BR});
  // acoperiș în două ape cu timpan crem orientat spre stradă (v axis)
  coama(z,GL,HG,H,2.35,'v',[.34,.18,.12],CR,.45,S.TIGLA2,[.26,.14,.09],BR);
  // nișe oarbe arcuite cu chenar maro pe fațada principală (L[0], v=-13.9 și L[1], u=3.0)
  for(const K of[L[0],L[1]]){
    const nn=Math.max(2,Math.floor(K.w/2.6)),step=K.w/nn;
    K.cut(z,K.w/2,H-.16,.14,K.w/2+.16,.07,.22,S.TIGLA2,[.40,.18,.12]);
    for(let i=0;i<nn;i++){
      const u=(i+.5)*step;
      K.cut(z,u,1.62,.02,step*.33,.82,.025,T,CR);
      K.cut(det,u,2.44,.035,step*.36,.09,.035,T,BR);
      for(const dx of[-step*.34,step*.34])K.cut(det,u+dx,1.62,.035,.06,.82,.035,T,BR);
    }
  }
};
const galbena={id:'vi_galbena',o:[-153.7,-998.8],az:41.68,
  goleste:[dr(-6.5,5.5,-18.5,-14.0),dr(3.2,8.5,-14.0,12.0)],
  garduri:[],
  harta(D){D.b[5850][5]=cont(GL,HG);D.b[5850][2]=1},
  sol:[
    {m:'iarba',h:.12,p:dr(-6.2,5.0,-18.0,-14.0)},
    {m:'asfalt_vechi',h:.12,c:'#aba69d',p:dr(3.2,7.5,-14.0,-6.0)}
  ],
  pomi:[[4,-5.6,-15.8,74],[5,5.8,4.0,88]],
  obiecte:[
    ['sedan',-2.0,-17.2,88,1,.02,'#16191f'],
    ['hatch',4.8,-17.0,92,1,.02,'#7c8288'],
    ['tufis',-4.8,-15.2,20,.55,.02]
  ],
  anume({z,det}){
    // poartă culisantă gri plină lângă casă (u=3.0..8.2, v=-13.9)
    const P=latura(GL(3.0,-13.9),GL(8.2,-13.9));
    P.cut(z,P.w/2,1.05,0,P.w/2,1.05,.04,V,[.62,.62,.60]);
    P.cut(det,P.w/2,2.10,.02,P.w/2,.04,.05,V,[.42,.42,.40]);
    for(let u=.8;u<P.w;u+=1.3)P.cut(det,u,1.05,.045,.02,1.02,.012,V,[.42,.42,.40]);
    // gard cu șipci de teracotă și stâlpi cărămizii pe colțul dinspre stradă
    const TE=[.62,.26,.18],CR=[.76,.68,.58];
    const F=latura(GL(8.2,-13.9),GL(8.2,13.5));
    const n=Math.max(2,Math.round(F.w/3.0)),l=F.w/n;
    F.cut(z,F.w/2,.32,0,F.w/2,.32,.11,T,CR);
    for(let i=0;i<=n;i++){
      const u=i*l;
      F.cut(z,u,.98,0,.18,.98,.18,S.CARAMIDA,TE);
      F.cut(det,u,1.98,0,.22,.05,.22,T,CR);
    }
    for(let u=.24;u<F.w-.2;u+=.16){
      F.cut(det,u,1.22,0,.045,.58,.018,V,m(TE,.92));
    }
  }};
export const mircea=[magazie,...camp,depozit,legume,marmura,hale,centrala,turn,romburi,curba,galbena];
