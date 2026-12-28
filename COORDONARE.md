# Cine lucrează la ce

Ramura curentă este `refacere` (de la commitul `cb451d1` în sus: mașinile noi sunt aici, încă nepublicate pe `main`). Lucrați pe ramuri proprii pornite din ea și nu împingeți pe `main`; adunarea, verificarea și publicarea le face firul mașinilor și al zonei Pădure.

| Parte | Ramura | Fișiere care îi aparțin |
|---|---|---|
| Mașini, condus, reclame, adunare și publicare | `refacere` | `src/caroserie.js`, `src/planse.js`, `src/masini.js`, `src/jucator.js`, `src/moped.js`, `src/strada.js`, `src/scena.js`, `src/desene.js`, `src/blocuri_fisa.js`, `src/scene/case.js`, `blocuri.js`, `padure.js`, `src/main.js`, `src/joc.js` |
| Pomi și asfalt | `pomi-asfalt` | `src/copaci.js`, `src/natura.js`, `src/iarba.js` (cu `Marcaje`), `src/materiale.js`, `tex/frunze`, texturile noi, module noi (ex. `src/asfalt.js`) |
| Clădirile de la Pădure | `padure-cladiri` | `src/scene/padure_cladiri.js`, plus restaurantul de piatră din `src/scene/padure.js` (doar `cladiri`, `anume`, `firme`), `src/desene_padure.js` pentru firme |
| Parcările și terenurile de la Pădure | `padure-teren` | `src/scene/padure_teren.js`, module noi de mobilier |
| Tura de noapte | `tura-noapte` | module noi (`src/tura.js` și altele), sunetele noi, `src/oameni.js` dacă e nevoie |

Dacă aveți nevoie de o schimbare într-un fișier al altcuiva, scrieți în josul acestui fișier, pe ramura voastră, exact ce linie trebuie adăugată; o pun eu la adunare.

## Mașinile
- Modele (`MODELE`, `NUME` din `src/masini.js`; `L` lungime, `w` semilățime, `ax` osii, `r` roata): `logan hatch clio suv suvm break_ sedan lux coupe c1310 matiz furgon duba camion`. De lux: `lux` (berlină lungă), `coupe`, `suvm` (SUV mare), `sedan`.
- Fața mașinii este spre −x local. Mersul înainte pentru unghiul `a` este `(-cos a, +sin a)` în (x, z), ca la trafic.
- O mașină mutată în fiecare cadru: `J.juc.faMasina(nume, '#culoare', x, z, a, 'TR 01 ABC')` întoarce `{g,x,z,a,v,L}`; după ce schimbi `x,z,a` chemi `J.juc.pune(m)`.
- Multe mașini deodată (trafic): `J.tm[nume]` sunt instanțele de aproape, `J.tm[nume+'~']`, `'_'`, `'-'` cele tot mai simple; vezi `traficPas` din `src/main.js`.
- **Lumini, o mașină făcută cu `faMasina`**: `J.juc.lumini(m, 0)` stinse, `1` faruri și stopuri aprinse, `2` aprinse și frână. Mașina condusă de jucător le pune singură și luminează drumul.
- **Mașini multe, mișcate de voi**: puneți în `J.masiniVii` obiecte `{vie:1, m:'lux', x, z, y, a, cul:new THREE.Color('#101114'), frana:false, stins:false}` și schimbați-le `x, z, a, y, frana` în fiecare cadru. Le desenează `J.punTrafic` prin aceleași instanțe `J.tm` (cel mult 40 în plus, pe toate modelele). Noaptea au farurile aprinse singure, stopurile după `frana`, iar cele mai apropiate patru mașini din tot orașul luminează și asfaltul. `stins:true` le ține stinse. Jucătorul se lovește de ele fără să faceți nimic.
- Culoarea cu lumini, dacă folosiți instanțe proprii: `cuLumini(culoare, 0|1|2)` din `src/masini.js`, dată la `setColorAt`.
- Fizica de condus: `conduce(m, dt, volan, gaz, frânaDeMână, oras, obstacole)` din `src/condus.js`; merge și pentru o mașină condusă de calculator, dacă `m` are `{n:'lux', x, z, a}`.
- Mașini parcate: `obiecte` într-o descriere din `src/scene/`: `[nume, s, d, unghi, scară, înălțime, '#culoare']`.
- Condusul: `J.juc.urca(m)`, `J.juc.coboara()`, `J.juc.masina` (null pe jos), `J.juc.masini` (cele la care te poți urca). Fizica și camera de condus le lucrez eu; numele rămân acestea.

## Tura de noapte: cum o leg
`src/tura.js` să exporte `class Tura{constructor(J){…} pas(dt){…} porneste(){…} opreste(){…}}`. Eu o creez după `J.joc` în `main.js`, chem `J.tura.pas(dt)` în `cadru`, iar `J.sol(x,z)` dă înălțimea solului și `J.cer.pune('noapte')` pune noaptea. Traseul: lista de puncte în `date/padure_tura.json` sau în modul, în metri, coordonatele jocului (x spre est, z spre sud).

## Pomi și asfalt
- Pomii din locurile refăcute sunt tipurile 9–14 (`tanar paulownia golas artar stejar mesteacan`); păstrați indicii și numele speciilor.
- Tufele (`tufis`, `tufis_alb`, `glicina`) sunt în `src/strada.js`; dacă le vreți altfel, dați-mi doar noua listă de carduri.
- Solul locurilor refăcute folosește stratul `ASFALT` cu culoare de vârf și stă la +0,125 m; peticele și urmele trebuie să apară și acolo, deci cel mai bine în shader, după poziția din lume.

## Descrierile de loc (`src/scene/*.js`)
Fiecare fișier exportă un obiect citit de `src/scena.js`; exemple complete: `case.js`, `blocuri.js`, `padure.js`. Coordonate locale `s` (înainte) și `d` (dreapta) față de `o`, cu azimutul `az`. Pentru cele două fișiere noi `az` e 0, deci s = nord, d = est: `x=571.1+d`, `z=-965.3-s`.
- `goleste`: poligoane din care dispar pomii, gardurile, mașinile, trecerile și marcajele puse automat. Obligatorii și pentru ca `sol` să se simtă la mers.
- `inloc`: indici din `data/oras.json` câmpul `b` care nu se mai ridică automat; `schimba:{index:{câmp:valoare}}` doar îi modifică.
- `cladiri`: `{id, R:[s0,s1,d0,d1] sau P:[[s,d]…], cadru:[s,d,grade], H, per:[material,culoare], soclu, acop:[{t:'4'|'2'|'tesit'|'sopron'|'terasa', ax:'s'|'d', mat, c, h, ov}], lat:{0..3:{goluri:[[u0,u1,y0,y1,{c,canat,ad,arc,vit},'u' pentru ușă]], cutii, per, fara}}}`. Cu `R`, latura 0 privește spre −s, 1 spre +d, 2 spre +s, 3 spre −d. Poligonul `P` se dă în același sens ca `[(s0,d0),(s0,d1),(s1,d1),(s1,d0)]`.
- `sol`: `{m:'asfalt'|'asfalt_vechi'|'beton'|'pamant'|'iarba'|'pavele'|'pietris', h, p, bord, c}`; `h` în metri peste zero, drumul orașului e la 0, trotuarele la 0,13. Suprafețele suprapuse trebuie să difere cu cel puțin 1 cm.
- `linii`: `[s0,d0,s1,d1,lățime,culoare,înălțime]`; `hl` e înălțimea implicită.
- `garduri`, `pomi`, `obiecte`, `fire`, `firme`, `anume({z,det,Z,K,S,…})` pentru geometrie proprie: vezi exemplele.
- Mașinile parcate din zona Pădure le pune tura de noapte seara; ziua lăsați câteva în `obiecte`.

## Teste
`?test=1` nu pornește bucla; `J.cadru(dt)` desenează un cadru, `J.poza(ora,x,y,z,yaw,pitch,fov)` pune camera. `?loc=case|blocuri|padure` te lasă direct acolo. Viteza pe Mac o măsoară câte un singur fir odată; ordinea: pomi și asfalt, apoi tura, apoi eu, pe varianta adunată.

## Datele circuitului
`tools/fise/padure.json`: `circuit` (axa, dus, intoarcere, intors), `obiecte`, `marcaje`, `parcari`, `terenuri`, `vegetatie`, `garduri`, `cladiri_detaliu`, în metri, coordonatele jocului. Clădirea 2102 e scoasă din carosabil pe ramura `padure-teren`, care ridică și cele două cabane vișinii ([445,-842.3] și [463,-839.9]); `padure-cladiri` nu le mai face.

