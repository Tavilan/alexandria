// Strada Mihai Viteazul, după fotografii (poza_9322, poza_9298, poza_9414, poza_9334, poza_9344).
// Cartier rezidențial nou în vestul orașului: bloc P+2+M crem pe curbă, clădire modernă albă cu perete-cortină,
// vile contemporane albe și din cărămidă maro cu garduri din lamele orizontale, locuri libere cu iarbă și mașini parcate pe trotuar.
import {S} from '../materiale.js';
import {corp, latura} from '../fatade.js';
import {alea, dr} from './ghica.js';
import {V, T, m, lat, casa, coama, ape} from './negru_voda.js';
import {lo} from './vedea.js';
import {B, AL, LE, NE} from './balcescu.js';
import {inele} from './antonescu.js';
import {lamele} from './decembrie.js';

const ALB = [.90, .90, .88];
const CREM = [.88, .82, .68];
const PIERS = [.84, .75, .64];
const TAUPE = [.64, .58, .51];
const CARAM_M = [.46, .28, .22];
const ANTR = [.17, .18, .20];
const GRI_D = [.28, .29, .31];
const GRI_M = [.50, .51, .53];
const GRI_C = [.72, .72, .70];
const STICLA = [.20, .28, .36];
const LEMN_R = [.36, .16, .13];

// stâlpi de gard din beton tencuit cu capac și panouri cu lamele orizontale între ei
const gardLamele = (z, K, hPlinta, hTotal, cStalp, cLam, {pas = 2.9, gros = .11, nLam = 6} = {}) => {
  if (hPlinta > 0) {
    K.cut(z, K.w / 2, hPlinta / 2, 0, K.w / 2, hPlinta / 2, gros, B, cStalp === ALB ? GRI_M : m(cStalp, .9));
  }
  const n = Math.max(1, Math.round(K.w / pas)), l = K.w / n;
  for (let i = 0; i <= n; i++) {
    const u = Math.min(K.w - .14, Math.max(.14, i * l));
    K.cut(z, u, hTotal / 2, 0, .14, hTotal / 2, gros + .03, T, cStalp);
    K.cut(z, u, hTotal + .04, 0, .17, .04, gros + .06, B, m(cStalp, 1.04));
  }
  const y0 = hPlinta + .1, hSpan = hTotal - .14 - y0, step = hSpan / nLam;
  for (let i = 0; i < n; i++) {
    const uc = (i + .5) * l, hw = Math.max(.1, l / 2 - .16);
    for (let j = 0; j < nLam; j++) {
      K.cut(z, uc, y0 + (j + .5) * step, 0, hw, step * .38, .025, V, m(cLam, j % 2 ? .95 : 1.05));
    }
  }
};

// gard simplu din plasă metalică pe soclu jos de beton
const gardPlasa = (z, K, h = 1.65, hSoclu = .32) => {
  K.cut(z, K.w / 2, hSoclu / 2, 0, K.w / 2, hSoclu / 2, .10, B, GRI_C);
  const n = Math.max(1, Math.round(K.w / 2.6)), l = K.w / n;
  for (let i = 0; i <= n; i++) {
    const u = Math.min(K.w - .03, Math.max(.03, i * l));
    K.cut(z, u, h / 2, 0, .035, h / 2, .035, V, GRI_D);
  }
  for (let y = hSoclu + .35; y < h; y += .42) {
    K.cut(z, K.w / 2, y, 0, K.w / 2, .012, .012, V, GRI_M);
  }
  for (let u = .28; u < K.w - .1; u += .28) {
    K.cut(z, u, (hSoclu + h) / 2, 0, .009, (h - hSoclu) / 2, .009, V, GRI_M);
  }
};

// bordură joasă de beton de-a lungul unei laturi
const bordura = (z, Q, p1, p2, c = GRI_C) => {
  const K = latura(Q(...p1), Q(...p2));
  K.cut(z, K.w / 2, .09, 0, K.w / 2, .09, .10, B, c);
};

