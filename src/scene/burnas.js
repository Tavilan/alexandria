// Pavilionul Burnas din capătul pietonalei: galeria pe stâlpi cu balcoane albe rotunjite, turnul cu ceas (lama, cele două grinzi oblice și cilindrul de cărămidă
// cu nervuri de beton) și blocul P+8 cu balcoane roșii. Rama e cea de la pompieri: s de-a lungul pietonalei, d spre ea. Cotele sunt citite din fotografiile din 2012.
import {S} from '../materiale.js';import {latura} from '../fatade.js';import '../desene_carpati.js';
import {dr,lum,sir} from './curte.js';import {cul} from './colt_br.js';import {GRUPURI} from '../magazine.js';
const O=[-10.5,-221.5],AZ=132,V=S.VOPSEA,BET='#a39c8d',BET2='#837c70',ALB='#e9ebe6',VRD='#d3e2ce',ROS='#8f4145',AL='#e6e8e8',INT='#3a332d';
// stâlpii dinspre pietonală și cei de pe latura dinspre blocul cu Mobila
const ST=[-45.7,-39.6,-33.6,-27.7,-21.8,-15.75,-9.8,-3.8],SL=[54.4,48.4,42.4];
const G=GRUPURI.find(g=>g.a===26.4).m,geamT=(k)=>9.95+k*2.62;
// centrele deschiderilor și magazinele lor, în ordinea din poze
const MAG=[{r:'#8a2230',n:4,u:[2,3],f:'inchis',p:[.12,'#8a2230'],t:.75,ct:'#b08a5a'},...G.slice(1).map(([,,r,n,u,f,p,t,ct])=>({r,n,u,f,p,t,ct}))];
const BAI=ST.slice(0,-1).map((a,i)=>[a+.42,ST[i+1]-.42]);
// bovindou rotunjit: câte un parapet la fiecare etaj, geam între ele
export const rotund=({z,det,K,V3},P,niv,C,o={})=>{const p=(s,d,y)=>V3(K.la(s,d),y),R=lum(C,1.05);P.slice(1).forEach((b,i)=>{const a=P[i],w=Math.hypot(b[0]-a[0],b[1]-a[1]),E=latura(K.la(...a),K.la(...b)),E2=latura(K.la(...b),K.la(...a));
        for(const [y0,y1] of niv)for(const e of[E,E2])e.pan(z,0,w,e===E?0:-.1,y0,y1,S.TENCUIALA,R,R);
        for(let j=0;j+1<niv.length;j++){if(o.gol?.includes(j))continue;const y0=niv[j][1],y1=niv[j+1][0];for(const e of[E,E2]){e.pan(z,0,w,-.08,y0,y1,V,[.13,.16,.19],[.2,.24,.28])}const n=Math.max(1,Math.round(w/.72));for(let q=0;q<=n;q++)for(const e of[E,E2])e.cut(det,Math.min(w-.03,Math.max(.03,w*q/n)),(y0+y1)/2,-.04,.032,(y1-y0)/2,.03,V,[.88,.9,.9]);for(const e of[E,E2])e.cut(det,w/2,y1-.38,-.04,w/2,.025,.03,V,[.88,.9,.9])}});
      const M=P.reduce((q,e)=>[q[0]+e[0]/P.length,q[1]+e[1]/P.length],[0,0]);for(const [y0,y1] of niv)for(let i=0;i+1<P.length;i++)for(const y of[y0+.02,y1-.02]){const a=p(...P[i],y),b=p(...P[i+1],y),m=p(...M,y);z.tri(a,b,m,S.TENCUIALA,R,[0,0],[1,0],[0,1]);z.tri(b,a,m,S.TENCUIALA,R,[0,0],[1,0],[0,1])}};
