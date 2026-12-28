// Nord Interior: 5 scene refăcute după fotografii din cele două sub-zone:
// Sub-zona A (x=10..200, z=-460..-300): poza_1486, poza_1507, poza_8206
// Sub-zona B (x=-740..-480, z=-1240..-980): poza_0974, poza_1067
import * as THREE from 'three';

const rgb = h => {
  const c = new THREE.Color(h);
  return [c.r, c.g, c.b];
};

// Placă vizibilă din ambele părți (acoperișuri metalice / copertine)
const doua = (z, S, a, b, c, d, L, k, k2 = k.map(v => v * 0.68)) => {
  if ((b.z - a.z) * (d.x - a.x) - (b.x - a.x) * (d.z - a.z) < 0) [a, b, c, d] = [d, c, b, a];
  z.quad(a, b, c, d, L, k);
  z.quad(d, c, b, a, S.VOPSEA, k2);
};

// Copertină metalică curbată de parcare (după poza_8206.jpg)
const copertinaCurbata = ({z, det, K, S, V3}, s0, s1, d0, d1, nBay, hEave, hArch, hexRoof, hexPost) => {
  const cRoof = rgb(hexRoof), cPost = rgb(hexPost);
  const ds = (s1 - s0) / nBay, dm = (d0 + d1) / 2, seg = 6;
  const yf = t => hEave + hArch * Math.sin(Math.PI * t);
  const ang = K.ang(0);

  for (let i = 0; i < seg; i++) {
    const t0 = i / seg, t1 = (i + 1) / seg;
    const da = d0 + (d1 - d0) * t0 - (t0 === 0 ? 0.16 : 0);
    const db = d0 + (d1 - d0) * t1 + (t1 === 1 ? 0.16 : 0);
    doua(
      z, S,
      V3(K.la(s0 - 0.22, da), yf(t0)),
      V3(K.la(s1 + 0.22, da), yf(t0)),
      V3(K.la(s1 + 0.22, db), yf(t1)),
      V3(K.la(s0 - 0.22, db), yf(t1)),
      S.TABLA, cRoof
    );
  }
  for (const t of [0, 0.5, 1]) {
    const d = d0 + (d1 - d0) * t;
    const p = K.la((s0 + s1) / 2, d);
    det.cutie(p[0], yf(t) - 0.055, p[1], ang, (s1 - s0) / 2 + 0.18, 0.05, 0.04, S.VOPSEA, cPost);
  }
  for (let i = 0; i <= nBay; i++) {
    const s = s0 + i * ds;
    for (const d of [d0 + 0.18, d1 - 0.18]) {
      const p = K.la(s, d);
      det.strung(p[0], p[1], [[0.045, 0.08], [0.045, hEave]], 8, S.VOPSEA, cPost);
    }
    const pm = K.la(s, dm);
    det.cutie(pm[0], hEave - 0.05, pm[1], ang, 0.045, 0.055, (d1 - d0) / 2 - 0.12, S.VOPSEA, cPost);
  }
};

// Stâlpișori negru/galben pentru delimitarea pistei de biciclete (după poza_1507.jpg)
const stalpisoriPista = ({det, K, S}, s0, s1, d, pas) => {
  const cNeg = rgb('#242628'), cGal = rgb('#e4b926'), ang = K.ang(0);
  for (let s = s0; s <= s1; s += pas) {
    const p = K.la(s, d);
    det.cutie(p[0], 0.15, p[1], ang, 0.32, 0.05, 0.08, S.VOPSEA, cNeg);
    det.cutie(p[0], 0.35, p[1], ang, 0.03, 0.18, 0.03, S.VOPSEA, cNeg);
    det.cutie(p[0], 0.48, p[1], ang, 0.033, 0.035, 0.033, S.VOPSEA, cGal);
  }
};

// Helper pentru rând de ferestre simple pe fațade de bloc
const geamuriBloc = (u0, u1, pas, etaje, yBase = 0.9, hEtaj = 2.85, wG = 1.45, hG = 1.4, c = '#ecebe6') => {
  const out = [];
  for (let e = 0; e < etaje; e++) {
    const y0 = yBase + e * hEtaj;
    for (let u = u0; u <= u1; u += pas) {
      out.push([u, u + wG, y0, y0 + hG, {c, canat: 2, ad: 0.16, pervaz: 0.08}]);
    }
  }
  return out;
};

