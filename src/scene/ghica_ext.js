// Strada Alexandru Ghica Est / zona Str. București: punctul trafo și clădirea galbenă, copertinele de parcare și farmacia Catena.
import * as THREE from 'three';
import {S} from '../materiale.js';
import {corp, latura} from '../fatade.js';
import {DESENE, txt} from '../desene.js';
import {zidGol, geam} from '../scena.js';

const V = S.VOPSEA, T = S.TENCUIALA;
const AZ = 132.2, SI = Math.sin(AZ * Math.PI / 180), CO = Math.cos(AZ * Math.PI / 180);
const loc = (x, z) => (u, v) => [x + u * SI + v * CO, z - u * CO + v * SI];
const V3 = (p, y) => new THREE.Vector3(p[0], y, p[1]);
const ANG = Math.PI / 2 - AZ * Math.PI / 180;
const dr = (a, b, c, d) => [[a, c], [b, c], [b, d], [a, d]];
const r_ = (x, a, b, w, h, c) => { x.fillStyle = c; x.fillRect(a, b, w, h); };

// placă vizibilă din ambele părți: materialul L sus, vopsea k2 dedesubt
const doua = (z, a, b, c, d, L, k, k2 = k.map(v => v * .6)) => {
  if ((b.z - a.z) * (d.x - a.x) - (b.x - a.x) * (d.z - a.z) < 0) [a, b, c, d] = [d, c, b, a];
  z.quad(a, b, c, d, L, k);
  z.quad(d, c, b, a, V, k2);
};

// desene pentru firme, panouri și plăcuțe de loc de parcare
Object.assign(DESENE, {
  trafo_panou(x, w, h) {
    r_(x, 0, 0, w, h, '#e8e4da');
    x.strokeStyle = '#6c7278'; x.lineWidth = h * .06;
    x.strokeRect(h * .04, h * .04, w - h * .08, h - h * .08);
    r_(x, 0, 0, w, h * .28, '#8c2824');
    txt(x, 'PUNCT DE LUCRU', w * .5, h * .14, h * .15, '#fff', {lat: w * .84});
    txt(x, 'TELEORMAN', w * .5, h * .54, h * .18, '#2b323b', {lat: w * .84});
    txt(x, 'ALEXANDRIA', w * .5, h * .80, h * .14, '#5a6068', {lat: w * .72});
  },
  catena_panou(x, w, h) {
    const g = x.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#0c6b3d'); g.addColorStop(.55, '#198b4d'); g.addColorStop(1, '#0d5b34');
    x.fillStyle = g; x.fillRect(0, 0, w, h);
    r_(x, 0, h * .08, w, h * .22, '#e8eaec');
    txt(x, 'CATENA', w * .26, h * .19, h * .21, '#0f6d3f', {f: 'se', lat: w * .4});
    x.fillStyle = '#0f6d3f';
    x.beginPath(); x.arc(w * .53, h * .19, h * .08, 0, 7); x.fill();
    r_(x, w * .515, h * .13, w * .03, h * .12, '#e8412f');
    r_(x, w * .49, h * .175, w * .08, h * .03, '#e8412f');
    // bandă galbenă decorativă și mesaj
    r_(x, 0, h * .76, w, h * .24, '#f2d033');
    txt(x, 'Prețuri mici!', w * .22, h * .66, h * .14, '#fff', {it: 1, lat: w * .38});
    txt(x, 'Reduceri mari!', w * .72, h * .88, h * .15, '#145a32', {f: 'se', lat: w * .46});
    // accent portocaliu subtil central (ilustrație stilizată)
    x.fillStyle = '#f0ede3';
    x.beginPath(); x.arc(w * .52, h * .52, h * .18, 0, 7); x.fill();
    r_(x, w * .44, h * .54, w * .16, h * .22, '#b9342e');
  },
  catena_firma(x, w, h) {
    r_(x, 0, 0, w, h, '#107a42');
    r_(x, 0, h * .78, w, h * .22, '#f2d033');
    txt(x, 'CATENA', w * .28, h * .42, h * .54, '#fff', {f: 'se', lat: w * .46});
    x.fillStyle = '#fff';
    x.beginPath(); x.arc(w * .56, h * .42, h * .26, 0, 7); x.fill();
    r_(x, w * .545, h * .24, w * .03, h * .36, '#e23d2b');
    r_(x, w * .51, h * .39, w * .10, h * .06, '#e23d2b');
    txt(x, 'FARMACIE', w * .80, h * .42, h * .36, '#fff', {lat: w * .34});
  },
  parcare_678(x, w, h) {
    r_(x, 0, 0, w, h, '#dcded9');
    x.strokeStyle = '#333'; x.lineWidth = h * .12;
    x.strokeRect(0, 0, w, h);
    txt(x, '7', w * .5, h * .52, h * .72, '#1f2328');
  },
  parcare_8(x, w, h) {
    r_(x, 0, 0, w, h, '#dcded9');
    x.strokeStyle = '#333'; x.lineWidth = h * .12;
    x.strokeRect(0, 0, w, h);
    txt(x, '8', w * .5, h * .52, h * .72, '#1f2328');
  },
  parcare_23(x, w, h) {
    r_(x, 0, 0, w, h, '#e2e4df');
    x.strokeStyle = '#333'; x.lineWidth = h * .12;
    x.strokeRect(0, 0, w, h);
    txt(x, '23', w * .5, h * .52, h * .64, '#1f2328', {lat: w * .8});
  }
});

