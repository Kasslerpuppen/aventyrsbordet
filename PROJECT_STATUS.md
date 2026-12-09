# Projektstatus · Äventyrsbordet

Uppdaterad 8 december 2026.

## Beslut och gemensam bas

Användaren har uttryckligen beställt merge av nya GUI:t och borttagning av det
gamla. GUI-grenen 29841bf innehöll ännu den gamla app-renderaren. Den har nu
ersatts med GUI:t från aventyrsbordet-gui-arbetsyta-working-tree(1).html.
PR #5:s historik är sammanfogad i main via e56f79a. Den avslutade grenen gui-implementation är borttagen efter integration. Pages-publicering 47656099202 lyckades för e56f79a.
Enda produktentrén är dist/index.html. Läs GUI_CONTRACT.md före UI-arbete.
App.js är nu en liten entré. Originalets kort, färger, arbetsyta och
tärningsbricka bevaras. Generatorpanelen använder repots gemensamma moduler,
inte inbäddade base64-kopior. Ingen äldre app-renderare finns kvar i dist.

## Moduler och verifiering

GUI, kampanjbrygga, generatorpanel och motoradapter är separata filer.
Grenen `codex/multiformat-v19-generator` ersätter äventyrstextmotorn v5 med
Textgenerator multiformat V19: formaten ”Den bundna beskyddaren” och
”Färder och upptäckter”. NPC-generator 0.11.0 och PlaceEngine 0.3 återanvänds.
Innehåll, motor, vy, kampanjbrygga och versionsmärkt JSON-kontrakt ligger i
separata filer. Den fristående NPC-generatorn ingår fortsatt som egen modul.
Användaren har bekräftat att inga V5-sparade äventyr finns; ingen migrering
behövs. Äldre V5-innehåll och den fristående V15-reserven tas bort i grenen.
Projektlogotypen används som bild i GUI:ts sidhuvud.

På main passerade tidigare 262/262 Node-tester. De tre testerna för den borttagna renderaren
ersattes av GUI-kontrakttester och ett riktigt Chromium-prov.
Chromium: tre generatorer, tillägg av äventyr, omladdning/lokal lagring och
originalets tärningsbricka passerar utan sidfel. Skrivbordets skärmbild granskad.
Samtliga andra GUI-interaktioner, mobil/Safari och gammal lagringsmigrering
är inte verifierade. V19-generatorn har därefter kontrollerats med kort, lång
och blandad text; fullständigt klickprov av den fristående HTML-filen återstår.
GUI-basen innehåller fortfarande originalets skissinnehåll
och vissa platshållarinteraktioner; detta är inte en färdig produktrelease.

## V19-granskning av bakgrund · 8 december 2026

I gränssnittet ska formatnamnet inte visa V19, och formatväljaren ska ha
”Slumpa” som standard. Slumpval av format och rike måste använda giltiga
generator-ID:n. Den tidigare slumpade rikesvägen kunde välja det ogiltiga
ID:t `human` och kasta ett TypeError. Bakgrundens interna faktarubriker ska
inte visas som prosaetiketter; beskyddarformatets fem delar grupperas som i
originalvisningen. Längre beskyddartext använder seedade arketypmallar; kort
text använder kompakta faktameningar. Färder och upptäckter ska undvika att
upprepa samma motiv/eko i flera bakgrundsdelar när ett alternativ finns.

## Äventyrsbakgrund och redigerbara scenfält · 8 december 2026

Första versionen placerade ett fristående bakgrundskort på kampanjroten och
skapade en extra öppningsscen även när V19 redan levererade en. Det är korrigerat
i `codex/gui-adventure-background-fix`, baserad på `origin/main` `05f61d0`.
GUI och CampaignBridge är nu 1.4.0. Bakgrunden ägs av äventyrsdata som en
sammanhängande redigerbar text med rubriken ”Bakgrund”; generatorns styckeindelning
bevaras, men temaorden blir inte redigeringsfält. Informationsbrickan på
äventyrsskrivbordet speglar samma text och stycken. Äldre separata bakgrundskort,
dubbla öppningsscener, scenfält med skrivskyddat genererat spelledarstöd och
den felaktiga etiketten ”Scenstöd: Misslyckande” migreras vid inläsning.

