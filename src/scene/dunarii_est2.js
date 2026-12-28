// Strada Dunării SE Corridor — după fotografii:
// 1. de_rompetrol (poza_7943.jpg, b[217]/b[218]): benzinăria Rompetrol — copertina portocaliu/alb, pompele, magazinul modern gri-antracit și colțul verde
// 2. de_lidl (poza_7323.jpg, b[224]): magazinul Lidl — hala gri-crem cu atic înalt, fațada vitrată, parcarea și zidul alb de sprijin spre Strada Dunării
// 3. de_strip (poza_7339.jpg, b[225]): galeria comercială Takko / Noriel / Animax / Pepco — casetele luminoase pe acoperiș, trotuar, trecere de pietoni și insula EV e-charge
// 4. de_corner (poza_2214.jpg, b[1818]/b[206]/b[207]): colțul rezidențial cu casa gri cu balcon curbat, trepte placate și gardurile de lemn de peste drum
import {S} from '../materiale.js';
import {latura} from '../fatade.js';
import {DESENE,txt} from '../desene.js';

const V=S.VOPSEA,T=S.TENCUIALA,B=S.BETON,TAB=S.TABLA;
const m=(c,k)=>[c[0]*k,c[1]*k,c[2]*k];
const r_=(x,a,b,w,h,c)=>{x.fillStyle=c;x.fillRect(a,b,w,h)};

// Helper local pentru proiectarea din coordonatele jocului (x=est, z=sud) în cadrul scenei (az=0: s=nord, d=est)
const mkM=O=>(x,z)=>[O[1]-z,x-O[0]];

// ================================================ Desene / firme proprii (prefix de_)
Object.assign(DESENE,{
  de_romp_shop(x,w,h){
    r_(x,0,0,w,h,'#343940');
    r_(x,0,h*.78,w,h*.22,'#e8651a');
    txt(x,'rompetrol',w*.34,h*.42,h*.46,'#f4f4f2',{lat:w*.54});
    // rozeta simplificată portocaliu/roșu
    const cx=w*.78,cy=h*.42,rr=h*.28;
    for(let i=0;i<10;i++){
      const a=i/10*Math.PI*2;
      x.fillStyle=i%2?'#e8651a':'#d62820';
      x.beginPath();x.arc(cx+Math.cos(a)*rr*.78,cy+Math.sin(a)*rr*.78,rr*.28,0,Math.PI*2);x.fill();
    }
  },
  de_romp_fascia(x,w,h){
    r_(x,0,0,w,h,'#e8651a');
    r_(x,0,h*.74,w,h*.26,'#d14d12');
    r_(x,0,0,w,h*.10,'#f2933a');
  },
  de_lidl_sign(x,w,h){
    r_(x,0,0,w,h,'#0050aa');
    x.fillStyle='#fff000';
    x.beginPath();x.arc(w*.5,h*.5,Math.min(w,h)*.43,0,Math.PI*2);x.fill();
    x.strokeStyle='#e60a14';x.lineWidth=Math.min(w,h)*.065;x.stroke();
    txt(x,'LIDL',w*.5,h*.52,Math.min(w,h)*.40,'#0050aa',{lat:w*.74});
  },
  de_pepco_box(x,w,h){
    r_(x,0,0,w,h,'#1a56b0');
    x.strokeStyle='#0f3d82';x.lineWidth=h*.06;x.strokeRect(h*.03,h*.03,w-h*.06,h*.94);
    txt(x,'pepco',w*.5,h*.53,h*.42,'#ffffff',{lat:w*.82});
  },
  de_animax_box(x,w,h){
    r_(x,0,0,w,h,'#34a442');
    r_(x,0,h*.72,w,h*.28,'#268432');
    txt(x,'animax',w*.5,h*.36,h*.36,'#ffffff',{lat:w*.84});
    txt(x,'Pet Shop',w*.5,h*.64,h*.17,'#e9f9d6',{lat:w*.56});
    // două siluete mici de lăbuțe
    for(const sx of[w*.36,w*.64]){
      x.fillStyle='#f6e068';
      x.beginPath();x.arc(sx,h*.85,h*.075,0,Math.PI*2);x.fill();
    }
  },
  de_animax_fascia(x,w,h){
    r_(x,0,0,w,h,'#37a944');
    txt(x,'animax',w*.5,h*.50,h*.58,'#132b16',{lat:w*.68});
    txt(x,'animax',w*.495,h*.48,h*.58,'#d7f76a',{lat:w*.68});
  },
  de_noriel_box(x,w,h){
    r_(x,0,0,w,h,'#7a2434');
    x.strokeStyle='#531622';x.lineWidth=h*.06;x.strokeRect(h*.03,h*.03,w-h*.06,h*.94);
    txt(x,'NORIEL',w*.5,h*.48,h*.30,'#f6efe2',{lat:w*.80});
    txt(x,'JUCĂRII',w*.5,h*.74,h*.14,'#f0d090',{lat:w*.50});
  },
  de_noriel_fascia(x,w,h){
    r_(x,0,0,w,h,'#e6c33b');
    r_(x,0,0,w*.18,h,'#7a2434');
    r_(x,w*.82,0,w*.18,h,'#7a2434');
    txt(x,'NORIEL',w*.5,h*.52,h*.55,'#2e1a12',{lat:w*.52});
  },
  de_takko_box(x,w,h){
    r_(x,0,0,w,h,'#dfd9ce');
    r_(x,0,h*.65,w,h*.35,'#e5c624');
    txt(x,'TAKKO',w*.5,h*.37,h*.32,'#262422',{lat:w*.80});
    txt(x,'FASHION',w*.5,h*.82,h*.18,'#262422',{lat:w*.64});
  },
  de_ev_green(x,w,h){
    r_(x,0,0,w,h,'#439a47');
    r_(x,0,0,w,h*.12,'#2d7431');
    r_(x,0,h*.82,w,h*.18,'#2d7431');
    txt(x,'ENERGIE VERDE.',w*.38,h*.28,h*.14,'#ffffff',{lat:w*.62});
    txt(x,'ȘI NATURA ÎȚI',w*.38,h*.46,h*.12,'#e9f6d4',{lat:w*.58});
    txt(x,'MULȚUMEȘTE!',w*.38,h*.64,h*.14,'#ffffff',{lat:w*.62});
    // pictogramă simplă e-charge în dreapta
    x.fillStyle='#f4f8ee';
    x.beginPath();x.arc(w*.82,h*.48,h*.22,0,Math.PI*2);x.fill();
    txt(x,'e',w*.82,h*.48,h*.26,'#2d7431',{lat:w*.18});
    txt(x,'e-charge',w*.5,h*.91,h*.10,'#d9f4cc',{lat:w*.36});
  },
  de_no_stop(x,w,h){
    const r=Math.min(w,h)*.47;
    x.fillStyle='#1d4fa8';
    x.beginPath();x.arc(w/2,h/2,r,0,Math.PI*2);x.fill();
    x.strokeStyle='#d62820';x.lineWidth=r*.22;x.stroke();
    x.lineWidth=r*.18;
    x.beginPath();x.moveTo(w/2-r*.62,h/2-r*.62);x.lineTo(w/2+r*.62,h/2+r*.62);x.stroke();
    x.beginPath();x.moveTo(w/2+r*.62,h/2-r*.62);x.lineTo(w/2-r*.62,h/2+r*.62);x.stroke();
  }
});