## Tura de noapte: liniile de legat (ramura `tura-noapte`)
Module noi: `src/tura.js` (clasa `Tura`) și `src/tura_date.js` (benzile, mașinile parcate, grupurile de tineri). Nu am schimbat niciun fișier al altcuiva. În `src/main.js`:
1. la importuri: `import {Tura} from './tura.js';`
2. imediat după `const joc=J.joc=new Joc(J);`: `J.tura=new Tura(J);`
3. în `cadru`, imediat după `if(J.pornit)joc.pas(dt);`: `J.tura.pas(dt);` (după `J.punTrafic()`, fiindcă citește ce faruri sunt deja date)
4. în `go.onclick`: `await joc.porneste(!!q||P.has('tura'));if(P.has('tura'))J.tura.porneste();` (linkul `?tura=1` pornește direct tura)
5. în `traficPas`, ca traficul obișnuit să nu intre în mașinile din tură: în lista `ob`, după `...T.filter(…).map(…)`, adaugă `,...J.masiniVii.map(o=>[o.x,o.z,2.5])`

Ce face: butonul „Tura de noapte” din bara de jos trece jocul în noapte, îți dă o mașină la alegere pe Dunării și pune ținta pe rând sus la Pădure și înapoi în oraș. `J.masiniVii` ține cele 0–3 mașini de pe ocol și, noaptea, pe cele parcate cu farurile aprinse; nu se mai golește la `opreste()`. H claxonează, R oprește muzica din mașină.

De știut la adunare:
- Benzile din parcarea de sus (`TRASEU` în `tura_date.js`) ocolesc șase locuri din rândul din mijloc (s de la 10 la −6,5 în cadrul din `padure.js`), camionul și restaurantul. Dacă se mută ceva acolo, ele se schimbă în `tura_date.js`.
- Mașinile parcate la întâmplare care intră pe bandă sunt împinse cu două roți pe trotuar (`elibereaza`), pentru că pe Ion Creangă traficul trecea prin ele.
- Clădirea 2102 e rezolvată pe ramura `padure-teren`.

## Predare: pomi și asfalt (`pomi-asfalt`)
- `src/asfalt.js` (nou) + ramura de asfalt din `src/materiale.js`: bitum turnat peste, făgașe de roți pe fiecare bandă, dâră de ulei, petice și tăieturi așezate în lungul străzii, fisuri, „piele de crocodil”, urme de derapaj în parcări. Lucrează după poziția din lume, deci apar și pe solul scenelor, și pe tot orașul. O hartă de 384 m din jurul camerei ține drumul cel mai apropiat; o cheamă `Iarba.actualizeaza`, iar `Marcaje` o pregătește. Nimic de adăugat în `main.js` sau `scena.js`.
- Texturi noi: `tex/u0`, `tex/u1` (și în `tex/m`), refăcute `d00`, `n00`, toate în afară de `buxus` din `tex/frunze`. Se coc cu `tools/10_asfalt.html` și `tools/9_frunze.html`, deschise de pe serverul local.
- Pomii: aceleași nume și indici; coroane mai rare, cu goluri și crengi vizibile.
- Opțional în `main.js`: `TOT=98` → `TOT=100` (sunt două texturi în plus la încărcare).
- Viteză pe Mac (Chrome fără fereastră, 1440×810 la 1,6, față de `29a43a3`): parcare, drum, pădure, stradă, blocuri la fel, în marja măsurătorii; privind drept în asfalt, cam +1 ms pe cadru.

- Clădirea 2102 stă pe sensul de întoarcere până o mută ramura `padure-cladiri`.

## Clădirile de la Pădure (ramura `padure-cladiri`)
Module noi: `src/scene/padure_cladiri.js` (toate clădirile, gardurile și firmele lipite de ele), `src/padure_piese.js` (învelitori curbe, contraforturi, lambriu, franjuri), `src/desene_padure.js` (firme), `src/piatra.js` și `tex/padure/` (piatră, bolovani, șindrilă, făcute de `tools/10_piatra.py`).

Schimbări în fișierele altora, deja făcute pe ramură:
- `src/desene.js`: `txt` e exportată, plus `export const DESENE=D;`.
- `src/scena.js`: importă `desene_padure.js` și ia piatra și șindrila din `piatra.js`; câmpul nou `lumini` dintr-o descriere aprinde lumini noaptea; `sem` la o fereastră îi alege camera (`.503`, `.663` sunt luminate).
- `src/strada.js`: obiectul `lumina` intră la lumini și nu se desenează.
- `src/materiale.js`: ferestrele de scenă între 1,2 și 1,3 m lățime au și ele cameră în spate.
- `src/scene/padure.js`: am scos clădirile, `anume`, medalionul, `inloc`, `faraFirme` și `schimba`; panoul camionului a rămas.

De știut: media reală a texturii VOPSEA e .28, iar a lui TIGLA2 (.15,.11,.08), nu cât scrie în `MEDIE` din `scena.js`; de aceea culorile din modulul meu trec prin `V()` și `tigla()`. Robotul găsește un pom pe un drum la [585,2, −992,7], din lista de pomi din `padure.js`.

## Parcările și terenurile de la Pădure (ramura `padure-teren`)
Module noi: `src/scene/padure_teren.js` (descrierea), `src/padure_teren.js` (garduri de plasă, terenuri, semne, cabane, pod, foișor), `src/padure_mobilier.js` (felinare cu globuri, nocturne, bănci), `src/scene/padure_sol.js` și `data/padure_tura.json` (scrise de `tools/10_padure.py`, nu de mână). Ce am schimbat în fișierele altora, toate deja pe ramură:
1. `src/scena.js`, începutul lui `pregateste`: `for(const q of SCENE)q.harta?.(D);`, ca un loc să poată da altă formă dalelor hărții; iar `anume` primește și `scene,ies,csm`.
2. `src/strada.js`, importuri: `import {mobilierPadure,LUMINI} from './padure_mobilier.js';`; după `mobilierScene(nou);`: `mobilierPadure(nou);`.
3. `src/strada.js`, lista luminilor de noapte, după ramura `stalp`/`lampa`: `else for(const [e,y,f,t] of LUMINI[o.t]||[])F.push([o.x+e*cos+f*sin,y,o.z-e*sin+f*cos,t])`; iar înainte de `pun(this.inst[o.t+'_']…`, becurile `bec` pentru `LUMINI[o.t]`.
4. `src/strada.js`, firele puse automat: dispare toată deschiderea dintre doi stâlpi dacă atinge un loc refăcut, nu numai bucata din el, altfel rămâneau capete în aer.
5. `src/oras.js`: cercul în care bordura e roșu cu alb cuprinde acum toată zona, de la intrare până la lac.
6. `src/materiale.js`: lămpile au două feluri noi, 3 (stradală alb rece) și 4 (glob alb rece), în `puneFelinare` și în shader; `src/strada.js` are becul `bec_r` pentru ele. Felurile 1 și 2 au rămas la fel. La parcările de la Pădure toate lămpile dau alb rece, cum a spus Tavi.
7. `src/scene/padure.js`: un pom mutat cu 2 m spre nord, fiindcă stătea pe drumul de la hotel. În `padure_teren.js` nu mai e nicio mașină parcată; le pune tura.

Clădirea 2102 e scoasă de aici, iar cele două cabane vișinii sunt făcute în `src/padure_teren.js`; nu mai trebuie mutată. Din rândul din mijloc al parcării de sus am scos din `parcare` locurile peste care trec benzile, la camionul de catering. Malul lacului, podul și insula nu se văd în nicio fotografie, deci forma lor e aleasă de noi.

## Pădure: mașinile, după oră (`tura-noapte`)
- Toate mașinile parcate vin din `src/tura.js`, prin `str.pe` (desen, umbre și ciocniri ca la orice mașină parcată): ziua 8, la apus 40%, noaptea toate locurile din `data/padure_tura.json` care nu ating circuitul sau alt obiect. Merge și fără tura pornită; la fel tinerii și boxele, noaptea.
- 0–3 mașini fac ocolul întreg mereu, zi și noapte, în locul celor 13 de dinainte. Două mașini care se așteaptă una pe alta: după 4 s trece pe lângă, după 10 s merge oricum.
- Un test care vrea parcările goale pune `J.tura.stari.noapte=[]`, `J.tura.aprinse=[]`, `J.tura.ora=''`.