Bryggan återanvänder V19:s befintliga öppningsscen och lägger översiktens
öppning som ett alternativt fält under scenen. Formater utan en sådan scen får
en enda öppningsscen. Generatorns text för varje scen går till redigerbara fält:
uppläsning till scenöppning, möjliga val till vägar, framgång/ledtråd, situation
och eventuell övrig scennarration till spelledaranteckning samt scenens eget
bakslag till insatser. Äventyrsnivåns bakgrund och scenfält från äldre sparningar
normaliseras vid inläsning. Äventyrsskrivbordet placerar öppningen över en rad
fristående scener och eventuell avslutning under raden. En utökad arbetsyta låter
kort dras förbi den tidigare övre/vänstra nollgränsen utan att tappa pekardraget.
Skrivbordet kopplar bakgrunden till öppningen, öppningen till fristående scener
och fristående scener till en markerad slutscen med streck. Handskriven bakgrund
på ett eget äventyr blir samma typ av informationsbricka. Chromium-flödet passerar
för båda V19-formaten, alla scenmappningar, redigering och spegling mellan
redigeringsvy/skrivbord, radlayout, dragning över arbetsytans övre/vänstra kant,
migrering av äldre sparning, scenkopplingar, originalets tärningsbricka och
sidfelskontroll. `npm test` passerar 250/251; ett äldre test i
`tests/place-generator-integration.test.js` använder format- och historie-ID:na
`epic`/`bell`, som inte längre stöds. Mobil och Safari är inte verifierade.

## Kampanjradering och generatorval · 8 december 2026

Kampanjlistan byggs nu från sparade data och visar tomt läge när sista kampanjen
raderas. Kampanj, akt, äventyr och scen kan raderas efter bekräftelse; borttagning
av akt/äventyr tar med underliggande delar och rensar skrivbordskopplingar.
Generatorns val ligger kvar per flik efter generering och nollställs när resultatet
läggs till i kampanjen. Formuläråterställningen använder namngivna kontroller för att
undvika kollision med formulärets numeriska `length`-egenskap. Kampanjradering
ligger längst ned i kampanjens redigeringspanel. Syntaxkontroll passerar. Den
fristående HTML-previewen har inte klicktestats; filåtkomst via webbläsaren var
blockerad i föregående försök.

## Integrationskontroll · 8 december 2026

Ändringarna i `codex/multiformat-v19-generator` är godkända för integration.
Grenen bygger på aktuell main (`2fb38e6`); arbetsgrenen stod på `757afb7` före
den här integrationscommiten och innehåller de
bakgrunds-, generator-, raderings- och kampanjöversiktsändringar som beskrivs
ovan. `npm test`: 250/251 passerar; det kvarvarande testet använder de äldre
format-/historie-ID:na `epic`/`bell` och fallerar redan i grenens bas. GUI-testet
kunde inte köras lokalt eftersom Playwright-Chromium saknas i körmiljön. Den
publicerade Pages-sidan verifierades efter merge; workflow #6 för merge-commit
`d3a6bc6` avslutades med success. Publicerad sida: https://kasslerpuppen.github.io/aventyrsbordet/.

## Karaktärer och portal

Regelbasen är beslutad: SRD 5.2.1 / D&D 2024. Första portalen ska fungera
statiskt på Pages: lokala kopior, komprimerad fragmentlänk, JSON-reserv och
granskad import med konfliktskydd. Livesynk, bilddelning och kontrollövertagande
är uppskjutna. PR #7 / feature/character-portal är inte sammanfogad.
Dess gamla formulärlayout är pausad. En separat chatt tar fram karaktärsbladet.
Portalgrenen måste uppdateras mot den nya main-basen och koppla in sitt arbete
i rätt GUI före merge. Använd inte dess index.html/app.js som GUI-referens.

