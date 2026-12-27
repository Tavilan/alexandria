// Strada Turnu Măgurele și strada Negru Vodă, după fotografii: crângul de pe stânga, clădirea nouă cu lamele, curtea cu gard maro, casa galbenă din colț,
// zidul pictat al școlii, casa albă cu geam înclinat, magazinul albastru, agroland, casa neterminată și vilele de la Muncitori.
import {S} from '../materiale.js';import {corp,latura,aer} from '../fatade.js';import {zidGol,geam,hex} from '../scena.js';import {patruApe} from '../oras.js';import {DESENE,txt} from '../desene.js';
import {loc,alea,inel,dr,doua,timpan,V3,ANG,AZ} from './ghica.js';
export const V=S.VOPSEA,T=S.TENCUIALA,m=(c,k)=>c.map(v=>v*k),r_=(x,a,b,w,h,c)=>{x.fillStyle=c;x.fillRect(a,b,w,h)},RT=[1.6,.24,.18];
// laturile dreptunghiului [a,b,c,d], văzute din afară: 0 la v mic, 1 la u mic, 2 la v mare, 3 la u mare
export const lat=(Q,[a,b,c,d])=>[latura(Q(b,c),Q(a,c)),latura(Q(a,c),Q(a,d)),latura(Q(a,d),Q(b,d)),latura(Q(b,d),Q(b,c))];
export const ape=(z,Q,[a,b,c,d],H,h,k,o=.5,pe=0)=>{const p=Q((a+b)/2,(c+d)/2);patruApe(z,pe?{cx:p[0],cz:p[1],hx:(d-c)/2,hz:(b-a)/2,ang:(Q.ang??ANG)+Math.PI/2}:{cx:p[0],cz:p[1],hx:(b-a)/2,hz:(d-c)/2,ang:(Q.ang??ANG)},H,h,S.TIGLA2,k,o)};
// acoperiș în două ape cu coama pe lungul lui v (pe='v') sau al lui u, cu timpanele de zid
export const coama=(z,Q,[a,b,c,d],H,h,pe,k,cz,o=.5,L=S.TIGLA2,jos,pz=[.12,.09,.08])=>{const q=(u,v,y)=>V3(Q(u,v),y),paz=(A,B)=>{const D=p=>p.clone().setY(p.y-.26);z.quad(A,B,D(B),D(A),V,pz);z.quad(D(A),D(B),B,A,V,pz)},Ls=lat(Q,[a,b,c,d]);if(pe==='v'){const u=(a+b)/2,e=H-o*h/((b-a)/2);doua(z,q(a-o,c-o,e),q(u,c-o,H+h),q(u,d+o,H+h),q(a-o,d+o,e),L,k,jos);doua(z,q(u,c-o,H+h),q(b+o,c-o,e),q(b+o,d+o,e),q(u,d+o,H+h),L,k,jos);timpan(z,Ls[0],H,h-.05,T,cz);for(const v of[c-o,d+o]){paz(q(a-o,v,e),q(u,v,H+h));paz(q(u,v,H+h),q(b+o,v,e))}timpan(z,Ls[2],H,h-.05,T,cz)}
  else{const v=(c+d)/2,e=H-o*h/((d-c)/2);doua(z,q(a-o,c-o,e),q(b+o,c-o,e),q(b+o,v,H+h),q(a-o,v,H+h),L,k,jos);doua(z,q(a-o,v,H+h),q(b+o,v,H+h),q(b+o,d+o,e),q(a-o,d+o,e),L,k,jos);timpan(z,Ls[1],H,h-.05,T,cz);for(const u of[a-o,b+o]){paz(q(u,c-o,e),q(u,v,H+h));paz(q(u,v,H+h),q(u,d+o,e))}timpan(z,Ls[3],H,h-.05,T,cz)}};
// patru pereți cu goluri pe fiecare latură, soclu și cornișă
export const casa=(z,det,Q,B,H,c,G,{soclu=[.4,m(c,.6)],corn=m(c,1.05),y0=0}={})=>lat(Q,B).map((K,i)=>{const g=(G[i]||[]).filter(q=>q[1]<K.w-.1);zidGol(z,K,y0,H,T,c,g);for(const q of g)geam(z,det,K,q,c);if(soclu)for(const [p,q] of rest(K.w,g,soclu[0]))K.cut(z,(p+q)/2,soclu[0]/2,.02,(q-p)/2,soclu[0]/2,.03,T,soclu[1]);if(corn)K.cut(z,K.w/2,H-.1,.08,K.w/2+.08,.1,.12,T,corn,{jos:1});return K});
export const rest=(w,G,h)=>{const g=G.filter(q=>q[2]<h).sort((a,b)=>a[0]-b[0]),R=[];let u=0;for(const q of g){if(q[0]-u>.05)R.push([u,q[0]]);u=q[1]}if(w-u>.05)R.push([u,w]);return R};
export const sir=(w,pas,l,Y,o,e=.8)=>{const n=Math.max(1,Math.floor((w-2*e)/pas)),G=[];for(let i=0;i<n;i++){const u=w/2+(i-(n-1)/2)*pas;for(const [a,b] of Y)G.push([u-l/2,u+l/2,a,b,o])}return G};
export const col=(z,p,y,h,r,c)=>z.strung(p[0],p[1],[[r*1.4,y],[r*1.4,y+.14],[r,y+.2],[r*.88,y+h-.22],[r*1.35,y+h-.12],[r*1.35,y+h]],14,V,c);
// șir de arce pline pe coloane, cu balustradă de stâlpișori
export const arce=(z,det,K,n,y0,h,c,{bal=1,ad=0}={})=>{const {w}=K,bw=w/n,yc=y0+h*.62,top=y0+h;for(let j=0;j<n;j++){const k=9,r=bw/2-.17,um=(j+.5)*bw,ra=Math.min(r,h*.34);for(let i=0;i<k*2;i++){const x0=-r+r*i/k,xm=x0+r/k/2,y=yc+Math.sqrt(Math.max(0,1-xm*xm/r/r))*ra;K.cut(z,um+xm,(y+top)/2,ad,r/k/2+.005,(top-y)/2,.13,T,c,{jos:1})}}
  for(let j=0;j<=n;j++){const u=Math.min(w-.17,Math.max(.17,j*bw));K.cut(z,u,(yc+top)/2,ad,.17,(top-yc)/2,.135,T,c);K.cut(z,u,(y0+yc)/2,ad,.15,(yc-y0)/2,.15,T,m(c,1.04))}if(bal){K.cut(z,w/2,y0+.88,ad,w/2,.05,.09,T,c);for(let u=.35;u<w-.2;u+=.26)K.cut(det,u,y0+.42,ad,.05,.42,.05,V,c)}};
