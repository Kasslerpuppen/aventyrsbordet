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

## Äventyrsbakgrund på kampanjens skrivbord · 8 december 2026

Dungeon-temats ljusa knappar har nu mörk text. Generatorbryggan 1.1.0 skapar en versionsmärkt bakgrundsbricka direkt på
kampanjens skrivbord samt en separat öppningsscen under äventyret. Efter
generering visas kampanjroten så bakgrundsbrickan syns direkt. Öppningsscenen
länkar till alla genererade scener; äventyrsskrivbordet ritar länkarna och
bakgrundsbrickan öppnar öppningsscenen. GUI:t är version 1.1.0.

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

## Nästa steg

1. Fortsätt integrationsgranskningen mot GUI_CONTRACT.md: alla knappar, kort,
   sidopaneler, arbetsyta, zoom/panorering och sparande. Redovisa kvarstående fel.
2. Integrera det nya karaktärsbladet och därefter portalens separata logik.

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