## Predare pentru restul orașului (citește întâi asta)
**Ce există.** Motorul de locuri `src/scena.js` ridică din descrieri (`src/scene/*.js`) clădiri cu goluri, garduri, suprafețe, marcaje, firme, coliziuni și înălțimi la mers. Mașinile (`caroserie.js`, `planse.js`), condusul (`condus.js`), pomii și asfaltul (`copaci.js`, `asfalt.js`) sunt gata pentru tot orașul și nu se refac pe stradă.

**Cum se adaugă o stradă.**
1. O fișă JSON: clădiri după id-ul din `data/oras.json`, cu etaje, acoperiș, culori, goluri pe laturi, garduri, firme, pomi. Pozele se privesc, nu se copiază; distanțele vin din hartă.
2. `src/scene/<strada>.js` după modelul `case.js`, plus importul și intrarea în `SCENE` din `scena.js`. Id-urile refăcute merg în `inloc`.
3. Firme noi într-un `src/desene_<zona>.js`; piese noi într-un modul propriu. Un fir, o ramură, fișierele lui.
4. Fiecare fir aduce `refacere` în ramura lui înainte de predare și scrie aici, în jos, doar ce a schimbat în fișierele altora.

**Ce verifică roboții** (`lucru/teste`, folderul comun): `robot.mjs` pomi, garduri și clădiri pe drum, repere acoperite; `ciocn.mjs` pereții; `circuit.mjs` și `tura.mjs` conduc un traseu și spun unde se lovesc și de ce; `joaca2.mjs` povestea cap-coadă (`FARA=1` fără capturi). `J.traficPas(dt)` și `J.tura.pas(dt)` mișcă lumea fără să deseneze.

**Viteza pe Mac.** Se măsoară pe versiunea publicată într-un subfolder `proba/` de pe `main`, care dispare la publicarea următoare.

**Cât a durat Pădurea.** 26 decembrie, 02:08–03:00 UTC, cam 50 de minute de la cerere la publicare, cu cinci fire în paralel; în timpul acesta s-au făcut și mașinile, condusul, pomii și asfaltul, care nu se mai repetă.


## Centrul pietonal vechi (`centru-pietonal`)
Sistemul de coordonate: `loc(s,q)` din `src/vitrina.js`; s de la Ion Creangă (0) la capătul dinspre București (830), q>0 spre Dunării, q<0 spre blocuri. Planul e măsurat din fotografii îndreptate; nu s-a preluat nicio textură din ele.
- `src/pavaj.js`: planul mozaicului (lanțuri, noduri, medalioane), copt într-o singură textură. `src/vitrina.js`: rondouri, pergole, bănci, felinare, fântâna în ax.
- `src/front.js` (nou): fațadele. `corp[id]` are întâietate față de fișe și de `special`: 5492, 7643, 7649, 7653, 7679, 7770, 7774, 7775, 7776, 1358. Nu li se fac fișe.

Schimbat în fișiere comune: `materiale.js` (figurile din pavaj vin din `tPavaj`; felul 2 de lampă are 105 în loc de 60), `oras.js` (importă `front.js`, `corp[i]` înainte de `special`), `fatade.js` (travee noi r, o, P; opțiunea `centuri`; contururi rotunjite la balcoane), `crinuri.js` (exportă `geam`, `curge`; fără `corp[7649]`), `joc.js` (`LOC.gica`, `LOC.penny`), `iarba.js` (iarba din rondouri e mai scurtă).
Verificare: `lucru/teste/centru.mjs` merge pe ax și caută dacă se ajunge la nea Gică, Penny și fântână.

## Restul orașului (`refacere`)
- `data/fise.json` se face din fișele pe clădire: `python3 tools/11_fise.py <folderul comun>/date/fise`, apoi **obligatoriu** `python3 tools/12_garduri.py` (gardurile din golurile dintre case). Id-ul e indicele din `data/oras.json`.
- `src/fise.js` leagă fișele de hartă (tip, etaje, garduri, pomi) și ridică fațadele caselor; `src/blocuri.js` ridică blocurile; `src/garduri.js` desenează gardurile. O clădire fără fișă ia aspectul de la vecinii la cel mult 260 m.
- Chei în plus la blocuri: `acc` parapete sub ferestre, `bal` parapetul balcoanelor, `pet` izolații pe apartamente, `car` cărămidă, `cap` capătul, `dungi` brâie, `eav` streașină, `soc` parter, `romb`. La `fel: bloc`, `et` numără etajele de deasupra parterului; la celelalte, nivelurile cu tot cu parter.
- Ordinea la desenat: `corp[id]` (centrul), apoi clădirile speciale, apoi fișele.
- `src/repere_oras.js`: clădiri cunoscute refăcute cu goluri adevărate (`corp[6706]` BCR, `corp[6705]` vila de lângă, `aripa` pentru Finanțe) și `curata(D)`, care scoate pomii din fața lor. `travee()` ridică orice fațadă dintr-o listă de travee cu goluri. Sf. Apostoli și Catedrala sunt în `src/repere.js`.

## Spitalul, țiglele vechi și frunzele (ramura `spital-tigle-frunze`)
- `src/spital.js` (nou): `corp[3863]` lama spitalului, `3855` corpul nou cu platforma, `3861`, `3859` Casa de Pensii, `3862` pavilionul de la Dunării, `3865` cabina de la poartă. `src/scene/spital.js`: taxiurile, chioșcul cu țiglă, Hey Doner, gardurile și pomii; `src/desene_spital.js`: firmele. Locul se adaugă în `scena.js` pe un rând separat, `SCENE.push(spital)`, ca să nu se ciocnească la unire.
- `S.TIGLA_V` (stratul 17 cu fracție .25) e țigla veche: culoarea dată e cea văzută în poză, nu un multiplicator. `mat: tigla` din fișe și casele fără fișă o primesc singure; `patruApe` îi pune olane pe coamă și pe muchii. `S.TIGLA` și `S.TIGLA2` au rămas pentru acoperișuri noi și tablă tip țiglă.
- Frunze: `indoaie()` din `copaci.js` frânge cartonașele numai la treapta apropiată. Cine are nevoie de geometria plată (tufe, garduri vii) ia `nat.tipuri[n].near[1].plat`, nu `.geometry`.

- Terenuri goale: `TEREN_GOL` din `src/fise.js` scoate 16 case din hartă pe care fotografiile le arată ca teren gol. Rămâne gardul din fișă și, unde se văd, câțiva pomi. Rămase neatinse: 7669 (parcul de distracții de la Dunării, spre centru) și cele unde casa poate fi ascunsă de copaci.

## Strada București după fotografii (ramura `orasul-dupa-poze`)
- `tools/13_gradini.py` schimbă `data/oras.json` pe loc: trotuar lipit de bordură, gard viu și pomi deși până la fațada blocurilor. Alte străzi se adaugă în lista `STRAZI`; cele făcute stau în cheia `gradini`. După o regenerare cu `2_harta_in_oras.py` se rulează din nou.
- `src/scene/iesire.js`, `src/desene_iesire.js`: parapetele de pe dig, clădirea neterminată, totemurile. `src/peco_magazin.js`: `corp[218]` și `corp[204]`, benzinăria Rompetrol.
- Totemul vechi de la Kaufland a ieșit din `repere.js` și `special.js`. Mașinile parcate de pe București sunt în `src/strada.js`.

## Memoria pe telefon și intersecția de la piață
- Pe telefon (`globalThis.USOR`, nivelul `mic`) pânzele și datele se eliberează după ce ajung în placa video: texturile noi trec prin `uita()` din `src/memorie.js`, iar plasele orașului prin `gata(1)`. Cine citește geometria în teste deschide jocul cu `&pastreaza=1`.
- `localStorage.stadiu` ține pasul încărcării; dacă pagina a murit la jumătate, `usor` pornește varianta ușoară.
- Intersecția Libertății cu Brâncoveanu: `corp[7772]` (P+2 cu lamele roșii), `latPiata` în `src/dunarii.js`, `lat0`/`lat1` la `bloc()` din `src/front.js` (laturi cu travee), mașinile parcate în `src/vitrina.js`. Pinul are textura lui, făcută de `tools/14_ace_pin.py`.