Object.assign(DESENE,{
  oskar(x,w,h){r_(x,0,0,w,h,'#ded6cc');r_(x,0,h*.55,w,h*.45,'#b9988a');txt(x,'OSKAR',w*.5,h*.16,h*.13,'#2b2b2f',{lat:w*.8});x.fillStyle='#7c4a38';x.beginPath();x.ellipse(w*.5,h*.62,w*.3,h*.16,0,0,7);x.fill();r_(x,w*.2,h*.62,w*.6,h*.18,'#f1ede6');for(let i=0;i<4;i++)r_(x,w*(.24+i*.14),h*.86,w*.1,h*.07,'#5a3a30')},
  geam_mobila(x,w,h){r_(x,0,0,w,h,'#cfc8c0');for(let i=0;i<4;i++){x.fillStyle=['#e9e4dc','#b7a79a','#ddd2c4','#a59284'][i];x.beginPath();x.ellipse(w*(.14+i*.24),h*(.5+(i%2)*.1),w*.10,h*.32,.3*(i-1.5),0,7);x.fill()}txt(x,'MOBILĂ',w*.5,h*.14,h*.15,'#6a3a30',{lat:w*.5})},
  butan(x,w,h){r_(x,0,0,w,h,'#f0f1f0');txt(x,'Butan',w*.42,h*.32,h*.4,'#2a62b0',{lat:w*.74});txt(x,'Gas',w*.62,h*.72,h*.4,'#2a62b0',{lat:w*.5});x.fillStyle='#d23a2a';x.beginPath();x.moveTo(w*.2,h*.9);x.quadraticCurveTo(w*.08,h*.7,w*.22,h*.5);x.quadraticCurveTo(w*.34,h*.74,w*.2,h*.9);x.fill()},
  kober(x,w,h){r_(x,0,0,w,h,'#17357e');r_(x,w*.06,h*.2,h*.5,h*.6,'#f2f4f8');txt(x,'K',w*.06+h*.25,h*.5,h*.5,'#17357e');txt(x,'Köber',w*.62,h*.42,h*.56,'#f4f6fa',{lat:w*.56});txt(x,'LACURI ȘI VOPSELE',w*.6,h*.82,h*.15,'#cfd9ee',{lat:w*.6})},
  kober_af(x,w,h){r_(x,0,0,w,h,'#e8e6e0');for(let i=0;i<3;i++){r_(x,w*(.04+i*.33),h*.1,w*.28,h*.55,['#b8402e','#d8a02e','#3a6a9a'][i]);r_(x,w*(.07+i*.33),h*.3,w*.22,h*.3,'#f3efe6')}txt(x,'VOPSELE • TENCUIELI • ADEZIVI',w*.5,h*.82,h*.17,'#22315e',{lat:w*.9})},
  agroland(x,w,h){r_(x,0,0,w,h,'#c9202c');x.fillStyle='#fff';x.beginPath();x.moveTo(w*.36,h*.52);x.quadraticCurveTo(w*.40,h*.60,w*.52,h*.58);x.quadraticCurveTo(w*.64,h*.52,w*.60,h*.22);x.quadraticCurveTo(w*.70,h*.26,w*.68,h*.12);x.quadraticCurveTo(w*.62,h*.04,w*.55,h*.14);x.quadraticCurveTo(w*.54,h*.36,w*.36,h*.24);x.quadraticCurveTo(w*.42,h*.4,w*.36,h*.52);x.fill();txt(x,'agroland',w*.5,h*.80,h*.27,'#fff',{lat:w*.86})},
  caine(x,w,h){r_(x,0,0,w,h,'#dfe6ea');const o=(c,a,b,p,q,g=0)=>{x.fillStyle=c;x.beginPath();x.ellipse(w*a,h*b,w*p,h*q,g,0,7);x.fill()};o('#26262a',.3,.2,.12,.16,-.5);o('#26262a',.74,.2,.12,.16,.5);o('#26262a',.52,.36,.32,.24);o('#f4f3f0',.52,.42,.13,.24);o('#f4f3f0',.52,.8,.34,.3);o('#1a1a1c',.52,.52,.08,.045);for(const a of[.38,.66])o('#0d0d0f',a,.34,.035,.03);o('#c96a70',.52,.63,.06,.07)}
});
// ================================================ Turnu Măgurele: cadrul merge pe șosea, cu d la dreapta axului
const TA=62.4,tS=Math.sin(TA*Math.PI/180),tC=Math.cos(TA*Math.PI/180),M=(s,d)=>[-1777.5+s*tS+d*tC,-493-s*tC+d*tS];
// clădirea nouă cu lamele verticale, corpul de sticlă și copertina ridicată
corp[3654]=(z,det)=>{const A=[M(111.7,47),M(35.1,52.2),M(37.7,89.8),M(114.3,84.5)],L=A.map((p,i)=>latura(p,A[(i+1)%4])),H=19.6,DE=hex('#e2e6ea'),IN=hex('#70767e'),ST=[.10,.16,.22],AB=[.30,.40,.52],[F,D,B,E]=L,w=F.w;
  const rost=(K,a,b,n=.012)=>{for(let y=1.5;y<H;y+=1.52)K.cut(det,(a+b)/2,y,n,(b-a)/2,.012,.01,V,m(DE,.72))},fanta=(K,u,l,y0,y1,c=AB)=>{K.pan(z,u,u+l,.015,y0,y1,V,m(c,.55),c);for(let y=y0+1.4;y<y1;y+=1.5)K.cut(det,u+l/2,y,.02,l/2,.03,.012,V,[.25,.28,.31])};
  const u=f=>f*w;F.pan(z,0,u(.51),0,0,H,V,m(DE,.9),DE);F.pan(z,u(.67),w,0,0,H,V,m(DE,.9),DE);rost(F,0,u(.05));rost(F,u(.42),u(.51));rost(F,u(.67),w);
  F.cut(z,u(.155),H/2-.6,.2,u(.095),H/2-.6,.2,V,IN);for(let i=0;i<7;i++)F.cut(z,u(.07)+i*2.05,H/2-1.2+(i%2)*.4,.42,.16,H/2-2.6,.03,V,i%3?AB:ST);// placa întunecată cu fante
  for(let i=0;i<9;i++){const q=u(.265)+i*1.32;F.cut(z,q,H/2-.4,.45,.13,H/2-.4,.45,V,m(DE,i%2?1:.86));F.cut(z,q+.62,H/2-.6,.03,.34,H/2-1.2,.03,V,i%2?AB:ST)}
  const r=alea(3654);for(const [q,n] of[[.695,2],[.74,3],[.80,2],[.835,2],[.885,3],[.94,2]])for(let i=0;i<n;i++)fanta(F,u(q)+i*1.25,.62,1.2+(r()<.4?3:0),H-.9-(r()<.3?1.5:0));
  // corpul din mijloc: retras, sticlă, cu grinzi gri și geamuri de casetă
  const a=u(.51),b=u(.67),g=(a+b)/2,h=(b-a)/2,G=[.12,.17,.22];F.pan(z,a,b,-1.6,0,H-2,V,m(G,.7),G);for(const [y,k] of[[4.2,.9],[13.6,.8],[17.2,.35]])F.cut(z,g,y,-1.3,h,k,.35,V,IN);F.cut(z,g,H-1.2,-1,h,1,.9,V,IN);for(let y=5.8;y<12.8;y+=1.35)F.cut(det,g,y,-1.55,h,.03,.04,V,[.45,.5,.55]);for(let q=a+1.1;q<b;q+=1.1)F.cut(det,q,8.9,-1.55,.03,3.9,.04,V,[.45,.5,.55]);for(let q=a+1.6;q<b;q+=1.6)F.cut(det,q,15.8,-1.55,.03,1.4,.04,V,[.5,.55,.6]);for(const q of[a,b])F.cut(z,q,H/2,-.8,.05,H/2,.8,V,m(DE,.8));
  const p=(q,n,y)=>V3(F.p(q,n),y),x0=a-7,x1=b+4;doua(z,p(x0,4.6,23.2),p(x1,4.6,24.6),p(x1,-12,24.6),p(x0,-12,23.2),V,m(IN,1.5),[.16,.17,.18]);for(let i=0;i<=9;i++){const f=i/9,q=x0+(x1-x0)*f,y=23.2+1.4*f;F.cut(det,q,y-.28,-3.7,.06,.26,8.3,V,[.3,.31,.33],{jos:1})}for(const n of[3.6,-3,-10])F.cut(z,g,23.35,n,h+4.5,.14,.12,V,[.25,.26,.28],{jos:1});for(const q of[a+.6,b-.6])for(const n of[-2,-9])F.cut(z,q,21.4,n,.25,1.9,.25,V,IN);
  // latura dinspre Mihai Viteazul: patru coloane de geamuri, pilonul negru, corpul gri închis
  const W=D.w;D.pan(z,0,W,0,0,H,V,m(DE,.85),DE);rost(D,0,W*.36);for(let e=0;e<5;e++)for(let i=0;i<4;i++)D.cut(z,W*(.16+i*.05),2.6+e*3.7,.02,.52,.95,.03,V,[.04,.05,.06]);D.cut(z,W*.42,(H+1.6)/2,.7,.9,(H+1.6)/2,.7,V,[.028,.030,.034]);fanta(D,W*.55,1.3,1,H-1.5);D.cut(z,W*.79,H/2-1.2,.25,W*.145,H/2-1.2,.25,V,IN);for(let e=0;e<5;e++)for(const f of e>3?[.68,.73,.79,.84,.89]:[.69,.74])D.cut(z,W*f,2.4+e*3.6,.52,.55,.95,.03,V,ST);D.cut(z,W*.86,7.4,.52,W*.05,6.4,.03,V,[.16,.18,.20]);
  for(const K of[B,E]){K.pan(z,0,K.w,0,0,H,V,m(DE,.85),DE);rost(K,0,K.w);for(let q=2;q<K.w-2;q+=3.4)fanta(K,q,.9,1.2,H-1)}z.plan([A],H-.1,S.BITUM,[1.1,1.1,1.1]);const c=M(76,72);z.cutie(c[0],H+1,c[1],Math.PI/2-TA*Math.PI/180,9,1.1,7,V,m(DE,.9),{sus:S.BITUM})};
const crang=(()=>{const r=alea(624),P=[],O=[];for(let s=-326;s<112;s+=3.7){const q=r();O.push(['gardviu',s+r()*1.6,-12.8-r()*2.2,r()*70-35|0,2.6+q*2.0,-.3]);if(r()<.6)O.push(['gardviu',s+1.5,-16.4-r()*2.4,r()*180|0,3.6+r()*2,-.3])}
  const SP=[5,12,4,3,0,13,5,4,12,0];for(let s=-326;s<112;s+=5.2)P.push([SP[r()*10|0],s+r()*2,-15.2-r()*2.4,62+(r()*52|0)]);for(let s=-324;s<112;s+=7.5)P.push([SP[r()*10|0],s+r()*3,-21.5-r()*3,84+(r()*44|0)]);for(let s=-322;s<118;s+=7)P.push([9,s+r()*2,-8.6-r()*.6,48+(r()*22|0)]);
  return{id:'tm_crang',o:[-1777.5,-493],az:TA,goleste:[dr(-326,118,-26,-7.4)],sol:[],garduri:[],pomi:P,obiecte:O}})();
