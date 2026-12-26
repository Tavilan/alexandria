// Intersecția Dunării cu Libertății, la Telecom: blocul curbat cu magazine, colțul cu Libra Bank, turnul cu mozaic verde, blocul alb cu roșu și insulele.
// Fațadele sunt citite de pe planurile drepte (lucru/drept.py), iar insulele și marcajele din podeaua văzută de sus (lucru/podea.py).
import {S} from '../materiale.js';import '../desene_telecom.js';import {fata,parter,MOZAIC,MOZ_BRUN} from '../fata_bloc.js';
const O=[430,440],P=(x,z)=>[O[1]-z,x-O[0]],T=S.TENCUIALA,V=S.VOPSEA,sir=(n,f)=>[...Array(n)].map((_,i)=>f(i)),J={jos:1};
const h=(a,b=0)=>{const q=Math.sin(a*12.9898+b*78.233)*43758.5453;return q-Math.floor(q)};
const RO='#9a4a50',GRI='#bcb6a9',CLD='#c0b299',PIET='#ada08a',VF=[.62,.95,.66];
const t=(s,c,bg,k=.55,f)=>({s,c,bg,k,...(f?{f}:{})}),AL='#e6e8e8',NG='#26292d';
// cadrul unei laturi de clădire: u în lungul ei, d spre stradă
const pe=(a,b)=>[...P(...a),Math.atan2(b[0]-a[0],-(b[1]-a[1]))*180/Math.PI];

// ===== blocul curbat (1341): opt etaje, balcoane cu dungi vișinii jos și cu ochiuri tăiate oblic sus
const F1=[[489.6,393.7],[471.9,413.5]],F2=[[471.9,413.5],[465.7,443.9]],F3=[[465.7,443.9],[475.2,472.9]],F4=[[475.2,472.9],[505.2,500.6]];
const octo=(k,r)=>{const q=r();return{par:PIET,clint:PIET,oct:q<.45?15:q<.6?7:q<.75?11:q<.88?3:12,ochi:r()<.6?(r()<.5?-1:1):0,deschis:r()<.16}};
const dung=(k,r,c=GRI)=>({par:c,clint:c,dungi:RO,oct:r()<.4?[1,2,5,10][r()*4|0]:0,deschis:r()<.08,rulou:r()<.12?.4+r()*.5:0});
const simplu=(k,r)=>({par:'#b9b1a2',clint:'#b9b1a2',brau:'#a59c8c',oct:r()<.3?[1,2,3][r()*3|0]:0,deschis:r()<.06,rulou:r()<.1?.5:0});
const A={Y:5.55,PAS:2.7,FL:8,atic:'#a9a294'};
const cA=(sus,k0=5)=>k=>k>=k0?sus:k>k0-3?'#c3bbab':'#c6bfb1';
const f1341={
  1:fata({...A,c:()=>'#bdb7aa',fer:[[.4,1.4,{rosu:k=>k%2?RO:0}],[3.8,1.6,{rosu:k=>k%2?0:RO}],[14.7,1.6,{rosu:k=>k%2?RO:0}],[19,1.7,{rosu:k=>k%3===0?RO:0}]],trepte:[[16.6,20.4,4,6,VF]],
    balc:[[5.6,10.4,{tr:0,fel:(k,r)=>k>6?octo(k,r):dung(k,r,'#b7b1a4')}],[10.4,13.7,{fel:(k,r)=>dung(k,r,'#b7b1a4')}],[21.4,24.6,{tl:.5,fel:(k,r)=>k>4?octo(k,r):dung(k,r,'#b7b1a4')}],[24.6,26.8,{fara:[0,1],fel:(k,r)=>k>4?octo(k,r):dung(k,r,'#b7b1a4')}]]}),
  2:fata({...A,c:cA(CLD),fer:[[4.2,1.6,{rosu:k=>k===2?RO:0}],[7.9,1.5,{rosu:k=>k===6||k===3||k===1?RO:0}],[18.3,1.6,{rosu:k=>k===4||k===2?RO:0}],[21.3,1.7,{rosu:k=>k===3?RO:0}]],trepte:[[3.1,8.2,4,6,VF],[17.2,22.3,5,7,VF]],
    balc:[[-.2,2.2,{fara:[1,0],tr:.45,fel:(k,r)=>k>=4?octo(k,r):dung(k,r)}],[8.3,12.4,{tl:.5,fel:(k,r)=>k>=5?octo(k,r):dung(k,r)}],[12.4,16.7,{fel:(k,r)=>k>=6?octo(k,r):dung(k,r)}],[23.6,28.7,{tl:.4,fel:(k,r)=>k>=5?octo(k,r):dung(k,r)}],[28.7,31.3,{fara:[0,1],fel:(k,r)=>k>=5?octo(k,r):dung(k,r)}]]}),
  3:fata({...A,c:cA('#c3b69e',4),fer:[[2.5,1.6],[6.1,1.6],[18.1,1.5],[21.5,1.5]],trepte:[[1.3,7.4,4,6,VF],[17,22.7,4,6,VF]],placi:[[.8,7.8,1,VF],[16.6,23.1,7,VF],[.8,7.8,7,VF]],
    balc:[[-.25,.6,{fara:[1,0],fel:(k,r)=>k>=4?octo(k,r):simplu(k,r)}],[7.9,12.1,{fel:(k,r)=>k===1||k>=4?octo(k,r):simplu(k,r)}],[12.1,16.2,{fel:(k,r)=>k>=4?octo(k,r):simplu(k,r)}],[23.4,28,{tl:.35,fel:(k,r)=>k>=4?octo(k,r):simplu(k,r)}],[28,30.7,{fara:[0,1],fel:(k,r)=>k>=6?octo(k,r):dung(k,r,'#c9c2b6')}]]})};
