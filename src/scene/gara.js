// Gara, după fotografii: piața asfaltată cu mașini trase la fațadă, colțul cu terasă, pavilionul negru de pe Mircea cel Bătrân,
// castelul de apă și drumul de peste linii, cu maidane, mașini și poarta roșie.
import * as THREE from 'three';import {S} from '../materiale.js';import {corp,latura} from '../fatade.js';import {patruApe,dreptunghi} from '../oras.js';import {DESENE,txt} from '../desene.js';
const V=S.VOPSEA,O=[-330,560],M=(x,z)=>[O[1]-z,x-O[0]],C=Math.cos(-.7208),s=Math.sin(-.7208);
// a = de-a lungul gării spre sud-est, b = spre linii (minus: spre oraș); t = de-a lungul drumului de peste linii, d = spre hale
const G=(a,b)=>[-332+a*C+b*s,543.6-a*s+b*C],T=(a,b)=>M(...G(a,b)),A1=[-574,409],A2=[-346,609],A3=[-152,777],l1=Math.hypot(228,200),l2=Math.hypot(194,168);
const D=(t,d)=>{const [P,u,k]=t<l1?[A1,[228/l1,200/l1],t]:[A2,[194/l2,168/l2],t-l1];return[P[0]+u[0]*k-u[1]*d,P[1]+u[1]*k+u[0]*d]},R=(t,d)=>M(...D(t,d));
const contur=b=>{const P=[];let x=0,y=0;for(let k=0;k<b[5].length;k+=2){x+=b[5][k];y+=b[5][k+1];P.push([x/10,-y/10])}return P};
const COLT=[-253.1,589],CD=[.776,.631],pv=(u,n)=>[COLT[0]+CD[0]*u-CD[1]*n,COLT[1]+CD[1]*u+CD[0]*n],PV=[pv(0,0),pv(29,0),pv(29,13.8),pv(0,13.8)];
const alea=n=>{let a=(n*2654435761)>>>0;return()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
Object.assign(DESENE,{
  cfr_alexandria(x,w,h){x.fillStyle='#1c3f9c';x.fillRect(0,0,w,h);x.strokeStyle='#fff';x.lineWidth=h*.07;x.beginPath();x.ellipse(w*.17,h*.45,h*.3,h*.17,0,0,7);x.stroke();x.fillStyle='#fff';x.fillRect(w*.06,h*.4,w*.22,h*.1);txt(x,'ALEXANDRIA',w*.63,h*.43,h*.36,'#fff',{lat:w*.6});x.fillRect(0,h*.86,w,h*.14)},
  casa_funerara(x,w,h){x.clearRect(0,0,w,h);x.fillStyle='#1d2224';x.fillRect(0,0,w,h);txt(x,'CASA FUNERARĂ',w/2,h*.38,h*.42,'#e9e6dc',{lat:w*.92});txt(x,'non-stop',w/2,h*.76,h*.22,'#c9c4b4',{lat:w*.4})},
  locomotiva(x,w,h){x.fillStyle='#cfc7b4';x.fillRect(0,0,w,h);
    x.strokeStyle='#2c2823';for(let i=0;i<9;i++){const f=i/8,y=h*(.66+f*f*.34),l=w*(.14+f*f*.42);x.lineWidth=h*(.008+f*.03);x.beginPath();x.moveTo(w/2-l,y);x.lineTo(w/2+l,y);x.stroke()}x.lineWidth=w*.022;for(const e of[-1,1]){x.beginPath();x.moveTo(w*(.5+e*.08),h*.64);x.lineTo(w*(.5+e*.42),h);x.stroke()}
    x.fillStyle='#1b1a18';x.fillRect(w*.3,h*.42,w*.4,h*.2);x.beginPath();x.arc(w/2,h*.34,w*.19,0,7);x.fill();x.fillRect(w*.455,h*.05,w*.09,h*.14);x.fillStyle='#38342e';x.beginPath();x.arc(w/2,h*.34,w*.13,0,7);x.fill();x.fillStyle='#e8dfc4';for(const [a,b] of[[.5,.22],[.34,.5],[.66,.5]]){x.beginPath();x.arc(w*a,h*b,w*.035,0,7);x.fill()}},
  ursus(x,w,h){x.fillStyle='#ded5b8';x.fillRect(0,0,w,h);txt(x,'URSUS',w/2,h*.4,h*.52,'#8b8467',{lat:w*.6});txt(x,'REGELE BERII ÎN ROMÂNIA',w/2,h*.82,h*.17,'#8b8467',{lat:w*.8})},
  la_vali(x,w,h){x.fillStyle='#4a2a1a';x.fillRect(0,0,w,h);txt(x,'La Vali',w/2,h*.4,h*.5,'#f0e2b8',{it:1,lat:w*.8});txt(x,'RESTAURANT',w/2,h*.8,h*.2,'#f0e2b8',{lat:w*.7})}
});
// pavilionul negru din panouri de tablă, cu acoperiș într-o apă care coboară spre linii
function pavilion(z,det){const N=[.035,.052,.055],Ng=[.02,.028,.03],H=6,h=4.7;const F=latura(PV[1],PV[0]),{w}=F;
  F.pan(z,0,w,0,0,H,S.TABLA,N,N);const B=latura(PV[3],PV[2]);B.pan(z,0,B.w,0,0,h,S.TABLA,N,N);
  for(const [p,q] of[[PV[0],PV[3]],[PV[2],PV[1]]]){const L=latura(p,q),n=14;for(let i=0;i<n;i++){const u=(i+.5)/n,f=p===PV[0]?u:1-u,y=H+(h-H)*f;L.pan(z,L.w*i/n,L.w*(i+1)/n,0,0,y-.05,S.TABLA,N,N)}}
  // cinci travee: panou plin jos, geamuri fumurii sus, lamele de lemn între ele
  for(let i=0;i<6;i++){const u=.5+i*(w-1)/5;F.cut(z,u,H/2,.08,.14,H/2,.12,V,Ng);if(i<5){const m=u+(w-1)/10;F.cut(z,m,4.75,.02,2.5,.55,.04,V,[.10,.13,.14]);for(const e of[-1,0,1])F.cut(det,m+e*1.7,4.75,.07,.04,.58,.03,V,Ng);F.cut(det,m,4.15,.07,2.6,.07,.05,V,Ng);
      if(i===2){F.cut(z,m,1.9,.03,2.1,1.85,.03,V,[.055,.07,.075]);for(const e of[-2,-.7,.7,2])F.cut(det,m+e,1.9,.08,.05,1.9,.03,V,Ng)}else if(i>2)for(const e of[-1,1])for(let k=0;k<3;k++)F.cut(det,m+e*2.25+k*.13,2,.1,.035,2,.05,V,[.30,.15,.06])}}
  const an=Math.atan2(-CD[1],CD[0]);for(let i=0;i<8;i++){const p=pv(14.5,-.9+(i+.5)*15.4/8),y=H+.18-(i+.5)/8*(H-h);z.cutie(p[0],y,p[1],an,15.2,.16,1.0,S.TABLA,[.05,.06,.065],{jos:1})}
  F.cut(z,w/2,.06,.5,w/2+.3,.06,.55,S.BETON,[.75,.74,.7])}
// castelul de apă: turn de cărămidă cu opt fețe și două rânduri de arcade deschise
function castel(z,det){const X=-397.3,Z=465.1,r=3.95,CA=[1.25,.78,.58],P=i=>[X+r*Math.cos((i+.5)/8*6.2832),Z+r*Math.sin((i+.5)/8*6.2832)];
  for(let i=0;i<8;i++){const K=latura(P(i),P(i+1)),{w}=K,g=.88;for(const [y0,y1,ys,yv] of[[0,6.6,.0,5.2],[6.9,12.2,8.0,11.1]]){for(const e of[-1,1])K.cut(z,w/2+e*(w/2+g)/2,(y0+y1)/2,-.25,(w/2-g)/2,(y1-y0)/2,.28,S.CARAMIDA,CA);if(ys>y0)K.cut(z,w/2,(y0+ys)/2,-.25,g,(ys-y0)/2,.24,S.CARAMIDA,CA);K.cut(z,w/2,(yv+y1)/2,-.25,g,(y1-yv)/2,.28,S.CARAMIDA,CA);
      for(const e of[-1,1])for(let k=0;k<6;k++){const f=(k+.5)/6,hh=g*(1-Math.sqrt(1-f*f));K.cut(z,w/2+e*g*f,yv-hh/2,-.25,g/12+.005,hh/2+.01,.27,S.CARAMIDA,CA)}}
    K.cut(z,w/2,6.75,-.15,w/2+.12,.18,.36,S.CARAMIDA,[.95,.6,.45]);K.cut(z,w/2,12.35,-.15,w/2+.12,.2,.36,S.CARAMIDA,[.95,.6,.45]);if(i%2)K.cut(z,w/2,2.4,-.5,g,2.4,.05,S.CARAMIDA,[.7,.45,.35])}
  z.strung(X,Z,[[r-.5,6.55],[r-.5,6.8],[0,6.8]],8,S.BETON,[.5,.47,.43]);z.strung(X,Z,[[r+.1,12.5],[r+.1,12.7],[0,12.75]],8,S.BETON,[.55,.5,.45])}
// colțul cu terasă: casa crem cu pilaștri, locomotiva pictată și copertina berăriei
corp[7337]=(z,det,b)=>{const P=contur(b),H=4.4,c=[.88,.80,.58],al=[.98,.93,.76],n=P.length;P.forEach((p,i)=>{const K=latura(p,P[(i+1)%n]),{w}=K;K.pan(z,0,w,0,0,H,S.TENCUIALA,c,c);K.cut(z,w/2,.5,.03,w/2+.02,.5,.05,S.TENCUIALA,[.80,.72,.52]);K.cut(z,w/2,1.08,.06,w/2+.03,.07,.09,S.TENCUIALA,al);K.cut(z,w/2,H-.12,.1,w/2+.1,.14,.16,S.TENCUIALA,al);
    if(w>6){const k=Math.max(2,Math.round(w/3.4)),l=w/k;for(let j=0;j<=k;j++)for(const e of[-.16,0,.16])K.cut(det,Math.max(.25,Math.min(w-.25,j*l))+e,2.65,.05,.055,1.45,.05,S.TENCUIALA,al);for(let j=0;j<k;j++){const u=(j+.5)*l;K.cut(z,u,2.35,.02,.95,1.0,.03,V,[.10,.10,.10]);K.cut(det,u,2.35,.05,.03,1,.03,V,[.25,.13,.07]);for(const e of[-1,1]){K.cut(det,u+e*.98,2.35,.05,.05,1.05,.04,V,[.25,.13,.07]);K.cut(det,u,2.35+e*1.02,.05,1,.05,.04,V,[.25,.13,.07])}}}});
  patruApe(z,dreptunghi(P),H,2.2,S.TIGLA2,[.75,.4,.3],.5)};
const L37=latura([-294,515],[-302,523]),OBX=latura([-302,523],[-292,532]);const pe=(K,u0,u1,n=.1)=>[M(...K.p(u0,n)),M(...K.p(u1,n))];
const CUL=['#e9e9e6','#9a9da0','#17181b','#1f3f7a','#e4e3de','#7a1a17','#5d6266'];const MASINI=[['break_',-21,-13,95],['logan',-15.5,-12.6,100],['sedan',-1.5,-12.4,92],['suv',4.5,-13.2,8],['logan',11.5,-12.6,96],['hatch',18.5,-13.5,12],['suv',-9,-13.6,8],['logan',25,-13,95]];
const DR=[];{const r=alea(41),F=['break_','logan','furgon','suv','sedan','hatch','duba','logan','clio','break_'];let k=0;for(const [a,b] of[[96,216],[262,300],[352,420]])for(let t=a;t<b;t+=5.6+r()*2.6){if(r()<.2)continue;const m=F[k++%F.length],p=r()<.55;DR.push([m,...R(t,7.6+r()*1.2),p?-41.2:48+r()*8,1,.03,CUL[r()*7|0]])}}
const fasie=(a,b,c,d)=>{const L=[];for(let t=a;t<b;t+=24)L.push([t,c,d]);const U=[...new Set([...L.map(q=>q[0]),...(a<l1&&b>l1?[l1]:[]),b])].sort((p,q)=>p-q);return[...U.map(t=>R(t,c)),...U.reverse().map(t=>R(t,d))]};
const PORTI=l1+72,buruieni=alea(77);
export const garaZona={id:'gara',o:O,az:0,faraFirme:['La Vali Restaurant'],
  // în jurul gării sunt tei, castani și arțari, nu sălcii
  harta(D){D.tr.forEach((t,i)=>{if(Math.hypot(t[0]/10+315,-t[1]/10-515)<95&&(t[2]===1||!t[5])){t[2]=[0,7,12,0][i%4];t[3]=Math.max(t[3],94);t[5]=1}})},
  goleste:[[T(-29,-22.4),T(30,-22.4),T(30,-9.6),T(-29,-9.6)],[pv(-22,-3),pv(31,-3),pv(31,20),pv(-22,20)].map(p=>M(...p)),fasie(6,l1+l2-12,3.2,11.5),fasie(6,l1+l2-12,-9,-3.2),[R(PORTI-16,10),R(PORTI+16,10),R(PORTI+16,13.5),R(PORTI-16,13.5)]],
  sol:[{m:'asfalt_vechi',h:.125,p:[T(-28,-23.5),T(29,-23.5),T(29,-10.4),T(-28,-10.4)]},{m:'asfalt_vechi',h:.12,c:'#8d8678',p:[pv(-20,2.2),pv(-.3,2.2),pv(-.3,18),pv(-20,18)].map(p=>M(...p))},{m:'asfalt_vechi',h:.16,c:'#a3957c',p:fasie(8,l1+l2-14,3.1,11.4)},{m:'asfalt_vechi',h:.15,c:'#a3957c',p:[R(140,11.3),R(222,11.3),R(222,33),R(140,33)]},{m:'iarba',h:.16,p:fasie(8,l1+l2-14,-8.8,-3.1)},{m:'asfalt_vechi',h:.16,c:'#a39d95',p:[pv(-30,-3.3),pv(31,-3.3),pv(31,.2),pv(-30,.2)].map(p=>M(...p))},{m:'pamant',h:.14,c:'#8b8062',p:[pv(-22,.2),pv(-.2,.2),pv(-.2,2.2),pv(-22,2.2)].map(p=>M(...p))}],
  garduri:[{t:'nimic',p:[...PV,PV[0]].map(p=>M(...p))},{t:'nimic',p:Array.from({length:9},(_,i)=>M(-397.3+4*Math.cos(i/8*6.283),465.1+4*Math.sin(i/8*6.283)))},
    {t:'nimic',p:[R(147.5,17.4),R(163.5,17.4),R(163.5,22.6),R(147.5,22.6),R(147.5,17.4)]},{t:'nimic',p:[R(161,33),R(161,28.3),R(213,28.3),R(213,33)]},{t:'zid',h:2.3,c:'#8d8474',p:[R(PORTI-16,12),R(PORTI-5.6,12)]},{t:'zid',h:2.3,c:'#8d8474',p:[R(PORTI+5,12),R(PORTI+16,12)]},{t:'nimic',p:[R(PORTI-5.6,12),R(PORTI+5,12)]}],
  obiecte:[...MASINI.map(([t,a,b,u])=>[t,...T(a,b),41.3+u,1,.02,CUL[(a*3+90|0)%7]]),['sedan',...T(8,-19.6),80,1,.02,'#8f1712'],...[[-9,13],[-13.6,12.6],[-17.5,12]].map(([u,n],i)=>[['suv','suv','clio'][i],...M(...pv(u,n)),-39,1,.02]),...DR],
  pomi:[[5,...M(...pv(-3.2,3.4)),112],[5,...M(...pv(-14,2.6)),108],[5,...M(...pv(-15.4,4)),100],[4,...M(...pv(-18,8)),90],[5,...M(...pv(8,17.5)),120],[5,...M(...pv(18,17.5)),124],[5,...M(...pv(27,17)),116],[4,...M(...pv(-9,19)),86],[5,...M(...pv(-4,19.5)),96],
    ...[[-24,-6],[-27,-1],[-31,-7],[-33,2],[-38,-4],[-23,4],[-42,3],[24,-6],[27,0],[31,-6],[35,1],[39,-5],[24,5],[45,0]].map(([a,b],i)=>[[0,12,5][i%3],...T(a,b),100+(i*37)%30,0]),
    [12,...M(-300.8,517.8),104],[0,...M(-311,509),104],[0,...M(-318,504),98],[5,...R(PORTI+9,14),112],[4,...R(238,9.5),82],[5,...R(100,-13),70],[4,...R(130,-12),52],[4,...R(178,-14),60],[4,...R(218,-11),64],[5,...R(330,-13),66],[3,...R(l1+130,8),110],[3,...R(l1+137,9),118],[5,...R(l1+146,8),100]],
  firme:[{pct:[T(2.2,-7.32),T(-1.6,-7.32)],w:3.8,h:.85,y:4.15,d:'cfr_alexandria'},{pct:[pv(18.4,-.34),pv(10.6,-.34)].map(p=>M(...p)),w:7.8,h:1.1,y:4.2,d:'casa_funerara'},{pct:pe(L37,6.2,8.2),w:2,h:2,y:1.35,d:'locomotiva'},{pct:pe(L37,1.2,9.4,.5),w:8.2,h:.95,y:3.45,d:'ursus'},{pct:pe(OBX,.8,2.8),w:2,h:.9,y:3.2,d:'la_vali'}],
  anume({z,det}){castel(z,det);pavilion(z,det);
    const fir=(p,h,l,a,v,y=.12)=>{const x=p[0],q=p[1],c=Math.cos(a),e=Math.sin(a),A=new THREE.Vector3(x-c*l,y,q-e*l),B=new THREE.Vector3(x+c*l,y,q+e*l),T=new THREE.Vector3(x+e*h*.35,y+h,q-c*h*.35);det.tri(A,B,T,V,v,[0,0],[0,0],[0,0]);det.tri(B,A,T,V,v,[0,0],[0,0],[0,0])};
    // coș verde, terasa cu mese și ghivecele de pe trotuar
    const cos=(x,q)=>{z.strung(x,q,[[.2,.35],[.24,1.05],[0,1.05]],10,V,[.03,.30,.10]);det.cutie(x,.6,q,0,.03,.6,.03,V,[.2,.2,.2]);det.cutie(x,1.3,q,.5,.25,.03,.2,V,[.03,.30,.10])};cos(...pv(-1.5,-1.2));cos(...G(-19,-27));
    const LE=[.36,.19,.09],NE=[.04,.04,.045];for(const u of[2.4,5.4]){const [x,q]=L37.p(u,1.3),a=L37.ang;z.cutie(x,.74,q,a,.42,.03,.42,V,LE);for(const e of[-1,1])for(const f of[-1,1])det.cutie(x+e*.34*Math.cos(a)+f*.34*Math.sin(a),.37,q-e*.34*Math.sin(a)+f*.34*Math.cos(a),a,.025,.37,.025,V,NE);for(const e of[-1,1]){const p=L37.p(u+e*.85,1.3);z.cutie(p[0],.46,p[1],a,.23,.03,.23,V,LE);z.cutie(...(k=>[k[0],.72,k[1]])(L37.p(u+e*1.06,1.3)),a,.02,.24,.23,V,LE);for(const f of[-1,1]){const k=L37.p(u+e*.85+f*.2,1.1),m=L37.p(u+e*.85+f*.2,1.5);det.cutie(k[0],.24,k[1],a,.02,.24,.02,V,NE);det.cutie(m[0],.24,m[1],a,.02,.24,.02,V,NE)}}}
    const r=alea(9);for(let i=0;i<15;i++){const p=L37.p(.6+i*.72+r()*.2,3.1+r()*.4),h=.16+r()*.16,c=r()<.5?[.32,.12,.06]:[.05,.05,.055];z.strung(p[0],p[1],[[h*.6,.12],[h*.85,.12+h*1.3],[0,.12+h*1.3]],8,V,c);const f=i===13,g=f?[.55,.03,.14]:[.05+r()*.05,.16+r()*.1,.03];for(let k=0;k<26;k++){const a=k*2.4,l=h*(.5+r()*1.9);fir([p[0]+Math.cos(a)*h*r()*.7,p[1]+Math.sin(a)*h*r()*.7],l,.045,a+r(),g.map(v=>v*(.7+r()*.9)),.1+h*1.2)}}
    // poarta roșie de tablă, cu lamele sus
    const K=latura(D(PORTI-5.6,12),D(PORTI+5,12)),RO=[.27,.045,.03];for(const [a,b] of[[0,1.6],[1.75,8.3],[8.45,10.5]]){const m=(a+b)/2,l=(b-a)/2;K.cut(z,m,.65,0,l,.5,.03,V,RO);for(let u=a+.08;u<b;u+=.16)K.cut(det,u,1.72,0,.045,.6,.012,V,RO);for(const y of[.15,1.15,2.3])K.cut(det,m,y,0,l,.04,.05,V,RO)}for(const u of[-.05,1.68,8.38,10.6])K.cut(z,u,1.25,0,.09,1.25,.09,V,RO);
    // cabina de beton de lângă linii, cu tablă pe ea
    const c=D(l1-24,-8.5);z.cutie(c[0],1.05,c[1],.3,1,1.05,.8,S.TENCUIALA,[.36,.32,.27]);z.cutie(c[0],2.14,c[1],.3,1.2,.05,1,S.TABLA,[.6,.6,.58]);
    // iarba uscată dintre drum și linii: smocuri de fire subțiri
    for(let i=0;i<2000;i++){const t=10+buruieni()*(l1+l2-30),d=-3.6-Math.pow(buruieni(),.8)*5.6,p=D(t,d),h=.3+buruieni()*.45,k=.6+buruieni()*.6,v=buruieni()<.2?[.13,.18,.05]:[.46*k,.36*k,.18*k];for(let j=0;j<5;j++)fir([p[0]+(buruieni()-.5)*.5,p[1]+(buruieni()-.5)*.5],h*(.6+buruieni()*.5),.03,buruieni()*6.28,v)}
    // depozitul: rampa cu copertină de tablă, magazia albă din panouri și grămezile de paleți
    const q=(zz,t,y,d,ht,hy,hd,L,c,u=0,o)=>{const p=D(t,d);zz.cutie(p[0],y,p[1],Math.atan2(-200,228)+u,ht,hy,hd,L,c,o)};
    q(z,187,.45,30.6,26,.45,2.3,S.BETON,[.7,.68,.63]);q(z,187,3.5,29.6,27,.07,3.6,S.TABLA,[1.0,1.02,1.05],0,{jos:1});for(let i=0;i<9;i++)q(z,162+i*6.2,1.75,26.4,.07,1.75,.07,V,[.35,.33,.3]);q(z,187,2.1,32.6,26,1.3,.3,S.TENCUIALA,[.62,.50,.34]);for(const t of[168,180,196,207])q(z,t,2,32.25,1.6,1.15,.04,V,t===180?[.03,.03,.03]:[.12,.24,.30]);
    q(z,155.5,1.5,20,8,1.5,2.6,V,[.80,.81,.82]);q(z,155.5,3.05,19.8,8.6,.06,3.2,S.TABLA,[.95,.95,.95],0,{jos:1});for(let i=0;i<8;i++)q(det,148.4+i*2,1.5,17.37,.025,1.5,.02,V,[.45,.46,.47]);
    const g=alea(5);for(let i=0;i<46;i++){const e=i%3===0?176:i%3===1?184:166.5,c=[[.42,.33,.22],[.62,.58,.5],[.3,.28,.26],[.7,.7,.68]][g()*4|0];q(z,e+(g()-.5)*6.5,.2+g()*g()*1.3,20.5+(g()-.5)*4.5,.3+g()*.8,.06+g()*.22,.25+g()*.5,V,c,g()*3)}
    }};