// Helper: desenare dreptunghi în coordonate lume [x,z] pornind de la un centru și o direcție (ux,uz)
const orient=(cx,cz,ux,uz)=>{
  const l=Math.hypot(ux,uz);ux/=l;uz/=l;
  const nx=-uz,nz=ux; // perpendicular dreapta
  const ang=Math.atan2(-uz,ux);
  const P=(u,v)=>[cx+ux*u+nx*v,cz+uz*u+nz*v];
  const cut=(q,u,y,v,hu,hy,hv,L,c,o)=>{const p=P(u,v);q.cutie(p[0],y,p[1],ang,hu,hy,hv,L,c,o)};
  return{P,cut,ang,ux,uz,nx,nz};
};

// ================================================ 1. de_rompetrol (poza_7943.jpg, b[217] & b[218])
// Strada Dunării e[311] trece pe la (1098.5,-324.4) -> (1070.0,-294.9) -> (1061.6,-285.1)
// Bucla de acces e[421]/e[425] înconjoară benzinăria; b[217] (copertina) și b[218] (magazinul) sunt strict în interior.
const OR=[1100,-285],MR=mkM(OR);
// b[217] centru=(1098.2,-279.9), lungime=21.7m pe axa (15.7,15.0), lățime=10.1m
const R_CAN=orient(1098.2,-279.9,15.7,15.0);
// b[218] centru=(1104.2,-288.2), lungime=14.8m pe axa (10.7,10.2), lățime=10.3m
const R_SHP=orient(1104.2,-288.2,10.7,10.2);

