// Mozaicul de pe pietonala veche, măsurat din fotografii: planul fiecărei figuri pe axul străzii și cele șapte medalioane făcute din bucăți.
// s = metri pe ax, de la Ion Creangă spre București; q > 0 spre Dunării. Planul e în coordonatele fotografiilor, dep(s) le aduce la clădirile din hartă.
import {uita} from './memorie.js';import * as THREE from 'three';
export const dep=s=>s<322?-3.6:s>346?0:-3.6*(346-s)/24;
// mijlocul covorului, din fotografii
const AX=[[0,3.8],[140,3.9],[148,4.35],[167,4.35],[180,3.95],[277,3.9],[302,3.5],[318,3.4],[346,-1.2],[359,-2.7],[395,-2.8],[432,-2.2],[480,-2.2],[524,-3.1],[550,-2.6],[640,-2.4],[660,-1.8],[703,-1.8],[716,-2.1],[770,-2.3],[794,-2.1],[830,-2]];
export const axa=s=>{let i=1;while(i<AX.length-1&&AX[i][0]<s)i++;const [a,p]=AX[i-1],[b,r]=AX[i],t=Math.max(0,Math.min(1,(s-a)/(b-a)));return p+(r-p)*t+dep(s)};
// lanțuri de octogoane legate: [început, sfârșit] pentru fiecare octogon; între ele rămâne legătura îngustă, cu trapeze pe margini
export const LANT=[[[100.8,105.2],[109.8,114.2],[118.6,124]],[[142.6,149.7],[152.6,157.2],[161,167]],[[187.2,195.8],[199,204.2],[207.2,211.3]],[[230.7,234.7],[237.9,244.7],[247.5,253],[255.5,261],[263.9,268.9],[272.1,277.5]],[[302.1,306.2],[309.1,317.4]],
  [[359.4,364],[367,375],[378.1,382.6],[386.7,390.9]],[[433.5,437.6],[442,447],[452.1,457.8],[461.6,468.9],[471.7,478.6]],[[550.2,556.2],[559,566.8],[569.5,573.4]],[[609.5,614.9],[619,623.5]],
  [[662,669],[673.7,677.9],[680.4,688.4],[690,696],[698,702.3]],[[725.7,734.5],[737.3,741.3],[743,749.7],[753.4,758.1],[762.2,769.4],[771,773.4]],[[794,801.3],[805.5,809.6],[812.2,818.8]]];
