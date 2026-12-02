# Projektstatus - Platsgenerator 0.9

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
`node scripts/build-place.mjs`: godkänd. `node --test tests/place-npc.test.js`: 7/7 godkända, inklusive 1 050 jämförelser av ursprunglig NPC/rollgenerering, 1 920 personalkombinationer, 480 världar, 33 959 platser, 69 380 genererade personer, 96 verksamhetskombinationer och 120 stadskonfigurationer utan gårdar i stadsdelar. Regressionen verifierar att behov och leverantörsposter har samma namn och antal. Hela repoets testsvit är inte verifierad i detta underlag. Chromium-kontrollen kördes inte; ingen lokal Site eller server startades.

## Kvar
- Granska svensk text och trovärdighet med representativa genererade fall. Ekonomin är fortfarande en preliminär efterfrågemodell, inte kvantitativa varuflöden.
- Fortsätt separat på `experiment/platsgenerator`; överför inte kod till main eller Vilda utan uttryckligt godkännande.

## Ändringar i 0.9
- Bybefolkning är seedstyrd inom storleksbanden 45–65, 180–260 och 600–700. Banden ligger på var sin sida om befintliga bemanningsgränser (150 och 600), så varierade invånarantal ändrar inte storleksklassens struktur.
- Platsens yrkesprofiler använder senaste fristående NPC-modul från `experiment/npc-generator` (commit `42b577e9738f211ac275c53555288b1051e8da79`) via `generateNPCFromSeed`. Den exporterade `professionCatalog` följer med i offlinebygget.
- Ortens namn använder den gemensamma namngeneratorn. Storleksvalet ”Varierad · seedstyrd” låter samma seed reproducera både storlek och befolkning.

## Verifiering i 0.9
- `node scripts/build-place.mjs` och syntaxtolkning av berörda moduler godkända.
- Riktad kontroll: 240 byseeds över tre storlekar bekräftar reproducerbarhet, rätt spann och variation; en värdshus-NPC bekräftar yrke/arbetsplats från senaste modulen. Full projekttestsvit och webbläsarkontroll körs inte i den här ändringen.