// clădirea joasă și albă de lângă Mihai Viteazul, gardul verde, gardul viu și panourile albastre ale șantierului
const AJ=[.84,.84,.83],JB=[-22,6.7,26.3,40];
const santier={id:'tm_santier',o:[-1777.5,-493],az:TA,goleste:[dr(-23,15,10.4,41),dr(24.9,118,10.6,46)],garduri:[],ziduri:[[...JB]],
  sol:[{m:'beton',h:.12,c:'#b9b4aa',p:dr(-23,8,23.6,26.4)},{m:'pamant',h:.1,p:dr(27.5,117,20,45)}],
  pomi:[[14,-3,21,62],[12,-13,20.8,66],[4,5,21.5,74],[3,60,14.2,92],[2,-19,43,96],[2,1,44,90]],
  obiecte:[[4.6,12.6,0],[10.4,12.6,0],[14.2,16,90],[14.2,22,90]].map(([s,d,u])=>['gardviu',s,d,u,2.15,-.05]).concat([['tufis',-6,14.5,40,.9,.02],['tufis',-15,15,140,1.1,.02],['duba',44,24,20,1,.02,'#e8e9ea']]),
  anume({z,det}){const [a,b,c,d]=JB,Q=[M(b,c),M(a,c),M(a,d),M(b,d)],L=Q.map((p,i)=>latura(p,Q[(i+1)%4])),H=3.7,NE={c:'#1c1d20',canat:1},r=alea(82);
    L.forEach((K,i)=>{const G=i?sir(K.w,3.8,.8,[[.7,2.5]],NE):[[3.2,4,.6,2.6,NE],[8.6,9.6,.05,2.4,NE],...[10.6,13.6,17.2,20,22.6,25.6].map(u=>[u,u+.65,.95,2.5,NE])];zidGol(z,K,0,H,T,AJ,G);for(const g of G)geam(z,det,K,g,AJ);K.cut(z,K.w/2,H,-.1,K.w/2,.06,.14,T,m(AJ,.9))});z.plan([Q],H-.1,S.BITUM,[1.2,1.2,1.2]);L[0].cut(z,9.1,2.75,.5,1.1,.06,.55,V,[.14,.08,.05],{jos:1});
    for(let i=0;i<4;i++){const s=1-i*6,q=(p,n,y)=>V3(M(p,n),y);doua(z,q(s,30,H+.1),q(s,36,H+.1),q(s-2.6,36,H+1.25),q(s-2.6,30,H+1.25),V,[.55,.58,.62],[.5,.5,.5]);for(const n of[30,36])z.quad(q(s-2.6,n,H+1.25),q(s-2.6,n,H),q(s,n,H),q(s,n,H+.1),V,AJ),z.quad(q(s,n,H+.1),q(s,n,H),q(s-2.6,n,H),q(s-2.6,n,H+1.25),V,AJ);z.quad(q(s-2.6,36,H),q(s-2.6,30,H),q(s-2.6,30,H+1.25),q(s-2.6,36,H+1.25),V,AJ);z.quad(q(s-2.6,30,H),q(s-2.6,36,H),q(s-2.6,36,H+1.25),q(s-2.6,30,H+1.25),V,AJ)}
    const g=latura(M(6,12.2),M(-23,12.2)),VE=[.05,.07,.06];for(let u=0;u<=g.w;u+=2.6)g.cut(z,u,.85,0,.03,.85,.03,V,VE);for(let y=.12;y<1.7;y+=.2)g.cut(det,g.w/2,y,0,g.w/2,.006,.006,V,VE);for(let u=.13;u<g.w;u+=.26)g.cut(det,u,.85,0,.005,.8,.005,V,VE);
    // panouri de tablă cutată albastră și capătul verde
    const tabla=(p,q,H,c)=>{const K=latura(p,q),n=Math.round(K.w/.42);for(let i=0;i<n;i++)K.cut(z,(i+.5)*K.w/n,H/2+.05,i%2?.025:0,K.w/n/2,H/2+(r()-.5)*.04,.015,V,m(c,.82+r()*.3))};tabla(M(66,19),M(27.6,18.6),2.1,[.055,.17,.44]);tabla(M(114,17.5),M(74,18.6),2.0,[.055,.17,.44]);tabla(M(27.6,18.6),M(27.6,40),1.7,[.16,.30,.20]);
    for(const [s,h] of[[69.5,2.6],[84,2.6]]){const p=M(s,21.5);z.cutie(p[0],h/2+.1,p[1],Math.PI/2-TA*Math.PI/180,3,h/2,1.2,V,[.42,.43,.44])}}};
// curtea cu gard maro de tablă, șoproanele joase și mașinile parcate în față
const TB=61,bS=Math.sin(TB*Math.PI/180),bC=Math.cos(TB*Math.PI/180),Y=(s,d)=>[-1490.3+s*bS+d*bC,-651.4-s*bC+d*bS];
const curte={id:'tm_curte',o:[-1490.3,-651.4],az:TB,goleste:[dr(8,56,8.6,21)],garduri:[],ziduri:[[8,56,19.6,20.2]],sol:[{m:'asfalt_vechi',h:.12,c:'#8d8984',p:dr(8,56,8.8,19.8)}],pomi:[[5,30,24.5,70],[4,41,25,82],[0,52,24,78]],
  obiecte:[['sedan',17,14.6,88,1,.02,'#1b1d22'],['suv',21,15,90,1,.02,'#dfe1e2'],['logan',24.2,14.8,90,1,.02,'#c9ccce'],['break_',28,14.6,86,1,.02,'#e6e6e4'],['sedan',34.5,15,92,1,.02,'#17181b'],['hatch',38,14.8,90,1,.02,'#8c9196'],['sedan',45,14.8,90,1,.02,'#d9dbdc']],
  anume({z,det}){const K=latura(Y(56,19.9),Y(8,19.9)),r=alea(6851);for(let u=0;u<K.w;u+=.3)K.cut(z,u+.15,1.05,(u/.3|0)%2?.02:0,.15,1.0+r()*.03,.012,V,m([.055,.032,.028],.8+r()*.5));for(let u=0;u<=K.w;u+=3)K.cut(z,Math.min(u,K.w),1.1,-.05,.05,1.1,.05,V,[.07,.05,.045]);
    // șopronul lung cu stâlpi, din spatele gardului
    const q=(s,d,y)=>V3(Y(s,d),y);doua(z,q(26,20.6,2.7),q(55,20.6,2.7),q(55,25.6,3.3),q(26,25.6,3.3),S.TABLA,[.62,.58,.55],[.2,.18,.17]);for(let s=26.5;s<55;s+=4){const p=Y(s,21);z.cutie(p[0],1.35,p[1],0,.06,1.35,.06,V,[.12,.11,.11])}}};
// ================================================ Negru Vodă × Turnu Măgurele: casa galbenă cu două frontoane, casa cu acoperiș gri și curtea cu gard de lamele
const A=loc(-1325.2,-776.2),GB=[7.5,18.6,6,19],GR=[8,19.5,19.2,25.8],GA=[.80,.60,.38];
corp[3549]=(z,det)=>{const H=6.0,NE={c:'#3a2a24',canat:2},AL={c:'#ecebe6',canat:3},[C,F]=[0,1].map(i=>lat(A,GB)[i]),w=F.w;
  casa(z,det,A,GB,H,GA,[[[1.2,2.1,.05,2.5,{c:'#ecebe6',canat:1}],[1.9+.6,3.4,.9,2.4,{c:'#ecebe6',canat:1}],[4.4,5.9,4,5.2,NE],[8.2,10.4,.7,2.75,{c:'#ecebe6',canat:1}]],[[.9,3.6,.75,2.75,AL],[4.3,5.5,.05,2.6,{c:'#ecebe6',canat:1}],[5.8,8.0,.75,2.75,AL],[9.2,12.2,.6,2.75,AL],[.9,4.6,3.7,5.3,AL],[5.8,7.8,3.7,5.3,AL],[9.4,12.0,3.7,5.3,AL]],[],[]],{soclu:[.45,[.50,.33,.20]],corn:null});
  F.cut(z,w/2,3.25,.02,w/2+.02,.05,.04,T,m(GA,.8));for(const u of[.25,8.6,w-.2])F.cut(z,u,3,.03,.2,3,.05,T,m(GA,.92));
  // frontoanele spre Turnu Măgurele
  coama(z,A,[GB[0],GB[1],6,14.4],H,2.9,'u',[.46,.40,.38],GA,.55,S.TIGLA2,[.30,.22,.15]);coama(z,A,[GB[0],GB[1]-1,14.4,19],H,2.0,'u',[.46,.40,.38],GA,.45,S.TIGLA2,[.30,.22,.15]);F.cut(z,4.2,H+1.15,.02,.32,.42,.03,V,[.05,.05,.06]);F.cut(z,4.9,H+1.15,.02,.32,.42,.03,V,[.05,.05,.06]);F.cut(z,10.7,H+.7,.02,.3,.4,.03,V,[.05,.05,.06]);
  C.cut(det,10.9,3,.1,.05,2.9,.05,V,[.08,.06,.05]);F.cut(det,8.75,3,.12,.05,2.9,.05,V,[.08,.06,.05]);aer(z,det,C,7.0,4.9,.02,alea(3549));for(const u of[4.9])for(let k=0;k<3;k++)F.cut(z,u,.08+k*.08,.75-k*.22,1.2,.08+k*.08,.25,S.DALE,[1,1,1]);
  // casa joasă, cu acoperiș mare de tablă gri
  casa(z,det,A,GR,3.1,[.66,.66,.65],[[],[[.6,2.9,.05,2.6,{c:'#3a3d42',canat:2,sem:.05}],[4.2,5.2,.05,2.4,{c:'#4a4d52',canat:1}]],[[2,3,1,2.2,{c:'#e6e6e2',canat:1}]],[]],{corn:null});coama(z,A,GR,3.1,3.2,'u',[.10,.19,.25],[.66,.66,.65],.5,S.TIGLA2,[.3,.3,.3])};
