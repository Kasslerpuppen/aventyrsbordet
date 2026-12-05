# Projektstatus · Äventyrsklubben, webbversionen

Senast uppdaterad: 5 december 2026.

## Produktbaslinje på main

Main innehåller nu PR #4, `fe1d4df`, som begränsar äventyrsgeneratorn till
scenariomallar. Router 13 används fortsatt för nya expeditionäventyr, och
expedition 12 är den aktiva expeditionmotorn. Main innehåller även integrationen
av PlaceEngine och NPC-generator 0.11.0 för scenarioplatser, rollbesättning och
bemanning. Textmotor v5 driver de episka scenariomallarna.

## Publicering

Repo:t är publikt. GitHub Pages är aktiverat med källan GitHub Actions och
serverar `dist/` på https://kasslerpuppen.github.io/aventyrsbordet/.
Första deployen lyckades 5 december 2026 via workflow-körning 47526331729
(commit 76043e3). Workflowen använder nu `checkout@v6`, `configure-pages@v6`,
`upload-pages-artifact@v5` och `deploy-pages@v5`. Efter uppdateringen lyckades
deploy-körning 47527183840 på commit cef9f97; loggen innehåller ingen Node 20-varning.
`.github/workflows/pages.yml` publicerar om när `dist/**` ändras på `main`
och kan också startas manuellt. Detta ger en stabil preview av `main`;
isolerade preview-URL:er för PR:er är ännu inte konfigurerade.

## Pågående PR

PR #2, scenario-place-business, bygger fortfarande på main 0244f7d. Den skiljer en
plats verksamhet från dess beskrivning och användning. Senaste head `c95505c`
innehåller en regression för `Flodväktaren · Människoriket · Längre · spel-0`:
efter orsaksbyte följer platskortets spelanvändning scenens ändrade handlingsväg.
PR #2 är öppen och behöver uppdateras mot main `fe1d4df` före sammanfogning.

## Rensning före PR #2

PR #4 om generatorrensningen är sammanfogad i main. De gamla generatorvyerna,
submit-/change-vägarna och utkastgeneratorn är borttagna. Generatorn skapar bara
scenariomallar och visar inte ett äldre icke-scenario-utkast som aktivt.
Användaren har sagt att bakåtkompatibilitet inte behövs för hens skull.
Historiska motorer och renderare finns kvar utanför den nya generatorvägen.

Hela sviten passerade lokalt efter rensningen: 263/263. En lokal sammanslagning
av PR #2 med nuvarande main passerar också 263/263. Enda mergekonflikten är
denna statusfil; kod och scenariotest sammanfogas automatiskt. GitHub-CI har
inte rapporterat några kontroller för PR #4.

## Nästa steg

1. Uppdatera PR #2-grenen mot main och lös statusfilens konflikt. Behåll
   regressionen för Flodväktaren och kontrollera provfallet Genljudets portar,
   Dvärgrike, `spel-0` för skilda platsbeskrivningar, spelanvändningar och
   verksamhetsetiketter.
2. Kör riktade regressioner och hela sviten på den uppdaterade PR-grenen.
3. Sammanfoga PR #2 och börja därefter GUI-implementationen.
4. Avgör om expedition 12:s kantval behöver en separat webbläsarkontroll efter
   den nya scenariomotorn. Main använder fortfarande expedition 12 för
   expeditionäventyr; frågan är om den gamla kontrollen gäller för nuvarande
   arbetsflöde. Den blockerar inte PR #2.
5. Räddningsfallets syftning i web-baseline-rescue-1 är en lågprioriterad
   separat språkfråga.

## Källor

Entré: dist/index.html och dist/app.js. Router: adventure-edition13.js.
Se ARCHITECTURE.md, DESIGN_RULES.md och dokumenterade baslinjer för detaljer.
