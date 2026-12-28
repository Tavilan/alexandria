// Sud-Vest Gară Ext (x = -660..-225, z = 445..875), după fotografiile de teren:
// 1. svg_casa_gara (poza_5670.jpg, poza_5671.jpg): casa gri P+1 cu acoperiș maro (b[8312]), gard din plăci de beton cu bordură și șanț, stâlp cu lampă și fire, arbore mare peste gard, teren cu iarbă uscată pe stânga
// 2. svg_balinex (poza_5679.jpg): colțul de gard din plăci de beton cu bannerul roșu-alb „BALINEX”, pomi și arbuști în spatele gardului, hală albă și acostament spre liniile ferate
// 3. svg_depozit_nord (poza_6290.jpg): curte de depozit/încărcare pe stânga drumului (spre gară): hală albă cu uși mari închise (înloc b[7181]), camioane cu prelată și dube parcate, autoturisme, stâlp cu fire și acostament de pământ
// 4. svg_atelier_sud (poza_5998.jpg, poza_5997.jpg): atelier/casă albă cu acoperiș de tablă gri (înloc b[7178]), curte cu pietriș și mașini parcate (furgon alb, clio, hatch, sedan), iar pe dreapta gard de beton cu secțiune plasă, hală industrială gri-deschis (înloc b[8347]) și silozuri în spate
// 5. svg_drum_vest (poza_5944.jpg, poza_5934.jpg, poza_6330.jpg): segment de drum mărginaș spre vest cu acostamente nisipoase, taluz cu iarbă uscată pe dreapta, bornă kilometrică, desișuri de arbuști și resturi de gard din plăci de beton
import {DESENE, txt} from '../desene.js';

const R = (a, b, e, f) => [[a, e], [b, e], [b, f], [a, f]];

Object.assign(DESENE, {
  balinex_usi(x, w, h) {
    x.fillStyle = '#e8e4dc';
    x.fillRect(0, 0, w, h);
    x.fillStyle = '#b91f1a';
    x.fillRect(0, 0, w, h * 0.14);
    x.fillRect(w * 0.80, h * 0.14, w * 0.20, h * 0.86);
    x.fillStyle = '#e8e4dc';
    x.beginPath();
    x.moveTo(w * 0.82, h * 0.28);
    x.lineTo(w * 0.96, h * 0.56);
    x.lineTo(w * 0.82, h * 0.84);
    x.closePath();
    x.fill();
    txt(x, 'BALINEX', w * 0.40, h * 0.36, h * 0.30, '#b91f1a', {lat: w * 0.68});
    txt(x, 'UȘI GARAJ', w * 0.40, h * 0.60, h * 0.15, '#2b2a28', {lat: w * 0.52});
    txt(x, 'AUTOMATIZĂRI • PANOURI • ACCESORII', w * 0.40, h * 0.78, h * 0.085, '#46433e', {lat: w * 0.68});
  },
  depozit_logistic(x, w, h) {
    x.fillStyle = '#e6e8ea';
    x.fillRect(0, 0, w, h);
    x.fillStyle = '#1d4f8a';
    x.fillRect(0, h * 0.78, w, h * 0.22);
    txt(x, 'DEPOZIT • TRANSPORT', w * 0.5, h * 0.42, h * 0.36, '#1d4f8a', {lat: w * 0.88});
  }
});