const colt={id:'nv_galbena',o:[-1325.2,-776.2],az:AZ,goleste:[dr(-.6,20,.2,60)],harta(D){D.b[3549][5]=inel([[GB[0],6],[GB[1],6],[GB[1],25.8],[GB[0],25.8]].map(p=>A(...p)))},
  sol:[{m:'pavele',h:.13,p:dr(1.2,7.5,2.6,58)},{m:'asfalt_vechi',h:.13,c:'#a79f94',p:dr(7.5,22,.8,6)},{m:'beton',h:.12,c:'#a9a49b',p:dr(9,20,26,58)}],garduri:[],ziduri:[[7,7.3,26,58]],pomi:[[0,16.5,33.5,70],[4,18.5,50,84]],
  firme:[{pct:[[7.42,6.95],[7.42,9.55]],w:2.6,h:1.55,y:3.72,d:'geam_mobila'},{pct:[[10.35,5.93],[8.25,5.93]],w:2.1,h:1.9,y:.78,d:'oskar'},{pct:[[7.42,15.3],[7.42,18.1]],w:2.8,h:1.5,y:1.1,d:'geam_mobila'},{pct:[[6.6,2.0],[5.2,2.0]],w:1.4,h:1.0,y:4.1,d:'butan'}],
  obiecte:[['camion',12,34,86,.9,.02,'#e9ebec']],
  anume({z,det}){const F=latura(A(7.1,26),A(7.1,58)),AL=[.80,.79,.76],NG=[.045,.05,.055];F.cut(z,F.w/2,.33,0,F.w/2,.33,.12,T,AL);for(let u=0;u<=F.w+.1;u+=2.65){F.cut(z,Math.min(u,F.w),.95,0,.17,.95,.17,T,AL);F.cut(det,Math.min(u,F.w),1.93,0,.21,.04,.21,T,m(AL,1.08))}for(let u=.3;u<F.w;u+=.19)if((u%2.65)>.22&&(u%2.65)<2.45)F.cut(z,u,1.18,0,.075,.52,.02,V,m(NG,.85+(u*37%1)*.4));
    // containerul albastru și brațul macaralei
    const b=A(12.5,42);z.cutie(b[0],1.35,b[1],ANG+Math.PI/2,5,1.25,1.2,V,[.07,.25,.44]);const p=(v,y)=>V3(A(11.5,v),y),br=(v0,y0,v1,y1,g)=>{const a=p(v0,y0),c=p(v1,y1),d=p(v1,y1+g),e=p(v0,y0+g);z.quad(a,c,d,e,V,NG);z.quad(e,d,c,a,V,NG);z.quad(e,d,d.clone().setX(d.x+.2),e.clone().setX(e.x+.2),V,m(NG,1.6))};br(36,2.6,36.6,3.7,.5);br(36.6,3.8,46.5,3.55,.42);br(46.2,3.6,47.4,2.4,.35);
    // stâlpul vechi din colț, cu firma mică și coșul de lemn
    const s=A(5.2,2.0);z.strung(...s,[[.17,.1],[.13,8.4]],8,V,[.20,.13,.08]);const c=A(5.9,1.3);for(let i=0;i<8;i++){const a=i*.785;det.cutie(c[0]+Math.cos(a)*.22,.62,c[1]+Math.sin(a)*.22,-a,.02,.38,.07,V,[.36,.18,.07])}}};
// ================================================ Ion Creangă: școala bej din spatele zidului pictat (zidul e în src/repere.js)
const E=loc(-369.7,93.2);
corp[6754]=(z,det)=>{const H=13.4,c=[.66,.56,.43],B=[16.4,34.6,-61,-20.7],o={c:'#ecebe6',canat:3,sus:.55},Y=[0,1,2,3].map(e=>[1.0+e*3.25,2.9+e*3.25]);const L=lat(E,B);casa(z,det,E,B,H,c,L.map(K=>sir(K.w,3.35,1.9,Y,o,1)),{soclu:[.6,[.42,.36,.30]],corn:m(c,.9)});for(const K of L){for(let u=K.w/2-Math.floor((K.w-2)/3.35)*1.675;u<=K.w;u+=3.35)if(u>.3)K.cut(z,u,H/2,.09,.22,H/2,.12,T,m(c,1.06));K.cut(z,K.w/2,H+.35,-.1,K.w/2,.4,.12,T,m(c,.95))}z.plan([[E(16.4,-61),E(34.6,-61),E(34.6,-20.7),E(16.4,-20.7)]],H,S.BITUM,[1.1,1.1,1.1])};
const zidS={id:'nv_zid',o:[-369.7,93.2],az:AZ,goleste:[dr(-1.2,41,-20,-5.4)],garduri:[],sol:[{m:'asfalt_vechi',h:.13,c:'#a19a90',p:dr(-1.2,41,-9,-6.9)}],
  pomi:[[5,3.5,-13.6,112],[12,11,-13,98],[5,22,-12.6,104],[0,31,-13.4,96],[12,38.5,-12.4,88],[5,29.9,-6.1,104]],obiecte:[]};
// ================================================ casa albă modernă, cu geamul înclinat sub fronton
const G1=loc(-43.8,388.8),CB=[-1,11.4,9.6,30.4];
corp[7563]=(z,det)=>{const c=[.86,.855,.83],MA={c:'#4a2618'},H=5.0,h=3.1,F=latura(G1(CB[1],CB[2]),G1(CB[0],CB[2])),K=casa(z,det,G1,CB,H,c,[[[1.0,3.6,.35,2.9,{...MA,canat:2}],[4.1,5.7,.08,2.9,{...MA,canat:2}],[5.8,10.6,.35,2.9,{...MA,canat:4}],[4.7,5.4,3.65,4.75,{...MA,canat:1}],[7.8,9.5,3.55,4.95,{...MA,canat:2}]],sir(20.8,3.6,1.3,[[.9,2.4],[3.5,4.7]],{...MA,canat:2}),sir(12.4,3.6,1.3,[[.9,2.4],[3.5,4.7]],{...MA,canat:2}),sir(20.8,3.6,1.3,[[.9,2.4],[3.5,4.7]],{...MA,canat:2})],{soclu:[.3,[.42,.36,.30]],corn:null});
  coama(z,G1,CB,H,h,'v',[.17,.13,.12],c,.65,S.TIGLA2,[.20,.10,.06]);// geamul înclinat urmează panta acoperișului
  const p=(u,n,y)=>V3(F.p(u,n),y),pa=u=>H+h*Math.min(u,F.w-u)/(F.w/2)-.55;for(const [a,b,n,k] of[[1.0,4.0,.03,[.16,.07,.04]],[1.1,1.98,.045,[.07,.10,.13]],[2.08,2.95,.045,[.09,.13,.16]],[3.05,3.9,.045,[.07,.10,.13]]]){const j=n<.04?3.55:3.66,e=n<.04?0:.1;z.quad(p(a,n,j),p(b,n,j),p(b,n,pa(b)-e),p(a,n,pa(a)-e),V,k)}
  F.cut(z,.45,1.55,.05,.45,1.55,.08,S.PIATRA,[.95,.80,.66]);F.cut(z,11.6,1.55,.05,.7,1.55,.08,S.PIATRA,[.95,.80,.66]);F.cut(det,.15,2.6,.14,.05,2.5,.05,V,[.12,.07,.05])};
