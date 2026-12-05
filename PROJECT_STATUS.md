# Projektstatus · Äventyrsklubben, webbversionen

Senast uppdaterad: 5 december 2026.

## Produktbaslinje på main

Senaste produktkodändring på main är 0244f7d; efter den har endast
projektdokumentationen harmoniserats. Router 13 används fortsatt för nya expeditionäventyr,
och expedition 12 är den aktiva expeditionmotorn. Main innehåller integrationen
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

PR #2, scenario-place-business, bygger på main 0244f7d. Den skiljer en plats
verksamhet från dess beskrivning och användning. Senaste ändringen synkar
platskortets spelråd med scenens valda orsak.

PR-grenens status rapporterar 13/13 riktade scenarioregressioner och 265/265 tester.
Detta är verifiering av PR-grenen, inte ett nytt testresultat för main.
PR #2 är fortfarande öppen och GitHub markerar den som ej sammanfogningsbar mot
nuvarande main 8790335.

## Rensning före PR #2

Grenen `scenario-only-generator` är publicerad på GitHub med commit `c83931c`.
Commit `1765466` i den lokala grenen tar bort äventyrsgeneratorns gamla
familje- och verksamhetsvyer, deras submit-/change-vägar och den äldre
utkastgeneratorn. Generatorn skapar nu endast scenariomallar; ett äldre utkast
visas inte som ett aktivt generatorutkast. Användaren har sagt att bakåtkompatibilitet
inte behövs för hens skull. Övriga historiska motorer och renderare finns kvar
utanför den nya generatorvägen.

Hela lokala sviten passerade efter ändringarna: 263/263. De två borttagna
app-testerna verifierade endast de utfasade generatorgränssnitten; scenariots
appflöde, sparning, spel och utfall täcks av kvarvarande tester.
Den publicerade rensningen har 263/263 godkända lokala tester; inget GitHub-CI-resultat
är ännu tillgängligt. Grenen är ännu inte sammanfogat med main.
Lokal merge-simulering av `scenario-only-generator` med PR #2 visar att kod
sammanfogas automatiskt och att `PROJECT_STATUS.md` kräver konfliktlösning.

## Nästa steg

1. Skapa och granska en PR från `scenario-only-generator` till main. Sammanfoga
   rensningen före PR #2 och lös statusfilens konflikt vid integrationen.
2. Granska PR #2-fallet Genljudets portar, Dvärgrike, seed `spel-0`: verifiera
   separata platsbeskrivningar och spelanvändningar samt märkta verksamheter.
   Kör därefter riktade regressioner och hela sviten på den sammanslagna koden.
3. Sammanfoga PR #2 efter granskning och börja därefter GUI-implementationen.
4. Avgör om expedition 12:s kantval behöver en separat webbläsarkontroll efter
   den nya scenariomotorn. Main använder fortfarande expedition 12 för
   expeditionäventyr; frågan är om den gamla kontrollen gäller för nuvarande
   arbetsflöde. Den blockerar inte PR #2.
5. Räddningsfallets syftning i web-baseline-rescue-1 är en lågprioriterad
   separat språkfråga.

## Källor

Entré: dist/index.html och dist/app.js. Router: adventure-edition13.js.
Se ARCHITECTURE.md, DESIGN_RULES.md och dokumenterade baslinjer för detaljer.
