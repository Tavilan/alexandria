// Carpați Nord-Vest (după pozele poza_5423, poza_5435, poza_5017, poza_5000, poza_5490, poza_5505).
// Cuprinde 5 scene distincte, aliniate la rețeaua stradală (132° / 42°):
// 1. cnv_curte_garaje — curtea cu blocul P+4 alb cu fațadă curbată + șirul lung de garaje din tablă ruginită + aleea umbrită cu platani (5423/5435)
// 2. cnv_colt_5017    — intersecția de pe Str. 1907: casă bej cu gard fier forjat și stâlpi piatră + garaj colț cu rulou închis și gard roz-roșu (5017)
// 3. cnv_vila_5000    — colțul de pe Str. Horea, Cloșca și Crișan: vilă P+1 crem cu acoperiș maro și gard închis + casă gard maro vizavi (5000)
// 4. cnv_colt_5490    — intersecția de pe Str. Negru Vodă: casă gri-oliv cu poartă roșie și sedan negru + casă ocru P+1 vizavi (5490)
// 5. cnv_vila_5505    — vila neoclasică albă P+1 cu coloane de pe Str. Negru Vodă + gard galben-ocru din șipci vizavi (5505)
import {dr,h,sir} from './curte.js';

const AL='#e4e6e6',RAM_G='#cfd4d8',RAM_M='#5a4538',RAM_N='#23262a';
const WIN_C=(s,k)=>((Math.abs(Math.round(s*3))+k)%4===0?RAM_M:(Math.abs(Math.round(s))+k)%3===0?RAM_G:AL);

// coloană verticală de ferestre de bloc
const col=(u0,u1,Y,k0=0,k1=3,wh=1.24,o={})=>sir(k1-k0+1,j=>{
  const k=k0+j;
  return[u0,u1,Y(k),Y(k)+wh,{c:o.c||WIN_C(u0,k),canat:o.canat||(u1-u0>1.5?3:u1-u0>1.05?2:1),ad:o.ad??.14}];
});
// coloană de balcoane închise cu parapet de tencuială
const balc=(u0,u1,Y,k0=0,k1=3,par='#d8cfc0',ram=AL)=>{
  const g=sir(k1-k0+1,j=>{
    const k=k0+j;
    return[u0+.06,u1-.06,Y(k)-.04,Y(k)+1.26,{c:ram,canat:Math.max(2,Math.round((u1-u0)/.9)),ad:.08,sus:k%2?.32:0}];
  });
  const ct=sir(k1-k0+1,j=>{
    const k=k0+j;
    return[(u0+u1)/2,Y(k)-.54,.10,(u1-u0)/2,.50,.12,'ten',par];
  });
  return[g,ct];
};
// brâuri orizontale de etaj
const braie=(w,Ys,c,d=.035,hh=.05)=>Ys.map(y=>[w/2,y,d,w/2,hh,d,'ten',c]);

// ============================================================================
// 1. cnv_curte_garaje — curtea blocului alb P+4 + garaje tablă roșie (5423/5435)
// e[1228] alee (w=2.0m): d ≈ -4.5 → păstrat liber [-8.0, -1.0]
// b[3191] bloc alb P+4 (-d): [-36, 31, -27.4, -10.4]
// b[3186] șir garaje (+d):   [-23.8, 13.2, 6.5, 12.5]
// b[3185] bloc gri P+2 (+d): [-13.8, -1.1, 14.7, 21.4]
// b[3187] bloc bej P+2 (+d): [-0.2, 17.9, 14.9, 21.4]
// ============================================================================
const Y4=k=>3.45+k*2.82;
const ALB_B='#e7e4dc',CREM_B='#d9d1c2',GRI_B='#c3beb2',TER_B='#a86646';
const GAR_R=['#9a4134','#8c3a2e','#644032','#9b7e62','#944033','#6d4636','#9e4638','#78523e','#8f3c30'];

