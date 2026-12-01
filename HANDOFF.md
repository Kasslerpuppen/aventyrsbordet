# Överlämning · Äventyrsklubben, webbversionen

Fortsätt endast **webbversionen**. Vilda äventyr är en separat utvecklingsgren;
överför inte kod, versioner, mätdata eller status mellan grenarna utan tillstånd.

## Hitta rätt källa

Site: `appgprj_6b0c3a7e610081919b08c0f7b95af3bd`.
URL: https://aventyrsklubben.gullers-kspe-8861.chatgpt.site
Checkout vid överlämning: `/workspace/sites/aventyrsklubben/.sites-checkout`.
Använd Sites som inloggad källa för Git-åtkomst; en separat Google-inloggning,
uppladdning eller handpåläggning från användaren ska inte vara ett normalt krav.
Läs `PROJECT_STATE.md` och kontrollera sedan Site, branch och aktuell commit med
Sites-arbetsflödet innan kod eller projektstatus ändras. För webbversionen ska
Git-branch vara `main`. Om checkout saknas eller ligger efter: hämta en ny
kortlivad skrivcredential via Sites och kör Sites repository-workflow mot samma
Site och branch. Kontrollera efteråt att checkouten är ren och att dess HEAD är
den fjärrgrenens senaste commit. Läs grenens `PROJECT_STATE.md` på nytt.

Om åtkomsten fallerar ska nästa försök också gå via Sites (Site-åtkomst,
credential och repository-workflow). Be inte användaren logga in igen eller
ladda upp filer medan den vägen ännu inte har prövats. Om den fortfarande
misslyckas, rapportera Sites-felet och vilket steg som blockerar; blanda inte in
en lokal kopia eller Vilda grenens innehåll.

När arbetet ska sparas: pusha den granskade källan till `main` med Sites-
workflowens kortlivade credential och verifiera att fjärr-HEAD motsvarar den
nya committen. Vid kodändring ska Site-versionen byggas från exakt den committen
och publiceras med samma privata åtkomstpolicy som redan gäller. Dokumentation
som inte ändrar den publicerade appen behöver inte skapa en ny Site-version.
Om senaste commit eller policy inte kan bekräftas ska överlämningen uttryckligen
ange vad som endast finns lokalt.

Router 13 källrevision: `bf358a491c97285ea9a7f9b5ed0a66661716780a`.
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
En senare expeditionuppföljning körde 36 varianter och läste sex faktiska fall:
de fyra uppgiftskedjorna skiljer sig, medan kartans tre former inte styr
rumsförflyttning i spelmotorn och förbindelsebeskrivningarna ofta upprepas.
Se `docs/baseline/2026-12-01-edition13/`; ingen manuell browser-QA har gjorts.
Router 13 ger mellanplatser i aktuell spridning platsbundna spårhandlingar; den
äldre router 12-versionen och utgåva 8 är bevarade.

## Nästa avgränsade arbete

Ändringarna av scenblock, reservväg och spridningens platsbundna spårning är
versionshanterade. Nästa tekniska steg är en liten expeditionprototyp med
versionsmärkt kantkontrakt: minst två förbindelser ska ge spelbara vägval med
konkreta risker/kostnader/följder. Behåll fri rumsordning och ändra inte sparade
utgåvor. Se granskningen och kriterierna i
`docs/baseline/2026-12-01-edition13/expedition-room-followup.md`.

Lågprioriterad syftning i räddningsfallet kvarstår som separat språkändring.
Ingen kod har överförts till Vilda äventyr.

Kör från repositoryts rot:

```sh
npm test > tests.log 2>&1
node scripts/baseline.mjs /absolut/sokvag/till/ny-matning 10
```
