// Proper names in the prose resolve through the generated cards.
// Each format owns its section order and archetypes.
export const scenarioFormats = {
  epic: {
    label: 'Episk kris',
    sections: [
      {fields: ['opening','custom','sign','horizon'], patterns: {
        short:['{opening} {sign}','{sign} {opening}','{opening} {horizon}'],
        long:['{opening} {custom} {sign} {horizon}','{sign} {opening} {custom} {horizon}','{horizon} {opening} {sign} {custom}','{custom} {opening} {sign} {horizon}']
      }},
      {fields: ['secret','proof','direct'], patterns: {
        short:['{secret} {direct}','{direct} {secret}'],
        long:['{secret} {proof} {direct}','{proof} {secret} {direct}','{direct} {secret} {proof}']
      }},
      {fields: ['plan','limit','expertMotif'], patterns: {
        short:['{plan}','{expertMotif} {plan}','{plan} {limit}'],
        long:['{plan} {limit}','{limit} {plan}','{plan} {expertMotif} {limit}']
      }},
      {fields: ['expertRole','briefAssignment'], patterns: {
        short:['{expertRole}','{briefAssignment}'],
        long:['{expertRole} {briefAssignment}','{briefAssignment} {expertRole}']
      }},
      {fields: ['faction','shelter','danger','cover'], patterns: {
        short:['{faction} {shelter}','{shelter} {danger}','{faction} {danger}'],
        long:['{faction} {shelter} {cover} {danger}','{shelter} {danger} {faction}','{cover} {shelter} {faction} {danger}']
      }}
    ]
  },
  investigation: {
    label: 'Lokalt mysterium',
    sections: [
      {fields: ['sign', 'crisis', 'stakes', 'openingAlt'], patterns: {
        short: ['{sign}', '{crisis} {sign}', '{openingAlt}'],
        long: ['{sign} {crisis} {stakes}', '{crisis} {stakes} {sign}', '{openingAlt} {sign} {stakes}', '{stakes} {openingAlt}']
      }},
      {fields: ['cause', 'expert', 'opposition', 'causeAlt'], patterns: {
        short: ['{cause}', '{expert} {cause}', '{causeAlt}'],
        long: ['{cause} {expert} {opposition}', '{opposition} {expert} {cause}', '{causeAlt} {expert} {opposition}', '{opposition} {causeAlt} {expert}']
      }},
      {fields: ['proposal', 'direct', 'refuge'], patterns: {
        short: ['{proposal}', '{refuge} {proposal}'],
        long: ['{proposal} {direct} {refuge}', '{refuge} {direct} {proposal}']
      }}
    ]
  }
};

const node = (key, nameKind, feature, read, clue, challenge, {use, business, setting} = {}) =>
  ({key, nameKind, feature, read, clue, challenge, ...(use?{use}:{}), ...(business?{business}:{}), ...(setting?{setting}:{})});
const route = (sites, label, action, success, cost, setback, brief) =>
  ({sites, label, action, success, cost, setback, ...(brief?{brief}:{})});
const step = (trigger, consequence) => ({trigger, consequence});
const person = (key, label, profession, tags, need, goal, knowledge, pressure) =>
  ({key, label, profession, tags, need, goal, knowledge, pressure});

export const scenarioRealms = {
  human:{label:'Människor',ancestry:'Människa',floodTitle:'Flodmodern',hearth:'Asktronen',
    hearthDetail:'I lyktornas lock syns märken efter forna kröningar.'},
  orc:{label:'Orcher',ancestry:'Orc',floodTitle:'Vallväktaren',hearth:'Edsglöden',
    hearthDetail:'Varje rådslag har lämnat ett nytt märke på lyktornas handtag.'},
  elf:{label:'Alver',ancestry:'Alv',floodTitle:'Strömväktaren',hearth:'Gryningshärden',
    hearthDetail:'I de slocknade lyktornas glas har gryningsljuset fastnat som tunna strimmor.'},
  dwarf:{label:'Dvärgar',ancestry:'Dvärg',floodTitle:'Slussväktaren',hearth:'Stenfacklan',
    hearthDetail:'Lyktornas järnfötter står i gamla spår som huggits direkt i bänken.'}
};