// copertine / balcoane albe orizontale pe fațada unui corp
const balcon = (z, K, u0, u1, y, ad = 1.15, cPlaca = ALB, cBal = [.92, .92, .90]) => {
  const uc = (u0 + u1) / 2, hw = (u1 - u0) / 2;
  K.cut(z, uc, y, ad / 2, hw, .09, ad / 2, B, cPlaca, {jos: 1});
  K.cut(z, uc, y + .95, ad - .04, hw, .04, .04, V, cBal);
  for (const s of [-1, 1]) K.cut(z, uc + s * (hw - .04), y + .5, ad / 2, .04, .46, ad / 2, V, cBal);
  for (let u = u0 + .22; u < u1 - .1; u += .28) {
    K.cut(z, u, y + .5, ad - .04, .022, .44, .022, V, cBal);
  }
};

// cutie aparat aer condiționat
const acUnit = (z, K, u, y) => {
  K.cut(z, u, y, .18, .42, .28, .18, V, [.86, .87, .85]);
  K.cut(z, u - .12, y, .37, .20, .20, .01, V, ANTR);
};

// ================================================ 1. Curba SW — blocul crem P+2+M, clădirea albă cu perete-cortină și pavilionul piersică
// poza_9322.jpg (-1684.0, -384.7, hdg 2.2) & poza_9298.jpg (-1644.6, -325.4, hdg 2.6)
const M1 = lo(-1663.5, -362.0, 149.7);
const B_ALB = lo(-1704.1, -359.1, 64.0); // aliniată cu b[3664] (lungime ~54m, adâncime ~15m)
const R_ALB = [-7.6, 7.6, -26.8, 26.8];
const R_BLOC = [2.6, 36.8, -23.2, -7.8]; // b[3659]: 34.2 x 15.4m, liber la 7.8m sud de MV (v=0)
const R_PAV = [-34.4, -12.0, -20.2, -4.4]; // b[3658]: 22.4 x 15.8m, liber de e[143] (u=-5.2) și e[32] (v=0.1..1.0)

// clădire modernă albă 4 etaje cu fâșie verticală de sticlă (b[3664])
corp[3664] = (z, det) => {
  const H = 13.6, w = ALB;
  const fereastra = {c: '#2a3440', canat: 2};
  const winCols = [];
  for (let i = 0; i < 14; i++) {
    const u = 2.6 + i * 3.6;
    if (i === 5 || i === 6) continue; // loc pentru peretele-cortină vertical
    for (let fl = 0; fl < 4; fl++) {
      winCols.push([u, u + 1.9, 1.1 + fl * 3.1, 2.7 + fl * 3.1, fereastra]);
    }
  }
  const L = casa(z, det, B_ALB, R_ALB, H, w, [[], [], winCols, winCols], {
    soclu: [.55, GRI_M],
    corn: GRI_C,
  });
  // peretele-cortină de sticlă pe fațadele lungi
  for (const idx of [2, 3]) {
    const K = L[idx];
    const cu = 22.6;
    K.cut(z, cu, H / 2 + .2, .12, 3.6, H / 2 - .2, .12, V, STICLA);
    for (let x = -3.6; x <= 3.65; x += 1.2) K.cut(det, cu + x, H / 2 + .2, .25, .045, H / 2 - .2, .025, V, GRI_D);
    for (let y = 1.0; y <= H; y += 3.1) K.cut(det, cu, y, .25, 3.65, .045, .025, V, GRI_D);
    K.cut(z, K.w / 2, H + .18, .12, K.w / 2 + .18, .18, .22, B, GRI_C);
  }
  z.plan([[[-7.6, -26.8], [7.6, -26.8], [7.6, 26.8], [-7.6, 26.8]].map(p => B_ALB(...p)).reverse()], H + .08, B, GRI_M);
};