// magazinele lipite de bloc, fiecare cu adâncimea și firma lui
const X=2.6,mag=(id,F,u0,u1,H,per,E={},o={})=>({id,cadru:pe(...F),R:[u0,u1,-.4,o.n??X],H,per,soclu:o.soclu,acop:o.acop||[{t:'terasa',atic:.12,am:'tab',ac:'#6d6f70'}],lat:{1:E,3:{fara:1},...(o.lat||{})}});
const Gm=(u0,u1,y0=.3,y1=2.9,o={})=>[u0,u1,y0,y1,{c:AL,canat:Math.max(1,Math.round((u1-u0)/1.2)),vit:1,sus:.55,...o}],Us=(u0,u1,o={})=>[u0,u1,.12,2.7,{c:AL,canat:2,geam:.85,...o},'u'];
const rosturi=(w,H,pas,c='#8d9194')=>[...sir(Math.floor(w/pas),i=>[(i+1)*pas,H/2,.004,.012,H/2-.02,.006,'vop',c]),...sir(Math.floor(H/.9),i=>[w/2,(i+1)*.9,.004,w/2-.02,.010,.006,'vop',c])];
const CAZ=['vop','#c3c7c9'],mg=[
  mag('covrigi',F1,-.6,3.2,4.4,['vop','#1c1a1b'],{}),
  mag('superbet',F1,3.2,13.2,4.5,CAZ,{cutii:rosturi(10,4.5,2)}),
  mag('magic',F1,13.2,21.8,4.5,CAZ,{goluri:[Us(1.0,2.9,{c:NG,geam:.9}),Gm(6.2,8.2,.9,2.9,{c:NG})],cutii:[...rosturi(8.6,4.5,2.15),[.72,1.7,.14,.2,1.7,.16,'pia','#2a2b2d'],[3.18,1.7,.14,.2,1.7,.16,'pia','#2a2b2d'],[1.95,3.2,.2,1.45,.2,.22,'pia','#2a2b2d'],...sir(4,i=>[3.4,.54-i*.135-.07,.6+i*.32,3.4,.07,.6+i*.32,'bet','#a9a7a2'])]}),
  mag('digi',F1,21.8,26.9,4.3,CAZ,{goluri:[Gm(.8,2.2,.35,2.85,{c:'#e4e6e7'}),Us(2.3,3.5,{c:'#5a6065',canat:1,geam:.9}),Gm(3.6,4.6,.35,2.85,{c:'#e4e6e7',canat:1})],cutii:[[2.6,3.55,.06,2.1,.55,.07,'vop','#17191d'],...sir(3,i=>[2.8,.42-i*.14-.07,.45+i*.3,1.6,.07,.45+i*.3,'bet','#aaa8a3'])]}),
  mag('colt_caz',F2,-.6,2.4,4.4,['vop','#a9adb0'],{cutii:rosturi(3,4.4,1.5)}),
  mag('garanti',F2,2.4,8.3,4.3,['vop','#7c8285'],{goluri:[Gm(.5,2.0,.4,2.85),Us(2.2,3.3,{canat:1}),Gm(4.6,5.6,.4,2.85,{canat:1})],cutii:[[3.0,3.5,.10,2.85,.5,.10,'vop','#12904a'],...sir(3,i=>[2.7,.42-i*.14-.07,.45+i*.3,1.2,.07,.45+i*.3,'bet','#a5a39e'])]}),
  mag('dacia',F2,8.3,17.7,4.2,['vop','#274a86'],{goluri:[Us(4.6,6.1,{c:'#1d3f86',geam:.9}),Gm(6.4,9.1,.4,2.7,{c:'#1d3f86',canat:3})],cutii:[[4.7,3.0,.05,4.6,.13,.05,'vop','#c69a2c']]}),
  mag('gelat',F2,17.7,20.1,5.3,['ten','#8a7658'],{goluri:[[.35,2.05,.12,2.8,{c:'#6b2f1f',canat:2,geam:.5},'u']],cutii:[[.15,1.5,.05,.12,1.5,.06,'vop','#6b2f1f'],[2.25,1.5,.05,.12,1.5,.06,'vop','#6b2f1f']]}),
  mag('pet',F2,20.1,22.8,4.8,['vop','#76cc32'],{goluri:[Us(1.5,2.55,{canat:1,geam:.9})]}),
  mag('vasta1',F2,22.8,31.4,4.5,['vop','#6e7377'],{goluri:[Gm(.35,2.0,.3,3,{c:NG}),Us(2.7,4.2,{c:'#c9cccd',geam:.92}),Gm(4.9,6.4,.3,3,{c:NG}),Gm(6.8,8.3,.3,3,{c:NG})],cutii:[[2.35,1.6,.12,.2,1.6,.14,'ten','#8a8f93'],[4.55,1.6,.12,.2,1.6,.14,'ten','#8a8f93'],[6.6,1.6,.12,.16,1.6,.14,'ten','#8a8f93']]}),
  mag('vasta2',F3,-.5,7.2,4.75,['vop','#575b60'],{goluri:[Gm(.3,3.2,.2,3.2,{c:'#d9dbdb',sus:.8}),Us(3.5,4.9,{c:'#c9cccd',geam:.92}),Gm(5.1,7.4,.2,3.2,{c:'#d9dbdb',sus:.8})]}),
  mag('ruris',F3,7.2,11.7,4.6,['vop','#e9e9e6'],{goluri:[Gm(1.5,2.5,.15,3.2,{canat:1,sus:.8}),Us(2.6,3.6,{canat:1,geam:.9}),Gm(3.7,4.35,.15,3.2,{canat:1,sus:.8})]}),
  mag('verde_t',F3,11.7,15.1,4.5,['tab','#3f9a45'],{goluri:[Gm(1.1,2.9,1.2,2.5,{sus:0,canat:4,c:'#dfe2df'})],cutii:sir(17,i=>[.1+i*.2,2.25,.004,.018,2.25,.012,'vop','#2c7a33'])}),
  mag('montaj',F3,15.1,21.9,4.1,['vop','#dcdad3'],{goluri:[Us(.4,1.2,{canat:1,geam:.8}),[1.3,2.5,.1,2.7,{ad:.8},'gol'],Us(2.6,3.4,{canat:1,geam:.9}),Gm(3.6,5,.35,2.8),Gm(5.2,6.5,.35,2.8,{canat:1})],cutii:[[3.4,3.0,.2,3.4,.06,.25,'bet','#c9c6bd'],[3,.09,.5,2.6,.09,.5,'pia','#b98a72']]}),
  mag('gang',F3,21.9,23.3,4,['ten','#6b665c'],{goluri:[[.12,1.28,.02,2.6,{ad:2.2},'gol']]},{n:X-.3}),
  mag('librarie',F3,23.3,31,4,['vop','#e6e6e1'],{goluri:[...sir(5,i=>Gm(.3+i*1.45,1.65+i*1.45,.45,3,{canat:1,sus:.6}))],cutii:[[3.85,3.08,.25,3.85,.05,.28,'vop','#d6d6d0'],...sir(9,i=>[.5+i*.85,3.14,.12,.18,.06,.14,'vop','#c2c1b9'])]}),
  mag('lib2',F4,-.8,4.7,4,['vop','#e6e6e1'],{goluri:[...sir(3,i=>Gm(1.1+i*1.2,2.2+i*1.2,.45,3,{canat:1,sus:.6}))],cutii:[[2.75,3.08,.25,2.75,.05,.28,'vop','#d6d6d0']]})];
const fm=(id,u,y,w,hh,d,arg,n=.12)=>({pe:[id,1,u,y,n],w,h:hh,d,arg});
const firmeA=[fm('covrigi',1.9,.35,3.4,3.7,'covrigi'),fm('superbet',5.6,3.35,3.4,.75,'text',t('SUPERBET','#d2202a',undefined,.6)),fm('magic',1.95,3.35,3.3,1.5,'magic',undefined,.45),fm('magic',6.9,3.5,2.8,.4,'text',t('SALA DE JOCURI','#2c4a86',undefined,.62)),
  fm('digi',2.6,3.05,4.0,1.0,'digi_punct',undefined,.15),fm('digi',1.5,.6,1.1,1.9,'digi_afis',undefined,.02),fm('digi',4.1,.6,.85,1.9,'digi_afis',{v:1},.02),fm('garanti',3.0,3.02,5.6,.96,'garanti',undefined,.22),fm('garanti',3.95,.75,1.0,1.8,'atm',undefined,.05),
  {cadru:pe(...F2),pct:[[8.8,X+1.17],[17.2,X+1.17]],y:3.36,w:8.4,h:1.93,inc:-.623,d:'dacia_piese'},fm('dacia',2.3,.45,4.3,2.35,'afise_dacia',undefined,.04),fm('dacia',4.7,2.88,8.6,.24,'text',t('COMERȚ PIESE AUTO   •   COMPLEX DACIA   •   SCULE  INDUSTRIALE','#1c2f55',undefined,.6),.12),fm('gelat',1.2,3.45,2.3,1.75,'gelateria',undefined,.06),
  fm('pet',1.35,3.35,2.7,1.35,'labute',undefined,.05),fm('pet',.75,.3,1.35,2.9,'vitrina_pet',undefined,.05),fm('vasta1',2.6,3.3,5.0,1.0,'vasta_icoane',undefined,.18),fm('vasta1',6.9,3.35,3.4,1.0,'aimoz',undefined,.18),
  fm('vasta2',3.85,3.45,6.6,1.2,'vasta_mare',undefined,.10),fm('vasta2',6.3,.3,1.0,2.6,'ferroli',undefined,.0),fm('ruris',2.25,3.35,4.4,1.1,'ruris',undefined,.05),fm('ruris',.75,.3,1.2,2.8,'ferroli',undefined,.04),fm('montaj',3.4,3.2,5.0,.8,'montaj',undefined,.10),fm('librarie',3.9,3.25,7.2,.65,'librarie',undefined,.06)];