// 1. Casa gri P+1 cu gard de beton și teren uscat pe stânga (poza_5670.jpg, poza_5671.jpg)
// R[1320] (w=3.0m) trece pe la s=7.2, d=-1.5 — totul rămâne la d >= 4.8 sau d <= -6.0
const svg_casa_gara = {
  id: 'svg_casa_gara',
  o: [-269.0, 675.7],
  az: 131.8,
  inloc: [8312],
  goleste: [
    R(-22, 34, 4.8, 28),
    R(-24, 30, -24, -6.0)
  ],
  sol: [
    {m: 'beton', h: 0.13, c: '#a4a096', p: R(-16, 20, 4.8, 6.2), bord: '#b6b2a8'},
    {m: 'pamant', h: 0.09, c: '#746a5c', p: R(-18, 22, 6.2, 8.8)},
    {m: 'pamant', h: 0.12, c: '#958464', p: R(-22, 26, -22, -6.2)}
  ],
  cladiri: [
    {
      id: 'casa_8312',
      R: [-8.5, 10.5, 11.4, 20.8],
      H: 6.4,
      per: ['ten', '#b4b8bc'],
      soclu: [0.55, '#7e7d78', 'bet'],
      acop0: {t: '4', h: 2.3, mat: 'tig', c: '#7c4c34', ov: 0.55, pazie: '#4b2f22'},
      lat: {
        // Fațada spre stradă (d = 11.4)
        0: {
          goluri: [
            [2.4, 4.1, 4.0, 5.4, {c: '#efefef'}],
            [6.6, 8.6, 4.0, 5.4, {c: '#efefef'}],
            [11.5, 13.5, 4.0, 5.4, {c: '#efefef'}],
            [15.4, 17.0, 4.0, 5.4, {c: '#efefef'}],
            [6.6, 8.6, 1.3, 2.7, {c: '#efefef'}],
            [11.5, 13.5, 1.3, 2.7, {c: '#efefef'}],
            [14.8, 16.0, 0.55, 2.65, {c: '#4a4d50'}, 'u']
          ],
          cutii: [
            // Unitate AC pe etaj (visibilă în poza_5670.jpg)
            [10.2, 4.85, 0.18, 0.42, 0.28, 0.18, 'vop', '#d8d9d6'],
            // Copertină închisă la culoare deasupra ușii
            [15.4, 3.05, 0.62, 1.6, 0.06, 0.65, 'tab', '#3a3d40']
          ]
        },
        // Latura nordică (s = -8.5)
        3: {
          goluri: [
            [2.2, 3.8, 4.0, 5.4, {c: '#efefef'}],
            [5.8, 7.2, 1.3, 2.7, {c: '#efefef'}]
          ]
        },
        // Latura sudică (s = 10.5)
        1: {
          goluri: [
            [2.4, 4.0, 4.0, 5.4, {c: '#efefef'}],
            [5.4, 7.0, 1.3, 2.7, {c: '#efefef'}]
          ]
        }
      }
    }
  ],
  garduri: [
    // Gard principal din plăci de beton de-a lungul străzii
    {
      t: 'zid',
      h: 2.05,
      c: '#9e978b',
      cap: '#6f6a61',
      soclu: [0.22, '#7d776c'],
      stalpi: [0.11, 2.15, '#8c867b'],
      pas: 2.3,
      p: [[-18.0, 8.9], [19.5, 8.9]]
    },
    // Întoarcerea gardului spre nord (în colțul curții)
    {
      t: 'zid',
      h: 2.05,
      c: '#9a9387',
      cap: '#6f6a61',
      soclu: [0.22, '#7d776c'],
      stalpi: [0.11, 2.15, '#8c867b'],
      pas: 2.3,
      p: [[-18.0, 8.9], [-18.0, 22.5]]
    },
    // Întoarcerea spre sud
    {
      t: 'zid',
      h: 2.0,
      c: '#968f84',
      cap: '#6f6a61',
      soclu: [0.22, '#7d776c'],
      stalpi: [0.11, 2.1, '#8c867b'],
      pas: 2.3,
      p: [[19.5, 8.9], [19.5, 22.5]]
    }
  ],
  obiecte: [
    ['stalp_b', 14.5, 6.2, 0, 1.0, 0],
    ['lampa', 14.5, 6.2, -90, 1.0, 0],
    ['stalp_b', -14.0, 6.2, 0, 1.0, 0],
    ['tufis', -14.5, -8.5, 20, 1.25, 0],
    ['tufis', -7.0, -9.8, 110, 1.4, 0],
    ['tufis', 1.5, -10.5, 45, 1.3, 0],
    ['tufis', 10.5, -9.2, 160, 1.15, 0],
    ['tufis', 18.0, -11.0, 80, 1.35, 0],
    ['tufis_alb', 5.8, -13.0, 10, 1.1, 0],
    ['pubela', 12.2, 7.6, 0, 1.0, 0, '#2e5c9a']
  ],
  fire: [
    [[-14.0, 6.2, 7.6], [14.5, 6.2, 7.6], 0.55],
    [[14.5, 6.2, 7.4], [10.5, 12.8, 5.2], 0.35]
  ],
  pomi: [
    // Arborele mare cu coroană deasă care se apleacă peste gardul din poza_5670.jpg
    [0, -4.5, 10.4, 126, 1],
    [5, 15.2, 11.2, 112, 0],
    [5, -14.5, 12.0, 106, 0],
    [4, -10.5, -14.2, 86, 0],
    [4, 8.2, -15.5, 92, 0],
    [5, 21.0, -13.0, 88, 0]
  ]
};

