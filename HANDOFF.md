# Överlämning · Äventyrsklubben, webbversionen

Fortsätt endast **webbversionen**. Vilda äventyr är en separat utvecklingsgren;
överför inte kod, versioner, mätdata eller status mellan grenarna utan tillstånd.

## Hitta rätt källa

Site: `appgprj_6b0c3a7e610081919b08c0f7b95af3bd`.
URL: https://aventyrsklubben.gullers-kspe-8861.chatgpt.site
Checkout vid överlämning: `/workspace/sites/aventyrsklubben/.sites-checkout`.
Öppna senaste repositorykälla via Site-arbetsflödet om checkout saknas.
Funktionell källbas: `32ff446b27bb5a6e9dcf1a32b87590d5c21e0113`.
Senare ändringar gäller dokumentation och testverktyg; motorn är oförändrad.

## Läs bara det som behövs

1. `PROJECT_STATE.md`: aktuell status, verifiering och nästa steg.
2. `DESIGN_RULES.md`: bevara samtliga etablerade designbeslut.
3. Relevant del av `ARCHITECTURE.md`; senaste poster i `CHANGELOG.md`.
4. `docs/baseline/REVIEW.md` för konkreta fynd och acceptanskriterier.

Använd installerade `aventyrsklubben-utveckling`, `aventyrsklubben-test` och
`aventyrsklubben-sanitycheck` där de är relevanta. Läs avgränsade kodavsnitt,
återanvänd kontroller och skriv stora loggar till fil.

## Beslut som inte får tappas

Egenskapsbaserad generering, inga historier för särskilda komponentpar.
Handling/krav före sen NPC- och världsbindning. Strukturell variation skiljs från
namn och flavour. Naturlig svenska, kausalitet, verkliga val och konsekvenser.
Förberedelser är inte faktiskt spel. Bevara samtycke, löften, skador, mängder,
sparade identiteter och senare spelhistoria. Publicerade utgåvor 1–11 är kontrakt.
Användarens exempel är normalt principer, inte beställningar på fasta äventyr.
Om återkommande problem visar arkitekturbrister får designen omprövas uttryckligen.

## Verifierat nuläge

240/240 tester passerade senast. Baslinje: 99 genereringar, nio upprepningar,
nio familjeval inklusive äldre spridning, inga automatiska fynd. 90
struktursignaturer bevisar inte 90 märkbart olika äventyr. Nio berättelsefall
har granskats fokuserat. Ingen ny manuell browser- eller produktions-QA.
Sparade resultat och kontroll av oförändrad motor finns i `docs/baseline/`.

## Nästa avgränsade arbete

Återskapa upprepade scenblock med `web-baseline-defense-1` och undersök
alternativets konkretion i `web-baseline-recovery-1`. Sök grundorsaken före
språkputs eller nya moduler. Föreslå acceptanskriterium och minsta ändring;
bevara äldre kompilatorer. Därefter berörda regressioner och ny baslinjekatalog.
Expeditionens återkommande rum/upplägg är nästa större variationsfråga.
Inga motorändringar har påbörjats i överlämningssteget.

Kör från repositoryts rot:

```sh
npm test > tests.log 2>&1
node scripts/baseline.mjs /absolut/sokvag/till/ny-matning 10
```
