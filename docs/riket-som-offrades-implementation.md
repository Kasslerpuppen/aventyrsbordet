# Riket som offrades · implementationstråd

## Låst underlag

- Manus: `/Users/rasmusnilsson/Downloads/Riket-som-offrades_synopsis-ABC_slut(3).md`
- Manusets SHA-256: `88ce0ec629da90aa571a54e96a1548cac969a10614943b164a353bc65bf0b12a`
- Manusstatus: godkänt för implementation; DEL 0–10, paket A/B/C.
- Produktgren: `implement/riket-som-offrades`, utgångsrevision `816b58905685f842ea771ea85350fc36d19c4890`.
- Produktunderlag: Optimal 0.4.1 library2 (`dist/optimal04/api.js`), GUI 1.37.2 (`GUI_CONTRACT.md`).
- Jämfört med föregående godkända manus tillkom väntelsektioner i A7–A9, B7–B9 och C7–C9. Inget annat manusmaterial ändrades.
- Familj: `order` (närmaste passform för den gemensamma konflikten om härskarnas avsiktliga uppoffring av Lyrien). DEL 10:s felaktiga YAML-indrag i B:s `middle`-plats är redaktionellt; token och slot är ändå entydiga.

## Fältspårning

| Manusdel | Generatorns källfält | Produktkontrakt | Sparad skrivbordsyta |
| --- | --- | --- | --- |
| DEL 1.1–1.2 | `premise`, `secret`, `goal`, `stakes`, `reward`, `continuation`, `relations`; omvärldstro, öppen fråga och svårt val till paketets spelledarstöd | Optimal-paketets gemensamma orsak och följder | Äventyrskortets anteckningar; hemlig orsak och samlat kunskapsstöd på äventyrsnivå |
| DEL 1.3 | `actors.contact/expert/authority` med roll, mål, röst, lojalitet, mandat och gräns | Tre genererade personroller, bundna per valt paket | Personkort och scenernas personkopplingar |
| DEL 1.4 | `places.opening/middle/finale` med användning, geografi, resurser och faror | Scenplatser och platsbeställningar | Platskort och scenkort |
| DEL 1.5 | Paketspecifik bakgrund | `presentation.background`; bara valt pakets DEL 1.5 | Äventyrskortets bakgrund |
| DEL 2–4 | 27 former; var och en har kort/lång uppläsning, situation, ledtrådar, väntan där angiven och lokala handlingsvägar | `scene.forms[selector]`; vald uppläsning till `scene.opening`, lokal GM-text och handlingar till scenen | Generatorförhandsvisning och respektive sparat scenkort |
| DEL 5 | Tre handlingsvägar per paket med prövning, villkor, alternativ, framgång, misslyckande och väntan | `actions[]`; finalens operationer måste även uppfylla familjens kontrakt | Egna handlingskort på respektive scen |
| DEL 6 | Sex kunskapsfrågor med två prövningskriterier vardera | `knowledge.questions[]`, `presentation: adventure` | Samlat spelarstöd på äventyrskortet; scenlokala ledtrådar stannar i scenen |
| DEL 7 | Två funktionella föremål per paket | `implements[]` och `itemReveals[]` | Föremåls-/anteckningskort och scenens relevanta stöd |
| DEL 8 | Tre toner, tre motiv och spelprofil per paket | `tones[]`, `motifs[]`, `playProfile`, intent-profil för miljö, skala, insatser, stämning och erfarenhet | Generatorns variationsunderlag, inte spelartext |
| DEL 9 | 10 villkorade efterspel (3 A, 3 B, 4 C) | `afterplays[]` | Scenens villkorade efterspel |
| DEL 10–11 | Beställningar, identitetstoken och redaktionell kontroll | Mappningsunderlag, inte nytt spelmaterial | Ingen separat skrivbordsyta |

## Kvarstående placeringsbrist

Den korrigerade manusversionen löser den tidigare katalogspärren. Alla nio finalformer har nu en konkret `Väntan/uteblivet ingripande`, och previewn visar det som `waiting-consequences`.

Kampanjbryggan `dist/campaign-bridge.js` sparar Optimal-scenens anteckningar genom `optimalSituationForDesk`, som tar `clues` och `gm-situation` men inte `waiting-consequences`. Den serialiserade äventyrsmodellen bevarar väntan i `generatedAdventure.scener[].fields`, men det återöppnade scenkortets `scene.notes` saknar den. Minsta reproducerbara fall är att generera A7 och spara/serialisera kampanjutkastet: previewfältet innehåller exakt manusets väntan, medan det sparade scenkortet inte gör det.

Att kopiera väntan till `scene.notes`, `scene.paths` eller en handlingskortstext skulle lägga den i fel fält. Skillen tillåter inte en ändring av den gemensamma bridge-/presentationsvägen utan beställning. Därför återstår den faktiska scenkortssparningen och UI-återöppningen tills bridge-kontraktet får stöd för väntelsektionen.

## Verifieringsstatus

- Riktad regression: 15/15 godkänd, inklusive alla 27 former, API-generering, A7-generatorpreview och serialisering av äventyrsstödet.
- Separat intent-kontroll: tre planer finns; A:s räddnings-, undersöknings-, förhandlings-, samordnings- och dilemmaprofil laddas.
- Full regression efter profilfix: 436/438 godkända. Kvarstående fel: GUI-kontraktstestets `generator-ui.js`-SHA är `82c9a8aa…998888`, manifestet har `5801f0c1…15b6af0`; `optimal-presentation.test.js` P5-sparningsassertionen fallerar för `När huvudstaden fick hjul`. De filerna har inte ändrats.
- Dokumenterat audit-skript `scripts/optimal04-revision2-audit.mjs` saknas i den verifierade `main`-arbetskopia.
- Ingen faktisk Chromium-klicktest eller UI-återöppning har gjorts. Scenkortets sparade väntan är blockerad enligt ovan.
