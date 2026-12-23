# Projektstatus · Äventyrsbordet

Publicerad app: https://kasslerpuppen.github.io/aventyrsbordet/

## Karteditor · nytt illustrationsbibliotek

- Äventyrskartan använder 58 SVG-filer från kartarkivet, grupperade i Bakgrund, Orter, Terräng, Vatten, Broar och Symboler. Bakgrunden är uppdaterad från `kartdelar_bakgrund.svg`; visningsnamnen numreras inom motivfamilj. Bro 1 och Bro 2 är mörkare. Äventyrskartans datamodell är v4.
- Vald illustration får svag skugga i redigeringsläget. Flyttade kartdelar hamnar överst utan att klickmarkering ändrar lagerordning.
- PR #54 merged to `main` as `d8d99b771898a0d5228038c5f5ea279a8506ddf7`; the live Pages app serves adventure map art v4.
- PR #55 removed the accidental background plate from Sjö 3.

## Punkt 5 · Riket som offrades

- Manusversion (SHA-256 `88ce0ec6…bf0b12a`) har A/B/C inlagda i Optimal 0.4.1 library2; 27 former, DEL 5-vägar, DEL 6-stöd, föremål, variationer och 10 efterspel.
- Riktad innehålls-/intent-/sparmodelltestning passerar; hela testsviten gav 436/438. Två kvarstående fel: GUI-manifestets gamla `generator-ui.js`-hash och ett P5 sparanteckningsassert för ett annat manus.
- PR #52 mergad till `main` i `5f514d23ef506c4a9fef72d9b7e010b4281e1b92`; GitHub Pages-körning #40 godkänd och liveappen verifierad.
- Väntan syns i generatorn och serialiserat äventyr, men saknas på återöppnat scenkort. Bryggan lämnades orörd enligt önskemål; scenkortets UI-sparning blir senare uppdrag.

## Lokal motorgren · föremålsfria Optimal-paket

- `fix/optimal-paket-utan-metodforemal` bygger på verifierad `main` `3263d3506103e04a516510199f4062509a968e8b`.
- Paket kan välja `implements: []` och `knowledge.materials: false`; lokalt kunskapsstöd och platsens handlingar finns kvar utan `implement`, `record` eller `reserve`-kort.
- Befintliga paket utan dessa opt-out-val behåller sina metod- och beläggskort. Inget äventyrsinnehåll ändrades.
- Riktad generator-, projektion-, sparnings- och äldre-kodregression: 78/78 godkänd. Ingen publicering eller merge.

## Punkt 6 · leveransgren under granskning

- Integrerad från verifierat leveransträd `8fd2344d6c2962db30135c2814fa253115cc9d73` ovanpå `main` `1adc150a645726f8b779aa09ae47b62ed13a3cdf`; det ursprungliga commitobjektet `0ea7727…` saknas på GitHub.
- Bevarad `tests/generator-workflow.test.js` och senare generatorändringarna; manifestets 18 checksummevärden matchar filerna.
- Färsk regression: 421/421 npm-test, 39/39 separat V20-regression; separat P0–P2-acceptanssvit 68/68.
- Browserkontroll av denna branch blockerad av saknad Chromium-installation och URL-policy; ingen browserpass har redovisats.
- Ingen merge eller Pages-publicering.

## Punkt 4 · slutförd och fryst

Motorreferens på `main`: `6bb32e6bbcb3b0b2fe6d3249fe32c0defe928195` (PR #45, https://github.com/Kasslerpuppen/aventyrsbordet/pull/45). Denna commit publicerades och verifierades. Den har samma Git-träd som den lokalt godkända källrevisionen `0130ea2b0feb88a574becdcd89fb5292927b076b`.

Alla aktiva valaxlar, även uppläsningslängd och orsak, startar i automatiskt urval. Manuella val respekteras, låsningar bevaras vid omval, kompatibilitetsreglerna används och användarens etiketter är svenska. Interna axel-ID:n är oförändrade.

Manus, innehållspaket och berättelsekontrakt ändrades inte för att passa motorn. Rike, geografi och det kända Journey-felet lämnades orörda.

## Verifiering

- 1 000 genereringar via ordinarie produktväg gav 989 unika axelvektorer och 1 000 olika realiserade äventyr. Fördelningen per axel finns i `docs/optimal10-handoff.md`.
- Full automatisk regression: 392/392 godkända.
- Publicerade GitHub Pages-körningen #35: godkänd.
- Live Chromium-klicktest: ordinarie nygenerering, manuellt orsakval, kort och lång uppläsning, axellåsning och omval, sparning, omladdning och återöppning passerade.

## Nästa steg · punkt 5

Prova två dramaturgiskt olika manus som innehåll, utan ändringar i kärnmotorn. Använd den frysta motorreferensen ovan.

## Separat generatorfix från ZIP

Källan hämtades som GitHub ZIP från exakt `0e6bee61553c9891415f14a74317231eae9cdc72`;
ZIP:en saknar Git-metadata. Arbetsfilerna finns lokalt i `source-0e6bee6/`.
Fixen åtgärdar tomt personfrö, svenska plats-/verksamhetsetiketter, beskrivning,
friläggning av stadsdelar från platsvalet och placering av personer/platser på
rotskrivbordet. Typnamn dubbleras inte; skrivbordet visar platsbeskrivningen och
behåller personalen grupperad per verksamhet. Riktade Node-regressioner täcker
detta och låsta Optimal-val. Webbläsarklicktest blockerat (`listen EPERM`, fil-URL
blockerad). PR #47 mergades till `main` i `5f0baa6bfa063cbb873f0f01e9a266535c6bd494`.
Ingen publicering har gjorts. Källmappen hämtades först som ZIP utan Git-metadata;
grenen och PR:n skapades via GitHub-anslutningen från verifierad `main`.
