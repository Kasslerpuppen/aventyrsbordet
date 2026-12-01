# Prov: miljö och motstånd

Isolerat från Äventyrsklubbens publicerade version 4, commit
`1cb2ab18326250dd91440faf039b8a1e84eb1ea8`.
Gren: `experiment/miljo-motstand`. Publicera inte över den andra chattens arbete.

Ett fast skelett (ömsesidigt bundna resurser) och två fasta mål kombineras med
tre miljöer och tre motstånd. Miljön binder transportens funktion, kapacitet,
spår och framkomlig färdväg. Motståndets handlingar, villkor och följder kommer
från fristående data. Endast stormen har tidssteg; tredje part och oroligheter
har uttryckligen ingen klocka.

Detta är ett experiment, ännu inte en generell generator för alla skelett.
Avsikten är att jämföra axlar utan att namn eller ändrade mål räknas som
extra variation. Provsidan skriver inget till den publicerade appens lagring.
Dess provtillstånd är inte ett importformat för huvudappen.

## Köra och granska

- `npm test` kör hela projektets tester, inklusive de nya axelproven.
- `sites-preview start /absolut/sökväg/till/denna/worktree` ger lokal förhandsvisning.
  Öppna `axis-lab.html` under den URL som kommandot returnerar.
- `node scripts/build-axis-lab.mjs /absolut/sökväg/prov.html` skapar en fristående
  HTML-fil som fungerar utan nätverk eller installation.

`dist/axis-lab-content.js` innehåller oberoende byggdelar.
`dist/axis-lab-engine.js` binder dem till den oförändrade version 4-motorn.
`tests/axis-lab.test.js` visar bland annat att en fjärde miljö och ett fjärde
motstånd ger nya kombinationer utan ändringar i motorn eller textvisningen.

Knapparna registrerar det gruppen faktiskt genomfört. Förslag till insatser
är exempel, och egna lösningar kan registreras. Att hantera motståndet
uppfyller inget av huvudmålen. Stormsteg och andra uttryckliga följder
bevaras i historiken även om gruppen senare löser problemet.
