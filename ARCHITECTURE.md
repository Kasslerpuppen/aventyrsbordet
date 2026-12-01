# Äventyrsklubben – Vilda äventyr

## Avgränsning och startpunkt

Detta dokument gäller `experiment/miljo-motstand`, inte den parallella webbversionen.
Bekräftad leverans: `artifacts/aventyrsklubben-vilda-aventyr-kontroll-3.html`, byggd från
`55f7b41`. HTML-filen är en fristående, oförändrad referens med 36 paketerade moduler.
Aktuell status och kontrollsumma finns i PROJECT_STATE.md.

## Faktiska moduler

| Ansvar | Modul och gränssnitt |
| --- | --- |
| Försvinnande | `wild-lab-engine.js`: `generateWildLab(options)`, `checkWildLab(lab)`, `canCompleteWildLab(lab, world)` |
| Ömsesidigt beroende/vatten | `axis-lab-engine.js`: `generateAxisLab(options)`, `checkAxisLab(lab)` |
| Innehåll | `wild-lab-content.js`, `wild-lab-components.js`, `axis-lab-content.js`: oberoende orsak, miljö, motstånd, kännetecken, spår och föremål |
| Kompatibilitet | `wildComponentChoices(options)` använder delarnas egenskaper; `lab-components.js` väljer, binder och validerar |
| Följder i spel | `lab-world.js`: `newAxisWorld`, `axisActionEligibility`, `performAxisAction`, `advanceAxisResistance`, `labGoalReached` |
| Personer | `lab-npcs.js` anropar befintliga `generateRoleNPC` i `model.js`; `lab-npc-view.js` visar korten |
| Presentation | `wild-lab-app.js`/`wild-lab.html`; äldre vattenvy i `axis-lab-app.js`/`axis-lab.html` |
| Paketering | `scripts/build-axis-lab.mjs`: lokala modul-fabriker till en HTML-fil |

Försvinnandets dataflöde: val → kompatibla delar → namngivna NPC:er → lexikala
bindningar → platser/insatser/villkor → kontroller → presentation. Vattenprovet
använder den frysta kompositionsmotorn och dess aktivitetskatalog. Ingen kod
hämtas från den parallella utvecklingsgrenens aktuella motor.

`seededRandom` i `random.js` har separata strömmar per byggdel och NPC-roll.
Samma frö/val ska bevara resultatet; nytt frö kan ändra personer och slumpade delar.
Ändrat kännetecken ska uppdatera bevis och prosa utan att byta personidentiteter.

## Testgräns

`scripts/test-adapter.mjs` kör den levererade HTML-filens verkliga modul-fabriker i
Node VM. Endast startanropet byts i minnet för att exponera motorns exporter;
HTML och motorkällor skrivs aldrig om. Ingen import av en annan motor används
som reservväg. Okänt paketformat avvisas.

Adaptern återanvänder motorernas kontroller och det gemensamma världskontraktet,
kompletterar med referens-/text-/NPC-kontroller och skriver fulla normaliserade
JSONL-resultat, komprimerade som XZ. `scripts/audit.py` är en oförändrad kopia
från den installerade testskillen. VM-provet kör inte DOM-händelser.

## Överlämningspaket

`HANDOFF.md` pekar ut referensversion, läsordning och nästa föreslagna uppdrag.
Aktuella regressionsresultat och integritetskontroller finns separat i
`checkpoints/handoff-2026-12-01/`; den historiska baslinjen lämnas orörd.
Det portabla paketet innehåller HTML, adapter och dokumentation. Modulutveckling
och projektets källjämförande tester kräver också källgrenen; `dist/` ingår inte
i paketet och ersätts inte med webbversionens källor.
