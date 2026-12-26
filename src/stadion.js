// Stadionul Municipal, după fotografiile din 2026: două tribune noi, față în față, cu copertine în consolă, terenul între ele, turnichetele și plasele.
// Cadrul: a = în lungul străzii, spre centru, b = spre stradă (d în scenă); la b negativ e tribuna dinspre strada din spate.
import * as THREE from 'three';import {S} from './materiale.js';import {latura} from './fatade.js';
const BET=[.80,.79,.765],BETG=[.33,.365,.405],ALB=[.80,.79,.75],BRUN=[.135,.118,.106],GRI=[.36,.41,.455],OTEL=[.075,.078,.085],TAB=[1.22,1.16,1.02],GEAM=[.035,.05,.055];
const m=(c,k)=>c.map(v=>v*k),C0=[580.4,-600.8],SI=.743,CO=-.669;
export const punct=(a,b)=>[C0[0]+a*SI+b*CO,C0[1]-a*CO+b*SI];const V=(a,y,b)=>{const p=punct(a,b);return new THREE.Vector3(p[0],y,p[1])};
// grindă cu secțiune dreptunghiulară între două puncte (a,y,b)
const grinda=(z,A,B,ga,gy,L,c)=>{const [p,q]=[A,B],n=Math.abs(p[1]-q[1])>Math.hypot(p[0]-q[0],p[2]-q[2])?[[ga,0,gy],[-ga,0,gy],[-ga,0,-gy],[ga,0,-gy]]:Math.abs(p[0]-q[0])>Math.abs(p[2]-q[2])?[[0,gy,ga],[0,gy,-ga],[0,-gy,-ga],[0,-gy,ga]]:[[ga,gy,0],[-ga,gy,0],[-ga,-gy,0],[ga,-gy,0]],P=n.map(k=>V(p[0]+k[0],p[1]+k[1],p[2]+k[2])),Q=n.map(k=>V(q[0]+k[0],q[1]+k[1],q[2]+k[2])),mij=P.concat(Q).reduce((s,v)=>s.add(v),new THREE.Vector3()).multiplyScalar(.125);
  for(let i=0;i<4;i++){const j=(i+1)%4,f=[P[i],P[j],Q[j],Q[i]],N=new THREE.Vector3().subVectors(f[1],f[0]).cross(new THREE.Vector3().subVectors(f[3],f[0]));if(N.dot(f[0].clone().sub(mij))<0)f.reverse();z.quad(...f,L,m(c,i%2?.94:1))}};
