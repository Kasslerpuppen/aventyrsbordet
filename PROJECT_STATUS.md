# Projektstatus · Äventyrsbordet

Publicerad app: https://kasslerpuppen.github.io/aventyrsbordet/

## Produktbas

- Verifierad fjärr-`main` före denna arbetsbranch: `b2428f910137ad00b5b8d864fa6bd68f37b073d2`.
- Aktuell Optimal-motor: `0.4.1`; enda produktentré är `dist/index.html`.
- Karteditor: 58 SVG-illustrationer, datamodell v4; senaste `main` tar bort den oavsiktliga bakgrundsplattan från Sjö 3.

## Punkt 5 · De sista arvtagarna

- Källa `Downloads/De_sista_arvtagarna_ABC.md`, SHA-256 `2cb1c359e65485178906f5d32144164d3794f90d267f8bbe9c6ae1e891d5a8ea`.
- Implementerar A/B/C, 27 scenformer, DEL 5-vägar, scenlokal ledtråd/väntan, DEL 6, personer, platser och efterspel.
- DEL 0 stannar i generatorunderlaget och visas inte. Bakgrundskortet använder valt pakets DEL 1.5; A/B/C skiljer sig.
- DEL 7:s enda `record` kan inte mappas enligt katalogkontraktet, som kräver noll eller två implement per paket. Ingen text flyttas och inget föremål dupliceras.
- Riktat prov efter rebase: 4/4 godkända. Full Node-svit: 475/481; alla sex fel reproduceras på aktuell `main` (adapterrevision, P5 sparat scenkort, A7 tokenassert samt R12 A/B/C).
- Ingen push, merge eller Pages-publicering har gjorts.

## Nästa steg

- Regressioner och diffkontroll mot aktuell `main` är klara.
- Preview ska byggas från slutlig branch-SHA.
- Vänta med push, PR/merge och publicering tills användaren uttryckligen godkänner det.
