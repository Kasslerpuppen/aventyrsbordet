# Projektstatus · Äventyrsklubben, webbversionen

Överlämning: `HANDOFF.md`. Senaste startpunkt: `da77dcdae9ef39fa15c7d600e921f67eaf790327`.

## Källa och avgränsning

Funktionell källbas: `32ff446b27bb5a6e9dcf1a32b87590d5c21e0113`.
Entré: `dist/index.html` / `dist/app.js`; aktuell router `adventure-edition12.js`.
Webbversionen hålls separat från
Vilda äventyr. Ingen källkod eller testdata har hämtats därifrån.

## Senast verifierat · 1 december 2026

- Befintlig testsvit: 237/237 passerade före tillägg.
- Med fyra regressioner för edition 12: 244/244 passerade.
- Äldre baslinje: 90 skilda frö/val-kombinationer och nio omkörningar, totalt 99.
- Alla åtta aktuella familjer samt äldre spridning, fyra miljöer, tre speltoner,
  tre farligheter och två längder ingår. Ingen fullständig korsprodukt.
- Inga upptäckta runtime-, kontrakts-, referens-, renderings- eller backupfel i
  urvalet. Nio reproducerbarhetskontroller passerade. NPC-namn varierade i nio
  jämförbara grupper med olika frön.
- 90 observerade struktursignaturer är en proxy, inte 90 bevisat unika äventyr.
- Berättelseurval: ett fall per val, nio totalt; fokuserad granskning av prosa
  och samband, ingen uttömmande bedömning av alla körningar.
- Ingen ny manuell webbläsar- eller inloggad produktionskontroll denna omgång.

Den äldre baslinjen föregår router 12. Adaptern är uppdaterad till router 12;
ny 99-körningskatalog ska sparas efter ändringen. Ingen manuell browser-QA är
gjord i denna utvecklingsomgång.

## Återanvändning

Läs denna fil först. Se `ARCHITECTURE.md` och `DESIGN_RULES.md` för relevant del.
Adapter: `scripts/engine-adapter.mjs`. Körning och mått:
`docs/baseline/README.md`. Resultat: `docs/baseline/2026-12-01/metrics.json`
är äldre router 11; använd nästa versionerade katalog för router 12.
Berättelsefynd och prioritering: `docs/baseline/REVIEW.md`.

## Nästa steg

1. Kör baslinje 12 och spara resultat i egen katalog; granska kort ett fall per
   familj, särskilt `web-baseline-defense-1` och `web-baseline-recovery-1`.
2. Undersök återkommande rum/upplägg i expeditionen som nästa större
   variationsfråga. Bevara samtliga äldre kompilatorer och sparade utfall.
3. Ingen kodöverföring till Vilda äventyr utan uttryckligt godkännande.
