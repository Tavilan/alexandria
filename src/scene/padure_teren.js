// Drumul, parcările, terenurile de sport, gardurile, pomii și felinarele de pe circuitul de la Pădure. s spre nord, d spre est, în metri, de la punctul (571.1, −965.3) din joc: x=571.1+d, z=−965.3−s.
import {DALE_PADURE,LINII_PARCARE} from './padure_sol.js';
export const padureTeren={id:'padure_teren',o:[571.1,-965.3],az:0,goleste:[],hl:.018,linii:LINII_PARCARE,harta(D){Object.assign(D.t,...Object.entries(DALE_PADURE).map(([k,v])=>({[k]:{...D.t[k],...v}})))}};
