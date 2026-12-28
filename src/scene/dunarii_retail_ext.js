// Dunării Retail Ext (x = 945..1315, z = -445..-220) — după fotografii:
// 1. dr_service    (poza_7965.jpg, b[204]): service auto / spălătorie cu colț rotunjit, ușă secțională neagră cu dungă roșie, anexă albă, copertină și gard de plasă
// 2. dr_totem      (poza_7944.jpg): totemul înalt Lidl / Penny / Altex / Jysk, totemul Kaufland, insula cu bordură alb-roșie, parapet metalic și panou publicitar
// 3. dr_arch       (poza_7332.jpg): portalul arcuit de la intrarea în parcul comercial („Mulțumim pentru cumpărături. Te mai așteptăm.”), limitatoare de înălțime, bolari și STOP
// 4. dr_garaj_rosu (poza_5775.jpg, b[1816]/b[1817]): depozitul/garajul cu tablă roșie ondulată, fronton din lemn închis cu două ferestre de pod și zid tencuit gri
// 5. dr_statie_bus (poza_6451.jpg): stațiile de autobuz cu sticlă și oțel de pe Strada Dunării, pista verde de biciclete cu bolari portocalii, marcaj galben BUS și panou publicitar
import {S} from '../materiale.js';
import {DESENE,txt} from '../desene.js';

const V=S.VOPSEA,T=S.TENCUIALA,B=S.BETON,TAB=S.TABLA,L=S.LEMN;
const m=(c,k)=>[c[0]*k,c[1]*k,c[2]*k];
const r_=(x,a,b,w,h,c)=>{x.fillStyle=c;x.fillRect(a,b,w,h)};

// Helper local pentru proiectarea din coordonatele jocului (x=est, z=sud) în cadrul scenei (az=0: s=nord, d=est)
const mkM=O=>(x,z)=>[O[1]-z,x-O[0]];

// Helper: cadru orientat în coordonate lume [x,z] pornind de la un centru și o direcție (ux,uz)
const orient=(cx,cz,ux,uz)=>{
  const l=Math.hypot(ux,uz);ux/=l;uz/=l;
  const nx=-uz,nz=ux; // perpendicular dreapta
  const ang=Math.atan2(-uz,ux);
  const P=(u,v)=>[cx+ux*u+nx*v,cz+uz*u+nz*v];
  const cut=(q,u,y,v,hu,hy,hv,mat,c,o)=>{const p=P(u,v);q.cutie(p[0],y,p[1],ang,hu,hy,hv,mat,c,o)};
  return{P,cut,ang,ux,uz,nx,nz};
};

