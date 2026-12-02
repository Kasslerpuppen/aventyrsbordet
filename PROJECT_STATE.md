# Projektstatus – Vilda äventyr

Källa: `Kasslerpuppen/aventyrsbordet` på GitHub, gren
`experiment/miljo-motstand`. Utgå från grenens senaste commit.

## Fryst baslinje

Den aktuella versionen utgår från verifierad Kontrollversion 3, källrevision
`55f7b41`. Den frysta HTML-referensen finns i
`artifacts/aventyrsklubben-vilda-aventyr-kontroll-3.html` (755 791 byte,
SHA-256 `805eee17d162fef25edc8347ef606f2bcbd72b07047db6af0f07c30f62f3112e`).
Ändra inte referensen när källorna vidareutvecklas.

## Senaste ändringar

- **Återskapa från frö** återställer de byggdelar som slumpades fram för
  valt frö och vald grundhistoria. Manuella byggdelsval anges separat.
- Motståndarens NPC-mål har en egen avsiktstext som binds till `need`; andra
  motstånd utan `goal` använder den tidigare fallbacken.
- Jämförelsegridden behåller valt kännetecken och spår. Föremål väljs fortsatt
  för kompatibilitet i varje kombination. Tidigare gav standardfröet Vinröd
  halsduk i alla 45 kort fast formuläret visade Korpformat bronsspänne.
- Knappen **Slumpa äventyr** väljer grundhistoria, kompatibla delar och ett nytt
  synligt frö. Samma frö och grundhistoria kan återskapa resultatet.
- `dist/wild-lab.html` visar aktuell version, utan gamla versionsetiketter.

## Verifiering

- `npm test`: 190/190 tester passerade. Formulärets knapphändelser kördes
  i Node för båda grundhistorierna, inklusive ogiltigt frö.
- Fristående HTML: 36 moduler, 757 210 byte.
- Adapter: 2 684 genereringar, 54 reproducerbarhetskontroller, 216 förväntade
  avvisningar och 24 mekaniska signaturer; inga fel.
- Start, mål och möjliga insatser lästes i åtta stratifierade fall över båda
  grundhistorierna, alla tre miljöer och alla tre motstånd.
- Webbläsarprov återstår. Körmiljön saknade lokal Chromium och
  molnwebbläsaren blockerade öppning av offlinefilen.

## Nästa steg

Prova offlinefilens flöde för slumpning, återskapande och manuella val i
webbläsare när HTML-filen kan öppnas direkt.