export const arc=(a,b,ce,r,n)=>sir(n+1,i=>{const t=(a+(b-a)*i/n)/57.2958;return[ce[0]+Math.cos(t)*r,ce[1]+Math.sin(t)*r]});
export const burnas={id:'burnas',o:O,az:AZ,faraFise:1,inloc:[5492],faraFirme:[],goleste:[dr(-60,0,31,63.2)],
  sol:[{m:'beton',h:.14,p:dr(-60,0,54,63),c:'#b7b2a8'},{m:'asfalt_vechi',h:.13,p:dr(-39,-4,29.6,36),c:'#8d8881'}],linii:[],garduri:[],ziduri:[],pomi:[],
  obiecte:[['tufis',-55.4,61.6,0,.8,.14],['tufis',-54,62,40,.7,.14]],
  cladiri:[
    {id:'bP',R:[-45.9,-3.9,35,59.6],H:3.42,per:['ten',ALB],soclu:[.45,'#d8c3ae','ten'],acop:[{t:'terasa',atic:.02,am:'ten',ac:ALB}],lat:{0:{},1:{},2:{goluri:[[1.2,4.6,.5,3.0,{c:'#a83a3a',canat:3,vit:1}],[7,11,.5,3,{c:'#1f7f78',canat:4,vit:1}]]},3:{goluri:sir(6,i=>[2+i*6.6,3.6+i*6.6,.2,2.5,{c:'#5a4a40',canat:2,geam:.7},'u'])}}},
    // primele două deschideri, închise cu geam la etaj
    {id:'bE',R:[-45.7,-33.6,36,59.9],sus:1,y0:3.4,H:6.6,per:['ten','#cbbfa8'],acop:[{t:'terasa',atic:.02,am:'ten',ac:ALB}],lat:{0:{},1:{goluri:[[.35,5.75,4.95,6.55,{c:AL,canat:6}],[6.5,11.75,4.95,6.55,{c:AL,canat:6}]],aer:[[10.6,4.3],[11.5,4.3]]},2:{},3:{goluri:sir(3,i=>[1+i*4,3+i*4,4.4,5.8,{c:cul(i,1),canat:3}])}}},
    {id:'bI',R:[-33.6,-8.5,36,54.6],sus:1,y0:3.4,H:6.6,per:['ten',INT],acop:[{t:'terasa',atic:.02,am:'ten',ac:ALB}],lat:{0:{},1:{goluri:[[1,6.2,3.5,6,{c:'#2a2624',canat:5}],[7,12,3.5,6,{c:'#2a2624',canat:5}],[19.6,24,3.5,6,{c:'#2a2624',canat:4}]]},2:{},3:{per:['ten','#cbbfa8'],goluri:sir(5,i=>[1.4+i*5,3.4+i*5,4.4,5.8,{c:cul(i,2),canat:3}])}}},
    // pavilionul de cărămidă de la colț și trecerea cu poarta magaziei
    {id:'bC',R:[-54.6,-49.9,50,60],H:6.3,per:['car','#ffc8a4'],soclu:[.35,'#a39b8d','bet'],acop:[{t:'terasa'}],lat:{0:{},1:{},2:{},3:{}}},
    {id:'bT',R:[-49.9,-45.9,46,58],H:6.3,per:['ten',ALB],acop:[{t:'terasa'}],lat:{0:{fara:1},1:{per:['ten',ALB],goluri:[[1.0,2.95,.15,2.75,{c:'#2c2d31',canat:1,geam:.95},'u'],[3.1,3.9,.15,2.6,{c:'#2a5f9a',canat:1,geam:.8},'u'],[.2,3.8,4.45,6.1,{ad:1.4},'gol']],aer:[[3.6,3.3]]},2:{},3:{}}},
    // blocul: corpul alb, casa scării, bovindourile roșii
    {id:'bA',R:[-58.1,-39.2,33,55],H:26.6,per:['ten','#e9eaea'],acop:[{t:'terasa',atic:.12,am:'ten',ac:'#77706a'}],lat:{
      1:{goluri:[[11,12.3],[13.45,14.75],[16.7,18.05]].flatMap(([a,b])=>sir(6,k=>[a,b,geamT(k)+.7,geamT(k)+1.95,{c:cul(a,k),canat:2}])),aer:[[17.5,geamT(3)+.25],[14.4,geamT(2)+.25],[16.9,geamT(1)+.9],[14.4,geamT(4)+.2]]},
      0:{per:['ten','#e4e4e0'],fara:0},2:{goluri:sir(6,k=>[2.2,2.8,geamT(k)+.8,geamT(k)+1.35,{c:'#3a3b3d',canat:1}])},
      3:{goluri:[1.6,4.6,8,11.4,14.6].flatMap(u=>sir(7,k=>[u,u+1.4,geamT(k)-1.9,geamT(k)-.65,{c:cul(u,k),canat:2}]))}}},
    {id:'bB',R:[-39.2,-36.6,40,53.6],H:25,per:['ten','#e9eaea'],acop:[{t:'terasa',atic:.1,am:'ten',ac:'#77706a'}],lat:{0:{},1:{goluri:sir(6,k=>[.5,.95,geamT(k)+.9,geamT(k)+1.4,{c:'#3a3b3d',canat:1}])},2:{goluri:sir(6,k=>[3,4.4,geamT(k)+.7,geamT(k)+1.9,{c:cul(k,k),canat:2}])},3:{}}},
    {id:'bK',R:[-55.8,-48,42,53.6],sus:1,y0:26.5,H:28.4,per:['car','#ffb68c'],acop:[{t:'terasa',atic:.1,am:'ten',ac:'#5a4a42'}],lat:{0:{},1:{},2:{},3:{}}}],
  firme:[...BAI.map(([a,b],i)=>({pct:[[a,59.72],[b,59.72]],y:.3,w:b-a,h:3.0,d:'vitrina',arg:{...MAG[i],k:70+i}})),
    ...[[2,'FUJIFILM']].map(()=>({pct:[[-33.2,60.02],[-28.1,60.02]],y:2.78,w:5.1,h:.55,d:'firma',arg:{bg:'#1f8f7c',P:[['r',0,0,.46,.5,'#dfe5e2'],['r',0,.5,.46,.12,'#c8202a']],L:[['FUJIFILM',.24,.25,.36,'#1d6a50',.36],['IMAGE SERVICE',.24,.78,.2,'#dfe5e2',.24],['EVDAN',.72,.5,.55,'#123a34',.34]]}})),
    {pct:[[-27.3,60.02],[-24.7,60.02]],y:2.75,w:2.6,h:.68,d:'firma',arg:{bg:'#17131a',P:[['f',.12,.5,.4,'#a83a7a'],['f',.88,.5,.4,'#a83a7a']],L:[['CHÉRI',.5,.52,.6,'#d9408f',.6,{f:'carte',it:1}]]}},
    {pct:[[-24.6,60.02],[-22.2,60.02]],y:2.75,w:2.4,h:.6,d:'firma',arg:{bg:'#151216',P:[['f',.2,.4,.3,'#c995b0']],L:[['Rosé',.62,.5,.55,'#cdc3c8',.5,{f:'carte',it:1}],['modă pentru femei',.24,.84,.12,'#c995b0',.36]]}},
    ...[ST[3],ST[4],ST[5]].map(s=>({pct:[[s-.26,60.68],[s+.26,60.68]],y:.5,w:.52,h:2.6,d:'fluturi'})),
    {pct:[[-48.9,58.1],[-47.5,58.1]],y:3.3,w:1.4,h:.7,d:'firma',arg:{bg:'#2c2422',m:'#8a6a4a',L:[['MAGAZINUL',.5,.24,.24,'#c9a36a',.8],['DE CADOURI',.5,.66,.24,'#c9a36a',.84]]}},
    {pct:[[-52.6,60.06],[-50.4,60.06]],y:3.05,w:2.2,h:.85,d:'firma',arg:{bg:'#d3d8da',m:'#7a8fae',P:[['r',.04,.1,.12,.26,'#2b4a9a'],['r',.84,.1,.12,.26,'#c9a23a']],L:[['LUCRĂRI DE REABILITARE',.5,.55,.16,'#3a5a8a',.8],['TERMICĂ A BLOCULUI',.5,.78,.16,'#3a5a8a',.7]]}}],
  anume({z,det,K,V3}){
    const LB=lum(BET,1.08),LB2=lum(BET2,1),AB=lum(ALB,1.05),NG=lum('#26272a',1),p=(s,d,y)=>V3(K.la(s,d),y);
    const c=(q,s,y,d,hs,hy,hd,L,k,u=0,o)=>{const e=K.la(s,d);q.cutie(e[0],y,e[1],K.ang(u),hs,hy,hd,L,k,o)},st=(q,s,d,P,n,L,k)=>{const e=K.la(s,d);q.strung(e[0],e[1],P,n,L,k)};
    const Q=(a,b,e,f,L,k)=>{z.quad(a,b,e,f,L,k);z.quad(f,e,b,a,L,k)},J={jos:1};
    // treptele și podiumul
    for(let i=0;i<3;i++)c(z,-24.8,.38-i*.12,60.6+i*.36,21.3,.06,.75,S.BETON,lum('#c9c3b8',1.05));
    // stâlpii rotunzi
    for(const [s,d] of[...ST.map(s=>[s,60.35]),...SL.map(d=>[-3.7,d])]){st(z,s,d,[[.31,.1],[.31,6.75]],14,S.TENCUIALA,AB);st(det,s,d,[[.32,.1],[.32,.55]],14,S.BETON,LB2)}
    // placa acoperișului: fața înclinată, buza de sub ea și tavanul
    const slab=(a,b,d0,d1)=>{c(z,(a+b)/2,7.75,(d0+d1)/2,(b-a)/2,.85,(d1-d0)/2,S.TENCUIALA,LB,0,J);c(z,(a+b)/2,6.76,(d0+d1)/2-.15,(b-a)/2-.5,.16,(d1-d0)/2-.45,S.TENCUIALA,LB2,0,J);c(det,(a+b)/2,8.63,(d0+d1)/2,(b-a)/2+.03,.04,(d1-d0)/2+.03,V,lum('#4a4038',1))};
    slab(-47.4,-2.2,34.4,61.9);slab(-58.2,-46.6,49,61.4);
    for(let s=-45;s<-3;s+=7.1){c(det,s,7.75,62.15,.05,.05,.3,V,NG);c(det,s+2.6,6.93+.02,61.92,.01,.8,.01,V,LB2)}
    // lămpile de pe marginea acoperișului
    for(const s of[-46.8,-39.6,-32.2,-24.9,-9.2,-3.4]){st(z,s,61,[[.045,8.6],[.045,10.2]],6,V,NG);c(z,s,10.3,61.25,.17,.09,.34,V,NG);c(det,s,10.2,61.3,.13,.02,.26,V,[.9,.9,.85])}
    // balcoanele dintre stâlpi: parapet plin, bombat
    const balcon=(P0,P1,n,col,rot=1)=>{const N=12,A=[];for(let k=0;k<=N;k++){const t=k/N*2-1,b=rot*.85*Math.sqrt(Math.max(0,1-Math.abs(t)**3.2));A.push([P0[0]+(P1[0]-P0[0])*k/N+n[0]*b,P0[1]+(P1[1]-P0[1])*k/N+n[1]*b])}const L=lum(col,1.05);for(let k=0;k<N;k++){const a=A[k],b=A[k+1],i=e=>[e[0]-n[0]*.14,e[1]-n[1]*.14],B=(e)=>[P0[0]*(1-e)+P1[0]*e-n[0]*.4,P0[1]*(1-e)+P1[1]*e-n[1]*.4];Q(p(...a,3.55),p(...b,3.55),p(...b,4.95),p(...a,4.95),S.TENCUIALA,L);z.quad(p(...a,4.95),p(...b,4.95),p(...i(b),4.95),p(...i(a),4.95),V,NG);Q(p(...B(k/N),3.5),p(...B((k+1)/N),3.5),p(...b,3.55),p(...a,3.55),S.TENCUIALA,LB)}};
    BAI.forEach(([a,b],i)=>i===1?c(z,(a+b)/2,4.2,60.1,(b-a)/2,.68,.12,S.TENCUIALA,LB):balcon([a,60.05],[b,60.05],[0,1],i===3||i===4?VRD:i===2?BET:ALB,i?1:.75));
    [[60,54.8],[54,48.8],[48,42.8]].forEach(([a,b])=>balcon([-3.9,a],[-3.9,b],[1,0],ALB));
    c(z,-24.8,3.35,60.2,21.2,.13,.35,S.TENCUIALA,lum(ALB,1),0,J);c(z,-3.75,3.35,48,.3,.13,12,S.TENCUIALA,lum(ALB,1),0,J);
    for(const [s,y] of[[-26.6,5.3],[-22.8,5.25]]){c(z,s,y,60.35,.42,.3,.16,V,[.86,.87,.85]);st(det,s-.1,60.53,[[.2,y-.02],[0,y]],10,V,[.3,.3,.3])}
    // cilindrul de cărămidă, de la galerie până în turn
    const cx=-15.75,cd=54.8,CA=[1.75,1.05,.72];st(z,cx,cd,[[4.1,3.4],[4.1,6.7]],30,S.CARAMIDA,CA);st(z,cx,cd,[[3.05,8.5],[3.05,14.2]],28,S.CARAMIDA,CA);
    const rad=(r,a)=>[cx+Math.sin(a)*r,cd+Math.cos(a)*r];
    for(let i=0;i<20;i++){const a=(i+.5)/20*6.2832,e=rad(3.05,a),g=-a*57.2958;for(const y of[9.7,13.2]){c(z,e[0],y,e[1],.24,.62,.07,V,[.05,.05,.055],g);c(det,e[0],y+.66,e[1],.3,.05,.12,V,lum('#2f3a34',1),g);for(const k of[-1,1]){const f=[e[0]+Math.cos(a)*.27*k,e[1]-Math.sin(a)*.27*k];c(det,f[0],y,f[1],.035,.66,.11,V,lum('#2f3a34',1),g)}}}
    // coroana de beton cu nervuri
    st(z,cx,cd,[[3.0,14.0],[3.55,14.35],[3.55,16.6],[3.3,16.62],[0,16.62]],32,S.TENCUIALA,LB);st(z,cx,cd,[[3.3,16.6],[3.3,17]],32,S.TENCUIALA,LB);
    for(let i=0;i<18;i++){const a=(i+.5)/18*6.2832,e=rad(3.72,a),g=-a*57.2958;c(z,e[0],15.75,e[1],.15,2.0,.42,S.TENCUIALA,LB,g,J)}
    // lama din față, teșită spre spate
    {const h=.3,F=61.2,B=55.8,y0=8.4,yf=19,yb=16.9,a=cx-h,b=cx+h;for(const s of[a,b])Q(p(s,F,10.2),p(s,B,y0),p(s,B,yb),p(s,F,yf),S.TENCUIALA,LB);Q(p(a,F,10.2),p(b,F,10.2),p(b,F,yf),p(a,F,yf),S.TENCUIALA,LB);Q(p(a,F,yf),p(b,F,yf),p(b,B,yb),p(a,B,yb),S.TENCUIALA,LB2);Q(p(a,F,10.2),p(b,F,10.2),p(b,B+2.2,y0),p(a,B+2.2,y0),S.TENCUIALA,LB2)}
    // grinzile oblice cu ceasuri
    for(const k of[-1,1]){const P0=[cx+k*.25,60.9],P1=[cx+k*9.2,57.6],L=Math.hypot(P1[0]-P0[0],P1[1]-P0[1]),n=[(60.9-57.6)/L*k,Math.abs(P1[0]-P0[0])/L],g=.5,bk=e=>[e[0]-n[0]*g,e[1]-n[1]*g],T0=13.1,T1=8.55,D=1.95;
      Q(p(...P0,T0-D),p(...P1,T1-D),p(...P1,T1),p(...P0,T0),S.TENCUIALA,LB);Q(p(...bk(P0),T0-D),p(...bk(P1),T1-D),p(...bk(P1),T1),p(...bk(P0),T0),S.TENCUIALA,LB);Q(p(...P0,T0),p(...P1,T1),p(...bk(P1),T1),p(...bk(P0),T0),S.TENCUIALA,LB2);Q(p(...P0,T0-D),p(...P1,T1-D),p(...bk(P1),T1-D),p(...bk(P0),T0-D),S.TENCUIALA,LB2);
      const t=.17,C=[P0[0]+(P1[0]-P0[0])*t,P0[1]+(P1[1]-P0[1])*t],cy=T0+(T1-T0)*t-D/2,u=[(P1[0]-P0[0])/L,(P1[1]-P0[1])/L],o=(R,a,e)=>p(C[0]+u[0]*Math.cos(a)*R+n[0]*e,C[1]+u[1]*Math.cos(a)*R+n[1]*e,cy+Math.sin(a)*R);
      const disc=(R,e,k2,q=z)=>{for(let i=0;i<28;i++){const a=i/28*6.2832,b=(i+1)/28*6.2832;for(const [x,y] of[[a,b],[b,a]])q.tri(o(0,0,e),o(R,x,e),o(R,y,e),V,k2,[0,0],[1,0],[0,1])}};disc(.84,.16,lum('#3a3f3c',1));for(let i=0;i<28;i++){const a=i/28*6.2832,b=(i+1)/28*6.2832;Q(o(.84,a,0),o(.84,b,0),o(.84,b,.16),o(.84,a,.16),V,lum('#3a3f3c',1))}disc(.76,.18,lum('#d5dad6',1.05));}
    // scheletul de beton de pe acoperiș, dinspre blocul cu Mobila
    for(const d of[38,42,46,50])for(const s of[-9,-3.2])c(z,s,10.1,d,.24,1.55,.24,S.TENCUIALA,LB);for(const s of[-9,-3.2])c(z,s,11.9,44,.3,.32,6.4,S.TENCUIALA,LB,0,J);for(const d of[38,42,46,50])c(z,-6.1,11.85,d,3,.25,.2,S.TENCUIALA,LB,0,J);
    // bovindourile roșii: câte un parapet rotunjit la fiecare etaj, geam între ele
    const rot=(P,niv,o)=>rotund({z,det,K,V3},P,niv,ROS,o);
    const stg=[[-58.1,48.6],[-59.2,48.6],...arc(180,90,[-57,54.4],2.2,6),[-48.3,56.6],[-48.3,55]];
    rot(stg,sir(6,j=>[8.35+j*2.62,9.95+j*2.62]),{gol:[1]});
    for(let i=0;i<9;i++)c(det,-58+i*1.2,23.6,56.4,.03,.55,.03,V,NG);
    const dre=[[-36.7,49.5],[-36.7,54],...arc(180,0,[-35.5,54.2],1.25,8),[-34.25,49.5]];
    rot(dre,sir(7,j=>[8.9+j*2.62,10.4+j*2.62]).slice(1).concat([[25.4,26]]),{gol:[4,5]});
    rot([[-39,54.6],[-39,55.4],[-34.6,55.4],[-34.3,54.5]],[[8.6,10.2],[11.35,11.45]]);
    // antenele de pe casa liftului
    for(const [s,d] of[[-55.5,47],[-49.4,50],[-52.4,44]]){st(det,s,d,[[.06,28.3],[.05,32.4]],6,V,[.5,.5,.5]);for(let k=0;k<3;k++)c(det,s+.18*(k-1),31.2,d+.2,.06,.75,.05,V,[.82,.83,.83])}}};
