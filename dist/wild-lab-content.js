import {labEnvironments,labResistances} from './axis-lab-content.js';

// Geography supplies usable places and routes; it contains no disappearance.
const geography=[
  {id:'canal',wildLabel:'De dränkta ruinerna',proseNames:{entry:'den brustna kajen',outlook:'lotsens utsikt',refuge:'det sjunkna klockrummet',safe:'den höga kajen',passage:'vattenporten'},entry:'Den brustna kajen',outlook:'Lotsens utsikt',refuge:'Det sjunkna klockrummet',safe:'Den höga kajen',
    landscape:'Svart vatten står mellan husgavlarna. En smal led löper mellan de sjunkna taken till ett klocktorn med en torr övervåning.',
    entryView:'En röd tråd sitter fast i en avbruten förtöjningsring. Våta fotavtryck slutar vid kanten där en liten båt lagts till. En låg roddbåt med två åror ligger ännu kvar vid den höga delen av kajen.',
    trace:'Ett avtryck efter den lilla båtens köl syns i slammet. En röd tygremsa har fastnat på en påle längs leden mot {{refuge}}.',
    witness:'Från utsikten såg {{witness}} en silverlykta försvinna in genom tornets öppna vattenport. Det finns ingen annan torr ingång på den sidan.',
    overlook:'Från takresten syns en röd mantel genom övervåningens fönster i {{refuge}}. En utvändig trappa når samma våning.',
    passage:'Vattenporten',approach:'den smala leden mellan de sjunkna taken',position:'Två står på vattenportens avsats, två bevakar leden från ett sjunket tak.',
    alternate:'Fäst en ledlina längs den skyddade bakrännan och ta den lilla båten till tornets utvändiga trappa. Där kan gruppen lägga till utan att passera vattenporten.',
    alternateRisk:'Linan måste säkras i två hela muröglor. Trappans nedersta steg har lossnat; en person behöver ta sig upp först och hjälpa de andra.',
    approachMinutes:25,alternateMinutes:40,returnMinutes:25,
    refugeView:'Övervåningen ligger ovanför vattenlinjen. Murrester delar rummet i två, och ett öppet fönster vetter mot kajerna.',
    workImpact:'Vågor slår in genom vattenporten och bryter den oskyddade återvägen.',routeImpact:'Ledens sjunkna tak försvinner under brytande vågor.',
    protectReturn:'Säkra den utvändiga trappan och för en ledlina till en låg båt i bakrännan. Förtöj båten i lä, så att {{target}} kan tas ut genom övervåningens fönster.',
    protectRoute:'Dra båten genom bakrännan i lä av den höga muren. Fäst ledlinor där strömmen går över de sjunkna taken.',
    protectionCost:'Två rep binds till trappan och båten. En person behöver stanna i båten under överföringen.',routeCost:'En person måste vada först med säkerhetslina. Gruppen riskerar att tappa utrustning i det svarta vattnet.',
    proofJourney:'Från tornfönstret kan ett bud ropa till utsikten. Därifrån går en skyddad stig till {{entry}}.'},
  {id:'road',wildLabel:'Den övergivna landsvägen',proseNames:{entry:'den övervuxna vägstenen',outlook:'kolarnas höjd',refuge:'den övergivna kvarnen',safe:'kolarnas raststuga',passage:'kvarnbron'},entry:'Den övervuxna vägstenen',outlook:'Kolarnas höjd',refuge:'Den övergivna kvarnen',safe:'Kolarnas raststuga',
    landscape:'Landsvägen böjer av genom tät skog. Bakom en igenvuxen bäckfåra står en kvarn utan hjul, med fönster som vetter mot en kal höjd.',
    entryView:'Ett par fotspår lämnar vägen vid vägstenen. En röd tråd sitter i slånbusken där någon pressat sig igenom.',
    trace:'Fotspåren fortsätter i den fuktiga bäckfåran mot {{refuge}}. Vid kvarngaveln syns samma röda tråd i en flisa.',
    witness:'{{witness}} såg en person med röd mantel och silverlykta gå in i {{refuge}}. Personen bar ingen ved och gick inte mot kolarnas läger.',
    overlook:'Från höjden syns en röd mantel röra sig bakom den övre luckan i {{refuge}}. Ett träd har fallit mot samma gavel.',
    passage:'Kvarnbron',approach:'bron framför kvarnens port',position:'Två står på bron, två ligger bakom kvarnens låga stengärde.',
    alternate:'Gå runt genom den torra bäckfårans övre del. Använd det fallna trädet vid gaveln och en ledlina för att nå kvarnens övre lucka.',
    alternateRisk:'Trädets bark lossnar under händerna. En person måste säkra linan inifrån innan resten av gruppen klättrar upp.',
    approachMinutes:25,alternateMinutes:40,returnMinutes:25,
    refugeView:'Övre golvet håller längs väggarna. Mittpartiet har gett vika, men en smal avsats förbinder luckan med trappan.',
    workImpact:'Bäcken stiger över kvarnbron. Den vanliga återvägen blir ofarbar.',routeImpact:'Vatten rusar genom den låga bäckfåran och över vägen framför kvarnen.',
    protectReturn:'Säkra en lina från övre luckan till det fallna trädet och röj den högre stigen till {{safe}}. Återfärden kan då gå ovanför bäcken.',
    protectRoute:'Följ den höga skogskanten till kvarngaveln och säkra klättringen med en lina. Gruppen behöver inte gå över den översvämmade bron.',
    protectionCost:'Ett långt rep lämnas vid luckan. En person behöver hjälpa till vid nedfirningen.',routeCost:'Röj taggbuskarna vid gaveln och lämna en ledlina. Arbetet hörs in i kvarnen.',
    proofJourney:'Ett bud kan följa den höga stigen från kvarngaveln till {{entry}}, utan att gå över bron.'},
  {id:'mountain',wildLabel:'Bergspasset',proseNames:{entry:'den spruckna milstenen',outlook:'herdens utsikt',refuge:'det övergivna vakttornet',safe:'herdens stuga',passage:'tornets klipphylla'},entry:'Den spruckna milstenen',outlook:'Herdens utsikt',refuge:'Det övergivna vakttornet',safe:'Herdens stuga',
    landscape:'Vinden skrapar grus över passet. Ett vakttorn står på en avsats bortom ravinen; en smal hylla och en högre getstig leder dit.',
    entryView:'En röd tråd fladdrar i en törnig buske. Fotspår i kalkdammet lämnar passet och går mot ravinens kant.',
    trace:'Samma stövelavtryck fortsätter över klipphyllan mot {{refuge}}. En röd tygremsa sitter på en sten vid torntrappan.',
    witness:'Från utsikten såg {{witness}} silverlyktan gå uppför torntrappan till {{refuge}}. Ingen har därefter kommit tillbaka över hyllan.',
    overlook:'Från den högre stigen syns en röd mantel i ett hål i tornväggen. En repögla i muren kan nås från avsatsen ovanför.',
    passage:'Tornets klipphylla',approach:'den smala hyllan framför torntrappan',position:'Två står vid trappan, två har tagit skydd bakom stenarna ovanför klipphyllan.',
    alternate:'Följ den högre getstigen bakom klippväggen och fira ner en ledlina från avsatsen till hålet i tornväggen.',
    alternateRisk:'Lösa stenar kan rasa över hålet. En person behöver säkra kanten och en annan ta emot inne i tornet.',
    approachMinutes:30,alternateMinutes:45,returnMinutes:30,
    refugeView:'Ett hål i tornväggen öppnar sig mot ravinen. Den inre trappan har rasat, men ett golv av hela stenplattor ligger kvar kring mittpelaren.',
    workImpact:'Stormbyarna gör den öppna klipphyllan för farlig för en återfärd.',routeImpact:'Grus och vindstötar slår över torntrappan. Gruppen kan inte längre närma sig oskyddat där.',
    protectReturn:'Säkra en uppfirningslina från hålet i tornväggen till den högre avsatsen. Förbered en bärsele av rep och mantel för {{target}} om personen inte kan klättra själv.',
    protectRoute:'Ta getstigen i lä bakom klippväggen och säkra en nedfirning genom hålet i tornet. Den öppna klipphyllan kan lämnas åt ovädret.',
    protectionCost:'Ett långt rep och en mantel binds till uppfirningen. Två personer behövs vid kanten.',routeCost:'Ett långt rep måste lämnas som ledlina. Röj de lösa stenarna innan någon firas ner.',
    proofJourney:'Från tornet kan ett bud ropa till utsikten. Därifrån går en stig i lä tillbaka till {{entry}}.'}
];
export const wildEnvironments=geography.map(g=>({...labEnvironments.find(e=>e.id===g.id),...g}));

