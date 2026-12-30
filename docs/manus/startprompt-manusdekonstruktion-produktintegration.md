# Manusdekonstruktion och produktintegration

Arbeta från angivet manusunderlag och den här instruktionen. Leverera en YAML-kandidat för bakgrund, berättelsegrenar, PH-realiseringar, scener, handlingskort och generatorbindningar. Om tidigare kontext eller produktrepo uttryckligen ingår i uppdraget, använd det. Kontrollera faktiska produktfält och versioner i koden; hitta inte på produktstöd. Om uppdraget uttryckligen är blint, utelämna tidigare kontext och produktkod och markera produktmappning som okänd.

Skriv analys, realiseringar, sceninnehåll och handlingskort på manusunderlagets språk om användaren inte uttryckligen ber om ett annat språk. Bevara ordagranna källspann oförändrade.

Källa: `[ange manusbilaga eller sökväg]`

## Grundregel: en vald realisering ersätter PH:ns statiska passage

En PH är en berättelsefunktion. Varje PH ska ha minst två materiellt olika författade realiseringar. När generatorn väljer en realisering ska den valda texten och dess händelseförlopp **ersätta** den generiska eller statiska text som tidigare fyllde samma funktion. Det räcker inte att lägga varianttext bredvid, efter eller ovanpå den statiska texten.

För varje PH måste du ange:

1. Dess funktion och invarianta fakta.
2. Den exakta statiska passage eller det exakta produktfält som PH:n ersätter.
3. Varje realisering i fulltext, med handling, aktörer, hinder, spelarval och följd.
4. Vilka renderade fält realiseringen fyller: bakgrund, scenens lästext, spelledarstöd, personer, platser, handlingskort och metadata där relevant.
5. Vilka invarianta fakta som återstår i vilka fält efter att den statiska passagen ersatts.
6. Ett konkret regressionstest som bevisar att den gamla PH-bärande formuleringen inte står kvar oförändrad i renderat resultat.

Om en realisering inte ensam fyller PH:ns funktion och bevarar dess invarianta fakta ska den underkännas eller kompletteras som författat innehåll. Fyll inte luckor tyst genom att låta gammal statisk text göra arbetet. Redovisa varje underkänd realisering och varför den inte räcker.

## PH ska vara självständiga generatorval

Gör inte en hel gren eller ett helt manus till en enda PH bara för att en lång text kan beskrivas med en bred funktion. Dela upp texten efter oberoende berättelsefunktioner: om två detaljer kan väljas om var för sig och ge olika spelhändelser utan att byta varandras funktion, är de separata PH. Gör samma analys av gemensam premiss och varje gren. Redovisa kort varför varje föreslagen PH inte kan delas i ytterligare ett självständigt val. Räkna inte rena omskrivningar, temaetiketter eller oföränderliga källfakta som egna PH.

En realisering per PH ska kunna bytas isolerat medan andra PH, grenorsak och gemensamma fakta ligger kvar. Den får inte skriva om hela grenen så att andra PH-val försvinner eller blir irrelevanta.

## Varje realisering måste vara komplett i sig

Varje realiseringstext ska själv innehålla den valda situationens nödvändiga händelsekedja, aktörer, hinder, rollpersonernas konkreta val och minst en följd. Skriv inte en variant som bara är bakgrund, signal eller en ändrad ledtråd och hänvisa sedan till en separat gemensam scen för att fylla dess funktion. En gemensam scen får ge ytterligare spelmaterial, men får inte rädda en ofullständig realisering.

För varje realisering skapa en checklista med egna citat eller textsegment som visar var dess funktion, varje invariant, spelarval och följd faktiskt finns. Om något saknas ska realiseringen vara `underkänd_ofullständig`, inte räknas bland två godkända varianter. De två varianterna måste var för sig klara checklistan och skilja sig materiellt i den spelade situationen.

Checklistan ska vara kort evidens, inte en kopia av hela realiseringstexten upprepad under rubriker som `funktion`, `invariant`, `val` och `följd`. Använd korta exakta citat eller textpositioner och ange vad varje citat visar. Samma fulltext får bara förekomma en gång per variant utöver nödvändiga referenser.

## Bindningar måste innehålla värden, inte bara fältnamn

Bindningsmatrisen får inte säga att en PH binder till alla fält som generell lista. För varje PH-realisering ska den ange:

