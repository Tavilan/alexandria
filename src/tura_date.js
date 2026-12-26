// Datele turei de noapte. Traseul e în metri, în coordonatele jocului (x spre est, z spre sud); parcarea de sus în s (nord) și d (est)
// față de reperul restaurantului de piatră, ca în src/scene/padure.js. Personajele sunt inventate.
const S=Math.sin(Math.PI/180),C=Math.cos(Math.PI/180);
export const la=(s,d)=>[571.1+s*S+d*C,-965.3-s*C+d*S];
export const PLECARE=[-185,-105.7],DEPARTE=[-435,-325]; // unde te aștepți cu mașina; de unde vin ceilalți
// benzile de la intrarea dinspre oraș (din data/padure_tura.json, firul terenurilor) până în parcarea de sus; întoarcerea ocolește rândul din mijloc
export const TRASEU={
  dus:[[335.7,-716.5],[338.8,-721.6],[341.9,-726.7],[344.9,-732],[347.4,-737.6],[349.8,-743.1],[352.2,-748.6],[354.3,-754.3],[356.1,-760.1],[357.9,-765.8],[359.9,-771.3],[362.1,-776.9],[364.5,-782.2],[367.6,-786.9],[371.7,-790.9],[376.3,-794.4],[381.3,-797.4],[386.6,-799.6],[392.3,-801.4],[398,-803.5],[403.6,-805.9],[409.1,-808.6],[414.4,-811.5],[419.4,-815.4],[423.6,-819.9],[427.4,-824.7],[430.8,-829.8],[433.9,-834.9],[437.2,-839.8],[440.6,-844.6],[444.6,-848.1],[449.8,-850.1],[455.6,-851.4],[461.4,-852.5],[467.3,-853.4],[473.2,-854.1],[479.1,-854.7],[485.1,-855.3],[491,-855.7],[497,-856.1],[503,-856.5],[509,-856.9],[515,-857.3],[520.9,-857.7],[526.9,-858.1],[532.9,-858.5],[538.9,-858.9],[544.9,-859.4],[550.8,-859.8],[556.9,-860.3],[563.1,-862],[568.5,-865.4],[572.9,-870.1],[576,-875.5],[578.3,-881.3],[580.1,-887.1],[581.6,-893],[582.5,-899.1],[582.9,-905.2],[582.7,-911.4],[581.9,-917.4],[580.6,-923.5],[578.9,-928.3],[576.8,-933.5],[572.9,-942],[570.1,-953],[570.5,-964],[571.2,-972],[568.5,-978.3],[564.5,-980],[560.6,-977.8],[559.2,-972]],
  intors:[[559.6,-963],[562.6,-954],[566.8,-946],[571.2,-938],[574.2,-931.5],[576.6,-925.3],[578.2,-919.8],[579.2,-914],[579.7,-908.2],[579.6,-902.3],[579,-896.5],[577.8,-890.8],[576.2,-885.1],[574.3,-879.6],[571.7,-874.4],[568.5,-869.8],[564.3,-866.3],[559.2,-864],[553.6,-863.1],[547.6,-862.8],[541.6,-862.3],[535.7,-861.9],[529.7,-861.5],[523.7,-861.1],[517.7,-860.7],[511.8,-860.3],[505.8,-859.9],[499.8,-859.5],[493.8,-859.1],[487.8,-858.7],[481.8,-858.2],[475.8,-857.6],[469.9,-856.9],[463.9,-856.1],[457.9,-855.1],[452,-853.9],[446,-852.3],[440.3,-849],[436.3,-844.1],[432.9,-839.2],[429.6,-834],[426.4,-829],[423,-824.2],[419.3,-819.8],[415.1,-815.9],[410.2,-812.8],[404.9,-810.1],[399.6,-807.6],[394.1,-805.4],[388.5,-803.5],[382.7,-801.6],[377.1,-798.8],[372,-795.3],[367.3,-791.3],[363.3,-786.4],[360.3,-780.9],[358,-775.3],[355.8,-769.7],[353.9,-763.9],[352.2,-758.2],[350.3,-752.6],[348.1,-747.1],[345.7,-741.6],[343.3,-736.1],[340.6,-730.9],[337.6,-725.8],[334.5,-720.7],[332.9,-718.1]]};