const cnv_curte_garaje={
  id:'cnv_curte_garaje',o:[-869,-652],az:132,faraFise:1,inloc:[3186,3191,3185,3187],faraFirme:[],
  goleste:[dr(-38,33,-29.5,-8.5),dr(-26,20,5.2,23.5)],
  sol:[
    {m:'pietris',h:.06,c:'#a8a092',p:dr(-26.0,15.0,1.5,6.8)},
    {m:'asfalt_vechi',h:.05,c:'#888682',p:dr(-37.0,32.0,-10.8,-7.6)},
    {m:'iarba',h:.09,c:'#5a6e42',p:dr(-37.0,32.0,-11.0,-9.6)},
    {m:'iarba',h:.09,c:'#586b40',p:dr(-25.0,19.0,12.4,15.0)},
    {m:'pavele',h:.08,c:'#aba69d',p:dr(-24.0,18.0,21.2,23.2)}
  ],
  linii:[],ziduri:[],
  garduri:[
    {p:[[-34.0,-10.2],[-16.0,-10.2]],h:1.05,t:'mesh',c:'#6d7570',soclu:[.20,'#9e9a90','bet']},
    {p:[[-10.0,-10.2],[12.0,-10.2]],h:1.05,t:'mesh',c:'#6d7570',soclu:[.20,'#9e9a90','bet']},
    {p:[[16.0,-10.2],[30.0,-10.2]],h:1.05,t:'mesh',c:'#6d7570',soclu:[.20,'#9e9a90','bet']},
    {p:[[-23.8,14.5],[-14.2,14.5]],h:1.10,t:'mesh',c:'#626b64',soclu:[.18,'#9a968e','bet']}
  ],
  pomi:[
    [4,-28.5,-9.9,112],[12,-19.5,-9.8,108],[4,-3.5,-9.8,96],[12,18.5,-9.9,106],
    [0,-22.0,13.6,102],[4,-12.0,13.8,94],[12,4.5,13.8,100],[0,15.0,13.8,104],
    [4,-26.5,5.0,98],[12,16.5,5.5,92]
  ],
  obiecte:[
    ['suv',-4.2,-8.8,90,1,.06,'#7a6652'],
    ['logan',-14.5,-8.8,90,1,.06,'#2b3b5c'],
    ['hatch',4.8,-8.8,90,1,.06,'#dcded9'],
    ['clio',12.2,-8.8,90,1,.06,'#b5b9ba'],
    ['break_',-22.5,-8.8,90,1,.06,'#aeb2b6'],
    ['hatch',-10.5,4.2,-90,1,.06,'#8d9896'],
    ['suv',-4.5,4.2,-90,1,.06,'#cfd2d4'],
    ['furgon',8.5,4.0,-90,1,.06,'#e8e9eb'],
    ...sir(7,i=>['tufis',-30+i*8.5,-10.0,i*43,.68,.09]),
    ...sir(6,i=>['tufis',-20+i*6.5,13.4,i*59,.62,.09]),
    ['banca',-13.2,-9.6,0,1,.08],
    ['cos',-11.4,-9.6,0,1,.08]
  ],
  cladiri:[
    // b[3191] — blocul P+4 alb cu fațadă curbată/ieșită și streașină maro
    {id:'cg_bloc',R:[-36.0,31.0,-27.4,-10.4],H:15.2,per:['ten',ALB_B],soclu:[.55,'#938e84','ten'],
      acop:[{t:'terasa',atic:.20,am:'ten',ac:'#7b4c3a'}],
      lat:{
        1:{per:['ten',ALB_B],
          goluri:[
            ...[3.5,9.5,18.5,24.5,33.5,39.5,48.5,54.5,61.5].flatMap(u=>col(u,u+1.45,Y4,0,3,1.26)),
            ...[12.2,27.2,42.2,57.2].flatMap(u=>balc(u,u+3.9,Y4,0,3,CREM_B,AL)[0]),
            [21.0,22.6,.15,2.65,{c:'#5d3a2c',canat:1,geam:.45},'u'],
            [45.0,46.6,.15,2.65,{c:'#5d3a2c',canat:1,geam:.45},'u']
          ],
          cutii:[
            ...[12.2,27.2,42.2,57.2].flatMap(u=>balc(u,u+3.9,Y4,0,3,CREM_B,AL)[1]),
            // corp median ușor ieșit (fațada albă proeminentă din poza_5423)
            [33.5,8.0,.35,6.8,7.4,.35,'ten',ALB_B],
            [33.5,15.32,.48,7.2,.18,.52,'tab','#6b4434'],
            [14.1,9.0,.05,1.9,5.8,.06,'ten',TER_B],
            [59.1,9.0,.05,1.9,5.8,.06,'ten',TER_B],
            ...braie(67.0,[3.38,6.20,9.02,11.84,14.66],'#c9c2b6',.035,.05)
          ],
          aer:[[11.2,Y4(1)-.32],[26.2,Y4(2)-.32],[41.2,Y4(0)+.18],[56.2,Y4(3)-.32]]
        },
        3:{goluri:[...[6,15,24,33,42,51,60].flatMap(u=>col(u,u+1.4,Y4,0,3,1.2))],cutii:braie(67.0,[3.38,9.02,14.66],'#cbc5ba')},
        0:{goluri:[...col(3.5,4.9,Y4,1,3,1.18),...col(11.8,13.2,Y4,1,3,1.18)],cutii:braie(17.0,[3.38,9.02,14.66],'#cbc5ba')},
        2:{goluri:[...col(3.5,4.9,Y4,1,3,1.18),...col(11.8,13.2,Y4,1,3,1.18)],cutii:braie(17.0,[3.38,9.02,14.66],'#cbc5ba')}
      }},
    // b[3186] — șirul lung de garaje din tablă roșu-ruginită (9 boxe)
    {id:'cg_garaje',R:[-23.8,13.2,6.5,12.5],H:2.55,per:['tab','#964134'],soclu:[.12,'#7c766d','bet'],
      acop:[{t:'sopron',jos:1,h:.36,mat:'tab',c:'#6d4c3e',ov:.25,pazie:'#4e382e'}],
      lat:{
        3:{per:['tab','#923d31'],
          goluri:sir(9,i=>{
            const u0=0.8+i*4.0;
            return[u0,u0+2.95,.08,2.15,{c:'#4c362c',canat:2,geam:0},'u'];
          }),
          cutii:sir(9,i=>[2.28+i*4.0,1.28,.04,1.88,1.26,.06,'tab',GAR_R[i%GAR_R.length]])
        },
        1:{per:['tab','#7a392e']},
        0:{per:['tab','#8a3d31']},
        2:{per:['tab','#8a3d31']}
      }},
    // b[3185] — blocul gri/bej din aleea umbrită (stânga poza_5435)
    {id:'cg_al1',R:[-13.8,-1.1,14.7,21.4],H:9.2,per:['ten',GRI_B],soclu:[.45,'#7f7c74','ten'],
      acop:[{t:'terasa',atic:.16,am:'ten',ac:'#8f8c84'}],
      lat:{
        3:{goluri:[...col(2.0,3.5,k=>3.1+k*2.7,0,1,1.2),...col(8.5,10.0,k=>3.1+k*2.7,0,1,1.2)]},
        1:{goluri:[...col(2.0,3.5,k=>3.1+k*2.7,0,1,1.2),...col(8.5,10.0,k=>3.1+k*2.7,0,1,1.2)]},
        0:{goluri:[...col(2.2,3.6,k=>3.1+k*2.7,0,1,1.15)]},
        2:{goluri:[...col(2.2,3.6,k=>3.1+k*2.7,0,1,1.15)]}
      }},
    // b[3187] — blocul bej din aleea umbrită (dreapta poza_5435)
    {id:'cg_al2',R:[-0.2,17.9,14.9,21.4],H:9.2,per:['ten','#d2ccbe'],soclu:[.45,'#86827a','ten'],
      acop:[{t:'terasa',atic:.16,am:'ten',ac:'#969084'}],
      lat:{
        3:{goluri:[...col(2.5,4.1,k=>3.1+k*2.7,0,1,1.2),...col(8.2,9.8,k=>3.1+k*2.7,0,1,1.2),...col(13.8,15.4,k=>3.1+k*2.7,0,1,1.2)]},
        1:{goluri:[...col(2.5,4.1,k=>3.1+k*2.7,0,1,1.2),...col(12.5,14.1,k=>3.1+k*2.7,0,1,1.2)]},
        0:{goluri:[...col(2.1,3.5,k=>3.1+k*2.7,0,1,1.15)]},
        2:{goluri:[...col(2.1,3.5,k=>3.1+k*2.7,0,1,1.15)]}
      }}
  ]
};

