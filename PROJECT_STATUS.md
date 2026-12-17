# Projektstatus · Äventyrsbordet

Verifierad main med Optimal-porten från PR #41: `e0dd38b08ad173ed120a435120189bab60b025a6`. Arbetsgrenen är `work/ryttare-i-natten`; den gamla lokala arbetskopian är orörd.

## Aktuellt arbete

- Produktentré: `dist/index.html`. GUI, sparning, delning och import från verifierad main är bevarade.
- `Ryttare i natten` finns som tre spelbara orsaksplaner: A, B och C. Paket B:s gisslan, kontrollofficer och nyckel samt paket C:s ras, vinterförråd och klövjesadel skiljer sig i text, aktörer, belägg och handlingar.
- Formatnamnet visas som `Optimal` utan versionsbeteckning.
- Ingen motorkod, Journey-fix, Ryttare i natten-relaterad datalagring eller delningskod har ändrats.

## Kontroller

- `node --test tests/*.test.js`: 380 passerade.
- Separat Chromium-flöde: A, B och C genererade via appens generator, sparade i kampanjen och återöppnade efter omladdning; tre scener och korrekt orsaksnyckel bevarades.
- Befintligt GUI-röktest: kampanj, äventyr, person och plats skapades. Rökningen stannade sedan på den kända Journey-baslinjen: `scripts/gui-browser-check.mjs:72` förväntar sig alternativöppningens `read`, men fältet saknas i den sparade öppningsscenen.

## Nästa steg

- Ingen Journey-ändring ingår i denna gren.
- Skapa en fristående HTML-preview efter lokal commit. Ingen push, merge eller publicering.
