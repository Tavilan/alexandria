// Strada Alexandru Ghica, după fotografii: ITP Auto Papy, parcarea acoperită a hotelului, tinichigeria, Piese Auto și insula de la strada București.
import * as THREE from 'three';import {S} from '../materiale.js';import {corp,latura} from '../fatade.js';import {DESENE,txt} from '../desene.js';import {zidGol,geam} from '../scena.js';
const V=S.VOPSEA,T=S.TENCUIALA;export const AZ=131.68,SI=Math.sin(AZ*Math.PI/180),CO=Math.cos(AZ*Math.PI/180);
// cadrul străzii: u înainte (spre București), v la dreapta; W dă punctul în lume
export const loc=(x,z)=>(u,v)=>[x+u*SI+v*CO,z-u*CO+v*SI];export const V3=(p,y)=>new THREE.Vector3(p[0],y,p[1]),ANG=Math.PI/2-AZ*Math.PI/180;
export const alea=n=>{let a=(n*2654435761)>>>0;return()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
export const inel=P=>{let x=0,y=0;return P.flatMap(p=>{const a=Math.round(p[0]*10),b=Math.round(-p[1]*10),q=[a-x,b-y];x=a;y=b;return q})};
export const dr=(a,b,c,d)=>[[a,c],[b,c],[b,d],[a,d]],sters=(x,w,h)=>x.clearRect(0,0,w,h),r_=(x,a,b,w,h,c)=>{x.fillStyle=c;x.fillRect(a,b,w,h)};
// placă văzută din ambele părți: materialul L sus, vopsea k2 dedesubt
export const doua=(z,a,b,c,d,L,k,k2=k.map(v=>v*.6))=>{if((b.z-a.z)*(d.x-a.x)-(b.x-a.x)*(d.z-a.z)<0)[a,b,c,d]=[d,c,b,a];z.quad(a,b,c,d,L,k);z.quad(d,c,b,a,V,k2)};
// timpan: triunghiul de zid dintre streașină și coamă; vârful la vf din lățime
export const timpan=(z,K,y0,h,L,c,vf=.5,n=14)=>{for(let i=0;i<n;i++){const f=(i+.5)/n,k=f<vf?f/vf:(1-f)/(1-vf);K.pan(z,K.w*i/n,K.w*(i+1)/n,0,y0,y0+h*k,L,c,c)}};
Object.assign(DESENE,{
  itp_papy(x,w,h){sters(x,w,h);for(const [d,c] of[[.018,'#1a2160'],[0,'#4f6cff']]){txt(x,'ITP',w*.5+h*d,h*.25+h*d,h*.36,c,{f:'se'});txt(x,'AUTO PAPY',w*.5+h*d,h*.74+h*d,h*.36,c,{f:'se',lat:w*.94})}},
  service_papy(x,w,h){r_(x,0,0,w,h,'#141416');txt(x,'SERVICE AUTO PAPY',w*.39,h*.5,h*.62,'#3550e0',{f:'se',lat:w*.66});txt(x,'- CENTRU',w*.85,h*.5,h*.62,'#c8202a',{f:'se',lat:w*.26})},
  jeton(x,w,h){r_(x,0,0,w,h,'#24489c');r_(x,0,h*.8,w,h*.2,'#16306e');txt(x,'Jet-On',w*.5,h*.45,h*.62,'#fff',{it:1});for(const a of[.1,.9])txt(x,'24H',w*a,h*.45,h*.42,'#fff')},
  jeton_ban(x,w,h){const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#2b3f92');g.addColorStop(.6,'#1b2a6c');g.addColorStop(1,'#3f7ac0');x.fillStyle=g;x.fillRect(0,0,w,h);txt(x,'SPĂLĂTORIE',w*.5,h*.17,h*.16,'#fff',{lat:w*.72});txt(x,'SELF SERVICE',w*.5,h*.36,h*.16,'#fff',{lat:w*.8});txt(x,'Jet-On',w*.5,h*.75,h*.26,'#fff',{it:1})},
  gls(x,w,h){r_(x,0,0,w,h,'#d9dde2');r_(x,0,0,w*.36,h,'#0b2f9e');r_(x,w*.74,0,w*.26,h,'#0b2f9e');x.strokeStyle='#8f959c';x.lineWidth=h*.01;for(let j=1;j<9;j++){x.beginPath();x.moveTo(0,h*j/9);x.lineTo(w,h*j/9);x.stroke()}for(const a of[.18,.87])txt(x,'GLS',w*a,h*.1,h*.12,'#fff',{it:1})},
  piese_mare(x,w,h){r_(x,0,0,w,h,'#e6e1d6');x.strokeStyle='#5e2c2c';x.lineWidth=h*.05;x.strokeRect(h*.12,h*.1,w-h*.24,h*.8);x.fillStyle='#cbb98c';x.beginPath();for(let i=0;i<6;i++)x.lineTo(h*.8+Math.cos(i*1.047)*h*.36,h*.5+Math.sin(i*1.047)*h*.36);x.closePath();x.fill();x.lineWidth=h*.04;x.stroke();txt(x,'PIESE  AUTO',w*.56,h*.5,h*.5,'#5e2c2c',{lat:w*.68})},
  piese_geam(x,w,h){r_(x,0,0,w,h,'#17382f');txt(x,'PIESE AUTO',w*.5,h*.5,h*.6,'#d5dbc8',{lat:w*.92})},
  auto_vert(x,w,h){r_(x,0,0,w,h,'#17382f');[...'AUTO'].forEach((l,i)=>txt(x,l,w*.5,h*(.14+i*.24),h*.17,'#d5dbc8'))},
  cuptor(x,w,h){r_(x,0,0,w,h,'#1b1d1d');txt(x,'CUPTOR',w*.5,h*.36,h*.4,'#f0b45a',{lat:w*.84});txt(x,'PATISERIE',w*.5,h*.78,h*.17,'#e08a35',{lat:w*.5})},
  apa_ue(x,w,h){r_(x,0,0,w,h,'#2450a4');const g=x.createLinearGradient(0,h*.4,w,h);g.addColorStop(0,'#1d3f8c');g.addColorStop(1,'#4d86d8');x.fillStyle=g;x.fillRect(0,h*.35,w,h*.65);r_(x,0,0,w,h*.17,'#e9edf2');r_(x,w*.08,h*.03,w*.2,h*.11,'#1f3f9a');for(const [a,c] of[[.5,'#2a56b0'],[.8,'#d8b52a']]){x.fillStyle=c;x.beginPath();x.arc(w*a,h*.085,h*.05,0,7);x.fill()}['Fazarea Proiectului Reabilitarea și extinderea','sistemelor de alimentare cu apă și canalizare','în Jud. Teleorman'].forEach((s,i)=>txt(x,s,w*.5,h*(.23+i*.055),h*.04,'#fff',{it:1,lat:w*(i<2?.86:.36)}));for(let j=0;j<9;j++)r_(x,w*.08,h*(.42+j*.057),w*(.55+(j*.37)%.3),h*.014,'#c6d6ee')},
  panza(x,w,h){r_(x,0,0,w,h,'#dfe1e0');for(let i=0;i<9;i++){const a=w*(.08+i*.105);const g=x.createLinearGradient(a-w*.04,0,a+w*.04,0);g.addColorStop(0,'rgba(120,124,128,0)');g.addColorStop(.5,`rgba(120,124,128,${.14+(i*7%4)*.07})`);g.addColorStop(1,'rgba(120,124,128,0)');x.fillStyle=g;x.fillRect(a-w*.04,0,w*.08,h)}}
});
// ------------------------------------------------ ITP Auto Papy
const I=loc(-535,-1492),GRI=[.29,.285,.28],TIG=[.075,.08,.085];
corp[4162]=(z,det)=>{const A=I(14.2,17.8),B=I(6,17.8),C=I(6,32),D=I(14.2,32),H=3.55,h=1.75,F=latura(A,B),{w}=F,G=[[.7,1.9,1.1,2.5,{c:'#1c1d20',canat:1}]],U=[3.0,7.2,.05,3.05];
  zidGol(z,F,0,H,T,GRI,[...G,U]);for(const g of G)geam(z,det,F,g,GRI);timpan(z,F,H,h,T,GRI);
  // poarta ridicată și hala din spatele ei, cu elevatorul albastru
  const f=(u,e,y)=>V3(F.p(u,e),y),[a,b,,y1]=U,ad=5;z.quad(f(a,-ad,.06),f(b,-ad,.06),f(b,-ad,y1),f(a,-ad,y1),V,[.16,.17,.17]);z.quad(f(a,0,.06),f(a,-ad,.06),f(a,-ad,y1),f(a,0,y1),V,[.11,.12,.12]);z.quad(f(b,-ad,.06),f(b,0,.06),f(b,0,y1),f(b,-ad,y1),V,[.15,.16,.16]);z.quad(f(a,-ad,y1),f(b,-ad,y1),f(b,0,y1),f(a,0,y1),V,[.05,.05,.055]);z.quad(f(a,0,.07),f(b,0,.07),f(b,-ad,.07),f(a,-ad,.07),S.BETON,[.42,.41,.40]);
  F.cut(z,(a+b)/2,y1-.12,-.12,(b-a)/2,.14,.1,V,[.20,.21,.22]);for(const u of[a+.8,b-.9])F.cut(z,u,1.2,-3.2,.12,1.15,.14,V,[.03,.12,.42]);F.cut(z,(a+b)/2,.62,-4.4,1.4,.5,.3,V,[.05,.14,.36]);
  const K=latura(B,C),GK=[1.6,4.2,6.4,8.6,11].map(u=>[u,u+.7,1.0,2.7,{c:'#1c1d20',canat:1}]);zidGol(z,K,0,H,T,GRI,GK);for(const g of GK)geam(z,det,K,g,GRI);const E=latura(C,D),J=latura(D,A);E.pan(z,0,E.w,0,0,H,T,GRI,GRI);timpan(z,E,H,h,T,GRI);J.pan(z,0,J.w,0,0,H,T,GRI,GRI);for(const Q of[F,K,E,J])Q.pan(z,Q===F?U[1]:0,Q.w,.02,0,.35,T,[.13,.13,.13],[.13,.13,.13]);
  const o=.45,m=[(A[0]+B[0])/2,(A[1]+B[1])/2],n=[(C[0]+D[0])/2,(C[1]+D[1])/2],nf=(p,d)=>[p[0]+CO*d,p[1]+SI*d],la=(p,s)=>[p[0]+SI*s,p[1]-CO*s],e=H-.18;
  doua(z,V3(nf(la(B,-o),-o),e),V3(nf(m,-o),H+h+.12),V3(nf(n,o),H+h+.12),V3(nf(la(C,-o),o),e),S.TABLA,TIG,[.3,.3,.3]);doua(z,V3(nf(m,-o),H+h+.12),V3(nf(la(A,o),-o),e),V3(nf(la(D,o),o),e),V3(nf(n,o),H+h+.12),S.TABLA,TIG,[.3,.3,.3]);
  det.strung(...F.p(w+.05,.08),[[.05,.1],[.05,H-.2]],6,V,TIG)};
const itp={id:'ghica_itp',o:[-535,-1492],az:AZ,goleste:[dr(-13,19,2.9,17)],faraFirme:['Service auto papy'],
  sol:[{m:'asfalt_vechi',h:.13,c:'#b3aa9c',p:dr(-13,19,3.1,17.6)},{m:'asfalt_vechi',h:.12,c:'#aaa294',p:dr(-6.4,5.8,17.6,34)}],
  garduri:[{t:'scanduri',c:'#26282c',h:2.1,p:[[19,8],[14.6,8]]},{t:'zid',c:'#6d6b69',h:1.75,p:[[12.4,8],[10,8]]},{t:'mesh',c:'#17181b',h:2.2,p:[[-.4,8],[-7,8]]}],
  obiecte:[['sedan',7.6,12.6,84,1,.02,'#e9eaec'],['sedan',-3.6,12.4,80,1,.02,'#e4e6e8'],['suv',.6,24,88,1,.02,'#2a4d8f'],['hatch',-4.6,16.6,92,1,.02,'#b9bcc0']],
  pomi:[[4,17.6,5.2,66],[12,23.5,4.6,74],[4,-10.6,5,62]],
  firme:[{pct:[[12.7,17.7],[7.5,17.7]],w:5.2,h:1.55,y:3.2,d:'itp_papy'},{pct:[[-.2,7.86],[-7.2,7.86]],w:7,h:.62,y:2.5,d:'service_papy'}],
  anume({z,det}){const F=latura(I(-.2,8),I(-7.2,8));F.cut(z,.2,1.45,0,.2,1.45,.2,T,[.36,.35,.34]);F.cut(z,3.5,2.8,-.02,3.55,.36,.11,V,[.015,.015,.017]);for(let y=.35;y<2.2;y+=.17)F.cut(z,3.7,y,0,3.3,.035,.015,V,[.015,.016,.018]);
    const P=latura(I(12.4,8),I(10,8));for(const u of[.6,1.5])P.cut(z,u,1.2,.16,.27,.32,.08,V,[.62,.63,.62]);P.cut(z,2.45,1.1,0,.1,1.1,.14,V,[.06,.06,.065])}};
// ------------------------------------------------ parcarea acoperită a hotelului Red Comfort și spălătoria Jet-On
const O=loc(273,-769);
corp[5010]=(z,det)=>{const A=O(-6,-13),B=O(2.6,-13),C=O(2.6,-29),D=O(-6,-29),H=3.5,AL=[.86,.87,.87],F=latura(A,B),R=latura(B,C);
  for(const K of[latura(C,D),latura(D,A)])K.pan(z,0,K.w,0,0,H,T,AL,AL);z.plan([[A,B,C,D]],H,S.TABLA,[1.1,1.1,1.1]);F.pan(z,0,F.w,0,0,H,T,AL,AL);
  // boxele de spălare, deschise spre alee
  const n=3,bw=R.w/n;for(let i=0;i<=n;i++)R.cut(z,i*bw,H/2,-2,.09,H/2,2,V,AL);R.pan(z,0,R.w,-4,0,H,V,[.13,.22,.46],[.30,.40,.62]);R.cut(z,R.w/2,H-.05,0,R.w/2+.1,.3,.12,V,[.03,.09,.34]);for(let i=0;i<n;i++)R.cut(z,(i+.5)*bw,1.2,-3.7,.35,.75,.2,V,[.72,.73,.74]);z.plan([[...[0,R.w].map(u=>R.p(u,0)),...[R.w,0].map(u=>R.p(u,-4))]],.1,S.BETON,[.6,.6,.6])};
corp[5087]=(z,det)=>{const A=O(9.8,-7.4),B=O(23,-7.4),C=O(23,-27),D=O(9.8,-27),AL=[.92,.92,.90],OT=[.66,.62,.55],F=latura(A,B),L=latura(D,A),y0=4.7,y1=5.3,h=u=>y0+(y1-y0)*u/L.w;
  // zidul alb de pe alee și din capătul străzii, apoi poarta verde
  L.cut(z,L.w/2,1.2,-.12,L.w/2,1.2,.12,T,AL);F.cut(z,.95,1.2,-.12,.95,1.2,.13,T,AL);for(const u of[2.7,4.3])F.cut(z,u,1.12,-.1,.78,1.05,.04,V,[.03,.12,.075]);for(let u=2.1;u<5;u+=.4)F.cut(det,u,1.12,-.05,.02,1.03,.02,V,[.02,.08,.05]);const S2=latura(C,D);S2.cut(z,S2.w/2,1.2,-.12,S2.w/2,1.2,.12,T,AL);
  // copertina: tablă pe grinzi cu zăbrele
  const q=(u,v,y)=>V3(O(u,v),y),o=.5;doua(z,q(9.8-o,-7.4+o,y1+.1),q(23+o,-7.4+o,y1+.1),q(23+o,-27-o,y0-.05),q(9.8-o,-27-o,y0-.05),S.TABLA,[.42,.40,.37],[.16,.15,.14]);F.cut(z,F.w/2,y1+.04,o,F.w/2+o,.09,.03,V,[.24,.23,.22]);L.cut(z,L.w/2,(y0+y1)/2-.06,o,L.w/2+o,.05,.02,V,[.3,.29,.27]);
  const bara=(a,ya,b,yb,g=.045)=>{const K=latura(a,b),dy=yb-ya,l=Math.hypot(K.w,dy),n=[0,1].map(i=>i?b:a);if(K.w<.05)return z.strung(a[0],a[1],[[g*1.3,ya],[g*1.3,yb]],6,V,OT);const nx=-dy/l*g,ny=K.w/l*g,u=(p,s,e,y)=>new THREE.Vector3(p[0]+(K.p(1,0)[0]-K.p(0,0)[0])*nx*s+(K.p(0,1)[0]-K.p(0,0)[0])*e*g,y+ny*s,p[1]+(K.p(1,0)[1]-K.p(0,0)[1])*nx*s+(K.p(0,1)[1]-K.p(0,0)[1])*e*g);for(const e of[1,-1]){const Q=[u(n[0],-1,e,ya),u(n[1],-1,e,yb),u(n[1],1,e,yb),u(n[0],1,e,ya)];det.quad(...(e>0?Q:Q.reverse()),V,OT)}};
  const col=[-7.6,-12.4,-17.2,-22,-26.6],ys=v=>h(27+v),US=[10.1,14.3,18.5,22.8];for(const v of col){const y=ys(v),jos=y-1.15;for(const u of US)if(u<11||u>22||v===col[0]||v===col[4]||u===18.5)bara(O(u,v),0,O(u,v),y);bara(O(10.1,v),y-.08,O(22.8,v),y-.08,.06);bara(O(10.1,v),jos,O(22.8,v),jos);US.slice(0,3).forEach((u,i)=>{const e=US[i+1],m=(u+e)/2;bara(O(u,v),jos,O(m,v),y);bara(O(m,v),y,O(e,v),jos)})}
  for(const u of[10.1,22.8])for(let i=0;i<4;i++){const a=col[i],b=col[i+1],m=(a+b)/2;bara(O(u,a),ys(a)-1.15,O(u,b),ys(b)-1.15);bara(O(u,a),ys(a)-1.15,O(u,m),ys(m));bara(O(u,m),ys(m),O(u,b),ys(b)-1.15)}};
const hotel={id:'ghica_hotel',o:[273,-769],az:AZ,goleste:[dr(-9,25,-13,-.2)],faraFirme:['Spalatoria Jet-On'],
  sol:[{m:'asfalt_vechi',h:.13,c:'#a59d91',p:dr(-9,25,-7.4,-.1)},{m:'pavele',h:.14,p:dr(2.6,9.8,-31,-7.4)},{m:'asfalt_vechi',h:.12,c:'#8f8a83',p:dr(9.8,25,-27,-7.4)},{m:'asfalt_vechi',h:.13,c:'#a59d91',p:dr(-9,2.6,-13,-7.4)}],
  garduri:[{t:'zid',c:'#cfc9bf',h:.42,p:[[-9,-7.2],[1.9,-7.2]]}],
  obiecte:[['duba',16.2,-10.4,90,1,.02,'#e6e7e8'],['break_',18.7,-9.9,90,1,.02,'#8e9196'],['sedan',21.4,-9.6,90,1,.02,'#c5c8cb'],['sedan',24.2,-6.6,62,1,.02,'#eceded'],['hatch',-2,-10.4,8,1,.02,'#31353c']],
  pomi:[[0,-12.4,8.9,82],[5,5.6,9.1,74],[12,15.5,9.2,66],[14,-14,-1.7,70]],
  firme:[{pct:[[-5.6,-7.02],[-2,-7.02]],w:3.5,h:1.7,y:.44,d:'jeton_ban'},{pct:[[-1.8,-7.02],[1.8,-7.02]],w:3.5,h:1.7,y:.44,d:'jeton_ban'},{pct:[[-4.6,-8.35],[2.2,-8.35]],w:6.8,h:.75,y:3.0,d:'jeton'},{pct:[[9.02,-12.2],[9.02,-8.4]],w:3.8,h:2.2,y:.14,d:'easybox'},{pct:[[9.02,-16],[9.02,-12.4]],w:3.6,h:2.2,y:.14,d:'gls'}],
  anume({z,det}){const L=latura(O(9.8,-16.1),O(9.8,-8.3));L.cut(z,1.85,1.22,.38,1.85,1.1,.36,V,[.55,.57,.60]);L.cut(z,5.8,1.22,.38,1.95,1.1,.36,V,[.62,.05,.06]);L.cut(z,5.8,2.42,.55,2.05,.05,.6,V,[.85,.85,.85]);
    const F=latura(O(-4.7,-8.5),O(2.3,-8.5));F.cut(z,3.5,3.38,-1.6,3.5,.38,1.7,V,[.05,.12,.40]);F.cut(z,3.5,2.97,-1.6,3.45,.03,1.65,V,[.8,.81,.82],{jos:1});for(const u of[.15,6.85])for(const n of[0,-3.1])F.cut(z,u,1.5,n,.05,1.5,.05,V,[.7,.71,.72]);for(const u of[-.9,.95,2.8,4.65,6.5])F.cut(det,u,1.1,1.43,.03,1.1,.03,V,[.78,.79,.8])}};
// ------------------------------------------------ tinichigeria: burlane, găleți și coșuri de fum pe trotuar
const N=loc(620,-454),TN=[2.6,9,9.6,19],zinc=[.60,.63,.66];
corp[1633]=(z,det)=>{const [a,e,c,d]=TN,A=N(e,c),B=N(a,c),C=N(a,d),D=N(e,d),H=3.3,CR=[.80,.70,.50],AL=[.84,.82,.76],F=latura(A,B),{w}=F,G=[2.4,4.2,1.15,2.75,{c:'#eceae4',canat:3}];
  zidGol(z,F,0,H,T,CR,[G]);geam(z,det,F,G,CR);for(const [p,q] of[[.35,1.9],[4.55,w-.3]])F.cut(z,(p+q)/2,1.5,.01,(q-p)/2,1.3,.02,T,AL);for(const y of[2.95,3.08,3.2])F.cut(det,w/2,y,.03,w/2,.04,.04+.03*(y-2.95)/.12,T,CR);F.cut(det,.95,2.2,.05,.1,.09,.01,V,[.03,.04,.12]);
  for(const K of[latura(B,C),latura(C,D),latura(D,A)])K.pan(z,0,K.w,0,0,H,T,CR.map(v=>v*.85),CR);const o=.6,m=1.75,q=(u,v,y)=>V3(N(u,v),y),x=(a+e)/2,TB=[1.1,.36,.38];doua(z,q(e+o,c-o,H),q(a-o,c-o,H),q(x-.4,c+3.4,H+m),q(x+.4,c+3.4,H+m),S.TIGLA2,TB,[.62,.52,.36]);doua(z,q(a-o,c-o,H),q(a-o,d+o,H),q(x-.4,d-3,H+m),q(x-.4,c+3.4,H+m),S.TIGLA2,TB,[.62,.52,.36]);doua(z,q(e+o,d+o,H),q(e+o,c-o,H),q(x+.4,c+3.4,H+m),q(x+.4,d-3,H+m),S.TIGLA2,TB,[.62,.52,.36]);doua(z,q(a-o,d+o,H),q(e+o,d+o,H),q(x+.4,d-3,H+m),q(x-.4,d-3,H+m),S.TIGLA2,TB,[.62,.52,.36]);F.cut(z,w/2,H-.02,o,w/2+o,.1,.03,V,[.72,.52,.28]);for(const [u,l] of[[-.25,2.9],[w-.1,2.7]])z.strung(...F.p(u,.3),[[.09,.1],[.09,l]],10,V,zinc)};
const tin={id:'ghica_tinichigiu',o:[620,-454],az:AZ,goleste:[dr(-4.5,22.5,2.6,12)],
  harta(D){D.b[1633][5]=inel([[TN[0],TN[2]],[TN[1],TN[2]],[TN[1],TN[3]],[TN[0],TN[3]]].map(p=>N(...p)))},
  sol:[{m:'asfalt_vechi',h:.14,c:'#77757a',p:dr(-4.5,22.5,6.8,9.7)},{m:'asfalt_vechi',h:.13,c:'#c3bcae',p:dr(-2.6,1.2,2.5,6.8)},{m:'asfalt_vechi',h:.13,c:'#c3bcae',p:dr(9,13,2.5,6.8)},{m:'iarba',h:.12,p:dr(1.2,9,2.6,6.8)}],
  ziduri:[[-1.7,2.3,9.6,12.4],[11.9,16,9.6,14],[16.2,21.8,9.8,15]],garduri:[],
  pomi:[[13,1.9,5.7,64],[12,-5.6,5,112],[12,-10.5,5.2,98],[4,17.8,16.4,78]],
  anume({z,det}){const AL=[.86,.86,.84];
    {// chioșcul cu tâmplărie albă și banca
      const F=latura(N(2.3,9.6),N(-1.7,9.6)),{w}=F,VI=[.80,.79,.75],RO=[.17,.06,.055];F.cut(z,w/2,1.35,-1.4,w/2,1.35,1.4,T,VI);F.cut(z,w/2,2.78,-1.2,w/2+.25,.07,1.75,S.TABLA,[.62,.68,.70]);
      for(const [a,b,c,d] of[[.35,2.6,.75,1.25],[.35,2.6,1.3,2.0],[.35,2.6,2.05,2.5],[2.75,3.65,.2,1.0],[2.75,3.65,1.05,2.5]]){F.cut(z,(a+b)/2,(c+d)/2,.03,(b-a)/2,(d-c)/2,.03,V,AL);F.pan(z,a+.08,b-.08,.075,c+.08,d-.08,V,[1,1,1],[1,1,1],[3,1,0,.4+a*.1],.28)}
      for(const [a,b,c,d] of[[.12,.12,1.35,1.35],[w-.08,.08,1.35,1.35],[w/2,w/2,2.6,.1],[1.35,1.3,.32,.32]])F.cut(z,a,c,.03,b,d,.03,V,RO);F.cut(z,1.3,.45,.45,1.2,.03,.2,V,[.35,.16,.08]);for(const u of[.3,2.3])F.cut(z,u,.22,.45,.04,.22,.18,V,[.12,.12,.12])}
    {// poarta verde și curtea întunecată
      const F=latura(N(11.9,9.7),N(9.2,9.7));F.pan(z,0,F.w,-2.4,0,2.5,V,[.035,.034,.03],[.03,.03,.028]);F.cut(z,F.w/2,2.55,-1.1,F.w/2,.05,1.3,S.TABLA,[.30,.28,.25],{jos:1});for(const u of[.45,1.3]){F.cut(z,u,1.0,0,.41,.9,.03,V,[.03,.21,.11]);for(let k=0;k<6;k++)F.cut(det,u-.34+k*.136,1.3,.035,.012,.55,.012,V,[.05,.28,.16])}}
    {// atelierul scund, cu tablă roșie peticită într-o parte
      const F=latura(N(16,9.6),N(11.9,9.6)),{w}=F,TE=[.62,.59,.53];F.cut(z,w/2,1.42,-2.1,w/2,1.42,2.1,T,TE);F.cut(z,w/2,2.92,-2,w/2+.35,.06,2.5,S.TABLA,[.50,.47,.42]);F.cut(z,w+.02,2.55,-1.6,.03,.4,1.6,V,[.50,.06,.05]);for(const [a,b,c,d] of[[.3,1.2,1.0,2.0],[1.9,2.7,.95,2.45],[2.95,3.75,.1,2.1]]){F.cut(z,(a+b)/2,(c+d)/2,.01,(b-a)/2,(d-c)/2,.03,V,AL);F.pan(z,a+.07,b-.07,.05,Math.max(c,1)+.07,d-.07,V,[1,1,1],[1,1,1],[3,1,0,.7],.28)}
      const Q=latura(N(21.8,9.8),N(16.2,9.8));Q.cut(z,Q.w/2,1.2,-2.5,Q.w/2,1.2,2.5,T,[.55,.55,.53]);const q=(u,n,y)=>V3(Q.p(u,n),y);doua(z,q(-.3,.4,2.35),q(Q.w+.3,.4,2.35),q(Q.w+.3,-2.6,3.4),q(-.3,-2.6,3.4),S.TABLA,[.36,.33,.29]);doua(z,q(Q.w+.3,-5.2,2.35),q(-.3,-5.2,2.35),q(-.3,-2.6,3.4),q(Q.w+.3,-2.6,3.4),S.TABLA,[.36,.33,.29]);Q.cut(z,1.2,1.1,.02,.5,1.05,.02,V,[.28,.27,.25])}
    // marfa: pâlnii pe jos, găleți, burlane și căciuli de coș cu acoperiș ascuțit
    const r=alea(927),st=(u,v,P,c,n=9,o)=>det.strung(...N(u,v),P,n,V,c,o),y=.14,ne=[.07,.072,.08],ru=[.24,.12,.07];
    const palnie=(u,v)=>{const h=.24+r()*.12,k=1+r()*.35;st(u,v,[[.17+r()*.05,y],[.022,y+h],[.018,y+h+.07]],zinc.map(q=>q*k*1.25))},galeata=(u,v,b)=>{const R=.13+r()*.05,h=.26+r()*.1;st(u,v,[[R*.75,b],[R,b+h],[R*.93,b+h],[R*.7,b+.04]],zinc.map(q=>q*(.95+r()*.4)))},cos=(u,v,b)=>{const c=r()<.7?ne:ru,h=.34+r()*.14,p=N(u,v);det.cutie(p[0],b+h/2,p[1],ANG,.12,h/2,.12,V,c);st(u,v,[[.21,b+h],[.01,b+h+.2]],c.map(q=>q*1.3),4,{a0:ANG+Math.PI/4,fatetat:1})},burlan=(u,v,h)=>st(u,v,[[.07,y],[.07,y+h]],r()<.25?ru:zinc.map(q=>q*(.8+r()*.3)),8);
    for(let u=2.8;u<9;u+=.36)palnie(u+r()*.1,8.15+r()*.15);for(let u=2.9;u<9;u+=.42)r()<.6?galeata(u,8.6+r()*.1,y):burlan(u,8.65,.5+r()*.5);
    {const p=N(5.9,9.05);z.cutie(p[0],.55,p[1],ANG,2.9,.40,.28,V,[.30,.27,.23]);for(let u=3.2;u<8.7;u+=.31)r()<.5?cos(u,9.0+r()*.12,.98):galeata(u,9.02,.98)}burlan(3.1,8.9,2.1);burlan(8.8,8.95,1.7);
    {const a=N(3.4,8.95);det.strung(...a,[[.42,1.7],[.10,1.98],[.10,2.5]],4,V,[.30,.29,.26],{fatetat:1,a0:ANG+Math.PI/4})}
    for(let u=13.4;u<20.6;u+=.38){const q=r();q<.4?palnie(u,8.4):q<.75?galeata(u,8.6,y):burlan(u,8.8,.6+r()*.7)}
    for(let i=0;i<9;i++){const p=N(13+i*.32,9.1);det.cutie(p[0],.62+r()*.25,p[1],ANG,.14,.45+r()*.2,.04,V,i%3?ne:[.35,.33,.31])}
    {const p=N(18.6,9.2);z.cutie(p[0],.85,p[1],ANG,1.5,.03,.3,V,[.55,.55,.53]);for(const e of[-1.4,1.4]){const q=N(18.6+e,9.2);z.cutie(q[0],.45,q[1],ANG,.03,.4,.25,V,[.3,.3,.3])}for(let u=17.3;u<20;u+=.36)galeata(u,9.2,.88)}}};
// ------------------------------------------------ Piese Auto și Cuptorul
const P=loc(848,-244);
corp[1796]=(z,det)=>{const A=P(15,9.3),B=P(5,9.3),C=P(5,23),D=P(15,23),AL=[.80,.77,.71],PI=[.60,.52,.40],F=latura(A,B),{w}=F,H=5.15,vf=.24,h=1.45,hb=3.3,G=[[.5,3.7,.75,2.75,{c:'#b9bcba',canat:2,sus:.55,f:.07}],[4.35,5.15,.9,2.75,{c:'#b9bcba',canat:1,sus:.55}],[5.25,6.2,.1,2.75,{c:'#d9dad6',canat:1,sus:.55}],[6.7,9.6,.75,2.75,{c:'#b9bcba',canat:2,sus:.55,f:.07}]];
  zidGol(z,F,0,H,T,AL,G);for(const g of G)geam(z,det,F,g,AL);for(const u of[.22,4.0,6.45,9.8])F.cut(z,u,1.5,.05,.18,1.5,.06,S.PIATRA,PI);
  // copertina joasă de tablă pe toată fațada
  const f=(u,n,y)=>V3(F.p(u,n),y),TB=[.52,.50,.47];doua(z,f(-.3,1.15,2.95),f(w+.3,1.15,2.95),f(w+.3,0,3.65),f(-.3,0,3.65),S.TABLA,TB,[.5,.44,.38]);F.cut(z,w/2,2.93,1.12,w/2+.32,.07,.04,V,[.20,.09,.08]);for(const u of[.4,3.3,6.6,9.6])F.cut(det,u,3.0,.55,.04,.05,.55,V,[.25,.12,.10]);
  // pereții laterali: coama e aproape de stradă, apa lungă coboară spre curte
  const la=(K,inv)=>{const n=20;for(let i=0;i<n;i++){let t=(i+.5)/n;if(inv)t=1-t;K.pan(z,K.w*i/n,K.w*(i+1)/n,0,0,t<vf?H+h*t/vf:H+h-(H+h-hb)*(t-vf)/(1-vf),T,AL,AL)}};la(latura(B,C),0);la(latura(D,A),1);const E=latura(C,D);E.pan(z,0,E.w,0,0,hb,T,AL,AL);
  const L=13.7,q=(u,d,y)=>f(u,-d,y+.08);doua(z,q(-.3,-.35,H-.1),q(w+.3,-.35,H-.1),q(w+.3,L*vf,H+h),q(-.3,L*vf,H+h),S.TABLA,[.62,.59,.53],[.4,.36,.32]);doua(z,q(w+.3,L+.4,hb-.1),q(-.3,L+.4,hb-.1),q(-.3,L*vf,H+h),q(w+.3,L*vf,H+h),S.TABLA,[.62,.59,.53],[.4,.36,.32]);for(let u=.4;u<w;u+=.7)F.cut(det,u,H+.28,-.35,.03,.05,.03,V,[.35,.33,.3]);F.cut(z,w/2,H-.02,.33,w/2+.3,.06,.03,V,[.30,.27,.24])};
const piese={id:'ghica_piese',o:[848,-244],az:AZ,goleste:[dr(-1,33,1.6,9)],
  sol:[{m:'asfalt_vechi',h:.13,c:'#a8a196',p:dr(-1,33,1.6,9.4)}],
  garduri:[{t:'nimic',p:[[8.6,7.6],[-1,7.6]]},{t:'zid',c:'#d2c9ba',h:2.2,p:[[4.6,9.2],[4.6,7.7]]}],
  obiecte:[['suv',9.4,4.9,24,1,.02,'#1d2c4e'],['sedan',21,5.6,8,1,.02,'#5f646b'],['tufis',14.2,8.7,0,.7],['tufis',7.6,8.6,40,.8],['tufis',5.4,8.5,80,.75]],
  pomi:[[2,1.4,21,112],[4,2.4,12.5,62],[12,30,10.4,88]],
  firme:[{pct:[[14.8,9.22],[5.2,9.22]],w:9.6,h:1.2,y:3.78,d:'piese_mare'},{pct:[[14.4,9.36],[11.4,9.36]],w:3,h:.62,y:1.35,d:'piese_geam'},{pct:[[8.2,9.36],[5.5,9.36]],w:2.7,h:.78,y:1.2,d:'piese_geam'},{pct:[[10.65,9.36],[10.2,9.36]],w:.45,h:1.35,y:1.05,d:'auto_vert'},{pct:[[18.6,12.6],[15.9,12.6]],w:2.7,h:1.15,y:2.35,d:'cuptor'}],
  anume({z,det}){const F=latura(P(18.7,12.7),P(15.7,12.7));F.cut(z,1.5,2.92,-.02,1.5,.62,.09,V,[.03,.034,.034]);F.cut(z,1.5,1.15,-.02,1.45,1.1,.06,V,[.05,.05,.05]);for(const u of[.55,1.5,2.45])F.cut(det,u,1.3,.06,.38,.8,.02,V,[.16,.17,.17]);
    const U=latura(P(8.6,7.6),P(-1,7.6)),sc=(a,b,h,l,p)=>{let i=0;for(let u=a;u<b;u+=p,i++){const k=.8+(i*7%5)*.09;U.cut(z,u,.12+h/2,0,l,h/2,.012,V,[.085*k,.040*k,.036*k]);U.cut(det,u,.14+h,0,l*.6,.035,.012,V,[.085*k,.040*k,.036*k])}for(const y of[.45,h-.2])U.cut(z,(a+b)/2,y,-.04,(b-a)/2,.04,.02,V,[.06,.03,.028])};sc(.05,4.1,1.35,.036,.125);sc(4.3,9.6,1.9,.062,.135);for(const u of[0,4.2,6.9,9.6])U.cut(z,u,1,-.06,.05,1,.05,V,[.05,.03,.03]);
    const Z=latura(P(32.5,9),P(20,9));Z.cut(z,Z.w/2,.55,0,Z.w/2,.55,.12,S.CARAMIDA,[1.2,.8,.7])}};
// ------------------------------------------------ insula dintre Ghica și București: mesteacăn, carpen, panoul proiectului și reclama goală
const Q=loc(958,-142),BP=[-1.6,18.6],PU=[7.6,14.9];
const insulaG={id:'ghica_insula',o:[958,-142],az:AZ,goleste:[[[-5.4,12.6],[6,13.4],[13.6,16],[10,20],[4,25],[-1,30],[-5.4,33]]],
  harta(D){D.tr=D.tr.filter(t=>{const x=t[0]/10-958,z=-t[1]/10+142,u=x*SI-z*CO,v=x*CO+z*SI;return!(u>-1&&u<30&&v>1&&v<8)})},sol:[],garduri:[],
  pomi:[[14,3.2,17.6,118],[8,11.4,16.2,64],[14,-3.4,21.6,92],[8,9.6,4.6,50],[4,-3.6,27,60]],
  obiecte:[['tufis',9.2,16.9,0,1.5],['tufis',7.9,17.8,50,1.7],['tufis',6.4,17.1,90,1.6],['tufis',5.2,16.2,20,1.2],['tufis',1.6,16.3,70,1.1],['tufis',12.2,5.2,0,.9]],
  firme:[{pct:[[PU[0]+1.15,PU[1]-.05],[PU[0]-1.15,PU[1]-.05]],w:2.3,h:2.9,y:1.55,d:'apa_ue'},{pct:[[BP[0]+2.1,BP[1]-.17],[BP[0]-2.1,BP[1]-.17]],w:4.2,h:2.85,y:3.0,d:'panza'}],
  anume({z,det}){const F=latura(Q(PU[0]+1.2,PU[1]),Q(PU[0]-1.2,PU[1]));for(const u of[0,2.4])F.cut(z,u,2.3,-.03,.05,2.3,.05,V,[.85,.85,.85]);F.cut(z,1.2,3,-.02,1.17,1.46,.02,V,[.7,.7,.7]);
    const B=latura(Q(BP[0]+2.3,BP[1]),Q(BP[0]-2.3,BP[1]));B.cut(z,2.3,4.42,0,2.3,1.6,.15,V,[.82,.83,.83]);B.cut(z,2.6,1.4,0,.42,1.4,.16,V,[.55,.66,.76]);B.cut(z,2.6,.12,0,.6,.12,.4,S.BETON,[.8,.8,.78]);const c=Q(1.9,15.6);z.cutie(c[0],.75,c[1],ANG,.33,.72,.2,V,[.62,.61,.57])}};
export const ghica=[itp,hotel,tin,piese,insulaG];
