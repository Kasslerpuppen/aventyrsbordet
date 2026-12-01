# Projektstatus – Vilda äventyr

Uppdaterad 2026-12-01. Gren: `experiment/miljo-motstand`. Det som finns på
grenen är projektets aktuella version. Källan hämtades via Sites-projektet
`appgprj_6b0c3a7e610081919b08c0f7b95af3bd`. Fjärrgrenens bas före ändringen
var `9f135b293a3de8c32d1e83d572318a8c4decaaaa`.

## Versionsgräns

Aktuell version bygger på verifierad Kontrollversion 3, källrevision `55f7b41`.
Användaren har meddelat att version 4 är raderad; den är inte längre en separat
version eller ett hinder. Fortsätt från aktuell gren utan att vänta på en ny
versionsbeteckning.

Den frysta referensen finns kvar i
`artifacts/aventyrsklubben-vilda-aventyr-kontroll-3.html` (755 791 byte,
SHA-256 `805eee17d162fef25edc8347ef606f2bcbd72b07047db6af0f07c30f62f3112e`).

## Senaste ändring i aktuell version

Motståndarens NPC-mål hade återanvänt motståndets intro. Nu får aktören en egen
avsikt: att fortsätta tjäna pengar på bristen genom att hindra hämtningen.
Målet binds till `need`; andra motståndsmoduler utan `goal` behåller fallbacken.
Regressionen provar ett nytt behov (mjöl), kontrollerar att vatten inte läcker
in och att NPC-målet skiljer sig från introtexten.

Adaptertestet bygger kandidat-HTML i temporär katalog så den frysta HTML-
referensen förblir orörd. Begränsat texturval över tre miljöer och mjöl finns i
`checkpoints/candidate-2026-12-01/candidate-review.md`.

## Verifiering

- `npm test`: 188/188 tester passerade i Sites-checkouten.
- Kandidatbygge: 36 moduler, 755 900 byte.
- Adapter: 2 684 genereringar, 54 reproducerbarhetskontroller, 216 förväntade
  avvisningar, 24 regel-/lösningssignaturer; inga fel.
- Kvitto och full regressionstestlogg: `checkpoints/candidate-2026-12-01/`.
- Adapterkörningen provar inte DOM-händelser. Ingen UI-webbläsarkontroll eller
  speltest vid bordet ingick.

## Nästa steg

Fortsätt från denna version och status på `experiment/miljo-motstand`.
Publicering och överföring till webbversionens `main` ingår inte. Lokal Vilda-
vy är `/wild-lab.html`.
