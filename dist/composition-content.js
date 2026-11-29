// Independent world components. No activity names another activity and there
// are no authored pairings, combined starts, combined goals or story cases.
export const skeleton={id:'dependency',label:'Ingen kan börja',start:'Två verksamheter håller varandras nödvändiga resurser bundna tills det egna arbetet är klart.',goal:'Tillgodose båda behoven genom ett första åtagande, en reserv eller gruppens egna insatser.'};

export const operations={
  care:{accepts:['people'],fields:['subject','treatment','supply','destination'],
    infinitive:'behandla {{subject}}',goal:'{{subject}} har fått {{treatment}}',
    visible:'{{subject}} väntar på {{treatment}}. I förrådet finns {{supply}}, som ännu inte förts till {{destination}}.',
    action:'För {{supply}} till {{destination}} med hjälp av {{provider}}. Låt den vårdkunnige ge {{treatment}} och kontrollera varje mottagare.',
    verify:'Jämför mottagarlistan med de doser som faktiskt givits.',failure:'De som ännu inte fått {{treatment}} blir sämre och behöver fortsatt vård.'},
  gather:{accepts:['animals'],fields:['subject','counted','destination','lure'],
    infinitive:'samla {{subject}}',goal:'{{subject}} är {{counted}} och i säkerhet i {{destination}}',
    visible:'Spår efter {{subject}} syns utanför {{destination}}. Vid ingången till {{destination}} finns {{lure}}.',
    action:'Använd {{provider}} för att samla {{subject}} i mindre grupper. Förbered {{lure}}, säkra vägen och räkna in varje djur i {{destination}}.',
    verify:'Jämför öronmärken och antal med djuren som faktiskt är inne.',failure:'Djur som ännu inte nått {{destination}} blir kvar utan säkert skydd.'},
  deliver:{accepts:['goods'],fields:['subject','origin','destination'],
    infinitive:'leverera {{subject}}',goal:'{{subject}} har nått {{destination}} och tagits emot där',
    visible:'{{subject}} står kvar vid {{origin}}. Mottagarna väntar vid {{destination}}.',
    action:'Lasta {{subject}} vid {{origin}}, använd {{provider}} för transporten och kontrollera mottagandet vid {{destination}}.',
    verify:'Jämför lastlistan med det som mottagaren verkligen har fått.',failure:'Den last som ännu står kvar når inte mottagaren under nästa arbetspass.'},
  repair:{accepts:['structure','mechanism'],fields:['subject','result','damage','material'],
    infinitive:'återställa {{subject}}',goal:'{{subject}} är {{result}} och har klarat ett praktiskt prov',
    visible:'{{damage}} syns på {{subject}}. På arbetsytan finns {{material}}.',
    action:'Undersök {{damage}} på {{subject}}. Använd {{provider}} och {{material}} för en säker reparation under arbetsledarens ledning. Prova funktionen innan arbetet räknas som klart.',
    verify:'Genomför ett belastnings- eller funktionsprov på den reparerade delen.',failure:'Den del av {{subject}} som ännu inte lagats kan inte användas under nästa arbetspass.'}
};

