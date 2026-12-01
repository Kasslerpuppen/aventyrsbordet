# Prov: miljö och motstånd

Isolerat från Äventyrsklubbens publicerade version 4, commit
`1cb2ab18326250dd91440faf039b8a1e84eb1ea8`.
Gren: `experiment/miljo-motstand`. Publicera inte över den andra chattens arbete.

Ett fast skelett (ömsesidigt bundna resurser) och två fasta mål kombineras med
tre miljöer och tre motstånd. Miljön binder transportens funktion, kapacitet,
spår och framkomlig färdväg. Motståndets handlingar, villkor och följder kommer
från fristående data. Endast stormen har tidssteg; tredje part och oroligheter
har uttryckligen ingen klocka.

Detta är ett experiment, ännu inte en generell generator för alla skelett.
Avsikten är att jämföra axlar utan att namn eller ändrade mål räknas som
extra variation. Provsidan skriver inget till den publicerade appens lagring.
Dess provtillstånd är inte ett importformat för huvudappen.

## Köra och granska

- `npm test` kör hela projektets tester, inklusive de nya axelproven.
- `sites-preview start /absolut/sökväg/till/denna/worktree` ger lokal förhandsvisning.
  Öppna `axis-lab.html` under den URL som kommandot returnerar.
- `node scripts/build-axis-lab.mjs /absolut/sökväg/prov.html` skapar en fristående
  HTML-fil som fungerar utan nätverk eller installation.

`dist/axis-lab-content.js` innehåller oberoende byggdelar.
`dist/axis-lab-engine.js` binder dem till den oförändrade version 4-motorn.
`tests/axis-lab.test.js` visar bland annat att en fjärde miljö och ett fjärde
motstånd ger nya kombinationer utan ändringar i motorn eller textvisningen.

Knapparna registrerar det gruppen faktiskt genomfört. Förslag till insatser
är exempel, och egna lösningar kan registreras. Att hantera motståndet
uppfyller inget av huvudmålen. Stormsteg och andra uttryckliga följder
bevaras i historiken även om gruppen senare löser problemet.

## Bearbetning efter spelbarhetsgranskning

- Målet är ett fyllt förråd. En lagad pump med utdata `drinking_water` ger en
  alternativ lokal metod att fylla det, utan en onödig resa till reservbrunnen.
  Sambandet följer funktioner som byggdelarna deklarerar, inte aktivitetsnamn.
- Pumpdelarna håller transporten upptagen. Avlastning och stöttning har egna
  arbetsinsatser, utrustning och kostnader från respektive lokal byggdel.
- Motståndet syns på den berörda platsen. Vakternas placering, krav och väg runt
  bevakningen binds till miljön. Oroligheterna kräver en ordnad hjälpleverans.
- Endast stormen räknar tid. Insatser har uppskattad tidsåtgång, och steg utlöses
  efter 30, 90 och 150 minuter. En insats som skulle avbrytas av vädret kräver
  skydd först. Faktiskt förfluten tid kan anges vid registreringen; parallellt
  arbete som redan räknats tillför inte samma tid en gång till.
- Arbetsplatsens skydd öppnar endast arbetsplatsen. En separat skyddad väg kan
  öppna transporten. Tidigare väderföljder ligger kvar i historiken.

Försöksformatet är nu `axis-lab-2`. Den publicerade version 4-motorn och dess
sparformat är oförändrade. Bedömningen av en fri lösning och om en insats
verkligen genomförts ligger hos spelledaren.

## Prov 3: försvinnande, ruiner och magi

`wild-lab.html` prövar ett andra skelett: en försvunnen person ska hittas,
frigöras och komma i säkerhet. Tre oberoende ledtrådar kan visa vägen.
Orsaken väljs separat: en fastnagad skugga, en lockande klockröst eller ett ras.
Varje orsak har en observerbar regel och minst två ingrepp. Ett ingrepp kan
lämna faran verksam; det registreras separat från personens räddning.

De tre miljöerna får självständiga ruingeografier med verkliga omvägar.
Motståndens villkor, effekter, reaktioner och stormtidpunkter återanvänds från
`labResistances`. `wildResistanceBindings` binder text och nödvändiga lokala
förutsättningar till sökäventyret. Det är inte en tabell med kompletta
miljö–orsak–motståndsfall. Båda prototyper använder `lab-world.js` för
registrering, följder och tid. Vattenprovet finns också i den nya sidans meny.

Provet innehåller 1 nytt skelett med 27 bindingskombinationer, plus det tidigare
skelettets 9. Det betyder 2 prövade skelett, inte 36 olika skelett. Namnbyten
räknas inte som ytterligare variation. En spelgrupp avgör själv hur den går
fram; verktyget kan registrera även andra öppnade vägar och frigörelser.

Bygg fristående fil:

`node scripts/build-axis-lab.mjs /absolut/sökväg/aventyrsklubben-vilda-aventyr.html wild-lab`

Detta ligger kvar på försöksgrenen. Den andra chattens publicerade arbete ska
fortfarande lämnas orört.

## Nuvarande bearbetning: gemensam modell och lösa kännetecken

Båda skeletten använder nu `lab-components.js` för val av byggdelar, bindning
av handlingar och kontroll av startvillkor, mål och följder. `lab-world.js`
registrerar fortsatt vad som genomförts. De publicerade kompilatorerna är
orörda; detta gäller försöksgrenen.

Sökskelettet innehåller bara en försvunnen person och ett konkret mål.
Kännetecken, spår och föremål kommer från `wild-lab-components.js`:

- Kännetecknet äger ordformer, igenkänning och möjliga kvarlämnade tecken.
- Spåret använder de egenskaper som finns: tygrester kräver tyg, delar av ett
  kännetecken kräver ett föremål som kan lämna sådana delar.
- Miljön anger underlag och färdväg. Ett spår över vatten binds till bryggor,
  pålar och båtmärken, inte en rad fotspår över kanalen.
- Orsaken anger föremålets nödvändiga egenskaper och om personen är fast.
  Skuggan kräver ljus, rösten kräver ljud och kläpp, raset ett hårt föremål.
- Motståndet kan också kräva egenskaper. Rivalen är ute efter något värdefullt;
  ett vanligt ljus kan därför användas med andra motstånd men inte den rivalen.

Vilsna personer och personer som håller sig undan börjar fria. Inga
frigörandeinsatser läggs till för dem, och vyn kräver inget sådant mellansteg.
Återfärden registreras fortfarande separat och förutsätter personens medverkan.

Det finns fortfarande 2 prövade skelett. Det ena har 9 miljö–motståndsval,
det andra 45 miljö–orsak–motståndsval före variation i kännetecken och föremål.
Det är inte ett mått på antalet märkbart olika äventyr. Namn och färger räknas
inte som ytterligare grundhistorier.

Samma fristående `aventyrsklubben-vilda-aventyr.html` uppdateras. Vyn visar
valbara kännetecken, spår och föremål och gråar ut värden som saknar nödvändiga
egenskaper. Frasen om den sista säkra platsen har ersatts med platsen där
personen sågs senast. Ett urval av fem kompletta kombinationer granskas även
språkligt, vid sidan av testerna av samband och faktiska följder.
