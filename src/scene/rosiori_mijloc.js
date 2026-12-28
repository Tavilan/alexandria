// Zona Roșiori Mijloc (x = -1520..-1260, z = -1250..-1040).
// Reconstruit după pozele: poza_0724.jpg, poza_3340.jpg, poza_7363.jpg, poza_7454.jpg, poza_7750.jpg, poza_1640.jpg.
// 5 scene distincte:
//   1. rosiori_mijloc_statii     - Strada Dunării, stațiile de autobuz & complexul alb b[3498] (poza_0724, poza_3340)
//   2. rosiori_mijloc_institutie - Complexul de birouri b[3859] & rotonda de sticlă Aleea Lalelelor (poza_7363, poza_7454)
//   3. rosiori_mijloc_blocuri    - Curtea blocurilor de 4 etaje b[3713,3716,3715,3717,3714] (poza_7750)
//   4. rosiori_mijloc_vile_est   - Cartierul de vile est b[3709,3710,3723,3724] (poza_1640 est)
//   5. rosiori_mijloc_vile_vest  - Vila modernă cu bovindou curbat & vecine b[3703,3704,3705,3706,3711,3712] (poza_1640 vest)

const mkM = O => (x, z) => [O[1] - z, x - O[0]];

// Generează rând de ferestre regulat pe o latură de lungime W (centrate pe [-W/2..+W/2] -> [0..W])
const winRow = (W, n, y0, y1, opts = {}, margin = 1.4, w = 1.45) => {
  const out = [];
  const usable = W - margin * 2;
  if (n <= 0 || usable < 0.8) return out;
  const step = n === 1 ? 0 : usable / (n - 1);
  for (let i = 0; i < n; i++) {
    const uc = n === 1 ? W / 2 : margin + i * step;
    out.push([uc - w / 2, uc + w / 2, y0, y1, opts]);
  }
  return out;
};

// Adaugă o bandă de geamuri lungi (panoramice / curtain wall)
const ribbonRow = (W, n, y0, y1, opts = {}, margin = 1.2, gap = 0.7) => {
  const out = [];
  const seg = (W - margin * 2 - gap * (n - 1)) / n;
  if (seg <= 0.4) return out;
  for (let i = 0; i < n; i++) {
    const u0 = margin + i * (seg + gap);
    out.push([u0, u0 + seg, y0, y1, opts]);
  }
  return out;
};

// Scenă cu blocuri comuniste 4 etaje: ferestre pe 4 nivele + balcoane închise
const blocGoluri = (W, cols, cFrame = '#e6e4de', cAlt = '#6f675c') => {
  const g = [];
  const ys = [[1.15, 2.55], [4.05, 5.45], [6.95, 8.35], [9.85, 11.25], [12.75, 14.05]];
  for (let r = 0; r < ys.length; r++) {
    const [y0, y1] = ys[r];
    g.push(...winRow(W, cols, y0, y1, {c: (r % 2 === 0 ? cFrame : cAlt), canat: 2, ad: 0.14}, 1.5, 1.55));
  }
  return g;
};

// Cutii pentru balcoane închise pe blocurile de 4 etaje
const blocBalcoane = (W, cols, colors = ['#dcd8ce', '#c9c6be', '#d8c8b6', '#b8b6b0']) => {
  const out = [];
  const usable = W - 4.0;
  if (cols <= 0 || usable < 2.5) return out;
  const step = cols === 1 ? 0 : usable / (cols - 1);
  for (let r = 1; r < 4; r++) {
    const yc = 1.9 + r * 2.95;
    for (let i = 0; i < cols; i++) {
      if ((i + r) % 2 === 1) continue;
      const u = cols === 1 ? W / 2 : 2.0 + i * step;
      const col = colors[(i * 3 + r) % colors.length];
      out.push([u, yc, 0.42, 1.35, 1.05, 0.42, 'ten', col]);
    }
  }
  return out;
};

// Desenează un adăpost de stație autobuz (acoperiș închis, stâlpi metalici negri, panou spate)
const drawBusShelter = (z, det, K, S, hex, cx, cz, azRad, len = 4.2, depth = 1.65, h = 2.45) => {
  const C = Math.cos(azRad), SN = Math.sin(azRad);
  const pt = (u, n, y) => [cx + u * C - n * SN, y, cz + u * SN + n * C];
  const dark = hex('#23272c');
  const glass = hex('#7c98ad');
  // Plafon plat închis
  z.cutie(cx, h, cz, -azRad, len / 2 + 0.15, 0.08, depth / 2 + 0.18, S.VOPSEA, dark);
  // Stâlpi metalici colțuri
  for (const u of [-len / 2 + 0.15, 0, len / 2 - 0.15]) {
    const [px, py, pz] = pt(u, -depth / 2 + 0.12, h / 2);
    det.cutie(px, py, pz, -azRad, 0.055, h / 2, 0.055, S.VOPSEA, dark);
  }
  for (const u of [-len / 2 + 0.15, len / 2 - 0.15]) {
    const [px, py, pz] = pt(u, depth / 2 - 0.12, h / 2);
    det.cutie(px, py, pz, -azRad, 0.055, h / 2, 0.055, S.VOPSEA, dark);
  }
  // Panou spate sticlă ușor afumată
  const [bx, by, bz] = pt(0, -depth / 2 + 0.14, h * 0.52);
  det.cutie(bx, by, bz, -azRad, len / 2 - 0.18, h * 0.44, 0.03, S.VOPSEA, glass);
  // Panouri laterale scurte
  for (const u of [-len / 2 + 0.15, len / 2 - 0.15]) {
    const [lx, ly, lz] = pt(u, 0, h * 0.52);
    det.cutie(lx, ly, lz, -azRad, 0.03, h * 0.44, depth / 2 - 0.16, S.VOPSEA, glass);
  }
};

