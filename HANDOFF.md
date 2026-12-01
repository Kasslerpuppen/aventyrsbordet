# Överlämning · Äventyrsklubben, webbversionen

Fortsätt endast **webbversionen**. Vilda äventyr är en separat utvecklingsgren;
överför inte kod, versioner, mätdata eller status mellan grenarna utan tillstånd.

## Hitta rätt källa

Site: `appgprj_6b0c3a7e610081919b08c0f7b95af3bd`.
URL: https://aventyrsklubben.gullers-kspe-8861.chatgpt.site
Checkout vid överlämning: `/workspace/sites/aventyrsklubben/.sites-checkout`.
Öppna senaste repositorykälla via Site-arbetsflödet om checkout saknas.
Funktionsbas före router 13: `de0f38c9a7d734243291bfc28340e301ebded40b`.
Nya genereringar väljer router 13; äldre kompilatorer och sparade äventyr bevaras.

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

248/248 tester passerade. Router 13-baslinje: 99 genereringar, nio
reproducerbarhetskontroller och inga automatiska fynd. 90 struktursignaturer
bevisar inte 90 märkbart olika äventyr. Nio berättelsefall granskades fokuserat.
Se `docs/baseline/2026-12-01-edition13/`; ingen manuell browser-QA har gjorts.
Router 13 ger mellanplatser i aktuell spridning platsbundna spårhandlingar; den
äldre router 12-versionen och utgåva 8 är bevarade.

## Nästa avgränsade arbete

Ändringarna av scenblock, reservväg och spridningens platsbundna spårning är
versionshanterade. Nästa större fråga är expeditionens rum över fler frön.
Lågprioriterad syftning i räddningsfallet kvarstår som separat språkändring.
Ingen kod har överförts till Vilda äventyr.

Kör från repositoryts rot:

```sh
npm test > tests.log 2>&1
node scripts/baseline.mjs /absolut/sokvag/till/ny-matning 10
```
