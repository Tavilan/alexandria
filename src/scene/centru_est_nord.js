// Centru Est-Nord (x = 240..436, z = -220..220): 5 scene refacute dupa fotografii reale.
//   1. cen_colt_rosu         (poza_0832.jpg) — casa crem cu acoperis rosu in doua ape si gard arcuit
//   2. cen_intersectie_zebre (poza_0842.jpg) — intersectie cu treceri de pietoni, stalpisori si fire
//   3. cen_parcare_p         (poza_0845.jpg) — intersectie cu semne P, salon roz si casa alba cu tuia
//   4. cen_salcie            (poza_0891.jpg) — colt cu salcie pletoasa, zid crem si gard plasa verde
//   5. cen_colt_terasa       (poza_4183.jpg) — colt umbrit cu terasa cafenea, case joase si masini parcate
import {DESENE, txt} from '../desene.js';

const rect = (x, a, b, w, h, c) => { x.fillStyle = c; x.fillRect(a, b, w, h); };

// Desene proprii pentru firme, indicatoare rutiere si panouri de gard
Object.assign(DESENE, {
  cen_parcare_p(x, w, h) {
    rect(x, 0, 0, w, h, '#e8ca24');
    x.strokeStyle = '#1e1f22'; x.lineWidth = Math.min(w, h) * .06;
    x.strokeRect(x.lineWidth / 2, x.lineWidth / 2, w - x.lineWidth, h - x.lineWidth);
    txt(x, 'P', w * .5, h * .34, h * .48, '#1a1b1e');
    rect(x, w * .08, h * .64, w * .84, h * .28, '#f4f3ee');
    x.strokeStyle = '#c42b23'; x.lineWidth = h * .025;
    x.strokeRect(w * .08, h * .64, w * .84, h * .28);
    txt(x, 'CU PLATA', w * .5, h * .78, h * .14, '#1e1f22', {lat: w * .76});
  },
  cen_trecere(x, w, h) {
    rect(x, 0, 0, w, h, '#1b5eb8');
    x.strokeStyle = '#f4f6f8'; x.lineWidth = w * .05;
    x.strokeRect(w * .04, h * .04, w * .92, h * .92);
    x.fillStyle = '#f4f6f8';
    x.beginPath(); x.moveTo(w * .5, h * .16); x.lineTo(w * .14, h * .82); x.lineTo(w * .86, h * .82); x.closePath(); x.fill();
    x.fillStyle = '#1a1c20';
    x.beginPath(); x.arc(w * .5, h * .36, w * .065, 0, 7); x.fill();
    rect(x, w * .45, h * .44, w * .10, h * .18, '#1a1c20');
    for (let i = 0; i < 4; i++) rect(x, w * (.24 + i * .14), h * .70, w * .09, h * .07, '#1a1c20');
  },
  cen_interzis(x, w, h) {
    const r = Math.min(w, h) * .46, cx = w / 2, cy = h / 2;
    x.clearRect(0, 0, w, h);
    x.fillStyle = '#d42e28';
    x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill();
    x.fillStyle = '#f6f5f2';
    x.beginPath(); x.arc(cx, cy, r * .74, 0, 7); x.fill();
    rect(x, cx - r * .55, cy - r * .16, r * 1.1, r * .32, '#d42e28');
  },
  cen_salon(x, w, h) {
    const g = x.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#a64d68'); g.addColorStop(1, '#c86f87');
    x.fillStyle = g; x.fillRect(0, 0, w, h);
    x.strokeStyle = '#f5e2c4'; x.lineWidth = h * .06;
    x.strokeRect(h * .05, h * .05, w - h * .1, h - h * .1);
    txt(x, 'Salon de Frumusete', w * .5, h * .52, h * .42, '#fff5eb', {it: 1, lat: w * .86});
  },
  cen_cafea(x, w, h) {
    rect(x, 0, 0, w, h, '#8e2426');
    x.strokeStyle = '#efe5d4'; x.lineWidth = h * .08;
    x.strokeRect(h * .04, h * .04, w - h * .08, h - h * .08);
    txt(x, 'CAFE TERASA', w * .5, h * .52, h * .46, '#f8efe2', {lat: w * .82});
  },
  cen_fier_rosu(x, w, h) {
    // Panou decorativ din fier forjat arcuit, ruginiu-maro inchis
    x.clearRect(0, 0, w, h);
    const c = '#5b3a2e';
    rect(x, 0, h * .06, w, h * .05, c);
    rect(x, 0, h * .88, w, h * .05, c);
    x.strokeStyle = c; x.lineWidth = Math.max(2, h * .035);
    x.beginPath(); x.arc(w / 2, h * .92, Math.min(w * .46, h * .82), Math.PI, 0); x.stroke();
    const n = Math.max(6, Math.round(w / .13));
    for (let i = 0; i <= n; i++) {
      const px = i * w / n;
      rect(x, px - h * .014, h * .10, h * .028, h * .82, c);
    }
  },
  cen_fier_maro(x, w, h) {
    x.clearRect(0, 0, w, h);
    const c = '#2b2c30';
    rect(x, 0, h * .05, w, h * .045, c);
    rect(x, 0, h * .90, w, h * .045, c);
    const n = Math.max(7, Math.round(w / .12));
    for (let i = 0; i <= n; i++) {
      const px = i * w / n;
      rect(x, px - h * .012, h * .05, h * .024, h * .89, c);
    }
  },
});