const alba={id:'nv_alba',o:[-43.8,388.8],az:AZ,goleste:[dr(-1.6,29.4,3.2,9.6)],garduri:[],ziduri:[[11.8,18.6,8.9,9.2]],sol:[{m:'pavele',h:.13,p:dr(-1.6,19,3.4,9.6)}],pomi:[[12,16,4.8,84],[0,24,4.9,78]],obiecte:[['coupe',4.6,6.4,4,1,.02,'#8d9192'],['tufis',-1.1,7.6,30,1.1,.02],['tufis',-.6,6.2,130,.8,.02]],
  anume({z}){const F=latura(G1(18.7,9),G1(11.8,9)),LE=[.11,.055,.035];for(const u of[.25,2.4,4.6,6.6])F.cut(z,u,1,0,.27,1,.27,S.PIATRA,[1,.86,.72]);for(const [a,b] of[[.55,2.1],[2.7,4.3],[4.9,6.3]])for(let y=.25;y<1.85;y+=.17)F.cut(z,(a+b)/2,y,0,(b-a)/2,.068,.02,V,LE)}};
// ================================================ magazinul albastru de vopsele, lângă Brâncoveanu
const K1=loc(126.8,541.6),KB=[2.6,18,-36.6,-10.2];
corp[7843]=(z,det)=>{const H=3.7,h=1.05,AB=[.045,.14,.36],L=lat(K1,KB),q=(u,v,y)=>V3(K1(u,v),y);
  L.forEach((K,i)=>{const n=Math.round(K.w/.36);for(let j=0;j<n;j++){const u=(j+.5)*K.w/n,top=H+(i%2?0:h*(1-Math.abs(u/K.w*2-1)))-.02;K.cut(z,u,top/2,j%2?.03:0,K.w/n/2,top/2,.02,V,m(AB,j%2?1.08:.82))}K.cut(z,K.w/2,.15,.03,K.w/2,.15,.06,S.BETON,[.8,.8,.78])});
  const um=(KB[0]+KB[1])/2,o=.5,TA=[.72,.70,.62];doua(z,q(KB[0]-o,KB[2]-o,H-.03),q(um,KB[2]-o,H+h+.04),q(um,KB[3]+o,H+h+.04),q(KB[0]-o,KB[3]+o,H-.03),S.TABLA,TA,[.5,.5,.46]);doua(z,q(um,KB[2]-o,H+h+.04),q(KB[1]+o,KB[2]-o,H-.03),q(KB[1]+o,KB[3]+o,H-.03),q(um,KB[3]+o,H+h+.04),S.TABLA,TA,[.5,.5,.46]);
  // intrarea dinspre curte: ușă, ferestre și copertină
  const C=L[1];for(const [u,l,y0,y1,c] of[[20,2.4,1,2.5,[.09,.11,.13]],[16.4,1.9,.1,2.5,[.75,.76,.75]],[11,2.4,1,2.5,[.09,.11,.13]],[4,3,.1,3,[.55,.57,.58]]]){C.cut(z,u,(y0+y1)/2,.05,l/2+.07,(y1-y0)/2+.07,.02,V,[.8,.8,.78]);C.cut(z,u,(y0+y1)/2,.06,l/2,(y1-y0)/2,.025,V,c)}C.cut(z,17.6,2.8,.75,4.6,.05,.8,V,m(AB,1.3),{jos:1})};
const kober={id:'nv_kober',o:[126.8,541.6],az:AZ,goleste:[dr(-3.9,18.6,-30,-3.2)],garduri:[],ziduri:[[2.4,18.4,-7.9,-7.7]],sol:[{m:'asfalt_vechi',h:.13,c:'#aaa59b',p:dr(-3.9,2.6,-34,-3.6)},{m:'iarba',h:.12,p:dr(2.6,18.4,-10.2,-7.8)}],pomi:[[5,16.6,-5.8,58],[4,-3.3,-12,56]],
  firme:[{pct:[[6.2,-7.62],[9.6,-7.62]],w:3.4,h:1.35,y:1.35,d:'kober'},{pct:[[4.2,-10.08],[6.9,-10.08]],w:2.7,h:1.15,y:2.0,d:'kober_af'}],obiecte:[['logan',4.6,-4.9,2,1,.02,'#1c2a5a'],['tufis',14,-8.9,20,.8,.02],['tufis',11.6,-9.1,90,.6,.02]],
  anume({z,det}){const F=latura(K1(2.4,-7.8),K1(18.4,-7.8)),RO=[.20,.055,.04];for(let u=0;u<=F.w;u+=2.3)F.cut(z,u,.8,0,.04,.8,.04,V,RO);for(const y of[.25,1.45])F.cut(z,F.w/2,y,0,F.w/2,.025,.02,V,RO);for(let u=.14;u<F.w;u+=.15)F.cut(det,u,.85,0,.009,.62,.009,V,RO)}};
// ================================================ agroland, la colțul cu Tudor Vladimirescu
const G2=loc(-532.7,-53.8);
corp[6889]=(z,det)=>{const c=[.72,.71,.69],H=6.5,MA={c:'#4a2418',canat:2},AL={c:'#eeeeea',canat:2},P=[[7,8],[.3,8],[.6,31.4],[-4.4,31.5],[-4.4,36.6],[10.4,36.4],[10.2,11]].map(p=>G2(...p)),L=P.map((p,i)=>latura(p,P[(i+1)%7]));
  L.forEach((K,i)=>{const {w}=K,G=i===0?[[1.6,2.5,.9,2.7,AL],[3.3,4.8,.9,2.7,AL],[1.5,3.0,4.4,5.9,MA],[4.2,5.6,4.4,5.9,MA]]:i===6?[[1.1,2.2,.05,2.7,AL],[1.9+.4,3.5,4.2,5.9,MA]]:i===5?sir(w,3.2,1.8,[[.6,2.8],[4.3,5.9]],MA):i===1?sir(w,4.6,1.2,[[1,2.5],[4.3,5.8]],MA):[];zidGol(z,K,0,H,T,c,G);for(const g of G)geam(z,det,K,g,c);K.cut(z,w/2,.3,.02,w/2,.3,.04,T,m(c,.7));K.cut(z,w/2,H-.05,.2,w/2+.2,.1,.24,V,[.34,.04,.04],{jos:1});for(const u of[.1,w-.1])K.cut(det,u,3.3,.09,.05,3.1,.05,V,[.40,.05,.045])});
  L[6].cut(z,L[6].w/2,3.15,.5,L[6].w/2,.32,.5,V,[.60,.03,.045],{jos:1});L[0].cut(z,.5,3.15,.4,.5,.32,.4,V,[.60,.03,.045],{jos:1});ape(z,G2,[.2,10.2,8,36.4],H,1.7,RT,.35,1);for(const u of[6.0,6.35])L[0].cut(det,u,1.5,.12,.14,.28,.1,V,[.62,.63,.62])};
const agro={id:'nv_agro',o:[-532.7,-53.8],az:AZ,goleste:[dr(-3.4,11.2,2.9,6.5)],garduri:[],sol:[{m:'asfalt_vechi',h:.13,c:'#a59f95',p:dr(.2,11.2,2.9,8)}],pomi:[[0,-.8,3.7,84],[0,10.4,3.4,80]],obiecte:[['hatch',6.4,1.2,2,1,.02,'#4a4d52']],
  firme:[{pct:[[4.6,7.9],[1.7,7.9]],w:2.9,h:1.35,y:2.95,d:'agroland'},{pct:[[5.55,7.89],[4.65,7.89]],w:.9,h:1.35,y:2.95,d:'caine'}]};