// ============================================================================
// 2. cnv_colt_5017 — Strada 1907 (poza_5017.jpg)
// e[1088] Strada 1907 (w=3.5m): d ≈ 0.0 → păstrat liber [-5.0, 5.0]
// b[3134] (+d): [-14.7, -8.1, 8.4, 25.9]  casă bej cu acoperiș închis
// b[3132] (+d): [-0.7, 8.2, 11.0, 36.6]   casă crem-piersică în spate
// b[3142] (-d): [3.3, 9.8, -23.5, -11.1]  garaj colț cu rulou închis + casă
// ============================================================================
const cnv_colt_5017={
  id:'cnv_colt_5017',o:[-992,-624],az:42,faraFise:1,inloc:[3142,3134,3132],faraFirme:[],
  goleste:[dr(-17,11,5.6,38),dr(1.5,12,-25,-5.6)],
  sol:[
    {m:'iarba',h:.08,c:'#5a6d42',p:dr(-16.5,10.5,5.6,8.4)},
    {m:'beton',h:.08,c:'#b8b3a8',p:dr(-7.5,-1.5,5.6,11.2)},
    {m:'beton',h:.08,c:'#b6b1a6',p:dr(2.2,10.8,-11.2,-5.6)},
    {m:'iarba',h:.08,c:'#56683e',p:dr(1.5,11.5,-24.5,-11.2)}
  ],
  linii:[],ziduri:[],
  garduri:[
    {p:[[-16.0,6.6],[-7.2,6.6]],h:1.65,t:'mesh',c:'#2c2f33',soclu:[.45,'#b8a894','pia'],stalpi:[.18,1.72,'#b8a894'],pas:2.4},
    {p:[[-7.2,6.6],[-1.8,6.6]],h:1.65,t:'scanduri',c:'#a24040',soclu:[.20,'#9c968c','bet'],stalpi:[.16,1.70,'#b8a894'],pas:2.7},
    {p:[[-1.8,6.6],[9.8,6.6]],h:1.65,t:'mesh',c:'#2c2f33',soclu:[.45,'#b8a894','pia'],stalpi:[.18,1.72,'#b8a894'],pas:2.4},
    {p:[[2.0,-7.0],[11.5,-7.0]],h:1.60,t:'scanduri',c:'#b85a62',soclu:[.25,'#9c978f','bet'],pas:2.5}
  ],
  pomi:[
    [0,-14.2,7.4,86],[4,1.2,7.8,94],[12,10.2,7.6,82],
    [0,10.5,-8.0,88],[4,0.8,-8.8,76]
  ],
  obiecte:[
    ['suv',6.6,-7.8,90,1,.08,'#adb2b6'],
    ...sir(6,i=>['tufis',-15.2+i*1.5,7.3,i*41,.62,.08]),
    ...sir(4,i=>['tufis',2.8+i*2.1,-6.2,i*53,.52,.08])
  ],
  cladiri:[
    // b[3134] — casă bej P cu acoperiș în patru ape maro închis
    {id:'c5017_L1',R:[-14.7,-8.1,8.4,25.9],H:3.55,per:['ten','#dfd0c0'],soclu:[.42,'#8d8072','pia'],
      acop:[{t:'4',h:2.15,mat:'tig',c:'#3a322e',ov:.45,pazie:'#2c2623'}],
      lat:{
        3:{goluri:[
          [1.8,3.4,1.15,2.45,{c:RAM_M,canat:2}],
          [5.6,7.2,1.15,2.45,{c:RAM_M,canat:2}],
          [10.2,11.6,1.15,2.45,{c:RAM_M,canat:2}]
        ]},
        0:{goluri:[
          [2.0,3.6,1.15,2.45,{c:RAM_M,canat:2}],
          [12.0,13.4,1.15,2.45,{c:RAM_M,canat:2}]
        ]},
        2:{goluri:[[4.5,6.1,1.15,2.45,{c:RAM_M,canat:2}]]}
      }},
    // b[3132] — casă crem-piersică în spate
    {id:'c5017_L2',R:[-0.7,8.2,11.0,36.6],H:3.85,per:['ten','#d9bfb2'],soclu:[.40,'#8d837a','ten'],
      acop:[{t:'4',h:2.35,mat:'tig',c:'#5a3e34',ov:.45,pazie:'#3e2b24'}],
      lat:{
        3:{goluri:[
          [2.4,4.0,1.2,2.5,{c:AL,canat:2}],
          [7.8,9.4,1.2,2.5,{c:AL,canat:2}],
          [14.2,15.8,1.2,2.5,{c:AL,canat:2}]
        ]},
        0:{goluri:[[2.0,3.6,1.2,2.5,{c:AL,canat:2}]]}
      }},
    // b[3142] — garaj colț cu ușă rulou neagră + anexă crem
    {id:'c5017_R1',R:[3.3,9.8,-23.5,-11.1],H:3.35,per:['ten','#cfc4b2'],soclu:[.35,'#7f7a72','bet'],
      acop:[{t:'4',h:1.85,mat:'tab',c:'#4a4642',ov:.35,pazie:'#32302d'}],
      lat:{
        1:{goluri:[[1.6,4.9,.15,2.65,{c:'#22262a',canat:1,geam:0},'u']]},
        0:{goluri:[[2.2,3.6,1.1,2.3,{c:RAM_M,canat:2}]]},
        2:{goluri:[[3.5,4.9,1.1,2.3,{c:RAM_M,canat:2}]]}
      }}
  ]
};