const arb = (L, sc = 1) => L.map(([s, d, k = 1]) => ['tufis', s, d, ((s * 73 + d * 29) % 360 + 360) % 360, k * sc, .02]);

// ---------------------------------------------------------------------------
// 1. cen_colt_rosu — poza_0832.jpg (x=379.9, z=-133.8, az=309.4)
//    Drumul E#985 trece la d ≈ 0 (w=3.5m -> pastram liber |d| >= 3.8m)
// ---------------------------------------------------------------------------
const cen_colt_rosu = {
  id: 'cen_colt_rosu',
  o: [379.9, -133.8],
  az: 309.4,
  inloc: [7736, 7737, 7739, 7740, 7741],
  goleste: [[[-32, -26], [30, -26], [30, 30], [-32, 30]]],
  sol: [
    // Trotuare dreapta si stanga drumului E#985 (w=3.5m => drum ~ d=-2..+2)
    {m: 'asfalt_vechi', h: .13, p: [[-30, 4.4], [30, 5.2], [30, 8.2], [-30, 7.6]]},
    {m: 'asfalt_vechi', h: .13, p: [[-30, -4.4], [30, -3.6], [30, -7.8], [-30, -8.4]]},
    {m: 'iarba', h: .145, bord: '#b2aca0', p: [[-10, 4.8], [6, 5.0], [6, 7.4], [-10, 7.2]]},
    {m: 'iarba', h: .145, bord: '#b2aca0', p: [[10, 5.0], [26, 5.2], [26, 7.6], [10, 7.4]]},
    {m: 'iarba', h: .145, bord: '#b2aca0', p: [[-26, -7.6], [14, -7.2], [14, -13.0], [-26, -13.4]]},
  ],
  linii: Array.from({length: 8}, (_, i) => {
    const s = -26 + i * 7.2;
    return [s, .04 * s, s + 2.6, .04 * (s + 2.6), .11, '#eceae2'];
  }),
  cladiri: [
    // 7739: casa crem cu acoperis rosu aprins in doua ape, timpan la drum
    {
      id: '7739', R: [-6.1, 1.5, 9.2, 27.6], H: 3.4, per: ['ten', '#ebe5d8'],
      soclu: [.45, '#b8b2a6', 'bet'],
      acop: [{t: '2', ax: 'd', mat: 'tab', c: '#b8322a', h: 2.8, ov: .5, pazie: '#8c221d', timpan: '#efe9dc', cosuri: [[-2.4, 15.8, 2.5, .24, '#8d847c']]}],
      lat: {
        0: {goluri: [[3.2, 4.6, 1.0, 2.35, {c: '#e8e6e0'}], [8.6, 10.0, 1.0, 2.35, {c: '#e8e6e0'}]]},
        2: {goluri: [[4.0, 5.4, 1.0, 2.35, {c: '#e8e6e0'}], [9.5, 10.9, 1.0, 2.35, {c: '#e8e6e0'}]]},
        3: {goluri: [[2.2, 3.6, 1.0, 2.35, {c: '#5b3c2c'}]]},
      },
    },
    // 7740: casa vecina joasa crem cu acoperis maro inchis in patru ape
    {
      id: '7740', R: [8.8, 15.7, 9.2, 24.8], H: 3.1, per: ['ten', '#e2dcd0'],
      soclu: [.4, '#8f887d', 'bet'],
      acop: [{t: '4', ax: 'd', mat: 'tig', c: '#543e34', h: 2.2, ov: .42, pazie: '#382820', cosuri: [[12.2, 14.5, 2.1, .22, '#7d736c']]}],
      lat: {
        3: {goluri: [[1.2, 2.6, 1.0, 2.2, {c: '#e6e4de'}], [4.2, 5.6, 1.0, 2.2, {c: '#e6e4de'}]]},
      },
    },
    // 7741: casa pe coltul drept spre fundal, tencuiala calda cu acoperis gri
    {
      id: '7741', R: [-23.8, -15.0, 8.8, 29.6], H: 3.2, per: ['ten', '#d8d2c6'],
      soclu: [.45, '#7c756c', 'bet'],
      acop: [{t: '4', ax: 'd', mat: 'tab', c: '#6e7276', h: 2.4, ov: .4, cosuri: [[-18.2, 14.0, 2.2, .24, '#8a827a']]}],
      lat: {
        3: {goluri: [[1.6, 3.0, 1.0, 2.25, {c: '#dcdad4'}], [5.4, 6.8, 1.0, 2.25, {c: '#dcdad4'}]]},
      },
    },
    // 7736: bloc de 4 etaje pe stanga, in spatele pomilor bogati
    {
      id: '7736', R: [-28.0, 3.6, -24.8, -13.9], H: 14.2, per: ['ten', '#dbd4c6'],
      soclu: [.85, '#928c82', 'bet'],
      acop: [{t: 'terasa', atic: .45, ac: '#ccc5b8'}],
      lat: {
        2: {goluri: [
          [2.0, 3.6, 1.6, 3.0, {c: '#e6e4de'}], [6.4, 8.0, 1.6, 3.0, {c: '#e6e4de'}], [11.2, 12.8, 1.6, 3.0, {c: '#e6e4de'}],
          [2.0, 3.6, 4.8, 6.2, {c: '#e6e4de'}], [6.4, 8.0, 4.8, 6.2, {c: '#e6e4de'}], [11.2, 12.8, 4.8, 6.2, {c: '#e6e4de'}],
          [2.0, 3.6, 8.0, 9.4, {c: '#e6e4de'}], [6.4, 8.0, 8.0, 9.4, {c: '#e6e4de'}], [11.2, 12.8, 8.0, 9.4, {c: '#e6e4de'}],
          [2.0, 3.6, 11.2, 12.6, {c: '#e6e4de'}], [6.4, 8.0, 11.2, 12.6, {c: '#e6e4de'}], [11.2, 12.8, 11.2, 12.6, {c: '#e6e4de'}],
          [16.8, 18.4, 4.8, 6.2, {c: '#e6e4de'}], [21.6, 23.2, 4.8, 6.2, {c: '#e6e4de'}],
          [16.8, 18.4, 8.0, 9.4, {c: '#e6e4de'}], [21.6, 23.2, 8.0, 9.4, {c: '#e6e4de'}],
          [16.8, 18.4, 11.2, 12.6, {c: '#e6e4de'}], [21.6, 23.2, 11.2, 12.6, {c: '#e6e4de'}],
        ]},
      },
    },
  ],
  garduri: [
    // Gard arcuit din fier forjat ruginiu cu stalpi crem la casa cu acoperis rosu
    {p: [[-10.5, 7.6], [3.5, 7.8]], panou: 'cen_fier_rosu', h: 1.85, pas: 2.8, soclu: [.52, '#cfc9bc', 'bet'], stalpi: [.18, 1.92, '#e8e2d6']},
    {p: [[3.7, 7.8], [16.5, 8.0]], panou: 'cen_fier_rosu', h: 1.75, pas: 2.5, soclu: [.48, '#cfc9bc', 'bet'], stalpi: [.16, 1.82, '#e5dfd2']},
    // Gard de scanduri la casa vecina din fundal
    {p: [[-24.2, 7.5], [-10.7, 7.6]], t: 'scanduri', c: '#6e523a', h: 1.65, sem: 7},
  ],
  pomi: [
    [4, -8.2, -9.8, 145], [4, -1.8, -10.5, 138], [4, 4.8, -10.2, 128], [4, 12.6, -9.5, 115],
    [10, -16.5, -10.4, 125], [4, 18.4, 10.6, 120], [4, 5.8, 11.2, 135], [4, -14.2, 10.8, 112],
    [9, -7.8, 5.8, 92], [9, 13.5, 6.2, 85],
  ],
  obiecte: [
    ['stalp_b', -14.0, 5.6, 90], ['stalp_b', 6.5, 5.9, 90], ['stalp_b', 22.0, 6.1, 90],
    ['stalp_b', -6.0, -6.2, 90], ['stalp_b', 16.0, -5.8, 90],
    ['hatch', -3.6, 4.2, 180, 1.0, 0, '#c2c7cc'],
    ['hatch', 4.8, 4.3, 180, 1.0, 0, '#1e2024'],
    ['clio', 11.4, 4.4, 0, 1.0, 0, '#eceee8'],
    ['sedan', -9.2, -4.3, 0, 1.0, 0, '#464f5a'],
    ['logan', -16.5, -4.4, 0, 1.0, 0, '#d8d5cc'],
    ['banca', 1.2, -8.2, 90, 1.0, .02],
    ['cos', 2.9, -8.2, 0, 1.0, .02],
    ...arb([[-5.2, 6.1], [2.4, 6.3, 1.1], [11.8, 6.4], [-1.5, -8.5, 1.2], [7.2, -8.6]]),
  ],
  fire: [
    ...[[-14, 5.6, 6.5, 5.9], [6.5, 5.9, 22, 6.1]].flatMap(([a, A, b, B]) =>
      [9.4, 8.9, 8.3].map(y => [[a, A, y], [b, B, y], .55])
    ),
    [[6.5, 5.9, 9.2], [-6.0, -6.2, 9.0], .6],
    [[-14.0, 5.6, 8.8], [-6.0, -6.2, 8.6], .5],
    [[6.5, 5.9, 8.5], [-2.5, 9.4, 3.6], .35],
    [[6.5, 5.9, 8.1], [12.0, 9.4, 3.5], .35],
  ],
};

