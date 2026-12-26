// Strada Dunării spre ieșire, după fotografii: benzinăria Petromar cu vulcanizarea, spălătoria albastră și cele două vile de lângă trecere.
import {S} from '../materiale.js';import {corp,latura,gol} from '../fatade.js';import {patruApe,dreptunghi} from '../oras.js';import '../desene_dunarii.js';
const V=S.VOPSEA,O=[1398,1494],M=(x,z)=>[O[1]-z,x-O[0]],GAL=[.86,.47,.02],ALB=[.03,.07,.32],E=[.342,.94],W=(t,d)=>[1403+E[0]*t-E[1]*d,1470+E[1]*t+E[0]*d],T=(t,d)=>M(...W(t,d)),AN=Math.atan2(-E[1],E[0]);
const cerc4=(t0,t1,d0,d1)=>[T(t0,d0),T(t1,d0),T(t1,d1),T(t0,d1),T(t0,d0)];
// t = de-a lungul străzii spre ieșire, d = de la ax spre benzinărie. Copertinele: [t0,t1,d0,d1,jos,sus]
const COP=[[14,28.5,9.6,18.6,5.2,6.5],[28.5,46,10.4,17.8,4.5,5.6]],ST=[[16.5,11.6],[16.5,16.6],[25.8,11.6],[25.8,16.6],[33,12],[33,16.2],[42.5,12],[42.5,16.2]],ITP=[[1376,1494.5],[1371,1477]],TOT=[1383.3,1448];
const fata=(a,b,ies=.07)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=[-(b[1]-a[1])/l*ies,(b[0]-a[0])/l*ies];return[M(a[0]+n[0],a[1]+n[1]),M(b[0]+n[0],b[1]+n[1])]};
export const petromar={id:'petromar',o:O,az:0,goleste:[[T(-9,7.4),T(51,7.4),T(51,28),T(16,34),T(-9,34)]],
  sol:[{m:'pavele',h:.135,p:[T(-8,7.6),T(50,7.6),T(50,25),T(16,29),T(16,34),T(-8,34)]}],
  garduri:[{t:'nimic',p:[...ITP,[1363.3,1479.2],[1368.3,1496.7],ITP[0]].map(p=>M(...p))},...ST.map(([t,d])=>({t:'nimic',p:cerc4(t-.3,t+.3,d-.3,d+.3)})),{t:'nimic',p:cerc4(-6.5,-1.5,23,25)}],
  obiecte:[['break_',30,20.6,1],['sedan',19,14,1]].map(([t,a,d])=>[t,...T(a,d),-70,1,.02]),
  firme:[{pct:fata(W(28.5,9.6),W(14,9.6)),w:14.5,h:1.3,y:5.2,d:'petromar'},{pct:fata(W(14,9.6),W(14,18.6)),w:9,h:1.3,y:5.2,d:'petromar'},{pct:fata(W(46,10.4),W(28.5,10.4)),w:17.5,h:1.1,y:4.5,d:'petromar_r'},{pct:fata(...ITP),w:18.2,h:.95,y:3.5,d:'itp'},
    {pct:[M(TOT[0]+.71,TOT[1]-.26),M(TOT[0]-.71,TOT[1]+.26)],w:1.5,h:5.6,y:.9,d:'petromar_t',dublu:1}],
  anume({z,det}){const cut=(q,t,y,d,ht,hy,hd,L,c,o)=>{const p=W(t,d);q.cutie(p[0],y,p[1],AN,ht,hy,hd,L,c,o)};
    for(const [a,b,c,d,j,s] of COP){const t=(a+b)/2,m=(c+d)/2,ht=(b-a)/2,hd=(d-c)/2;cut(z,t,(j+s)/2+.0,m,ht,(s-j)/2,hd,V,GAL,{jos:1});cut(z,t,j+.13,m,ht+.02,.15,hd+.02,V,ALB,{jos:1});cut(z,t,j-.01,m,ht-.3,.03,hd-.3,V,[.86,.84,.76],{jos:1});for(let i=0;i<4;i++)cut(det,a+(i+.5)*(b-a)/4,j-.05,m,.35,.03,.35,V,[1,1,1],{jos:1})}
    for(const [t,d] of ST){const h=t<28?5.2:4.5;cut(z,t,h/2,d,.24,h/2,.24,V,ALB);cut(z,t,.12,d,.55,.12,.45,S.BETON,[.7,.68,.64]);for(const y of[.45,.75])cut(det,t,y,d,.62,.04,.5,V,GAL)}
    for(const t of[19.5,22.8,36,39.5])for(const d of t<28?[11.6,16.6]:[12,16.2]){cut(z,t,.1,d,1.1,.1,.5,S.BETON,[.75,.73,.68]);cut(z,t,1.05,d,.42,.85,.28,V,[.86,.86,.84]);cut(det,t,1.45,d,.36,.2,.3,V,[.04,.05,.07]);cut(det,t,1.98,d,.46,.1,.31,V,ALB)}
    // vulcanizarea: corp albastru, uși de atelier, copertină
    const K=latura(...ITP),{w}=K;K.cut(z,w/2,1.75,-4,w/2,1.75,4,S.TABLA,[.10,.24,.85]);K.cut(z,w/2,3.97,-4,w/2+.05,.5,4.05,V,GAL);K.cut(z,w/2,4.5,-4,w/2-.1,.03,3.9,S.BITUM,[1,1,1]);K.cut(z,w/2,3.44,-4,w/2+.07,.05,4.07,V,ALB);
    for(let i=0;i<5;i++){const u=1.9+i*3.6;K.cut(det,u,1.45,.02,1.25,1.4,.03,V,[.05,.13,.50]);for(const y of[.75,1.45,2.15])K.cut(det,u,y,.06,1.2,.015,.01,V,[.02,.06,.26]);K.cut(det,u,2.0,.06,.42,.2,.01,V,[.35,.42,.5])}K.cut(z,w*.55,3.2,.7,2.6,.05,.75,S.TABLA,[.12,.28,.95],{jos:1});
    // rezervorul de gaz, culcat pe picioare, cu gard jos
    for(const [y,d] of[[.75,.31],[.53,.53],[.31,.75]])cut(z,-4,1.45,24,1.9,y,d,V,[.88,.88,.86]);for(const s of[-1,1]){cut(z,-4+s*1.2,.45,24,.12,.45,.5,V,ALB);cut(z,-4+s*2,1.45,24,.18,.45,.45,V,[.84,.84,.82])}for(const d of[23,25])for(const y of[.5,1.05])cut(det,-4,y,d,2.5,.025,.025,V,ALB);
    const at=Math.atan2(-.26*2,-1.42);z.cutie(TOT[0],3.5,TOT[1],Math.atan2(.52,1.42),.8,3.3,.17,V,ALB);z.cutie(TOT[0],.45,TOT[1],Math.atan2(.52,1.42),.85,.45,.25,V,GAL)}};
