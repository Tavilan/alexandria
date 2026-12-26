// Firmele desenate de pe pietonala veche. Clădirile lor sunt în crinuri.js; aici s și d sunt coordonatele axei (s - 500, q).
const F=(d,w,h,y,s,q,arg,az=0)=>{const a=az*Math.PI/180,u=Math.cos(a)*w/2,v=Math.sin(a)*w/2;return{d,w,h,y,pct:[[s-500+u,q-v],[s-500-u,q+v]],arg}};
// fața mare a Winmarkt-ului merge de la (529,2; 12) la (502,9; 14,1)
const fata=(s,n)=>12+(529.2-s)*.0798-n,U=4.56,T=39.06;
export const centru={o:[262.15,118.4],az:132.01,goleste:[],faraFirme:['winmarkt','Carrefour Market','Pepco@268','PENNY@217','Happy Cinema','Crispy King','Market'],
  firme:[F('winmarkt',11.8,3.3,8.75,518,fata(518,.62),undefined,U),F('winmarkt',9,2.5,9.0,537.95,34,undefined,-90),F('carrefour',6.2,1.55,3.62,519.8,fata(519.8,.24),{v:1},U),F('reclame_etaj',8.6,1.5,3.66,510.6,fata(510.6,.24),undefined,U),
    ...[...Array(9)].map((_,i)=>F('fructe',1.7,1.75,.72,521.3-i*2.1,fata(521.3-i*2.1,-.02),{k:i},U)),
    F('afis_moda',3.4,6.6,6.2,500.93,15.05,undefined,T),F('afis_domo',3.4,6.6,6.2,497.43,17.89,undefined,T),
    F('intrare',1.35,6.6,2.3,536.6,19.82,undefined,-46.1),F('intrare',1.35,6.6,2.3,529.75,12.72,undefined,-46.1),
    F('penny_rand',12.8,2.0,.75,461.9,17.6),F('banca_rom',4.9,.6,3.5,442.5,17.28),F('afise',4.3,2.6,.45,437.2,17.58,{k:5}),F('afise',2.9,2.6,.45,432.85,17.58,{k:9}),F('afis_echipa',5.2,2.9,5.1,431.6,17.3)]};