// ================================================ Desene / firme proprii (prefix dr_)
Object.assign(DESENE,{
  dr_wash_door(x,w,h){
    // Ușa secțională gri-antracit cu fâșie roșie, geamuri și pictograme de avertizare
    r_(x,0,0,w,h,'#2e3136');
    for(let i=1;i<8;i++){r_(x,0,h*i/8,w,h*.012,'#1b1d20')}
    // Fereastră orizontală sus
    for(let i=0;i<3;i++)r_(x,w*(.10+i*.28),h*.14,w*.22,h*.12,'#505b66');
    // Dungă roșie orizontală + inscripție
    r_(x,0,h*.44,w,h*.11,'#a82820');
    txt(x,'SERVICE · WASH',w*.5,h*.495,h*.068,'#f2eee8',{lat:w*.66});
    // 4 triunghiuri galbene de avertizare jos
    for(let i=0;i<4;i++){
      const cx=w*(.20+i*.20),cy=h*.79,rr=h*.075;
      x.fillStyle='#e5c224';
      x.beginPath();x.moveTo(cx,cy-rr);x.lineTo(cx+rr*.92,cy+rr*.75);x.lineTo(cx-rr*.92,cy+rr*.75);x.closePath();x.fill();
      x.strokeStyle='#1d1d1f';x.lineWidth=h*.015;x.stroke();
    }
  },
  dr_totem_pylon(x,w,h){
    // Totem vertical: LIDL / PENNY. / ALTEX / JYSK
    r_(x,0,0,w,h,'#242930');
    // 1. LIDL (0..0.28)
    r_(x,w*.04,h*.02,w*.92,h*.25,'#0050aa');
    x.fillStyle='#fff000';
    x.beginPath();x.arc(w*.5,h*.145,Math.min(w*.34,h*.105),0,Math.PI*2);x.fill();
    x.strokeStyle='#e60a14';x.lineWidth=w*.042;x.stroke();
    txt(x,'LIDL',w*.5,h*.15,h*.085,'#0050aa',{lat:w*.52});
    // 2. PENNY. (0.29..0.52)
    r_(x,w*.04,h*.29,w*.92,h*.22,'#d41c24');
    txt(x,'PENNY.',w*.5,h*.40,h*.082,'#fff000',{lat:w*.80});
    // 3. ALTEX (0.53..0.74)
    r_(x,w*.04,h*.53,w*.92,h*.20,'#f2c21a');
    txt(x,'ALTEX',w*.5,h*.63,h*.080,'#1b2230',{lat:w*.78});
    // 4. JYSK (0.75..0.97)
    r_(x,w*.04,h*.75,w*.92,h*.21,'#14428c');
    txt(x,'JYSK',w*.5,h*.855,h*.088,'#ffffff',{lat:w*.70});
  },
  dr_kauf_totem(x,w,h){
    // Totem Kaufland alb/roșu pe picior înalt
    r_(x,0,0,w,h,'#e6e4e0');
    r_(x,w*.06,h*.06,w*.88,h*.66,'#e30613');
    // Siglă simplificată Kaufland (romburi/blocuri albe în interior)
    const cx=w*.5,cy=h*.39,s=w*.22;
    x.fillStyle='#ffffff';
    r_(x,cx-s*.95,cy-s*.95,s*.82,s*.82,'#ffffff');
    r_(x,cx+s*.13,cy-s*.95,s*.82,s*.82,'#ffffff');
    r_(x,cx-s*.95,cy+s*.13,s*.82,s*.82,'#ffffff');
    r_(x,cx+s*.13,cy+s*.13,s*.82,s*.82,'#ffffff');
    txt(x,'Kaufland',w*.5,h*.84,h*.11,'#1f2124',{lat:w*.82});
  },
  dr_arch_banner(x,w,h){
    // Panoul orizontal de pe portalul arcuit al parcului comercial
    r_(x,0,0,w,h,'#4d5258');
    r_(x,0,0,w,h*.14,'#6d737a');
    r_(x,0,h*.86,w,h*.14,'#383c40');
    txt(x,'Mulțumim pentru cumpărături. Te mai așteptăm.',w*.38,h*.50,h*.36,'#f4f4f2',{lat:w*.62});
    // 3 semne circulare: 10 | 3.8m | 2.5m
    const drawSign=(cx,cy,rr,label,sub)=>{
      x.fillStyle='#f4f4f2';x.beginPath();x.arc(cx,cy,rr,0,Math.PI*2);x.fill();
      x.strokeStyle='#d42020';x.lineWidth=rr*.24;x.stroke();
      txt(x,label,cx,cy-(sub?rr*.08:0),rr*.72,'#1b1d20',{lat:rr*1.15});
      if(sub)txt(x,sub,cx,cy+rr*.42,rr*.34,'#1b1d20',{lat:rr*.85});
    };
    const rr=h*.34;
    drawSign(w*.74,h*.50,rr,'10');
    drawSign(w*.83,h*.50,rr,'3.8','m');
    drawSign(w*.92,h*.50,rr,'2.5','m');
  },
  dr_height_bar(x,w,h){
    // Bară suspendată de limitare înălțime cu dungi diagonal alb-roșu
    r_(x,0,0,w,h,'#4b4f54');
    const n=8;
    for(let i=0;i<n;i++){
      if(i%2===0){
        const x0=w*(.10+i*.10);
        x.fillStyle='#d42820';
        x.beginPath();x.moveTo(x0,0);x.lineTo(x0+w*.06,0);x.lineTo(x0+w*.03,h);x.lineTo(x0-w*.03,h);x.closePath();x.fill();
      }else{
        const x0=w*(.10+i*.10);
        x.fillStyle='#f0f0ec';
        x.beginPath();x.moveTo(x0,0);x.lineTo(x0+w*.06,0);x.lineTo(x0+w*.03,h);x.lineTo(x0-w*.03,h);x.closePath();x.fill();
      }
    }
  },
  dr_stop_sign(x,w,h){
    // Indicator octogonal STOP
    const cx=w/2,cy=h/2,rr=Math.min(w,h)*.47;
    x.fillStyle='#c81c1e';
    x.beginPath();
    for(let i=0;i<8;i++){
      const a=(i+0.5)*Math.PI/4;
      const px=cx+Math.cos(a)*rr,py=cy+Math.sin(a)*rr;
      i?x.lineTo(px,py):x.moveTo(px,py);
    }
    x.closePath();x.fill();
    x.strokeStyle='#f2f2ee';x.lineWidth=rr*.11;x.stroke();
    txt(x,'STOP',cx,cy+rr*.04,rr*.48,'#ffffff',{lat:rr*1.32});
  },
  dr_bus_mark(x,w,h){
    // Marcaj galben BUS pe asfalt
    r_(x,0,0,w,h,'rgba(0,0,0,0)');
    x.fillStyle='#dfb22a';
    x.fillRect(0,0,w,h*.08);
    x.fillRect(0,h*.92,w,h*.08);
    x.fillRect(0,0,w*.04,h);
    x.fillRect(w*.96,0,w*.04,h);
    txt(x,'BUS',w*.5,h*.52,h*.58,'#e5bb2e',{lat:w*.54});
  },
  dr_timetable(x,w,h){
    r_(x,0,0,w,h,'#e6e8ea');
    r_(x,0,0,w,h*.18,'#1c4e8a');
    txt(x,'STAȚIE BUS',w*.5,h*.09,h*.095,'#ffffff',{lat:w*.78});
    for(let i=0;i<6;i++){
      r_(x,w*.10,h*(.26+i*.11),w*.80,h*.03,'#9aa2ab');
      r_(x,w*.10,h*(.31+i*.11),w*.46,h*.02,'#c0c6cc');
    }
  }
});

