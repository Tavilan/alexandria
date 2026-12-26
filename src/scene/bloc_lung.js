// Blocul P+4 de 130 m dintre strada din spatele pompierilor și parcarea cu platani: șase scări la fel, cu perechi de logii închise fiecare în felul ei.
// Modulul (20,8 m) și cotele sunt citite din fotografii; în harta de date trecea drept hală.
import {S} from '../materiale.js';
import {h,dr,lum,sir} from './curte.js';import {cul} from './colt_br.js';
const O=[108.5,-167.1],AZ=42,V=S.VOPSEA,P=20.8,C=sir(7,i=>.8+i*P),D0=-2.4,D1=9.1,Y=k=>1.45+k*2.7,L=130.5;
const T=[-.2,9.7,30.5,51.3,72.1,92.9,113.7,L],PER=['#cdc3ad','#d2c8b4','#c4bba8','#d8c9b2','#dcd6c8','#d6cfbf','#c9c2b4'];
const AL='#e4e6e6';
// mașinile din parcarea dinspre platani, cu botul la trotuar
const CUL=['#b8262e','#1c2a55','#17181b','#e8e9e9','#8f9498','#c7cacc','#2a3f6a','#5a5f63','#7a1f24','#dfe1e1'],TIPM=['logan','hatch','sedan','suv','break_','hatch','clio','duba'];
const MAS=sir(48,i=>1.6+i*2.7).filter((s,i)=>h(i,3)<.74&&!C.some(c=>Math.abs(s-c-10.4)<1.6)).map((s,i)=>[TIPM[h(i,9)*(i%9?7:8)|0],s,14.7+h(i,6)*.4,h(i,5)<.6?90:-90,1,.02,CUL[h(i,7)*10|0]]);
// golurile unei fețe între s=a și s=b; f: 1 spre parcare (u crește cu s), 3 spre strada mică
function fata(a,b,f){const goluri=[],cutii=[],aer=[],u=s=>f===1?s-a:b-s,pune=(s0,s1,y0,y1,o,t)=>{const p=u(s0),q=u(s1),m=Math.min(p,q),n=Math.max(p,q);goluri.push(t?[m,n,y0,y1,o,t]:[m,n,y0,y1,o]);return(m+n)/2};
  C.forEach((c,i)=>{const in_=(p,q)=>c+p>=a+.12&&c+q<=b-.12;for(let k=0;k<5;k++){const r=j=>h(i*7+k*3+f*11,j);
      for(const [j,p,q] of[[0,-2.45,-.25],[1,.1,2.4]]){if(!in_(p,q))continue;const desc=k&&r(j+20)<.12,m=desc?pune(c+p,c+q,Y(k)-.05,Y(k)+1.6,{ad:1.0},'gol'):pune(c+p,c+q,Y(k)-(r(j)<.3?.35:.05),Y(k)+1.5,{c:r(j+3)<.16?'#8a5a3a':r(j+3)<.3?'#7f9fc0':AL,canat:r(j+5)<.5?3:4,sus:r(j+6)<.6?.45:0,ad:.06});
        cutii.push([m,Y(k)-.62,.035,1.13,.5,.035,'ten',desc?'#e8e6de':['#bdb39c','#c9bfaa','#d3cab6'][r(j+8)*3|0]]);if(r(j+9)<.25)cutii.push([m,Y(k)+1.36,.05,1.05,.16,.06,'vop','#dcdedd'])}
      for(const [j,p,q] of[[2,-5.3,-3.2],[3,3.4,5.4]])if(in_(p,q)){const m=pune(c+p,c+q,Y(k),Y(k)+1.35,{c:cul(i+j,k),canat:r(j)<.5?3:2});if(r(j+4)<.34)cutii.push([m,Y(k)+1.12,.03,.98,.24,.05,'vop','#e2e4e4']);if(r(j+5)<.42)aer.push([m+(r(j+6)<.5?-1:1)*1.25,Y(k)-.35])}
      for(const [j,p,q] of[[4,-8.5,-7.6],[5,7.4,8.3]])if(in_(p,q))pune(c+p,c+q,Y(k),Y(k)+1.35,{c:cul(i+j,k+3),canat:1});
      for(const p of[-6.6,6.45])if(in_(p,p+.45))pune(c+p,c+p+.45,Y(k)+.75,Y(k)+1.25,{c:AL,canat:1})}
    // casa scării: spre parcare ușa cu copertină, deasupra ferestrele de la podeste
    if(in_(9.4,11.2)){for(let k=0;k<4;k++)pune(c+9.8,c+10.9,Y(k)+1.55,Y(k)+2.5,{c:'#6a6d6e',canat:2,vechi:1});if(f===1){const m=pune(c+9.6,c+11,.12,2.3,{c:['#4a3428','#3a3f44','#54382a'][i%3],canat:2,geam:.4},'u');cutii.push([m,2.55,.55,1.3,.07,.6,'bet','#a39c90'],[m,.06,.5,1.2,.06,.5,'bet','#9a948a'],[m-1.05,2.05,.03,.16,.12,.015,'vop','#2a4f9a'])}}});
  const w=b-a;for(let k=1;k<5;k++)cutii.push([w/2,Y(k)-1.13,.012,w/2,.03,.014,'ten','#b3aa96']);for(let s=a+2.6;s<b;s+=10.4)cutii.push([Math.min(w-.1,Math.max(.1,u(s+6.4))),7,.05,.045,7,.045,'tab','#8d8a84']);
  return{goluri,cutii,aer}}
