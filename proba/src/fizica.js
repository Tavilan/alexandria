// Fizica mopedului: două roți cu aderență proprie, transfer de greutate, cutie cu patru trepte, suspensie și înclinare cu inerție.
// Unghiuri: a = direcția (fața e spre −cos a, sin a), r = cât de repede se rotește, s = cât alunecă în lateral.
const cl=(v,a,b)=>v<a?a:v>b?b:v,G=9.81;
export const FATA=.62,SPATE=.60;const L=FATA+SPATE,HG=.62; // punțile și înălțimea centrului de greutate
export const TREPTE=[7.5,12.5,18.5,27];
// forța laterală a unui cauciuc: crește repede, atinge vârful pe la 8 grade, apoi cedează lin
const cauciuc=(al,max)=>-max*Math.sin(1.45*Math.atan(9.5*al));
export const stareNoua=()=>({vx:0,vz:0,u:0,s:0,r:0,st:0,dr:0,di:0,rol:0,rolV:0,pit:0,pitV:0,vy:0,tr:0,sch:0,rpm:.12,ax:0,aer:0,patina:0});
/** Un pas scurt. inp: {dx viraj, dy gaz sau frână, sp frâna de mână, mu aderența solului, moale cât de moale e solul} */
export function pasFizica(M,h,inp){const {dy,sp,mu=1,moale=0}=inp;
  // ghidonul nu sare dintr-o parte în alta, nici de la tastatură: intră repede, revine și mai repede
  const kd=Math.abs(inp.dx)<Math.abs(M.di)||inp.dx*M.di<0?11:5.5;M.di+=(inp.dx-M.di)*Math.min(1,h*kd);
  const fx=-Math.cos(M.a),fz=Math.sin(M.a),lx=-fx*0+Math.sin(M.a),lz=Math.cos(M.a);let u=M.vx*fx+M.vz*fz,s=M.vx*lx+M.vz*lz;const v=Math.hypot(u,s),au=Math.abs(u),sol=M.aer>.03?0:1;
  // derapajul pornește din frâna de mână și se ține din gaz și ghidon
  const trage=sp&&v>2.4&&u>0;if(trage)M.dr+=(1-M.dr)*Math.min(1,h*12);else{const tine=dy>.2&&Math.abs(M.di)>.18&&v>5&&Math.abs(s)>.8;M.dr-=M.dr*Math.min(1,h*(tine?.10:3.4))}const d=M.dr;
  // motorul
  let ax=0;const urc=TREPTE[M.tr],cob=M.tr?TREPTE[M.tr-1]*.72:-1;if(M.sch>0)M.sch-=h;else if(au>urc*.97&&M.tr<3&&dy>0){M.tr++;M.sch=.13}else if(au<cob){M.tr--;M.sch=.09}
  const tu=cl((au+(sp&&dy>0?5:0)+Math.abs(s)*d*.6)/TREPTE[M.tr],.1,1.05);M.rpm+=((dy>0?Math.max(tu,.22+.18*dy):Math.max(.12,tu*.92))-M.rpm)*Math.min(1,h*(dy>0?9:6));
  if(dy>0){const cuplu=.80+.38*Math.sin(cl(M.rpm,0,1)*2.6);ax=u<-.2?11*dy:dy*Math.min(7.4,92/Math.max(au,1))*cuplu*(M.sch>0?.18:1)*(1-.12*d)}
  else if(dy<0)ax=u>.15?dy*10.8*Math.min(1,mu):u>-1.7?dy*2.6:0;
  ax*=sol*(dy>0?Math.min(1,mu+.12):1);
  // greutatea trece în spate la gaz și în față la frână
  const tf=cl(M.ax*HG/L,-3.6,3.2),NF=Math.max(.6,G*SPATE/L-tf)*sol,NS=Math.max(.6,G*FATA/L+tf)*sol;
  // ghidonul: cât lasă aderența la viteza asta, plus contra-virajul pe care îl face orice pilot când fuge coada
  const beta=v>1.5?Math.atan2(s,Math.max(au,.8)):0,lat=8.7*Math.min(1,mu*1.02),smax=Math.min(.62,Math.atan(L*lat/Math.max(au*au,1))+.035+.10*d);
  const tint=-M.di*smax*(1+.25*d)+(u>0?beta*(.50+.38*d):0);M.st+=(cl(tint,-.72,.72)-M.st)*Math.min(1,h*(10+6*d));
  // forțele din cauciucuri
  const q=Math.max(au,1.1),sg=u<-.1?-1:1,alF=Math.atan2(s+M.r*FATA,q)-M.st*sg,alS=Math.atan2(s-M.r*SPATE,q);
  let mS=1.10*mu*NS*(1-.46*d),FxS=dy>0?ax*.55:ax*.35;if(trage){FxS=-mu*NS*.24;ax=(dy>0?ax*.55:Math.min(0,ax))-mu*NS*.24}
  mS=Math.sqrt(Math.max(.12*mS*mS,mS*mS-FxS*FxS));const FF=cauciuc(alF,1.16*mu*NF),FS=cauciuc(alS,mS);
  let ay=FF*Math.cos(M.st)+FS,ar=(FF*FATA*Math.cos(M.st)-FS*SPATE)/.40-M.r*(1.5+2.2*(1-d));
  // în derapaj ghidonul alege unghiul: cu el în curbă alunecarea ține, lăsat drept mopedul se adună singur
  if(d>.08&&v>3&&u>0&&sol){const bt=cl(M.di,-1,1)*.60;ay-=M.di*6.2*d;const rd=cl(ay/Math.max(u,4)-(bt-beta)*4.2,-2.9,2.9);ar+=((rd-M.r)*15-ar)*Math.min(1,d*1.25)}
  // coada nu trece de vreo 50 de grade, ca derapajul să se poată stăpâni
  const lim=.86;if(Math.abs(beta)>lim&&u>0)ar+=(beta-Math.sign(beta)*lim)*62-M.r*3;
  ax-=FF*Math.sin(M.st)*.55+Math.sign(u)*(au>.05?(.16+1.9*moale+(dy>0?0:.55+.03*au)):0)*sol+.0062*u*v;
  if(Math.abs(s)>1&&d>.2&&dy>0)ax-=Math.max(0,Math.hypot(u,s)-9)*.42*d; // în derapaj lung viteza se așază pe la 40–45 km/h, cât să intre în intersecții
  const u1=u+(ax+s*M.r)*h,s1=s+(ay-u*M.r)*h,r1=M.r+ar*h;
  // la pas roțile se rostogolesc pur și simplu; formula cauciucului intră treptat
  const k=cl((v-1.4)/2.4,0,1);u=u1;if(dy<=0&&au<.25&&dy>-.1)u*=Math.exp(-h*9);s=s1*k+s*Math.exp(-h*16)*(1-k);const rk=u*Math.tan(cl(-M.di*.6,-.6,.6))/L;if(k<1)M.st+=(-M.di*.6-M.st)*(1-k)*Math.min(1,h*10);M.r=cl(r1*k+(M.r+(rk-M.r)*Math.min(1,h*12))*(1-k),-3.4,3.4);
  M.ax+=(ax-M.ax)*Math.min(1,h*14);M.a+=M.r*h;const f2x=-Math.cos(M.a),f2z=Math.sin(M.a),l2x=Math.sin(M.a),l2z=Math.cos(M.a);
  // viteza rămâne unde era; se rotește doar mopedul sub ea (rotația a fost socotită mai sus)
  M.vx=f2x*u+l2x*s;M.vz=f2z*u+l2z*s;M.x+=M.vx*h;M.z+=M.vz*h;M.u=u;M.s=s;M.patina=cl((Math.abs(s)-1)/4,0,1)*(sol?1:0);
  // înclinarea: pendul amortizat spre unghiul de echilibru; în derapaj motorul stă mai drept
  const ac=u*M.r+(ay-u*M.r)*.35,rt=cl(Math.atan(ac/G)*(1-.42*d)-s*d*.012,-.80,.80);M.rolV+=((rt-M.rol)*92-M.rolV*13.5)*h;M.rol+=M.rolV*h;
  const pt=cl(-M.ax*(M.ax>0?.0165*(1.5-.5*M.tr/3)*(au<9?1.35:1):.0105),-.24,.12)+(M.aer>.05?-.05:0);M.pitV+=((pt-M.pit)*150-M.pitV*15)*h;M.pit+=M.pitV*h}
/** Suspensia: gf și gs sunt înălțimile solului sub roți */
export function suspensie(M,h,gf,gs){const g=(gf+gs)/2,e=g-M.y;if(e>-.012){M.vy+=(e*560-M.vy*26)*h;if(M.aer>.12)M.cazut=Math.max(M.cazut||0,-M.vy);M.aer=0}else{M.vy-=G*1.25*h;M.aer+=h}M.y+=M.vy*h;if(M.y<g-.07){M.y=g-.07;if(M.vy<0)M.vy*=-.1}M.pg=(M.pg||0)+(Math.atan((gs-gf)/L)-(M.pg||0))*Math.min(1,h*22)}