// ================================================ Muncitori: casa neterminată, vila cu arcade și vila cu gard auriu
const U=loc(1081.6,1413.4),NT=[-8,6.8,-24,-12.4];
corp[9308]=(z,det)=>{const CA=[.95,.42,.27],BE=[.62,.58,.52],L=lat(U,NT),H=7.1,ne=[.035,.03,.028];
  L.forEach((K,i)=>{const {w}=K,st=i===2?[0,4.3,6.2,8.6,10.5,w]:[0,w/3,w*2/3,w];for(const e of[0,1]){const y0=.7+e*3.2;st.slice(1).forEach((b,j)=>{const a=st[j];if(i===2&&j===2){K.pan(z,a,b,-2.6,y0,y0+3,V,ne,[.07,.05,.04]);return}if(i===2&&(j===1||j===3)){K.pan(z,a,b,-2.6,y0,y0+3,S.CARAMIDA,m(CA,.5),m(CA,.6));return}const gl=b-a>3.2?[[(a+b)/2-.95,(a+b)/2+.95,y0+.95,y0+2.45]]:[];zidGol(z,K,y0,y0+3,S.CARAMIDA,CA,gl,a,b);for(const g of gl){K.pan(z,g[0],g[1],-.3,g[2],g[3],V,ne,[.06,.045,.04]);K.cut(z,(g[0]+g[1])/2,g[3]+.12,.01,.95+.2,.12,.03,S.BETON,BE)}})}
    K.cut(z,w/2,.35,.02,w/2,.35,.06,S.BETON,m(BE,.9));for(const y of[3.75,6.95])K.cut(z,w/2,y,.05,w/2+.06,.17,.12,S.BETON,BE,{jos:1});st.forEach((u,j)=>K.cut(z,Math.min(w-.16,Math.max(.16,u)),H/2,i===2&&j>0&&j<5?.12:.02,.17,H/2,.17,S.BETON,m(BE,1.08)))});
  const F=L[2];F.cut(z,7.4,3.75,.5,3.4,.14,.9,S.BETON,BE,{jos:1});for(const u of[4.4,6.2,8.6,10.4])F.cut(z,u,3.5,1.2,.17,3.5,.17,S.BETON,m(BE,1.1));F.cut(z,7.4,6.95,.6,3.4,.17,.9,S.BETON,BE,{jos:1});for(let k=0;k<5;k++)F.cut(z,7.4,.07+k*.07,2.6-k*.3,3.6,.07+k*.07,.3,S.BETON,m(BE,1.1));F.cut(z,7.4,1.7,-.4,1.1,1.0,.02,V,[.42,.44,.46]);ape(z,U,NT,H,1.9,[.62,.26,.18],.6)};
corp[9335]=(z,det)=>{const B=[18.6,28,-17,-8.6],c=[.82,.70,.66],H=9.2,MA={c:'#4a261a',canat:2,arc:1,arcL:T},Y=[.45,3.5,6.4],L=lat(U,B),RU=[.62,.24,.20];
  casa(z,det,U,B,H,c,[sir(9.4,3,1.2,[[4.3,5.8]],{c:'#4a261a'}),Y.flatMap((y,e)=>[[1.2,2.5,y+.1,y+2.35,MA],[3.6,4.9,y+.1,y+2.35,MA],[6,7.3,y+.1,y+2.35,MA]]),Y.flatMap((y,e)=>e?[[1.4,2.6,y+.5,y+2.3,MA],[4.1,5.5,y+.1,y+2.35,MA],[6.9,8.1,y+.5,y+2.3,MA]]:[[1.2,3.1,y+.1,y+2.4,MA],[4,5.6,y+.1,y+2.4,MA],[6.6,8.2,y+.1,y+2.4,MA]]),[]],{soclu:[.4,[.55,.47,.42]]});
  // loggiile cu arce pe fața dinspre Muncitori și balconul din colț
  const q=(a,b)=>latura(U(...a),U(...b)),W=q([17.4,-17],[17.4,-7.6]),S1=q([17.4,-7.4],[28,-7.4]);arce(z,det,W,3,.45,2.8,m(c,1.08),{bal:0});arce(z,det,W,3,3.45,2.75,m(c,1.08));for(const y of[.35,3.32])W.cut(z,W.w/2,y,-.55,W.w/2+.1,.12,.75,T,m(c,1.05),{jos:1});W.cut(z,W.w/2,6.28,-.55,W.w/2+.15,.1,.8,T,m(c,1.05),{jos:1});W.cut(z,W.w/2,6.95,-.1,W.w/2,.05,.06,T,c);for(let u=.2;u<W.w;u+=.26)W.cut(det,u,6.65,-.1,.045,.28,.045,V,m(c,1.1));for(const u of[.2,3.1,6.3,W.w-.2])W.cut(z,u,7.8,-.1,.14,1.45,.14,T,m(c,1.08));
  arce(z,det,S1,3,.45,2.8,m(c,1.08),{bal:0});S1.cut(z,S1.w/2,3.36,-.55,S1.w/2+.1,.13,.7,T,m(c,1.05),{jos:1});S1.cut(z,S1.w/2,4.25,-.05,S1.w/2,.05,.06,T,c);for(let u=.2;u<S1.w;u+=.26)S1.cut(det,u,3.85,-.05,.045,.38,.045,V,m(c,1.1));
  coama(z,U,[17.6,28.2,-17,-7.8],H,2.2,'v',RU,c,.55,S.TIGLA2,[.45,.30,.26]);coama(z,U,[17.3,23,-14.6,-10],H,1.9,'u',RU,c,.45,S.TIGLA2,[.45,.30,.26])};
corp[9286]=(z,det)=>{const B=[2.4,14.6,22.6,39.6],c=[.74,.70,.62],H=8.8,MA={c:'#2b2c2f',canat:2},F=lat(U,B)[0],w=F.w,RO=[1.5,.26,.20];
  casa(z,det,U,B,H,c,[[[.9,2.3,1,2.6,MA],[2.6,3.9,1,2.6,MA],[.9,2.3,4.6,6.4,MA],[2.6,3.9,4.6,6.4,MA],[5.1,7.1,.1,3.2,{...MA,canat:3}],[5.1,7.1,3.9,6.9,{...MA,canat:3}],[8.3,9.6,1,2.6,MA],[9.9,11.3,1,2.6,MA],[8.3,9.6,4.6,6.4,MA],[9.9,11.3,4.6,6.4,MA]],sir(17,3.4,1.4,[[1,2.6],[4.6,6.4]],MA),[],sir(17,3.4,1.4,[[1,2.6],[4.6,6.4]],MA)],{soclu:[.6,[.5,.46,.40]]});
  for(const u of[4.6,7.6])col(z,F.p(u,1.5),.2,7.3,.24,m(c,1.08));F.cut(z,6.1,7.6,.8,2,.16,.95,T,m(c,1.08),{jos:1});F.cut(z,6.1,3.6,.7,1.7,.12,.8,T,c,{jos:1});F.cut(z,6.1,4.2,1.45,1.5,.45,.02,V,[.09,.09,.1]);for(const u of[.25,w-.25,4.3,7.9])F.cut(z,u,H/2,.06,.22,H/2,.09,T,m(c,1.1));F.cut(z,w/2,4.05,.05,w/2,.08,.08,T,m(c,1.1));
  ape(z,U,B,H,2.6,RO,.55,1);const g=(a,b,H1,h,v)=>coama(z,U,[a,b,v,30],H1,h,'v',RO,c,.4,S.TIGLA2,[.6,.45,.35],[.62,.045,.035]);g(10.4,14.6,H-.1,1.5,22.4);g(2.4,6.6,H-.1,1.5,22.4);g(6.2,10.8,H+.8,1.9,21.6);const Q=latura(U(10.8,21.6),U(6.2,21.6));Q.cut(z,Q.w/2,H+.4,-.2,Q.w/2,.5,.2,T,c);Q.cut(z,Q.w/2,H+1.4,.02,.7,.55,.02,V,[.05,.05,.06])};