// 2. Colțul cu gard de beton și banner „BALINEX” (poza_5679.jpg)
// Păstrat la d >= 11.8 pe dreapta drumului ca să nu se suprapună cu fâșiile gara.js (d <= 11.5)
const svg_balinex = {
  id: 'svg_balinex',
  o: [-323.1, 627.7],
  az: 131.8,
  goleste: [
    R(-26, 30, 11.8, 30)
  ],
  sol: [
    {m: 'pamant', h: 0.14, c: '#8e8674', p: R(-24, 28, 11.8, 13.4)}
  ],
  cladiri: [
    {
      id: 'hala_balinex',
      R: [-10, 18, 18.0, 27.5],
      H: 5.0,
      per: ['tab', '#d7dce0'],
      soclu: [0.4, '#8b8f92', 'bet'],
      acop0: {t: '2', h: 1.5, mat: 'tab', c: '#b8bec2', ax: 's', ov: 0.35}
    }
  ],
  garduri: [
    {
      t: 'zid',
      h: 2.15,
      c: '#999284',
      cap: '#6f695e',
      soclu: [0.22, '#7b7468'],
      stalpi: [0.11, 2.25, '#8c8578'],
      pas: 2.4,
      p: [[-22.0, 13.2], [24.0, 13.2]]
    },
    {
      t: 'zid',
      h: 2.1,
      c: '#958e80',
      cap: '#6f695e',
      soclu: [0.22, '#7b7468'],
      stalpi: [0.11, 2.2, '#8c8578'],
      pas: 2.4,
      p: [[24.0, 13.2], [24.0, 28.0]]
    }
  ],
  firme: [
    {pct: [[-4.8, 13.06], [-0.4, 13.06]], w: 4.4, h: 1.55, y: 0.42, d: 'balinex_usi'}
  ],
  obiecte: [
    ['stalp_b', 16.5, 12.2, 0, 1.0, 0],
    ['stalp_b', -14.5, 12.2, 0, 1.0, 0],
    ['tufis', -18.5, 14.2, 30, 1.35, 0],
    ['tufis', -11.0, 14.0, 100, 1.2, 0],
    ['tufis', 9.5, 14.2, 55, 1.4, 0],
    ['tufis', 18.0, 14.5, 140, 1.25, 0]
  ],
  fire: [
    [[-14.5, 12.2, 7.6], [16.5, 12.2, 7.6], 0.5]
  ],
  pomi: [
    [5, -9.0, 15.2, 118, 0],
    [0, 3.8, 15.6, 122, 1],
    [5, 15.5, 15.4, 110, 0],
    [4, 21.8, 16.5, 96, 0]
  ]
};