- stabilt ID för textstycket, scenen, personen, platsen eller handlingskortet som skapas eller ändras;
- konkret målväg i kandidatens datamodell, exempelvis `bakgrund.delar[PH-A1]`, `scener[S-A-VARNING].läs_högt` eller `handlingar[H-A-VITTNA].framgång`;
- exakt innehåll som skrivs till just den vägen;
- om målvägen ersätter, kompletterar eller lämnas oförändrad;
- källa till varje använd person-/platsreferens och om den är källfakta eller författat tillägg.

Om samma genererade text inte faktiskt hör hemma i flera fält ska den inte kopieras dit. Hitta inte på att produktfält finns. Skilj kandidatens egna konkreta fältvägar från ännu okända produktfält. Om produktens motsvarande fält är okänt, ange ändå kandidatens avsedda innehållsväg och innehåll, och märk endast produktmappningen som `okänd`; använd inte `obundet` för att utelämna kandidatens bindning.

Scener, personer, platser och handlingskort måste ha egna användbara payloads och stabila korsreferenser. En mening i PH:ns fulltext är inte i sig ett personkort, platsbeställning eller handlingskort. Om en PH inte behöver skapa eller ändra en viss entitet, säg det uttryckligen.

En payload får inte ersätta ett fältvärde med formuleringar som `se varianttexten`, `variantens val`, `den valda följden`, `per realisering` eller en motsvarande generell hänvisning. Skriv ut scenens situation, konkret val, framgång, bakslag och följd som separata värden. Skriv handlingskortets mål, villkor, minst två tillvägagångssätt och skilda följder konkret. Om en realisering inte behöver ett handlingskort, markera det uttryckligen och motivera varför.

### Obligatoriskt ingressprov: A-ingressen

Använd A-ingressen i det angivna manusunderlaget som uttryckligt testfall. Identifiera själv den fullständiga statiska A-ingress som introducerar den akuta A-händelsen. För varje A-realisering ska du kontrollera den faktiska sammansatta ingressen efter val: den valda varianten ska uttrycka hela den händelsekedja som dess PH kräver, och den gamla ingressen får inte ligga kvar som ett statiskt förord eller som en oförändrad dublett. Testa också att byte mellan två realiseringar ändrar ingressens spelbara innehåll och inte bara lägger till en ledtråd. Skriv ut exakt vilken text/fält som ersätts och exakt vilket test som fångar att den gamla ingressen råkar ligga kvar.

Detta är ett generellt bindningsprov för alla manus med grenar och generatorval. A-ingressen är provfallet; använd samma ersättningsregel för varje PH i alla grenar.

## Källor och författat innehåll

- Bevara originalets ordalydelse endast i ett separat källregister. Hitta inte på källfakta.
- Källfakta, tolkning, författade tillägg och produktbindningar ska ha separata fält.
- Nya detaljer är tillåtna i realiseringar men ska märkas som författade. Ange inte nya detaljer som manusets fakta.
- Dekonstruktion eller två skrivna realiseringar innebär inte kompatibilitet, spelbarhet eller generatorgodkännande.
- Om källan lämnar något oklart, registrera frågan och undvik att smyga in ett svar som nödvändig invariant.

## Arbetsordning

### 1. Läs och inventera

Läs hela källan oförändrad. Skapa sökbara källspann med stabila ID:n, stödstatus och osäkerheter. Skilj källans rubriker och grenstruktur från berättelsefakta.

Källregistret ska bevara **exakt ordalydelse** för varje sammanhängande berättelsepassage, sanning, uppdragsbeskrivning, val och lista över möjliga handlingar. Dela texten i flera exakta spann om det behövs; använd inte en sammanfattad grenpost som ersättning för källtext. Varje källfaktum och varje PH-invariant ska länka till minst ett exakt källspann och ange var stödet finns. Kör en kontroll att varje citerat spann är en ordagrann delsträng av bilagan. Om källan är lång får flera poster användas; utelämna inte text för att göra YAML kortare.

För att hålla YAML hanterbar, gruppera källtexten i fyra block: gemensam grundhistoria, A, B och C. Varje block ska vara en ordagrann sammanhängande span som innehåller samtliga relevanta ingress-, sanning-, uppdrags-, val- och handlingslistor för avsnittet. Länka PH/invarianter till block-ID:t plus exakta första/sista ord eller styckeindelning. Testa varje block ordagrant mot bilagan. Lägg inte in varje mening som en separat YAML-post och kopiera inte källtexten igen i varje PH.