const AU=[1.15,.62,.07];
const muncitori={id:'nv_muncitori',o:[1081.6,1413.4],az:AZ,goleste:[dr(-19,11,-24,-3.7),dr(16.3,28.6,-8,-4),dr(-18,24,3.4,11)],garduri:[],ziduri:[[-1,23,8.5,8.8],[17,28,-6.1,-5.9]],harta(D){D.b[9308][5]=inel([[NT[0],NT[2]],[NT[1],NT[2]],[NT[1],NT[3]],[NT[0],NT[3]]].map(p=>U(...p)));D.b[9308][1]=71},
  sol:[{m:'asfalt_vechi',h:.13,c:'#a8a195',p:dr(-19,11,-12.4,-3.7)},{m:'pamant',h:.12,p:dr(-1,23,3.6,8.4)}],pomi:[[4,-14.5,-14.5,70],[0,-17,4.6,78]],obiecte:[[1.5,5.4,.85],[3.2,6.3,.8],[7.5,6.2,.8],[8.8,5.2,.6],[12.6,6.6,.7],[17,6.2,.85],[20,5.6,.7],[5.4,5,.55]].map(([u,v,k],i)=>['tufis',u,v,i*57,k,.02]),
  anume({z,det}){const F=latura(U(23,8.6),U(-1,8.6)),st=[0,3.6,7.2,9.4,14,17.4,20.8,24],PI=[.80,.72,.60];for(const u of st){F.cut(z,Math.min(23.8,Math.max(.2,u)),1.35,0,.27,1.35,.27,S.PIATRA,PI);F.cut(z,Math.min(23.8,Math.max(.2,u)),2.74,0,.33,.06,.33,S.BETON,[1.3,1.25,1.15])}
    // panouri de fier forjat auriu, cu vârful curbat și volute
    const voluta=(u,y,r,s)=>{for(let k=0;k<11;k++){const a=k*.62,R=r*(1-k*.075);F.cut(det,u+s*Math.cos(a)*R,y+Math.sin(a)*R,0,.055,.032,.022,V,AU)}};st.slice(1).forEach((b,i)=>{const a=st[i]+.3,e=b-.3,um=(a+e)/2,l=e-a,p=i===2||i===3;if(!p)F.cut(z,um,.32,0,l/2,.32,.14,S.PIATRA,PI);const y0=p?.12:.7,yt=u=>2.15+.55*Math.cos((u-um)/l*Math.PI);for(let u=a+.08;u<e;u+=.14)F.cut(det,u,(y0+yt(u))/2,0,.021,(yt(u)-y0)/2,.018,V,AU);const n=12;for(let k=0;k<n;k++){const u=a+l*(k+.5)/n;F.cut(z,u,yt(u),0,l/n/2+.02,.04,.025,V,AU)}for(const y of[y0+.05,1.25])F.cut(z,um,y,0,l/2,.03,.025,V,AU);for(const s of[-1,1])for(const [d,y,r] of[[.24,1.65,.26],[.24,.98,.2],[.1,2.0,.18]])voluta(um+s*l*d,y,r,s)});
    // gardul de lemn al casei neterminate
    const G=latura(U(-17,-8.6),U(9.5,-8.6)),LE=[.23,.16,.11],r=alea(3074);for(let u=0;u<=G.w;u+=2.4)G.cut(z,u,.6,0,.05,.6+r()*.08,.05,V,LE);for(const y of[.55,1.0])for(let u=1.2;u<G.w;u+=2.4)G.cut(z,u,y+(r()-.5)*.08,.05,1.22,.05,.015,V,m(LE,.8+r()*.5));
    const N=latura(U(17,-6),U(28.4,-6)),NG=[.03,.032,.036],AL=[.80,.72,.68];for(let u=0;u<=N.w+.1;u+=2.85){N.cut(z,Math.min(u,N.w),.95,0,.17,.95,.17,T,AL)}N.cut(z,N.w/2,.25,0,N.w/2,.25,.1,T,AL);for(let u=.15;u<N.w;u+=.13)N.cut(det,u,1.1,0,.01,.62+.14*Math.abs(Math.sin(u/2.85*Math.PI)),.01,V,NG);for(const y of[.6,1.5])N.cut(z,N.w/2,y,0,N.w/2,.02,.015,V,NG)}};
// ================================================ vila cu coloane înalte și gardul cu arce de piatră
const X=loc(604.8,976.2),XB=[1.2,13.2,17.4,32.8];
corp[8805]=(z,det)=>{const c=[.80,.76,.68],AL=[.90,.88,.82],MA={c:'#4a2416',canat:2,arc:1,arcL:T},H=7.2,F=lat(X,XB)[0],w=F.w;
  casa(z,det,X,XB,H,c,[[[1.3,2.6,.9,2.9,MA],[5.2,6.8,.1,2.9,MA],[8.9,10.3,.9,2.9,MA],[1.3,2.6,4.1,6.2,MA],[5.2,6.8,3.7,6.4,MA],[8.9,10.3,4.1,6.2,MA]],sir(15.4,3.4,1.2,[[.9,2.6],[4.2,6]],MA),[],sir(15.4,3.4,1.2,[[.9,2.6],[4.2,6]],MA)],{soclu:[.5,[.62,.55,.46]]});
  F.cut(z,w/2,3.45,.05,w/2+.05,.09,.08,T,AL);for(const u of[.2,3.5,8.4,w-.2])for(let y=.7;y<H-.4;y+=.5)F.cut(det,u,y,.03,.2,.21,.05,T,AL);
  // porticul: patru coloane pe două niveluri, balcon cu balustradă și fronton cu două ferestre în arc
  for(const u of[4.2,4.75,7.25,7.8])col(z,F.p(u,1.7),.2,6.6,.2,AL);F.cut(z,6.0,3.42,.85,2.1,.13,.9,T,AL,{jos:1});F.cut(z,6.0,4.4,1.6,1.3,.05,.07,T,AL);for(let u=4.9;u<7.2;u+=.24)F.cut(det,u,3.95,1.6,.045,.4,.045,V,AL);F.cut(z,6.0,6.98,.85,2.25,.22,1.0,T,AL,{jos:1});F.cut(z,6.0,.1,1.4,2.2,.1,.9,S.DALE,[1,1,1]);
  ape(z,X,XB,H,2.6,[.48,.24,.18],.5);const a=XB[1]-8.15,b=XB[1]-3.85;coama(z,X,[a,b,15.7,23],H+1.7,1.5,'v',[.48,.24,.18],AL,.3,S.TIGLA2,[.7,.66,.6]);const Q=latura(X(b,15.7),X(a,15.7)),gs=[[.9,1.8,H+.45,H+1.6,{c:'#4a2416',canat:1,arc:1,arcL:T}],[2.5,3.4,H+.45,H+1.6,{c:'#4a2416',canat:1,arc:1,arcL:T}]];zidGol(z,Q,H+.1,H+1.75,T,AL,gs);for(const g of gs)geam(z,det,Q,g,AL);for(const q of[latura(X(a,15.7),X(a,21)),latura(X(b,21),X(b,15.7))])q.pan(z,0,q.w,0,H+.1,H+1.75,T,AL,AL);
  // balconul lateral cu fier forjat
  F.cut(z,9.7,3.5,.5,1.1,.08,.55,T,AL,{jos:1});for(let u=8.65;u<10.8;u+=.13)F.cut(det,u,4.0,1.0,.01,.45,.01,V,[.03,.03,.035]);F.cut(z,9.7,4.45,1.0,1.1,.025,.025,V,[.03,.03,.035])};
const vilaC={id:'nv_vila',o:[604.8,976.2],az:AZ,goleste:[dr(-6,11.4,2.6,10.2)],harta(D){D.b[8805][5]=inel([[XB[0],XB[2]],[XB[1],XB[2]],[XB[1],XB[3]],[XB[0],XB[3]]].map(p=>X(...p)))},garduri:[],ziduri:[[-5.6,11,7.3,7.6]],sol:[{m:'pavele',h:.13,p:dr(-5.6,11,7.7,17)},{m:'iarba',h:.12,p:dr(-6,11.4,5.4,7.2)}],pomi:[[0,4.3,4.3,70],[4,-2.6,10.4,44]],obiecte:[['tufis',-1.8,11,20,1,.02],['tufis',7.4,6.4,80,.7,.02],['tufis',3,6.5,150,.6,.02],['suv',-1.4,3.9,80,1,.02,'#e8e9ea']],
  anume({z,det}){const F=latura(X(11,7.4),X(-5.6,7.4)),PI=[.92,.84,.72],NG=[.03,.03,.033],st=[0,1.9,3.6,6.9,10.2,10.9,14.4,16.6];for(const u of st)F.cut(z,Math.min(16.4,Math.max(.2,u)),1.05,0,.2,1.05,.2,S.PIATRA,PI);
    // arcele de piatră cu grilaj rotund, apoi porțile negre
    for(const [a,b] of[[3.6,6.9],[6.9,10.2]]){const um=(a+b)/2,r=1.35,yc=.75;F.cut(z,um,.36,0,(b-a)/2,.36,.13,S.PIATRA,PI);for(let i=0;i<16;i++){const x=-r+(i+.5)*r/8,y=yc+Math.sqrt(r*r-x*x)*.82;F.cut(z,um+x,(y+1.98)/2,0,r/16+.01,Math.max(.02,(1.98-y)/2),.12,T,PI)}for(const s of[-1,1])F.cut(z,um+s*1.5,1.35,0,.16,.63,.12,T,PI);for(let x=-r+.1;x<r;x+=.15){const y=yc+Math.sqrt(r*r-x*x)*.8;F.cut(det,um+x,(yc+y)/2,0,.011,(y-yc)/2,.011,V,NG)}for(const q of[.35,.7]){for(let k=0;k<9;k++){const t=(k+.5)/9*Math.PI;F.cut(det,um+Math.cos(t)*r*q,yc+Math.sin(t)*r*q*.8,0,.1*q+.03,.018,.015,V,NG)}}F.cut(z,um,2.05,0,(b-a)/2,.05,.2,S.TIGLA2,[.6,.42,.34])}
    for(const [a,b] of[[.2,1.7],[2.1,3.4],[11.1,14.2],[14.6,16.4]]){const l=b-a;for(let u=a+.06;u<b;u+=.13)F.cut(det,u,1.0,0,.011,.85+.25*Math.sin((u-a)/l*Math.PI),.011,V,NG);for(const y of[.2,1.1,1.8])F.cut(z,(a+b)/2,y,0,l/2,.022,.018,V,NG);F.cut(z,(a+b)/2,.45,-.01,l/2,.28,.008,V,NG)}}};