// Cilindru poligonal (pentru rotonda de sticlă b[3718] și bovindoul curbat b[3706])
const drawCylinder = (z, det, S, hex, cx, cz, R, y0, y1, segs, a0, a1, cWall, cGlass, cMullion) => {
  const wCol = hex(cWall);
  const gCol = hex(cGlass);
  const mCol = hex(cMullion);
  for (let i = 0; i < segs; i++) {
    const t0 = a0 + (a1 - a0) * (i / segs);
    const t1 = a0 + (a1 - a0) * ((i + 1) / segs);
    const x0 = cx + Math.cos(t0) * R, z0 = cz + Math.sin(t0) * R;
    const x1 = cx + Math.cos(t1) * R, z1 = cz + Math.sin(t1) * R;
    const mx = (x0 + x1) / 2, mz = (z0 + z1) / 2;
    const w = Math.hypot(x1 - x0, z1 - z0);
    const ang = -Math.atan2(z1 - z0, x1 - x0);
    // Geam curbat
    z.cutie(mx, (y0 + y1) / 2, mz, ang, w / 2 + 0.01, (y1 - y0) / 2, 0.06, S.VOPSEA, gCol);
    // Montant vertical
    det.cutie(x0, (y0 + y1) / 2, z0, ang, 0.055, (y1 - y0) / 2 + 0.02, 0.09, S.VOPSEA, mCol);
    // Inel orizontal sus & jos
    det.cutie(mx, y0 + 0.16, mz, ang, w / 2 + 0.02, 0.16, 0.1, S.TENCUIALA, wCol);
    det.cutie(mx, y1 - 0.12, mz, ang, w / 2 + 0.02, 0.14, 0.1, S.TENCUIALA, wCol);
  }
};

// ============================================================================
// 1. STRADA DUNĂRII — STAȚIILE DE AUTOBUZ & COMPLEXUL ALB (poza_0724, poza_3340)
// ============================================================================
const O1 = [-1305, -1095];
const M1 = mkM(O1);

const statii = {
  id: 'rosiori_mijloc_statii',
  o: O1,
  az: 0,
  inloc: [3498],
  goleste: [
    // Zona complexului alb nord-est (b[3498]) + trotuar & alveolă stație
    [[-1348, -1072], [-1278, -1001], [-1266, -1013], [-1336, -1084]].map(p => M1(...p)),
    // Mică zonă trotuar stație autobus sud-vest (departe de carosabil)
    [[-1334, -1107], [-1322, -1096], [-1329, -1088], [-1341, -1099]].map(p => M1(...p))
  ],
  sol: [
    // Curtea / trotuarul pavat în fața complexului alb
    {
      m: 'pavele', h: 0.11, c: '#bcbab2', bord: '#9e9c96',
      p: [[-1345, -1066], [-1284, -1012], [-1271, -1026], [-1332, -1080]].map(p => M1(...p))
    },
    // Platformă pavată stație autobus (nord-est)
    {
      m: 'pavele', h: 0.13, c: '#c4c2ba', bord: '#8e8d88',
      p: [[-1312, -1080], [-1296, -1065], [-1290, -1072], [-1306, -1087]].map(p => M1(...p))
    }
  ],
  cladiri: [
    // b[3498]: Complex alb modern 4 etaje cu geamuri orizontale închise (poza_0724 dreapta)
    {
      id: 'rm_alb_main',
      cadru: [...M1(-1293, -1022.5), 131.7],
      R: [-18.5, 18.5, -6.5, 6.5],
      H: 14.8,
      per: ['ten', '#f1f2ee'],
      soclu: [0.6, '#b8b7b1', 'bet'],
      acop: [{t: 'terasa', atic: 0.45, ac: '#e8e9e5'}],
      lat: {
        1: {
          goluri: [
            ...ribbonRow(13.0, 2, 1.3, 3.0, {c: '#3a424a', canat: 3}, 1.0, 0.8),
            ...ribbonRow(13.0, 2, 4.6, 6.2, {c: '#3a424a', canat: 3}, 1.0, 0.8),
            ...ribbonRow(13.0, 2, 7.9, 9.5, {c: '#3a424a', canat: 3}, 1.0, 0.8),
            ...ribbonRow(13.0, 2, 11.2, 12.8, {c: '#3a424a', canat: 3}, 1.0, 0.8)
          ]
        },
        0: {
          goluri: [
            ...ribbonRow(37.0, 5, 1.3, 2.9, {c: '#394149', canat: 3}, 1.5, 1.0),
            ...ribbonRow(37.0, 5, 4.7, 6.2, {c: '#394149', canat: 3}, 1.5, 1.0),
            ...ribbonRow(37.0, 5, 8.1, 9.6, {c: '#394149', canat: 3}, 1.5, 1.0),
            ...ribbonRow(37.0, 5, 11.5, 13.0, {c: '#394149', canat: 3}, 1.5, 1.0)
          ]
        },
        2: {
          goluri: [
            ...ribbonRow(37.0, 5, 4.7, 6.2, {c: '#394149', canat: 3}, 1.5, 1.0),
            ...ribbonRow(37.0, 5, 8.1, 9.6, {c: '#394149', canat: 3}, 1.5, 1.0),
            ...ribbonRow(37.0, 5, 11.5, 13.0, {c: '#394149', canat: 3}, 1.5, 1.0)
          ]
        }
      }
    },
    // Anexă 2 etaje lipită de complexul alb (poza_0724 dreapta-mijloc)
    {
      id: 'rm_alb_anexa',
      cadru: [...M1(-1323, -1049.5), 131.7],
      R: [-15.5, 15.5, -6.2, 6.2],
      H: 7.4,
      per: ['ten', '#eff0ec'],
      soclu: [0.55, '#adaea8', 'bet'],
      acop: [{t: 'terasa', atic: 0.35, ac: '#e4e5e0'}],
      lat: {
        1: {
          goluri: [
            ...ribbonRow(12.4, 2, 1.1, 2.7, {c: '#363d44', canat: 3}, 0.9, 0.8),
            ...ribbonRow(12.4, 2, 4.2, 5.9, {c: '#363d44', canat: 3}, 0.9, 0.8)
          ]
        },
        0: {
          goluri: [
            ...ribbonRow(31.0, 4, 1.1, 2.7, {c: '#363d44', canat: 3}, 1.4, 0.9),
            ...ribbonRow(31.0, 4, 4.2, 5.9, {c: '#363d44', canat: 3}, 1.4, 0.9)
          ]
        },
        2: {
          goluri: [
            ...ribbonRow(31.0, 4, 4.2, 5.9, {c: '#363d44', canat: 3}, 1.4, 0.9)
          ]
        }
      }
    }
  ],
  // Gardul de beton bej-gri în fața complexului alb (departe de carosabil)
  garduri: [
    {
      t: 'zid', h: 1.9, c: '#bdb5a6', cap: '#9a9488',
      p: [[-1334, -1068], [-1316, -1052], [-1298, -1036], [-1284, -1023]].map(p => M1(...p))
    }
  ],
  // Plopi înalți + copaci foioși pe linia gardului (poza_0724 & poza_3340)
  pomi: [
    [13, ...M1(-1331, -1062), 1.35, 0],
    [12, ...M1(-1325, -1056), 1.15, 1],
    [13, ...M1(-1310, -1042), 1.45, 2],
    [12, ...M1(-1295, -1028), 1.1, 3],
    [11, ...M1(-1338, -1072), 1.0, 0]
  ],
  obiecte: [
    // Mobilier stație autobuz nord-est (bănci roșii, coș de gunoi, lampă, stâlp)
    ['banca', ...M1(-1304.5, -1076.5), 42, 1.0, 0.13, '#8f2924'],
    ['banca', ...M1(-1299.5, -1071.5), 42, 1.0, 0.13, '#8f2924'],
    ['cos', ...M1(-1308.0, -1080.0), 42, 1.0, 0.13, '#2d3136'],
    ['lampa', ...M1(-1295.0, -1068.5), 42, 1.0, 0.11],
    ['stalp_b', ...M1(-1314.0, -1074.5), 0, 1.0, 0.11],
    // Mașini parcate pe platforma pavată (strict > 8.5m de axul Dunării)
    ['clio', ...M1(-1301.5, -1067.5), 132, 1.0, 0.11, '#263a5c'],
    ['suv', ...M1(-1292.0, -1058.5), 132, 1.0, 0.11, '#aeb3b8'],
    ['hatch', ...M1(-1285.5, -1052.5), 132, 1.0, 0.11, '#c4c7ca'],
    // Bănci & coș stație nord-vest
    ['banca', ...M1(-1327.0, -1096.0), 222, 1.0, 0.1, '#8f2924'],
    ['cos', ...M1(-1330.0, -1098.8), 222, 1.0, 0.1]
  ],
  linii: [
    // Linie galbenă stație autobus pe marginea trotuarului
    [...M1(-1312, -1080), ...M1(-1296, -1065), 0.16, '#d9b534', 0.145]
  ],
  anume({z, det, K, S, hex}) {
    // Adăpost stație autobuz nord-est (sticlă + metal închis)
    drawBusShelter(z, det, K, S, hex, -1302.5, -1073.5, 0.74, 4.4, 1.65, 2.5);
    // Adăpost stație autobuz opus
    drawBusShelter(z, det, K, S, hex, -1327.5, -1096.5, 0.74 + Math.PI, 4.0, 1.55, 2.45);
  }
};

