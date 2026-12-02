# Projektstatus - Platsgenerator 0.4

Gren: `experiment/platsgenerator`. Bas: webbversionens commit
`f853eb6a719339ec1f08db3f7a356bd6133841a5`. Separat utveckling, ingen integration i main eller Vilda.

## Aktuell version
- `dist/platsgenerator.html`: fristående offlinebygge. Bygg med `node scripts/build-place.mjs`.
- `dist/place-engine.js`: hierarki, ekonomi och stabila personalplatser från 0.2.
- `dist/npc-generator.js`: gemensam NPC- och rollgenerator. Originalkatalog är fortsatt standard; ny katalog kan injiceras. Strikt yrkesval, valfritt stabilt ID och arbetskontext för plats-NPC.
- `dist/place-staff.js`: yrkesprofiler för åtta verksamhetstyper, arbetsuppgifter och kontext; använder den gemensamma NPC-modulen. Liten verksamhet kan ha fler uppgifter per person.
- `dist/model.js` återanvänder och återexporterar nu samma NPC-funktioner i stället för en separat implementation. Start-NPC:n behåller samma utseende- och porträttdata.
- `dist/names.js` och `dist/random.js` oförändrade från basen. Inga ändringar på övriga grenar.

## Verifiering
`node --test`: 256/256 tester passerade på hela grenens käll- och testträd, inklusive det nya kontrolltestet för delad modellfunktion. `node --test tests/model.test.js tests/generators.test.js`: 66/66. `node --check dist/model.js`: godkänd. Den riktade platsgeneratorverifieringen från 0.3 är fortfarande 5/5, inklusive 1 050 jämförelser av ursprunglig NPC/rollgenerering. Chromium-kontrollen kördes inte på nytt i detta steg; platsgeneratorns UI och bundle ändrades inte. Tidigare Chromium-resultat finns kvar i `docs/platsgenerator/verification-browser.txt`.

## Kvar
- Bredda yrkesinnehåll och lokal kontext genom konkreta resurser, tjänster, behov och kapaciteter; kontrollera att kombinationerna fungerar över plats- och verksamhetstyper.
- Granska svensk text och trovärdighet med representativa genererade fall. Ekonomin är fortfarande en preliminär efterfrågemodell, inte kvantitativa varuflöden.
- Fortsätt separat på `experiment/platsgenerator`; överför inte kod till main eller Vilda utan uttryckligt godkännande.

