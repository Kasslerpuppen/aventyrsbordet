// Multiformat source: Färder och upptäckter pools and presentation templates.
export const journeyColors = [
      { id: "lure", color: "blue", label: "Lockelse och mål" },
      { id: "route", color: "red", label: "Väg och villkor" },
      { id: "discovery", color: "green", label: "Upptäckt och beslut" }
    ];

export const journeyOptions = {
      lure: [
        { title: "Klockan bortom dimgränsen", place: "en kust som saknas på alla sjökort", sign: "Varje gryning hörs en klocka från havets tomma rand. När dimman lättar syns en trappa av svart sten, men bara i några ögonblick.", goal: "finna vem som ringer och vad trappan leder till innan dimman sluter sig för vintern", question: "Är det den försvunna hamnen ni söker, eller rösten som tycks känna era namn?" },
        { title: "Stjärnfröet i norr", place: "fjällpasset där inga kompassnålar står stilla", sign: "En stjärna har fallit bakom de yttersta bergen. På nätterna lyser dess spår genom snön och visar en väg som inte fanns dagen före.", goal: "nå nedslagsplatsen före vårfloden och ta reda på varför nattens stjärnor börjar slockna", question: "Följer ni ljuset upp i bergen eller vänder ni om för att varna byarna nedanför?" },
        { title: "Den gröna ön som vandrar", place: "de yttersta öarna i Stormbältet", sign: "Fiskare berättar om en skogsklädd ö som flyttar sig mellan horisonterna. Trädens kronor bär frukt mitt i vintern, och fåglarna som återvänder därifrån talar med mänskliga röster.", goal: "hitta ön medan den ännu syns och upptäcka vad som får den att vandra", question: "Följer ni öns spår eller de försvunna sjöfarare som senast såg den?" },
        { title: "Vägen ritad i aska", place: "de gamla askfälten bortom rikets sista vägmärke", sign: "Efter ett askregn ligger en väg ritad över den svarta marken. Den pekar mot en plats som kartograferna strök ur krönikorna efter den stora tystnaden.", goal: "följa vägen innan nästa vind suddar ut den och finna varför platsen gömdes", question: "Vad är viktigast att föra hem: platsens namn, dess invånare eller sanningen om varför den försvann?" },
        { title: "Sången under glaciären", place: "isen där tre bergskedjor möts", sign: "En sång hörs genom glaciären när solen står som lägst. Isen har spruckit i cirklar runt en mörk öppning och varje vers får sprickorna att växa.", goal: "finna sångens källa innan glaciären brister och släpper ut det som rör sig därunder", question: "Följer ni melodin djupare eller söker ni först ta reda på vem som försöker hålla den tillbaka?" }
      ],
      route: [
        { title: "Över den sovande ryggen", path: "en bergsrygg som bara kan korsas när den ligger stilla", condition: "Stenarna rör sig under fötterna och varje lägereld får en annan väg att öppna sig längre fram.", price: "Om ni går vilse kan ni komma ut på andra sidan utan samma sällskap som gick in.", choice: "Ni kan hålla er till den markerade leden, följa de färska fotspåren eller låta en lokal vägvisare välja när ni måste lämna stigen." },
        { title: "Genom vattenlandet", path: "ett sjunket slättland som blottas två gånger per månad", condition: "Tidvattnet lämnar städer och skogstoppar ovan ytan, men kanalerna flyttar sig mellan varje ebb.", price: "Dröjer ni för länge försvinner den torra vägen och de som väntar på er på andra sidan blir utan hjälp.", choice: "Ni kan färdas lätt och snabbt, föra med er människor som inte kan lämnas kvar eller söka en högre väg genom de översvämmade tornen." },
        { title: "Under den röda kronan", path: "en skog där varje stig följer en annan årstid", condition: "Bladen skiftar från vårgrönt till höstguld kring er, och välbekanta röster hörs från platser där ingen står.", price: "Den som svarar på en röst kan få en genväg, men skogen behåller minnet av svaret.", choice: "Ni kan hålla ihop och gå långsamt, låta en av er tala med skogen eller följa de ljus som rör sig mellan träden." },
        { title: "Förbi väktarnas gräns", path: "en gammal gräns som saknas på nya kartor", condition: "Väktarna kräver att varje resenär lämnar något som visar vad de tänker göra bortom gränsen.", price: "Utan deras tillstånd kan ni fortsätta, men ingen av väktarnas leder kommer längre att stå öppna för er.", choice: "Ni kan förhandla om ett gemensamt löfte, visa vad ni redan funnit eller ta en obevakad stig som väktarna vägrar beskriva." },
        { title: "Över den vindlösa vidden", path: "ett slättland där vindarna stannar vid horisonten", condition: "Ert följe kan färdas fort, men utan vind går röken inte att skingra och inga rop bär längre än mellan tältplatserna.", price: "Om ni tappar varandra kan ni nå målet utan dem som vet hur ni ska finna hem.", choice: "Ni kan bygga signaleldar, hålla samman genom att färdas långsamt eller skicka en mindre grupp före resten." }
      ],
      discovery: [
        { title: "Målet väntar på en annan återkomst", sign: "Vid målet finns spår av någon som kommit fram före er och lämnat en noggrant uppställd välkomstgåva. Den är daterad med ett årtal som ännu inte inträffat.", reveal: "Spåren antyder att platsen väntar på en framtida färd och att era val längs vägen redan ingår i dess historia.", decision: "Ni kan följa anvisningen som lämnats, ändra det första ledet eller försöka ta er därifrån utan att röra något.", cost: "Varje väg påverkar vilken berättelse som återvänder med er." },
        { title: "Den okända platsen är inte tom", sign: "En rökstrimma stiger från den plats ni sökt. Där finns människor som känner igen era sigill, men deras krönikor beskriver ert hem som en plats ingen längre kan nå.", reveal: "De ber er inte om räddning. De vill veta om ni kommit för att öppna vägen, stänga den eller ta med någon därifrån.", decision: "Ni kan berätta vad ni vet, dölja varför ni kom eller fråga vad som hänt med den väg de en gång kände.", cost: "Vad ni än avslöjar blir det första som når hem när vägen öppnas igen." },
        { title: "Fyndet bär ett pris", sign: "Det ni sökt finns där, men sitter sammanvuxet med platsens liv: en källa, en växt, en väktare eller en hel bosättning.", reveal: "Att ta fyndet med er förändrar platsen. Att lämna det kvar betyder att gå hem utan det svar eller den resurs som drog er hit.", decision: "Ni kan leta efter ett sätt att skilja fyndet från platsen, byta något av motsvarande värde eller avstå från målet.", cost: "Beslutet avgör vem som får bära följderna av upptäckten." },
        { title: "Vägen är själva upptäckten", sign: "När ni når fram försvinner den tydliga plats ni följt. I dess ställe ligger tecken från era egna vägval: märken där ni vände, stannade eller tog en genväg.", reveal: "Det verkar som om målet inte är en plats utan ett sätt att färdas, och att någon i ert följe redan vet hur det ska användas.", decision: "Ni kan undersöka vem eller vad som lämnat tecknen, använda vägen en gång till eller förstöra märkena innan fler hittar dem.", cost: "En väg som kan öppnas igen kan också följas av andra." },
        { title: "Någon annan har rätt att välja", sign: "Vid målet möter ni en person som känner till er färd. De har inte stoppat er; de har väntat för att be er ta med ett budskap hem.", reveal: "Budskapet kräver ett beslut från dem som bor bortom den kända världen också. De tänker inte låta er tala för dem utan att först få veta vad ni tänker göra.", decision: "Ni kan ta budskapet ordagrant, förhandla om vad ni lovar eller återvända utan att föra det vidare.", cost: "Ert val kan skapa en förbindelse, men det kan också göra er till osäkra vittnen." }
      ]
    };