// bloc P+2+M crem-gălbui cu parter antracit și balcoane albe traforate (b[3659])
corp[3659] = (z, det) => {
  const H = 10.6, ge = {c: '#25292e', canat: 2};
  const fS = [], fE = [];
  for (let i = 0; i < 6; i++) {
    const u = 2.6 + i * 5.2;
    fS.push([u, u + 3.4, .2, 2.9, ge]);
    fS.push([u + .4, u + 2.6, 3.9, 5.8, ge]);
    fS.push([u + .4, u + 2.6, 6.8, 8.7, ge]);
  }
  for (const u of [2.2, 6.6, 11.0]) {
    fE.push([u, u + 2.4, .2, 2.9, ge]);
    fE.push([u, u + 2.4, 3.9, 5.8, ge]);
    fE.push([u, u + 2.4, 6.8, 8.7, ge]);
  }
  const L = casa(z, det, M1, R_BLOC, H, CREM, [fE, fE, fS, fS], {
    soclu: [3.2, ANTR],
    corn: GRI_C,
  });
  // balcoane albe pe etajele 1 și 2
  for (const idx of [2, 3]) {
    const K = L[idx];
    for (let i = 0; i < 5; i++) {
      const u = 3.2 + i * 6.0;
      balcon(z, K, u, u + 3.6, 3.7, 1.05, ALB, [.92, .92, .88]);
      balcon(z, K, u, u + 3.6, 6.6, 1.05, ALB, [.92, .92, .88]);
    }
    K.cut(z, K.w / 2, H + .1, .35, K.w / 2 + .45, .1, .55, V, GRI_C, {jos: 1});
  }
  for (const idx of [0, 1]) {
    const K = L[idx];
    balcon(z, K, 4.2, 10.6, 3.7, 1.05, ALB, [.92, .92, .88]);
    balcon(z, K, 4.2, 10.6, 6.6, 1.05, ALB, [.92, .92, .88]);
    K.cut(z, K.w / 2, H + .1, .35, K.w / 2 + .45, .1, .55, V, GRI_C, {jos: 1});
  }
  ape(z, M1, R_BLOC, H, 2.5, GRI_D, .65);
};

// pavilion 2 etaje piersică-crem cu soclu maro, acoperiș cu lucarne și gard din plasă (b[3658])
corp[3658] = (z, det) => {
  const H = 5.9, ge = {c: '#3d3a34', canat: 2};
  const fL = [
    [2.4, 4.8, 1.1, 2.5, ge], [8.8, 11.2, 1.1, 2.5, ge], [15.4, 17.8, 1.1, 2.5, ge],
    [2.4, 4.8, 3.7, 5.1, ge], [8.8, 11.2, 3.7, 5.1, ge], [15.4, 17.8, 3.7, 5.1, ge],
  ];
  const L = casa(z, det, M1, R_PAV, H, PIERS, [[], [], fL, fL], {
    soclu: [.65, CARAM_M],
    corn: m(CARAM_M, .85),
  });
  coama(z, M1, R_PAV, H, 2.1, 'u', [.34, .24, .18], PIERS, .55);
  // lucarne frontale spre stradă
  const K = L[3];
  for (const u of [3.6, 10.0, 16.6]) {
    K.cut(z, u, H + .55, .45, 1.5, .55, .65, T, PIERS);
    K.cut(z, u, H + 1.15, .55, 1.75, .08, .85, V, [.30, .20, .15]);
  }
};

const mvPoarta = {
  id: 'mv_poarta',
  o: [-1663.5, -362.0],
  az: 149.7,
  faraFise: 1,
  inloc: [3664, 3659, 3658],
  goleste: [dr(2, 38, -7.6, -4.4), dr(-35, -10, -4.2, -1.6)],
  garduri: [],
  harta(D) { inele(D, M1, {3659: R_BLOC, 3658: R_PAV}); },
  ziduri: [[2.6, 36.8, -7.6, -7.2], [-34.4, -12.0, -4.2, -3.8]],
  sol: [
    {m: 'beton', h: .14, c: '#bdb8ae', p: dr(2.0, 38.0, -7.8, -4.2)},
    {m: 'iarba', h: .136, p: dr(4, 38, 4.4, 15.0)},
    {m: 'iarba', h: .137, p: dr(-34.6, -11.6, -21.0, -3.8)},
  ],
  pomi: [
    [4, 8.5, 8.0, 96],
    [4, 19.0, 10.5, 82],
    [0, -14.5, -1.8, 86], // doar în spatele curții? verificăm mai jos!
    [4, -36.5, -12.0, 118],
    [0, 38.0, -13.5, 92],
  ].filter(([, u, v]) => !(u > -16 && u < -10 && v > -4)), // păstrăm drumul complet liber
  obiecte: [
    ['stalp_b', 1.8, -4.6],
    ['stalp_b', 22.0, -4.6],
    ['stalp_b', -14.0, 5.2],
    ['tufis', 6.0, 5.8, 30, .9, .02],
    ['tufis', 14.5, 6.4, 90, 1.1, .02],
    ['tufis_alb', 30.0, -5.8, 20, .6, .02],
    ['cos', 4.6, -5.0, 0, 1, .14],
  ],
  anume({z}) {
    // gard cu lamele verticale antracit lângă parterul blocului P+2+M
    const Kb = latura(M1(2.2, -7.2), M1(37.2, -7.2));
    lamele(z, Kb, 1.9, ANTR, .16);
    // jardiniere verzi joase de-a lungul colțului blocului
    for (let u = 4.0; u <= 22.0; u += 4.5) {
      const Kj = latura(M1(u, -5.6), M1(u + 2.8, -5.6));
      Kj.cut(z, 1.4, .32, 0, 1.4, .32, .35, B, [.34, .46, .30]);
      Kj.cut(z, 1.4, .68, 0, 1.25, .14, .25, T, [.22, .36, .18]);
    }
    // gard din plasă metalică la pavilionul piersică
    gardPlasa(z, latura(M1(-34.4, -3.9), M1(-12.0, -3.9)), 1.65, .34);
    gardPlasa(z, latura(M1(-12.0, -3.9), M1(-12.0, -20.2)), 1.65, .34);
    bordura(z, M1, [1.5, -4.3], [38.5, -4.3]);
    bordura(z, M1, [-34.6, -3.6], [-11.8, -3.6]);
  },
};