// ===== colțul cu Libra Bank (7782): patru etaje, tencuială cărămizie și benzi de cărămidă nervurată
const CR='#ddcbb4',TC='#b1734f',CAR=[1.45,.98,.72],B={Y:6.1,PAS:2.85,FL:4,jos:5.1,streasina:'#4a3a31',sn:1.1,atic:CR};
const nerv=(z,det,K,u0,u1,k0,k1)=>{for(let y=B.Y+k0*B.PAS-.9;y<B.Y+k1*B.PAS-1;y+=.3)K.cut(det,(u0+u1)/2,y,.012,(u1-u0)/2,.05,.014,S.CARAMIDA,[1.15,.75,.52],J)};
const plinTC=k=>k===1||k===2?[[null,S.CARAMIDA,CAR]]:[[null,T,TC]],dungiTC=k=>[[-.3,T,CR],[1.5,...(k===1||k===2?[S.CARAMIDA,CAR]:[T,TC])],[null,T,CR]];
const rot=(k,r)=>({par:k%2?'#cbbda6':CR,clint:'#a89e8d',hp:.95,sem:.3+r()*.5});
const jos=(b,E)=>(z,det,K,r)=>{parter(b,{h:3.3,n:.02})(z,det,K,r);K.cut(z,K.w/2,3.78,.2,K.w/2+.2,.5,.22,V,E?.c||[.052,.058,.064],J);K.pan(z,0,K.w,.06,4.28,5.12,T,[.66,.58,.47],[.72,.63,.51])};
const GD='#565b5f',f7782={
  1:fata({...B,c:TC,benzi:plinTC,fer:[],balc:[[-.3,4.1,{fara:[0,0],tl:.3,tr:.6,n:.8,faracap:1,fel:(k,r)=>({...rot(k,r),par:k===3||k===1?'#a89f8f':CR})}]],parter:jos([['plin',0,3.4,{c:'#c9cbcb',pas:3.3}],['plin',3.4,9.5,{c:GD,dale:.75,pas:1.6}]]),plus:(z,det,K)=>nerv(z,det,K,4.1,K.w,1,3)}),
  2:fata({...B,c:TC,benzi:plinTC,fer:[[3.4,1.5]],balc:[[5.0,6.6,{fara:[0,1],tl:.5,n:.8,faracap:1,fel:rot}]],parter:jos([['plin',0,.7,{c:GD,dale:.75}],['geam',.7,4.6,{c:GD,t:'#8f959a',canat:3}],['plin',4.6,6.4,{c:GD,dale:.75}]]),plus:(z,det,K)=>{nerv(z,det,K,0,2.6,1,3);nerv(z,det,K,4.2,5,1,3)}}),
  3:fata({...B,c:CR,benzi:dungiTC,fer:[],balc:[[-.2,1.4,{fara:[1,0],tr:.5,n:.8,faracap:1,fel:rot}]],parter:jos([['usa',.3,1.9,{c:GD,t:'#8f959a',canat:2}],['geam',2,3.4,{c:'#a3242b',t:'#c0c4c6',canat:1}],['plin',3.4,5.6,{c:GD,dale:.75}]])}),
  4:fata({...B,c:CR,benzi:dungiTC,fer:[[1.6,.75],[4.0,1.5]],parter:jos([['geam',.3,4.6,{c:GD,t:'#8f959a',canat:3}],['plin',4.6,5.6,{c:GD}]],{c:[.55,.045,.055]})}),
  5:fata({...B,c:CR,fer:[],parter:jos([['plin',0,2.1,{c:'#a9adb0'}]])}),
  6:fata({...B,c:CR,fer:[[6.4,1.5],[9,1.5],[16.6,1.5],[19.4,1.5],[27.4,1.5]],balc:[[-.05,4.4,{n:.8,fel:(k,r)=>({par:k?CR:'#24211f',clint:'#b9ad99',sem:.1+r()*.6})}],[10.8,14.8,{n:.8,fel:rot}],[21.4,25.4,{n:.8,fel:rot}]],parter:(z,det,K,r)=>{parter([['plin',0,3,{c:'#b5b8b8'}],['geam',3,14,{c:'#2b57a5',t:'#2b57a5'}],['plin',14,16.5,{c:'#9b9789'}],['geam',16.5,K.w,{c:'#8a8579',t:'#5b4a3c'}]],{h:3.9})(z,det,K,r);K.cut(z,K.w/2,4.1,.3,K.w/2,.12,.4,S.BETON,[1,.96,.88],J);K.pan(z,0,K.w,0,3.9,5.12,T,[.66,.58,.47],[.72,.63,.51])}})};