## GUI-lägesrensning och tom kampanjlista · 9 december 2026

GUI:t har ett enda redigerbart scenflöde. Växling mellan förberedelse och spel,
scenbanner, utfallsverktyg, statuskopior och tillhörande styling är borttagna.
GUI-versionen är 1.5.0; CampaignBridge och V19-integrationen är oförändrade.
Att radera den sista kampanjen lämnar användaren på den tomma kampanjlistan,
där en ny kampanj kan skapas. Chromium-kontrollen verifierar detta flöde samt
scengenerator, äventyrsbakgrund, kopplingslinjer, redigering och tärningsbricka.

## Inramning av skrivbord · 9 december 2026

GUI-versionen är 1.5.1. Fokusera-knappen ramar in alla synliga kort på det aktuella
skrivbordet och anpassar zoomnivån efter kortytan. Minsta zoom är 25 %. När ett scenkort öppnas
centreras och ramas scenens egna kort automatiskt in, så föregående skrivbords
rullningsläge inte lämnar scenmaterial utanför bild. GUI-browserprovet har
uppdaterats för fokus, zoomgräns och öppning av scen. Lokala syntax- och
GUI-kontraktskontroller passerar. Browserprovet kunde inte köras: Playwrights
Chromium saknas och nedladdningen från CDN nekades (HTTP 403).

## Zoom, nya utseenden och äventyrstext · 9 december 2026

GUI-versionen är 1.6.0. Desktopzoom med Ctrl+mushjul och zoomknapparna behåller
punkten under den senast använda muspositionen. Utseendena Míriel och Minusia
har egna färgval och separata utbytbara bakgrundsbilder som sparas lokalt.
Míriel använder sin förinställda bild höjdpassad och centrerad i sidled;
Minusia använder sin bild breddpassad och toppjusterad. Bilder komprimeras med
canvas till JPEG enligt GUI:ts lokala bildhantering. Äventyrsbakgrundens
brödtext flödar i tre spalter på bred skärm, två på mellanstor och en på smal.
Browserprovet innehåller kontroller för zoomankare, temafärger, bildbyte,
bildpassning och spaltlayout. Syntax och GUI-kontrakt passerar; `npm test`
passerar 250/251 med samma kända testfel för inaktuella `epic`/`bell`-ID:n.
Browserprovet kunde inte starta eftersom Playwright-Chromium saknas; CDN-
nedladdningen nekades med HTTP 403.

## Rollperson och spelarportal · 9 december 2026

Arbetet ligger på den nya grenen `feature/character-workspace-portal`, baserad
på den uttryckligen valda skrivbordscommiten `00932076869c4c74ad00ee0afa47d635d026af31`
(GUI 1.6.0). Fliken Skrivbord och `?view=player` öppnar båda GUI:ts kampanjcanvas.
Spelarportalen begränsar canvasen till spelarens enda vanliga `Person`-kort; ingen
separat rollpersonsbräda eller specialklass/kortstil används. Kortets sidopanel
visar attacker, resurser, utrustning och besvärjelser, använder befintlig
tärningsbricka och öppnar redigeringsformuläret. Browserprovet verifierar att
kortet går att flytta på båda skrivborden och att Skrivbord-fliken inte renderar
en parallell bräda. Utan en lokal kampanj används samma canvas med en isolerad
personarbetsyta; ingen provkampanj skapas.

Modulerna är separerade: `character-model.js` (modell v2), `character-rules.js`
(SRD 5.2.1), `weapon-catalog.js` (v1), `character-attacks.js`,
`character-records.js` (v1), `character-sheet.js` (formulär/UI),
`portal-store.js` (lokal lagring), `character-transfer.js` (delningsformat v4)
och `character-ui.js` (import/delning). Spelledarblad och spelarblad sparas i
olika lokala nycklar (`aventyrsbordet-character-desk-v2` respektive
`aventyrsbordet-player-portal-v2`). Länkdelning använder gzip i URL-fragment;
JSON är reserv. Import visar ändringar, ursprungsrevision och versionskonflikt
innan sparning. Föråldrade exporter version 1–3 läses och normaliseras.

