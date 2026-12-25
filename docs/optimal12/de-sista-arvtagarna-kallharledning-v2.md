# De sista arvtagarna · källhärledning v2

Berättelse-ID: `de-sista-arvtagarna`
Källrevision: användarens synopsis i uppdraget, oförändrad text
Status: fryst före värdeskrivning

## Källista

| ID | Källställe | Uppgift | Status |
|---|---|---|---|
| K01 | Titel och ingress | Familjekonflikt med tvåtusenårig historia kan ändra kontinentens gränser. | uttrycklig |
| K02 | Historik, stycke 1 | Tre bröder grundade kejsardömet för 2 300 år sedan; det omfattade nästan hela kända världen. | uttrycklig |
| K03 | Historik, stycke 2 | Arvskrig splittrade kejsardömet; dagens kungariken växte ur ruinerna. | uttrycklig |
| K04 | Historik, stycke 3 | Ett brödrasläktled försvann ur historien. | uttrycklig |
| K05 | Sändebudens bakgrund | Ett avlägset bergsfolk flyr en invaderande armé och söker skydd. | uttrycklig |
| K06 | Sändebudens bakgrund | Sändebuden bär föremål och dokument som antyder härkomst från den försvunna släkten. | uttrycklig |
| K07 | Arvsrätt | Äldsta ännu giltiga arvsrätt kan ge ledaren anspråk på betydande delar av kontinenten. | uttrycklig |
| K08 | Uppdraget | Rollpersonerna ska eskortera sändebuden till ett rådsmöte. | uttrycklig |
| K09 | Färden | Flera härskare vill använda anspråket för att legitimera egna erövringar. | uttrycklig |
| K10 | Folkets önskan | Bergsfolket vill egentligen främst ha en plats att leva på. | uttrycklig |
| K11 | Möjliga handlingar | Rollpersonerna kan hjälpa folket hävda historisk rätt. | uttrycklig |
| K12 | Möjliga handlingar | Rollpersonerna kan förhandla fram ett nytt hemland utan dynastiska anspråk. | uttrycklig |
| K13 | Möjliga handlingar | Rollpersonerna kan hindra härskare från att utnyttja ursprunget. | uttrycklig |
| K14 | Källgräns | Synopsiset anger inte dokumentens innehåll, arméns befäl/plan, rådets regler, härskarnas identitet eller hur ett hemland kan säkras. | oklar |

## Låsta uttryckliga krav

- Bevara den gamla dynastins historia, ett försvunnet släktled, de nuvarande anspråken, invasionen och folkets primära önskan om hem (K02–K10).
- A/B/C får byta grundorsak och mål men får inte skriva om dessa fasta historiska fakta eller göra folkets samtycke oväsentligt.
- Minst två spelbara trådar måste var för sig driva ett helt förlopp från observerbar signal till avgörande. Trådval får inte gömma omval av A/B/C-orsak, mål eller rike.

## Källhärledda samband och trådar

### Kandidat THR-01 → fryst tråd `dynastiskt-ansprak`

Samband: K04 + K06 gör härkomsten prövbar; K07 gör den politiskt verksam; K09 skapar aktörer som vill omvandla anspråket till erövring; K11/K13 låter rollpersonerna stärka anspråket eller hindra dess bruk. Om sambandet tas bort återstår ingen spelbar konflikt om vem som kan göra anspråk på imperiets ruiner eller använda historien för att flytta gränser. Vid omval måste funktionen bevara en observerbar följd av den omtvistade härkomsten/rätten, aktörer med olika intressen och rollpersonernas möjlighet att påverka om rätten skyddar folket eller blir legitimation för expansion. Detta är en hel besluts- och maktkedja, inte en enda bevisjakt.

### Kandidat THR-02 → fryst tråd `hem-och-skydd`

Samband: K05 etablerar pågående fysisk fördrivning; K08 gör färden och eskortens säkerhet spelbar; K10 skiljer folkets behov från härskarnas dynastiska mål; K12 låter rollpersonerna påverka en konkret möjlighet till bosättning. Om sambandet tas bort kan rollpersonerna avgöra rättsläget men inte om människor överlever fördrivningen eller får en plats att leva. Vid omval måste funktionen bevara ett förändrat skydds-/bosättningsläge, minst två platser där läget ändrar ingripanden och ett avgörande som påverkar människors faktiska säkerhet eller hem. Detta är en hel resurs-/lägekedja, inte bara en eskort till ett möte.

Källan bär dessa två oberoende spelbara funktioner. Den stödjer tre skilda orsaksförklaringar endast genom härledning, inte uttryckligen: invasionens omedelbara utlösare, härskarnas politiska exploatering och hur folkets skydd kan villkoras. Dessa uttryckligen avgränsade abstraktioner anges i A/B/C nedan; detaljer som skulle motsäga K02–K10 är inte tillåtna.

## A/B/C-orsaker och mål

