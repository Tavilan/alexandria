// Sud-Est / Libertății Sud (x = 500..790, z = 480..650), după fotografiile:
// 1. se_libertatii_bloc (poza_1656.jpg, poza_7050.jpg): blocul L P+4 galben-ocru (b[1323]) cu parcarea interioară și cabinetul Smart Medical Clinic
// 2. se_libertatii_sud (poza_1656.jpg, poza_5837.jpg): blocul L P+4 gri-bej de pe latura vestică a intersecției Libertății Sud (b[1326])
// 3. se_garaje_curte (poza_7150.jpg, poza_2827.jpg): blocul P+4 crem-gri (b[1307]), anexa cu bandă de ferestre (b[1306]) și garajele de tablă (b[1304], b[1311])
// 4. se_market_blocuri (poza_7035.jpg): blocul crem-alb cu magazinul MARKET (b[1199]) și blocul piersică P+4 (b[1198])
import {S} from '../materiale.js';

const T = S.TENCUIALA;
const V = S.VOPSEA;
const B = S.BETON;
const TB = S.TABLA;

const dr = (a, b, e, f) => [[a, e], [b, e], [b, f], [a, f]];

// Geometrie locală pe o latură (p -> q) în coordonate lume [x, z]
// Pentru poligoane cu aria semnată < 0 în (s, d), normala (nx = -uz, nz = ux) privește strict spre exterior.
function latLume(a, b) {
  const dx = b[0] - a[0], dz = b[1] - a[1];
  const w = Math.hypot(dx, dz) || 1;
  const ux = dx / w, uz = dz / w;
  const nx = -uz, nz = ux;
  const ang = Math.atan2(-uz, ux);
  const pt = (u, n = 0) => [a[0] + ux * u + nx * n, a[1] + uz * u + nz * n];
  const cut = (q, u, y, n, hu, hy, hn, M, col, o) => {
    const p = pt(u, n);
    q.cutie(p[0], y, p[1], ang, hu, hy, hn, M, col, o);
  };
  return {w, ux, uz, nx, nz, ang, pt, cut};
}

// Rețea de ferestre, balcoane închise și unități AC pe o latură de bloc P+4
function fatadaBloc(z, det, L, hex, H, o = {}) {
  if (L.w < 3.5) return;
  const etaje = o.etaje ?? 4;
  const y0 = o.y0 ?? 0.9;
  const pasY = (H - y0 - 1.1) / etaje;
  const pasU = o.pasU ?? 3.6;
  const nU = Math.max(1, Math.floor((L.w - 1.6) / pasU));
  const startU = (L.w - (nU - 1) * pasU) / 2;
  const cRama = hex(o.cRama ?? '#ecebe4');
  const cGeam = hex(o.cGeam ?? '#2c3a44');
  const cBalcon = hex(o.cBalcon ?? '#c9c6be');
  const cBalconPan = hex(o.cBalconPan ?? '#e3e1da');
  const cAc = hex('#d8d8d4');
  const cS = hex(o.cS ?? '#6f6c64');

  // Fâșie de soclu / cornișă simplă
  L.cut(det, L.w / 2, 0.36, 0.05, L.w / 2, 0.36, 0.06, B, cS);
  L.cut(det, L.w / 2, H - 0.14, 0.14, L.w / 2 + 0.08, 0.14, 0.16, B, hex(o.cCorn ?? '#55524b'), {jos: 1});

  for (let i = 0; i < nU; i++) {
    const u = startU + i * pasU;
    // Coloană de balcon închis pe unele travee
    const eBalcon = o.balcoane && ((i + (o.offsetB ?? 0)) % 3 === 1) && L.w > 11;
    for (let e = 0; e < etaje; e++) {
      const y = y0 + e * pasY + pasY * 0.45;
      if (eBalcon && e >= 1) {
        // Balcon proiectat 0.72m cu geamuri PVC albe
        L.cut(z, u, y - 0.08, 0.36, 1.38, pasY * 0.44, 0.38, T, cBalconPan);
        L.cut(det, u, y - pasY * 0.44, 0.40, 1.44, 0.09, 0.42, B, cBalcon, {jos: 1});
        L.cut(det, u, y + pasY * 0.32, 0.40, 1.44, 0.06, 0.42, B, cBalcon, {jos: 1});
        L.cut(det, u, y + 0.22, 0.75, 1.24, 0.50, 0.03, V, cRama);
        L.cut(det, u, y + 0.22, 0.78, 1.14, 0.42, 0.015, V, cGeam);
        // Montanți verticali albi
        for (const du of [-0.4, 0.4]) {
          L.cut(det, u + du, y + 0.22, 0.79, 0.035, 0.44, 0.02, V, cRama);
        }
      } else {
        // Fereastră standard încadrată
        const hw = (o.latF ?? 0.86);
        const hh = (o.inaltF ?? 0.62);
        L.cut(det, u, y, 0.035, hw, hh, 0.03, V, cRama);
        L.cut(det, u, y, 0.065, hw - 0.08, hh - 0.08, 0.015, V, cGeam);
        L.cut(det, u, y, 0.08, 0.03, hh - 0.06, 0.02, V, cRama);
        L.cut(det, u, y - hh - 0.02, 0.09, hw + 0.06, 0.03, 0.08, V, cBalcon);
        // Unitate AC ocazională
        if (o.ac && ((i * 5 + e * 3) % 7 === 0) && e >= 1) {
          L.cut(det, u + hw + 0.34, y - 0.18, 0.18, 0.28, 0.20, 0.14, V, cAc);
        }
      }
    }
    // Scară de intrare pe parter la câte o travee centrală
    if (o.intrari && i === Math.floor(nU / 2)) {
      L.cut(det, u, 1.15, 0.08, 0.92, 1.15, 0.10, V, hex('#4a382c'));
      L.cut(det, u, 1.18, 0.19, 0.72, 0.92, 0.02, V, hex('#242b30'));
      L.cut(det, u, 2.42, 0.56, 1.18, 0.07, 0.58, B, cBalcon, {jos: 1});
      L.cut(det, u, 0.16, 0.55, 1.25, 0.16, 0.56, B, hex('#8d8980'));
    }
  }
}