// ================================================ 1. dr_service (poza_7965.jpg, b[204])
// b[204]: [(1110.2,-306.9), (1101.6,-297.8), (1120.5,-280.0), (1129.1,-289.1)], c=(1115.35,-293.45)
// Drumul de buclă e[425] trece la nord-est/sud-est la ~12m distanță -> totul rămâne strict în incintă!
const OS=[1115,-293],MS=mkM(OS);
const S_SRV=orient(1115.35,-293.45,18.9,17.8); // L=25.96m (+u spre SE), W=12.52m (+v spre SV, -v spre NE)

const dr_service={
  id:'dr_service',o:OS,az:0,
  inloc:[204],
  goleste:[
    [S_SRV.P(-14.2,-7.6),S_SRV.P(14.2,-7.6),S_SRV.P(14.2,7.6),S_SRV.P(-14.2,7.6)].map(p=>MS(...p))
  ],
  sol:[
    // Curtea pavată cu pavele gri din fața halei service/spălătorie
    {m:'pavele',h:.09,c:'#a4a29b',p:[S_SRV.P(-14.6,-7.8),S_SRV.P(14.6,-7.8),S_SRV.P(14.6,8.0),S_SRV.P(-14.6,8.0)].map(p=>MS(...p))}
  ],
  garduri:[
    // Gard jos din plasă zincată pe latura sudică / estică (inspre drumul de acces, strict departe de e[425])
    {t:'mesh',h:1.45,c:'#9ea5ab',soclu:[.20,'#bdbbb5'],p:[
      MS(...S_SRV.P(14.0,-7.4)),
      MS(...S_SRV.P(14.0,7.2)),
      MS(...S_SRV.P(3.0,7.2))
    ]}
  ],
  firme:[
    // Ușa secțională neagră cu dungă roșie orientată spre curte (+v)
    {pct:[MS(...S_SRV.P(-5.2,6.33)),MS(...S_SRV.P(-1.0,6.33))],w:4.2,h:3.1,y:.09,d:'dr_wash_door'}
  ],
  obiecte:[
    // Mașini albe parcate lângă copertina de spălătorie / service (strict în curte)
    ['hatch',...MS(...S_SRV.P(7.5,4.2)),-43,1,.09,'#e4e6e8'],
    ['sedan',...MS(...S_SRV.P(7.5,0.6)),-43,1,.09,'#d8dce0'],
    ['cos',...MS(...S_SRV.P(-7.2,6.9)),0,1,.09],
    ['tufis',...MS(...S_SRV.P(12.2,6.4)),30,.85,.09],
    ['tufis',...MS(...S_SRV.P(13.0,3.2)),90,.75,.09],
    ['tufis',...MS(...S_SRV.P(12.8,-5.5)),45,.90,.09],
    ['stalp_b',...MS(...S_SRV.P(13.6,-6.8)),0,1,.09]
  ],
  anume({z,det}){
    const ALB_GRI=[.84,.84,.82],GRI_C=[.70,.71,.70],GRI_INCH=[.23,.25,.28],ALB=[.92,.92,.90],TENT=[.90,.89,.85];
    // Corpul principal al service-ului (h=4.0m)
    S_SRV.cut(z,-2.0,2.05,0,10.6,2.0,6.25,T,ALB_GRI);
    // Atic gri-închis / șorț de tablă sus
    S_SRV.cut(z,-2.0,4.12,0,10.72,.12,6.38,V,GRI_C);
    S_SRV.cut(z,-2.0,4.26,0,10.62,.04,6.28,S.BITUM,[.85,.85,.85]);
    // Colț rotunjit/teșit simulat prin pilastru curbat la capătul de vest
    S_SRV.cut(z,-12.6,2.05,0,.35,2.0,5.6,T,ALB_GRI);
    S_SRV.cut(det,-12.85,2.05,0,.20,1.95,4.8,T,m(ALB_GRI,.96));
    // Ușa pietonală laterală stânga (-7.0)
    S_SRV.cut(det,-7.4,1.10,6.27,.55,1.05,.05,V,GRI_INCH);
    S_SRV.cut(det,-7.4,1.35,6.33,.32,.24,.02,V,[.18,.24,.30]);
    // Glaf / încadrament ușă secțională
    S_SRV.cut(det,-3.1,1.65,6.28,2.22,1.60,.08,V,[.18,.20,.23]);
    // Fereastră mică de birou în dreapta ușii secționale
    S_SRV.cut(det,1.8,2.15,6.28,1.1,.70,.05,V,[.18,.24,.30]);
    // Anexa / containerul alb modular atașat pe fațada sudică (+u=4.6..8.8)
    S_SRV.cut(z,4.8,1.65,5.0,2.5,1.58,2.15,V,ALB);
    S_SRV.cut(det,4.8,3.28,5.0,2.58,.08,2.22,V,GRI_C);
    // Unități AC montate pe peretele alb al anexei
    for(const u of[3.2,4.4])S_SRV.cut(det,u,2.55,7.26,.40,.30,.18,V,[.78,.79,.80]);
    // Copertina albă tip pavilion (tent) pe 4 picioare lângă anexă
    S_SRV.cut(z,8.2,3.15,2.4,2.85,.12,3.25,V,TENT,{jos:1});
    S_SRV.cut(z,8.2,3.42,2.4,2.30,.18,2.60,V,m(TENT,1.03));
    for(const du of[-2.6,2.6])for(const dv of[-3.0,3.0]){
      S_SRV.cut(det,8.2+du,1.58,2.4+dv,.05,1.58,.05,V,[.72,.73,.75]);
    }
    // Două ferestre tehnice sus pe latura estică (+u)
    for(const v of[-2.4,1.2])S_SRV.cut(det,8.65,2.70,v,.06,.55,.95,V,[.16,.21,.27]);
    // Coș de evacuare pe acoperiș
    const pC=S_SRV.P(-6.0,-2.0);
    z.strung(pC[0],pC[1],[[.14,4.2],[.14,5.4],[.22,5.48]],8,V,[.65,.67,.69]);
  }
};