// ===== turnul de lângă Labormed (7890): zece etaje, pilaștri de mozaic verde, balcoane roz spre Libertății
const C={Y:4.95,PAS:2.62,FL:10,jos:0,atic:'#b3a994'},BJ='#c6baa5',ROZ='#b86f68',cC=k=>h(k,3)<.5?BJ:'#cbc1ae';
const roz=(k,r)=>({par:'#c9bfae',clint:'#bdb39f',dungi:ROZ,dy:[.22,.33,.44],oct:0,deschis:r()<.06}),bej=(k,r)=>({par:'#c4b9a4',clint:'#b8ad98',deschis:r()<.09,sus:r()<.4});
const vitr=(p,o)=>parter(p,{h:3.7,...o}),ALB_='#dcdcd6';
const UM=q=>[1,3,5].map(i=>1.65*(parseInt(q.slice(i,i+2),16)/255)**2.2),SO=q=>UM(q).map(v=>v*.52),cGB=k=>h(k,5)<.45?'#a89e89':h(k,6)<.4?'#c3baa7':'#b0a692',us=(z,det,K,a,b,y,c)=>{K.cut(z,(a+b)/2,y/2+.05,.03,(b-a)/2-.02,y/2-.03,.03,V,c);for(const e of[.28,.72])K.cut(det,(a+b)/2,y*e,.065,(b-a)/2-.12,y*.17,.008,V,c.map(v=>v*.7))},cGR=k=>h(k,8)<.4?'#cfc4b2':'#c4b8a5',gaz=(z,det,K)=>{K.cut(det,K.w/2,4.02,.09,K.w/2,.03,.03,V,[.52,.42,.14]);K.cut(det,K.w/2,3.84,.05,K.w/2,.025,.03,V,[.05,.05,.05])};
const f7890={
  16:fata({...C,c:cC,fer:[[-.0+.7,1.1],[2.6,1.5],[4.2,1.0]],balc:[[5.8,11.3,{tr:.8,fel:bej}]],fas:[[11.6,12.85,MOZAIC,{n:.10}]],parter:vitr([['geam',0,5.4,{c:ALB_,canat:5}],['plin',5.4,6.3,{c:ALB_}],['geam',6.3,11.4,{c:ALB_,canat:4}],['plin',11.4,12.9,{c:'#8c7f5a'}]])}),
  0:fata({...C,c:'#7f8450',fas:[[0,2.5,MOZAIC,{n:.06}]],fer:[]}),
  1:fata({...C,c:cC,fer:[],balc:[[.12,6.0,{n:.45,tl:.35,tr:.35,pas:.95,fel:(k,r)=>({...bej(k,r),sus:1})}]],parter:vitr([['geam',.1,2,{c:ALB_,canat:2}],['usa',2,4,{c:ALB_,canat:2}],['geam',4,6,{c:ALB_,canat:2}]])}),
  2:fata({...C,c:'#7f8450',fas:[[0,2.8,MOZ_BRUN,{n:.06}]],fer:[]}),
  3:fata({...C,c:cC,fer:[[7.4,.9],[9.5,1.5],[12.4,1.7]],balc:[[1.9,5.6,{tl:.5,fel:bej}]],fas:[[.0,1.5,MOZAIC,{n:.10}],[6.7,8.4,MOZ_BRUN,{n:.02}]],parter:(z,det,K,r)=>{const AB='#1c3fa8';parter([['plin',0,1.4,{c:AB}],['geam',1.4,4.6,{c:AB,t:'#e4e6e8',canat:3}],['plin',4.6,6.2,{c:AB}],['usa',6.2,7.7,{c:AB,t:'#e4e6e8'}],['geam',7.9,12.2,{c:AB,t:'#e4e6e8',canat:4}],['plin',12.2,13.7,{c:AB}]],{h:3.7,n:.25})(z,det,K,r);K.cut(z,K.w/2,3.62,.3,K.w/2,.42,.32,V,[.82,.84,.86],J);K.cut(z,K.w/2,3.12,.3,K.w/2,.12,.34,V,[.02,.08,.42],J)}}),
  14:fata({...C,c:k=>h(k,1)<.3?'#cfc2b4':'#cac1b1',linii:()=>ROZ,fer:[[3.2,1.3],[6.2,1.3],[12.3,1.2],[15.4,1.9]],balc:[[-.1,2.1,{fel:roz}],[7.7,10.9,{tl:.3,tr:.3,n:.8,fel:roz}]],parter:(z,det,K,r)=>{K.pan(z,2.4,14.6,0,0,.5,S.BETON,[.62,.58,.5]);parter([['geam',14.7,16.4,{c:ALB_,canat:2}]],{h:3.7})(z,det,K,r);K.cut(z,6.1,1.35,.03,.62,1.25,.05,V,[.07,.07,.075]);K.cut(det,6.1,1.5,.09,.45,.9,.01,V,[.18,.22,.25]);K.cut(z,6.1,2.75,.6,.95,.05,.62,V,[.45,.2,.17],J);K.cut(z,3.4,1.9,.02,.5,.55,.04,V,[.8,.8,.78])}}),
  13:fata({...C,c:'#cac1b1',linii:()=>ROZ,fer:[]}),15:fata({...C,c:'#cac1b1',fer:[]}),
  // fețele dinspre curte: calcanul, intrândul cu ușile maro, corpul cu balconul în colțuri și scara roșie
  4:fata({...C,c:UM('#b3ab9b'),fer:[],fas:[[0,13.1,[T,[0.99,0.98,0.93]],{y0:0,y1:4,n:.015}]],plus:gaz}),
  5:fata({...C,c:k=>UM(cGR(k)),fer:[[1.35,2.1]],goluri:[[.5,2.1,.1,2.5,{t:'#e4e6e6'}]],plus:(z,det,K)=>{gaz(z,det,K);us(z,det,K,.5,1.3,2.5,[1.1,1.13,1.15]);us(z,det,K,1.3,2.1,2.5,[1.1,1.13,1.15])}}),
  6:fata({...C,c:k=>UM(cGR(k)),fer:[[1.5,1.2],[4.6,1.2]],goluri:[[1.0,1.95,.12,2.25,{t:'#5a231d'}],[4.1,5.1,.12,2.35,{t:'#3c281e'}]],plus:(z,det,K)=>{gaz(z,det,K);us(z,det,K,1.0,1.95,2.25,[.22,.05,.04]);us(z,det,K,4.1,5.1,2.35,[.09,.05,.035]);K.cut(z,4.6,2.75,.45,.85,.05,.5,S.TIGLA2,[.45,.22,.16],J);K.cut(det,3.1,2.35,.03,.4,.16,.02,V,[.10,.20,.52]);K.cut(det,5.6,1.7,.12,.2,.28,.1,V,[.5,.51,.5]);for(const u of[.45,2.6,3.5,5.7]){K.cut(det,u,.95,.12,.4,.07,.1,V,[.3,.12,.07]);K.cut(det,u,1.08,.12,.36,.09,.09,V,[.35,.05,.06])}}}),
  7:fata({...C,c:k=>UM(cGR(k)),fer:[],balc:[[.1,2.7,{n:.35,fel:(k,r)=>({par:UM(cGR(k)),clint:UM('#b3a994'),deschis:k===3,sem:.3+r()*.6})}]],goluri:[[.6,2.3,.12,2.5,{t:'#4a2a20'}]],plus:(z,det,K)=>{gaz(z,det,K);us(z,det,K,.6,1.45,2.5,[.12,.05,.035]);us(z,det,K,1.45,2.3,2.5,[.12,.05,.035])}}),
  8:fata({...C,c:k=>UM(cGB(k)),fer:[[2.4,.9]],fas:[[0,5.1,[T,[1.05,1.03,0.99]],{y0:0,y1:3.9,n:.015}]],plus:gaz}),
  9:fata({...C,c:k=>UM(cGB(k)),fer:[[2.1,1.3],[8.0,1.2]],balc:[[3.5,7.1,{n:1.05,tl:.8,tr:.8,pas:.7,fel:(k,r)=>({par:UM(cGB(k)),clint:UM('#aca28e'),sus:r()<.5,sem:.35+r()*.6})}]],fas:[[9.1,17.9,[T,[0.66,0.61,0.51]],{y0:4,y1:30.3,n:.3}],[9.6,17.9,[T,[0.99,0.99,0.98]],{y0:1.1,y1:4,n:.3}],[9.6,17.9,[T,[0.63,0.61,0.60]],{y0:0,y1:1.1,n:.32}],[0,7.2,[T,[1.05,1.03,0.99]],{y0:1.0,y1:3.9,n:.015}]],goluri:[[1.2,2.8,1.55,2.95,{t:'#6b3420'}],[4.5,6.7,1.55,2.95,{t:'#6b3420'}],[7.3,9.5,1.25,3.35,{t:'#7a3d22'}]],
    plus:(z,det,K)=>{gaz(z,det,K);for(let i=0;i<4;i++)K.cut(z,7.6+i*.54,1.75,.02,.25,.5,.03,V,[.30,.12,.06]);K.cut(z,8.4,3.55,.75,1.5,.05,.8,S.TABLA,[.45,.44,.42],J);K.cut(z,8.6,.58,.65,1.5,.58,.65,S.BETON,[.5,.48,.45]);
      for(let i=0;i<6;i++)K.cut(z,9.0,(.98-i*.19)/2+.02,1.45+i*.3,1.1,(.98-i*.19)/2+.02,.16,T,[.55,.36,.22]);K.cut(z,7.15,.6,.7,.03,.6,.65,V,[.34,.06,.05]);
      for(let i=0;i<8;i++)K.cut(det,7.85,1.5-Math.max(0,i-2)*.19,.3+i*.34,.015,.48,.015,V,[.42,.06,.05]);for(let i=0;i<9;i++)K.cut(det,7.85,1.98-Math.max(0,i-2.5)*.18,.15+i*.33,.022,.06,.17,V,[.42,.06,.05]);K.cut(det,9.7,1.9,.4,.05,1.75,.05,V,[.06,.05,.05]);K.cut(det,9.4,3.5,.36,.35,.05,.05,V,[.06,.05,.05])}}),
  10:fata({...C,c:k=>SO(cGB(k)),fer:[[4.9,1.0]],balc:[[.1,3.7,{n:1.1,tl:.8,tr:.5,pas:.8,fel:(k,r)=>({par:SO(cGB(k)),clint:SO('#aca28e'),sus:1,sem:.4+r()*.5})}]],goluri:[[.6,2.4,1.5,2.9,{}],[4.4,5.4,1.5,2.9,{}]],fas:[[0,6,[T,[0.53,0.53,0.51]],{y0:1.1,y1:4,n:.015}],[0,6,[T,[0.28,0.27,0.27]],{y0:0,y1:1.1,n:.03}]]}),
  11:fata({...C,c:k=>SO(cGB(k)),fer:[]}),
  12:fata({...C,c:k=>SO(cGB(k)),fer:[[3.0,1.4],[7.3,1.5]],goluri:[[1.6,3.4,1.5,2.95,{t:'#dfe1e1'}],[6.4,8.1,1.5,2.95,{t:'#6b3420'}]],fas:[[0,9,[T,[0.53,0.53,0.51]],{y0:1.1,y1:4,n:.015}],[0,11.5,[T,[0.28,0.27,0.27]],{y0:0,y1:1.1,n:.03}]],plus:(z,det,K)=>{for(const u of[4.4,5.5,8.7]){K.cut(z,u,2.35,.2,.42,.3,.17,V,[.72,.72,.7]);K.cut(det,u-.08,2.35,.38,.24,.24,.01,V,[.12,.12,.12])}K.pan(z,9.1,11.5,.02,1.2,3.6,V,[.16,.05,.04],[.42,.24,.18]);for(const u of[9.1,9.9,10.7,11.45])K.cut(det,u,2.4,.04,.04,1.2,.03,V,[.8,.8,.78])}})};

