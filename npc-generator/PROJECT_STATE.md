# Projektstatus – Fristående NPC-generator 0.1

Gren: `experiment/npc-generator`. Startpunkt: verifierad platsgeneratorcommit
`d855e56a9bd7a613b00453812bc3e170c20717d8`. Projektet hålls separat från
`main`, `experiment/platsgenerator` och `experiment/miljo-motstand`.

## Nuläge

- `src/npc-generator.js` är den verifierade NPC-modulen från platsgeneratorn;
  den ursprungliga yrkeskatalogen, namnvalet, personlighetsvalet och
  `generateNPC`/`generateRoleNPC`-kontrakten är bevarade.
- `src/names.js` är den oförändrade namnmodulen. `src/random.js` ger samma
  seedade slumptalsföljd som platsgeneratorn.
- `src/seeded-npc.js` lägger till seed-baserad skapning med stabilt ID och
  separat seed per variant. Det äldre API:et behåller sitt slumpmässiga ID om
  `id` inte skickas in.
- `professionCatalog` exponeras för utbyggnad; standardkatalogen och dess
  ordning ändras inte. `catalog` och `strictProfession` fungerar fortsatt som
  injektions- respektive valideringspunkter.
- `dist/npc-generator.html` är ett fristående offlinegränssnitt med val av
  härkomst, namnform och yrke, exkluderade namn, redigerbar JSON-katalog samt
  enkelgenerering och jämförelse av tre seedade varianter.
- `tests/npc-generator.test.js` låser äldre NPC- och rollutdata, katalogens
  utbyggbarhet, seed-reproducerbarhet och likhet mellan källmodul och HTML-bundle.

## Verifiering

`npm run build`: godkänd. `npm test`: 4/4 tester passerade, inklusive jämförelse
av NPC- och rollutdata mot den äldre frysta implementationen. Källmodulerna,
byggskriptet och inbäddade UI-skriptet syntaxkontrollerades; HTML-bundlens
seedade API matchar ESM-källan. UI-testet låser nu även den svenska
statusraden för en NPC respektive tre varianter.

Sex seedade NPC-exempel granskades avseende namn, yrke, mål, replik och
hemlighet. Texterna är begripliga och spelbara i detta lilla urval; inga
ändringar av namn- eller personlighetslogiken behövdes. UI-granskningen fann
ett språkfel i pluralstatusen (`NPC:er genererade`); det är rättat till
`NPC-varianter skapade`.

Visuell Chromium-kontroll är fortfarande blockerad: `/usr/lib/chromium` pekar
mot en saknad binär i `/opt/codex/browsers/chromium`. Playwrights officiella
hämtning returnerade HTTP 403. Källtester och bundlekontroll körs, men ersätter
inte webbläsarprov.

## Nästa steg

- Kör en visuell webbläsarkontroll när en fungerande Chromium-binär finns.
- Fortsätt utveckla och granska katalogen med fler yrken och konkreta
  arbetskontexter när de definieras för NPC-generatorns fristående bruk.
- Fortsätt utveckla katalog och UI på denna gren. Överför inte ändringar till
  andra grenar utan uttryckligt godkännande.