const offer=(id,label,mode,capacity,track,limit)=>({id,label,mode,capacity,track,limit,mobile:true,reusable:true,consent:true});
export const activities=[
  {id:'clinic',label:'Sjuklägret',role:'Vårdansvarig',site:'Sjuklägret',
    task:{operation:'care',kind:'people',params:{subject:'de febersjuka',treatment:'dagens rätta doser',supply:'läkemedelskistan',destination:'sjuklägret'},need:{capability:'carry',amount:2,modes:['person','pack','cart'],label:'bärhjälp till den tunga läkemedelskistan'},stock:'dagens läkemedelsdoser'},
    offers:[offer('porters','två bärare','person',{carry:2,hands:2},'stövelspår','Bärarna håller patienterna stabila och avvaras först när behandlingen är genomförd.')],
    local:'Patientlistan visar vilka som väntar på sin dos. Rena doseringskärl och en bår finns på plats.'},
  {id:'herd',label:'Bergsgetterna',role:'Getherde',site:'Herdens nattfålla',
    task:{operation:'gather',kind:'animals',params:{subject:'bergsgetterna',counted:'räknade',destination:'nattfållan',lure:'lockfoder och ledargetens klocka'},need:{capability:'handling',amount:2,modes:['person'],label:'två vana djurskötare'},stock:null},
    offers:[offer('horses','två packhästar','pack',{carry:4},'hovavtryck','Hästarna hålls kvar för djur som behöver bäras ner och släpps först när hjorden är i säkerhet.')],
    local:'Öronmärkeslistan visar vilka djur som saknas. En längre boskapsstig går runt den lösa klipphyllan.'},
  {id:'merchant',label:'Matleveransen',role:'Handlare',site:'Handlarens lastgård',
    task:{operation:'deliver',kind:'goods',params:{subject:'livsmedelslasten',origin:'lastgården',destination:'butikens mottagning'},need:{capability:'carry',amount:3,modes:['pack','cart','boat','person'],label:'draghjälp eller bärhjälp till hela livsmedelslasten'},stock:null},
    offers:[offer('handlers','två erfarna djurskötare','person',{handling:2,hands:2,carry:2},'stövelspår','Djurskötarna tar hand om last och djur och avvaras först när leveransen nått fram.')],
    local:'Lastlistan visar mottagare och mängd. Lasten kan delas men varje del behöver en verklig transport och en bekräftad mottagare.'},
  {id:'forge',label:'Smedjans tak',role:'Smed',site:'Bysmedjan',
    task:{operation:'repair',kind:'structure',params:{subject:'smedjans tak',result:'återställt',damage:'en sprucken bärande bjälke',material:'förberedda takstöttor och nytt virke'},need:{capability:'hands',amount:2,modes:['person'],label:'två personer som kan hålla och resa takstöttorna'},stock:'de förberedda takstöttorna och det nya virket'},
    offers:[offer('smiths','två smideskunniga arbetare','person',{craft:2,carry:2},'sotiga stövelspår','De smideskunniga arbetarna säkrar verkstaden och tar andra arbeten först när taket är återställt.')],
    local:'Härden står kall. En avskild arbetsyta kan stöttas först, men hela taket behöver kontrolleras för att verkstaden ska räknas som återställd.'},
  {id:'sawmill',label:'Sågverkets drivning',role:'Sågmästare',site:'Sågverket',
    task:{operation:'repair',kind:'mechanism',params:{subject:'sågverkets drivverk',result:'återställt',damage:'en sprucken axelinfästning',material:'en reservinfästning och smidda fästen'},need:{capability:'craft',amount:2,modes:['person'],label:'två hantverkskunniga personer till drivverket'},stock:'reservinfästningen och de nya fästena'},
    offers:[offer('crew','tre sågverksarbetare','person',{hands:3,carry:3},'stövelspår med sågspån','Arbetarna håller den tunga mekaniken avlastad och lämnar inte förrän drivverket fungerar.')],
    local:'Arbetsjournalen anger hur infästningen ska provas. Arbetarna kan hålla mekaniken stilla medan andra genomför reparationen.'},
  {id:'ferry',label:'Färjans styrning',role:'Färjevakt',site:'Färjeläget',
    task:{operation:'repair',kind:'mechanism',params:{subject:'färjans styrsystem',result:'återställt',damage:'ett böjt roderfäste',material:'en reservsprint och en ny styrrem'},need:{capability:'craft',amount:1,modes:['person'],label:'en hantverkskunnig person till roderfästet'},stock:'reservsprinten och den nya styrremmen'},
    offers:[offer('shorecrew','två färjearbetare','person',{hands:2,carry:2},'våta stövelspår','Arbetarna håller färjan säkert förtöjd och avvaras först när styrningen klarat provturen.'),offer('boat','en lastpråm','boat',{carry:5},'dragmärken vid vattenbrynet','Pråmen används som säker arbetsplattform tills reparationen är klar.')],
    local:'Förtöjningarna håller färjan stilla. Styrningen behöver provas utan passagerare innan ordinarie trafik kan börja.'}
];