// Causes declare an observable rule and interventions, independently of place
// and opposition. They do not contain a complete start, route or ending.
export const disappearanceCauses=[
  {id:'shadow',label:'Den fastnaglade skuggan',magic:true,departure:'När {{target}} tände silverlyktan drog ljuset iväg över marken. Personen följde det för att se var det kom ifrån.',
    sign:'En skärva av lyktans skyddsglas ligger intill spåren. Tre spikar och en människoskugga är ingraverade längs kanten.',
    truth:'{{target}} sitter levande vid silverlyktan i {{refuge}}. Skuggan ligger utsträckt över golvet och hålls fast av tre järnspikar. Personen kan tala och röra armarna men inte ta sig ur ljuscirkeln.',
    rule:'Bindningen finns bara där lyktans ljus träffar den fastspikade skuggan. Skym ljuset och skuggan löses upp. Dra ur spikarna och bindningen bryts även om lyktan fortsätter lysa. Skador på kroppen frigör inte skuggan.',
    targetWish:'Vill lämna platsen men varnar för lyktan: den fångar skuggan på den som står i ljuset. Kan själv visa att ett täckt ljus låter en hand röra sig över cirkelns gräns.',
    aftermath:'Lyktan kan fånga en ny skugga om den tänds vid de kvarvarande spikarna. Gruppen kan slå ut spikarna eller ta lyktan med sig.',
    actions:[
      {id:'darken',leavesDanger:true,label:'Skym ljuset och led personen ur cirkeln',minutes:15,action:'Täck silverlyktan med tät väv, en sköld eller ett annat ogenomskinligt skydd. Hjälp {{target}} förbi spikarna innan ljuset släpps fram igen.',cost:'Den som går in i ljuscirkeln för att hjälpa riskerar att själv bli fast. Prova skyddet från kanten först.',success:'{{target}} är utanför ljuscirkeln och kan röra sig fritt. Personen är fortfarande kvar i {{refuge}}.'},
      {id:'nails',leavesDanger:false,label:'Dra ur skuggans järnspikar',minutes:25,action:'Använd ett brytjärn, en sten som hävstång eller annan lämplig utrustning för att lossa de tre spikarna. {{target}} kan visa var skuggan hålls fast.',cost:'När en spik lossnar rycker skuggan våldsamt. Den som står för nära kan slås mot golvet.',success:'Skuggan följer kroppen igen. {{target}} kan lämna rummet, och spikarna kan inte längre fånga någon här.'}
    ]},
  {id:'echo',label:'Rösten i bronsklockan',magic:true,departure:'{{target}} hörde rösten från en människa som sedan länge är död och gick efter den.',
    sign:'En bekant röst ropar två gånger med exakt samma tonfall. Mellan ropen hörs ett svagt kläppslag, även när vinden ligger stilla.',
    truth:'{{target}} sitter vid en liten bronsklocka i {{refuge}}. Vid varje slag svarar personen någon som ingen annan kan se. Den döda röst som hörs är ett eko som klockan skapar.',
    rule:'Varje hörbart klockslag lockar den som hör det tillbaka till klockan. När kläppen hålls stilla tystnar rösten och personen blir klar i huvudet. Den som inte hör klangen påverkas inte. Klockan kan inte tala utan kläppslag.',
    targetWish:'Vill höra rösten en sista gång men kan be om hjälp när klockan tystnar. Vet att en levande persons röst låter annorlunda än de upprepade ropen.',
    aftermath:'Klockan fortsätter locka om den lämnas med fri kläpp. Att binda eller ta bort kläppen hindrar fler från att fångas.',
    actions:[
      {id:'silence',leavesDanger:false,label:'Håll klockans kläpp stilla',minutes:15,action:'Nå klockan utan att slå till den. Bind eller ta loss kläppen och tala med {{target}} när rösten tystnat.',cost:'Ett oavsiktligt slag lockar även hjälparen närmare. En annan person bör hålla en ledlina utanför klockans räckhåll.',success:'Klockan är tyst. {{target}} kan välja att följa gruppen därifrån.'},
      {id:'deafen',leavesDanger:true,label:'Ta personen bortom klangen',minutes:25,action:'Dämpa allas hörsel med tyg och använd en ledlina. Låt {{target}} prova att röra sig när klangen inte längre hörs och led personen ut ur rummet utan att släppa hörselskyddet.',cost:'Gruppen kan inte höra varningar under förflyttningen. Klockan lämnas verksam om ingen också binder kläppen.',success:'{{target}} har kommit bortom klangen och kan styra sina steg själv. Återfärden till säker plats återstår.'}
    ]},
  {id:'collapse',label:'Raset',magic:false,departure:'{{target}} gav sig in i ruinerna med silverlyktan för att undersöka ett nytt hål i muren.',
    sign:'Färska stenflisor ligger i dammet. Tre metalliska slag hörs, följda av en paus och tre nya slag.',
    truth:'Ett ras har stängt den inre trappan i {{refuge}}. {{target}} är vid medvetande på andra sidan men har fått foten klämd under en lös sten. Silverlyktan används för att knacka efter hjälp.',
    rule:'Stenen vilar delvis mot en sprucken bjälke. Om bjälken rubbas utan stöttning faller mer murverk. Genom öppningen i sidan kan gruppen nå personen utan att röja hela trappan.',
    targetWish:'Vill komma ut. Kan peka ut bjälken som bär muren och hjälpa till att lägga en lina runt stenen.',
    aftermath:'Trappan är fortfarande skadad även efter räddningen. En varning eller avspärrning kan hindra nästa besökare från att gå in där.',
    actions:[
      {id:'brace',leavesDanger:true,label:'Stötta bjälken och lyft undan stenen',minutes:30,action:'Lås den spruckna bjälken med stöttor och lossa stenen med en hävstång. Låt {{target}} dra undan foten innan lasten släpps ner.',cost:'Två personer måste hålla stöttningen medan en tredje hjälper till vid stenen. Rätt underlag behöver ordnas först.',success:'{{target}} är fri från stenen men behöver hjälp på återvägen.'},
      {id:'side',leavesDanger:true,label:'Arbeta genom öppningen i sidan',minutes:25,action:'Ta en lina genom sidoöppningen, säkra stenen från den sidan och dra undan den från foten. Hjälp sedan {{target}} genom öppningen utan att belasta den skadade trappan.',cost:'En person måste krypa genom en trång öppning. Mer utrustning än en lina och ett litet verktyg får inte plats samtidigt.',success:'{{target}} har kommit förbi raset. Trappan är fortfarande instabil.'}
    ]}
];