// Zebra crosswalk helper: d = road center, sPos = distance from intersection center
const zebraS = (sPos, d0, d1, pas = 0.85, len = 2.8) => {
  const out = [];
  for (let d = d0; d <= d1; d += pas) {
    out.push([sPos - len / 2, d, sPos + len / 2, d, 0.42, '#dedcd6', 0.02]);
  }
  return out;
};
const zebraD = (dPos, s0, s1, pas = 0.85, len = 2.8) => {
  const out = [];
  for (let s = s0; s <= s1; s += pas) {
    out.push([s, dPos - len / 2, s, dPos + len / 2, 0.42, '#dedcd6', 0.02]);
  }
  return out;
};

// =========================================================================
// 1. Sub-zona A — Intersecția cu vila albă și casa bej (poza_1486.jpg)
//    x = 68.0, z = -415.4, az = 312.2 (nodul exact 1162 din oras.json)
//    Drumuri: e[1546]/e[1617] pe d=0 (w=3.5m), e[1537]/e[1618] pe s=0 (w=3.8m)
// =========================================================================
const intersectie1486 = {
  id: 'nord_int_intersectie',
  o: [68.0, -415.4],
  az: 312.2,
  inloc: [5415, 5412, 5418, 5413, 5414],
  goleste: [
    [[5, 34], [5, -27], [-32, -27], [-32, 34]]
  ],
  sol: [
    // Trotuar colț dreapta-față (lângă vila albă b[5415])
    {m: 'beton', h: 0.125, c: '#bdbab2', bord: '#9e9b93', p: [[5.4, 5.4], [27.0, 5.4], [27.0, 17.5], [5.4, 17.5]]},
    // Trotuar colț stânga-față (lângă casa bej b[5412])
    {m: 'beton', h: 0.125, c: '#bdbab2', bord: '#9e9b93', p: [[5.4, -22.5], [32.0, -22.5], [32.0, -5.4], [5.4, -5.4]]}
  ],
  cladiri: [
    // b[5415]: Vila albă P+1 cu terasă și atic
    {
      id: 'b5415', R: [7.2, 13.4, 7.9, 16.6], H: 6.4,
      per: ['ten', '#eae9e4'], soclu: [0.55, '#8e8e89', 'bet'],
      acop: [{t: 'terasa', atic: 0.52, ac: '#e4e3de'}],
      lat: {
        0: {goluri: [[1.4, 2.8, 1.3, 2.6, {c: '#e6e6e2'}], [5.0, 6.4, 1.3, 2.6, {c: '#e6e6e2'}], [1.4, 2.8, 4.1, 5.3, {c: '#e6e6e2'}], [5.0, 6.4, 4.1, 5.3, {c: '#e6e6e2'}]]},
        3: {goluri: [[1.6, 2.9, 1.3, 2.6, {c: '#e6e6e2'}], [3.7, 4.9, 1.3, 2.6, {c: '#e6e6e2'}], [1.6, 2.9, 4.1, 5.3, {c: '#e6e6e2'}]]}
      }
    },
    // b[5412]: Casa bej cu acoperiș în două ape maro (stânga în poza_1486)
    {
      id: 'b5412', R: [7.0, 20.8, -20.4, -10.6], H: 3.8,
      per: ['ten', '#cbb596'], soclu: [0.42, '#8b7b66', 'bet'],
      acop: [{t: '2', ax: 'd', mat: 'tig', c: '#6e422e', h: 2.3, ov: 0.45, pazie: '#4a2b1d', timpan: '#d8ccb8'}],
      lat: {
        0: {goluri: [[2.0, 3.4, 1.1, 2.3, {c: '#f0eee8'}], [5.4, 6.8, 1.1, 2.3, {c: '#f0eee8'}]]},
        1: {goluri: [[2.2, 3.5, 1.1, 2.3, {c: '#f0eee8'}], [5.6, 6.7, 0.2, 2.25, {c: '#5a3a28'}, 'u'], [8.4, 9.8, 1.1, 2.3, {c: '#f0eee8'}]]}
      }
    },
    // b[5418]: Casă cărămizie spre dreapta-spate
    {
      id: 'b5418', R: [8.1, 20.0, 20.0, 26.2], H: 3.5,
      per: ['ten', '#a87c5b'], soclu: [0.4, '#7d6c5d', 'pia'],
      acop: [{t: '4', mat: 'tig', c: '#7c4732', h: 1.9, ov: 0.4}],
      lat: {
        0: {goluri: [[1.6, 2.9, 1.0, 2.2, {c: '#eeeae2'}], [4.0, 5.1, 1.0, 2.2, {c: '#eeeae2'}]]}
      }
    },
    // b[5413]: Casă bej-ocru în spatele casei b[5412]
    {
      id: 'b5413', R: [21.7, 31.5, -17.7, -9.2], H: 3.6,
      per: ['ten', '#c8b69b'], soclu: [0.35, '#867d6f', 'bet'],
      acop: [{t: '4', mat: 'tab', c: '#6e7173', h: 1.85, ov: 0.38}],
      lat: {
        1: {goluri: [[2.1, 3.5, 1.0, 2.2, {c: '#f2f0ec'}], [5.2, 6.6, 1.0, 2.2, {c: '#f2f0ec'}]]}
      }
    },
    // b[5414]: Anexă joasă curte dreapta
    {
      id: 'b5414', R: [20.7, 25.9, 20.8, 25.8], H: 2.9,
      per: ['ten', '#d4cec2'],
      acop: [{t: 'terasa', atic: 0.25, ac: '#c8c2b6'}]
    }
  ],
  garduri: [
    // Gard beton + plasă la vila albă b[5415]
    {p: [[6.4, 6.6], [6.4, 17.0], [16.5, 17.0]], t: 'mesh', h: 1.75, c: '#3a3d40', soclu: [0.55, '#92928c', 'bet'], stalpi: [0.18, 1.85, '#b8b8b2'], pas: 2.6},
    // Gard metalic/șipci maro la casa bej b[5412]
    {p: [[6.2, -9.4], [21.0, -9.4]], t: 'scanduri', h: 1.75, c: '#5c3c2a', soclu: [0.38, '#938d82', 'bet'], stalpi: [0.15, 1.8, '#8a7a68'], pas: 2.5},
    {p: [[6.2, -20.5], [6.2, -9.4]], t: 'scanduri', h: 1.75, c: '#5c3c2a', soclu: [0.38, '#938d82', 'bet'], pas: 2.5}
  ],
  linii: [
    ...zebraS(6.8, -3.2, 3.2),
    ...zebraS(-6.8, -3.2, 3.2),
    ...zebraD(6.8, -3.2, 3.2),
    ...zebraD(-6.8, -3.2, 3.2)
  ],
  pomi: [
    [4, 15.8, -8.2, 95],
    [12, 22.8, -7.8, 108],
    [4, 15.6, 8.2, 104],
    [11, 21.5, 10.6, 98],
    [4, 7.6, 19.2, 90],
    [12, -10.5, 11.2, 92]
  ],
  obiecte: [
    ['stalp_b', 6.4, 5.6, 0, 1],
    ['stalp_b', 6.4, -5.8, 180, 1],
    ['stalp_b', 24.0, -6.0, 180, 1],
    ['stalp_b', 24.0, 6.0, 0, 1],
    ['lampa', 6.4, 5.6, 180, 1],
    ['sedan', 20.5, -5.8, 0, 1, 0, '#2a2e35'],
    ['hatch', 24.5, 6.2, 180, 1, 0, '#c8ccd0']
  ],
  fire: [
    [[6.4, 5.6, 7.5], [6.4, -5.8, 7.5], 0.45],
    [[6.4, -5.8, 7.3], [24.0, -6.0, 7.3], 0.65],
    [[6.4, 5.6, 7.3], [24.0, 6.0, 7.3], 0.65]
  ]
};

