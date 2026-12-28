// Turnu Vest Ext (x = -1980..-1540, z = -230..-15), după fotografiile din 2026-09 și 2023-05:
// 1. tve_curba  (poza_6131): curba vestică cu stâlp, remorcă/container alb, magazie cu țiglă și mal uscat
// 2. tve_camion (poza_6112, poza_6102): drumul cu basculanta parcată și crângul de salcâmi
// 3. tve_camp   (poza_5972): câmpul cu gard de plasă, duba albă și stâlpul electric
// 4. tve_porti  (poza_5963): intrarea estică cu gardul gri ondulat și poarta metalică verde închis
// 5. tve_nord   (poza_6168, poza_6188): drumul de pământ nordic cu crâng, movile de pământ, plasă de umbrire, panou și container portocaliu
import * as THREE from 'three';
import {S} from '../materiale.js';
import {DESENE,txt} from '../desene.js';

// Culori locale (fără hex() la nivel top-level ca să evităm TDZ la import circular)
const rgb=h=>{const c=new THREE.Color(h);return[c.r,c.g,c.b]};
const dr=(s0,s1,d0,d1)=>[[s0,d0],[s0,d1],[s1,d1],[s1,d0]];

// Desen procedural pentru panoul metalic uzat din poza_6188
Object.assign(DESENE,{
  tve_panou(x,w,h){
    x.fillStyle='#c9c4b6';x.fillRect(0,0,w,h);
    x.fillStyle='#244b7a';x.fillRect(w*.04,h*.28,w*.92,h*.42);
    x.fillStyle='#8c7d63';x.fillRect(w*.04,h*.06,w*.92,h*.18);
    x.fillStyle='#a89f8d';x.fillRect(w*.04,h*.74,w*.92,h*.18);
    txt(x,'TEREN DE VÂNZARE',w*.5,h*.15,h*.09,'#3a352c',{lat:w*.8});
    txt(x,'ZONĂ VEST • ALEXANDRIA',w*.5,h*.50,h*.12,'#dce4ee',{lat:w*.82});
    txt(x,'ACCES AUTO • UTILITĂȚI',w*.5,h*.83,h*.08,'#423c32',{lat:w*.8});
  }
});

// Helper: stâlp electric din beton cu traversă și izolatori
const stalpElectric=(z,det,K,s,d,h=8.4)=>{
  const p=K.la(s,d),ang=K.ang(0);
  z.strung(p[0],p[1],[[.17,.05],[.11,h]],8,S.BETON,rgb('#a7a49c'));
  det.cutie(p[0],h-.55,p[1],ang,.09,.08,.95,S.VOPSEA,rgb('#52565a'));
  for(const e of[-.72,0,.72]){
    const q=K.la(s,d+e);
    det.cutie(q[0],h-.40,q[1],ang,.045,.075,.045,S.VOPSEA,rgb('#d8d5cc'));
  }
};

// Helper: șir de stâlpi pentru gard de plasă cu sârmă
const stalpiPlasa=(det,K,s0,s1,d,pas=3.2,h=1.75,c='#6e6c66')=>{
  const cc=rgb(c);
  for(let s=s0;s<=s1+.01;s+=pas){
    const p=K.la(Math.min(s,s1),d);
    det.cutie(p[0],h/2,p[1],K.ang(0),.032,h/2,.032,S.VOPSEA,cc);
  }
};

// Helper: movilă de pământ/moloz (piramidă joasă cu baza lată și UV valide pe z.tri)
const movila=(z,K,s,d,rs,rd,h,c)=>{
  const cc=rgb(c),p=K.la(s,d);
  const A=new THREE.Vector3(...K.la(s-rs,d-rd).concat(0)).setY(.05);
  const B=new THREE.Vector3(...K.la(s-rs,d+rd).concat(0)).setY(.05);
  const C=new THREE.Vector3(...K.la(s+rs,d+rd).concat(0)).setY(.05);
  const D=new THREE.Vector3(...K.la(s+rs,d-rd).concat(0)).setY(.05);
  const T=new THREE.Vector3(p[0],h,p[1]);
  z.tri(A,B,T,S.CURTE,cc,[0,0],[rs*2,0],[rs,h]);
  z.tri(B,C,T,S.CURTE,cc,[0,0],[rd*2,0],[rd,h]);
  z.tri(C,D,T,S.CURTE,cc,[0,0],[rs*2,0],[rs,h]);
  z.tri(D,A,T,S.CURTE,cc,[0,0],[rd*2,0],[rd,h]);
};

