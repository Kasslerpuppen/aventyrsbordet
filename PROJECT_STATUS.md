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
är inte verifierade. V19/multiformat-ändringarna har inte testkörts.
GUI-basen innehåller fortfarande originalets skissinnehåll
och vissa platshållarinteraktioner; detta är inte en färdig produktrelease.

## Karaktärer och portal

Regelbasen är beslutad: SRD 5.2.1 / D&D 2024. Första portalen ska fungera
statiskt på Pages: lokala kopior, komprimerad fragmentlänk, JSON-reserv och
granskad import med konfliktskydd. Livesynk, bilddelning och kontrollövertagande
är uppskjutna. PR #7 / feature/character-portal är inte sammanfogad.
Dess gamla formulärlayout är pausad. En separat chatt tar fram karaktärsbladet.
Portalgrenen måste uppdateras mot den nya main-basen och koppla in sitt arbete
i rätt GUI före merge. Använd inte dess index.html/app.js som GUI-referens.

## Nästa steg

1. Granska och verifiera grenen `codex/multiformat-v19-generator` före merge.
2. Fortsätt integrationsgranskningen mot GUI_CONTRACT.md: alla knappar, kort,
   sidopaneler, arbetsyta, zoom/panorering och sparande. Redovisa kvarstående fel.
3. Integrera det nya karaktärsbladet och därefter portalens separata logik.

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
