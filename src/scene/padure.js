// Parcarea și restaurantul de piatră de la Pădure: s spre nord, d spre est. Clădirea are cadrul ei, rotit cu 7,6°: s' = −u de la colțul de nord-vest.
const Cl=[8.1,8.8,-7.6],lin=[],AX=(s,o=0)=>-8.75-.13*s+o,LEM='#c98a48',PZ='#7a2018';
for(let i=0;i<10;i++){const u=-.6-i*2.75;lin.push([8.1+u*.991+.02,8.8-u*.132-.55,8.1+u*.991-.62,8.8-u*.132-5.35,.12])}
for(let i=0;i<13;i++){const s=10-i*2.75;lin.push([s,AX(s),s-.7,AX(s,4.9),.11],[s,-19.9-.13*s,s-.5,-15.3-.13*s,.11]);if(i%2)lin.push([s-1.1,1.6-.13*s,s-2.6,1.8-.13*s,.12])}
for(let i=0;i<11;i++){const d=-14+i*2.6;lin.push([25.6,d,21,d+.4,.11])}
lin.push([10.2,AX(10.2),-24,AX(-24),.12]);
const bz=[];for(const [u,h] of[[8.9,3.45],[13.4,3.4],[18.1,3.4],[22.3,3.4]])bz.push([u,h/2,.18,.2,h/2,.3,'bolovani','#e6e2da'],[u,.55,.34,.27,.55,.34,'piatra','#ffffff']);
const arc=u=>[u,u+1.05,.95,3.02,{arc:1,arcL:0,c:'#6a4a34',ancadr:'#ad5644',canat:2,ad:.2}];
export const padure={id:'padure',hl:.125,o:[571.1,-965.3],az:1,inloc:[2027],faraFirme:['Hotel Restaurant Rustic'],schimba:{2103:{1:39},2029:{1:72,2:2}},
  goleste:[[[32,-24],[32,24],[10,24],[6,34],[-36,34],[-40,10],[-46,-6],[-30,-23],[10,-26],[20,-34]]],
  sol:[{m:'asfalt_vechi',h:.125,p:[[26,-22],[26,11],[17,12.5],[9,10],[-17,13],[-17,8.2],[-26,8.6],[-34,10.8],[-58,14.6],[-58,8],[-42,6],[-31,.5],[-28.5,-6],[-27,-15.6],[-5,-19.6],[8,-21.6],[12,-26]]},
    {m:'iarba',h:.14,bs:.1,bord:'rosu',p:[[-27,-15.7],[8,-21.7],[8,-22.3],[-27,-16.5]]},{m:'iarba',h:.16,bs:.08,bord:'rosu',p:[[-28.8,-6],[-31.4,.2],[-42,5.6],[-46,-4],[-36,-15],[-28,-15]]},{m:'asfalt_vechi',h:.152,p:[[26,-22],[12,-26],[14,-50],[27,-50]]}],
  linii:lin,
  cladiri:[
    // corpul scund dinspre parcare: lespezi mari, fereastră lată în ramă de lemn, ușă portocalie cu trepte
    {id:'anexa',cadru:Cl,R:[-8.8,0,0,13.4],H:3.45,per:['piatra','#ffffff'],soclu:[.55,'#ffffff','piatra'],socluN:.09,acop:[{t:'sopron',jos:3,R:[-8.8,0,0,5.2],h:1.05,ov:.45,mat:'sindrila',pazie:PZ},{t:'terasa',R:[-8.8,0,5,13.4]}],lat:{3:{goluri:[[.6,3.6,1.45,3.1,{c:LEM,canat:3,sus:.5,f:.08}],[6.25,7.4,.5,3.15,{c:'#d08a3a',geam:.52,supr:.32},'u']],cutii:[[6.82,.34,.42,.72,.17,.42,'piatra','#ffffff'],[6.82,.17,.85,.86,.17,.42,'piatra','#ffffff'],[8.05,2.95,.12,.09,.12,.09,'vop','#cfc6b0'],[5.7,3.0,.1,.12,.10,.10,'vop','#4a4038']]},2:{goluri:[]}}},
    // corpul mare: piatră colțuroasă, contraforturi, acoperiș abrupt de șindrilă
    {id:'mare',cadru:Cl,R:[-26.2,-8.8,0,13.4],H:3.65,per:['bolovani','#f2eee6'],soclu:[.62,'#ffffff','piatra'],socluN:.11,acop:[{t:'2',ax:'s',mat:'sindrila',h:4.4,ov:.5,pazie:PZ}],
      lat:{3:{goluri:[arc(5.6),arc(14.7)].map(g=>[...g]),cutii:[[8.6,3.42,.10,8.6,.03,.03,'vop','#d8a51e'],...bz.map(b=>[b[0]-8.8,...b.slice(1)])]}}},
    // turla triunghiulară de la capăt
    {id:'colt',cadru:Cl,R:[-12.4,-6.6,3.2,10.2],sus:1,y0:4,H:4.6,per:['vop','#6b4028'],acop:[{t:'4',ax:'d',mat:'sindrila',h:4.2,ov:.75,pazie:'#5a3420'}]},
    // corpul îmbrăcat în lemn, ieșit spre drum
    {id:'lemn',cadru:Cl,R:[-32.4,-26,-6.2,9],H:4.6,per:['bolovani','#f2eee6'],soclu:[.6,'#ffffff','piatra'],socluN:.08,acop:[{t:'4',ax:'d',mat:'sindrila',c:'#b89a8c',h:2.4,ov:.75,pazie:'#4a2a1c'}],lat:{3:{cutii:[[3.2,3.85,.08,3.2,.78,.05,'vop','#8a4f28']],sipci:[0,6.4,3.1,4.6,.2,.05,'#9a5a2e',.1],goluri:[[1.4,4.6,1,2.8,{c:LEM,canat:3}]]},2:{cutii:[[7.6,3.85,.08,7.6,.78,.05,'vop','#8a4f28']],sipci:[0,15.2,3.1,4.6,.2,.05,'#9a5a2e',.1],goluri:[[9.6,13.8,1,2.8,{c:LEM,canat:4}]]}}},
    {id:'spate',cadru:Cl,R:[-42,-26.2,2,21],H:4.4,per:['bolovani','#f2eee6'],soclu:[.6,'#ffffff','piatra'],acop:[{t:'4',mat:'sindrila',c:'#c8aca0',h:3.6,ov:.6,pazie:PZ}],lat:{3:{goluri:[[2,3.4,1,2.7,{c:LEM}],[6,7.4,1,2.7,{c:LEM}],[10,11.4,1,2.7,{c:LEM}]]}}},
    // sala albă cu fronton și aripa cu țiglă roșie
    {id:'sala',cadru:[-2,-21.6,-7.6],R:[-22,-1,-26,-1.7],H:4.7,per:['ten','#e9e8e4'],soclu:[.5,'#b9b5ac'],acop:[{t:'2',ax:'d',mat:'tab',c:'#a9acae',h:3.3,ov:.35}],lat:{1:{cutii:[[6.6,3.9,.02,2.7,1.5,.03,'ten','#f3f2ee'],[13,3.9,.02,2.7,1.5,.03,'ten','#f3f2ee'],[7.4,2.35,.05,1.4,.12,.05,'vop','#57504a']]}}},
    {id:'aripa',cadru:[-2,-21.6,-7.6],R:[-1.2,9.4,-8,-1],H:2.9,per:['ten','#e6e3da'],soclu:[.4,'#b9b5ac'],acop:[{t:'4',mat:'tig',c:'#a83a30',h:1.5,ov:.5}],lat:{1:{goluri:[[7.6,8.5,1.7,2.3,{c:'#4a3a30',canat:1}],[2,2.9,1.7,2.3,{c:'#4a3a30',canat:1}]]}}},
    {id:'aripa2',cadru:[-2,-21.6,-7.6],R:[-30,-22,-22,-7],H:3.4,per:['ten','#e6e3da'],acop:[{t:'4',mat:'tig',c:'#b04a3c',h:1.9,ov:.5}]}],
  garduri:[{p:[[-20,-18],[-6,-20.1],[7.4,-22.2]],panou:'fier',arg:{arc:0,sulite:1,volute:0,c:'#16181a',pas:.14},h:1.75,pas:2.1},{p:[[-20,-18],[-6,-20.1],[7.4,-22.2]],t:'mesh',c:'#141516',h:1.7,soclu:[.3,'#dcdad4','bet']},{p:[[7.8,-22.4],[11,-25.6]],t:'zid',c:'#eeeeea',h:1.6}],
  pomi:[[13,-4.4,-22.6,100],[13,21,-31.5,118],[13,27.4,17.4,106],[13,34,-8.6,96],[9,36,-13,215],[12,33.4,-6,130],[13,31.2,4.4,100],[9,32,1.6,235],[12,37,-17,120],[4,31,-20,150],[14,-33.5,-10.6,102],[14,-35.6,-9,96],[12,-34.8,-13.4,92],[12,-39,-12,96],[4,-38,-1,100],[4,-41,1,90],[12,27.6,13.6,72],[2,24.8,17,70],[2,27,20,62],[2,24,20.4,55],[2,29.6,-3,34],[2,29.4,9,30],[12,30,-26,110],[12,27.5,-37,105],[0,16,-38,120],[12,34,24,110]],
  obiecte:[['duba',22.6,-9,180,1.04,.12,'#f0f0ec'],['sedan',22.6,2.6,0,1,.12,'#1c2f86'],['furgon',22.8,7.6,0,.93,.12,'#b02228'],['suv',-5.2,-17,90,1,.12,'#23262a'],['hatch',.6,-17.9,90,.98,.12,'#e0ac1c'],['sedan',3.3,-18.3,-90,1,.12,'#17191c'],['break_',6,-18.8,-90,1.02,.12,'#8e959b'],['suvm',-11,-16.2,100,1,.12,'#eeeeec'],['sedan',-15.6,-15.4,110,1,.12,'#f0f0ee'],['duba',-18.8,-14.8,110,.95,.12,'#f0f0ee'],['logan',14.2,11.6,90,1.03,.12,'#f1f1ef'],['logan',26,-29,20,1,.13,'#a9adb0'],['hatch',-37,8.6,0,1,.12,'#23262b'],
    ['camion',-11.5,4.55,-83.4,1,.12,'#f1f1ee'],['cos_r',7.9,7.7,0,1.1,0],['stalp_b',-14,-22.2,90,.8],['stalp_b',24,-27,40,.95],['stalp_b',27.4,15.4,90,.92],['clopot_v',-30.6,-3.4,0,.8],['pubela',-31,-5.4,0,1.1],['pubela',-31.4,-7.2,0,1.1],['felinar',29,-14,0,.8],['felinar',30,8,0,.8],['banca',22,-33,-40,1],['tufis',27.4,2,0,1,0],['tufis',27.2,-5,0,1.1,0],['tufis',27.6,-11,0,.9,0],['tufis',27.3,6,0,1,0]],
  fire:[...[0,.3,.6].flatMap(o=>[[[24,-27,9.6-o],[27.4,15.4,9.2-o],1.2],[[-14,-22.2,8-o],[24,-27,9.4-o],1.1]]),[[-14,-22.2,8],[-60,-20,8],1]],
  firme:[{d:'medalion',w:1,h:1,y:2.2,pct:[[8.65,8.32],[8.55,9.3]]},{d:'catering',w:3.14,h:1.76,y:.93,pct:[[-10.79,7.28],[-10.43,4.16]]}],
  // cutia camionului, lucarnele trapezoidale și paratrăsnetul
  anume({z,det,Z,K,S,hex,m,latura,V3,geam,THREE}){const k=K.sub(...Cl),alb=[.86,.86,.84];
    for(const u of[15.3,24.1]){// lucarna: față trapezoidală de lemn, fereastră cu arc, acoperiș tras înapoi
      const p=(du,n,y)=>V3(k.la(-u-du,n),y),A=[-1.2,1.2,.78,-.78],y0=4.55,y1=6.75,n0=.95,n1=1.25,F=[p(A[0],n0,y0),p(A[1],n0,y0),p(A[2],n1,y1),p(A[3],n1,y1)],lem=hex('#bd7a44'),B=[p(A[0],2.2,y0+.05),p(A[1],2.2,y0+.05),p(A[2],4.1,y1),p(A[3],4.1,y1)];
      z.quad(F[0],F[1],F[2],F[3],S.VOPSEA,lem);const q=(a,b)=>{const t=(b-y0)/(y1-y0);return p(a,n0+(n1-n0)*t-.03,b)},N=12;for(let i=0;i<N;i++){const a0=i/N*Math.PI,a1=(i+1)/N*Math.PI,R=.52,c=5.75;z.tri(q(0,c),q(Math.cos(a0)*-R*-1,c+Math.sin(a0)*R),q(Math.cos(a1)*R,c+Math.sin(a1)*R),S.VOPSEA,[.05,.06,.07],[0,0],[1,0],[0,1]);z.tri(q(0,c),q(Math.cos(a1)*R,c+Math.sin(a1)*R),q(Math.cos(a0)*R,c+Math.sin(a0)*R),S.VOPSEA,[.05,.06,.07],[0,0],[1,0],[0,1]);const e=(a,r)=>q(Math.cos(a)*r,c+Math.sin(a)*r);z.quad(e(a1,R),e(a0,R),e(a0,R+.14),e(a1,R+.14),S.VOPSEA,hex('#a8683a'));z.quad(e(a0,R),e(a1,R),e(a1,R+.14),e(a0,R+.14),S.VOPSEA,hex('#a8683a'))}
      const g=[q(-.52,4.95),q(.52,4.95),q(.52,5.75),q(-.52,5.75)];z.quad(...g,S.VOPSEA,[.05,.06,.07]);for(const a of[-.52,0,.52]){const w=[q(a-.04,4.9),q(a+.04,4.9),q(a+.04,5.78),q(a-.04,5.78)];w.forEach(v=>{const h=k.la(0,-.02),o=k.la(0,0);v.x+=h[0]-o[0];v.z+=h[1]-o[1]});z.quad(...w,S.VOPSEA,hex('#6a3a1e'))}
      const s=Z.sindrila,c=hex('#c9b0a4');s.quad(F[3],F[2],B[2],B[3],0,c);s.quad(F[1],B[1],B[2],F[2],0,c);s.quad(B[0],F[0],F[3],B[3],0,c)}
    const q=k.la(-9.5,6.7);det.cutie(q[0],9.7,q[1],0,.012,1.0,.012,S.VOPSEA,[.6,.6,.6])}};
