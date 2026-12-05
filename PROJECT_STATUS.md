# Projektstatus · Äventyrsklubben, webbversionen

Senast uppdaterad: 5 december 2026.

## Produktbaslinje på main

PR #4 begränsar generatorn till scenariomallar. PR #2 är också sammanfogad:
platsens beskrivning och spelanvändning hålls åtskilda, och verksamheter visas
med sina etiketter och profiler. Main står på `27b62ff`. Router 13 används för
nya expeditionäventyr och expedition 12 är den aktiva expeditionmotorn.

## Publicering

Repo:t är publikt. GitHub Pages serverar `dist/` på
https://kasslerpuppen.github.io/aventyrsbordet/. Senaste bekräftade publicering
är workflow-körning 47527183840 på commit `cef9f97`. `.github/workflows/pages.yml`
publiserar när `dist/**` ändras på `main`; isolerade preview-URL:er för PR:er
är inte konfigurerade.

## Pågående arbete: spelledarens GUI

En lokal GUI-gren bygger ett spelbord för scenariospel: en arbetsyta med flyttbara
kort för scener, personer, platser och karta, samt en detaljpanel. Scenkort visar
bara startläget och har kompakt uppläsning; personkort har porträttyta och
markörer för kunskap och rekrytering. Kortpositioner, hopfällning och zoom sparas
lokalt per äventyr. GUI-arbetet är ännu inte öppnat som PR.

Syntaxkontroll och hela testsamlingen passerar: 263/263. Scenariots appflöde har
nya kontroller för spelbordet. Verklig webbläsarkontroll återstår; Chromium finns
som wrapper i miljön men dess binär saknas.

## Nästa steg

1. Granska GUI-kortens layout i fungerande webbläsare, särskilt drag, zoom,
   kopplingslinjer och mobilens detaljpanel.
2. Skapa en GitHub-PR från GUI-grenen mot `main` och uppdatera status med PR-länk.
3. Efter granskning avgör om GUI ska sammanfogas.

## Källor

Entré: `dist/index.html` och `dist/app.js`; stilar: `dist/style.css`.
Se `ARCHITECTURE.md` och `DESIGN_RULES.md` för motorns kontrakt.