// ajutor pentru copertină curbată cu stâlpi metalici și contravântuiri
const copertinaCurbata = (z, det, Lfn, u0, u1, v0, v1, nBay, hEave, hArch, cRoof, cPost) => {
  const du = (u1 - u0) / nBay, vm = (v0 + v1) / 2, seg = 6;
  const yf = t => hEave + hArch * Math.sin(Math.PI * t);
  // tabla curbată din segmente
  for (let i = 0; i < seg; i++) {
    const t0 = i / seg, t1 = (i + 1) / seg;
    const va = v0 + (v1 - v0) * t0 - .18 * (t0 === 0 ? 1 : 0);
    const vb = v0 + (v1 - v0) * t1 + .18 * (t1 === 1 ? 1 : 0);
    doua(
      z,
      V3(Lfn(u0 - .25, va), yf(t0)),
      V3(Lfn(u1 + .25, va), yf(t0)),
      V3(Lfn(u1 + .25, vb), yf(t1)),
      V3(Lfn(u0 - .25, vb), yf(t1)),
      S.TABLA, cRoof, cRoof.map(c => c * .68)
    );
  }
  // pane longitudinale
  for (const t of [0, .5, 1]) {
    const v = v0 + (v1 - v0) * t, p = Lfn((u0 + u1) / 2, v);
    det.cutie(p[0], yf(t) - .06, p[1], ANG, (u1 - u0) / 2 + .2, .055, .045, V, cPost);
  }
  // stâlpi, grinzi transversale și contravântuiri
  for (let i = 0; i <= nBay; i++) {
    const u = u0 + i * du;
    for (const v of [v0 + .15, v1 - .15]) {
      const p = Lfn(u, v);
      det.strung(p[0], p[1], [[.042, .08], [.042, hEave]], 8, V, cPost);
    }
    const pm = Lfn(u, vm);
    det.cutie(pm[0], hEave - .05, pm[1], ANG, .045, .055, (v1 - v0) / 2 - .1, V, cPost);
    // diagonale la capete
    if (i === 0 || i === nBay) {
      const dir = i === 0 ? 1 : -1;
      for (const v of [v0 + .15, v1 - .15]) {
        const a = Lfn(u, v), b = Lfn(u + dir * .75, v);
        const K = latura(a, b);
        for (let k = 0; k < 5; k++) {
          const t = (k + .5) / 5;
          const q = K.p(K.w * t, 0);
          det.cutie(q[0], .65 + (hEave - .75) * t, q[1], K.ang, .06, .035, .025, V, cPost);
        }
      }
    }
  }
};

