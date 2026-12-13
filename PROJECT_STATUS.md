# Projektstatus · Äventyrsbordet

Kartografen är integrerad i `main` via PR #36, mergecommit `9806d051083890e132ac6c20c413487189c0710a`.
Publik app: https://kasslerpuppen.github.io/aventyrsbordet/.

## Versioner
- Gemensamt GUI 1.33.10; CampaignBridge 1.7.0.
- Kartmodellkontrakt v3; kartbyggare 1.1.1.
- Rollpersonsmodell v11; poster v9; föremålsmodell v1.3.0; effektmodell v1.1.0.
- Standardvapen: SRD 5.2.1; egna extravapen: `aventyrsbordet-original-weapons-v1`.
- Textmotor V20; NPC-generator 0.11.0; PlaceEngine 0.3; äventyrskontrakt 2.0.0.

## Aktuellt läge
- Produktentré: `dist/index.html`; befintligt skrivbord, kort och paneler bevaras.
- Kartografen är integrerad i main via PR #36. Publicerad app: https://kasslerpuppen.github.io/aventyrsbordet/.
- Vapenstödet utvecklas på `feat/weapon-artwork-catalog` från verifierad main `c135a82a`.
- Vapenkatalogen omfattar samtliga 38 standardposter från SRD 5.2.1 samt 23 originalprofiler för bifogade extravapen.
- 56 bifogade SVG:er finns i vapengalleriet, grupperade närstrid/distans. Upload, skrivbordskort, blå standard, magiska färger, modifierare −3…+3 och färgad ruta utan bild är inkopplade.
- Attackkort visar kopplad vapenbild som bred banner på skrivbordet och i sidopanelen. Bilden kan bytas ur galleriet eller ersättas med uppladdning.
- Autoarrangerade skrivbordskort sparar sin startposition, så fällning av ett kort inte flyttar andra kort.
- Vapenstödet är committat lokalt på arbetsgrenen; ännu inte integrerat eller publicerat.
- Riktade regressioner för kortprojektion, vapenutrustning och GUI-kontrakt passerar 29/29.
- Fristående HTML-preview byggs från aktuell commit. Klicktest är ej gjort: Chromium kunde inte starta eftersom `/usr/lib/chromium/chromium` saknas.

## Gällande beslut
- `AGENTS.md` styr arbetsflödet; `GUI_CONTRACT.md` styr gränssnittet.
- Generatorer, modeller och händelsekontrakt hålls separata och versionsmärkta.
- SRD 5.2.1-data attribueras enligt CC BY 4.0; egna extraprofiler är versionsmärkta.

## Nästa steg
- Integrering och publicering väntar uttryckligt godkännande.