// ---------------------------------------------------------------------------
// 2. cen_intersectie_zebre — poza_0842.jpg (x=327.0, z=-183.0, az=223.5)
//    Intersectia E#799/E#980/E#981/E#985 este la (s=1.5, d=10.7)
//    Pastram liber |d - 10.7| >= 4.2m si |s - 1.5| >= 3.8m
// ---------------------------------------------------------------------------
const cen_intersectie_zebre = {
  id: 'cen_intersectie_zebre',
  o: [327.0, -183.0],
  az: 223.5,
  inloc: [5212, 7732],
  goleste: [[[-28, -22], [32, -22], [32, 32], [-28, 32]]],
  sol: [
    // Trotuare pe cele patru colturi ale intersectiei
    {m: 'asfalt_vechi', h: .13, p: [[-26, 4.6], [-4.2, 4.6], [-4.2, -16], [-26, -16]]},
    {m: 'asfalt_vechi', h: .13, p: [[7.2, 4.6], [28, 4.6], [28, -14], [7.2, -14]]},
    {m: 'asfalt_vechi', h: .13, p: [[-26, 16.4], [-4.2, 16.4], [-4.2, 28], [-26, 28]]},
    {m: 'asfalt_vechi', h: .13, p: [[7.2, 16.4], [28, 16.4], [28, 28], [7.2, 28]]},
    {m: 'iarba', h: .145, bord: '#b2aca0', p: [[-18, 2.2], [-6.5, 2.2], [-6.5, -1.8], [-18, -1.8]]},
    {m: 'iarba', h: .145, bord: '#b2aca0', p: [[9.5, 2.4], [20, 2.4], [20, -2.0], [9.5, -2.0]]},
  ],
  linii: [
    // Treceri de pietoni (zebra) pe toate cele 4 brate ale intersectiei
    ...[7.8, 8.8, 9.8, 10.8, 11.8, 12.8, 13.8].map(d => [-5.6, d, -2.4, d, .48, '#f0eee8']),
    ...[7.8, 8.8, 9.8, 10.8, 11.8, 12.8, 13.8].map(d => [5.6, d, 8.8, d, .48, '#f0eee8']),
    ...[-1.6, -.6, .4, 1.4, 2.4, 3.4, 4.4].map(s => [s, 3.6, s, 6.8, .48, '#f0eee8']),
    ...[-1.6, -.6, .4, 1.4, 2.4, 3.4, 4.4].map(s => [s, 14.8, s, 18.0, .48, '#f0eee8']),
  ],
  cladiri: [
    // 5212: casa joasa de colt crem cu acoperis tabla gri-argintiu
    {
      id: '5212', R: [-20.7, -11.6, -12.6, .3], H: 3.3, per: ['ten', '#e4dfd4'],
      soclu: [.4, '#8a857c', 'bet'],
      acop: [{t: '4', ax: 'd', mat: 'tab', c: '#9ba1a6', h: 2.1, ov: .42, pazie: '#4a403a'}],
      lat: {
        1: {goluri: [[1.8, 3.2, 1.0, 2.3, {c: '#e8e6e0'}], [6.2, 7.6, 1.0, 2.3, {c: '#e8e6e0'}]]},
        2: {goluri: [[2.4, 3.8, 1.0, 2.3, {c: '#e8e6e0'}]]},
      },
    },
    // 7732: casa vecina spre spate cu acoperis tigla maronie
    {
      id: '7732', R: [-23.9, -5.8, -26.3, -18.7], H: 3.2, per: ['ten', '#d8d2c6'],
      soclu: [.42, '#7d756c', 'bet'],
      acop: [{t: '4', ax: 's', mat: 'tig', c: '#865a4a', h: 2.3, ov: .4, cosuri: [[-14.5, -22.2, 2.3, .22, '#8c7e74']]}],
      lat: {
        2: {goluri: [[3.2, 4.6, 1.0, 2.25, {c: '#e6e4de'}], [10.4, 11.8, 1.0, 2.25, {c: '#e6e4de'}]]},
      },
    },
  ],
  garduri: [
    // Zid alb jos de beton pe coltul drept (poza_0842.jpg)
    {p: [[7.8, 4.2], [18.5, 3.8]], t: 'zid', c: '#e6e4de', h: 1.55, cap: '#c4bfb4'},
    {p: [[7.8, 4.2], [7.6, -5.5]], t: 'zid', c: '#e6e4de', h: 1.55, cap: '#c4bfb4'},
    // Gard de scanduri la casa din spate stanga
    {p: [[-22.5, 3.9], [-6.2, 4.1]], t: 'scanduri', c: '#6c5a4a', h: 1.55, sem: 11},
  ],
  pomi: [
    [4, 10.6, .6, 125], [4, 15.8, -.4, 132], [4, 21.5, 1.2, 118],
    [4, -8.5, -3.2, 122], [4, -15.4, 18.8, 128], [4, 12.4, 19.2, 135],
    [9, 10.2, 17.6, 95], [9, -9.2, 18.2, 90],
  ],
  obiecte: [
    ['stalp_b', 8.0, 4.4, 0], ['stalp_b', -5.4, 16.8, 0], ['stalp_b', 19.8, 16.6, 0],
    ['stalp_l', -5.6, 4.2, 0],
    ['sedan', 14.4, 15.2, 180, 1.0, 0, '#1e2228'],
    ['logan', -14.8, 15.2, 0, 1.0, 0, '#c8c6be'],
    ['hatch', -12.0, 5.4, 0, 1.0, 0, '#b53a32'],
    ['cos', -6.8, 4.0, 0, 1.0, .02],
    ...arb([[10.5, 2.2], [14.2, 2.0], [-11.5, 2.6], [-15.2, 2.8]]),
  ],
  firme: [
    // Indicatoare trecere pietoni si interzis pe stalpul de colt
    {d: 'cen_trecere', w: .68, h: .68, y: 2.35, pct: [[8.3, 4.65], [7.62, 4.65]], dublu: 1},
    {d: 'cen_interzis', w: .58, h: .58, y: 1.68, pct: [[8.25, 4.68], [7.67, 4.68]], dublu: 1},
    {d: 'cen_trecere', w: .68, h: .68, y: 2.35, pct: [[-5.25, 16.5], [-5.93, 16.5]], dublu: 1},
  ],
  fire: [
    ...[8.5, 9.1, 9.7].map(y => [[8.0, 4.4, y], [-5.4, 16.8, y], .65]),
    ...[8.4, 9.0].map(y => [[8.0, 4.4, y], [19.8, 16.6, y], .6]),
    [[8.0, 4.4, 8.8], [-5.6, 4.2, 8.2], .5],
  ],
  anume({z, K, S, hex, V3}) {
    // Stalpisori portocalii cu dungi reflectorizante albe pe coltul stang
    const pts = [[-4.8, 5.2], [-6.8, 5.2], [-8.8, 5.2], [-11.0, 5.2]];
    for (const [s, d] of pts) {
      const [x, zz] = K.la(s, d);
      z.cutie(x, .42, zz, 0, .06, .42, .06, S.VOPSEA, hex('#e85a20'));
      z.cutie(x, .68, zz, 0, .066, .06, .066, S.VOPSEA, hex('#f4f4f0'));
      z.cutie(x, .42, zz, 0, .066, .06, .066, S.VOPSEA, hex('#f4f4f0'));
      z.cutie(x, .04, zz, 0, .12, .04, .12, S.BETON, hex('#3a3c3e'));
    }
    // Baza stalpului de beton pe coltul drept
    const [bx, bz] = K.la(8.0, 4.4);
    z.cutie(bx, .06, bz, 0, .28, .06, .28, S.BETON, hex('#c4bfb4'));
    void V3;
  },
};