// ajutor pentru copertină dreaptă într-o apă (stil poza_7983)
const copertinaDreapta = (z, det, Lfn, u0, u1, v0, v1, nBay, h0, h1, cRoof, cPost) => {
  const du = (u1 - u0) / nBay;
  doua(
    z,
    V3(Lfn(u0 - .25, v0 - .2), h0),
    V3(Lfn(u1 + .25, v0 - .2), h0),
    V3(Lfn(u1 + .25, v1 + .2), h1),
    V3(Lfn(u0 - .25, v1 + .2), h1),
    S.TABLA, cRoof, cRoof.map(c => c * .62)
  );
  // bordură tablă la streașini
  for (const [v, h] of [[v0 - .2, h0], [v1 + .2, h1]]) {
    const p = Lfn((u0 + u1) / 2, v);
    det.cutie(p[0], h - .05, p[1], ANG, (u1 - u0) / 2 + .25, .065, .025, V, cPost.map(c => c * .85));
  }
  // stâlpi și grinzi
  for (let i = 0; i <= nBay; i++) {
    const u = u0 + i * du;
    for (const [v, h] of [[v0 + .18, h0], [v1 - .18, h1]]) {
      const p = Lfn(u, v);
      det.strung(p[0], p[1], [[.042, .08], [.042, h]], 8, V, cPost);
    }
    const pm = Lfn(u, (v0 + v1) / 2);
    det.cutie(pm[0], (h0 + h1) / 2 - .05, pm[1], ANG, .045, .055, (v1 - v0) / 2 - .1, V, cPost);
  }
};

// bordură vopsită roșu-alb pe segment
const borduraRA = (det, a, b, y = .16) => {
  const K = latura(a, b), n = Math.max(2, Math.round(K.w / .65));
  for (let i = 0; i < n; i++) {
    const u0 = K.w * i / n, u1 = K.w * (i + 1) / n;
    K.cut(det, (u0 + u1) / 2, y, 0, (u1 - u0) / 2, .09, .09, V, i % 2 ? [.76, .16, .14] : [.84, .83, .80]);
  }
};

// ================================================================================
// 1. poza_2281: clădirea galbenă joasă (b[909]) + postul trafo alb (b[910])
// ================================================================================
const P1 = loc(844, -148);
const GAL = [.88, .69, .27], ALB_MUR = [.80, .78, .73], ALB_C = [.88, .88, .86], ROS = [.48, .12, .11], BLU_U = [.22, .35, .48];

corp[909] = (z, det) => {
  const A = P1(1.7, -3.65), B = P1(-21.2, -3.65), C = P1(-21.2, 11.05), D = P1(1.7, 11.05);
  const H = 3.85, F = latura(A, B), K = latura(B, C), E = latura(C, D), J = latura(D, A);
  // ușa dublă albă din dreapta fațadei + 6 ferestre PVC
  const U = [1.5, 3.2, .12, 2.35, {c: '#ecece8', canat: 2, f: .06}];
  const G = [5.1, 7.6, 10.1, 13.0, 15.5, 18.0].map(u => [u, u + 1.9, 1.05, 2.35, {c: '#ecece8', canat: 2, f: .05}]);
  zidGol(z, F, 0, H, T, GAL, [U, ...G]);
  geam(z, det, F, U, GAL);
  for (const g of G) geam(z, det, F, g, GAL);
  // soclu gri, atic de tablă și copertină roșie peste intrare
  for (const Q of [F, K, E, J]) {
    if (Q !== F) Q.pan(z, 0, Q.w, 0, 0, H, T, GAL.map(v => v * .9), GAL);
    Q.pan(z, 0, Q.w, .02, 0, .42, T, [.44, .42, .40], [.44, .42, .40]);
    Q.cut(det, Q.w / 2, H + .16, .08, Q.w / 2 + .06, .18, .08, V, ROS);
  }
  F.cut(z, 2.35, 2.68, .55, 1.85, .07, .62, S.TABLA, ROS);
  // aer condiționat lângă ușă și treaptă de beton
  F.cut(det, 4.1, 2.55, .20, .38, .26, .18, V, [.86, .86, .84]);
  F.cut(det, 2.35, .10, .45, 1.1, .10, .45, S.BETON, [.68, .66, .63]);
  // acoperiș plat cu mic coș / ventilație
  z.plan([[A, B, C, D]], H + .02, S.BETON, [.52, .50, .48]);
  const c = P1(-2.5, 4.0);
  z.cutie(c[0], H + .75, c[1], ANG, 1.4, .75, 1.2, S.TENCUIALA, [.56, .52, .48]);
};

