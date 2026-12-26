# Alexandria Simulator

O zi de grătar prin Alexandria, Teleorman, pe un moped ruginit. Joc 3D în orașul real, direct în browser.

**Joacă: https://tavilan.github.io/alexandria/** (calculator sau telefon, fără instalare)

- Mers: `W A S D`, `Shift` alergi, mouse pentru privit, `E` acțiune, `F` moped, `R` casetofon, `Space` drift, `M` harta mare, `Q` întrebi un om, `L` pozele, `N` sunet. Pe telefon: joystick și butoane, iar harta se deschide atingând miniharta.
- Grafica se alege singură. Se poate forța cu `?grafica=inalt`, `mediu` sau `mic`.
- Local: `python3 -m http.server` în acest folder. Nu are pas de compilare.

Pietonala e cea dinainte de ultima refacere. Clădirile urmează amprentele reale; fațadele sunt compuse din descrieri notate bloc cu bloc (`tools/fatade.json`, `tools/etaje.json`), iar unde lipsesc date sunt reguli de cartier.

Sursele și licențele sunt în [SURSE.md](SURSE.md). Scripturile care au produs harta și modelele sunt în `tools/`.
