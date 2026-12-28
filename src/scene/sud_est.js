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
// b[1307] bloc P+4 crem-gri și b[1304] garaje de tablă (b[1306]/b[1311] aparțin de src/scene/unu_mai.js!)
const P_1307 = [[1.1, 11.6], [27.4, -17.2], [17.0, -26.8], [-9.3, 2.0]];
const P_1304 = [[13.0, 46.5], [10.0, 43.6], [12.4, 41.0], [-2.5, 26.6], [-7.8, 32.1], [10.2, 49.5]];

const seGarajeCurte = {
  id: 'se_garaje_curte',
  o: [677.4, 623.1],
  az: 0,
  inloc: [1307, 1304],
  goleste: [
    // Platforma de curte din dreptul garajelor b[1304]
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
      id: 'se_b1304',
      P: P_1304,
      H: 2.4,
      per: [TB, '#8f3a2a'],
      acop: [{t: 'terasa', mat: TB, c: '#54352c', h: 0.12, ov: 0.14}],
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

    // Garajele de tablă b[1304]: uși duble roșu-ruginiu, maro și alb (poza_7150.jpg / poza_2827.jpg)
    const culoriG = [hex('#8f3425'), hex('#763928'), hex('#d9d6cf'), hex('#6b2a20')];
    const cRug = hex('#4a1f16'), cInc = hex('#241815');
    for (const P of [P_1304]) {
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