## Strada Libertății după fotografii (ramura `orasul-dupa-poze`)
- `tools/14_strazi_case.py` schimbă `data/oras.json` pe loc, după `13_gradini.py`: pomi mai deși pe străzile de case după `copaci.des` din fișă și parter locuit la 48 de blocuri fără niciun magazin cunoscut lângă ele (plus 1195 și 6513, schimbate de mână după poze).
- Mașinile parcate țin cont de `masini` din fișa străzii. Pe străzile înguste stau cu două roți pe bordură, iar traficul merge mai aproape de ax, deci `in_drum` din robot crește mult, intenționat; de urmărit rămâne `drum_blocat`.
- Fâșia de la bordură (`verge`) e pământ cu petice de iarbă în tot orașul.
- `src/scene/cimitir.js`: zidul, capelele (`corp` la anexele din cimitir), mormintele; tot acolo, insula cu pietriș de la Penny.

## Strada Dunării, în afara centrului, după fotografii (ramura `orasul-dupa-poze`)
- Ordinea scripturilor care schimbă `data/oras.json` pe loc: `13_gradini.py`, `14_strazi_case.py`, `15_dunarii.py` (acesta schimbă și `data/fise.json`: 10057 e bloc P+4). Fiecare ține minte în cheia `gradini` ce a făcut.
- `gv` are un al patrulea câmp opțional: 1 = plasă joasă cu stâlpi albi (`plasuta`) în loc de gard viu.
- `src/scene/dunarii_sud.js`: Petromar, vulcanizarea, spălătoria, vilele `corp[9524]` și `corp[9525]`. `src/scene/dunarii_nord.js`: locul de joacă, panourile, chioșcul, farmacia din colț. Semnele: `src/desene_dunarii.js`.

## Gara, autogara, Piața Peco (firul orașului)
- `src/scene/gara.js`: piața, castelul de apă, casa funerară, terasa din colț (`corp[7337]`), drumul de peste linii cu depozitul și poarta roșie. `gara()` din `src/repere.js` are doar culorile schimbate.
- `src/scene/autogara.js`: `corp[1421]` (blocul nou, conturul lui e schimbat în `harta`), `corp[1232]`, `corp[958]`, sălciile.
- `src/scene/peco.js`: `corp[3340]` (aprozar, haine), `corp[3442]` (vila neterminată), țarcul de reciclare, parcarea de la Turnu Măgurele.
- `tools/16_blocuri.py`: pomi, gard viu și plasă joasă în jurul blocurilor din cartiere; se rulează după 15.
- Piese comune schimbate: salcia (`src/copaci.js`) are șuvițe care atârnă; copertina de parcare (`src/strada.js`) e înclinată și mai înaltă; pomii puși de scene își păstrează specia (`src/scena.js`).

## 1 Mai și Kaufland–Lidl (firul orașului)
- `src/scene/unu_mai.js`: clinica din colț, `corp[1306]` și `corp[1311]` (Market 1 Mai, fast-food), Non Stop, clădirea de birouri cu oftalmologia, DNK, `corp[8709]` (garajele). Clădirea 8712 devine bloc P+4 în `harta`.
- `src/scene/kaufland.js`: reclamele, easybox-ul, casa 230, steagul Rompetrol. Halele din `src/special.js` au vitrine numai pe fața cu firma; Kaufland e tablă gri culcată.
- `fete()` din `src/scene/iesire.js` pune o firmă pe ambele fețe ale unui totem, citibilă din amândouă; `dublu` singur o arată în oglindă pe spate.

## Strada Alexandru Ghica (firul orașului)
`src/scene/ghica.js`: ITP Auto Papy, parcarea acoperită a hotelului Red Comfort cu spălătoria Jet-On, tinichigeria, Piese Auto cu Cuptorul și insula de la strada București. `tools/17_ghica.py` (o dată, după 16) așază pomii străzii: deși și mijlocii până la strada București, deloc după ea și deloc în fața Sălii Polivalente.

## Strada Cuza Vodă (firul orașului)
`src/scene/cuza.js`: terasa de la Horea (`corp[6125]`), clădirea galbenă și cea veche cu gratii de la Brâncoveanu (1384, 1385), casa cu turnulețe (1092, 1094), vila albă (1087), vila cu arcade (630, 631), casa din colțul cu 1 Decembrie (5947). `tools/18_cuza.py` (o dată, după 17): trecerile de pietoni și pomii mijlocii. Uneltele de cadru al străzii (`loc`, `doua`, `timpan`, `inel`) se importă din `src/scene/ghica.js`.
Tabla din `src/materiale.js` e mată: culorile de acoperiș din fișe se văd acum cum sunt scrise.

## Negru Vodă și Turnu Măgurele (`src/scene/negru_voda.js`, `tools/19_negru_voda.py`)
- Turnu Măgurele: scena `tm_crang` (pomi și gard viu mărit pe stânga șoselei, x -2070..-1670), `corp[3654]` (clădirea nouă cu lamele, în locul halei de sticlă), `tm_santier` (clădirea albă joasă, care lipsește din hartă), `tm_curte` (gardul maro).
- Negru Vodă: `corp` pentru 3549, 6754, 7563, 7843, 6889, 9308, 9335, 9286, 8805. Zidul pictat al școlii rămâne în `src/repere.js`; capătul dinspre Ion Creangă e mutat după poză.
- Scriptul 19 pune treceri de pietoni, micșorează pomii de pe Negru Vodă în afara x 60..460, z -60..460 și coboară 3533 și 3550 la un nivel.

## Mircea cel Bătrân și Viitorului (`src/scene/mircea.js`, `tools/20_mircea.py`)
- Mircea cel Bătrân: magazia cu fronton de OSB (`corp[2623]`), câmpul uscat dintre stradă și calea ferată (`mb_camp0..4`), depozitul cu rampă și spălătoria roșie (`corp[8311]`, `corp[8310]`), depozitul de legume (`corp[8288]`) și casa neterminată de vizavi (`corp[8290]`).
- Viitorului: hala albastră cu curtea de marmură (`corp[2618]`), halele gri (`corp[2616]`), centrala termică (`corp[6416]`), casa portocalie cu turn (`corp[6061]`), vila albă și casa cu romburi (`corp[4904]`, `corp[4906]`).
- Scriptul 20 (o dată, după 19) rărește și micșorează pomii celor două străzi. Felul și mărimea pomilor de stradă vin și din `data/fise.json`, cheia `s`.

## Horea, Cloșca și Crișan (`src/scene/horea.js`, `tools/21_horea.py`)
- Scenele `ho_capat` (casa de BCA și câmpul), `ho_rosu` (vila cu acoperiș frânt), `ho_portocalie`, `ho_sala` (sala galbenă, vila albă, iedera), `ho_gri` (clădirea gri, garajul, parcarea blocului), `ho_colt` (colțurile de la Negru Vodă), `ho_dantela` (casa cu pridvor). `corp`: 4739, 4281, 6102, 6259, 6261, 6289, 6288, 3100, 2911, 2869.
- Gardurile din `data/fise.json`, cheia `f`, se adaugă după ce scenele și-au golit locul, deci `goleste` nu le scoate; scriptul 21 le șterge din fișier.

## Agricultori (`src/scene/agricultori.js`, `tools/22_agricultori.py`)
- `ag_colt` (casa albă, `corp[431]`), `ag_poarta` (`corp[582]`), `ag_libertatii` (gardul bisericii și `corp[8977]`), `ag_caramida` (`corp[8992]`, `corp[9006]`, `corp[8994]`), `ag_umbra` (pomii mari de lângă bloc), `ag_magazie` (`corp[9017]`), `ag_curte` (`corp[8847]`), `ag_vila` (`corp[9124]`), `ag_roz`, `ag_siloz`, `ag_camp0..1` (stuful uscat de la capăt).
- În fotografiile de aici casele apar cu 1–4 m mai spre nord-est decât în hartă, deci unele contururi sunt mutate în `harta`.

## Ion Creangă (`src/scene/creanga.js`) și 1907 (`src/scene/o1907.js`), `tools/23_creanga_1907.py`
- `cr_pista0..11`: pista de biciclete de pe partea de răsărit, de la Alexandru Ghica la Dunării, întreruptă la intersecții. `cr_colt` (`corp[5076]`), `cr_rosu` (`corp[5482]`, `corp[5483]` și gardul roșu), `cr_vila` (`corp[6705]`, care înlocuiește varianta din `repere_oras.js`), `cr_sticla` (clădirea de sticlă, care lipsește din `data/oras.json`), `cr_zid0..1` (zidul școlii), `cr_terasa` (`corp[6806]`, magazinul mixt, poarta primăriei, clopotele de reciclare).
- `o_placi`, `o_tabla` (`corp[4540]`), `o_balcon` (`corp[3259]`), `o_crem` (`corp[3223]`), `o_atelier` (`corp[2755]`), `o_cauciuc`.
- La funcția `lat`, fața dinspre stradă este 3 pentru casele cu u negativ și 1 pentru cele cu u pozitiv.