// Ușă dublă de garaj din tablă ondulată cu nervuri, rost central și dungă de rugină
function usaGaraj(z, det, L, u0, u1, H, col, cRug, cInchis) {
  const w = u1 - u0, u = (u0 + u1) / 2;
  L.cut(z, u, H / 2, 0.03, w / 2 - 0.03, H / 2 - 0.02, 0.04, TB, col);
  // Nervuri verticale discrete
  const nr = Math.max(3, Math.floor(w / 0.38));
  for (let k = 0; k < nr; k++) {
    const ru = u0 + 0.20 + (k + 0.5) * (w - 0.40) / nr;
    L.cut(det, ru, H / 2, 0.075, 0.018, H / 2 - 0.06, 0.015, TB, cInchis);
  }
  // Rost central + lacăt
  L.cut(det, u, H / 2, 0.085, 0.02, H / 2 - 0.04, 0.018, V, cInchis);
  L.cut(det, u + 0.12, 1.05, 0.095, 0.04, 0.055, 0.025, V, cInchis);
  // Bandă inferioară ușor ruginită
  L.cut(det, u, 0.22, 0.082, w / 2 - 0.06, 0.18, 0.008, TB, cRug);
}

// ================================================ 1. se_libertatii_bloc (poza_1656.jpg, poza_7050.jpg)
// b[1323] centrat la (555.9, 518.2), H=15.2m — bloc L galben-ocru cu parcare interioară și cabinet medical
const P_1323 = [
  [10.9, -12.2], [21.0, -23.8], [8.7, -34.5], [5.7, -34.3], [-27.1, 3.7],
  [-26.2, 20.2], [4.7, 47.5], [12.4, 37.4], [-16.8, 11.2], [6.4, -15.4],
];