// ================================================ 1. Curba vestică (poza_6131)
const tveCurba={
  id:'tve_curba',
  o:[-1980.9,-136.1],
  az:158.9,
  goleste:[
    dr(-28,28,-18,-5.9),
    dr(-28,28,5.9,18)
  ],
  inloc:[],
  sol:[
    {m:'pamant',h:.06,p:dr(-27,27,-17,-6.0)},
    {m:'iarba',h:.05,p:dr(-27,27,6.0,17)}
  ],
  cladiri:[
    // Container/remorcă albă în spatele tufișurilor de pe partea stângă (est)
    {
      id:'tve_c_cont',R:[-4,6,-15.5,-11.5],H:2.55,
      per:['tab','#e6e7e3'],
      acop:[{t:'terasa',mat:'tab',c:'#d7d8d3'}]
    },
    // Magazie mică cu acoperiș de țiglă roșcată mai în spate spre sud-est
    {
      id:'tve_c_mag',R:[8,15,-16.5,-11.2],H:2.85,
      per:['ten','#c6ba9f'],
      soclu:[.35,'#7f7a70'],
      acop:[{t:'2',ax:'s',mat:'tig',c:'#a3563a',h:1.25,ov:.35}]
    }
  ],
  garduri:[
    // Gard de plasă pe partea stângă (est), păstrând >= 6.0m față de axul curbat e[37]
    {p:[[-24,-8.2],[24,-8.2]],t:'mesh',h:1.65,c:'#6d706c',pas:3.0}
  ],
  pomi:[
    // Partea stângă (est) — tufișuri și arbori în spatele gardului
    [4,-18,-10.2,72],[12,-10,-10.8,78],[5,2,-9.8,74],[12,16,-10.5,82],[4,22,-11.5,76],
    // Partea dreaptă (vest) — vegetație rară pe taluzul cu iarbă uscată
    [12,-16,10.5,82],[4,-4,11.2,74],[11,10,10.0,68],[12,20,12.0,88]
  ],
  obiecte:[
    ['tufis',-14,-9.2,30,.95,.02],
    ['tufis',-6,-8.9,85,1.05,.02],
    ['tufis',6,-9.3,120,.9,.02],
    ['tufis',14,-9.0,10,.95,.02],
    ['tufis',-10,8.8,45,.85,.02],
    ['tufis',4,8.6,140,.9,.02],
    ['tufis',18,9.2,70,.8,.02],
    ['lampa',-8,-7.8,90,1,.02]
  ],
  fire:[
    [[-18,-8.0,7.8],[8,-8.0,7.8],.55],
    [[8,-8.0,7.8],[24,-8.0,7.8],.45]
  ],
  anume({z,det,K}){
    stalpElectric(z,det,K,-18,-8.0,8.4);
    stalpElectric(z,det,K,8,-8.0,8.4);
    stalpiPlasa(det,K,-24,24,-8.2,3.2,1.65);
  }
};

