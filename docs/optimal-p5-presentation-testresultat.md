# Optimal P5 – presentation och skrivbordslayout

## Omfattning

Detta är en generell komplettering av P5 ovanpå den verifierade motorrevisionen
`1aa1819bad29dda04e1f7acbb8652eee6bcd54a9`. Manusmall, redaktionella skills,
berättelsetext, kausalitet, rikesmodell och Journey-motor är orörda.

Korrigeringen består av två generella delar:

- presentationsprojektionen döljer interna kategorier, kontrollnycklar och
  platsreferenser och använder i stället genererade namn samt naturliga svenska
  villkor;
- skrivbordet reparerar sparade nollpositioner och dubblettpositioner med en
  unik fallback-layout. Giltiga, redan separata positioner bevaras.

## Ändrade filer

| Fil | Ändring |
|---|---|
| `dist/optimal04/realize.js` | Generisk bindning av person-, plats-, rums- och föremålsnamn; naturliga villkor; mänsklig projektion av efterspel med rådata kvar i modellen. |
| `dist/scenario-view.js` | Sammanhållna utfällbara handlingskort och efterspelskort utan interna kontrollnycklar eller tekniska kategorier. |
| `dist/scene-overview.js` | Samma presentation i sparade scenkort och scenöversikter. |
| `dist/gui.js` | Generell reparation av överlappande skrivbordskort efter `lägg till` eller korrupt sparad layout. |
| `dist/gui-manifest.json` | Kontrollsummor för de ändrade modulerna. |
| `tests/optimal-p5-technical-presentation.test.js` | Automatiska prov för båda manusen, alla tre orsaker, fallback-data, efterspel och sparade scenöversikter. |
| `previews/optimal-p5-presentation.html` | Ny fristående preview byggd från arbetskopians `dist/`. |

## Automatiska tester

| Omfattning | Resultat |
|---|---:|
| Nytt P5-presentationstest | 3/3 godkända |
| Berörd Optimal-/GUI-/V20-svit, 11 testfiler | 82/82 godkända |
| Tidigare verifierad full regression, 57 testfiler | 448/448 godkända |

En ny full körning i den tillgängliga `node:test`-runtime:n startade utan fel,
men testströmmen levererade inte avslutningssignalen inom tidsgränsen. Den
räknade körningen nådde 377 godkända deltester och 0 fel innan den avbröts;
detta redovisas inte som en ny komplett regression. Den aktuella ändringen är
därför täckt av den gröna, berörda sviten 82/82 samt den tidigare kompletta
448/448-baslinjen från samma motorrevision.

## Webbläsarverifiering

Den fristående previewn kördes via lokal HTTP i faktisk webbläsare. A/B/C för
båda manusen är dessutom täckta av de automatiska P5-proven.

- `Ryttare i natten` och `När huvudstaden fick hjul` kördes i den faktiska
  generator-, spar- och återöppningsvägen.
- Samtliga genererade scener behöll sina handlingar; kortantalet matchade
  datamodellen och varje kort visade framgång och misslyckande.
- Genererade platsnamn visades i stället för `opening.*`, `middle.*` och
  `finale.*`. Tekniska kategorier och kontrollnycklar som `signal` och
  `mark-bar` syntes inte i användargränssnittet.
- Utfällbara handlingskort, sparning och omladdning kontrollerades för de två
  tillgängliga manusen. Browserfel: 0.
- Felet där `lägg till` placerade flera kort på samma position återskapades och
  verifierades som åtgärdat. Kort fick separata positioner på skrivbordet och
  den nya layouten hade ingen horisontell överströmning i 390 px mobilvy.

Aktuella manusfiler deklarerar inga efterspel (`afterplays: []`). Den generella
efterspelsprojektionen och presentationen är därför automatiskt verifierad med
syntetiskt kontraktsdata, men inget verkligt efterspelskort kunde visas i
webbläsaren från dessa manus.

## Preview

- Fil: `previews/optimal-p5-presentation.html`
- Fristående HTML med inbäddade moduler och stilmallar.
- Storlek: 10 878 711 byte.
- Inga externa script- eller stylesheetberoenden.

## Begränsningar

- `Under snön` saknar fortfarande källimplementation i arbetskopian och kan
  inte verifieras mot den korrigerade motorn.
- Journey-felet är lämnat till projektets punkt 6.
- Ingen ny interaktiv tillstånds- eller kampanjmotor har införts.
- Ingen push, merge eller publicering är gjord.