const seLibertatiiBloc = {
  id: 'se_libertatii_bloc',
  o: [555.9, 518.2],
  az: 0,
  inloc: [1323],
  goleste: [
    // Curtea interioară de parcare a blocului L (vizibilă în poza_7050.jpg), strict la nord de strada de la sud
    [[10.0, -10.0], [22.0, -18.0], [34.0, 4.0], [18.0, 28.0], [-4.0, 12.0]],
  ],
  cladiri: [{
    id: 'se_b1323',
    P: P_1323,
    H: 15.2,
    per: [T, '#d6c68f'],
    soclu: [0.65, '#8c8672'],
    acop: [{t: 'terasa', mat: TB, c: '#4c4943', h: 0.4, ov: 0.25}],
    lat: {0: {fara: 1}, 1: {fara: 1}, 2: {fara: 1}, 3: {fara: 1}},
  }],
  sol: [
    // Parcarea interioară cu asfalt vechi (poza_7050.jpg)
    {m: 'asfalt_vechi', h: 0.08, c: '#a4a29b', p: [[7.5, -10.0], [21.5, -15.0], [30.5, 5.0], [16.5, 25.0], [-5.5, 11.0]]},
  ],
  // Marcaje albe simple pentru locurile de parcare din curte (poza_7050.jpg)
  linii: [
    [2.0, -2.0, 6.2, -5.8, 0.10, '#e6e5de', 0.092],
    [4.0, 0.6, 8.2, -3.2, 0.10, '#e6e5de', 0.092],
    [6.0, 3.2, 10.2, -0.6, 0.10, '#e6e5de', 0.092],
    [8.0, 5.8, 12.2, 2.0, 0.10, '#e6e5de', 0.092],
    [10.0, 8.4, 14.2, 4.6, 0.10, '#e6e5de', 0.092],
    [12.0, 11.0, 16.2, 7.2, 0.10, '#e6e5de', 0.092],
    [18.5, 15.0, 22.8, 11.2, 0.10, '#e6e5de', 0.092],
    [20.5, 17.6, 24.8, 13.8, 0.10, '#e6e5de', 0.092],
  ],
  // Copaci verzi de jur împrejurul parcării și la capetele blocului (poza_7050.jpg)
  pomi: [
    [4, 24.0, -4.0, 102],
    [4, 14.0, 26.0, 108],
    [4, -22.0, -14.0, 96],
    [4, -30.0, 20.0, 104],
  ],
  obiecte: [
    // Gard viu de-a lungul fațadei interioare a blocului L (poza_7050.jpg)
    ['gardviu', 2.0, -8.5, 48, 1.0, 0.08],
    ['gardviu', 0.0, -5.8, 48, 1.0, 0.08],
    ['gardviu', -2.0, -3.1, 48, 1.0, 0.08],
    ['gardviu', -4.0, -0.4, 48, 1.0, 0.08],
    ['gardviu', -6.0, 2.3, 48, 1.0, 0.08],
    ['gardviu', -8.0, 5.0, 48, 1.0, 0.08],
    ['gardviu', -10.0, 7.7, 48, 1.0, 0.08],
    // Mașini parcate în curtea blocului L (fidel poza_7050.jpg: Logan, MCV, break albastru, SUV închis, sedan roșu, pickup argintiu)
    ['break_', 7.2, -1.5, -42, 1, 0.08, '#b9bcc0'],
    ['logan', 9.2, 1.1, -42, 1, 0.08, '#8a9188'],
    ['logan', 11.2, 3.7, -42, 1, 0.08, '#1e2c44'],
    ['hatch', 13.2, 6.3, -42, 1, 0.08, '#5c1f24'],
    ['break_', 15.2, 8.9, -42, 1, 0.08, '#1f4ea6'],
    ['suv', 20.2, 13.4, 138, 1, 0.08, '#232629'],
    ['sedan', 22.4, 16.0, 138, 1, 0.08, '#b52828'],
    ['suv', 3.6, -4.5, -42, 1, 0.08, '#cfd2d6'],
    // Stâlpișori / coș / tufe decorative
    ['tufis', -1.0, -10.0, 0, 0.72, 0.08],
    ['tufis', 14.0, 24.0, 25, 0.76, 0.08],
    ['cos', 15.0, 2.0, 0, 1, 0.08],
  ],
  anume({z, det, K, hex}) {
    const W = P_1323.map(p => K.la(p[0], p[1]));
    for (let i = 0; i < W.length; i++) {
      const L = latLume(W[i], W[(i + 1) % W.length]);
      fatadaBloc(z, det, L, hex, 15.2, {
        etaje: 4,
        balcoane: L.w > 18,
        offsetB: i % 2,
        ac: true,
        intrari: L.w > 24,
        cBalcon: '#b8b19c',
        cBalconPan: '#d7d3c4',
        cCorn: '#6c6654',
      });
    }
    // Semn albastru vertical de clinică pe colțul de vest (poza_1656.jpg)
    const pSemn = K.la(-24.0, 2.5);
    z.cutie(pSemn[0], 3.2, pSemn[1], 0.7, 0.14, 3.2, 0.36, V, hex('#1658b5'));
    // Copertina albă/albastră Smart Medical Clinic la baza colțului sudic
    const pCl = K.la(-26.8, 11.5);
    const angCl = 0.72;
    z.cutie(pCl[0], 2.1, pCl[1], angCl, 5.2, 2.1, 2.2, T, hex('#eceff2'));
    det.cutie(pCl[0], 3.65, pCl[1], angCl, 5.35, 0.48, 2.32, V, hex('#174d9c'));
    det.cutie(pCl[0], 1.55, pCl[1] + 2.22, angCl, 4.4, 1.15, 0.04, V, hex('#233240'));
  },
};

