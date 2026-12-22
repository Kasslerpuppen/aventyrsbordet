// Extracted and normalized DEL 5 actions from the approved manuscript.
export const deBrutnaEdarnasPaths={
  "a": {
    "Ordna betald lastning": {
      "title": "Ordna betald lastning",
      "goal": "Får arbetarna att lasta säden mot betalning och får fogdens spärr hävd.",
      "requirements": "Enas om godtagbara lönevillkor, säkra finansieringen och få spärren borttagen.",
      "preconditions": "Arbetarna behöver veta vad de får betalt. {{expert}} kan ange vad förarna behöver i lön. {{authority}} har tillgång till magasinen och kan frigöra del av lasten till omedelbar försäljning för att finansiera arbetet.",
      "alternatives": "Medla direkt med arbetarna och fogdens folk om lön och spärr, eller sök upp {{authority}} vid magasinen och förhandla om spärr och finansiering.",
      "success": "När betalningen är säkrad och spärren hävd kan lastningen börja.",
      "failure": "Lasten förblir stilla tills villkoren ändras; andra laster, arbetare och stadsbornas behov finns kvar.",
      "waiting": "{{authority}} beslagtar en pråm."
    },
    "Skydda vägrande familj": {
      "title": "Skydda vägrande familj",
      "goal": "Hindrar att den familj som vägrar dagsverken omedelbart förlorar sitt hem och ordnar ett skyddat boende.",
      "requirements": "Antingen hålls familjen säker från vräkning eller får den till grannens erbjudna husrum; en mer varaktig lösning kräver en uppgörelse om bostaden.",
      "preconditions": "Grannen erbjuder tillfälligt husrum, trångt men möjligt. Förvaltaren kan skjuta upp vräkningen. Om familjen ska behålla bostaden mot en del av sin egen skörd i stället för dagsverken krävs jordägarens godkännande för ett varaktigt avtal.",
      "alternatives": "Skydda familjen på plats eller följ förvaltaren till godset och förhandla om att familjen får stanna mot en överenskommen del av egen skörd.",
      "success": "Familjen skyddas från omedelbar vräkning och antingen får tillfälligt husrum hos grannen eller behåller stugan enligt ett godkänt avtal.",
      "failure": "Om vräkningen verkställs förlorar familjen sitt boende; den kan fortfarande sökas upp och grannens erbjudande gör det möjligt att hjälpa även efteråt.",
      "waiting": "Förvaltaren verkställer vräkningen. Familjen och vittnena kan fortfarande sökas upp."
    },
    "Få arbetarna till edshuset före soldaterna": {
      "title": "Få arbetarna till edshuset före soldaterna",
      "goal": "Hjälper budbäraren och den skadade arbetskamraten att nå edshuset innan soldaterna.",
      "requirements": "Antingen för de skadade fram längs den öppna vattenvägen eller hejdas soldaternas framryckning genom förhandling med befälhavaren.",
      "preconditions": "Vattenvägen är ännu öppen; de två arbetarna behöver hjälp att ta sig fram. Befälhavaren kan sökas upp för den alternativa förhandlingsvägen.",
      "alternatives": "Eskortera arbetarna via floden, eller sök soldaternas befälhavare och försök hejda framryckningen.",
      "success": "Arbetarna når huset före soldaterna.",
      "failure": "Soldaterna hinner fram först; situationen vid huset blir svårare men fortsatt ingripande är möjligt.",
      "waiting": "Soldaterna hinner fram före budbäraren."
    },
    "Säkra utsädet": {
      "title": "Säkra utsädet",
      "goal": "Skyddar säckarna med utsädesmärke från att förbrukas som mat, så att det finns säd att lägga i jorden nästa år.",
      "requirements": "Håll den märkta delen åtskild från den säd som kan avdelas till mat och få bönder, lagerhållare och andra berörda att respektera gränsen.",
      "preconditions": "Bönderna kan identifiera utsädet; utsädesmärkena visar vilken del som måste sparas. Stadsbornas akuta hunger påverkar viljan att vänta.",
      "alternatives": "Ordna begränsad utdelning och transport av den säd som är avsedd som föda.",
      "success": "Utsädet sparas, samtidigt som matsäd kan hanteras separat.",
      "failure": "Om utsäde förbrukas minskar nästa skörd och senare överenskommelser måste täcka ersättning. Återstående säckar och leveranser kan fortfarande räddas.",
      "waiting": "Källan anger ingen separat tidsutlöst händelse; hungern påverkar människornas vilja att acceptera väntan."
    },
    "Ordna matleverans": {
      "title": "Ordna matleverans",
      "goal": "Samlar bönder, lagerhållare och {{expert}}s transportörer kring en begränsad utdelning och transport av den säd som kan ätas.",
      "requirements": "Avdela matsäd utan att tömma den märkta utsädesdelen, och få arbetare och förare att lasta och föra fram maten.",
      "preconditions": "Säd avsedd som föda, förare och fungerande lastningsvillkor. {{expert}}s förare kan ta emot den säd som saknar utsädesmärke om de får lasta utan att någon tar resten av förrådet.",
      "alternatives": "Skydda utsädet och avgränsa vad som kan delas ut. Betald lastning och passage kan ordnas genom **Ordna betald lastning** och **Trygga konvojens passage**.",
      "success": "Den avdelade matsäden kan delas ut och transporteras till dem som behöver den.",
      "failure": "Hungern fortsätter påverka människornas vilja att vänta; om utsäde förbrukas minskar nästa skörd. Källan anger att återstående säckar och leveranser fortfarande kan räddas.",
      "waiting": "Ingen separat tidsutlöst följd anges för denna handling; hungern gör det svårare för människor att acceptera väntan."
    },
    "Återställa de gamla ederna": {
      "title": "Återställa de gamla ederna",
      "goal": "Ger {{contact}} möjlighet att återföra den fysiska förbindelsen och återupprätta de gamla ederna.",
      "requirements": "Skaffa tillträde, {{contact}}s faktiska medverkan och möjlighet att utföra arbetet vid förbindelsen.",
      "preconditions": "Edshuset och den fysiska förbindelsen måste vara åtkomliga. {{contact}} måste välja att återställa; tillträde ensamt räcker inte. Hennes arbetskamrater kan förklara förfarandet om hon inte är tillgänglig.",
      "alternatives": "Samla arbetskamraternas kunskap om ingreppet; eller hejda återställningen och söka en begränsad ed eller icke-magisk samverkan.",
      "success": "De gamla ederna börjar åter verka. Avsiktliga överträdelser av edsbundna freds- och försörjningsplikter blir åter förenade med förbannelsen, liksom den ärftliga arbetsplikten. Ederna kan åter säkra den gamla freden och försörjningsordningen, med förlusten av frihet som kostnad.",
      "failure": "Om tillträde eller {{contact}}s medverkan saknas blir förbindelsen inte återställd; krisen förblir öppen och annan ed eller icke-magisk samverkan återstår.",
      "waiting": "Hungern förvärras och trycket på väktare och arbetare ökar. Kronans folk kan också utöva världslig förföljelse mot de befriade när de åter blir politiskt utsatta."
    },
    "Förhandla fram en begränsad ed": {
      "title": "Förhandla fram en begränsad ed",
      "goal": "Samlar företrädare kring avgränsade åtaganden om utsädesskydd, betalning för arbete och fri passage, och låter endast de frivilliga parterna ansluta sig.",
      "requirements": "Fastställ faktiska mandat, preciserade ömsesidiga villkor, uttryckligt frivilligt samtycke och en tidsgräns. En verklig matleverans kan visa att överenskommelsen går att hålla; källan gör den inte till ett villkor för att eden ska kunna knytas.",
      "preconditions": "Förbindelsen finns kvar i edshuset. {{contact}} kan visa hur en ny ed knyts. {{expert}} kan företräda förare i deras villkor; bönderna behöver utse företrädare; kronornas ombud behöver mandat för de åtaganden de gör.",
      "alternatives": "Om någon part inte vill edsbinda sig kan parterna ändå sluta en frivillig överenskommelse utan magi.",
      "success": "Den begränsade eden kan knyta endast uttryckligen och frivilligt anslutna deltagare till de villkor och den tidsgräns de godkänt. Barn och andra utomstående är inte bundna.",
      "failure": "Om mandat saknas, villkoren inte är preciserade eller samtycket framtvingas är eden ogiltig. En praktisk uppgörelse utan magi är fortfarande möjlig.",
      "waiting": "Tidens förlopp gynnar beslagtagare och soldater. Efter hand blir det svårare att komma åt fria transportmedel och att förhandla utan att kronans folk kontrollerar villkoren."
    },
    "Genomföra frivillig leverans": {
      "title": "Genomföra frivillig leverans",
      "goal": "Ordnar att säd som kan avvaras förs till mottagarna av avlönade förare under överenskomna villkor utan magisk bindning.",
      "requirements": "Få fram säd som inte äventyrar nästa sådd, säkra betalning för arbete och ordna faktisk trygg passage hela vägen till mottagarna.",
      "preconditions": "Matsäd, båtar, betalda förare och passage krävs. Arbetarna återgår inte till tvång. En tidigare avtalad och betald leverans visar att detta kan fungera i praktiken.",
      "alternatives": "Förhandla om en ny begränsad ed, om berörda parter vill binda sig frivilligt. Vid spärr kan rollpersonerna förhandla med vakterna eller organisera omlastning.",
      "success": "Lasten når fram, arbetet förblir betalt och passage har tryggats. Berörda kan därefter knyta en fungerande frivillig förbindelse kring fortsatt handel. En lyckad konvoj ger andra grupper skäl att ansluta sig men skapar inte automatiskt fred i hela regionen.",
      "failure": "Om lasten går förlorad försvagas tilliten. Återstående människor och transportmedel kan möjliggöra en ny, mindre konvoj; mat eller skydd som redan säkrats kan fortfarande hjälpa enskilda hushåll.",
      "waiting": "Tidens förlopp gynnar beslagtagare och soldater; fria transportmedel blir svårare att nå och kronans folk kan kontrollera förhandlingsvillkoren."
    },
    "Trygga konvojens passage": {
      "title": "Trygga konvojens passage",
      "goal": "Får den betalda konvojen förbi gränsspärren och fram till mottagarna.",
      "requirements": "Antingen avtalas vakternas försörjningsandel mot trygg passage, eller så ordnas en faktisk omlastning som för lasten förbi spärren.",
      "preconditions": "Vakterna säger att deras hushåll saknar mat. Lasten är betald och arbetarna kräver att ingen gör transporten till en ny dagsverksplikt. Omlastning kräver tillräcklig arbetskraft, andra farkoster och skydd längs stranden.",
      "alternatives": "Förhandla fram en avtalad andel till vakterna i utbyte mot att de öppnar spärren, eller organisera omlastning bortom spärren.",
      "success": "Lasten når fram och arbetet förblir betalt. En avtalad andel får inte omvandlas till fritt beslag.",
      "failure": "Om lasten går förlorad försvagas tilliten. Återstående människor och transportmedel kan möjliggöra en ny, mindre konvoj.",
      "waiting": "Rivaliserande beslagtagare får tid att etablera egna spärrar; möjligheten till mindre leveranser kvarstår."
    }
  },
  "b": {
    "Evakuera byborna": {
      "title": "Evakuera byborna",
      "goal": "För människor ut ur strandbyarna när fördrivning inte kan hejdas omedelbart, och hjälper dem över floden utan att tvinga dem att lämna sina bördor eller hem utan förklaring.",
      "requirements": "Prioritera passagerare och bördor och för människor till säkerhet innan färjeläget eller vägen stängs.",
      "preconditions": "{{contact}} kan leda färjan men den rymmer inte alla på en gång. Vägen upp till byn är ännu öppen vid B1. Avhoppare kan eskortera flyktingar även om en större vägran inte lyckas.",
      "alternatives": "Hjälp {{edrik}} att samla frivilliga soldater till vägran, så att fördrivningen hejdas lokalt.",
      "success": "Människor når en säker plats; evakuering innebär inte i sig att de får återvända till jorden.",
      "failure": "Några blir kvar under hot om fördrivning eller förlorar tillgång till färjan; de kan fortfarande söka sig till ängarna till fots eller få hjälp av avhoppare.",
      "waiting": "Soldaterna tar färjeläget; flyktingar når fortfarande ängarna till fots."
    },
    "Pröva soldaternas order": {
      "title": "Pröva soldaternas order",
      "goal": "Hjälper soldater, särskilt {{edrik}}, att förstå att ordern gäller fördrivning utan fientlig styrka och prövar om de själva vill vägra.",
      "requirements": "Lägg fram vad rollpersonerna vet och låt varje soldat själv välja. Offentligt stöd kan ge fler mod att tala; ett enskilt samtal kan låta {{edrik}} undersöka ordern utan att genast förlora befälet.",
      "preconditions": "Soldaterna har fått höra att de försvarar gränsen. {{edrik}} ser att ingen fientlig styrka finns och kan lyssna; en soldat som vägrat kan vittna.",
      "alternatives": "Tala inför manskapet eller i enskilt samtal med {{edrik}}. Dessa vägar kan ge olika förtroende men garanterar inte en kollektiv vägran.",
      "success": "Fler soldater kan välja att inte delta och {{edrik}} kan undersöka befallningen. Fortsatt vägran kräver försörjning och tillräckligt många frivilliga.",
      "failure": "{{edrik}} eller soldaterna är ännu inte övertygade; de kan fortfarande vittna, välja sida senare eller hjälpa till med evakuering.",
      "waiting": "Den vägrande soldaten förs bort under bevakning. Hans kamrater kan fortfarande vittna och välja sida."
    },
    "Försörja avhoppare": {
      "title": "Försörja avhoppare",
      "goal": "Gör det möjligt för soldater som avstår från fördrivningen att överleva beslutet och ordnar mat, skydd och vid behov hemtransport.",
      "requirements": "Säkra faktisk tillgång till mat och djur, leverantörernas ersättning och skydd mot beslag; vid fri lejd måste transportörerna kunna föra avhopparna förbi befälens bevakning.",
      "preconditions": "{{expert}} känner till förråd och leveransläge. Civila leverantörer erbjuder mat åt soldater som avstår från fördrivningen. Soldater oroar sig för utebliven lön och familjers försörjning.",
      "alternatives": "Skilj ut civila leveranser och fortsätt försörja dem som lämnar företaget, eller skydda civila laster och transportörer från kronans beslag.",
      "success": "Avhoppare kan få mat och skydd och, om fri lejd ordnas, lämna insatsen. Mindre leveranser kan fortfarande försörja dem efter att en del av förrådet gått förlorat.",
      "failure": "En del av lagret kan gå förlorat och avhopparna står utan den avtalade försörjningen; mindre leveranser kan ändå fortsätta.",
      "waiting": "Väntan stärker tullbygget."
    },
    "Bromsa militärtransporten": {
      "title": "Bromsa militärtransporten",
      "goal": "Skyddar körkarlar, hästar och civila laster så att kronorna inte får fler transporter till företaget.",
      "requirements": "Få soldaterna att godta att lasten lossas utan att hästar beslagtas, eller skydda lasten och körkarlen från fortsatt användning åt kronan.",
      "preconditions": "Körkarlen vill sluta köra; {{expert}} kan stödja att hästarna lämnas kvar. Civila leverantörer riskerar beslag och uteblivna inkomster.",
      "alternatives": "Skydda körkarlen och hans hästar på förrådsgården, eller skydda civila laster och få körkarlar att avstå från fler transporter. Om soldaterna ändå tar djuren kan körkarlen föras i säkerhet.",
      "success": "Körkarlen kan lämna gården med sitt levebröd i behåll, eller föras i säkerhet och vittna för andra transportörer. Skyddet kan vinna transportörernas förtroende.",
      "failure": "Soldaterna kan ta hästarna eller lasten; körkarlen kan fortfarande föras i säkerhet och vittna.",
      "waiting": "Lasten avgår och kan undersökas vid tullbygget."
    },
    "Följa leveransen till tullbygget": {
      "title": "Följa leveransen till tullbygget",
      "goal": "Följer {{expert}} och leveransen för att undersöka vad det gemensamma bygget ska bli.",
      "requirements": "Undersök destinationen och jämför vad som faktiskt byggs med den förklaring soldaterna fått om gränsförsvar.",
      "preconditions": "{{expert}} kan följa lasten till bygget; om rollpersonerna väntar avgår lasten och kan undersökas där.",
      "alternatives": "Bybornas bruk av ängar, färjevägen, härskarnas samordning och tjänarnas vittnesmål kan ge andra belägg (se DEL 6).",
      "success": "Rollpersonerna kan se tullbygget och hur den föreslagna gränsen skär genom marken och färjevägen.",
      "failure": "Om lasten eller platsen inte undersöks är delningsplanen ännu inte belagd genom denna väg; transportörer och andra vittnen kan fortfarande sökas.",
      "waiting": "Lasten avgår och kan undersökas vid bygget."
    },
    "Samla soldater till vägran": {
      "title": "Samla soldater till vägran",
      "goal": "Samlar tillräckligt många soldater för att vägra delta så att kronornas styrkor inte kan hålla området och slutföra fördrivningen.",
      "requirements": "Pröva manskapets faktiska sammanhållning, tillgång till försörjning och befälens möjlighet att ersätta avhoppare. Ge varje grupp möjlighet att välja; en enda övertalning avgör inte hela hären.",
      "preconditions": "{{edrik}} kan vägra men inte befalla någon att följa honom. Mat, skydd och möjlighet att lämna insatsen gör beslutet möjligt även för soldater med familjer.",
      "alternatives": "En tillräcklig kollektiv vägran gör ockupationen ogenomförbar lokalt. Om för få vägrar kan rollpersonerna i stället ordna fri lejd och evakuera byborna.",
      "success": "Lojala soldater blir för få för att både bevaka byn och fortsätta fördrivningen; ockupationen blir ogenomförbar lokalt.",
      "failure": "Manskapet splittras och befälen kan fortsätta med dem som lyder; avhoppare kan fortfarande eskortera flyktingar.",
      "waiting": "Befälen får tid att ersätta tveksamma soldater."
    },
    "Säkra avhopp och fri lejd": {
      "title": "Säkra avhopp och fri lejd",
      "goal": "Får befälen att gå med på att soldater som lämnar tjänsten får fri lejd och ordnar transport bort från bevakningen.",
      "requirements": "Gör löftet om fri lejd trovärdigt; transportörerna måste kunna föra avhopparna förbi befälens bevakning och befälen måste avstå från att hindra avfärden.",
      "preconditions": "Soldater frågar om de kommer att gripas när de försöker ta sig hem. Civila transportörer erbjuder mat och plats på färder bort från området, men kan inte lova att kronan aldrig söker upp avhopparna.",
      "alternatives": "Om fri lejd inte kan säkras kan avhoppare ändå hjälpa till med evakuering och fortsatt motstånd.",
      "success": "Soldater som själva väljer att lämna kan få fri lejd och transport bort från insatsen.",
      "failure": "Om befälen inte avstår från att hindra avfärden kan transportörerna inte garantera en säker väg för avhopparna.",
      "waiting": "Befälen kan ersätta avhoppare; osäkerheten om hemtransport kvarstår."
    },
    "Förhandla om mark och passage": {
      "title": "Förhandla om mark och passage",
      "goal": "Får byarnas nyttjanderätt erkänd och säkrar fortsatt passage genom mynningen, med ersättning och gemensamma villkor.",
      "requirements": "Få fram en faktisk uppgörelse om jorden, passage, försörjning, ersättning och gemensamma avgifter; kontrollera att lokala samhällen kan bära och försvara villkoren.",
      "preconditions": "Byborna kan visa sitt bruk av ängar, diken och färja. Kronorna behöver spannmål, järn och vägar till hamnarna. Ombuden måste ha mandat för sina löften. Handelsmän och lokala grupper behövs för att hålla passage öppen.",
      "alternatives": "Pressa fram en offentlig uppgörelse i edshuset, förhandla vid tullbygget eller säkra färjan med frivilliga vakter och gemensamt beslutade avgifter. En lokal överenskommelse kan börja fungera även om en krona vägrar, men måste kunna försvaras och hantera framtida tvister.",
      "success": "Nyttjanderätten återlämnas eller erkänns enligt uppgörelsen; passage och eventuella avgifter följer av gemensamt beslut. En avgift får inte innebära att byarnas jord övergår till kronorna.",
      "failure": "Markanspråken består eller passagen förblir osäker; materiell motståndskraft kan ändå ge en lokal öppning.",
      "waiting": "Tullbygget fortsätter och fördrivningen kan genomföras medan ombuden söker andra villkor."
    },
    "Göra tullbygget för dyrt": {
      "title": "Göra tullbygget för dyrt",
      "goal": "Utnyttjar kronornas oenighet om kostnader och försörjning så att minst en krona omprövar sitt deltagande och bygget inte kan genomföras gemensamt.",
      "requirements": "Visa ombuden ett praktiskt alternativ som kostar mindre och säkra transportörernas vilja att sluta köra för det gemensamma företaget.",
      "preconditions": "Ombuden är oense om vem som ska betala vakterna och bergsrikets företrädare anser att hans krona får mindre nytta. Transportörer kan visa att järnet kan nå färjan utan tullspärren.",
      "alternatives": "Förhandla direkt med byborna och ombuden om mark, passage och gemensam uppgörelse.",
      "success": "Ett ombud kan begära att arbetet avbryts medan hans krona omprövar deltagandet; om företaget därmed blir för dyrt för de andra kan delningen inte genomföras gemensamt.",
      "failure": "Ombuden kan fortsätta trots oenigheten och bygget fortgår. Om mötet avbryts kan ombuden sökas enskilt.",
      "waiting": "Bygget fortsätter medan ombuden förhandlar vidare."
    },
    "Förnya de gamla ederna": {
      "title": "Förnya de gamla ederna",
      "goal": "Pressar alla tre härskare att personligen förnya sina offentliga eder och återupprätta den gamla magiska freden.",
      "requirements": "Få samtliga tre härskare att själva svära på nytt; en budbärare kan endast förmedla villkor och kan inte svära i härskarens ställe.",
      "preconditions": "Alla tre härskare måste närvara eller på annat sätt själva utföra förnyelsen i edshuset. Den politiska pressen måste vara tillräcklig för att de ska välja detta.",
      "alternatives": "Förhandla fram en offentlig uppgörelse som kronorna och lokala samhällen måste hålla utan magi.",
      "success": "Den gamla magiska freden återkommer, tillsammans med undersåtarnas ärftliga skyldigheter.",
      "failure": "Om en enda härskare inte personligen förnyar sin ed återupprättas inte den gamla gemensamma magiska freden; andra politiska och materiella vägar kvarstår.",
      "waiting": "Kronorna kan fortsätta fördrivningen och tullbygget; vittnenas uppgifter tvingar dem inte att ge efter."
    },
    "Hålla färjan öppen": {
      "title": "Hålla färjan öppen",
      "goal": "Ordnar frivilliga vakter vid färjeläget så att handelsvaror och människor kan färdas åt båda håll och bybor kan återvända.",
      "requirements": "Säkra faktisk vakthållning eller dess försörjning, pröva övergången med en verklig last och återvändande bybor, och se till att nyttjanderätten erkänns.",
      "preconditions": "Bybor och handelsmän erbjuder frivilliga vakter; färjan kan brukas av {{contact}}. Kronornas spärr saknar tillräcklig försörjning eller kan ännu förbigås.",
      "alternatives": "Erbjud kronorna en begränsad gemensamt beslutad passageavgift om de avstår anspråken på jorden.",
      "success": "Övergången hålls öppen, människor och varor passerar och bybor kan börja återvända. Detta ger en materiell seger; politisk uppgörelse kräver dessutom erkänd nyttjanderätt.",
      "failure": "Konkurrerande spärrar och fortsatt flykt kan bestå; en fungerande färja kan ändå bära en mindre fri zon.",
      "waiting": "Kronornas tullspärr kan stänga fler vägar genom mynningen och människor fortsätter att lämna sina hem."
    }
  },
  "c": {
    "Skydda väktarna": {
      "title": "Skydda väktarna",
      "goal": "Skyddar sjuka väktare och familjer från att föras tillbaka och hjälper dem att finna bostad, frivilligt arbete och mat.",
      "requirements": "Få befälet att godta {{elin}}s bedömning av vilka som inte klarar ett arbetspass, eller ordna en trygg flytt med familjernas hjälp. Kontrollera att mottagarnas bostäder och arbete verkligen finns och att de berörda själva godtar dem.",
      "preconditions": "{{elin}} kan beskriva skador och bedöma arbetsförmåga. {{contact}} och kollegerna kan berätta om tjänsten. Byföreträdare kan visa bostäder och hushåll som erbjuder arbete. Mottagande byar kan behöva mat eller annan ersättning.",
      "alternatives": "Stanna i vård med befälets medgivande, ordna trygg förflyttning, eller säkra nya bostäder och arbete hos byarna. Om några återförs kan andra ändå nå trygghet.",
      "success": "De väktare eller familjer som själva väljer att lämna får vård, skydd och ett verkligt mottagande. Lokal tvångsåterställning kan hindras så länge skyddet består.",
      "failure": "Några förs tillbaka eller mottagandet visar sig inte hålla; andra kan fortfarande få hjälp. Om förvaltaren vägrar kan familjer söka skydd hos {{elin}} och rollpersonerna vända sig till {{authority}}.",
      "waiting": "Några väktare förs till edshuset. Familjer kan skingras men deras hemorter är kända och de kan sökas upp senare."
    },
    "Återställa väktartjänsten": {
      "title": "Återställa väktartjänsten",
      "goal": "Hjälper en fulltalig, utbildad grupp att återuppta stationstjänsten så att den gamla förbindelsen börjar verka igen.",
      "requirements": "Skaffa tillträde, samla en fulltalig utbildad grupp och få den att faktiskt återuppta arbetet.",
      "preconditions": "{{contact}} eller kollegerna kan förklara rutinerna. {{tomas}} är inte färdigutbildad och kan inte ersätta en utbildad väktare. {{authority}} kan bidra med spannmål och vakter. Varje väktare måste själv medverka.",
      "alternatives": "En grupp som inte kan eller vill återvända kan skyddas, och vattenfördelningen kan ordnas genom reparation, driftperioder och ersättning.",
      "success": "Tjänsten återupptas; gamla vattenregler och fredseder börjar verka, men också den ärftliga tjänsten och belastningen återkommer.",
      "failure": "Om gruppen är ofullständig eller saknar utbildning förblir förbindelsen bruten. Praktisk samverkan och skyddad flytt kan ändå genomföras.",
      "waiting": "Försörjningskrisen och trycket på väktarna förvärras; ett akut matbehov kan göra återgång mer lockande."
    },
    "Reparera fördelningsverket": {
      "title": "Reparera fördelningsverket",
      "goal": "Säkrar virke, järn, arbetsfolk och arbetsfred så att {{expert}} kan reparera huvudluckan och förbättra den fysiska vattenfördelningen.",
      "requirements": "{{expert}} bekräftar att reparationen fungerar; berörda företrädare måste också enas om och hålla en fördelning av det vatten som faktiskt finns.",
      "preconditions": "Huvudluckan behöver nytt virke och järnbeslag. {{expert}} behöver material, arbetsfolk och skydd. {{authority}} kan bidra med spannmål och vakter; material kan komma genom handel mellan rikena.",
      "alternatives": "Tillfällig växeldrift är möjlig innan reparationen är klar. Om odlingen prioriteras kan ersättningsmalning och spannmålsleveranser kompensera kvarnfolk; vid motgångar kan mindre rännor och handkvarnar ge begränsad reserv.",
      "success": "Luckan fungerar och kan fördela flödet inom sina fysiska gränser. Reparation ensam löser inte motsättningen mellan full malning och full bevattning.",
      "failure": "En del av skörden eller malningen går förlorad. Mindre rännor och handkvarnar räddar delar av försörjningen, men konflikten kvarstår.",
      "waiting": "Väntan minskar skörden."
    },
    "Förhandla om vattenfördelning": {
      "title": "Förhandla om vattenfördelning",
      "goal": "Får odlare och kvarnfolk att enas om driftperioder eller en prioritering som håller inom verkets faktiska kapacitet.",
      "requirements": "Säkra accepterad fördelning och faktisk ersättning för förlorad produktion; företrädarna behöver kunna få sina grupper att följa villkoren utan förbannelse.",
      "preconditions": "Vattnet räcker inte till full malning och full bevattning samtidigt. Familjerna behöver mat. {{expert}} kan visa vad luckan klarar. {{authority}} kan bidra med spannmål och vakter.",
      "alternatives": "Reparera huvudluckan och växla mellan grupperna; prioritera odling och ordna malning på annat håll; eller använda begränsade mindre rännor och handkvarnar som reserv.",
      "success": "En fungerande fördelning och verklig ersättning gör att båda grupperna kan acceptera uppehåll och fortsätta arbeta tillsammans.",
      "failure": "Skörd eller malning går förlorad och konflikten kvarstår; mindre rännor och handkvarnar kan rädda en del.",
      "waiting": "Väntan minskar skörden och gör arbetet vid luckan farligare om odlarna själva försöker stänga den."
    },
    "Försörja väktarfamiljerna": {
      "title": "Försörja väktarfamiljerna",
      "goal": "Ordnar mat till väktare och familjer utan att deras försörjning görs beroende av ett löfte om tjänst.",
      "requirements": "Få spannmål eller annan tillfällig försörjning utdelad medan en praktisk lösning prövas.",
      "preconditions": "{{authority}} har mandat att ordna mat även som del av en annan uppgörelse. {{expert}} kan visa en möjlig växeldrift; om {{authority}} vägrar kan byarnas förråd och handel ge en mindre, tillfällig försörjning.",
      "alternatives": "Begär att spannmålet delas ut under prövningen av reparation och växeldrift; sök byarnas förråd och handel om {{authority}} vägrar.",
      "success": "Familjer och arbetare får mat oberoende av tjänsten, vilket gör det möjligt att pröva samtycke utan akut hunger.",
      "failure": "Tillgången till mat är fortfarande osäker och erbjudandet om återgång blir mer lockande.",
      "waiting": "{{authority}}s erbjudande blir mer lockande; väntan ändrar inte magins villkor."
    },
    "Pröva frivillig återgång": {
      "title": "Pröva frivillig återgång",
      "goal": "Hjälper vuxna som själva överväger tjänsten att undersöka vilken utbildning som krävs och vad arbetet kommer att kosta dem.",
      "requirements": "Säkerställ att deras val är uttryckligt och frivilligt och att de förstår tjänstens utbildningskrav, belastning och ärftliga följd innan de återbinder sig.",
      "preconditions": "Oberoende försörjning gör det möjligt att pröva samtycket utan akut hunger. Vuxna kan dra sig ur före återbindningen. {{tomas}} är inte färdigutbildad. En fulltalig utbildad grupp krävs för att återställa tjänsten.",
      "alternatives": "Hjälp dem som inte vill återvända att få mat, bostad och arbete; återgång är inte en förutsättning för att ersätta vatteninstitutionen.",
      "success": "De vuxna kan göra ett informerat eget val. Om de sedan faktiskt återupptar tjänsten gäller **Återställa väktartjänsten**.",
      "failure": "Om utbildning, kostnad eller frivillighet inte kan klarläggas sker ingen giltig återgång genom detta beslut; praktisk samverkan kvarstår.",
      "waiting": "Hungern ökar erbjudandets lockelse, men ändrar inte tjänstens magiska villkor."
    },
    "Förhandla om frivillig undervisning": {
      "title": "Förhandla om frivillig undervisning",
      "goal": "Får {{authority}} att offentligt erkänna väktarfamiljernas rätt att lämna tjänsten i utbyte mot praktisk undervisning som de frivilligt erbjuder.",
      "requirements": "Visa en trovärdig försörjningslösning genom {{expert}}s arbete och undervisning, samt säkra att mottagande byar verkligen kan erbjuda bostad och arbete.",
      "preconditions": "{{contact}} och andra väktare kan undervisa om flodens skötsel om de vill. {{authority}} kan dra tillbaka eskorten om han får en trovärdig lösning. Familjerna själva väljer var de bor och vilket arbete de tar.",
      "alternatives": "Följ familjerna till erbjudna hus och hushåll utan ett offentligt erkännande, eller sök skydd och mat hos andra byar.",
      "success": "{{authority}} drar tillbaka eskorten och familjerna får lämna tjänsten; undervisningen förblir frivillig.",
      "failure": "Om {{authority}} inte erkänner rätten kan flytten ändå skyddas, men återförandehotet och försörjningsfrågan består.",
      "waiting": "Familjerna väntar vid edshuset och eskorten kan föra dem tillbaka."
    },
    "Undersöka väktartjänsten": {
      "title": "Undersöka väktartjänsten",
      "goal": "Undersöker arbetsrummen och hör väktare för att förstå hur tjänsten fungerade, vad en återställning kräver och varför väktarna lämnade den.",
      "requirements": "Jämför flera väktares oberoende berättelser med de tomma stationerna och {{contact}}s demonstration av rutinerna.",
      "preconditions": "Rollpersonerna behöver tillträde till arbetsrummen och kontakt med {{contact}} eller tidigare kolleger. Om {{contact}} förs bort kan kollegerna fortfarande undervisa.",
      "alternatives": "Hör {{elin}} om skadorna och familjerna om den ärftliga tjänsten; dessa belägg visar tjänstens kostnad men ersätter inte en demonstration av rutinerna.",
      "success": "Rollpersonerna kan förstå kraven på en fulltalig utbildad grupp och att den gamla bindningen återkommer vid återställning.",
      "failure": "Tomma stationer ensamma bevisar inte avsikt; rollpersonerna kan söka vittnen i sjukstugan, hembyarna eller bland tidigare arbetskamrater.",
      "waiting": "Om {{contact}} förs bort kan kollegerna fortfarande undervisa, men säker återställning fördröjs."
    }
  }
};