// octogoane singure: [s, q din fotografii, raza]
export const SINGURE=[[9.2,3.9,2.7],[81,3.9,2.8],[92.5,3.9,2.9],[171.9,2.95,2.75],[176.5,7.3,2.9],[254.2,-.2,2.8],[270.6,-.6,2.8],[524.7,-3.2,3.4],[616.2,-7.1,3],[616.2,2,2.7],[629,-2.3,3.2],[631.5,2.6,2.8],[632.8,-6.3,3],[636.2,-2,3.2],[639.4,-6.2,2.8]];
// nodurile cu pergole: [mijloc, felul octogonului din centru: 'g' brâu cenușiu, 'r' brâu roșu, 'b' câmp roșu-brun]
export const NODURI=[[19.3,'g',18.7],[43.1,'g'],[67.3,'g',66.7],[133.5,'r',132.8],[221.1,'b',221],[293.2,'g',293.6],[537,'r',537.8],[591.6,'r'],[716.3,'r'],[786.2,'r']];
// octogoanele mari dintre noduri, la capătul dinspre Ion Creangă
const MARI=[[31.4,4.4],[55.2,4.6]];
// inele simple și discuri pline: [s, q, raza, 'i' inel roșu | 'd' disc roșu cu inel cenușiu]
const INELE=[[434.8,-2.15,1.45,'d'],[476.2,-2.2,1.5,'d'],[524.7,-3.1,1.6,'d'],[676.7,-1.8,1.45,'i'],[693,-1.7,1.65,'i'],[717.6,-2.2,1.6,'i'],[730.4,-2.4,2.6,'i'],[745.6,-2.4,1.55,'i'],[764.9,-2.3,1.7,'i'],[787,-2.1,1.4,'i'],[808,-2,1.45,'i']];
export const FANTANA=[496,-2.5],LUNG=128,PM=16,RAND=7,Q_JOS=-12,Q_SUS=7;const LAT=Q_SUS-Q_JOS+1;
// medalioanele: [s, q din joc, felul]
export const MEDALIOANE=[[17.5,3.3],[43.3,3.8],[66.8,3.9],[131.9,4.4],[293.4,3.4],[538.2,-2.9],[591.4,-2.4]].map(([s,q],i)=>[s,q+dep(s),i]);
export const TIGLA=3.4;
// harta materialelor: R mozaic, G brâu roșu, B brâu cenușiu, A piatră roz (până la jumătate) sau câmp roșu-brun
export function hartaPavaj(){const W=LUNG*PM,H=RAND*LAT*PM,cv=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d',{willReadFrequently:true});x.fillStyle='#000';x.fillRect(0,0,W,H);return x},A=cv(),B=cv();
  // fiecare rând e o bucată de 128 m, cu o jumătate de metru rezervă sus și jos; q crește în jos în textură
  const pe=(x,f)=>{for(let k=0;k<RAND;k++){x.save();x.beginPath();x.rect(0,k*LAT*PM,W,LAT*PM);x.clip();x.setTransform(PM,0,0,PM,-k*LUNG*PM,(k*LAT+.5-Q_JOS)*PM);f(x);x.restore()}};
  const poli=P=>x=>{x.beginPath();P.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.closePath()},cerc=(s,q,r)=>x=>{x.beginPath();x.arc(s,q,r,0,7)},lin=(...P)=>x=>{x.beginPath();P.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p))};
  const plin=(c,f,g=A)=>pe(g,x=>{x.fillStyle=c;f(x);x.fill()}),trage=(c,f,w=.32,taie)=>pe(A,x=>{if(taie){taie(x);x.clip()}x.strokeStyle=c;x.lineWidth=w;x.lineJoin='miter';f(x);x.stroke()}),MOZ='#f00',ROS='#ff0',GRI='#f0f',BET='#000';
  const oct=(a,b,c0,h,t=h*.585)=>[[a,c0-h+t],[a+t,c0-h],[b-t,c0-h],[b,c0-h+t],[b,c0+h-t],[b-t,c0+h],[a+t,c0+h],[a,c0+h-t]],reg=(s,q,r)=>oct(s-r,s+r,q,r);
  const brau=(P,c=ROS)=>trage(c,poli(P),.62,poli(P));// jumătatea dinăuntru a liniei
  // covoarele fără margini: piatra roz dinaintea Crinului Vechi, piațeta fântânii, malul de la Colfescu
  plin(MOZ,poli([[404,.1],[414.8,.1],[414.8,3.6],[431,3.6],[431,-8.8],[414.8,-8.8],[414.8,-6.1],[404,-6.1]]));plin('#780000',poli([[404,.1],[414.8,.1],[414.8,3.6],[431,3.6],[431,-8.8],[414.8,-8.8],[414.8,-6.1],[404,-6.1]]),B);plin(MOZ,cerc(400.7,-2.7,3.35));for(let k=0;k<4;k++)plin('#500000',cerc(399.4-k*.3,-2.7,2.6),B);
  plin(MOZ,poli([[433,3.8],[478,4.6],[511,6.6],[511,-10.6],[478,-9.6],[466,-8.2],[433,-7.9]]));plin(MOZ,poli([[326,-1],[329.2,4.9],[329.2,7.8],[331.8,7],[331.8,-5.5],[329.4,-6.2]].map(([s,q])=>[s,q+dep(329)+.2])));plin(MOZ,poli([[343.6,2],[345.6,2],[345.6,-8],[343.6,-8]]));
  for(const [s,l,q0,q1] of[[345.6,6,-7,-3.4],[107,3,0,3],[139.4,2.6,1.3,5]].map(([s,l,a,b])=>[s,l,a+dep(s),b+dep(s)])){plin(MOZ,poli([[s,q0],[s+l,q0],[s+l,q1],[s,q1]]));plin('#6a0000',poli([[s,q0],[s+l,q0],[s+l,q1],[s,q1]]),B)}
  for(const [s,q,r] of SINGURE){const P=reg(s,q+dep(s),r);plin(MOZ,poli(P));brau(P)}
  // covorul alb de la capătul dinspre Ion Creangă
  plin(MOZ,poli([[11,1.6],[13,1.6],[13,6.2],[11,6.2]].map(([s,q])=>[s,q+dep(0)])));
  for(const [s,r] of MARI){const c=axa(s);const P=oct(s-r,s+r,c,4.75,2.6);plin(MOZ,poli(P));brau(P);trage(GRI,poli(oct(s-2.9,s+2.9,c,2.9)),.3);for(const e of[-1,1])trage(ROS,lin([s+e*(r+1.4),c-1.6],[s+e*(r+1.4),c+1.6]),.26)}
  for(const L of LANT){const h=2.95,m=1.3,t=h-m,s0=L[0][0],s1=L.at(-1)[1],c=axa((s0+s1)/2),jos=s0>433&&s1<479,P=L.length>1?oct(s0,s1,c,h,t):0;if(P&&!jos){plin(MOZ,poli(P));brau(P)}
    L.forEach(([a,b],i)=>{const cc=c,O=oct(a,b,cc,h,Math.min(t,(b-a)*.46));if(jos){plin(MOZ,poli(O));trage(ROS,poli(O),.3)}else trage(ROS,poli(O),.3,P?poli(P):0);const n=L[i+1];if(n)for(const e of[-1,1])trage(ROS,lin([b,cc+e*m],[n[0],cc+e*m]),.3)})}
  for(const [s0,f,sc] of NODURI){const c=axa(s0),V=[[-7.6,-2.3],[-5.4,-4.6],[-4.4,-3.6],[-3.1,-4.95],[3.1,-4.95],[4.4,-3.6],[5.4,-4.6],[7.6,-2.3],[7.6,2.3],[5.4,4.6],[4.4,3.6],[3.1,4.95],[-3.1,4.95],[-4.4,3.6],[-5.4,4.6],[-7.6,2.3]].map(([u,v])=>[s0+u,c+v]);
    plin(MOZ,poli(V));brau(V);for(const e of[-4.4,4.4])trage(ROS,lin([s0+e,c-3.6],[s0+e,c+3.6]),.3);for(const e of[-6,6])trage(ROS,lin([s0+e,c-1.5],[s0+e,c+1.5]),.26);
    const o=oct((sc||s0)-(f==='b'?4.4:3.1),(sc||s0)+(f==='b'?4.4:3.1),c,2.95);if(f==='b'){plin('#ff0000',poli(o),B);plin(GRI,poli(reg(s0-.4,c-.2,.85)))}else trage(f==='g'?GRI:ROS,poli(o),.32);if(s0===43.1)plin('#780000',poli(o),B)}
  // în jurul rozetei și al spicelor nu se mai vede brâul de sub ele
  for(const [s,q,r,f] of INELE){const y=q+dep(s);if(f==='d'){plin(MOZ,cerc(s,y,r));plin('#ff0000',cerc(s,y,r-.25),B);trage(GRI,cerc(s,y,r-.12),.26)}else trage(ROS,cerc(s,y,r-.12),.26)}
  // fântâna: dale de beton între rondouri
  plin(BET,cerc(FANTANA[0],FANTANA[1],7.6));plin(BET,poli([[485.6,-3.8],[490,-3.8],[490,-.6],[485.6,-.6]]));
  const a=A.getImageData(0,0,W,H).data,b=B.getImageData(0,0,W,H).data;for(let i=0;i<a.length;i+=4)a[i+3]=b[i];for(const q of[A,B])q.canvas.width=q.canvas.height=1;
  const t=new THREE.DataTexture(new Uint8Array(a.buffer),W,H,THREE.RGBAFormat);t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=8;t.needsUpdate=true;return uita(t)}
