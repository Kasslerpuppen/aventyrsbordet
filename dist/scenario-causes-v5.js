const route=(label,action,success,cost,setback,sites=['focus'])=>
  ({sites,label,action,success,cost,setback});

export const epicCauses = {
  bell:[
    {id:'clapper',label:'Reservkläppen väcker genljudet'},
    {
      id:'promise',label:'Den avtalade svarstonen uteblev',
      secret:'När kvarteren byggdes lovade rådet valvets väktare ett svar från gårdsklockan varje kväll. Gårdsklockan stängdes av för att spara vakttid. Nu ger valvet tornet ett slag i samma ton och portarna växlar.',
      proof:'På den gamla överenskommelsen är gårdsklockans svarston tecknad med ett långt och två korta streck. Vaktlistan visar när ringaren togs bort.',
      direct:'Om rådet lovar en bemannad kvällsvakt vid gårdsklockan godtar väktaren den gamla ordningen. Kvarteren mister då en nattvakt vid den främsta grinden.',
      replace:['Sätt tillbaka den ordinarie kläppen','Låt stora klockan tystna'],
      entryClue:'I den tomma gårdsklockans kur hänger vaktlistan kvar. Den äldre överenskommelsen finns bland handlingarna vid [site.refuge].',
      alternate:{
        read:'Två små provklockor hänger mot en filtvägg. På ställningen ligger en tabell från gårdsklockans tidigare ringare.',
        clue:'Det avtalade svaret är en lång ton och två korta. Tabellen anger väntetiden efter tornets slag.',
        challenge:'Pröva svarstonen här före förhandlingen. Det går också att öva växelvis ringning för att hålla de dubbla slagen borta medan rådet samlas.'
      },
      refuge:{
        clue:'Klockjournalen innehåller avtalet om kvällens svarston. Den tomma raden för gårdsklockans ringare börjar samma dag som portarna växlade.',
        challenge:'Be gårdarnas bud räkna hur många som kan ta ringpassen utan att lämna sina egna grindar obevakade.'
      },
      focus:{
        read:'Valvet svarar med ett slag som låter precis som den stora klockan. Vid trappans fot lyssnar en gestalt med handen mot porten.',
        clue:'Väktaren pekar mot gårdsklockan när valvet svarar. Ett långt, fördröjt provslag därifrån får genljudet att tystna en stund.',
        challenge:'Spela upp den gamla svarstonen och visa hur rådet tänker hålla gårdsklockan bemannad. Väktaren lyssnar på en överenskommelse om delade pass.'
      },
      clock:[
        {trigger:'När tornet ringer och den avtalade svarstonen uteblir.',consequence:'Valvet svarar samtidigt som tornet och en port byter gata. Låt buden välja stentrappan eller ställ in ringningen tills det finns en plan.'}
      ],
      keepMethods:['Öppna stentrappan','Ring växelvis'],
      solution:route('Gör ett schema för svarstonen','Visa väktaren att flera kvarter kan bemanna gårdsklockan i tur och ordna den avtalade svarstonen till kvällens första slag.',
        'Väktaren godtar de delade passen. Gårdsklockans svar avbryter genljudet innan portarna kan växla.',
        'Väktaren godtar ett provpass. Portarna står rätt i kväll medan kvarteren förhandlar om nästa veckas vakter.',
        'Om inget schema kan enas, håll gångvägen öppen via stentrappan och ring växelvis under nästa skift.'),
      price:route('Sätt en fast vakt vid gårdsklockan','Flytta den främsta grindens nattvakt till gårdsklockan och låt rådet åter bekräfta det gamla avtalet.',
        'Gårdsklockan svarar varje kväll och portarna förblir stabila. Den främsta grinden får ordna eget nattlarm.',
        'Portarna står rätt, men grinden lämnas utan vakt tills ombuden kan skicka en ersättare.',
        'Vägrar nattvakten att lämna grinden, be gårdarna sätta ett tillfälligt pass och öva rätt svarston.'),
      finish:'Avgör om avtalet återställdes och vem som täcker gårdsklockans pass vid nästa ringning.'
    },
    {
      id:'casting',label:'Portens järn hamnade i svarsklockan',
      secret:'Den lilla svarsklockan i tornvalvet göts av beslag från portarnas gamla karmar. Nu känner portarna igen sin egen ton och byter plats när svarsklockan ringer med huvudklockan.',
      proof:'Verkstadens gjutnotis anger den borttagna portens järn. Samma portmärke går att läsa på svarsklockans undersida.',
      direct:'Om svarsklockan tas ned upphör växlingarna. Då kan väktarna inte längre få larmet att bära mellan de innersta kvarteren.',
      replace:['Sätt tillbaka den ordinarie kläppen','Låt stora klockan tystna'],
      entryClue:'I stenfalsen syns märket efter ett gammalt portbeslag. [guide] leder ett bud till gjutnotisen vid [site.alternate].',
      alternate:{
        read:'En gjutform står på sned bakom filten i provkammaren. Bredvid ligger vanliga bjällror för gårdarnas husdjur.',
        clue:'Gjutnotisen visar att portens järn användes i svarsklockan. De vanliga bjällrorna saknar portmärket och ger rena svar i provkammaren.',
        challenge:'Pröva de vanliga bjällrorna på olika avstånd. De måste höras kvarter för kvarter om den gamla svarsklockan tas ned.'
      },
      refuge:{
        clue:'Ett bud har ritat av märket på svarsklockans undersida. I journalen finns en rad om att verkstaden tog emot portarnas gamla beslag.'
      },
      focus:{
        read:'En liten svarsklocka hänger över tornets inre valv. På undersidan kan man ana ett märke från en portkarm.',
        clue:'Med filten över svarsklockan stannar portarna. Väktarnas vanliga larmslag hörs fortfarande på torget men inte längst bort i kvarteren.',
        challenge:'Håll svarsklockan dämpad medan gruppen antingen fördelar nya bjällror eller förhandlar om att ta ned svarsklockan direkt.'
      },
      clock:[
        {trigger:'När svarsklockan åter ljuder tillsammans med huvudklockan.',consequence:'Portarnas nästa skifte börjar vid valvets insida. Den gamla stentrappan förblir öppen så länge samlingsplatsen hålls fri.'}
      ],
      keepMethods:['Öppna stentrappan','Ring växelvis'],
      solution:route('Ge larmet nya svarsklockor','Dämpa svarsklockan och placera provade bjällror i de inre kvarteren. Öva hur vakterna för larmet vidare.',
        'Portarna står stilla och väktarnas larm förs kvarter för kvarter med de nya bjällrorna.',
        'De bemannade kvarteren får fungerande larm. De andra behöver vakter innan de kan lämna portarna öppna.',
        'Om signalen inte når fram, flytta en hjälpare till trappans övre vilplan och behåll svarsklockan dämpad.'),
      price:route('Ta ned svarsklockan direkt','Låt vakterna bära ner svarsklockan och använd huvudklockan tills kvarteren kan ordna annat larm.',
        'Portarna växlar inte längre, men de innersta kvarteren hör inte huvudklockan.',
        'Växlingarna upphör. Ett bud måste stanna vid trappan hela natten för att varna de innersta kvarteren.',
        'Om lyftet inte är säkert, dämpa svarsklockan på plats och ordna en ny larmkedja först.'),
      finish:'Avgör var svarsklockan finns och vilka kvarter som kan få larm nästa natt.'
    }
  ],
  flood:[
    {id:'chain',label:'Den gemensamma kedjan'},
    {
      id:'springs',label:'Källorna har letts om',
      secret:'Vallrådet ledde om tre sötvattenkällor till högländernas åkrar. Vid [site.focus] har {protector} nu bara kraft att hejda {tideLord} en flod i taget.',
      proof:'Slussböckerna vid [site.refuge] visar att de gamla källfårorna torkade samma dag som de nya bevattningsdikena fylldes.',
      direct:'Öppnas de gamla fårorna får {protector} kraft att driva tillbaka {tideLord}. Då mister högländerna vattnet till sin kommande skörd.',
      replace:['Vänta in den djupa ebben','Hämta reservnyckeln','Kapa kedjan'],
      entryClue:'En vallvakt visar spåren efter saltvatten och pekar mot slussböckerna vid [site.refuge]. Reservnyckeln finns vid [site.alternate].',
      people:{
        guide:{goal:'Vill få tillbaka vattnet till de gamla fårorna utan att lämna gårdarna oskyddade.',knowledge:'Kan visa var källorna delades mellan vallen och högländernas bevattningsdiken.'},
        witness:{goal:'Vill få fram slussböckerna innan rådet beslutar om vattenfördelningen.',knowledge:'Har slussböckerna som visar vilka källor som leddes om och när.'},
        opponent:{goal:'Vill skydda högländernas kommande skörd från att förlora bevattningen.',pressure:'Erbjuder vattenkartor och vagnar om gruppen låter högländerna behålla en del av flödet.'}
      },
      refuge:{clue:'Slussböckerna visar vilka tre källor som leddes till högländerna. Ombuden där kan säga hur mycket vatten deras kommande skörd behöver.'},
      alternate:{read:'En gammal sjömätare och en rostig nyckel ligger i ett skåp högt ovanför vattenlinjen.',clue:'Nyckeln i valvet passar sidoluckan. Kartan över den gamla flodfåran hänger bredvid.',challenge:'Säg vad som står på spel för högländernas åkrar. Vid nyckelvalvet kan gruppen ställa i ordning sidoluckans nyckel eller gå vidare till den gamla flodfåran.'},
      clock:[{trigger:'När den tredje skåran vid valltrappan ligger torr.',consequence:'Vattnet i vallvalvet är tillräckligt lågt för att nå sidoluckans regel. När vattnet vänder måste arbetarna gå upp till krönet.'}],
      focus:{
        read:'En märkt lucka i vallen står stängd. Bakom den syns de tre torra fårorna.',
        clue:'Slussböckerna anger vilka fåror luckan för tillbaka till vallvalvet. På insidan finns även en mindre sidolucka.',
        challenge:'Gruppen kan öppna stora luckan eller pröva att dela flödet genom den mindre. Högländernas ombud kräver besked innan någon rör bevattningen.'
      },
      sideClue:'Nyckeln i skåpet passar den mindre sidoluckan. På kartan står hur mycket vatten som kan ledas tillbaka utan att högländernas diken töms helt.',
      keepMethods:['Led om flodvågen'],
      solution:route('Dela flödet mellan vallen och högländerna','Ställ sidoluckan med reservnyckeln tills flödet vid vallvalvet tar i det nedersta vattenmärket.','{protector} kan hålla tillbaka nästa våg och högländernas diken behåller en del av vattnet.','Vallen håller över nästa flod, men högländerna måste ransonera bevattningen tills en ny fördelning av källorna har beslutats.','Om luckan fastnar, led om nästa våg eller förhandla om att öppna de gamla fårorna.'),
      price:route('Öppna källornas gamla fåror','Öppna stora luckan fullt efter att bud har skickats till högländerna.','{protector} får tillbaka hela flödet och driver tillbaka {tideLord}. Högländernas bevattningsdiken töms.','Vallen säkras, men högländerna mister bevattningen och behöver få spannmål utifrån.','Om luckan inte går upp, hämta reservnyckeln och öppna sidoluckan.'),
      finish:'Avgör om {tideLord} drivits tillbaka och hur vattnet till vallen och högländerna sedan fördelas.'
    },
    {
      id:'pact',label:'Löftet om en hamn',
      secret:'{protector} stoppade den första stormfloden genom att lova {tideLord} en hamn. Så länge rådet dröjer håller {protector} vågen i schack under [site.focus].',
      proof:'En kopparplåt under valltrappan bär löftet och har en förteckning över de hamnar som rådet kan avstå.',
      direct:'Avstår rådet en hamn måste {tideLord} stanna där. Invånarna måste lämna sina hus och ankringsvattnen för gott.',
      replace:['Vänta in den djupa ebben','Hämta reservnyckeln','Kapa kedjan'],
      entryClue:'Vallvakten pekar ut kopparplåten vid [site.focus]. I valljournalerna på [site.refuge] finns kartan som kan leda till valvet vid [site.alternate].',
      people:{
        guide:{goal:'Vill hålla familjerna trygga medan rådet väljer vilken hamn som kan erbjudas.',knowledge:'Har sett kopparplåten med löftet och vet var den övergivna hamnen ligger.'},
        witness:{goal:'Vill hitta en hamn som uppfyller löftet utan att tömma en bebodd kustort.',knowledge:'Har valljournalerna och kartan över den övergivna hamnens gamla förtöjningar.'},
        opponent:{goal:'Vill få rådet att erbjuda den övergivna hamnen före nästa högvatten.',pressure:'Erbjuder två kärror och följer med till hamnen om gruppen hjälper rådet att fatta beslut.'}
      },
      refuge:{clue:'Valljournalerna visar vilka hamnar som nämns i löftet. En karta pekar ut den övergivna hamnen och dess gamla förtöjningar.'},
      alternate:{read:'Två oanvända förtöjningsringar står lutade mot väggen. Under dem hänger en skiss över en stenbrygga.',clue:'Här finns en måttsatt skiss och nya förtöjningsringar till den övergivna hamnen. Bredvid hänger kartan över den gamla flodfåran.',challenge:'Låt gruppen läsa skissen och inspektera ringarna. Fraktombudet vill veta vilken hamn gruppen tänker rädda och erbjuder två kärror mot att få vara med när rådet får besked.'},
      clock:[{trigger:'När nästa högvatten når förtöjningsringarna vid vallen.',consequence:'Om rådet ännu saknar ett bud om hamnen börjar nästa våg gå över krönet. Hjälp hushållen bort eller led om vattnet.'}],
      focus:{
        read:'Under vallens trappa ligger en kopparplåt i grunt vatten. Ett par järnringar för förtöjning har satts genom dess kanter.',
        clue:'Löftet räknar upp hamnarnas förtöjningsringar, men säger inget om invånarna. Det finns en övergiven hamn i förteckningen.',
        challenge:'Den övergivna hamnen har förlorat sina ringar. Om gruppen fäster nya kan rådet erbjuda den i stället för en befolkad hamn.'
      },
      sideClue:'I valvet finns en måttsatt skiss över den övergivna hamnens gamla förtöjningar och två nya ringar som aldrig sattes i.',
      keepMethods:['Led om flodvågen'],
      solution:route('Gör den övergivna hamnen farbar','Fäst nya ringar enligt valvets skiss och få rådet att lägga fram hamnen enligt löftet.','{tideLord} tar den tomma hamnen. Ingen behöver lämna sitt hem och löftet upphör att binda {protector}.','Den tomma hamnen går att använda först efter ett extra högvatten. Under tiden måste vallen bemannas.','Håller berget inte för ringarna, vinn tid genom att leda om flodvågen eller evakuera en befolkad hamn.'),
      price:route('Avstå en befolkad hamn','Låt rådet välja en hamn ur förteckningen och hjälp invånarna i land på annan plats innan rådet lämnar besked.','{tideLord} lämnar vallen och tar den utpekade hamnen. Invånarna mister sina hem men kan föras undan.','Vågen vänder, men de som bor längst ut hinner bara ta med sig det de bär.','Om rådet inte enas får gruppen vinna tid på vallen eller utrusta den övergivna hamnen.'),
      finish:'Avgör vilken hamn som avstods, om löftet uppfylldes och hur många som kunde stanna i sina hem.'
    }
  ],
  hearth:[
    {id:'death',label:'Drottningens härd är tömd'},
    {
      id:'border',label:'Glöden fördes till gränsvärnen',
      secret:'Rådet lät föra den största glöden från {hearth} till gränsvärnen. Drottning {queen} vägrade kröna någon vid en tömd härd och gick norrut efter glöden.',
      proof:'Vägbrev i rådsakten visar att de kungliga lyktorna nådde värnen samma natt som ugnarna kallnade.',
      direct:'Förs hela glöden tillbaka till städerna slocknar gränsvärnen den natt dalarna åter får värme.',
      replace:['Samordna eden','Bränn härdstenarna','Sätt en efterträdare på tronen'],
      entryClue:'Vägbrev i rådsakten pekar ut gränsens värn. Buden samlas på [site.refuge] och verkstadens mindre lyktor står vid [site.alternate].',
      people:{
        guide:{goal:'Vill få ut ved och vanliga signaleldar till värnen innan de lämnar ifrån sig glöden.',knowledge:'Kan visa vilka gränsvärn som fortfarande har ved och var signaleldarna måste ordnas.'},
        witness:{goal:'Vill följa lyktorna till värnen och jämföra lasten med vägbreven.',knowledge:'Har vägbreven och kan räkna hur mycket glöd som nådde varje värn.'},
        opponent:{goal:'Vill bevara gränsvärnens skydd medan städerna får tillbaka en del av elden.',knowledge:'Vet vilka vakter kan hålla signaleldar brinnande om de kungliga lyktorna delas.'}
      },
      refuge:{clue:'Vägbreven visar vilka gränsvärn som fick glöd. Buden vet var vanlig ved kan ersätta signaleldarna innan lyktorna flyttas.'},
      clock:[{trigger:'När den sista täckta lyktan vid värnen börjar falna.',consequence:'Vakterna behåller större glöd på plats. Gruppen behöver ordna vanliga signaleldar innan de vill lämna ifrån sig den.'}],
      focus:{
        read:'På bänken står en täckt lykta från gränsen. Ett bud håller kröningsbrevet hopvikt i handen.',
        clue:'Vägbrevet anger vilka värn som tar emot glöd och hur många vanliga vedlaster varje vakt har kvar.',
        challenge:'Drottningen godtar att glöden delas om någon ordnar vanliga signaleldar åt värnen först.'
      },
      sideClue:'Verkstadens mindre lyktor är täta nog för att bära en del av värnens eld tillbaka utan att hela härden töms.',
      keepMethods:['Kör ut en härd på släde'],
      solution:route('Dela glöden med värnen','Få drottningen och gränsvakterna att godta mindre lyktor. För ut ved till signaleldarna före återfärden.','Städernas härdar förnyas stegvis medan gränsen behåller eld nog att signalera.','Bara de mest utsatta orterna får glöd första natten. Resten får börja med nödvärme.','Om buden stoppas kan släden föra vanlig värme till städerna medan ni förhandlar vidare.'),
      price:route('För tillbaka hela glöden','Låt drottningen låna ut alla lyktorna och stå för bortförandet inför gränsvakterna.','Städerna får tillbaka härdarna. Vid värnen slocknar de kungliga eldarna och vakterna får söka annat skydd.','De utsatta orterna tänds först medan gränsvärnen får klara sig utan kunglig eld.','Om drottningen vägrar, ordna signaleldar först eller kör ut reservugnen.'),
      finish:'Avgör vilka orter som fick glöd, vilka värn som hölls bemannade och vem som nu kan fördela elden.'
    },
    {
      id:'sealed',label:'Härden förseglades mot hundarna',
      secret:'Drottning {queen} förseglade härden från {hearth} när rådet eldade med ved från de dödas lund. Hon vakar där än för att de vita hundarna inte ska följa glöden ut.',
      proof:'Vednotan i rådsakten är skriven på lundens fridbrev. Drottningen har lagt till de orter där hundarna dök upp efter den första sändningen.',
      direct:'Bryts förseglingen kan drottningen skicka ut glöd. Varje härd som tar emot den blir samtidigt en väg in för hundarna.',
      replace:['Samordna eden','Bränn härdstenarna','Sätt en efterträdare på tronen'],
      entryClue:'Vednotan hör till lundens fridbrev och pekar mot den förseglade härden. Buden på [site.refuge] vet var hundarna först kom fram. Verkstaden vid [site.alternate] kan hjälpa till att pröva askluckan.',
      people:{
        guide:{goal:'Vill få fram ett säkert sätt att pröva glöden utan att släppa ut hundarna.',knowledge:'Vet var hundarna först följde lyktorna och vilka orter som redan behöver vaktas.'},
        witness:{goal:'Vill spåra veden från lunden innan någon öppnar härden.',knowledge:'Har vednotan och kan känna igen märket från lundens fridbrev.'},
        opponent:{goal:'Vill få värme till städerna utan att göra fler härdar till vägar för hundarna.',knowledge:'Vet vilka orter som tog emot glöd när hundarna först visade sig.'}
      },
      refuge:{clue:'Buden vet vilka orter hundarna följde efter den första glödsändningen. Vednotan i rådsakten pekar ut den märkta veden från lunden.'},
      clock:[{trigger:'Om någon tar glöd ur den förseglade härden före rensningen.',consequence:'De vita hundarna följer lyktan till den första härd som tar emot den.'}],
      focus:{
        read:'Bakom härdens galler sitter drottningen vaken. Precis innanför gallret står ett vedträ med en ring ristad i barken.',
        clue:'Drottningen kan visa vilket trä som förde med sig hundarna. När det brinner i härden kan dess glöd leda dem vidare.',
        challenge:'Låt drottningen hålla gallret stängt medan gruppen tar ut den märkta veden genom askluckan. En ny bädd av vanligt kol kan prövas på en avskild plats.'
      },
      sideClue:'Provugnen har en asklucka av samma sort som den förseglade härden. Här kan gruppen öva att ta ut ved och aska utan att öppna gallret.',
      keepMethods:['Kör ut en härd på släde'],
      solution:route('Rensa den förseglade härden','Ta ut den märkta veden genom askluckan och pröva drottningens nya kolbädd i en avskild härd innan den delas.','Den prövade glöden kan delas ut utan att föra hundarna med sig.','Provet tar tid. Några orter behöver vanlig nödvärme medan arbetet pågår.','Följer en hund glöden vid provet, stäng åter härden och ta hand om det återstående märkta kolet.'),
      price:route('Öppna härden före rensningen','Övertala drottningen att tända orternas härdar med den befintliga glöden och bemanna dem vid ankomsten.','Härdarna tänds. De vita hundarna kan följa glöden in i alla orter som tagit emot den.','De frusna får värme men vakter måste stå vid varje ny härd tills hundarna har drivits undan.','Kan drottningen inte övertalas, kör ut vanlig nödvärme och rensa härden först.'),
      finish:'Avgör vilka härdar som tändes, var hundarna tog sig in och om den märkta veden finns kvar.'
    }
  ],
  mountain:[
    {id:'graves',label:'Gruvorna bröt löftet om gravgångarna'},
    {
      id:'toll',label:'Tullrätten bröt löftet om fri lejd',
      secret:'Brotinget sålde ensamrätten till passen. När vägägarna stängde broarna för pilgrimer drog {mountainKeeper} undan vinden som skulle ge alla fri lejd.',
      proof:'Den avvisade pilgrimsskarans tullbrev ligger i tingets kista. Det anger vägägarnas nya villkor och stämpeln på köpet.',
      direct:'Tinget kan lösa in vägrätten direkt. För att betala måste det då pantsätta tre byars jord till vägägaren.',
      replace:['Förhandla om ett nytt löfte','Uppfyll det gamla löftet'],
      entryClue:'Tullbrevet ligger i tingets kista. Listan över ombud visar [site.refuge]. Hästleden vid [site.alternate] finns i de äldre vägkartorna.',
      refuge:{clue:'Ombuden har tullbrevet och kan namnge dem som avvisades.',challenge:'Få deras vittnesmål och fråga vilken annan ersättning deras orter kan bära.'},
      people:{
        guide:{goal:'Vill få pilgrimerna och spannmålsvagnarna genom passen utan att byarna pantsätts.',knowledge:'Vet vilka pilgrimer som avvisades och vilka byar kan erbjuda annan ersättning.'},
        witness:{goal:'Vill hitta en väg till slätten som inte omfattas av den sålda vägrätten.',knowledge:'Har äldre vägkartor som visar var hästleden går utanför tullrätten.'},
        opponent:{goal:'Vill få vägägaren att godta ersättning i stället för att stänga broarna.',knowledge:'Känner till tullbrevet och vilka villkor vägägaren kräver för fri lejd.'}
      },
      alternate:{read:'Den gamla hästleden går genom åsen förbi en igenbommad tullpost. En skiftlista ligger i en nisch vid vägen.',clue:'Skiftlistan pekar ut hästleden utanför den sålda vägrätten och visar var den når slättsidan.',challenge:'Prova passagen med en tom kärra innan spannmålet förs in. Vägägarna kan fortfarande kräva ersättning för de öppna broarna.'},
      focus:{
        read:'Vid platsen för den första vägposten står grindbommen nere trots att bron har tömts på vagnar.',
        clue:'Väktaren kan visa vilka villkor som stod i det gamla löftet. Tullbrevet upphäver den fria lejd som gav vinden skäl att bära bron.',
        challenge:'Vägägarnas företrädare behöver en annan intäkt eller en garanti från tinget innan de lyfter grindbommen.'
      },
      sideClue:'Skiftlistan pekar ut hästleden. Den visar också att leden låg utanför marken som såldes med vägrätten.',
      keepMethods:['Öppna hästleden','Fira över spannmålet'],
      solution:route('Få fri lejd över de gamla broarna','Samla de avvisade som vittnen och förhandla fram ersättning till vägägaren i utbyte mot fri lejd för alla.','De gamla broarna öppnar och vinden bär åter så länge den fria lejden respekteras.','En provöverfart får gå innan parterna enats om ersättningen. Resten får vänta.','Om vägägarna håller fast vid hindren, hjälp lasten över via hästleden eller lastlinan.'),
      price:route('Lös in vägrätten med byarnas jord','Låt tinget lägga fram panten för vägägaren och informera byarnas ombud om vad de riskerar att förlora.','Fri lejd återställs och vinden bär. Tre byars jord står som pant.','Spannmålet kommer fram medan byarna får bära skulden om den inte kan betalas.','Vid vägrat köp eller pant måste gruppen finna en annan överfart.'),
      finish:'Avgör vilka som fick fri lejd, hur provianten kom fram och vem som fick äganderätt eller skuld.'
    },
    {
      id:'headstones',label:'De dödas namnhällar togs till brobanan',
      secret:'Brotinget använde gravarnas namnhällar i en ny brobana. De döda följde sina namn till klyftan och {mountainKeeper} tog bort vinden så att de blev kvar.',
      proof:'Från ravinens botten går det fortfarande att läsa de dödas namn i stenarna på brobanans undersida.',
      direct:'Om vinden får bära direkt når de döda byarna före spannmålsvagnarna. De går till gårdarna där deras släkter bor.',
      replace:['Förhandla om ett nytt löfte','Uppfyll det gamla löftet'],
      entryClue:'En broskötare såg de dödas namn i hällarna under bron. Han pekar ut [site.focus] och berättar var ombuden träffas på [site.refuge].',
      refuge:{clue:'Ombuden känner igen namnen och visar vilken gravgång som hör till varje häll.',challenge:'Be om bärlag och låt de anhöriga visa hur varje häll ska läggas tillbaka.'},
      people:{
        guide:{goal:'Vill hjälpa de dödas anhöriga att få tillbaka namnhällarna innan vinden öppnar bron.',knowledge:'Kan samla de berörda familjerna och känna igen namnen på hällarna.'},
        witness:{goal:'Vill hitta ett säkert sätt att lyfta och bära tillbaka hällarna.',knowledge:'Kan läsa inskrifterna och vet hur hästleden når gravgångarna.'},
        opponent:{goal:'Vill få spannmålet över utan att släppa de döda fram till byarna.',knowledge:'Vet hur hällarna murades in i brobanan och var de kan lyftas loss.'}
      },
      alternate:{read:'Hästleden genom åsen har en avlastningssida där en flatbår kan bäras fram till gravgångarna.',clue:'Skiftlistan pekar ut vägen. Avlastningssidan rymmer en flatbår för att bära namnhällarna tillbaka.',challenge:'Prova bårens väg med en tom last först. Gruppen kan säkra raset, bära hällarna i omgångar eller retirera till lastlinan.'},
      focus:{
        read:'På namnhällarnas undersida lyser tunna streck i bokstäverna. Vid brofästet står väktaren med en hand mot stenen.',
        clue:'Namnen hör samman med gravgångarna. Väktaren har sett de döda följa hällarna, inte spannmålet.',
        challenge:'Fäll ner hällarna en i taget till ett säkrat lag i ravinen. De behöver lämnas tillbaka innan väktaren kan låta vinden bära över bron på nytt.'
      },
      sideClue:'Avlastningssidan av hästleden har plats för en flatbår som kan bära hällarna tillbaka upp till gravgångarna.',
      keepMethods:['Öppna hästleden','Fira över spannmålet'],
      solution:route('Bär tillbaka namnhällarna','Säkra bron underifrån, lyft loss namnhällarna och återställ dem till gravgångarna via hästleden.','De döda följer sina namn tillbaka. Väktaren kan låta vinden bära spannmålet över bron.','Några hällar hinner återställas. Handbärning och lastlinan behövs tills resten har förts tillbaka.','Om en häll fastnar, lämna bron stängd och skicka den akuta provianten en annan väg.'),
      price:route('Be väktaren öppna bron genast','Ordna mottagare vid byarna och be väktaren bära både vagnar och det som följer hällarna.','Spannmålet kan köras över. De döda når slätten före vagnarna och söker upp sina släkters gårdar.','Vagnarna går fram medan hushållen längs leden måste utrymmas eller ta emot de döda.','Vägrar väktaren, fortsätt med lastlinan medan hällarna återställs.'),
      finish:'Avgör hur försörjningen löstes, var namnhällarna finns och vilka döda som nådde byarna.'
    }
  ]
};