export const TINTA=[13.6,-6.6];
// boxele: una în fiecare parcare, cu piesa ei
export const BOXE=[{p:la(5.9,-7.1),n:'manea_crinul'},{p:[454,-824],n:'manea_gratar'},{p:[606,-882],n:'manea_moped'}];
// mașinile adunate: rândul din mijloc, lângă restaurant și la nord; pe celelalte locuri le împarte aduna(). a: 0 cu fața spre vest, π spre est, π/2 spre sud
const mij=(i,m,c,o)=>{const s=8.6-2.75*i;return{s,d:-6.3-.13*s,a:(o.vest?0:Math.PI)-.13,m,c,...o}},P=Math.PI/2;
export const PARCATE=[mij(0,'lux','#0b0c0f',{}),mij(1,'coupe','#6d1013',{vest:1,neon:4}),mij(3,'suvm','#1a1b1e',{}),mij(5,'coupe','#e6e6e2',{neon:1}),
  {s:4,d:5.9,a:0,m:'sedan',c:'#14233f',lum:1},{s:1.2,d:5.9,a:Math.PI,m:'lux',c:'#d9d9d4'},{s:-4.3,d:5.9,a:0,m:'suvm',c:'#0f2e27'},{s:22.4,d:-3.6,a:P,m:'coupe',c:'#111214',lum:1}];
// grupurile de sus: în locurile lăsate libere
export const GRUPURI=[
  {s:3.1,d:-6.7,r:1.05,rot:.4},
  {s:-2.3,d:-6,r:1,rot:1.3},
  {s:-1.5,d:5.6,r:.95,rot:2.2}];
// echipele de tineri: fiecare se mută la grupul de care te apropii, ca toate parcările să fie pline fără sute de oameni
export const ECHIPE=[['male_adult_06','male_adult_09','female_adult_01','male_adult_02','male_adult_07'],['male_adult_02','female_adult_09','male_adult_06','male_adult_09'],['male_adult_09','female_adult_02','male_adult_06'],['male_adult_07','female_adult_01','male_adult_02','male_adult_09'],['male_adult_06','female_adult_09']];
const LUXE=['lux','coupe','suvm','sedan','lux','suvm','coupe','sedan','break_','hatch'],CUL=['#0b0c0f','#e9e9e6','#14233f','#6d1013','#4b4f55','#1b1c1f','#9a9fa4','#0f2e27','#24262b','#c9c4b6'];
/** Umple locurile de parcare din data/padure_tura.json. Întâi alege locurile grupurilor, cu mașini de-o parte și de alta, apoi împarte restul.
 * parcare: [{x,z,a,rand}], liber(x,z,a): încape o mașină acolo, max: câte mașini în plus */
export function aduna(parcare,liber,max){const r=n=>{const v=Math.sin(n*127.1+3.7)*43758.5453;return v-Math.floor(v)},sus=la(0,-3),L=parcare.map((p,i)=>({...p,i,ok:liber(p.x,p.z,p.a)&&!(/^sus, (mijloc|la restaurantul)/.test(p.rand)&&Math.hypot(p.x-sus[0],p.z-sus[1])<40)})),G=[],M=new Map(),vecin=(p,k)=>{const q=L[p.i+k];return q&&q.rand===p.rand&&q.ok&&Math.hypot(q.x-p.x,q.z-p.z)<3.4?q:null};
  for(const p of [...L].sort((a,b)=>r(a.i)-r(b.i)))if(p.ok&&!M.has(p.i)&&vecin(p,1)&&vecin(p,-1)&&G.length<16&&G.every(g=>Math.hypot(g.x-p.x,g.z-p.z)>15)){G.push({x:p.x,z:p.z,r:1,rot:r(p.i+9)*6.28});M.set(p.i,null);for(const k of[1,-1])M.set(p.i+k,L[p.i+k])}
  for(const p of [...L].sort((a,b)=>r(a.i+500)-r(b.i+500))){if([...M.values()].filter(Boolean).length>=max)break;if(p.ok&&!M.has(p.i))M.set(p.i,p)}
  return{grupuri:G,masini:[...M.values()].filter(Boolean).sort((a,b)=>r(a.i+500)-r(b.i+500)).slice(0,max).map(p=>({x:p.x,z:p.z,a:p.a+(r(p.i+40)<.45?Math.PI:0)+(r(p.i+60)-.5)*.05,m:LUXE[r(p.i+70)*LUXE.length|0],c:CUL[r(p.i+80)*CUL.length|0],lum:r(p.i+90)<.07?1:0,neon:r(p.i+100)<.1?1+(r(p.i+110)*4|0):0}))}}
// ce cântă în mașina ta, pe rând; boxele din parcări au piesele lor
export const PIESE=['manea_tura','manea_moped','manea_drept'];
