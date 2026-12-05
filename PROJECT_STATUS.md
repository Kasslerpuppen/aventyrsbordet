# Projektstatus · Äventyrsklubben, webbversionen

Senast uppdaterad: 5 december 2026.

## Produktbaslinje på main

Senaste produktkodändring på main är 0244f7d; efter den har endast
projektdokumentationen harmoniserats. Router 13 används fortsatt för nya expeditionäventyr,
och expedition 12 är den aktiva expeditionmotorn. Main innehåller integrationen
av PlaceEngine och NPC-generator 0.11.0 för scenarioplatser, rollbesättning och
bemanning. Textmotor v5 driver de episka scenariomallarna.

## Publicering

PR #3, publish-static-app, lägger till ett Actions-flöde som publicerar
`dist/` till GitHub Pages när appfiler ändras på main. Efter merge måste
Pages-källan väljas till GitHub Actions och den första publiceringen kontrolleras.
Det ger en stabil webbversion av main. Isolerade, automatiska previewlänkar för
enskilda PR:er kräver en separat preview-host.

## Pågående PR

PR #2, scenario-place-business, bygger på main 0244f7d. Den skiljer en plats
verksamhet från dess beskrivning och användning. Senaste ändringen synkar
platskortets spelråd med scenens valda orsak.

PR-grenens status rapporterar 13/13 riktade scenarioregressioner och 265/265 tester.
Detta är verifiering av PR-grenen, inte ett nytt testresultat för main.

## Nästa steg

1. Granska PR #2:s uppdaterade fall: Flodväktaren, Människoriket, Längre,
   seed spel-0. Byt orsak och kontrollera att Stengårdens scen och platskortets
   Vid spelbordet beskriver samma handlingsväg.
2. Avgör om expedition 12:s kantval behöver en separat webbläsarkontroll efter
   den nya scenariomotorn. Main använder fortfarande expedition 12 för
   expeditionäventyr; frågan är om den gamla kontrollen gäller för nuvarande
   arbetsflöde. Den blockerar inte PR #2.
3. Räddningsfallets syftning i web-baseline-rescue-1 är en lågprioriterad
   separat språkfråga.

## Källor

Entré: dist/index.html och dist/app.js. Router: adventure-edition13.js.
Se ARCHITECTURE.md, DESIGN_RULES.md och dokumenterade baslinjer för detaljer.
