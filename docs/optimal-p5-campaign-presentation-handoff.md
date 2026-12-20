# Optimal P5 – kompakt teknisk handoff

## Status

P5-kompletteringen för Optimal på Äventyrsbordets skrivbord är lokalt
implementerad och verifierad. Arbetsträdet innehåller ingen push, merge eller
publicering. Exakt lokal gitrevision lämnas i slutredovisningen efter den sista
lokala checkpointen.

## Viktiga kontrakt

- `campaign-bridge.js` skapar scenkort från Optimal-källans strukturerade data.
- `optimalSceneId` binder ett sparat scenkort till rätt källscen.
- `optimalPresentationVersion: 2` markerar att scenkortet använder den nya
  presentationen.
- `sceneOverviewFor()` och generatorns `scenarioActionCardsMarkup()` använder
  samma `actionCardPresentation()` och `afterplayPresentation()`.
- Efterspel är inert spelledarstöd. UI:t hävdar inte att ett efterspel har
  inträffat.

## Verifierade delresultat

- Rätt, fullständig uppläsning per scen sparas och återanvänds.
- Situation för spelledaren separeras från scenens läsning och från länkade
  personer, platser och föremål.
- Handlingskort är deklarativt variabla och utfällbara.
- Teknisk kategori, kontrollnyckel och intern platsreferens visas inte som
  råtext.
- Layouten mäter kortens faktiska storlek och flyttar bara kort som är
  ogiltiga eller krockar. Giltiga manuella positioner bevaras.
- Sparning och återöppning bevarar scen-ID, namn, plats, personer och uppläsning.

## Återupptagning

1. Läs denna handoff och `docs/optimal-p5-campaign-presentation-testresultat.md`.
2. Kontrollera `git status` och aktuell lokal revision.
3. Kör den riktade sviten från färsk testkernel; testströmmen kan behöva
   avbrytas efter resultatinsamling eftersom `node:test` inte alltid sänder
   `end` i denna miljö.
4. Kör full regression som separat kontroll. Journey-felet hör till punkt 6.
5. Ändra inte manusmall, redaktionella skills, rike/geografi eller äldre
   format.

## Kvarstående

- `Under snön` måste få sin saknade källimplementation och därefter köras mot
  samma motorrevision innan punkt 5 kan slutgodkännas.
- Full regression ska inte beskrivas som ny komplett förrän testströmmen
  avslutas normalt eller en separat komplett runner används.
