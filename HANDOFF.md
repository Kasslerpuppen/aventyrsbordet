# Överlämning · Äventyrsklubben, webbversionen

Fortsätt endast **webbversionen**. Vilda äventyr är en separat utvecklingsgren;
överför inte kod, versioner, mätdata eller status mellan grenarna utan tillstånd.

## Hitta rätt källa

Källa är `Kasslerpuppen/aventyrsbordet` på GitHub, gren `main`.
Börja med `PROJECT_STATE.md` på den grenen.

Router 13 används fortsatt för nya genereringar; expedition har versionsmärkta
kantval i utgåva 12. Äldre kompilatorer och sparade äventyr bevaras.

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

251/251 tester passerade efter expedition 12. Baslinjen omfattar 99
genereringar, nio reproducerbarhetskontroller och inga automatiska fynd. 90
struktursignaturer bevisar inte 90 märkbart olika äventyr. Sex faktiska
expeditioner granskades manuellt över fyra uppgifter och tre planformer; inga
blockerande motsägelser hittades. Se
`docs/baseline/2026-12-01-expedition12/`. Manuell browser-QA av expedition 12
återstår. Router 13 ger mellanplatser i aktuell spridning platsbundna
spårhandlingar; äldre router 12 och utgåvorna bevaras.

## Nästa avgränsade arbete

Expeditionprototypen är implementerad som utgåva 12. Kartlänkar visar
registrerbara handlingar vid ändrummen och verkliga villkorsförändringar, utan
att låsa scenordningen eller ändra utgåva 11. Nästa steg är att verifiera det
nya UI-flödet i webbläsaren och bekräfta att platsgeneratorn fortsatt finns.
Den kontrolleras i `dist/app.js` och är inte ändrad i denna utgåva.

Lågprioriterad syftning i räddningsfallet kvarstår som separat språkändring.
Ingen kod har överförts till Vilda äventyr.

Kör från repositoryts rot:

```sh
npm test > tests.log 2>&1
node scripts/baseline.mjs /absolut/sokvag/till/ny-matning 10
```
