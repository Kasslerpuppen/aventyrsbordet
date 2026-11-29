import {conflictPatterns as originalPatterns, playStructures as originalStructures, focusProfiles as originalFocuses} from './modular-content-v1.js';

// The first edition remains immutable. This edition adds relationships and
// affordances, with compatibility rules instead of an all-purpose story slot.
export const contentVersion = 2;
export const conflictPatterns = [
  {...originalPatterns[0], structures:['open','race','split']},
  {...originalPatterns[1], structures:['open','race','defense','split']},
  {id:'missing',label:'Något eller någon har försvunnit',short:'Ett försvunnet mål',
    premise:'Det som behövs saknas från sin väntade plats. Orsaken och vistelseorten går att belägga från flera håll.',
    opponent:'Efterspaningsansvarig',structures:['open','race','investigation','split'],excludes:['fixed'],
    whyNow:'Efterspaningen har en sista arbetsperiod kvar innan folk och utrustning måste återgå till andra uppgifter.',
    resource:'sökpatruller, transportjournaler och mandat att avsluta den organiserade efterspaningen',
    weakness:'Förlustrapporten bygger på att målet inte återfunnits. Ett kontrollerbart fynd gör den inaktuell.',
    offer:'Visa var målet finns, ordna en säker kontakt och kom överens om vem som gör nästa insats.',
    controlSign:'En ofullständig sökkarta ligger bredvid en osignerad förlustrapport.',
    firstStep:'De organiserade sökarna avgränsar sina sista sökområden.',
    planActive:'Efterspaningens tids- och resursgräns gäller fortfarande',reachActive:'Målet har ännu inte återfunnits'},
  {id:'accusation',label:'Någon handlar på en falsk anklagelse',short:'En anklagelse med följder',
    premise:'En felaktig slutsats har blivit skäl för en konkret sanktion. Underlaget går att undersöka och sanktionen går att hejda.',
    opponent:'Utredningsledare',structures:['open','race','investigation','defense','split'],
    whyNow:'Utredningsledaren har kallat ett uppbåd för att verkställa sanktionen. De väntar på det sista beskedet.',
    resource:'den publicerade anklagelsen, ett uppbåd och mandat att verkställa en tillfällig sanktion',
    weakness:'Sanktionen kan uppskjutas om dess avgörande påstående motsägs av kontrollerbart underlag.',
    offer:'Jämför oberoende belägg och låt utredningsledaren pröva det påstående som sanktionen faktiskt bygger på.',
    controlSign:'Anklagelsens huvudpunkt är uppskriven på en tavla. En verkställighetsorder väntar på underskrift.',
    firstStep:'Uppbådet samlas och upprepar anklagelsens huvudpunkt.',
    planActive:'Den felaktiga anklagelsen används fortfarande som grund för sanktionen',reachActive:'Uppbådet har fortfarande möjlighet att verkställa sanktionen'},
  {id:'dependency',label:'Parterna väntar på varandras första insats',short:'Ett ömsesidigt beroende',
    premise:'Två genomförbara insatser har låsts eftersom vardera parten kräver att den andra börjar. De har olika resurser och olika risker att ta.',
    opponent:'Samarbetspartner',structures:['open','split'],
    whyNow:'De båda parterna har bundit sina sista fria resurser i väntan på varandra. Nästa arbetsperiod behöver de användas eller flyttas till andra uppgifter.',
    resource:'den utrustning och arbetsledning som den andra halvan av insatsen kräver',
    weakness:'En avgränsad första insats, en verklig reserv eller två samtidiga prestationer kan bryta väntan.',
    offer:'Avgränsa vad vardera parten ska göra, låt ett första utbyte gå att kontrollera och håll en reserv för den som tar första risken.',
    controlSign:'Två arbetslistor ligger bredvid varandra. Den ena börjar med en leverans som saknas från den andra.',
    firstStep:'Parterna använder en del av sina reserver medan de väntar på besked från varandra.',
    planActive:'Parterna håller fast vid sina oförenliga startvillkor',reachActive:'Den gemensamma insatsen har fortfarande inte kunnat starta'}
];