export const missingPersonSkeleton={id:'missing_person',label:'En försvunnen person',
  start:'Igår sågs {{target}} senast vid {{entry}}, med en röd mantel och en silverlykta i handen. Personen har inte kommit tillbaka. Syskonet {{sibling}} visar gruppen den sista säkra platsen och ber dem ta reda på vad som hänt.',
  goal:'Hitta {{target}} och hjälp personen levande till {{safe}}.',
  initial:{peopleExposed:true,partnerWaiting:true,routeKnown:false,personFree:false,causeDanger:true,proofKnown:false,aAccess:true,bAccess:true,releaseAAllowed:true,workProtected:false,routeProtected:false,reliefDelivered:false},
  goals:{peopleExposed:false,partnerWaiting:false},
  actions:[
    {id:'track',label:'Följ spåren från den sista platsen',site:'entry',minutes:15,requires:{routeKnown:false},effects:{routeKnown:true},action:'{{trace}} Följ spåren så långt att vägen till platsen blir klar. Den grundläggande ledtråden kräver inget lyckat slag.',success:'Spåren visar hur gruppen kan nå {{refuge}}.',cost:'Spårandet syns för andra som följer efter.'},
    {id:'witness',label:'Fråga den som såg silverlyktan',site:'outlook',minutes:15,requires:{routeKnown:false},effects:{routeKnown:true},action:'{{witnessClue}} Be vittnet peka ut vägen från utsikten.',success:'Vittnet har pekat ut {{refuge}} och vägen dit.',cost:'Vittnet vill veta vad gruppen hittar, men håller inte inne med den grundläggande uppgiften.'},
    {id:'overlook',label:'Undersök platsen från utsikten',site:'outlook',minutes:20,requires:{routeKnown:false},effects:{routeKnown:true},action:'{{overlookClue}} Jämför utsikten med stigarna och ingångarna.',success:'Gruppen har sett var manteln finns och hur platsen kan nås.',cost:'Utsikten är exponerad. Någon vid platsen kan se dem lika tydligt.'},
    {id:'alternate',label:'Säkra vägen runt den vanliga ingången',site:'passage',minutes:30,requires:{routeKnown:true,routeProtected:false},effects:{aAccess:true,routeProtected:true},action:'{{alternate}} {{alternateRisk}}',success:'En skyddad väg går runt den vanliga ingången.',cost:'Gruppen behöver rep och någon som kan gå först och säkra vägen.'},
    {id:'find',label:'Ta sig in och hitta personen',site:'refuge',minutesFrom:'approachMinutes',requires:{routeKnown:true,aAccess:true,partnerWaiting:true},effects:{partnerWaiting:false,proofKnown:true},action:'Följ den öppna eller förberedda vägen till {{refuge}}. Undersök rummen och nå fram till {{target}}.',success:'{{target}} är hittad och vid liv. Personen är ännu bunden eller instängd och har inte förts i säkerhet.',cost:'Den som går först behöver kunna dra sig tillbaka. {{alternateRisk}}'},
    {id:'return',label:'Hjälp personen tillbaka till säkerhet',site:'safe',minutesFrom:'returnMinutes',requires:{partnerWaiting:false,personFree:true,bAccess:true,peopleExposed:true},effects:{peopleExposed:false},action:'Låt {{target}} följa med av egen vilja. Hjälp personen längs den öppna eller förberedda återvägen till {{safe}} och lämna över till {{sibling}}.',success:'{{target}} är i säkerhet vid {{safe}}. Notera de föremål, löften och faror som gruppen lämnat efter sig.',cost:'En skadad eller utmattad person kan behöva bäras. Avdela hjälp i stället för att lämna personen ensam.'}
  ]
};