// spălătoria: gard albastru pe soclu, cu panouri, și copertina lungă din spatele lui
const Q=[1552,1812],N=(x,z)=>[Q[1]-z,x-Q[0]],C=[1540,1796],A=[1555.3,1838.3],B=[1560,1787.6];
const fataQ=(a,b,u0,u1)=>{const K=latura(a,b);return[N(...K.p(u0,.14)),N(...K.p(u1,.14))]};
export const spalatorie={id:'spalatorie',o:Q,az:0,goleste:[[[1538.5,1795],[1554,1839.5],[1564,1836],[1563,1785]].map(p=>N(...p))],
  garduri:[{t:'nimic',p:[N(...A),N(...C),N(...B)]}],
  firme:[{pct:fataQ(B,C,14.1,18.7),w:4.6,h:2.1,y:.65,d:'panou_alb'},{pct:fataQ(B,C,8.1,13.3),w:5.2,h:2.1,y:.65,d:'spalatorie'},{pct:fataQ(B,C,3.7,7.3),w:3.6,h:2.1,y:.65,d:'panou_alb'},{pct:fataQ(C,A,12,17),w:5,h:2.1,y:.65,d:'spalatorie'}],
  anume({z,det}){for(const [a,b] of[[C,A],[B,C]]){const K=latura(a,b),{w}=K,al=[.02,.08,.30];K.cut(z,w/2,1.5,0,w/2+.06,1.5,.1,S.TENCUIALA,[.03,.13,.36]);K.cut(z,w/2,3.03,0,w/2+.1,.05,.14,V,[.70,.72,.74]);
      K.cut(z,w/2,3.95,-2.6,w/2-.1,.9,2.5,S.TABLA,al,{jos:1});K.cut(z,w/2,4.95,-2.4,w/2+.2,.09,3,S.TABLA,[.95,.96,.97],{jos:1});const n=Math.round(w/5);for(let i=0;i<=n;i++)K.cut(z,Math.max(.2,Math.min(w-.2,i*w/n)),3.95,-.05,.1,.95,.09,V,[.78,.79,.80])}}};