// ================================================ 2. dr_totem (poza_7944.jpg)
// Totemul înalt Lidl / Penny / Altex / Jysk amplasat în triunghiul verde dintre e[441], e[445] și e[447]
// Verificat față de e[309] (w=6.5m, la sud-vest), e[441] (w=2.0m, la nord), e[445] (w=2.0m, la vest)
const OT=[1150,-355],MT=mkM(OT);
// ================================================ 4. dr_garaj_rosu (poza_5775.jpg, b[1816], b[1817])
// b[1816]: [(985.6,-316.9), (980.2,-321.6), (957.4,-295.4), (964.6,-289.2), (978.8,-305.4), (977.0,-307.0)]
// b[1817]: [(978.1,-322.4), (973.8,-326.3), (961.7,-312.6), (966.0,-308.8)]
const OG=[974,-306],MG=mkM(OG);
const G_SHED=orient(971.5,-305.4,22.8,-26.2); // L=34.7m de-a lungul b[1816] (+u spre SV)
const G_ANX=orient(969.9,-317.5,12.1,-13.7); // b[1817] anexă gri jos

const dr_garaj_rosu={
  id:'dr_garaj_rosu',o:OG,az:0,
  inloc:[1816,1817],
  goleste:[
    [G_SHED.P(-18.2,-5.6),G_SHED.P(18.2,-5.6),G_SHED.P(18.2,5.6),G_SHED.P(-18.2,5.6)].map(p=>MG(...p)),
    [G_ANX.P(-9.5,-3.6),G_ANX.P(9.5,-3.6),G_ANX.P(9.5,3.6),G_ANX.P(-9.5,3.6)].map(p=>MG(...p))
  ],
  garduri:[
    // Gard de tablă roșie prelungit de-a lungul marginii curții
    {t:'scanduri',h:2.1,c:'#a82b22',soclu:[.20,'#9e9b93'],p:[
      MG(...G_SHED.P(-17.8,5.1)),
      MG(...G_SHED.P(-17.8,8.5))
    ]}
  ],
  obiecte:[
    // Mașinile din fața garajului / parcării blocului (strict în afara axului e[492])
    ['hatch',...MG(...G_SHED.P(-12.5,-8.6)),132,1,.02,'#d95424'],
    ['sedan',...MG(...G_SHED.P(-4.0,-9.2)),132,1,.02,'#b8bcc0'],
    ['clio',...MG(...G_SHED.P(6.5,-9.6)),132,1,.02,'#dce0e4'],
    ['tufis',...MG(...G_ANX.P(8.6,3.8)),30,.90,.02]
  ],
  pomi:[
    [5,...MG(...G_SHED.P(-16.0,-14.5)),96],
    [4,...MG(...G_SHED.P(-8.5,-15.5)),88],
    [5,...MG(...G_SHED.P(2.0,-16.0)),94]
  ],
  anume({z,det}){
    const ROSU=[.70,.16,.13],ROSU_D=[.56,.12,.10],LEMNI=[.26,.14,.08],GRI=[.70,.68,.64],TAB_D=[.24,.24,.26];
    // 1. Volumul principal al depozitului / garajului (tencuit gri jos, tablă roșie pe laterala cu uși)
    G_SHED.cut(z,0,1.65,0,16.8,1.65,4.85,T,GRI);
    // Fațada cu tablă roșie ondulată (+v)
    G_SHED.cut(det,0,1.72,4.88,16.7,1.68,.08,TAB,ROSU);
    // Două uși mari glisante de tablă roșie cu ramă închisă
    for(const u of[-10.2,-3.8]){
      G_SHED.cut(det,u,1.52,4.96,2.15,1.48,.06,TAB,ROSU_D);
      G_SHED.cut(det,u,1.52,5.01,.05,1.48,.03,V,[.20,.16,.14]);
    }
    // Frontonul superior îmbrăcat în lemn maro închis (y=3.3..5.2m) spre stradă (-u)
    G_SHED.cut(z,-16.5,4.05,0,.35,.78,4.65,L,LEMNI);
    G_SHED.cut(z,-16.5,4.78,0,.35,.42,3.10,L,m(LEMNI,.92));
    // Două ferestre negre mici de pod pe frontonul din lemn
    for(const v of[-1.2,.6])G_SHED.cut(det,-16.88,4.18,v,.06,.42,.52,V,[.09,.10,.12]);
    // Acoperișul în două ape cu pante line din tablă închisă
    G_SHED.cut(z,0,3.88,-2.45,17.2,.08,2.65,TAB,TAB_D,{jos:1});
    G_SHED.cut(z,0,3.88,2.45,17.2,.08,2.65,TAB,TAB_D,{jos:1});
    G_SHED.cut(z,0,5.20,0,17.2,.12,1.65,TAB,m(TAB_D,.94));

    // 2. Anexa joasă tencuită gri (b[1817])
    G_ANX.cut(z,0,1.45,0,8.2,1.45,3.05,T,m(GRI,.94));
    G_ANX.cut(z,0,2.98,0,8.45,.10,3.25,TAB,m(TAB_D,1.08),{jos:1});
  }
};