export const reserves=[
  {...offer('extra_porters','två lediga bärare','person',{carry:2,hands:2},'stövelspår','Kan ta ett avgränsat arbetspass men behöver därefter riktig avlösning.'),owner:'Arbetsförmedlare',site:'Bärarnas rastgård',terms:'Ordna mat och en överenskommen avlösning efter det första arbetspasset.'},
  {...offer('animal_keepers','två fria djurskötare','person',{handling:2,hands:2,carry:2},'stövelspår','Behöver lockfoder, tydlig uppgift och besked om vem som tar över djuren efteråt.'),owner:'Djurhållare',site:'Den gamla djurgården',terms:'Lova ett avgränsat arbetsbyte och ordna foder till deras egna djur.'},
  {...offer('mule','en lastmula','pack',{carry:3},'hovavtryck','Behöver en van förare och får inte tvingas ut på en osäkrad lastväg.'),owner:'Mulägare',site:'Packdjurens gård',terms:'Ordna en förare, foder och en bestämd tid för återlämnandet.'},
  {...offer('carpenters','två lediga hantverkare','person',{craft:2,hands:2,carry:2},'stövelspår med träspån','Tar bara arbete där arbetsytan kan säkras och materialet finns på plats.'),owner:'Arbetslagets företrädare',site:'Hantverkarnas gård',terms:'Avtala om ersättning och vem som står för material och säkert tillträde.'},
  {...offer('barge','en ledig lastpråm','boat',{carry:4},'dragmärken vid vattenbrynet','Kan frakta last längs vatten men kan inte dras upp till ett arbete på land.'),owner:'Pråmägare',site:'Den gamla lastkajen',terms:'Ordna bemanning och avtala om återlämnande före nästa frakt.'}
];

export const passages=[
  {id:'bridge',label:'Den gamla lastbron',modes:['person','pack','cart'],features:{ramp:'brons träramp',bank:'brons tillfart',gate:'lastgrinden vid bron'},tools:'rep, lösvirke och en handvinsch',detour:'Undersök den längre stigen längs strandbrinken och ordna en säker transport i mindre omgångar.'},
  {id:'yard',label:'Passagen genom stengården',modes:['person','pack','cart'],features:{ramp:'lastgårdens ramp',bank:'vägbanken utanför gården',gate:'gårdens lastgrind'},tools:'en hävstång, pallningsvirke och spadar',detour:'Sök tillträde genom grannens bakgård och ordna en transport som passar den smalare vägen.'},
  {id:'channel',label:'Den smala lastrännan',modes:['boat'],features:{watergate:'porten i lastrännan'},tools:'båtshakar, förtöjningslinor och en strandvinsch',detour:'Undersök den längre rännan och loda den innan lasten skickas runt.'}
];

export const obstacles=[
  {id:'rubble',label:'En sönderslagen ramp',feature:'ramp',cause:'Ett lossnat murblock',effect:'har slagit sönder',clear:'Säkra det lösa murverket, avlasta blocket och bygg en bärande reparation av {{feature}}. Prova med en lätt last innan {{resource}} flyttas.',sign:'Färska stenflisor ligger bland trasigt trä.'},
  {id:'washout',label:'En bortspolad tillfart',feature:'bank',cause:'Nattens regn',effect:'har spolat bort en del av',clear:'Undersök underlaget, stötta {{feature}} med material som faktiskt finns och prova bärigheten innan {{resource}} flyttas.',sign:'Lera och grus har runnit ner i en ny fåra.'},
  {id:'gate',label:'En fastkilad grind',feature:'gate',cause:'En böjd järnsprint',effect:'har låst',clear:'Avlasta {{feature}}, dra ur den böjda sprinten med lämpliga redskap och säkra öppningen innan {{resource}} flyttas.',sign:'Blanka nötmärken syns vid gångjärnet.'},
  {id:'driftwood',label:'Timmer i rännan',feature:'watergate',cause:'Drivande timmer',effect:'har kilat fast',clear:'Avlasta {{feature}} med strandlinor och lossa timret från säkert läge. Kontrollera strömmen innan {{resource}} förs igenom.',sign:'Bark och färska skavmärken syns längs porten.'}
];

export const defaultCatalog={activities,reserves,passages,obstacles};