## Tudor Vladimirescu (`src/scene/tudor.js`, `tools/24_tudor.py`)
- `tv_metal` (Metallic Group, în locul 5022 și 5028), `tv_rosie` (`corp[5003]`), `tv_fronton` (`corp[5035]`, `corp[5679]`), `tv_placi` (`corp[5554]`, `corp[5553]`, `corp[5572]`, `corp[5564]`), `tv_alb`, `tv_bovindou` (`corp[6651]`), `tv_galbena` (`corp[6506]`), `tv_habibi` (Habibi DNS, `corp[6684]`, `corp[6685]`), `tv_bloc` (parterul blocului 6513), `tv_curte`, `tv_gri` (`corp[6852]`, `corp[6851]`), `tv_alba` (`corp[6917]`, `corp[6862]`), `tv_hala` (`corp[7042]`).
- `timpan` din `ghica.js` desenează acum un singur triunghi; înainte făcea trepte care se vedeau sub streașină, la toate casele cu acoperiș în două ape.

## Interfața Alexandria Simulator (ramura `interfata`)
- Fonturi: `Titlu` (Archivo lat 116, 600–800) și `Text` (Archivo, 400–700), în `font/`, numai cu semnele folosite în română. Culorile stau în `:root` din `stil.css`: albastru `--alba` = locuri (plăcuțe de stradă), galben `--gal` = ce ai de făcut.
- HUD: `#stanga` ține misiunea, radioul și (pe telefon) ce se aude acum. `ui.viteza(kmh, max)` desenează vitezometrul, `ui.post(nume, piesa)` arată ce se aude, `ui.post()` ascunde rândul.
- Ecranul de start: `titlu/*.webp` sunt capturi din joc, trecute prin `tools/cadre_titlu.py`; lista lor e în scriptul din `index.html`. Pe telefon se încarcă variantele `_mic`, cel mult două odată, și se scot după intrare. Sub ecranul de start orașul se desenează 40 de cadre, apoi bucla stă până la „Intră în oraș”.
## Frații Golești (`src/scene/golesti.js`, `tools/25_golesti.py`)
- `fg_colt` (`corp[816]`, `corp[812]`), `fg_arcade` (`corp[805]`), `fg_rosie` (în locul 738), `fg_ocru` (`corp[705]`), `fg_zid` (`corp[1086]`), `fg_lei` (`corp[1155]`, `corp[1153]`, `corp[1111]`), `fg_buxus` (`corp[1078]`, `corp[1079]`), `fg_carport` (`corp[8752]`, `corp[8753]`), `fg_inchiriat` (`corp[8754]`), `fg_vile` (`corp[8732]`, `corp[8730]`, `corp[8728]`), `fg_caramida` (`corp[8741]`, `corp[8714]`), `fg_beton` (`corp[8663]`), `fg_siloz` (`corp[8170]`).
- Casele de la intersecția cu Cuza Vodă, în afară de zidul cu olane, rămân cele din `cuza.js`. Din `case.js` au plecat un gard și un pom care stăteau în fața casei ocru.

## Mihăiță Filipescu (`src/scene/filipescu.js`, `tools/26_filipescu.py`)
- De la nord la sud: `mf_rosu` (`corp[2019]`), `mf_uluci` (`corp[2009]`), `mf_bca` (`corp[1904]`), `mf_mansarda` (`corp[1916]`, `corp[1918]`), `mf_germino` (`corp[1945]`, `corp[1946]`, `corp[1954]`), `mf_spal` (`corp[1666]`), `mf_frizerie` (parterul blocului 1665 și clădirea în lucru, care lipsește din hartă), `mf_stalpi` (`corp[1691]`), `mf_scoala` (`corp[1554]`), `mf_farmacie` (`corp[1493]`), `mf_firide`, apoi, după centru, `mf_conac` (`corp[7561]`, `corp[7562]`), `mf_garaj` (`corp[7396]`, `corp[7382]`, `corp[7380]`), `mf_nuci` (`corp[7369]`, `corp[7371]`) și `mf_gaspeco` (`corp[7348]`, `corp[7347]`, benzinăria în locul 7349, 7350 și 7352).
- La `firme`, `y` este marginea de jos a firmei, nu mijlocul.
- Clădirea 2021 (ITP Auto-Moto-ATV) lipsește, fiindcă în poză colțul e un schelet de hală fără acoperiș. Din `negru_voda.js` a plecat zidul alb care tăia trotuarul în fața casei 7562.

## Strada Nicolae Bălcescu (`src/scene/balcescu.js`, `tools/27_balcescu.py`)
- De la nord la sud: `nb_colt` (463, 465, 473, 474), `nb_salcii` (528), `nb_stejar` (514), `nb_aur` (624, 632, 635), `nb_duzi` (677, 678), `nb_roz` (665, 1122, 1123), `nb_sura` (8956, 8963), `nb_arcade`, `nb_scoala` (8933, lângă Dunării), `nb_jaluzele` (8890, 8904), `nb_romburi` (8776, 8829, 8841), `nb_vii` (8801, 8824), `nb_trandafiri` (8535, 8547, 8550), `nb_vanzare` (8567, 8568, 8569, 8594).
- `zona()` trece cu 0,6 m dincolo de linia gardului: altfel gardurile din hartă, care stau exact pe linie, rămân peste cele din scenă.
- Acoperișurile de tablă folosesc `S.TABLA` prin `tabla()`; cu `S.TIGLA2` griul iese maroniu.


## Strada Victor Antonescu (ramura `orasul-dupa-poze`)
- `src/scene/antonescu.js`: 16 scene `va_*`, de la Alexandru Ghica (x 1540 z 548) la calea ferată (x 726 z 1469), plus hala părăsită 8419; datele se schimbă cu `tools/28_antonescu.py`.
- Opțiune nouă de scenă: `faraStalpi:[d0,d1]`, stâlpii automați ai străzii lipsesc între cele două capete, iar scena îi pune unde sunt în fotografii.
- `benzi` din `balcescu.js` stă acum cu 1–2 cm peste trotuarul din hartă, altfel iarba rămânea ascunsă sub pavele.

## Strada 1 Decembrie, jumătatea de la câmp până la blocuri (ramura `orasul-dupa-poze`)
- `src/scene/decembrie.js`: 15 scene `dc_*`, de la x 179 z -1116 la x -416 z -451; datele se schimbă cu `tools/29_decembrie.py`.
- Bordura scenei stă la 3,4 m de axul străzii din hartă; mai departe rămâne o dungă de iarbă între ea și asfalt.
- În parcări, solul de scenă trebuie să fie la 0,14, altfel iarba din hartă iese prin el.

## Strada 1 Decembrie 1918, de la blocuri până la Mircea cel Bătrân (ramura `orasul-dupa-poze`)
- `src/scene/decembrie2.js`: 11 scene `dd_*`, de la x -455 z -404 la x -856 z 48; datele se schimbă cu `tools/30_decembrie2.py`, inclusiv culorile blocurilor 6521, 6378, 6493, 6489, 6487 și 6425.
- Biserica albă (6938) e desenată în scena `dd_biserica`, cu clădirea din hartă scoasă prin `inloc`, fiindcă în poze stă cu circa 7 m mai aproape de stradă. Casele 2468, 2486, 6952, 2452 lipsesc din poze și nu se mai desenează.

## Strada Constantin Brâncoveanu, în afara centrului (ramura `orasul-dupa-poze`)
- `src/scene/brancoveanu_est.js`: 12 scene `be_*`, de la Ciocan (x 988 z -474) la Cuza Vodă (x 547 z 29); datele se schimbă cu `tools/31_brancoveanu_est.py`.
- `src/scene/brancoveanu_vest.js`: 6 scene `bv_*`, de la Negru Vodă (x 126 z 501) la calea ferată (x -112 z 771), inclusiv vulcanizarea 8301 și hala 8292; datele se schimbă cu `tools/32_brancoveanu_vest.py`.
- Cabina de la bariera din capătul străzii stă acum în `bv_bariera`, unde e în poze; `bariere` din `src/repere.js` n-o mai desenează.
- `z.plan` primește o listă de contururi: `z.plan([[p1,p2,p3]],y,…)`. Cu un singur rând de paranteze ies valori NaN, iar suprafața lipsește fără eroare vizibilă în joc.
- Silozurile care se văd în depărtare de la barieră nu sunt făcute.