// ---------------------------------------------------------------------------
// 3. cen_parcare_p — poza_0845.jpg (x=408.9, z=-54.4, az=223.5)
//    Drumul E#895 trece la d ≈ 1.3 (w=3.5m -> pastram liber |d - 1.3| >= 3.8m)
// ---------------------------------------------------------------------------
const cen_parcare_p = {
  id: 'cen_parcare_p',
  o: [408.9, -54.4],
  az: 223.5,
  inloc: [7746, 7747, 7748, 7749, 7750],
  goleste: [[[-32, -30], [20, -30], [20, 30], [-32, 30]]],
  sol: [
    {m: 'asfalt_vechi', h: .13, p: [[-30, 5.4], [18, 4.8], [18, 8.6], [-30, 9.2]]},
    {m: 'asfalt_vechi', h: .13, p: [[-30, -3.2], [18, -3.6], [18, -8.8], [-30, -8.2]]},
    {m: 'iarba', h: .145, bord: '#b2aca0', p: [[-10, 5.6], [3, 5.5], [3, 8.2], [-10, 8.4]]},
    {m: 'iarba', h: .145, bord: '#b2aca0', p: [[-8, -7.8], [3, -7.8], [3, -10.2], [-8, -10.2]]},
  ],
  linii: Array.from({length: 6}, (_, i) => {
    const s = -24 + i * 7.0;
    return [s, 1.3, s + 2.5, 1.3, .11, '#eceae2'];
  }),
  cladiri: [
    // 7748: mic salon de frumusete cu copertina / firma roz pe stanga
    {
      id: '7748', R: [-4.6, .6, -20.5, -10.3], H: 3.1, per: ['ten', '#ebe3d8'],
      soclu: [.38, '#7d4a50', 'bet'],
      acop: [{t: 'sopron', jos: 1, h: .65, ov: .35, mat: 'tab', c: '#843844', pazie: '#5a222c'}],
      lat: {
        1: {goluri: [[1.0, 2.2, .1, 2.2, {c: '#4a242c', canat: 1}, 'u'], [2.6, 4.4, .9, 2.2, {c: '#e8e4de', vit: 1}]]},
        0: {goluri: [[2.5, 4.0, .9, 2.2, {c: '#e8e4de', vit: 1}]]},
      },
    },
    // 7749: casa alba cu etaj si acoperis verde pe dreapta (poza_0845.jpg)
    {
      id: '7749', R: [-10.3, 2.9, 10.7, 26.8], H: 6.2, per: ['ten', '#f0eee8'],
      soclu: [.55, '#8c3b36', 'bet'],
      acop: [{t: '2', ax: 'd', mat: 'tab', c: '#3f5f46', h: 2.3, ov: .5, pazie: '#2d4432', timpan: '#eceae2', cosuri: [[-4.0, 15.2, 2.4, .24, '#e6e4de']]}],
      lat: {
        3: {goluri: [
          [1.8, 3.4, 1.0, 2.35, {c: '#e8e6e0'}], [6.2, 7.8, 1.0, 2.35, {c: '#e8e6e0'}], [9.8, 11.4, 1.0, 2.35, {c: '#e8e6e0'}],
          [1.8, 3.4, 3.8, 5.2, {c: '#e8e6e0'}], [6.2, 7.8, 3.8, 5.2, {c: '#e8e6e0'}], [9.8, 11.4, 3.8, 5.2, {c: '#e8e6e0'}],
        ]},
        0: {goluri: [[2.6, 4.2, 3.8, 5.2, {c: '#e8e6e0'}], [7.2, 8.8, 3.8, 5.2, {c: '#e8e6e0'}]]},
      },
    },
    // 7750: anexa alba joasa langa casa 7749
    {
      id: '7750', R: [5.9, 11.2, 17.1, 21.9], H: 2.6, per: ['ten', '#e6e4de'],
      acop: [{t: 'terasa', atic: .25, ac: '#d4d2cc'}],
    },
    // 7746: casa de colt din spatele gardului pe dreapta
    {
      id: '7746', R: [-28.5, -16.4, 9.2, 28.0], H: 3.3, per: ['ten', '#e2dbd0'],
      soclu: [.45, '#7c766e', 'bet'],
      acop: [{t: '4', ax: 'd', mat: 'tig', c: '#7a4a3c', h: 2.3, ov: .4}],
    },
    // 7747: casa cu etaj pe stanga spre spate
    {
      id: '7747', R: [-4.1, 4.8, -32.0, -22.7], H: 6.1, per: ['ten', '#dcd8d0'],
      soclu: [.45, '#6e6a64', 'bet'],
      acop: [{t: '4', ax: 's', mat: 'tig', c: '#665248', h: 2.3, ov: .42}],
    },
  ],
  garduri: [
    // Gardul cu stalpi caramizii-maro si soclu rosiatic din poza_0845.jpg
    {p: [[-14.5, 8.6], [6.5, 8.4]], panou: 'cen_fier_maro', h: 1.85, pas: 2.6, soclu: [.52, '#9e4e44', 'bet'], stalpi: [.20, 1.95, '#8c3c34']},
    {p: [[6.7, 8.4], [14.0, 8.4]], t: 'zid', c: '#e4dfd6', h: 1.75, cap: '#8c3c34'},
    // Gard simplu de scanduri langa salon
    {p: [[-15.5, -8.8], [-5.2, -9.0]], t: 'scanduri', c: '#5a4438', h: 1.6, sem: 13},
  ],
  pomi: [
    [4, -8.8, -8.2, 130], [4, 5.2, -7.8, 128], [4, 12.6, -7.2, 118],
    [4, -1.6, 10.2, 135], [4, 4.8, 10.6, 120], [4, -14.2, 11.4, 110],
    [9, -7.2, 9.6, 95], [9, -4.6, 9.6, 90], [9, -2.0, 9.6, 95],
  ],
  obiecte: [
    ['stalp_b', -5.4, -4.4, 90], ['stalp_b', 10.5, -4.6, 90], ['stalp_b', -12.0, 6.2, 90],
    ['stalp_l', 3.4, 6.0, 0],
    ['duba', 4.6, 4.8, 180, 1.0, 0, '#f2f2ef'],
    ['duba', -3.8, -4.2, 0, .96, 0, '#f4f4f2'],
    ['suv', -9.2, -4.4, 0, 1.0, 0, '#eceee8'],
    ['break_', -14.6, 4.8, 180, 1.0, 0, '#8e96a0'],
    ['hatch', 10.8, 4.6, 180, 1.0, 0, '#f0f0ec'],
    ['banca', 1.2, -8.8, 0, 1.0, .02],
    ...arb([[-5.8, 6.9], [1.4, 6.9], [-2.5, -9.2], [7.2, 7.0]]),
  ],
  firme: [
    // Firma salon roz pe fatada 7748
    {d: 'cen_salon', w: 4.4, h: .82, pe: ['7748', 1, 2.6, 2.48, .08]},
    // Indicatoare galbene P cu plata pe ambele colturi ale intersectiei
    {d: 'cen_parcare_p', w: .62, h: .95, y: 2.3, pct: [[-5.0, -4.7], [-5.62, -4.7]], dublu: 1},
    {d: 'cen_parcare_p', w: .62, h: .95, y: 2.3, pct: [[3.7, 5.7], [3.08, 5.7]], dublu: 1},
  ],
  fire: [
    ...[9.2, 8.6].map(y => [[-5.4, -4.4, y], [10.5, -4.6, y], .5]),
    [[-5.4, -4.4, 8.8], [-12.0, 6.2, 8.4], .55],
    [[-5.4, -4.4, 8.4], [-2.0, -10.3, 3.3], .3],
  ],
};

