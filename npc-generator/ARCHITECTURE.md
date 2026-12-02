# Arkitektur och kontrakt

## Källmoduler

- `src/npc-generator.js` bevarar API:erna `generateNPC(options)`,
  `generateRoleNPC(slot, excludedNames, options)` och `professionNames` från
  platsgeneratorns verifierade modul. `professionCatalog` är en ny additiv
  export som ger konsumenter möjlighet att kopiera och utöka grundkatalogen.
- `src/names.js` ansvarar fortsatt för namntraditioner och namnformer.
- `src/random.js` innehåller den seedade PRNG:n från platsgeneratorn.
- `src/seeded-npc.js` är ett frivilligt adapterlager. `generateNPCFromSeed`
  injicerar en deterministisk `pick`-funktion och ett stabilt ID.
  `generateNPCVariants` skapar separata underseeds i formen
  `<seed>/npc/<nummer>`.
- Måltexten får en enda avslutande punkt. Grundkatalogens formuleringar är
  oförändrade; anpassade yrken som redan har slutpunkt normaliseras.

## Kompatibilitet

Den grundläggande NPC-generatorns standardkatalog, valordning, namnlogik,
personlighetslogik, returdata och rollgenerator ändras inte. `catalog`,
`strictProfession`, `pick`, `id`, `nameStyle`, `nameForm` och `excludeNames`
fortsätter vara stödda. Seedade anrop är ett separat API och påverkar inte
äldre anrop.

## Webbbygge

`scripts/build.mjs` bäddar in namnmodulen, NPC-modulen och seed-adaptern i
`dist/npc-generator.html`. Bundlen använder samma källfiler som testerna,
utan externa bibliotek eller nätverksanrop. UI:t tar en katalog i JSON-format;
varje profil kräver `name`, `tags` (stränglista) och `goal` (sträng).

## Tester

`tests/npc-generator.test.js` jämför mot en fryst äldre implementation,
kontrollerar utbyggnad av katalog, stabila identiteter och seedade varianter,
samt jämför fristående HTML-bundle med ESM-källan.