export const scenarioStories = [
  {
    id: 'flood', format: 'epic', label: '{floodTitle} och den gemensamma kedjan', figures: ['protector','tideLord'], terrain: 'Kust', theme: 'Hjältedåd',
    playerLead: 'Om vattnet stiger över färjeläget kan hushållen bli avskurna. Ni kan hjälpa [guide] med överfarten, följa ljuden längs vallen eller gå till [site.refuge] där valljournalerna finns.',
    crisis: 'Vattnet som {protector} brukade hålla tillbaka går nu över vallarna kring [site.entry] vid varje högvatten.',
    openingAlt: 'Krönet vid [site.entry] var den sista torra vägen dit. Nu lämnar högvattnet tång på vägstenarna varje gång det går över, sedan {protector} försvann.',
    sign: 'Vid ebb hörs hovar inifrån den nedre brunnens stenvägg.',
    stakes: 'Om havet går över nästa vall översvämmas sädesmarken före höstskörden.',
    cause: '{protectorIntro} band {tideLordGenitive} tidvatten vid sin egen kedja under [site.focus] och blev själv kvar i järnet. Den bundna motparten härskar i djupet.',
    causeAlt: '{protectorIntro} använde sin egen kedja för att binda {tideLordGenitive} tidvatten. Nu sitter beskyddaren själv fast i låset under [site.focus].',
    direct: 'Kedjan går att hugga av. Då kommer {protector} fri och {tideLord} får tillbaka vårfloden i samma stund.',
    textDetails: {
      custom:'Vallvakterna följer vattenståndet på trappans skåror även i mörker.',
      proof:'Dykarnas mätningar finns på [site.refuge]. Vid [site.focus] visar skissen hur båda belastningarna löper genom samma kedja.'
    },
    proposals: [
      ['Räkna fram en ebb så djup att {protector} kan lösgöra sig medan {tideLord} fortfarande ligger bunden.', 'Den djupa ebben varar från det att den tredje skåran vid valltrappan ligger torr tills strömmen vänder.'],
      ['Öppna den länk som håller {protector} med vallbyggarnas nyckel.', 'Nyckeln måste ställas efter slitspåren i länken. Även om den låga valluckan är stängd går låset att nå från inspektionsgången i krönet.'],
      ['Öppna den gamla flodfåran så att en del av nästa flodvåg går förbi vallen.', 'Tre gårdar ligger i fåran. De måste utrymmas innan sidoluckan öppnas.']
    ],
    assignment: '[guide] ber er hjälpa de sista familjerna över och hitta en väg ned till kedjan innan nästa högvatten.',
    opposition: '[opponent] vill släppa lös {tideLord}. Den som lämnar in en fraktsedel vid vallen får räkna med att den blir läst.',
    refuge: 'Värden på [site.refuge] har plats för folk undan vattnet, men kärrljusen har börjat sväva över den sista torra vägen dit.',
    people: [
      person('guide','Vallens kontakt','färjevakt',['vägvisare','transport'],'Kan läsa strömmen och ordna överfart.','Vill hålla vägen öppen för flyktingarna.','Har hört två hjärtslag i samma länk under vallen.','Delar sin båt om gruppen hjälper de sista hushållen över.'),
      person('witness','Valljournalernas förvaltare','arkivarie',['historia','kunskap'],'Kan läsa gamla mätningar och vallbyggarnas anteckningar.','Vill öppna länken utan att vårfloden går fri.','Har både strömjournalerna och ritningen till länken.','Ger gruppen tillgång till journalerna om de flyttas från det stigande vattnet.'),
      person('opponent','Vattenvägens motpart','handelsombud',['inflytande','förhandling'],'Har tillgång till fraktsedlarna.','Vill släppa lös tidvattnet som kan göra de gamla kustlederna farbara igen.','Vet att den låga valluckan kan spärras med fraktens tunga packlårar.','Erbjuder två kärror och passage över krönet mot att få följa med till kedjan. Vid ett nej skickar ombudet bäraren att spärra den låga valluckan.')
    ],
    scenePeople: {entry:['guide'], refuge:['witness'], alternate:['opponent'], focus:['guide','witness']},
    sites: [
      node('entry','Ort','Samhälle på vallens insida.','Två familjer väntar vid en färja som redan ligger tungt i vattnet. Vattnet sjunker och blottar en strimma lera. Längre ned längs vallen lyfter en brunnslucka av sig själv.','Färjevakten visar med två slag på relingen hur ljuden under vallen följs åt och pekar ut [site.focus]. Valljournalerna har förts till [site.refuge].','Låt gruppen välja vad som får plats på färjan. Räddade hushåll kan bemanna vallkrönet.'),
      node('refuge','Värdshus','Tillfälligt skydd och arbetsplats för valljournalerna.','Blöta journalblad ligger på borden. Utanför rör sig ljus längs vägstenarna trots att vägen är avstängd.','Journalen säger att den djupa ebben börjar när den tredje skåran vid valltrappan ligger torr. En skiss visar att länken kan öppnas separat och anger var reservnyckeln finns vid [site.alternate].','Kärrljusen liknar ankommande färjelyktor. En lina mellan vägstenarna ger ett säkert sätt att leda in folk.',{business:{type:'inn',label:'Värdshus',setting:'trade'}}),
      node('alternate','Ruin','Valv med reservnyckeln och en kopia av vallbyggarnas ritning.','Ett hängskåp står öppet ovanför saltlinjen. På väggen syns en kedja ritad med två olika slags länkar.','I skåpet finns reservnyckeln. Ritningen visar tredje skåran vid valltrappan, den övre inspektionsgången och sidoluckan till den gamla flodfåran. Tre gårdar är markerade längs fåran.','[opponent] väntar här med bäraren och två kärror. Ombudet erbjuder att köra familjerna över krönet före högvattnet om gruppen släpper med ombudet ned till kedjan. Där tänker ombudet försöka kapa den om ingen håller vakt. Säger gruppen nej dras kärrorna tillbaka och bäraren skjuter packlårarna framför den låga luckan. Visa spåren från lårarna så att spelarna kan röja undan dem eller ta övre gången.'),
      node('focus','Ruin','Vallvalv med en låskammare, en låg lucka och en inspektionsgång i krönet.','Vattnet i trappan sjunker ett steg. Någon längre ner drar efter andan precis när ett andra slag hörs i järnet.','I låsets skiss löper två belastningar genom samma kedja. De två slagen hörs på varsin sida om låset. Skär gruppen av kedjan frigörs båda samtidigt. Slitspåren visar vilket håll reservnyckeln ska vridas åt.','Den låga luckan tömmer låskammaren under djup ebb. Om den blockeras ligger vattnet kvar runt {protector}. Inspektionsgången från krönet når nyckelhålet ovanför vattenlinjen så länge krönet håller.')
    ],
    routes: [
      route(['focus'],'Vänta in den djupa ebben','Läs av tredje skåran med stöd av journalen eller ritningen. Öppna den låga valluckan när skåran ligger torr och håll den öppen tills strömmen vänder.','{protector} får slack nog att ta sig fri. {tideLordGenitive} länk förblir spänd.','En gård kan behöva överges för att avvara folk vid luckan.','Om luckan blockeras, röj den medan vattnet faller eller ta reservnyckeln till inspektionsgången i krönet. När strömmen har vänt är ebbplanens tillfälle förbi.',[0,[['guide','Vattnets vändning syns först i den smala strömmen vid trappans fot.', 'stanna vid trappan och säga till när skåran ligger torr.'],['witness','Vattenståndet på varsin sida om vallen står på olika blad i journalen.', 'läsa bladen tillsammans och hitta rätt tillfälle.']]]),
      route(['alternate','focus'],'Hämta reservnyckeln','Ta nyckeln till [site.focus] via den låga trappan eller inspektionsgången från krönet. Ställ den efter slitspåren.','Låset kring {protector} öppnas och den andra länken håller.','Låset öppnas. Någon måste hålla i spärren vid låset tills den fria länken är avlastad.','Vid felvridning spricker länken och börjar ge efter. Faller vattnet ännu kan gruppen öppna luckan och byta till ebbplanen vid tredje skåran. Har strömmen vänt måste gruppen lämna kammaren och leda folk från vallen.',[1,[['witness','Låsets slitspår visar hur långt regeln har rört sig vid tidigare öppningar.', 'jämföra ritningen med slitspåren vid låset.'],['guide','Övre gången nås från krönet när den låga trappan blivit ofarbar.', 'visa vägen till det övre inspektionshålet.']]]),
      route(['focus'],'Kapa kedjan','Bryt kedjan i vallvalvet och var beredd på att hantera vårfloden.','{protector} blir fri och {tideLord} får tillbaka vårfloden i samma stund. [crisis.wave]','{protector} blir fri och {tideLord} får tillbaka vårfloden. Vågen bryter ett obemannat vallkrön och hushållen måste över med färjan eller upp på hög mark. [crisis.wave]','Kedjan håller. Gruppen kan försöka igen om vallvalvet ännu är åtkomligt eller lämna kammaren och rädda hushållen.'),
      route(['alternate'],'Led om flodvågen','Använd kartan vid nyckelvalvet för att utrymma de tre gårdarna. Öppna sedan sidoluckan vid fårans övre ände.','Fåran leder bort en del av nästa våg. Gruppen vinner tid vid kedjan.','En del av vågen leds bort, men det som blev kvar på de utrymda gårdarna hamnar under vatten.','Om luckan kärvar måste gruppen välja mellan att bemanna krönet och att flytta de sista hushållen.',[2,[['guide','Vatten som når den gamla fåran vänder vid vallen i stället för att gå genom byn.', 'leda gårdsfolket över den torra väg som fortfarande håller.'],['witness','Äldre kartor visar var fåran vek undan innan den nya vallen byggdes.', 'läsa kartan vid nyckelvalvet och märka ut sidoluckan.']]])
    ],
    clock: [
      step('Så länge vattnet faller och den tredje skåran fortfarande är våt.','Gruppen har tid att flytta folk, söka nyckeln eller röja den låga valluckan.'),
      step('När den tredje skåran ligger torr.','Den djupa ebben börjar. Med den låga valluckan öppen går det att frigöra {protector} medan den andra länken fortfarande håller.'),
      step('När strömmen vänder och skåran blir våt igen.','Den djupa ebben är över och den lägre vägen svämmar över. Färjan och det oskadade vallkrönet är vägarna bort.'),
      step('Om nästa högvatten når det obemannade krönet.','En sträcka ger vika. Flyktingarna måste bort innan gruppen arbetar vidare med kedjan.')
    ],
    followUp: 'Avgör vilka hushåll och förråd som hann undan, om {protector} är fri och om {tideLord} ännu är bunden.'
  },
  {
    id: 'hearth', format: 'epic', label: '{hearth} och nästa eld', figures: ['queen'], terrain: 'Stad', theme: 'Intrig',
    playerLead: 'Frosten är redan inne i husen där elden har slocknat. Rådet vill veta hur ni kan få härdarna att brinna igen före kvällens ringning. Ni kan tala med [regent] om kröningen, söka upp de sju orternas bud på [site.refuge] eller fråga vid verkstaden på [site.alternate] om de gamla härdstenarna.',
    hearthTowns: [
      'Vågskålen vid hamnen är samlingsplats. Väktaren tänder lyktan när lotsen drar den röda flaggan i topp.',
      'Isen har stängt färjeläget. Skicka signalen via vinterstigen och läs svaret från vakten på krönet.',
      'Vid byugnen har två hushåll föreslagit varsin väktare. Låt dem komma överens innan provsignalen.',
      'Det finns ett reservförråd med ved vid kvarnen. Ett bud kan få ut veden om härden först får en bekräftad väktare.',
      'Moln döljer stjärnorna från torget. En klockare vid den övre vallen kan se dem över takåsen.',
      'Spannmålskärran har fastnat utanför den norra porten. Dess kusk kan ta emot signalen om gruppen ordnar ett byte.',
      'Den gamla härden står i en tom verkstad. Sändebudet har nyckeln och vill se vilket tecken som gäller före ringningen.'
    ],
    dogs: [
      {count:3, action:'Två hundar bevakar vedstapeln medan den tredje följer budet längs staketet.', avoid:'Öppna bakdörren och led budet genom vedboden. Hundarna håller sig till vedstapeln om ingen närmar sig den.'},
      {count:4, action:'Flocken följer mjölskjutsarna till porten och drar i säckar som lämnas utanför.', avoid:'Bär in säckarna och kör en tom kärra genom den andra porten för att dra flocken åt motsatt håll.'},
      {count:5, action:'Flocken har lagt sig i lä vid grinden. En av hundarna varnar när någon försöker ta tag i grindhaspen.', avoid:'Låt någon locka flocken till en avskild plats med mat medan buden går ut från köket.'}
    ],
    crisis: 'Sedan den senaste kröningen i [site.entry] har glöden från {hearth} blivit för svag för att hålla rikets härdar vid liv.',
    openingAlt: 'Efter kröningen i [site.entry] väntade bagarna på att elden från {hearth} skulle få fart igen. Nu kallnar härdarna en efter en.',
    sign: 'Bakarna bryter loss halvgräddat bröd ur kalla ugnar medan frosten kryper genom portarnas beslag.',
    stakes: 'När landsvägen fryser fast återstår mjöl för nio dagar.',
    cause: 'Drottning {queen} tömde sin egen härd för att hålla bergspassen öppna under den stora kölden. Hon dog och kan inte längre förnya glöden.',
    causeAlt: 'Under den stora kölden hölls bergspassen öppna med den värme drottning {queen} tog ur sin egen härd. När härden tömdes dog hon. Glöden finns kvar i riket, men hon kan inte förnya den.',
    direct: 'Rådet kan kröna [regent] och överlämna elden. Då får den nya regenten även makt att släcka en olydig stads härdar.',
    textDetails: {
      custom:'Vid en kröning brukar orternas bud komma hem med glöd till sina härdar.',
      proof:'Rådets begravningsnotis berättar att drottningens egen härd var kall när dörren öppnades efter kölden.'
    },
    proposals: [
      ['Den äldsta eden låter sju lokala väktare förnya elden vid varsin härd.', 'Alla sju måste svära i samma ögonblick fast deras gryningsklockor ringer vid olika tider.'],
      ['En gammal brännstämpel kan få elden att förnya sig i tegel som städerna själva kan framställa.', 'Den sista kungliga glöden räcker till en bränning. Ugn och lera måste vara klara samtidigt.'],
      ['Sätt en täckt reservugn på en släde och för nödvärme till de orter vars härdar slocknat.', 'Kolbädden måste hålla till nästa härd. Ta den märkta vinterleden, där isen bär en lastad släde.']
    ],
    assignment: '[guide] ber er visa hur elden kan förnyas före nästa kröningsringning.',
    opposition: '[opponent] har lovat den sista glöden åt en egen kandidat och kontrollerar vad som lämnar förrådet.',
    refuge: 'Vid [site.refuge] går bud att skicka med bakarnas mjölskjutsar. Vedgården är utsatt sedan de vita hundarna tagit sig genom den yttre porten.',
    people: [
      person('guide','Rådets tidskunniga','tempelvakt',['historia','kunskap'],'Har tillgång till eden och kan samordna signaler.','Vill låta städerna välja sina egna väktare.','Vet hur en gemensam stjärnobservation kan ersätta de lokala klockorna.','Ber om löpare till härdar dit ordinarie bud inte längre tar sig.'),
      person('witness','Härdstenarnas granskare','arkivarie',['kunskap','historia'],'Har arbetat med de första kronugnarna och deras brännprotokoll.','Vill få fram en härdsten innan sista glöden slocknar.','Vet att rätt bränd lera lyser i brottytan efter att kolet slocknat.','Vill se ett prov från rätt lera före den enda bränningen.'),
      person('opponent','Tronkandidatens ombud','handelsombud',['inflytande','förhandling'],'Kan kalla till den ordinarie kröningen.','Vill få sin kandidat krönt före kvällens ringning.','Vet att kronans kvarvarande glöd finns i kröningslyktan.','Erbjuder omedelbar värme om gruppen stöder kröningen.'),
      person('regent','Blivande regent','regent',['inflytande','förhandling'],'Kan skjuta upp kröningen och offentligt förbinda sig vid villkor.','Vill få härdarna att brinna före nästa köldnatt.','Känner till rådets ed att lyda den som kontrollerar elden.','Går med på uppskov om ombuden visar att de kan ordna värme utan kronan.')
    ],
    scenePeople: {entry:['guide','opponent','regent'], refuge:['guide'], alternate:['witness'], focus:['opponent','regent']},
    sites: [
      node('entry','Ort','Rådets mötesplats där kröningen kan verkställas.','I en rad kröningslyktor brinner bara en. {hearthDetail} Ett bud från bagarna visar upp en degklump som frusit fast i träformen.','I samma akt finns rådets begravningsnotis om drottningens kalla härd och två protokoll. En avskrift av eden finns på [site.refuge]. Det andra protokollet beskriver teglet vid [site.alternate].','Gruppen får tala med [regent] före kröningen. Regenten kan skjuta upp ringningen om gruppen visar en fungerande lösning.'),
      node('refuge','Värdshus','Samlingspunkt för löpare och de sju härdarnas ombud.','På ett bord har ombuden märkt ut sina hemtrakter med mjölpåsar. Vita hundar har tagit sig in på vedgården.','Edens avskrift kräver att alla svär samtidigt. [guide] kan ange lokala stjärnlägen för samma tidpunkt.','Ordna en andra väg för löparna genom vedboden. Låt varje ombud bekräfta vem som faktiskt avlägger eden.',{business:{type:'inn',label:'Värdshus',setting:'trade'}}),
      node('alternate','Affär','Keramikverkstad med brännugn och provlera.','I ena halvan av rummet hänger kläder på tork. I den andra står ugnen laddad med två sorters tegel.','[witness] visar hur en flisa från varje prov kan läggas mot ett kol. Bara den rätta lyser kvar när kolet tas bort.','Stämpeln ligger här. Gruppen kan föra hit sista glöden eller bränna färre stenar vid kröningsplatsen. På gården står också en täckt reservugn som passar på släden.'),
      node('focus','Ort','Huvudhärden och platsen för den avslutande ringningen.','Klockaren håller handen om repet. Sändebuden tittar på lyktan och varandra.','Tre tomma oljehus visar hur lite tid glöden har kvar. Löparnas kvittenser talar om vilka härdar som är bemannade.','Gruppen kan invänta kvittenser, skydda lyktan under bränningen eller godta en kröning med ett förhandlat villkor.')
    ],
    routes: [
      route(['refuge','focus'],'Samordna eden','Få de sju orterna att utse väktare, ordna signalerna och invänta deras bekräftelser vid [site.focus].','Varje väktare kan förnya elden för sin del av riket.','Väntan kostar bränsle. Fördela det som finns till de mest utsatta härdarna.','Om en väktare saknas kan gruppen skjuta upp ringningen eller övergå till stämpeln.',[0,[['guide','Gryningsklockorna ringer olika tid på de sju orterna.', 'ge varje sändebud ett lokalt tecken för samma ögonblick.'],['witness','De ursprungliga härdarna känns igen på brännstämpeln i teglet.', 'visa vilka härdar som de nya väktarna ska svära vid.']]]),
      route(['alternate','focus'],'Bränn härdstenarna','Välj leran med ett prov och för den sista glöden till en klar ugn.','Städerna får härdstenar och kan bränna sina egna i nästa omgång.','En liten ugn räcker bara till några orter före nästa köldnatt.','Skadad ugn kan ersättas före bränningen. Om sista glöden slocknar krävs en ny tändkälla innan någon plan fungerar.',[1,[['witness','Rätt lera lyser i brottytan sedan kolet tagits bort.', 'pröva provflisorna före den enda bränningen.'],['guide','Budvägarna förbinder verkstaden med kröningslyktan.', 'samordna buden så att glöden kommer fram när ugnen är klar.']]]),
      route(['focus'],'Sätt en efterträdare på tronen','Krön [regent] och försök få offentliga löften om vem som får behålla elden.','Härdarna tänds i tid.','Den nya regenten får makt att släcka dem. Löftet behöver försvaras politiskt.','Vid en splittrad kröning kan gruppen ordna nödbränsle medan städerna förhandlar vidare.'),
      route(['alternate','refuge'],'Kör ut en härd på släde','Hämta reservugnen i verkstaden, ladda den med vanligt kol och följ vinterledens stakar till de närmaste härdarna.','De mest utsatta får nödvärme medan gruppen arbetar vidare med glöden från {hearth}.','Kolbädden räcker till den närmaste orten. De andra behöver vänta på nästa tur.','Om ugnen kyls kan kolen fyllas på i verkstaden. Avbryt om någon vill gena över omärkt is.',[2,[['witness','En tätad ugn tappar mindre värme mellan härdarna.', 'täta draget och visa kusken när det behövs mer kol.'],['guide','Vinterledens täta stakar markerar det ställe där släden fortfarande bär.', 'skicka en vägvisare före släden.']]])
    ],
    clock: [
      step('När sista mjölskjutsen fastnar i den frusna landsvägen.','Bodarna börjar ransonera. De härdar som ännu brinner får nya köer.'),
      step('Om kröningslyktan tillåts brinna ut.','Både ed och bränning måste vänta tills gruppen hittat en källa till den gamla elden.')
    ],
    followUp: 'Avgör vilka härdar som tändes i tid och vem som nu kontrollerar elden.'
  },
  {
    id: 'mountain', format: 'epic', label: 'Bergsväktaren och det brutna löftet', figures: ['mountainKeeper'], terrain: 'Ruin', theme: 'Intrig',
    playerLead: 'Tinget behöver få ner spannmålet före vintern. Ni kan tala med byarnas sändebud på [site.refuge] eller börja med att söka en farbar led genom berget vid [site.alternate].',
    crisis: 'Vinden har slutat bära vagnarna över ravinerna. Kornbodarna ovanför [site.entry] är fulla, medan slättens förråd töms.',
    openingAlt: 'På båda sidor om ravinerna vid [site.entry] står spannmålsvagnar och väntar. Ovanför broarna finns säden kvar i ladorna, men vinden som bar vagnarna över är borta.',
    sign: 'En mjölsäck faller genom plankorna på bron där en vindfana en gång höll hela lasten uppe.',
    stakes: 'Varje pass som stängs skär av ännu en del av slätten från spannmålet före vintern.',
    cause: 'Gruvorna bröt in i gravgångarna trots brotingets löfte. Bergsväktaren {mountainKeeper} drog undan vinden som bar broarna.',
    causeAlt: 'När gruvlaget stötte på gravgångarna fortsatte arbetet trots brotingets löfte. Bergsväktaren {mountainKeeper} svarade med att dra undan vinden från broarna.',
    direct: 'Tinget kan uppfylla löftet och få tillbaka vinden. Då måste tre byar utrymmas och hundratals gruvarbetare mister inkomsten inför vintern.',
    textDetails: {
      custom:'Så länge vindfanorna satt kvar kunde spannmålsvagnar köra hela vägen ner till slätten.',
      proof:'Vindfanan i tingets kista och gruvjournalen vid hästleden knyter arbetet vid gravgångarna till brofogdens arbetslag.'
    },
    proposals: [
      ['Ett nytt fördrag kan ge {mountainKeeper} rätt att besluta om vilka schakt som stängs och öppna broarna över skörden.', 'Väktaren kräver att de berörda invånarna svarar själva.'],
      ['En gammal hästled kan föra spannmålet genom åsen utan hjälp av vinden.', 'Raset i leden måste röjas utan att nya stenar faller ned i gravgångarna.'],
      ['Dra en lastlina mellan malmbanans torn och fira spannmålet över klyftan säck för säck.', 'Det västra tornet lutar. Linan måste fästas i berget innan en lastkorg får hissas ut.']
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
      node('entry','Ort','Vägknut med brotingets kista och de första väntande spannmålsvagnarna.','Den första kornvagnen står avlastad vid bron. En säck har spruckit och kornen blåser mot ravinkanten.','I tingets kista ligger en vindfana med gruvjärn invirat i tyget. Brofogdens stämpel pekar mot gruvjournalen. På samma lock finns budlistan till [site.refuge] och den gamla hästledens kartnummer.','Låt gruppen välja vem som ska få se järnet. Skyltarna visar [site.refuge] och stigen mot [site.alternate]. Strax intill bron finns malmbanans två lasttorn med lina och korg. Det västra lutar.'),
      node('refuge','Värdshus','Plats där byarnas och gruvlagens ombud kan mötas utanför tingets bevakning.','Getherdarna har knutit djuren bakom huset. Inne har varje ombud ställt en träbricka med sitt bomärke framför sig.','Ombuden har kopior av den gamla uppgörelsen och vet vilka schakt som ligger ovanpå gravarna. Ett tidigare gruvlag har märkt hästleden på baksidan av sin skiftlista.','Be ombuden säga vad de kan gå med på: vilka schakt kan stängas nu och vem försörjer arbetarna medan vägen öppnas?',{business:{type:'inn',label:'Värdshus',setting:'trade'}}),
      node('alternate','Berg','Hästled genom åsen med ett ras nära gravgångarna.','En järnring för dragdjur sitter kvar i väggen. Bakom raset syns två parallella hjulspår i golvet.','Skifferådern pekar ut vilka stenar som stöder taket. Gruvjournalen i en nisch visar när den förbjudna gången öppnades och av vilket arbetslag.','Prova vägen med en tom kärra först. Gruppen kan stötta taket, bära säckar i omgångar eller retirera till förhandlingsspåret.'),
      node('focus','Berg','Gravport där {mountainKeeper} tar emot de berördas svar.','Vinden drar i repen utanför porten. Bakom gallergrinden ligger murskärvor med samma märke som järnet i tingets kista.','{mountainKeeper} bekräftar både löftesbrottet och sitt villkor. Vid porten går det att stänga den öppnade gången provisoriskt medan ombuden svarar.','Väktaren lyssnar på dem som bor och arbetar här. Gruppen kan ordna deras vittnesmål, visa vad som redan stängts och be om tid för en första transport.')
    ],
    routes: [
      route(['refuge','focus'],'Förhandla om ett nytt löfte','Samla de berördas svar och ta ett fördrag till [site.focus].','Väktaren bär spannmålsfororna fram till skörden. Därefter gäller de villkor som träffats med byarna.','Tinget ger byarna inflytande och avstår från de schakt som väktaren pekar ut.','Vid nej kan gruppen be om passage för en enda leverans och sedan undersöka hästleden.',[0,[['guide','Byarnas ombud får svara innan något fördrag läggs fram.', 'samla dem vid [site.refuge].'],['witness','Kartnumren och brottytorna visar vilka schakt som faktiskt når gravarna.', 'visa ombuden var schakten ligger före överenskommelsen.']]]),
      route(['alternate'],'Öppna hästleden','Säkra taket med [witness] och prova leden med en tom kärra innan spannmålet förs in.','Spannmålet kommer fram medan broarna förblir stängda.','Leden tar mindre last åt gången. Gravarnas framtid måste fortfarande avgöras.','Om takstödet rör sig, dra ut laget. Låt gruppen förhandla om tillfällig passage eller bära mindre laster på utsidan.',[1,[['witness','Skifferådern visar vilka stenar som stöder taket vid raset.', 'säkra leden innan en tom kärra får prova den.'],['guide','Byarnas sändebud vet vilka arbetslag som fortfarande är kvar efter stängningen.', 'samla ett lag och ordna mottagare på slättsidan.']]]),
      route(['focus'],'Uppfyll det gamla löftet','Få tinget att stänga gruvorna och ordna utrymningen av den mark som ska fredas.','Vinden bär åter över broarna och gravgångarna lämnas i fred.','Tre byar och gruvlag behöver försörjning och bostad inför vintern.','Vid ett ofullständigt genomförande håller väktaren tillbaka vinden men talar om vilken återstående plats som bryter löftet.'),
      route(['entry'],'Fira över spannmålet','Hämta malmbanans lina vid bron, fäst den i berget intill det lutande tornet och prova med en tom korg.','Säckar kommer över medan broarna förblir stängda.','En del av säden kommer fram. Linan bär så lite åt gången att några förråd måste vänta.','Om förankringen rör sig, avbryt och ta in korgen. Hästleden eller en tillfällig uppgörelse återstår.',[2,[['witness','En infästning direkt i berget tar lasten från det lutande tornet.', 'bedöma fästet och se på när den tomma korgen provas.'],['guide','Lasttornen har kvar korgar även sedan malmbanan stängdes.', 'samla ett lag på var sida och ordna vem som tar emot säden.']]])
    ],
    clock: [
      step('När nästa snö stänger den öppna klövjestigen.','Små leveranser över stigen upphör. Fördela det spannmål som redan finns på slätten.'),
      step('Om tinande vatten flyttar bärstenen i hästleden innan den säkrats.','Kärror kan fortfarande inte användas. Väktarens villkor gäller som förut.')
    ],
    followUp: 'Avgör hur mycket spannmål som kom fram, vem som får bestämma över schakten och vilka överenskommelser som återstår.'
  },
  {
    id:'bell', format:'epic', label:'Genljudets portar', terrain:'Stad', theme:'Mysterium',
    playerLead:'Ni kan hjälpa [guide] att öppna den gamla stentrappan, tala med dem som sett en port byta väg eller gå till klocktornet vid [site.focus] före nästa ringning.',
    crisis:'Portarna vid [site.entry] byter väg när kvällsklockan får ett svar från något annat håll. Samma port har fört grannar till två olika gator.',
    openingAlt:'Från [site.entry] går nu en rak gata som ingen känner igen. Den dök upp när ett klockslag fick svar.',
    sign:'På en dörrkarm finns en kritlinje som fortsätter in i tegelväggen när dörren öppnas.',
    stakes:'Vid nästa dubbla slag kan kvällsmarknadens sista besökare bli kvar på fel sida om porten.',
    cause:'När den ordinarie kläppen togs ned satte rådet in en gammal reservkläpp. Dess ton sammanfaller med genljudet från valven. Två samtidiga slag får portarna att växla.',
    causeAlt:'Reservkläppen slår i samma ton som valven svarar med. Det är därför portarna leder fel.',
    direct:'Om tornets klocka stängs uteblir det andra slaget och portarna förblir på sin plats. Kvarteren mister samtidigt tornets brandlarm och väktarnas signal.',
    textDetails:{
      custom:'Tre närliggande kvarter brukar ställa sina kvällsvakter efter samma klocka.',
      proof:'Klockjournalen visar att portförskjutningarna började efter kläppbytet. De två kläpparnas olika anslag går att jämföra i provkammaren.'
    },
    proposals:[
      ['Öppna stentrappan utanför de växlande portarna och bemanna den som tillfällig väg mellan kvarteren.','Trappan är smal. Låt grupper mötas på vilplanen och använd vakter vid båda ändarna.'],
      ['Låt tornet och kvarterens klockor ringa växelvis tills de dubbla slagen bryts.','Två personer måste känna igen följden och kunna stoppa sin klocka om en signal kommer för tidigt.'],
      ['Sätt tillbaka den ordinarie kläppen och provring från kammaren innan någon går in i portarna.','Den gamla upphängningen behöver säkras. Provringningen får vänta tills de som testar har stängt de svajande portarna.']
    ],
    assignment:'[guide] ber er hålla vägarna öppna för dem som ska hem och hindra portarna från att byta väg igen.',
    opposition:'[opponent] vill behålla nycklarna till portarna eftersom väktarna får skulden om kvarteren skärs av.',
    refuge:'Klockjournalen och vittnena finns vid [site.refuge], där buden kan lämna uppgifter från kvarteren.',
    people:[
      person('guide','Kvarterens budledare','kurir',['transport','lokalkännedom'],'Känner vägarna mellan portarna och den gamla stentrappan.','Vill få folk hem genom den öppna trappan.','Vet vilka dörrar som har bytt gata och var stentrappan går upp mot torget.','Ordnar ledsagare om gruppen visar när nästa grupp får gå.'),
      person('witness','Klockjournalens förvaltare','arkivarie',['kunskap','historia'],'Kan läsa signalregistret och klockornas märkningar.','Vill ta reda på vilket dubbelslag som får portarna att växla.','Vet var reservanslagen, provklockorna och de äldre avtalen finns.','Lämnar ut gamla handlingar om gruppen ordnar en budväg till tornet.'),
      person('opponent','Portarnas tillsyningsman','tidigare vakt',['skydd','inflytande'],'Har nycklarna till kvarterens yttre grindar.','Vill behålla en säker samlingsväg för väktarna.','Vet vilka kvarter som saknar eget brandlarm.','Lånar ut portnyckeln om någon tar ansvar för ett ersättningslarm.')
    ],
    scenePeople:{entry:['guide'],refuge:['witness'],alternate:['witness'],focus:['opponent']},
    sites:[
      node('entry','Ort','Ett porttorg med två ordinarie gångportar och en äldre stentrappa mellan kvarteren.',
        'En marknadsvakt sträcker ut armen mot en port. På andra sidan av tröskeln syns samma lyktstolpe två gånger.',
        'När klockan slår hörs två slag på samma gång. Portens utsida blir kvar medan gatan där bakom växlar. Vittnena och klockjournalen finns vid [site.refuge].',
        'Visa vilka som väntar på att passera. Den gamla stentrappan löper ovanför portvalven och har inga trösklar som kan växla.',
        {setting:'trade'}),
      node('refuge','Värdshus','Samlingsplats med klockjournalen och bud från kvarteren.',
        'På bordet har buden lagt nycklarna i ordning efter när portarna växlade.',
        'Journalen ger samma tid för växlingarna och dubbelslagen. [witness] kan anvisa provkammaren vid [site.alternate] och vägen till tornet vid [site.focus].',
        'Låt buden jämföra vittnesmål från två kvarter. För sedan uppgifterna vidare medan den sydliga porten ännu står rätt.'),
      node('alternate','Affär','Klockverkstad med provkammare, filt, reservkläppar och tornets äldre ritningar.',
        'Två små provklockor hänger uppspända mot en filtvägg. På ställningen ligger en kläpp med nötta fästöron.',
        'Provklockorna kan ringas separat eller tillsammans. Den ordinarie tornkläppen finns kvar och två reservfästen hänger över bänken.',
        'Dämpa den ena provklockan och lyssna efter skillnaden. Låt [witness] jämföra provet med klockjournalen.',
        {business:{type:'smith',label:'Klockverkstad',setting:'mine'}}),
      node('focus','Ruin','Klocktorn med signalrep och ett äldre valv som återkastar klockans slag.',
        'I tornet håller en vakt i båda repen. Genljudet ur valvet kommer innan den stora klockan borde ha hunnit ringa ut.',
        'Från tornet går det att ge tecken till kvarterens ringare. En förstärkt landgång leder upp till kläppens upphängning.',
        'Förhandla om att hålla signalen, prova en förskjuten ringning eller stäng tornklockan och utse väktare med handklockor.',
        {setting:'trade'})
    ],
    routes:[
      route(['entry','refuge'],'Öppna stentrappan','Låt [guide] visa den gamla trappan. Bemanna ändarna och för folk över via vilplanen.',
        'Folk kan ta sig mellan kvarteren utan att passera de växlande portarna.',
        'En grupp i taget kommer fram. Skicka de mest brådskande buden först.',
        'Om det blir trängsel, stäng tillfälligt den nedre änden och töm ett vilplan åt gången.',
        [0,[['guide','Varje vilplan rymmer en grupp utan att blockera trappan.','ordna en väntplats innan någon börjar gå.'],['witness','Kartan visar var trappan når en gård som ligger ovanför portvalven.','märka ut rätt avsats i båda ändarna.']]]),
      route(['alternate','focus'],'Ring växelvis','Prova följden i verkstaden. Låt tornringaren ge kvarterens ringare ett synligt tecken innan nästa slag.',
        'Så länge följden hålls uppstår inga dubbelslag och portarna förblir stabila.',
        'Bara de bemannade kvarteren kan få fungerande signal medan andra måste lämna sina klockor tysta.',
        'Om en ringare kommer för tidigt, led folk via stentrappan medan följden görs om.',
        [1,[['guide','Bud kan se tornets signal från trappans övre vilplan.','sätta en hjälpare där signalen skyms av taken.'],['witness','Provklockorna visar hur långt mellan slagen ringarna behöver vänta.','göra ett prov innan torget öppnas.']]]),
      route(['alternate','focus'],'Sätt tillbaka den ordinarie kläppen','Hämta den ordinarie kläppen, montera ett nytt fäste och gör ett prov med portarna stängda.',
        'Anslaget upphör att sammanfalla med genljudet. Det ordinarie larmet kan användas igen.',
        'Portarna står stilla under provet, men ett kvarter får vänta med att öppna tills den nya upphängningen har inspekterats.',
        'Om fästet rör sig, lämna tornklockan tyst och använd växelvis ringning eller stentrappan tills det är säkrat.',
        [2,[['witness','Märkningen under fästörat visar vilken kläpp som hör till tornet.','kontrollera märkningen i verkstaden innan kläppen bärs upp.'],['guide','Kläppen går att bära upp via landgången vid tornet.','hålla trappan fri medan verkstadsfolket bär.']]]),
      route(['focus'],'Låt stora klockan tystna','Bind det stora signalrepet och placera vakter med handklockor vid de portar som fortfarande används.',
        'Det andra slaget uteblir och portarna växlar inte. Väktarna får sköta larmet kvarter för kvarter.',
        'Portarna håller, men några kvarter blir utan larm tills vakter kommer fram.',
        'Om vakterna inte släpper repet, håll stentrappan öppen och förhandla om ett ersättningslarm.')
    ],
    clock:[
      step('När kvällsklockan får sitt nästa samtidiga svar.','En bemannad port växlar. Ledsagare behöver leda folk tillbaka från nästa vilplan.'),
      step('Om dubbelslagen fortsätter efter att värdarna stängt kvarterens portar.','Buden kan bara komma fram via stentrappan tills ringningen ändras.')
    ],
    followUp:'Avgör vilka som kom hem, om portarna fortfarande växlar och vilken larmordning kvarteren har kvar.'
  },
  {
    id: 'ledger', format: 'investigation', label: 'Lasterna som försvinner ur boken', terrain: 'Stad', theme: 'Mysterium',
    playerLead: 'Bagarna behöver mjölet före kvällens utdelning. Ni kan följa hjulspåren mot [site.alternate] eller tala med kuskarna på [site.refuge].',
    crisis: 'Lastboken vid [site.entry] säger att säckarna kom fram. Bagarnas förråd står ändå tomma.',
    openingAlt: 'Vid vågen i [site.entry] räknar bagarna sina tomma säckställ medan lastboken anger att mjölet är utlämnat.',
    sign: 'Två kärror har samma leveransnummer och märken efter olika breda hjul.',
    stakes: 'Vid kvällens utdelning blir några hushåll utan mjöl om inget kommer tillbaka.',
    cause: '[opponent] byter lastsiffror och låter en andra kärra föra säckarna till [site.focus] inför en privat försäljning.',
    causeAlt: 'Varje gång [opponent] ändrar siffrorna i boken kan en annan kärra föra mjölet till [site.focus]. Där väntar en köpare som betalar ombudet privat.',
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
      node('alternate','Affär','Vågkontor med originalbok och bakdörr mot lastgården.','Bläcket på en siffra glänser ännu. Från bakdörren går breda hjulspår mot nästa gård.','Boken och reservkvittot visar när numret ändrades. I nästa bås står ett obrukat lastbrev med samma nummer och bokarens sigill.','Låt gruppen ta kopia, bjuda in en oberoende vägning eller följa hjulspåren innan nästa kärra hinner ut.',{business:{type:'warehouse',label:'Vågkontor',setting:'trade'}}),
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