export const playStructures = [
  ...originalStructures,
  {id:'investigation',label:'Oberoende undersökningsspår',
    description:'Följ vittnesuppgifter, arbetsunderlag och konkreta spår. Varje avgörande slutsats kan nås på flera sätt och kan leda direkt till en insats.',
    choice:'Välj vilka källor som ska jämföras och vad som behöver prövas på plats. Ett uteblivet svar stänger inte de andra spåren.',
    edges:[['entry','witness'],['entry','control'],['entry','source'],['witness','trail'],['control','trail'],['source','trail']]},
  {id:'defense',label:'Försvar med flera skyddspunkter',
    description:'Ett aktivt uppbåd försöker genomföra ett konkret ingrepp. Huvudplatsen och en sidoväg behöver samtidigt skydd eller en reservplan.',
    choice:'Fördela folk mellan huvudplats, flank och praktisk hjälp. Ange vad den obemannade positionen gör möjligt för uppbådet.',
    edges:[['entry','witness'],['entry','source'],['entry','flank'],['witness','source'],['witness','flank'],['flank','source'],['entry','control'],['control','flank']]},
  {id:'split',label:'Samordna delade insatser',
    description:'Två förberedelser behöver fungera samtidigt på skilda platser. Samma arbetslag eller utrustning kan inte användas till båda.',
    choice:'Dela gruppen, delegera en uppgift eller ordna en verklig reserv som gör arbetet möjligt i turordning. Bestäm hur parterna signalerar att de är redo.',
    edges:[['entry','witness'],['entry','control'],['entry','source'],['entry','secondary'],['witness','source'],['witness','secondary'],['control','secondary'],['source','secondary']]}
];

const courier = {
  id:'couriers',kind:'group',label:'Grupp · ett kurirlag',title:'Kurirernas väg',subject:'kurirlaget',
  function:'få de väntade buden till de avskurna byarna',affected:'de hushåll i byarna som väntar på besked och förnödenheter',
  capabilities:['mobile','autonomous','collective','canSplit'],
  properties:'Kurirerna kan färdas tillsammans, dela upp sig eller lära upp ersättare. Varje delsträcka behöver en villig kurir, rätt bud och en bekräftad mottagare.',
  agencyCondition:'Kurirerna väljer själva sina sträckor. Talespersonen kan förmedla ett förslag men inte lova de andras medverkan.',
  opening:'Vid en budstation väntar mottagare med tomma packväskor. En lista visar fem byar som ännu inte fått besked.',
  visible:'Byarnas sista bud står kvar på avsändarlistan. Ingen av de väntande mottagarna har fått en leveransbekräftelse.',
  sourceSee:'Kurirernas packningar ligger i skilda högar. [witness] jämför mottagarlistan med en karta över sträckorna.',
  sourceDo:'Räkna in kurirerna, jämför bud och mottagare eller förbered en gemensam färd.',
  sourceRisk:'En ensam kurir kan inte bära alla byarnas last. En felaktigt delad packning kan lämna en mottagare utan det den behöver.',
  accessPlan:'reservera kurirlaget för evakueringskolonnens egna bud',pursuitPlan:'ta kurirlaget i förvar för att hindra dess bud från att nå förföljarna',
  accessFinal:'Kolonnen tar kurirlaget i anspråk. Byarnas väntade bud blir inte utdelade.',
  pursuitFinal:'Patrullen tar kurirlaget i förvar. Buden stannar och byarna behöver andra budbärare.',
  accessAfterHelp:'Kolonnen tar de kurirer som fortfarande är kvar i anspråk. Redan mottagna bud och leveranser finns kvar hos byarna.',
  pursuitAfterHelp:'Patrullen tar de kvarvarande kurirerna i förvar. De bud som redan nått byarna är fortfarande levererade.',
  accessPreparation:'Kolonnens bud märks för kurirlaget och de vanliga avsändarna avvisas.',
  pursuitPreparation:'Patrullen bevakar budstationens utgångar och gör i ordning förvarslistan.',
  guideLabel:'Byarnas ombud',guideResources:'två packdjur, proviant och folk som kan ta emot bud vid vägskälen',
  guideLimit:'Packdjuren behövs även till förnödenheter. Byarna kan avvara mottagare eller bärhjälp men inte båda samtidigt.',
  exchange:'Kolonnen behöver ett eget budlag. Byarnas mottagare kan ta kortare sträckor om gruppen ordnar mattransporterna under tiden.',
  helperLabel:'Kurirernas talesperson',helperResources:'kurirernas samtycke, mottagarlistor, vägkunskap och överenskomna rastplatser',
  helperGoal:'ge varje kurir en genomförbar och frivillig sträcka och få bekräftelse från mottagarna',
  helperKnowledge:'buden kan delas efter mottagare; fem olika paket ska aldrig räknas som samma leverans',
  helperLimit:'Kan förmedla vad de andra kurirerna vill, men behöver få varje deltagares faktiska åtagande.',
  helperNext:'frågar vilka kurirer som kan ta en hel sträcka och vilka som behöver avlösning.',
  supportSee:'Fem mottagarlistor ligger bredvid färgade packremmar. En rastplats är markerad för varje sträcka.',
  supportDo:'Dela packningen efter mottagare, planera avlösning eller ordna bekräftelser mellan vägskälen.',
  direct:{id:'assemble',label:'Ordna en gemensam kurirfärd',capability:'collective',
    action:'Be kurirerna välja en gemensam färd, ordna proviant och skydda vägen från [site.source]. Kontrollera att varje bud når sin avsedda mottagare.',
    success:'Kurirerna har färdats frivilligt och alla väntade bud har nått byarna. Laget har lämnat den plats där motparten planerade sitt ingripande.',
    cost:'Den gemensamma färden binder packdjuren och tar längre tid för de bortersta mottagarna.',
    setback:'En sträcka är inte säkrad. Låt laget vänta vid en rastplats, ordna avlösning eller fördela buden på frivilliga delsträckor.',
    effects:{controlHeld:false,peopleExposed:false}},
  splitMethod:{id:'divide',label:'Dela upp laget på frivilliga delsträckor',capability:'canSplit',
    action:'Låt varje kurir välja en sträcka och kontrollera budets mottagare. Ordna avlösning och invänta verkliga leveransbekräftelser innan insatsen räknas som genomförd.',
    success:'Byarna har fått sina väntade bud genom flera olika sträckor. Enskilda kurirer och framtida leveranser kan fortfarande påverkas av motpartens plan.',
    cost:'Mottagarna behöver avsätta folk till bekräftelser och avlösning; det räcker inte med att skicka ett enda arbetslag.',
    setback:'En mottagare har inte bekräftat leveransen. Skicka hjälp till den sträckan och behåll de bekräftelser som redan finns.',effects:{peopleExposed:false}},
  alternative:'Lär upp lokala budbärare för korta delsträckor. De kan föra en begränsad mängd bud medan kurirernas längre färder fortfarande behövs.',
  sites:{entry:'Budmottagarnas gård',witness:'Ruttboden',control:'Budfördelningen',source:'Kurirernas rastgård',intercept:'De tre stigarnas möte',reserve:'Det gamla väghuset'}
};

