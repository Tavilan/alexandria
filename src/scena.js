// Locurile refăcute după fotografie: fiecare e o descriere (src/scene/*.js) în cadrul lui, cu s înainte și d la dreapta, în metri.
// De aici ies clădirile, gardurile, solul, marcajele, pomii, stâlpii cu fire, mașinile și firmele, în locul celor puse de regulile orașului.
import {uita} from './memorie.js';import * as THREE from 'three';import {S,materialSimplu} from './materiale.js';import {Zidar,CS,patruApe,dreptunghi} from './oras.js';import {latura,gol,pv,aer,corp,PELAT} from './fatade.js';import {taie} from './vitrina.js';import {deseneaza} from './desene.js';import './desene_padure.js';import {texturaPiatra,texturaSindrila} from './piatra.js';
import {case_} from './scene/case.js';import {blocuri} from './scene/blocuri.js';import {padure} from './scene/padure.js';import {padureCladiri} from './scene/padure_cladiri.js';import {padureTeren} from './scene/padure_teren.js';import {centru} from './scene/centru.js';import {magazine1,magazine2,magazine3} from './scene/magazine.js';import {dunarii1,dunarii2} from './scene/dunarii.js';import {liceu} from './scene/liceu.js';import './desene_magazine.js';
export const SCENE=[case_,blocuri,padure,padureCladiri,padureTeren,centru,magazine1,magazine2,magazine3,dunarii1,dunarii2,liceu];
import {spital} from './scene/spital.js';SCENE.push(spital);
import {iesire} from './scene/iesire.js';SCENE.push(iesire);
import {cimitir,insula} from './scene/cimitir.js';SCENE.push(cimitir,insula);
import {petromar,spalatorie} from './scene/dunarii_sud.js';import {dunariiNord} from './scene/dunarii_nord.js';SCENE.push(petromar,spalatorie,dunariiNord);
import {garaZona} from './scene/gara.js';SCENE.push(garaZona);
import {autogara} from './scene/autogara.js';SCENE.push(autogara);
import {unuMai} from './scene/unu_mai.js';import {kauflandZona} from './scene/kaufland.js';SCENE.push(unuMai,kauflandZona);
import {ghica} from './scene/ghica.js';SCENE.push(...ghica);
import {cuza} from './scene/cuza.js';SCENE.push(...cuza);
import {negruVoda} from './scene/negru_voda.js';SCENE.push(...negruVoda);
import {mircea} from './scene/mircea.js';SCENE.push(...mircea);
import {horea} from './scene/horea.js';SCENE.push(...horea);
import {agricultori} from './scene/agricultori.js';SCENE.push(...agricultori);
import {creanga} from './scene/creanga.js';SCENE.push(...creanga);
import {o1907} from './scene/o1907.js';SCENE.push(...o1907);
import {tudor} from './scene/tudor.js';SCENE.push(...tudor);
import {golesti} from './scene/golesti.js';SCENE.push(...golesti);
import {filipescu} from './scene/filipescu.js';SCENE.push(...filipescu);
import {balcescu} from './scene/balcescu.js';SCENE.push(...balcescu);
import {antonescu} from './scene/antonescu.js';SCENE.push(...antonescu);
import {decembrie} from './scene/decembrie.js';SCENE.push(...decembrie);
import {decembrie2} from './scene/decembrie2.js';SCENE.push(...decembrie2);
import {brancoveanuEst} from './scene/brancoveanu_est.js';SCENE.push(...brancoveanuEst);
import {brancoveanuVest} from './scene/brancoveanu_vest.js';SCENE.push(...brancoveanuVest);
import {kogalniceanu} from './scene/kogalniceanu.js';SCENE.push(...kogalniceanu);
import {kogalniceanuSud} from './scene/kogalniceanu_sud.js';SCENE.push(...kogalniceanuSud);
import {vedea} from './scene/vedea.js';SCENE.push(...vedea);
import {unirii} from './scene/unirii.js';SCENE.push(...unirii);
import {aviator} from './scene/aviator.js';SCENE.push(...aviator);
import {mestesugari} from './scene/mestesugari.js';SCENE.push(...mestesugari);
import {abatorului} from './scene/abatorului.js';SCENE.push(...abatorului);
import {mai_est} from './scene/mai_est.js';SCENE.push(...mai_est);
import {mai_vest} from './scene/mai_vest.js';SCENE.push(...mai_vest);
import {stanca} from './scene/stanca.js';SCENE.push(...stanca);
import {fabricii} from './scene/fabricii.js';SCENE.push(...fabricii);
import {bucuresti} from './scene/bucuresti.js';SCENE.push(...bucuresti);
import {maiBlocuri} from './scene/mai_blocuri.js';SCENE.push(...maiBlocuri);
import {dunariiVest} from './scene/dunarii_vest.js';SCENE.push(...dunariiVest);
import {dunariiGaraje} from './scene/dunarii_garaje.js';SCENE.push(...dunariiGaraje);
import {turnuMagurele} from './scene/turnu_magurele.js';SCENE.push(...turnuMagurele);
import {stancaSud} from './scene/stanca_sud.js';SCENE.push(...stancaSud);
import {mihaiViteazul} from './scene/mihai_viteazul.js';SCENE.push(...mihaiViteazul);
import {libertatiiVest} from './scene/libertatii_vest.js';SCENE.push(...libertatiiVest);
import {pitestiCasa} from './scene/pitesti_casa.js';SCENE.push(...pitestiCasa);
import {pitestiRar} from './scene/pitesti_rar.js';SCENE.push(...pitestiRar);
import {pitestiMijloc} from './scene/pitesti_mijloc.js';SCENE.push(...pitestiMijloc);
import {pitestiGiratoriu} from './scene/pitesti_giratoriu.js';SCENE.push(...pitestiGiratoriu);
import {dunariiEst2} from './scene/dunarii_est2.js';SCENE.push(...dunariiEst2);
import {sudEst} from './scene/sud_est.js';SCENE.push(...sudEst);
import {bucurestiSud} from './scene/bucuresti_sud.js';SCENE.push(...bucurestiSud);
import {ghicaExt} from './scene/ghica_ext.js';SCENE.push(...ghicaExt);
import {carpatiVest} from './scene/carpati_vest.js';SCENE.push(...carpatiVest);
import {lalelelor} from './scene/lalelelor.js';SCENE.push(...lalelelor);
import {centruNordEst} from './scene/centru_nord_est.js';SCENE.push(...centruNordEst);
import {centruEstNord} from './scene/centru_est_nord.js';SCENE.push(...centruEstNord);
import {centruSudVest} from './scene/centru_sud_vest.js';SCENE.push(...centruSudVest);
import {dunariiRetailExt} from './scene/dunarii_retail_ext.js';SCENE.push(...dunariiRetailExt);
import {carpatiNordVest} from './scene/carpati_nord_vest.js';SCENE.push(...carpatiNordVest);
import {rosioriNord} from './scene/rosiori_nord.js';SCENE.push(...rosioriNord);
import {rosioriMijloc} from './scene/rosiori_mijloc.js';SCENE.push(...rosioriMijloc);
import {turnuVestExt} from './scene/turnu_vest_ext.js';SCENE.push(...turnuVestExt);
import {turnuNordExt} from './scene/turnu_nord_ext.js';SCENE.push(...turnuNordExt);
import {sudVestGara} from './scene/sud_vest_gara.js';SCENE.push(...sudVestGara);
import {centuraEst} from './scene/centura_est.js';SCENE.push(...centuraEst);
import {nordInterior} from './scene/nord_interior.js';SCENE.push(...nordInterior);
import {peco} from './scene/peco.js';SCENE.push(peco);
import {catedralaParc} from './scene/catedrala.js';import {capela} from './scene/capela.js';SCENE.push(catedralaParc,capela);
import {civic} from './scene/civic.js';SCENE.push(civic);
import {finante} from './scene/finante.js';SCENE.push(finante);
import {brancoveanu_a,brancoveanu_b,brancoveanu_c} from './scene/brancoveanu.js';SCENE.push(brancoveanu_a,brancoveanu_b,brancoveanu_c);
import {dunarii_a,dunarii_b,dunarii_c,dunarii_d} from './scene/dunarii_centru.js';SCENE.push(dunarii_a,dunarii_b,dunarii_c,dunarii_d);
import {dunarii_e,dunarii_f} from './scene/dunarii_parc.js';SCENE.push(dunarii_e,dunarii_f);
import {telecom} from './scene/telecom.js';SCENE.push(telecom);
import {manastire} from './scene/manastire.js';import {scoala} from './scene/scoala.js';SCENE.push(manastire,scoala);
import {curte} from './scene/curte.js';SCENE.push(curte);
import {curte2} from './scene/curte2.js';SCENE.push(curte2);
import {scoalab} from './scene/scoalab.js';SCENE.push(scoalab);
import {brancov} from './scene/brancov.js';SCENE.push(brancov);
import {colt_br} from './scene/colt_br.js';SCENE.push(colt_br);
import {colt_dom} from './scene/colt_dom.js';SCENE.push(colt_dom);
import {pompieri} from './scene/pompieri.js';SCENE.push(pompieri);
import {carpati_bloc} from './scene/carpati_bloc.js';SCENE.push(carpati_bloc);
import {burnas} from './scene/burnas.js';SCENE.push(burnas);
import {venus_fata} from './scene/venus_fata.js';SCENE.push(venus_fata);
import {platani,platani2,gradinita} from './scene/platani.js';import {colt_carpati} from './scene/colt_carpati.js';SCENE.push(platani,platani2,gradinita,colt_carpati);
import {colfescu} from './scene/colfescu.js';SCENE.push(colfescu);import {colfescu_nord} from './scene/colfescu_nord.js';SCENE.push(colfescu_nord);import {spate_colfescu} from './scene/spate_colfescu.js';SCENE.push(spate_colfescu);import {libertatii_nord} from './scene/libertatii_nord.js';SCENE.push(libertatii_nord);import {colt_doipasi} from './scene/colt_doipasi.js';SCENE.push(colt_doipasi);import {colt_plopi} from './scene/colt_plopi.js';SCENE.push(colt_plopi);import {biserica_alba,bulevard_sud} from './scene/biserica_alba.js';SCENE.push(biserica_alba,bulevard_sud);import {bulevard_est,bulevard_est2,bulevard_est3,bulevard_est4,bulevard_est5,bulevard_est6,bulevard_est7,bulevard_est8,bulevard_est9,bulevard_est10,bulevard_est11} from './scene/bulevard_est.js';SCENE.push(bulevard_est,bulevard_est2,bulevard_est3,bulevard_est4,bulevard_est5,bulevard_est6,bulevard_est7,bulevard_est8,bulevard_est9,bulevard_est10,bulevard_est11);import {bulevard_capat,bulevard_colt} from './scene/bulevard_capat.js';SCENE.push(bulevard_capat,bulevard_colt);import {penny_strada,penny_birouri} from './scene/penny_strada.js';SCENE.push(penny_strada,penny_birouri);import {prelungire,prelungire2,prelungire_casa} from './scene/prelungire.js';SCENE.push(prelungire,prelungire2,prelungire_casa);import {ok_garaje} from './scene/ok_garaje.js';SCENE.push(ok_garaje);import {clinica} from './scene/clinica.js';SCENE.push(clinica);import {adormirea} from './scene/adormirea.js';SCENE.push(adormirea);
import {careu_est} from './scene/careu_est.js';SCENE.push(careu_est);
import {careu_sud} from './scene/careu_sud.js';SCENE.push(careu_sud);
import {careu} from './scene/careu.js';SCENE.push(careu);
import {venus_spate} from './scene/venus_spate.js';SCENE.push(venus_spate);
import {bloc_lung} from './scene/bloc_lung.js';SCENE.push(bloc_lung);
import {stadionScena} from './scene/stadion.js';SCENE.push(stadionScena);
const V3=(p,y)=>new THREE.Vector3(p[0],y,p[1]),cul=new Map();
export const hex=h=>{if(typeof h!=='string')return h;let c=cul.get(h);if(!c){const q=new THREE.Color(h);cul.set(h,c=[q.r,q.g,q.b])}return c};
const m=(c,k)=>hex(c).map(v=>v*k),inP=(P,x,y)=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++)if((P[i][1]>y)!==(P[j][1]>y)&&x<(P[j][0]-P[i][0])*(y-P[i][1])/(P[j][1]-P[i][1])+P[i][0])c=!c;return c};
const alea=n=>{let a=(n*2654435761)>>>0;return()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
// culorile cerute sunt cele văzute; texturile au deja culoarea lor, așa că se împarte la media fiecăreia
const MEDIE={[S.BETON]:[.55,.53,.49],[S.TABLA]:[.60,.60,.60],[S.TIGLA2]:[.42,.13,.06],[S.TIGLA]:[.42,.13,.06],[S.PIATRA]:[.62,.60,.56],[S.CURTE]:[.52,.42,.32],[S.ASFALT]:[.24,.24,.24],[S.PIETRIS]:[.31,.20,.11]};
export const vop=(L,c)=>{const M=MEDIE[L],h=hex(c);return M?h.map((v,i)=>Math.min(3,v/M[i])):h};
class Cadru{constructor(o,az){const A=az*Math.PI/180;this.o=o;this.S=Math.sin(A);this.C=Math.cos(A);this.az=az}
  la(s,d){return[this.o[0]+s*this.S+d*this.C,this.o[1]-s*this.C+d*this.S]}
  // direcția u (grade, spre dreapta față de înainte) ca rotație three.js pentru un obiect lung pe x
  ang(u=0){return(90-this.az-u)*Math.PI/180}
  sub(s,d,g){return new Cadru(this.la(s,d),this.az+g)}}
const AUTO=/^(logan|hatch|clio|suv|suvm|break_|sedan|lux|coupe|c1310|matiz|furgon|duba|camion)$/,MOB=new Map(),mu_=[];export const scena={mu:mu_,mob:MOB,fara:new Set()};
const dala=(x,z)=>Math.floor(x/CS)+','+Math.floor(-z/CS);
export const inScena=(x,z)=>{for(const q of SCENE)if(Math.hypot(x-q.o[0],z-q.o[1])<q.R)for(const P of q.Pg)if(inP(P,x,z))return q;return null};
export function pregateste(D){for(const q of SCENE)q.harta?.(D);for(const q of SCENE){const K=q.K=new Cadru(q.o,q.az);q.Pg=q.goleste.map(P=>P.map(p=>K.la(...p)));q.R=Math.max(...q.Pg.flat().map(p=>Math.hypot(p[0]-q.o[0],p[1]-q.o[1])))+5;for(const f of q.faraFirme||[])scena.fara.add(f);
    for(const i of q.inloc||[]){corp[i]=()=>{};D.b[i][5]=[D.b[i][5][0],D.b[i][5][1],1,0,0,1]}for(const [i,v] of Object.entries(q.schimba||{}))Object.assign(D.b[i],v);for(const i in q.laturi||{})PELAT[i]=q.laturi[i]}
  const afara=(a,b)=>!inScena(a/10,-b/10);D.tr=D.tr.filter(t=>afara(t[0],t[1]));D.f=D.f.filter(f=>afara((f[0]+f[2])/2,(f[1]+f[3])/2));for(const n of['pk','gv','cp','fe','x','gp'])if(D[n])D[n]=D[n].filter(p=>afara(p[0],p[1]));
  for(const q of SCENE){const K=q.K;for(const [tip,s,d,mar,v] of q.pomi||[]){const [x,z]=K.la(s,d);D.tr.push([Math.round(x*10),Math.round(-z*10),tip,mar,v??0,1])}
    for(const [c,s,d,y] of q.lumini||[]){const [x,z]=(c?K.sub(...c):K).la(s,d),k=dala(x,z);(MOB.get(k)||MOB.set(k,[]).get(k)).push({t:'lumina',x,z,a:0,s:1,h:0,sus:y,y:0,lot:1})}
    for(const [t,s,d,u=0,sc=1,h=0,c] of q.obiecte||[]){const [x,z]=K.la(s,d),k=dala(x,z);(MOB.get(k)||MOB.set(k,[]).get(k)).push({t,x,z,a:K.ang(u)+(AUTO.test(t)?Math.PI:0),s:sc,h,c:c?new THREE.Color(c):undefined,y:0,lot:1})}
    const mu=(k,a,b)=>mu_.push([k.la(...a),k.la(...b)]);for(const c of q.cladiri||[]){const k=c.cadru?K.sub(...c.cadru):K;c.k=k;if(c.R){const [a,b,e,f]=c.R;c.P=[[a,e],[a,f],[b,f],[b,e]]}if(!c.sus)c.P.forEach((p,i)=>mu(k,p,c.P[(i+1)%c.P.length]))}
    // colțuri de zid fără clădire anume: [s0, s1, d0, d1]
    for(const [a,b,e,f] of q.ziduri||[]){const P=[[a,e],[b,e],[b,f],[a,f]];P.forEach((p,i)=>mu(K,p,P[(i+1)%4]))}
    for(const g of q.garduri||[]){const k=g.cadru?K.sub(...g.cadru):K;g.k=k;for(let i=0;i+1<g.p.length;i++)mu(k,g.p[i],g.p[i+1])}
    // solul schimbat, tăiat pe dale; iarba de sub el dispare
    q.solPe=new Map();for(const g of q.sol||[]){const k=g.cadru?K.sub(...g.cadru):K,W=g.p.map(p=>k.la(...p)),X=W.map(p=>p[0]),Z=W.map(p=>p[1]);g.W=W;for(let i=Math.floor(Math.min(...X)/CS);i<=Math.floor(Math.max(...X)/CS);i++)for(let j=Math.floor(-Math.max(...Z)/CS);j<=Math.floor(-Math.min(...Z)/CS);j++){const T=i+','+j;(q.solPe.get(T)||q.solPe.set(T,[]).get(T)).push(g)}}}
  return scena}
// în scenele cu `faraFise`, gardurile din fișe nu se mai pun: sunt desenate în scenă
export const faraFise=(x,z)=>SCENE.some(q=>q.faraFise&&q.Pg?.some(P=>inP(P,x,z)));
// scenele cu `faraStalpi:[d0,d1]` își pun singure stâlpii între cele două capete de stradă, unde sunt în fotografii
export const faraStalpi=(x,z)=>SCENE.some(q=>{if(!q.faraStalpi||!q.K||Math.hypot(x-q.o[0],z-q.o[1])>40)return false;const [a,b]=q.faraStalpi;q.Ps??=[[-9,a],[12,a],[12,b],[-9,b]].map(p=>q.K.la(...p));return inP(q.Ps,x,z)});
export const mascaSol=(k,f)=>{for(const q of SCENE)for(const g of q.solPe.get(k)||[])f(g.W,g.m==='iarba'?'#a00':'#000')};
// înălțimea la care se calcă pe solul schimbat
export function sol(x,z){let h;for(const q of SCENE)if(Math.hypot(x-q.o[0],z-q.o[1])<q.R&&q.Pg.some(P=>inP(P,x,z)))for(const g of q.sol||[])if(inP(g.W,x,z))h=g.h;return h}
// ------------------------------------------------ piesele
const SOL={asfalt:[S.ASFALT,'#77757a'],asfalt_vechi:[S.ASFALT,'#85807a'],beton:[S.BETON,'#b9b6ae'],pamant:[S.CURTE,'#64594f'],iarba:[S.IARBA,null],pavele:[S.PAVELE,null],romb:[S.PAVELE,null],pietris:[S.PIETRIS,null]};
// perete cu goluri: fiecare fâșie dintre două margini de gol se umple numai unde e zid
export function zidGol(z,K,y0,y1,L,c,G,u0=0,u1=K.w,n=0){const X=[u0,u1];for(const g of G)for(const u of[g[0],g[1]])if(u>u0&&u<u1)X.push(u);X.sort((a,b)=>a-b);const cj=m(c,.86),mij=Math.min(y1,y0+1.1);const pl=(a,b,ya,yb)=>{if(yb-ya<.01)return;if(ya<mij&&yb>mij){K.pan(z,a,b,n,ya,mij,L,cj,c,undefined,ya);K.pan(z,a,b,n,mij,yb,L,c,c,undefined,mij)}else K.pan(z,a,b,n,ya,yb,L,ya<mij?cj:c,c,undefined,ya)};
  for(let i=0;i<X.length-1;i++){const a=X[i],b=X[i+1];if(b-a<.004)continue;const q=(a+b)/2,V=G.filter(g=>g[0]<q&&g[1]>q).sort((p,r)=>p[2]-r[2]);let y=y0;for(const g of V){pl(a,b,y,Math.max(y,g[2]));y=Math.max(y,g[3])}pl(a,b,y,y1)}}
// fereastra: gol adevărat, geam cu cameră în spate și tâmplărie de culoarea cerută
export function geam(z,det,K,[u0,u1,y0,y1,o={}],per){const ad=o.ad??.14,n=o.n||0,t=hex(o.c||'#e9e9e6'),w=u1-u0,h=y1-y0,um=(u0+u1)/2,f=o.f??.045;gol(z,det,K,u0,u1,y0,y1,n,per,()=>o.sem??(o.vechi?.12:.5+((u0*7.3+y0*3.1)%1+1)%1*.45),{ad,pervaz:o.pervaz});if(o.vit)K.pan(z,u0,u1,n-ad+.012,y0,y1,S.VOPSEA,[1,1,1],[1,1,1],[3,1,0,((u0*3.7+y0)%1+1)%1],.28);const a=-ad+n+.02;
  for(const u of[u0+f/2,u1-f/2])K.cut(det,u,(y0+y1)/2,a,f/2+.012,h/2,.022,S.VOPSEA,t);for(const y of[y0+f/2,y1-f/2])K.cut(det,um,y,a,w/2,f/2+.012,.022,S.VOPSEA,t);const N=o.canat??(w>1.7?3:w>.95?2:1);for(let i=1;i<N;i++)K.cut(det,u0+w*i/N,(y0+y1)/2,a,.032,h/2,.026,S.VOPSEA,t);if(o.sus)K.cut(det,um,y1-o.sus,a,w/2,.035,.03,S.VOPSEA,t);
  if(o.arc){// colțurile pline de deasupra arcului
    const R=w/2,yc=y1-R,k=9;for(let i=0;i<k;i++)for(const e of[-1,1]){const x0=R*i/k,x1=R*(i+1)/k,q0=yc+Math.sqrt(Math.max(0,R*R-x0*x0)),q1=yc+Math.sqrt(Math.max(0,R*R-x1*x1)),A=e<0?[um-x1,um-x0,q1,q0]:[um+x0,um+x1,q0,q1],p=(u,y)=>V3(K.p(u,n-.01),y);z.quad(p(A[0],A[2]),p(A[1],A[3]),p(A[1],y1+.01),p(A[0],y1+.01),o.arcL??S.TENCUIALA,per)}
    if(o.ancadr){const N=12,g=o.ancL||.17;for(let i=0;i<N;i++){const b=(i+.5)/N*Math.PI;const x=um-Math.cos(b)*(R+g/2),y=yc+Math.sin(b)*(R+g/2),[X,Z]=K.p(x,n+.05),s=Math.sin(b),c=Math.cos(b),hl=(R+g)*Math.PI/N/2+.01,q=(r,l,nn)=>{const uu=x-c*r+s*l,yy=y+s*r+c*l,e=K.p(uu,n+nn);return new THREE.Vector3(e[0],yy,e[1])};z.quad(q(-g/2,-hl,.09),q(-g/2,hl,.09),q(g/2,hl,.09),q(g/2,-hl,.09),S.VOPSEA,m(o.ancadr,o.neted?1:.85+.3*((i*7)%5)/5));det.quad(q(g/2,-hl,.09),q(g/2,hl,.09),q(g/2,hl,0),q(g/2,-hl,0),S.VOPSEA,m(o.ancadr,.8));det.quad(q(-g/2,hl,.09),q(-g/2,-hl,.09),q(-g/2,-hl,-.1),q(-g/2,hl,-.1),S.VOPSEA,m(o.ancadr,.6))}
      for(const e of[u0-g/2,u1+g/2])for(let y=y0;y<yc-.02;y+=.24)K.cut(z,e,Math.min(yc,y+.115),n+.04,g/2,o.neted?.125:.11,.05,S.VOPSEA,m(o.ancadr,o.neted?1:.85+.3*((y*37)%1)));K.cut(z,um,y0-.09,n+.09,w/2+.28,.075,.13,S.VOPSEA,hex(o.ancadr))}}}
// ușa: ramă, foaie plină jos și geam sus, treaptă
function usa(z,det,K,[u0,u1,y0,y1,o={}],per){const um=(u0+u1)/2,w=u1-u0,c=hex(o.c||'#6b4a33'),n=-(o.ad??.12),J=(u,y,hu,hy,k=1,nn=.03)=>K.cut(det,u,y,n+nn,hu,hy,.03,S.VOPSEA,m(c,k));gol(z,det,K,u0,u1,y0,y1,0,per,()=>.7,{ad:o.ad??.12,pervaz:0});const N=o.canat||1;for(let i=0;i<N;i++){const a=u0+w*i/N,b=u0+w*(i+1)/N,q=(a+b)/2,l=b-a;for(const u of[a+.05,b-.05])J(u,(y0+y1)/2,.055,(y1-y0)/2);for(const y of[y0+.05,y1-.05])J(q,y,l/2,.055);const g=o.geam??.45,yg=y0+(y1-y0)*(1-g);if(g<1){J(q,(y0+yg)/2,l/2-.04,(yg-y0)/2,.92,.015);for(let e=a+.2;e<b-.1;e+=.14)J(e,(y0+yg)/2,.004,(yg-y0)/2-.05,.5,.05)}if(o.supr)J(q,y1-o.supr,l/2,.05)}K.cut(det,u1-.14-(N>1?w/2-.06:0),y0+1.02,n+.07,.012,.08,.03,S.VOPSEA,[.55,.55,.52])}
const mat1=t=>({ten:S.TENCUIALA,car:S.CARAMIDA,bet:S.BETON,pia:S.PIATRA,tab:S.TABLA,vop:S.VOPSEA,tig:S.TIGLA2,tigv:S.TIGLA_V,dal:S.DALE})[t]??S.VOPSEA;
// materialele cu desen propriu primesc un acumulator al lor
const PROPRII={piatra:1,bolovani:1,sindrila:1};
function cladire(c,z,det,Z){const k=c.k,P=c.P.map(p=>k.la(...p)),n=P.length,y0=c.y0||0,[tm,cm]=c.per||['ten','#d8d0c0'];
  for(let i=0;i<n;i++){const K=latura(P[i],P[(i+1)%n]),E=c.lat?.[i]||{},[tl,cl]=E.per||[tm,cm],pro=PROPRII[tl],zz=pro?Z[tl]:z,L=pro?0:mat1(tl),cc=pro?hex(cl):vop(L,cl),H=E.H||c.H,G=E.goluri||[],per=pro?[.40,.38,.35]:cc;if(E.fara)continue;let y=y0;if(c.soclu){const [h,cs,ts='bet']=c.soclu,ps=PROPRII[ts],Ls=ps?0:mat1(ts),zs=ps?Z[ts]:z,q=ps?hex(cs):vop(Ls,cs),n=c.socluN??.05;zidGol(zs,K,y0,h,Ls,q,G.filter(g=>g[2]<h),-n,K.w+n,n);zs.quad(V3(K.p(-n,n),h),V3(K.p(K.w+n,n),h),V3(K.p(K.w+n,-.04),h),V3(K.p(-n,-.04),h),Ls,m(q,1.08));y=h}
    zidGol(zz,K,y,H,L,cc,G);for(const g of G){const t=g[5]||'g';if(t==='u')usa(z,det,K,g,per);else if(t==='g')geam(z,det,K,g,per);else if(t==='gol')gol(z,det,K,g[0],g[1],g[2],g[3],0,per,()=>.6,{ad:g[4]?.ad??.3,pervaz:0})}
    for(const [u,yy,nn,hu,hy,hn,t,cu,o] of E.cutii||[]){const pr=PROPRII[t],L=pr?0:mat1(t),q=pr?hex(cu):vop(L,cu);K.cut(pr?Z[t]:hu*hy>.3?z:det,u,yy,nn,hu,hy,hn,L,q,o||{jos:1})}
    for(const [u,yy,nn] of E.aer||[])aer(z,det,K,u,yy,nn||0,alea((u*31+yy*7)|0));
    if(E.sipci){const [u0,u1,ya,yb,pas,g,cu,nn=.03]=E.sipci;let j=0;for(let u=u0+pas/2;u<u1;u+=pas,j++)K.cut(z,u,(ya+yb)/2,nn+g,(pas*.62)/2,(yb-ya)/2,g,S.VOPSEA,m(cu,.8+.4*((j*13)%7)/7),{jos:1})}}
  for(const a of c.acop||[c.acop0||{t:'terasa'}])acoperis(a,c,k,P,z,det,Z)}
function acoperis(a,c,k,P,z,det,Z){const y=a.y??c.H,pro=PROPRII[a.mat],zz=pro?Z[a.mat]:z,L=pro?0:mat1(a.mat||'tab'),cc=pro?hex(a.c||'#ffffff'):vop(L,a.c||'#9aa0a2');
  if(a.t==='terasa'){z.plan([P],y+.02,S.BITUM,[1.2,1.2,1.2]);if(a.atic){const n=P.length;for(let i=0;i<n;i++){const p=P[i],q=P[(i+1)%n];z.perete(p[0],p[1],q[0],q[1],y,y+a.atic,mat1(a.am||'ten'),vop(mat1(a.am||'ten'),a.ac||'#d0c8b8'));z.perete(q[0],q[1],p[0],p[1],y,y+a.atic,S.BETON,[1,1,1])}}return}
  const [s0,s1,d0,d1]=a.R||c.R,p=(s,d,h)=>V3(k.la(s,d),h),ov=a.ov??.4;
  if(a.t==='sopron'){// o singură apă: latura joasă e `jos` (0..3, ca la pereți), urcă h
    const S0=s0-ov,S1=s1+ov,D0=d0-ov,D1=d1+ov,Q=[[[S0,D0],[S0,D1],[S1,D1],[S1,D0]],[[S0,D1],[S1,D1],[S1,D0],[S0,D0]],[[S1,D1],[S1,D0],[S0,D0],[S0,D1]],[[S1,D0],[S0,D0],[S0,D1],[S1,D1]]][a.jos],ys=y+a.h;const A=[p(...Q[0],y),p(...Q[1],y),p(...Q[2],ys),p(...Q[3],ys)];zz.quad(...A,L,cc);const g=.13,B=A.map(v=>v.clone().setY(v.y-g));z.quad(B[1],B[0],B[3],B[2],S.VOPSEA,[.30,.20,.13]);for(let i=0;i<4;i++){const j=(i+1)%4;z.quad(B[i],B[j],A[j],A[i],S.VOPSEA,hex(a.pazie||'#5a2a20'))}return}
  const cx=(s0+s1)/2,cd=(d0+d1)/2,W=k.la(cx,cd),lung=a.ax?a.ax==='s':s1-s0>=d1-d0,R={cx:W[0],cz:W[1],hx:(lung?s1-s0:d1-d0)/2,hz:(lung?d1-d0:s1-s0)/2,ang:k.ang(lung?0:90)};
  if(a.t==='tesit')tesita(a,c,R,y,zz,z,L,cc,ov);else patruApe(zz,R,y,a.h,L,cc,ov,a.t==='2'?1:0,a.sub&&hex(a.sub));if(a.t==='2'){// timpanele
    const C=Math.cos(R.ang),s=Math.sin(R.ang),V=(q,h,b)=>new THREE.Vector3(R.cx+q*C+b*s,h,R.cz-q*s+b*C),[tm,cm]=c.per||['ten','#ddd'],pr=PROPRII[tm],Lt=pr?0:mat1(tm),ct=pr?hex(cm):vop(Lt,a.timpan||cm);for(const e of[-1,1]){const w=[V(e*R.hx,y,R.hz),V(e*R.hx,y,-R.hz),V(e*R.hx,y+a.h*.97,0)],q=e>0?w:[w[1],w[0],w[2]];(pr?Z[tm]:z).tri(...q,Lt,ct,[0,y],[R.hz*2,y],[R.hz,y+a.h])}}
  if(a.streasina!==0&&a.t!=='tesit'){const u=hex(a.pazie||'#5a3a2c');for(const e of[-1,1]){const q=k.la(lung?cx:cx+e*((s1-s0)/2+ov+.04),lung?cd+e*((d1-d0)/2+ov+.04):cd);det.cutie(q[0],y-.16,q[1],R.ang,R.hx+ov,.06,.07,S.VOPSEA,u)}}
  for(const [s,d,h,l=.28,cc='#9b8f82'] of a.cosuri||[]){const q=k.la(s,d);z.cutie(q[0],y+h/2,q[1],k.ang(),l,h/2,l*.8,S.TENCUIALA,hex(cc));z.cutie(q[0],y+h+.05,q[1],k.ang(),l+.06,.05,l*.8+.06,S.BETON,[.8,.78,.74])}}
// două ape cu vârful timpanului teșit
function tesita(a,c,R,y,zz,z,L,cc,ov){const C=Math.cos(R.ang),s=Math.sin(R.ang),V=(q,h,b)=>new THREE.Vector3(R.cx+q*C+b*s,h,R.cz-q*s+b*C),f=a.f??.4,X=R.hx+ov,p=a.h/R.hz,jos=y-ov*p,yc=y+a.h*(1-f),bc=R.hz*f,rr=bc,ys=y+a.h,pz=hex(a.pazie||'#5a3a2c');
  const fata=(P,uv)=>{for(let i=1;i+1<P.length;i++){let T=[P[0],P[i],P[i+1]],u=[uv[0],uv[i],uv[i+1]];const n=T[1].clone().sub(T[0]).cross(T[2].clone().sub(T[0]));if(n.y<0){T=[T[0],T[2],T[1]];u=[u[0],u[2],u[1]]}zz.tri(...T,L,cc,...u);z.tri(...[T[0],T[2],T[1]].map(v=>v.clone().setY(v.y-.09)),S.VOPSEA,[.12,.09,.07],...u)}};
  const l=Math.hypot(1,p),lat=(q,b)=>[q+X,(R.hz+ov-Math.abs(b))*l];
  for(const e of[-1,1]){const Q=[[-X,jos,e*(R.hz+ov)],[X,jos,e*(R.hz+ov)],[X,yc,e*bc],[X-rr,ys,0],[-X+rr,ys,0],[-X,yc,e*bc]];fata(Q.map(v=>V(...v)),Q.map(v=>lat(v[0],v[2])));fata([V(e*X,yc,bc),V(e*X,yc,-bc),V(e*(X-rr),ys,0)],[[0,0],[2*bc,0],[bc,rr*1.4]]);
    // pazia, pe margini
    const M=[[-R.hz-ov,jos],[-bc,yc],[bc,yc],[R.hz+ov,jos]];for(let i=0;i<3;i++){const A=V(e*X,M[i][1],M[i][0]),B=V(e*X,M[i+1][1],M[i+1][0]),g=v=>v.clone().setY(v.y-.18);const q=[g(A),g(B),B,A];if(e>0)q.reverse();z.quad(...q,S.VOPSEA,pz)}
    const A=V(-X,jos,e*(R.hz+ov)),B=V(X,jos,e*(R.hz+ov)),g=v=>v.clone().setY(v.y-.14),q=[g(A),g(B),B,A];if(e<0)q.reverse();z.quad(...q,S.VOPSEA,pz);
    const [tm,cm]=c.per||['ten','#ddd'],Lt=mat1(tm),ct=vop(Lt,a.timpan||cm),w=[V(e*R.hx,y,R.hz),V(e*R.hx,y,-R.hz),V(e*R.hx,yc,-bc),V(e*R.hx,yc,bc)];if(e<0){[w[0],w[1]]=[w[1],w[0]];[w[2],w[3]]=[w[3],w[2]]}z.tri(w[0],w[1],w[2],Lt,ct,[0,y],[R.hz*2,y],[R.hz+bc,yc]);z.tri(w[0],w[2],w[3],Lt,ct,[0,y],[R.hz+bc,yc],[R.hz-bc,yc])}}
function gard(g,z,det){for(let i=0;i+1<g.p.length;i++){const A=g.k.la(...g.p[i]),B=g.k.la(...g.p[i+1]),K=latura(A,B),{w}=K,H=g.h||1.7,b=g.soclu,n=Math.max(1,Math.round(w/(g.pas||2.4))),l=w/n;
    if(b){const L=mat1(b[2]||'pia');K.cut(z,w/2,b[0]/2,0,w/2,b[0]/2,.13,L,vop(L,b[1]));K.cut(z,w/2,b[0]+.02,0,w/2,.025,.17,S.BETON,m(vop(S.BETON,b[1]),1.25))}
    if(g.stalpi){const [gs,hs,cs]=g.stalpi;for(let e=0;e<=n;e++){K.cut(z,e*l,hs/2,0,gs,hs/2,gs,S.TENCUIALA,hex(cs));K.cut(z,e*l,hs+.04,0,gs+.05,.04,gs+.05,S.TENCUIALA,m(cs,.93))}}
    const y0=b?b[0]+.05:.08;if(g.t==='scanduri'){const r=alea(g.sem||7);for(let u=.06;u<w;u+=.125){const h=H+(r()-.5)*.03;K.cut(z,u,(y0+h)/2,0,.052,(h-y0)/2,.012,S.VOPSEA,m(g.c,.78+r()*.4))}for(const y of[y0+.25,H-.3])K.cut(z,w/2,y,-.04,w/2,.035,.02,S.VOPSEA,m(g.c,.7));for(let u=0;u<=w+.1;u+=2.5)K.cut(z,Math.min(u,w),H/2,-.05,.04,H/2,.04,S.VOPSEA,m(g.c,.6))}
    else if(g.t==='zid'){K.cut(z,w/2,H/2,0,w/2,H/2,.1,S.TENCUIALA,hex(g.c));K.cut(z,w/2,H+.04,0,w/2+.03,.045,.16,g.cap?S.TIGLA2:S.BETON,g.cap?vop(S.TIGLA2,g.cap):[1,1,.96])}
    else if(g.t==='mesh')for(let u=0;u<=w+.1;u+=2.5)K.cut(det,Math.min(u,w),H/2,0,.025,H/2,.025,S.VOPSEA,hex(g.c))}}
// ------------------------------------------------ firmele și panourile desenate, într-un atlas pe loc
function atlas(q,aniz){const E=[];const pune=(des,w,h,arg,put)=>{const key=des+JSON.stringify([w,h,arg]);let e=E.find(a=>a.key===key);if(!e)E.push(e={key,des,w,h,arg,put:[]});e.put.push(put)};
  for(const f of q.firme||[]){const k=f.cadru?q.K.sub(...f.cadru):q.K;let a,b;if(f.pe){const [id,l,u,y,n=.06]=f.pe,c=q.cladiri.find(c=>c.id===id),P=c.P.map(p=>c.k.la(...p)),K=latura(P[l],P[(l+1)%P.length]);a=K.p(u-f.w/2,n);b=K.p(u+f.w/2,n);f.y=y}else if(f.pct){a=k.la(...f.pct[0]);b=k.la(...f.pct[1]);f.w??=Math.hypot(a[0]-b[0],a[1]-b[1])}pune(f.d,f.w,f.h,f.arg,[a,b,f.y,f.inc||0,f.dublu])}
  for(const g of q.garduri||[]){if(!g.panou)continue;for(let i=0;i+1<g.p.length;i++){const A=g.k.la(...g.p[i]),B=g.k.la(...g.p[i+1]),w=Math.hypot(B[0]-A[0],B[1]-A[1]),n=Math.max(1,Math.round(w/(g.pas||2.4))),y0=g.soclu?g.soclu[0]+.05:.06,h=(g.h||1.7)-y0,st=g.stalpi?g.stalpi[0]:0,l=Math.round(w/n*20)/20;for(let e=0;e<n;e++){const p=t=>[A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t],a=p((e+st/l)/n),b=p((e+1-st/l)/n);pune(g.panou,l-2*st,h,g.arg,[a,b,y0,0,1])}}}
  if(!E.length)return null;const N=(globalThis.J?.Q?.tex??1024)<1024?1024:2048,cv=document.createElement('canvas');cv.width=cv.height=N;const x=cv.getContext('2d');let ppm=130;const incape=()=>{let X=2,Y=2,r=0;for(const e of [...E].sort((a,b)=>b.h-a.h)){const w=Math.ceil(e.w*ppm)+4,h=Math.ceil(e.h*ppm)+4;if(w>N)return false;if(X+w>N){X=2;Y+=r;r=0}if(Y+h>N)return false;e.X=X;e.Y=Y;X+=w;r=Math.max(r,h)}return true};while(!incape())ppm*=.94;
  for(const e of E){x.save();x.beginPath();x.rect(e.X,e.Y,e.w*ppm,e.h*ppm);x.clip();x.translate(e.X,e.Y);x.scale(ppm,ppm);deseneaza(x,e.des,e.w,e.h,e.arg);x.restore()}
  const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=aniz;uita(t);return{t,E,ppm,N}}
let MT=null;
export function construieste(k,scene,mat,csm,ies){if(!MT)MT={tex:{piatra:texturaPiatra(1),bolovani:texturaPiatra(2),sindrila:texturaSindrila()},m:{}};const [ti,tj]=k.split(',').map(Number);
  for(const q of SCENE){if(Math.abs((ti+.5)*CS-q.o[0])>300||Math.abs(-(tj+.5)*CS-q.o[1])>300)continue;const z=new Zidar(),det=new Zidar(),Z={piatra:new Zidar(),bolovani:new Zidar(),sindrila:new Zidar()},acasa=dala(...q.o)===k;
    // solul: placă cu muchie și, unde e cazul, bordură
    for(const g of q.solPe.get(k)||[]){const r=taie(g.W,ti,tj);if(!r)continue;let x=0,y=0;const P=[];for(let i=0;i<r.length;i+=2){x+=r[i];y+=r[i+1];P.push([x/10,-y/10])}const [L,c0]=SOL[g.m],c=g.c?vop(L,g.c):c0?vop(L,c0):[1,1,1];z.plan([P],g.h,L,c,g.m==='pamant'?[13,0,0,0]:undefined)}
    // scenele lungi (`peDale`) își pun fiecare clădire pe dala ei, ca detaliile să apară lângă ea, nu lângă originea scenei
    if(q.peDale)for(const c of q.cladiri||[]){const n=c.P.length;if(dala(...c.k.la(c.P.reduce((s,p)=>s+p[0],0)/n,c.P.reduce((s,p)=>s+p[1],0)/n))===k)cladire(c,z,det,Z)}
    if(acasa){for(const g of q.sol||[]){const n=g.W.length;{let A=0;g.W.forEach((p,i)=>{const w=g.W[(i+1)%n];A+=p[0]*w[1]-w[0]*p[1]});for(let i=0;i<n;i++){let a=g.W[i],b=g.W[(i+1)%n];if(A>0)[a,b]=[b,a];z.perete(a[0],a[1],b[0],b[1],-.04,g.h,S.BETON,[1.1,1.08,1.03])}}for(let i=0;i<n;i++){let a=g.W[i],b=g.W[(i+1)%n];if(g.bord){if(g.farabord?.includes(i))continue;const w=Math.hypot(b[0]-a[0],b[1]-a[1]),an=Math.atan2(-(b[1]-a[1]),b[0]-a[0]),N=Math.max(1,Math.round(w/1.0)),h=g.h+(g.bs??(g.bord==='rosu'?.02:.05));for(let e=0;e<N;e++){const t=(e+.5)/N,X=a[0]+(b[0]-a[0])*t,Y=a[1]+(b[1]-a[1])*t,v=.86+((e*37+i*11)%13)/13*.2,c=g.bord==='rosu'?(e%2?[.40,.10,.08]:[.50,.49,.46]):m(vop(S.BETON,g.bord),v);z.cutie(X,h/2-.02,Y,an,w/N/2-.006,h/2+.02,.06,g.bord==='rosu'?S.VOPSEA:S.BETON,c)}}}}
      if(!q.peDale)for(const c of q.cladiri||[])cladire(c,z,det,Z);for(const g of q.garduri||[])gard(g,z,det);q.anume?.({z,det,Z,K:q.K,S,hex,m,vop,latura,V3,geam,zidGol,alea,THREE,scene,ies,csm});
      // firele, întinse între stâlpi cu burtă
      const F=[];for(const [a,b,bu=.5] of q.fire||[]){const A=q.K.la(a[0],a[1]),B=q.K.la(b[0],b[1]);let p=null;for(let i=0;i<=10;i++){const t=i/10,v=[A[0]+(B[0]-A[0])*t,a[2]+(b[2]-a[2])*t-bu*4*t*(1-t),A[1]+(B[1]-A[1])*t];if(p)F.push(...p,...v);p=v}}
      if(F.length){const e=new THREE.BufferGeometry();e.setAttribute('position',new THREE.Float32BufferAttribute(F,3));const l=new THREE.LineSegments(e,MT.fir??=materialSimplu(new THREE.LineBasicMaterial({color:0x17181a}),csm));l.userData.aproape=true;scene.add(l);ies.push(l)}
      const at=q.at??=atlas(q,8);if(at){const mf=q.mf??=materialSimplu(new THREE.MeshStandardMaterial({map:at.t,alphaTest:.45,roughness:.55,side:2,emissiveMap:at.t,emissive:0x000000}),csm);MT.firme=(MT.firme||new Set()).add(mf);const p=[],u=[],n=[],ix=[];for(const e of at.E){const U0=(e.X+.7)/at.N,U1=(e.X+e.w*at.ppm-.7)/at.N,V1=1-(e.Y+.7)/at.N,V0=1-(e.Y+e.h*at.ppm-.7)/at.N;for(const [a,b,y,inc] of e.put){const l=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=-(b[1]-a[1])/l,nz=(b[0]-a[0])/l,B=p.length/3,s=Math.sin(inc)*e.h,c=Math.cos(inc)*e.h;p.push(a[0],y,a[1],b[0],y,b[1],b[0]+nx*s,y+c,b[1]+nz*s,a[0]+nx*s,y+c,a[1]+nz*s);u.push(U0,V0,U1,V0,U1,V1,U0,V1);for(let i=0;i<4;i++)n.push(nx,0,nz);ix.push(B,B+1,B+2,B,B+2,B+3)}}
        const e=new THREE.BufferGeometry();e.setAttribute('position',new THREE.Float32BufferAttribute(p,3));e.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));e.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));e.setIndex(ix);const o=new THREE.Mesh(e,mf);o.castShadow=o.receiveShadow=true;o.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:at.t,alphaTest:.45,side:2});scene.add(o);ies.push(o)}}
    const mk=(g,M,apr)=>{if(!g.i.length)return;const G=g.gata(1),e=new THREE.Mesh(G,M);e.castShadow=e.receiveShadow=true;e.matrixAutoUpdate=false;if(apr)e.userData.aproape=true;scene.add(e);ies.push(e);return e};mk(z,mat);mk(det,mat,1);
    for(const n in Z){if(!Z[n].i.length)continue;const T=MT.tex[n];const M=MT.m[n]??=materialSimplu(new THREE.MeshStandardMaterial({map:T.map,normalMap:T.nor,normalScale:new THREE.Vector2(1.1,1.1),roughness:.88,vertexColors:true}),csm);const e=mk(Z[n],M),g=e.geometry,A=g.attributes.aUv.array;g.setAttribute('uv',new THREE.Float32BufferAttribute(A.map(v=>v/T.m),2));g.setAttribute('color',g.attributes.aC);for(const a of['aUv','aC','aL','aF'])g.deleteAttribute(a)}}}
export const noapte=v=>{for(const m of MT?.firme||[])m.emissive.setScalar(v*.8)};
// marcajele: [s0,d0,s1,d1,lățime,culoare]
export function linii(k,Q){for(const q of SCENE)for(const l of q.linii||[]){const [s0,d0,s1,d1,w=.12,c,h=q.hl||.018]=l,a=q.K.la(s0,d0),b=q.K.la(s1,d1);if(dala(...a)!==k)continue;const L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(L>.01)Q(a[0],a[1],(b[0]-a[0])/L,(b[1]-a[1])/L,L,w/2,c?hex(c):undefined,h+.012)}}