// ---------------------------------------------------------------------------
// 4. cen_salcie — poza_0891.jpg (x=387.8, z=-31.4, az=223.5)
//    Drumul E#896 trece la d ≈ 0.8 (w=3.5m -> pastram liber |d - 0.8| >= 3.8m)
// ---------------------------------------------------------------------------
const cen_salcie = {
  id: 'cen_salcie',
  o: [387.8, -31.4],
  az: 223.5,
  inloc: [7751, 7753, 7754, 7755],
  goleste: [[[-16, -28], [26, -28], [26, 28], [-16, 28]]],
  sol: [
    {m: 'asfalt_vechi', h: .13, p: [[-12, 5.2], [24, 4.4], [24, 8.6], [-12, 9.2]]},
    {m: 'asfalt_vechi', h: .13, p: [[-12, -3.6], [24, -4.4], [24, -8.8], [-12, -8.0]]},
    {m: 'iarba', h: .145, bord: '#b2aca0', p: [[0, 5.2], [18, 4.8], [18, 8.0], [0, 8.4]]},
    {m: 'iarba', h: .145, bord: '#b2aca0', p: [[-4, -7.8], [16, -8.2], [16, -10.6], [-4, -10.2]]},
  ],
  linii: Array.from({length: 5}, (_, i) => {
    const s = -6 + i * 7.0;
    return [s, .8 - .03 * s, s + 2.5, .8 - .03 * (s + 2.5), .11, '#eceae2'];
  }),
  cladiri: [
    // 7754: pavilion jos crem cu acoperis gri-albastrui in patru ape (poza_0891.jpg)
    {
      id: '7754', R: [-2.0, 2.3, -15.5, -10.9], H: 2.9, per: ['ten', '#ebe8df'],
      soclu: [.36, '#8f8b82', 'bet'],
      acop: [{t: '4', ax: 's', mat: 'tab', c: '#66707c', h: 1.9, ov: .42, pazie: '#454c54'}],
      lat: {
        1: {goluri: [[1.3, 2.7, .9, 2.1, {c: '#443e3a'}]]},
      },
    },
    // 7755: casa alba cu etaj mai in spate pe stanga
    {
      id: '7755', R: [-12.1, -4.5, -26.5, -13.5], H: 6.0, per: ['ten', '#e6e3da'],
      soclu: [.45, '#7e7a72', 'bet'],
      acop: [{t: '4', ax: 'd', mat: 'tab', c: '#5f6870', h: 2.2, ov: .4}],
    },
    // 7751: casa neoclasica gri-deschis pe dreapta, in spatele gardului de plasa verde
    {
      id: '7751', R: [-.5, 16.5, 17.6, 26.8], H: 4.4, per: ['ten', '#d6dad8'],
      soclu: [.5, '#8c908e', 'bet'],
      acop: [{t: '4', ax: 's', mat: 'tab', c: '#7a8086', h: 2.1, ov: .45, cosuri: [[5.5, 21.0, 2.2, .24, '#929698']]}],
      lat: {
        3: {goluri: [[2.0, 3.6, 1.1, 2.9, {c: '#3c4044'}], [6.8, 8.4, 1.1, 2.9, {c: '#3c4044'}], [11.6, 13.2, 1.1, 2.9, {c: '#3c4044'}]]},
      },
    },
    // 7753: casa din fundal pe stanga cu acoperis maroniu
    {
      id: '7753', R: [3.2, 16.6, -26.0, -16.2], H: 5.8, per: ['ten', '#e2dcd0'],
      soclu: [.45, '#7a7268', 'bet'],
      acop: [{t: '4', ax: 's', mat: 'tig', c: '#6e564a', h: 2.2, ov: .4}],
    },
  ],
  garduri: [
    // Zid crem cu poarta metalica inchisa la pavilion (stanga)
    {p: [[-6.5, -8.8], [-1.8, -8.8]], t: 'zid', c: '#e4dfd2', h: 1.8, cap: '#c4beb2'},
    {p: [[-1.6, -8.8], [3.2, -8.8]], panou: 'cen_fier_maro', h: 1.85, pas: 2.4, stalpi: [.18, 1.9, '#e4dfd2']},
    {p: [[3.4, -8.8], [16.5, -9.2]], t: 'zid', c: '#e4dfd2', h: 1.8, cap: '#c4beb2'},
    // Gard verde de plasa pe dreapta (santier / lot neoclasic)
    {p: [[-3.5, 9.2], [18.5, 8.6]], t: 'mesh', c: '#2e6a46', h: 1.9},
  ],
  pomi: [
    // Salcia pletoasa emblematica pe coltul stang (specia 1)
    [1, -2.6, -7.2, 142],
    [4, 8.2, -10.8, 132], [4, 15.8, -11.4, 122],
    [4, 6.4, 11.8, 138], [4, 13.8, 11.4, 126],
    [9, 2.2, 6.4, 88], [9, 10.6, 6.2, 92],
  ],
  obiecte: [
    ['stalp_b', -3.2, -5.2, 90], ['stalp_b', 14.5, -5.6, 90], ['stalp_l', 4.0, 5.8, 0],
    ['suv', -2.8, 4.4, 180, 1.0, 0, '#c4382c'],
    ['clio', 4.2, 4.2, 180, 1.0, 0, '#dce2a2'],
    ['suvm', 11.2, 4.0, 180, 1.0, 0, '#444854'],
    ['furgon', 7.4, -4.6, 0, 1.0, 0, '#eeefe9'],
    ...arb([[1.4, 6.8], [6.8, 6.8], [12.4, 6.4], [-3.8, -9.2], [6.0, -9.4]]),
  ],
  firme: [
    {d: 'cen_parcare_p', w: .58, h: .88, y: 2.35, pct: [[4.3, 5.5], [3.72, 5.5]], dublu: 1},
  ],
  fire: [
    ...[9.0, 8.4].map(y => [[-3.2, -5.2, y], [14.5, -5.6, y], .55]),
    [[-3.2, -5.2, 8.6], [4.0, 5.8, 8.0], .5],
  ],
};

