// Proper names in the prose resolve through the generated cards.
// Each format owns its section order and archetypes.
export const scenarioFormats = {
  epic: {
    label: 'Episk kris',
    sections: [
      {fields: ['crisis', 'sign', 'stakes'], patterns: {
        short: ['{crisis} {sign}', '{sign} {crisis}'],
        long: ['{crisis} {sign} {stakes}', '{sign} {crisis} {stakes}']
      }},
      {fields: ['cause', 'direct'], patterns: {
        short: ['{cause}', '{direct} {cause}'],
        long: ['{cause} {direct}', '{direct} {cause}']
      }},
      {fields: ['proposal', 'limit'], patterns: {
        short: ['{proposal}', '{limit} {proposal}'],
        long: ['{proposal} {limit}', '{limit} {proposal}']
      }},
      {fields: ['expert', 'assignment'], patterns: {
        short: ['{expert}', '{assignment}'],
        long: ['{expert} {assignment}', '{assignment} {expert}']
      }},
      {fields: ['opposition', 'refuge'], patterns: {
        short: ['{opposition}', '{refuge}'],
        long: ['{opposition} {refuge}', '{refuge} {opposition}']
      }}
    ]
  },
  investigation: {
    label: 'Lokalt mysterium',
    sections: [
      {fields: ['sign', 'crisis', 'stakes'], patterns: {
        short: ['{sign}', '{crisis} {sign}'],
        long: ['{sign} {crisis} {stakes}', '{crisis} {stakes} {sign}']
      }},
      {fields: ['cause', 'expert', 'opposition'], patterns: {
        short: ['{cause}', '{expert} {cause}'],
        long: ['{cause} {expert} {opposition}', '{opposition} {expert} {cause}']
      }},
      {fields: ['proposal', 'direct', 'refuge'], patterns: {
        short: ['{proposal}', '{refuge} {proposal}'],
        long: ['{proposal} {direct} {refuge}', '{refuge} {direct} {proposal}']
      }}
    ]
  }
};

const node = (key, nameKind, feature, read, clue, challenge) =>
  ({key, nameKind, feature, read, clue, challenge});
const route = (sites, label, action, success, cost, setback) =>
  ({sites, label, action, success, cost, setback});
const step = (trigger, consequence) => ({trigger, consequence});
const person = (key, label, profession, tags, need, goal, knowledge, pressure) =>
  ({key, label, profession, tags, need, goal, knowledge, pressure});

