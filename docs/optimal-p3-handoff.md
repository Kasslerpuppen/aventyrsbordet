# Optimal P3 – handoff

## Kontrollpunkt

P3 är genomförd lokalt ovanpå P0–P2-revisionen. Den kompilerade Optimal-planen är fortsatt enda källa för spelbara handlingar. Projektionen skapar ett separat kort per `plan.actions` och bevarar alla strategivägar för varje kort.

Varje kort innehåller:

- handlingsfunktion och operation,
- strukturerade krav och kontroller,
- samtliga fysiska strategivägar,
- egna framgångs- och misslyckandekonsekvenser,
- kostnader, effekter och beroenden.

Den äldre textprojektionen (`possible-paths`, `success-consequences`, `failure-consequences`) finns kvar för V20-kompatibilitet men är inte den nya primära datastrukturen.

## Verifiering

Testmanusets befintliga tre scener exponerar 3, 4 respektive 2 handlingar. Korten är en 1:1-projektion av motsvarande kompilerade planhandlingar och följer med genom ordinarie produktväg, JSON-rundtur och sparstruktur.

Riktat test: `tests/optimal-action-projection.test.js`.

## Ändrade filer

- `dist/optimal04/realize.js`
- `dist/optimal02/projection.js`
- `tests/optimal-action-projection.test.js`

## Begränsning

P3 kan inte verifieras mot `Under snön` eftersom manusets källkod inte finns i den verifierade arbetskopian. Ingen manusdata har återskapats eller specialkodats.

Nästa etapp är P4: en valfri, deklarativ projektion för villkorat efterspelsstöd utan interaktiv tillståndsmotor.
