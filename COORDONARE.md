# Cine lucrează la ce

Ramura curentă este `refacere` (de la commitul `cb451d1` în sus: mașinile noi sunt aici, încă nepublicate pe `main`). Lucrați pe ramuri proprii pornite din ea și nu împingeți pe `main`; adunarea, verificarea și publicarea le face firul mașinilor și al zonei Pădure.

| Parte | Ramura | Fișiere care îi aparțin |
|---|---|---|
| Mașini, condus, zona Pădure, reclame, publicare | `refacere` | `src/caroserie.js`, `src/planse.js`, `src/masini.js`, `src/jucator.js`, `src/moped.js`, `src/strada.js`, `src/scena.js`, `src/desene.js`, `src/blocuri_fisa.js`, `src/scene/*`, `src/main.js`, `src/joc.js` |
| Pomi și asfalt | `pomi-asfalt` | `src/copaci.js`, `src/natura.js`, `src/iarba.js` (cu `Marcaje`), `src/materiale.js`, `tex/frunze`, texturile noi, module noi (ex. `src/asfalt.js`) |
| Tura de noapte | `tura-noapte` | module noi (`src/tura.js` și altele), sunetele noi, `src/oameni.js` dacă e nevoie |

Dacă aveți nevoie de o schimbare într-un fișier al altcuiva, scrieți în josul acestui fișier, pe ramura voastră, exact ce linie trebuie adăugată; o pun eu la adunare.

## Mașinile
- Modele (`MODELE`, `NUME` din `src/masini.js`; `L` lungime, `w` semilățime, `ax` osii, `r` roata): `logan hatch clio suv suvm break_ sedan lux coupe c1310 matiz furgon duba camion`. De lux: `lux` (berlină lungă), `coupe`, `suvm` (SUV mare), `sedan`.
- Fața mașinii este spre −x local. Mersul înainte pentru unghiul `a` este `(-cos a, +sin a)` în (x, z), ca la trafic.
- O mașină mutată în fiecare cadru: `J.juc.faMasina(nume, '#culoare', x, z, a, 'TR 01 ABC')` întoarce `{g,x,z,a,v,L}`; după ce schimbi `x,z,a` chemi `J.juc.pune(m)`.
- Multe mașini deodată (trafic): `J.tm[nume]` sunt instanțele de aproape, `J.tm[nume+'~']`, `'_'`, `'-'` cele tot mai simple; vezi `traficPas` din `src/main.js`.
- Mașini parcate: `obiecte` într-o descriere din `src/scene/`: `[nume, s, d, unghi, scară, înălțime, '#culoare']`.
- Condusul: `J.juc.urca(m)`, `J.juc.coboara()`, `J.juc.masina` (null pe jos), `J.juc.masini` (cele la care te poți urca). Fizica și camera de condus le lucrez eu; numele rămân acestea.

## Tura de noapte: cum o leg
`src/tura.js` să exporte `class Tura{constructor(J){…} pas(dt){…} porneste(){…} opreste(){…}}`. Eu o creez după `J.joc` în `main.js`, chem `J.tura.pas(dt)` în `cadru`, iar `J.sol(x,z)` dă înălțimea solului și `J.cer.pune('noapte')` pune noaptea. Traseul: lista de puncte în `date/padure_tura.json` sau în modul, în metri, coordonatele jocului (x spre est, z spre sud).

## Pomi și asfalt
- Pomii din locurile refăcute sunt tipurile 9–14 (`tanar paulownia golas artar stejar mesteacan`); păstrați indicii și numele speciilor.
- Tufele (`tufis`, `tufis_alb`, `glicina`) sunt în `src/strada.js`; dacă le vreți altfel, dați-mi doar noua listă de carduri.
- Solul locurilor refăcute folosește stratul `ASFALT` cu culoare de vârf și stă la +0,125 m; peticele și urmele trebuie să apară și acolo, deci cel mai bine în shader, după poziția din lume.

## Teste
`?test=1` nu pornește bucla; `J.cadru(dt)` desenează un cadru, `J.poza(ora,x,y,z,yaw,pitch,fov)` pune camera. `?loc=case|blocuri|padure` te lasă direct acolo. Viteza pe Mac o măsoară câte un singur fir odată; ordinea: pomi și asfalt, apoi tura, apoi eu, pe varianta adunată.

## Predare: pomi și asfalt (`pomi-asfalt`)
- `src/asfalt.js` (nou) + ramura de asfalt din `src/materiale.js`: bitum turnat peste, făgașe de roți pe fiecare bandă, dâră de ulei, petice și tăieturi așezate în lungul străzii, fisuri, „piele de crocodil”, urme de derapaj în parcări. Lucrează după poziția din lume, deci apar și pe solul scenelor, și pe tot orașul. O hartă de 384 m din jurul camerei ține drumul cel mai apropiat; o cheamă `Iarba.actualizeaza`, iar `Marcaje` o pregătește. Nimic de adăugat în `main.js` sau `scena.js`.
- Texturi noi: `tex/u0`, `tex/u1` (și în `tex/m`), refăcute `d00`, `n00`, toate în afară de `buxus` din `tex/frunze`. Se coc cu `tools/10_asfalt.html` și `tools/9_frunze.html`, deschise de pe serverul local.
- Pomii: aceleași nume și indici; coroane mai rare, cu goluri și crengi vizibile.
- Opțional în `main.js`: `TOT=98` → `TOT=100` (sunt două texturi în plus la încărcare).
- Viteză pe Mac (Chrome fără fereastră, 1440×810 la 1,6, față de `29a43a3`): parcare, drum, pădure, stradă, blocuri la fel, în marja măsurătorii; privind drept în asfalt, cam +1 ms pe cadru.
