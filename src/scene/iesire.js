// Ieșirea spre București, după fotografii: parapetul și glisiera de pe dig, clădirea de beton neterminată de lângă Vedea, totemurile magazinelor.
// s = nord, d = est; T(t,o) merge pe axa străzii, t de la intersecția cu Lidl spre pod, o > 0 spre râu.
import {S} from '../materiale.js';import '../desene_iesire.js';import '../peco_magazin.js';
const O=[1230,-440],M=(x,z)=>[O[1]-z,x-O[0]],A0=[1142.1,-369.3],E=[.7015,-.7126],W=(t,o)=>[A0[0]+E[0]*t+E[1]*o,A0[1]+E[1]*t-E[0]*o],T=(t,o)=>M(...W(t,o));
const banda=(a,b,o0,o1)=>[T(a,o0),T(b,o0),T(b,o1),T(a,o1)],GL=[[30,203,75],[309,372,309]],LID=[1173.6,-343],KAU=[1163.8,-363];
const pan=([x,z],l,u=[.7071,.7071])=>[M(x-u[0]*l/2,z-u[1]*l/2),M(x+u[0]*l/2,z+u[1]*l/2)];
const r=n=>{const q=Math.sin(n*127.1)*43758.5;return q-Math.floor(q)};
// totemurile au desen pe ambele fețe, citibil din amândouă
export const fete=L=>L.flatMap(e=>{if(!e.dublu)return[e];const iese=([a,b])=>{const s=b[0]-a[0],d=b[1]-a[1],l=Math.hypot(s,d)/.04;return[a,b].map(p=>[p[0]-d/l,p[1]+s/l])};return[{...e,dublu:0,pct:iese(e.pct)},{...e,dublu:0,pct:iese([e.pct[1],e.pct[0]])}]});
export const iesire={id:'iesire',o:O,az:0,faraFirme:['JYSK@1150','ALTEX@1150','PENNY@1150','LIDL@1150','JYSK@1151','ALTEX@1151','PENNY@1151','LIDL@1151'],
  goleste:[banda(76,206,7,112),banda(28,206,-34,-7),banda(306,402,7,46),banda(306,402,-46,-7)],
  sol:[{m:'pamant',h:.05,c:'#b9a37c',p:banda(76,186,24,52)}],
  garduri:[...GL.flatMap(([a,b])=>[1,-1].map(s=>({t:'nimic',p:[T(a,7*s),T(b,7*s)]}))),{t:'nimic',p:[M(1170,-445),M(1186,-479),M(1211,-500),M(1220,-508),M(1233,-541)]}],
  pomi:[[12,128,12.5,82],[4,96,11,74],[4,150,14,60],[0,372,12,118],[12,356,13,96],[4,330,15,70],[0,366,-12.5,132],[4,340,-14,66],[4,150,-13,78],[4,86,-12,82],[12,112,-13,60],[4,318,-16,60]].map(([k,t,o,m])=>[k,...T(t,o),m]),
  obiecte:Array.from({length:46},(_,i)=>{const s=i%3?1:-1,t=i%5===4?312+r(i)*78:s===1?Math.max(78,52+r(i)*140):52+r(i)*140;return['tufis',...T(t,s*(9.5+r(i+50)*11)),r(i+9)*360,.6+r(i+70)*.8]}),
  firme:fete([...[['lidl',5.6,13.35],['penny_t',5.4,7.8],['altex_t',2.75,4.9],['jysk_t',2.7,2.05]].map(([d,h,y])=>({pct:pan(LID,4.9),w:4.9,h,y,d,dublu:1})),{pct:pan(KAU,4.1),w:4.1,h:4.5,y:6.1,d:'kaufland_t',dublu:1},{pct:pan(KAU,3.7),w:3.7,h:3.6,y:2.3,d:'kaufland_p',dublu:1},
    ...[[[-2.3,2.3],[2.3,2.3]],[[2.3,2.3],[2.3,-2.3]],[[2.3,-2.3],[-2.3,-2.3]],[[-2.3,-2.3],[-2.3,2.3]]].map(P=>({pct:P.map(([a,b])=>M(1257.6+E[0]*a-E[1]*b,-430.6+E[1]*a+E[0]*b)),w:4.6,h:3.9,y:8.9,d:'cub_magazine'})),
    {pct:[M(1098.97,-294.58),M(1097.55,-293.1)],w:2.05,h:1.0,y:3.62,d:'hei'},
    {pct:pan([1079,-287],2.5,[.7015,-.7126]),w:2.5,h:9.6,y:.7,d:'rompetrol_t',dublu:1}]),
  anume({z,det}){const V=S.VOPSEA,B=S.BETON,GRI=[.66,.67,.67],BE=[.93,.91,.85];
    const bar=(q,p,l,y,hy,hz,L,c)=>q.cutie(p[0],y,p[1],Math.atan2(-E[1],E[0]),l,hy,hz,L,c);
    for(const [a,b,par] of GL)for(const s of[1,-1]){const m=o=>W((a+b)/2,o*s),l=(b-a)/2;
      for(const [y,g] of[[.88,.055],[.76,.05],[.64,.055]])bar(z,m(6.86-(y===.76?-.02:0)),l,y,g,.025,S.TABLA,[1.02,1.03,1.03]);
      for(let t=a;t<=b;t+=2)bar(z,W(t,7.0*s),.05,.44,.46,.06,V,[.5,.51,.51]);
      if(par<b){const c=(par+b)/2,k=(b-par)/2;bar(z,W(c,7.5*s),k,1.3,.075,.075,V,GRI);bar(z,W(c,7.5*s),k,.22,.025,.025,V,GRI);bar(z,W(c,7.5*s),k,.95,.025,.025,V,GRI);for(let t=par;t<=b;t+=2)bar(z,W(t,7.5*s),.06,.64,.64,.04,V,GRI);for(let t=par;t<b;t+=.28)bar(det,W(t,7.5*s),.011,.58,.37,.011,V,GRI)}
      for(let t=a,i=0;t<b;t++,i++)bar(det,W(t+.5,6.56*s),.5,.1,.1,.07,V,i%2?[.9,.9,.88]:[.5,.06,.05])}
    // scheletul de beton: planșee, grinzi de margine și stâlpi; de la A la B, corpul se întinde spre râu
    const schelet=(A,C,ad,niv,hn,{gr=.95,pas=4.2,st=.24}={})=>{const w=Math.hypot(C[0]-A[0],C[1]-A[1]),ux=(C[0]-A[0])/w,uz=(C[1]-A[1])/w,an=Math.atan2(-uz,ux),P=(u,n)=>[A[0]+ux*u+uz*n,A[1]+uz*u-ux*n],cu=(u,y,n,hu,hy,hn_,c=BE,q=z)=>{const p=P(u,n);q.cutie(p[0],y,p[1],an,hu,hy,hn_,B,c,{jos:1})};
      cu(w/2,.12,ad/2,w/2+.4,.16,ad/2+.4,[.8,.78,.72]);
      for(let e=1;e<=niv;e++){const y=e*hn;cu(w/2,y-.13,ad/2,w/2,.13,ad/2);const h=e===niv?.62:gr/2;for(const n of[0,ad])cu(w/2,y-.13+h-.32,n,w/2+.08,h,.12,e%2?BE:[.87,.86,.81]);for(const u of[0,w])cu(u,y-.13+h-.32,ad/2,.12,h,ad/2)}
      const n=Math.max(1,Math.round(w/pas)),m=Math.max(1,Math.round(ad/5.5));for(let i=0;i<=n;i++)for(let j=0;j<=m;j++)cu(i*w/n,niv*hn/2,j*ad/m,st,niv*hn/2,st,[.88,.86,.80]);return{P,cu,w}};
    const st=schelet([1170,-445],[1185,-476],14,3,3.1),mij=schelet([1191.5,-483.7],[1212,-500.5],17,3,3.1);
    const por=schelet([1209.3,-494.4],[1217.6,-501.2],11,2,4.3,{gr:.45,pas:4.1,st:.3}),ar=schelet([1220,-508],[1233,-541],15,1,5.9,{pas:3.3,st:.27});
    // zidurile de la parter și câteva panouri pline
    mij.cu(3,1.5,8,2.6,1.4,.12,[.80,.78,.73]);mij.cu(20,1.5,9,4,1.4,.12,[.78,.76,.71]);st.cu(24,1.55,5,5,1.45,.12,[.82,.80,.75]);ar.cu(17,2.9,14.9,16,2.8,.1,[.78,.76,.72]);
    // turnul scării, cu balcoane pe colț
    {const x=1188.2,q=-480.4,a=.69;z.cutie(x,6.4,q,a,3.4,6.4,3.4,B,BE);z.cutie(x,12.95,q,a,3.75,.16,3.75,B,[.85,.83,.78]);for(let e=1;e<4;e++){z.cutie(x+1.9,e*3.1,q+2.6,a,2.2,.1,1.3,B,[.86,.84,.78],{jos:1});z.cutie(x+2.05,e*3.1+1.35,q+2.55,a,1.1,.85,.95,V,[.05,.05,.05])}}
    // resturile de șantier: țevi, paleți, un container
    for(let i=0;i<7;i++){const p=W(108+i*.34,25.5);det.cutie(p[0],.3+(i%2)*.18,p[1],.8,.09,.09,2.6,V,[.52,.17,.07])}{const p=W(74,27);z.cutie(p[0],1.3,p[1],.8,3,1.25,1.2,S.TABLA,[.9,.9,.88]);const c=W(150,28);z.cutie(c[0],.45,c[1],.3,1.1,.4,.9,V,[.55,.05,.05])}
    // totemurile: stâlpi și rame
    const a=Math.atan2(-.7071,.7071);for(const s of[-1,1]){const g=.7071*s;z.cutie(LID[0]+g*1.2,9.4,LID[1]+g*1.2,a,.2,9.4,.05,V,[.48,.50,.52]);z.cutie(KAU[0]+g*2.25,5.6,KAU[1]+g*2.25,a,.18,5.6,.16,V,[.12,.13,.14])}
    z.cutie(LID[0],.2,LID[1],a,2,.2,.8,B,[.9,.88,.85]);
    // cubul de reclame de pe acoperișul lung
    z.cutie(1257.6,8.2,-430.6,Math.atan2(-E[1],E[0]),2.27,.75,2.27,V,[.03,.035,.04]);z.cutie(1257.6,10.8,-430.6,Math.atan2(-E[1],E[0]),2.27,2.05,2.27,V,[.03,.035,.04]);
    // totemul Rompetrol: miez portocaliu, soclu închis
    for(const s of[-1,1])z.cutie(1079+E[0]*1.3*s,5.3,-287+E[1]*1.3*s,Math.atan2(-E[1],E[0]),.06,5.2,.14,V,[.80,.24,.04]);z.cutie(1079,.35,-287,Math.atan2(-E[1],E[0]),1.5,.35,.4,V,[.05,.055,.07])}};