// ============================================================================
// 3. cnv_vila_5000 — Strada Horea, Cloșca și Crișan (poza_5000.jpg)
// e[1090] Str. Horea, Cloșca și Crișan (w=3.5m): d ≈ 0.0..1.5 → păstrat liber [-5.0, 6.5]
// b[2900] (+d): [-3.5, 4.9, 13.3, 29.3]    vilă P+1 crem cu acoperiș maro
// b[2890] (-d): [-4.5, 7.4, -22.5, -9.2]   casă P tan/oliv
// b[2889] (-d): [-22.7, -15.3, -18.7, -6.8] casă P+1 alb/maro cu fronton
// ============================================================================
const cnv_vila_5000={
  id:'cnv_vila_5000',o:[-995,-353],az:42,faraFise:1,inloc:[2900,2890,2889],faraFirme:[],
  goleste:[dr(-6,7.5,7.0,31),dr(-25,9.5,-24.5,-5.8)],
  sol:[
    {m:'beton',h:.08,c:'#bab5aa',p:dr(-5.5,6.8,7.0,13.4)},
    {m:'iarba',h:.08,c:'#5a6d42',p:dr(-5.5,6.8,13.4,15.2)},
    {m:'beton',h:.08,c:'#b7b2a7',p:dr(-6.0,8.0,-9.2,-5.8)},
    {m:'iarba',h:.08,c:'#57693f',p:dr(-24.0,-6.0,-7.0,-5.8)}
  ],
  linii:[],ziduri:[],
  garduri:[
    {p:[[-5.2,7.8],[6.5,7.8]],h:1.75,t:'scanduri',c:'#2f353a',soclu:[.42,'#dcd6cc','ten'],stalpi:[.22,1.88,'#dcd6cc'],pas:2.9},
    {p:[[-23.5,-6.4],[-5.0,-6.4]],h:1.68,t:'scanduri',c:'#6e4430',soclu:[.26,'#9b948b','bet'],pas:2.6},
    {p:[[-5.0,-6.4],[8.5,-6.4]],h:1.72,t:'scanduri',c:'#5a3828',soclu:[.26,'#9b948b','bet'],pas:2.7}
  ],
  pomi:[
    [0,-4.5,11.8,84],[4,6.8,11.5,92],[12,-14.5,-7.6,88],[0,8.2,-8.0,96]
  ],
  obiecte:[
    ['sedan',-0.8,9.8,90,1,.08,'#1f2226'],
    ...sir(4,i=>['tufis',-4.2+i*3.0,8.6,i*47,.58,.08]),
    ...sir(4,i=>['tufis',-21.0+i*4.2,-7.3,i*61,.62,.08])
  ],
  cladiri:[
    // b[2900] — vila P+1 crem/bej cu acoperiș maro în patru ape și balcoane arcuite
    {id:'v5000_L',R:[-3.5,4.9,13.3,29.3],H:7.35,per:['ten','#e6dac8'],soclu:[.55,'#948272','ten'],
      acop:[{t:'4',h:2.35,mat:'tig',c:'#4a372c',ov:.50,pazie:'#34261e'}],
      lat:{
        3:{per:['ten','#e6dac8'],
          goluri:[
            [1.6,3.4,1.2,2.5,{c:RAM_M,canat:2}],
            [5.0,6.8,1.2,2.5,{c:RAM_M,canat:2}],
            [1.6,3.4,4.25,5.9,{c:RAM_M,canat:2,arc:1,ancadr:'#d2c2ad'}],
            [5.0,6.8,4.25,5.9,{c:RAM_M,canat:2,arc:1,ancadr:'#d2c2ad'}]
          ],
          cutii:[
            [4.2,3.55,.06,4.2,.10,.08,'ten','#c8b69f'],
            [4.2,6.95,.08,4.2,.14,.12,'ten','#c8b69f']
          ]},
        0:{goluri:[
          [2.0,3.8,1.2,2.5,{c:RAM_M,canat:2}],
          [7.2,9.0,1.2,2.5,{c:RAM_M,canat:2}],
          [2.0,3.8,4.25,5.9,{c:RAM_M,canat:2}],
          [7.2,9.0,4.25,5.9,{c:RAM_M,canat:2}]
        ]},
        2:{goluri:[
          [2.5,4.2,1.2,2.5,{c:RAM_M,canat:2}],
          [8.2,9.9,1.2,2.5,{c:RAM_M,canat:2}],
          [2.5,4.2,4.25,5.9,{c:RAM_M,canat:2}],
          [8.2,9.9,4.25,5.9,{c:RAM_M,canat:2}]
        ]},
        1:{goluri:[[2.8,4.6,4.25,5.9,{c:RAM_M,canat:2}]]}
      }},
    // b[2890] — casă P tan/oliv peste drum
    {id:'v5000_R1',R:[-4.5,7.4,-22.5,-9.2],H:3.45,per:['ten','#c6ba9f'],soclu:[.42,'#827a6e','bet'],
      acop:[{t:'4',h:2.05,mat:'tig',c:'#564234',ov:.45,pazie:'#3c2d23'}],
      lat:{
        1:{goluri:[
          [2.2,3.8,1.15,2.45,{c:RAM_M,canat:2}],
          [6.8,8.4,1.15,2.45,{c:RAM_M,canat:2}]
        ]},
        0:{goluri:[[3.5,5.1,1.15,2.45,{c:RAM_M,canat:2}]]}
      }},
    // b[2889] — casă P+1 alb/maro cu acoperiș în două ape
    {id:'v5000_R2',R:[-22.7,-15.3,-18.7,-6.8],H:6.85,per:['ten','#e5e2db'],soclu:[.45,'#7e7971','ten'],
      acop:[{t:'2',ax:'d',h:2.30,mat:'tab',c:'#3f342d',ov:.45,pazie:'#2d2520',timpan:'#e5e2db'}],
      lat:{
        1:{goluri:[
          [1.8,3.4,1.15,2.45,{c:RAM_M,canat:2}],
          [1.8,3.4,4.05,5.45,{c:RAM_M,canat:2}]
        ]},
        2:{goluri:[
          [2.6,4.2,1.15,2.45,{c:RAM_M,canat:2}],
          [2.6,4.2,4.05,5.45,{c:RAM_M,canat:2}]
        ]}
      }}
  ]
};