// ================================================ blocul reabilitat alb cu roșu de pe Negru Vodă și garajul ruginit din curte (poza_8855)
const NR=loc(231.7,590.5),NP=[[205.9,576.4],[212.7,568.5],[203.9,560.9],[189.3,577.8],[208.0,593.9],[205.5,596.8],[229.5,617.4],[230.9,615.8],[236.5,620.6],[251.1,603.8],[253.4,605.8],[275.8,579.9],[258.9,565.4],[251.3,574.3],[259.6,581.4],[248.0,594.7],[245.1,592.2],[233.7,605.4],[216.5,590.7],[219.0,587.8]];
corp[7870]=(z,det)=>{const H=15.2,ALB=hex('#eceae4'),PL=hex('#4a4d50'),RO=hex('#a82824'),GR=hex('#3a3e42'),AC=hex('#3d4044'),WM={c:'#f4f3ef',canat:2},WM3={c:'#f4f3ef',canat:3};
  const Y=[2.7,5.8,8.9,12.0].map(y=>[y,y+1.65]),YB=[[0.65,1.35]],L=NP.map((p,i)=>latura(p,NP[(i+1)%NP.length]));
  const balc=(K,u,bw)=>{const ad=.95,h=2.55;for(let e=0;e<4;e++){const y0=2.55+e*3.1;K.cut(z,u,y0+.52,ad/2,bw/2,.52,ad/2,T,RO);K.cut(z,u,y0+1.06,ad+.02,bw/2+.05,.05,.06,T,m(ALB,.96));K.pan(z,u-bw/2,u+bw/2,ad+.015,y0+1.12,y0+h-.1,V,[1,1,1],[1,1,1],[6,3,0,.72]);K.cut(z,u,y0+h-.05,ad/2,bw/2+.03,.08,ad/2+.03,T,m(ALB,.94))}for(const s of[-1,1])K.cut(z,u+s*(bw/2+.16),(2.55+H)/2,ad/2+.02,.18,(H-2.55)/2,ad/2+.02,T,RO);K.cut(z,u,H+.06,ad/2,bw/2+.36,.1,ad/2+.12,V,AC,{jos:1})};
  const band=(K,u,lw,c)=>K.cut(z,u,(2.25+H)/2,.06,lw/2,(H-2.25)/2,.07,T,c);
  // 20 laturi ale blocului în formă de U (sens orar → normalele ies spre exterior)
  const BMAP={0:[5.2],1:[3.2],2:[7.2,15.5],3:[8.5,17.2],5:[8.2,16.4,24.2],8:[7.4,15.2],10:[9.0,18.2,26.8],11:[6.6,15.2],12:[5.8],13:[5.5],14:[8.8],16:[8.4],17:[6.8,15.8],19:[8.6]};
  L.forEach((K,i)=>{const {w}=K,bs=(BMAP[i]||[]).filter(u=>u>2.1&&u<w-2.1),pas=w>12?3.3:3.5;
    let G=w>4.2?sir(w,pas,1.55,Y,w>10?WM3:WM,1.25):[];
    G=G.filter(g=>!bs.some(u=>g[1]>u-2.0&&g[0]<u+2.0));
    const GB=w>6?sir(w,5.0,1.0,YB,{c:'#d8dad8',canat:1},1.6):[];
    zidGol(z,K,2.2,H,T,ALB,G);zidGol(z,K,0,2.2,T,PL,GB);
    for(const g of G)geam(z,det,K,g,ALB);for(const g of GB)geam(z,det,K,g,PL);
    K.cut(z,w/2,2.24,.04,w/2+.03,.05,.05,T,m(ALB,.92));
    K.cut(z,w/2,H-.05,.18,w/2+.2,.15,.22,V,AC,{jos:1});
    K.cut(z,w/2,H-.28,.08,w/2+.1,.08,.12,T,m(ALB,.96));
    for(const u of bs)balc(K,u,w>12?3.4:2.9);
    // accente verticale gri-închis și roșii la colțurile curții
    if(i===12||i===13||i===1||i===11)band(K,Math.min(w-1.2,2.1),1.8,GR);
    if(i===0||i===14||i===16||i===17||i===19){band(K,.9,1.1,RO);if(w>9)aer(z,det,K,w-2.2,7.1,.02,alea(7870+i))}});
  // acoperiș în patru ape gri-închis (#3d4044) peste toate cele 4 aripi ale U-ului
  const RK=[.22,.24,.28];z.plan([NP],H-.1,V,AC);
  ape(z,NR,[-40.3,-28.6,-3.7,18.5],H,2.3,RK,.55,1);
  ape(z,NR,[-29.0,16.2,9.9,22.0],H,2.3,RK,.55,0);
  ape(z,NR,[11.2,26.2,-25.3,19.3],H,2.4,RK,.55,1);
  ape(z,NR,[3.7,26.1,-37.1,-25.1],H,2.2,RK,.55,0)};
// curtea din poza_8855: garajul metalic ruginit pe partea stângă și copacii din curte (departe de aleea e[937])
const nvRosu={id:'nv_rosu',o:[231.7,590.5],az:AZ,goleste:[dr(-38.5,-15.5,-29.5,-8.5)],garduri:[],
  sol:[{m:'asfalt_vechi',h:.12,c:'#a39c92',p:dr(-38,-15.5,-26,-8.5)}],
  pomi:[[5,-28.0,-10.2,82],[12,-22.5,-10.4,74],[5,-34.5,-10.0,78],[12,-18.8,-20.5,80],[5,-18.0,-28.5,84],[5,2.5,-22.5,88],[12,7.2,-16.5,92],[5,8.2,-6.8,86],[12,1.5,-1.5,76]],
  obiecte:[['suv',-23.5,-8.2,130,1,.02,'#3a3f45'],['sedan',-31.8,-12.6,0,1,.02,'#e8e8e6'],['sedan',5.0,-8.5,90,1,.02,'#1f2226'],['hatch',7.5,2.5,0,1,.02,'#dcdfe2'],['tufis',-20.5,-9.8,35,.9,.02],['tufis',6.4,-11.5,110,.85,.02],['tufis',8.8,-4.2,60,.8,.02]],
  anume({z,det}){const r=alea(8855),RU=[.44,.22,.13],RK=[.24,.14,.10];
    // garajul principal din tablă cutată ruginită (pe amprenta b[7827], >10m vest de aleea e[937])
    const tabla=(K,H,u0=0,u1=K.w)=>{const n=Math.max(1,Math.round((u1-u0)/.34));for(let i=0;i<n;i++){const u=u0+(i+.5)*(u1-u0)/n;K.cut(z,u,H/2+.02,i%2?.025:0,(u1-u0)/n/2,H/2+.02+(r()-.5)*.03,.015,S.TABLA,m(RU,.75+r()*.5))}};
    const G=[-37.0,-21.4,-17.2,-11.7],[F,S1,B,S2]=lat(NR,G);
    // peretele din față (+v) cu o boxă deschisă pentru mașina albă și uși duble ruginite
    tabla(B,2.35,0,3.2);tabla(B,2.35,7.4,B.w);B.cut(z,5.3,2.22,.02,2.1,.14,.06,S.TABLA,RK);
    B.pan(z,3.2,7.4,-4.9,0,2.25,V,[.06,.05,.05],[.08,.07,.06]);B.cut(z,3.2,1.15,-2.45,.06,1.15,2.45,V,RK);B.cut(z,7.4,1.15,-2.45,.06,1.15,2.45,V,RK);
    // uși ruginite închise și canat deschis spre exterior
    for(const u of[9.6,12.6]){B.cut(det,u,1.12,.04,1.3,1.08,.025,S.TABLA,m(RU,.82+r()*.28));B.cut(det,u,1.12,.055,.025,1.08,.02,V,RK);for(const y of[.4,1.85])B.cut(det,u,y,.055,1.3,.025,.02,V,RK)}
    for(const K of[F,S1,S2])tabla(K,2.35);
    const q=(u,v,y)=>V3(NR(u,v),y),o=.32;
    doua(z,q(G[0]-o,G[2]-o,2.62),q(G[1]+o,G[2]-o,2.62),q(G[1]+o,G[3]+o,2.32),q(G[0]-o,G[3]+o,2.32),S.TABLA,m(RU,.82),RK);
    // șopronul mic ruginit din spate (amprenta b[7825], >11m vest de e[937])
    const G2=[-24.2,-19.6,-25.0,-22.0];for(const K of lat(NR,G2))tabla(K,2.4);
    doua(z,q(G2[0]-.25,G2[2]-.25,2.65),q(G2[1]+.25,G2[2]-.25,2.65),q(G2[1]+.25,G2[3]+.25,2.38),q(G2[0]-.25,G2[3]+.25,2.38),S.TABLA,m(RU,.76),RK)}};
export const negruVoda=[crang,santier,curte,colt,zidS,alba,kober,agro,muncitori,vilaC,nvRosu];