// 3. Curte de depozit și camioane la nord-vest de gară (poza_6290.jpg)
// Păstrat pe stânga drumului (d <= -11.6) ca să nu se suprapună cu drumul și liniile ferate
const svg_depozit_nord = {
  id: 'svg_depozit_nord',
  o: [-398.9, 558.8],
  az: 309.4,
  inloc: [7181],
  goleste: [
    R(-30, 38, -42, -11.6)
  ],
  sol: [
    {m: 'pietris', h: 0.14, c: '#a99e8b', p: R(-28, 36, -38, -11.8)}
  ],
  cladiri: [
    {
      id: 'depozit_hala_vest',
      R: [-14, 24, -36.5, -24.0],
      H: 5.8,
      per: ['tab', '#d8dde0'],
      soclu: [0.45, '#8a8e92', 'bet'],
      acop0: {t: '2', h: 1.9, mat: 'tab', c: '#b6bcc0', ax: 's', ov: 0.4},
      lat: {
        // Fațada estică spre platformă și linii (d = -24.0)
        2: {
          goluri: [
            [4.5, 8.7, 0.0, 4.1, {ad: 0.25}, 'gol'],
            [15.0, 19.2, 0.0, 4.1, {ad: 0.25}, 'gol'],
            [27.0, 31.2, 0.0, 4.1, {ad: 0.25}, 'gol']
          ],
          cutii: [
            [6.6, 2.05, -0.18, 2.05, 2.0, 0.05, 'vop', '#25282c'],
            [17.1, 2.05, -0.18, 2.05, 2.0, 0.05, 'vop', '#25282c'],
            [29.1, 2.05, -0.18, 2.05, 2.0, 0.05, 'vop', '#25282c']
          ]
        }
      }
    },
    {
      id: 'depozit_anexa_sud',
      R: [-26, -15.5, -35.5, -26.5],
      H: 3.8,
      per: ['ten', '#c8c3b8'],
      soclu: [0.35, '#858077', 'bet'],
      acop0: {t: 'sopron', jos: 2, h: 0.85, mat: 'tab', c: '#9da2a6', ov: 0.3}
    }
  ],
  firme: [
    {pct: [[-3.5, -23.85], [13.5, -23.85]], w: 12.0, h: 1.35, y: 4.35, d: 'depozit_logistic'}
  ],
  obiecte: [
    // Camioane cu prelată și dube aliniate la platforma depozitului
    ['camion', 10.5, -15.2, -90, 1.0, 0.02, '#62676b'],
    ['camion', 16.5, -15.6, -90, 1.0, 0.02, '#e8e8e4'],
    ['duba', 22.8, -15.4, -90, 1.0, 0.02, '#efefef'],
    ['furgon', 27.6, -15.2, -90, 1.0, 0.02, '#ecece8'],
    ['furgon', -5.5, -20.5, 0, 1.0, 0.02, '#d8dad6'],
    ['duba', -13.0, -21.0, 0, 1.0, 0.02, '#e9e7e0'],
    // Autoturisme parcate lângă birouri/anexă
    ['sedan', -21.0, -18.2, 35, 1.0, 0.02, '#9a2320'],
    ['hatch', -18.2, -16.8, 35, 1.0, 0.02, '#c8ccd0'],
    ['logan', -15.0, -15.8, 35, 1.0, 0.02, '#3a4f70'],
    // Stâlpi de beton și lampă pe marginea curții
    ['stalp_b', 2.0, -12.6, 0, 1.0, 0],
    ['lampa', 2.0, -12.6, -90, 1.0, 0],
    ['stalp_b', 29.5, -12.6, 0, 1.0, 0],
    ['stalp_b', -23.0, -12.6, 0, 1.0, 0]
  ],
  fire: [
    [[-23.0, -12.6, 7.6], [2.0, -12.6, 7.6], 0.55],
    [[2.0, -12.6, 7.6], [29.5, -12.6, 7.6], 0.55]
  ],
  pomi: [
    [4, -27.2, -20.0, 82, 0],
    [5, 32.5, -22.5, 96, 0]
  ]
};