const de_rompetrol={
  id:'de_rompetrol',o:OR,az:0,
  inloc:[217,218],
  goleste:[
    // doar platforma de sub copertină și magazin (fără să taie e[421]/e[425])
    [R_CAN.P(-10.8,-5.1),R_CAN.P(10.8,-5.1),R_SHP.P(7.5,5.3),R_SHP.P(-7.5,5.3)].map(p=>MR(...p))
  ],
  sol:[
    {m:'pavele',h:.11,c:'#9b9890',p:[R_CAN.P(-11.2,-5.4),R_CAN.P(11.2,-5.4),R_SHP.P(7.8,5.6),R_SHP.P(-7.8,5.6)].map(p=>MR(...p))}
  ],
  firme:[
    // Friză portocalie pe cele 2 laturi vizibile ale copertinei
    {pct:[MR(...R_CAN.P(-10.85,5.15)),MR(...R_CAN.P(10.85,5.15))],w:21.7,h:.86,y:5.02,d:'de_romp_fascia'},
    {pct:[MR(...R_CAN.P(-10.85,-5.15)),MR(...R_CAN.P(-10.85,5.15))],w:10.3,h:.86,y:5.02,d:'de_romp_fascia'},
    {pct:[MR(...R_CAN.P(10.85,5.15)),MR(...R_CAN.P(10.85,-5.15))],w:10.3,h:.86,y:5.02,d:'de_romp_fascia'},
    // Firma Rompetrol de pe fațada magazinului gri-antracit
    {pct:[MR(...R_SHP.P(-6.6,-5.26)),MR(...R_SHP.P(3.0,-5.26))],w:9.6,h:1.05,y:3.38,d:'de_romp_shop'}
  ],
  obiecte:[
    // Mașini oprite la pompe și la magazin (strict sub copertină, departe de drumuri)
    ['sedan',...MR(...R_CAN.P(-5.2,-2.2)),-43,1,.11,'#566270'],
    ['hatch',...MR(...R_CAN.P(4.8,2.2)),-43,1,.11,'#cfd2d4'],
    ['cos',...MR(...R_SHP.P(-6.4,-5.9)),0,1,.11],
    ['cos',...MR(...R_SHP.P(6.1,-5.9)),0,1,.11],
    ['tufis',...MR(1073.5,-291.5),20,.88,.10],
    ['tufis',...MR(1069.5,-289.0),85,.78,.10]
  ],
  anume({z,det}){
    const ORANGE=[.91,.39,.10],GRI_INCH=[.22,.24,.27],GRI_MED=[.42,.44,.47],ALB=[.90,.90,.88],STIC=[.16,.21,.26];
    // 1. Copertina Rompetrol (y=4.95..5.90)
    R_CAN.cut(z,0,5.42,0,10.85,.45,5.10,V,ORANGE,{jos:1});
    R_CAN.cut(z,0,5.90,0,10.70,.05,4.95,S.BITUM,[.85,.85,.85]);
    // Plafon alb cu corpuri LED încastrate
    R_CAN.cut(z,0,4.96,0,10.50,.04,4.75,V,ALB,{jos:1});
    for(const u of[-7.2,-2.4,2.4,7.2])for(const v of[-2.2,2.2]){
      R_CAN.cut(det,u,4.92,v,.68,.02,.46,V,[1,1,.96],{jos:1});
    }
    // 4 stâlpi solizi gri-antracit cu protecție jos
    for(const u of[-6.8,6.8])for(const v of[-2.6,2.6]){
      R_CAN.cut(z,u,2.48,v,.26,2.48,.26,V,GRI_MED);
      R_CAN.cut(z,u,.42,v,.36,.42,.36,B,[.58,.58,.56]);
      R_CAN.cut(det,u,.92,v,.32,.07,.32,V,ORANGE);
    }
    // 2 insule de pompe (lungi pe u)
    for(const v of[-2.6,2.6]){
      R_CAN.cut(z,0,.18,v,8.2,.18,.68,B,[.62,.60,.57]);
      R_CAN.cut(det,0,.38,v,8.2,.03,.68,V,ORANGE);
      for(const u of[-3.6,3.6]){
        // trupul pompei
        R_CAN.cut(z,u,1.12,v,.48,.82,.26,V,ALB);
        R_CAN.cut(det,u,1.62,v,.50,.22,.28,V,ORANGE);
        R_CAN.cut(det,u,1.30,v,.40,.14,.28,V,[.09,.12,.15]);
        R_CAN.cut(det,u,.52,v,.46,.22,.27,V,GRI_INCH);
        // arc metalic / protecție laterală
        for(const s of[-.82,.82])R_CAN.cut(det,u+s,.62,v,.04,.40,.30,V,GRI_MED);
      }
    }

    // 2. Magazinul Rompetrol modern gri-antracit (b[218])
    R_SHP.cut(z,0,2.20,0,7.40,2.20,5.15,V,GRI_INCH);
    // Streșina plată ieșită în consolă spre copertină (-v)
    R_SHP.cut(z,0,4.55,-.65,7.75,.28,5.95,V,m(GRI_INCH,.86),{jos:1});
    R_SHP.cut(z,0,4.85,-.65,7.60,.04,5.80,S.BITUM,[.8,.8,.8]);
    // Bandă subțire portocalie pe colțul spre stradă
    R_SHP.cut(det,-7.42,2.25,0,.04,2.15,5.15,V,m(GRI_INCH,1.08));
    R_SHP.cut(det,-7.45,3.70,-1.8,.05,.42,2.6,V,ORANGE);
    // Vitrină amplă vitrată pe fațada spre copertină (-v)
    R_SHP.cut(z,-1.2,1.65,-5.16,5.2,1.55,.06,V,STIC);
    for(const u of[-6.4,-4.2,-2.0,0.2,2.0,4.0])R_SHP.cut(det,u,1.65,-5.22,.06,1.60,.04,V,[.12,.13,.15]);
    for(const y of[.12,3.20])R_SHP.cut(det,-1.2,y,-5.22,5.25,.06,.04,V,[.12,.13,.15]);
    // Ușa glisantă de la intrare + mâner portocaliu
    R_SHP.cut(det,1.1,1.15,-5.24,.95,1.10,.03,V,[.10,.13,.17]);
    R_SHP.cut(det,.98,1.08,-5.28,.04,.24,.02,V,ORANGE);
    R_SHP.cut(det,1.22,1.08,-5.28,.04,.24,.02,V,ORANGE);
    // Unități AC pe latura de est (+u)
    for(const v of[-1.2,1.4])R_SHP.cut(det,7.52,2.95,v,.18,.32,.44,V,[.78,.78,.76]);
  }
};