// ===== blocul alb cu roșu și bleumarin (7892) și cel portocaliu de lângă el (7891)
const D_={Y:5.35,PAS:2.68,FL:8,jos:0,streasina:'#3a3c40',sn:.9,atic:'#e3e3df',curat:1},ALBU='#e6e6e2',NAVY='#2a303c',BLEU='#8fa0b2',ROS='#a02833';
const doua=(sus,josc)=>k=>k<2?josc:sus,panglica=(k,r)=>({par:ALBU,clint:ALBU,hp:1.0,lint:.2,sem:.3+r()*.6,t:[.8,.8,.79],brau:ROS});
const f7892={
  1:fata({...D_,c:ALBU,fer:[[1.7,1.6]],balc:[[3.4,12.9,{n:.9,fara:[0,1],pas:.85,fel:panglica}]],parter:(z,det,K,r)=>{parter([['geam',0,3.6,{c:'#5b6066',t:'#aeb3b6',canat:3}],['usa',3.6,5.2,{c:'#b5262d',t:'#c9ccce'}],['geam',5.2,11.4,{c:'#6b7075',t:'#c9ccce',canat:5}],['plin',11.4,12.7,{c:NAVY}]],{h:3.8})(z,det,K,r)}}),
  2:fata({...D_,c:doua(NAVY,BLEU),fer:[],balc:[[-.1,1.3,{n:.9,fara:[1,0],tr:.5,fel:panglica}]],parter:vitr([['geam',0,1.9,{c:NAVY,canat:1}]])}),
  3:fata({...D_,c:doua(NAVY,BLEU),fer:[],parter:vitr([['geam',.1,3.7,{c:'#dadcdc',canat:3}]])}),
  4:fata({...D_,c:doua(ALBU,BLEU),fer:[[1.65,1.9]],parter:vitr([['geam',.1,3.2,{c:'#dadcdc',canat:2}]])}),
  5:fata({...D_,c:doua(NAVY,BLEU),fer:[[4.1,1.7]],plus:(z,det,K,H)=>{for(let k=2;k<8;k++){const y=D_.Y+k*D_.PAS;K.pan(z,3.0,5.1,.015,y-.95+(k>2?0:0),y-.02,T,[.76,.76,.73],[.78,.78,.75]);K.pan(z,3.0,3.24,.015,y-.02,y+1.73,T,[.78,.78,.75],[.78,.78,.75]);K.pan(z,4.96,5.1,.015,y-.02,y+1.73,T,[.78,.78,.75],[.78,.78,.75]);K.pan(z,3.0,5.1,.015,y+1.4,y+1.73,T,[.78,.78,.75],[.78,.78,.75])}},parter:vitr([['plin',0,3,{c:NAVY}],['usa',3,5,{c:'#d3d6d6',canat:2}]])}),
  6:fata({...D_,c:doua(ALBU,BLEU),fer:[],parter:vitr([['plin',0,1.2,{c:NAVY}]])}),
  7:fata({...D_,c:ALBU,fer:[],balc:[[.1,11.4,{n:.9,tl:.45,fara:[0,0],pas:.85,fel:panglica}]],plus:(z,det,K)=>{for(let k=0;k<8;k++){const y=D_.Y+k*D_.PAS-.95,e=2.9+k*.33;K.pan(z,.56,e,.912,y-.06,y+1.0,T,[.33,.022,.032],[.36,.025,.036]);const q=K.p(.1,0),w=K.p(.55,.9);K.cut(z,.32,y+.47,.46,.012,.53,.45,T,[.34,.022,.032])}},parter:(z,det,K,r)=>{parter([['geam',0,2.6,{c:NAVY,t:'#c9ccce',canat:2}],['plin',2.6,3.6,{c:NAVY}],['geam',3.6,8.6,{c:'#5a3f2c',t:'#6b4a33',canat:4,sem:.15}],['plin',8.6,11.4,{c:'#5a3f2c',pas:.3}]],{h:3.8})(z,det,K,r)}})};
const PO='#dc9466',PI='#efcba4',GB='#cfcabc';
const f7891={3:fata({...D_,c:GB,fer:[[4.6,2.7,{per:PI}],[8.7,2.1,{per:PO}],[12.7,1.8],[20.6,1.6],[23.2,1.4]],balc:[[-.1,1.8,{n:.9,fara:[1,0],fel:panglica}],[14.7,19.4,{n:.9,tl:.3,tr:.3,fel:(k,r)=>({par:'#c5c0b3',clint:'#bcb7aa',sem:.3+r()*.6})}]],
  plus:(z,det,K)=>{for(let k=0;k<8;k++){const y=D_.Y+k*D_.PAS-.95,g=[[4.6-1.35,4.6+1.35,y+.95,y+2.33],[8.7-1.05,8.7+1.05,y+.95,y+2.33]];const fs=(a,b,c0,c1,q)=>{const c=c0,m=v=>{const n=parseInt(v.slice(1),16);return[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255].map(e=>e**2.2)};const pan=(u0,u1,v0,v1,cc)=>v1>v0&&K.pan(z,u0,u1,.02,v0,v1,T,m(cc),m(cc));if(!q)return pan(a,b,y,y+D_.PAS,c);pan(a,b,y,q[2],c1);pan(a,q[0],q[2],q[3],c);pan(q[1],b,q[2],q[3],c);pan(a,b,q[3],y+D_.PAS,c)};
      const x=k%2;fs(1.9,3.0,PO);fs(3.0,6.2,PO,k>4?PI:x?PI:PO,g[0]);fs(6.2,7.0,PI);fs(7.0,10.2,x?PO:PI,PO,g[1]);fs(10.2,10.7,PI)}},
  parter:(z,det,K,r)=>{parter([['plin',0,1.6,{c:'#4b3a2e'}],['geam',1.6,5.6,{c:'#4aa62c',t:'#dfe3df',canat:3}],['usa',5.6,7.2,{c:'#4aa62c',t:'#dfe3df'}],['geam',7.2,12.8,{c:'#4aa62c',t:'#dfe3df',canat:4}],['plin',12.8,14.6,{c:'#5a2f28'}],['plin',14.6,24.2,{c:'#7d7467'}]],{h:3.6})(z,det,K,r);K.pan(z,0,K.w,0,3.6,4.4,T,[.6,.57,.5],[.62,.59,.52])}})};

// ===== solul
const Pl=L=>L.map(p=>P(...p)),I1=[[407.4,426.9],[411,426.5],[420.6,426],[421.4,426.9],[415.6,433.8],[414.4,434]],I2=[[392.9,433.4],[393.7,433],[400.5,439],[405.2,444],[405.2,445],[397.5,451.6],[395.6,451.6],[394.9,446],[394.2,440]],
  I3=[[426.6,443.6],[426.6,442.8],[435,433.5],[444.6,422.2],[445.6,422.4],[445.1,430],[444.9,437],[445.4,444.5],[447.4,453],[449.6,461.6],[449,463.4],[441,457.4],[433,449.6]],I4=[[417,454.2],[418,454],[427,461.8],[437,468.6],[437.2,469.6],[429,467.4],[420,466.2],[408,466.6],[406.8,465.8]];