// ============================================================================
// 2. COMPLEXUL DE BIROURI & ROTONDA ALEEA LALELELOR (poza_7363, poza_7454)
// ============================================================================
const O2 = [-1315, -1185];
const M2 = mkM(O2);

const institutie = {
  id: 'rosiori_mijloc_institutie',
  o: O2,
  az: 0,
  inloc: [3859, 3718, 3719],
  goleste: [
    // Clădirea de birouri b[3859] și curtea estică
    [[-1321, -1151], [-1299, -1144], [-1268, -1198], [-1284, -1219]].map(p => M2(...p)),
    // Latura vestică: b[3718] + b[3719] + ghereta de pază
    [[-1362, -1172], [-1330, -1175], [-1297, -1218], [-1325, -1238], [-1362, -1202]].map(p => M2(...p))
  ],
  sol: [
    // Trotuar cărămiziu roșcat în fața instituției (poza_7363 & poza_7454)
    {
      m: 'pavele', h: 0.12, c: '#b88c7e', bord: '#9b968e',
      p: [[-1322, -1156], [-1315, -1152], [-1282, -1212], [-1290, -1216]].map(p => M2(...p))
    },
    // Curtea / trotuar beton vest (lângă gardul cu iederă)
    {
      m: 'beton', h: 0.08, c: '#bab6ac',
      p: [[-1356, -1178], [-1332, -1181], [-1304, -1217], [-1324, -1233]].map(p => M2(...p))
    }
  ],
  cladiri: [
    // b[3859]: Clădire instituție crem-bej + piersică, pereți cortină sticlă albastră (poza_7363, poza_7454)
    {
      id: 'rm_inst_main',
      cadru: [...M2(-1293.2, -1180.7), -149.6],
      R: [-31.0, 31.0, -7.8, 7.8],
      H: 13.8,
      per: ['ten', '#e6dcc8'],
      soclu: [1.15, '#c7b8a3', 'bet'],
      acop: [{t: 'terasa', atic: 0.55, ac: '#dfd2bc'}],
      lat: {
        // Fațada de vest (spre Aleea Lalelelor): geamuri albăstrii orizontale + panouri curtain wall
        1: {
          goluri: [
            ...ribbonRow(15.6, 2, 1.8, 3.6, {c: '#4c7091', canat: 3}, 1.0, 0.8),
            ...ribbonRow(15.6, 2, 5.2, 7.0, {c: '#4c7091', canat: 3}, 1.0, 0.8),
            ...ribbonRow(15.6, 2, 8.6, 10.4, {c: '#4c7091', canat: 3}, 1.0, 0.8),
            ...winRow(15.6, 4, 11.4, 12.6, {c: '#f0efe9', canat: 2}, 1.4, 1.4)
          ]
        },
        0: {
          goluri: [
            ...winRow(62.0, 10, 1.8, 3.6, {c: '#ecebe4', canat: 3}, 2.4, 2.8),
            ...winRow(62.0, 10, 5.2, 7.0, {c: '#ecebe4', canat: 3}, 2.4, 2.8),
            ...winRow(62.0, 10, 8.6, 10.4, {c: '#e2cba9', canat: 2}, 2.4, 2.2),
            ...winRow(62.0, 12, 11.3, 12.5, {c: '#ecebe4', canat: 2}, 2.2, 1.8)
          ],
          cutii: [
            // Copertină intrare principală crem + bandă piersică etaj 3
            [24.0, 4.1, 1.15, 3.2, 0.22, 1.15, 'ten', '#d9bf9b'],
            [31.0, 10.8, 0.14, 30.8, 0.32, 0.14, 'ten', '#dfb991'],
            // Perete cortină vertical albastru sticlă (zona central-nord)
            [18.0, 7.0, 0.18, 3.2, 6.2, 0.18, 'vop', '#3b648a'],
            // Perete cortină vertical albastru sticlă (zona sud)
            [44.0, 7.0, 0.18, 2.8, 6.2, 0.18, 'vop', '#3b648a']
          ]
        },
        2: {
          goluri: [
            ...winRow(62.0, 10, 1.8, 3.6, {c: '#ecebe4', canat: 3}, 2.4, 2.6),
            ...winRow(62.0, 10, 5.2, 7.0, {c: '#ecebe4', canat: 3}, 2.4, 2.6),
            ...winRow(62.0, 10, 8.6, 10.4, {c: '#ecebe4', canat: 2}, 2.4, 2.2)
          ]
        }
      }
    },
    // b[3718]: Clădire crem 2 etaje (pe colțul vestic, cu rotonda de sticlă roșie/albastră adăugată în anume)
    {
      id: 'rm_rotonda_corp',
      cadru: [...M2(-1345.9, -1188.7), -46.3],
      R: [-10.5, 10.5, -6.2, 6.2],
      H: 7.4,
      per: ['ten', '#ebe4d2'],
      soclu: [0.55, '#a8a298', 'bet'],
      acop: [{t: '4', h: 1.5, mat: 'tab', c: '#6e7276'}],
      lat: {
        1: {goluri: [...winRow(12.4, 3, 1.2, 2.7, {c: '#e8e7e2', canat: 2}, 1.4, 1.6), ...winRow(12.4, 3, 4.3, 5.8, {c: '#e8e7e2', canat: 2}, 1.4, 1.6)]},
        0: {goluri: [...winRow(21.0, 5, 1.2, 2.7, {c: '#e8e7e2', canat: 2}, 1.6, 1.7), ...winRow(21.0, 5, 4.3, 5.8, {c: '#e8e7e2', canat: 2}, 1.6, 1.7)]},
        2: {goluri: [...winRow(21.0, 5, 1.2, 2.7, {c: '#e8e7e2', canat: 2}, 1.6, 1.7), ...winRow(21.0, 5, 4.3, 5.8, {c: '#e8e7e2', canat: 2}, 1.6, 1.7)]}
      }
    },
    // b[3719]: Clădire anexă 2 etaje lângă b[3718]
    {
      id: 'rm_vest_corp2',
      cadru: [...M2(-1318.0, -1218.3), 41.0],
      R: [-8.8, 8.8, -11.5, 11.5],
      H: 6.9,
      per: ['ten', '#e4dfd3'],
      soclu: [0.5, '#9d988f', 'bet'],
      acop: [{t: 'terasa', atic: 0.35, ac: '#d8d3c8'}],
      lat: {
        1: {goluri: [...winRow(23.0, 5, 1.2, 2.6, {c: '#e9e8e3', canat: 2}, 1.8, 1.6), ...winRow(23.0, 5, 4.0, 5.4, {c: '#e9e8e3', canat: 2}, 1.8, 1.6)]},
        0: {goluri: [...winRow(17.6, 4, 1.2, 2.6, {c: '#e9e8e3', canat: 2}, 1.6, 1.6), ...winRow(17.6, 4, 4.0, 5.4, {c: '#e9e8e3', canat: 2}, 1.6, 1.6)]}
      }
    },
    // Ghereta albă de pază de pe colț (poza_7363 stânga)
    {
      id: 'rm_ghereta',
      cadru: [...M2(-1311.5, -1198.5), -149.6],
      R: [-2.1, 2.1, -1.5, 1.5],
      H: 2.75,
      per: ['ten', '#f1f0eb'],
      soclu: [0.35, '#8c8c88', 'bet'],
      acop: [{t: 'terasa', atic: 0.25, ac: '#e8e7e2'}],
      lat: {
        0: {goluri: [[0.9, 3.3, 1.0, 2.1, {c: '#4e555c', canat: 2}]]},
        1: {goluri: [[0.7, 2.3, 1.0, 2.1, {c: '#4e555c', canat: 2}]]}
      }
    }
  ],
  garduri: [
    // Gard viu / plasă densă de-a lungul laturii de vest (poza_7454 stânga)
    {t: 'mesh', h: 2.1, c: '#3f5a33', p: [[-1334, -1177], [-1319, -1199], [-1305, -1219]].map(p => M2(...p))},
    // Gard viu suplimentar
    {t: 'mesh', h: 1.85, c: '#48663a', p: [[-1348, -1172], [-1334, -1177]].map(p => M2(...p))}
  ],
  pomi: [
    [11, ...M2(-1336, -1175), 1.15, 0],
    [10, ...M2(-1327, -1188), 1.05, 1],
    [11, ...M2(-1319, -1202), 1.2, 2],
    [12, ...M2(-1310, -1214), 1.0, 3],
    [10, ...M2(-1331, -1165), 0.95, 0]
  ],
  obiecte: [
    // Tufișuri dese / gard viu verde de-a lungul gardului
    ['gardviu', ...M2(-1331, -1181), -149, 1.4, 0, '#2d5726'],
    ['gardviu', ...M2(-1325, -1190), -149, 1.4, 0, '#33612b'],
    ['gardviu', ...M2(-1318, -1200), -149, 1.4, 0, '#2d5726'],
    ['gardviu', ...M2(-1312, -1209), -149, 1.4, 0, '#35662c'],
    // Lămpi cu glob pe trotuarul instituției
    ['lampa', ...M2(-1312.5, -1163.0), -149, 1.0, 0.12],
    ['lampa', ...M2(-1299.5, -1185.0), -149, 1.0, 0.12],
    ['lampa', ...M2(-1286.5, -1206.5), -149, 1.0, 0.12],
    // Mașini parcate lângă instituție (peste 5.5m de axul Aleea Lalelelor e[90], w=3.5)
    ['sedan', ...M2(-1316.5, -1161.5), -149, 1.0, 0.11, '#787d84'],
    ['hatch', ...M2(-1307.0, -1177.5), -149, 1.0, 0.11, '#f0f1ef'],
    ['break_', ...M2(-1296.5, -1195.0), -149, 1.0, 0.11, '#1d2126'],
    ['logan', ...M2(-1288.0, -1209.5), -149, 1.0, 0.11, '#b9bcc0']
  ],
  anume({z, det, S, hex}) {
    // Rotonda emblematică de sticlă cu rame roșii-teracotă (poza_7454 centru-stânga)
    drawCylinder(z, det, S, hex, -1336.2, -1184.0, 4.3, 0.0, 9.2, 12, -1.8, 1.8, '#e8e0cc', '#466a87', '#b55246');
    // Scările albastre de la intrarea principală b[3859] (poza_7363)
    const blue = hex('#345e8a');
    for (let i = 0; i < 4; i++) {
      det.cutie(-1301.2 + i * 0.25, 0.15 + i * 0.22, -1184.0, 2.61, 1.8, 0.11, 0.48 - i * 0.05, S.VOPSEA, blue);
    }
    // Parapetul metalic galben-negru de-a lungul trotuarului vestic (poza_7363 & poza_7454)
    const pts = [[-1333, -1170], [-1322, -1186], [-1311, -1203], [-1300, -1220]];
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const steps = 6;
      for (let j = 0; j < steps; j++) {
        const t0 = j / steps, t1 = (j + 1) / steps;
        const mx = a[0] + (b[0] - a[0]) * (t0 + t1) / 2;
        const mz = a[1] + (b[1] - a[1]) * (t0 + t1) / 2;
        const segLen = Math.hypot(b[0] - a[0], b[1] - a[1]) / steps;
        const ang = -Math.atan2(b[1] - a[1], b[0] - a[0]);
        const col = hex((i + j) % 2 === 0 ? '#1d1f22' : '#d8b63a');
        det.cutie(mx, 0.62, mz, ang, segLen / 2, 0.11, 0.06, S.VOPSEA, col);
        if (j === 0) det.cutie(a[0], 0.36, a[1], ang, 0.05, 0.36, 0.05, S.VOPSEA, hex('#2a2c30'));
      }
    }
  }
};

