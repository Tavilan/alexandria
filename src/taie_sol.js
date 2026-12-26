// Scoate din harta solului bucățile care intră în dreptunghiurile date în cadrul unei scene: trotuarul, iarba și pietonalul de pe locul parcărilor reale.
const CS=200;
export function taieSol(D,o,az,dreptunghiuri,straturi=['walk','verge','ped','ground']){
  const A=az*Math.PI/180,SI=Math.sin(A),CO=Math.cos(A),W=(s,d)=>[o[0]+s*SI+d*CO,o[1]-s*CO+d*SI];
  const inR=(x,y)=>{const a=x/10-o[0],b=-y/10-o[1];return[a*SI-b*CO,a*CO+b*SI]},inH=(s,d)=>{const p=W(s,d);return[Math.round(p[0]*10),Math.round(-p[1]*10)]};
  const cit=r=>{const P=[];let x=0,y=0;for(let i=0;i<r.length;i+=2){x+=r[i];y+=r[i+1];P.push(inR(x,y))}return P},scr=P=>{let a=0,b=0;const z=[];for(const q of P){const [X,Y]=inH(...q);z.push(X-a,Y-b);a=X;b=Y}return z};
  const tai=(P,f)=>{const o=[];P.forEach((a,i)=>{const b=P[(i+1)%P.length],u=f(a),v=f(b);if(u>=0)o.push(a);if((u>=0)!==(v>=0)){const t=u/(u-v);o.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}});return o.length>2?o:null},arie=P=>Math.abs(P.reduce((s,a,i)=>{const b=P[(i+1)%P.length];return s+a[0]*b[1]-b[0]*a[1]},0)/2);
  for(const R of dreptunghiuri){const C=[[R[0],R[2]],[R[1],R[2]],[R[1],R[3]],[R[0],R[3]]].map(p=>W(...p)),I=C.map(p=>Math.floor(p[0]/CS)),J=C.map(p=>Math.floor(-p[1]/CS));
    for(let i=Math.min(...I);i<=Math.max(...I);i++)for(let j=Math.min(...J);j<=Math.max(...J);j++){const T=D.t[i+','+j];for(const n of straturi){if(!T?.[n])continue;T[n]=T[n].flatMap(p=>{const L=p.map(cit),s=L[0].map(q=>q[0]),d=L[0].map(q=>q[1]);if(Math.max(...s)<R[0]||Math.min(...s)>R[1]||Math.max(...d)<R[2]||Math.min(...d)>R[3])return[p];
      return[[q=>q[1]-R[3]],[q=>R[2]-q[1]],[q=>R[3]-q[1],q=>q[1]-R[2],q=>R[0]-q[0]],[q=>R[3]-q[1],q=>q[1]-R[2],q=>q[0]-R[1]]].map(F=>{const M=L.map(P=>F.reduce((P,f)=>P&&tai(P,f),P));return M[0]&&arie(M[0])>.3?[scr(M[0]),...M.slice(1).filter(m=>m&&arie(m)>.3).map(scr)]:null}).filter(Boolean)})}}}}