export const lureDetails = [
      {
        background: "Varje morgon saknas ännu en stjärna på den norra himlen. För tre nätter sedan föll ett ljus bakom de yttersta bergen, och dess spår ligger kvar som en stig i snön.",
        custom: "Fjällfolket tänder lyktor i sina högsta fönster, men ljusen där uppe svarar inte längre.",
        echo: "Vid rikets sista rastgård ligger en karta uppslagen på bordet, med en väg inritad där ingen väg fanns i går.",
        horizon: "När vårfloden bryter upp isen kan spåret försvinna, och ännu fler stjärnor kan slockna.",
        openingReadAloud: "Snön lyser blå i mörkret. Ovanför fjällpasset saknas ett stjärnkluster, och bakom kammen stiger en tunn strimma av ljus. En kvinna med en sprucken kikare håller fram en karta vars bläck fortfarande rör sig. ‘Den leder till nedslagsplatsen’, säger hon. ‘Men vi måste gå nu.’",
        openingSituation: "Kartografen har följt stjärnornas försvinnande i flera månader. Hon kan visa den första delen av leden, men byarna nedanför har ännu inte varnats för vårfloden.",
        openingAction: "följa ljusspåret, fråga ut kartografen eller vända om för att varna byarna",
        openingSuccess: "Kartografen lämnar över sin karta och visar var den okända leden börjar.",
        openingFailure: "Spåret döljs av snöfall. Kartografen kan ändå leda er till den sista rastgården, men byarna får ingen varning innan gryningen."
      },
      {
        background: "I tre år har sjöfarare talat om en grön ö som dyker upp långt bortom de sista fyrarna. I natt kom en båt hem utan besättning, full av färsk frukt och saltvatten som rinner uppför skrovet.",
        custom: "Fiskarna känner igen ön på fåglarna som kommer tillbaka därifrån, fast deras vingar bär frön från träd ingen i riket har sett.",
        echo: "Den övergivna båten har lagt sig mot bryggan med fören vänd ut mot havet, som om strömmen pekar vidare.",
        horizon: "Om vinden vänder före nästa nymåne försvinner den enda färdväg som återstår.",
        openingReadAloud: "Vattnet i brunnen smakar plötsligt salt. På ytan flyter en grön frukt med färska frön i skalet; en äldre lots känner igen dem från en ö som bara syns mellan två horisonter. ‘Den är tillbaka’, säger hon. ‘Vi måste finna vägen innan den flyttar sig igen.’",
        openingSituation: "Lotsen kan föra er till platsen där ön senast syntes. Samtidigt söker familjer efter de sjöfarare vars båt kommit hem utan dem.",
        openingAction: "be lotsen sätta segel, undersöka den tomma båten eller hjälpa familjerna att följa de första spåren",
        openingSuccess: "Ni får en kurs mot ön och en lista över de personer som senast seglade ut.",
        openingFailure: "Lotsen vägrar lämna hamnen utan ett löfte om att ni söker efter de saknade. Tidvattnet hinner vända medan ni förhandlar."
      },
      {
        background: "Ett askregn har blottat en väg över mark som varit svart och tom sedan den stora tystnaden. Den leder till en stad som ströks ur alla kartor, och dess klockor ringer nu under askan.",
        custom: "Den som minns stadens namn får det inte längre att fastna i skrift; bläcket bleknar innan pennan lämnar pergamentet.",
        echo: "En kringvandrande skrivare bär med sig ett enda ark där vägen ännu syns, men varje vindpust suddar ut en bit av den.",
        horizon: "Nästa askvind kan sudda ut leden och göra staden omöjlig att finna igen.",
        openingReadAloud: "En skrivare lägger ett askgrått ark på bordet. En väg syns där ingen fanns förut, men linjen bleknar medan ni ser på. ‘Den leder till en stad som ströks ur alla kartor’, säger hon. ‘Nästa vind kan sudda ut den helt.’",
        openingSituation: "Skrivaren har hittat vägen men kan inte själv följa den. Hon vill föra hem ett namn som bevis för att staden finns.",
        openingAction: "skydda kartan, hjälpa skrivaren att minnas det bortglömda namnet eller ge er av innan askan täcker leden",
        openingSuccess: "Ni bevarar en läsbar del av kartan och får ett namn att söka efter i staden.",
        openingFailure: "Vinden suddar ut den första vägsträckan. Skrivaren minns ändå riktningen, men inte längre vem som först gav henne kartan."
      },
      {
        background: "En sång har hörts genom den norra glaciären varje gång solen står som lägst. Sedan sången började har sprickorna vuxit, och byarna nedanför har flyttat sina hus bort från isälven.",
        custom: "De äldsta i dalen säger att melodin sjöngs för att hålla något kvar under isen, inte för att kalla det upp.",
        echo: "Vid dalens sista bro sitter en tom släde fastfrusen med ett notblad på sätet; de sista tonerna är skrivna med en hand som skakar.",
        horizon: "När glaciären brister kan isälven nå byarna innan någon hinner föra bort boskapen.",
        openingReadAloud: "En ton går genom marken under era fötter. Från glaciären faller snö i långa sjok och den frusna älven darrar i sin fåra. En herde håller fram ett notblad som hittats på en övergiven släde. ‘Sången har ändrat vers’, säger hon. ‘I natt svarade någon där nere.’",
        openingSituation: "Herden känner igen den gamla melodin och kan visa en trygg väg till isens kant. Hon vill först veta om ni tänker tysta sången eller ta reda på vem som sjunger.",
        openingAction: "följa herden till glaciären, undersöka notbladet eller hjälpa byarna att flytta boskapen",
        openingSuccess: "Herden visar er var sprickorna började och var sången hörs starkast.",
        openingFailure: "Ett nytt ras stänger den vanliga leden. Herden känner en farligare väg genom isrännan, men byborna förlorar tid att flytta sina djur."
      },
      {
        background: "På en kust som saknas på sjökorten hörs en klocka varje gryning. Skepp som följer ljudet kommer tillbaka med tomma hytter och våta fotspår som fortsätter från däck ut över havet.",
        custom: "Klockans slag blir tydligare när dimman sluter sig kring fyrarna, och varje gång den ringer saknas ett nytt namn i hamnens liggare.",
        echo: "En fyrvaktare har ritat en trappa av svart sten på sin dörr; hon såg den resa sig ur havet för ett ögonblick innan dimman tog den.",
        horizon: "När vinterdimman stänger kusten kommer inga skepp längre att kunna följa klockan tillbaka.",
        openingReadAloud: "Ett klockslag hörs genom vattnet, fast ingen klocka finns i närheten. En fyrvaktare lägger fram vittnesmål från skepp som kommit tillbaka utan besättning. ‘Varje gång det ringer saknas ett namn’, säger hon. ‘Någon måste följa ljudet till dess källa.’",
        openingSituation: "Fyrvaktaren har samlat vittnesmål från de skepp som återvänt. Hon tror att klockan är en varning, men en försvunnen hamnkapten kan fortfarande vara vid liv.",
        openingAction: "följa klockans riktning, jämföra vittnesmålen eller söka efter hamnkaptenens sista skepp",
        openingSuccess: "Vittnesmålen visar var dimman först öppnar sig och vilken väg det försvunna skeppet tog.",
        openingFailure: "Klockan tystnar innan ni hinner jämföra berättelserna. Fyrvaktaren ger er sin enda riktning, men kan inte lova att den leder tillbaka."
      }
    ];

