# Projektstatus - Platsgenerator 1.0

Gren: `experiment/platsgenerator`. Arbetet utgår från commit
`049a83f1cfa5fed4e94e0d4291aaba087b2de8d7`. Separat utveckling, ingen integration i main eller Vilda.

## Aktuell version
- `dist/platsgenerator.html`: fristående offlinebygge. Bygg med `node scripts/build-place.mjs`.
- `dist/place-engine.js`: hierarki, ekonomi och stabila personalplatser från 0.2. `operations(node)` beskriver verksamheters tjänster, resurser, insatsbehov, personalantal, kapacitet och lokal kontext utan att simulera lager eller varuflöden. Behovsdefinitionerna driver nu både profilens insatslista och leverantörslänkarna. Stadens stadsdelar genererar inte gårdar; leverantörstexter visar namn och håller plats-ID:n i ett separat fält.
- `dist/place-ui.js`: visar verksamhetsprofilen när en plats utvecklas.
- `dist/npc-generator.js`: gemensam NPC- och rollgenerator. Originalkatalog är fortsatt standard; ny katalog kan injiceras. Strikt yrkesval, valfritt stabilt ID och arbetskontext för plats-NPC.
- `dist/place-staff.js`: yrkesprofiler för åtta verksamhetstyper, arbetsuppgifter och kontext; använder den gemensamma NPC-modulen. Liten verksamhet kan ha fler uppgifter per person.
- `dist/model.js` återanvänder och återexporterar nu samma NPC-funktioner i stället för en separat implementation. Start-NPC:n behåller samma utseende- och porträttdata.
- `dist/names.js` och `dist/random.js` oförändrade från basen. Inga ändringar på övriga grenar.

## Verifiering
`node scripts/build-place.mjs`: godkänd. `node --test tests/place-npc.test.js`: 10/10 godkända. Täckning inkluderar 1 050 NPC/rolljämförelser, 1 920 personalkombinationer, 480 världar, 33 662 platser, 64 366 personer, alla fyra befolkningsmixar, varje nytt invånarspann och en regression som bekräftar att ändrat visat invånarantal inte ändrar byns funktioner. Offline-HTML överensstämmer med ESM-källan. Hela repoets testsvit är inte verifierad i detta underlag. Webbläsarkontroll kördes inte.

## Kvar
- Granska svensk text och trovärdighet med representativa genererade fall. Ekonomin är fortfarande en preliminär efterfrågemodell, inte kvantitativa varuflöden.
- Fortsätt separat på `experiment/platsgenerator`; överför inte kod till main eller Vilda utan uttryckligt godkännande.

## Ändringar i 0.9
- Bybefolkning gjordes seedstyrd och samma seed ger samma storlek och antal.
- Platsens yrkesprofiler använder senaste fristående NPC-modul från `experiment/npc-generator` (commit `42b577e9738f211ac275c53555288b1051e8da79`) via `generateNPCFromSeed`. Den exporterade `professionCatalog` följer med i offlinebygget.
- Ortens namn använder den gemensamma namngeneratorn. Storleksvalet ”Varierad · seedstyrd” låter samma seed reproducera både storlek och befolkning.

## Ändringar i 1.0
- Byars seedstyrda spann är liten 45–80, medel 120–350 och stor 400–700 invånare. Det visade antalet är kosmetiskt; ekonomi och resandeflöde använder storlekslägets mittvärde. Bemanningsskalan följer valt storleksläge i stället för att växla vid 150 och 600 invånare.
- Platsens arbetare får seedstabilt folkslag ur `localAncestryMix`, vars vikter varierar mellan jordbruksbygd, handelsväg, kust och gruvbygd. Yrkesval är inte låsta till ett folkslag.
- Vikterna är en projektstandard inspirerad av 5e:s mänskliga majoritet i många världar. De är inte officiella D&D-andelar och kan justeras per setting.

## Verifiering i 1.0
- `node scripts/build-place.mjs` och `node --test tests/place-npc.test.js` godkända: 10/10.
- Samma seed ger samma bybefolkning och folkslag. Testerna verifierar spann, mänsklig majoritet i varje lokal mix, yrken utan folkslagslåsning och att verksamhetsstorlek håller sig inom valt läge.
- Webbläsarkontroll och resten av repositoryts testsvit kördes inte.