// ================================================ 2. Colțul cu Aleea Alexandru cel Bun — vile albe moderne și Logan galben
// poza_9414.jpg (-1598.7, -293.7, hdg 5.1)
const M2 = lo(-1596.0, -292.5, 107.0);
const R_V61 = [-60.5, -49.5, 22.0, 36.2]; // b[3661]
const R_V60 = [-37.2, -19.8, -25.8, -8.4]; // b[3660]
const R_V35 = [17.0, 32.0, 13.8, 25.8]; // b[3635]

// vilă albă P+1 cu acoperiș antracit în patru ape (b[3661])
corp[3661] = (z, det) => {
  const H = 6.2, ge = {c: '#262b30', canat: 2};
  const f = [[2.2, 4.4, 1.1, 2.5, ge], [6.6, 8.8, 1.1, 2.5, ge], [2.2, 4.4, 3.8, 5.2, ge], [6.6, 8.8, 3.8, 5.2, ge]];
  const L = casa(z, det, M2, R_V61, H, ALB, [f, f, f, f], {soclu: [.45, GRI_M], corn: ANTR});
  ape(z, M2, R_V61, H, 2.1, ANTR, .55);
  for (const K of L) K.cut(z, K.w / 2, H + .06, .25, K.w / 2 + .45, .06, .35, V, ANTR, {jos: 1});
};

// vilă cub albă P+1 cu acoperiș plat/foarte jos închis (b[3660])
corp[3660] = (z, det) => {
  const H = 6.4, ge = {c: '#262a2e', canat: 2};
  const f = [[2.5, 5.2, 1.0, 2.5, ge], [9.0, 12.2, 1.0, 2.5, ge], [2.5, 5.6, 3.8, 5.4, ge], [9.2, 12.8, 3.8, 5.4, ge]];
  const L = casa(z, det, M2, R_V60, H, ALB, [f, f, f, f], {soclu: [.4, GRI_D], corn: ANTR});
  for (const K of L) K.cut(z, K.w / 2, H + .14, .18, K.w / 2 + .25, .14, .28, V, ANTR);
  ape(z, M2, R_V60, H + .15, 1.05, ANTR, .35);
  acUnit(z, L[3], 11.4, 3.2);
};

// vilă P+1 crem-maro pe partea de nord a MV (b[3635])
corp[3635] = (z, det) => {
  const H = 6.1, ge = {c: '#2b2522', canat: 2};
  const f = [[2.2, 4.6, 1.0, 2.4, ge], [7.2, 9.6, 1.0, 2.4, ge], [2.2, 4.6, 3.7, 5.2, ge], [7.2, 9.6, 3.7, 5.2, ge]];
  casa(z, det, M2, R_V35, H, [.86, .80, .70], [f, f, f, f], {soclu: [.45, TAUPE], corn: CARAM_M});
  ape(z, M2, R_V35, H, 2.2, [.28, .22, .20], .5);
};