export const lureSignals = [
      "Vargarna har börjat söka sig mot ljusspåret och vägrar gå in i byarna efter mörkrets inbrott.",
      "En snäcka på bryggan bär färsk svart sand från en strand som inte finns på den här kusten.",
      "Ett barn skrev stadens namn i askan; bokstäverna bleknade innan någon hann läsa dem högt.",
      "En herde fann gyllene fjädrar långt nedanför glaciären, där inga fåglar övervintrar.",
      "Vid varje klockslag blir ännu ett hus tomt, men inga dörrar har öppnats från insidan."
    ];

export const routeDetails = [
      { background: "Vägens stenryggar flyttar sig när någon i följet tappar modet.", echo: "Längs vägen väntar ett gammalt vägmärke som visar en annan riktning för varje resenär.", sceneReadAloud: "Framför er lutar bergsryggen, fast vinden står stilla. Stenarna skrapar mot varandra under snön, och den markerade leden delar sig vid ett vägmärke utan inskrift.", situation: "Bergsryggen rör sig i korta skov. Varje lägereld får en ny sidoväg att öppna sig, men en del av lederna slutar vid branta stup.", action: "säkra ett rep över kammen, följa fotspåren eller låta vägvisaren välja den första av de rörliga lederna", success: "Följet passerar kammen tillsammans och får syn på nästa fasta landmärke.", failure: "Ett ras delar gruppen på var sin sida av kammen. Alla kan fortsätta, men ingen vet längre om de följer samma led." },
      { background: "Tidvattnet visar vägar över slätten men lämnar de lägsta tornen åt strömmen.", echo: "På en tornvägg syns en ristad höjdmarkering som inte finns på någon karta.", sceneReadAloud: "Vattnet drar sig undan och blottar takåsar, stentrappor och en smal gata. Längre ut slår vågorna mot de översta tornen. En klocka klämtar under ytan när ebbens sista minut närmar sig.", situation: "Den torra vägen flyttar sig med tidvattnet. Följet måste avgöra om det ska hinna över nu eller vänta på nästa ebb.", action: "gå över innan vattnet vänder, söka en högre väg genom tornen eller hjälpa dem som fastnat på hustaken", success: "Ni når den andra stranden med en säker markering av var nästa ebbväg öppnas.", failure: "Vattnet skiljer följet åt och en del av packningen förs bort. De kan ändå ta sig upp på tornen och fortsätta när strömmen vänder." },
      { background: "Skogens årstider skiftar mellan stigarna, och rösterna där inne känner igen resenärer som aldrig varit där.", echo: "En rad röda löv ligger på marken trots att träden ovanför bär vårblommor.", sceneReadAloud: "En smal stig går genom träd med både knoppar och vissnade löv. På andra sidan gläntan hörs någon ropa ett av era namn, fast ingen i följet känner igen rösten.", situation: "Skogen leder varje resenär mot en stig som passar en annan årstid. Den som svarar på en främmande röst får en genväg men lämnar skogen ett minne.", action: "gå ihop utan att svara, följa rösten eller låta en person gå först och märka ut vägen tillbaka", success: "Ni hittar varandra på andra sidan gläntan och lär er vilket tecken som visar den riktiga stigen.", failure: "En person i följet kommer ut före de andra och minns inte längre vem som gav dem färdrådet." },
      { background: "Väktarna släpper bara igenom följen som berättar vad de tänker göra bortom gränsen.", echo: "På gränsstenen finns ett nytt namn ristat under alla gamla eder.", sceneReadAloud: "Två väktare står vid gränsstenen med händerna tomma. Den ena vänder på en blank bok; den andra pekar på ett nytt namn som huggits under de gamla ederna.", situation: "Väktarna vill veta vilket ansvar följet tar för vad det hittar. De kan inte tvinga er att stanna, men deras leder är de enda som finns på era kartor.", action: "avge ett gemensamt löfte, fråga vem som ristat det nya namnet eller ta den obevakade stigen", success: "Väktarna visar den säkra leden och berättar vem som passerade före er.", failure: "Ni får fortsätta utan deras hjälp, men de stänger porten bakom er och lämnar ingen väg tillbaka på kartan." },
      { background: "På den vindlösa vidden bär ingen röst längre än mellan två lägerplatser.", echo: "Runt en slocknad signaleld står fotspår vända inåt, som om följet väntade på någon som aldrig kom.", sceneReadAloud: "Ert tyg hänger slappt och röken från lägerelden stiger rakt upp. Långt framför er står en ensam vagn med hjulen vända åt varsitt håll; någon har lämnat en lykta brinnande på marken.", situation: "Följet kan gå fort över den öppna vidden, men signaler når inte långt. En ensam grupp kan hinna först och ändå sakna vägen hem.", action: "bygga signaleldar, hålla samman i långsammare takt eller skicka en liten grupp till vagnen", success: "Ni finner en vägvisare som känner igen er riktning och kan leda följet vidare.", failure: "Elden slocknar innan alla samlats. En del av följet når vagnen först och måste vänta utan att veta om de andra är nära." }
    ];