// ================================================ 2. se_libertatii_sud (poza_1656.jpg, poza_5837.jpg)
// b[1326] centrat la (507.2, 576.6), H=15.2m — bloc L P+4 gri-bej pe latura de vest a intersecției Libertății Sud
const P_1326 = [
  [44.0, -17.4], [25.1, -33.3], [17.8, -25.0], [27.0, -17.0], [-4.7, 19.5],
  [-36.5, -6.3], [-43.4, 2.1], [-20.4, 20.6], [-12.2, 28.6], [2.8, 28.1],
];

const seLibertatiiSud = {
  id: 'se_libertatii_sud',
  o: [507.2, 576.6],
  az: 0,
  inloc: [1326],
  goleste: [
    // Curtea / trotuarul interior al blocului b[1326], strict la vest de carosabil
    [[24.0, -16.0], [42.0, -15.0], [4.0, 26.0], [-14.0, 26.0], [-3.0, 14.0]],
  ],
  cladiri: [{
    id: 'se_b1326',
    P: P_1326,
    H: 15.2,
    per: [T, '#b8b2a4'],
    soclu: [0.7, '#757168'],
    acop: [{t: 'terasa', mat: TB, c: '#484540', h: 0.4, ov: 0.25}],
    lat: {0: {fara: 1}, 1: {fara: 1}, 2: {fara: 1}, 3: {fara: 1}},
  }],
  sol: [
    {m: 'pavele', h: 0.11, c: '#aba79e', p: [[2.5, 29.0], [-11.5, 29.5], [-19.5, 21.5], [14.0, -15.0], [27.0, -15.0]]},
  ],
  pomi: [
    [4, 18.0, 16.0, 114],
    [4, 8.0, 32.0, 108],
    [4, -8.0, 34.0, 112],
    [4, -18.0, 22.0, 100],
    [4, 34.0, -10.0, 106],
    [4, -30.0, -14.0, 102],
  ],
  obiecte: [
    ['plasuta', 16.0, 12.0, -48, 1.0, 0.11],
    ['plasuta', 14.0, 14.2, -48, 1.0, 0.11],
    ['plasuta', 12.0, 16.4, -48, 1.0, 0.11],
    ['tufis', 18.0, 14.0, 0, 0.85, 0.11],
    ['tufis', -6.0, 31.0, 40, 0.8, 0.11],
    ['banca', 1.5, 30.2, -48, 1.0, 0.11],
    ['cos', 3.2, 30.5, 0, 1.0, 0.11],
  ],
  anume({z, det, K, hex}) {
    const W = P_1326.map(p => K.la(p[0], p[1]));
    for (let i = 0; i < W.length; i++) {
      const L = latLume(W[i], W[(i + 1) % W.length]);
      fatadaBloc(z, det, L, hex, 15.2, {
        etaje: 4,
        balcoane: L.w > 18,
        offsetB: (i + 1) % 3,
        ac: true,
        intrari: L.w > 22,
        cBalcon: '#9e998e',
        cBalconPan: '#cfcbc0',
        cCorn: '#5b5850',
      });
      // Copertină de magazin la parter pe fațada lungă dinspre intersecție (poza_1656.jpg)
      if (L.w > 30 && i === 9) {
        L.cut(det, L.w * 0.42, 3.05, 0.9, 5.4, 0.12, 0.95, TB, hex('#6c2d25'), {jos: 1});
        L.cut(det, L.w * 0.42, 1.55, 0.12, 4.8, 1.25, 0.04, V, hex('#232c33'));
      }
    }
  },
};