// ================================================ 2. de_lidl (poza_7323.jpg, b[224])
// b[224] marginea estică spre parcare: (1230.3,-281.5) -> (1183.6,-336.1), L=71.8m
// Drumul din parcare e[324..326] trece la ~11-14m est de perete -> păstrăm locurile de parcare strict lângă clădire!
const OL=[1195,-315],ML=mkM(OL);
const LIDL_P=[[1183.6,-336.1],[1164.3,-319.6],[1179.1,-302.4],[1174.1,-298.1],[1198.6,-269.4],[1196.9,-267.9],[1204.2,-259.3],[1230.3,-281.5]];
// Cadru aliniat pe latura principală lungă spre parcare (1183.6,-336.1 -> 1230.3,-281.5)
const L_MAIN=orient(1206.95,-308.8,46.7,54.6); // +u spre NE (de-a lungul fațadei 71.8m), -v spre interior, +v spre parcare
const L_RET=orient(1176.5,-352.0,15.5,14.5); // zidul alb scurt de sprijin de la intrare, în triunghiul liber din poza_7323.jpg

const de_lidl={
  id:'de_lidl',o:OL,az:0,
  inloc:[224],
  goleste:[
    // curățăm doar conturul Lidl și fâșia imediată de trotuar (fără e[324..326]!)
    [L_MAIN.P(-36.5,-24),L_MAIN.P(36.5,-24),L_MAIN.P(36.5,5.5),L_MAIN.P(-36.5,5.5)].map(p=>ML(...p))
  ],
  sol:[
    // trotuarul de pavele din fața magazinului Lidl
    {m:'pavele',h:.12,c:'#c2bfb8',p:[L_MAIN.P(-35.8,0),L_MAIN.P(35.8,0),L_MAIN.P(35.8,4.6),L_MAIN.P(-35.8,4.6)].map(p=>ML(...p))}
  ],
  firme:[
    // Sigla pătrată Lidl pe fațada vitrată spre parcare (+v)
    {pct:[ML(...L_MAIN.P(-31.5,1.25)),ML(...L_MAIN.P(-27.7,1.25))],w:3.8,h:3.8,y:4.1,d:'de_lidl_sign'},
    // Sigla pătrată Lidl pe timpanul de sud-vest (spre Strada Dunării / totem)
    {pct:[ML(...L_MAIN.P(-36.05,-14.5)),ML(...L_MAIN.P(-36.05,-10.7))],w:3.8,h:3.8,y:4.2,d:'de_lidl_sign'}
  ],
  obiecte:[
    // Mașini parcate paralel/perpendicular în afara drumurilor e[324..326] (la v=6.6)
    ['hatch',...ML(...L_MAIN.P(-18.0,6.6)),139,1,.02,'#26292e'],
    ['sedan',...ML(...L_MAIN.P(-11.0,6.6)),139,1,.02,'#b8bcc0'],
    ['clio',...ML(...L_MAIN.P(2.0,6.6)),139,1,.02,'#2c4b78'],
    ['suv',...ML(...L_MAIN.P(14.0,6.6)),139,1,.02,'#505458'],
    ['tufis',...ML(...L_MAIN.P(-34.2,3.4)),15,.72,.12],
    ['tufis',...ML(...L_MAIN.P(34.2,3.4)),95,.72,.12],
    ['cos',...ML(...L_MAIN.P(-25.0,3.2)),0,1,.12]
  ],
  linii:[
    // Dungi albe pentru locurile de parcare de lângă trotuar
    ...Array.from({length:12},(_,i)=>{
      const u=-26+i*4.6;
      const a=ML(...L_MAIN.P(u,4.7)),b=ML(...L_MAIN.P(u,8.7));
      return[a[0],a[1],b[0],b[1],.11,'#e6e6e2'];
    })
  ],
  anume({z,det}){
    const CREM=[.83,.82,.79],GRI=[.48,.50,.53],ANTR=[.22,.24,.26],STIC=[.18,.25,.31],ALB=[.90,.90,.87];
    // Volumul principal Lidl construit exact pe poligonul real (71.8m x 25m)
    const H=6.35;
    z.plan([LIDL_P],H+.02,S.BITUM,[.88,.88,.86]);
    LIDL_P.forEach((p,i)=>{
      const K=latura(p,LIDL_P[(i+1)%LIDL_P.length]);
      if(K.w<.5)return;
      // Perete panou sandwich gri-crem cu soclu închis și atic
      K.pan(z,0,K.w,0,0,.95,T,ANTR,ANTR);
      K.pan(z,0,K.w,0,.95,H,T,CREM,CREM);
      // Rosturi verticale discrete de panou sandwich
      for(let u=3.6;u<K.w-1;u+=3.6)K.cut(det,u,H/2,.018,.025,H/2-.1,.015,V,m(CREM,.86));
      // Bandă orizontală gri metalizat și copertină/atic
      K.cut(z,K.w/2,H-.38,.09,K.w/2+.08,.38,.12,TAB,GRI,{jos:1});
      K.cut(z,K.w/2,H+.16,.14,K.w/2+.12,.14,.16,TAB,ANTR,{jos:1});
    });

    // Aripa de intrare mai înaltă (estică / colțul de sud-vest din poza_7323.jpg)
    L_MAIN.cut(z,-26.5,4.15,-4.5,9.4,4.15,5.6,T,CREM);
    L_MAIN.cut(z,-26.5,8.42,-4.5,9.6,.22,5.8,TAB,ANTR,{jos:1});
    // Vestibulul vitrat ieșit spre parcare (+v)
    L_MAIN.cut(z,-28.0,1.95,.65,7.2,1.95,.65,V,STIC);
    L_MAIN.cut(z,-28.0,3.95,.85,7.5,.18,.95,TAB,GRI,{jos:1});
    for(let u=-35.0;u<=-21.0;u+=2.3)L_MAIN.cut(det,u,1.95,1.32,.05,1.95,.05,V,ANTR);
    // Ușa dublă automată de intrare
    L_MAIN.cut(det,-28.5,1.25,1.34,1.35,1.20,.03,V,[.10,.14,.18]);
    L_MAIN.cut(det,-28.5,2.52,1.36,1.45,.08,.04,V,[.95,.88,.12]);

    // Adăpostul pentru cărucioare lângă intrare (dreapta ușii pe fațada lungă)
    L_MAIN.cut(z,-15.5,1.18,1.55,4.4,.07,1.45,TAB,GRI,{jos:1});
    for(const u of[-19.8,-15.5,-11.2])for(const v of[.35,2.75]){
      L_MAIN.cut(det,u,1.15,v,.045,1.15,.045,V,ANTR);
    }
    L_MAIN.cut(det,-15.5,1.05,2.85,4.3,.75,.03,V,[.62,.70,.75]);

    // Zidul alb de sprijin cu balustradă și scări metalice (din dreapta poza_7323.jpg)
    // Așezat curat de-a lungul rampei fără a bloca drumul
    L_RET.cut(z,0,.95,0,7.6,.95,.32,T,ALB);
    L_RET.cut(z,0,1.94,0,7.7,.08,.38,B,[.76,.76,.74]);
    // Balustradă de protecție sus pe zidul alb
    for(const y of[2.32,2.80])L_RET.cut(det,0,y,0,7.5,.04,.04,TAB,[.78,.80,.82]);
    for(let u=-7.2;u<=7.2;u+=2.4)L_RET.cut(det,u,2.45,0,.04,.52,.04,TAB,[.58,.60,.62]);
    // Scări metalice care coboară dinspre drum spre nivelul parcării
    for(let i=0;i<7;i++){
      const y=1.65-i*.24,v=.55+i*.32;
      L_RET.cut(det,6.2,y,v,.75,.04,.16,TAB,[.55,.57,.60]);
    }
    for(const dx of[5.48,6.92])L_RET.cut(det,dx,1.45,1.5,.03,.03,1.25,TAB,[.48,.50,.52]);
  }
};