export const discoveryDetails = [
      { background: "Välkomstgåvan är uppställd åt ett följe som ännu inte kommit fram.", echo: "En av gåvans inskrifter bär samma märke som er karta.", place: "vid den öppna salen bortom leden", readAloud: "En lampa brinner i ett rum utan tak. På bordet står en välkomstgåva täckt av rimfrost, och bredvid den ligger en lista med era namn, skrivna med en handstil ingen av er känner igen.", situation: "Fyndet antyder att platsen väntat på er. Någon har lämnat anvisningar för en framtida färd, men de beskriver val ni ännu inte gjort.", action: "följa anvisningen, ändra dess första led eller lämna allt orört", success: "Ni ser vilka följder de olika vägvalen kan få innan ni bestämmer er.", failure: "Ett av tecknen på listan bleknar medan ni undersöker gåvan. Ni måste besluta med en del av följderna fortfarande okända." },
      { background: "Invånarna har väntat länge på att en väg till ert hem ska öppnas.", echo: "På deras karta kallas ert rike för den plats som slutade svara.", place: "vid den avlägsna bosättningens port", readAloud: "Bakom porten står människor med lyktor och ett tomt bårtäcke mellan sig. En äldre kvinna känner igen ert riksvapen men böjer sig inte för det.", situation: "Invånarna vill veta om ni kommit för att öppna vägen, stänga den eller hämta någon därifrån. De tänker inte låta er tala för dem utan att först få veta vad ni avser.", action: "berätta varför ni kom, dölja ert uppdrag eller fråga vad som hänt med vägen mellan världarna", success: "Invånarna berättar vad de själva riskerar och låter er föra deras svar vidare.", failure: "Porten stängs innan ni får deras fulla förtroende. Ett barn räcker er ändå en karta innan de vuxna hinner stoppa det." },
      { background: "Fyndet är sammanvuxet med platsens liv och kan inte tas med utan att något annat förändras.", echo: "Runt det ni sökt växer samma blomma som vid byarnas gamla brunnar.", place: "vid det som varit färdens mål", readAloud: "Det ni sökt ligger framför er, invävt i rötter, sten och levande ljus. När ni närmar er drar sig allt omkring det samman, som om platsen håller andan.", situation: "Att ta fyndet med er förändrar platsen. Att lämna det kvar betyder att återvända utan det svar eller den resurs som drog er hit.", action: "försöka skilja fyndet från platsen, erbjuda något av motsvarande värde eller avstå från målet", success: "Ni finner vad förändringen skulle innebära för dem som lever här innan ni väljer.", failure: "Platsen reagerar på ert ingrepp och en del av fyndet går förlorad. Frågan om vad ni gör med resten kvarstår." },
      { background: "De tecken ni följer leder inte till en plats utan till en väg som verkar minnas varje avfärd.", echo: "Det senaste märket visar ert eget vägskäl, innan ni hunnit välja det.", place: "vid stigarnas sammanflöde", readAloud: "Tre stigar möts där ingen karta visar en korsning. På den första syns era fotspår på väg in. På den andra går de tillbaka, och på den tredje bär spåren någon annans packning.", situation: "Målet verkar vara en färdväg som kan öppnas igen. Om ni använder den kan andra följa efter; om ni förstör tecknen kan ingen veta vad som fanns bortom dem.", action: "undersöka vem som lämnat de andra spåren, använda vägen en gång till eller förstöra märkena", success: "Ni kan skilja era egna spår från dem som lagts dit av någon annan.", failure: "Spåren börjar förändras medan ni följer dem. Ni hittar inte vem som kom före, men märker att någon nu följer er." },
      { background: "Budbäraren ber er föra hem ett löfte som också måste godkännas av dem ni mött här.", echo: "På budets sigill sitter ett avtryck som ännu inte finns i ert rikes arkiv.", place: "vid den väntande budbärarens härd", readAloud: "En ensam budbärare sitter bredvid en liten eld. När ni kommer närmare viker hon ihop ett brev men håller kvar sigillet i handen.", situation: "Budet gäller en förbindelse mellan två platser, men de som bor här vill inte att ni lovar något i deras namn.", action: "ta med budet ordagrant, förhandla om ett löfte ni kan stå för eller återvända utan att föra det vidare", success: "Budbäraren berättar vilka som måste rådfrågas innan någon överenskommelse gäller.", failure: "Hon låter er ta med brevet men river bort sigillet. Hemma kommer ingen att veta vem som skickat det." }
    ];