// vila neterminată de la trecere: cărămidă goală, planșee și coloane de beton, fronton
const contur=b=>{const P=[];let x=0,y=0;for(let k=0;k<b[5].length;k+=2){x+=b[5][k];y+=b[5][k+1];P.push([x/10,-y/10])}return P};
corp[9525]=(z,det,b)=>{const P=contur(b),H=7,BE=[.62,.60,.56],CA=[1.55,.95,.72],R=dreptunghi(P);let F=null,m=9e9;P.forEach((p,i)=>{const K=latura(p,P[(i+1)%P.length]),{w}=K,q=K.p(w/2,1),s=q[0]*.67-q[1]*.74;const n=Math.max(2,Math.round(w/3.4)),l=w/n;
    for(let e=0;e<2;e++){const y=.4+e*3.3,ya=y+.35,yb=y+2.65,g=l*.29;for(let j=0;j<n;j++){const u=(j+.5)*l;K.pan(z,j*l,u-g,0,y,y+3.3,S.CARAMIDA,CA,CA);K.pan(z,u+g,(j+1)*l,0,y,y+3.3,S.CARAMIDA,CA,CA);K.pan(z,u-g,u+g,0,y,ya,S.CARAMIDA,CA,CA);K.pan(z,u-g,u+g,0,yb,y+3.3,S.CARAMIDA,CA,CA);gol(z,det,K,u-g,u+g,ya,yb,0,CA,()=>.1,{pervaz:0});for(const t of[-1,0,1])K.cut(det,u+t*g*.96,(ya+yb)/2,-.12,.035,(yb-ya)/2,.03,V,[.06,.065,.075]);K.cut(det,u,yb-.55,-.12,g,.03,.03,V,[.06,.065,.075])}K.cut(z,w/2,y+3.2,.02,w/2+.02,.16,.05,S.BETON,BE)}
    K.pan(z,0,w,.02,0,.42,S.BETON,BE,BE);for(const u of[.12,w-.12])K.cut(z,u,3.7,.01,.14,3.3,.04,S.BETON,BE);if(s<m){m=s;F=K}});
  const {w}=F,a=w*.22,c=w*.94,k=(a+c)/2;F.cut(z,k,.2,1.1,(c-a)/2+.3,.2,1.2,S.BETON,BE);F.cut(z,k,3.6,1.0,(c-a)/2+.1,.14,1.1,S.BETON,BE,{jos:1});F.cut(z,k,7.0,1.0,(c-a)/2+.25,.2,1.15,S.BETON,BE,{jos:1});
  for(const t of[0,.31,.69,1]){const p=F.p(a+(c-a)*t,1.85);z.strung(p[0],p[1],[[.24,.4],[.21,6.85]],10,S.BETON,BE)}
  patruApe(z,R,H,2.6,S.TABLA,[.30,.32,.36],.7);
  // frontonul, în trepte subțiri de zidărie, cu tablă pe margini
  for(let i=0;i<9;i++){const h=(c-a)/2+.2-(i+.5)*((c-a)/18+.02);if(h>0)F.cut(z,k,7.2+i*.22+.11,1.0,h,.11,.9,S.CARAMIDA,CA);if(h>0)for(const s of[-1,1])F.cut(z,k+s*(h+.2),7.2+i*.22+.13,1.05,.34,.07,1.1,S.TABLA,[.30,.32,.36],{jos:1})}};