## Strada Mihail Kogălniceanu (ramura `orasul-dupa-poze`)
- `src/scene/kogalniceanu.js`: 8 scene `mk_*`, de la Alexandru Ghica (x 463 z -599) la blocuri (x 166 z -257); datele se schimbă cu `tools/33_kogalniceanu.py`.
- `src/scene/kogalniceanu_sud.js`: 8 scene `ks_*`, de la șantierul din spatele Prefecturii (x -108 z 73) până la capăt (x -408 z 392); datele se schimbă cu `tools/34_kogalniceanu_sud.py`.
- În `src/scene/civic.js` au plecat cei trei plopi care ar fi crescut prin șantier, iar fâșia de iarbă de lângă Prefectură e mai îngustă, fiindcă intra pe stradă.
- Șantierul e din poza din aprilie 2024; nu există o poză mai nouă a locului.
- Consolele văzute de jos au nevoie de `{jos:1}` la `cut`, altfel se vede cerul prin ele.

## Strada Vedea (ramura `orasul-dupa-poze`)
- `src/scene/vedea.js`: 10 scene `vd_*`, de la atelierul de mobilă de pe Alexandru Ghica (x 357 z -695) la hala cu tablă albă (x 925 z -778); datele se schimbă cu `tools/35_vedea.py`. Partea de sud de la stadion rămâne a scenei stadionului.
- Pentru străzi cu altă direcție, `lo(x,z,az)` din `vedea.js` face un cadru cu azimut propriu; `cut3`, `ape` și `tabla` citesc unghiul lui din `Q.ang`.
- `faraFise:1` scoate gardurile din fișe din zona scenei. Clădirile din hartă care se suprapun cu casele mutate se scot prin `inloc`, altfel acoperă casa desenată.
- `vedea16` a plecat din `src/repere.js`: același loc e acum în `vd_zid` și `vd_beton`, după poze.

## Strada Unirii (ramura `orasul-dupa-poze`)
- `src/scene/unirii.js`: 12 scene `un_*`, de la cotul dinspre Alexandru Ghica (x -451 z -1509) până aproape de 1 Decembrie (x 119 z -1102); datele se schimbă cu `tools/36_unirii.py`.
- Un obiect cu nume necunoscut în `obiecte`, de pildă `bicicleta`, oprește toate cadrele din apropiere, iar imaginile lipsesc fără alt semn. Numele bune sunt cheile lui `J.str.inst`.
- Culorile lui `S.TABLA` ies foarte deschise când soarele bate din față; la fel `S.TENCUIALA` și `S.BETON` pe suprafețe orizontale. Pentru grămezi de pământ merge `S.CURTE`. Acoperișul magaziei roz (4800) iese tot prea deschis, oricare ar fi materialul.

## Strada Aviator Colfescu (ramura `orasul-dupa-poze`)
- `src/scene/aviator.js`: 9 scene `cf_*`, de la Raiffeisen, colț cu Independenței (x 11 z 163), până la barul Ursus, colț cu Mircea cel Bătrân (x -304 z 514); datele se schimbă cu `tools/37_aviator.py`.
- Raiffeisen (7621) nu mai folosește `banca_colt` din `src/special.js`; clădirea cu arcade de peste drum e 7660.
- Barul Ursus (7337) e acum în `aviator.js`, la locul din poză; locomotiva pictată, mesele și ghivecele au rămas în `src/scene/gara.js`, pe aceeași fațadă.
- Copacii și gardurile din hartă pleacă numai dacă mijlocul lor cade în `goleste`; cele de lângă bordură cer ca zona să înceapă chiar de la marginea drumului.

## Strada Meșteșugarilor (ramura `orasul-dupa-poze`)
- `src/scene/mestesugari.js`: 11 scene `ms_*`, de la gardul turcoaz de lângă Abatorului (x 1515 z 851) până la casele în construcție (x 888 z 1558); datele se schimbă cu `tools/38_mestesugari.py`.
- Casele din hartă care ieșeau peste trotuar (9224–9226, 9259, 9271, 9441, 9442) sunt trase înapoi, în spatele gardurilor, prin `harta`.
- Salcia obișnuită ascunde tot ce e sub ea; în `ms_caruta` crengile lăsate sunt desenate separat, rare, ca să se vadă căruța.
- Colțul cu Abatorului (x 1582 z 790) e în `abatorului.js`.

## Strada Abatorului (ramura `orasul-dupa-poze`)
- `src/scene/abatorului.js`: 6 scene `ab_*`, de la colțul cu Meșteșugarilor (x 1582 z 790) până la gardul negru de scânduri (x 1471 z 1070); datele se schimbă cu `tools/39_abatorului.py`.
- Capătul străzii, la intersecția cu Libertății și Prelungirea (x 1422 z 1125), nu e construit aici, fiindcă ține de bulevard.
- În `lat`, fațada spre stradă e fața 1 pentru casele cu u pozitiv și fața 3 pentru cele cu u negativ; pusă pe cealaltă, casa apare fără ferestre, fără altă eroare.

## Strada 1 Mai, partea de est (ramura `orasul-dupa-poze`)
- `src/scene/mai_est.js`: 9 scene `me_*`, de la posturile electrice din spatele halelor (x 1334 z -261) până la casa crem cu pilaștri de lângă Cuza Vodă (x 880 z 213); datele se schimbă cu `tools/40_mai_est.py`.
- Iarba uscată e din triunghiuri aplecate (`fir`), cam de zece ori mai ușoare decât firele din cutii; dacă un câmp merge greu, se scade numărul din apelul `camp(...)`.

## Strada 1 Mai, de la Cuza Vodă spre vest (ramura `orasul-dupa-poze`)
- `src/scene/mai_vest.js`: 9 scene `mv_*`, de la colțul cu Cuza Vodă (x 832 z 274) până la grămada de nisip (x 239 z 933); datele se schimbă cu `tools/41_mai_vest.py`.
- Dunării cu 1 Mai rămâne în `unu_mai.js`, iar colțul cu Libertății (DNK, firma OK) în `bulevard_est.js`. În poza 7110 (x 634.5 z 487.9), peretele DNK dinspre 1 Mai e la 15–19 m nord-vest de axul străzii 1 Mai, iar în joc e la circa 5 m.

## Strada Doctor Stâncă (ramura `orasul-dupa-poze`)
- `src/scene/stanca.js`: 12 scene `st_*`, de la colțul cu Alexandru Ghica (x -492 z -1464) până la blocul reabilitat P+4 (x -960 z -931, clădirea 3319); datele se schimbă cu `tools/42_stanca.py`.
- Firmele din listă „Elisa Beauty House”, „Medisama” și „Laborator Vopseluri Auto La” sunt ascunse prin `faraFirme`: prima și ultima cădeau pe locuri fără firmă în poze, iar „Medisama” are firma ei desenată pe clinică, la x -911 z -981.

## Strada Fabricii (ramura `orasul-dupa-poze`)
- `src/scene/fabricii.js`: 13 scene `fa_*`, de la vila cu mozaic (x 1281 z 1292) până la vila cu două turnuri (x 956 z 1668); datele se schimbă cu `tools/43_fabricii.py`. Intersecția cu Libertății (poza 0133, x 1302 z 1249) nu e construită aici.
- Vilele se compun cu `fata(z,Q)`: coloane, arce, parapete cu baluștri sau din fier, frontoane, toate date direct în u, v, y. Porțile cu fier și medalioane sunt în `poarta(...)`.
- `Self Wash La Cezar Barosanu` e ascunsă prin `faraFirme`, fiindcă firma cădea pe vila albă de peste drum; spălătoria e construită la locul ei, x 1254 z 1324.

## Râul Vedea și podurile (ramura `orasul-dupa-poze`)
- Albia vine din `tools/44_raul.py` (se rulează după `43_fabricii.py`, cere shapely): straturile `t[dală].mal` (bucăți cu înălțimi) și `t[dală].jos` (oglinda apei la -8,8 m), plus `malz` (marginea apei, pe unde nu se trece). `water` și `nisip` rămân doar pentru lacuri și bălți.
- `src/oras.js`: `malul` desenează malurile, `pantaMal` dă înălțimea lor; `J.sol` din `main.js` o folosește, deci pe mal se poate coborî până la apă. Cine umblă prin `t[dală]` trebuie să sară peste `mal` și `jos`.
- `src/scene/bucuresti.js`: podul cu trei arce (`bu_pod`), podul vechi de fier (`bu_fier`, se trece pe jos sau cu mopedul), tufele, sălciile și stâlpii de pe maluri (`bu_mal`).
- Materialul apei din `main.js` e mai închis și mai albastru; se vede și la lacul de la Pădure.
- În robot apare un punct nou la (1085,-862): acolo drumul se termină în podul de fier, lat de 3,3 m, deci e îngust și în realitate.