// ============================================================================
// 3. CURTEA BLOCURILOR DE 4 ETAJE (poza_7750.jpg)
// ============================================================================
const O3 = [-1375, -1105];
const M3 = mkM(O3);

const blocuri = {
  id: 'rosiori_mijloc_blocuri',
  o: O3,
  az: 0,
  inloc: [3713, 3716, 3717, 3715, 3714],
  goleste: [
    [[-1416, -1064], [-1362, -1046], [-1327, -1092], [-1358, -1148], [-1402, -1132]].map(p => M3(...p))
  ],
  sol: [
    // Curtea / parcarea neasfaltată cu pietriș dintre blocuri (poza_7750 jos)
    {
      m: 'pietris', h: 0.03, c: '#b8aa96',
      p: [[-1392, -1098], [-1371, -1086], [-1360, -1102], [-1380, -1115]].map(p => M3(...p))
    },
    // Spațiu verde în spatele parcării (poza_7750 centru)
    {
      m: 'iarba', h: 0.04,
      p: [[-1399, -1088], [-1376, -1076], [-1370, -1085], [-1391, -1098]].map(p => M3(...p))
    }
  ],
  cladiri: [
    // b[3713]: Bloc 4 etaje crem-galben-somon cu balcoane închise (poza_7750 dreapta)
    {
      id: 'rm_bloc_3713',
      cadru: [...M3(-1382.9, -1113.9), -48.7],
      R: [-9.2, 9.2, -9.0, 9.0],
      H: 14.8,
      per: ['ten', '#dfd2b8'],
      soclu: [2.6, '#d9b5ac', 'ten'],
      acop: [{t: 'terasa', atic: 0.45, ac: '#ccc4b4'}],
      lat: {
        0: {goluri: blocGoluri(18.4, 4), cutii: blocBalcoane(18.4, 3)},
        1: {goluri: blocGoluri(18.0, 4), cutii: blocBalcoane(18.0, 3)},
        2: {goluri: blocGoluri(18.4, 4), cutii: blocBalcoane(18.4, 3)},
        3: {goluri: blocGoluri(18.0, 4), cutii: blocBalcoane(18.0, 3)}
      }
    },
    // b[3716]: Bloc lung 4 etaje cu fațadă crem-ocră & bandă parter teracotă (poza_7750 stânga)
    {
      id: 'rm_bloc_3716',
      cadru: [...M3(-1353.8, -1098.8), -49.0],
      R: [-20.0, 20.0, -8.6, 8.6],
      H: 14.8,
      per: ['ten', '#d6c8af'],
      soclu: [2.8, '#c77a5c', 'ten'],
      acop: [{t: 'terasa', atic: 0.45, ac: '#c5bcad'}],
      lat: {
        0: {goluri: blocGoluri(40.0, 8), cutii: blocBalcoane(40.0, 6)},
        2: {goluri: blocGoluri(40.0, 8), cutii: blocBalcoane(40.0, 6)},
        1: {goluri: blocGoluri(17.2, 3), cutii: blocBalcoane(17.2, 2)},
        3: {goluri: blocGoluri(17.2, 3), cutii: blocBalcoane(17.2, 2)}
      }
    },
    // b[3715]: Bloc 4 etaje nord
    {
      id: 'rm_bloc_3715',
      cadru: [...M3(-1380.6, -1069.0), -137.0],
      R: [-12.5, 12.5, -7.6, 7.6],
      H: 14.8,
      per: ['ten', '#dcd4c6'],
      soclu: [2.4, '#b5a898', 'ten'],
      acop: [{t: 'terasa', atic: 0.45, ac: '#c8c2b6'}],
      lat: {
        0: {goluri: blocGoluri(25.0, 5), cutii: blocBalcoane(25.0, 4)},
        2: {goluri: blocGoluri(25.0, 5), cutii: blocBalcoane(25.0, 4)},
        1: {goluri: blocGoluri(15.2, 3)},
        3: {goluri: blocGoluri(15.2, 3)}
      }
    },
    // b[3714]: Anexă roșie-teracotă 1 etaj (poza_7750 extrem stânga)
    {
      id: 'rm_anexa_3714',
      cadru: [...M3(-1400.5, -1079.7), 130.9],
      R: [-10.2, 10.2, -5.0, 5.0],
      H: 3.6,
      per: ['ten', '#bf6a4f'],
      soclu: [0.45, '#8c7e73', 'bet'],
      acop: [{t: 'terasa', atic: 0.3, ac: '#a65a42'}],
      lat: {
        0: {goluri: winRow(20.4, 4, 1.1, 2.3, {c: '#3c4044', canat: 2}, 1.8, 1.5)},
        2: {goluri: winRow(20.4, 4, 1.1, 2.3, {c: '#3c4044', canat: 2}, 1.8, 1.5)}
      }
    },
    // b[3717]: Anexă 1 etaj sud
    {
      id: 'rm_anexa_3717',
      cadru: [...M3(-1364.2, -1133.5), 130.5],
      R: [-11.0, 11.0, -4.1, 4.1],
      H: 3.5,
      per: ['ten', '#cfc6b6'],
      soclu: [0.4, '#928c83', 'bet'],
      acop: [{t: 'terasa', atic: 0.28, ac: '#b8b0a1'}],
      lat: {
        0: {goluri: winRow(22.0, 4, 1.0, 2.2, {c: '#ecebe6', canat: 2}, 2.0, 1.4)},
        2: {goluri: winRow(22.0, 4, 1.0, 2.2, {c: '#ecebe6', canat: 2}, 2.0, 1.4)}
      }
    }
  ],
  garduri: [
    // Gard scund de plasă în jurul curții de bloc
    {t: 'mesh', h: 1.05, c: '#5c665d', p: [[-1375, -1104], [-1368, -1096]].map(p => M3(...p))},
    {t: 'zid', h: 1.75, c: '#beb8ad', p: [[-1392, -1089], [-1379, -1081]].map(p => M3(...p))}
  ],
  pomi: [
    [11, ...M3(-1372.5, -1103.5), 0.72, 0],
    [10, ...M3(-1366.5, -1088.5), 0.85, 1],
    [12, ...M3(-1387.5, -1090.5), 1.05, 2],
    [9, ...M3(-1374.0, -1083.0), 0.65, 3]
  ],
  obiecte: [
    // Tufișuri conice thuja lângă blocuri (poza_7750)
    ['tufis', ...M3(-1373.5, -1106.5), 0, 1.35, 0, '#2c5425'],
    ['tufis', ...M3(-1367.0, -1100.5), 0, 1.25, 0, '#2f5a28'],
    // Mașini parcate în curtea de pietriș (departe de drumurile e[93], e[94], e[95])
    ['sedan', ...M3(-1376.5, -1098.5), 40, 1.0, 0.03, '#c8cacd'],
    ['hatch', ...M3(-1378.8, -1100.5), 40, 1.0, 0.03, '#aeb2b6'],
    ['duba', ...M3(-1383.5, -1092.0), 40, 1.0, 0.03, '#262b33'],
    ['clio', ...M3(-1386.0, -1089.5), 40, 1.0, 0.03, '#29428c'],
    ['matiz', ...M3(-1369.5, -1093.5), 130, 1.0, 0.03, '#8f2529'],
    ['logan', ...M3(-1381.0, -1101.0), -140, 1.0, 0.03, '#2f3d35'],
    ['stalp_b', ...M3(-1370.5, -1093.0), 0, 1.0, 0.03]
  ]
};