const mvColtAlex = {
  id: 'mv_colt_alex',
  o: [-1596.0, -292.5],
  az: 107.0,
  faraFise: 1,
  inloc: [3661, 3660, 3635],
  goleste: [dr(-38, -16, -8.4, -5.0), dr(14, 34, 6.0, 12.6)],
  garduri: [],
  harta(D) { inele(D, M2, {3661: R_V61, 3660: R_V60, 3635: R_V35}); },
  ziduri: [[-37.2, -19.8, -8.0, -7.6], [16.5, 32.5, 10.6, 11.0]],
  sol: [
    {m: 'iarba', h: .136, p: dr(-18.0, -4.0, -14.0, -4.8)},
    {m: 'beton', h: .14, c: '#c4bfb5', p: dr(-37.8, -18.8, -8.4, -4.6)},
    {m: 'iarba', h: .136, p: dr(4.0, 36.0, 4.5, 12.8)},
  ],
  pomi: [
    [4, -40.0, -14.0, 74],
    [4, 14.0, 16.5, 82],
    [0, 34.5, 14.0, 76],
    [4, -56.0, 18.0, 88],
  ],
  obiecte: [
    // Dacia Logan galben-portocaliu parcată pe trotuarul din colț (poza_9414), strict în afara carosabilului (e[150] e la v=-1.8)
    ['logan', -5.8, -5.8, 107, 1, .14, '#e69b22'],
    ['stalp_b', -22.5, -5.0],
    ['stalp_b', 18.0, 4.8],
    ['tufis', -10.5, -7.5, 40, .85, .02],
    ['tufis', -14.0, -9.2, 110, 1.0, .02],
    ['tufis', 9.0, 7.2, 20, .8, .02],
    ['tufis_alb', 24.5, 9.6, 70, .7, .02],
  ],
  anume({z}) {
    // gard alb plin cu lamele gri la vila cub (b[3660])
    gardLamele(z, latura(M2(-37.4, -7.9), M2(-19.6, -7.9)), .45, 1.85, ALB, GRI_C, {pas: 3.0, nLam: 6});
    gardLamele(z, latura(M2(-19.6, -7.9), M2(-19.6, -25.8)), .45, 1.85, ALB, GRI_C, {pas: 3.0, nLam: 6});
    // gard gri deschis din lamele la vila b[3661]
    gardLamele(z, latura(M2(-60.8, 21.5), M2(-49.0, 21.5)), .42, 1.8, GRI_C, GRI_M, {pas: 2.9, nLam: 6});
    // gard alb modern la vila nord b[3635]
    gardLamele(z, latura(M2(16.6, 10.8), M2(32.4, 10.8)), .45, 1.8, ALB, GRI_M, {pas: 3.1, nLam: 6});
    // gard din plasă la terenul viran de pe colț
    gardPlasa(z, latura(M2(-18.5, -7.4), M2(-4.0, -7.4)), 1.55, .28);
    bordura(z, M2, [-37.6, -4.6], [-4.0, -4.6]);
  },
};

// ================================================ 3. Sectorul vestic drept — vila maro-cărămidă, magazia roșcată, triunghiul cu 3 pomi
// poza_9334.jpg (-1484.8, -279.6, hdg 4.6)
const M3 = lo(-1484.8, -279.6, 85.9);
const R_BOX = [-36.5, -21.5, -28.8, -16.8]; // b[3623] modern brown-brick & taupe flat-roof villa
const R_W32 = [-55.5, -40.5, -20.8, -8.2]; // b[3632] white 2-story gable villa
const R_N27 = [-9.2, 5.6, 13.2, 24.6]; // b[3627] warm beige/terracotta 2-story gable house
const R_N31 = [-29.4, -14.6, 13.4, 24.7]; // b[3631] peach/cream 2-story gable house

// vilă modernă pătrățoasă din cărămidă maro & tencuială taupe cu acoperiș plat (b[3623])
corp[3623] = (z, det) => {
  const H = 6.7, ge = {c: '#26292c', canat: 2};
  const f = [[1.8, 5.4, 1.0, 2.6, ge], [8.2, 11.4, 1.0, 2.6, ge], [1.8, 6.0, 3.9, 5.5, ge], [8.2, 12.2, 3.9, 5.5, ge]];
  const L = casa(z, det, M3, R_BOX, H, CARAM_M, [f, f, f, f], {soclu: [.4, GRI_D], corn: TAUPE});
  for (const K of L) {
    // etajul superior în tencuială taupe
    K.cut(z, K.w / 2, 5.2, .05, K.w / 2 + .04, 1.5, .06, T, TAUPE);
    K.cut(z, K.w / 2, H + .18, .08, K.w / 2 + .18, .22, .16, B, m(TAUPE, .88));
  }
  z.plan([[[-36.5, -28.8], [-21.5, -28.8], [-21.5, -16.8], [-36.5, -16.8]].map(p => M3(...p)).reverse()], H + .06, B, GRI_D);
  // magazie din lemn roșcat cu acoperiș în două ape lipită la est
  const Km = latura(M3(-21.2, -17.0), M3(-17.8, -17.0));
  Km.cut(z, 1.7, 1.45, -1.8, 1.7, 1.45, 1.8, V, LEMN_R);
  Km.cut(z, 1.7, 3.1, -1.8, 1.9, .18, 2.0, V, [.26, .14, .12]);
};