## Strada București, în afara centrului (Iterația 1)
- `tools/45_bucuresti.py` (o dată, după `44_raul.py`; cheia `bucuresti_afara`): ridică `1261` și `1257` la P+7 și `1407` la P+4, corectează culorile blocurilor `1808` (piersică/teracotă cald) și `888` (bej-crem), schimbă 201 pomi mari/întunecați din fața blocurilor cu specii luminoase de talie potrivită (378 redimensionați, 27 răriți) și trece ~85% din gardurile vii la plasă joasă (`plasuta`: 370; plafonul din `src/strada.js` urcat la 650).
- `src/scene/bucuresti.js`: adăugate `bu_dacia` (showroom Dacia Eurocar pe `198` cu perete cortină de sticlă, montanți aluminiu, acoperiș curbat metalic, aripa `CENTRU DE DAUNE`, hala service, totem `DC`, 3 catarge, tuia, mașini de expoziție), `bu_parcare` (parcarea plină de peste drum de Kaufland, pista de biciclete, două panouri publicitare și arcada de la intrarea în Retail Park peste `e[306]`/`e[302]`), și `bu_panouri` (panourile de lângă `(990, -209)`).
- `src/desene_iesire.js`: firmele noi `dacia_firma`, `dacia_eurocar`, `dacia_daune`, `dacia_totem`, `arc_kauf_in`, `arc_kauf_out`, `panou_digi`, `panou_summer`.
- `src/scene/iesire.js`: `goleste`, `sol` (pământ) și tufele de pe partea NV scurtate să înceapă la `t >= 76..78`, după parcarea `bu_parcare`.

## Iterația 2: 1 Mai dincolo de Dunării, malurile Vedei, Cuza Vodă, Negru Vodă, Dunării NV și Viitorului
- `tools/46_iter2.py` (o dată, după `45_bucuresti.py`; cheia `iter2_multi`): `1326` urcat de la P+3 la P+4 (15,2 m), `1327` coborât de la P+1 la punct termic parter (3,5 m), actualizate culorile/peticele blocurilor `1324` și `1325`, `3159` (Dunării NV) coborât de la P+8 la P+3/4 niveluri (15,2 m).
- `src/scene/mai_blocuri.js` + `src/desene_mai.js`: punctul termic `1327` (`inloc`), anexa gri-albastră de la `1326`, parterul de cărămidă cu uși/gratii și firma albastră de la `1324`, garduri joase `plasuta`, tufe, mașini parcate și stâlpi (fără a suprascrie laturile 0, 8, 9 ale lui `1326` din `blocuri.js`).
- `src/scene/bucuresti.js` (`bu_mal`): 445 tufe ripariene mai dese cu nuanțe mai închise, sălcii dominante pe creastă (`salcie` 65%, `plop` 20%, `pom` 15%), salcia mare de la `pod_fier` și 6 sălcii pe malul opus.
- `src/scene/cuza.js`: `corp[1412]` (P+8 crem cu pilaștri și cornișă în trepte) și `cuza_turn` (copertină carport + salcie + mașini).
- `src/scene/negru_voda.js`: `corp[7870]` (bloc P+4 alb/roșu/gri închis cu acoperiș înclinat) și `nv_rosu` (garaje de tablă ruginită + copaci + mașini).
- `src/scene/dunarii_vest.js`: `dn_bistro` (`b[6710]`), `dn_garaje` (`3155`/`3160`), `dn_rosiori` (`3747`/`3726`).
- `src/scene/mircea.js`: `vi_curba` (`3043`/`3042`) și `vi_galbena` (`5850`).

## Iterația 3: Dunării NV (curți & garaje), Turnu Măgurele, Libertății NV, Doctor Stâncă Sud și Mihai Viteazul
- `src/scene/dunarii_garaje.js`: `dg_curte` (`b[6521]`/`6522`, garaje albastru-gri & cărămizii, punct transformare), `dg_peco_garaje` (`3347`/`3348`/`3403`), `dg_banci`, `dg_pavilion` (`3489`).
- `src/scene/turnu_magurele.js`: `tm_depozit` (`3650`/`3651`), `tm_service` (`3533`/`3540`/`3542` alb-lime), `tm_trattoria` (`3481`/`3482` + turn telecom), `tm_omv` (`3492`).
- `src/scene/libertatii_vest.js`: `lv2` (`3329`/`3332`/`3886`/`3887`/`3889`/`3890`), `lv3` (`3229`/`3233` ș.a.), `lv4` (`6393`/`6389` și gardul lung gri-măsliniu). `lv1` e omis ca să nu acopere `spital.js`.
- `src/scene/stanca_sud.js`: `st_galbena`, `st_corai`, `st_arc_sud`, `st_alb_sud` (continuarea spre sud-vest a `stanca.js`, cu pista de biciclete).
- `src/scene/mihai_viteazul.js`: `mvPoarta` (`3664`/`3659`/`3658`), `mvColtAlex` (`3661`/`3660`/`3635`), `mvVileVest` (`3623`/`3632`/`3627`/`3631`), `mvVileEst` (`3611`/`3614`/`3615`).

## Iterația 4: Șoseaua Alexandria-Pitești (casa VIP `43.982310, 25.348675`, RAR Teleorman, poarta maramureșeană, silozuri, giratoriu Petrom) + 6 zone noi (10 agenți paraleli)
- `src/scene/pitesti_casa.js`: gospodăria VIP de la `43.982310, 25.348675` (`1531.67, -1417.90`), `inloc: [2166, 2165, 2158, 2157, 2159, 2160, 2164, 2163]` — casa principală cu pereți crem, soclu gri, acoperiș în 4 ape tablă ruginie-teracotă, coș cărămidă, prispă, bancă, viță-de-vie și Logan parcat; casa `b[2158]` albă cu acoperiș roșu-cireașă și 4 ferestre de pod; solarul `b[2159]`; rezervorul de apă ruginit; cele 4 tipuri de gard (plăci orizontale beton, plasă bordurată cu rame ruginii și plăcuță `H`, poartă mare tablă cutată cărămizie cu podeț și parapete, zid tencuit crem/cărămiziu 3 travee + plăci verticale industriale); drum lateral est peste podeț cu indicator `STOP`; ogor arat, livadă de pomi văruiți, nuc mare și stâlpi cu fire.
- `src/scene/pitesti_rar.js` + `src/desene_pitesti.js`: **RAR Teleorman** (`b[2167]`), perete cortină, firme `rar_firma`/`rar_logo`/`rar_totem`, cabina de pază, 3 catarge, 2 camioane/remorci `VAN TOL` albe cu bandă verde-lime, panouri `VULCANIZARE ← 100 m`, `SAMEDAY CURIER ←`, indicator `Alexandria`.
- `src/scene/pitesti_mijloc.js`: Poarta Maramureșeană din lemn sculptat, turnul zăbrelit telecom alb-roșu (35 m), complexul de silozuri metalice argintii și hale (`2154`, `2155`, `2156`, `7`, `8`), zid industrial alb, tronsoanele nord (șanțuri betonate, ogor) și sud (gard beton, perdea forestieră, indicatoare).
- `src/scene/pitesti_giratoriu.js`: giratoriul Șoseaua Alexandria-Pitești × Centura (insulă centrală, săgeți chevron, insule triunghiulare, indicator turistic `Mănăstirea Sf. Pantelimon`, TIR alb, sălcii/plopi) și stația **Petrom** (`b[99]`).
- `src/scene/dunarii_est2.js`: `de_rompetrol` (`217`/`218`), `de_lidl` (`224`), `de_strip` (`225`, Takko/Noriel/Animax/Pepco + insulă EV e-charge), `de_corner` (`1818`/`206`/`207`).
- `src/scene/sud_est.js`: `se_garaje_curte` (`1307`/`1306`/`1304`/`1311`) și `se_market_blocuri` (`1199`/`1198`); `1323`/`1326` păstrate neatinse din `blocuri.js`/`mai_blocuri.js`.
- `src/scene/bucuresti_sud.js`: `bs_las_vegas` (`7788`), `bs_bloc_7789` (`7789`), `bs_libra_bank` (`7781`/`7784`), `bs_turn_10et` (`7816`/`7811`/`7810`).
- `src/scene/ghica_ext.js`: `ghica_trafo` (`909`/`910`), `ghica_copertine_ne`, `ghica_copertine_sv` (`1418`), `ghica_catena` (`951`).
- `src/scene/carpati_vest.js`: `cv_salon` (`6415`/`6408`), `cv_curte` (`6414`/`3046`), `cv_turn` (`6413`), `cv_case_garaje` (`2561`/`2557`/`2556`/`2558`/`2562`/`2553`).
- `src/scene/lalelelor.js`: `ll_colt67` (`4388`/`4829`/`4383`), `ll_lalele_nord` (`4406`/`4403`/`4418`/`4404`), `ll_viit_2852` (`3984`/`3983`/`3980`/`3981`/`3917`), `ll_viit_5347` (`3919`/`3920`/`3932`).
- Verificare doar mapă (`robot.mjs`, fără `joaca2.mjs`): **0 erori JS**, `drum_blocat 94` (mai bun decât 95), `copac_in_drum 10`, `constructie_peste_drum 2`, `firma_peste_acoperis 0`, `firme_suprapuse 0`, `repere 0`.

