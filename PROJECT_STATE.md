# Projektstatus · Äventyrsklubben, webbversionen

Aktuell router 13 med expedition 12 för nya expeditionäventyr.

## Senaste integration · 4 december 2026

`main` är på commit `0244f7d`. Scenariots NPC:er använder NPC-generator
0.11.0 och scenariots platser skapas via PlaceEngine från
`194ecf0d6378bb6e703c1c9db82c1ddfa61b6433`.

## Pågående ändring · scenarioverksamhet på platskort

Scenarioplatser kan ange en verksamhet med profiltyp och/eller egen etikett.
Platsbeskrivning och användning sparas separat; platser utan verksamhet blir
platsmiljöer utan automatgenererad ekonomi. Användningstextens personnamn
löses före kortet sparas.

Provat **Genljudets portar · Dvärgrike · `spel-0`**: porttorget har egen
beskrivning och spelanvändning utan verksamhet, Lådmakarnas gård får sin
verkstadsetikett och klockverkstaden använder smedjans hantverksprofil.
Projektets hela testsvit passerar med 265/265 testfall.

## Lokal rättning · PR #2-förhandsvisning · 5 december 2026

Orsaksbyte i Flodväktaren uppdaterade scenen vid Stengården men lämnade
platskortets **Vid spelbordet** med den gamla instruktionen. Ändringen synkar
nu platskortens spelråd för de berörda scenerna efter orsaksbyte. Regressionen
täcker `Människoriket · Längre · spel-0` och appens knappflöde.

Riktade scenariotester: 12/12. Hela sviten: 265/265. Rättningen är skickad
till PR #2.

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