// ================================================ 3. se_garaje_curte (poza_7150.jpg, poza_2827.jpg)
// b[1307] bloc P+4 crem-gri, b[1306] anexa cu bandă de ferestre, b[1304] & b[1311] garaje de tablă
const P_1307 = [[1.1, 11.6], [27.4, -17.2], [17.0, -26.8], [-9.3, 2.0]];
const P_1306 = [[-11.6, -27.7], [-21.9, -16.9], [-16.8, -12.0], [-6.5, -22.7]];
const P_1304 = [[13.0, 46.5], [10.0, 43.6], [12.4, 41.0], [-2.5, 26.6], [-7.8, 32.1], [10.2, 49.5]];
const P_1311 = [[-11.7, -28.2], [-6.9, -23.8], [4.5, -36.3], [-0.3, -40.6]];

const seGarajeCurte = {
  id: 'se_garaje_curte',
  o: [677.4, 623.1],
  az: 0,
  inloc: [1307, 1306, 1304, 1311],
  goleste: [
    // Platformele de curte din dreptul garajelor b[1304] și b[1311]
    [[-8.0, 22.0], [16.0, 42.0], [10.0, 51.0], [-14.0, 31.0]],
  ],
  cladiri: [
    {
      id: 'se_b1307',
      P: P_1307,
      H: 15.2,
      per: [T, '#cfc9b8'],
      soclu: [0.65, '#8a867c'],
      acop: [{t: 'terasa', mat: TB, c: '#4b433d', h: 0.38, ov: 0.22}],
      lat: {0: {fara: 1}, 1: {fara: 1}, 2: {fara: 1}, 3: {fara: 1}},
    },
    {
      id: 'se_b1306',
      P: P_1306,
      H: 3.4,
      per: [T, '#b5ada0'],
      soclu: [0.45, '#7c7870'],
      acop: [{t: 'terasa', mat: B, c: '#6e6a62', h: 0.25, ov: 0.14}],
      lat: {0: {fara: 1}, 1: {fara: 1}, 2: {fara: 1}, 3: {fara: 1}},
    },
    {
      id: 'se_b1304',
      P: P_1304,
      H: 2.4,
      per: [TB, '#8f3a2a'],
      acop: [{t: 'terasa', mat: TB, c: '#54352c', h: 0.12, ov: 0.14}],
      lat: {0: {fara: 1}, 1: {fara: 1}, 2: {fara: 1}, 3: {fara: 1}},
    },
    {
      id: 'se_b1311',
      P: P_1311,
      H: 2.4,
      per: [TB, '#7b3528'],
      acop: [{t: 'terasa', mat: TB, c: '#4f332c', h: 0.12, ov: 0.14}],
      lat: {0: {fara: 1}, 1: {fara: 1}, 2: {fara: 1}, 3: {fara: 1}},
    },
  ],
  sol: [
    {m: 'asfalt_vechi', h: 0.08, c: '#aba79e', p: [[-6.0, 20.0], [16.0, 41.0], [10.0, 50.0], [-12.0, 29.0]]},
  ],
  pomi: [
    // Copac mare cu coroană deasă din poza_2827.jpg (colțul din stânga) și copaci de curte
    [4, 24.0, 14.0, 128],
    [4, -18.0, 12.0, 108],
    [4, -14.0, -32.0, 104],
    [4, 18.0, -12.0, 112],
  ],
  obiecte: [
    // Mașini și pubele din curtea interioară (poza_7150.jpg și poza_2827.jpg)
    ['duba', 4.5, 19.5, -42, 1, 0.08, '#e3e4e2'],
    ['sedan', 2.0, 16.5, -42, 1, 0.08, '#bfc2c4'],
    ['suv', 15.0, 28.5, 48, 1, 0.08, '#c8c4b8'],
    ['hatch', 17.5, 25.0, 48, 1, 0.08, '#a62626'],
    ['hatch', 12.5, 31.5, -42, 1, 0.08, '#28457a'],
    ['pubela', -4.0, 14.5, 48, 1, 0.08],
    ['pubela', -5.4, 15.8, 48, 1, 0.08],
    ['tufis', 1.5, 13.0, 0, 0.72, 0.08],
    ['tufis', -14.0, -9.0, 20, 0.78, 0.08],
  ],
  anume({z, det, K, hex}) {
    // Blocul P+4 b[1307]: laturile lungi au ferestre și balcoane; capetele (scurte) sunt calcane gri-bej tencuite
    const W1307 = P_1307.map(p => K.la(p[0], p[1]));
    for (let i = 0; i < W1307.length; i++) {
      const L = latLume(W1307[i], W1307[(i + 1) % W1307.length]);
      if (L.w > 20) {
        fatadaBloc(z, det, L, hex, 15.2, {
          etaje: 4,
          balcoane: true,
          offsetB: i % 2,
          ac: true,
          intrari: true,
          cBalcon: '#b4afa2',
          cBalconPan: '#d7d3c6',
        });
      } else {
        // Calcan cu o singură coloană de ferestre mici și soclu
        L.cut(det, L.w / 2, 0.45, 0.05, L.w / 2, 0.45, 0.06, B, hex('#75726a'));
        for (let e = 1; e < 4; e++) {
          L.cut(det, L.w * 0.65, 1.2 + e * 3.1, 0.04, 0.45, 0.55, 0.03, V, hex('#e8e7e0'));
          L.cut(det, L.w * 0.65, 1.2 + e * 3.1, 0.075, 0.38, 0.48, 0.015, V, hex('#2f3b44'));
        }
      }
    }

    // Anexa b[1306] din poza_7150.jpg: bandă continuă de geamuri cu rame albe pe fațada lungă
    const W1306 = P_1306.map(p => K.la(p[0], p[1]));
    for (let i = 0; i < W1306.length; i++) {
      const L = latLume(W1306[i], W1306[(i + 1) % W1306.length]);
      if (L.w > 10) {
        L.cut(det, L.w / 2, 2.15, 0.04, L.w * 0.44, 0.68, 0.035, V, hex('#efefe9'));
        L.cut(det, L.w / 2, 2.15, 0.08, L.w * 0.42, 0.58, 0.015, V, hex('#3d4c55'));
        for (let k = -2; k <= 2; k++) {
          L.cut(det, L.w / 2 + k * (L.w * 0.16), 2.15, 0.095, 0.035, 0.60, 0.02, V, hex('#efefe9'));
        }
      }
    }

    // Garajele de tablă b[1304] și b[1311]: uși duble roșu-ruginiu, maro și alb (poza_7150.jpg / poza_2827.jpg)
    const culoriG = [hex('#8f3425'), hex('#763928'), hex('#d9d6cf'), hex('#6b2a20')];
    const cRug = hex('#4a1f16'), cInc = hex('#241815');
    for (const P of [P_1304, P_1311]) {
      const W = P.map(p => K.la(p[0], p[1]));
      for (let i = 0; i < W.length; i++) {
        const L = latLume(W[i], W[(i + 1) % W.length]);
        if (L.w < 2.2) continue;
        const n = Math.max(1, Math.round(L.w / 3.1));
        const bw = L.w / n;
        for (let j = 0; j < n; j++) {
          usaGaraj(z, det, L, j * bw, (j + 1) * bw, 2.38, culoriG[(i + j) % culoriG.length], cRug, cInc);
        }
        L.cut(det, L.w / 2, 2.44, 0.14, L.w / 2 + 0.10, 0.06, 0.16, TB, hex('#3b2c26'), {jos: 1});
      }
    }
  },
};

