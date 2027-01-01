# Projektstatus · Äventyrsbordet

Publicerad app: https://kasslerpuppen.github.io/aventyrsbordet/

## Produktbas

- Verifierad integrationsbas: `origin/main` `352d0603ffdc5e2dbf9b8517cbf2e8741472ce0b`; enda produktentré är `dist/index.html`.
- Optimal 1.1 och 1.2.1 är kvar som motorer. Äldre fristående äventyrsformat är avvecklade.
- Produktkatalogen använder explicita ID:n i `dist/optimal-catalog.js`; endast `optimal-fredens-fange-kultur-v1` är registrerat för Optimal 1.2. Tidigare manus är arkiverade och fortsatt avregistrerade.
- Karteditor: 58 SVG-illustrationer, datamodell v4.

## Fristående platsgenerator

- Värdshus och handelsbodar har seedade exteriör-/interiörbeskrivningar; värdshus får meny, nattpris och rumskapacitet. Handelsbodar får butikstyp, lång varulista och lagersaldo.
- Namn byggs av ett stort förledsbibliotek och butikstypens passande mellan-/slutled; svenska sammansättningar och genitivformer är hanterade. De 80 senaste namnen undviks per öppen generatorsession.
- Värdshuspriserna följer överenskommen D&D 2024 SRD-bas; handelsbodarnas varupriser är spelbara riktvärden.

## Optimal 1.2 · Fredens fånge · rikesprofiler

- Innehållsrevision 1, story-ID `fredens-fange-kultur-v1`; sex kompletta celler A1–C2 med separat rikeval. Kulturinventeringens sex produktmappade riken ändrar beslutsplats, belägg, samtycke och följd.
- Varje cell har tre seedplotter som ändrar bakgrund, öppningsläsning, val och spelkortshandling. Riktat adapterprov 36 cell/rike-kombinationer; full Node-svit efter rebase 466/466.
- Källregister, sexcells-YAML, kulturmappning och begränsning av en rikeaxel finns i `docs/optimal12/fredens-fange-kultur-v1.md` och YAML-filen.
- `optimal-fredens-fange-kultur-v1` är den enda aktiva produktregistreringen. GUI-skriptet kunde inte starta i worktree eftersom `playwright` saknas.

## Porträttverkstad · 1.9.0

- Porträttgeneratorn är inkopplad i ordinarie `dist/index.html`; SVG-källorna och Orc-delarna finns i `dist/portrait-assets/`.
- Regler för ras och ålder, ansiktsdelar, hår/skägg, färger och utrustning finns kvar; porträttpanelen visar inga Behåll vid slumpning-kryssrutor. Dubbelhaka är ett överlägg på obligatoriskt ansikte.
- NPC-generator 0.13.0: nio seedade, yrkes-/rollmedvetet valda statblockprofiler.

## Nästa steg

- Kör relevant regression på den integrerade grenen och kontrollera obligatoriska CI-kontroller. Ingen push eller publicering utan uttryckligt godkännande.
