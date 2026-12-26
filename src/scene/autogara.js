// Cartierul autogării, după fotografii: blocul nou cu magazin de haine, magazinul verde cu acoperiș într-o apă, atelierul gri cu tablă roșie și sălciile.
import * as THREE from 'three';import {S} from '../materiale.js';import {corp,latura,gol,aer} from '../fatade.js';import {dreptunghi,patruApe} from '../oras.js';import {DESENE,txt} from '../desene.js';
const V=S.VOPSEA,O=[730,190],M=(x,z)=>[O[1]-z,x-O[0]],V3=(p,y)=>new THREE.Vector3(p[0],y,p[1]);
const contur=b=>{const P=[];let x=0,y=0;for(let k=0;k<b[5].length;k+=2){x+=b[5][k];y+=b[5][k+1];P.push([x/10,-y/10])}return P};
const inel=P=>{const o=[];let x=0,y=0;for(const [a,b] of P){const q=Math.round(a*10),w=Math.round(-b*10);o.push(q-x,w-y);x=q;y=w}return o};
const alea=n=>{let a=(n*2654435761)>>>0;return()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
// blocul nou: fața de 31 m spre stradă, 13 m adâncime
const A=[647,124.3],U=[-.799,-.602],N=[-.602,.799],Q=(u,n)=>[A[0]+U[0]*u+N[0]*n,A[1]+U[1]*u+N[1]*n],BL=[Q(0,0),Q(31,0),Q(31,13),Q(0,13)],LX=latura(Q(0,0),Q(31,0));
Object.assign(DESENE,{
  luxury(x,w,h){x.fillStyle='#15120f';x.fillRect(0,0,w,h);txt(x,'Luxury & Fashion',w/2,h*.5,h*.62,'#d8b866',{it:1,lat:w*.84})},
  luxury_m(x,w,h){x.fillStyle='#15120f';x.fillRect(0,0,w,h);x.strokeStyle='#d8b866';x.lineWidth=h*.03;x.beginPath();x.arc(w/2,h/2,h*.4,0,7);x.stroke();txt(x,'Luxury',w/2,h*.5,h*.24,'#d8b866',{it:1,lat:w*.7})}
});
const zidF=(z,K,a,b,y0,y1,c,n=0)=>K.pan(z,a,b,n,y0,y1,S.TENCUIALA,c,c);
corp[1421]=(z,det)=>{const AL=[.93,.92,.89],GR=[.42,.41,.40],MA=[.36,.15,.045],NE=[.075,.08,.09],PL=[.10,.12,.125],K=LX,{w}=K,h0=4.7,H=17,u=v=>v; // v = metri de la capătul din stânga
  const r=alea(1421),fer=(L,a,b,y0,y1,c)=>{gol(z,det,L,a,b,y0,y1,0,c,()=>r(),{ad:.16,pervaz:0});for(const e of[a+.04,b-.04,(a+b)/2])L.cut(det,e,(y0+y1)/2,-.1,.045,(y1-y0)/2,.03,V,NE);for(const e of[y0+.04,y1-.04])L.cut(det,(a+b)/2,e,-.1,(b-a)/2,.045,.03,V,NE)};
  // o fâșie de perete cu golurile ei, pe niveluri
  const fata=(L,G,c)=>{for(let e=0;e<4;e++){const y=h0+e*3.05,g=G.map(q=>[q[0],q[1],y+(q[2]??.85),y+(q[3]??2.35)]).sort((p,q)=>p[0]-q[0]);let x=0;for(const q of g){const m=c(q[0]);zidF(z,L,x,q[0],y,y+3.05,AL);zidF(z,L,q[0],q[1],y,q[2],m);zidF(z,L,q[0],q[1],q[3],y+3.05,m);fer(L,...q,m);x=q[1]}zidF(z,L,x,L.w,y,y+3.05,AL)}};
  fata(K,[[u(1.0),u(2.6),.35,2.9],[u(8.1),u(9.4)],[u(11.3),u(13.3)],[u(17.6),u(18.4),1.1,1.6],[u(19.8),u(20.6),.7,1.2],[u(23.1),u(24.4)],[u(26.2),u(27)],[u(29.6),u(30.2)]],()=>AL);
  for(let e=0;e<4;e++){const y=h0+e*3.05;for(const [a,b] of[[5.4,8.05],[9.45,11.25],[13.35,16.4],[22,23.05],[24.45,26.15]])K.cut(z,u((a+b)/2),y+1.6,.02,(b-a)/2,.78,.03,S.TENCUIALA,GR);K.cut(det,u(1.8),y+1.62,-.02,.8,1.27,.02,V,[.13,.13,.14]);for(let k=0;k<9;k++)K.cut(det,u(1.1+r()*1.4),y+.6+r()*2,.01,.03+r()*.1,.1+r()*.35,.015,V,[.5,.5,.5])}
  // banda maro a scării, ieșită din fațadă, cu ferestre mici
  for(const [a,b] of[[16.8,17.6],[18.4,19.8],[20.6,21.6]])K.cut(z,u((a+b)/2),(h0+H+.3)/2,.16,(b-a)/2,(H+.3-h0)/2,.17,S.TENCUIALA,MA);for(const [a,b,p,q] of[[17.6,18.4,1.1,1.6],[19.8,20.6,.7,1.2]]){let y=h0;for(let e=0;e<=4;e++){const yb=e<4?h0+e*3.05+p:H+.3;K.cut(z,u((a+b)/2),(y+yb)/2,.16,(b-a)/2,(yb-y)/2,.17,S.TENCUIALA,MA);y=h0+e*3.05+q}}
  for(const a of[16.9,21.5])K.cut(z,u(a),h0/2,.16,.14,h0/2,.17,S.TENCUIALA,MA);
  // celelalte fețe
  for(const [p,q] of[[Q(0,13),Q(0,0)],[Q(31,13),Q(0,13)],[Q(31,0),Q(31,13)]]){const L=latura(p,q),n=Math.round(L.w/4.2),l=L.w/n;zidF(z,L,0,L.w,0,h0,NE.map(v=>v*3));fata(L,Array.from({length:n},(_,i)=>[(i+.5)*l-.75,(i+.5)*l+.75]),()=>AL)}
  for(const [p,q] of[[Q(0,0),Q(31,0)],[Q(0,13),Q(0,0)],[Q(31,13),Q(0,13)],[Q(31,0),Q(31,13)]]){const L=latura(p,q);L.cut(z,L.w/2,H+.2,-.1,L.w/2+.05,.35,.14,S.TENCUIALA,AL);L.cut(z,L.w/2,H+.57,-.1,L.w/2+.08,.03,.2,S.TABLA,[.3,.3,.32])}z.plan([[...BL].reverse()],H,S.BITUM,[1,1,1]);
  // parterul: soclu placat, vitrine cu manechine, stâlpi rotunzi
  K.cut(z,w/2,.45,-.02,w/2,.45,.08,S.PIATRA,PL.map(v=>v*2.2));K.cut(z,w/2,4.55,.05,w/2,.17,.12,S.TENCUIALA,AL);
  const vit=(a,b)=>{K.pan(z,u(a),u(b),-.55,.9,4.4,V,[1,1,1],[1,1,1],[3,1,0,.8],.28);const n=Math.max(1,Math.round((b-a)/1.7));for(let i=0;i<=n;i++)K.cut(det,u(a+(b-a)*i/n),2.65,-.5,.04,1.75,.04,V,NE);for(let i=0;i<n;i++){const m=u(a+(b-a)*(i+.5)/n+(r()-.5)*.4),c=[[.78,.76,.7],[.55,.05,.06],[.62,.40,.42],[.06,.10,.09],[.75,.72,.6]][r()*5|0];K.cut(det,m,2.55,-.49,.2,.34,.03,V,c);K.cut(det,m,2.55+.18,-.49,.31,.1,.03,V,c);K.cut(det,m,1.75,-.49,.15,.45,.02,V,[.05,.06,.08])}};
  vit(1.2,10.6);vit(12.8,16.7);vit(27.2,30.4);K.pan(z,u(21.7),u(27.2),-.4,.9,4.4,S.TABLA,[.23,.25,.27],[.23,.25,.27]);K.pan(z,u(10.6),u(12.8),-.9,.9,4.4,V,[.05,.06,.065],[.05,.06,.065]);K.pan(z,u(16.9),u(21.5),-1.6,0,4.7,S.TENCUIALA,[.85,.83,.78],[.85,.83,.78]);K.cut(z,u(17.9),2.1,-1.5,.55,1.15,.04,V,NE);K.cut(det,u(19.9),2.4,-1.52,.5,.4,.06,V,[.16,.17,.19]);
  K.cut(z,w/2,4.42,-.5,w/2,.05,.6,V,[.5,.5,.48],{jos:1});for(const v of[.9,10.8,12.6,16.4,22,27]){const p=K.p(u(v),-.3);z.strung(p[0],p[1],[[.27,.9],[.27,4.4]],12,V,[.07,.075,.085])}
  // treptele și grilajul din soclu
  for(let i=0;i<5;i++)K.cut(z,u(11.7),.09+i*.09,1.7-i*.33,1.5,.09+i*.09,.18,S.DALE,[1,.98,.92]);for(let i=0;i<5;i++)K.cut(z,u(19.2),.09+i*.09,1.4-i*.33,1.2,.09+i*.09,.18,S.DALE,[.4,.52,.3]);K.cut(det,u(6),.48,.08,2.4,.3,.02,V,[.02,.02,.025]);for(let k=0;k<26;k++)K.cut(det,u(3.7+k*.18),.48,.1,.02+r()*.05,.08+r()*.2,.01,V,[.24,.25,.26])};
// magazinul verde din colț: acoperișul coboară de la stânga la dreapta
corp[1232]=(z,det)=>{const P=[[817,252],[824,258],[835,246],[829,240]],VE=[.42,.50,.26],F=latura(P[0],P[1]),{w}=F,hs=5.1,hd=3.4,y=u=>hs+(hd-hs)*u/w,SO=[.16,.11,.09];
  const G=[[1.9,4.9,1.15,2.75],[5.0,6.75,.1,2.75],[6.8,7.4,1.15,2.75]];const n=24;for(let i=0;i<n;i++){const a=w*i/n,b=w*(i+1)/n,m=(a+b)/2,g=G.find(q=>m>q[0]&&m<q[1]);if(!g)F.pan(z,a,b,0,0,y(m),S.TENCUIALA,VE,VE);else{F.pan(z,a,b,0,0,g[2],S.TENCUIALA,VE,VE);F.pan(z,a,b,0,g[3],y(m),S.TENCUIALA,VE,VE)}}
  for(const [a,b,c,d] of G)F.pan(z,a-.2,b+.2,-.12,c,d,V,[.03,.035,.04],[.03,.035,.04]);for(const [a,b,c,d] of[G[0],G[2]]){for(const e of[a,b])F.cut(det,e,(c+d)/2,0,.05,(d-c)/2,.05,V,[.85,.85,.82]);for(const e of[c,d])F.cut(det,(a+b)/2,e,0,(b-a)/2+.05,.05,.05,V,[.85,.85,.82])}
  for(const e of[4.95,6.6])F.cut(z,e,1.45,.12,.33,1.33,.04,V,[.05,.22,.14]);F.cut(det,4.95,1.7,.18,.22,.7,.01,V,[.8,.82,.78]);F.cut(z,2,4.0,.02,1.15,.42,.03,V,[.10,.13,.16]);aer(z,det,F,.55,3.3,.03,alea(3));F.cut(det,8.4,1.35,.1,.2,.28,.1,V,[.8,.78,.7]);
  for(const [a,b,h0,h1] of[[P[1],P[2],hd,hd],[P[3],P[0],hs,hs]]){const K=latura(a,b);K.pan(z,0,K.w,0,0,h0,S.TENCUIALA,VE,VE);K.pan(z,0,K.w,.03,0,.45,S.PIATRA,SO,SO)}const B=latura(P[2],P[3]);for(let i=0;i<12;i++)B.pan(z,B.w*i/12,B.w*(i+1)/12,0,0,hd+(hs-hd)*(i+.5)/12,S.TENCUIALA,VE,VE);F.pan(z,0,5,.03,0,.45,S.PIATRA,SO,SO);F.pan(z,6.75,w,.03,0,.45,S.PIATRA,SO,SO);
  const ov=.7,ux=(P[1][0]-P[0][0])/w,uz=(P[1][1]-P[0][1])/w,pas=(hd-hs)/w,q=(p,a,f,h)=>V3([p[0]+ux*a+uz*f,p[1]+uz*a-ux*f],h+pas*(a<0||a>0?a:0)),T=[q(P[0],-ov,-ov,hs+.1),q(P[1],ov,-ov,hd+.1),q(P[2],ov,ov,hd+.1),q(P[3],-ov,ov,hs+.1)];z.quad(...T,S.TABLA,[.75,.77,.80]);const J=T.map(v=>v.clone().setY(v.y-.16));z.quad(J[1],J[0],J[3],J[2],V,[.4,.38,.33]);for(let i=0;i<4;i++){const j=(i+1)%4;z.quad(J[i],J[j],T[j],T[i],V,[.34,.40,.36])}};
// atelierul gri cu tablă roșie
corp[958]=(z,det,b)=>{const P=contur(b),H=3.5,G=[.30,.34,.35],r=alea(958);P.forEach((p,i)=>{const K=latura(p,P[(i+1)%P.length]),{w}=K;K.pan(z,0,w,0,0,H,S.TENCUIALA,G,G);K.pan(z,0,w,.03,0,.4,S.TENCUIALA,[.13,.15,.16],[.13,.15,.16]);K.cut(det,w/2,H-.35,.05,w/2-.2,.02,.02,V,[.75,.62,.30]);if(w>8){for(let u=2;u<w-1;u+=5.4){aer(z,det,K,u,2.35,.02,r);K.cut(z,u+2,2.7,.01,.4,.22,.03,V,[.06,.07,.08])}K.cut(det,w-1,1.3,.1,.28,.3,.1,V,[.78,.76,.68]);K.cut(det,w-1,.5,.08,.02,.5,.02,V,[.72,.5,.05])}});patruApe(z,dreptunghi(P),H,1.5,S.TIGLA2,[.85,.22,.18],.55)};
const SALCII=[[726.5,190,1,122],[719,183.5,1,132],[711,176.3,1,118],[808.3,264.8,1,122],[803,268,1,112],[812.6,270.2,12,74],[800,259.5,1,104],[655.5,137,4,92],[651,139,5,104],[659,133,4,84],[640,86.5,0,118]];
export const autogara={id:'autogara',o:O,az:0,goleste:[[Q(-1,-8.2),Q(32,-8.2),Q(32,14),Q(-1,14)].map(p=>M(...p))],
  harta(D){const lib=(a,b)=>{const x=a/10-A[0],q=-b/10-A[1],u=x*U[0]+q*U[1],n=x*N[0]+q*N[1];return u>-1.5&&u<32.5&&n>-12&&n<14.5};D.f=D.f.filter(f=>!lib((f[0]+f[2])/2,(f[1]+f[3])/2));D.tr=D.tr.filter(t=>!lib(t[0],t[1]));D.b[1421][5]=inel(BL);D.b[1421][2]=5;D.b[1421][1]=170;D.tr=D.tr.filter(t=>!SALCII.some(s=>Math.hypot(t[0]/10-s[0],-t[1]/10-s[1])<4.5)&&![[738,177],[731,181],[724,185],[718,186]].some(s=>Math.hypot(t[0]/10-s[0],-t[1]/10-s[1])<5.5));D.gv=D.gv.filter(g=>{const x=g[0]/10-A[0],q=-g[1]/10-A[1],u=x*U[0]+q*U[1],n=x*N[0]+q*N[1];return!(u>-1.5&&u<32.5&&n>-7&&n<14.5)})},
  sol:[{m:'pavele',h:.15,p:[Q(-.5,-3.3),Q(31.5,-3.3),Q(31.5,.1),Q(-.5,.1)].map(p=>M(...p))}],
  pomi:SALCII.map(([x,z,t,m])=>[t,...M(x,z),m]),obiecte:[],garduri:[],
  firme:[{pct:[LX.p(4.4,.1),LX.p(9.6,.1)].map(p=>M(...p)),w:5.2,h:.85,y:4.72,d:'luxury'},...[[3,3.9],[10.3,11]].map(([a,b])=>({pct:[LX.p(a,.1),LX.p(b,.1)].map(p=>M(...p)),w:b-a,h:.85,y:4.72,d:'luxury_m'}))]};