// vilă albă P+1 cu acoperiș antracit în două ape (b[3632])
corp[3632] = (z, det) => {
  const H = 6.2, ge = {c: '#22262b', canat: 2};
  const f = [[2.4, 4.8, 1.0, 2.5, ge], [8.8, 11.4, 1.0, 2.5, ge], [2.4, 5.0, 3.8, 5.3, ge], [8.8, 11.4, 3.8, 5.3, ge]];
  const L = casa(z, det, M3, R_W32, H, ALB, [f, f, f, f], {soclu: [.4, GRI_M], corn: ANTR});
  coama(z, M3, R_W32, H, 2.3, 'u', ANTR, ALB, .55);
  balcon(z, L[3], 4.0, 9.6, 3.65, 1.0, ALB, ANTR);
};

// casă bej-teracotă P+1 cu acoperiș închis (b[3627])
corp[3627] = (z, det) => {
  const H = 5.9, ge = {c: '#2e2520', canat: 2};
  const f = [[2.4, 4.6, 1.0, 2.4, ge], [9.4, 11.6, 1.0, 2.4, ge], [2.4, 4.6, 3.6, 5.0, ge], [9.4, 11.6, 3.6, 5.0, ge]];
  casa(z, det, M3, R_N27, H, [.76, .62, .50], [f, f, f, f], {soclu: [.45, TAUPE], corn: [.32, .20, .16]});
  coama(z, M3, R_N27, H, 2.4, 'v', [.30, .19, .15], [.76, .62, .50], .55);
};

// casă crem-piersică P+1 (b[3631])
corp[3631] = (z, det) => {
  const H = 5.9, ge = {c: '#2c2622', canat: 2};
  const f = [[2.4, 4.6, 1.0, 2.4, ge], [9.2, 11.4, 1.0, 2.4, ge], [2.4, 4.6, 3.6, 5.0, ge], [9.2, 11.4, 3.6, 5.0, ge]];
  casa(z, det, M3, R_N31, H, PIERS, [f, f, f, f], {soclu: [.45, GRI_C], corn: CARAM_M});
  coama(z, M3, R_N31, H, 2.4, 'v', [.36, .22, .16], PIERS, .55);
};

const mvVileVest = {
  id: 'mv_vile_vest',
  o: [-1484.8, -279.6],
  az: 85.9,
  faraFise: 1,
  inloc: [3623, 3632, 3627, 3631],
  goleste: [dr(-32, 12, 6.2, 12.6), dr(-56, -38, -7.8, -4.6)],
  garduri: [],
  harta(D) { inele(D, M3, {3623: R_BOX, 3632: R_W32, 3627: R_N27, 3631: R_N31}); },
  ziduri: [[-30.0, 6.0, 10.6, 11.0], [-56.0, -40.0, -6.2, -5.8]],
  sol: [
    // triunghiul verde din colțul nord cu 3 pomi tineri (poza_9334)
    {m: 'iarba', h: .138, p: [[7.5, 5.6], [16.5, 5.6], [12.0, 13.0]]},
    {m: 'beton', h: .14, c: '#c4bfb4', p: dr(-30.5, 6.5, 5.8, 11.2)},
    {m: 'beton', h: .14, c: '#c4bfb4', p: dr(-56.5, -39.5, -6.6, -2.8)},
  ],
  pomi: [
    [4, 9.2, 7.2, 54],
    [4, 12.8, 7.4, 58],
    [4, 11.5, 10.4, 52],
    [0, -11.5, 14.2, 82],
    [4, -34.0, -15.5, 68],
  ],
  obiecte: [
    // SUV gri și sedan roșu parcate pe marginea drumului (strict în afara axului e[123] la v=1.7)
    ['suv', -3.8, -2.4, 86, 1, .14, '#7d8489'],
    ['sedan', -25.0, 5.9, 266, 1, .14, '#a82822'],
    ['stalp_b', -14.0, 5.6],
    ['stalp_b', -42.0, -3.2],
    ['tufis', -10.8, 9.8, 50, .7, .02],
    ['pubela', -2.0, 9.8, 86, 1, .14],
  ],
  anume({z}) {
    // gard cu stâlpi albi și lamele maro/gri la vila maro-cărămidă (b[3623])
    gardLamele(z, latura(M3(-37.0, -16.0), M3(-21.0, -16.0)), .48, 1.85, ALB, CARAM_M, {pas: 2.8, nLam: 6});
    // gard din lamele gri la vila albă (b[3632])
    gardLamele(z, latura(M3(-56.0, -6.0), M3(-40.2, -6.0)), .45, 1.8, ALB, GRI_D, {pas: 2.9, nLam: 6});
    // gard zidărie & lamele crem-gri la casele nord (b[3631], b[3627])
    gardLamele(z, latura(M3(-29.8, 10.8), M3(-14.2, 10.8)), .46, 1.75, [.86, .82, .75], GRI_M, {pas: 3.0, nLam: 5});
    gardLamele(z, latura(M3(-9.6, 10.8), M3(6.0, 10.8)), .46, 1.75, [.86, .82, .75], TAUPE, {pas: 3.0, nLam: 5});
    bordura(z, M3, [-30.0, 5.6], [6.5, 5.6]);
    bordura(z, M3, [7.5, 5.6], [16.5, 5.6]);
  },
};