Strukturerade poster finns för vapen/attacker, resurser, förmågor, utrustning
och besvärjelser. Vapen kan väljas i katalogen eller skapas manuellt. Attackbonus,
skada och räckvidd visas och använder GUI:ts tärningsfunktion. Förmågeresurser
kan användas och återställas på kort/lång vila. SRD-datakatalogen innehåller nio
arter, tolv klasser och 38 vapen. Automatisk nivåprogression, klass-/artförmågor,
färdighetsbonusar, räddningsslag, AC-beräkning, full besvärjelselista och
besvärjelseplatsprogression är inte implementerade. Klasser, artfördelar,
underklasser, färdigheter och regelnoteringar fylls i manuellt. Bilddelning,
livesynk och kontrollövertagande är uppskjutna.

Tester på grenen: karaktärs-, transfer-, regel- och UI-modultester passerar;
`npm run test:portal` passerar i Chromium från tom lokal lagring (delad canvas,
ingen parallell bräda, kortdragning, strukturerad sidopanel/redigering,
SRD-attack, importlänk, separat spelarlagring och mobil).
Syntaxkontroll passerar. `npm test` passerar 270/271; det kvarvarande felet är
projektets kända `place-generator-integration.test.js`, som använder avvecklade
`epic`/`bell`-ID:n. Den äldre `npm run test:gui` kunde inte slutföras i Chromium:
dess första zoomankarkontroll fallerar i automatiseringen. Den nya portalkontrollen
använder däremot den aktuella skrivbordsversionen och passerar.

Ändringarna är lokalt committade före HTML-preview. Ingen push, merge eller
Pages-publicering har gjorts.

## Scenbundna spelledaranteckningar · 9 december 2026

GUI-versionen är 1.6.1. En scen med text i fältet Spelledaranteckning visar nu
ett separat anteckningsblad på scenens skrivbord. Bladet redigerar samma
`scene.notes`-fält och följer scenen; tomma fält ger inget blad. Fristående
`Anteckning`-kort går fortsatt att skapa från skrivbordets materialmeny.
Spelarportalen visar fortfarande endast rollpersonskortet. Ingen sparmigrering
krävs eftersom det scenbundna bladet härleds från befintlig scen-data.

Ändringen är lokal på `feature/character-workspace-portal`, baserad på den
uttryckligen valda skrivbordscommiten 0093207. `git diff --check` passerar.
Automatiska tester och webbläsarkontroll kördes inte för denna ändring.
Ingen push, merge eller Pages-publicering har gjorts.

## Míriel-kontrast och tom första start · 9 december 2026

GUI-versionen är 1.6.2. Generatorfönstret får Míriels ljusa ytfärg med mörk
text, så rubriker och hjälpetiketter inte hamnar mörkt på mörkt. Det hårdkodade
första proväventyret är borttaget; en ny installation börjar på kampanjlistan
utan kampanj. Befintliga lokala kampanjer och sparade äldre kampanjdata bevaras.

Ändringen är lokal på `feature/character-workspace-portal`. De ocommittade
portaländringar som fanns vid arbetets start blev under tiden committade som
`61c7bd5` (Use campaign canvas for character desk); de är bas för den här
ändringen. `git diff --check` passerar. Ingen automatisk test- eller
webbläsarkontroll kördes. Ingen push, merge eller Pages-publicering har gjorts.

## Rollpersonens canvas utan kampanj · 9 december 2026

