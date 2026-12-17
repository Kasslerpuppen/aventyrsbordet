# Optimal 0.3 — litterärt kontrakt L1

Lokal kandidat, ovanpå integrerad 0.2. Produktentrén är fortfarande dist/index.html. V20:s yttre fält och CampaignBridge bevaras. En uttrycklig O01- eller O02-kod går via äldre generator, inte L1.

## Genereringskedja

`optimal03/product-entry.js` väljer O03 eller arkivversion. `api.js` läser och validerar versionsbunden kod `O03~l1~<O01>~<layout>~<person>~<seed>~<entrance>~<tone>~<length>~<item>~<portrait>`; bygger O02:s funktionella värld, krav och handlingsplan; binder litterär värld före projektion. L1 är versionsbunden. Ändra inte dess reproducerande innehåll i en senare version utan ny kodversion.

`content.js` innehåller lokala gestaltade händelser och motiv. `realize.js` väljer dramaturgisk funktion, disponerar observerbara händelser, dialog, fysisk geografi och möjliga vägval. Bakgrund, mitt och slut använder samma bundna sakförhållanden. Tre öppningstyper är händelse, möte och beslut. De är inte tre nya grundhistorier. Slutscenen är oberoende och tidigare belägg kan efterfrågas villkorligt. Befintlig spelledartext bevarar konkreta krav, ledtrådar, kostnader och konsekvenser.

`places.js` härleder bestående platsbeskrivning, besöksbild, synlig väg och avskilda fakta. `people.js` binder språkbruk, kroppsspråk och porträtt från faktiska NPC-egenskaper. Alternativ kontaktperson och alternativt porträtt av samma identitet skiljs åt. `realize.js` binder dokumentationsredskap till befintligt beläggsmaterial; det ersätter aldrig själva belägget eller en regelprofil. Två redskap har skilda dokumentationssätt, inte olika magiska effekter.

## Variation och bevarande

O03 har separata omval av ingång, stämning, textlängd, geografi, kontakt, porträtt och dokumentationsredskap. Strukturerade referenser härleds från roll/slot; ingen efterhandsersättning av namn i färdig prosa. För samma O02-underlag är handlingsplanen oförändrad. De litterära alternativen är inte nya handlingsfunktioner. V20-projektionen kompletterar intern metadata för O03, inte O02. Fristående NPC- och platsgeneratorer använder också det nya uttryckslagret; distriktsvalet lagas eftersom det i 0.2 var tillåtet i formuläret men avvisades i platsmotorn.

## Reproducerbara kontroller

`npm test` (387 tester), `node tools/optimal01/tests/regression.cjs`, `node scripts/optimal02-fingerprint.mjs`, `node scripts/optimal03-audit.mjs <rapportmapp>`. Audit sparar 63 kontrollerade par, 28 hela äventyr med strukturer och sju modellgenomspelningar. `python tests/browser/optimal03-preview.py <html> --direct` testar leveransfilens origin; utan flaggan separat DOM-test med minnesadapter. Preview: `node scripts/build-standalone-preview.mjs --dist dist --out <fil> --ref <commit>`. Läs den redaktionella rapporten innan slutacceptans.