// suprafață cu două fețe, din puncte (a,y,b)
const foaie=(z,P,L,c,c2=c)=>{const q=P.map(p=>V(...p));z.quad(q[0],q[1],q[2],q[3],L,c);z.quad(q[3],q[2],q[1],q[0],L,c2)};
const cutie=(z,a,y,b,ha,hy,hb,L,c,o)=>{const p=punct(a,b);z.cutie(p[0],y,p[1],Math.atan2(CO,SI),ha,hy,hb,L,c,o)};
const alea=n=>{let a=(n*2654435761)>>>0;return()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
export const VEST=[-52.2,63,1],EST=[-60.3,-67,-1],N=14,L0=7.35,LUNG=N*L0;
export function stadion(z,det){const T=S.TENCUIALA,X=S.VOPSEA;
  for(const [a0,B,v] of[VEST,EST]){const a1=a0+LUNG,b=r=>B-v*r,vest=v>0,sus=vest?-3.7:0,H=vest?13.4:14.6,J=vest?6.0:5.3;// r = metri dinspre stradă spre teren
    // gradene: trepte cu contratreaptă, de sus (r 7,5) până jos (r 24)
    const nr=20,p0=8.2,ad=.78,h0=11.9,dh=.41;for(let i=0;i<nr;i++){const r=p0+i*ad,y=h0-i*dh;foaie(z,[[a0+.3,y,b(r)],[a1-.3,y,b(r)],[a1-.3,y,b(r+ad)],[a0+.3,y,b(r+ad)]],T,m(BET,.86),m(BET,.6));const q=[[a0+.3,y-dh,b(r+ad)],[a1-.3,y-dh,b(r+ad)],[a1-.3,y,b(r+ad)],[a0+.3,y,b(r+ad)]];foaie(z,q,T,m(BET,.74))}
    const rf=p0+nr*ad,yf=h0-nr*dh;foaie(z,[[a0,0,b(rf)],[a1,0,b(rf)],[a1,yf+1.0,b(rf)],[a0,yf+1.0,b(rf)]],T,BET);cutie(z,(a0+a1)/2,yf+1.02,b(rf),LUNG/2,.05,.14,T,m(BET,1.04));
    // scaunele: sectoare roșii și galbene, cu scări galbene între ele
    const R=alea(vest?7:9),sect=9.8,ns=Math.floor((LUNG-2)/sect);for(let i=1;i<nr;i++){const r=p0+i*ad,y=h0-i*dh;for(let k=0;k<ns;k++){const u=a0+1.6+k*sect,amestec=k<3||k>ns-3,w=sect-1.5;if(i===8||i===9){continue}const pc=amestec?4:1;for(let e=0;e<pc;e++){const g=amestec?(R()<.55?[.86,.62,.03]:[.62,.035,.04]):[.62,.035,.04],l=w/pc;for(let s=0;s<1;s++){cutie(det,u+(e+.5)*l,y+.36,b(r+.42),l/2-.03,.045,.2,X,g,{jos:0});cutie(det,u+(e+.5)*l,y+.58,b(r+.2),l/2-.03,.2,.035,X,m(g,.86))}}cutie(det,u+w+.72,y+.03,b(r+.39),.5,.03,.38,X,[.80,.66,.08])}}
    // coridorul de sus cu loje vitrate, spatele lojelor
    foaie(z,[[a0+.3,h0,b(2)],[a1-.3,h0,b(2)],[a1-.3,h0,b(p0)],[a0+.3,h0,b(p0)]],T,m(BET,.8),m(BET,.62));{const K=latura(...(vest?[punct(a1-L0,b(5.6)),punct(a0+L0,b(5.6))]:[punct(a0+L0,b(5.6)),punct(a1-L0,b(5.6))])),w=K.w;K.pan(z,0,w,0,h0,H+1.1,T,BETG);K.pan(z,.6,w-.6,.03,h0+.75,H+.3,X,GEAM,GEAM,[2,1,0,.5],.2);for(let u=1.2;u<w;u+=2.45)K.cut(det,u,h0+1.4,.05,.05,1.1,.05,X,[.75,.76,.76])}
    // zidurile laterale în pantă
    for(const a of[a0,a1])for(const e of[-.14,.14]){const y0=J+.4,q=[[a+e,y0,b(7.2)],[a+e,yf-2.6,b(rf-6)],[a+e,yf+1.05,b(rf)],[a+e,h0+1.05,b(7.2)]];foaie(z,q,T,BET);foaie(z,[[a+e,0,b(rf-6)],[a+e,0,b(rf)],[a+e,yf+1.05,b(rf)],[a+e,yf-2.6,b(rf-6)]],T,BET)}
    for(const a of[a0,a1])foaie(z,[[a-.14,yf+1.05,b(rf)],[a+.14,yf+1.05,b(rf)],[a+.14,h0+1.05,b(7.2)],[a-.14,h0+1.05,b(7.2)]],T,m(BET,1.05));
    // cadrele de beton: stâlpul dinspre stradă, stâlpii din interior, grinzile
    for(let i=0;i<=N;i++){const a=a0+i*L0,cap=i<2||i>N-2,g=.32;grinda(z,[a,0,b(0)],[a,cap?H+.9:J,b(cap?sus:sus*J/H)],g,.42,T,BETG);grinda(z,[a,0,b(7.5)],[a,cap?H+1.4:J,b(7.5)],.3,.3,T,BETG);if(!cap||i===1||i===N-1)grinda(z,[a,0,b(3.4)],[a,J,b(3.4)],.26,.26,T,m(BETG,.9));grinda(z,[a,0,b(13)],[a,J+2.4,b(13)],.28,.28,T,m(BETG,.85));
      grinda(z,[a,J-.35,b(0)],[a,J-.35,b(13)],.22,.35,T,m(BETG,.95));if(cap)for(const y of vest?[J+3.1,J+6.2]:[J+2.9,J+5.8])grinda(z,[a,y,b(sus*y/H)],[a,y,b(7.5)],.2,.26,T,BET);grinda(z,[a,h0-.6,b(7.4)],[a,J-.2,b(rf-4)],.2,.45,T,m(BETG,.8))}
    // capetele deschise: grinzi în lungul străzii și scara dintre ele
    for(const i of[0,N-1])for(const y of[J,J+(vest?3.1:2.9),J+(vest?6.2:5.8)])for(const r of[0,7.5]){const s=r?r:sus*y/H;grinda(z,[a0+i*L0,y,b(s)],[a0+(i+1)*L0,y,b(s)],.24,.36,T,BET);if(!r&&y>J)foaie(z,[[a0+i*L0,y,b(s)],[a0+(i+1)*L0,y,b(s)],[a0+(i+1)*L0,y+.95,b(s-.05)],[a0+i*L0,y+.95,b(s-.05)]],T,BET)}
    for(const i of[0,N-1])for(let e=0;e<3;e++){const y=J+e*2.95,f=e%2;grinda(z,[a0+(i+(f?.85:.15))*L0,y,b(3.8)],[a0+(i+(f?.15:.85))*L0,Math.min(H,y+2.95),b(3.8)],.9,.16,T,m(BET,.8))}
    // placa peste parter
    foaie(z,[[a0,J,b(0)],[a1,J,b(0)],[a1,J,b(13)],[a0,J,b(13)]],T,m(BET,.8),m(BET,.55));
    // peretele dinspre stradă, fără travea din capete
    {const f=vest?1:1,u0=a0+f*L0,u1=a1-f*L0,W=u1-u0,PP=(u,y,n=0)=>V(vest?u0+u:u1-u,y,b(sus*y/H+n)),Q=(zz,ua,ub,ya,yb,n,c,L=X)=>zz.quad(PP(ua,ya,n),PP(ub,ya,n),PP(ub,yb,n),PP(ua,yb,n),L,c);
      // în cadrul străzii, u crește spre dreapta privitorului
      if(vest){Q(z,0,W,J-.1,H,0,ALB,T);for(let u=1.05;u<W;u+=1.05)Q(det,u-.012,u+.012,J,H-.05,-.04,m(ALB,.72));const t=L0;for(let k=0;k*2.7*t<W;k++)for(const s of[.15,.47,1.57]){const u=(k*2.7+s)*t;if(u+1.25<W)Q(z,u,u+1.25,J-.08,H-.02,-.055,BRUN,T)}Q(z,0,W,H-.05,H+.28,-.06,m(ALB,1.03),T);foaie(z,[[u0,J-.1,b(sus*J/H)],[u1,J-.1,b(sus*J/H)],[u1,J-.1,b(.4)],[u0,J-.1,b(.4)]],T,m(BETG,.7));
        for(let i=1;i<N;i+=2){const u=i*L0-L0;for(let y=J;y<H;y+=1.2)Q(det,u-.05,u+.05,y,Math.min(H,y+1.2),-.08,[.8,.8,.78])}
        // parterul retras: bandă de panouri albe și vitrine negre cu montanți
        const K=latura(punct(a0+2*L0,b(2.6)),punct(a1-2*L0,b(2.6))),w=K.w;K.pan(z,0,w,0,0,.35,T,BETG);K.pan(z,0,w,0,.35,3.1,X,GEAM,GEAM,[2,1,0,.4],.3);K.pan(z,0,w,.02,3.1,J,T,m(ALB,.92));for(let u=0;u<=w;u+=1.05)K.cut(det,u,1.75,.03,.03,1.4,.04,X,[.42,.44,.45]);for(const y of[2.45,1.0])K.cut(det,w/2,y,.03,w/2,.025,.03,X,[.42,.44,.45]);for(let u=.0;u<w;u+=1.05)K.pan(det,u-.012,u+.012,.045,3.1,J,X,m(ALB,.66));
        for(const [p,q] of[[a0-1,a0+2*L0],[a1-2*L0,a1+1]])cutie(z,(p+q)/2,.7,b(-1.1),(q-p)/2,.7,.12,T,m(BET,.98))}
      else{Q(z,0,W,J-.1,H,0,GRI,T);Q(z,0,W,J-.1,J+.75,-.03,ALB,T);Q(z,0,W,H-.4,H+.2,-.05,m(ALB,.96),T);const a=[[0,L0*1.15],[W-L0*1.15,W]];for(const [p,q] of a){Q(z,p,q,J,H-.2,-.04,ALB,T);for(let e=0;e<3;e++){const u=(p+q)/2,y=J+1.25+e*2.95;Q(z,u-.62,u+.62,y,y+1.25,-.07,GEAM);Q(det,u-.7,u+.7,y-.09,y,-.09,[.12,.12,.13])}}
        const r=alea(21);for(let i=1;i<N-3;i++){const o=(i+.15)*L0;for(let e=0;e<3;e++){const y=J+1.15+e*2.95,l=i%4===1?1.15:2.7,u=o+(i%4===1?2.6:1.9);Q(z,u,u+l,y,y+1.25,-.06,GEAM);for(let k=0;k<=Math.round(l/.9);k++)Q(det,u+k*l/Math.round(l/.9)-.03,u+k*l/Math.round(l/.9)+.03,y,y+1.25,-.075,[.10,.10,.11])}
          for(let e=0;e<2;e++){const y=J+.8+r()*5,h=1.5+r()*2.3,u=o+(e?5.0+r()*.8:.25+r()*.5);Q(z,u,u+.95,y,Math.min(H-.5,y+h),-.045,ALB,T)}}
        for(let i=2;i<N-1;i+=2){const u=i*L0-L0;for(let y=J;y<H;y+=1.6)Q(det,u-.05,u+.05,y,Math.min(H,y+1.6),-.1,[.8,.8,.78])}
        cutie(z,(a0+a1)/2,.55,b(.5),LUNG/2-L0,.55,.12,T,ALB)}}
    // copertina: tablă cutată pe ferme de oțel, urcă spre teren
    const r0=sus-.9,r1=27,y0=H+1.0,y1=21.2,Y=r=>y0+(y1-y0)*(r-r0)/(r1-r0);foaie(z,vest?[[a0-1.2,y0,b(r0)],[a1+1.2,y0,b(r0)],[a1+1.2,y1,b(r1)],[a0-1.2,y1,b(r1)]]:[[a0-1.2,y0,b(r0)],[a1+1.2,y0,b(r0)],[a1+1.2,y1,b(r1)],[a0-1.2,y1,b(r1)]],S.TABLA,TAB,TAB);
    cutie(z,(a0+a1)/2,y0,b(r0),LUNG/2+1.2,.14,.1,X,[.62,.63,.63]);cutie(z,(a0+a1)/2,y1,b(r1),LUNG/2+1.2,.12,.08,X,[.2,.2,.21]);
    for(let i=0;i<=N;i++){const a=a0+i*L0,jos=r=>Y(r)-.35-2.1*Math.max(0,1-Math.abs(r-7.5)/(r<7.5?9.5:19));grinda(z,[a,Y(r0+.3)-.16,b(r0+.3)],[a,Y(r1)-.16,b(r1)],.09,.1,X,OTEL);const RR=[r0+.5,2.5,7.5,12.4,17.3,22.2,r1-.3];for(let k=0;k+1<RR.length;k++){const p=RR[k],q=RR[k+1],mj=(p+q)/2;grinda(det,[a,jos(p),b(p)],[a,jos(q),b(q)],.08,.09,X,OTEL);grinda(det,[a,jos(p),b(p)],[a,Y(mj)-.2,b(mj)],.045,.05,X,OTEL);grinda(det,[a,Y(mj)-.2,b(mj)],[a,jos(q),b(q)],.045,.05,X,OTEL)}}
    for(const r of[1,4.5,8,11.5,15,18.5,22,25.5])grinda(det,[a0-1.1,Y(r)-.1,b(r)],[a1+1.1,Y(r)-.1,b(r)],.05,.08,X,OTEL)}
  // terenul: gazon cu dungi, marcaj, pista roșie, porțile
  {const pl=(P,y,L,c)=>z.plan([P.map(p=>punct(...p)).reverse()],y,L,c),drept=(a,b,c,d)=>[[a,c],[b,c],[b,d],[a,d]],cx=-4.5,cy=-2;const oval=(hx,r)=>{const o=[];for(const [e,t0] of[[1,-Math.PI/2],[-1,Math.PI/2]])for(let i=0;i<=14;i++){const t=t0+i/14*Math.PI;o.push([cx+e*hx+Math.cos(t)*r,cy+Math.sin(t)*r])}return o};
    pl(oval(33,36.6),.07,S.VOPSEA,[.42,.115,.05]);pl(drept(cx-50,cx+50,cy-32,cy+32),.09,S.IARBA,[1.02,1.12,.84]);for(let i=0;i<10;i+=2)pl(drept(cx-50+i*10,cx-40+i*10,cy-32,cy+32),.1,S.IARBA,[.86,.98,.72]);
    const L=(a,b,c,d,w=.06)=>pl(a===b?drept(a-w,a+w,Math.min(c,d),Math.max(c,d)):drept(Math.min(a,b),Math.max(a,b),c-w,c+w),.115,X,[.92,.92,.9]);const p=(a,b,c,d)=>L(cx+a,cx+b,cy+c,cy+d);p(-50,50,-32,-32);p(-50,50,32,32);for(const a of[-50,0,50])p(a,a,-32,32);for(const e of[-1,1]){p(e*33.5,e*33.5,-20.2,20.2);for(const f of[-1,1]){p(e*33.5,e*50,f*20.2,f*20.2);p(e*44.5,e*50,f*9.2,f*9.2)}p(e*44.5,e*44.5,-9.2,9.2);
      for(const f of[-1,1])cutie(z,cx+e*50.1,1.22,cy+f*3.66,.06,1.22,.06,X,[.95,.95,.95]);cutie(z,cx+e*50.1,2.44,cy,.06,.06,3.72,X,[.95,.95,.95]);
      // plasa verde înaltă din spatele porților
      for(let k=-4;k<=4;k++)cutie(z,cx+e*(56+(k&1?0:0)),4,cy+k*6,.06,4,.06,X,[.03,.17,.08]);cutie(det,cx+e*56,8,cy,.03,.03,24,X,[.03,.17,.08])}
    const cerc=[];for(let i=0;i<24;i++){const t=i/24*6.2832,u=(i+1)/24*6.2832;pl([[cx+Math.cos(t)*9.1,cy+Math.sin(t)*9.1],[cx+Math.cos(u)*9.1,cy+Math.sin(u)*9.1],[cx+Math.cos(u)*9.22,cy+Math.sin(u)*9.22],[cx+Math.cos(t)*9.22,cy+Math.sin(t)*9.22]],.115,X,[.92,.92,.9])}}
  // stâlpii de iluminat din incintă
  for(const [a,b] of[[-66,-52],[-70,-20],[-70,24],[60,-30],[60,20]]){const p=punct(a,b);z.strung(p[0],p[1],[[.1,0],[.06,9],[0,9.05]],8,X,[.68,.70,.71]);cutie(z,a+.5,9,b,.6,.05,.12,X,[.6,.62,.63])}}
