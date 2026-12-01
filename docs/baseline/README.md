# Baslinje · endast webbversionen

## Kör samma arbetsflöde

Från repositoryts rot, Node 24+ och Python 3; inga nya beroenden:

```sh
npm test > tests.log 2>&1
node scripts/baseline.mjs /absolut/sokvag/till/ny-matning 10
```

Sista argumentet är frön per familjeval, standard 10. Standard ger 90 fall samt
ett upprepat fall per familj: 99 faktiska genereringar. Sista fröet inom varje
familj använder samma ramar som det första, så NPC-variation kan jämföras utan
att blanda olika inställningar. Miljö/ton/farlighet/längd täcks men inte hela
korsprodukten; manuella axelval och oberoende omval täcks av befintliga tester,
inte uttömmande av denna mätning. Ingen eskalering till tusentals frön behövdes.

Skriptet skriver `metrics.json`, `review-sample.json` och `records.jsonl.gz`.
Auditverktyget används oförändrat från den installerade Testa motorn-skillen.
JSONL-underlaget innehåller fulla normaliserade resultat och är komprimerat för
att hålla repositoryt mindre. En tillfällig okomprimerad fil tas bort efter
analys. Välj alltid en ny resultatkatalog om tidigare baslinje ska bevaras.

## Vad mätningen säger

Adaptern använder `generateSituationAdventure`, `checkSituation`, `validateState`,
`resolveText` och verkliga vyfunktioner. Den söker obligatoriska fält, olösta
referenser och `undefined` i renderat innehåll. Den ändrar inga motorregler.
Negativa testfall visar att fel faktiskt blir rapporterade.

UUID:n ersätts med stabila etiketter som bevarar referensgrafen. Endast kända
ISO-tidsfält utelämnas; namn, text, val och speldata behålls. Fulla seed/config
bevaras i motorresultatet; seed ligger separat från config i auditkontraktet.

Struktursignaturen innehåller mål, orsak, fokus, funktionella aktörer, vägar,
handlingar, villkor, hot och slututfall. Olika signaturer kan vara semantiskt
snarlika. Ingen teoretisk total eller mängd kvalitativt unika äventyr påstås.
Slumpmässiga lagrings-ID:n räknas inte som variation.

Initiala resultat: [metrics.json](2026-12-01/metrics.json).
Granskat urval: [review-sample.json](2026-12-01/review-sample.json).
[Berättelsebedömning och nästa steg](REVIEW.md).
`sourceCommit` anger den funktionella källbasen vid mätningen; `distSha256`
hashar sorterade relativa dist-sökvägar, NUL-avskiljare och filernas innehåll.
Resultaten omfattar inte Vilda äventyr. Loggarna visar körtester i Node,
inklusive simulerade UI-händelser, inte manuell browser-QA.


## Överlämning

Senast sparade resultat verifierades vid överlämningen mot oförändrad motor.
[verification.json](2026-12-01/verification.json) anger källbas, motorhash,
resultatsammanfattning, kontrolltid och SHA-256 för samtliga bevisfiler. Det är
verifiering av tidigare körningar, inte en ny testkörning. Se även `HANDOFF.md`
i repositoryts rot för startordningen i nästa konversation.


## Router 12 · 1 december 2026

Ny mätning efter återhämtningens konkreta alternativ och försvarsplatsens egna
handling: [metrics](2026-12-01-edition12/metrics.json),
[berättelsegranskning](2026-12-01-edition12/REVIEW.md),
[verifiering och testlogg](2026-12-01-edition12/verification.json).
Baslinjekörningen använder aktuell router 12; äldre resultat är oförändrade.

## Router 13 · 1 december 2026

Nya spridningsäventyr får platsbundna spårhandlingar utifrån nätverkets faktiska
förbindelser. Äldre utgåva 8 och router 12 är bevarade:
[mätning](2026-12-01-edition13/metrics.json),
[berättelsegranskning](2026-12-01-edition13/REVIEW.md),
[testlogg](2026-12-01-edition13/tests.log).