// ============================================================================
// 4. CARTIERUL DE VILE — EST (poza_1640.jpg partea de est)
// ============================================================================
const O4 = [-1445, -1165];
const M4 = mkM(O4);

const vileEst = {
  id: 'rosiori_mijloc_vile_est',
  o: O4,
  az: 0,
  inloc: [3709, 3710, 3723, 3724],
  goleste: [
    [[-1476, -1204], [-1450, -1205], [-1410, -1164], [-1436, -1132], [-1474, -1158]].map(p => M4(...p))
  ],
  sol: [
    {
      m: 'iarba', h: 0.03,
      p: [[-1471, -1201], [-1451, -1201], [-1415, -1163], [-1436, -1136], [-1470, -1162]].map(p => M4(...p))
    }
  ],
  cladiri: [
    // b[3709]: Vilă 2 etaje crem cu acoperiș țiglă maro
    {
      id: 'rm_vila_3709',
      cadru: [...M4(-1461.7, -1192.6), 131.6],
      R: [-6.1, 6.1, -6.0, 6.0],
      H: 6.4,
      per: ['ten', '#f2ecdf'],
      soclu: [0.55, '#c8bfa9', 'pia'],
      acop: [{t: '4', h: 2.2, mat: 'tig', c: '#6e5242', ov: 0.55}],
      lat: {
        0: {goluri: [...winRow(12.2, 2, 1.1, 2.6, {c: '#4e3c30', canat: 2}, 1.8, 1.7), ...winRow(12.2, 2, 3.8, 5.2, {c: '#4e3c30', canat: 2}, 1.8, 1.7)]},
        1: {goluri: [...winRow(12.0, 2, 1.1, 2.6, {c: '#4e3c30', canat: 2}, 1.8, 1.6), ...winRow(12.0, 2, 3.8, 5.2, {c: '#4e3c30', canat: 2}, 1.8, 1.6)]},
        2: {goluri: [...winRow(12.2, 2, 1.1, 2.6, {c: '#4e3c30', canat: 2}, 1.8, 1.7), ...winRow(12.2, 2, 3.8, 5.2, {c: '#4e3c30', canat: 2}, 1.8, 1.7)]}
      }
    },
    // b[3710]: Vilă 2 etaje alb-crem cu acoperiș în 4 ape gri-maro
    {
      id: 'rm_vila_3710',
      cadru: [...M4(-1461.3, -1170.4), 41.7],
      R: [-7.2, 7.2, -6.6, 6.6],
      H: 6.5,
      per: ['ten', '#ece6da'],
      soclu: [0.55, '#b9b1a1', 'bet'],
      acop: [{t: '4', h: 2.3, mat: 'tig', c: '#655146', ov: 0.55}],
      lat: {
        0: {goluri: [...winRow(14.4, 3, 1.1, 2.5, {c: '#4a3c32', canat: 2}, 1.6, 1.6), ...winRow(14.4, 3, 3.8, 5.2, {c: '#4a3c32', canat: 2}, 1.6, 1.6)]},
        2: {goluri: [...winRow(14.4, 3, 1.1, 2.5, {c: '#4a3c32', canat: 2}, 1.6, 1.6), ...winRow(14.4, 3, 3.8, 5.2, {c: '#4a3c32', canat: 2}, 1.6, 1.6)]},
        1: {goluri: [...winRow(13.2, 2, 1.1, 2.5, {c: '#4a3c32', canat: 2}, 2.0, 1.7), ...winRow(13.2, 2, 3.8, 5.2, {c: '#4a3c32', canat: 2}, 2.0, 1.7)]}
      }
    },
    // b[3723]: Vilă 2 etaje crem-piersică deschis
    {
      id: 'rm_vila_3723',
      cadru: [...M4(-1423.5, -1162.2), -48.2],
      R: [-7.6, 7.6, -6.8, 6.8],
      H: 6.4,
      per: ['ten', '#efe4d2'],
      soclu: [0.5, '#b4a595', 'bet'],
      acop: [{t: '2', h: 2.4, mat: 'tig', c: '#7a4f3f', ov: 0.5}],
      lat: {
        0: {goluri: [...winRow(15.2, 3, 1.1, 2.5, {c: '#594235', canat: 2}, 1.6, 1.5), ...winRow(15.2, 3, 3.8, 5.2, {c: '#594235', canat: 2}, 1.6, 1.5)]},
        2: {goluri: [...winRow(15.2, 3, 1.1, 2.5, {c: '#594235', canat: 2}, 1.6, 1.5), ...winRow(15.2, 3, 3.8, 5.2, {c: '#594235', canat: 2}, 1.6, 1.5)]}
      }
    },
    // b[3724]: Vilă 2 etaje alb-crem
    {
      id: 'rm_vila_3724',
      cadru: [...M4(-1439.0, -1145.8), -48.4],
      R: [-8.2, 8.2, -7.0, 7.0],
      H: 6.5,
      per: ['ten', '#f4f1ea'],
      soclu: [0.55, '#bab6ad', 'bet'],
      acop: [{t: '4', h: 2.3, mat: 'tab', c: '#5f4f48', ov: 0.55}],
      lat: {
        0: {goluri: [...winRow(16.4, 3, 1.1, 2.5, {c: '#4c3e35', canat: 2}, 1.8, 1.6), ...winRow(16.4, 3, 3.8, 5.2, {c: '#4c3e35', canat: 2}, 1.8, 1.6)]},
        2: {goluri: [...winRow(16.4, 3, 1.1, 2.5, {c: '#4c3e35', canat: 2}, 1.8, 1.6), ...winRow(16.4, 3, 3.8, 5.2, {c: '#4c3e35', canat: 2}, 1.8, 1.6)]}
      }
    }
  ],
  garduri: [
    // Gard alb cu stâlpi pătrați și panouri joase
    {
      t: 'zid', h: 1.75, c: '#edeae2', soclu: [0.45, '#ccc7bc'], stalpi: [0.22, 1.95, '#f2efe8'],
      p: [[-1468, -1201], [-1450, -1201], [-1450, -1180]].map(p => M4(...p))
    },
    {
      t: 'zid', h: 1.65, c: '#ece8df', soclu: [0.4, '#c7c2b7'], stalpi: [0.2, 1.85, '#f0ece4'],
      p: [[-1435, -1139], [-1418, -1158]].map(p => M4(...p))
    }
  ],
  pomi: [
    [10, ...M4(-1453, -1181), 0.9, 0],
    [11, ...M4(-1444, -1160), 0.85, 1],
    [12, ...M4(-1430, -1172), 1.0, 2]
  ],
  obiecte: [
    ['tufis', ...M4(-1455, -1198), 0, 1.0, 0, '#2e5727'],
    ['tufis', ...M4(-1442, -1152), 0, 1.0, 0, '#315d29'],
    ['hatch', ...M4(-1453.5, -1177.0), 42, 1.0, 0.02, '#d5d8dc'],
    ['suv', ...M4(-1431.5, -1154.0), -48, 1.0, 0.02, '#3a424b']
  ]
};

