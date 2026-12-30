# Uppdrag: Berättelsevariation i Optimal 1.2

## Kör uppdraget i två delleveranser

Arbetet ska göras i två tydligt åtskilda delleveranser. Delleverans A ska skapa innehåll för samtliga tre orsakspaket **A, B och C**, korsade med de två axlarna nedan. Med två värden på varje axel blir det **tolv kompletta celler**. En leverans med bara A-paketet är ofullständig även om A-cellerna är välskrivna.

1. **Delleverans A – blind berättelseskribent.** Använd endast prompten och manuset i den här filen. Läs inte repo, kod, kataloger, andra projektfiler eller tidigare svar. Skapa komplett, spelbart berättelseinnehåll och en granskningsbar käll- och variantöversikt. Hitta inte på att projektintegration har kontrollerats. Markera namn, profiler och platskopplingar som `OVERIFIERAT` när de kräver projektets generatorer eller kataloger.
2. **Delleverans B – projektintegratör.** En separat agent med repoåtkomst använder A som innehållsunderlag, verifierar appens riktiga gränssnitt och slutför produktkopplingen enligt integrationskontraktet längre ned. Integratören får inte skriva om eller ersätta A:s berättelseinnehåll i tysthet. Redovisa varje nödvändig innehållsändring och håll manusfakta, härledningar och generatorförslag åtskilda.

Den blinda skribenten ska endast leverera A. Avsluta A med en kort handoff till integratören som listar konkreta overifierade fält, profiler, namnslots och prov som återstår. Börja inte B utan repoåtkomst och ett uttryckligt uppdrag att integrera.

### Obligatoriska orsakspaket A, B och C

Skapa tre fullständiga, spelbara orsakspaket för den nutida konflikten. De ska behålla manusets fasta kausala grund, men ge rollpersonerna olika konkreta situationer, beslut och följder:

- **A · Betalningsvägran:** använd manusets händelse: den nya härskaren vägrar årets betalning, leveranserna upphör och löner/förråd pressas.
- **B · Spärrad avräkning:** generatorförslag. Årsbetalningen har satts åt sidan, men parterna tvistar om vilka skatte- eller hamnintäkter som omfattas och ingen får röra pengarna innan avtalen stämts av. Visa kvitto, räkenskap och den omedelbara kostnaden av fortsatt spärr.
- **C · Beslagsorder:** generatorförslag. Härskaren försöker bryta beroendet genom att beslagta den last eller hamnresurs som finansieras mot den gamla fordran. Visa vem som kan verkställa ordern, vad de avtalsbundna mindre aktörerna riskerar och vad en alternativ väg kostar.

B och C får inte vara samma vägransscen med nya rubriker. Varje paket ska ändra bakgrundens nutida orsakskedja, öppningens synliga situation och aktörernas mål, minst två senare scenfakta, spelarnas val samt slutets konsekvenser. Märk de nya orsakerna som generatorförslag, inte manusfakta.

## Delleverans A · blind berättelseskribent

Skapa en berättelsegenerator för Äventyrsbordet utifrån manuset nedan. Generatorinnehållet ska själv skriva flera konkreta, sammanhängande och spelbara berättelseversioner. Det får inte lämna synopsis, skrivunderlag, disposition, ingredienslista eller instruktioner för att spelledaren ska skriva resten.

En version räknas som spelbar när spelledaren kan använda dess centrala konflikt, aktörer, scener, beslut och följder utan att behöva hitta på dem själv. Berättelsen får förstås redigeras vidare i appen.

### Håll källor och förslag åtskilda

Innan du skriver generatorinnehåll, skapa en granskningsbar käll- och variantöversikt med dessa kategorier:

- **Manusfakta:** uppgifter som faktiskt står i originalmanuset.
- **Härledningar:** slutsatser som inte står ordagrant i manuset, med skäl till varför de följer av manusets orsakssamband.
- **Generatorförslag:** nya fiktiva kandidater som generatorn föreslår för att skapa variation. Märk dem uttryckligen som förslag, aldrig som fakta ur manuset.
- **Projektkontrakt:** i delleverans A ska detta stå som `OVERIFIERAT`. Beskriv inte appfält, generatorer, regelprofiler eller kataloger som kontrollerade.