const chart = {
  id:'chart',kind:'information',label:'Information · en farledskarta',title:'Kartans uppgifter',subject:'farledskartan',
  function:'föra de väntande båtarna förbi grundområdet',affected:'besättningarna och lasten på båtarna vid grundområdet',
  capabilities:['portable','copyable','verifiable'],
  properties:'Kartan kan kopieras utan att originalet förbrukas. En kopia behöver rätt skala, riktning och djupangivelser för att vara användbar. Oberoende kopior kan bevara funktionen även om originalet förloras.',
  opening:'Båtar ligger för ankar före ett tätt grundområde. En skeppare visar ett sjökort där den sista säkra rännan saknas.',
  visible:'Besättningarna väntar på användbara djupangivelser. Farledskartans original har de uppgifter som deras egna sjökort saknar.',
  sourceSee:'Kartans original ligger på ett stort bord. En skala och flera daterade lodningar syns längs kanten.',
  sourceDo:'Kontrollera skalan, jämför lodningarna eller förbered en kopia som en annan besättning kan använda.',
  sourceRisk:'En kopia med fel riktning eller borttappad skala kan leda in en båt på grunt vatten.',
  accessPlan:'reservera farledskartan för kolonnens egna båtar',pursuitPlan:'bränna farledskartans original för att hindra förföljarna från att hitta rännan',
  accessFinal:'Kolonnen för bort kartans original. Båtar utan användbara uppgifter blir kvar vid grundområdet.',
  pursuitFinal:'Patrullen bränner originalet. Båtar utan användbara kartkopior behöver en ny lodning.',
  accessAfterHelp:'Kolonnen för bort originalet. Båtarna har redan passerat, och de kontrollerade kopior som finns kvar kan användas igen.',
  pursuitAfterHelp:'Patrullen bränner originalet. Redan kontrollerade kartkopior och genomförda passager finns kvar.',
  accessPreparation:'Originalet rullas ihop för kolonnens avfärd och arbetsbordet stängs för andra.',
  pursuitPreparation:'Patrullen tömmer kartbordet och hämtar ett eldfat till originalet.',
  guideLabel:'Skepparnas företrädare',guideResources:'en lätt lodningsbåt, ankarlina och besättningar som kan jämföra uppgifter',
  guideLimit:'Lodningsbåten kan undersöka en ränna i taget. Utan kartan behöver varje ny sträcka kontrolleras från början.',
  exchange:'Kolonnen behöver en lodningsbåt som kan gå före de tyngre båtarna. [guide] har en sådan båt, men då behöver de väntande skeppen säkra kartkopior.',
  helperLabel:'Kartograf',helperResources:'kopiepapper, mätredskap, daterade lodningsjournaler och kunskap om kartans skala',
  helperGoal:'bevara användbara uppgifter och låta andra kontrollera kopiornas riktning och djup',
  helperKnowledge:'en fullständig kopia kan jämföras mot fasta landmärken och två oberoende lodningar',
  helperLimit:'Kan framställa och kontrollera kopior men kan inte lova att en okontrollerad skiss är säker.',
  supportSee:'Mätredskap och tomt kartpapper ligger bredvid två daterade lodningsjournaler.',
  supportDo:'Förbered kopiering, jämför två lodningar eller välj fasta landmärken för en kontroll.',
  direct:{id:'copy',label:'Gör kontrollerade och oberoende kartkopior',capability:'copyable',
    action:'Kopiera uppgifterna från [site.source], jämför skala och riktning med journalerna vid [site.witness] och kontrollera två lodningar. Fördela fungerande kopior på skilda besättningar och genomför passagen.',
    success:'Båtarna har passerat med kontrollerade kopior. Oberoende exemplar finns kvar även om motparten senare tar eller förstör originalet.',
    cost:'Kopieringen och kontrollen tar en arbetsperiod. Två besättningar behöver avsätta folk till lodning och jämförelse.',
    setback:'En kopia avviker från en lodning. Behåll de belagda uppgifterna, rätta skalan eller undersök den avvikande sträckan före passagen.',
    effects:{peopleExposed:false,needSecured:true}},
  alternative:'Loda en kort ränna med den lätta båten och för de mest utsatta skeppen genom den. Det hjälper nu men ger ännu ingen fullständig farledskarta.',
  sites:{entry:'De väntande skeppens kaj',witness:'Kartografens bod',control:'Farledskontoret',source:'Kartkammaren',intercept:'Gången till lastkajen',reserve:'Den gamla lotsboden'}
};