// ================================================ 4. se_market_blocuri (poza_7035.jpg)
// b[1199] bloc crem-alb cu magazin MARKET (copertină portocalie + bancă) și b[1198] bloc piersică P+4
const P_1199 = [[33.0, 3.2], [-6.2, -34.4], [-14.9, -24.3], [25.1, 11.9]];
const P_1198 = [[14.4, 23.2], [-24.0, -11.1], [-32.9, -1.3], [5.7, 32.5]];

const seMarketBlocuri = {
  id: 'se_market_blocuri',
  o: [767.8, 487.4],
  az: 0,
  inloc: [1199, 1198],
  goleste: [
    // Fâșiile verzi cu gard de plasă dintre cele două blocuri (fără a atinge carosabilul)
    [[2.0, -24.0], [18.0, -6.0], [12.0, 0.0], [-4.0, -18.0]],
  ],
  cladiri: [
    {
      id: 'se_b1199',
      P: P_1199,
      H: 15.2,
      per: [T, '#e3e0d5'],
      soclu: [0.65, '#8f8b80'],
      acop: [{t: 'terasa', mat: TB, c: '#54504a', h: 0.38, ov: 0.24}],
      lat: {0: {fara: 1}, 1: {fara: 1}, 2: {fara: 1}, 3: {fara: 1}},
    },
    {
      id: 'se_b1198',
      P: P_1198,
      H: 15.2,
      per: [T, '#dfbea7'],
      soclu: [0.65, '#9d9182'],
      acop: [{t: 'terasa', mat: TB, c: '#524942', h: 0.38, ov: 0.24}],
      lat: {0: {fara: 1}, 1: {fara: 1}, 2: {fara: 1}, 3: {fara: 1}},
    },
  ],
  sol: [
    // Spațiile verzi cu iarbă de lângă cele două blocuri (poza_7035.jpg)
    {m: 'iarba', h: 0.08, c: '#6f854b', p: [[4.0, -22.0], [16.0, -9.0], [12.5, -5.5], [0.5, -18.5]]},
  ],
  pomi: [
    // Copacii verzi înalți dintre cele două blocuri (poza_7035.jpg)
    [4, 4.0, -17.0, 124],
    [4, 12.0, -8.5, 118],
    [4, -8.0, -32.0, 112],
    [4, 24.0, 14.0, 116],
    [4, -18.0, 4.0, 110],
    [4, -26.0, -14.0, 108],
  ],
  obiecte: [
    // Banca de lemn din fața magazinului MARKET (poza_7035.jpg)
    ['banca', 8.0, -6.5, -45, 1.0, 0.08],
    // Gard de plasă jos pe marginea spațiului verde
    ['plasuta', 6.0, -15.0, -45, 1.0, 0.08],
    ['plasuta', 8.2, -12.8, -45, 1.0, 0.08],
    ['plasuta', 10.4, -10.6, -45, 1.0, 0.08],
    ['tufis', 5.0, -13.0, 15, 0.72, 0.08],
    ['tufis', 11.5, -6.5, 35, 0.78, 0.08],
    // Mașini parcate (poza_7035.jpg: Opel Astra albastru închis, break argintiu)
    ['hatch', -1.5, -11.5, -45, 1.0, 0.08, '#1a263e'],
    ['break_', 28.0, 12.0, -45, 1.0, 0.08, '#bfc2c6'],
  ],
  anume({z, det, K, hex}) {
    // Blocul crem-alb b[1199] cu copertina portocaliu-galben a magazinului MARKET
    const W1199 = P_1199.map(p => K.la(p[0], p[1]));
    for (let i = 0; i < W1199.length; i++) {
      const L = latLume(W1199[i], W1199[(i + 1) % W1199.length]);
      fatadaBloc(z, det, L, hex, 15.2, {
        etaje: 4,
        balcoane: L.w > 24,
        offsetB: 0,
        ac: true,
        intrari: L.w > 24,
        cBalcon: '#c8c4b8',
        cBalconPan: '#eae7de',
        cCorn: '#66625a',
      });
      // Copertină portocalie + firmă roșie MARKET pe latura lungă sud-estică (poza_7035.jpg)
      if (i === 3 && L.w > 30) {
        const uM = L.w * 0.44;
        L.cut(det, uM, 2.75, 1.05, 3.6, 0.12, 1.12, TB, hex('#d7943a'), {jos: 1});
        L.cut(det, uM, 3.05, 0.12, 3.3, 0.36, 0.06, V, hex('#b72a24'));
        L.cut(det, uM, 1.35, 0.10, 2.8, 1.15, 0.04, V, hex('#232d35'));
      }
    }

    // Blocul piersică b[1198] cu copertină roșie la parter (poza_7035.jpg)
    const W1198 = P_1198.map(p => K.la(p[0], p[1]));
    for (let i = 0; i < W1198.length; i++) {
      const L = latLume(W1198[i], W1198[(i + 1) % W1198.length]);
      fatadaBloc(z, det, L, hex, 15.2, {
        etaje: 4,
        balcoane: L.w > 24,
        offsetB: 1,
        ac: true,
        intrari: L.w > 24,
        cBalcon: '#b8a08e',
        cBalconPan: '#dfcab8',
        cCorn: '#5f5249',
      });
      if (i === 1 && L.w > 30) {
        const uR = L.w * 0.36;
        L.cut(det, uR, 2.65, 0.85, 2.8, 0.10, 0.90, TB, hex('#8d2b24'), {jos: 1});
      }
    }
  },
};

export const sudEst = [seGarajeCurte, seMarketBlocuri];