// =========================================================================
// 2. Sub-zona A — Stradă rezidențială cu bloc P+4 și pistă de biciclete (poza_1507.jpg)
//    x = 14.09, z = -356.81, az = 221.7
//    Drum: e[1618] pe d ≈ -1.26 (w=3.8m -> clearance d <= -6.6 or d >= 4.1; ținem >= 5.5m!)
// =========================================================================
const pista1507 = {
  id: 'nord_int_pista',
  o: [14.09, -356.81],
  az: 221.7,
  inloc: [5471, 5473, 5469],
  goleste: [
    [[-38, 34], [32, 34], [32, -34], [-38, -34]]
  ],
  sol: [
    // Trotuar și acces auto dreapta (lângă casa b[5471])
    {m: 'pavele', h: 0.125, c: '#bdb8ae', bord: '#9b968c', p: [[-22, 6.2], [10, 6.2], [10, 17.0], [-22, 17.0]]},
    // Pista verde de biciclete pe marginea stângă (la nivel cu asfaltul)
    {m: 'asfalt', h: 0.025, c: '#2e7e67', p: [[-34, -7.8], [26, -7.8], [26, -6.0], [-34, -6.0]]},
    // Trotuar stânga lângă blocul P+4
    {m: 'beton', h: 0.125, c: '#bcb8b0', bord: '#9a968e', p: [[-34, -14.2], [26, -14.2], [26, -8.2], [-34, -8.2]]}
  ],
  cladiri: [
    // b[5469]: Bloc P+4 lung alb-crem cu balcoane și ferestre ritmate
    {
      id: 'b5469', R: [-36.0, 26.0, -30.5, -14.4], H: 14.2,
      per: ['ten', '#e4e0d6'], soclu: [0.65, '#9d9990', 'bet'],
      acop: [{t: 'terasa', atic: 0.55, ac: '#dcd8ce'}],
      lat: {
        // latura 1 privește spre +d (spre stradă)
        1: {goluri: geamuriBloc(2.0, 58.0, 4.6, 4, 1.3, 3.05, 1.65, 1.45, '#efeee9')}
      }
    },
    // b[5471]: Casă gri-bej cu acoperiș ondulat gri (dreapta în poza_1507)
    {
      id: 'b5471', R: [-18.0, -10.5, 9.3, 23.3], H: 3.4,
      per: ['ten', '#d5d1c6'], soclu: [0.42, '#8b8377', 'pia'],
      acop: [{t: '2', ax: 'd', mat: 'tab', c: '#6e7274', h: 1.9, ov: 0.4, pazie: '#4a4d4e', timpan: '#c9c4b8'}],
      lat: {
        3: {goluri: [[2.4, 3.8, 0.9, 2.2, {c: '#e8e6e0'}], [5.0, 6.2, 0.9, 2.2, {c: '#e8e6e0'}]]},
        0: {goluri: [[1.6, 2.9, 0.9, 2.2, {c: '#e8e6e0'}], [4.5, 5.8, 0.9, 2.2, {c: '#e8e6e0'}]]}
      }
    },
    // b[5473]: Casă crem-bej în plan secund dreapta
    {
      id: 'b5473', R: [-6.0, 4.2, 16.4, 32.5], H: 3.5,
      per: ['ten', '#dfd5c3'], soclu: [0.4, '#8c8375', 'bet'],
      acop: [{t: '4', mat: 'tig', c: '#7a4b35', h: 2.0, ov: 0.4}],
      lat: {
        3: {goluri: [[2.0, 3.4, 1.0, 2.2, {c: '#f0eee8'}], [5.4, 6.8, 1.0, 2.2, {c: '#f0eee8'}]]}
      }
    }
  ],
  garduri: [
    // Gard fier forjat + stâlpi de piatră la casa b[5471]
    {p: [[-18.0, 8.2], [-9.2, 8.2], [-6.0, 14.5]], t: 'mesh', h: 1.7, c: '#26292c', soclu: [0.45, '#8c8376', 'pia'], stalpi: [0.18, 1.78, '#81796c'], pas: 2.2},
    // Gard jos la blocul b[5469]
    {p: [[-34.0, -13.6], [24.0, -13.6]], t: 'mesh', h: 1.1, c: '#404542', soclu: [0.25, '#a09e96', 'bet'], pas: 3.0}
  ],
  linii: [
    [-34, -5.95, 26, -5.95, 0.14, '#e6e4de', 0.02],
    [-34, -7.85, 26, -7.85, 0.14, '#e6e4de', 0.02]
  ],
  pomi: [
    [4, -22.0, -10.5, 98],
    [12, -8.0, -10.5, 110],
    [11, 8.5, -10.5, 102],
    [4, 20.0, -10.5, 96],
    [13, -15.5, 7.6, 86],
    [4, -3.5, 7.8, 104],
    [12, 12.5, 8.6, 94]
  ],
  obiecte: [
    ['stalp_b', -12.0, 6.2, 0, 1],
    ['stalp_b', 16.0, 6.2, 0, 1],
    ['lampa', -12.0, 6.2, 180, 1],
    ['hatch', -15.5, 10.6, 90, 1, 0, '#2a4c7a'],
    ['sedan', 2.0, 6.4, 0, 1, 0, '#bfc4c8'],
    ['logan', -25.0, -10.2, 0, 1, 0, '#2e4a76'],
    ['tufis', -9.0, 7.2, 20, 1.05],
    ['tufis_alb', 3.0, -12.6, 80, 0.95]
  ],
  fire: [
    [[-12.0, 6.2, 7.2], [16.0, 6.2, 7.2], 0.6],
    [[-12.0, 6.2, 6.8], [-12.0, -8.4, 7.0], 0.45]
  ],
  anume: ctx => {
    stalpisoriPista(ctx, -30, 22, -5.85, 3.2);
  }
};

