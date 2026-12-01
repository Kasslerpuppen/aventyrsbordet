# Projektstatus – Vilda äventyr

Uppdaterad 2026-12-01. Gren: `experiment/miljo-motstand`. Det som finns på
grenen är projektets aktuella version. Källan hämtas via Sites-projektet
`appgprj_6b0c3a7e610081919b08c0f7b95af3bd`. Användaren har meddelat att version
4 är raderad; fortsätt från aktuell gren utan att vänta på en ny beteckning.

## Fryst baslinje

Den aktuella versionen utgår från verifierad Kontrollversion 3, källrevision
`55f7b41`. Den frysta HTML-referensen finns i
`artifacts/aventyrsklubben-vilda-aventyr-kontroll-3.html` (755 791 byte,
SHA-256 `805eee17d162fef25edc8347ef606f2bcbd72b07047db6af0f07c30f62f3112e`).
Ändra inte referensen när källorna vidareutvecklas.

## Senaste ändringar

- Motståndarens NPC-mål har en egen avsiktstext som binds till `need`; andra
  motstånd utan `goal` använder den tidigare fallbacken.
- Jämförelsegridden behåller valt kännetecken och spår. Föremål väljs fortsatt
  för kompatibilitet i varje kombination. Tidigare gav standardfröet Vinröd
  halsduk i alla 45 kort fast formuläret visade Korpformat bronsspänne.
- Knappen **Slumpa äventyr** väljer grundhistoria, kompatibla delar och ett nytt
  synligt frö. Samma frö och grundhistoria kan återskapa resultatet.
- `dist/wild-lab.html` visar aktuell version, utan gamla versionsetiketter.

## Verifiering

- `npm test`: 189/189 tester passerade.
- Kandidatbygge: 36 moduler, 756 917 byte.
- Adapter: 2 684 genereringar, 54 reproducerbarhetskontroller, 216 förväntade
  avvisningar och 24 mekaniska signaturer; inga fel.
- Regressionstest, adapterns summering och granskning finns i
  `checkpoints/compare-random-2026-12-01/`.
- Webbläsarprov blockerades: Chromium-binären saknas i körmiljön och
  molnwebbläsaren kunde inte nå den lokala servern. UI-händelser är inte
  manuellt verifierade. Ingen publicering gjordes.

## Nästa steg

Fortsätt från denna version och status på `experiment/miljo-motstand`.
Om UI-flödet ska provas visuellt behövs en tillgänglig lokal webbläsare eller
preview. Publicering och överföring till webbversionens `main` ingår inte.
