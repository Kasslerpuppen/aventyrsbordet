# Projektstatus · Äventyrsbordet

Publicerad app: https://kasslerpuppen.github.io/aventyrsbordet/

## Produktbas

- Verifierad bas för den här grenen: `origin/main` `802d4546a9776fd7a2428c710c673b19234fa2b1`; enda produktentré är `dist/index.html`.
- Optimal 1.1 och 1.2.1 är kvar som motorer. De aktiva produktkatalogerna har noll registrerade äventyr. Äldre fristående äventyrsformat är fortsatt avvecklade.
- Äventyrsgeneratorn visar ett tomt katalogläge tills nytt innehåll registreras; gamla äventyrskoder kan inte aktivera historiskt innehåll via produktvägen. Befintliga sparade kampanjer och övriga generatorer lämnas orörda.
- Optimal 1.2-produktadapter: `1.2.1`; nästa manus blir en ny uttrycklig registrering.
- Karteditor: 58 SVG-illustrationer, datamodell v4; senaste `main` tar bort den oavsiktliga bakgrundsplattan från Sjö 3.

## Fristående platsgenerator

- Värdshus och handelsbodar har seedade exteriör-/interiörbeskrivningar; värdshus får meny, nattpris och rumskapacitet. Handelsbodar får butikstyp, lång varulista och lagersaldo. Handelsbodstyp visas bara när handelsbod är vald.
- Namn byggs av ett stort förledsbibliotek och butikstypens passande mellan-/slutled; svenska sammansättningar och genitivformer är hanterade. De 80 senaste namnen undviks per öppen generatorsession.
- Värdshuspriserna följer överenskommen D&D 2024 SRD-bas; handelsbodarnas varupriser är spelbara riktvärden.

## Äventyrsinnehåll · nystart

- `dist/optimal-catalog.js` är produktens explicita registreringslista för respektive Optimal-version. Båda listorna är tomma. Nya manus ska lägga till sitt eget ID där efter att data har införts i motorvänlig katalogform.
- Tidigare moduler finns kvar som avregistrerad historisk motor- och regressionsevidens; de ingår inte i produktens slumpning, listor, kodöppning eller omval. Testerna använder en uttrycklig testkatalog, aldrig produktlistan.
- `npm run test:gui` kontrollerar först den verkliga produktkatalogen, därefter det historiska genererings-/sparflödet i en tillfällig isolerad testkopia när äldre referensäventyr inte är registrerade.
- Nytt äventyr: separat gren från aktuell verifierad main, ett godkänt manus, strukturerade generatorbeställningar enligt aktuell Place Engine-katalog, kontrollerad preview före PR.

## Porträttverkstad · 1.9.0

- Porträttgeneratorn är inkopplad i ordinarie `dist/index.html`; SVG-källorna och Orc-delarna finns i `dist/portrait-assets/`.
- Regler för ras och ålder, ansiktsdelar, hår/skägg, färger och utrustning finns kvar; porträttpanelen visar inga Behåll vid slumpning-kryssrutor. Dubbelhaka är ett överlägg på obligatoriskt ansikte. Mustasch följer munnen och näsans Y-gräns; mun och skägg renderas under mustasch/skägg.
- Orcmunnar, koger/band, axelskydd och spegling har separata mappningar enligt källmaterialet. Skägg och mustasch renderas över övriga ansikts- och hårdelar. Personkort tar emot exporterade SVG-porträtt; andra bildformat komprimeras fortsatt till JPEG.
- NPC-generator 0.13.0: nio seedade, yrkes-/rollmedvetet valda statblockprofiler. Personbeskrivning och porträtt synkar ålder, hår-, ögon- och klädfärger. Fristående porträtt är valfria; nästlade plats-/äventyrs-NPC:er får porträtt automatiskt utan separat exportknapp. Civil är standard; Äventyrare tillåter utrustningsdelar.

## Nästa steg

- Lägg till nya, godkända äventyr ett i taget. Håll Optimal 1.1 och 1.2.1 som motorer; ändra inte övrig produktlogik i ett manusuppdrag.
