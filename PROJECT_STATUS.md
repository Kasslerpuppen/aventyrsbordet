# Projektstatus · Äventyrsbordet

Publicerad app: https://kasslerpuppen.github.io/aventyrsbordet/

## Produktbas

- Verifierad integrationsbas: `origin/main` `94890525858a24cb7ed0ea8bd2ea6ca93e394cc0`; enda produktentré är `dist/index.html`.
- Optimal 1.1 och 1.2.1 är kvar som motorer. Äldre fristående äventyrsformat är avvecklade.
- Produktkatalogen använder explicita ID:n i `dist/optimal-catalog.js`; `optimal-fredens-fange-kultur-v1` och `optimal-bortom-sista-horisonten-v1` är registrerade för Optimal 1.2. Tidigare manus är fortsatt avregistrerade.
- Karteditor: 58 SVG-illustrationer, datamodell v4.

## Fristående platsgenerator

- Värdshus och handelsbodar har seedade exteriör-/interiörbeskrivningar; värdshus får meny, nattpris och rumskapacitet. Handelsbodar får butikstyp, lång varulista och lagersaldo.
- Namn byggs av ett stort förledsbibliotek och butikstypens passande mellan-/slutled; svenska sammansättningar och genitivformer är hanterade. De 80 senaste namnen undviks per öppen generatorsession.
- Värdshuspriserna följer överenskommen D&D 2024 SRD-bas; handelsbodarnas varupriser är spelbara riktvärden.

## Optimal 1.2 · Fredens fånge · rikesprofiler

- Innehållsrevision 1, story-ID `fredens-fange-kultur-v1`; sex kompletta celler A1–C2 med separat rikeval. Kulturinventeringens sex produktmappade riken ändrar beslutsplats, belägg, samtycke och följd.
- Varje cell har tre seedplotter som ändrar bakgrund, öppningsläsning, val och spelkortshandling. Riktat adapterprov 36 cell/rike-kombinationer; full Node-svit efter rebase 466/466.
- Källregister, sexcells-YAML, kulturmappning och begränsning av en rikeaxel finns i `docs/optimal12/fredens-fange-kultur-v1.md` och YAML-filen.
- `optimal-fredens-fange-kultur-v1` är registrerad tillsammans med nyare storymoduler genom den explicita produktkatalogen.

## Optimal 1.2 · Bortom den sista horisonten

- Story-ID `bortom-sista-horisonten-v1`, innehållsrevision 1, kontrakt `optimal-12-function-story/4`; tre ingångar × två historietolkningar × två vägordningar × sex riken = 72 celler.
- Rike är en separat produktdimension. `history` prövar arv/ansvar; `passage` prövar kontroll över den övernaturliga farleden. Varje cell har full bakgrund och en separat read-aloud för öppningen, två scener per axel och två handlingar per scen.
- Platsbeställningarna använder PlaceEngine-katalogtyper och skickar fysisk beskrivning skild från strukturerade krav.
- Källmanusets oförändrade kopia, källregister, kulturprofiler och fältmappning finns i `docs/optimal12/bortom-sista-horisonten-v1.yaml` och `docs/optimal12/sources/`.
- All spelartext har redigerats för tydligare meningar och mindre komprimering. Fullmakten namnges som Handelsförbundets och förklaras som rätt att köpa hamnar och bygga handelsstationer. Historie- och farledsscener använder varsin faktabas och handlingar; spelledarstöd hålls utanför uppläsningen.
- Riktad kontroll av 72 celler, axelomval, rike, NPC, plats, handling och serialisering passerar 5/5; full Node-svit passerar 471/471. Browser/UI-omval har ännu inte kontrollerats.
- Aktiva generatorversioner i scenariometadata: Optimal 1.2.1, PlaceEngine 0.3, NPC-generator 0.11.0 och place-order/1.2.0.

## Porträttverkstad · 1.9.0

- Porträttgeneratorn är inkopplad i ordinarie `dist/index.html`; SVG-källorna och Orc-delarna finns i `dist/portrait-assets/`.
- Regler för ras och ålder, ansiktsdelar, hår/skägg, färger och utrustning finns kvar; porträttpanelen visar inga Behåll vid slumpning-kryssrutor. Dubbelhaka är ett överlägg på obligatoriskt ansikte.
- NPC-generator 0.13.0: nio seedade, yrkes-/rollmedvetet valda statblockprofiler.

## Nästa steg

- Fristående preview finns i `previews/` från den lokala leveranscommitten. Browserkontroll blockerades av saknade `npm`/`playwright`; ingen push eller Pages-publicering utan uttryckligt godkännande.