// ================================================ 4. Sectorul estic drept — vila albă cu ferestre mari antracit & vila cu logie
// poza_9344.jpg (-1432.9, -282.9, hdg 4.7)
const M4 = lo(-1432.9, -282.9, 85.0);
const R_N11 = [-21.6, -6.4, 14.2, 30.8]; // b[3611] north crisp white gable villa
const R_S14 = [-2.0, 12.6, -21.6, -10.2]; // b[3614] south white villa with stone loggia & dark slat fence
const R_S15 = [36.8, 51.4, -20.6, -9.4]; // b[3615] east neighbor white villa

// vilă albă P+1 cu ferestre mari antracit, pazie neagră și unitate AC (b[3611])
corp[3611] = (z, det) => {
  const H = 6.2, ge = {c: '#181c20', canat: 2};
  const fFront = [
    [2.2, 5.0, 1.0, 2.6, ge], [10.2, 13.0, 1.0, 2.6, ge],
    [1.8, 5.2, 3.8, 5.6, ge], [6.2, 9.0, 4.1, 6.2, ge], [10.0, 13.4, 3.8, 5.6, ge],
  ];
  const fSide = [[3.0, 5.4, 1.1, 2.5, ge], [10.0, 12.4, 1.1, 2.5, ge], [3.0, 5.4, 3.9, 5.4, ge], [10.0, 12.4, 3.9, 5.4, ge]];
  const L = casa(z, det, M4, R_N11, H, ALB, [fSide, fSide, fFront, fFront], {soclu: [.42, ANTR], corn: ANTR});
  coama(z, M4, R_N11, H, 2.8, 'v', ANTR, ALB, .65);
  acUnit(z, L[2], 9.4, 3.6);
};

// vilă albă P+1 cu logie cu coloane placate cu piatră și acoperiș jos antracit (b[3614])
corp[3614] = (z, det) => {
  const H = 6.2, ge = {c: '#1d2226', canat: 2};
  const fFront = [
    [2.0, 4.6, 1.0, 2.5, ge], [9.6, 12.2, 1.0, 2.5, ge],
    [2.0, 4.8, 3.8, 5.4, ge], [9.4, 12.2, 3.8, 5.4, ge],
  ];
  const L = casa(z, det, M4, R_S14, H, ALB, [fFront, fFront, fFront, fFront], {soclu: [.4, GRI_M], corn: ANTR});
  const K = L[3];
  balcon(z, K, 4.2, 10.2, 3.65, 1.15, ALB, ANTR);
  for (const u of [4.4, 10.0]) {
    K.cut(z, u, 3.1, .95, .24, 3.1, .24, S.PIATRA, [.78, .75, .70]);
  }
  ape(z, M4, R_S14, H, 1.9, ANTR, .55);
};