// ============================================================================
// 4. cnv_colt_5490 — Strada Negru Vodă (poza_5490.jpg)
// e[1221] Str. Negru Vodă (w=3.5m): d ≈ -1.5 → păstrat liber [-6.5, 3.5]
// b[3018] (+d): [-13.0, -7.6, 6.2, 21.1]  casă P gri-oliv cu poartă roșie
// b[3012] (+d): [9.0, 16.1, 6.9, 16.6]    casă P+1 crem/piersică cu țiglă roșie
// b[3005] (-d): [3.7, 13.4, -26.0, -15.9] casă P+1 ocru/galbenă
// b[3020] (-d): [-15.3, -7.2, -29.4, -14.3] casă P crem
// ============================================================================
const cnv_colt_5490={
  id:'cnv_colt_5490',o:[-853,-339],az:132,faraFise:1,inloc:[3018,3012,3005,3020],faraFirme:[],
  goleste:[dr(-16,18,4.0,24),dr(-17,16,-31,-7.2)],
  sol:[
    {m:'beton',h:.08,c:'#beb9ae',p:dr(-7.5,2.5,4.0,10.5)},
    {m:'iarba',h:.08,c:'#5a6d42',p:dr(-15.5,-7.5,4.0,6.2)},
    {m:'iarba',h:.08,c:'#5a6d42',p:dr(2.5,17.5,4.0,6.9)},
    {m:'beton',h:.08,c:'#b8b3a8',p:dr(-6.5,2.5,-14.0,-7.2)},
    {m:'iarba',h:.08,c:'#56693e',p:dr(-16.5,-6.5,-14.2,-7.2)}
  ],
  linii:[],ziduri:[],
  garduri:[
    {p:[[-14.8,4.8],[-7.2,4.8]],h:1.78,t:'zid',c:'#bcb8ae',cap:'#8d877e'},
    {p:[[-7.2,4.8],[-1.8,4.8]],h:1.75,t:'scanduri',c:'#a63d3d',soclu:[.22,'#9b968e','bet'],pas:2.7},
    {p:[[-1.8,4.8],[17.0,4.8]],h:1.70,t:'mesh',c:'#292c30',soclu:[.40,'#b5afa4','bet'],stalpi:[.18,1.76,'#b5afa4'],pas:2.6},
    {p:[[-16.0,-8.2],[15.0,-8.2]],h:1.68,t:'scanduri',c:'#303438',soclu:[.35,'#a6a096','bet'],stalpi:[.16,1.72,'#c8c2b8'],pas:2.8}
  ],
  pomi:[
    [0,-14.5,5.6,86],[4,4.8,5.8,92],[12,17.5,6.2,84],
    [0,-5.2,-9.5,90],[4,14.5,-10.2,94]
  ],
  obiecte:[
    ['sedan',-2.2,5.6,180,1,.08,'#1c1e22'],
    ['hatch',-10.5,-9.4,0,1,.08,'#3a3e44'],
    ...sir(5,i=>['tufis',2.2+i*3.0,5.5,i*41,.58,.08]),
    ...sir(4,i=>['tufis',-13.5+i*3.6,-9.0,i*59,.54,.08])
  ],
  cladiri:[
    // b[3018] — casă P gri-oliv cu acoperiș maro în patru ape
    {id:'c5490_R1',R:[-13.0,-7.6,6.2,21.1],H:3.45,per:['ten','#a9aa9e'],soclu:[.42,'#7c7d74','bet'],
      acop:[{t:'4',h:2.10,mat:'tig',c:'#52463a',ov:.45,pazie:'#3b322a'}],
      lat:{
        3:{goluri:[[1.4,3.0,1.15,2.45,{c:AL,canat:2}]]},
        2:{goluri:[
          [2.0,3.6,1.15,2.45,{c:AL,canat:2}],
          [7.4,9.0,1.15,2.45,{c:AL,canat:2}]
        ]},
        0:{goluri:[[4.0,5.6,1.15,2.45,{c:AL,canat:2}]]}
      }},
    // b[3012] — casă P+1 crem/piersică cu acoperiș țiglă roșie
    {id:'c5490_R2',R:[9.0,16.1,6.9,16.6],H:7.15,per:['ten','#e6cbb2'],soclu:[.48,'#918274','ten'],
      acop:[{t:'4',h:2.20,mat:'tig',c:'#b0543a',ov:.45,pazie:'#753826'}],
      lat:{
        3:{goluri:[
          [1.6,3.2,1.2,2.5,{c:RAM_M,canat:2}],
          [4.2,5.8,1.2,2.5,{c:RAM_M,canat:2}],
          [1.6,3.2,4.15,5.5,{c:RAM_M,canat:2}],
          [4.2,5.8,4.15,5.5,{c:RAM_M,canat:2}]
        ]},
        0:{goluri:[
          [2.2,3.8,1.2,2.5,{c:RAM_M,canat:2}],
          [2.2,3.8,4.15,5.5,{c:RAM_M,canat:2}]
        ]}
      }},
    // b[3005] — casă P+1 ocru/galbenă peste drum
    {id:'c5490_L1',R:[3.7,13.4,-26.0,-15.9],H:6.85,per:['ten','#d6b26a'],soclu:[.45,'#877558','ten'],
      acop:[{t:'4',h:2.15,mat:'tig',c:'#563e30',ov:.45,pazie:'#3c2b21'}],
      lat:{
        1:{goluri:[
          [1.8,3.4,1.2,2.5,{c:RAM_M,canat:2}],
          [5.6,7.2,1.2,2.5,{c:RAM_M,canat:2}],
          [1.8,3.4,4.05,5.4,{c:RAM_M,canat:2}],
          [5.6,7.2,4.05,5.4,{c:RAM_M,canat:2}]
        ]},
        0:{goluri:[[3.5,5.1,4.05,5.4,{c:RAM_M,canat:2}]]}
      }},
    // b[3020] — casă P crem peste drum
    {id:'c5490_L2',R:[-15.3,-7.2,-29.4,-14.3],H:3.55,per:['ten','#dfd7c6'],soclu:[.42,'#8b8478','bet'],
      acop:[{t:'4',h:2.05,mat:'tig',c:'#6d4c3e',ov:.40,pazie:'#4e362c'}],
      lat:{
        1:{goluri:[
          [1.5,3.1,1.15,2.45,{c:AL,canat:2}],
          [4.8,6.4,1.15,2.45,{c:AL,canat:2}]
        ]}
      }}
  ]
};