// ============================================================================
// 5. VILA MODERNĂ CU BOVINDOU CURBAT & VECINE — VEST (poza_1640.jpg hero)
// ============================================================================
const O5 = [-1500, -1170];
const M5 = mkM(O5);

const vileVest = {
  id: 'rosiori_mijloc_vile_vest',
  o: O5,
  az: 0,
  inloc: [3703, 3704, 3705, 3706, 3711, 3712],
  goleste: [
    // Zona vilelor din vest și curțile lor
    [[-1536, -1162], [-1496, -1135], [-1452, -1104], [-1474, -1182], [-1488, -1212], [-1526, -1202]].map(p => M5(...p))
  ],
  sol: [
    // Trotuar alb curat în fața vilei hero (poza_1640 dreapta)
    {
      m: 'beton', h: 0.09, c: '#eceae2', bord: '#c4c0b6',
      p: [[-1513, -1193], [-1487, -1170], [-1479, -1179], [-1504, -1202]].map(p => M5(...p))
    },
    // Curtea verde de la vecine
    {
      m: 'iarba', h: 0.04,
      p: [[-1530, -1168], [-1500, -1145], [-1466, -1115], [-1482, -1138]].map(p => M5(...p))
    }
  ],
  cladiri: [
    // b[3706]: VILA HERO alb-crem 2 etaje cu acoperiș în 4 ape & bovindou curbat central (poza_1640 dreapta)
    {
      id: 'rm_vila_hero',
      cadru: [...M5(-1493.5, -1192.5), 133.0],
      R: [-10.2, 10.2, -7.2, 7.2],
      H: 7.4,
      per: ['ten', '#f6f1e2'],
      soclu: [0.65, '#dfd6be', 'bet'],
      acop: [{t: '4', h: 2.35, mat: 'tig', c: '#6f5c4e', ov: 0.65}],
      lat: {
        // Fațada de est-nord (spre stradă)
        0: {
          goluri: [
            [1.6, 4.0, 1.15, 2.75, {c: '#3c3128', canat: 2}],
            [16.4, 18.8, 1.15, 2.75, {c: '#3c3128', canat: 2}],
            [1.6, 4.0, 4.15, 5.75, {c: '#3c3128', canat: 2}],
            [16.4, 18.8, 4.15, 5.75, {c: '#3c3128', canat: 2}]
          ]
        },
        1: {
          goluri: [...winRow(14.4, 2, 1.15, 2.75, {c: '#3c3128', canat: 2}, 2.2, 1.8), ...winRow(14.4, 2, 4.15, 5.75, {c: '#3c3128', canat: 2}, 2.2, 1.8)]
        },
        2: {
          goluri: [...winRow(20.4, 3, 1.15, 2.75, {c: '#3c3128', canat: 2}, 2.0, 1.9), ...winRow(20.4, 3, 4.15, 5.75, {c: '#3c3128', canat: 2}, 2.0, 1.9)]
        },
        3: {
          goluri: [...winRow(14.4, 2, 1.15, 2.75, {c: '#3c3128', canat: 2}, 2.2, 1.8), ...winRow(14.4, 2, 4.15, 5.75, {c: '#3c3128', canat: 2}, 2.2, 1.8)]
        }
      }
    },
    // b[3703]: Vilă 2 etaje alb-crem vecină
    {
      id: 'rm_vila_3703',
      cadru: [...M5(-1526.8, -1173.2), 38.9],
      R: [-6.8, 6.8, -5.1, 5.1],
      H: 6.3,
      per: ['ten', '#f2ede3'],
      soclu: [0.5, '#c8c2b7', 'bet'],
      acop: [{t: '2', h: 2.3, mat: 'tig', c: '#7a5844', ov: 0.5}],
      lat: {
        0: {goluri: [...winRow(13.6, 2, 1.1, 2.5, {c: '#4a3d33', canat: 2}, 1.8, 1.6), ...winRow(13.6, 2, 3.8, 5.1, {c: '#4a3d33', canat: 2}, 1.8, 1.6)]},
        2: {goluri: [...winRow(13.6, 2, 1.1, 2.5, {c: '#4a3d33', canat: 2}, 1.8, 1.6), ...winRow(13.6, 2, 3.8, 5.1, {c: '#4a3d33', canat: 2}, 1.8, 1.6)]}
      }
    },
    // b[3704]: Vilă albă 2 etaje lângă hero
    {
      id: 'rm_vila_3704',
      cadru: [...M5(-1518.0, -1163.9), -139.9],
      R: [-7.0, 7.0, -3.9, 3.9],
      H: 6.3,
      per: ['ten', '#f5f3ee'],
      soclu: [0.5, '#cfcbc2', 'bet'],
      acop: [{t: '4', h: 1.9, mat: 'tig', c: '#6e5245', ov: 0.5}],
      lat: {
        0: {goluri: [...winRow(14.0, 3, 1.1, 2.5, {c: '#504238', canat: 2}, 1.6, 1.5), ...winRow(14.0, 3, 3.7, 5.1, {c: '#504238', canat: 2}, 1.6, 1.5)]},
        2: {goluri: [...winRow(14.0, 3, 1.1, 2.5, {c: '#504238', canat: 2}, 1.6, 1.5), ...winRow(14.0, 3, 3.7, 5.1, {c: '#504238', canat: 2}, 1.6, 1.5)]}
      }
    },
    // b[3705]: Casă 1 etaj crem-alb
    {
      id: 'rm_casa_3705',
      cadru: [...M5(-1505.2, -1149.8), 130.4],
      R: [-7.0, 7.0, -5.2, 5.2],
      H: 3.5,
      per: ['ten', '#ede7da'],
      soclu: [0.45, '#bdb6a8', 'bet'],
      acop: [{t: '2', h: 1.9, mat: 'tig', c: '#865843', ov: 0.45}],
      lat: {
        0: {goluri: winRow(14.0, 3, 1.0, 2.3, {c: '#4e4138', canat: 2}, 1.6, 1.5)},
        2: {goluri: winRow(14.0, 3, 1.0, 2.3, {c: '#4e4138', canat: 2}, 1.6, 1.5)}
      }
    },
    // b[3711]: Casă 1 etaj nord
    {
      id: 'rm_casa_3711',
      cadru: [...M5(-1466.4, -1117.2), 132.9],
      R: [-8.0, 8.0, -6.2, 6.2],
      H: 3.5,
      per: ['ten', '#f1eee6'],
      soclu: [0.45, '#c2bcb2', 'bet'],
      acop: [{t: '2', h: 2.0, mat: 'tab', c: '#6e584e', ov: 0.45}],
      lat: {
        0: {goluri: winRow(16.0, 3, 1.0, 2.3, {c: '#4a433d', canat: 2}, 1.8, 1.5)},
        2: {goluri: winRow(16.0, 3, 1.0, 2.3, {c: '#4a433d', canat: 2}, 1.8, 1.5)}
      }
    },
    // b[3712]: Anexă 1 etaj alb-bej
    {
      id: 'rm_casa_3712',
      cadru: [...M5(-1485.7, -1136.2), -139.2],
      R: [-6.8, 6.8, -5.2, 5.2],
      H: 3.5,
      per: ['ten', '#ece7db'],
      soclu: [0.4, '#b8b2a6', 'bet'],
      acop: [{t: '4', h: 1.7, mat: 'tig', c: '#7c5746', ov: 0.45}],
      lat: {
        0: {goluri: winRow(13.6, 2, 1.0, 2.3, {c: '#4e4138', canat: 2}, 1.8, 1.5)},
        2: {goluri: winRow(13.6, 2, 1.0, 2.3, {c: '#4e4138', canat: 2}, 1.8, 1.5)}
      }
    }
  ],
  // Gard crem elegant cu stâlpi pătrați și soclu (poza_1640 dreapta)
  garduri: [
    {
      t: 'zid', h: 1.65, c: '#f2ece0', soclu: [0.65, '#e8e1d0'], stalpi: [0.26, 2.1, '#f7f2e6'],
      p: [[-1511, -1191], [-1498, -1180], [-1487, -1170]].map(p => M5(...p))
    },
    {
      t: 'zid', h: 1.75, c: '#f4f2ec', soclu: [0.45, '#d5d0c6'], stalpi: [0.2, 1.95, '#f8f6f2'],
      p: [[-1524, -1160], [-1510, -1148], [-1496, -1135]].map(p => M5(...p))
    }
  ],
  pomi: [
    [11, ...M5(-1497, -1158), 1.1, 0],
    [10, ...M5(-1505, -1168), 0.95, 1],
    [12, ...M5(-1479, -1146), 1.0, 2]
  ],
  obiecte: [
    // Tuia ornamentale conice în curtea vilei hero (poza_1640 dreapta)
    ['tufis', ...M5(-1498.5, -1184.5), 0, 0.9, 0, '#2c5925'],
    ['tufis', ...M5(-1494.5, -1181.0), 0, 0.9, 0, '#2c5925'],
    ['tufis', ...M5(-1490.5, -1177.5), 0, 0.9, 0, '#2c5925'],
    // Mașină parcată lângă gardul alb (poza_1640 stânga)
    ['sedan', ...M5(-1509.5, -1159.0), 130, 1.0, 0.02, '#22262c'],
    ['hatch', ...M5(-1502.5, -1152.5), 130, 1.0, 0.02, '#f2f3f5'],
    ['stalp_b', ...M5(-1489.5, -1173.5), 0, 1.0, 0.02]
  ],
  anume({z, det, S, hex}) {
    // Bovindoul curbat central al vilei hero b[3706] (poza_1640 dreapta centru)
    drawCylinder(z, det, S, hex, -1488.5, -1187.0, 3.0, 0.65, 7.25, 10, -2.3, 0.85, '#f6f1e2', '#2d3b46', '#46382d');
  }
};

export const rosioriMijloc = [
  statii,
  institutie,
  blocuri,
  vileEst,
  vileVest
];
