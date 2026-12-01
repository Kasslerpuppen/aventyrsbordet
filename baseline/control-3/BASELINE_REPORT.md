# Baslinje – Kontrollversion 3

Datum: 2026-12-01. Omfattning: enbart Vilda äventyr.
Källa och SHA-256 finns i `summary.json` och PROJECT_STATE.md.

| Mätning | Observerat |
| --- | ---: |
| Frön i basmatrisen | 20 |
| Grundkonfigurationer per frö | 54 (45 försvinnande + 9 beroende) |
| Ytterligare explicita giltiga delkombinationer | 1 548 |
| Identiska omkörningar | 54 |
| Ytterligare regressionsfall | 2 |
| Genereringar totalt | 2 684 |
| Olika genereringsfrön, inklusive specialfallen | 22 |
| Förväntade avvisningar, separat negativt urval | 216 av 216 |
| Anropsförsök totalt | 2 900 |
| Motorernas delkontroller | 16 104 |
| Automatiska felkluster | 0 |
| Unika fulla normaliserade utdata | 2 630 |
| Regel-/lösningssignaturer | 24 (20 försvinnande + 4 beroende) |
| Grundhistorier | 2 |
| NPC-grupper med flera frön / konstanta inom gruppen | 56 / 0 |
| Projektspecifika regressioner | 45 av 45 passerar |

Basmatrisen täcker samtliga tre miljöer och tre motstånd samt alla fem orsaker
till försvinnande. Den explicita matrisen prövar samtliga 1 548 giltiga
kombinationer av nuvarande miljö/orsak/motstånd/kännetecken/spår/föremål med
`manual-01`, enligt motorns kompatibilitetsfunktion. Alla tre kännetecken,
tre spårtyper och åtta föremål förekommer. Det negativa urvalet är representativt,
inte alla tänkbara otillåtna kombinationer.

Motorns kontroller kompletteras med obligatoriska NPC-fält, referensintegritet,
upplösta visningstexter, start kontra första observation, icke-muterande läsning,
grön-rock-regressionen och tidsmedveten målsökning även för vattenprovet.
Adaptertesterna kontrollerar bland annat paritet mellan HTML och motsvarande
projektkälla samt att oberoende kontroller verkligen fångar injicerade datafel.

## Tolkning och begränsningar

24 signaturer är ett konservativt, kodbaserat jämförelsemått; de är inte ett
bevis på 24 semantiskt olika äventyr. Namn, färger och etiketter räknas bort.
Fysiskt skilda färdtider med storm kan däremot ge en annan regelstruktur.
2 630 utdata räknar även kosmetik och delval och är inte ett strukturantal.

Åtta fall granskades manuellt enligt berättelsematrisen, se SANITYCHECK.md.
Den granskningen omfattar inte alla 2 684 texter eller speltest vid ett bord.
UI-händelser har inte körts om i denna baslinje; det tidigare användarbekräftade
UI-provet är separat evidens. Ton/farlighet exponeras inte som val i denna vy
och tillskrivs ingen täckning. Ingen webbversionsmätning ingår.

HTML och samtliga JS/HTML-filer i `dist/` har samma checksumma före och efter.
Motorn, innehållet och presentationen har inte ändrats. Fullständiga normaliserade
poster finns i `results.jsonl.xz`; kompakt maskinrapport finns i `audit.json`.
