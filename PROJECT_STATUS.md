# Projektstatus · Äventyrsbordet

Verifierad main: `e8d9bf71f55a0ace98b9454bba469487d0e4518d` (Ryttare i natten via PR #42; Optimal-porten via PR #41).
Publik app: https://kasslerpuppen.github.io/aventyrsbordet/.

## Aktuellt läge

- Produktentré: `dist/index.html`. GUI, sparning, delning och import från verifierad main är bevarade.
- `Ryttare i natten` finns som tre spelbara orsaksplaner: A, B och C. Paket B:s gisslan, kontrollofficer och nyckel samt paket C:s ras, vinterförråd och klövjesadel skiljer sig i text, aktörer, belägg och handlingar.
- Formatnamnet visas som `Optimal` utan versionsbeteckning.
- Ingen motorkod, Journey-fix, Ryttare i natten-relaterad datalagring eller delningskod har ändrats.

## Kontroller och publicering

- `npm test`: 380/380 passerade på den lokala integrationsekvivalenta arbetskopian.
- Chromium-flöde: A, B och C genererade via appens generator, sparade i kampanjen och återöppnade efter omladdning; tre scener och korrekt orsaksnyckel bevarades.
- Pages-arbetsflöde #34 lyckades för main-commit `e8d9bf71f55a0ace98b9454bba469487d0e4518d`.
- Live-appen öppnades efter publiceringen. Generatorn visar formatet `Optimal` och historien `Ryttare i natten`.

## Känd baslinje

Det befintliga GUI-röktestet skapar kampanj, äventyr, person och plats, och stannar sedan på Journey-baslinjefelet: `scripts/gui-browser-check.mjs:72` förväntar sig alternativöppningens `read`, som saknas i den sparade öppningsscenen. Ingen Journey-ändring ingår.