Skapa en täckningsmatris över hela källan. Varje sakpåstående och varje möjlig handling/slutval ska mappas till minst en PH eller till ett namngivet invariantfält som uttryckligen står kvar. Om en källfunktion inte blir varierbar, förklara varför den är invariant eller varför den saknas i den valda omfattningen. Lämna inte en funktion utanför bara för att hålla nere antalet PH. `möjliga handlingar` och `det svåra valet` i alla grenar måste ha synliga bindningar till spelmaterial.

Använd minsta antal självständiga PH som täcker allt varierbart källinnehåll. En inspirationsdetalj eller möjlig handling får vara invariant om den inte behöver en egen oberoende generatoraxel; men den ska då finnas i täckningsmatrisen och ett konkret renderat fält. Dela inte samma funktion i flera axlar bara för att källan har flera stycken.

## Omfattning för manus med gemensam premiss och namngivna grenar

Om källan har en gemensam premiss och namngivna grenar, välj en gemensam PH för premissens bärande gemensamma situation och en PH för varje gren. En sådan PH ska vara en enda bärande berättelsefunktion, inte en inventering av alla källstycken. Övriga källfakta, möjliga handlingar och slutval kan ligga kvar som uttryckliga invarianta speldata, men de måste bindas till konkreta fält och täckas. Dela inte PH bara för att faktaunderlaget har flera stycken. Skapa inte extra PH för bakgrundsinformation som inte ska kunna väljas om.

De två realiseringarna för den gemensamma PH:n måste fungera tillsammans med varje gren. Grenens två realiseringar får ändra endast den grenens valda krisfunktion. Ange fyra uppsättningar kompatibilitetsprov (gemensam R1/R2 × varje gren R1/R2); de är kandidatprov före produktintegration.

### 2. Dekonstruera PH och komponenter

Identifiera PH i gemensam grundhistoria och varje gren. Beskriv berättelseroll, varför den spelar roll och minsta uppsättning fakta som varje realisering måste bevara. Inventera personer, relationer, händelser, motiv, institutioner, platser, resurser, hinder, villkor och följder. Koppla bara källstödda komponenter till källfakta; märk tolkningar.

### 3. Skriv YAML före längre prosa

YAML-arbetsutkastet ska innehålla:

- källregister;
- gemensamma och grenspecifika PH;
- invarianta fakta per PH;
- minst två materiellt olika författade realiseringar per PH;
- exakt ersättningsmål och ersättningsomfattning per PH;
- bindningsmatris från PH/realisering till alla berörda generatorfält;
- scener, personer, platser och handlingskort med stabila ID:n och referenser;
- kompatibilitetsceller, regressionstester och öppna frågor;
- tydliga kandidatsstatusar.

Använd en kompakt men konkret struktur. För varje PH ska varje variant ha: `id`, `text` (skriven en gång), `scene` med egna `id`, `read`, `situation`, `choice`, `success`, `setback`, `consequence`, `time_pressure`, `fallback`, `place_ref` och `person_refs`, samt `action` med egna `id`, `title`, `objective`, `condition`, minst två konkreta `routes`, `success`, `failure`. Innehållet får inte peka tillbaka till `text`. Entity cards behöver bara finnas när varianten etablerar eller ändrar en beständig person/plats; då ska kortet ha eget ID och payload. Bindningsrader ska peka på dessa konkreta vägar och ange `replace` eller `enrich`.

Mappa varje ursprunglig punkt under `möjliga handlingar` till en konkret action eller en namngiven action-grupp i ett faktiskt stödd `actions[]`-fält. Mappa varje ursprungligt slutval till ett konkret slut-/efterspelsfält. En sammanfattning i bakgrund eller spelledarstöd ersätter inte dessa bindningar. Om kompilatorn kräver en produktändring för att lagra korten, ange det exakta inkompatibla fältet och föreslå minsta ändring; hitta inte på en befintlig väg.

Skriv inte produktkod eller hitta på produktens schema/version. En konkret realisering ska beskriva en komplett spelbar situation: händelsekedja, aktörer, hinder, konkret rollpersonval och följd ska stå i just den realiseringstexten. Den får inte bara vara en abstrakt signal eller extra bakgrund.

### 4. Granska varje realisering isolerat

För varje PH och varje realisering, kontrollera var och en av PH:ns invarianta fakta. Kontrollera sedan att texten själv ger tillräckligt innehåll för samtliga fält den påstås binda. Om en nyckelhändelse bara finns i gammal statisk text är realiseringen ofullständig. Om en bunden person, plats eller handling inte följer av realiseringen ska bindningen tas bort eller innehållet skrivas.

Kontrollera även att varje självständig grenfunktion som identifierats i PH-inventeringen har en egen PH och ett eget isolerat omvalstest. En PH som absorberar andra oberoende funktioner ska delas upp innan celler byggs.