export const scenarioStories = [
  {
    id: 'flood', format: 'epic', label: 'Flodmodern och den gemensamma kedjan', figure: 'Flodmodern', terrain: 'Kust', theme: 'Hjältedåd',
    crisis: 'Vattnet som Flodmodern brukade hålla tillbaka stiger nu över vallarna kring [site.entry].',
    sign: 'Vid ebb hörs hovar inifrån den nedre brunnens stenvägg.',
    stakes: 'Om havet går över nästa vall översvämmas sädesmarken före höstskörden.',
    cause: 'Flodmodern band bottenkungens tidvatten vid sin egen kedja under [site.focus] och blev själv kvar i järnet.',
    direct: 'Kedjan går att hugga av. Då kommer Flodmodern fri och bottenkungen får tillbaka vårfloden i samma stund.',
    proposals: [
      ['Räkna fram en ebb så djup att Flodmodern kan lösgöra sig medan bottenkungen fortfarande ligger bunden.', 'Den extrema ebben kan bara infalla när havet och floden vänder samtidigt.'],
      ['Öppna den länk som håller Flodmodern med vallbyggarnas nyckel.', 'Nyckeln måste ställas efter slitspåren i länken. En felvridning kan spräcka den.']
    ],
    assignment: '[guide] ber er hjälpa de sista familjerna över och hitta en väg ned till kedjan innan nästa högvatten.',
    opposition: '[opponent] vill släppa lös bottenkungen. Den som lämnar in en fraktsedel vid vallen får räkna med att den blir läst.',
    refuge: 'Värden på [site.refuge] har plats för folk undan vattnet, men kärrljusen har börjat sväva över den sista torra vägen dit.',
    people: [
      person('guide','Vallens kontakt','färjevakt',['vägvisare','transport'],'Kan läsa strömmen och ordna överfart.','Vill hålla vägen öppen för flyktingarna.','Har hört två hjärtslag i samma länk under vallen.','Delar sin båt om gruppen hjälper de sista hushållen över.'),
      person('witness','Valljournalernas förvaltare','arkivarie',['historia','kunskap'],'Kan läsa gamla mätningar och vallbyggarnas anteckningar.','Vill öppna länken utan att vårfloden går fri.','Har både strömjournalerna och ritningen till länken.','Ger gruppen tillgång till journalerna om de flyttas från det stigande vattnet.'),
      person('opponent','Vattenvägens motpart','handelsombud',['inflytande','förhandling'],'Har tillgång till fraktsedlarna.','Vill öppna vallen så att de gamla kustlederna blir farbara igen.','Vet vilken last som förts mot vallen, och när.','Styr om transporten om gruppens plan blir känd.')
    ],
    scenePeople: {entry:['guide'], refuge:['witness'], alternate:['opponent'], focus:['guide','witness']},
    sites: [
      node('entry','Ort','Samhälle på vallens insida.','Två familjer väntar vid en färja som redan ligger tungt i vattnet. Längre ned längs vallen lyfter en brunnslucka av sig själv.','Färjevakten visar med två slag på relingen hur ljuden under vallen följs åt och pekar ut [site.focus]. Valljournalerna har förts till [site.refuge].','Låt gruppen välja vad som får plats på färjan. Räddade hushåll kan bemanna vallkrönet.'),
      node('refuge','Värdshus','Tillfälligt skydd och arbetsplats för valljournalerna.','Blöta journalblad ligger på borden. Utanför rör sig ljus längs vägstenarna trots att vägen är avstängd.','Dykarnas mätningar ger tidpunkten för den djupa ebben. En skiss märkt med samma vallnummer visar att länken kan öppnas separat och anger var reservnyckeln finns vid [site.alternate].','Kärrljusen liknar ankommande färjelyktor. En lina mellan vägstenarna ger ett säkert sätt att leda in folk.'),
      node('alternate','Ruin','Valv med reservnyckeln och en kopia av vallbyggarnas ritning.','Ett hängskåp står öppet ovanför saltlinjen. På väggen syns en kedja ritad med två olika slags länkar.','I skåpet finns reservnyckeln. Ritningen visar också märket för lägsta ebb. Gruppen kan alltså hitta båda vägarna härifrån.','Fraktombudet [opponent] kan ha skickat dit en bärare. Det går att komma överens med bäraren om trygg passage för familjerna.'),
      node('focus','Ruin','Vallvalv där den gemensamma kedjan går genom ett separat lås.','Vattnet i trappan sjunker ett steg. Någon längre ner drar efter andan precis när ett andra slag hörs i järnet.','Två olika slag i järnet bekräftar att en kapad kedja frigör båda. Slitspåren visar vilket håll reservnyckeln ska vridas åt.','Gruppen kan använda lågvatten, öppna låset eller prioritera en evakuering innan någon rör kedjan.')
    ],
    routes: [
      route(['focus'],'Vänta in den djupa ebben','Läs tidpunkten ur journalen och håll trappan öppen tills havet och floden vänder.','Flodmodern får slack nog att ta sig fri. Bottenkungens länk förblir spänd.','En gård kan behöva överges för att avvara folk vid luckan.','Om luckan blockeras kan gruppen retirera och gå till reservnyckeln.'),
      route(['alternate','focus'],'Hämta reservnyckeln','Ta nyckeln till [site.focus] och ställ den efter slitspåren.','Låset kring Flodmodern öppnas och den andra länken håller.','Någon måste bli kvar vid luckan tills kedjan är avlastad.','Om länken spricker börjar den ge efter. Byt till ebbplanen om tiden finns, eller led folk från vallen.'),
      route(['focus'],'Kapa kedjan','Bryt kedjan i vallvalvet och var beredd på att hantera vårfloden.','Flodmodern är fri och kan börja hålla tillbaka nästa våg.','Bottenkungens första våg är redan på väg mot sädesmarken.','Viker krönet kan gruppen fortfarande hålla överfarten öppen och rädda hushållen.')
    ],
    clock: [
      step('När ebb övergår i flod nästa gång.','Den lägre vägen svämmas över. Färjan eller vallkrönet återstår.'),
      step('Om nästa högvatten når det obemannade krönet.','En sträcka ger vika. Flyktingarna måste bort innan gruppen arbetar vidare med kedjan.')
    ],
    followUp: 'Avgör vilka hushåll och förråd som hann undan, om Flodmodern är fri och om bottenkungen ännu är bunden.'
  },
  {
    id: 'hearth', format: 'epic', label: 'Asktronen och nästa eld', figure: 'Drottningen', terrain: 'Stad', theme: 'Intrig',
    crisis: 'Vid den senaste kröningen i [site.entry] fick den nya regenten rida hem utan en glöd från Asktronen.',
    sign: 'Bakarna bryter loss halvgräddat bröd ur kalla ugnar medan frosten kryper genom portarnas beslag.',
    stakes: 'När landsvägen fryser fast återstår mjöl för nio dagar.',
    cause: 'Drottningen tömde sin egen härd för att hålla bergspassen öppna under den stora kölden. Hon dog och kan inte längre förnya glöden.',
    direct: 'Rådet kan ge en krönt efterträdare elden. Den efterträdaren får då också makt att släcka en olydig stads härdar.',
    proposals: [
      ['Den äldsta eden låter sju lokala väktare förnya elden vid varsin härd.', 'Alla sju måste svära i samma ögonblick fast deras gryningsklockor ringer vid olika tider.'],
      ['En gammal brännstämpel kan få elden att förnya sig i tegel som städerna själva kan framställa.', 'Den sista kungliga glöden räcker till en bränning. Ugn och lera måste vara klara samtidigt.']
    ],
    assignment: '[guide] ber er visa hur elden kan förnyas före nästa kröningsringning.',
    opposition: '[opponent] har lovat den sista glöden åt en egen kandidat och kontrollerar vad som lämnar förrådet.',
    refuge: 'Vid [site.refuge] går bud att skicka med bakarnas mjölskjutsar. Vedgården är utsatt sedan de vita hundarna tagit sig genom den yttre porten.',
    people: [
      person('guide','Rådets tidskunniga','tempelvakt',['historia','kunskap'],'Har tillgång till eden och kan samordna signaler.','Vill låta städerna välja sina egna väktare.','Vet hur en gemensam stjärnobservation kan ersätta de lokala klockorna.','Ber om löpare till härdar dit ordinarie bud inte längre tar sig.'),
      person('witness','Härdstenarnas granskare','arkivarie',['kunskap','historia'],'Har arbetat med de första kronugnarna och deras brännprotokoll.','Vill få fram en härdsten innan sista glöden slocknar.','Vet att rätt bränd lera lyser i brottytan efter att kolet slocknat.','Vill se ett prov från rätt lera före den enda bränningen.'),
      person('opponent','Tronkandidatens ombud','handelsombud',['inflytande','förhandling'],'Kan kalla till den ordinarie kröningen.','Vill att den egna kandidaten får makt över härdarna.','Vet att kronans kvarvarande glöd finns i kröningslyktan.','Erbjuder omedelbar värme om gruppen stöder kröningen.')
    ],
    scenePeople: {entry:['opponent'], refuge:['guide'], alternate:['witness'], focus:['opponent']},
    sites: [
      node('entry','Ort','Rådets mötesplats där kröningen kan verkställas.','I en rad kröningslyktor brinner bara en. Ett bud från bagarna visar upp en degklump som frusit fast i träformen.','Två protokoll ligger i samma akt. Det ena gäller sju härdar och finns i avskrift på [site.refuge]. Det andra beskriver ett tegelprov vid [site.alternate].','Gruppen får tala med arvingens ombud före kröningen. Ombudet kan skjuta upp ringningen om gruppen visar en fungerande lösning.'),
      node('refuge','Värdshus','Samlingspunkt för löpare och de sju härdarnas ombud.','På ett bord har ombuden märkt ut sina hemtrakter med mjölpåsar. Utanför går hundar fram och tillbaka längs vedgården.','Edens avskrift kräver att alla svär samtidigt. [guide] kan ange lokala stjärnlägen för samma tidpunkt.','Ordna en andra väg för löparna genom vedboden. Låt varje ombud bekräfta vem som faktiskt avlägger eden.'),
      node('alternate','Affär','Keramikverkstad med brännugn och provlera.','I ena halvan av rummet hänger kläder på tork. I den andra står ugnen laddad med två sorters tegel.','[witness] visar hur en flisa från varje prov kan läggas mot ett kol. Bara den rätta lyser kvar när kolet tas bort.','Stämpeln ligger här. Gruppen kan föra hit sista glöden eller flytta försöket till kröningsplatsens mindre ugn med färre stenar.'),
      node('focus','Ort','Huvudhärden och platsen för den avslutande ringningen.','Klockaren håller handen om repet. Sändebuden tittar på lyktan och varandra.','Tre tomma oljehus visar hur lite tid glöden har kvar. Löparnas kvittenser talar om vilka härdar som är bemannade.','Gruppen kan invänta kvittenser, skydda lyktan under bränningen eller godta en kröning med ett förhandlat villkor.')
    ],
    routes: [
      route(['refuge','focus'],'Samordna eden','Få de sju orterna att utse väktare, ordna signalerna och invänta deras bekräftelser vid [site.focus].','Varje väktare kan förnya elden för sin del av riket.','Väntan kostar bränsle. Fördela det som finns till de mest utsatta härdarna.','Om en väktare saknas kan gruppen skjuta upp ringningen eller övergå till stämpeln.'),
      route(['alternate','focus'],'Bränn härdstenarna','Välj leran med ett prov och för den sista glöden till en klar ugn.','Städerna får härdstenar och kan bränna sina egna i nästa omgång.','En liten ugn räcker bara till några orter före nästa köldnatt.','Skadad ugn kan ersättas före bränningen. Om sista glöden slocknar krävs en ny tändkälla innan någon plan fungerar.'),
      route(['focus'],'Sätt en efterträdare på tronen','Låt kröningen ske och försök få offentliga löften om vem som får behålla elden.','Härdarna tänds i tid.','Den nya regenten får makt att släcka dem. Löftet behöver försvaras politiskt.','Vid en splittrad kröning kan gruppen ordna nödbränsle medan städerna förhandlar vidare.')
    ],
    clock: [
      step('När sista mjölskjutsen fastnar i den frusna landsvägen.','Bodarna börjar ransonera. De härdar som ännu brinner får nya köer.'),
      step('Om kröningslyktan tillåts brinna ut.','Både ed och bränning måste vänta tills gruppen hittat en källa till den gamla elden.')
    ],
    followUp: 'Avgör vilka härdar som tändes i tid och vem som nu kontrollerar elden.'
  },
  {
    id: 'mountain', format: 'epic', label: 'Bergsväktaren och det brutna löftet', figure: 'Bergsväktaren', terrain: 'Ruin', theme: 'Intrig',
    crisis: 'Vinden har slutat bära vagnarna över ravinerna. Kornbodarna ovanför [site.entry] är fulla, medan slättens förråd töms.',
    sign: 'En mjölsäck faller genom plankorna på bron där en vindfana en gång höll hela lasten uppe.',
    stakes: 'Varje pass som stängs skär av ännu en del av slätten från spannmålet före vintern.',
    cause: 'Gruvorna bröt in i gravgångarna trots brotingets löfte. Bergsväktaren drog undan vinden som bar broarna.',
    direct: 'Tinget kan uppfylla löftet och få tillbaka vinden. Då måste tre byar utrymmas och hundratals gruvarbetare mister inkomsten inför vintern.',
    proposals: [
      ['Ett nytt fördrag kan ge Bergsväktaren beslut över vilka schakt som stängs och öppna broarna över skörden.', 'Väktaren kräver att de berörda invånarna svarar själva.'],
      ['En gammal hästled kan föra spannmålet genom åsen utan hjälp av vinden.', 'Raset i leden måste röjas utan att nya stenar faller ned i gravgångarna.']
    ],
    assignment: 'Körkarlarna ber er hitta en väg för spannmålet innan vintern stänger det sista passet.',
    opposition: '[opponent] har andelar i schakten och kan stoppa tingets brev vid vägposten.',
    refuge: 'Ombuden samlas på [site.refuge], dit tingets kurirer kan ta sig utan att gå förbi vägposten.',
    people: [
      person('guide','Byarnas medlare','handelsombud',['förhandling','kontakter'],'Kan samla sändebud från berget.','Vill låta byarna själva svara på fördraget.','Vet vilka hushåll som förlorar mark vid den gamla uppgörelsen.','Går vidare först när både gruvlagen och byarna fått tala.'),
      person('witness','Vägvisare genom raset','stigfinnare',['vägvisare','lokalkännedom'],'Har säkrat rasade gruvorter och kan läsa brottytorna.','Vill få fram en första kärra genom berget.','Vet vilken skifferyta som visar om pelaren framför raset bär taket.','Kräver en tydlig reträttväg innan någon börjar röja.'),
      person('opponent','Gruvägarnas ombud','handelsombud',['inflytande','förhandling'],'Kan hålla kvar tingets bud och arbetslag.','Vill skydda gruvornas rätt till berget.','Vet vilka ägare som beordrade arbetet vid gravgångarna.','Släpper buden om gruppen visar hur arbetarna får lön under ett stopp.')
    ],
    scenePeople: {entry:['opponent'], refuge:['guide'], alternate:['witness'], focus:[]},
    sites: [
      node('entry','Ort','Vägknut med brotingets kista och de första väntande spannmålsvagnarna.','Den första kornvagnen står avlastad vid bron. En säck har spruckit och kornen blåser mot ravinkanten.','I tingets kista ligger en vindfana med gruvjärn invirat i tyget. Brofogdens stämpel pekar mot gruvjournalen. På samma lock finns budlistan till [site.refuge] och den gamla hästledens kartnummer.','Låt gruppen välja vem som ska få se järnet. Skyltarna vid vägarna visar [site.refuge] och stigen mot [site.alternate].'),
      node('refuge','Värdshus','Plats där byarnas och gruvlagens ombud kan mötas utanför tingets bevakning.','Getherdarna har knutit djuren bakom huset. Inne har varje ombud ställt en träbricka med sitt bomärke framför sig.','Ombuden har kopior av den gamla uppgörelsen och vet vilka schakt som ligger ovanpå gravarna. Ett tidigare gruvlag har märkt hästleden på baksidan av sin skiftlista.','Be ombuden säga vad de kan gå med på: vilka schakt kan stängas nu och vem försörjer arbetarna medan vägen öppnas?'),
      node('alternate','Berg','Hästled genom åsen med ett ras nära gravgångarna.','En järnring för dragdjur sitter kvar i väggen. Bakom raset syns två parallella hjulspår i golvet.','Skifferådern pekar ut vilka stenar som stöder taket. Gruvjournalen i en nisch visar när den förbjudna gången öppnades och av vilket arbetslag.','Prova vägen med en tom kärra först. Gruppen kan stötta taket, bära säckar i omgångar eller retirera till förhandlingsspåret.'),
      node('focus','Berg','Gravport där Bergsväktaren tar emot de berördas svar.','Vinden drar i repen utanför porten. Bakom gallergrinden ligger murskärvor med samma märke som järnet i tingets kista.','Bergsväktaren bekräftar både löftesbrottet och sitt villkor. Vid porten går det att stänga den öppnade gången provisoriskt medan ombuden svarar.','Väktaren lyssnar på dem som bor och arbetar här. Gruppen kan ordna deras vittnesmål, visa vad som redan stängts och be om tid för en första transport.')
    ],
    routes: [
      route(['refuge','focus'],'Förhandla om ett nytt löfte','Samla de berördas svar och ta ett fördrag till [site.focus].','Väktaren bär spannmålsfororna fram till skörden. Därefter gäller de villkor som träffats med byarna.','Tinget ger byarna inflytande och avstår från de schakt som väktaren pekar ut.','Vid nej kan gruppen be om passage för en enda leverans och sedan undersöka hästleden.'),
      route(['alternate'],'Öppna hästleden','Säkra taket med [witness] och prova leden med en tom kärra innan spannmålet förs in.','Spannmålet kommer fram medan broarna förblir stängda.','Leden tar mindre last åt gången. Gravarnas framtid måste fortfarande avgöras.','Om takstödet rör sig, dra ut laget. Låt gruppen förhandla om tillfällig passage eller bära mindre laster på utsidan.'),
      route(['focus'],'Uppfyll det gamla löftet','Få tinget att stänga gruvorna och ordna utrymningen av den mark som ska fredas.','Vinden bär åter över broarna och gravgångarna lämnas i fred.','Tre byar och gruvlag behöver försörjning och bostad inför vintern.','Vid ett ofullständigt genomförande håller väktaren tillbaka vinden men talar om vilken återstående plats som bryter löftet.')
    ],
    clock: [
      step('När nästa snö stänger den öppna klövjestigen.','Små leveranser över stigen upphör. Fördela det spannmål som redan finns på slätten.'),
      step('Om tinande vatten flyttar bärstenen i hästleden innan den säkrats.','Kärror kan fortfarande inte användas. Väktarens villkor gäller som förut.')
    ],
    followUp: 'Avgör hur mycket spannmål som kom fram, vem som får bestämma över schakten och vilka överenskommelser som återstår.'
  },
  {
    id: 'ledger', format: 'investigation', label: 'Lasterna som försvinner ur boken', terrain: 'Stad', theme: 'Mysterium',
    crisis: 'Lastboken vid [site.entry] säger att säckarna kom fram. Bagarnas förråd står ändå tomma.',
    sign: 'Två kärror har samma leveransnummer och märken efter olika breda hjul.',
    stakes: 'Vid kvällens utdelning blir några hushåll utan mjöl om inget kommer tillbaka.',
    cause: '[opponent] byter lastsiffror och låter en andra kärra föra säckarna till [site.focus] inför en privat försäljning.',
    direct: 'Gruppen kan återföra säckarna direkt. Dubbelbokningen går att upprepa så länge kontrollen består.',
    proposals: [
      ['Följ hjulspåren och hitta lasten innan den lämnar gården.', 'På gården väntar redan nästa kusk.'],
      ['Jämför vågkvittona med originalboken och få bagarna att hålla kvar nästa kärra.', 'Visa vem som ändrade bokningen med båda daterade kvittona.']
    ],
    assignment: '[guide] ber er hitta de saknade säckarna före kvällsutdelningen.',
    opposition: '[opponent] vill ha betalt innan bagarna hinner jämföra sina kvitton.',
    refuge: 'Kuskarna byter hästar vid [site.refuge]. Där ligger reservkvittot kvar även om originalboken flyttas.',
    people: [
      person('guide','Bagarnas ombud','handelsombud',['kontakter','förhandling'],'Kan samla mottagare och låta dem jämföra kvitton.','Vill få tillbaka mjölet före utdelningen.','Vet vilken tid vågen stod tom trots att boken visar en lastning.','Erbjuder ett gemensamt vittnesmål om kuskarna slipper bära hela skulden.'),
      person('witness','Kvittonas kurir','kurir',['transport','lokalkännedom'],'Har burit kopior mellan vågen och kuskarna.','Vill visa att numret ändrades efter lastningen.','Vet vid vilken gård den andra kärran hämtade säckarna.','Ber gruppen följa med om ombudet kommer och kräver tillbaka kvittot.'),
      person('opponent','Lastbokaren','handelsombud',['inflytande','hemligheter'],'Kan boka om transporten och kalla fram en andra kusk.','Vill sälja mjölet i eget namn.','Vet var säckarna ligger och vem som väntar på dem.','Lämnar ifrån sig lasten om gruppen stoppar köpet, men försöker behålla originalboken.')
    ],
    scenePeople: {entry:['guide'], refuge:['witness'], alternate:[], focus:['opponent']},
    sites: [
      node('entry','Ort','Utdelningsplats där tomma kärror kommer in bredvid leveransboken.','Den första kärran rullar fram till vågen. En bagare lyfter på duken över ett tomt flak.','En tom kärra har samma nummer som en full. Vittnet pekar mot [site.refuge]. De breda spåren går mot [site.alternate].','Visa numren så snart gruppen tittar på kärrorna. Låt bagarna låna ut en tom kärra för återtransporten.'),
      node('refuge','Värdshus','Hästbyte med sparade kvitton och väntande kuskar.','En kusk slår lera från hjulen. Under bänken ligger ett vikt kvitto med en sträng mjöl fast i vecket.','Kopians ursprungliga vikt och tid går att jämföra med originalet vid [site.alternate]. En kusk kan också peka ut lastgården vid [site.focus].','Om bokaren hämtar kvittot kan vittnet läsa upp vikten och tidpunkten ur eget budhäfte.'),
      node('alternate','Affär','Vågkontor med originalbok och bakdörr mot lastgården.','Bläcket på en siffra glänser ännu. Från bakdörren går breda hjulspår mot nästa gård.','Boken och reservkvittot visar när numret ändrades. I nästa bås står ett obrukat lastbrev med samma nummer och bokarens sigill.','Låt gruppen ta kopia, bjuda in en oberoende vägning eller följa hjulspåren innan nästa kärra hinner ut.'),
      node('focus','Ort','Lastgård med mjölet och den väntande försäljningen.','Säckar står bakom en presenning. En köpare går runt stapeln och sticker in handen för att känna på en knut.','Inuti knutarna sitter bagarnas leveransbrickor. De knyter lasten till det tomma flaket även om kvittot är borta.','Bokaren vill ha betalt. Köparen kan backa när brickorna visas och kusken går att anlita för återtransport.')
    ],
    routes: [
      route(['focus'],'Ta tillbaka mjölet','Följ spåren och visa köparen vars leveransbrickor som sitter i säckarna.','Säckarna kan köras till bagarna före utdelningen.','Bokaren kan fortsätta ändra nästa last om kontrollen lämnas utan åtgärd.','Om köparen hinner gå kan den namngivna lastbokaren fortfarande avkrävas en leverans till nästa utdelning.'),
      route(['alternate'],'Stoppa dubbelbokningen','Lägg fram kvitton och original vid en oberoende vägning med bagarna som vittnen.','Bokarens ändringar upptäcks. Bagarna tar gemensamt över kontrollen av nästa leverans.','Mjölet kan hinna lämna gården om ingen samtidigt följer kärran.','Saknas originalet går det att bygga fallet på reservkvittot, den tomma kärrans nummer och brickorna i säckarna.')
    ],
    clock: [
      step('När köparens kusk lämnar lastgården med säckarna.','Utdelningen måste skjutas upp eller täckas genom lån från grannarna.')
    ],
    followUp: 'Avgör vilka som fick mjöl och vem som kontrollerar nästa leverans.'
  }
];