// ================================================ 3. de_strip (poza_7339.jpg, b[225])
// b[225] (hala_retail): [(1253.0,-434.2),(1236.5,-417.8),(1300.7,-353.6),(1317.2,-370.1)]
// Fațada frontală (edge 1, L=90.8m) privește spre NW (spre Kaufland b[226] și kamera poza_7339 la 1270.4,-371.7)
// Păstrăm complet liber drumul e[302] (1240.1,-407.2 -> 1297.9,-341.1) și e[330]!
const OS=[1275,-390],MS=mkM(OS);
// axa lungă de la capătul de lângă trecere (1300.7,-353.6) spre Takko (1236.5,-417.8)
// +u merge de la Pepco (1300.7,-353.6) spre Takko (1236.5,-417.8); +v iese din fațadă spre parcare/Kaufland
const S_FRONT=orient(1268.6,-385.7,64.2,64.2); // +u de la Takko (-45.4) spre Pepco (+45.4), +v spre Kaufland/parcare!
// Insula verde EV e-charge (pe partea dreaptă din poza_7339.jpg, lângă colțul sudic al b[226] Kaufland, strict în afara e[302] și e[330])
const S_EV=orient(1266.0,-357.5,6.5,6.5);

const de_strip={
  id:'de_strip',o:OS,az:0,
  inloc:[225],
  goleste:[
    [S_FRONT.P(-46,-24),S_FRONT.P(46,-24),S_FRONT.P(46,4.2),S_FRONT.P(-46,4.2)].map(p=>MS(...p))
  ],
  sol:[
    // Trotuarul pavat din fața galeriei comerciale (lățime 3.6m)
    {m:'pavele',h:.12,c:'#c9c4ba',p:[S_FRONT.P(-45.5,0),S_FRONT.P(45.5,0),S_FRONT.P(45.5,3.8),S_FRONT.P(-45.5,3.8)].map(p=>MS(...p))},
    // Fâșia verde cu bordură de beton a insulei EV e-charge
    {m:'iarba',h:.14,p:[S_EV.P(-4.6,-2.2),S_EV.P(4.6,-2.2),S_EV.P(4.6,2.2),S_EV.P(-4.6,2.2)].map(p=>MS(...p)),bord:'#dad7d0'}
  ],
  firme:[
    // 4 casete luminoase mari de pe acoperiș (ordine de la stânga la dreapta în poza_7339.jpg: Takko, Noriel, Animax, Pepco)
    {pct:[MS(...S_FRONT.P(-31.0,1.05)),MS(...S_FRONT.P(-22.2,1.05))],w:8.8,h:4.2,y:5.20,d:'de_takko_box'},
    {pct:[MS(...S_FRONT.P(-10.2,1.05)),MS(...S_FRONT.P(-1.2,1.05))],w:9.0,h:4.2,y:5.20,d:'de_noriel_box'},
    {pct:[MS(...S_FRONT.P(4.6,1.05)),MS(...S_FRONT.P(14.0,1.05))],w:9.4,h:4.4,y:5.20,d:'de_animax_box'},
    {pct:[MS(...S_FRONT.P(21.4,1.05)),MS(...S_FRONT.P(29.8,1.05))],w:8.4,h:4.0,y:5.20,d:'de_pepco_box'},
    // Fasciile colorate deasupra vitrinelor
    {pct:[MS(...S_FRONT.P(-10.6,1.38)),MS(...S_FRONT.P(-.8,1.38))],w:9.8,h:1.05,y:2.82,d:'de_noriel_fascia'},
    {pct:[MS(...S_FRONT.P(4.2,1.38)),MS(...S_FRONT.P(14.4,1.38))],w:10.2,h:1.05,y:2.82,d:'de_animax_fascia'},
    // Panoul verde EV "ENERGIE VERDE" de pe insula din dreapta poza_7339.jpg
    {pct:[MS(...S_EV.P(-2.2,.95)),MS(...S_EV.P(2.4,.95))],w:4.6,h:2.8,y:1.05,d:'de_ev_green',dublu:1},
    // Semn oprirea interzisă la colțul insulei
    {pct:[MS(...S_EV.P(-4.1,1.65)),MS(...S_EV.P(-3.4,1.65))],w:.70,h:.70,y:2.15,d:'de_no_stop',dublu:1}
  ],
  obiecte:[
    // Mașini parcate perpendicular în fața vitrinelor (strict în v=4.8..8.8, înainte de drumul e[302]!)
    ['hatch',...MS(...S_FRONT.P(-24.0,6.6)),45,1,.02,'#e8e8e6'],
    ['sedan',...MS(...S_FRONT.P(-15.5,6.6)),45,1,.02,'#5f6670'],
    ['hatch',...MS(...S_FRONT.P(-4.5,6.6)),45,1,.02,'#f0f0ee'],
    ['clio',...MS(...S_FRONT.P(6.5,6.6)),45,1,.02,'#a4b2c2'],
    ['suv',...MS(...S_FRONT.P(17.5,6.6)),45,1,.02,'#363a40'],
    ['break_',...MS(...S_FRONT.P(24.5,6.6)),45,1,.02,'#262c38'],
    // Mașină albă parcată lângă stația e-charge
    ['sedan',...MS(...S_EV.P(1.2,-4.0)),135,1,.02,'#eaebe8'],
    ['cos',...MS(...S_FRONT.P(1.8,3.2)),0,1,.12],
    ['cos',...MS(...S_FRONT.P(18.0,3.2)),0,1,.12]
  ],
  linii:[
    // Dungi albe pentru locurile de parcare din fața galeriei
    ...Array.from({length:16},(_,i)=>{
      const u=-34+i*4.6;
      const a=MS(...S_FRONT.P(u,4.0)),b=MS(...S_FRONT.P(u,8.6));
      return[a[0],a[1],b[0],b[1],.11,'#eaeae6'];
    }),
    // Trecerea de pietoni dungată din fața trecerii spre Kaufland (u=31..36)
    ...Array.from({length:6},(_,i)=>{
      const u=30.0+i*1.05;
      const a=MS(...S_FRONT.P(u,9.4)),b=MS(...S_FRONT.P(u,14.8));
      return[a[0],a[1],b[0],b[1],.48,'#ededeb'];
    })
  ],
  anume({z,det}){
    const CREM=[.86,.84,.79],ANTR=[.19,.20,.22],STIC=[.15,.20,.25],ALB=[.92,.92,.90],VERDE=[.26,.61,.28];
    // 1. Corpul principal al galeriei comerciale (90.8m x 23.3m, H=5.20m)
    S_FRONT.cut(z,0,2.60,-11.65,45.4,2.60,11.65,T,CREM);
    S_FRONT.cut(z,0,5.22,-11.65,45.3,.05,11.55,S.BITUM,[.85,.85,.85]);
    // Copertina/fascia neagră-antracit ieșită în consolă (v=0..1.45)
    S_FRONT.cut(z,0,4.05,.68,45.6,.56,.78,TAB,ANTR,{jos:1});
    // Atic crem peste copertină
    S_FRONT.cut(z,0,4.90,.35,45.5,.32,.42,T,CREM,{jos:1});
    // Bandă subțire metalică la marginea de jos a copertinei
    S_FRONT.cut(det,0,3.47,1.46,45.6,.05,.04,V,[.55,.56,.58]);

    // 2. Vitrine continue pe toată fațada frontală
    S_FRONT.cut(z,0,1.72,.04,44.4,1.70,.08,V,STIC);
    for(let u=-44.0;u<=44.0;u+=3.6){
      S_FRONT.cut(det,u,1.72,.12,.06,1.72,.06,V,ANTR);
    }
    // Zone de acces la fiecare magazin cu rame duble
    for(const u of[-26.6,-5.7,9.3,25.6]){
      S_FRONT.cut(det,u,1.18,.14,1.25,1.15,.04,V,[.09,.13,.17]);
      S_FRONT.cut(det,u,2.38,.16,1.35,.07,.05,V,[.75,.76,.78]);
    }

    // 3. Casetele 3D solide de pe acoperiș (în spatele panourilor desenate)
    const boxes=[
      [-26.6,4.45,2.10,[.86,.83,.78]],
      [-5.7,4.55,2.10,[.48,.14,.20]],
      [9.3,4.75,2.20,[.20,.64,.26]],
      [25.6,4.25,2.00,[.10,.34,.69]]
    ];
    for(const [u,hu,hy,col] of boxes){
      S_FRONT.cut(z,u,5.20+hy,.58,hu,hy,.46,V,col);
    }

    // 4. Insula verde EV e-charge (stațiile albe, cutia electrică, stâlpii panoului)
    for(const u of[-1.6,2.8]){
      S_EV.cut(z,u,.98,-.2,.22,.86,.16,V,ALB);
      S_EV.cut(det,u,1.35,-.04,.16,.28,.04,V,VERDE);
      S_EV.cut(det,u,.22,-.2,.28,.12,.22,B,[.68,.68,.66]);
    }
    // Cutia tehnică gri dintre cele două stații EV
    S_EV.cut(z,.6,.68,-.2,.52,.58,.24,V,[.74,.76,.77]);
    // Stâlpii panoului verde "ENERGIE VERDE"
    for(const u of[-1.6,1.8])S_EV.cut(det,u,1.95,.82,.07,1.95,.07,TAB,[.58,.60,.62]);
    // Stâlpul semnului oprire interzisă
    S_EV.cut(det,-3.75,1.25,1.58,.035,1.25,.035,TAB,[.55,.57,.59]);
  }
};