| Paket | Grundorsak och mål | Källstöd och förändring |
|---|---|---|
| A | **Orsak:** invasionsarméns kampanj har drivits av att bergsfolkets land och försörjningsvägar behöver säkras för en fortsatt framryckning. **Mål:** föra sändebuden till mötet så att folket får ett säkert hem och ledaren kan välja om anspråket ska åberopas. | Orsaken härleder arméns angrepp ur K05; målet förenar K08, K10 och K11/K12. Nytt: militär/logistisk drivkraft, utan att ange en viss armé eller skriva om invasionen. |
| B | **Orsak:** en härskare har uppmuntrat eller fördjupat invasionen för att skapa ett tillfälle att använda arvsanspråket som legitimation för egen expansion. **Mål:** nå rådet med bevis och folkets uttryckliga villkor innan härskaren gör anspråket till ett erövringsmandat. | Orsaken abstraherar K09 och behåller K05; målet bygger på K06–K09 och K13. Nytt: kausal koppling mellan exploatör och kris, inte en ny historisk rätt. |
| C | **Orsak:** rådets rivaliserande makter har låtit skyddet skjutas upp eftersom de vill se vem som kontrollerar sändebud och bevis; denna passivitet förvärrar invasionens följder. **Mål:** säkra en konkret bosättning och hindra att folket binds till anspråk de inte vill driva. | Orsaken härleder politiskt dröjsmål ur K05, K09 och K10; målet bygger på K10, K12 och K13. Nytt: rådets passivitet som förvärrande orsak, inte rådets påhittade formella regler. |

## Fryst funktionskontrakt · DA-FK@2.0.0-v2

Fryst innan värden skrivs. Låsta A/B/C-orsaker, mål och rike ligger utanför trådägarskap.

### `dynastiskt-ansprak`

- **Beslut:** vad rollpersonerna gör när härkomst/rätt får en konkret politisk effekt; vilka de låter tala eller styrka saken; om de möjliggör skyddande bruk eller hindrar expansion.
- **Världsförändring:** anspråkets legitimitet och politiska användbarhet förändras synligt; det påverkar vilka härskare/människor som kan mobilisera makt och över vems land.
- **Källor:** K04, K06, K07, K09, K11, K13.
- **Obligatoriskt värdeformat:** synlig första signal; tillstånd och regel för skifte/utlösare; minst två spelplatser där tillstånd öppnar/stänger/ändrar faktiska vägar; krav och effekt för ingripanden; vem som kan styrka vad; följd av väntan; bakslag med spelbar reservväg; slutligt avgörande där läge och val ändrar världens följd.
- **Äger:** alla lokala tillstånd, evidensbruk, politiska ingrepp, deras villkor och utfall som specifikt rör anspråkets verkan.
- **Läser:** paketets fasta historia, orsak och mål; rikets separata styrelseskick/rättigheter; folkets skyddsstatus från `hem-och-skydd` endast när denna uppgift kan läsas oberoende av dess val.
- **Behöver:** mål och rike; en annan tråds skyddsstatus bara om värdet anger ett eget oberoende fält, aldrig den andra trådens valda mekanism.
- **Öppet:** dokumenttyp, aktörer, orter, namn, bevisens trovärdighet, historisk oförrätt, lösning och vad som driver skiften.

### `hem-och-skydd`

- **Beslut:** var rollpersonerna ingriper när människor, skydd och färdvägar påverkas; vem/hur många de kan föra till säkerhet; om de tar politisk risk för ett konkret hem.
- **Världsförändring:** människors omedelbara säkerhet, åtkomst till skydd och/eller faktisk bosättning förändras; utfallet syns för de berörda.
- **Källor:** K05, K08, K10, K12.
- **Obligatoriskt värdeformat:** synlig första signal; tillstånd och regel för skifte/utlösare; minst två spelplatser där tillstånd öppnar/stänger/ändrar faktiska vägar; krav och effekt för ingripanden; vem som kan styrka vad; följd av väntan; bakslag med spelbar reservväg; slutligt avgörande där läge och val ändrar människors säkerhet/hem.
- **Äger:** lokala skyddsvillkor, människor/resursernas säkra eller utsatta läge, rutter, förflyttning och slutliga bosättnings-/skyddsutfall.
- **Läser:** paketets fasta historia, orsak och mål; rikets separata land-/skyddsregler; att anspråket existerar som fast faktum, aldrig dynastiktrådens valda bevismekanism.
- **Behöver:** mål och rike; fristående rättighetsfakta endast om ett visst värde anger dem separat.
- **Öppet:** hotets operativa mekanism, terräng, platser, personer, resurser, namn, skyddets pris och lösning.

### Skrivgräns

Trådar får inte äga samma sakuppgift eller byta varandras mekanism. Samma scen kan visa båda, men fältägarskapet är entydigt. Värden måste gå att samvalda inom alla kompatibla A/B/C–rike-celler utan nytt dolt omval. Ingen ärendehandläggning får vara huvudspel; formella råd, vittnesmål eller avtal får vara villkor i scener där rollpersonerna påverkar människor och makt.
