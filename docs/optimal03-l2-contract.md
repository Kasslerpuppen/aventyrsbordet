# Optimal 0.3.1 — L2, utvecklingsuppdrag 003

## Gräns och arkitektur

Godkänd L1 är fryst under `O03~l1~`. Nya Optimal-äventyr väljer `O03~l2~`; inga äldre koder tolkas om. O01/O02 följer tidigare arkivkontrakt. GitHub main kontrollerad: `8a2dcd89bacbfff7dabf6c18116730c016151553`. Arbetsföräldern är L1 `ada448a7e0985903ad5d3c0426b17d0f95c4e9c1`. Ingen fjärrskrivning.

L2-koden innehåller i ordning `O03~l2~baseCode~layout~person~seed~entrance~tone~length~item~portrait~middle~finale~motif`. Validerade axlar och versionerad dispatch i `dist/optimal03/l2/api.js`. Inga nya V20-fält. Den semantiska planen hämtas från O02, med ny kodidentitet; värld, personer, föremål, kunskapskriterier, resursvärden och handlingskontrakt förblir funktionellt desamma. V20 och produktmetadata projiceras från den litterära modellen. L1:s moduler skrivs inte om.

- `episodes.js`: lokala händelsefunktioner i tre former, med läge före handling, sakvillkor och en konkret uppmaning. Mellanscen: incident, intressetvist eller avgränsad prövning. Slut: förestående ingrepp, anspråk från berörda människor eller prövning av gemensamt åtagande. Värld, konflikt/kunskapsgren och slutalternativ styr valbar lokal manifestation. Öppning återbrukar L1:s händelseatomer, inte heltext.
- `closures.js`: lokala dramatiska slutbilder före avgörandet, inte färdigspelt utfall. Beskyddarnas direkta och alternativa väg med respektive pris finns åter i spelarnas text.
- `motifs.js`: omsorg, ansvar och arv/kunskap i varje värld, med tre separata manifestationer. Motivet är tillgängligt vid varje scen oberoende av ordning; det är inte ett uppnått utfall. Tematisk kontinuitet, inte ännu en separat persistent motivgraf.
- `objects.js`: befintliga rekvisitans bruksspår och historia, inte extra universell skrivtavla. Samma identitet, ägare, effekt och begränsning. Föremålsomvalet är litterärt, inte ett byte av regelprofil.
- `realize.js`: formar mötet med faktisk NPC-personlighet (tio responsstrategier för exempelvis kontroll, delegering, motprestation, omsorg). Lokala roller begränsar påståenden och uppmaningar. Slutets metodperson, beslutsperson och berörda intressen separeras. Stämning och längd styr fokus och extra gestaltning. Referenser och tillgänglighetsfas i litterär metadata. Spelledarstöd behåller O02:s villkor och utfall och lägger till villkorade kopplingar.

## Invarianter och test

`tests/optimal03-l2.test.js` testar 2 176 strukturella O02-kombinationer, 10 688 handlingsvägar, 11 handlingsfunktioner, tre familjer och sju världar. Litterärt omval av en scen får inte ändra de andra två uppläsningarna. Motivet får ändra alla tre, inte plan eller dramaturgiformer. `scripts/optimal03-l1-fingerprint.mjs` jämför L1:s normaliserade fulla resultat och produktprojektion. `scripts/optimal03-l2-audit.mjs <utkatalog> <L1-review-baseline.json>` skapar 28 identiska semantiska jämförelsetripplar, 112 par (63 scenpar och 49 övriga omval), och sju kontraktsbaserade skrivbordsgenomspelningar. Externa QA-paketet innehåller L1-baslinjen, rapporter och lästexterna.

### Avgränsning

L2 är en integrerad redaktionell kandidat, inte automatiskt godkänt delmål 0.3. Lokal litterär komposition är handredigerat innehåll över gemensamma funktioner; alla möjliga litterära korsprodukter har inte närlästs. Ett nytt motiv är inte en ny intrig. Personlighetens lokala responsstrategier är ännu inte fulla dynamiska dialogträd. Ett föremåls litterära omval förändrar inte dess effekt. Ingen 0.4-produktion.