// =========================================================================
// 3. Sub-zona A — Parcare interioară cu copertină metalică curbată (poza_8206.jpg)
//    x = 93.24, z = -308.92, az = 131.8
//    Aleea e[1553] are w=2.0m și trece prin d ≈ 0.3..3.1 (ținem clearance >= 4.5m!)
// =========================================================================
const parcare8206 = {
  id: 'nord_int_parcare',
  o: [93.24, -308.92],
  az: 131.8,
  inloc: [5445, 5444, 5441, 5446],
  goleste: [
    [[-34, 28], [22, 28], [22, -26], [-34, -26]]
  ],
  sol: [
    // Platformă asfalt parcare
    {m: 'asfalt_vechi', h: 0.04, c: '#6e7072', p: [[-28, -11.5], [15, -11.5], [15, 11.8], [-28, 11.8]]},
    // Trotuar la scara blocului b[5444]
    {m: 'beton', h: 0.125, c: '#c4c0b8', bord: '#a29e96', p: [[-31, 10.6], [12, 10.6], [12, 12.2], [-31, 12.2]]},
    // Alei pietonale la baza copertinei
    {m: 'beton', h: 0.11, c: '#c0bcb4', p: [[-18, -10.8], [5, -10.8], [5, -4.6], [-18, -4.6]]}
  ],
  cladiri: [
    // b[5444]: Bloc P+4 crem-bej cu pete termoizolante ocru (dreapta în poza_8206)
    {
      id: 'b5444', R: [-31.4, 11.9, 12.2, 24.8], H: 14.2,
      per: ['ten', '#dfd6c8'], soclu: [0.65, '#9d978c', 'bet'],
      acop: [{t: 'terasa', atic: 0.55, ac: '#d4cbc0'}],
      lat: {
        // latura 3 privește spre -d (spre parcare)
        3: {
          goluri: [
            ...geamuriBloc(2.0, 38.0, 4.4, 4, 1.3, 3.05, 1.45, 1.38, '#efeee9'),
            [18.5, 20.5, 0.15, 2.55, {c: '#dcd8d0'}, 'u']
          ]
        }
      }
    },
    // b[5441]: Casă P+1 crem în fundal stânga
    {
      id: 'b5441', R: [-12.5, 1.2, -24.9, -12.9], H: 6.1,
      per: ['ten', '#e0dacd'], soclu: [0.45, '#918c82', 'bet'],
      acop: [{t: '4', mat: 'tig', c: '#864834', h: 2.1, ov: 0.42}],
      lat: {
        1: {goluri: [[2.0, 3.5, 1.2, 2.5, {c: '#f0eee8'}], [6.2, 7.7, 1.2, 2.5, {c: '#f0eee8'}], [2.0, 3.5, 3.9, 5.1, {c: '#f0eee8'}], [6.2, 7.7, 3.9, 5.1, {c: '#f0eee8'}]]}
      }
    },
    // b[5446]: Anexă joasă
    {
      id: 'b5446', R: [5.5, 10.9, -21.0, -13.9], H: 2.7,
      per: ['ten', '#d4cec2'],
      acop: [{t: 'terasa', atic: 0.25, ac: '#c4beb2'}]
    }
  ],
  garduri: [
    // Gard jos din plasă în spatele copertinei
    {p: [[-18.0, -11.2], [5.0, -11.2]], t: 'mesh', h: 1.75, c: '#2f3235', soclu: [0.35, '#8c8982', 'bet'], pas: 2.6}
  ],
  // Marcaje albe oblice de parcare în fața blocului b[5444]
  linii: [
    [-20.0, 10.4, -17.8, 5.2, 0.14, '#e6e4de', 0.02],
    [-16.8, 10.4, -14.6, 5.2, 0.14, '#e6e4de', 0.02],
    [-13.6, 10.4, -11.4, 5.2, 0.14, '#e6e4de', 0.02],
    [-10.4, 10.4, -8.2, 5.2, 0.14, '#e6e4de', 0.02],
    [-7.2, 10.4, -5.0, 5.2, 0.14, '#e6e4de', 0.02],
    [-4.0, 10.4, -1.8, 5.2, 0.14, '#e6e4de', 0.02],
    [-0.8, 10.4, 1.4, 5.2, 0.14, '#e6e4de', 0.02],
    [2.4, 10.4, 4.6, 5.2, 0.14, '#e6e4de', 0.02]
  ],
  pomi: [
    [12, -21.0, -8.0, 112],
    [4, -22.5, 9.2, 92],
    [11, -3.2, 9.4, 88],
    [4, 8.2, 9.2, 96],
    [4, 11.5, -8.5, 100]
  ],
  obiecte: [
    // Mașinile sub copertina metalică (stânga în poza_8206)
    ['logan', -1.8, -7.8, 90, 1, 0, '#aeb2b5'],
    ['coupe', -5.2, -7.8, 90, 1, 0, '#202328'],
    ['hatch', -9.0, -7.8, 90, 1, 0, '#383c42'],
    ['sedan', -13.0, -7.8, 90, 1, 0, '#d6d8da'],
    // Mașinile parcate oblic în fața blocului b[5444]
    ['suv', -10.4, 7.6, -65, 1, 0, '#8d2f2b'],
    ['hatch', -14.2, 7.6, -65, 1, 0, '#d97629'],
    ['logan', -3.6, 7.6, -65, 1, 0, '#2e5186'],
    ['suvm', 2.4, 7.6, -65, 1, 0, '#24272a'],
    ['banca', -18.5, 11.2, 0, 1],
    ['cos', -15.5, 11.2, 0, 1],
    ['stalp_b', 6.5, -10.2, 0, 1],
    ['lampa', 6.5, -10.2, 180, 1]
  ],
  anume: ctx => {
    // Copertină curbată metalică argintie, cu stâlpi gri (d = -10.5..-4.7, la > 4.5m de e[1553])
    copertinaCurbata(ctx, -17.0, 3.0, -10.4, -4.8, 6, 2.35, 0.72, '#c6cacd', '#6e7376');
  }
};