// 4. Atelier/casă albă cu acoperiș gri și hală industrială vizavi (poza_5998.jpg, poza_5997.jpg)
// b[7178] e s=[-5.7..12.3], d=[-43.6..-10.3]; b[8347] e s=[6.8..32.6], d=[11.1..23.1]
const svg_atelier_sud = {
  id: 'svg_atelier_sud',
  o: [-417.5, 686.5],
  az: 40.1,
  inloc: [7178, 8347],
  goleste: [
    R(-12, 42, -32, -4.6),
    R(-6, 40, 5.0, 28)
  ],
  sol: [
    {m: 'pietris', h: 0.13, c: '#b8ae99', p: R(-10, 38, -22, -4.8)},
    {m: 'pamant', h: 0.11, c: '#9e9682', p: R(-6, 38, 5.2, 10.6)}
  ],
  cladiri: [
    // Atelierul alb cu acoperiș în patru ape de tablă gri (stânga în poza_5998.jpg)
    {
      id: 'atelier_7178',
      R: [-4.5, 11.5, -24.5, -13.0],
      H: 3.35,
      per: ['ten', '#ebe8e0'],
      soclu: [0.42, '#a84f44', 'ten'],
      acop0: {t: '4', h: 2.35, mat: 'tab', c: '#bfc3c5', ov: 0.55, pazie: '#5b3928'},
      lat: {
        // Fațada spre stradă (d = -13.0)
        2: {
          goluri: [
            [1.6, 3.0, 1.0, 2.25, {c: '#e8e8e4'}],
            [6.4, 8.0, 1.0, 2.25, {c: '#e8e8e4'}],
            [11.0, 12.6, 1.0, 2.25, {c: '#e8e8e4'}],
            [13.4, 14.8, 0.42, 2.45, {c: '#d8d8d4'}, 'u']
          ],
          cutii: [
            [14.1, 2.7, 0.55, 1.15, 0.06, 0.6, 'tab', '#9e382e']
          ]
        }
      }
    },
    // Hala albă lungă din fundalul poza_5997.jpg (mai la NE, pe stânga)
    {
      id: 'hala_nord_atelier',
      R: [18.0, 38.0, -20.5, -12.2],
      H: 4.5,
      per: ['tab', '#eceee9'],
      soclu: [0.35, '#8c8f92', 'bet'],
      acop0: {t: 'sopron', jos: 2, h: 0.9, mat: 'tab', c: '#c8ccce', ov: 0.35}
    },
    // Hala industrială gri-deschis din dreapta (poza_5998.jpg, înloc b[8347])
    {
      id: 'hala_8347',
      R: [7.5, 32.0, 12.2, 22.8],
      H: 6.2,
      per: ['tab', '#c5c9cc'],
      soclu: [0.5, '#82868a', 'bet'],
      acop0: {t: '2', h: 1.8, mat: 'tab', c: '#a6abb0', ax: 's', ov: 0.35}
    }
  ],
  garduri: [
    // Gard de beton + plasă închisă pe dreapta (poza_5998.jpg)
    {
      t: 'zid',
      h: 2.0,
      c: '#999286',
      cap: '#6f6a61',
      soclu: [0.2, '#7c766b'],
      stalpi: [0.11, 2.1, '#8c867b'],
      pas: 2.4,
      p: [[-4.0, 9.8], [10.0, 9.8]]
    },
    {
      t: 'mesh',
      h: 1.9,
      c: '#44372f',
      soclu: [0.25, '#847e73'],
      stalpi: [0.09, 2.0, '#7c766c'],
      pas: 2.5,
      p: [[10.0, 9.8], [26.0, 9.8]]
    },
    {
      t: 'zid',
      h: 2.0,
      c: '#968f83',
      cap: '#6f6a61',
      soclu: [0.2, '#7c766b'],
      stalpi: [0.11, 2.1, '#8c867b'],
      pas: 2.4,
      p: [[26.0, 9.8], [38.0, 9.8]]
    }
  ],
  obiecte: [
    // Mașini parcate în fața atelierului alb (poza_5998.jpg)
    ['furgon', 7.2, -9.2, 85, 1.0, 0.02, '#f0f0ec'],
    ['clio', 2.4, -7.8, 92, 1.0, 0.02, '#1f2328'],
    ['hatch', -1.8, -8.5, 95, 1.0, 0.02, '#7d6e60'],
    ['sedan', -6.8, -9.2, 80, 1.0, 0.02, '#22262b'],
    ['pubela', -4.2, -10.8, 0, 1.0, 0, '#1e5aa8'],
    // Șirul de mașini parcate oblic lângă hala albă (poza_5997.jpg)
    ['sedan', 16.5, -7.2, 48, 1.0, 0.02, '#1b1d20'],
    ['hatch', 20.5, -7.4, 48, 1.0, 0.02, '#e6e8ea'],
    ['clio', 24.4, -7.4, 48, 1.0, 0.02, '#8d9296'],
    ['break_', 28.6, -7.5, 48, 1.0, 0.02, '#2c3e58'],
    ['hatch', 32.8, -7.6, 48, 1.0, 0.02, '#a32420'],
    // Tufișuri de-a lungul gardului din dreapta
    ['tufis', 1.2, 8.2, 40, 1.25, 0],
    ['tufis', 14.0, 8.4, 120, 1.15, 0],
    ['tufis', 29.5, 8.2, 20, 1.3, 0]
  ],
  pomi: [
    [5, -8.8, -16.0, 96, 0],
    [4, 14.5, -14.8, 108, 0],
    [5, -2.5, 12.2, 92, 0],
    [4, 34.5, 11.8, 104, 0]
  ],
  anume({z, K, S, hex}) {
    // Două silozuri cilindrice care se văd peste acoperișul halei din dreapta (poza_5998.jpg)
    for (const [s, d, r, h] of [[24.5, 25.0, 2.3, 8.8], [29.8, 25.4, 2.3, 8.2]]) {
      const p = K.la(s, d);
      z.strung(p[0], p[1], [[r, 0], [r, h], [0.2, h + 1.35], [0, h + 1.38]], 14, S.TABLA, hex('#b6bdc2'));
    }
  }
};

