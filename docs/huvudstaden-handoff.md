# Teknisk handoff · När huvudstaden fick hjul

## Omfattning

Paketet bygger på den lokala arbetskopian av den frysta källan
`6bb32e6bbcb3b0b2fe6d3249fe32c0defe928195`. Det innehåller endast berättelsens
registrering, deklarativa innehåll, profil, test och verifieringsdokumentation.
Motor-, geografi- och Journey-filer är inte ändrade.

## Filer

- `dist/optimal04/content/established.js` – registrerar berättelsen i den befintliga katalogen.
- `dist/optimal04/content/revision2/index.js` – registrerar revisionspaketet.
- `dist/optimal04/content/revision2/huvudstad.js` – A/B/C-planer och bindningar.
- `dist/optimal04/content/revision2/huvudstad-forms.js` – 27 scenformer med 54 uppläsningar.
- `dist/optimal04/content/revision3/preferences.js` – innehållsprofiler.
- `tests/huvudstad-optimal.test.js` – riktad täckning av registrering, former, omval, låsning, kompatibilitet och serialisering.
- `docs/huvudstaden-testresultat.md` – test- och previewresultat.
- `docs/huvudstaden-begransningar.md` – dokumenterade motorgränser och browserblockerare.

## Applicering och verifiering

Applicera `PATCH.diff` från paketets rot på en ren kopia av den frysta revisionen.
Kontrollera därefter med `git apply --check PATCH.diff` och kör:

```text
node --test tests/huvudstad-optimal.test.js
node --test tests/*.test.js
```

Den verifierade arbetskopian gav 4/4 riktade och 396/396 totala godkända tester.
Previewn byggdes separat från samma arbetskopia; webbläsarens faktiska kampanj-
spara/återöppna-flöde kunde inte verifieras i den tillgängliga miljön.

## Kvarstående beslut

Leveransen är inte fullständigt godkänd eftersom den befintliga avresemodellen
inte uttrycker manusets sju handlingsfunktioner och fem efterspel som separata
spelbara utfall. En sådan komplettering kräver ett separat motor-/modelluppdrag.
Ingen push, merge eller publicering ingår i paketet.
