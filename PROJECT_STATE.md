# Projektstatus · Äventyrsklubben, webbversionen

Funktionell router 12: `97c3677cbf7208eab84b51aeb7db3ecdc7f3d063`.

## Källa och avgränsning

Entré: `dist/index.html` / `dist/app.js`; aktuell router `adventure-edition12.js`.
Router 12 ger återhämtning och försvar ny, versionsmärkt katalogtext. Äldre
router 11 och katalogutgåva 9 är oförändrade. Webbversionen hålls separat från
Vilda äventyr.

## Senast verifierat · 1 december 2026

- 244/244 tester passerade.
- 99 genereringar: 90 konfigurationer och nio reproducerbarhetskontroller.
- Alla åtta aktuella familjer samt äldre spridning, fyra miljöer, tre speltoner,
  tre farligheter och två längder ingår. Ingen fullständig korsprodukt.
- Inga automatiska fynd. NPC-namn varierade i nio jämförbara grupper.
- 90 struktursignaturer är proxyer, inte bevis på semantiskt unika äventyr.
- Nio faktiska fall granskades fokuserat. Ingen manuell browser-QA denna omgång.

Verifiering och underlag: `docs/baseline/2026-12-01-edition12/`. Den tidigare
router 11-baslinjen är bevarad i `docs/baseline/2026-12-01/`.

## Återanvändning

Läs denna fil först. Se `ARCHITECTURE.md` och `DESIGN_RULES.md` för relevant del.
Adapter: `scripts/engine-adapter.mjs`; körning: `scripts/baseline.mjs`.
Resultat och berättelsegranskning: `docs/baseline/2026-12-01-edition12/`.

## Nästa steg

1. Undersök återkommande rum/upplägg i expeditionen som nästa större
   variationsfråga. Bevara samtliga äldre kompilatorer och sparade utfall.
2. Kvarstående lågprioriterad språkfråga: räddningsstartens syftning i
   `web-baseline-rescue-1`; hantera separat i ny utgåva.
3. Ingen kodöverföring till Vilda äventyr utan uttryckligt godkännande.
