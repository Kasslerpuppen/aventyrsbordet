# Berättelsegranskning · router 12

Urvalet omfattar nio faktiska genereringar, en per familj inklusive äldre
spridning. `review-sample.json` innehåller fulla fall. Ändringsfynden granskades
mot de ursprungliga fröna; regressionen för återhämtning täcker dessutom alla
sex måltyper.

## Ändrade felkluster

- **Försvar:** `web-baseline-defense-1` hade samma fyrdelade handlingsblock i
  Slussgården och Kvarngården. Grundorsaken var att `x.actions` kopierades till
  båda platsernas `do`. Router 12 ger underlagsrummet en egen handling: jämför
  vittnets försvarskarta med faktiska ingångar och markera säker passage.
  Huvudplatsen behåller sina insatser. De fullständiga blocken upprepas inte
  längre mellan rummen. Vissa enskilda fakta och risktexter återkommer fortfarande.
- **Återhämtning:** `web-baseline-recovery-1` erbjöd en obestämd annan välsignad
  eld. Router 12 anger åtkomst och metod för varje måltyp, och kontrollerar att
  alternativet faktiskt uppfyller samma behov. Gravlyktan kan ersättas med
  nattväktarnas lyktor från gravkapellet, utplacerade längs husvägen före natten.

Äldre router 11 och katalogutgåva 9 är oförändrade. 244 tester passerar och
baslinjens automatiska kontroll hittade inga fel i 99 körningar. Det bevisar
inte semantisk unikhet för struktursignaturerna eller kvaliteten i alla
korsningar. Manuell produktionswebbläsar-QA är redovisad separat.

## Övrigt i urvalet

De sju övriga fallen behåller tydliga mål och olika former av motstånd. Det
låga språkfyndet i räddning kvarstår: formuleringen ”håller fången i
Borgspillran” har otydlig syftning. Det är en fristående, versionshanterad
språkändring och ingick inte i denna kodändring.

## Uppföljande sanitycheck · 1 december 2026

Ny körning: 99 genereringar över nio familjer, nio reproducerbarhetskontroller,
inga automatiska fynd; `npm test` passerade 244/244.

- **Spridning · medel, bekräftat:** `web-baseline-spread-1` återanvänder samma
  spårningshandling i Älvstad, Lindbrunnen och Källhuset. Mellanplatserna får
  också samma generiska lägesbeskrivning. Grundorsaken är platsmallen i
  `dist/spread-engine.js`, som återanvänder `carrier.traceAction` och samma
  `see`-text för alla mellanliggande noder. Acceptanskriterium: varje plats
  tillför en egen iakttagelse eller följd och visar en relevant handling där;
  redan använd spårning ska inte presenteras som ett nytt platsval.
- **Expedition · medel, risk kvarstår:** urvalet har flera sätt att ta sig in
  och ut, men rumsföljden kretsar fortfarande kring åtkomst, ljusverket och
  återvägen. Jämför fler frön innan det avgörs om alternativen ändrar beslut
  mellan rum eller främst erbjuder olika sätt att klara samma följd.

Fullständiga resultat från uppföljningen finns i
`../2026-12-01-edition12-followup/`.
