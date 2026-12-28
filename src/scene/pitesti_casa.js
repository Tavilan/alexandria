// Șoseaua Alexandria-Pitești (est de e[215]): gospodăria VIP de la 43.982310, 25.348675 (b[2166]+b[2165]),
// casa roșie cu 4 ferestre de pod (b[2158]), solarul (b[2159]), turnul de apă ruginit, cele 4 tipuri de gard
// (panouri prefabricate beton, plasă bordurată cu plăcuță H, poartă mare tablă cutată cărămizie, zid tencuit 3 travee + plăci industriale),
// podețul și drumul lateral spre est cu indicator STOP, ogorul arat și livada.
import {S} from '../materiale.js';

const O = [1528.9, -1418.7];
// az: 90 => la(s, d) = [O[0] + s, O[1] + d]  (+s = est, +d = sud, -s = vest spre e[215], -d = nord)
const W = (x, z) => [+(x - O[0]).toFixed(2), +(z - O[1]).toFixed(2)];
const pts = arr => arr.map(([x, z]) => W(x, z));

const B2166 = pts([[1530.3,-1427.0],[1520.6,-1420.1],[1527.5,-1410.4],[1537.2,-1417.3]]);
const B2165 = pts([[1534.4,-1429.9],[1530.3,-1427.0],[1535.3,-1419.9],[1539.5,-1422.8]]);
const B2158 = pts([[1553.4,-1408.2],[1537.9,-1396.2],[1545.5,-1386.4],[1561.0,-1398.4]]);
const B2157 = pts([[1525.0,-1391.2],[1527.8,-1387.2],[1533.0,-1390.8],[1530.2,-1394.8]]);
const B2159 = pts([[1596.6,-1418.5],[1550.5,-1379.0],[1556.4,-1372.1],[1602.5,-1411.6]]);
const B2160 = pts([[1567.2,-1443.9],[1563.5,-1440.9],[1567.7,-1435.8],[1571.4,-1438.8]]);
const B2164 = pts([[1566.3,-1444.3],[1561.4,-1450.0],[1557.1,-1446.4],[1561.9,-1440.6]]);
const B2163 = pts([[1577.1,-1457.2],[1569.1,-1465.9],[1563.5,-1460.8],[1574.6,-1448.8],[1579.4,-1453.3],[1576.4,-1456.6]]);

// Traseele celor 4 segmente de gard (toate ≥15m est de axul e[215])
const GARD_NORD = pts([[1491.5,-1411.5],[1533.0,-1436.0],[1586.0,-1445.0]]);
const GARD_PLASA = pts([[1491.5,-1411.5],[1485.0,-1401.5],[1488.8,-1377.5]]);
const POARTA_ROSIE = pts([[1488.8,-1377.5],[1490.0,-1370.0]]);
const GARD_ZID = pts([[1490.0,-1370.0],[1492.4,-1356.0]]);
const GARD_IND = pts([[1492.4,-1356.0],[1494.6,-1343.0]]);

const lung = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
const segs = (P, pas) => {
  const out = [];
  for (let i = 0; i + 1 < P.length; i++) {
    const a = P[i], b = P[i + 1], l = lung(a, b);
    const n = Math.max(1, Math.round(l / pas));
    for (let k = 0; k < n; k++) {
      const t0 = k / n, t1 = (k + 1) / n;
      out.push([
        [a[0] + (b[0] - a[0]) * t0, a[1] + (b[1] - a[1]) * t0],
        [a[0] + (b[0] - a[0]) * t1, a[1] + (b[1] - a[1]) * t1],
      ]);
    }
  }
  return out;
};

// Livada (~22 pomi fructiferi) + nucul mare dintre b[2166] și b[2158] + arbori de fundal
const POMI = [
  // Nucul mare (tip 0, coroană bogată ~11.5m) între b[2166] și b[2158]
  [0, ...W(1535.0, -1406.5), 122, 1],
  // Livada densă în curtea din față (între gardul din plasă și alei)
  [3, ...W(1491.5, -1399.0), 54, 2],
  [5, ...W(1496.5, -1402.5), 62, 3],
  [3, ...W(1502.5, -1406.0), 50, 4],
  [4, ...W(1508.5, -1409.0), 66, 5],
  [3, ...W(1493.5, -1392.5), 58, 6],
  [5, ...W(1499.0, -1395.5), 60, 7],
  [3, ...W(1505.5, -1399.5), 52, 8],
  [4, ...W(1512.0, -1403.0), 68, 9],
  [3, ...W(1492.5, -1385.5), 56, 10],
  [5, ...W(1498.5, -1388.5), 64, 11],
  [3, ...W(1504.5, -1391.5), 48, 12],
  [4, ...W(1511.0, -1395.0), 60, 13],
  [3, ...W(1494.0, -1379.5), 52, 14],
  [5, ...W(1500.5, -1382.5), 58, 15],
  [3, ...W(1507.0, -1385.5), 50, 16],
  [4, ...W(1515.0, -1389.0), 56, 17],
  [3, ...W(1519.0, -1396.5), 54, 18],
  [5, ...W(1518.5, -1405.5), 62, 19],
  [3, ...W(1513.0, -1413.0), 52, 20],
  [5, ...W(1502.0, -1412.0), 58, 21],
  [4, ...W(1523.0, -1384.5), 60, 22],
  [3, ...W(1532.0, -1382.0), 54, 23],
  // Arbori în jurul casei b[2166], gardului de nord și anexelor din spate
  [5, ...W(1516.0, -1422.5), 76, 24],
  [4, ...W(1522.0, -1430.5), 72, 25],
  [0, ...W(1542.5, -1432.5), 96, 26],
  [5, ...W(1552.0, -1436.0), 78, 27],
  [4, ...W(1560.5, -1432.0), 74, 28],
  [0, ...W(1572.0, -1436.0), 100, 29],
  [5, ...W(1545.0, -1374.0), 82, 30],
  [4, ...W(1520.0, -1366.0), 76, 31],
  [0, ...W(1502.0, -1356.0), 92, 32],
  [5, ...W(1508.0, -1348.0), 84, 33],
  [4, ...W(1548.0, -1452.0), 86, 34],
  [0, ...W(1564.0, -1462.0), 98, 35],
];