// ================================================ 2. Basculanta și crângul (poza_6112 + poza_6102)
const tveCamion={
  id:'tve_camion',
  o:[-1872.0,-59.5],
  az:100.5,
  goleste:[
    dr(-30,30,-19,-5.8),
    dr(-30,30,5.8,22)
  ],
  inloc:[],
  sol:[
    {m:'pamant',h:.05,p:dr(-28,28,-17,-5.9)},
    {m:'pietris',h:.05,p:dr(-28,28,5.9,10.5)},
    {m:'pamant',h:.04,p:dr(-28,28,10.5,21)}
  ],
  garduri:[],
  pomi:[
    // Crângul des de salcâmi/tineri de pe partea dreaptă (sud) — poziții din poza_6112 și poza_6102
    [9,-22,7.6,72],[9,-15,8.2,78],[12,-9,7.4,76],[9,-2,8.5,84],[5,4,7.8,80],[9,11,8.0,74],[12,18,7.6,82],[9,24,8.4,76],
    [12,-19,12.2,88],[5,-11,13.0,92],[9,-4,12.6,84],[12,3,13.4,90],[9,10,12.8,86],[5,17,13.2,88],[12,23,12.4,82],
    [9,-14,17.2,86],[12,-6,18.0,92],[5,6,17.6,88],[9,15,17.4,90],
    // Partea stângă (nord) — arbuști și pomi de margine
    [4,-24,-9.8,76],[12,-16,-10.2,84],[5,-1,-9.5,78],[12,9,-10.4,86],[4,18,-9.8,80],[12,25,-10.8,84]
  ],
  obiecte:[
    // Basculanta mare parcată pe acostamentul nordic (d = -6.2m, clar liber față de axul e[38])
    ['camion',-7.5,-6.2,0,1.0,.02,'#e2e3df'],
    // Tufișuri de margine
    ['tufis',-20,-7.8,25,1.0,.02],
    ['tufis',4,-8.1,110,.95,.02],
    ['tufis',14,-7.9,65,1.05,.02],
    ['tufis',-18,7.2,140,.9,.02],
    ['tufis',-5,7.4,50,.85,.02],
    ['tufis',9,7.1,95,.9,.02],
    ['tufis',20,7.5,20,.85,.02]
  ],
  fire:[
    [[-22,-7.6,7.9],[6,-7.6,7.9],.55],
    [[6,-7.6,7.9],[26,-7.6,7.9],.45]
  ],
  anume({z,det,K}){
    stalpElectric(z,det,K,-22,-7.6,8.5);
    stalpElectric(z,det,K,6,-7.6,8.5);
    stalpElectric(z,det,K,26,-7.6,8.5);
  }
};

// ================================================ 3. Câmpul și duba albă (poza_5972)
const tveCamp={
  id:'tve_camp',
  o:[-1760.2,-37.0],
  az:100.4,
  goleste:[
    dr(-28,28,-18,-5.8),
    dr(-28,28,5.8,20)
  ],
  inloc:[],
  sol:[
    {m:'iarba',h:.05,p:dr(-27,27,6.0,19.5)},
    {m:'pamant',h:.05,p:dr(-27,27,-17,-6.0)}
  ],
  cladiri:[
    // Anexă/casă joasă de cărămidă-beton retrasă în spate pe partea dreaptă (sud)
    {
      id:'tve_cp_anexa',R:[2,12,13.5,18.8],H:3.0,
      per:['car','#8d7661'],
      acop:[{t:'2',ax:'s',mat:'tab',c:'#6d6a64',h:1.05,ov:.3}]
    }
  ],
  garduri:[
    // Gard de plasă de sârmă pe marginea sudică a câmpului (poza_5972)
    {p:[[-24,6.4],[24,6.4]],t:'mesh',h:1.7,c:'#6e6e68',pas:3.2}
  ],
  pomi:[
    // Partea stângă (nord) — pomi și tufișuri dese
    [5,-22,-9.6,82],[12,-12,-9.8,86],[4,0,-9.2,78],[12,14,-10.0,88],[5,22,-9.8,84],
    // Partea dreaptă (sud) — câmp deschis cu pomi rari în fundal
    [12,-16,15.5,82],[4,16,15.0,78],[5,22,10.5,86]
  ],
  obiecte:[
    // Duba albă oprită pe acostamentul nordic (poza_5972, d = -6.0m)
    ['duba',9.5,-6.0,180,1,.02,'#eef0ee'],
    ['tufis',-18,-7.8,40,1.0,.02],
    ['tufis',-4,-8.2,130,1.05,.02],
    ['tufis',18,-8.0,75,.95,.02],
    ['tufis',-8,7.6,60,.85,.02],
    ['tufis',14,7.8,145,.9,.02]
  ],
  fire:[
    [[-16,-7.2,7.8],[16,-7.2,7.8],.6]
  ],
  anume({z,det,K}){
    stalpElectric(z,det,K,-16,-7.2,8.4);
    stalpElectric(z,det,K,16,-7.2,8.4);
    stalpiPlasa(det,K,-24,24,6.4,3.2,1.7);
  }
};