export const journeyRealms = {
      south: {
        name: "Sydrikena",
        opening: "Solskivor över helgedomens port blänker i bassängen; vattenrännan är nästan torr.",
        scenePlaces: ["verkstaden vid den målade helgedomen", "den skuggade rådsgården", "brunnen under marknadsvalven", "den gamla bevattningsrännan", "karavanserajens innergård"],
        routeEcho: "Karavanserajens vägvisare mäter färder i fyllda vattenkrus och kan kalla in en ledkännare.",
        decisionEcho: "I Sydrikena avgörs färdvägar ofta genom vem som kan dela vatten och hålla leden öppen för fler än ett följe.",
        localScene: { title: "Vatten åt den långa färden", readAloud: "På karavanserajens innergård har bärarna ställt vattenkrus i en ring. En vägvisare räknar dem två gånger och vägrar lägga till ett till. Hon säger att den som går bortom kartan måste ta vatten från någon annan som redan väntar.", situation: "Vägvisaren kan visa en färdväg, men karavanen saknar vatten för både resan bort och hemresan.", action: "förhandla om hur vattnet delas, finna en annan källa eller lova att föra med er någon som inte kan resa ensam", success: "Vägvisaren delar med sig av sin rutt och anger var en säker vattenplats finns.", failure: "Karavanen lämnar utan er. Ni kan följa efter, men måste söka vatten längs vägen." }
      },
      north: {
        name: "Nordländerna",
        opening: "Rimfrost ligger över långhusets ristade dörr; rök från härden driver lågt mellan taken.",
        scenePlaces: ["runesmedjan vid långhuset", "tinghallen kring långelden", "källan under granarna", "den gamla passporten", "vaktstugan av grova stockar"],
        routeEcho: "I Nordländerna binds färdråd i runade remmar så varje följeslagare minns samma led när spåren täcks av snö.",
        decisionEcho: "I Nordländerna väger ett färdlöfte tungt först när vittnen från både gårdarna och långhuset har hört det.",
        localScene: { title: "Vaktstugan vid de sista spåren", readAloud: "Vid vaktstugan ligger tre par skidor lutade mot väggen. Två spejare pekar åt varsitt håll; mellan dem sitter en ung vägvisare med snö i håret och en obruten runrem i handen. Ingen vill lämna stugan innan någon sagt vilken stig som ska hållas öppen.", situation: "Spejarna har sett två leder bortom de kända fjällpassen, men deras tecken motsäger varandra.", action: "jämföra spåren, låta vägvisaren läsa runremmen eller välja en led innan vädret vänder", success: "Vägvisaren visar ett märke som båda spejarna känner igen och gruppen får en gemensam kurs.", failure: "Snöfallet täcker ett av spåren. Spejarna skiljs åt och gruppen måste välja utan att veta vem som hittat rätt." }
      },
      heartlands: {
        name: "Hjärtlanden",
        opening: "Milstolpen vid väghelgedomen är mörk av regn, och små stenar ligger i en ring kring dess fot.",
        scenePlaces: ["hantverksgården vid marknaden", "rådssalen vid brofästet", "brunnen vid vägkorset", "den gamla landsvägens brofäste", "härbärget där resande lämnar vägnyheter"],
        routeEcho: "Vid väghelgedomarna lägger resande små stenar för att minnas det gamla löftet till floden och vilka som hjälpte dem längs vägen.",
        decisionEcho: "I Hjärtlanden får ingen ensam vägägare tala för dem som bor längs leden; de berörda byarna måste själva svara.",
        localScene: { title: "Stenarna kring väghelgedomen", readAloud: "I härbärget har resande lagt små stenar runt en uppslagen karta. En äldre vägvisare flyttar en sten från bron till den okända delen av kartan och ber er säga vem ni tänker hjälpa om leden öppnas.", situation: "Vägvisaren känner till en gammal genväg, men den går över mark där flera byar har ett gemensamt löfte om fri passage.", action: "ta reda på vilka byar berörs, lova hur färden ska användas eller välja den längre landsvägen", success: "Resandena delar sina vägnyheter och visar hur ni kan färdas utan att bryta löftet.", failure: "Vägvisaren håller inne genvägen. Ni kan ändå fortsätta, men byarna får ingen varning om er passage." }
      },
      elves: {
        name: "Alvlanden",
        opening: "Silverblad rör sig utan vind över de levande husen; vid roten ligger en skål med färskt vatten.",
        scenePlaces: ["verkstaden i den levande eken", "rådsgläntan under de äldsta grenarna", "källan under silverbladen", "rotbron över den mörka sänkan", "skyddet i det ihåliga trädet"],
        routeEcho: "I Alvlanden visar levande rötter ibland en ny stig, men de drar sig undan om resenärer skadar det som ger dem fäste.",
        decisionEcho: "I Alvlanden vill de som vårdar en plats veta vad en upptäckt kommer att göra med den innan de visar vägen dit.",
        localScene: { title: "Rådsgläntans växande stig", readAloud: "I rådsgläntan har en rot vuxit över den vanliga stigen. En vårdare håller en hand mot barken och lyssnar. När hon drar tillbaka fingrarna syns ett nytt löv i hennes hand, silverblankt på ena sidan och mörkt på den andra.", situation: "Rotbron kan leda er till en stig ut ur lunden, men den öppnas bara om ni kan förklara vad ni tänker söka och föra tillbaka.", action: "berätta vad ni vet, erbjuda ett frö eller en berättelse som vägvisaren kan ta med sig, eller söka en annan stig", success: "Vårdaren visar en levande led som håller tills ni passerat.", failure: "Rötterna sluter sig kring bron. Ni får gå en längre väg och lämnar lunden utan dess vägvisare." }
      },
      orcs: {
        name: "Orcrikena",
        opening: "Vindflöjlarna har vänt sig mot marken runt den väderbitna edstenen; lägren ligger samlade intill.",
        scenePlaces: ["hantverkslägret vid klanens edsten", "rådscirkeln kring den gemensamma elden", "vattenplatsen för klanens hjordar", "höjden med de ristade vägstenarna", "det gemensamma långhuset"],
        routeEcho: "Vid edstenen pekar vindflöjlarna ut vilka läger är skyldiga färdhjälp och vilka redan har skickat sina spejare.",
        decisionEcho: "I Orcrikena måste ett färdlöfte sägas inför dem som delar leden och försvarar lägren, inte bara inför en hövding.",
        localScene: { title: "Spejarna vid den gemensamma elden", readAloud: "Runt den gemensamma elden ligger spjut och tomma vattenläglar. En spejare har lagt en ritad stig mellan dem, men två läger har satt varsin sten över samma vägskäl.", situation: "Spejarna kan leda er förbi den kända gränsen, men lägren är oense om vilka som får använda stigen och vem som bär risken.", action: "be båda lägren tala, erbjuda er att bära en del av färden eller följa den omarkerade leden", success: "Spejarna enas om en rutt och lånar er ett tecken som visar vilka läger kan hjälpa.", failure: "Ett läger tar bort sin sten och spärrar den vanliga stigen. Ni måste hitta ett annat vägskäl." }
      },
      dwarves: {
        name: "Dvärgrikena",
        opening: "Mässingsmärken längs den uthuggna gången leder fram till en port av mörk järnsten.",
        scenePlaces: ["smedjan vid klanporten", "rådssalen kring den djupa härden", "cisternen under mässingsmärkena", "bergportens gamla reglerverk", "vaktkammaren uthuggen ur berget"],
        routeEcho: "Mässingsmärken längs gångarna visar vem som passerat, men ett nytt märke räknas inte som en led förrän väktarna har prövat den.",
        decisionEcho: "I Dvärgrikena kräver en ny färdväg både en anteckning i portregistret och ett löfte om hur resenärer ska hitta hem.",
        localScene: { title: "Portregistret utan återväg", readAloud: "I vaktkammaren ligger ett öppet register bredvid tre mässingsmärken. Den äldsta väktaren väger ett märke i handen och frågar vilken av er som skriver in återvägen.", situation: "Portvakten kan öppna den gamla gången, men vill inte lämna en led om ingen ansvarar för att föra tillbaka dem som följer efter.", action: "skriva in en återväg, erbjuda en ledsagare eller söka en gång som inte finns i registret", success: "Väktaren stämplar ett nytt märke och visar var den okända gången börjar.", failure: "Portvakten vägrar öppna den gamla gången. Ni kan ändå hitta en spricka i berget, men den går bara att passera åt ett håll." }
      }
    };