// 5. Segment rural cu taluz, desișuri de arbuști și resturi de gard din beton (poza_5944.jpg, poza_5934.jpg, poza_6330.jpg)
// R[1219] (w=4.2m) trece pe la d=-1.0..0.6 — totul rămâne la d >= 4.6 sau d <= -5.2
const svg_drum_vest = {
  id: 'svg_drum_vest',
  o: [-484.4, 689.2],
  az: 137.5,
  goleste: [
    R(-36, 36, 4.6, 20),
    R(-36, 36, -20, -5.2)
  ],
  sol: [
    {m: 'pamant', h: 0.11, c: '#a29274', p: R(-34, 34, 4.6, 7.6)},
    {m: 'iarba', h: 0.12, p: R(-34, 34, 7.6, 18.0)},
    {m: 'iarba', h: 0.12, p: R(-34, 34, -18.0, -5.4)}
  ],
  garduri: [
    // Resturi de gard vechi din plăci de beton parțial ascunse în vegetație
    {
      t: 'zid',
      h: 1.9,
      c: '#8d887d',
      cap: '#6a665d',
      soclu: [0.18, '#736f65'],
      stalpi: [0.10, 2.0, '#7d786e'],
      pas: 2.5,
      p: [[-26.0, -10.5], [-4.0, -10.5]]
    }
  ],
  obiecte: [
    // Bornă kilometrică pe marginea taluzului drept (poza_6078.jpg)
    ['borna', 6.5, 5.2, 0, 1.0, 0],
    // Desișuri dese de arbuști pe ambele laturi
    ['tufis', -24.0, 7.8, 15, 1.35, 0],
    ['tufis', -16.5, 8.2, 95, 1.5, 0],
    ['tufis', -8.0, 7.4, 45, 1.3, 0],
    ['tufis', 1.5, 8.0, 130, 1.45, 0],
    ['tufis', 12.5, 7.6, 70, 1.35, 0],
    ['tufis', 22.0, 8.6, 160, 1.5, 0],
    ['tufis', -22.0, -7.8, 30, 1.4, 0],
    ['tufis', -12.5, -8.4, 110, 1.55, 0],
    ['tufis', -3.0, -7.6, 60, 1.3, 0],
    ['tufis', 8.5, -8.2, 145, 1.45, 0],
    ['tufis', 19.0, -7.8, 85, 1.35, 0],
    ['tufis_alb', 15.0, -9.6, 20, 1.15, 0]
  ],
  pomi: [
    [4, -20.0, 11.8, 92, 0],
    [5, -5.5, 12.6, 104, 0],
    [4, 10.5, 11.5, 90, 0],
    [5, 25.0, 12.2, 108, 0],
    [4, -18.0, -12.2, 98, 0],
    [5, 2.0, -11.8, 102, 0],
    [4, 16.5, -12.5, 94, 0]
  ],
  anume({z, K, S, hex}) {
    // Taluz mic de pământ cu iarbă uscată pe partea dreaptă (poza_5944.jpg / poza_6078.jpg)
    const movila = [
      [-14.0, 14.5, 2.6, 7.0],
      [-4.0, 15.2, 3.2, 8.2],
      [6.5, 14.8, 2.4, 6.8]
    ];
    for (const [s, d, h, r] of movila) {
      const p = K.la(s, d);
      z.strung(p[0], p[1], [[r, 0], [r * 0.72, h * 0.55], [r * 0.35, h * 0.92], [0, h]], 10, S.CURTE, hex('#96825b'));
    }
  }
};

export const sudVestGara = [
  svg_casa_gara,
  svg_balinex,
  svg_depozit_nord,
  svg_atelier_sud,
  svg_drum_vest
];