// ================================================ 4. Gardul gri ondulat și poarta verde (poza_5963)
const tvePorti={
  id:'tve_porti',
  o:[-1628.7,-21.8],
  az:93.2,
  goleste:[
    dr(-26,26,-18,-5.8),
    dr(-26,26,5.8,18)
  ],
  inloc:[],
  sol:[
    {m:'pietris',h:.05,p:dr(-25,25,-12.5,-6.0)},
    {m:'pietris',h:.05,p:dr(-25,25,6.0,12.5)}
  ],
  cladiri:[
    // Anexă ascunsă parțial în vegetație în spatele gardului de nord
    {
      id:'tve_pt_casa',R:[-12,-2,-17.0,-12.0],H:3.1,
      per:['ten','#d6d2c6'],
      soclu:[.4,'#838078'],
      acop:[{t:'2',ax:'s',mat:'tab',c:'#63686c',h:1.2,ov:.35}]
    }
  ],
  garduri:[
    // Gard din tablă/zid gri deschis pe partea stângă (nord, poza_5963)
    {p:[[-22,-6.5],[4,-6.5]],t:'zid',h:2.05,c:'#c9ccc9',soclu:[.28,'#8b8e8a']},
    // Gard verde închis pe partea dreaptă (sud, poza_5963)
    {p:[[-6,6.6],[16,6.6]],t:'zid',h:1.95,c:'#293d30',soclu:[.22,'#6e726d']}
  ],
  pomi:[
    // Arbori mari și tufe în spatele ambelor garduri
    [5,-18,-10.2,86],[12,-6,-10.6,90],[4,10,-9.6,82],[12,20,-10.0,88],
    [12,-18,9.8,84],[5,-10,10.2,88],[4,6,10.0,86],[12,18,9.6,90]
  ],
  obiecte:[
    ['tufis',8,-8.0,35,1.0,.02],
    ['tufis',16,-8.2,120,1.05,.02],
    ['tufis',-14,8.0,60,.95,.02],
    ['tufis',12,8.4,15,1.0,.02],
    ['tufis',21,8.2,90,.9,.02]
  ],
  anume({z,det,K}){
    // Nervuri verticale pe gardul ondulat alb-gri de nord (poza_5963)
    const cg=rgb('#a9adab'),ng=rgb('#233429');
    for(let s=-21.5;s<=3.8;s+=.65){
      const p=K.la(s,-6.36);
      det.cutie(p[0],1.16,p[1],K.ang(0),.035,.88,.025,S.TABLA,cg);
    }
    // Șipci și poartă metalică verde închis pe partea de sud
    for(let s=-5.4;s<=15.4;s+=.8){
      const p=K.la(s,6.46);
      det.cutie(p[0],1.08,p[1],K.ang(0),.04,.85,.025,S.VOPSEA,ng);
    }
    stalpElectric(z,det,K,18,-7.2,8.3);
  }
};