// vila albă de peste drum: corp văruit, ferestre în arc, brâu, balcoane și turn rotund, sub țiglă roșcată
corp[9524]=(z,det,b)=>{const P=contur(b),H=6.9,ALBV=[1.12,1.11,1.08],TI=[.50,.17,.10];P.forEach((p,i)=>{const K=latura(p,P[(i+1)%P.length]),{w}=K;if(w<3){K.pan(z,0,w,0,0,H,S.TENCUIALA,ALBV,ALBV);return}
    const n=Math.max(1,Math.round(w/3.5)),l=w/n;for(let e=0;e<2;e++){const y=e*3.45,ya=y+.75,yb=y+2.7,g=.72;for(let j=0;j<n;j++){const u=(j+.5)*l;K.pan(z,j*l,u-g,0,y,y+3.45,S.TENCUIALA,ALBV,ALBV);K.pan(z,u+g,(j+1)*l,0,y,y+3.45,S.TENCUIALA,ALBV,ALBV);K.pan(z,u-g,u+g,0,y,ya,S.TENCUIALA,ALBV,ALBV);K.pan(z,u-g,u+g,0,yb,y+3.45,S.TENCUIALA,ALBV,ALBV);gol(z,det,K,u-g,u+g,ya,yb,0,ALBV,()=>.12,{pervaz:0});
        // arcul: colțurile de sus ale golului, închise în trepte
        for(const s of[-1,1])for(let q=0;q<5;q++){const t=(q+.5)/5,h=g*(1-Math.sqrt(1-t*t));K.cut(z,u+s*g*t,yb-h/2,-.03,g/10+.004,h/2+.01,.05,S.TENCUIALA,ALBV)}
        for(const t of[-1,0,1])K.cut(det,u+t*g*.95,(ya+yb)/2,-.1,.035,(yb-ya)/2,.03,V,[.16,.07,.04]);K.cut(det,u,ya-.05,.06,g+.12,.05,.1,V,[.80,.78,.73])}
      K.cut(z,w/2,y+3.42,.04,w/2+.05,.09,.08,S.TENCUIALA,[.99,.98,.95])}
    K.pan(z,0,w,.03,0,.5,S.PIATRA,[.62,.56,.48],[.62,.56,.48]);if(w>8){K.cut(z,w/2,3.45,.7,w*.3,.09,.75,S.BETON,[.9,.88,.84],{jos:1});for(let u=-w*.3;u<=w*.3;u+=.16)K.cut(det,w/2+u,4.0,1.38,.03,.45,.03,V,[.92,.91,.88]);K.cut(det,w/2,4.47,1.38,w*.3,.05,.06,V,[.92,.91,.88])}});
z.plan([[...P].reverse()],H,S.BITUM,[1,1,1]);for(const [q,h] of[[[[1106.5,1086.1],[1094.4,1100],[1086.3,1093],[1098.4,1079.1]],2.2],[[[1094,1088.8],[1084,1080.1],[1077.6,1087.4],[1087.6,1096.1]],1.9]])patruApe(z,dreptunghi(q),H,h,S.TIGLA2,TI.map(v=>v*2),.75);const c=[1093,1085.4];z.strung(c[0],c[1],[[2.3,0],[2.3,8.7],[2.65,8.75],[2.65,8.95]],16,S.TENCUIALA,ALBV);z.strung(c[0],c[1],[[2.95,8.95],[.05,10.7]],16,S.TIGLA2,TI.map(v=>v*2));for(let i=0;i<9;i++){const a=i/9*6.283;for(const y of[2.0,5.4,7.9])det.cutie(c[0]+Math.sin(a)*2.27,y,c[1]+Math.cos(a)*2.27,a,.34,y>7?.4:.95,.06,V,[.05,.06,.08])}};
