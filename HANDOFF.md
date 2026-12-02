# Överlämning – Vilda äventyr, komplett källpaket

## Aktuell version 2026-12-01

Aktuell version innehåller både det behovsbundna NPC-målet och jämförelser som
respekterar valt kännetecken/spår. Knappen **Slumpa äventyr** genererar utan att
först välja byggdelar. `PROJECT_STATE.md`, `CHANGELOG.md` och
`checkpoints/compare-random-2026-12-01/` beskriver ändringar och verifiering.
Källtester: 189/189. Adapter: 2 684 genereringar, 54 reproducerbarhetskontroller,
216 förväntade avvisningar, inga fel. Fortsätt från `experiment/miljo-motstand`.

Hämta den aktuella arbetskopian från Git-grenen. Kör instruktionerna i
START_HERE.md. `HANDOFF_PACKAGE.json` är medvetet kvar som integritetsmanifest
för den ursprungliga, orörda Kontrollversion 3-leveransen; därför avvisar
`verify-handoff.py` kandidatändringarna. Originalresultatet är sparat i
`output/handoff-verification.json`. Användaren har meddelat att version 4 är
raderad; fortsätt med denna som aktuell version utan att invänta en ny
versionsbeteckning.

## Börja med filerna

Läs `PROJECT_STATE.md` och `START_HERE.md` i GitHub-repot
`Kasslerpuppen/aventyrsbordet` på `experiment/miljo-motstand`. Den äldre
Kontrollversion 3-ZIP-filen hör till den frysta baslinjen.

Arbetet gäller `experiment/miljo-motstand`, separat från webbversionen.
Den frysta HTML-baslinjen är Kontrollversion 3, källrevision `55f7b41`; kompletta
källor och tidigare dokumentation fanns i `738ba61`. Paketets ursprungliga
revision står i HANDOFF_PACKAGE.json. Den nuvarande branchversionen har
uppdaterats efteråt; håll baslinjen fryst.

## Beslut att bevara

DESIGN_RULES.md bevarar samtliga beslut. Kärnan: start och mål i grundhistorien;
oberoende egenskapsbaserade delar ger vägar, personer, hinder och följder.
Inga kompletta äventyr per kombination. Skilj struktur från namn/färger/etiketter.
Miljön binder fysiska förutsättningar; motstånd är en egen axel. Bara stormen
har klocka i denna version.

Bevara naturlig svenska, kausalitet, verkliga resurser, självständiga ledtrådar,
meningsfulla val, samtycke, egna lösningar och kvarstående faror. Hittad, fri
och i säkerhet är olika tillstånd. Läsning skapar inga spelhändelser.
NPC-generatorn används; samma frö behåller identiteter vid andra omval.

## Evidens och nästa steg

Aktuella verifieringsresultat är 189/189 källtester och 2 684 adapterkörningar,
54 reproducerbarhetskontroller och 216 förväntade avvisningar. Baslinjemåtten
för Kontrollversion 3 finns kvar separat under `baseline/control-3/`.
Webbläsarprov för den nya slumpknappen och jämförelsematrisen återstår; se
`checkpoints/compare-random-2026-12-01/variant-review.md` för begränsningen.

Läs PROJECT_STATE.md först. Bevara designreglerna och håll webbversionen
separat. När lokal webbläsare eller preview finns tillgänglig, prova UI-flödet
via `/wild-lab.html`. Publicering ingår inte.