// ================================================ 5. Drumul de pământ nordic (poza_6168 + poza_6188)
const tveNord={
  id:'tve_nord',
  o:[-1685.0,-189.2],
  az:278.0,
  goleste:[
    dr(-72,72,-18,-5.8),
    dr(-72,72,5.8,18)
  ],
  inloc:[],
  sol:[
    {m:'pamant',h:.05,p:dr(-70,70,-17.5,-5.9)},
    {m:'pamant',h:.05,p:dr(-70,70,5.9,17.5)}
  ],
  cladiri:[
    // Container metalic portocaliu-roșcat în spatele gardului de umbrire (poza_6188, capătul estic)
    {
      id:'tve_n_cont',R:[-60,-53,-14.8,-11.8],H:2.55,
      per:['tab','#9a4834'],
      acop:[{t:'terasa',mat:'tab',c:'#7e3c2b'}]
    }
  ],
  garduri:[
    // Gard verde închis cu plasă de umbrire la capătul estic (poza_6188)
    {p:[[-66,-6.5],[-32,-6.5]],t:'zid',h:1.85,c:'#243a2b'}
  ],
  pomi:[
    // Partea stângă (sud) la capătul vestic (poza_6168): crâng des și înalt
    [9,12,-7.8,88],[12,22,-8.2,92],[9,32,-7.5,86],[5,42,-8.0,90],[12,52,-7.6,94],[9,62,-8.2,88],
    [12,18,-12.5,96],[9,34,-12.8,92],[5,48,-12.4,94],
    // Partea stângă (sud) la capătul estic (poza_6188): tufe și pomi în spatele plasei de umbrire
    [4,-58,-9.2,78],[12,-46,-9.6,84],[5,-34,-9.4,80],[12,-18,-10.0,82],
    // Partea dreaptă (nord): teren deschis cu puțini arbuști izolați
    [4,-48,11.5,72],[12,-10,12.8,76],[4,42,13.5,74]
  ],
  firme:[
    // Panoul metalic uzat cu cadru în colțul estic-sudic (poza_6188)
    {pct:[[-50.5,-7.6],[-46.0,-7.6]],w:4.5,h:2.1,y:1.55,d:'tve_panou',dublu:1}
  ],
  obiecte:[
    // Mașină parcată în depărtare pe marginea sudică (poza_6188, d = -6.2m)
    ['sedan',-64.0,-6.2,180,1,.02,'#624d47'],
    // Tufișuri
    ['tufis',-54,-8.0,20,1.0,.02],
    ['tufis',-38,-8.2,110,1.05,.02],
    ['tufis',-24,-7.9,65,.95,.02],
    ['tufis',-44,8.6,40,1.0,.02],
    ['tufis',24,8.8,130,.9,.02],
    ['tufis',50,8.5,85,.85,.02]
  ],
  fire:[
    [[-62,-6.8,7.9],[-34,-6.8,7.9],.6],
    [[-34,-6.8,7.9],[10,-6.8,7.9],.8],
    [[10,-6.8,7.9],[56,-6.8,7.9],.8],
    [[44,7.4,7.9],[64,-7.2,7.9],.75]
  ],
  anume({z,det,K}){
    // Stâlpi electrici de beton
    stalpElectric(z,det,K,-62,-6.8,8.5);
    stalpElectric(z,det,K,-34,-6.8,8.5);
    stalpElectric(z,det,K,10,-6.8,8.5);
    stalpElectric(z,det,K,56,-6.8,8.5);
    stalpElectric(z,det,K,44,7.4,8.4);
    // Picioarele panoului metalic din poza_6188
    const p1=K.la(-50.2,-7.6),p2=K.la(-46.3,-7.6),stC=rgb('#575852');
    for(const p of[p1,p2])det.cutie(p[0],1.4,p[1],K.ang(0),.055,1.4,.055,S.VOPSEA,stC);
    // Movile de pământ/moloz pe lotul excavat de nord (poza_6168)
    movila(z,K,22,10.5,4.2,2.6,1.45,'#876348');
    movila(z,K,32,12.0,5.0,3.0,1.9,'#7d583e');
    movila(z,K,40,9.8,3.6,2.2,1.1,'#968a7a');
    // Capac rotund de canal din beton pe marginea vestică-sudică (poza_6168)
    const mh=K.la(48,-6.4);
    z.strung(mh[0],mh[1],[[.52,.02],[.52,.09],[.44,.11]],12,S.BETON,rgb('#9e9b93'));
  }
};

export const turnuVestExt=[tveCurba,tveCamion,tveCamp,tvePorti,tveNord];