const changes = {
  medicine:{
    missing:{reason:'Kistan flyttades till ett torrt upplag när förrådets tak började läcka. Flytten antecknades bara på lastlagets arbetsblad.',refuge:'Det torra upplaget',sign:'En tom uppställningsplats har färska hjulspår och märken efter en presenning.',trace:'Hjulspåren och en avriven lastbricka leder mot det torra upplaget.',request:'kontrollera den flyttade lasten och få den tillbaka till de väntande patienterna'},
    accusation:{claim:'medicinen i kistan orsakar febern',truth:'febern förekom före leveransen och de första fallen delar samma brunn; kistans oöppnade flaska har samma innehåll som den tidigare fungerande leveransen',proof:'daterade sjuklistor, brunnens utdelningslista och flaskornas obrutna märkning',sanction:'förstöra den misstänkta kistan',final:'Uppbådet förstör kistan. De sjuka behöver vård eller en annan leverans.',afterHelp:'Uppbådet förstör den återstående medicinen. Dagens behandling är redan genomförd, men nästa leverans behöver säkras.'},
    dependency:{need:'få bärhjälp till det sårvårdstält som annars måste stängas',pledge:'låta en första ranson hämtas ur läkemedelskistan',risk:'[guide] kan avvara två bärare först när de sjukaste har fått sina doser'},
    holdUntil:'en kontrollerad utdelning har nått alla sjuka i lägret',secondTask:'förbered en säker utdelning vid sjuklägret medan kistan hanteras på den andra platsen'
  },
  lockkeeper:{
    agencyCondition:'[witness] medverkar frivilligt först när familjen har nått en säker kaj.',
    missing:{reason:'[witness] lämnade manöverhuset för att föra familjen till ett skyddat båthus. Ingen har hunnit föra beskedet till båtfolket.',refuge:'Det skyddade båthuset',sign:'Manöverhuset står tomt. Arbetsjournalen är avslutad och familjens förtöjningslina har tagits med.',trace:'Ett avskedsmeddelande, en iakttagen båtfärd och linans märkning pekar mot båthuset.',request:'söka en frivillig kontakt och ordna det skydd personen behöver'},
    accusation:{claim:'[witness] stängde slussen för att skada båtfolket',truth:'en förtöjningslina fastnade i porten före avstängningen; slussmästaren stoppade manövern för att undvika skador',proof:'slitage på linan, arbetsjournalens tider och två oberoende iakttagelser av den fastnade båten',sanction:'föra [witness] till förvar och stänga manöverhuset',final:'Uppbådet för [witness] till förvar. Båtar som ännu inte passerat behöver en annan operatör.',afterHelp:'Uppbådet för [witness] till förvar. Båtarna har redan passerat; personen behöver nu en egen väg ut.'},
    dependency:{need:'få en båt till familjens säkra avfärd innan arbetet vid slussen kan börja',pledge:'öppna slussen frivilligt när avfärden är genomförd',risk:'[guide] behöver samma båt för att hämta passagerare från en grundstött pråm'},
    holdUntil:'familjens skydd och en frivillig passage genom slussen är genomförda',secondTask:'för familjen till säkerhet medan slussportens avlastning förbereds'
  },
  bridge:{
    accusation:{claim:'bron är så osäker att den måste rivas omedelbart',truth:'det senaste haveriet orsakades av en överlastad vagn som kördes utanför den bärande banan; bron kan användas säkert med en vagn åt gången',proof:'hjulspår utanför banan, den synliga tvärbalken och brobyggarens daterade lastprov',sanction:'såga av brons tvärbalk och stänga överfarten',final:'Uppbådet sågar av tvärbalken. Bron blir obrukbar innan de väntande familjerna har passerat.',afterHelp:'Uppbådet gör bron obrukbar. Familjerna har redan nått den säkra stranden; framtida resenärer behöver en annan väg.'},
    dependency:{need:'få två dragdjur för att flytta de stödplank som krävs innan fler vagnar släpps över',pledge:'öppna en säker körbana när stödplanken är på plats',risk:'[guide] behöver dragdjuren för att flytta familjernas sista vagnar till brofästet'},
    holdUntil:'de väntande familjerna har passerat och en fri reträttväg finns',secondTask:'led familjerna fram till brofästet medan balken säkras på bron'
  },
  couriers:{
    missing:{reason:'Kurirerna tog skydd efter ett ras och väntar vid den gamla raststugan. Deras talesperson har bara fått ett av tre besked.',refuge:'Den gamla raststugan',sign:'Rastgården är tom. Ett avbrutet bud nämner stenraset och en av kurirernas packremmar ligger kvar.',trace:'Ett bud, en iakttagelse från vägen och kurirernas rastlista pekar mot raststugan.',request:'nå laget, räkna in deltagarna och ordna frivilliga färdvägar vidare'},
    accusation:{claim:'kurirlaget har stulit byarnas förnödenheter',truth:'den saknade lasten lämnade aldrig avsändarens gård; lastjournalens kvittens är daterad före kurirernas ankomst',proof:'avsändarens lastlista, väntande mottagares besked och daterade budkvitton',sanction:'gripa kurirerna och beslagta deras packningar',final:'Uppbådet griper kurirerna och tar packningarna. Bud som inte levererats blir kvar.',afterHelp:'Uppbådet tar de kvarvarande kurirerna och packningarna i förvar. Redan mottagna bud räknas fortfarande som levererade.'},
    dependency:{need:'få packdjur och mottagarbekräftelser innan laget delar upp sig',pledge:'låta kurirerna ta frivilliga delsträckor när lasten och mottagningen är ordnade',risk:'[guide] behöver samma packdjur till hushållens mattransporter'},
    holdUntil:'alla bud har nått sina bekräftade mottagare',secondTask:'bemanna mottagningen vid vägskälen medan kurirerna packar och väljer sina sträckor'
  },
  chart:{
    missing:{reason:'Kartografens lärling tog originalet till ett skyddat mätbord för att jämföra nya lodningar. Lånet blev inte infört i kontorets liggare.',refuge:'Mätboden vid viken',sign:'Kartbordet är tomt. En avriven lodningsanteckning visar ett annat mätbords märke.',trace:'Lärlingens anteckning, en fraktkvittens och de senaste lodningarnas platsangivelser pekar mot mätboden.',request:'hitta underlaget och kontrollera vilka uppgifter som går att använda'},
    accusation:{claim:'farledskartan är förfalskad och leder båtar på grund',truth:'den använda arbetskopian saknar originalets nordpil och skala; originalets daterade lodningar stämmer med fasta landmärken',proof:'originalets nordpil, två oberoende lodningsjournaler och den felaktiga arbetskopian',sanction:'förstöra kartan och förbjuda dess uppgifter',final:'Uppbådet förstör originalet. Båtar utan kontrollerade kartuppgifter behöver ny lodning.',afterHelp:'Uppbådet förstör originalet. Kontrollerade kopior finns fortfarande kvar, och genomförda passager ändras inte.'},
    dependency:{need:'få en lodningsbåt till två kontrollpunkter innan kartans nya uppgifter lämnas ut',pledge:'låta kopiera och kontrollera kartan när lodningarna är bekräftade',risk:'[guide] behöver samma lätta båt för att föra passagerare från de tyngsta skeppen'},
    holdUntil:'kontrollerade kartkopior finns hos två oberoende besättningar',secondTask:'genomför två lodningar medan en annan del av gruppen kontrollerar kopians skala'
  }
};


