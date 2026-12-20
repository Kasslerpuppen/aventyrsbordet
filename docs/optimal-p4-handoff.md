# Optimal P4 – handoff

## Kontrollpunkt

P4 är genomförd lokalt. Manus kan deklarera ett variabelt antal `afterplays` med egna id:n, villkor, spelledarstöd och konsekvenser. Katalogvalideringen avvisar dubbletter och ofullständiga efterspel.

Efterspel projiceras separat i scenariot och i sparade scenkort. De får `structuredSupport: true` och `automatic: false`. Ingen status, automatisk utlösning eller ny tillstånds-/kampanjmotor har införts.

## Verifiering

- Ett syntetiskt kontrakt med två efterspel bevarar båda, inklusive strukturerade villkor och konsekvensdata.
- Ordinarie `När huvudstaden fick hjul` saknar deklarerade efterspel och får därför en tom lista; inga efterspel uppfinns.
- P3-handlingarna påverkas inte.

Riktat test: `tests/optimal-afterplay.test.js`.

## Ändrade filer

- `dist/optimal04/catalog.js`
- `dist/optimal04/realize.js`
- `dist/optimal02/projection.js`
- `tests/optimal-afterplay.test.js`

## Begränsning

Ingen av de två återbrukade manusimplementationerna med fem efterspel finns som källkod i arbetskopian. P4-kontraktet är därför verifierat med den generella projektionen och ett syntetiskt deklarativt test, men inte mot ett saknat manuspaket.

Nästa etapp är P5: utfällbara handlingskort i befintlig presentation, sparade scenkort och generell svensk namn-/genitivbindning.
