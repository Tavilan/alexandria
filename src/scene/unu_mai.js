// Intersecția 1 Mai și împrejurimile, după fotografii: clinica albă din colț, Market 1 Mai, magazinul verde Non Stop, clădirea de birouri cu oftalmologia, DNK Market și garajele.
import * as THREE from 'three';import {S} from '../materiale.js';import {corp,latura,aer} from '../fatade.js';import {DESENE,txt} from '../desene.js';
const V=S.VOPSEA,O=[620,590],M=(x,z)=>[O[1]-z,x-O[0]],hex=h=>{const c=new THREE.Color(h);return[c.r,c.g,c.b]};
const alea=n=>{let a=(n*2654435761)>>>0;return()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const contur=b=>{const P=[];let x=0,y=0;for(let k=0;k<b[5].length;k+=2){x+=b[5][k];y+=b[5][k+1];P.push([x/10,-y/10])}return P};
const r_=(x,a,b,w,h,c)=>{x.fillStyle=c;x.fillRect(a,b,w,h)},A='#1f4fc4';
const inima=(x,a,b,h)=>{x.strokeStyle=A;x.lineWidth=h*.09;for(const [p,q] of[[.35,2.0],[2.5,4.1],[4.5,6.0]]){x.beginPath();x.arc(a,b,h*.45,p,q);x.stroke()}x.lineWidth=h*.08;x.beginPath();x.moveTo(a,b+h*.24);x.bezierCurveTo(a-h*.42,b-h*.05,a-h*.2,b-h*.34,a,b-h*.1);x.bezierCurveTo(a+h*.2,b-h*.34,a+h*.42,b-h*.05,a,b+h*.24);x.stroke()};
Object.assign(DESENE,{
  smart(x,w,h){r_(x,0,0,w,h,'#eef0f1');inima(x,w*.09,h*.5,h*.62);txt(x,'SMART MEDICAL CLINIC',w*.56,h*.5,h*.5,A,{lat:w*.8});r_(x,0,h*.93,w,h*.07,A)},
  smart_i(x,w,h){r_(x,0,0,w,h,'#eef0f1');inima(x,w/2,h/2,h*.86)},
  market_mai(x,w,h){r_(x,0,0,w,h,'#d9b92a');r_(x,0,h*.8,w,h*.2,'#8c7a1c');r_(x,w*.27,0,w*.42,h*.78,'#e9dfa6');txt(x,'MARKET 1 MAI',w*.48,h*.42,h*.6,'#23211c',{lat:w*.38});for(const a of[.13,.83])txt(x,'Bergenbier',w*a,h*.4,h*.36,'#23409a',{lat:w*.2})},
  fast_mai(x,w,h){r_(x,0,0,w,h,'#d8c58a');txt(x,'FAST FOOD FRESH 1 MAI',w/2,h*.48,h*.5,'#27408c',{lat:w*.88})},
  nonstop(x,w,h){r_(x,0,0,w,h,'#3fae2f');r_(x,0,h*.86,w,h*.14,'#2b7d22');txt(x,'NON STOP',w/2,h*.46,h*.66,'#fff',{it:1,lat:w*.5});for(const a of[.11,.89]){x.fillStyle='#fff';x.beginPath();x.ellipse(w*a,h*.45,w*.085,h*.26,0,0,7);x.fill();txt(x,'TYMBARK',w*a,h*.45,h*.2,'#1f6a1c',{lat:w*.15})}},
  pariuri_mai(x,w,h){r_(x,0,0,w,h,'#a51226');r_(x,0,0,w,h*.16,'#7d0d1c');for(let i=0;i<4;i++){r_(x,w*(.03+i*.245),h*.22,w*.21,h*.72,i%2?'#e9d9d4':'#c5203a');if(i%2)r_(x,w*(.05+i*.245),h*.26,w*.17,h*.64,'#2a2224')}x.fillStyle='#e8a51c';x.beginPath();x.arc(w*.4,h*.2,h*.12,0,7);x.fill();txt(x,'PARIURI SPORTIVE',w*.62,h*.09,h*.11,'#fff',{lat:w*.6})},
  best(x,w,h){r_(x,0,0,w,h,'#7fd01f');txt(x,'BEST',w/2,h*.3,h*.34,'#fff');txt(x,'MARKET',w/2,h*.7,h*.32,'#fff',{lat:w*.85})},
  care(x,w,h){r_(x,0,0,w,h,'#e6e9ea');x.fillStyle='#c5203a';x.beginPath();x.arc(w*.06,h*.3,h*.07,0,7);x.fill();txt(x,'Care',w*.2,h*.5,h*.62,'#33373b',{lat:w*.24});txt(x,'CLINICA',w*.6,h*.32,h*.24,'#4b5156',{lat:w*.3});txt(x,'OFTALMOLOGICĂ',w*.62,h*.68,h*.24,'#4b5156',{lat:w*.46})},
  birouri(x,w,h){r_(x,0,0,w,h,'#c9ced0');txt(x,'BIROURI DE ÎNCHIRIAT',w/2,h*.32,h*.3,'#3a4046',{lat:w*.92});txt(x,'RELAȚII LA „DACĂ RĂSPUNDE”',w/2,h*.72,h*.2,'#b98a90',{lat:w*.85})},
  papy(x,w,h){r_(x,0,0,w,h,'#1a1d1b');txt(x,'SUPER',w*.32,h*.5,h*.6,'#e33',{lat:w*.4});txt(x,'MARKET',w*.72,h*.5,h*.6,'#3bd05a',{lat:w*.44})},
  dnk(x,w,h){r_(x,0,0,w,h,'#eeeae4');x.fillStyle='#d8331f';for(const P of[[[0,.05],[.02,0],[.3,0],[0,.34]],[[1,.42],[1,.7],[.72,1],[.55,1]]]){x.beginPath();P.forEach(([a,b],i)=>i?x.lineTo(a*w,b*h):x.moveTo(a*w,b*h));x.fill()}txt(x,'DNK',w*.55,h*.13,h*.17,'#d8331f',{lat:w*.34});txt(x,'Market',w*.55,h*.265,h*.09,'#d8331f',{lat:w*.3});r_(x,w*.76,h*.06,w*.17,h*.24,'#d8331f');txt(x,'GO',w*.845,h*.18,h*.15,'#eeeae4',{lat:w*.14});x.save();x.translate(w*.2,h*.66);x.rotate(-Math.PI/2);txt(x,'URSUS',0,0,h*.13,'#b3271a',{lat:h*.5});x.restore()}
});
// clinica din colț: panouri albe, vitrine întunecate cu lamele
const CL=[[573.6,568.9],[585.5,579.7],[590,576],[588.6,561],[584.6,557.5]],F1=latura([584.6,557.5],[573.6,568.9]),F2=latura([573.6,568.9],[585.5,579.7]);
// Market 1 Mai: K0 e fața spre Dunării
const MA=latura([650,635],[660,645]),FF=latura([637,623],[649,634.6]);
// fațada lungă a blocului 8750, de la capătul dinspre centru
const NS=latura([673,702],[635,669]),NW=NS.w,CA=[[626,662],[618.6,655.3],[610.5,664.2],[618,671]],CF=latura(CA[0],CA[1]),CS=latura(CA[3],CA[0]);
const pct=(K,a,b,n)=>[M(...K.p(a,n)),M(...K.p(b,n))];
const E=[-.741,-.672],N=[.672,-.741],W=(t,d)=>[658+E[0]*t+N[0]*d,663+E[1]*t+N[1]*d],T=(t,d)=>M(...W(t,d));
corp[1306]=(z,det,b)=>{const P=contur(b),c=[.60,.52,.30],r=alea(6);P.forEach((p,i)=>{const K=latura(p,P[(i+1)%P.length]);K.pan(z,0,K.w,0,0,3.6,S.TENCUIALA,c,c)});z.plan([[...P].reverse()],3.65,S.BITUM,[1,1,1]);const K=MA,{w}=K;K.pan(z,.2,w-.2,.05,.25,2.75,V,[1,1,1],[1,1,1],[3,1,0,.6],.28);for(let u=.2;u<w;u+=1.5)K.cut(det,u,1.5,.08,.04,1.25,.03,V,[.10,.10,.11]);K.cut(z,w/2,3.3,.35,w/2+.2,.48,.4,V,hex('#c9a925'),{jos:1});for(let u=1;u<w;u+=2.6)K.cut(det,u,.5,.6,.5,.5,.35,V,[[.55,.05,.05],[.1,.2,.5],[.6,.6,.58]][r()*3|0])};
corp[1311]=(z,det,b)=>{const P=contur(b),c=[.52,.47,.38];P.forEach((p,i)=>{const K=latura(p,P[(i+1)%P.length]);K.pan(z,0,K.w,0,0,3.3,S.TENCUIALA,c,c)});z.plan([[...P].reverse()],3.35,S.BITUM,[1,1,1]);const K=FF,{w}=K;K.pan(z,.3,w-.3,.05,.4,2.6,V,[1,1,1],[1,1,1],[3,1,0,.3],.28);K.cut(z,w/2,3.15,.2,w/2,.42,.24,V,hex('#cbb878'),{jos:1});K.cut(z,w/2,2.62,1.3,w/2,.04,1.3,V,[.75,.70,.58],{jos:1});for(let u=.3;u<=w;u+=4)K.cut(z,u,1.3,2.5,.04,1.3,.04,V,[.8,.8,.78])};
corp[8709]=(z,det,b)=>{const P=contur(b),c=[.33,.32,.30],r=alea(9);P.forEach((p,i)=>{const K=latura(p,P[(i+1)%P.length]),{w}=K;K.pan(z,0,w,0,0,3.6,S.BETON,c,c.map(v=>v*1.12));for(let u=1.6;u<w-1;u+=2.9)for(let k=0;k<6;k++)K.cut(det,u,.55+k*.24,.03,.09,.06,.04,S.CARAMIDA,[.7,.5,.42]);if(w>6)for(const u of[w-1.4]){K.cut(z,u,2.9,.02,.8,.6,.03,V,[.07,.05,.045]);for(let k=0;k<10;k++)K.cut(det,u-.7+r()*1.4,2.45+r()*.9,.06,.07,.05,.01,V,[.30,.28,.25])}K.cut(z,w/2,3.68,.25,w/2+.35,.05,.45,S.TABLA,[.32,.33,.35],{jos:1})});z.plan([[...P].reverse()],3.75,S.TABLA,[.42,.43,.45])};
const zona=(t,d)=>{const x=t[0]/10,z=-t[1]/10,a=x-658,b=z-663,u=a*E[0]+b*E[1],n=a*N[0]+b*N[1];return u>-6&&u<34&&n>7&&n<17||u>-22&&u<22&&n<-7&&n>-24||x>570&&x<592&&z>555&&z<583||Math.hypot(x-635,z-478)<9||u>28&&u<50&&n<-7&&n>-26};
export const unuMai={id:'unu_mai',o:O,az:0,faraFirme:['Smart Medical Central','Super Market Papy','Market 1 MAI'],
  goleste:[CL.map(p=>M(...p)),CA.map(p=>M(...p)),[T(-6,10.9),T(28,10.9),T(28,14.6),T(-6,14.6)]],
  harta(D){for(const k of['tr','gv'])D[k]=D[k].filter(t=>!zona(t));const b=D.b[8712];b[0]=1;b[1]=152;b[2]=4;b[3]=0;b[6]=0;b[7]='#d6cfb0';b[8]=undefined;D.b[1312][7]='#f2f1ec'},
  sol:[{m:'pavele',h:.14,p:[T(-6,10.6),T(28,10.6),T(28,14.6),T(-6,14.6)]}],
  garduri:[...[CL,CA].map(P=>({t:'nimic',p:[...P,P[0]].map(p=>M(...p))})),{t:'nimic',p:[...pct(NS,NW-17,NW-.2,0),...pct(NS,NW-.2,NW-17,2.4),M(...NS.p(NW-17,0))]}],
  obiecte:[['sedan',2,'#a9adb0'],['clio',7.4,'#b3161a'],['hatch',18.5,'#e9e9e6'],['break_',24,'#3f5166']].map(([t,u,c])=>[t,...T(u,12.75),137.8,1,.02,c]),
  pomi:[[7,...T(-3.5,13.6),104],[7,...T(-16,-13),112],[0,...M(593.5,553),92]],
  firme:[{pct:pct(F1,2,15.4,.09),w:13.4,h:.8,y:3.42,d:'smart'},{pct:pct(F2,.4,13.6,.09),w:13.2,h:.8,y:3.42,d:'smart'},{pct:pct(F1,F1.w-2.3,F1.w-.3,.09),w:2,h:2,y:1.2,d:'smart_i'},{pct:pct(F2,.3,2.3,.09),w:2,h:2,y:1.2,d:'smart_i'},
    {pct:pct(MA,.1,MA.w-.1,.78),w:MA.w-.2,h:.9,y:2.85,d:'market_mai'},{pct:pct(FF,.4,FF.w-.4,.47),w:FF.w-.8,h:.75,y:2.8,d:'fast_mai'},
    {pct:pct(NS,NW-8.7,NW-.3,2.75),w:8.4,h:1.0,y:2.85,d:'nonstop'},{pct:pct(NS,NW-16.8,NW-9.1,2.46),w:7.7,h:2.9,y:.3,d:'pariuri_mai'},{pct:pct(NS,NW-5.8,NW-3.2,.6),w:2.6,h:1.1,y:4.1,d:'best'},
    {pct:pct(CF,.3,CF.w-.3,.12),w:CF.w-.6,h:1.7,y:5.1,d:'care'},{pct:pct(CF,.3,CF.w-.3,.12),w:CF.w-.6,h:1.6,y:14.0,d:'birouri'},{pct:pct(CS,.3,5.6,.12),w:5.3,h:1.7,y:5.1,d:'care'},{pct:pct(CF,3,7,1.35),w:4,h:.6,y:3.6,d:'papy'}],
  anume({z,det}){const AL=[.90,.91,.92],NE=[.045,.05,.055],r=alea(31);
    // clinica
    CL.forEach((p,i)=>{const K=latura(p,CL[(i+1)%5]);K.pan(z,0,K.w,0,0,4.4,V,AL,AL);K.cut(z,K.w/2,.12,.03,K.w/2,.12,.04,V,[.05,.05,.06])});z.plan([[...CL].reverse()],4.35,S.BITUM,[1,1,1]);
    for(const [K,a,b] of[[F1,.8,F1.w-2.6],[F2,2.8,F2.w-.6]]){K.cut(z,(a+b)/2,2,.02,(b-a)/2,1.25,.04,V,NE);for(const y of[1.0,1.12,1.24,1.36,2.5,2.62])K.cut(det,(a+b)/2,y,.07,(b-a)/2,.018,.01,V,[.22,.23,.25]);for(let i=0;i<=4;i++)K.cut(det,a+(b-a)*i/4,2,.07,.03,1.25,.02,V,[.16,.17,.18]);for(let u=1.6;u<K.w;u+=1.6)K.cut(det,u,.55,.005,.006,.3,.01,V,[.6,.6,.6])}
    // Non Stop: corp verde în fața blocului; agenția roșie de pariuri lângă el
    NS.cut(z,NW-4.5,1.7,1.2,4.3,1.7,1.2,V,hex('#3f9a2c'));NS.cut(z,NW-4.5,3.35,1.3,4.4,.55,1.4,V,hex('#358a28'),{jos:1});NS.pan(z,NW-8.4,NW-.6,2.43,.7,2.6,V,[1,1,1],[1,1,1],[3,1,0,.7],.28);NS.cut(z,NW-5.6,1.3,2.45,.55,1.25,.04,V,[.05,.05,.05]);for(const u of[1.5,3.6,7.6])NS.cut(det,NW-u,1.7,2.47,.7,.55,.015,V,[.30,.62,.08]);NS.cut(z,NW-13,1.7,1.2,4,1.7,1.2,S.TENCUIALA,[.62,.58,.54]);NS.cut(det,NW-8.5,1.1,2.8,.35,1.0,.3,V,[.04,.16,.45]);
    {const [x,q]=W(8.5,-9.2);z.cutie(x,3.4,q,Math.atan2(-E[1],E[0]),.45,3.4,.28,V,hex('#4cc22f'));z.cutie(x,.3,q,Math.atan2(-E[1],E[0]),.65,.3,.45,V,hex('#4cc22f'));det.cutie(x,4.6,q,Math.atan2(-E[1],E[0]),.36,.9,.3,V,[.85,.85,.75])}
    // clădirea de birouri: perete-cortină pe trei etaje, panouri albe, ferestre înguste în dungi pe lateral
    CA.forEach((p,i)=>{const K=latura(p,CA[(i+1)%4]),{w}=K;K.pan(z,0,w,0,0,16.4,S.TENCUIALA,[.88,.89,.90],[.88,.89,.90])});z.plan([[...CA].reverse()],16.2,S.BITUM,[1,1,1]);
    {const K=CF,{w}=K;K.pan(z,.2,w-.2,.05,.6,3.4,V,[1,1,1],[1,1,1],[3,1,0,.4],.28);for(const [a,b] of[[6.9,13.9]])K.cut(z,w/2,(a+b)/2,.03,w/2-.15,(b-a)/2,.04,V,[.26,.33,.36]);for(let i=0;i<=8;i++)K.cut(det,.2+i*(w-.4)/8,10.4,.09,.035,3.5,.03,V,[.72,.75,.76]);for(let y=6.9;y<14;y+=1.17)K.cut(det,w/2,y,.09,w/2-.15,.03,.03,V,[.72,.75,.76]);for(let i=0;i<14;i++)K.cut(z,.35+i*(w-.7)/13,4.2,.7,.22,.45,.7,V,i%2?[.04,.04,.045]:[.75,.75,.74],{jos:1});for(let u=.3;u<w;u+=.2)if(u<3||u>7)K.cut(det,u,.6,1.8,.02,.55,.02,V,[.5,.5,.5])}
    {const K=CS,{w}=K;for(let e=0;e<4;e++)for(let j=0;j<6;j++){const u=1.1+j*(w-1.6)/5.4+(e%2)*.35,h=1.05;if(u>w-.5)continue;if(e===0&&u<6)continue;K.cut(z,u,5.4+e*3+.6,.02,.32,h,.03,V,[.13,.17,.20]);K.cut(det,u,5.4+e*3+.6,.06,.02,h,.02,V,[.7,.7,.7])}K.cut(z,2.6,1.9,.02,2.3,1.4,.03,V,[.16,.02,.035])}
    for(const t of[4.6,14.6]){const [x,q]=W(t,13.2);z.strung(x,q,[[.04,0],[.04,1.1],[.16,1.15],[.2,1.9],[.05,3.2]],8,V,[.82,.82,.80])}
    {const [x,q]=W(-4.5,14.2);for(const a of[-1.4,1.4])for(const b of[-1.4,1.4])z.cutie(x+a,1.15,q+b,0,.03,1.15,.03,V,[.85,.85,.85]);for(let i=0;i<4;i++){const c=[[-1.6,-1.6],[1.6,-1.6],[1.6,1.6],[-1.6,1.6]],A1=c[i],B1=c[(i+1)%4],v=(p,y)=>new THREE.Vector3(x+p[0],y,q+p[1]);z.tri(v(B1,2.3),v(A1,2.3),v([0,0],3.1),V,[.92,.92,.92],[0,0],[0,0],[0,0]);z.tri(v(A1,2.3),v(B1,2.3),v([0,0],3.1),V,[.5,.5,.5],[0,0],[0,0],[0,0])}for(let i=0;i<26;i++)det.strung(x-1.2+r()*2.4,q+.6+r()*.6,[[0,.75],[.13,.85],[.13,.95],[0,1.03]],6,V,[.62,.28,.02]);z.cutie(x,.36,q+.9,0,1.3,.36,.4,V,[.4,.28,.17])}}};