corp[910] = (z, det) => {
  const A = P1(8.6, -3.7), B = P1(3.1, -3.9), C = P1(2.8, 3.0), D = P1(8.3, 3.1);
  const H = 3.25, F = latura(A, B), K = latura(B, C), E = latura(C, D), J = latura(D, A);
  F.pan(z, 0, F.w, 0, 0, H, T, ALB_MUR.map(v => v * .94), ALB_MUR);
  for (const Q of [K, E, J]) Q.pan(z, 0, Q.w, 0, 0, H, T, ALB_MUR.map(v => v * .86), ALB_MUR);
  for (const Q of [F, K, E, J]) Q.pan(z, 0, Q.w, .02, 0, .36, T, [.40, .39, .37], [.40, .39, .37]);
  // ușa dublă metalică albastru-gri închis
  F.cut(z, 2.75, 1.22, .05, .95, 1.15, .04, V, BLU_U);
  F.cut(det, 2.75, 1.22, .09, .02, 1.12, .02, V, [.12, .16, .22]);
  // mică pasarelă / streașină de beton către clădirea galbenă
  z.plan([[A, B, C, D]], H, S.BETON, [.46, .45, .42]);
  const p = P1(2.3, -1.6);
  z.cutie(p[0], 2.7, p[1], ANG, .75, .09, 1.4, S.BETON, [.72, .70, .67]);
};

const trafo = {
  id: 'ghica_trafo',
  o: [844, -148],
  az: AZ,
  inloc: [909, 910],
  goleste: [dr(-22, 11.5, -12, -3.5)],
  sol: [
    {m: 'asfalt_vechi', h: .13, c: '#8f8b85', p: dr(-22, 11.5, -12.2, -3.6)},
    {m: 'iarba', h: .12, p: dr(8.8, 12.6, -3.8, 3.8)}
  ],
  garduri: [
    {t: 'mesh', c: '#3a403d', h: 1.5, p: [[8.8, -3.4], [12.4, -3.4]]}
  ],
  obiecte: [
    ['hatch', 4.6, -6.4, 2, 1, .02, '#eceee9'],
    ['matiz', -6.8, -6.6, 88, 1, .02, '#dfd8c0'],
    ['suv', -10.8, -6.5, 92, 1, .02, '#f0f1f2'],
    ['sedan', -15.6, -6.8, 90, 1, .02, '#2d3138']
  ],
  pomi: [
    [13, 10.6, 1.2, 82],
    [14, -22.8, -1.0, 94],
    [8, 10.8, 6.2, 70]
  ],
  firme: [
    {pct: [[.2, -3.72], [-2.2, -3.72]], w: 2.4, h: 1.0, y: 2.75, d: 'trafo_panou'}
  ],
  anume({det}) {
    // linii albe de parcare și bordură roșu-alb
    for (const u of [-18, -13.5, -9, -4.5, 0, 4.5]) {
      const p = P1(u, -7.2);
      det.cutie(p[0], .14, p[1], ANG, .06, .01, 2.3, V, [.86, .86, .84]);
    }
    borduraRA(det, P1(-20, -11.9), P1(10.5, -11.9));
  }
};

// ================================================================================
// 2. poza_6668: copertinele curbate de parcare dintre b[942] și b[904]
// ================================================================================
const P2 = loc(874, -12);

