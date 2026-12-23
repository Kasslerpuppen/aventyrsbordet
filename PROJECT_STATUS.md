# Projektstatus · Äventyrsbordet

Publicerad app: https://kasslerpuppen.github.io/aventyrsbordet/

## Produktbas

- Aktuell `main`: `fa965809cc72cd95a541ce05f1981948535bd1e5`; PR #58 är mergad och Pages-körning #44 lyckades.
- Aktuell Optimal-motor: `0.4.1`; enda produktentré är `dist/index.html`.
- Karteditor: 58 SVG-illustrationer, datamodell v4; senaste `main` tar bort den oavsiktliga bakgrundsplattan från Sjö 3.

## Punkt 5 · De sista arvtagarna

- Källa `Downloads/De_sista_arvtagarna_ABC.md`, SHA-256 `2cb1c359e65485178906f5d32144164d3794f90d267f8bbe9c6ae1e891d5a8ea`.
- Implementerar A/B/C, 27 scenformer, DEL 5-vägar, scenlokal ledtråd/väntan, DEL 6, personer, platser och efterspel.
- DEL 0 stannar i generatorunderlaget och visas inte. Bakgrundskortet använder valt pakets DEL 1.5; A/B/C skiljer sig.
- DEL 7:s enda `record` kan inte mappas enligt katalogkontraktet, som kräver noll eller två implement per paket. Ingen text flyttas och inget föremål dupliceras.
- Buggfixgren `codex/fix-six-known-regressions` från aktuell `main`. P5/R12 noter får inte dubbla den yttre ledtrådsrubriken; A7-payload binder platshållare rekursivt; GUI-manifestets föråldrade SHA-värden är uppdaterade.
- De sex kända testerna reproducerades på `main` och passerar efter fix. Full Node-regression: 481/481 godkända.
- Äventyrets `note` saknades i skrivbordets kortprojektion; privata anteckningar visas nu och redigeras på äventyrsskrivbordet. GUI 1.37.3.
- Regressionen för äventyrsanteckningen lades till i `tests/browser/desk-cards.mjs`; browserkörning väntar på Playwright, som saknas i miljön och inte kan installeras här (`npm` saknas). Node-regression efter GUI-ändringen: 481/481 godkända.
- Ingen push, merge eller Pages-publicering av buggfixgrenen.

## Nästa steg

- Gör slutgranskning och bygg preview från slutlig branch-SHA.
- Vänta med push, PR/merge och publicering tills användaren uttryckligen godkänner det.
