# Projektstatus - Platsgenerator 0.3

Gren: `experiment/platsgenerator`. Bas: webbversionens commit
`f853eb6a719339ec1f08db3f7a356bd6133841a5`. Separat utveckling, ingen integration i main eller Vilda.

## Aktuell version
- `dist/platsgenerator.html`: fristående offlinebygge. Bygg med `node scripts/build-place.mjs`.
- `dist/place-engine.js`: hierarki, ekonomi och stabila personalplatser från 0.2.
- `dist/npc-generator.js`: utbruten ursprunglig person- och rollgenerator. Originalkatalog är fortsatt standard; ny katalog kan injiceras. Strikt yrkesval, valfritt stabilt ID och arbetskontext för plats-NPC.
- `dist/place-staff.js`: yrkesprofiler för åtta verksamhetstyper, arbetsuppgifter och kontext; använder den gemensamma NPC-modulen. Liten verksamhet kan ha fler uppgifter per person.
- `dist/names.js` och `dist/random.js` oförändrade från basen. Inga ändringar på övriga grenar.

## Verifiering
`node --test tests/place-npc.test.js`: 5/5 deltester; 1 050 jämförelser av ursprunglig NPC/rollgenerering (utan slump-UUID), 1 920 direktgenererade verksamheter och 480 samhällen (53 912 platser, 109 286 genererade NPC:er i samhällstestet). Ekonomi, struktur och personalantal mot 0.2; arbetsuppgifter, identiteter, determinism och expansionsordning. HTML/ESM jämförda. Chromium via `scripts/test-place-browser.py`: HTML-innehåll, generering, jämförelse, detaljkort, ny seed, hierarkisk expansion, inga pageerror. Direkt file:// ej verifierat. Loggar i `docs/platsgenerator/`.

## Kvar
- Den äldre `dist/model.js` från basen har ännu inte kopplats till den nya NPC-modulen. Platsgeneratorn använder den utbrutna modulen; gemensam användning inom hela grenen är nästa avgränsade integrationssteg. Behåll standardkatalog och äldre anropskontrakt. Kör full regression när hela källträdet är tillgängligt.
Terminal saknar DNS-åtkomst till GitHub; hela webbversionens 251 tidigare tester har inte körts om. Inga Sites-publiceringar. Ekonomin är en preliminär efterfrågemodell, ej kvantitativa varuflöden. Yrkesinnehåll och lokal kontext behöver breddas. Efter kompatibilitetsintegrationen: kapaciteter, konkreta resurser, tjänster och behov; granska svenska och trovärdighet med representativa fall.