const copertineNE = {
  id: 'ghica_copertine_ne',
  o: [874, -12],
  az: AZ,
  goleste: [dr(1.2, 15.6, -2.6, 17.6)],
  sol: [
    {m: 'beton', h: .13, c: '#bdbab2', p: dr(1.4, 15.2, -2.4, 5.2)},
    {m: 'beton', h: .13, c: '#bab7af', p: dr(1.6, 14.2, 10.4, 17.4)}
  ],
  garduri: [
    {t: 'mesh', c: '#3d453f', h: 1.4, p: [[15.1, -2.0], [15.1, 16.5]]}
  ],
  obiecte: [
    ['suv', 4.0, 1.5, 88, 1, .02, '#eef0f2'],
    ['sedan', 7.2, 1.4, 91, 1, .02, '#f0f0ed'],
    ['hatch', 10.4, 1.5, 87, 1, .02, '#415557'],
    ['sedan', 13.4, 1.6, 90, 1, .02, '#a8adb2'],
    ['sedan', 5.2, 13.6, 92, 1, .02, '#c8cacd'],
    ['sedan', -2.8, 3.2, 0, 1, .02, '#1f2329']
  ],
  pomi: [
    [12, 15.8, 6.8, 86],
    [14, -7.8, 4.2, 74],
    [8, 15.5, 19.2, 78]
  ],
  firme: [
    {pct: [[8.8, -1.72], [7.8, -1.72]], w: .48, h: .34, y: 2.38, d: 'parcare_678'},
    {pct: [[12.0, -1.72], [11.0, -1.72]], w: .48, h: .34, y: 2.38, d: 'parcare_8'}
  ],
  anume({z, det}) {
    copertinaCurbata(z, det, P2, 2.1, 14.5, -1.7, 4.3, 4, 2.25, .62, [.56, .58, .59], [.52, .50, .46]);
    copertinaCurbata(z, det, P2, 2.1, 13.0, 11.2, 16.6, 3, 2.20, .58, [.52, .54, .56], [.48, .47, .43]);
    borduraRA(det, P2(1.4, -2.3), P2(15.2, -2.3));
  }
};

// ================================================================================
// 3. poza_7983: copertinele de parcare față în față de lângă b[1413] și b[1417]
// ================================================================================
const P3 = loc(668, 72);

corp[1418] = (z, det) => {
  // înlocuiește clădirea eronată b[1418] (tp=0, 6.3m) cu copertina lungă de parcare din tablă gri-închis
  copertinaDreapta(z, det, P3, -17.5, 17.2, 7.6, 12.2, 8, 2.48, 2.15, [.26, .27, .28], [.42, .40, .37]);
};

const copertineSV = {
  id: 'ghica_copertine_sv',
  o: [668, 72],
  az: AZ,
  inloc: [1418],
  goleste: [dr(-18.5, 18.2, 6.8, 13.2), dr(-2.8, 12.4, -4.4, 2.0)],
  sol: [
    {m: 'asfalt_vechi', h: .13, c: '#868482', p: dr(-18.5, 18.2, 7.0, 13.2)},
    {m: 'asfalt_vechi', h: .13, c: '#8b8986', p: dr(-2.6, 12.2, -4.2, 1.8)},
    {m: 'iarba', h: .12, p: dr(-18.5, 18.2, 13.3, 17.2)}
  ],
  garduri: [
    {t: 'mesh', c: '#353d38', h: 1.5, p: [[-18, 13.2], [18, 13.2]]}
  ],
  obiecte: [
    ['logan', -6.8, 9.8, 90, 1, .02, '#b92624'],
    ['sedan', -2.2, 9.9, 88, 1, .02, '#1d2126'],
    ['duba', 2.4, 10.0, 91, 1, .02, '#eceee9'],
    ['hatch', -13.2, 9.8, 86, 1, .02, '#9ea2a6'],
    ['suv', 1.4, -1.2, -90, 1, .02, '#eceee9'],
    ['suv', 8.6, -1.2, -88, 1, .02, '#22262c']
  ],
  pomi: [
    [14, -4.6, -2.8, 98],
    [12, 14.2, -3.2, 82],
    [10, -18.5, 14.5, 88]
  ],
  firme: [
    {pct: [[2.1, 1.52], [1.3, 1.52]], w: .48, h: .34, y: 2.38, d: 'parcare_23'}
  ],
  anume({z, det}) {
    // copertina mai scurtă de pe latura opusă (în fața lui b[1417])
    copertinaDreapta(z, det, P3, -1.8, 11.4, -3.8, 1.4, 3, 2.15, 2.48, [.24, .26, .28], [.44, .42, .38]);
    borduraRA(det, P3(-18.2, 7.1), P3(17.8, 7.1));
    borduraRA(det, P3(-2.4, 1.8), P3(12.0, 1.8));
  }
};

// ================================================================================
// 4. poza_0767: colțul cu farmacia Catena (b[951]) și terenul împrejmuit vizavi
// ================================================================================
const P4 = loc(770, 74);
const CREM = [.78, .72, .62], CREM_P = [.72, .66, .58], GRI_B = [.62, .60, .56];

