// Colțul străzii 1 Mai cu Dunării, după fotografii: Smart Medical Clinic cu intrarea retrasă, totemul negru, iar peste drum blocul galben cu cărămidă
// și anexa roz cu rampă. Aceeași ramă ca bulevard_est și ok_garaje (s spre sud-est, d spre sud-vest).
import {S} from '../materiale.js';import {DESENE,txt} from '../desene.js';import {dr,sir,h} from './curte.js';import {cul} from './colt_br.js';import {balc,USA} from './careu.js';import {et,pt,rost,petice,cutie,ac,tufe} from './ok_garaje.js';
const O=[587.4,398.7],T=S.TENCUIALA,V=S.VOPSEA,AZ=132*Math.PI/180,Y=k=>2.75+k*2.72,HD=16.1,AL='#e4e6e6',MR='#6b4a3a',BL='#2440a4',PN='#eceeef';
const lume=(s,d)=>[O[0]+s*Math.sin(AZ)+d*Math.cos(AZ),O[1]-s*Math.cos(AZ)+d*Math.sin(AZ)];
const inel=P=>{let a=0,b=0;return P.flatMap(([s,d])=>{const [x,z]=lume(s,d),X=Math.round(x*10),Z=Math.round(-z*10),q=[X-a,Z-b];a=X;b=Z;return q})};
const st=(id,l,a,b,d,e,k0,k1,cp)=>balc(id,l,a,b,d,e,k0,k1,j=>typeof cp==='function'?cp(j+k0):cp,{Y});
const r_=(x,a,b,w,hh,c)=>{x.fillStyle=c;x.fillRect(a,b,w,hh)};
const inima=(x,a,b,q,c)=>{x.strokeStyle=c;x.lineWidth=q*.1;for(const [p,r] of[[.35,2.0],[2.5,4.1],[4.5,6.0]]){x.beginPath();x.arc(a,b,q*.45,p,r);x.stroke()}x.lineWidth=q*.08;x.beginPath();x.moveTo(a,b+q*.24);x.bezierCurveTo(a-q*.42,b-q*.05,a-q*.2,b-q*.34,a,b-q*.1);x.bezierCurveTo(a+q*.2,b-q*.34,a+q*.42,b-q*.05,a,b+q*.24);x.stroke()};
Object.assign(DESENE,{
  // a: {logo, web, t0, t1}: locul siglei, al adresei și al numelui, ca fracțiuni din lățime
  smc(x,w,hh,a){r_(x,0,0,w,hh,PN);r_(x,0,hh*.86,w,hh*.08,BL);if(a.logo!==undefined){r_(x,a.logo*w-hh*.5,hh*.8,hh,hh*.2,PN);inima(x,a.logo*w,hh*.52,hh*.86,BL)}if(a.web!==undefined)txt(x,'www.smartmedic.ro',a.web*w,hh*.62,hh*.2,BL,{lat:hh*1.9});if(a.t1)txt(x,'SMART MEDICAL CLINIC',(a.t0+a.t1)/2*w,hh*.5,hh*.5,BL,{lat:(a.t1-a.t0)*w})},
  smc_l(x,w,hh,a){r_(x,0,0,w,hh,a?.bg||PN);inima(x,w/2,hh/2,hh*.9,a?.c||BL)},
  smc_totem(x,w,hh){r_(x,0,0,w,hh,'#2a3039');inima(x,w/2,hh*.26,hh*.3,'#e6e9ec');txt(x,'SMART MEDICAL',w/2,hh*.55,hh*.13,'#eef0f2',{lat:w*.8});txt(x,'CLINIC',w/2,hh*.7,hh*.08,'#b9c0c8',{lat:w*.3});r_(x,w*.36,hh*.8,w*.28,hh*.08,'#e6e9ec')},
  temco(x,w,hh){r_(x,0,0,w,hh,'#d4d6d6');txt(x,'temco',w/2,hh*.13,hh*.14,'#b8322e',{lat:w*.6});r_(x,w*.1,hh*.26,w*.8,hh*.03,'#9a9c9c');for(const y of[.5,.66]){x.fillStyle='#3a3c3e';x.beginPath();x.ellipse(w*.5,hh*y,w*.3,hh*.055,0,0,7);x.fill()}},
  placa_t(x,w,hh){r_(x,0,0,w,hh,'#e9e9e4');for(let i=0;i<9;i++)r_(x,w*.12,hh*(.12+i*.09),w*(i%3===2?.5:.76),hh*.03,'#9a9c9c')}
});
const F=104.2,B1=135.8,C0=[77.4,127.5],C1=[85.3,119.6];
export const clinica={id:'clinica',o:O,az:132,peDale:1,faraFise:1,inloc:[],faraFirme:['Smart Medical Central'],
  harta(D){D.b[1323][5]=inel([[40.2,109.9],[24.8,110.2],[25.1,126.5],[27.2,128.6],[75.95,127.53],[75.95,115],[40.8,115.4]])},
  goleste:[dr(100.9,121,76.8,139.2),dr(73.5,93.2,72.4,131)],
  sol:[{m:'asfalt_vechi',h:.14,p:dr(101.1,102.7,77.6,138.6),c:'#b3aca0',bord:'#b4aea2'},{m:'pamant',h:.145,p:dr(102.7,107,80,88.8),c:'#77734f'},{m:'beton',h:.15,p:dr(102.7,107,88.8,92.2),c:'#a39b90'},{m:'pamant',h:.145,p:dr(102.7,107,92.2,112),c:'#77734f'},{m:'asfalt_vechi',h:.145,p:dr(102.7,107,77.6,80),c:'#a8a196'},
    {m:'asfalt_vechi',h:.145,p:dr(102.7,107.2,112,114.2),c:'#a39b8e'},{m:'pavele',h:.15,p:[[102.7,114.2],[107.2,114.2],[107.2,119.3],[109.5,121],[102.7,121]],c:'#c9c6be'},{m:'pamant',h:.15,p:[[102.7,121],[104.3,121],[104.3,135.7],[120,135.7],[120,138.2],[102.7,138.2]],c:'#6e4f3a'},
    {m:'asfalt_vechi',h:.14,p:dr(90.6,93.2,72.6,131),c:'#aaa398',bord:'#b4aea2'},{m:'pamant',h:.15,p:dr(85.3,90.6,75,113.4),c:'#6f6b45'},{m:'pamant',h:.15,p:[[87.4,121.8],[90.6,121.8],[90.6,131],[74,131],[74,128],[82.2,127.1]],c:'#76794a'},{m:'beton',h:.155,p:dr(85.3,90.6,84.8,87.4),c:'#99938a'},{m:'beton',h:.155,p:[[85.3,113.4],[90.6,113.4],[90.6,121.8],[87.3,121.8],[87.3,114.2],[85.3,114.2]],c:'#c4a572'},{m:'asfalt_vechi',h:.13,p:dr(73.5,90.6,72.4,75),c:'#a59e92'}],
  linii:[],ziduri:[],
  garduri:[{p:[[102.9,80.2],[102.9,88.6]],h:.95,t:'mesh',c:'#8f9a94'},{p:[[102.9,92.4],[102.9,111.8]],h:.95,t:'mesh',c:'#8f9a94'},{p:[[90.5,75.2],[90.5,84.6]],h:.95,t:'mesh',c:'#8f9a94'},{p:[[90.5,87.6],[90.5,112.8]],h:.95,t:'mesh',c:'#8f9a94'},{p:[[90.4,122.4],[90.4,130.6]],h:.9,t:'mesh',c:'#8f9a94'}],
  pomi:[[0,104.6,84.6,84],[4,104.8,97.6,58],[4,105,101.8,54],[0,104.4,109,72],[1,88.6,82.4,78],[2,87.6,90.4,64],[0,88.2,78.2,64],[4,88.4,95.4,60],[12,88.3,103.6,66],[4,88,99.6,52],[5,88.4,108.2,62],[2,88.6,112.2,56],[12,84.6,130,74],[4,78,130.4,52]],
  obiecte:[...tufe(75.6,84.4,89.7,.62,.78,3,1),...tufe(87.8,102,89.7,.62,.78,5,1),...tufe(104,112,89.4,1.3,.5,8,1),...tufe(122.6,130.6,89.9,.7,.45,9,1),...tufe(81,88.4,103.6,1.4,.45,11,1),...tufe(93,111,103.6,1.3,.5,13,1),...tufe(78,88,130.4,1.7,.5,15),['banca',89,84.2,90,1,.15],
    ['suv',94.8,79.4,90,1,.02,'#c8232a'],['lux',94.8,85.6,90,1,.02,'#2a2c30'],['sedan',94.8,92,90,1,.02,'#c9c3b4'],['duba',94.8,112.6,90,1,.02,'#2b2f36'],['hatch',94.8,106.4,90,1,.02,'#eceeee'],['logan',94.8,124.6,90,1,.02,'#e9eaea'],['hatch',100,82.6,90,1,.02,'#c4232a'],['clio',100,104.4,90,1,.02,'#3c4654'],['sedan',100,110.6,90,1,.02,'#46566a'],['hatch',100,117,90,1,.02,'#30343c'],['sedan',100,130.4,90,1,.02,'#c9cccd']],
  cladiri:petice([
    // ---- clinica
    {id:'clA',R:[F,119.8,121,B1],H:3.75,per:['ten','#e6e8e9'],soclu:[.12,'#3a3c40'],acop:[{t:'terasa',atic:.75,am:'ten',ac:'#b9bcbe'}],lat:{
      0:{goluri:[[1.9,13.3,.65,3.5,{c:'#24262a',canat:5,vit:1}]],cutii:[[7.6,3.95,.1,7.5,.56,.1,'ten','#eceeef'],...sir(7,k=>[.95,.5+k*.47,.012,.93,.008,.006,'vop','#8d9194']),...sir(7,k=>[14.1,.5+k*.47,.012,.7,.008,.006,'vop','#8d9194']),[7.6,.42,.06,5.75,.05,.06,'ten','#d3d6d8']]},
      1:{goluri:[[2.7,13.4,.65,3.5,{c:'#24262a',canat:5,vit:1}]],cutii:[[7.8,3.95,.1,7.9,.56,.1,'ten','#eceeef'],...sir(7,k=>[1.35,.5+k*.47,.012,1.3,.008,.006,'vop','#8d9194']),...sir(7,k=>[14.6,.5+k*.47,.012,1,.008,.006,'vop','#8d9194'])]},2:{},3:{}}},
    {id:'clB',P:[[107.4,117.9],[106.9,119.4],[108.1,121.05],[119.6,121.05],[119.6,117.9]],H:3.75,per:['ten','#dfe1e2'],soclu:[.12,'#3a3c40'],acop:[{t:'terasa',atic:.7,am:'ten',ac:'#b9bcbe'}],lat:{0:{cutii:sir(7,k=>[.79,.5+k*.47,.012,.76,.008,.006,'vop','#8d9194'])},1:{goluri:[[.25,1.85,.25,3.3,USA('#24262a',2,.8),'u']]},2:{fara:1},3:{},4:{}}},
    // ---- blocul de peste drum: capătul dinspre 1 Mai și colțul teșit
    {id:'clV',P:[[75.9,76.3],[75.9,127.5],C0,C1,[85.3,76.3]],H:HD,per:['ten','#cfc8b8'],soclu:[.8,'#9a7a55'],acop:[ac()],lat:{0:{goluri:et([[3,4.4],[7,8.4],[14,15.4],[19,20.4],[27,28.4],[33,34.4]],Y,0).filter(q=>q[1]<39),cutii:rost(52,0,Y)},1:{},
      2:{goluri:[...et([[2.3,3.3,1]],Y,0),...et([[5.5,6.8,2]]),[5.5,6.8,4.3,5.3,{c:AL,canat:2}]].filter((q,i,L)=>i!==5),cutii:[...pt([[0,4.5,.8,HD-.2,'#e3cf8c'],[4.5,7.1,7.6,13,'#a39a8c'],[4.5,7.1,.8,7.6,'#dccb96'],[4.5,7.1,13,HD-.2,'#dccb96'],[7.1,11.2,.8,HD-.2,'#d8c791'],[4.55,5.45,8,9.3,'#b86a4c'],[4.55,5.45,10.7,12,'#b86a4c']]),[10.9,8.5,.08,.06,7.6,.06,'vop','#7a6a60']],aer:[[4.7,10.4],[1.9,13]]},
      3:{goluri:[...et([[4.9,6.3],[14.9,16.2],[22.4,23.6,1],[28.6,30],[36,37.2,1],[40.4,41.8]]),[14.9,16.2,1.6,2.8,{c:AL,canat:2}],[18.8,20.1,1.6,2.8,{c:'#7d8a90',canat:2}],[28.6,30,1.6,2.8,{c:AL,canat:2}],[40.4,41.8,1.6,2.8,{c:AL,canat:2}],[32.6,34.2,.25,2.5,USA('#4a342a',2,.3),'u'],[4.1,5.1,.25,2.4,USA('#3a3430',1,.2),'u']],
        cutii:[...pt([[0,14.2,.8,7.6,'#dfd2a4'],[0,14.2,7.6,HD-.2,'#a69c8e'],[14.2,24,.8,HD-.2,'#b0a592'],[24,43.3,.8,HD-.2,'#d3ccbd'],[1.7,4.7,7.7,10.2,'#b86a4c'],[6.4,8,7.7,10.2,'#b86a4c'],[1.7,4.7,13.2,15.7,'#b86a4c'],[6.4,8,13.2,15.7,'#b86a4c'],[16.5,18.4,1.5,2.9,'#b86a4c'],[16.5,18.4,7.1,8.4,'#b86a4c'],[20.4,22,1.5,2.9,'#b86a4c']]),...rost(43.3,0,Y),[33.4,2.75,.4,1.5,.05,.4,'ten','#b5ada0']],aer:[[17.4,6.4],[30.8,9],[38,6.3]]},
      4:{goluri:et([[3.4,3.9,1,.6],[6.6,7.1,1,.6]],Y),cutii:pt([[0,9.4,.8,4.6,'#a0927c'],[0,9.4,4.6,HD-.2,'#e0ddd6']])}}},
    // ---- anexa roz
    {id:'clT',P:[[85.2,114.2],[85.2,119.8],[80.3,124.7],[82.2,127],[87.3,121.7],[87.3,114.2]],H:3.95,per:['ten','#d8a891'],soclu:[.45,'#a8705c'],acop:[{t:'terasa',atic:.06,am:'tab',ac:'#6a5248'}],lat:{0:{fara:1},1:{fara:1},2:{},
      3:{goluri:[[.45,1.45,1.9,3.35,{c:AL,canat:1,vit:1}],[1.75,2.9,1.9,3.35,{c:AL,canat:1,vit:1}],[4,5.3,1.15,3.35,USA(AL,2,.8),'u'],...sir(3,i=>[.6+i*1.5,1.6+i*1.5,.5,.85,{c:'#3a3430',canat:1}])],cutii:sir(2,i=>[[.95,2.32][i],1.82,.06,[.62,.7][i],.06,.08,'ten',MR])},
      4:{goluri:[[1.7,3.2,1.75,3.35,{c:AL,canat:2,vit:1}],[3.6,5.1,1.75,3.35,{c:AL,canat:1,vit:1}],[5.9,6.8,.35,2.55,USA(AL,1,.6),'u']],cutii:[...[[1.7,3.2,1.75,3.35],[3.6,5.1,1.75,3.35],[5.9,6.8,.35,2.55]].flatMap(([a,b,c,d])=>[[(a+b)/2,d+.08,.04,(b-a)/2+.16,.08,.05,'ten',MR],[(a+b)/2,c-.08,.04,(b-a)/2+.16,.08,.05,'ten',MR],[a-.08,(c+d)/2,.04,.08,(d-c)/2,.05,'ten',MR],[b+.08,(c+d)/2,.04,.08,(d-c)/2,.05,'ten',MR]]),[.12,2,.09,.06,1.9,.06,'vop','#5a463c'],[5.5,2,.09,.05,1.9,.05,'vop','#5a463c']]},5:{}}}]).concat([
    st('clv2',2,85.3,117.4,114.4,.95,2,4,k=>k===4?'#c9c2b4':'#e9e9e6'),st('clv3',2,85.3,107,103.4,.95,1,4,k=>['','#c9c3b6','#7d8078','#e4e2da','#cfc6b2'][k]),st('clv4',2,85.3,100,96.8,.95,1,4,k=>k%2?'#ddd8ca':'#c0b6a2'),st('clv5',2,85.3,81.8,78.4,.95,1,4,k=>k===2?'#a8b4a0':'#dcd6c8')]),
  firme:[{pct:[[F-.22,121.1],[F-.22,B1]],y:3.42,w:14.7,h:1.06,d:'smc',arg:{web:.1,logo:.44,t0:.49,t1:.985}},{pct:[[F,B1+.22],[119.8,B1+.22]],y:3.42,w:15.6,h:1.06,d:'smc',arg:{web:.09,logo:.36,t0:.41,t1:.88}},{pct:[[106.66,119.5],[107.9,121.1]],y:3.42,w:2,h:1.06,d:'smc',arg:{logo:.5}},
    {pct:[[F-.03,134.5],[F-.03,135.75]],y:1.1,w:1.25,h:1.3,d:'smc_l'},{pct:[[F+.35,B1+.03],[F+2.35,B1+.03]],y:1,w:2,h:2,d:'smc_l'},
    {pct:[[105.3,138.75],[108.1,138.75]],y:4.7,w:2.8,h:3.4,d:'smc_totem'},{pct:[[108.1,138.45],[105.3,138.45]],y:4.7,w:2.8,h:3.4,d:'smc_totem'},
    {pct:[[87.36,117.95],[87.36,116.75]],y:1.85,w:1.2,h:1.4,d:'temco'},{pct:[[84.33,124.88],[84.98,124.21]],y:2.35,w:.95,h:1.25,d:'placa_t'}],
  anume({z,det,K,hex}){const c=cutie(z,K,hex),q=cutie(det,K,hex);
    // folia mată de pe vitrine, dungile, montanții și siglele albe
    const vit=(a,b,g)=>{g((a+b)/2,1.75,(b-a)/2,.8,.004,'#8b8d91',0);for(let i=0;i<4;i++)g((a+b)/2,1.0+i*.14,(b-a)/2,.022,.006,'#3a3c40',.008);for(let i=0;i<=5;i++)g(a+(b-a)*i/5,2.07,.04,1.42,.02,'#1f2125',.015)};
    vit(122.9,134.3,(u,y,w,hh,t,k,n)=>c(F-.02-n,y,u,t,hh,w,V,k));vit(106.9,117.6,(u,y,w,hh,t,k,n)=>c(u,y,B1+.02+n,w,hh,t,V,k));
    const sig=(f,y,r)=>{for(let i=0;i<20;i++){const a=i/20*6.283;if(i%7===6)continue;f(Math.cos(a)*r,y+Math.sin(a)*r,.035)}for(const [a,b] of[[0,-.12],[-.07,-.05],[.07,-.05],[-.11,.03],[.11,.03],[-.06,.08],[.06,.08],[0,.04]])f(a*r/.27,y+b*r/.27,.03)};
    for(const u of[125.4,131.6])sig((a,y,e)=>q(F-.035,y,u+a,.008,e,e,V,'#eef0f2'),2,.27);for(const u of[109.2,114])sig((a,y,e)=>q(u+a,y,B1+.035,e,e,.008,V,'#eef0f2'),2,.27);
    // treapta intrării, gardul de fier, stâlpișorii, totemul, aparatele de aer
    c(107,.2,120.65,1.15,.09,.6,S.BETON,'#6f7072',54);for(let i=0;i<26;i++)q(102.8+i*.16,.72,114.2,.02,.55,.02,V,'#5a5d60');for(const y of[.3,1.15])q(104.8,y,114.2,2,.02,.02,V,'#5a5d60');
    for(let i=0;i<8;i++)z.strung(...K.la(101.35,115+i*3),[[.06,.1],[.06,.85],[.075,.88],[.05,.98],[0,1]],6,V,hex('#4a4d52'));
    c(106.7,2.4,138.6,.14,2.4,.14,V,'#23272d');c(106.7,6.4,138.6,1.45,1.78,.11,V,'#23272d');
    // pergola cu flori de pe acoperișul intrării
    for(let i=0;i<7;i++)c(110.6+i*.5,6.1,119.4,.04,.05,1.4,V,'#7a4030');for(const s of[110.6,113.6])for(const d of[118.2,120.8])c(s,5.3,d,.05,.85,.05,V,'#7a4030');for(let i=0;i<46;i++)q(110+h(i,1)*4.4,4.7+h(i,2)*1.3*(i%2),118+h(i,3)*3,.14+h(i,4)*.12,.13,.13,S.FRUNZE,i%6?'#86a052':'#c85a78',h(i,5)*90);
    // anexa roz: rampa placată, balustrada de inox, steagul, streașina
    c(86.75,.55,123.55,1.9,.55,.65,T,'#c4a572',-46);c(88.6,.4,121.2,.75,.4,.9,T,'#c4a572');c(88.9,.3,119.2,.6,.3,1.6,T,'#c4a572');c(88.9,.2,116.2,.6,.2,1,T,'#c4a572');c(87.8,.17,115.35,.45,.17,.75,T,'#c9b08a');
    const bal=(A,B,ya,yb)=>{const l=Math.hypot(B[0]-A[0],B[1]-A[1]),n=Math.max(1,Math.round(l/1.05)),a=Math.atan2(B[1]-A[1],B[0]-A[0])*180/Math.PI;for(let i=0;i<=n;i++){const t=i/n;c(A[0]+(B[0]-A[0])*t,ya+(yb-ya)*t+.45,A[1]+(B[1]-A[1])*t,.025,.47,.025,V,'#cfd3d6')}for(let i=0;i<n;i++)for(const e of[.5,.92])c(A[0]+(B[0]-A[0])*(i+.5)/n,ya+(yb-ya)*(i+.5)/n+e,A[1]+(B[1]-A[1])*(i+.5)/n,l/n/2+.02,.028,.028,V,'#d9dde0',a)};
    bal([85.9,125.4],[89.4,121.9],1.1,1.1);bal([89.45,121.6],[89.45,115.4],1,.2);
    c(85,3.96,124.6,3.8,.07,.35,S.TABLA,'#5f4a42',-46);c(87.5,3.96,117.9,.3,.07,3.95,S.TABLA,'#5f4a42');
    // bovindourile de pe colțurile teșite: parapet, geamuri albe cu montanți, pe patru etaje
    const bov=(A,B,u0,u1,e,yy,par)=>{const l=Math.hypot(B[0]-A[0],B[1]-A[1]),a=[(B[0]-A[0])/l,(B[1]-A[1])/l],n=[a[1],-a[0]],R=Math.atan2(a[1],a[0])*180/Math.PI,g=(u,y,o,hu,hy,ho,M,k)=>c(A[0]+a[0]*u+n[0]*o,y,A[1]+a[1]*u+n[1]*o,hu,hy,ho,M,k,R),m=(u0+u1)/2,w=(u1-u0)/2;
      yy.forEach((y,i)=>{g(m,y-.55,e/2,w,.62,e/2,T,par(i));g(m,y+.68,e/2,w-.06,.66,e/2-.06,V,'#59646c');g(m,y+.02,e/2,w+.02,.05,e/2+.02,V,'#e6e8e8');g(m,y+1.36,e/2,w+.02,.07,e/2+.02,V,'#e6e8e8');const N=Math.round((u1-u0)/.8);for(let j=0;j<=N;j++)g(u0+.04+j*(u1-u0-.08)/N,y+.68,e-.03,.035,.66,.035,V,'#eceeee');for(const u of[u0+.03,u1-.03])g(u,y+.68,.05,.035,.66,.04,V,'#eceeee');g(m,y+.68,e-.045,w-.2,.6,.01,V,i%2?'#a3adb2':'#77838b')});
      g(m,yy.at(-1)+1.52,e/2,w+.12,.06,e/2+.12,S.TABLA,'#4a3e38')};
    const ZB=k=>1.75+k*2.72;bov([118.2,129.6],[107.2,119.3],4.2,10,1,[1,2,3,4].map(ZB),i=>['#8f8677','#9a9182','#8a8172','#978e7f'][i]);
    bov([85.3,119.6],[77.4,127.5],.4,4,.95,[1,2,3,4].map(Y),i=>i===1?'#eceeee':'#dcd6c2');bov([85.3,119.6],[77.4,127.5],10,11.1,.95,[1,2,3,4].map(Y),i=>i?'#c9b48c':'#e4e2da');
    c(87.55,4.3,116.4,.02,1,.02,V,'#b9b2a4');for(const [i,k] of[[0,'#2348a0'],[1,'#e0bf3a'],[2,'#c0303a']])c(87.62+i*.09,4.7,116.4,.05,.42,.03,V,k,10);
  }};