// ============================================================================
// 5. cnv_vila_5505 — vila neoclasică albă P+1 pe Str. Negru Vodă (poza_5505.jpg)
// e[1273] Str. Negru Vodă (w=3.5m): d ≈ -0.5 → păstrat liber [-5.5, 4.5]
// b[2977] (-d): [-7.1, 0.1, -24.8, -10.7]  vila albă neoclasică cu coloane
// b[2976] (-d): [3.8, 15.1, -26.0, -10.6]  casă crem lângă vilă
// b[2979] (+d): [-5.4, 1.4, 7.8, 25.1]     casă bej cu gard galben-ocru din șipci
// ============================================================================
const cnv_vila_5505={
  id:'cnv_vila_5505',o:[-758,-255],az:132,faraFise:1,inloc:[2979,2977,2976],faraFirme:[],
  goleste:[dr(-9,16.5,-27.5,-5.8),dr(-7.5,5.5,5.4,26.5)],
  sol:[
    {m:'beton',h:.08,c:'#c2bdb4',p:dr(-7.8,3.2,-10.8,-5.8)},
    {m:'iarba',h:.08,c:'#5a6d42',p:dr(3.2,15.8,-10.6,-5.8)},
    {m:'beton',h:.08,c:'#bdb7ac',p:dr(1.2,5.2,5.4,12.5)},
    {m:'iarba',h:.08,c:'#5a6d42',p:dr(-7.2,1.2,5.4,7.8)}
  ],
  linii:[],ziduri:[],
  garduri:[
    {p:[[-8.0,-7.4],[2.0,-7.4]],h:1.58,t:'scanduri',c:'#8f3b2e',soclu:[.35,'#d4cec2','ten'],stalpi:[.18,1.65,'#dcd8ce'],pas:2.5},
    {p:[[2.0,-7.4],[15.5,-7.4]],h:1.68,t:'mesh',c:'#2c3034',soclu:[.42,'#cfc8ba','ten'],stalpi:[.18,1.74,'#d8d2c6'],pas:2.7},
    {p:[[-6.8,6.2],[4.8,6.2]],h:1.68,t:'scanduri',c:'#be8b3c',soclu:[.28,'#9d968c','bet'],stalpi:[.16,1.74,'#8f682d'],pas:2.4}
  ],
  pomi:[
    [0,-8.5,-8.8,88],[4,5.2,-8.2,92],[12,13.5,-8.6,86],
    [0,-5.8,7.0,96],[4,3.8,7.2,90]
  ],
  obiecte:[
    ['suv',-1.2,-6.4,0,1,.08,'#32383e'],
    ...sir(5,i=>['tufis',3.8+i*2.4,-6.6,i*43,.58,.08]),
    ...sir(4,i=>['tufis',-5.8+i*2.0,6.8,i*53,.56,.08])
  ],
  cladiri:[
    // b[2977] — vila neoclasică albă P+1 cu coloane și acoperiș antracit
    {id:'v5505_L1',R:[-7.1,0.1,-24.8,-10.7],H:7.55,per:['ten','#ebeae4'],soclu:[.50,'#8d8c86','ten'],
      acop:[{t:'2',ax:'d',h:2.15,mat:'tab',c:'#2b2e32',ov:.55,pazie:'#1e2023',timpan:'#ebeae4'}],
      lat:{
        1:{per:['ten','#ebeae4'],
          goluri:[
            [2.6,4.6,.18,2.85,{c:RAM_N,canat:2,geam:.7},'u'],
            [0.8,2.0,1.2,2.5,{c:RAM_N,canat:1}],
            [5.2,6.4,1.2,2.5,{c:RAM_N,canat:1}],
            [2.5,4.7,4.05,6.25,{c:RAM_N,canat:2,geam:.8}],
            [0.8,2.0,4.25,5.85,{c:RAM_N,canat:1}],
            [5.2,6.4,4.25,5.85,{c:RAM_N,canat:1}]
          ],
          cutii:[
            // cele 4 coloane albe neoclasice ale porticului
            [1.9,3.75,.55,.18,3.65,.18,'ten','#f0efe9'],
            [2.85,3.75,.55,.18,3.65,.18,'ten','#f0efe9'],
            [4.35,3.75,.55,.18,3.65,.18,'ten','#f0efe9'],
            [5.3,3.75,.55,.18,3.65,.18,'ten','#f0efe9'],
            // placa balconului și cornișa
            [3.6,3.72,.35,2.2,.14,.55,'ten','#e6e5de'],
            [3.6,7.38,.35,3.8,.16,.55,'ten','#e6e5de']
          ]},
        0:{goluri:[
          [3.0,4.4,1.2,2.5,{c:RAM_N,canat:2}],
          [3.0,4.4,4.25,5.85,{c:RAM_N,canat:2}]
        ]},
        2:{goluri:[
          [3.0,4.4,1.2,2.5,{c:RAM_N,canat:2}],
          [3.0,4.4,4.25,5.85,{c:RAM_N,canat:2}]
        ]}
      }},
    // b[2976] — casa crem adiacentă
    {id:'v5505_L2',R:[3.8,15.1,-26.0,-10.6],H:3.85,per:['ten','#e0d5c2'],soclu:[.45,'#8d8578','ten'],
      acop:[{t:'4',h:2.10,mat:'tig',c:'#7e4d3a',ov:.45,pazie:'#5a3629'}],
      lat:{
        1:{goluri:[
          [2.0,3.6,1.15,2.45,{c:RAM_M,canat:2}],
          [6.8,8.4,1.15,2.45,{c:RAM_M,canat:2}]
        ]},
        0:{goluri:[[4.0,5.6,1.15,2.45,{c:RAM_M,canat:2}]]}
      }},
    // b[2979] — casa bej din spatele gardului galben-ocru din șipci
    {id:'v5505_R1',R:[-5.4,1.4,7.8,25.1],H:3.65,per:['ten','#d9c8b0'],soclu:[.42,'#857a6c','ten'],
      acop:[{t:'4',h:2.15,mat:'tig',c:'#8e4834',ov:.45,pazie:'#633124'}],
      lat:{
        3:{goluri:[
          [1.6,3.2,1.15,2.45,{c:RAM_M,canat:2}],
          [4.2,5.8,1.15,2.45,{c:RAM_M,canat:2}]
        ]},
        2:{goluri:[
          [2.5,4.1,1.15,2.45,{c:RAM_M,canat:2}],
          [8.0,9.6,1.15,2.45,{c:RAM_M,canat:2}]
        ]}
      }}
  ]
};

export const carpatiNordVest=[cnv_curte_garaje,cnv_colt_5017,cnv_vila_5000,cnv_colt_5490,cnv_vila_5505];