Gör slutligen en textlig kontroll av varje variant. En mekaniskt räknad variant räknas inte som fullständig om dess egen text saknar val eller följd. Redovisa antal skrivna, antal fullständiga och antal godkända separat; om något PH har färre än två fullständiga varianter är utkastet uttryckligen ofärdigt.

Räkna inte en variant som komplett om dess scener/actions payloads fortfarande innehåller generiska platshållare, saknar konkreta fältvärden eller bara hänvisar tillbaka till variantens prosa. En `fullständig_kandidat` kräver självständig fulltext, konkret scenpayload, konkret action payload eller ett motiverat `behövs_ej`, samt spårbara invariantkällor. Saknas något, markera den ofullständig oavsett vad en automatisk räknare säger.

Kontrollera också att varje detalj i källspann som en PH ersätter antingen (a) finns i varje variant som invariant, (b) har en uttryckligen motiverad status som inte längre gäller i den nya realiseringen eller (c) ligger kvar i ett separat, namngivet fält som inte duplicerar den valda texten. Jämför ersättningsspann rad för rad mot varianterna; en PH-checklista som utelämnar en källmening är inte tillräcklig.

Gör samma täckningskontroll för källtext som inte ersätts: den ska finnas kvar i ett konkret kandidatfält eller anges som medvetet borttagen med skäl. `Utelämnade funktioner behöver egna PH` räknas som blockerande ofullständighet, inte som en accepterad öppen fråga.

### 5. Bygg kompatibilitetsceller

Beskriv fullständiga valvektorer med gemensamma PH-val och grenens PH-val. Pröva om alla val kan samexistera utan att ändra grenorsak, etablerade invarianta fakta eller varandra i smyg. Markera oprövade celler som oprövade och blockera dem från generatorgodkännande. Två varianter per PH bevisar inte att deras kombinationer fungerar.

### 6. Prova variation och statisk ersättning

Beskriv ett reproducerbart test per PH som håller seed, orsak, rike och övriga PH-val låsta och byter endast vald realisering. Jämför de faktiska renderade fälten. Testet ska kontrollera att:

- varje variant ersätter den utsedda statiska passagen;
- ingen gammal PH-bärande mening eller delpassage står kvar oförändrad som dubblerad ingress;
- skillnaden påverkar handling, aktörer, hinder, val eller följder;
- invarianta fakta finns kvar exakt en gång eller på en uttryckligen angiven annan plats;
- låsta val förblir identiska.

För A-ingressen ska testet fånga just felet där en varianttext syns men hela eller delar av den gamla statiska A-ingressen fortfarande står kvar. Ange fixture, varje gammal PH-bärande mening/delpassage som ska bort eller flyttas till uttryckligt invariantfält, fält, förväntat borttagen text och assertionsvillkor. Testet måste granska renderad text, inte bara källobjekt eller förekomst av en ny fras.

### 7. Spelbarhet

Varje scen ska ange en omedelbar situation, minst ett konkret val, framgång, bakslag, följd, tidspress om den stöds och reservväg. Markera obesvarade systemfrågor i stället för att hitta på regler som nödvändig kanon. Granska scenlänkar och att slutscener faktiskt är markerade.

## Output och sanningskrav

Skriv ett självständigt YAML-arbetsutkast. Redovisa antal PH och realiseringar, varför PH är självständiga, konkreta payloads och exakta statiska ersättningsmål, underkända eller ofullständiga kopplingar, kompatibilitetsstatus och öppna frågor. Hävda inte att produktintegration, rendering, sparning, omval eller test har utförts om det inte faktiskt har gjorts. Hävda inte att en cell är godkänd utan att redovisa det konkreta provet och resultatet.

Slutför hela YAML-arbetsutkastet i samma leverans. Håll källtexten kompakt genom de fyra blocken ovan; använd resten av utrymmet till fullständiga realiseringar och bindningar. Om något ändå inte hinns med ska filen uttryckligen vara ofullständig och inte presenteras som acceptabel.

Skilj statusarna åt: `innehållsgranskning` kan bli `godkänd_kandidat` när källtäcket, invariantskontrollen, realiseringarna, payloads och A-ingressens testbeskrivning klarar denna prompt. `kompatibilitet`, `renderat regressionstest`, `spara/ladda` och `generatorgodkännande` ska stå `ej_provade` tills produkten faktiskt har byggts och provats. Dessa okända produktprov gör inte i sig kandidattexten ofärdig, men får aldrig kallas godkända.