const refugeDetails={
  medicine:{see:'Den märkta läkemedelskistan står på torra pallar under ett lagat tak. En lastbricka ligger kvar bredvid den.',do:'Kontrollera märkningen, jämför innehållsförteckningen och ordna en säker transport till lägret.',risk:'Kistan måste bäras varsamt och skyddas från fukt på vägen tillbaka.'},
  lockkeeper:{see:'[witness] väntar med familjen i båthuset. Väskorna är packade men båten ligger fortfarande förtöjd.',do:'Tala med [witness], ordna familjens säkra färd och fråga om frivillig hjälp tillbaka vid slussen.',risk:'Familjen behöver en verkligt säker kaj; ett löfte utan ordnad transport räcker inte.'},
  couriers:{see:'Kurirerna tar skydd med sina packningar i raststugan. Några undersöker en skadad stig medan de andra räknar buden.',do:'Räkna in kurirerna, jämför bud och mottagare och ordna frivilliga färdvägar vidare.',risk:'Alla kurirer och bud behöver räknas in. En säker stig för en kurir räcker inte automatiskt för hela lasten.'},
  chart:{see:'Kartans original ligger på ett skyddat mätbord bredvid lärlingens senaste lodningsanteckningar.',do:'Kontrollera att det är rätt original, jämför de nya lodningarna och förbered användbara kopior.',risk:'Lärlingens nya anteckningar behöver kontrolleras innan de används på en kopia.'}
};