export const bloc_lung={id:'bloc_lung',o:O,az:AZ,inloc:[5289],faraFirme:[],
  goleste:[dr(-1.5,132,-9.6,17)],
  sol:[{m:'asfalt_vechi',h:.12,p:dr(-1,131.5,9.1,11.0),c:'#8f897f'},{m:'pamant',h:.1,p:dr(-1,131.5,11,12.1)},{m:'iarba',h:.12,p:dr(-1,131.5,-7.2,-2.4)},{m:'asfalt_vechi',h:.13,p:dr(-1,131.5,-9.2,-7.2),c:'#8f897f'}],
  linii:[],ziduri:[],
  garduri:[{p:[[24,-7.1],[78,-7.1]],h:1.0,t:'mesh',c:'#8d9290'}],
  pomi:[...[[12,9.4,165],[12,24.6,150],[0,33,110],[12,51.2,160],[12,56.8,105],[4,38.6,60],[12,70.6,165],[4,77.4,95],[12,88.6,158],[12,99.4,150],[12,107,120],[1,119.6,72]].map(([t,s,m])=>[t,s,11.7,m]),
    ...[[7,2.4,105],[4,7.8,88],[4,13.6,70],[12,28.2,110],[7,36,92],[2,17.6,70],[7,53,78],[7,70.4,95],[0,83,80],[7,91.6,100],[7,107.4,105],[4,115,92],[7,125.4,112]].map(([t,s,m])=>[t,s,-5.9,m])],
  obiecte:[...sir(26,i=>['tufis',3+i*4.9+h(i,2)*1.5,-6.4+h(i,3)*1.6,i*47,.7+h(i,4)*.5,.1]),...sir(12,i=>['tufis',4+i*10.6,10.9,i*63,.55+h(i,5)*.3,.1]),...MAS,...[49.4,56.6,70.4,91.6,97.4].map(s=>['banca',s,10.6,0,1,.12])],
  cladiri:T.slice(0,-1).map((a,i)=>{const b=T[i+1],f1=fata(a,b,1),f3=fata(a,b,3);if(i===0){const k=['ten','#a8483a'],x=[0,...f1.goluri.filter(g=>g[2]<3&&g[2]>.5&&g[3]>2.6).sort((p,q)=>p[0]-q[0]).flatMap(g=>[g[0],g[1]]),9.8];f1.cutii.push([4.9,.72,.02,4.9,.66,.02,...k],[4.9,3.12,.02,4.9,.14,.02,...k]);for(let j=0;j+1<x.length;j+=2)if(x[j+1]-x[j]>.05)f1.cutii.push([(x[j]+x[j+1])/2,2.18,.02,(x[j+1]-x[j])/2,.8,.02,...k])};
    return{id:'l'+i,R:[a,b,D0,D1],H:14.6,per:['ten',PER[i]],soclu:[.55,i%2?'#a59c8c':'#b08a78','ten'],acop:[{t:'terasa',atic:.06,am:'ten',ac:'#8a7a68'}],lat:{0:i?{fara:1}:{goluri:sir(4,k=>[4.6,5.8,Y(k+1),Y(k+1)+1.3,{c:AL,canat:2}])},1:f1,2:i<T.length-2?{fara:1}:{goluri:sir(4,k=>[5,6.2,Y(k+1),Y(k+1)+1.3,{c:AL,canat:2}])},3:f3}}}),
  firme:[],
  anume({z,det,K,V3}){const c=(q,s,y,d,hs,hy,hd,L_,k,u=0,o)=>{const e=K.la(s,d);q.cutie(e[0],y,e[1],K.ang(u),hs,hy,hd,L_,k,o)};
    // streașina de țiglă de pe margine
    {const tg=lum('#5e3d34',1.1),p=(s,d,y)=>V3(K.la(s,d),y);for(const e of[-1,1]){const d=e<0?D0:D1,o=(s,k,y)=>p(s,d+e*k,y),q=e<0?[[L+.2,.35,14.5],[-.4,.35,14.5],[-.4,-1.1,15.15],[L+.2,-1.1,15.15]]:[[-.4,.35,14.5],[L+.2,.35,14.5],[L+.2,-1.1,15.15],[-.4,-1.1,15.15]],Q=q.map(v=>o(...v));z.quad(...Q,S.TIGLA_V,tg);z.quad(Q[1],Q[0],Q[3],Q[2],V,[.12,.08,.06]);c(z,L/2,14.42,d+e*.36,L/2+.3,.08,.04,V,[.12,.08,.06])}}
    // fâșia vopsită gri închis, la etajul întâi, spre strada mică
    for(const [y,q] of[[3.5,.5],[5.72,.2]])c(z,23.2,y,D0-.03,2.6,q,.03,S.TENCUIALA,lum('#454b58',1.1));
    // tencuieli puse de fiecare, pe petice, spre strada mică
    for(const [s,y,w,hh,k] of[[46.9,6.95,2.1,.62,'#b98a52'],[37.6,6.9,2.2,.62,'#9c6a52'],[37.4,4.2,2.2,.5,'#8f5a4a'],[60.2,9.6,2.6,.5,'#c9a077'],[80.8,3.42,9.2,.55,'#d3ae84'],[74.2,5.7,2.2,.5,'#a8885c'],[14.6,3.42,2.4,.55,'#c79f94'],[11.4,.9,5.2,.85,'#b9807a'],[103,.8,6,.55,'#dcdad2']])c(z,s,y,D0-.012,w,hh,.012,S.TENCUIALA,lum(k,1.05));
    // bolțile de viță de la două intrări
    for(const s of[53.1,94.7]){const F=lum('#5d5040',1.1);for(const e of[-2.6,2.6])for(const d of[9.6,12])c(det,s+e,1.25,d,.035,1.25,.035,V,F);for(let i=0;i<7;i++)c(det,s-2.7+i*.9,2.5,10.8,.02,.02,1.3,V,F);for(let i=0;i<70;i++)c(det,s-2.7+h(i,1)*5.4,2.45+h(i,2)*.35,9.5+h(i,3)*2.7,.2+h(i,4)*.2,.05+h(i,5)*.08,.18+h(i,6)*.2,V,[.10+h(i,7)*.08,.20+h(i,8)*.12,.05],h(i,9)*90)}
    // rufe pe sfoară
    for(const [s,n] of[[44.6,7],[65,8],[86.4,5]]){c(det,s,1.75,10.4,1.7,.006,.006,V,[.7,.7,.7]);for(const e of[-1.7,1.7])c(det,s+e,.95,10.4,.02,.85,.02,V,[.35,.35,.36]);for(let i=0;i<n;i++)c(det,s-1.4+i*.4,1.45-h(i,s)*.1,10.4,.16,.28,.012,V,lum(['#e8e8e6','#3a4a7a','#c9a27a','#23262b','#a84a4a'][(h(i,s+1)*5)|0],1.1))}}};