// =========================================================================
// 4. Sub-zona B — Colț cu gard de piatră închisă și panouri albe (poza_0974.jpg)
//    x = -678.29, z = -1084.95, az = 132.7
//    Drum: e[1286] pe d ≈ -0.5 (w=3.5m -> ținem clearance >= 5.2m!)
// =========================================================================
const vestColt0974 = {
  id: 'nord_int_vest_colt',
  o: [-678.29, -1084.95],
  az: 132.7,
  inloc: [4036, 4034, 4035],
  goleste: [
    [[-16, 22], [22, 22], [22, -28], [-16, -28]]
  ],
  sol: [
    // Trotuar colț dreapta lângă gardul alb-negru
    {m: 'pamant', h: 0.08, c: '#9b8e78', bord: '#8c8880', p: [[0.5, 5.4], [17.0, 5.4], [17.0, 12.6], [0.5, 12.6]]},
    // Trotuar/platformă colț stânga (lângă magazin/casă și pubele)
    {m: 'beton', h: 0.11, c: '#bcb8b0', bord: '#9b968e', p: [[-10.0, -11.0], [12.0, -11.0], [12.0, -5.6], [-10.0, -5.6]]}
  ],
  cladiri: [
    // b[4036]: Casă gri-deschis în spatele gardului alb cu soclu negru
    {
      id: 'b4036', R: [3.0, 9.3, 12.6, 17.6], H: 3.3,
      per: ['ten', '#dcdcd6'], soclu: [0.4, '#4c4d50', 'pia'],
      acop: [{t: '4', mat: 'tab', c: '#4d5256', h: 1.7, ov: 0.4}],
      lat: {
        3: {goluri: [[1.6, 3.0, 1.0, 2.2, {c: '#f0f0ec'}], [3.6, 4.9, 1.0, 2.2, {c: '#f0f0ec'}]]}
      }
    },
    // b[4034]: Casă/magazin de colț cu acoperiș de țiglă maro (stânga în poza_0974)
    {
      id: 'b4034', R: [-4.1, 2.8, -22.5, -10.2], H: 3.5,
      per: ['ten', '#d5c1a8'], soclu: [0.45, '#86786a', 'bet'],
      acop: [{t: '4', mat: 'tig', c: '#7a4b35', h: 2.0, ov: 0.45}],
      lat: {
        1: {goluri: [[1.8, 3.8, 0.3, 2.4, {c: '#4c3a2d'}, 'u'], [5.0, 7.0, 1.0, 2.3, {c: '#f0ece4'}]]}
      }
    },
    // b[4035]: Corp anexă vecin stânga
    {
      id: 'b4035', R: [3.4, 10.4, -22.0, -9.7], H: 3.3,
      per: ['ten', '#d8cbb8'], soclu: [0.35, '#8c8376', 'bet'],
      acop: [{t: '4', mat: 'tig', c: '#6e4532', h: 1.85, ov: 0.4}]
    }
  ],
  garduri: [
    // Gard semnătură din poza_0974: soclu și stâlpi piatră închisă + panouri albe tencuite
    {p: [[1.0, 8.8], [13.5, 8.8], [13.5, 18.0]], t: 'zid', h: 1.85, c: '#ecece8', soclu: [0.68, '#3b3d40', 'pia'], stalpi: [0.22, 1.98, '#3b3d40'], pas: 2.5},
    // Gard de scânduri/metal maro pe colțul stânga
    {p: [[-6.5, -9.2], [11.5, -9.2]], t: 'scanduri', h: 1.75, c: '#6b4731', soclu: [0.38, '#8a8278', 'bet'], pas: 2.5}
  ],
  linii: [
    [-12, -0.5, 20, -0.5, 0.14, '#e0ded8', 0.02]
  ],
  pomi: [
    [4, -3.5, -6.8, 110],
    [11, 8.5, -7.2, 98],
    [12, 5.5, 6.8, 105],
    [4, 12.2, 7.0, 96],
    [5, -2.5, 7.2, 102]
  ],
  obiecte: [
    // Pubele galben/maro/negru pe colțul stânga (poza_0974)
    ['pubela', -2.8, -6.6, 0, 1, 0, '#d8b428'],
    ['pubela', -1.8, -6.6, 0, 1, 0, '#36383a'],
    ['pubela', -0.9, -6.6, 0, 1, 0, '#6e4532'],
    ['pubela', 0.1, -6.6, 0, 1, 0, '#e0bc2a'],
    // Mașini parcate în afara axului drumului (d >= 5.2)
    ['hatch', -5.4, -7.6, 20, 1, 0, '#1e2024'],
    ['break_', 11.0, 5.8, 180, 1, 0, '#c0c4c6'],
    ['stalp_b', 1.8, 6.2, 0, 1],
    ['lampa', 1.8, 6.2, 180, 1]
  ],
  fire: [
    [[1.8, 6.2, 7.2], [1.8, -7.5, 7.2], 0.45]
  ]
};