// ================================================ 4. de_corner (poza_2214.jpg, b[1818], b[206], b[207])
// Colțul rezidențial cu casa gri netencuită cu balcon curbat (b[1818]) și casele cu garduri de lemn (b[206]/b[207])
// Drumul e[490] trece prin (918.2,-390.6)->(1013.6,-303.4) (w=3.5m) -> strict liber!
const OC=[998,-312],MC=mkM(OC);
// b[1818] (casa gri cu balcon curbat) latura sud-estică spre stradă: (1003.9,-303.5) -> (992.7,-313.1)
const C_HOUSE=orient(998.3,-308.3,-11.2,-9.6);
// b[206] și b[207] de peste drum (garduri de lemn și frontoane de lemn maro-roșcat)
const C_OPP=orient(1013.8,-327.1,16.2,17.1);

const de_corner={
  id:'de_corner',o:OC,az:0,
  inloc:[1818,206,207],
  goleste:[
    [C_HOUSE.P(-8,-18),C_HOUSE.P(8,-18),C_HOUSE.P(8,2.2),C_HOUSE.P(-8,2.2)].map(p=>MC(...p)),
    [C_OPP.P(-12,-8),C_OPP.P(12,-8),C_OPP.P(12,6),C_OPP.P(-12,6)].map(p=>MC(...p))
  ],
  garduri:[
    // Gardul de tencuială gri cu capac de țiglă roșie și colțuri albe (b[1818])
    {t:'zid',h:1.85,c:'#a8a6a0',cap:'#8a3a26',p:[C_HOUSE.P(-7.2,2.1),C_HOUSE.P(-2.4,2.1)].map(p=>MC(...p))},
    // Gardul de lemn cu șipci de peste drum (b[206]/b[207])
    {t:'scanduri',h:1.65,c:'#7b6248',p:[C_OPP.P(-10.8,5.6),C_OPP.P(10.8,5.6)].map(p=>MC(...p))}
  ],
  obiecte:[
    ['banca',...MC(...C_OPP.P(-2.2,6.4)),135,1,.02],
    ['tufis',...MC(...C_HOUSE.P(6.6,2.8)),30,.62,.02],
    ['logan',...MC(...C_OPP.P(10.5,8.2)),-40,1,.02,'#c8cacb']
  ],
  anume({z,det,V3}){
    const GRI=[.68,.67,.64],GRI_INC=[.54,.53,.50],LEMN=[.46,.28,.16],BEJ=[.76,.67,.50],TIG=[.52,.22,.14],ALB=[.88,.87,.84];
    // 1. Casa gri cu 2 niveluri, balcon curbat/închis cu lemn și trepte placate cu gresie bej (b[1818])
    C_HOUSE.cut(z,0,3.15,-5.8,7.2,3.15,5.8,T,GRI);
    // Soclu / temelie mai închisă + trepte placate pe colțul de intrare (+u)
    C_HOUSE.cut(z,0,.45,-5.8,7.28,.45,5.88,T,GRI_INC);
    for(let i=0;i<5;i++)C_HOUSE.cut(z,-4.2,.18+i*.18,1.15-i*.28,1.55,.10,.30,T,BEJ);
    // Balconul de la etaj cu balustradă din scânduri de lemn maro
    C_HOUSE.cut(z,1.2,3.10,.55,4.2,.14,1.15,B,[.70,.69,.66],{jos:1});
    C_HOUSE.cut(z,1.2,3.72,1.58,4.15,.52,.10,V,LEMN);
    // Stâlpii balconului și logia întunecată din spate
    for(const u of[-2.8,5.2])C_HOUSE.cut(z,u,4.55,1.45,.20,1.45,.20,T,GRI);
    C_HOUSE.cut(z,1.2,4.55,-.15,3.8,1.35,.22,V,[.14,.13,.12]);
    // Ferestre termopan cu rame maro la etaj
    for(const u of[-4.6,3.8]){
      C_HOUSE.cut(det,u,4.85,.04,.95,.62,.04,V,[.12,.14,.16]);
      C_HOUSE.cut(det,u,4.85,.07,1.02,.06,.04,V,LEMN);
      C_HOUSE.cut(det,u,4.25,.07,1.02,.06,.04,V,LEMN);
    }
    // Acoperiș ușor boltit/în două ape cu pazie de lemn
    C_HOUSE.cut(z,0,6.45,-5.8,7.6,.18,6.4,TAB,[.34,.22,.16],{jos:1});
    C_HOUSE.cut(z,0,6.78,-5.8,5.4,.22,6.2,TAB,[.36,.24,.18],{jos:1});
    // Bosaje albe decorative la stâlpii gardului gri
    for(const u of[-7.2,-2.4])for(let i=0;i<7;i++){
      C_HOUSE.cut(det,u,.22+i*.25,2.14,.18,.09,.18,T,i%2?ALB:GRI);
    }

    // 2. Cele două case joase de peste drum (b[206] & b[207]) cu acoperișuri triunghiulare / fronton de lemn
    for(const [u0,col] of[[-5.2,ALB],[4.8,[.84,.80,.72]]]){
      C_OPP.cut(z,u0,1.65,-.8,4.2,1.65,4.8,T,col);
      // Acoperiș în două ape cu fronton triunghiular (cu cele 3 UV-uri obligatorii pe fiecare z.tri!)
      const pA=C_OPP.P(u0-4.6,4.2),pB=C_OPP.P(u0+4.6,4.2),pC=C_OPP.P(u0,4.2);
      const pA2=C_OPP.P(u0-4.6,-5.8),pB2=C_OPP.P(u0+4.6,-5.8),pC2=C_OPP.P(u0,-5.8);
      z.tri(V3(pA,3.3),V3(pB,3.3),V3(pC,5.45),V,u0<0?LEMN:[.36,.32,.28],[0,0],[1,0],[.5,1]);
      z.tri(V3(pB2,3.3),V3(pA2,3.3),V3(pC2,5.45),V,u0<0?LEMN:[.36,.32,.28],[0,0],[1,0],[.5,1]);
      z.quad(V3(pA,3.3),V3(pC,5.45),V3(pC2,5.45),V3(pA2,3.3),S.TIGLA2,TIG);
      z.quad(V3(pC,5.45),V3(pB,3.3),V3(pB2,3.3),V3(pC2,5.45),S.TIGLA2,TIG);
    }
  }
};

export const dunariiEst2=[de_rompetrol,de_lidl,de_strip,de_corner];
