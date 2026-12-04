# Projektstatus · Äventyrsklubben, webbversionen

Aktuell router 13 med expedition 12 för nya expeditionäventyr.

## Scenariomallar · 3 december 2026

Äventyrsgeneratorn har valet **Scenariomallar**. Formatet Episk kris
innehåller Flodmodern, Asktronen och Bergsväktaren. Lokalt mysterium har
ett eget berättelseupplägg för de försvunna mjöllasterna.

Spelstart och uppdrag följs av spelledarens orsaker, ledtrådar, öppna
spelplatser, handlingsvägar med möjliga följder och händelser vid väntan.
NPC- och platskort skapas genom spelbordets generatorer och sparas i samma
kampanjflöde som övriga äventyr. Förslag till följder kan väljas i en aktiv
scen och redigeras före registrering. Scenariots förlopp hanteras av DM.

Registrerade format har egen disposition och egna korta och längre
textarketyper. En grundhistoria deklarerar sina spelplatser, rollbehov och
handlingsvägar i `dist/scenario-content.js`. Sparade scenarier innehåller
den använda text- och regelinformationen i en versionsmärkt ögonblicksbild.


## Källa och avgränsning

Entré: `dist/index.html` / `dist/app.js`; aktuell router `adventure-edition13.js`.
Router 13 ger aktuell spridning katalogutgåva 9 med lokala spår per förbindelse.
Spridningens kompilator 8 och äldre katalogögonblicksbilder bevaras. Router 12
fortsätter ge återhämtning och försvar versionsmärkt katalogtext. Webbversionen
hålls separat från Vilda äventyr.

## Senast verifierat · 1 december 2026

- 251/251 tester passerade efter att expedition 12 lagts till.
- Expedition 12-baslinje: 99 genereringar, 90 konfigurationer och nio
  reproducerbarhetskontroller; noll automatiska fynd.
- Sex expeditionfall lästes över fyra uppgifter och tre planformer. Inga
  blockerande motsägelser hittades; samma lokala handling kan förekomma vid
  flera kartkanter.
- 90 struktursignaturer är proxyer, inte bevis på semantiskt unika äventyr.
- Ingen manuell browser-QA av expedition 12 ännu.

Verifiering och underlag: `docs/baseline/2026-12-01-expedition12/`.
Tidigare router 13-, router 12- och router 11-baslinjer är bevarade.

## Återanvändning

Läs denna fil först. Se `ARCHITECTURE.md` och `DESIGN_RULES.md` för relevant del.
Adapter: `scripts/engine-adapter.mjs`; körning: `scripts/baseline.mjs`.
Resultat och berättelsegranskning: `docs/baseline/2026-12-01-expedition12/`.

## Nästa steg

1. Verifiera expedition 12:s kantval och faktiska följder i webbläsaren.
2. Kvarstående lågprioriterad språkfråga: räddningsstartens syftning i
   `web-baseline-rescue-1`; hantera separat i ny utgåva.
3. Ingen kodöverföring till Vilda äventyr utan uttryckligt godkännande.