// Stâlpii de beton cu traverse și fire (poziții din 8173, 8178, 8192)
const STALPI = [
  {p: W(1496.5, -1410.5), h: 9.8, ang: 0.15, cutii: false},
  {p: W(1516.0, -1398.5), h: 8.6, ang: 0.2, cutii: true}, // contor electric în fața b[2158]
  {p: W(1485.5, -1415.0), h: 8.8, ang: 0.1, cutii: false},
  {p: W(1492.5, -1369.5), h: 8.6, ang: 0.05, cutii: false},
  {p: W(1526.0, -1439.0), h: 8.8, ang: -0.45, cutii: false},
  {p: W(1562.0, -1447.0), h: 8.8, ang: -0.25, cutii: false},
];

// Desenare acoperiș cu 4 ape sau 2 ape la precizie mare (direct din poligonul de colțuri)
function acoperisCustom(z, det, K, P, yEave, yRidge, ov, roofCol, fasciaCol, gableOpts = null, hex, V3, matL) {
  const cx = P.reduce((s, p) => s + p[0], 0) / P.length;
  const cz = P.reduce((s, p) => s + p[1], 0) / P.length;
  const e0 = [P[1][0] - P[0][0], P[1][1] - P[0][1]];
  const e1 = [P[2][0] - P[1][0], P[2][1] - P[1][1]];
  const l0 = Math.hypot(e0[0], e0[1]);
  const l1 = Math.hypot(e1[0], e1[1]);
  // axa lungă = u, axa scurtă = v
  const longIs0 = l0 >= l1;
  const ux = longIs0 ? e0[0] / l0 : e1[0] / l1;
  const uz = longIs0 ? e0[1] / l0 : e1[1] / l1;
  const vx = -uz, vz = ux;
  const hu = (longIs0 ? l0 : l1) / 2;
  const hv = (longIs0 ? l1 : l0) / 2;

  const pt = (u, v, y) => V3(K.la(cx + u * ux + v * vx, cz + u * uz + v * vz), y);
  const rc = hex(roofCol);
  const fc = hex(fasciaCol);
  const soffit = hex('#d9d2c5');

  const U = hu + ov, V = hv + ov;
  const ridgeHalf = gableOpts ? U : Math.max(0.4, hu - hv * 0.92);
  const slopeDrop = ov * ((yRidge - yEave) / hv);
  const yDrop = yEave - slopeDrop;

  // funcție cu normală orientată în sus
  const triUp = (zz, a, b, c, L, col, ua, ub, uc) => {
    const n = b.clone().sub(a).cross(c.clone().sub(a));
    if (n.y < 0) zz.tri(a, c, b, L, col, ua, uc, ub);
    else zz.tri(a, b, c, L, col, ua, ub, uc);
  };
  const quadUp = (zz, a, b, c, d, L, col) => {
    const n = b.clone().sub(a).cross(d.clone().sub(a));
    if (n.y < 0) zz.quad(a, d, c, b, L, col);
    else zz.quad(a, b, c, d, L, col);
  };
  const quadDown = (zz, a, b, c, d, L, col) => {
    const n = b.clone().sub(a).cross(d.clone().sub(a));
    if (n.y > 0) zz.quad(a, d, c, b, L, col);
    else zz.quad(a, b, c, d, L, col);
  };

  if (gableOpts) {
    // Acoperiș în 2 ape
    const rA = pt(-U, 0, yRidge), rB = pt(U, 0, yRidge);
    const eA0 = pt(-U, -V, yDrop), eB0 = pt(U, -V, yDrop);
    const eA1 = pt(-U, V, yDrop), eB1 = pt(U, V, yDrop);
    quadUp(z, eA0, eB0, rB, rA, matL, rc);
    quadUp(z, eA1, eB1, rB, rA, matL, rc);
    // intrados streașină
    const sA0 = pt(-U, -V, yDrop - 0.08), sB0 = pt(U, -V, yDrop - 0.08);
    const sA1 = pt(-U, V, yDrop - 0.08), sB1 = pt(U, V, yDrop - 0.08);
    quadDown(z, sA0, sB0, pt(U, 0, yRidge - 0.14), pt(-U, 0, yRidge - 0.14), S.VOPSEA, soffit);
    quadDown(z, sA1, sB1, pt(U, 0, yRidge - 0.14), pt(-U, 0, yRidge - 0.14), S.VOPSEA, soffit);
    // pazii groase maro închis
    for (const sgn of [-1, 1]) {
      const p1 = pt(-U, sgn * V, yDrop), p2 = pt(U, sgn * V, yDrop);
      const p3 = pt(U, sgn * V, yDrop - 0.18), p4 = pt(-U, sgn * V, yDrop - 0.18);
      z.quad(p1, p2, p3, p4, S.VOPSEA, fc);
      z.quad(p4, p3, p2, p1, S.VOPSEA, fc);
    }
    for (const uEnd of [-U, U]) {
      const g0 = pt(uEnd, -V, yDrop), g1 = pt(uEnd, 0, yRidge), g2 = pt(uEnd, V, yDrop);
      const h0 = pt(uEnd, -V, yDrop - 0.2), h1 = pt(uEnd, 0, yRidge - 0.2), h2 = pt(uEnd, V, yDrop - 0.2);
      z.quad(g0, g1, h1, h0, S.VOPSEA, fc);
      z.quad(h0, h1, g1, g0, S.VOPSEA, fc);
      z.quad(g1, g2, h2, h1, S.VOPSEA, fc);
      z.quad(h1, h2, g2, g1, S.VOPSEA, fc);
    }
    // coamă tablă
    const angR = Math.atan2(-(rB.z - rA.z), rB.x - rA.x);
    det.cutie((rA.x + rB.x) / 2, yRidge + 0.05, (rA.z + rB.z) / 2, angR, U + 0.04, 0.055, 0.14, S.TABLA, rc.map(v => v * 0.85));

    // timpanele (triunghiurile din capete)
    const wallCol = hex(gableOpts.wallCol || '#e9e7e2');
    for (const uEnd of [-hu, hu]) {
      const t0 = pt(uEnd, -hv, yEave), t1 = pt(uEnd, hv, yEave), t2 = pt(uEnd, 0, yRidge);
      const nOut = [uEnd > 0 ? ux : -ux, uEnd > 0 ? uz : -uz];
      const nTri = t1.clone().sub(t0).cross(t2.clone().sub(t0));
      const dot = nTri.x * nOut[0] + nTri.z * nOut[1];
      if (dot >= 0) z.tri(t0, t1, t2, S.TENCUIALA, wallCol, [0, 0], [hv * 2, 0], [hv, yRidge - yEave]);
      else z.tri(t1, t0, t2, S.TENCUIALA, wallCol, [hv * 2, 0], [0, 0], [hv, yRidge - yEave]);
      // ferestrele de pod (4 ferestre cu ramă maro închis în timpanul de vest!)
      const isWest = (uEnd < 0 ? -ux : ux) < -0.2;
      if (isWest && gableOpts.atticWindows) {
        const winCount = gableOpts.atticWindows;
        const winW = 0.62, winH = 0.88, gap = 0.16;
        const totW = winCount * winW + (winCount - 1) * gap;
        const wy = yEave + 0.82;
        const frameC = hex('#3b2a20');
        const glassC = hex('#1f262e');
        const sillC = hex('#9a968f');
        const dir = uEnd > 0 ? 1 : -1;
        for (let i = 0; i < winCount; i++) {
          const vc = -totW / 2 + winW / 2 + i * (winW + gap);
          const pos = pt(uEnd + dir * 0.04, vc, wy);
          const angW = Math.atan2(-(uz * 0 + vz), ux * 0 + vx); // perpendicular pe axa u
          // ramă exterioară
          det.cutie(pos.x, pos.y, pos.z, angW, winW / 2 + 0.05, winH / 2 + 0.05, 0.04, S.VOPSEA, frameC);
          // geam întunecat
          const gp = pt(uEnd + dir * 0.065, vc, wy);
          det.cutie(gp.x, gp.y, gp.z, angW, winW / 2 - 0.04, winH / 2 - 0.04, 0.025, S.VOPSEA, glassC);
          // cercevea verticală
          const mp = pt(uEnd + dir * 0.08, vc, wy);
          det.cutie(mp.x, mp.y, mp.z, angW, 0.022, winH / 2 - 0.02, 0.02, S.VOPSEA, frameC);
          // glaf mic
          const sp = pt(uEnd + dir * 0.08, vc, wy - winH / 2 - 0.055);
          det.cutie(sp.x, sp.y, sp.z, angW, winW / 2 + 0.08, 0.035, 0.08, S.BETON, sillC);
        }
      }
    }
  } else {
    // Acoperiș în 4 ape
    const rA = pt(-ridgeHalf, 0, yRidge), rB = pt(ridgeHalf, 0, yRidge);
    const e00 = pt(-U, -V, yDrop), e10 = pt(U, -V, yDrop);
    const e11 = pt(U, V, yDrop), e01 = pt(-U, V, yDrop);
    quadUp(z, e00, e10, rB, rA, matL, rc);
    quadUp(z, e11, e01, rA, rB, matL, rc);
    triUp(z, e01, e00, rA, matL, rc, [0, 0], [V * 2, 0], [V, Math.hypot(U - ridgeHalf, yRidge - yEave)]);
    triUp(z, e10, e11, rB, matL, rc, [0, 0], [V * 2, 0], [V, Math.hypot(U - ridgeHalf, yRidge - yEave)]);
    // intrados streașină
    const s00 = pt(-U, -V, yDrop - 0.1), s10 = pt(U, -V, yDrop - 0.1);
    const s11 = pt(U, V, yDrop - 0.1), s01 = pt(-U, V, yDrop - 0.1);
    quadDown(z, s00, s10, pt(ridgeHalf, 0, yRidge - 0.15), pt(-ridgeHalf, 0, yRidge - 0.15), S.VOPSEA, soffit);
    quadDown(z, s11, s01, pt(-ridgeHalf, 0, yRidge - 0.15), pt(ridgeHalf, 0, yRidge - 0.15), S.VOPSEA, soffit);
    // pazie + jgheab perimetral
    const eaves = [e00, e10, e11, e01];
    const eavesB = [s00, s10, s11, s01];
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      z.quad(eavesB[i], eavesB[j], eaves[j], eaves[i], S.VOPSEA, fc);
      z.quad(eaves[i], eaves[j], eavesB[j], eavesB[i], S.VOPSEA, fc);
    }
    // coamă
    const angR = Math.atan2(-(rB.z - rA.z), rB.x - rA.x);
    det.cutie((rA.x + rB.x) / 2, yRidge + 0.05, (rA.z + rB.z) / 2, angR, ridgeHalf + 0.06, 0.06, 0.15, S.TABLA, rc.map(v => v * 0.8));
  }
  return {cx, cz, ux, uz, vx, vz, hu, hv};
}