export const journeyNpcs = [
      { name: "Tiril Vargstig", role: "kartläsare från ett tidigare följe", place: "vid ett vägmärke", readAloud: "En kvinna sitter på huk vid vägmärket och skrapar bort gammalt bläck. Hon reser sig när hon hör er och håller fram en bit av en karta.", situation: "Tiril lämnade sitt följe när de valde olika vägar. Hon kan visa en led framåt, men vill veta om ni tänker återvända samma väg.", action: "jämföra kartfragmenten, erbjuda henne plats i följet eller hjälpa henne leta efter de andra", success: "Tiril visar var vägen delar sig och vilken led som fortfarande går att följa tillbaka.", failure: "Tiril följer med utan att lämna ifrån sig kartan; hon tänker själv avgöra när hon kan lita på er." },
      { name: "Broder Oren", role: "väktare av ett övergivet härbärge", place: "i ett vägkapell", readAloud: "En man i en sliten mantel sopar snö från kapellets tröskel. Inne brinner en enda lykta, fast den har ingen veke.", situation: "Oren vaktar ett gammalt löfte om att ge skydd åt alla som färdas förbi. Någon har nyligen brutit sig in och tagit en sida ur härbärgets gästbok.", action: "hjälpa honom hitta den saknade sidan, fråga vilka som sökte skydd senast eller be om nattkvarter", success: "Oren delar med sig av vad han vet om de resenärer som gått före.", failure: "Han ger er skydd men behåller sin kunskap tills den saknade sidan återlämnas." },
      { name: "Mara Kisel", role: "stenristare", place: "vid en gammal gränssten", readAloud: "En äldre kvinna knackar tre gånger på en sten. Svaret kommer inifrån berget, och hon ser på er som om hon väntat på just den tonen.", situation: "Mara kan läsa äldre vägmärken men vägrar tyda dem åt någon som redan bestämt vart färden ska leda.", action: "visa henne kartan, be henne pröva er riktning eller låta henne välja vilket märke ni undersöker", success: "Mara tyder ett märke som visar vad vägen kräver av dem som passerar.", failure: "Mara går därifrån. Ni kan fortsätta själva, men ett av de ristade tecknen förblir obegripligt." },
      { name: "Eder Långarm", role: "vagnsbyggare på väg hem", place: "vid en vält kärra", readAloud: "En man håller upp en trasig hjulring mot en vagn som ligger på sidan. En låda har spruckit och små klockor rullar ut i snön.", situation: "Eder vill få sin last över nästa gräns innan den som äger klockorna hinner ikapp. Han känner leden, men berättar inte varför han rest ensam.", action: "hjälpa honom laga vagnen, fråga om klockorna eller erbjuda sig att följa lasten till nästa läger", success: "Eder visar er en väg som håller för vagnar och berättar vem som väntar vid nästa läger.", failure: "Vagnen blir kvar. Eder går vidare till fots och tar med sig den enda karta han har." },
      { name: "Seli med kopparmasken", role: "sändebud från en plats bortom kartan", place: "vid lägerelden", readAloud: "En främling sitter vid en slocknad eld med en kopparmask i knät. Masken är varm trots frosten. När hon talar använder hon ett ortsnamn ni inte hört sedan barndomen.", situation: "Seli söker inte hjälp med färden; hon vill veta vad ni tänker göra när ni når målet och vem där hemma får veta om det.", action: "svara öppet, be henne berätta hur hon känner ert hem eller avstå från att svara", success: "Seli berättar vad hennes folk fruktar ska följa efter er tillbaka.", failure: "Seli lämnar lägret innan ni får ett svar. På marken ligger en kopparbricka med ert riksvapen." }
    ];