// =========================================================================
// 5. Sub-zona B — Intersecție largă cu casă albă și gard vișiniu (poza_1067.jpg)
//    x = -625.1, z = -1036.5, az = 41.9 (nodul exact 969 din oras.json)
//    Drumuri: e[1255]/e[1521] pe d=0 (w=3.5m), e[1286]/e[1289] pe s=0 (w=3.5m)
// =========================================================================
const vestInt1067 = {
  id: 'nord_int_vest_intersectie',
  o: [-625.1, -1036.5],
  az: 41.9,
  inloc: [6199, 6198, 6187, 6197],
  goleste: [
    [[-36, 42], [12, 42], [12, -30], [-36, -30]]
  ],
  sol: [
    // Colț iarbă și bordură lângă casa albă (stânga în poza_1067)
    {m: 'iarba', h: 0.08, bord: '#9e9b92', p: [[-24.0, -24.0], [-5.6, -24.0], [-5.6, -5.6], [-24.0, -5.6]]},
    // Colț iarbă și grădină mică lângă gardul vișiniu (dreapta în poza_1067)
    {m: 'iarba', h: 0.08, bord: '#9e9b92', p: [[-22.0, 5.6], [-5.6, 5.6], [-5.6, 26.0], [-22.0, 26.0]]}
  ],
  cladiri: [
    // b[6199]: Casa albă tencuită de colț cu acoperiș tablă argintie în patru ape
    {
      id: 'b6199', R: [-18.0, -9.1, -27.0, -8.4], H: 3.4,
      per: ['ten', '#ebeae4'], soclu: [0.45, '#b0ada6', 'bet'],
      acop: [{t: '4', mat: 'tab', c: '#9a9fa1', h: 2.0, ov: 0.45, pazie: '#6c6a64'}],
      lat: {
        2: {goluri: [[2.2, 3.6, 1.0, 2.2, {c: '#f4f2ec'}], [6.0, 7.4, 1.0, 2.2, {c: '#f4f2ec'}]]},
        1: {goluri: [[2.4, 3.8, 1.0, 2.2, {c: '#f4f2ec'}], [7.2, 8.6, 1.0, 2.2, {c: '#f4f2ec'}]]}
      }
    },
    // b[6198]: Anexă joasă în spatele casei albe
    {
      id: 'b6198', R: [-33.4, -23.0, -13.2, -7.4], H: 2.5,
      per: ['ten', '#dedcd4'],
      acop: [{t: '2', ax: 's', mat: 'tab', c: '#8c9092', h: 1.2, ov: 0.3}]
    },
    // b[6187]: Casă bej în spatele gardului vișiniu (dreapta în poza_1067)
    {
      id: 'b6187', R: [-16.7, -8.1, 16.4, 32.0], H: 3.5,
      per: ['ten', '#d8cbb6'], soclu: [0.4, '#8c7e6e', 'pia'],
      acop: [{t: '4', mat: 'tig', c: '#7a4b35', h: 2.0, ov: 0.4}],
      lat: {
        2: {goluri: [[2.0, 3.4, 1.0, 2.2, {c: '#f0eee8'}], [6.2, 7.6, 1.0, 2.2, {c: '#f0eee8'}]]}
      }
    },
    // b[6197]: Casă vecină crem-bej
    {
      id: 'b6197', R: [-27.3, -19.6, 15.2, 32.0], H: 3.4,
      per: ['ten', '#dfd6c6'], soclu: [0.38, '#8a8275', 'bet'],
      acop: [{t: '4', mat: 'tab', c: '#72665c', h: 1.85, ov: 0.38}]
    }
  ],
  garduri: [
    // Gard alb traforat în jurul casei b[6199]
    {p: [[-7.0, -7.2], [-22.0, -7.2]], t: 'mesh', h: 1.45, c: '#d8d6ce', soclu: [0.45, '#b6b4ac', 'bet'], stalpi: [0.18, 1.55, '#e2e0da'], pas: 2.3},
    {p: [[-7.0, -24.0], [-7.0, -7.2]], t: 'mesh', h: 1.45, c: '#d8d6ce', soclu: [0.45, '#b6b4ac', 'bet'], stalpi: [0.18, 1.55, '#e2e0da'], pas: 2.3},
    // Gard tablă vișinie + soclu piatră + stâlpi albi (dreapta în poza_1067)
    {p: [[-6.8, 10.5], [-6.8, 28.0]], t: 'scanduri', h: 1.8, c: '#6e2a28', soclu: [0.65, '#8a7a6a', 'pia'], stalpi: [0.22, 1.92, '#e6e2da'], pas: 2.5},
    {p: [[-22.0, 10.5], [-6.8, 10.5]], t: 'scanduri', h: 1.8, c: '#6e2a28', soclu: [0.65, '#8a7a6a', 'pia'], stalpi: [0.22, 1.92, '#e6e2da'], pas: 2.5}
  ],
  linii: [
    [-26, 0, -6, 0, 0.14, '#e0ded8', 0.02],
    [0, -24, 0, -6, 0.14, '#e0ded8', 0.02],
    [0, 6, 0, 26, 0.14, '#e0ded8', 0.02]
  ],
  pomi: [
    [4, -14.0, 7.6, 108],
    [12, -8.8, 8.2, 98],
    [11, -18.0, 8.6, 94],
    [4, -23.0, -8.6, 102],
    [12, -9.2, -6.6, 86]
  ],
  obiecte: [
    ['stalp_b', -6.2, 6.2, 0, 1],
    ['stalp_b', -6.2, -6.2, 180, 1],
    ['stalp_b', -22.0, 6.2, 0, 1],
    ['lampa', -6.2, 6.2, 180, 1],
    ['tufis', -8.0, 7.2, 15, 1.15],
    ['tufis', -10.5, 7.0, 95, 1.05],
    ['tufis', -11.5, -6.8, 45, 0.95],
    ['sedan', -18.0, -6.2, 0, 1, 0, '#b8bcc0']
  ],
  fire: [
    [[-6.2, 6.2, 7.4], [-6.2, -6.2, 7.4], 0.45],
    [[-6.2, 6.2, 7.2], [-22.0, 6.2, 7.2], 0.55]
  ]
};

export const nordInterior = [
  intersectie1486,
  pista1507,
  parcare8206,
  vestColt0974,
  vestInt1067
];