// Bind the SAME resistance rules to a new domain. These are lexical/context
// bindings, not environment × cause stories and not alternate effect tables.
const pressureText={
  profiteer:{label:'En rival bland ruinerna',role:'gravplundraren',intro:'{{antagonist}} är ute efter silverlyktan men vågar inte gå in i {{refuge}}. Fyra medhjälpare håller {{approach}} och tänker ta lyktan från den som kommer ut.',
    signs:'{{position}} Ingen av dem har ännu nått {{target}}.',
    details:'Rivalen erbjuder fri passage om gruppen lämnar ifrån sig silverlyktan efter räddningen. Medhjälparna vill ha byte och överlever hellre än håller ställningen till sista man. {{alternateRisk}}',
    event:{label:'Rivalen täpper till vägen in',text:'Medhjälparna sluter sig kring {{approach}} och avvisar alla som närmar sig. En förberedd omväg kan fortfarande användas.'},
    reactions:['{{target}} är i säkerhet. Rivalen kan inte längre stoppa räddningen här, men kravet på lyktan och eventuell hämnd finns kvar.'],
    actions:{deal:{label:'Spela ut rivalen och medhjälparna',action:'Tala med {{antagonist}} från skydd vid {{approach}}. Silverlyktan är priset för fri passage. Gruppen kan erbjuda den, avslöja faran inne i ruinen eller få medhjälparna att överge rivalen.',success:'Den vanliga ingången är öppen. Rivalens övriga avsikter försvinner inte.',cost:'Ett löfte om lyktan behöver hållas eller få följder. En bluff kan upptäckas när rivalen går in.'},break_blockade:{label:'Bryta eller smita förbi rivalens ställning',action:'Använd skydd och den alternativa vägen, eller driv bort de fyra medhjälparna från {{approach}}. {{position}}',success:'Gruppen har en väg förbi rivalens ställning.',cost:'En strid eller upptäckt kan skada gruppen och göra en senare återfärd farligare.'}}},
  storm:{label:'Stormen når ruinerna',intro:'{{weatherSigns}} Gruppen kan hinna fram och tillbaka före ovädret, eller förbereda skyddade vägar in och ut.',signs:'{{landscape}}',
    details:'Genomförda insatser för tiden framåt. Efter 30 minuter tilltar vinden, efter 90 stängs en oskyddad återväg och efter 150 även den oskyddade vägen in. Vid parallellt arbete registreras bara tid som ännu inte räknats.',
    clock:[{label:'Vinden tilltar',text:'{{weatherSigns}}'},{label:'Återvägen utsätts',text:'{{workImpact}}',consequences:['Gruppen behöver säkra en annan återväg.','Den förberedda återvägen ligger i lä och håller.']},{label:'Vägen in stängs',text:'{{routeImpact}}',consequences:['En skyddad väg behövs för att nå fram.','Den förberedda omvägen ligger i lä och kan användas.']}],
    reactions:['Både vägen in och återvägen är förberedda. Stormen fortsätter utan att stänga dem.'],
    actions:{shelter_work:{label:'Säkra en skyddad återväg',site:'refuge',requires:{partnerWaiting:false},action:'{{protectReturn}}',success:'Återvägen är förberedd. Vägen in behöver fortfarande bedömas separat.',cost:'{{protectionCost}}'},secure_route:{label:'Säkra en skyddad väg in',site:'passage',requires:{routeKnown:true},action:'{{protectRoute}}',success:'En väg in ligger i lä. Återfärden behöver sitt eget skydd.',cost:'{{routeCost}}'}}},
  unrest:{label:'En räddningsskara på väg att göra skada',intro:'De närstående fruktar att {{target}} rövats bort. En skara med facklor och yxor samlas vid {{entry}}. De vill bränna ut det som gömmer sig i {{refuge}}.',
    signs:'{{witness}} hålls kvar för att leda skaran. Torra risknippen ligger vid deras fötter. Ingen där vet ännu om {{target}} lever.',
    details:'Ett färskt livstecken kan få dem att hjälpa till med räddningen. Gruppen kan också hitta vägen genom spår eller utsikten. Skaran får ingen automatisk tidsgräns; registrera ett ingripande när det faktiskt sker.',
    event:{label:'Skaran spärrar den vanliga återvägen',text:'Skaran drar fram ris och spärrar {{approach}}. De vill inte lämna platsen innan de fått ett livstecken. Röken från facklorna gör den vanliga återvägen svår att använda.'},
    reactions:['När {{target}} är i säkerhet lägger skaran ner facklorna. Det som redan skadats behöver tas om hand.'],
    actions:{relief_delivery:{label:'Förmedla ett färskt livstecken',site:'refuge',requires:{proofKnown:true},action:'Be {{target}} lämna en bit av den röda manteln och ett personligt besked till {{sibling}}. {{proofJourney}} Visa tecknet, låt de närstående bekräfta beskedet och få skaran att röja återvägen i stället för att bränna platsen.',success:'Skaran har fått ett livstecken och hjälper till att öppna återvägen. Personen är ännu inte räddad.',cost:'En budbärare och någon ur skaran måste följa beskedet hela vägen och ordna hjälpen.'}}}
};
export const wildResistanceBindings=labResistances.map(r=>({id:r.id,...pressureText[r.id]}));
