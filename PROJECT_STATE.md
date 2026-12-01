# Projektstatus – Vilda äventyr

Uppdaterad 2026-12-01. Gren: `experiment/miljo-motstand`.
Ny chatt börjar i START_HERE.md och HANDOFF.md, med bifogat komplett källpaket.
Ingen Git-inloggning behövs för att bygga och testa.

## Versionsgräns

Verifierad motor/HTML här: Kontrollversion 3, källrevision `55f7b41`.
Fullt källunderlag före denna nya överlämning: `738ba61`.
Paketets exakta revision står i HANDOFF_PACKAGE.json.
Kontrollversion 4 har nämnts i annan chatt, men dess källa är inte verifierad
eller inkluderad här. Skriv inte över den och anta inte att detta är version 4.

Referens: `artifacts/aventyrsklubben-vilda-aventyr-kontroll-3.html`, 755 791 byte.
SHA-256: `805eee17d162fef25edc8347ef606f2bcbd72b07047db6af0f07c30f62f3112e`.

## Evidens

Källpaketet innehåller `dist/`, `tests/`, `scripts/`, byggfiler och dokumentation.
`python3 scripts/verify-handoff.py` verifierar filer, bygger HTML och kör 188
tester. Paketets körresultat finns i PACKAGE_VERIFICATION.json och testloggen
PACKAGE_TESTS.log. Efter egen körning sparas resultat under `output/`.
Historiska 45 projektspecifika regressioner och integritetskontroller finns i
`checkpoints/handoff-2026-12-01/`; dessa är inte hela källtestsuiten.

Baslinjen i `baseline/control-3/` är oförändrad: 2 684 genereringar,
54 reproducerbarhetskontroller och 216 korrekt avvisade negativa fall.
Två grundhistorier, 24 regel-/lösningssignaturer och 2 630 fulla utdata är olika
mått. Åtta fall berättelsegranskade. UI-händelser ingår inte i baslinjeprovet.

## Nästa steg

Kontrollera paket och version först. Föreslaget mindre motorarbete i version 3
är vattenhandlarens "Vill just nu"; se baslinjens SANITYCHECK.md. Kontrollera
om senare tillhandahållen version redan har åtgärdat detta. Ingen motorändring
utförs i överlämningen. Vid ändring: regression före/efter och explicit
kandidat-HTML till adaptern. Vid UI-arbete: verkligt webbläsarprov.
Bevara DESIGN_RULES.md och håll webbversionen separat. Lokal Vilda-vy:
`/wild-lab.html`. Publicering ingår inte i överlämningen.