export const journeySideScenes = [
      { title: "Härbärget med två dörrar", place: "ett vägskjul av grå sten", readAloud: "Ett litet härbärge står ensamt vid leden. Dörren på framsidan är täckt av snö; från dörren på baksidan kommer ljus och ljudet av någon som dukar för fler än er.", situation: "Härbärget tycks ha två insidor, och den som går in genom den ena dörren kommer ut på en annan plats.", action: "välja en dörr, ropa in i byggnaden eller gå runt och undersöka fotspåren", success: "Ni hittar ett tecken som visar var de tidigare gästerna fortsatte.", failure: "En av era ägodelar blir kvar på andra sidan dörren, men gruppen kommer ut tillsammans." },
      { title: "Följet som väntar på fel väg", place: "en vindskyddad klippskreva", readAloud: "Ett följe har gjort läger i en klippskreva. Deras ledare håller vakt med ett draget svärd, men de andra packar redan ihop när de ser er.", situation: "De söker samma mål men har fått olika vägbeskrivningar. Deras karta visar en led som inte finns på er.", action: "jämföra kartorna, slå följe eller hjälpa dem hitta sin saknade vägvisare", success: "Ni hittar ett gemensamt riktmärke som kan hjälpa båda följen vidare.", failure: "Det andra följet bryter upp åt ett annat håll och lämnar efter sig en varning utan avsändare." },
      { title: "Bron som saknar andra stranden", place: "en bro över en djup dal", readAloud: "Bron sträcker sig från klippan men slutar i dimma. En lykta syns på andra sidan, där ingen strand borde ligga.", situation: "Bron svarar på röster och tar bara emot dem som säger vart de tänker gå härnäst.", action: "ropa till lyktan, pröva bron med ett rep eller berätta vart ni tänker färdas", success: "En stenstig framträder på andra sidan dimman.", failure: "Bron drar sig undan och lämnar er kvar på samma sida, men lyktan svarar med ett nytt tecken." },
      { title: "Den omvända marknaden", place: "en tom marknadsplats vid leden", readAloud: "Stånden är tomma, men varorna ligger kvar på borden. En handelsman packar ned era egna saker och säger att ni redan har betalat.", situation: "Marknaden byter bara till sig sådant som ännu inte hänt. Handelsmannen vet vilket vägval ni kommer att ångra, men priset är att lova honom en framtida tjänst.", action: "förhandla om tjänsten, ta reda på vad han vet eller lämna marknaden utan att köpa något", success: "Ni får veta vad som väntar efter nästa vägskäl utan att binda er till handelsmannen.", failure: "Ni lämnar ett löfte efter er, även om ingen minns att ni gav det." },
      { title: "Vädret som följer med", place: "en rygg av svart jord", readAloud: "Regnet faller bara över ert följe. På marken runt omkring är dammet torrt; över er slår åskan mot moln som rör sig i samma takt som ni.", situation: "Stormen växer när gruppen går åt olika håll och drar ihop sig när alla samlas. Den kan vara ett varsel eller en vakt.", action: "hålla ihop, dela upp er för att testa stormens gräns eller söka skydd under en ensam stenbåge", success: "Ni lär er hur stormen följer gruppen och kan avgöra när det är säkert att fortsätta.", failure: "Stormen slår sönder en del av utrustningen och lämnar ett märke som syns långt bortifrån." }
    ];