Nya berättelsevärden får vara generatorförslag, eftersom uppdraget är att skapa variation. Förslagen ska ändå passa den stabila kausala grundhandlingen och vara tydligt åtskilda från manusfakta. Hitta inte på stöd i projektets motor eller kataloger.

### Fast kausal grund

Alla versioner ska behålla dessa orsakssamband:

1. En räddningsinsats för länge sedan gav köpmannafamiljerna en bestående rätt eller fordran.
2. Rätten överlevde kungar och avtalsparter och växte till ekonomisk makt.
3. En nutida konflikt stör betalning, handel eller försörjning.
4. Fordringsägarna är själva bundna av avtal och mindre aktörer riskerar att drabbas av lösningen.
5. Rollpersonerna kan påverka verkliga val mellan vägar med olika kostnader och följder.

Håll funktionen stabil, inte texten eller den konkreta realiseringen. Manusets hungersnöd och spannmålsimport är källmaterial för grundversionen. Andra räddningsgrunder ska märkas som generatorförslag.

### Bakgrund · bindande cellkrav

Skriv en fullständig bakgrund för varje stödd kombination av axelvärden. Bakgrunden ska ha minst tre sammanhängande stycken och beskriva just den version som har valts. Använd inte en gemensam statisk bakgrund följd av en rubrik, etikett eller kort axelsignal.

Varje cells bakgrund ska beskriva hela den konkreta orsakskedjan:

1. **Historisk räddning:** vilken konkret fara riket mötte, vad köpmannaförbundet gjorde, vilken resurs eller infrastruktur det finansierade och hur det hindrade sammanbrott. För `spannmål` ska manusets hungersnöd, spannmålsimport och återuppbyggnad framgå. Andra räddningsgrunder är generatorförslag.
2. **Rättens uppkomst:** ange exakt vilken rätt eller fordran räddningen skapade, varför den utlovades och hur den överlevde kungar och ursprungliga avtalsparter.
3. **Maktens utveckling:** visa hur just den valda rätten och den finansierade resursen gav familjerna varaktig ekonomisk makt, kontroll över handel eller inflytande över rivaliserande kungahus.
4. **Nutida konflikt och kostnad:** knyt den nya härskarens betalningsvägran till leveranser, handel, löner eller förråd. Visa hur den valda lågnivåvarianten ändrar vilka mindre aktörer som först riskerar förlust och hur deras egna avtal binder dem.

Varje vald högnivå- och lågnivåaxel ska påverka konkreta sakuppgifter i bakgrunden. Oförändrade manusfakta får återkomma där de gäller alla varianter, men minst tre stycken ska vara materiellt formade av den valda kombinationen. Bakgrunden ska fortfarande läsas som sammanhängande prosa för spelledaren, inte som en lista över variabler.

Förbjuden statisk mall: samma generiska stycken om “en kris”, “en räddningsinsats”, en allmän maktstruktur och en generell nutida vägran för alla celler. Skapa fullständig bakgrund per kombination, eller skriv cellbundna stycken med verkliga kausala samband. Lägg inte bara till en variantspecifik mening efteråt.

### Krav på varje genererad version

Varje version ska innehålla:

- **Bakgrund:** minst tre sammanhängande, cellbundna stycken enligt kraven ovan.
- **Öppning:** en konkret scen där den valda konfliktens omedelbara följder redan märks. Platsfunktion, synliga omständigheter, berörda aktörer, beslut och uppläsning ska komma från hela vald axelkombination. Två kombinationer som skiljer sig i berättelseinnehåll får inte dela samma öppning där bara namn eller metadata bytts.
- **Platsfält:** håll dessa uppgifter åtskilda: **Platsfunktion** (vad platsen används till), **Platsbeskrivning** (bara fysisk plats, miljö och resurser), **Synlig situation** (vad som händer nu), **Närvarande roller**, **Uppläsning** och **Förändring** (vad som ändras när scenen slutar). Lägg aldrig aktörer, handlingar, spelledarstöd, synlig situation eller scenföljd i platsbeskrivningen. Skriv inte etiketter som `Aktörer:` eller `Förändring:` inuti platsbeskrivningen.
- **Scenkedja:** exakt fem scener per cell: en öppning och två utvecklingsscener per vald axel. Den sista utvecklingsscenen (`Utveckling – [axel 2] 2`) bär också det avgörande valet och efterspelskonsekvenserna; skapa ingen sjätte scen. Den måste visa hur lågnivåvärdet påverkar kostnaden och hur de valda vägarna faktiskt avslutar konflikten. Ge varje utvecklingsscen en tydlig axeltagg så det går att kontrollera, men skriv scenen som spelberättelse, inte som en tagglista.
- **Spelbara scener:** varje central scen har en platsfunktion, platsbeskrivning, synliga omständigheter, relevanta aktörer, en förändringsbar situation och minst två konkreta spelarhandlingar. Varje handling ska ha en kort, konkret rubrik som beskriver spelarens val eller verbhandling. Rubriker som `Handling 1`, `Handling 2`, `Alternativ A` och liknande generiska numreringar är underkända. Skriv dessutom varje handling i fyra uttryckliga led: **Villkor** (vad måste vara sant eller uppnås), **Tillvägagångssätt** (vad rollpersonerna gör), **Framgång** (konkret omedelbar och senare följd) och **Bakslag** (konkret kostnad eller komplikation). Skriv inte bara en godtycklig lyckad/misslyckad utgång; utfallet ska följa av handlingens villkor och berättelsens avtal, beroenden eller resurser. Det finns ingen övre gräns för antal handlingar.
- **Betydelsefulla personer:** minst tre personer med tydliga roller, egna mål och relevanta begränsningar eller beroenden. Lista dem separat per cell i en kort rollista och koppla varje person till minst en scen där hen kan påverka eller påverkas. Använd semantiska namnslots (`[genererat namn: roll]`) och märk dem `OVERIFIERAT`; hitta inte på läsnamn som kan misstas för godkända produktnamn.
- **Rollidentitet i varje scen:** skriv de konkreta rollnamnen i fältet **Närvarande roller** och använd samma rollnamn som i cellens rollista. Varje scen ska ange vilka personer som faktiskt är där och varför de kan påverka situationen. Generiska ersättningar som `tre rollslots`, `den berörda gruppens företrädare`, `kronans beslutsfattare`, `relevanta aktörer` eller enbart kollektiva grupper är underkända om de inte samtidigt mappas till uttryckliga rollnamn från rollistan. Ta med ytterligare personer i rollistan om scenkedjan behöver dem. En person behöver inte ha ett läsnamn: använd samma semantiska namnslot och rollbeteckning konsekvent genom hela cellen.
- **Olika vägar framåt:** minst två verkliga vägar att påverka huvudkonflikten. De ska skilja sig åt i vilka som gynnas, vem som bär kostnaden och vad som händer efteråt.

Cirka 60 ord uppläsningstext per central scen är en kvalitetsriktlinje, inte en gräns för godkännande. Fyll inte ut scener bara för att nå ett ordantal. Varje scen ska vara konkret och spelbar.

### Axlar, kombinationer och omval

Skapa exakt två valbara berättelseaxlar: en högnivåaxel och en lågnivåaxel. Varje axel ska ha exakt två värden för detta uppdrag. Korsa dem med orsakspaketen A, B och C. Det ger tolv stödda kombinationer; lista och leverera samtliga tolv.

Använd exakt dessa axlar och värden; lägg inte till, byt ut eller slå ihop värden:

