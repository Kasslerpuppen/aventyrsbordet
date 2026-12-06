# Projektstatus · Äventyrsbordet

Uppdaterad 6 december 2026.

## Beslut och gemensam bas

Användaren har uttryckligen beställt merge av nya GUI:t och borttagning av det
gamla. GUI-grenen 29841bf innehöll ännu den gamla app-renderaren. Den har nu
ersatts med GUI:t från aventyrsbordet-gui-arbetsyta-working-tree(1).html.
PR #5:s historik är sammanfogad i main via e56f79a. Även gui-implementation
pekar på denna GUI-bas. Pages-publicering 47656099202 lyckades för e56f79a.
Enda produktentrén är dist/index.html. Läs GUI_CONTRACT.md före UI-arbete.
App.js är nu en liten entré. Originalets kort, färger, arbetsyta och
tärningsbricka bevaras. Generatorpanelen använder repots gemensamma moduler,
inte inbäddade base64-kopior. Ingen äldre app-renderare finns kvar i dist.

## Moduler och verifiering

GUI, kampanjbrygga, generatorpanel och motoradapter är separata filer.
NPC 0.11.0 och textmotor v5 används. Namn- och platsgeneratorerna har inga
fastställda egna releasenummer; exakta SHA-256 finns i dist/gui-manifest.json.

262/262 Node-tester passerar. De tre testerna för den borttagna renderaren
ersattes av GUI-kontrakttester och ett riktigt Chromium-prov.
Chromium: tre generatorer, tillägg av äventyr, omladdning/lokal lagring och
originalets tärningsbricka passerar utan sidfel. Skrivbordets skärmbild granskad.
Samtliga andra GUI-interaktioner, mobil/Safari och gammal lagringsmigrering
är inte verifierade. GUI-basen innehåller fortfarande originalets skissinnehåll
och vissa platshållarinteraktioner; detta är inte en färdig produktrelease.

## PR-test av GUI

`.github/workflows/gui-browser-tests.yml` körs separat för pull requests.
Den installerar Chromium och dess OS-beroenden och kör `npm run test:gui`.
Den ger inte workflowet rätt att publicera till GitHub Pages.

Verifierad PR #8-körning: https://github.com/Kasslerpuppen/aventyrsbordet/actions/runs/47661154103
Chromium klarade äventyrs-, person- och platsgenerering, spara/öppna igen,
originalets tärningsbricka och kontrollen av sidfel.

## Karaktärer och portal

Regelbasen är beslutad: SRD 5.2.1 / D&D 2024. Första portalen ska fungera
statiskt på Pages: lokala kopior, komprimerad fragmentlänk, JSON-reserv och
granskad import med konfliktskydd. Livesynk, bilddelning och kontrollövertagande
är uppskjutna. PR #7 / feature/character-portal är inte sammanfogad.
Dess gamla formulärlayout är pausad. En separat chatt tar fram karaktärsbladet.
Portalgrenen måste uppdateras mot den nya main-basen och koppla in sitt arbete
i rätt GUI före merge. Använd inte dess index.html/app.js som GUI-referens.

## Nästa steg

1. Kontrollera publicerade GUI:t på GitHub Pages; deployen har lyckats.
2. Fortsätt integrationsgranskningen mot GUI_CONTRACT.md: alla knappar, kort,
   sidopaneler, arbetsyta, zoom/panorering och sparande. Redovisa kvarstående fel.
3. Integrera det nya karaktärsbladet och därefter portalens separata logik.

GitHub Pages publicerar dist/ från main via .github/workflows/pages.yml.
Motorernas historiska kontrakt finns i ARCHITECTURE.md och DESIGN_RULES.md.