// Clădire cu soclu beton + ferestre albe detaliate + ușă + streașină
function zidCase(z, det, K, P, hPlinth, hWall, wallCol, plinthCol, hex, V3, latura, winSpec = {}) {
  const n = P.length;
  const wc = hex(wallCol);
  const pc = hex(plinthCol);
  const frameC = hex('#f2efe8');
  const glassC = hex('#242f38');
  const sillC = hex('#b8b2a6');
  const doorC = hex('#5c3824');

  for (let i = 0; i < n; i++) {
    const A = K.la(...P[i]), B = K.la(...P[(i + 1) % n]);
    const L = latura(A, B);
    // soclu beton
    L.cut(z, L.w / 2, hPlinth / 2, 0.04, L.w / 2 + 0.04, hPlinth / 2, 0.06, S.BETON, pc);
    // perete tencuit
    z.perete(A[0], A[1], B[0], B[1], hPlinth, hWall, S.TENCUIALA, wc);
    // mici brâie sub streașină
    L.cut(det, L.w / 2, hWall - 0.08, 0.04, L.w / 2 + 0.03, 0.06, 0.05, S.TENCUIALA, wc.map(v => v * 0.94));

    const wins = winSpec[i] || [];
    for (const spec of wins) {
      const [u, ww, hh, yMid, kind] = spec;
      if (kind === 'u') {
        L.cut(det, u, yMid, 0.03, ww / 2 + 0.06, hh / 2 + 0.04, 0.04, S.VOPSEA, frameC);
        L.cut(det, u, yMid, 0.05, ww / 2, hh / 2, 0.03, S.VOPSEA, doorC);
        L.cut(det, u + ww * 0.34, yMid - 0.08, 0.085, 0.025, 0.09, 0.02, S.VOPSEA, hex('#c4c7c9'));
      } else {
        // ancadrament fin
        L.cut(det, u, yMid, 0.025, ww / 2 + 0.09, hh / 2 + 0.09, 0.035, S.TENCUIALA, frameC);
        // toc
        L.cut(det, u, yMid, 0.055, ww / 2, hh / 2, 0.03, S.VOPSEA, frameC);
        // geam
        L.cut(det, u, yMid, 0.075, ww / 2 - 0.05, hh / 2 - 0.05, 0.02, S.VOPSEA, glassC);
        // cruce geam
        L.cut(det, u, yMid, 0.088, 0.025, hh / 2 - 0.04, 0.015, S.VOPSEA, frameC);
        if (hh > 1.0) L.cut(det, u, yMid + 0.14, 0.088, ww / 2 - 0.04, 0.022, 0.015, S.VOPSEA, frameC);
        // glaf
        L.cut(det, u, yMid - hh / 2 - 0.07, 0.09, ww / 2 + 0.12, 0.04, 0.09, S.BETON, sillC);
      }
    }
  }
}