- **Högnivåaxel · räddning och rätt:** `spannmål` (manusfakta: hungersnöd, finansierad spannmålsimport och återuppbyggnad; evig andel av skatteintäkterna) eller `hamninfrastruktur` (generatorförslag: obrukbara farleder, kajer och magasin; finansierad återställning; evig andel av hamnintäkterna).
- **Lågnivåaxel · första kostnadsbärare:** `hamnlag` (generatorförslag: hamnarbetare med kvällslöner och rätt att hålla inne arbete) eller `småhandel` (generatorförslag: mindre handelshus med belånade laster, förfallande löner och kreditvillkor).

Värdena anger en enda valt gren per axel. Håll manusets stabila kausala grund och valt orsakspaket konstant när du jämför axelomval. I `hamninfrastruktur`-grenen ska den historiska räddningen och hamnintäktsrätten faktiskt driva nutida beroenden; i `småhandel`-grenen ska små handelshus, inte bara hamnarbetarna, vara de första konkreta kostnadsbärarna. Stavningen i cellrubriker ska vara exakt `spannmål`, `hamninfrastruktur`, `hamnlag` och `småhandel`.

För varje kombination av orsakspaket och axelvärden ska du skapa en separat bakgrund, öppning, två utvecklingsscener för varje axel och minst trepersoners rollista. Varje cell ska ha exakt fem scener totalt: öppning och fyra utvecklingsscener. Den fjärde utvecklingsscenen är också avgörandet/efterspelet; den ska erbjuda verkliga slutval och visa deras följder i scenens handlingar och förändring. En scen får påverkas av båda axlarna, men får bara räknas en gång; märk den då med båda axeltaggarna och visa båda effekterna i scenens situation, handlingar eller följder. Orsakspaketet ska också vara synligt i bakgrund, öppning, senare scener och följder.

- **Högnivåaxlar** kan ändra vad räddningen gällde, vilken rätt eller fordran som uppstod, vilken resurs eller infrastruktur som berörs eller vilken nutida konflikt som driver handlingen.
- **Lågnivåaxlar** kan ändra konkreta leveranser, ersättningar, hot, beroende grupper eller den praktiska kostnaden för olika beslut.

Dokumentera för varje axelvärde vad det håller konstant och vad det förändrar. Ange också om värdet är manusfakta, härlett eller generatorförslag.

Lista samtliga stödda kombinationer och kontrollera att de är kausalt hållbara. En kombination som inte stöds ska vara uttryckligen otillgänglig med dokumenterat skäl; den får inte tyst hoppas över.

Varje orsakspaket och varje axelvärde ska synas konkret i bakgrund och öppning. De ska påverka berättelsefakta, inte endast namn, etiketter eller metadata. Vid omval ska generatorn skriva om alla delar som påverkas. Omval av en enskild axel ska:

- behålla övriga låsta värden
- ändra bakgrund och öppning så att den nya realiseringen framgår
- ändra minst två senare scenfakta, exempelvis aktörer, konflikt, beslut, handlingsvägar eller följder

Ett ändrat namn, en etikett eller metadata räknas inte som en ny berättelse. Kontrollera skillnader semantiskt: konflikt, beroenden, beslut, möjliga handlingar och konsekvenser.

### Obligatoriska innehållsprov för A

Bygg en matris över alla tolv kombinationer: A/B/C × de två värdena på högnivåaxeln × de två värdena på lågnivåaxeln. Skriv ut varje cell som komplett berättelseinnehåll, inte som ett set av ingredienser som någon annan förväntas komponera.

För varje cell ska du jämföra:

- samtliga bakgrundsstycken: räddning, rätt, maktutveckling, nutida konflikt och kostnadsbärare
- öppningens platsfunktion, synliga omständigheter, aktörer, beslut, spelarhandlingar, följder och uppläsning
- senare scener, beslut, spelvägar och konsekvenser
- källstatus på fakta och generatorförslag
- vad orsakspaketet ändrar jämfört med de andra två paketen

### Leveransformat och godkännandegrind

