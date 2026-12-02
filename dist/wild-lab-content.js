import {labEnvironments,labResistances} from './axis-lab-content.js';

// Geography supplies usable places and routes; scenario facts live separately.
const geography=[
  {id:'canal',wildLabel:'De dränkta ruinerna',proseNames:{entry:'den brustna kajen',outlook:'lotsens utsikt',refuge:'det sjunkna klockrummet',safe:'den höga kajen',passage:'vattenporten'},entry:'Den brustna kajen',outlook:'Lotsens utsikt',refuge:'Det sjunkna klockrummet',safe:'Den höga kajen',phenomenonAnchor:'den svartpolerade stenen vid den yttre bryggan',investigationRoute:'Fäst en ledlina längs bakrännan och ro båten runt den yttre bryggan till tornets utsida. Därifrån når ni stigen utan att följa den vanliga sträckan förbi reflexen.',
    landscape:'Svart vatten står mellan husgavlarna. En smal led löper mellan de sjunkna taken till ett klocktorn med en torr övervåning.',
    entryView:'{{trailEntry}} En låg roddbåt med två åror ligger vid den höga delen av kajen.',
    trace:'{{trailFollow}} {{mediumEvidence}}',
    witness:'{{witness}} kände igen {{visual}} när någon gick in genom tornets vattenport. Därifrån går en trappa till {{refuge}}.',
    overlook:'Från takresten går det att urskilja {{visual}} genom övervåningens fönster i {{refuge}}. En utvändig trappa når samma våning.',
    passage:'Vattenporten',approach:'den smala leden mellan de sjunkna taken',position:'Två står på vattenportens avsats, två bevakar leden från ett sjunket tak.',
    alternate:'Fäst en ledlina längs den skyddade bakrännan och ta den lilla båten till tornets utvändiga trappa. Där kan gruppen lägga till utan att passera vattenporten.',
    alternateRisk:'Linan måste säkras i två hela muröglor. Trappans nedersta steg har lossnat; en person behöver ta sig upp först och hjälpa de andra.',
    trailMedium:'water',trailSurface:'slammet vid kajen',snagPoint:'förtöjningsringen',trailJunction:'den yttre bryggan',routeLink:'Från bryggan syns den öppna vattenleden mot {{refuge}}.',approachMinutes:25,alternateMinutes:40,returnMinutes:25,
    refugeView:'Övervåningen ligger ovanför vattenlinjen. Murrester delar rummet i två, och ett öppet fönster vetter mot kajerna.',
    workImpact:'Vågor slår in genom vattenporten och bryter den oskyddade återvägen.',routeImpact:'Ledens sjunkna tak försvinner under brytande vågor.',
    protectReturn:'Säkra den utvändiga trappan och för en ledlina till en låg båt i bakrännan. Förtöj båten i lä, så att {{target}} kan tas ut genom övervåningens fönster.',
    protectRoute:'Dra båten genom bakrännan i lä av den höga muren. Fäst ledlinor där strömmen går över de sjunkna taken.',
    protectionCost:'Två rep binds till trappan och båten. En person behöver stanna i båten under överföringen.',routeCost:'En person måste vada först med säkerhetslina. Gruppen riskerar att tappa utrustning i det svarta vattnet.',
    proofJourney:'Från tornfönstret kan ett bud ropa till utsikten. Därifrån går en skyddad stig till {{entry}}.'},
  {id:'road',wildLabel:'Den övergivna landsvägen',proseNames:{entry:'den övervuxna vägstenen',outlook:'kolarnas höjd',refuge:'den övergivna kvarnen',safe:'kolarnas raststuga',passage:'kvarnbron'},entry:'Den övervuxna vägstenen',outlook:'Kolarnas höjd',refuge:'Den övergivna kvarnen',safe:'Kolarnas raststuga',phenomenonAnchor:'den svartpolerade stenen vid kvarnbron',investigationRoute:'Gå runt kvarnbron genom den torra bäckfårans övre del. Markera vägen tillbaka från andra sidan av stenen och lämna en ledlina vid kvarngaveln.',
    landscape:'Landsvägen böjer av genom tät skog. Bakom en igenvuxen bäckfåra står en kvarn utan hjul, med fönster som vetter mot en kal höjd.',
    entryView:'{{trailEntry}} Någon har nyligen pressat sig igenom slånbuskarna vid vägstenen.',
    trace:'{{trailFollow}} {{mediumEvidence}}',
    witness:'{{witness}} såg en person med {{visual}} gå in genom porten till {{refuge}}. Personen gick ensam.',
    overlook:'Från höjden går det att urskilja {{visual}} bakom den övre luckan i {{refuge}}. Ett träd har fallit mot samma gavel.',
    passage:'Kvarnbron',approach:'bron framför kvarnens port',position:'Två står på bron, två ligger bakom kvarnens låga stengärde.',
    alternate:'Gå runt genom den torra bäckfårans övre del. Använd det fallna trädet vid gaveln och en ledlina för att nå kvarnens övre lucka.',
    alternateRisk:'Trädets bark lossnar under händerna. En person måste säkra linan inifrån innan resten av gruppen klättrar upp.',
    trailMedium:'ground',trailSurface:'leran vid vägstenen',snagPoint:'slånbusken',trailJunction:'kröken i bäckfåran',routeLink:'Därifrån leder bäckfåran till {{refuge}}.',approachMinutes:25,alternateMinutes:40,returnMinutes:25,
    refugeView:'Övre golvet håller längs väggarna. Mittpartiet har gett vika, men en smal avsats förbinder luckan med trappan.',
    workImpact:'Bäcken stiger över kvarnbron. Den vanliga återvägen blir ofarbar.',routeImpact:'Vatten rusar genom den låga bäckfåran och över vägen framför kvarnen.',
    protectReturn:'Säkra en lina från övre luckan till det fallna trädet och röj den högre stigen till {{safe}}. Återfärden kan då gå ovanför bäcken.',
    protectRoute:'Följ den höga skogskanten till kvarngaveln och säkra klättringen med en lina. Gruppen behöver inte gå över den översvämmade bron.',
    protectionCost:'Ett långt rep lämnas vid luckan. En person behöver hjälpa till vid nedfirningen.',routeCost:'Röj taggbuskarna vid gaveln och lämna en ledlina. Arbetet hörs in i kvarnen.',
    proofJourney:'Ett bud kan följa den höga stigen från kvarngaveln till {{entry}}, utan att gå över bron.'},
  {id:'mountain',wildLabel:'Bergspasset',proseNames:{entry:'den spruckna milstenen',outlook:'herdens utsikt',refuge:'det övergivna vakttornet',safe:'herdens stuga',passage:'tornets klipphylla'},entry:'Den spruckna milstenen',outlook:'Herdens utsikt',refuge:'Det övergivna vakttornet',safe:'Herdens stuga',phenomenonAnchor:'den svartpolerade stenen på klipphyllan',investigationRoute:'Ta den högre getstigen bakom klippväggen och fira ner en ledlina till klipphyllan på andra sidan markören.',
    landscape:'Vinden skrapar grus över passet. Ett vakttorn står på en avsats bortom ravinen; en smal hylla och en högre getstig leder dit.',
    entryView:'{{trailEntry}} En smal led lämnar passet och går mot ravinens kant.',
    trace:'{{trailFollow}} {{mediumEvidence}}',
    witness:'Från utsikten såg {{witness}} en person med {{visual}} gå uppför trappan till {{refuge}}. Ingen har kommit tillbaka över hyllan.',
    overlook:'Från den högre stigen går det att urskilja {{visual}} genom hålet i tornväggen. En repögla i muren kan nås från avsatsen ovanför.',
    passage:'Tornets klipphylla',approach:'den smala hyllan framför torntrappan',position:'Två står vid trappan, två har tagit skydd bakom stenarna ovanför klipphyllan.',
    alternate:'Följ den högre getstigen bakom klippväggen och fira ner en ledlina från avsatsen till hålet i tornväggen.',
    alternateRisk:'Lösa stenar kan rasa över hålet. En person behöver säkra kanten och en annan ta emot inne i tornet.',
    trailMedium:'ground',trailSurface:'kalkdammet vid milstenen',snagPoint:'törnbusken',trailJunction:'avsatsen ovanför ravinen',routeLink:'Från avsatsen syns klipphyllan fram till {{refuge}}.',approachMinutes:30,alternateMinutes:45,returnMinutes:30,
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
  {id:'shadow',label:'Den fastnaglade skuggan',magic:true,requiresItemTags:['light'],itemPlacement:'found',personFree:false,danger:true,foundState:'Personen är fast i ljuscirkeln men kan tala och röra armarna.',departure:'{{target}} såg ljus längre in bland ruinerna och gick efter det.',
    sign:'På en sten nära ingången finns bilden av en människa vars skugga är fastspikad i golvet.',
    truth:'{{target}} sitter levande vid {{objectDef}} i {{refuge}}. Skuggan ligger utsträckt över golvet och hålls fast av tre järnspikar. Personen kan tala och röra armarna men inte ta sig ur ljuscirkeln.',
    rule:'Bindningen finns bara där ljuset från {{objectDef}} träffar den fastspikade skuggan. Skym ljuset och skuggan löses upp. Dra ur spikarna och bindningen bryts även om {{objectDef}} fortsätter lysa. Skador på kroppen frigör inte skuggan.',
    targetWish:'Vill lämna platsen och varnar för ljuset, som fångar skuggan på den som står i det. Kan visa att handen kan passera ljuscirkelns kant när ljuskällan skärmas av.',
    aftermath:'{{objectDef}} kan fånga en ny skugga om ljuset åter träffar de kvarvarande spikarna. Gruppen kan slå ut spikarna eller ta {{objectDef}} med sig.',
    actions:[
      {id:'darken',leavesDanger:true,label:'Skym ljuset och led personen ur cirkeln',minutes:15,action:'Täck {{objectDef}} med tät väv, en sköld eller ett annat ogenomskinligt skydd. Hjälp {{target}} förbi spikarna innan ljuset släpps fram igen.',cost:'Den som går in i ljuscirkeln för att hjälpa riskerar att själv bli fast. Prova skyddet från kanten först.',success:'{{target}} är utanför ljuscirkeln och kan röra sig fritt. Personen är fortfarande kvar i {{refuge}}.'},
      {id:'nails',leavesDanger:false,label:'Dra ur skuggans järnspikar',minutes:25,action:'Använd ett brytjärn, en sten som hävstång eller annan lämplig utrustning för att lossa de tre spikarna. {{target}} kan visa var skuggan hålls fast.',cost:'När en spik lossnar rycker skuggan våldsamt. Den som står för nära kan slås mot golvet.',success:'Skuggan följer kroppen igen. {{target}} kan lämna rummet, och spikarna kan inte längre fånga någon här.'}
    ]},
  {id:'echo',label:'Den lockande rösten',magic:true,requiresItemTags:['sound','clapper'],itemPlacement:'found',personFree:false,danger:true,foundState:'Personen är fångad av den upprepade rösten.',departure:'{{target}} hörde rösten från en människa som sedan länge är död och gick efter den.',
    sign:'En bekant röst ropar två gånger med exakt samma tonfall. Mellan ropen hörs ett svagt kläppslag, även när vinden ligger stilla.',
    truth:'{{target}} sitter vid {{objectIndef}} i {{refuge}}. Vid varje slag svarar personen någon som ingen annan kan se. Den döda röst som hörs är ett eko som {{objectDef}} skapar.',
    rule:'Varje hörbart klockslag lockar den som hör det tillbaka till {{objectDef}}. När kläppen hålls stilla tystnar rösten och personen blir klar i huvudet. Den som inte hör klangen påverkas inte. {{objectDef}} kan inte tala utan kläppslag.',
    targetWish:'Vill höra rösten en sista gång men kan be om hjälp när klockan tystnar. Vet att en levande persons röst låter annorlunda än de upprepade ropen.',
    aftermath:'{{objectDef}} fortsätter locka om den lämnas med fri kläpp. Att binda eller ta bort kläppen hindrar fler från att fångas.',
    actions:[
      {id:'silence',leavesDanger:false,label:'Håll kläppen i {{objectDef}} stilla',minutes:15,action:'Nå {{objectDef}} utan att slå till den. Bind eller ta loss kläppen och tala med {{target}} när rösten tystnat.',cost:'Ett oavsiktligt slag lockar även hjälparen närmare. En annan person bör hålla en ledlina utanför klockans räckhåll.',success:'{{objectDef}} är tyst. {{target}} kan välja att följa gruppen därifrån.'},
      {id:'deafen',leavesDanger:true,label:'Ta personen bortom klangen',minutes:25,action:'Dämpa allas hörsel med tyg och använd en ledlina. Låt {{target}} prova att röra sig när klangen inte längre hörs och led personen ut ur rummet utan att släppa hörselskyddet.',cost:'Gruppen kan inte höra varningar under förflyttningen. {{objectDef}} lämnas verksam om ingen också binder kläppen.',success:'{{target}} har kommit bortom klangen och kan styra sina steg själv. Återfärden till säker plats återstår.'}
    ]},
  {id:'collapse',label:'Raset',magic:false,requiresItemTags:['rigid'],itemPlacement:'carried',personFree:false,danger:true,foundState:'Personen har foten klämd under en sten och behöver hjälp att komma loss.',departure:'{{target}} gav sig in i ruinerna för att undersöka ett nytt hål i muren.',
    sign:'Färska stenflisor ligger i dammet. Tre knackningar hörs, följda av en paus och tre nya slag.',
    truth:'Ett ras har stängt den inre trappan i {{refuge}}. {{target}} är vid medvetande på andra sidan men har fått foten klämd under en lös sten. {{objectDef}} används för att knacka efter hjälp.',
    rule:'Stenen vilar delvis mot en sprucken bjälke. Om bjälken rubbas utan stöttning faller mer murverk. Genom öppningen i sidan kan gruppen nå personen utan att röja hela trappan.',
    targetWish:'Vill komma ut. Kan peka ut bjälken som bär muren och hjälpa till att lägga en lina runt stenen.',
    aftermath:'Trappan är fortfarande skadad även efter räddningen. En varning eller avspärrning kan hindra nästa besökare från att gå in där.',
    actions:[
      {id:'brace',leavesDanger:true,label:'Stötta bjälken och lyft undan stenen',minutes:30,action:'Lås den spruckna bjälken med stöttor och lossa stenen med en hävstång. Låt {{target}} dra undan foten innan lasten släpps ner.',cost:'Två personer måste hålla stöttningen medan en tredje hjälper till vid stenen. Rätt underlag behöver ordnas först.',success:'{{target}} är fri från stenen men behöver hjälp på återvägen.'},
      {id:'side',leavesDanger:true,label:'Arbeta genom öppningen i sidan',minutes:25,action:'Ta en lina genom sidoöppningen, säkra stenen från den sidan och dra undan den från foten. Hjälp sedan {{target}} genom öppningen utan att belasta den skadade trappan.',cost:'En person måste krypa genom en trång öppning. Mer utrustning än en lina och ett litet verktyg får inte plats samtidigt.',success:'{{target}} har kommit förbi raset. Trappan är fortfarande instabil.'}
    ]}
,
  {id:'lost',label:'Vilse i ruinerna',magic:false,requiresItemTags:['portable'],itemPlacement:'carried',personFree:true,danger:false,foundState:'Personen kan röra sig fritt men hittar inte tillbaka.',
    departure:'{{target}} tog en sidoväg för att undersöka ruinerna och tappade sedan riktningen.',
    sign:'Små stenhögar markerar flera avtagsvägar. En av markeringarna har strukits över när personen märkte att vägen ledde tillbaka till samma plats.',
    truth:'{{target}} vilar i {{refuge}} efter en natt av misslyckade försök att hitta tillbaka. Personen är trött, vid medvetande och fullt rörlig.',
    rule:'Personen kan lämna platsen direkt men känner inte igen vägen ut. En utpekad färdväg, följeslagare eller tydliga vägmarkeringar räcker för att hjälpa personen hem.',
    targetWish:'Vill följa med till {{safe}} och kan berätta vilka återvändsgränder som redan har prövats.',
    aftermath:'Personen kan visa vilka vägmarkeringar som är missvisande. De kan rättas innan fler går vilse.',actions:[]},
  {id:'hiding',label:'Håller sig undan',magic:false,requiresItemTags:['portable'],itemPlacement:'carried',personFree:true,danger:false,foundState:'Personen är oskadd och håller sig undan av egen vilja.',
    departure:'{{target}} lämnade den vanliga leden för att skaka av sig någon som tycktes följa efter.',
    sign:'Spåren gör en tvär vändning bakom en sten och fortsätter först när leden inte längre syns från vägen.',
    truth:'{{target}} gömmer sig i {{refuge}} efter att ha märkt att någon följde efter. Personen är oskadd och kan röra sig fritt.',
    rule:'En öppen återfärd kan visa förföljaren var personen finns. En dold väg eller en avledningsmanöver ger personen ett skäl att följa med. Hot och tvång får personen att dra sig undan igen.',
    targetWish:'Vill nå {{safe}} utan att bli förföljd. Kan beskriva den gestalt som syntes bakom på vägen och hjälpa till att välja en dold återväg.',
    aftermath:'Vem som följde efter och varför är ännu oklart. Personen kan själv välja vem som ska få veta vad som hände.',actions:[]}
];

export const missingPersonSkeleton={id:'missing_person',label:'En försvunnen person',
  start:'{{target}} har varit försvunnen sedan igår och sågs senast vid {{entry}}. Personen {{lastSeenClause}}. Syskonet {{sibling}} visar gruppen platsen och ber dem ta reda på vad som har hänt.',
  goal:'Hitta {{target}} och hjälp personen levande till {{safe}}.',
  initial:{peopleExposed:true,partnerWaiting:true,routeKnown:false,proofKnown:false,aAccess:true,bAccess:true,releaseAAllowed:true,workProtected:false,routeProtected:false,reliefDelivered:false},
  goals:{peopleExposed:false,partnerWaiting:false},
  actions:[
    {id:'track',label:'Följ spåren från platsen där personen sågs senast',site:'entry',minutes:15,requires:{routeKnown:false},effects:{routeKnown:true},action:'{{trace}}',success:'Spåren visar hur gruppen kan nå {{refuge}}.',cost:'Spårandet syns för andra som följer efter.'},
    {id:'witness',label:'Fråga vittnet',site:'outlook',minutes:15,requires:{routeKnown:false},effects:{routeKnown:true},action:'{{witnessClue}} Be vittnet peka ut vägen från utsikten.',success:'Vittnet har pekat ut {{refuge}} och vägen dit.',cost:'Vittnet vill veta vad gruppen hittar, men håller inte inne med den grundläggande uppgiften.'},
    {id:'overlook',label:'Undersök platsen från utsikten',site:'outlook',minutes:20,requires:{routeKnown:false},effects:{routeKnown:true},action:'{{overlookClue}} Jämför utsikten med stigarna och ingångarna.',success:'Gruppen har sett {{visual}} vid {{refuge}} och vet hur platsen kan nås.',cost:'Utsikten är exponerad. Någon vid platsen kan se dem lika tydligt.'},
    {id:'alternate',label:'Säkra vägen runt den vanliga ingången',site:'passage',minutes:30,requires:{routeKnown:true,routeProtected:false},effects:{aAccess:true,routeProtected:true},action:'{{alternate}} {{alternateRisk}}',success:'En skyddad väg går runt den vanliga ingången.',cost:'Gruppen behöver rep och någon som kan gå först och säkra vägen.'},
    {id:'find',label:'Ta sig in och hitta personen',site:'refuge',minutesFrom:'approachMinutes',requires:{routeKnown:true,aAccess:true,partnerWaiting:true},effects:{partnerWaiting:false,proofKnown:true},action:'Följ den öppna eller förberedda vägen till {{refuge}}. Undersök rummen och nå fram till {{target}}.',success:'{{target}} är hittad och vid liv. {{foundState}} Återfärden till {{safe}} återstår.',cost:'Den som går först behöver kunna dra sig tillbaka. {{alternateRisk}}'},
    {id:'return',label:'Hjälp personen tillbaka till säkerhet',site:'safe',minutesFrom:'returnMinutes',requires:{partnerWaiting:false,personFree:true,bAccess:true,peopleExposed:true},effects:{peopleExposed:false},action:'Låt {{target}} följa med av egen vilja. Hjälp personen längs den öppna eller förberedda återvägen till {{safe}} och lämna över till {{sibling}}.',success:'{{target}} är i säkerhet vid {{safe}}. Notera de föremål, löften och faror som gruppen lämnat efter sig.',cost:'En skadad eller utmattad person kan behöva bäras. Avdela hjälp i stället för att lämna personen ensam.'}
  ]
};

export const investigationSkeleton={
  id:'investigation',
  label:'Undersök ett fenomen',
  start:'Sedan gårdagen leder stigen från {{entry}} tillbaka till samma plats, fast de som går den minns att de fortsatte framåt. {{witness}} ber gruppen ta reda på vad som sluter vägen innan fler försöker passera.',
  goal:'Bekräfta vad som får vägen att sluta sig och bryt slingan.',
  truth:'{{anchor}} har en polerad svart yta som fångar den fallande solens ljus. En ristad båge kastar tillbaka skenet mot stigen. När bågen träffar stigen viker vägen in i sig själv och för den som passerar tillbaka till {{entry}}. En tygskärm stoppar slingan under ett prov. Att täcka ytan eller vrida den ur riktning bryter den verksamma bindningen.',
  initial:{
    traceKnown:false,witnessClueKnown:false,patternSeen:false,ruleKnown:false,phenomenonStopped:false,
    proofKnown:false,causeDanger:true,peopleExposed:true,partnerWaiting:false,routeKnown:false,
    aAccess:true,bAccess:true,releaseAAllowed:true,workAccessible:true,workProtected:false,routeProtected:false,reliefDelivered:false,
    resistanceActive:true
  },
  goals:{ruleKnown:true,phenomenonStopped:true},
  actions:[
    {id:'trace_loop',label:'Lämna ett märke och följ stigen',site:'entry',minutes:20,requires:{traceKnown:false,aAccess:true,workAccessible:true},effects:{traceKnown:true},
      action:'Ritsa ett tydligt märke vid {{entry}} och låt en person följa stigen förbi {{anchor}} medan de andra följer tiden och riktningen. När vandraren kommer tillbaka kan ni jämföra märket och det som hänt under tiden.',
      success:'Ni har sett att leden verkligen sluter sig. Orsaken är fortfarande okänd.',
      cost:'Den som går först riskerar att skiljas från gruppen om de tappar synkontakten.'},
    {id:'ask_witness',label:'Hör vad den återvändande vägfararen minns',site:'outlook',minutes:15,requires:{witnessClueKnown:false},effects:{witnessClueKnown:true},
      action:'Be {{witness}} beskriva resan steg för steg och rita ut var solen och {{anchor}} syntes när stigen vände tillbaka.',
      success:'Vägfararens minne pekar mot en skarp ljusreflex vid {{anchor}}. Det behöver prövas.',
      cost:'Vittnet är rädd för att gå leden igen, men berättar vad som faktiskt hände.'},
    {id:'watch_the_path',label:'Följ en vandring från utsikten',site:'outlook',minutes:20,requires:{patternSeen:false,workAccessible:true},effects:{patternSeen:true},
      action:'Låt en person följa stigen medan resten håller uppsikt från {{outlook}}. Följ vandraren hela vägen förbi {{anchor}} och notera var hen åter syns.',
      success:'Från höjden ser ni vandraren försvinna vid {{anchor}} och återkomma vid {{entry}} utan att ha vänt.',
      cost:'Utsikten är exponerad. En annan iakttagare kan se gruppen lika tydligt.'},
    {id:'test_reflection',label:'Prova om en skärm bryter slingan',site:'passage',minutes:20,requires:{traceKnown:true,aAccess:true,workAccessible:true,ruleKnown:false},effects:{ruleKnown:true,proofKnown:true},
      action:'Skärma av {{anchor}} med tät väv medan en person går över den punkt där vägen brukar vika. Ta bort skärmen efter provet och upprepa samma sträcka.',
      success:'Med ytan täckt går vandraren vidare. När skärmen tas bort sluts vägen igen. Ni har bekräftat vad som utlöser fenomenet.',
      cost:'Den som håller skärmen måste stå nära den verksamma reflexen.'},
    {id:'test_shadow',label:'Ändra ljusets vinkel under ett prov',site:'passage',minutes:20,requires:{witnessClueKnown:true,aAccess:true,workAccessible:true,ruleKnown:false},effects:{ruleKnown:true,proofKnown:true},
      action:'Låt {{witness}} rikta en sköld mot {{anchor}} medan en annan person följer stigen. Flytta skölden stegvis och jämför var vägen sluter sig.',
      success:'Slingan uppstår bara när den polerade ytan kastar sin reflex över stigen. Vittnets minne stämmer med det ni själva ser.',
      cost:'Den som följer stigen behöver en medhjälpare som kan kalla tillbaka gruppen.'},
    {id:'test_marker',label:'Jämför markören med återvägen',site:'passage',minutes:20,requires:{patternSeen:true,aAccess:true,workAccessible:true,ruleKnown:false},effects:{ruleKnown:true,proofKnown:true},
      action:'Märk {{anchor}} tillfälligt och låt en person följa stigen medan ni vrider markören en liten bit. Se om vandraren återkommer på samma plats.',
      success:'När markören vrids flyttar sig punkten där stigen sluter sig. Ni har bekräftat att reflexen styr slingan.',
      cost:'Markören är tung och står nära en osäker kant.'},
    {id:'cover_anchor',label:'Täck den polerade ytan',site:'refuge',minutes:20,requires:{ruleKnown:true,aAccess:true,workAccessible:true,phenomenonStopped:false},effects:{phenomenonStopped:true,causeDanger:true},
      action:'Fäst en tät, matt väv över {{anchor}} och säkra kanterna så att vinden inte lyfter den.',
      success:'Vägen går att färdas igen. Bindningen kan återkomma om täckningen lossnar.',
      cost:'Täckningen behöver kontrolleras efter oväder och varje gång någon flyttar markören.'},
    {id:'turn_anchor',label:'Vrid markören ur solens riktning',site:'refuge',minutes:30,requires:{ruleKnown:true,aAccess:true,workAccessible:true,phenomenonStopped:false},effects:{phenomenonStopped:true,causeDanger:false},
      action:'Lossa markörens fästen och vrid den polerade ytan mot berget. Fäst den i det nya läget så att solstrålen inte längre träffar stigen.',
      success:'Slingan har brutits. Markören kan stå kvar utan att styra vägen tillbaka.',
      cost:'Den gamla riktningen var ristad som en vägvisare. Att ändra den kan kräva att ni förklarar beslutet för dem som vårdar platsen.'}
  ]
};

export const investigationResistanceBindings={
  profiteer:{
    label:'En samlare bevakar markören',
    role:'stensamlaren',
    intro:'{{antagonist}} vill åt den polerade stenen och låter ingen undersöka den utan att först lova bort fyndet.',
    signs:'Fyra medhjälpare står vid {{approach}}. De kan hindra gruppen från att nå {{anchor}}, men de vill helst slippa ett slagsmål.',
    details:'Samlaren tänker ta stenen när vägen öppnas. Medhjälparna vill ha betalt och kan lämna uppdraget om de får en rimlig väg därifrån.',
    event:{label:'Medhjälparna spärrar vägen till markören',text:'Två medhjälpare ställer sig vid {{approach}} och hindrar gruppen från att nå {{anchor}}.'},
    reactions:['När slingan är bruten förlorar samlaren sitt övertag. Kravet på stenen kan finnas kvar.'],
    actions:{
      deal:{label:'Övertyga samlaren att släppa fram gruppen',site:'entry',action:'Tala med {{antagonist}} vid {{approach}}. Förhandla om vad gruppen får undersöka och vilka villkor som gäller för stenen.',success:'Medhjälparna släpper fram gruppen till {{anchor}}.',cost:'Ett löfte om stenen eller en annan eftergift behöver följas upp.'},
      break_blockade:{label:'Ta sig förbi bevakningen',site:'entry',action:'Använd en omväg förbi {{approach}} eller få medhjälparna att lämna ställningen.',success:'Gruppen har en väg fram till {{anchor}}.',cost:'Ett öppet bråk kan skada någon eller göra återvägen svårare.'}
    }
  },
  storm:{
    label:'Stormen hotar leden och markören',
    intro:'Stormen närmar sig. Gruppen behöver hinna undersöka slingan eller förbereda skyddade vägar in och ut.',
    signs:'{{weatherSigns}}',
    details:'Räkna tid för genomförda insatser. Vinden tilltar efter 30 minuter, den oskyddade arbetsplatsen utsätts efter 90 minuter och den vanliga vägen stängs efter 150 minuter.',
    clock:[
      {label:'Första vindstötarna',text:'Vinden tilltar. Leden är ännu öppen.'},
      {label:'Arbetsplatsen utsätts',text:'{{workImpact}}',consequences:['Undersökningen måste avbrytas tills arbetsplatsen fått skydd.','Skyddet håller. Arbetet kan fortsätta.']},
      {label:'Den vanliga vägen stängs',text:'{{routeImpact}}',consequences:['Gruppen behöver ordna en skyddad väg.','Den förberedda omvägen ligger i lä och går att använda.']}
    ],
    reactions:['Både arbetsplatsen och färdvägen är skyddade. Stormen fortsätter, men stoppar inte längre undersökningen.'],
    actions:{
      shelter_work:{label:'Skydda platsen där slingan undersöks',site:'refuge',action:'Spänn upp en stormväv över arbetsytan vid {{anchor}} utan att skymma den polerade ytan eller ljusbanan. Fäst väven i lä och led regnvattnet bort från stigen.',success:'Arbetsplatsen är skyddad. Färdvägen behöver fortfarande säkras.',cost:'Fästena och väven måste tåla vindbyarna. Lämna en fri sträcka så att provvandringen fortfarande går att upprepa.'},
      secure_route:{label:'Ordna en skyddad väg förbi slingan',site:'entry',action:'{{investigationRoute}}',success:'En skyddad väg går förbi den farliga passagen. Arbetsplatsen behöver eget skydd.',cost:'En person behöver gå först och säkra omvägen. Lämna en ledlina så att resten av gruppen hittar samma väg.'}
    }
  },
  unrest:{
    label:'En orolig skara vill förstöra markören',
    intro:'Vägfararna fruktar att slingan ska fånga fler. En skara samlas vid {{entry}} och kräver att {{anchor}} slås sönder.',
    signs:'{{witness}} vet att ingen har undersökt markören ordentligt. Flera i skaran håller redan verktyg och facklor.',
    details:'Ett tydligt prov kan visa hur slingan fungerar. Skaran får ingen automatisk tidsgräns. Registrera ett ingripande först när det händer i spelet.',
    event:{label:'Skaran spärrar återvägen',text:'Skaran ställer sig vid {{approach}} och vill inte släppa fram någon innan de fått se bevis.'},
    reactions:['När slingan är bruten lugnar skaran sig. Skador på platsen och löften som redan getts finns kvar.'],
    actions:{
      relief_delivery:{label:'Visa skaran resultatet av provet',site:'entry',requires:{ruleKnown:true,proofKnown:true},action:'Visa resultatet av ert kontrollerade prov och låt en vägfarare bekräfta vad som hände. Be skaran hjälpa till att hålla vägen fri.',success:'Skaran har sett beviset och släpper fram gruppen. Markören är fortfarande orörd.',cost:'Vittnet utsätter sig för samma risk som gruppen.'}
    }
  }
};

// Bind the SAME resistance rules to a new domain. These are lexical/context
// bindings, not environment × cause stories and not alternate effect tables.
const pressureText={
  profiteer:{requiredItemTags:['valued'],label:'En rival bland ruinerna',role:'gravplundraren',intro:'{{antagonist}} är ute efter {{objectDef}} men vågar inte gå in i {{refuge}}. Fyra medhjälpare håller {{approach}} och tänker ta {{objectDef}} från den som kommer ut.',
    signs:'{{position}} Ingen av dem har ännu nått {{target}}.',
    details:'Rivalen erbjuder fri passage om gruppen lämnar ifrån sig {{objectDef}} efter räddningen. Medhjälparna vill ha byte och överlever hellre än håller ställningen till sista man. {{alternateRisk}}',
    event:{label:'Rivalen täpper till vägen in',text:'Medhjälparna sluter sig kring {{approach}} och avvisar alla som närmar sig. En förberedd omväg kan fortfarande användas.'},
    reactions:['{{target}} är i säkerhet. Rivalen kan inte längre stoppa räddningen här, men kravet på {{objectDef}} och eventuell hämnd finns kvar.'],
    actions:{deal:{label:'Spela ut rivalen och medhjälparna',action:'Tala med {{antagonist}} från skydd vid {{approach}}. {{objectDef}} är priset för fri passage. Gruppen kan erbjuda föremålet, visa varför det vore farligt att ta det eller få medhjälparna att överge rivalen.',success:'Den vanliga ingången är öppen. Rivalens övriga avsikter försvinner inte.',cost:'Ett löfte om {{objectDef}} behöver hållas eller få följder. En bluff kan upptäckas när rivalen går in.'},break_blockade:{label:'Bryta eller smita förbi rivalens ställning',action:'Använd skydd och den alternativa vägen, eller driv bort de fyra medhjälparna från {{approach}}. {{position}}',success:'Gruppen har en väg förbi rivalens ställning.',cost:'En strid eller upptäckt kan skada gruppen och göra en senare återfärd farligare.'}}},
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
    actions:{relief_delivery:{label:'Förmedla ett färskt livstecken',site:'refuge',requires:{proofKnown:true},action:'{{proofAction}} {{proofJourney}} Visa tecknet, låt de närstående bekräfta beskedet och få skaran att röja återvägen i stället för att bränna platsen.',success:'Skaran har fått ett livstecken och hjälper till att öppna återvägen. Personen är ännu inte räddad.',cost:'En budbärare och någon ur skaran måste följa beskedet hela vägen och ordna hjälpen.'}}}
};
export const wildResistanceBindings=labResistances.map(r=>({id:r.id,...pressureText[r.id]}));
