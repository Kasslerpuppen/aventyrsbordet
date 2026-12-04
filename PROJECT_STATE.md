# Projektstatus · Äventyrsklubben, webbversionen

Aktuell router 13 med expedition 12 för nya expeditionäventyr.

## Pågående integration · `integrate-place-npc-generators`

Scenariogenereringens personkort använder NPC-generator 0.11.0 från Library-
paketet. Platskort skapas via PlaceEngine från platsgeneratorns commit
`194ecf0d6378bb6e703c1c9db82c1ddfa61b6433`; scenariots beskrivning och
användning förs vidare till platskortet. Platsmotorn lägger till miljö,
verksamheter och bemanning från NPC-generatorns platsprofiler. Äldre
genereringsflöden behåller sina nuvarande NPC-anrop.

Verifiering på arbetsgrenen: NPC-paketets 19 tester och projektets 265 tester
passerar. Ändringen är ännu inte del av `main`.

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

I innehållsprovet **Genljudets portar** lades en fjärde episk grundhistoria
till genom ändringar i de fyra innehållskatalogerna. Provet täcker 324
kombinationer av rike, textlängd, kris, orsak och fristad. Före den
här rättningen omfattade testsviten 261 testfall.

Episk kris använder textmotor v5 för nya utkast. En seed styr mallarna och
rotationen av kris, orsak, utväg, person och motstånd/fristad. Alla fyra
episka grundhistorier har tre kriser och tre orsaker. Byt kris
uppdaterar spelarstart, uppdrag, följder av väntan och krisens insats.
Byt orsak uppdaterar bevis i scenerna och filtrerar utvägar efter den
valda orsaken. NPC-mål och kunskaper samt ledtrådar i alla spelplatser följer
också orsaksvalet. Vid omval återställs scenariofälten från grundtexten innan
den nya orsaken tillämpas; NPC-namn, utseende och personlighet lämnas orörda. Motstånd
och fristad byter platskort och scen, och byte av utväg och person ändrar vilka
råd som visas vid den spelbara vägen. Tre nya handlingsvägar är spelbara vid sina
angivna platser: flodfåran, reservugnen på släde och malmbanans lastlina.

Orsaksbytena har regressioner för de gamla kedjeledtrådarna i flodhistorien,
stjärneden i härdhistorien samt de alternativa bergsledtrådarna. Den
scenariorelaterade generator- och appkörningen omfattar 12 godkända testfall.
En systematisk matris kör 144 kombinationer av fyra episka grundhistorier,
fyra riken och tre kriser med tre orsaker vardera. Hela testsviten kördes
inte i den här kontrollen.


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