Skriv varje cell med samma rubriker i denna ordning: **Bakgrund** (minst tre fullständiga stycken), **Rollista**, **Öppning**, **Utveckling – [axel 1] 1**, **Utveckling – [axel 1] 2**, **Utveckling – [axel 2] 1**, **Utveckling – [axel 2] 2 · avgörande/efterspel**. Börja cellrubriken med orsakspaket och båda axelvärdena, exempelvis `A / spannmål / hamnlag`. Under varje scen ska du uttryckligen fylla i **Platsfunktion**, **Platsbeskrivning**, **Synlig situation**, **Närvarande roller**, **Uppläsning**, minst två handlingar med egna beskrivande rubriker och de fyra utfallsleden samt **Förändring** vid scenens slut. Platsbeskrivningen får bara innehålla platsens miljö och resurser. Rubrikerna får inte ersätta berättelseinnehållet.

Innan du lämnar A, gör en intern fullständighetskontroll och reparera alla brister: exakt tolv kombinationsceller finns; varje cell har tre eller fler bakgrundsstycken; varje cell har exakt de fyra märkta utvecklingsscenerna ovan och exakt fem scener totalt; den fjärde utvecklingsscenen innehåller avgörande och efterspel utan en sjätte scen; varje central scen har minst två handlingar med egna beskrivande rubriker och samtliga fyra utfallsfält; minst tre distinkta personer har roll, mål och begränsning per cell; varje scen namnger faktiskt närvarande personer med samma rollnamn som i rollistan; inga generiska rollplatshållare används; platsbeskrivningen innehåller inga aktörer eller scenstöd; alla A/B/C-paket och båda axelvärdena har synlig kausal effekt; och omval av var och en av de två axlarna ändrar bakgrund, öppning och minst två senare fakta medan övriga värden hålls låsta. Kontrollera också att B och C är materiellt olika från A och från varandra. Om något saknas är leveransen inte klar. Avsluta med en kontrolltabell över alla tolv celler med antal bakgrundsstycken, scener, handlingar och personer. Tabellen ska redovisa det som faktiskt finns; den ersätter inte kontrollen eller innehållet.

Underkänn skillnader som bara byter namn, etiketter, ordningsföljd eller metadata. Underkänn också celler där bakgrunden i huvudsak är en gemensam statisk mall med en kort variantspecifik rad.

Välj om varje axel en i taget medan övriga axlar hålls låsta. Visa att bakgrund och öppning skrivs om, att minst två senare scenfakta ändras och att låsta värden står kvar. Detta är innehållsprov; markera produktvägsprov, katalogkontroller och UI-klickprov `OVERIFIERAT` i delleverans A.

### Personer, statblock och platser

I färdig produkt ska genererade NPC:er ha statblock som standard. Återanvänd projektets befintliga regelprofiler. Bevara både berättelseroll och regelprofil i redigerbara personkort och genom produktens spar- och bryggflöde.

Alla person- och platsnamn ska i den färdiga appen komma från projektets generatorer och kopplas till rätt genererad produktpost. Färdig produkt ska använda projektets faktiska kataloger för platsfunktioner, miljöer, personal och yrkesprofiler. Lägg inte till fristående egennamn eller låtsas att en plats- eller personprofil har genererats när den inte har det.

Den blinda skribenten har inte rätt att slå fast att dessa integrationskrav är uppfyllda. I A ska den markera namn, profiler, platsfunktioner, miljöer och platskopplingar som `OVERIFIERAT` och lämna tydliga slots/semantiska krav för integratören.

## Delleverans B · projektintegratör (handoff, inte att köra i A)

Följande är bindande krav för den separata integratören efter att A har levererats. Den blinda skribenten ska endast återge dem som handoff och får inte försöka verifiera dem.

### Källor och projektkontrakt