// cele șapte medalioane, fiecare într-o țiglă de 3,4 m: rozeta, spicele, floarea-soarelui, rombul țesut, porumbul, roza vânturilor, discul gol
export function texDesene(){const N=512,c=document.createElement('canvas');c.width=N*4;c.height=N*2;const x=c.getContext('2d');let s=4711;const r=()=>(s=(s*16807)%2147483647)/2147483647,pix=N/TIGLA;
  const nu=(R,G,B,d)=>()=>{const v=1-d+r()*2*d;return`rgb(${R*v},${G*v},${B*v})`},alb=nu(214,208,198,.1),gri=nu(104,110,114,.13),ros=nu(142,82,72,.17),crem=nu(206,188,158,.09),roz=nu(188,142,124,.12),visiniu=nu(128,74,78,.1),mov=nu(122,112,118,.1),negru=nu(52,54,60,.2);
  const buc=(P,col,j=1.6)=>{x.fillStyle=col;x.beginPath();P.forEach(([a,b],i)=>{const p=[a+(r()-.5)*j,b+(r()-.5)*j];i?x.lineTo(...p):x.moveTo(...p)});x.closePath();x.fill();x.strokeStyle='rgba(50,46,42,.45)';x.lineWidth=.9;x.stroke()};
  const M=pix,loc=(cx,cy,a,P)=>{const C=Math.cos(a),S=Math.sin(a);return P.map(([u,v])=>[(cx+u*C-v*S)*M,(cy+u*S+v*C)*M])},drept=(cx,cy,w,h,a,col)=>buc(loc(cx,cy,a,[[-w,-h],[w,-h],[w,h],[-w,h]]),col),petala=(cx,cy,l,w,a,col)=>buc(loc(cx,cy,a,[[-l,0],[-l*.1,-w],[l,0],[-l*.1,w]]),col);
  const disc=(R,col,gran=0)=>{x.save();x.beginPath();x.arc(0,0,R*M,0,7);x.fillStyle=col;x.fill();x.clip();for(let i=0;i<R*R*2600;i++){const v=r();x.fillStyle=v<.5?`rgba(40,36,30,${.10+gran})`:`rgba(235,228,214,${.10+gran})`;x.fillRect((r()-.5)*2*R*M,(r()-.5)*2*R*M,1+r()*1.6,1+r()*1.6)}x.restore()};
  // inel din bucăți de piatră, pe două rânduri strâmbe
  const inel=(R0,R1,f)=>{x.fillStyle='rgb(96,88,80)';x.beginPath();x.arc(0,0,R1*M,0,7);x.arc(0,0,R0*M,0,7,true);x.fill();const k=2,g=(R1-R0)/k;for(let e=0;e<k;e++){const a0=R0+e*g+.008,a1=a0+g-.016,n=Math.round(6.283*a1/.17);let a=r();for(let i=0;i<n;i++){const b=a+6.283/n*(.88),d=(r()-.5)*.05;buc([[Math.cos(a)*a0*M,Math.sin(a)*a0*M],[Math.cos(a+d)*a1*M,Math.sin(a+d)*a1*M],[Math.cos(b+d)*a1*M,Math.sin(b+d)*a1*M],[Math.cos(b)*a0*M,Math.sin(b)*a0*M]],f(),2.4);a+=6.283/n}}};
  const spic=(cx,cy,a,L)=>{const n=Math.round(L/.115);for(let i=0;i<n;i++)for(const e of[-1,1]){const u=-L/2+i*L/n;const p=loc(cx,cy,a,[[u,0],[u+.09,e*.115],[u+.21,e*.115],[u+.12,0]]);buc(p,i%4===3?crem():alb(),1)}petala(cx+Math.cos(a)*L*.62,cy+Math.sin(a)*L*.62,.12,.045,a,alb())};
  const floare=(cx,cy,R,n)=>{for(let i=0;i<n;i++)petala(cx+Math.cos(i/n*6.283)*R*.80,cy+Math.sin(i/n*6.283)*R*.80,R*.22,R*.125,i/n*6.283,alb());x.save();x.beginPath();x.arc(cx*M,cy*M,R*.66*M,0,7);x.fillStyle='rgb(196,186,172)';x.fill();for(let q=R*.60;q>.03;q-=.07){const k=Math.round(6.283*q/.075);for(let i=0;i<k;i++){const a=(i+q*31%1)/k*6.283;x.fillStyle=(i+Math.round(q*90))%2?negru():alb();x.beginPath();x.arc((cx+Math.cos(a)*q)*M,(cy+Math.sin(a)*q)*M,.025*M,0,7);x.fill()}}x.restore()};
  const D=[()=>{inel(1.28,1.52,ros);disc(1.29,'rgb(108,112,114)');disc(.87,'rgb(204,192,174)');for(let i=0;i<12;i++){const a=i/12*6.283+.12;x.fillStyle=alb();x.beginPath();x.arc(Math.cos(a)*1.08*M,Math.sin(a)*1.08*M,.12*M,0,7);x.fill();x.strokeStyle='rgba(60,56,52,.5)';x.stroke()}
      for(let i=0;i<6;i++){const a=i/6*6.283;x.save();x.rotate(a);x.fillStyle=visiniu();x.beginPath();x.moveTo(.03*M,0);x.quadraticCurveTo(.42*M,-.26*M,.86*M,0);x.quadraticCurveTo(.42*M,.26*M,.03*M,0);x.fill();x.strokeStyle='rgba(60,40,40,.5)';x.stroke();x.restore()}},
    ()=>{inel(1.32,1.58,alb);disc(1.33,'rgb(186,170,146)',.05);for(const [a,l] of[[-.62,1.5],[.52,1.25]])spic(.12*Math.cos(a),Math.sin(a)*.45+.1,a,l);for(let i=0;i<4;i++){const u=-.75+i*.5,v=-.92+Math.abs(i-1.5)*.18;buc([...Array(6)].map((_,k)=>[(u+Math.cos(k*1.047)*.13)*M,(v+Math.sin(k*1.047)*.13)*M]),i%2?alb():crem())}for(let i=0;i<7;i++)drept(-.9+i*.3,1.02-Math.abs(i-3)*.09,.12,.035,(i-3)*-.12,alb())},
    ()=>{inel(1.06,1.30,ros);disc(1.07,'rgb(172,128,100)',.04);floare(0,0,1.0,18)},
    ()=>{const w=1.03,h=1.33,rm=(k,col)=>{x.fillStyle=col;x.beginPath();x.moveTo(-w*k*M,0);x.lineTo(0,-h*k*M);x.lineTo(w*k*M,0);x.lineTo(0,h*k*M);x.closePath();x.fill()};rm(1,'rgb(118,96,98)');rm(.84,'rgb(170,148,132)');const p=.082,g=.19;for(let i=-10;i<=10;i++)for(let j=-7;j<=7;j++){const u=i*p,v=(j+(i%2?.5:0))*g,m=Math.abs(u)/w+Math.abs(v)/h;if(m>.80)continue;const k=Math.floor(m/.80*5);drept(u,v,p*.46,g*.46,0,[visiniu,alb,ros,alb,alb][k]())}},
    ()=>{inel(1.33,1.60,()=>r()<.7?roz():ros());disc(1.34,'rgb(112,106,94)',.16);x.save();const L=.62,W=.21,p=.066;for(let u=-L;u<=L;u+=p)for(let v=-W;v<=W;v+=p){const m=W*Math.sqrt(Math.max(0,1-(u/L)**4));if(Math.abs(v)<m)drept(u-.02,v-.82,p*.44,p*.44,0,r()<.12?crem():alb())}for(const e of[-1,1])for(let i=0;i<4;i++)petala(.58-i*.1,-.82+e*(.13+i*.03),.24,.05,e*(.25+i*.12),i%2?crem():gri());x.restore();floare(.36,.30,.72,22);spic(-.52,.52,-1.05,1.15)},
    ()=>{inel(1.30,1.55,ros);disc(1.31,'rgb(186,180,170)',.3);for(let i=0;i<8;i++){const a=i/8*6.283,l=i%2?1.22:1.29,b=.30,q=.42;for(const e of[-1,1]){x.fillStyle=(e>0?nu(112,104,112,.05):nu(134,126,132,.05))();x.beginPath();x.moveTo(0,0);x.lineTo(Math.cos(a+e*q)*b*M,Math.sin(a+e*q)*b*M);x.lineTo(Math.cos(a)*l*M,Math.sin(a)*l*M);x.closePath();x.fill();x.strokeStyle='rgba(60,54,58,.5)';x.lineWidth=.8;x.stroke()}}x.fillStyle='rgb(92,84,80)';x.beginPath();x.arc(0,0,.07*M,0,7);x.fill()},
    ()=>{inel(1.24,1.50,ros);disc(1.25,'rgb(192,182,166)',.03);x.strokeStyle='rgba(60,54,48,.7)';x.lineWidth=1.2;x.beginPath();x.moveTo(-1.24*M,.03*M);x.lineTo(1.24*M,-.02*M);x.stroke()}];
  D.forEach((f,i)=>{x.save();x.translate((i%4+.5)*N,((i>>2)+.5)*N);f();x.restore()});
  // uzură: pete și fisuri peste desen, fără să atingă marginile transparente
  x.globalCompositeOperation='source-atop';for(let i=0;i<70;i++){const a=r()*N*4,b=r()*N*2,q=20+r()*90,g=x.createRadialGradient(a,b,0,a,b,q);g.addColorStop(0,`rgba(60,56,48,${.05+r()*.12})`);g.addColorStop(1,'rgba(60,56,48,0)');x.fillStyle=g;x.fillRect(a-q,b-q,2*q,2*q)}x.strokeStyle='rgba(34,31,28,.5)';for(let i=0;i<12;i++){let a=r()*N*4,b=r()*N*2,d=r()*6.28;x.lineWidth=.7+r();x.beginPath();x.moveTo(a,b);for(let k=0;k<12;k++){d+=(r()-.5)*.9;a+=Math.cos(d)*16;b+=Math.sin(d)*16;x.lineTo(a,b)}x.stroke()}
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;t.generateMipmaps=true;t.minFilter=THREE.LinearMipmapLinearFilter;t.flipY=false;return uita(t)}