export const journeyTemplates = {
      lure: {
        short: ["{realmOpening} {lureBackground} {lureSign} {routeEcho}", "{routeEcho} {realmOpening} {lureBackground} {discoveryEcho}", "{realmOpening} {lureBackground} {lureCustom} {discoveryEcho}"],
        long: ["{realmOpening} {lureBackground} {lureCustom} {lureSign} {routeEcho} {lureHorizon}", "{routeEcho} {realmOpening} {lureBackground} {discoveryEcho} {lureCustom} {lureHorizon}", "{discoveryEcho} {lureSign} {realmOpening} {lureBackground} {lureHorizon}"]
      },
      route: {
        short: ["{routeBackground} {routeCondition} {realmRouteEcho} {lureEcho}", "{routeCondition} {routeBackground} {discoveryEcho} {realmRouteEcho}", "{lureEcho} {routeBackground} {routePrice} {realmRouteEcho}"],
        long: ["{routeBackground} {routeCondition} {routePrice} {realmRouteEcho} {routeChoice} {discoveryEcho}", "{lureEcho} {routeCondition} {routeBackground} {routePrice} {routeChoice} {realmRouteEcho}", "{routePrice} {routeBackground} {discoveryEcho} {routeCondition} {realmRouteEcho} {routeChoice}"]
      },
      discovery: {
        short: ["{discoveryBackground} {discoveryReveal} {realmDecisionEcho} {lureEcho}", "Ni ger er av för att {lureGoal}. {discoveryBackground} {routeEcho}", "{discoveryEcho} {discoveryReveal} {discoveryCost} {realmDecisionEcho}"],
        long: ["{discoveryBackground} {discoverySign} {discoveryReveal} {realmDecisionEcho} {discoveryDecision} {discoveryCost}", "Ni ger er av för att {lureGoal}. {routeEcho} {discoverySign} {discoveryReveal} {discoveryDecision} {realmDecisionEcho}", "{discoveryEcho} {discoveryBackground} {discoveryReveal} {lureEcho} {discoveryCost} {realmDecisionEcho}"]
      }
    };

export const journeyParts = ["lure", "route", "discovery"];

export const journeyMotifColors = { lureEcho: "blue", routeEcho: "red", discoveryEcho: "green" };

export const journeyAdventureParts = ["opening", "npc", "extra", "route", "realm", "discovery"];

export const journeySceneTemplates = {
      opening: [
        { readAloud: "{readAloud} {lureSign} {routeEcho}", scene: "{situation} Rollpersonerna kan {action}. Om de lyckas: {success} Om de misslyckas: {failure}" },
        { readAloud: "{routeEcho} {readAloud} {lureCustom}", scene: "Vid {place} möter rollpersonerna följande: {situation} De kan {action}. Framgång: {success} Misslyckande: {failure}" },
        { readAloud: "{readAloud} {lureBackground} {discoveryEcho}", scene: "Situationen kräver ett val: {situation} Rollpersonerna kan {action}. Då händer detta: {success} Om de misslyckas: {failure}" }
      ],
      npc: [
        { readAloud: "{readAloud} Det är {name}, {role}. {routeEcho} {discoveryEcho}", scene: "{situation} Rollpersonerna kan {action}. Om de lyckas: {success} Om de misslyckas: {failure}" },
        { readAloud: "{routeEcho} {readAloud} Det är {name}, {role}. {discoveryEcho}", scene: "Vid {place} möter rollpersonerna följande: {situation} De kan {action}. Framgång: {success} Misslyckande: {failure}" },
        { readAloud: "{readAloud} Det är {name}, {role}. {lureEcho} {routeEcho}", scene: "Situationen kräver ett val: {situation} Rollpersonerna kan {action}. Då händer detta: {success} Om de misslyckas: {failure}" }
      ],
      extra: [
        { readAloud: "{readAloud} {discoveryEcho} {lureEcho}", scene: "{situation} Rollpersonerna kan {action}. Om de lyckas: {success} Om de misslyckas: {failure}" },
        { readAloud: "{lureEcho} {readAloud} {routeEcho}", scene: "Vid {place} möter rollpersonerna följande: {situation} De kan {action}. Framgång: {success} Misslyckande: {failure}" },
        { readAloud: "{readAloud} {routeEcho} {discoveryEcho}", scene: "Situationen kräver ett val: {situation} Rollpersonerna kan {action}. Då händer detta: {success} Om de misslyckas: {failure}" }
      ],
      route: [
        { readAloud: "{readAloud} {condition} {discoveryEcho}", scene: "{situation} Rollpersonerna kan {action}. Om de lyckas: {success} Om de misslyckas: {failure}" },
        { readAloud: "{routeEcho} {readAloud} {price}", scene: "Vid {place} möter rollpersonerna följande: {situation} De kan {action}. Framgång: {success} Misslyckande: {failure}" },
        { readAloud: "{condition} {readAloud} {lureEcho}", scene: "Situationen kräver ett val: {situation} Rollpersonerna kan {action}. Då händer detta: {success} Om de misslyckas: {failure}" }
      ],
      realm: [
        { readAloud: "{readAloud} {realmRouteEcho} {routeEcho}", scene: "{situation} Rollpersonerna kan {action}. Om de lyckas: {success} Om de misslyckas: {failure}" },
        { readAloud: "{realmOpening} {readAloud} {discoveryEcho}", scene: "Vid {place} möter rollpersonerna följande: {situation} De kan {action}. Framgång: {success} Misslyckande: {failure}" },
        { readAloud: "{readAloud} {realmDecisionEcho} {lureEcho}", scene: "Situationen kräver ett val: {situation} Rollpersonerna kan {action}. Då händer detta: {success} Om de misslyckas: {failure}" }
      ],
      discovery: [
        { readAloud: "{readAloud} {reveal} {routeEcho}", scene: "{situation} Rollpersonerna kan {action}. Om de lyckas: {success} Om de misslyckas: {failure}" },
        { readAloud: "{discoveryEcho} {readAloud} {lureEcho}", scene: "Vid {place} möter rollpersonerna följande: {situation} De kan {action}. Framgång: {success} Misslyckande: {failure}" },
        { readAloud: "{readAloud} {reveal} {discoveryEcho}", scene: "Situationen kräver ett val: {situation} Rollpersonerna kan {action}. Då händer detta: {success} Om de misslyckas: {failure}" }
      ]
    };

journeyOptions.lure = journeyOptions.lure.map((item, index) => ({ ...item, ...lureDetails[index], sign: lureSignals[index] }));
journeyOptions.route = journeyOptions.route.map((item, index) => ({ ...item, ...routeDetails[index] }));

journeyOptions.discovery = journeyOptions.discovery.map((item, index) => ({ ...item, ...discoveryDetails[index] }));