export const pitestiCasa = [{
  id: 'pitesti_casa',
  o: O,
  az: 90,
  inloc: [2166, 2165, 2158, 2157, 2159, 2160, 2164, 2163],
  goleste: [
    pts([
      [1475.5, -1474.0],
      [1626.0, -1474.0],
      [1626.0, -1342.0],
      [1480.0, -1342.0],
      [1475.5, -1374.0],
      [1473.0, -1409.5],
      [1472.0, -1440.0],
    ]),
  ],
  sol: [
    // Ogorul arat maroniu la nord de drumul lateral (fără a atinge e[215])
    {m: 'pamant', c: '#7a6650', h: 0.03, p: pts([
      [1472.5, -1474.0],
      [1625.0, -1474.0],
      [1625.0, -1452.0],
      [1586.0, -1449.0],
      [1533.0, -1441.5],
      [1489.0, -1412.5],
      [1475.5, -1411.5],
      [1473.2, -1440.0],
    ])},
    // Acostament larg de iarbă uscată între e[215] și gardul proprietății
    {m: 'iarba', c: '#898657', h: 0.028, p: pts([
      [1473.0, -1407.0],
      [1491.5, -1411.5],
      [1485.0, -1401.5],
      [1488.8, -1377.5],
      [1490.0, -1370.0],
      [1492.4, -1356.0],
      [1494.6, -1343.0],
      [1480.2, -1343.0],
      [1476.5, -1374.0],
    ])},
    // Drumul lateral asfaltat vechi spre est (peste podețul de la z=-1409.5)
    {m: 'asfalt_vechi', c: '#7c7872', h: 0.055, p: pts([
      [1473.0, -1406.5],
      [1475.0, -1411.8],
      [1491.5, -1415.0],
      [1533.0, -1441.2],
      [1586.0, -1450.2],
      [1618.0, -1455.5],
      [1618.0, -1451.2],
      [1586.0, -1446.0],
      [1535.0, -1437.2],
      [1493.5, -1411.0],
    ])},
    // Aleea/platforma largă de beton peste șanț la poarta roșie (8179_east.jpg)
    {m: 'beton', c: '#b8b2a4', h: 0.065, p: pts([
      [1476.8, -1378.2],
      [1477.8, -1369.5],
      [1490.2, -1370.2],
      [1489.0, -1377.8],
    ])},
    // Alee interioară cu pietriș din poarta roșie spre curte / b[2166] / b[2158]
    {m: 'pietris', c: '#9e9586', h: 0.045, p: pts([
      [1489.5, -1370.8],
      [1488.8, -1376.5],
      [1521.0, -1385.5],
      [1529.0, -1404.0],
      [1537.0, -1408.0],
      [1540.0, -1403.0],
      [1532.0, -1397.0],
      [1525.0, -1380.0],
    ])},
    // Trotuar betonat în jurul casei b[2166]
    {m: 'beton', c: '#b0aa9c', h: 0.05, p: pts([
      [1529.8, -1428.8],
      [1518.6, -1420.6],
      [1526.8, -1408.6],
      [1539.2, -1417.0],
    ])},
  ],
  cladiri: [],
  // garduri cu t:'fara' pentru coliziuni; geometria ultra-detaliată e în anume()
  garduri: [
    {p: GARD_NORD, t: 'fara'},
    {p: GARD_PLASA, t: 'fara'},
    {p: POARTA_ROSIE, t: 'fara'},
    {p: GARD_ZID, t: 'fara'},
    {p: GARD_IND, t: 'fara'},
  ],
  pomi: POMI,
  obiecte: [
    // Mașină parcată în curte, în fața anexei/garajului
    ['logan', ...W(1523.5, -1388.5), 18, 1, 0, '#9fa4a8'],
    // Bancă de lemn lângă veranda casei b[2166]
    ['banca', ...W(1524.2, -1413.2), 36, 1, 0],
    // Tufe/flori în curte și lângă gard
    ['tufis', ...W(1523.8, -1410.8), 0, 0.85, 0],
    ['tufis_alb', ...W(1526.8, -1409.5), 20, 0.75, 0],
    ['tufis', ...W(1491.5, -1366.5), 0, 0.7, 0],
    ['tufis', ...W(1522.0, -1423.8), 10, 0.9, 0],
    ['tufis_alb', ...W(1536.0, -1415.0), 40, 0.8, 0],
    ['tufis', ...W(1541.5, -1392.0), 0, 0.85, 0],
    ['tufis_alb', ...W(1544.0, -1389.0), 30, 0.75, 0],
  ],
  fire: [
    // Fire electrice între stâlpi cu burtă realistă
    [[STALPI[2].p[0], STALPI[2].p[1], 8.2], [STALPI[0].p[0], STALPI[0].p[1], 9.1], 0.45],
    [[STALPI[2].p[0], STALPI[2].p[1], 7.7], [STALPI[0].p[0], STALPI[0].p[1], 8.5], 0.48],
    [[STALPI[0].p[0], STALPI[0].p[1], 9.1], [STALPI[1].p[0], STALPI[1].p[1], 8.0], 0.55],
    [[STALPI[0].p[0], STALPI[0].p[1], 8.5], [STALPI[1].p[0], STALPI[1].p[1], 7.5], 0.58],
    [[STALPI[1].p[0], STALPI[1].p[1], 8.0], [STALPI[3].p[0], STALPI[3].p[1], 8.0], 0.65],
    [[STALPI[1].p[0], STALPI[1].p[1], 7.5], [STALPI[3].p[0], STALPI[3].p[1], 7.5], 0.68],
    [[STALPI[0].p[0], STALPI[0].p[1], 9.1], [STALPI[4].p[0], STALPI[4].p[1], 8.2], 0.7],
    [[STALPI[4].p[0], STALPI[4].p[1], 8.2], [STALPI[5].p[0], STALPI[5].p[1], 8.2], 0.65],
  ],

  anume({z, det, K, S, hex, latura, V3}) {
    const V = S.VOPSEA;
    const cut = (zz, s, d, y, u, hx, hy, hz, L_, C) => {
      const [x, q] = K.la(s, d);
      zz.cutie(x, y, q, u, hx, hy, hz, L_, C, {jos: 1});
    };
    const ang = (a, b) => {
      const A = K.la(...a), B = K.la(...b);
      return Math.atan2(-(B[1] - A[1]), B[0] - A[0]);
    };

    // =========================================================================
    // 1. CASA PRINCIPALĂ VIP: b[2166] + aripa b[2165] (8178_house_tight.jpg)
    // =========================================================================
    zidCase(z, det, K, B2166, 0.45, 3.4, '#e6e0d2', '#9b978e', hex, V3, latura, {
      0: [[3.2, 1.15, 1.25, 2.05], [6.8, 1.15, 1.25, 2.05], [9.6, 1.15, 1.25, 2.05]], // NV
      1: [[3.0, 1.15, 1.25, 2.05], [6.2, 1.0, 2.15, 1.52, 'u'], [9.2, 1.15, 1.25, 2.05]], // SV spre curte
      2: [[3.5, 1.15, 1.25, 2.05], [8.2, 1.15, 1.25, 2.05]], // SE
      3: [[4.5, 1.15, 1.25, 2.05]], // NE (parțial acoperită de b[2165])
    });
    const rMain = acoperisCustom(z, det, K, B2166, 3.4, 5.95, 0.58, '#9c563a', '#4a2e22', null, hex, V3, S.TABLA);
    // Coș de fum zidit/tencuit pe versantul de NV (clar vizibil în 8178_house_tight.jpg)
    {
      const ch = [rMain.cx - rMain.ux * 1.4 - rMain.vx * 2.2, rMain.cz - rMain.uz * 1.4 - rMain.vz * 2.2];
      cut(z, ch[0], ch[1], 5.65, 0.6, 0.34, 0.95, 0.28, S.CARAMIDA, hex('#965c48'));
      cut(det, ch[0], ch[1], 6.62, 0.6, 0.42, 0.06, 0.36, S.BETON, hex('#7a756c'));
    }
    // Verandă/prispă simplă și boltă de viță de vie pe latura SV spre curte
    {
      const A = K.la(...B2166[1]), B = K.la(...B2166[2]);
      const L = latura(A, B);
      // trepte intrare
      L.cut(z, 6.2, 0.12, 0.62, 1.25, 0.12, 0.62, S.BETON, hex('#b5afa2'));
      L.cut(z, 6.2, 0.28, 0.36, 1.15, 0.12, 0.36, S.BETON, hex('#bcb6a9'));
      // stâlpi pergolă lemn
      for (const u of [4.2, 8.2]) {
        L.cut(z, u, 1.42, 1.65, 0.06, 1.42, 0.06, V, hex('#5a3b26'));
      }
      L.cut(z, 6.2, 2.86, 1.65, 2.15, 0.06, 0.06, V, hex('#5a3b26'));
      for (let u = 4.4; u <= 8.0; u += 0.6) {
        L.cut(det, u, 2.9, 0.9, 0.035, 0.035, 0.9, V, hex('#65422c'));
      }
      L.cut(det, 6.2, 2.96, 1.05, 1.9, 0.1, 0.75, S.FRUNZE, hex('#4e6e36'));
    }

    // Aripa atașată b[2165]
    zidCase(z, det, K, B2165, 0.45, 3.25, '#e2dcd0', '#969288', hex, V3, latura, {
      0: [[2.5, 1.0, 1.15, 1.95]],
      2: [[2.6, 1.0, 1.15, 1.95]],
      3: [[2.5, 0.95, 2.05, 1.48, 'u']],
    });
    acoperisCustom(z, det, K, B2165, 3.25, 5.1, 0.45, '#965238', '#4a2e22', null, hex, V3, S.TABLA);

    // =========================================================================
    // 2. CASA ROȘIE CU 4 FERESTRE DE POD: b[2158] (8173_house_tight.jpg)
    // =========================================================================
    zidCase(z, det, K, B2158, 0.42, 3.25, '#e9e7e2', '#99958e', hex, V3, latura, {
      0: [[3.5, 1.2, 1.2, 1.95], [8.5, 1.2, 1.2, 1.95], [14.0, 1.2, 1.2, 1.95]],
      1: [[3.2, 1.1, 1.2, 1.95], [6.2, 1.0, 2.1, 1.48, 'u'], [9.2, 1.1, 1.2, 1.95]], // timpan vest jos
      2: [[4.5, 1.2, 1.2, 1.95], [11.0, 1.2, 1.2, 1.95], [15.5, 1.2, 1.2, 1.95]],
    });
    acoperisCustom(
      z, det, K, B2158, 3.25, 6.45, 0.55, '#a82c2c', '#3b2a20',
      {wallCol: '#e9e7e2', atticWindows: 4},
      hex, V3, S.TABLA
    );

    // =========================================================================
    // 3. ANEXA/GARAJUL b[2157], SOLARUL b[2159], ANEXELE SPATE b[2160,2164,2163]
    // =========================================================================
    zidCase(z, det, K, B2157, 0.25, 2.55, '#dad4c8', '#8f8b84', hex, V3, latura, {
      1: [[3.1, 2.4, 2.0, 1.25, 'u']],
    });
    acoperisCustom(z, det, K, B2157, 2.55, 3.45, 0.3, '#88513c', '#452c22', null, hex, V3, S.TABLA);

    // Solarul alb arcuit b[2159] (vizibil în dreapta spate în 8173_house_tight.jpg și 8192_east.jpg)
    {
      const cx = B2159.reduce((s, p) => s + p[0], 0) / 4;
      const cz = B2159.reduce((s, p) => s + p[1], 0) / 4;
      const e0 = [B2159[1][0] - B2159[0][0], B2159[1][1] - B2159[0][1]];
      const e1 = [B2159[2][0] - B2159[1][0], B2159[2][1] - B2159[1][1]];
      const len = Math.hypot(e0[0], e0[1]), wid = Math.hypot(e1[0], e1[1]);
      const ux = e0[0] / len, uz = e0[1] / len, vx = e1[0] / wid, vz = e1[1] / wid;
      const hSol = 3.2, Nseg = 8;
      const filmC = hex('#eaede9'), ribC = hex('#c4c9c3');
      const ptS = (u, v, y) => V3(K.la(cx + u * ux + v * vx, cz + u * uz + v * vz), y);
      for (let i = 0; i < Nseg; i++) {
        const a0 = Math.PI * i / Nseg, a1 = Math.PI * (i + 1) / Nseg;
        const v0 = Math.cos(a0) * wid / 2, y0 = Math.sin(a0) * hSol;
        const v1 = Math.cos(a1) * wid / 2, y1 = Math.sin(a1) * hSol;
        z.quad(ptS(-len / 2, v0, y0), ptS(len / 2, v0, y0), ptS(len / 2, v1, y1), ptS(-len / 2, v1, y1), V, filmC);
      }
      // arce vizibile de rigidizare
      for (let u = -len / 2; u <= len / 2 + 0.1; u += 4.5) {
        const angV = Math.atan2(-vz, vx);
        cut(det, cx + u * ux, cz + u * uz, hSol * 0.45, angV, wid / 2 + 0.04, 0.05, 0.05, V, ribC);
      }
      // capete solar
      for (const uEnd of [-len / 2, len / 2]) {
        const center = ptS(uEnd, 0, 0);
        for (let i = 0; i < Nseg; i++) {
          const a0 = Math.PI * i / Nseg, a1 = Math.PI * (i + 1) / Nseg;
          const p0 = ptS(uEnd, Math.cos(a0) * wid / 2, Math.sin(a0) * hSol);
          const p1 = ptS(uEnd, Math.cos(a1) * wid / 2, Math.sin(a1) * hSol);
          z.tri(center, p0, p1, V, filmC, [0.5, 0], [i / Nseg, 1], [(i + 1) / Nseg, 1]);
          z.tri(center, p1, p0, V, filmC, [0.5, 0], [(i + 1) / Nseg, 1], [i / Nseg, 1]);
        }
      }
    }

    // Anexe spate b[2160], b[2164], b[2163]
    for (const poly of [B2160, B2164, B2163]) {
      zidCase(z, det, K, poly, 0.25, 2.75, '#cfc8bb', '#8c8880', hex, V3, latura, {});
      if (poly.length === 4) {
        acoperisCustom(z, det, K, poly, 2.75, 3.85, 0.25, '#8a5d47', '#4b362a', null, hex, V3, S.TABLA);
      } else {
        const q = poly.map(p => V3(K.la(...p), 2.8));
        z.plan([poly.map(p => K.la(...p))], 2.82, S.TABLA, hex('#7d5643'));
        void q;
      }
    }

    // =========================================================================
    // 4. TURNUL/BAZINUL DE APĂ METALIC RUGINIT (8178_house_tight.jpg)
    // =========================================================================
    {
      const [ts, td] = W(1558.0, -1438.0);
      const rustC = hex('#6e3a28');
      const rustDark = hex('#4e2a1e');
      // 4 picioare de oțel
      for (const [os, od] of [[-0.95, -0.95], [0.95, -0.95], [0.95, 0.95], [-0.95, 0.95]]) {
        cut(z, ts + os, td + od, 2.75, 0, 0.08, 2.75, 0.08, V, rustDark);
      }
      // contravântuiri orizontale
      for (const yh of [1.6, 3.2, 4.8]) {
        cut(det, ts, td - 0.95, yh, 0, 0.95, 0.05, 0.05, V, rustDark);
        cut(det, ts, td + 0.95, yh, 0, 0.95, 0.05, 0.05, V, rustDark);
        cut(det, ts - 0.95, td, yh, Math.PI / 2, 0.95, 0.05, 0.05, V, rustDark);
        cut(det, ts + 0.95, td, yh, Math.PI / 2, 0.95, 0.05, 0.05, V, rustDark);
      }
      // țeavă centrală alimentare
      cut(det, ts, td, 2.75, 0, 0.07, 2.75, 0.07, V, rustDark);
      // platformă sus
      cut(z, ts, td, 5.45, 0, 1.35, 0.08, 1.35, V, rustDark);
      // rezervor cilindric (aprox. octogonal cu fațete curate)
      const rad = 1.25, yBot = 5.5, yTop = 6.9, N = 10;
      for (let i = 0; i < N; i++) {
        const a0 = i * 2 * Math.PI / N, a1 = (i + 1) * 2 * Math.PI / N;
        const p0 = K.la(ts + Math.cos(a0) * rad, td + Math.sin(a0) * rad);
        const p1 = K.la(ts + Math.cos(a1) * rad, td + Math.sin(a1) * rad);
        z.perete(p0[0], p0[1], p1[0], p1[1], yBot, yTop, S.TABLA, i % 2 ? rustC : rustDark);
        z.tri(V3(p0, yTop), V3(p1, yTop), V3(K.la(ts, td), yTop + 0.55), S.TABLA, rustC, [0, 0], [1, 0], [0.5, 1]);
      }
    }

    // =========================================================================
    // 5. CELE 4 SEGMENTE DE GARD (EXACT CA ÎN FOTOGRAFII)
    // =========================================================================

    // (a) Gardul din panouri orizontale de beton de pe drumul lateral + poartă metalică ruginită
    const concCol = hex('#9c968b');
    const concDark = hex('#7d786f');
    const rustGate = hex('#6e3222');
    const nordSegs = segs(GARD_NORD, 2.5);
    nordSegs.forEach(([a, b], idx) => {
      const mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      const l = lung(a, b), u = ang(a, b);
      // Stâlp beton
      cut(z, a[0], a[1], 1.05, u, 0.085, 1.05, 0.095, S.BETON, concDark);
      // Poartă dublă ruginită spre est (8178_house_tight.jpg)
      const worldMidX = mid[0] + O[0];
      if (worldMidX > 1545.5 && worldMidX < 1550.5) {
        cut(z, mid[0], mid[1], 0.96, u, l / 2 - 0.05, 0.88, 0.03, V, rustGate);
        for (const yh of [0.35, 1.0, 1.65]) cut(det, mid[0], mid[1], yh, u, l / 2 - 0.04, 0.035, 0.045, V, hex('#522419'));
        return;
      }
      // 4 plăci orizontale de beton suprapuse
      for (let s = 0; s < 4; s++) {
        const yS = 0.25 + s * 0.49;
        const cS = s % 2 ? concCol : hex('#938e83');
        cut(z, mid[0], mid[1], yS, u, l / 2 - 0.04, 0.225, 0.042 + (s % 2) * 0.008, S.BETON, cS);
      }
      void idx;
    });
    {
      const last = GARD_NORD[GARD_NORD.length - 1];
      cut(z, last[0], last[1], 1.05, 0, 0.085, 1.05, 0.095, S.BETON, concDark);
    }

    // (b) Colț teșit NV + gard frontal din plasă sudată cu ramă cornier ruginit + plăcuță H (8182, 8180)
    const ironRust = hex('#6e3322');
    const plinthC = hex('#9a9380');
    const meshC = hex('#4f3326');
    for (const [a, b] of segs(GARD_PLASA, 2.6)) {
      const mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      const l = lung(a, b), u = ang(a, b);
      // soclu beton
      cut(z, mid[0], mid[1], 0.23, u, l / 2, 0.23, 0.11, S.BETON, plinthC);
      // stâlp cornier ruginit
      cut(z, a[0], a[1], 1.05, u, 0.038, 1.05, 0.038, V, ironRust);
      // rame orizontale sus/jos
      cut(det, mid[0], mid[1], 0.52, u, l / 2, 0.025, 0.025, V, ironRust);
      cut(det, mid[0], mid[1], 1.98, u, l / 2, 0.028, 0.028, V, ironRust);
      // plasă verticală și orizontală fină
      const nv = Math.max(3, Math.round(l / 0.26));
      for (let i = 1; i < nv; i++) {
        const px = a[0] + (b[0] - a[0]) * i / nv;
        const pz = a[1] + (b[1] - a[1]) * i / nv;
        cut(det, px, pz, 1.25, u, 0.008, 0.72, 0.008, V, meshC);
      }
      for (let y = 0.78; y < 1.9; y += 0.28) {
        cut(det, mid[0], mid[1], y, u, l / 2, 0.007, 0.007, V, meshC);
      }
    }
    // Plăcuța roșu-alb "H" de hidrant de pe soclul colțului teșit (8182_east.jpg)
    {
      const [hs, hd] = W(1485.3, -1401.6);
      cut(det, hs - 0.12, hd, 0.26, 0.15, 0.02, 0.11, 0.09, V, hex('#f0eee9'));
      cut(det, hs - 0.135, hd - 0.04, 0.26, 0.15, 0.01, 0.075, 0.015, V, hex('#c22727'));
      cut(det, hs - 0.135, hd + 0.04, 0.26, 0.15, 0.01, 0.075, 0.015, V, hex('#c22727'));
      cut(det, hs - 0.135, hd, 0.26, 0.15, 0.01, 0.016, 0.04, V, hex('#c22727'));
    }

    // (c) Poarta mare din tablă cutată cărămizie + portița pietonală din dreapta cu mâner argintiu (8179_east.jpg)
    {
      const [a, b] = POARTA_ROSIE;
      const L = latura(K.la(...a), K.la(...b));
      const redC = hex('#9c3525');
      const redDark = hex('#75261a');
      // stâlpi laterali și montant între poarta auto și portița pietonală
      for (const u of [0, 5.75, L.w]) {
        L.cut(z, u, 1.12, 0, 0.055, 1.12, 0.055, V, redDark);
      }
      // foaie plină de bază (tablă cutată)
      L.cut(z, L.w / 2, 1.08, 0, L.w / 2 - 0.04, 1.03, 0.032, S.TABLA, redC);
      // cute verticale fine
      for (let u = 0.2; u < L.w - 0.15; u += 0.22) {
        L.cut(det, u, 1.08, -0.036, 0.04, 1.02, 0.012, V, redDark);
        L.cut(det, u, 1.08, 0.036, 0.04, 1.02, 0.012, V, redDark);
      }
      // traverse orizontale și despărțitorul central dintre porțile auto
      for (const yh of [0.14, 1.12, 2.04]) {
        L.cut(det, L.w / 2, yh, -0.045, L.w / 2 - 0.03, 0.04, 0.025, V, redDark);
        L.cut(det, L.w / 2, yh, 0.045, L.w / 2 - 0.03, 0.04, 0.025, V, redDark);
      }
      L.cut(det, 2.88, 1.08, -0.048, 0.035, 1.04, 0.025, V, redDark);
      // mâner argintiu pe portița pietonală din dreapta (u ≈ 6.02)
      L.cut(det, 6.02, 1.02, -0.068, 0.028, 0.11, 0.025, V, hex('#d4d8dc'));
    }

    // (d) Zidul tencuit în 3 travee cu pilastri/plintă/coamă cărămizie + capac țiglă (8187_east.jpg)
    {
      const [a, b] = GARD_ZID;
      const L = latura(K.la(...a), K.la(...b));
      const creamC = hex('#d8d0be');
      const trimC = hex('#8f3b2e');
      const tileC = hex('#a2412c');
      // corp principal crem
      L.cut(z, L.w / 2, 1.06, 0, L.w / 2, 1.06, 0.11, S.TENCUIALA, creamC);
      // plintă și cornișă roșu-cărămiziu
      L.cut(z, L.w / 2, 0.14, 0, L.w / 2 + 0.02, 0.14, 0.135, S.TENCUIALA, trimC);
      L.cut(z, L.w / 2, 2.04, 0, L.w / 2 + 0.02, 0.08, 0.14, S.TENCUIALA, trimC);
      // 4 pilastri (3 travee egale)
      const nBays = 3;
      for (let i = 0; i <= nBays; i++) {
        L.cut(z, (L.w * i) / nBays, 1.06, 0, 0.16, 1.06, 0.145, S.TENCUIALA, trimC);
      }
      // capac din țiglă roșie
      L.cut(det, L.w / 2, 2.16, 0, L.w / 2 + 0.05, 0.045, 0.18, S.TIGLA2, tileC);
    }

    // (e) Plăcile verticale industriale de beton cu găuri de ridicare și cleme metalice (8187_east.jpg)
    {
      const [a, b] = GARD_IND;
      const L = latura(K.la(...a), K.la(...b));
      const nPanels = 5;
      const step = L.w / nPanels;
      const slabC = hex('#a6a197');
      const slabDark = hex('#847f75');
      const clampC = hex('#3d322b');
      for (let i = 0; i < nPanels; i++) {
        const u = (i + 0.5) * step;
        // panou înalt brut de beton cu spațiu îngust între ele
        L.cut(z, u, 1.42, 0, step / 2 - 0.08, 1.42, 0.095, S.BETON, i % 2 ? slabC : slabDark);
        // două găuri rotunde (aprox. pătrățele închise) de ridicare sus
        for (const du of [-0.55, 0.55]) {
          L.cut(det, u + du, 2.48, -0.098, 0.07, 0.07, 0.015, V, hex('#2e2b27'));
        }
        // cleme/profile metalice de prindere pe rost
        if (i < nPanels - 1) {
          const uj = (i + 1) * step;
          L.cut(det, uj, 1.42, -0.1, 0.045, 1.38, 0.035, V, clampC);
          for (const yh of [0.7, 1.45, 2.2]) {
            L.cut(det, uj, yh, -0.125, 0.24, 0.03, 0.025, V, clampC);
          }
        }
      }
    }

    // =========================================================================
    // 6. PODEȚE, PARAPETE, INDICATOR STOP, STÂLPI ELECTRICI
    // =========================================================================

    // Cele 2 parapete lungi de beton la intrarea spre poarta roșie (8179_east.jpg)
    for (const [x0, z0, x1, z1] of [
      [1476.8, -1378.2, 1480.8, -1378.0],
      [1477.8, -1369.5, 1481.8, -1369.3],
    ]) {
      const a = W(x0, z0), b = W(x1, z1);
      cut(z, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0.28, ang(a, b), lung(a, b) / 2, 0.28, 0.22, S.BETON, hex('#aaa496'));
    }

    // Aripile de beton ale podețului drumului lateral (8192_east.jpg, 8173_east.jpg)
    for (const [x0, z0, x1, z1] of [
      [1474.6, -1405.8, 1477.8, -1406.5],
      [1475.5, -1412.2, 1478.6, -1412.9],
    ]) {
      const a = W(x0, z0), b = W(x1, z1);
      cut(z, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0.26, ang(a, b), lung(a, b) / 2, 0.26, 0.2, S.BETON, hex('#a59f92'));
    }

    // Indicator STOP octogonal pe latura de nord a drumului lateral (8192_east.jpg: spate octogonal gri închis spre DN/vest)
    {
      const [ss, sd] = W(1476.8, -1404.5);
      cut(z, ss, sd, 1.15, 0, 0.032, 1.15, 0.032, V, hex('#8d9296'));
      // Spate gri închis spre DN (vest, -s) și față roșie spre drumul lateral (est, +s)
      cut(det, ss - 0.015, sd, 2.38, 0, 0.012, 0.34, 0.34, V, hex('#2a2e30'));
      cut(det, ss + 0.016, sd, 2.38, 0, 0.012, 0.33, 0.33, V, hex('#c42424'));
      // Chenar alb subtire pe fata rosie (nu depaseste conturul semnului)
      cut(det, ss + 0.030, sd, 2.38 + 0.25, 0, 0.005, 0.25, 0.02, V, hex('#f2f2f0'));
      cut(det, ss + 0.030, sd, 2.38 - 0.25, 0, 0.005, 0.25, 0.02, V, hex('#f2f2f0'));
      cut(det, ss + 0.030, sd - 0.25, 2.38, 0, 0.005, 0.02, 0.25, V, hex('#f2f2f0'));
      cut(det, ss + 0.030, sd + 0.25, 2.38, 0, 0.005, 0.02, 0.25, V, hex('#f2f2f0'));
    }

    // Stâlpii de beton cu traverse și contor electric (8173_house_tight.jpg, 8178, 8192)
    for (const st of STALPI) {
      cut(z, st.p[0], st.p[1], st.h / 2, st.ang, 0.14, st.h / 2, 0.14, S.BETON, hex('#969188'));
      for (const yh of [st.h - 0.65, st.h - 1.25]) {
        cut(det, st.p[0], st.p[1], yh, st.ang, 0.85, 0.045, 0.045, V, hex('#3a3836'));
        for (const dx of [-0.72, 0, 0.72]) {
          const sx = st.p[0] + dx * Math.cos(st.ang);
          const sz = st.p[1] - dx * Math.sin(st.ang);
          cut(det, sx, sz, yh + 0.12, st.ang, 0.04, 0.09, 0.04, V, hex('#d0d2d4'));
        }
      }
      if (st.cutii) {
        // cutie contor electric pe stâlpul din fața casei b[2158]
        cut(det, st.p[0] - 0.22, st.p[1], 3.85, st.ang, 0.18, 0.32, 0.22, V, hex('#b6b9bb'));
      }
    }
  },
}];