GUI-versionen är 1.6.2.
Rollpersonens Skrivbord-flik och spelarportal använder den kanoniska kampanjcanvasen.
När ingen kampanj finns används en tillfällig, isolerad canvas med enbart Person-kortet;
den skapar ingen kampanj och sparar positionen i en separat lokal nyckel. Spelarvyn
kan inte lägga till kampanjmaterial. Den gamla fristående `playerDesk()`-renderaren
är borttagen. Strukturerad strid, resurser, utrustning, besvärjelser och vila finns
i canvasens sidopanel; redigering öppnas separat från kortet.

`npm run test:portal` passerar i Chromium från tom lokal lagring. Provet kontrollerar
kampanjcanvas via båda ingångarna, ingen parallell bräda, kortdragning, sidopanel,
tärningsknappar, redigering, delningsimport och separat portal-lagring. Ingen push,
merge eller Pages-publicering har gjorts.

## Visningstext på äventyrskort · 9 december 2026

GUI-versionen är 1.6.3. Äventyrskortets skrivbordssammanfattning hämtar nu
inledningen från äventyrsdatats bakgrund, med publik öppningstext och därefter
beskrivning som reserv. Den använder inte längre `note`, eftersom generator-
bryggan lagrar insatser och spelledarhemlighet där. Spelledaranteckningar finns
kvar i äventyrsredigeringen.

Ändringen är lokal på `feature/character-workspace-portal`. `git diff --check`
passerar. Automatiska tester och webbläsarkontroll kördes inte. Ingen push,
merge eller Pages-publicering har gjorts.

## Äventyrstext och Pages · 9 december 2026

UX-integrationen är mergad till `main` via PR #11. Integrationscommit:
`02bd5aef8748759f0be3eac3641475c6a38014e8`. Pages-workflowen för committen
slutfördes med resultatet `success`, och den publicerade webbplatsen öppnades.
Kontrollen visade att äldre sparade kampanjer kan ha `Insatser` och
`Spelledarhemlighet` kvar i bakgrundstexten efter en äldre migrering.

Uppföljningen är mergad via PR #12, mergecommit
`bf12b6aa4aba977c0470c77742c8e7f2fe422b93`. Modulen
`adventure-public-text.js` 1.0.0 återför privata stycken till
spelledaranteckningen och utesluter dem från bakgrundskort och
skrivbordssammanfattningar. Pages-workflow #8 slutfördes med `success`.
Den publicerade kampanjen verifierades på nytt; bakgrundskortet visar endast
offentlig text och saknar `Insatser` och `Spelledarhemlighet`.

Modulens regressionstester passerar. `npm test`: 273/274; enda felet är det
sedan tidigare kända integrationstestet med inaktuella format-ID:n `epic`/`bell`.
`npm run test:portal` kunde inte starta eftersom Playwright Chromium saknas.
Installationsförsöket blockerades av HTTP 403 vid Chromium-nedladdningen.

## Nästa steg

1. Granska den nedladdningsbara HTML-previewen från den lokala rollpersonscommiten.
2. Fortsätt därefter med eventuell regelautomatisk funktionalitet och komplettera
   den befintliga GUI-browserkontrollen när dess zoomankarpåstående är utrett.

GitHub Pages publicerar dist/ från main via .github/workflows/pages.yml.
Motorernas historiska kontrakt finns i ARCHITECTURE.md och DESIGN_RULES.md.

## Grenstädning · 6 december 2026

Fem avslutade PR-grenar borttagna: gui-implementation, scenario-place-business,
scenario-only-generator, publish-static-app och integrate-place-npc-generators.
PR #7 riktas nu mot main; portalgrenen är ännu inte uppdaterad mot main och
har mergekonflikter. Ingen produktkod ändrades vid städningen.
Kvar: main, feature/character-portal, codex/gui-browser-ci samt tre experiment:
experiment/miljo-motstand, experiment/npc-generator och experiment/platsgenerator.
Experimenten har egen historik och behålls tills deras innehåll bedömts.
Den nya rollformulärsprototypen har ingen separat publicerad GitHub-gren i
kontrollerad grenlista. Anta inte att dess arbete är sparat i portal- eller CI-grenen.