const secondaryNames={medicine:'Utdelningsplatsen',lockkeeper:'Familjens avgångskaj',bridge:'Östra brofästet',couriers:'Mottagarnas vägskäl',chart:'Lodningsbåtens brygga'};
const inquiryNames={medicine:'Leveransens avprickning',lockkeeper:'Slussens arbetsarkiv',bridge:'Lastprovets mätplats',couriers:'Avsändarnas kvittensbod',chart:'De fasta landmärkena'};

export const focusProfiles = [...originalFocuses,courier,chart].map(focus=>({...focus,...changes[focus.id],secondaryName:secondaryNames[focus.id],inquiryName:inquiryNames[focus.id],...(changes[focus.id].missing?{missing:{...changes[focus.id].missing,...refugeDetails[focus.id]}}:{})}));
export const modularKeys=['pattern','structure','focus'];
export const modularPools={pattern:conflictPatterns,structure:playStructures,focus:focusProfiles};
export function supportsConfiguration(config){
  const pattern=conflictPatterns.find(x=>x.id===config.pattern),focus=focusProfiles.find(x=>x.id===config.focus);
  return !!pattern&&!!focus&&pattern.structures.includes(config.structure)&&!(pattern.excludes??[]).some(capability=>focus.capabilities.includes(capability));
}
