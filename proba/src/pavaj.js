// Mozaicul de pe pietonala veche: figurile, cu locul lor pe axul străzii, și cele două desene făcute din bucăți (discul cu porumb, covorul-romb).
import * as THREE from 'three';
// [mijlocul pe ax, jumătate de lungime, jumătate de lățime, felul]
// 0 octogon simplu · 1 două benzi cenușii · 2 trei benzi pe lung · 3 cerc cenușiu · 4 pătrate mari, piatră roz · 5 brațe oblice · 6, 7 cerc cu inel roșu
// 8 discul cu porumb · 9 covorul-romb · 10 câmp roșu-brun · 11 disc roșu cu inel închis · 12 piațeta fântânii
export const FIGURI=[[22,13,6,1],[46,9,6.2,9],[66,8.2,5.6,0],[86,9,5.6,0],[108,11,6.2,2],[133,11,5.6,0],[163,15,6.6,10],[190,9,5.6,0],[212,10.5,6.2,5],[238,13,6.4,0],[262.5,9,5.6,0],[283,9.5,6.4,8],[306,11,5.6,5],[368,13,6.6,0],[397,13.6,6.6,4],[427,14,7,4],[454,11,7,11],[487,13.5,7.2,12],[512,9,5.6,0],[536.5,13,6.8,3],[562,11,5.6,2],[589,14,6.6,5],[615,10.5,6,0],[633,6,4.6,0],[674,11,6.4,5],[697,10.5,5.8,0],[717,8.4,5.4,7],[740,13,6.6,6],[765,10.5,5.6,2],[788,11,6.4,5],[810,9.6,6,7]];
export const RAZA_DISC=1.95;
export function texDesene(){const N=1024,c=document.createElement('canvas');c.width=N*2;c.height=N;const x=c.getContext('2d');let s=4711;const r=()=>(s=(s*16807)%2147483647)/2147483647;
  const pix=N/4,alb=()=>{const v=188+r()*48;return`rgb(${v},${v*.975},${v*.93})`},gri=()=>{const v=88+r()*34;return`rgb(${v*.96},${v},${v*1.03})`},ros=()=>{const v=.8+r()*.4;return`rgb(${142*v},${78*v},${66*v})`},crem=()=>{const v=.86+r()*.2;return`rgb(${214*v},${196*v},${162*v})`},roz=()=>{const v=.85+r()*.25;return`rgb(${190*v},${140*v},${120*v})`};
  // o bucată de piatră: poligon cu marginile puțin strâmbe
  const buc=(P,col)=>{x.fillStyle=col;x.beginPath();P.forEach(([a,b],i)=>{const p=[a+(r()-.5)*5,b+(r()-.5)*5];i?x.lineTo(...p):x.moveTo(...p)});x.closePath();x.fill();x.strokeStyle='rgba(40,38,34,.35)';x.lineWidth=1.2;x.stroke()};
  const drept=(cx,cy,w,h,a,col)=>{const C=Math.cos(a),S=Math.sin(a);buc([[-w,-h],[w,-h],[w,h],[-w,h]].map(([u,v])=>[cx+u*C-v*S,cy+u*S+v*C]),col)};
  const petala=(cx,cy,l,w,a,col)=>{const C=Math.cos(a),S=Math.sin(a);buc([[-l,0],[-l*.1,-w],[l,0],[-l*.1,w]].map(([u,v])=>[cx+u*C-v*S,cy+u*S+v*C]),col)};
  // cimentul cu nisip la vedere
  const ciment=(f)=>{x.save();x.beginPath();f();x.clip();x.fillStyle='rgb(128,125,117)';x.fillRect(-N,-N,3*N,3*N);for(let i=0;i<9000;i++){const v=85+r()*95;x.fillStyle=`rgba(${v},${v*.97},${v*.9},.5)`;x.fillRect((r()-.5)*N*1.1,(r()-.5)*N*1.1,1+r()*3,1+r()*3)}x.restore()};
  // A. discul: știuletele, floarea-soarelui și spicul, într-un inel roșu-brun
  x.save();x.translate(N/2,N/2);const R=1.95*pix;ciment(()=>x.arc(0,0,R,0,7));
  for(let k=0;k<3;k++){const a0=R-k*.13*pix-5,n=Math.round(a0*6.28/(.17*pix));for(let i=0;i<n;i++){const a=(i+k*.4)/n*6.283,b=(i+.93+k*.4)/n*6.283,q=a0-.115*pix;buc([[Math.cos(a)*a0,Math.sin(a)*a0],[Math.cos(b)*a0,Math.sin(b)*a0],[Math.cos(b)*q,Math.sin(b)*q],[Math.cos(a)*q,Math.sin(a)*q]],ros())}}
  {// știuletele, culcat pe stânga
    x.save();x.translate(-.72*pix,.05*pix);x.rotate(-1.15);const L=.92*pix,W=.30*pix,p=.074*pix;for(let u=-L;u<=L;u+=p)for(let v=-W*1.05;v<=W*1.05;v+=p){const m=W*Math.sqrt(Math.max(0,1-(u/L)**2))*(u<0?1:.92);if(Math.abs(v)<m)drept(u,v,p*.42,p*.42,0,r()<.12?crem():alb())}
    for(const [a,l] of[[2.45,.62],[-2.45,.62],[2.9,.5],[-2.9,.5]])for(let i=0;i<5;i++){const t=i/5;petala(-L*.62+Math.cos(a+t*(a>0?-.7:.7))*l*pix*(t+.1),Math.sin(a+t*(a>0?-.7:.7))*l*pix*(t+.1),.105*pix,.05*pix,a+t*(a>0?-.7:.7),r()<.5?crem():gri())}x.restore()}
  {// floarea-soarelui, în dreapta sus
    x.save();x.translate(.62*pix,-.52*pix);const n=20;for(let i=0;i<n;i++){const a=i/n*6.283;petala(Math.cos(a)*.60*pix,Math.sin(a)*.60*pix,.165*pix,.085*pix,a,alb())}for(let i=0;i<n;i++){const a=(i+.5)/n*6.283;petala(Math.cos(a)*.47*pix,Math.sin(a)*.47*pix,.085*pix,.05*pix,a,crem())}
    for(const [q,m,f] of[[.35,17,()=>r()<.55?alb():gri()],[.255,13,()=>r()<.4?alb():gri()],[.16,9,roz],[.07,4,roz]])for(let i=0;i<m;i++){const a=(i+r()*.2)/m*6.283;drept(Math.cos(a)*q*pix,Math.sin(a)*q*pix,.043*pix,q*pix*6.283/m*.40,a,f())}x.restore()}
  {// spicul, peste jumătatea de jos
    x.save();x.translate(.42*pix,.86*pix);x.rotate(-.42);x.fillStyle='rgb(104,102,98)';x.fillRect(-1.02*pix,-.25*pix,2.04*pix,.5*pix);for(const e of[-1,1])for(let i=0;i<9;i++)drept((-.92+i*.23)*pix,e*.235*pix,.105*pix,.016*pix,0,alb());for(let i=0;i<13;i++)for(const e of[-1,1])petala((-.74+i*.128)*pix,e*.088*pix,.092*pix,.036*pix,e*.62,i%5===4?crem():alb());petala(.96*pix,0,.09*pix,.035*pix,0,alb());for(let i=0;i<6;i++)drept((-.98+i*.03)*pix,0,.012*pix,.016*pix,0,alb());x.restore()}
  x.restore();
  // B. covorul-romb: chenar cenușiu, dungi în trepte albe, crem și cărămizii
  x.save();x.translate(N*1.5,N/2);const H=1.93*pix,rm=(k)=>{x.moveTo(-H*k,0);x.lineTo(0,-H*k);x.lineTo(H*k,0);x.lineTo(0,H*k);x.closePath()};ciment(()=>rm(1));{const p=.0885*pix;x.rotate(Math.PI/4);const h=H/Math.SQRT2;for(let i=0,u=-h+p/2;u<h;u+=p,i++)for(let j=0,v=-h+p/2;v<h;v+=p,j++){const m=Math.max(Math.abs(u),Math.abs(v)),n=Math.round((h-m)/p);const tr=((i+Math.abs(j-15)*1)%8+8)%8,t2=((j+Math.abs(i-15))%8+8)%8;const col=n<2?gri():n<3?alb():tr<2?ros():tr<4?crem():t2===5?roz():alb();drept(u,v,p*.44,p*.44,0,col)}}x.restore();
  // uzură: pete și fisuri peste desen, fără să atingă marginile transparente
  x.globalCompositeOperation='source-atop';for(let i=0;i<60;i++){const a=r()*N*2,b=r()*N,q=20+r()*120,g=x.createRadialGradient(a,b,0,a,b,q);g.addColorStop(0,`rgba(60,56,48,${.05+r()*.14})`);g.addColorStop(1,'rgba(60,56,48,0)');x.fillStyle=g;x.fillRect(a-q,b-q,2*q,2*q)}x.strokeStyle='rgba(30,28,25,.55)';for(let i=0;i<9;i++){let a=r()*N*2,b=r()*N,d=r()*6.28;x.lineWidth=1+r()*1.5;x.beginPath();x.moveTo(a,b);for(let k=0;k<14;k++){d+=(r()-.5)*.9;a+=Math.cos(d)*22;b+=Math.sin(d)*22;x.lineTo(a,b)}x.stroke()}
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;t.generateMipmaps=true;t.minFilter=THREE.LinearMipmapLinearFilter;t.flipY=false;return t}
