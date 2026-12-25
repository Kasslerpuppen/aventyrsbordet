# Slutprov · DA-FK@2.0.0-v2

Samma jämförelse-ID och låsningar som förprovet: `DA2-SCOPE-HEM-AN-01`, A / north / `clickseed` / `arvmarke`, bara `hemOchSkydd` ändras `fortrupp` ↔ `mottagning`.

- **Produktens förprovskontroll:** `tests/optimal12-product.test.js`, testet `DA-FK@2.0.0-v2 ger arméns vägskifte → villkorad portkedja vid ett enda låst trådomval`. Bekräftar samma mål, hemlighet/orsak och dynastitråd; bekräftar ändrade skyddsfält, scenkort, handlingar, väntan, bakslag, reserv och slutscensobjekt.
- **Alla celler/val:** testet `DA-FK@2.0.0-v2 täcker A/B/C × hela rikesregistret och sparar båda trådvalen` kör 18 celler × 4 värdekombinationer = 72 realiseringar. Varje realisering exporteras, serialiseras, sparas via kampanjbryggan, kontrollerar slutscensmarkering och återskapas från exakt generatorsträng.
- **Färdig speltext för framryckning:** brokortet `A-hemochskydd-0` visar passage, tidsutlösare och följd; stenbrottskortet `A-hemochskydd-1` visar getstig, grupper, avsats och avskärning. Handlingskortens bakslag anger ledlinan och reservvägen.
- **Färdig speltext för villkorat skydd:** Kvarnportkortet `A-hemochskydd-0` visar bäddkapacitet, lokala löften och ledarens samtycke; kaj-/tullhuskortet `A-hemochskydd-1` anger att armén håller lågvägen, att färjan går vid tidsgränsen och att ett lokalt mat-/vaktavtal krävs. Produktprovet jämför dem ordagrant i generatorresultatet.
- **Slutscen:** sista hem-/skyddsscenen har `kind: 'ending'`; campaign-bridge skapar `endingScene: true`. Testet bekräftar kortet efter sparning. Export och generatorsträng bevarar källbindning och båda trådvalen.

Status: **godkänt tekniskt för valda 18 celler**. Redaktionell omfattning: cellernas gemensamma A/B/C-premiss plus valda två värden per tråd; blindt tredje värde saknar full räckvidd och är redovisat separat som blockerat, inte dolt i testresultatet.