- Verifiera aktuell `origin/main` och dess SHA.
- Läs `PROJECT_STATUS.md` och börja UI-arbetet med `GUI_CONTRACT.md`.
- Läs relevanta delar ur `dist/generator-engine.js`, `dist/place-engine.js`, `dist/place-staff.js`, `dist/npc-generator/place-professions.js` och `dist/optimal12/product-entry.js`.
- Hämta aktuell platskatalog med `git fetch origin main` och läs den direkt från `origin/main`.
- Koppla berättelsen till Optimal 1.2:s faktiska fält, axlar, scener och renderingsflöde. Använd generatorernas riktiga fält för personer, platser, namn, miljöer, beskrivningar, personal och yrkesprofiler.

### Hantering av motorluckor

Ändra inte gemensam motorlogik utan separat godkännande. Om en nödvändig produktkoppling saknas:

1. Beskriv det minsta reproducerbara fallet och exakt vilket fält eller flöde som saknas.
2. Fortsätt med arbete som inte beror på luckan.
3. Gör inte en generisk ersättning som låtsas uppfylla kravet.
4. Redovisa leveransen som blockerad om luckan hindrar ett obligatoriskt krav.

### Obligatoriska integrationstester

- generera alla A/B/C-paket och alla tolv paket/axelkombinationer genom Optimal 1.2:s publika produktväg
- kontrollera bakgrund, öppning, scenkedja, personer, platser, handlingar och följder
- välj om varje orsakspaket och varje axel medan övriga värden hålls låsta
- jämför semantiskt att omval påverkar bakgrund, öppning och relevanta senare delar utan att ändra låsta val
- kontrollera att namn, personprofiler, platsfunktioner, miljöer, personal och yrkesprofiler kommer från faktiska projektgeneratorer och är bundna till rätt produktposter
- kontrollera att B och C inte bara är etiketter på A, att platsbeskrivningen inte innehåller aktörer/scenstöd, att handlingsrubrikerna är beskrivande och att texten inte lämnar alternativmenyer eller instruktioner för spelledaren att skriva resten
- redovisa automatiska prov och vad som inte har klicktestats i UI:t

### Arbetsgren och leverans

- Skapa en separat arbetsgren från verifierad aktuell `origin/main`.
- Bevara befintligt GUI och nyare arbete. Allt arbete stannar på arbetsgrenen.
- Versionsmärk berättelse, generatorregistrering och eventuell produktkoppling.
- Dokumentera axlar, stödda kombinationer, källstatus, fältkopplingar och motorluckor.
- Kör relevanta riktade kontroller.
- Skapa lokal commit med avsedda ändringar.
- Bygg en fristående HTML-preview från den exakta kod-SHA:n och gör den tillgänglig för granskning.
- Ingen push, merge eller publicering före uttryckligt godkännande.

## Manus: 1000 år av skuld

*En räddningsaktion för tusen år sedan har format en hel kontinents ekonomiska maktstruktur. Ekonomiskt maktspel och politisk thriller.*

För tusen år sedan drabbades ett mäktigt kungarike av en hungersnöd som hotade att utplåna dess befolkning. Ett förbund av köpmannafamiljer räddade riket genom att finansiera spannmålsimport och återuppbyggnad.

I gengäld fick familjerna evig rätt till en andel av rikets skatteintäkter.

Under århundradena har kungar kommit och gått, men skulden har överlevt. Köpmannafamiljernas efterkommande kontrollerar nu stora delar av kontinentens handel och finansierar flera rivaliserande kungahus.

När en ny härskare vägrar betala den årliga skulden upphör plötsligt leveranserna till rikets hamnar. Soldater får ingen lön och städerna börjar tömma sina förråd.

Rollpersonerna anlitas för att föra förhandlingar med fordringsägarna. De upptäcker att även köpmannafamiljerna är bundna av avtal som deras förfäder ingick och att ett ensidigt avskrivande kan ruinera tusentals mindre handelshus.

**Möjliga handlingar:** Organisera alternativa handelsvägar, förhandla fram en avveckling av skulden eller hjälpa rikets härskare att bryta det ekonomiska beroendet trots de omedelbara följderna.