corp[951] = (z, det) => {
  const A = P4(9.0, 0.0), B = P4(-2.6, 0.0), C = P4(-2.6, -33.5), D = P4(9.0, -33.5);
  const H = 15.2, F = latura(A, B), K = latura(B, C), E = latura(C, D), J = latura(D, A);
  // fațada frontală spre alee (A->B, 11.6m)
  const GF = [[1.4, 3.8, .1, 2.65, {c: '#e6e8ea', canat: 2, f: .06}]];
  for (let e = 1; e <= 4; e++) {
    const y = e * 3.05;
    GF.push([1.8, 4.0, y + .9, y + 2.35, {c: '#e9e9e6', canat: 2}]);
    GF.push([5.8, 8.6, y + .9, y + 2.35, {c: '#e9e9e6', canat: 2}]);
  }
  zidGol(z, F, 0, H, T, CREM, GF);
  for (const g of GF) geam(z, det, F, g, CREM);
  // fațada laterală spre Str. București (B->C, 33.5m)
  const GK = [];
  for (let e = 1; e <= 4; e++) {
    const y = e * 3.05;
    for (const u of [2.4, 7.6, 13.0, 18.4, 24.0, 29.0]) {
      GK.push([u, u + 2.1, y + .95, y + 2.35, {c: '#eaeae6', canat: 2}]);
    }
  }
  zidGol(z, K, 0, H, T, CREM_P, GK);
  for (const g of GK) geam(z, det, K, g, CREM_P);
  // spatele și latura dinspre curte
  E.pan(z, 0, E.w, 0, 0, H, T, GRI_B, CREM_P);
  J.pan(z, 0, J.w, 0, 0, H, T, CREM_P, CREM);
  for (const Q of [F, K, E, J]) {
    Q.pan(z, 0, Q.w, .02, 0, .55, T, [.46, .43, .40], [.46, .43, .40]);
    Q.cut(det, Q.w / 2, H + .18, .08, Q.w / 2 + .06, .18, .08, S.TABLA, [.34, .34, .36]);
  }
  // copertina verde de intrare Catena & 2 aparate de aer condiționat
  F.cut(z, 2.6, 2.95, .45, 2.1, .28, .48, V, [.06, .48, .25]);
  for (const u of [1.2, 3.6]) F.cut(det, u, 3.55, .22, .38, .26, .18, V, [.86, .86, .84]);
  // acoperiș plat
  z.plan([[A, B, C, D]], H, S.BETON, [.42, .41, .39]);
};

const catena = {
  id: 'ghica_catena',
  o: [770, 74],
  az: AZ,
  inloc: [951],
  goleste: [dr(15.2, 28.5, -17.5, -3.5)],
  sol: [
    {m: 'asfalt_vechi', h: .13, c: '#96928b', p: dr(-3.5, 11.5, .2, 6.2)},
    {m: 'iarba', h: .12, p: dr(15.4, 28.2, -17.2, -3.8)}
  ],
  garduri: [
    {t: 'mesh', c: '#485249', h: 1.15, p: [[15.4, -3.8], [15.4, -17.2], [28.2, -17.2]]}
  ],
  obiecte: [
    ['hatch', .8, 3.8, 12, 1, .02, '#1d4f8c'],
    ['logan', 6.4, 4.2, -18, 1, .02, '#eceee9'],
    ['tufis', 18.2, -6.5, 20, 1.3],
    ['tufis', 24.0, -14.2, 70, 1.1]
  ],
  pomi: [
    [13, 19.6, -12.0, 92],
    [10, -4.4, -8.5, 76]
  ],
  firme: [
    {pct: [[-2.64, -9.8], [-2.64, -.8]], w: 9.0, h: 2.55, y: 1.42, d: 'catena_panou'},
    {pct: [[4.9, .18], [.2, .18]], w: 4.7, h: .68, y: 3.12, d: 'catena_firma'}
  ],
  anume({det}) {
    // treaptă de beton în fața farmaciei
    const F = latura(P4(9.0, 0.0), P4(-2.6, 0.0));
    F.cut(det, 2.6, .12, .55, 1.45, .12, .55, S.BETON, [.68, .66, .62]);
  }
};

export const ghicaExt = [trafo, copertineNE, copertineSV, catena];
