// Curtea de lângă Catedrală: Casa Funerară, capela cu clopotnița, casa albastră, magazinul din colț cu copertina roșie, iar spre strada din spate prăvăliile.
// Cadrul urmează străzile, ca la parc: s = spre strada Dunării, d = spre strada din spate.
import {S} from '../materiale.js';import {latura} from '../fatade.js';import {cupola,lancet,arc,streasina} from '../catedrala.js';import {gardGrec} from './catedrala.js';
const R=(id,a,b,e,f,H,o)=>({id,R:[a,b,e,f],H,...o}),ALB=[1.03,1.02,1.0],GRI='#3d4146',LEMN='#4a2f28';
// peretele de nord al unei clădiri se numără dinspre răsărit
const nord=(pe,w,h,u,y,arg,n=.06,d='firma')=>({d,pe:[pe,3,u,y,n],w,h,arg}),sud=(pe,w,h,u,y,arg,n=.06,d='firma')=>({d,pe:[pe,1,u,y,n],w,h,arg}),est=(pe,w,h,u,y,arg,n=.06)=>({d:'firma',pe:[pe,2,u,y,n],w,h,arg});
const COCA={bg:'#d5141d',L:[['Coca-Cola',.5,.52,.62,'#ffffff',.8,{f:'carte',it:1}]]},rand=(n,q,c)=>[...Array(n)].map((_,i)=>['r',.12,q+i*(1-q-.06)/n,.76-(i*7%3)*.09,.35/n*(1-q),c]);
export const capela={id:'capela',o:[119.6,189.7],az:132.2,inloc:[7667,7668],faraFirme:['Non Stop Sansa'],goleste:[[[.6,-3.5],[47.5,-3.5],[47.5,57],[.6,57]]],
  sol:[{m:'pavele',h:.12,p:[[8,1.5],[44,1.5],[44,14],[8,14]]},{m:'beton',h:.115,p:[[1,14],[30,14],[30,48],[1,48]]},{m:'pavele',h:.12,p:[[1,47.6],[43,47.6],[43,51.5],[1,51.5]]}],
  pomi:[[1,33.5,-1,84],[1,24.5,24,92],[4,31.5,20,120],[1,36,26,88],[4,40.5,21,105],[1,40,33,96],[4,34,33,100],[13,4.5,14,72],[17,6,20,90],[9,17,8.2,46]],
  cladiri:[
    // chioșcul Casei Funerare, din scândură vișinie, cu panourile negre în față
    R('fun',8.6,13.4,2,5.6,3.25,{per:['vop','#43201f'],lat:[{sipci:[0,3.6,0,3.25,.24,.02,'#4b2422']},{},{sipci:[0,3.6,0,3.25,.24,.02,'#4b2422']},{sipci:[0,4.8,2.3,3.25,.24,.02,'#4b2422']}],acop0:{t:'terasa',atic:.12,am:'vop',ac:'#2d1616'}}),
    // casa albastră cu fronton spre stradă
    R('albastra',16.2,28,6.2,15,3.15,{per:['ten','#a9adad'],lat:[{goluri:[[5,6.4,1.1,2.4]]},{},{goluri:[[2,3.4,1.1,2.4],[5.4,6.8,1.1,2.4]]},
      {per:['ten','#5fa3c4'],goluri:[[.7,2.9,.75,2.5,{c:'#f0f0ec',canat:2}],[4,5.9,.05,2.55,{c:'#f0f0ec',canat:3,geam:.8,supr:.5},'u'],[6.3,7,.75,2.5,{c:'#f0f0ec'}],[8.2,10.8,.75,2.5,{c:'#f0f0ec',canat:2}]],cutii:[[5.9,2.92,.06,5.9,.22,.05,'vop','#4a3430'],[5.9,.25,.06,5.9,.25,.06,'vop','#3f7fa3']]}],
      acop:[{t:'2',ax:'d',R:[16.6,25.4,6.2,15],h:2.5,ov:.55,mat:'tab',c:'#8c9294',timpan:'#b3b5b2',pazie:'#4a332c'},{t:'sopron',R:[25.4,28,6.2,15],y:3.15,h:.7,jos:2,ov:.45,mat:'tab',c:'#8c9294',pazie:'#4a332c'}]}),
    // magazinul din colț
    R('sansa',30.4,43.6,3.6,10.8,3.0,{per:['vop','#dcdedb'],lat:[{},{},{sipci:[0,7.2,.1,2.5,.26,.012,'#e2e4e1'],aer:[[2.7,1.9,.05]],cutii:[[1.2,2.0,.03,.45,.18,.02,'vop','#5a1f1c']]},
      {goluri:[[.3,2.3,.5,2.5,{c:'#f2f2ee',canat:2,sus:.5,vit:1}],[2.5,4.5,.5,2.5,{c:'#f2f2ee',canat:2,sus:.5,vit:1}],[4.9,6.3,.05,2.5,{c:'#f2f2ee',canat:2,geam:.85},'u'],[6.7,8.8,.5,2.5,{c:'#f2f2ee',canat:2,sus:.5,vit:1}],[9,11.1,.5,2.5,{c:'#f2f2ee',canat:2,sus:.5,vit:1}],[11.3,12.9,.5,2.5,{c:'#f2f2ee',canat:2,sus:.5,vit:1}]]}],acop0:{t:'terasa',atic:.5,am:'vop',ac:'#8f1b20'}}),
    // sala capelei, lipită de clopotniță
    R('sala',2.2,14.8,29,41,3.7,{per:['ten','#e6e1d4'],soclu:[.6,'#a7a49b'],lat:[{goluri:[[2,2.9,1.2,2.9,{arc:1}],[5.5,6.4,1.2,2.9,{arc:1}],[9,9.9,1.2,2.9,{arc:1}]]},{},{goluri:[[2,2.9,1.2,2.9,{arc:1}],[5.5,6.4,1.2,2.9,{arc:1}],[9,9.9,1.2,2.9,{arc:1}]]},{goluri:[[1.4,2.3,1.2,2.9,{arc:1}],[10.2,11.1,1.2,2.9,{arc:1}]]}],acop:[{t:'4',h:2.3,ov:.7,mat:'tab',c:'#a9adad',pazie:'#5a3a2c'}]}),
    // spre strada din spate: vitrina cenușie, casa de termopane, localul cu lemn
    R('gri',1.9,13.6,44.2,49,3.2,{per:['vop',GRI],lat:[{},{goluri:[.5,2.4,4.3,6.2,8.1,10].map((u,i)=>i===3?[u,u+1.3,.05,2.4,{c:'#2c2f33',geam:.9},'u']:[u,u+1.55,.6,2.4,{c:'#2c2f33',canat:2,vit:1}]),cutii:[0,1,2,3,4,5,6,7,8].map(i=>[.65+i*1.3,2.82,.03,.63,.32,.03,'vop',i%2?'#4b5056':'#454a50'])},{},{}],acop0:{t:'terasa',atic:.15,am:'vop',ac:'#33373b'}}),
    R('gemta',16.6,25.8,42.8,48.4,3.7,{per:['ten','#f1f0ea'],soclu:[.35,'#c9c6bd'],lat:[{},{goluri:[[.5,1.9,.75,2.35,{c:'#f4f4f0',vit:1}],[2.0,3.1,.75,2.35,{c:'#f4f4f0',vit:1}],[3.5,5.1,.4,2.35,{c:'#23262a',canat:2,geam:.85},'u'],[5.5,7.1,.75,2.35,{c:'#f4f4f0',vit:1}],[7.3,8.9,.75,2.35,{c:'#f4f4f0',vit:1}]],cutii:[[4.6,3.68,.12,4.75,.06,.2,'vop','#dcd9cf'],[4.3,.18,.45,1.05,.18,.45,'bet','#c08a72']]},{},{}]}),
    R('local',26.8,41.5,41.4,48.2,2.9,{per:['ten','#8d5a4a'],lat:[{},{per:['vop',LEMN],goluri:[[.5,3.2,.8,2.2,{c:'#7a3a26',canat:3}],[3.6,6.3,.8,2.2,{c:'#7a3a26',canat:3}],[6.8,7.9,.05,2.2,{c:'#7a3a26',geam:.5},'u'],[8.4,11.1,.8,2.2,{c:'#7a3a26',canat:3}],[11.5,14.2,.8,2.2,{c:'#7a3a26',canat:3}]],sipci:[0,14.7,.05,.75,.3,.02,'#5a3a2e']},{},{}],acop:[{t:'sopron',h:1.5,jos:1,ov:.7,mat:'vop',c:'#35231f',pazie:'#2a1a17'}]})],
  firme:[nord('fun',4.7,1.0,2.4,2.4,{bg:'#341a1b',L:[['CASA FUNERARĂ',.5,.36,.56,'#d6c08a',.95,{f:'carte'}],['NON STOP',.2,.82,.24,'#e8e4d8',.24],['ERVIN',.86,.82,.26,'#d6b04a',.16,{f:'carte',it:1}]]},.1),
    ...[.62,1.8,2.98,4.16].map((u,i)=>nord('fun',1.12,2.0,u,.28,{bg:'#141518',L:[[['SICRIE ȘI CRUCI','TRANSPORT MORTUAR','COROANE ȘI JERBE','ACTE ȘI AJUTOR DE DECES'][i],.5,.09,.055,'#e9e7df',.86]],P:rand(12,.18,'#a9aaa8')},.09)),
    {d:'firma',pe:['fun',0,2.5,.2,.07],w:1.5,h:2.7,arg:{bg:'#8f7429',P:rand(14,.06,'#2a2010')}},
    nord('sansa',13.1,.8,6.6,2.75,{bg:'#d5141d',L:[['S.C. SANSA COM S.R.L.',.40,.5,.46,'#ffffff',.34],['Coca-Cola',.12,.5,.66,'#ffffff',.17,{f:'carte',it:1}],['Coca-Cola',.88,.5,.66,'#ffffff',.17,{f:'carte',it:1}]]},1.32),
    est('sansa',3.1,.8,1.95,2.75,COCA),est('sansa',3.5,.8,5.3,2.75,{bg:'#a8842c',L:[['NON STOP',.5,.52,.74,'#d5141d',.92,{ctr:'#f6ead6'}]]}),
    {d:'firma',pct:[[43.4,5],[41,5]],w:2.4,h:1.3,y:3.5,dublu:1,arg:{bg:'#6d1318',L:[['bun venit!',.5,.5,.42,'#e6b9a0',.8,{f:'carte',it:1}]]}},
    sud('gemta',2.3,.5,1.6,2.98,{bg:'#f1f0ea',L:[['GEMTA',.5,.5,.86,'#2b5f8f',.96]]}),sud('gemta',2.2,.5,4.6,3.02,{bg:'#f1f0ea',P:[['o',.1,.5,.4,'#c2b27a']],L:[['REHAU',.6,.5,.76,'#3b3f44',.7]]}),
    ...[['XEROX',1.7,1.3],['TERMOPANE',4.5,2.1],['JALUZELE',7.2,1.8]].map(([t,u,w])=>sud('gemta',w,.3,u,2.55,{bg:'#f1f0ea',L:[[t,.5,.5,.86,'#d8343a',.96]]})),
    sud('local',14.2,.45,7.35,2.3,{bg:'#e9e2d2',P:[...Array(24)].map((_,i)=>['r',i/24,0,1/48,1,'#5d4a3c'])},.75)],
  obiecte:[['logan',11,-3.2,90,1,0,'#16171a']],
  garduri:[{p:[[8.6,2.6],[0,2.6],[0,8]],t:'fara'},{p:[[13.6,2.6],[30.3,2.6]],t:'fara'},{p:[[44.4,2.6],[44.4,50],[41.6,50]],t:'fara'}],
  anume({z,det,K}){const W=(s,d)=>K.la(s,d),T=S.TENCUIALA,TAB=[.98,1.04,1.10];
    gardGrec(z,W,[[[8.6,2.6],[0,2.6],[0,8]],[[29.6,2.6],[22.4,2.6]],[[20.6,2.6],[13.6,2.6]],[[44.4,50],[44.4,9]]]);
    // copertina roșie a magazinului și cea de pânză a localului
    {const cop=(a,b,d,y0,y1,C)=>{const [x,q]=W((a+b)/2,d);z.cutie(x,(y0+y1)/2,q,K.ang(0),(b-a)/2,(y1-y0)/2,.66,S.VOPSEA,C,{jos:1})};cop(30.3,43.65,2.95,2.75,3.5,[.56,.02,.03])}
    // clopotnița: turn pătrat, ferestre gemene cu arc, cupolă de tablă și cruce
    const c=[8.5,35],h=2.15,H=12.1,Q=[[-h,-h],[-h,h],[h,h],[h,-h]].map(([a,b])=>W(c[0]+a,c[1]+b));
    for(let i=0;i<4;i++){const k=latura(Q[i],Q[(i+1)%4]),{w}=k,u=w/2;k.pan(z,0,w,0,3.5,H,T,ALB);for(const y of[7.3,11.4])k.cut(z,u,y,.06,w/2+.08,.09,.12,T,ALB);
      for(const e of[-.52,.52]){lancet(z,det,k,u+e,.72,8.0,10.4,{c:[.07,.09,.11],t:[.45,.47,.47],g:.1});arc(z,k,u+e,10.05,.42,.58,0,.1,ALB,{N:12})}
      for(const e of[.14,w-.14])k.cut(z,e,9.4,.04,.16,2.0,.06,T,ALB)}
    streasina(z,det,Q,H,{d:.65,in:.4,up:.35,pas:.7});const o=W(...c);cupola(z,o[0],o[1],2.45,H+.5,2.7,TAB,{n:20,b:.04,k:1.25,cr:1.3,ang:0})}};