// ================================================ 5. dr_statie_bus (poza_6451.jpg)
// Strada Dunării / 1 Mai la (1010.9,-231.1), axul e[312] = (1061.6,-285.1) -> (1017.4,-233.7)
// Direcția drumului u = (-0.652, 0.758) (spre NV), w=6.5m -> stațiile stau la ±9.2m pe trotuar!
const OB=[1028,-246],MB=mkM(OB);
const B_RD=orient(1036.0,-255.4,-44.2,51.4); // +u spre NV, +v spre NE, -v spre SV

const dr_statie_bus={
  id:'dr_statie_bus',o:OB,az:0,goleste:[],
  firme:[
    // Panouri orar în stațiile de autobuz
    {pct:[MB(...B_RD.P(-4.0,9.45)),MB(...B_RD.P(-3.1,9.45))],w:.90,h:1.25,y:.82,d:'dr_timetable'},
    {pct:[MB(...B_RD.P(6.0,-9.45)),MB(...B_RD.P(6.9,-9.45))],w:.90,h:1.25,y:.82,d:'dr_timetable'}
  ],
  obiecte:[
    // Bănci și coșuri de gunoi în cele două stații
    ['banca',...MB(...B_RD.P(-4.5,10.0)),-40,1,.08],
    ['cos',...MB(...B_RD.P(-1.5,9.6)),0,1,.08],
    ['banca',...MB(...B_RD.P(6.5,-10.0)),140,1,.08],
    ['cos',...MB(...B_RD.P(9.2,-9.6)),0,1,.08],
    // Mașină parcată departe de axul drumului pe trotuarul/marginea sud-vestică
    ['sedan',...MB(...B_RD.P(-16.0,-8.8)),-40,1,.05,'#c8ccd0'],
    ['tufis',...MB(...B_RD.P(-11.0,-11.2)),15,.95,.05],
    ['tufis',...MB(...B_RD.P(-8.5,-11.8)),85,.82,.05]
  ],
  pomi:[
    [5,...MB(...B_RD.P(-12.0,13.5)),102],
    [4,...MB(...B_RD.P(-2.0,14.2)),94],
    [5,...MB(...B_RD.P(8.0,14.0)),98],
    [5,...MB(...B_RD.P(14.0,-14.0)),96],
    [4,...MB(...B_RD.P(1.0,-14.5)),88]
  ],
  anume({z,det}){
    const ANTR=[.17,.19,.22],STIC=[.28,.38,.44],ALB=[.92,.92,.90],PORT=[.90,.42,.12],VERDE=[.22,.56,.34];
    // Helper construcție stație de autobuz cu sticlă și oțel
    const addShelter=(u,v,side)=>{
      const sv=v+side*.85;
      // Plafon consolă + ramă perimetrală
      B_RD.cut(z,u,2.42,v,2.35,.08,1.02,V,ANTR,{jos:1});
      // 3 stâlpi verticali în spate + 2 laterali
      for(const du of[-2.2,0,2.2])B_RD.cut(z,u+du,1.22,sv,.06,1.22,.06,V,ANTR);
      // Panouri spate de sticlă fumurie
      B_RD.cut(z,u,1.25,sv-.02*side,2.15,1.02,.03,V,STIC);
      // Panouri laterale de sticlă
      for(const du of[-2.2,2.2])B_RD.cut(det,u+du,1.25,v,.03,1.02,.82,V,STIC);
    };
    addShelter(-4.5,10.2,1); // Stația NE
    addShelter(6.5,-10.2,-1); // Stația SV

    // Pista verde de biciclete de-a lungul bordurii NE (flat la y=0.025)
    B_RD.cut(z,0,.025,6.2,28.0,.025,.85,V,VERDE);
    // Marcaj galben plat pentru alveola BUS lângă stația NE (contur galben orizontal)
    const GALB=[.88,.72,.18];
    B_RD.cut(det,-4.5,.028,4.15,5.8,.012,.12,V,GALB);
    B_RD.cut(det,-4.5,.028,5.15,5.8,.012,.12,V,GALB);
    for(const du of[-10.2,1.2])B_RD.cut(det,du,.028,4.65,.12,.012,.55,V,GALB);
    // Bolari portocalii flexibili de delimitare a pistei de biciclete
    for(let i=-5;i<=5;i++){
      const p=B_RD.P(i*4.6,5.25);
      z.strung(p[0],p[1],[[.05,0],[.04,.68]],6,V,PORT);
      z.strung(p[0],p[1],[[.048,.48],[.048,.58]],6,V,ALB);
    }

    // Panou publicitar mare alb pe stâlp pe trotuarul sud-vestic
    B_RD.cut(z,-12.5,.22,-11.5,.55,.22,.55,B,[.60,.60,.58]);
    B_RD.cut(z,-12.5,2.05,-11.5,.16,1.90,.16,V,[.48,.50,.53]);
    B_RD.cut(z,-12.5,4.90,-11.5,2.60,1.55,.12,V,ALB);
    B_RD.cut(det,-12.5,4.90,-11.5,2.68,1.62,.08,V,[.34,.36,.39]);
  }
};

export const dunariiRetailExt=[dr_service,dr_garaj_rosu,dr_statie_bus]; // dr_totem și dr_arch eliminate: dublau iesire.js/kaufland.js/bu_parcare