const linie=(a,b,w=.13,c)=>[...P(...a),...P(...b),w,c],dub=L=>sir(L.length-1,i=>{const [a,b]=[L[i],L[i+1]],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=[-(b[1]-a[1])/l*.17,(b[0]-a[0])/l*.17];return[1,-1].map(e=>linie([a[0]+n[0]*e,a[1]+n[1]*e],[b[0]+n[0]*e,b[1]+n[1]*e]))}).flat(),intr=(a,b,pas=7.2,l=2.8)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),q=s=>[a[0]+(b[0]-a[0])*s/L,a[1]+(b[1]-a[1])*s/L];return sir(Math.floor(L/pas),i=>linie(q(i*pas+1),q(i*pas+1+l),.12))};
const PISTA_N=[[384.5,401],[391,406.6],[396.5,410.8],[402,413.2],[407.5,414.2],[413,413],[419,411],[426,408.4]];
const banda=(L,l)=>sir(L.length-1,i=>{const [a,b]=[L[i],L[i+1]],d=Math.hypot(b[0]-a[0],b[1]-a[1]),n=[-(b[1]-a[1])/d*l/2,(b[0]-a[0])/d*l/2],e=[(b[0]-a[0])/d*.12,(b[1]-a[1])/d*.12];return Pl([[a[0]+n[0]-e[0],a[1]+n[1]-e[1]],[b[0]+n[0]+e[0],b[1]+n[1]+e[1]],[b[0]-n[0]+e[0],b[1]-n[1]+e[1]],[a[0]-n[0]-e[0],a[1]-n[1]-e[1]]])});
const globi=[[431.6,440.8],[435.2,436.8],[438.6,432.9],[441.8,429.2],[443.2,425.8],[412.4,431.2],[415.6,430.6],[418.2,428.2],[398.6,439.6],[401.4,442.4],[397.4,447.6],[420.6,458.6],[424.6,462],[430,465.4]];
const tufe=[[429.4,444.8,1],[431.5,447.6,1.2],[438.6,445.2,.9],[440.8,450.4,1.1],[444.6,456.4,.9],[440.2,439.4,1],[442.8,433.4,.8],[436.8,451.2,.8],[409.8,428,.55],[411.6,429.2,.75],[413,428.4,.7],[416.4,427.6,.6],[414.4,432,.6],[395.6,436.6,.8],[396.4,443.6,.9],[401.8,445.4,.8],[413.6,460.2,.9],[416.6,457.6,.8],[418.8,462.6,1],[426.6,464.8,.9],[433.4,467.2,.7],[411.4,464.2,.8]];
const masina=(n,x,z,az,c)=>[n,...P(x,z),az-90,1,.12,c];
export const telecom={id:'telecom',o:O,az:0,faraFirme:['Vacanta Tur Comert'],garduri:[],ziduri:[],laturi:{1341:f1341,7782:f7782,7890:f7890,7892:f7892,7891:f7891},schimba:{7782:{1:172},7890:{1:307,2:10},7892:{1:268},7891:{1:268}},
  harta(D){// insulele vechi din hartă, puse la ochi, lasă locul celor măsurate
    const T=D.t['2,-3'],inau=r=>{let x=0,y=0,A=9e9,B=-9e9,C_=9e9,E=-9e9;for(let i=0;i<r.length;i+=2){x+=r[i];y+=r[i+1];A=Math.min(A,x);B=Math.max(B,x);C_=Math.min(C_,-y);E=Math.max(E,-y)}return A>4040&&B<4490&&C_>4240&&E<4700};if(T){T.road=T.road.map(p=>p.filter((r,j)=>!j||!inau(r)));for(const n of['bici','walk','park','verge','ground'])if(T[n])T[n]=T[n].filter(p=>!inau(p[0]))}
    const e=D.e[917];if(e?.[4]?.length===10){e[4][3]=-4700;e[4][5]=-4702;e[4][7]=-4728}const f=D.e[912];if(f?.[4]?.length===8){f[4][2]=3908;f[4][4]=3915}},
  goleste:[Pl([[381,403.5],[384,399.5],[392,404.5],[402.6,411],[412.4,414.4],[421.4,412.3],[427.4,408.6],[447.6,385.2],[452,381],[466,391],[472.4,413.6],[466.6,444],[476.4,472.6],[468,480],[443.6,494.4],[433,486.6],[424.6,483.8],[412,496],[397,512],[385,503],[384,481],[388,458.6],[384.6,455],[386,447.6],[377.4,440],[381.4,432]])],
  sol:[{m:'pavele',h:.136,p:Pl([[389.5,406.2],[402.6,411.4],[412.4,414],[421.4,412],[427.4,408.6],[437.6,397],[446,399.6],[437.5,410.2],[433.5,414.8],[428,416.4],[420,419.2],[411,419.3],[403,417],[396.8,413.7],[388.8,410.4]]),bord:'#b4b2aa',farabord:[0,1,2,3,4,5,14]},
    ...banda(PISTA_N,1.9).map((p,i)=>({m:'asfalt',h:.15+i*.0006,c:'#5f6166',p})),
    {m:'beton',h:.136,p:Pl([[393,479.6],[401,478],[402.4,474.4],[408,473.4],[416,473.4],[422,474.6],[429,476.4],[437,479.2],[444,483.8],[452,488],[444,494],[433,486],[424.5,483.2],[420.5,487],[412,494.6],[408,494.6],[404,484],[392,485]]),bord:'#b4b2aa',farabord:[0,1,8,9,10,11,12,13,14,15,16,17]},
    {m:'pavele',h:.136,p:Pl([[380.8,432],[383.8,428],[387.4,440],[387.9,447],[387.7,456],[385.8,458.2],[383.6,456.2],[383.4,450],[385.2,448],[375,439.2]])},
    {m:'beton',h:.137,c:'#a19d94',p:Pl([[455.9,430],[456.2,418],[457.4,408.4],[463,400.8],[488,392.4],[471.6,413.4],[465.4,444],[475,473],[482,479],[474,481],[466.8,477],[459.2,458],[456.4,444]])},
    {m:'pietris',h:.15,c:'#827d86',bord:'#b7b5ae',bs:.07,p:Pl(I1)},{m:'iarba',h:.15,bord:'#a9a69c',bs:.06,p:Pl(I2)},{m:'iarba',h:.15,bord:'#a9a69c',bs:.06,p:Pl(I3)},{m:'iarba',h:.15,bord:'#a9a69c',bs:.06,p:Pl(I4)}],
  linii:[...dub([[380,413.2],[388,420.3],[395.6,427.2],[404,435]]),linie([404.2,435.2],[399.2,441.4],.4),...intr([386,413],[404,428.4]),...intr([381.4,419.4],[399.5,436]),
    ...dub([[452.4,395.4],[441.2,412.6],[430.6,425.8],[424.2,433.2]]),linie([424,433.4],[417.2,427.6],.4),...intr([457.4,398.4],[431,430.6]),...intr([446.6,392.4],[424.4,420.6]),
    ...dub([[406.6,449.6],[400.4,457],[391,469.6],[384,478]]),linie([406.8,449.4],[414.6,455.2],.4),...intr([410,454.4],[388.6,480.4]),...intr([401.8,447.6],[384,468.6]),
    linie([424.6,448.4],[416.8,453.6],.4),...dub([[424.8,449.4],[431.7,459.2]]),...intr([447.8,426],[449.4,458]),...intr([408,470.6],[434,473])],
  pomi:[[7,...P(431.4,409.6),105],[7,...P(436.6,403.4),110],[7,...P(441.8,397.2),105],[7,...P(446.8,391.4),100],[0,...P(397.6,405.6),120],[12,...P(402.2,490),95],[12,...P(395.4,498.4),70],[4,...P(391.4,503.6),60],...globi.map(([x,z],i)=>[4,...P(x,z),33+i%3*3])],
  obiecte:[...[[403.2,415.2],[406.8,416.2],[410.6,416.6],[414.4,416.6],[418.4,416.2],[422.4,415],[426.2,413.4],[391.4,411],[395,412.6],[399,414.2]].map((p,i)=>['borna',...P(...p),i*40,1,.13]),...[[388.6,451],[388.3,455],[388,447.4]].map((p,i)=>['borna',...P(...p),i*50,1,.13]),
    ['lampa',...P(455,425),-90,1],['lampa',...P(456.6,449),-90,1],['lampa',...P(434,414.4),210,1],['lampa',...P(408,418.4),180,1],['lampa',...P(387.4,435),90,1],['lampa',...P(437,480.4),0,1],
    masina('sedan',404.6,479.4,205,'#6e6a5e'),masina('logan',409.2,479.4,202,'#e4e5e6'),masina('suv',413.8,479.2,200,'#24303f'),masina('hatch',418.4,479.4,196,'#d9dadb'),masina('logan',427.6,480.6,192,'#23406e'),masina('sedan',432.4,482,190,'#2b2d30'),
    masina('duba',384.9,438.4,166,'#e9eaea'),masina('hatch',458.6,424.6,4,'#a81f28'),masina('sedan',458.2,433,2,'#43474c'),masina('logan',458.2,441.4,356,'#eceded'),masina('suv',461,453.6,342,'#1e1f22'),
    ...[[386,467.8],[383.8,470.4],[381.6,473],[379.4,475.6]].map((p,i)=>['borna',...P(...p),i*30,1,.13]),...[0,1,2,3,4].map(i=>['gardviu',...P(401.6-i*2.05,488.2+i*2.3),-48,1,.02]),['banca',...P(400.4,486.6),40,1,.13],['cos',...P(430.6,414.6),0,1,.13],['pubela',...P(436.4,434.4),40,1.1,.15]],
  cladiri:[...mg,{id:'miss',cadru:pe([367.2,480.9],[377.8,468.4]),R:[-1.6,2.6,0,2.4],H:3.0,per:['ten','#d9b3a6'],acop:[{t:'terasa',atic:.25,ac:'#b86f68'}],lat:{1:{goluri:[[2.5,3.3,.1,2.2,{c:'#eceded',canat:1,geam:.6},'u']],cutii:[[1.2,1.3,.01,1.1,.8,.02,'vop','#e6e3dc']]}}}],
  firme:[...firmeA,{pct:[[1,1],[2,2]],y:0,w:.01,h:.01,d:'text',arg:t('','#fff')}].slice(0,-1).concat([
    ...((f,L)=>L.map(([a,b,u,n,y,w,hh,d,arg])=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]),e=[(b[0]-a[0])/l,(b[1]-a[1])/l],o=[-e[1],e[0]],q=s=>P(a[0]+e[0]*s+o[0]*n,a[1]+e[1]*s+o[1]*n);return{pct:[q(u-w/2),q(u+w/2)],y,w,h:hh,d,arg}}))(0,[
      [[405.8,406.3],[412.4,413.1],6.6,.45,3.38,4.6,.84,'libra'],[[405.8,406.3],[412.4,413.1],4.7,.04,.75,1.1,1.9,'atm',{c:'#5b6166'}],[[412.4,413.1],[416.5,408.2],2.6,.45,3.38,4.6,.84,'libra'],[[416.5,408.2],[421.2,411.3],3.8,.45,3.36,3.4,.88,'regina'],[[421.2,411.3],[424.9,407.1],2.8,.45,3.36,5.4,.88,'regina'],[[421.2,411.3],[424.9,407.1],2.4,.05,.8,3.0,1.9,'rezultate'],
      [[385.1,448],[374.7,439.1],4.2,.66,3.25,5.0,.75,'text',t('LABORMED','#e8c04a','#14328f',.6)],[[385.1,448],[374.7,439.1],10,.66,3.25,5.4,.75,'text',t('LABORATOR ANALIZE MEDICALE','#dfe8f6','#14328f',.42)],[[367.2,480.9],[377.8,468.4],.5,2.44,2.45,4,.5,'miss'],
      [[420.1,485.7],[412.5,494.2],6,.12,2.95,3.6,.85,'rxdent'],[[410.3,492.3],[394.5,510.6],7.2,.10,2.95,11,.75,'pharma'],[[442.1,493.8],[432.6,485.4],9.2,.10,2.98,3.6,.6,'unicredit'],[[442.1,493.8],[432.6,485.4],2,.10,2.98,3.0,.55,'unicredit'],[[427.7,482.9],[424.4,482.9],1.65,.10,2.98,2.9,.55,'unicredit'],
      [[406.4,484.6],[401.2,488.2],3.1,.12,4.6,6,3,'reciclare']]),{pct:[P(420.9,427.6),P(420.4,427)],y:2.1,w:.78,h:.78,d:'stop'}]),
  anume(z4){const {z,det,K,V3}=z4,G=[.30,.31,.32],c=(q,x,z_,y,az,hu,hy,hn,L,k,o)=>{const w=[x,z_];q.cutie(w[0],y,w[1],(90-az)*Math.PI/180,hu,hy,hn,L,k,o)};
    // stâlpii cu braț arcuit și trei lumini: [x, z, încotro întinde brațul, spre cine arată]
    for(const [x,q,az,sp] of[[414.2,433,222,312],[428.4,443.6,312,42],[417.2,455.6,42,132],[402.9,443.4,132,222]]){const a=az*Math.PI/180,ux=Math.sin(a),uz=-Math.cos(a);z.strung(x,q,[[.14,0],[.14,.45],[.085,.5],[.07,5.6],[0,5.62]],10,V,G);let p=[0,5.5];for(let i=1;i<=9;i++){const t_=i/9,n=[t_*5.6,5.5+1.25*Math.sin(t_*Math.PI*.62)],m=[(p[0]+n[0])/2,(p[1]+n[1])/2],l=Math.hypot(n[0]-p[0],n[1]-p[1]),w=.045,e=(d,y,s)=>V3([x+ux*d-uz*s,q+uz*d+ux*s],y);for(const s of[-w,w]){const Q=[e(p[0],p[1]-w,s),e(n[0],n[1]-w,s),e(n[0],n[1]+w,s),e(p[0],p[1]+w,s)];z.quad(...(s>0?Q:Q.reverse()),V,G)}z.quad(e(p[0],p[1]+w,-w),e(p[0],p[1]+w,w),e(n[0],n[1]+w,w),e(n[0],n[1]+w,-w),V,G);z.quad(e(p[0],p[1]-w,w),e(p[0],p[1]-w,-w),e(n[0],n[1]-w,-w),e(n[0],n[1]-w,w),V,G);p=n}
      const cap=(X,Z,y)=>{const s=sp*Math.PI/180,fx=Math.sin(s),fz=-Math.cos(s);c(z,X,Z,y,sp+90,.15,.48,.12,V,[.022,.024,.026]);[[1.7,.05,.03],[.10,.06,.01],[.01,.08,.03]].forEach((k,i)=>{c(det,X+fx*.13,Z+fz*.13,y+.30-i*.3,sp+90,.095,.095,.012,V,k);c(det,X+fx*.2,Z+fz*.2,y+.41-i*.3,sp+90,.11,.01,.08,V,[.02,.02,.02])})};cap(x+ux*5.6,q+uz*5.6,6.15);cap(x+Math.sin(sp*Math.PI/180)*.2,q-Math.cos(sp*Math.PI/180)*.2,3.05);c(det,x-ux*.16,q-uz*.16,2.05,sp,.1,.2,.1,V,[.03,.03,.03])}
    // tutorii pomilor tineri: doi pari de lemn
    for(const [x,q] of globi)for(const e of[-.28,.28]){c(det,x+e*.75,q+e*.66,.9,45,.035,.9,.035,V,[.42,.27,.13]);c(det,x+e*.4,q+e*.35,1.6,132,.16,.02,.02,V,[.42,.27,.13])}
    // stația albă cu brâuri albastre din insula mare, pe postament de beton
    {const x=437,q=445.6,a=20,AB=[.012,.05,.42],W=[.80,.81,.80];c(z,x,q,.24,a,.95,.24,.95,S.BETON,[1.15,1.08,.98]);c(z,x,q,.68,a,.68,.30,.68,S.BETON,[1.15,1.08,.98]);c(z,x,q,1.05,a,.44,.10,.44,V,AB,J);c(z,x,q,1.75,a,.33,.65,.33,V,W);c(z,x,q,1.62,a,.345,.12,.345,V,AB);c(z,x,q,2.75,a,.50,.55,.40,V,[.62,.63,.60]);c(det,x+.02,q+.42,2.8,a,.30,.35,.02,V,[.70,.71,.68]);c(z,x,q,3.62,a,.30,.36,.30,V,W);c(z,x-.1,q+.24,3.68,a,.24,.28,.12,V,AB);c(det,x-.13,q+.37,3.70,a,.17,.18,.02,V,[.03,.04,.05]);c(z,x,q,4.02,a,.44,.04,.42,V,AB,J);c(det,x,q,4.5,a,.012,.5,.012,V,[.1,.1,.1])}
    // pietrele albe și liliachii, împrăștiate peste pietriș
    {const inP=(x,y)=>{let k=0;for(let i=0;i<I1.length;i++){const [a,b]=I1[i],[e,f]=I1[(i+1)%I1.length];if((b>y)!==(f>y)&&x<(e-a)*(y-b)/(f-b)+a)k^=1}return k};for(let i=0;i<900;i++){const x=407.6+h(i,1)*13.6,q=426.2+h(i,2)*7.6;if(!inP(x,q))continue;const s=.04+h(i,3)*.05,g=.95+h(i,4)*.55;c(det,x,q,.16,h(i,5)*180,s,s*.6,s*.8,S.BETON,[g*1.35,g*1.27,g*1.42])}}
    // panoul mare de lângă farmacie
    c(z,403.8,486.4,2.3,55,.18,2.3,.14,V,[.03,.03,.032]);c(z,403.8,486.4,6.1,55,3.12,1.62,.10,V,[.03,.03,.032],J);
    // copertina înclinată și steagurile de la Complex Dacia, copertina roșie de la gelaterie
    {const [s,d,g]=pe(...F2),k=K.sub(s,d,g),p=(u,n,y)=>V3(k.la(u,n),y),pl=(A,B_,C_,E,kk)=>{z.quad(A,B_,C_,E,V,kk);z.quad(B_,A,E,C_,V,kk.map(v=>v*.4))};pl(p(8.3,X+1.15,3.35),p(17.7,X+1.15,3.35),p(17.7,X,4.95),p(8.3,X,4.95),[.03,.16,.52]);for(const u of[8.3,17.7]){z.tri(p(u,X,3.2),p(u,X+1.15,3.35),p(u,X,4.95),V,[.02,.12,.42],[0,0],[1,0],[0,1]);z.tri(p(u,X+1.15,3.35),p(u,X,3.2),p(u,X,4.95),V,[.02,.12,.42],[0,0],[1,0],[0,1])}
      pl(p(17.75,X+1.3,2.6),p(20.05,X+1.3,2.6),p(20.05,X,3.35),p(17.75,X,3.35),[.26,.025,.03]);pl(p(17.75,X+1.3,2.35),p(20.05,X+1.3,2.35),p(20.05,X+1.3,2.6),p(17.75,X+1.3,2.6),[.24,.022,.028]);
      for(const [u,kk] of[[10.6,[.55,.68,.82]],[15.6,[.42,.62,.30]]]){const o=k.la(u,X+3);c(det,o[0],o[1],2,0,.02,2,.02,V,[.6,.6,.6]);const Q=[[0,.8],[.55,1.6],[.62,3.1],[.3,3.9],[0,4]];for(let i=1;i+1<Q.length;i++){const A=Q[0],B_=Q[i],C_=Q[i+1],f=([a,y])=>p(u+a,X+3,y);z.tri(f(A),f(B_),f(C_),T,i%2?[.78,.79,.78]:kk,[0,0],[1,0],[0,1]);z.tri(f(A),f(C_),f(B_),T,i%2?[.78,.79,.78]:kk,[0,0],[1,0],[0,1])}}}
    // marfa scoasă în stradă: motocultoare roșii și portocalii, betoniere, biciclete, cutii
    {const m=(F,u0,u1,d0,rd,sm)=>{const k=K.sub(...pe(...F));let i=0;for(let q=0;q<rd;q++)for(let u=u0;u<u1;u+=1.05){i++;const e=h(i,sm),o=k.la(u+(e-.5)*.4,X+d0+q*1.35+(h(i,sm+1)-.5)*.3),a=k.az+90+(e-.5)*40,ar=(a)*Math.PI/180,fx=Math.sin(ar),fz=-Math.cos(ar),cu=e<.55?[.50,.035,.02]:e<.75?[.62,.17,.02]:e<.88?[.05,.20,.22]:[.14,.36,.05];
        if(h(i,sm+7)<.12){c(z,o[0],o[1],.62,a,.42,.36,.40,V,e<.5?[.62,.17,.02]:[.5,.03,.06],{});c(z,o[0],o[1],.98,a,.30,.10,.30,V,[.6,.16,.03]);c(det,o[0],o[1],.2,a,.35,.03,.35,V,[.05,.05,.05]);continue}
        c(z,o[0],o[1],.55,a,.34,.16,.19,V,cu);c(det,o[0]+fx*.15,o[1]+fz*.15,.78,a,.16,.09,.15,V,[.05,.05,.055]);for(const s of[-.24,.24]){c(z,o[0]-fz*s,o[1]+fx*s,.24,a,.24,.24,.07,V,[.03,.03,.032]);c(det,o[0]-fx*.55-fz*s,o[1]-fz*.55+fx*s,.88,a,.32,.022,.022,V,[.04,.04,.04]);c(det,o[0]-fx*.85-fz*s,o[1]-fz*.85+fx*s,.93,a,.07,.03,.03,V,cu)}}};
      m(F2,3.2,8.4,2.6,2,3);m(F2,9.2,17.4,1.9,3,5);m(F2,22.9,31,1.3,3,11);m(F3,.2,3.3,1.2,3,17);m(F3,5.3,11.2,1.2,3,23);
      const k=K.sub(...pe(...F3));for(let i=0;i<3;i++){const o=k.la(14.6+.0,X+.7);c(z,o[0],o[1],.22+i*.36,0,.27,.16,.27,V,[.01,.06,.36])}for(const u of[11.8,13.0]){const o=k.la(u+.4,X+.12);for(let i=0;i<14;i++){const t_=i/14*6.283,w=k.la(u+.4+Math.cos(t_)*.42,X+.12);c(det,w[0],w[1],.46+Math.sin(t_)*.42,k.az,.10,.06,.05,V,[.015,.015,.016])}}for(const [u,n] of[[4.4,1.6],[8.6,3.6],[4.9,2.8]]){const o=k.la(u,X+n);c(z,o[0],o[1],.35,k.az+15,.34,.35,.28,S.TENCUIALA,[.42,.29,.17])}}
    // culoarul verde al pistei
    for(const [x,q,a] of[[402.6,413.3,105],[417,411.8,70]])c(det,x,q,.148,a,1.1,.008,.9,V,[.03,.30,.20]);
  }};
telecom.obiecte.push(...tufe.map(([x,q,s],i)=>['tufis',...P(x,q),i*57,s*1.3,.13]));
