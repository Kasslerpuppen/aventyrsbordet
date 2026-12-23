# Projektstatus · Äventyrsbordet

Publicerad app: https://kasslerpuppen.github.io/aventyrsbordet/

## Produktbas

- PR #61 är mergad i `main` (`375e4de226c9d32e17ab36efbcb2f9ecab4f9f70`); Pages-publiceringen körs.
- Aktuell Optimal-motor: `0.4.1`; enda produktentré är `dist/index.html`.
- Karteditor: 58 SVG-illustrationer, datamodell v4; senaste `main` tar bort den oavsiktliga bakgrundsplattan från Sjö 3.

## Fristående platsgenerator

- Värdshus och handelsbodar har seedade exteriör-/interiörbeskrivningar; värdshus får meny, nattpris och rumskapacitet. Handelsbodar får butikstyp, lång varulista och lagersaldo. Handelsbodstyp visas bara när handelsbod är vald.
- Namn byggs av ett stort förledsbibliotek och butikstypens passande mellan-/slutled; svenska sammansättningar och genitivformer är hanterade. De 80 senaste namnen undviks per öppen generatorsession.
- Värdshuspriserna följer överenskommen D&D 2024 SRD-bas; handelsbodarnas varupriser är spelbara riktvärden.

## Punkt 5 · De sista arvtagarna

- Källa `Downloads/De_sista_arvtagarna_ABC.md`, SHA-256 `2cb1c359e65485178906f5d32144164d3794f90d267f8bbe9c6ae1e891d5a8ea`.
- Implementerar A/B/C, 27 scenformer, DEL 5-vägar, scenlokal ledtråd/väntan, DEL 6, personer, platser och efterspel.
- DEL 0 stannar i generatorunderlaget och visas inte. Bakgrundskortet använder valt pakets DEL 1.5; A/B/C skiljer sig.
- DEL 7:s enda `record` kan inte mappas enligt katalogkontraktet, som kräver noll eller två implement per paket. Ingen text flyttas och inget föremål dupliceras.
- PR #59 från `codex/fix-six-known-regressions` fixar de sex kända regressionerna: P5/R12-noter får inte dubbla den yttre ledtrådsrubriken, A7-payload binder platshållare rekursivt och GUI-manifestets SHA-värden är uppdaterade.
- Äventyrets `note` saknades i skrivbordets kortprojektion; privata anteckningar visas nu och redigeras på äventyrsskrivbordet. GUI 1.37.3.
- Full Node-regression på integrerad kod: 481/481 godkända. Browserregression för äventyrsanteckningen är tillagd men kunde inte köras lokalt eftersom Playwright och npm saknades.
- Pages-publiceringen från `main` lyckades i körning #45.

## Nästa steg

- Nästa steg: kör browserregressionen för äventyrsanteckningen i en miljö med Playwright.