// ---------------------------------------------------------------------------
// 5. cen_colt_terasa — poza_4183.jpg (x=280.9, z=-148.9, az=223.5)
//    Drumul E#980 trece la d ≈ -1.1 (w=4.5m -> pastram liber |d + 1.1| >= 4.0m)
// ---------------------------------------------------------------------------
const cen_colt_terasa = {
  id: 'cen_colt_terasa',
  o: [280.9, -148.9],
  az: 223.5,
  inloc: [7698, 7699, 7700],
  goleste: [[[-22, -16], [22, -16], [22, 38], [-22, 38]]],
  sol: [
    {m: 'asfalt_vechi', h: .13, p: [[-20, 4.6], [20, 3.8], [20, 8.8], [-20, 9.6]]},
    {m: 'asfalt_vechi', h: .13, p: [[-20, -5.6], [20, -6.2], [20, -10.8], [-20, -10.2]]},
    {m: 'pavele', h: .14, p: [[-6, 17.5], [8, 17.5], [8, 22.4], [-6, 22.4]]},
    {m: 'iarba', h: .145, bord: '#b2aca0', p: [[-16, 6.2], [-2, 6.0], [-2, 9.0], [-16, 9.2]]},
  ],
  linii: Array.from({length: 6}, (_, i) => {
    const s = -18 + i * 7.2;
    return [s, -1.0, s + 2.6, -1.0, .12, '#eceae2'];
  }),
  cladiri: [
    // 7698: mica cafenea / magazin crem cu accente rosii si vitrina
    {
      id: '7698', R: [-4.2, 7.1, 22.4, 31.1], H: 3.4, per: ['ten', '#ebe5d8'],
      soclu: [.4, '#7d2e30', 'bet'],
      acop: [{t: 'terasa', atic: .48, ac: '#d8d0c4'}],
      lat: {
        3: {goluri: [[1.6, 4.8, .6, 2.5, {c: '#8e2426', vit: 1}], [5.4, 7.0, .1, 2.4, {c: '#5a1e20'}, 'u'], [7.6, 9.8, .8, 2.4, {c: '#8e2426', vit: 1}]]},
      },
    },
    // 7700: casa vecina joasa cu fatada calma crem si acoperis maro
    {
      id: '7700', R: [-16.7, -4.9, 26.6, 35.5], H: 3.3, per: ['ten', '#dfd8cc'],
      soclu: [.42, '#787268', 'bet'],
      acop: [{t: '4', ax: 's', mat: 'tig', c: '#6e5042', h: 2.2, ov: .4}],
      lat: {
        3: {goluri: [[2.2, 3.8, 1.0, 2.3, {c: '#e6e4de'}], [7.4, 9.0, 1.0, 2.3, {c: '#e6e4de'}]]},
      },
    },
    // 7699: anexa in spatele cafenelei
    {
      id: '7699', R: [-2.4, 5.0, 31.5, 36.8], H: 2.9, per: ['ten', '#dad4c8'],
      acop: [{t: 'terasa', atic: .25, ac: '#cac4b8'}],
    },
  ],
  garduri: [
    {p: [[-18.0, 10.2], [12.0, 9.6]], panou: 'cen_fier_maro', h: 1.55, pas: 2.6, soclu: [.4, '#b8b2a6', 'bet'], stalpi: [.14, 1.62, '#dcd8d0']},
    {p: [[-16.0, -9.8], [16.0, -10.2]], t: 'scanduri', c: '#5c4636', h: 1.6, sem: 5},
  ],
  pomi: [
    [4, -8.4, 7.2, 140], [4, 2.2, 6.8, 138], [4, 10.8, 6.4, 132],
    [4, -10.2, -7.8, 145], [4, -1.6, -8.2, 148], [4, 7.6, -8.0, 136],
    [9, -14.2, 7.6, 88], [9, 6.2, 7.2, 85],
  ],
  obiecte: [
    ['stalp_b', -6.8, 6.2, 90], ['stalp_b', 11.4, 5.8, 90], ['stalp_l', 1.8, -6.8, 0],
    ['hatch', -3.6, 3.8, 180, 1.0, 0, '#9ea4aa'],
    ['sedan', 4.4, 3.6, 180, 1.0, 0, '#5a5e64'],
    ['duba', 10.8, 3.5, 0, 1.0, 0, '#f1f1ed'],
    ['hatch', -8.8, -4.6, 0, 1.0, 0, '#2a3040'],
    ['break_', -1.2, -4.8, 0, 1.0, 0, '#7c8692'],
    ['banca', -1.8, 19.2, 90, 1.0, .02],
    ['banca', 2.8, 19.2, 90, 1.0, .02],
    ['cos', 5.2, 19.0, 0, 1.0, .02],
    ...arb([[-5.4, 7.8], [5.8, 7.4], [-3.2, -8.6], [4.8, -8.4]]),
  ],
  firme: [
    {d: 'cen_cafea', w: 3.6, h: .72, pe: ['7698', 3, 5.4, 2.85, .08]},
  ],
  fire: [
    ...[9.2, 8.6].map(y => [[-6.8, 6.2, y], [11.4, 5.8, y], .5]),
    [[-6.8, 6.2, 8.7], [1.8, -6.8, 8.1], .55],
  ],
};

export const centruEstNord = [
  cen_colt_rosu,
  cen_intersectie_zebre,
  cen_parcare_p,
  cen_salcie,
  cen_colt_terasa,
];