## Iterația 5: 12 zone noi în paralel (60 scene, acoperire in-bounds 65,6% → 81,0%)
- `src/scene/centru_nord_est.js`: 5 scene (`cne_pietonal`, `cne_ortodoxia`, `cne_hotel`, `cne_casa_alba`, `cne_paza`).
- `src/scene/centru_est_nord.js`: 5 scene (`cen_colt_rosu`, `cen_intersectie_zebre`, `cen_parcare_p`, `cen_salcie`, `cen_colt_terasa`).
- `src/scene/centru_sud_vest.js`: 5 scene (`csv_doja_colt`, `csv_brancov_inst`, `csv_buc_indep`, `csv_curte_sud`, `csv_copertina`).
- `src/scene/dunarii_retail_ext.js`: 5 scene (`dr_service`, `dr_totem`, `dr_arch`, `dr_garaj_rosu`, `dr_statie_bus`).
- `src/scene/carpati_nord_vest.js`: 5 scene (`cnv_curte_garaje`, `cnv_colt_5017`, `cnv_vila_5000`, `cnv_colt_5490`, `cnv_vila_5505`).
- `src/scene/rosiori_nord.js`: 5 scene (`s1_trandafirilor_vest`, `s2_serelor_vest`, `s3_trandafirilor_centru`, `s4_crizantemelor`, `s5_lalelelor_sud`).
- `src/scene/rosiori_mijloc.js`: 5 scene (`rosiori_mijloc_statii`, `rosiori_mijloc_institutie`, `rosiori_mijloc_blocuri`, `rosiori_mijloc_vile_est`, `rosiori_mijloc_vile_vest`).
- `src/scene/turnu_vest_ext.js`: 5 scene (`tve_curba`, `tve_camion`, `tve_camp`, `tve_porti`, `tve_nord`).
- `src/scene/turnu_nord_ext.js`: 5 scene (`tn_rosu`, `tn_vile_arc`, `tn_vile_noi`, `tn_case_nord`, `tn_intersectie`).
- `src/scene/sud_vest_gara.js`: 5 scene (`svg_casa_gara`, `svg_balinex`, `svg_depozit_nord`, `svg_atelier_sud`, `svg_drum_vest`).
- `src/scene/centura_est.js`: 5 scene (`centura_est_utilaje`, `centura_est_restaurant`, `centura_est_silozuri`, `centura_est_case`, `centura_est_craitelor`).
- `src/scene/nord_interior.js`: 5 scene (`nord_int_intersectie`, `nord_int_pista`, `nord_int_parcare`, `nord_int_vest_colt`, `nord_int_vest_intersectie`).
- Verificare doar mapă (`robot.mjs`, fără `joaca2.mjs`): **0 erori JS**, `drum_blocat 95`, `copac_in_drum 10`, `constructie_peste_drum 2`, `firma_peste_acoperis 0`, `firme_suprapuse 0`, `repere 0`.
- Acoperire poze in-bounds (`x ∈ [-2380,2380], z ∈ [-1790,2380]`, `<85m` de o origine de scenă): **6.667 / 8.231 (81,0%)**.

## Audit & Curățare Conflicte (`v5.1-audit-curatare`)
- **Conflicte găsite față de originalul lăsat de Claude (`v0-claude-original` = `19e648e`) și remediate:**
  - `src/scene/centru_nord_est.js`: **eliminat complet** (călcase Pietonala Veche / `pavaj.js` exact la `PP-DD`/Flanco cu o placă generică de pavele `56×60 m`, suprascrisese `7643`/`7645`/`7653` din `src/front.js` și `src/dunarii.js`, și intrase la 16 m de `bloc_lung.js`).
  - `src/scene/rosiori_mijloc.js`: scos `b[3859]` (aparține de `src/spital.js`) și `rm_inst_main` / trotuarul / scările aferente.
  - `src/scene/sud_est.js`: scoase `b[1306]`/`b[1311]` (aparțin de `src/scene/unu_mai.js`) și blocurile ne-exportate `1323`/`1326`.
  - `src/scene/libertatii_vest.js`: șters codul mort `lv1` (`3862`/`3863`/`3865` din `src/spital.js`).
  - `src/scene/dunarii_retail_ext.js`: scoase `dr_totem` și `dr_arch` (dublau totemurile și arcada Retail Park din `iesire.js`, `kaufland.js`, `bucuresti.js:bu_parcare`).
  - `src/scene/mai_blocuri.js`: eliminat importul nefolosit `hex` din `../scena.js`.
- **Script permanent de pază:** `tools/verifica_conflicte.py` (verifică toate ID-urile `inloc`/`corp` față de `19e648e`, protecția coridorului Pietonalei Vechi `s ∈ [-20,850], |q| <= 55`, duplicate între fișiere noi și erori de schemă). Rezultat: **0 erori**.
- **Verificare finală după curățare (`robot.mjs`):** **0 erori JS**, `drum_blocat 94` (mai bun decât 95), `copac_in_drum 10`, `constructie_peste_drum 2`, `firma_peste_acoperis 0`, `firme_suprapuse 0`, `repere 0`.
- **Verificare vizuală (12 zone):** Pietonala Veche la `PP-DD`/Flanco (`pavaj.js` marmură spartă & granit), Spitalul, 1 Mai, Retail Park, Dacia Eurocar, Casa VIP `43.982310, 25.348675`, Poarta Roșie Pitești, `centru_est_nord`, `centru_sud_vest`, `bucuresti_sud`, `carpati_nord_vest`, `nord_interior` — toate verificate.

## Rollback & Etichete Git
Toate versiunile anterioare sunt salvate ca tag-uri Git adnotate pe `origin`:
- `v0-claude-original` (`19e648e`) — varianta originală lăsată de Claude
- `v1-iter1-bucuresti` (`9771bdd`) — Iterația 1 (Strada București / Dacia Eurocar)
- `v2-iter2-mai-vedea` (`ab579bb`) — Iterația 2 (1 Mai, maluri Vedea, Cuza, Negru Vodă, Dunării NV, Viitorului)
- `v3-iter3-vest-sud` (`05b36d8`) — Iterația 3 (Dunării NV garaje, Turnu Măgurele, Libertății NV, Stâncă Sud, Mihai Viteazul)
- `v4-iter4-pitesti-vip` (`66feccc`) — Iterația 4 (Șoseaua Alexandria-Pitești, casa VIP `43.982310, 25.348675`, RAR, silozuri, giratoriu)
- `v5-iter5-12zone` (`4763897`) — Iterația 5 (înainte de curățarea conflictelor)
- `v5.1-audit-curatare` — varianta curentă curățată și auditată

Pentru revenire sigură la orice tag (fără a pierde istoricul):
`git revert --no-commit <tag>..HEAD && git commit -m "Rollback la <tag>"` (sau `git checkout <tag>` doar pentru inspectare).

## Reguli noi de lucru (obligatorii)
1. **Rulare obligatorie `python3 tools/verifica_conflicte.py`** înainte de orice commit/push.
2. **Protecție pe zonele lucrate manual** (Pietonala Veche, `src/spital.js`, `src/front.js`, `src/dunarii.js`, `src/crinuri.js`, `src/scene/unu_mai.js` ș.a.): se pot îmbunătăți doar cu **motiv întemeiat** și **tag de rollback creat înainte**.
3. **Fără loturi uriașe neverificate vizual:** puține scene odată, comparate direct cu poza reală (același punct și unghi) înainte de commit & push.