// vilă vecină estică (b[3615])
corp[3615] = (z, det) => {
  const H = 6.0, ge = {c: '#25292e', canat: 2};
  const f = [[2.2, 4.6, 1.0, 2.4, ge], [9.2, 11.6, 1.0, 2.4, ge], [2.2, 4.6, 3.7, 5.2, ge], [9.2, 11.6, 3.7, 5.2, ge]];
  casa(z, det, M4, R_S15, H, ALB, [f, f, f, f], {soclu: [.4, GRI_M], corn: ANTR});
  ape(z, M4, R_S15, H, 2.0, ANTR, .5);
};

const mvVileEst = {
  id: 'mv_vile_est',
  o: [-1432.9, -282.9],
  az: 85.0,
  faraFise: 1,
  inloc: [3611, 3614, 3615],
  goleste: [dr(-23, -5, 5.8, 12.6), dr(-4, 14, -9.8, -5.2)],
  garduri: [],
  harta(D) { inele(D, M4, {3611: R_N11, 3614: R_S14, 3615: R_S15}); },
  ziduri: [[-22.2, -5.8, 8.2, 8.6], [-2.8, 13.4, -6.6, -6.2], [36.2, 52.0, -6.6, -6.2]],
  sol: [
    {m: 'beton', h: .14, c: '#c8c3b9', p: dr(-23.0, -5.0, 4.8, 8.6)},
    {m: 'beton', h: .14, c: '#c8c3b9', p: dr(-5.0, 14.0, -6.8, -2.8)},
    {m: 'iarba', h: .137, p: dr(14.0, 35.8, -14.0, -3.4)},
  ],
  pomi: [
    [4, 16.5, -9.0, 74],
    [0, 26.0, -10.5, 86],
    [4, -3.0, 12.0, 68],
  ],
  obiecte: [
    // Dacia Logan MCV argintie parcată pe trotuarul din colț (poza_9344), strict în afara carosabilului (e[43] e la v=1.2)
    ['break_', -6.5, -4.2, 265, 1, .14, '#b8bdc2'],
    // pubelă neagră lângă poarta vilei nord b[3611]
    ['pubela', -11.8, 7.6, 85, 1, .14],
    ['stalp_b', -2.5, 5.2],
    ['stalp_b', 20.0, -3.4],
    ['tufis', 18.0, -6.2, 25, .85, .02],
    ['tufis_alb', 23.0, -6.5, 80, .75, .02],
    ['cos', -13.5, 7.5, 0, 1, .14],
  ],
  anume({z}) {
    // gard din soclu antracit, stâlpi albi și lamele orizontale gri la vila nord (b[3611])
    gardLamele(z, latura(M4(-22.2, 8.4), M4(-5.8, 8.4)), .50, 1.88, ALB, GRI_M, {pas: 2.9, nLam: 6});
    gardLamele(z, latura(M4(-5.8, 8.4), M4(-5.8, 28.0)), .50, 1.88, ALB, GRI_M, {pas: 2.9, nLam: 6});
    // gard din stâlpi albi și lamele antracit la vila sud (b[3614])
    gardLamele(z, latura(M4(-2.8, -6.4), M4(13.4, -6.4)), .46, 1.85, ALB, ANTR, {pas: 2.8, nLam: 6});
    gardLamele(z, latura(M4(-2.8, -6.4), M4(-2.8, -21.0)), .46, 1.85, ALB, ANTR, {pas: 2.8, nLam: 6});
    // panou banner verde-albastru-alb la colțul gardului (poza_9344)
    const Kban = latura(M4(-2.6, -6.25), M4(-.6, -6.25));
    Kban.cut(z, 1.0, 1.15, .02, .92, .48, .015, V, [.94, .95, .94]);
    Kban.cut(z, 1.0, 1.38, .04, .88, .12, .01, V, [.16, .48, .24]);
    Kban.cut(z, 1.0, 1.08, .04, .88, .12, .01, V, [.18, .38, .72]);
    // gard vecin est (b[3615])
    gardLamele(z, latura(M4(36.2, -6.4), M4(52.0, -6.4)), .46, 1.82, ALB, GRI_D, {pas: 3.0, nLam: 6});
    bordura(z, M4, [-23.0, 4.8], [-5.0, 4.8]);
    bordura(z, M4, [-5.0, -2.8], [14.0, -2.8]);
  },
};

export const mihaiViteazul = [mvPoarta, mvColtAlex, mvVileVest, mvVileEst];
