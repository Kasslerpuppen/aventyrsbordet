// Components describe a relationship or an entity's affordances, never a scene sequence.
// A focus supplies facts about its function, movement and consent. Patterns supply
// opposing intentions. Structures supply routes and opportunities to intervene.
export const conflictPatterns = [
  {
    id: 'access', label: 'Någon undanhåller det andra behöver', short: 'Spärrad tillgång',
    premise: 'En motpart har spärrat en tillgång för att reservera den för ett eget behov.',
    opponent: 'Evakueringsbefäl',
    relation: '[guide] behöver hjälp nu. [opponent] vill behålla en reserv för sin evakueringskolonn och har förbjudit andra att använda tillgången.',
    offer: 'Ordna en kontrollerbar reserv för evakueringskolonnen, eller visa hur dess behov kan tillgodoses samtidigt.',
    whyNow: 'Evakueringskolonnen har sänt bud om att förberedelserna ska slutföras. När den anländer verkställs ordern.',
    resource: 'en bevakad order, fyra vakter och rätten att omfördela kolonnens transportmedel',
    weakness: 'Vakterna följer en skriftlig order. Befälet kan återkalla den, och utan vakternas medverkan går den inte att genomdriva.',
    leverage: 'Kolonnen behöver en ledig vagn och två erfarna vägvisare. [guide] kan bidra med det ena; gruppen behöver ordna det andra.',
    controlSign: 'En order med evakueringskolonnens sigill ligger framme. Fyra vaktpass är uppskrivna på en tavla.',
    firstStep: 'Vakterna går till sina poster och börjar neka nya besökare.',
    secondStep: 'Befälet låter genomföra den sista förberedelsen. Gruppen kan fortfarande ingripa mot genomförandet.',
    planActive: 'Ordern om ensamrätt gäller fortfarande',
    reachActive: 'Vakterna kan fortfarande verkställa ordern vid den berörda tillgången'
  },
  {
    id: 'pursuit', label: 'Någon försöker slå ut det andra behöver', short: 'Ett mål under hot',
    premise: 'En motpart förbereder ett konkret ingrepp för att hindra andra från att använda en tillgång.',
    opponent: 'Patrullbefäl',
    relation: '[guide] vill bevara en livsviktig funktion. [opponent] tänker slå ut den för att försvåra för en förföljande styrka, trots följderna för dem som redan är här.',
    offer: 'Visa hur den förföljande styrkan kan hejdas på en annan plats och pröva att den ersättande spärren verkligen håller.',
    whyNow: 'Patrullens spanare har återvänt. Befälet har nu gett manskapet order att göra sig redo att ingripa.',
    resource: 'fyra patrullvakter, en spanare och redskap för det planerade ingreppet',
    weakness: 'Patrullen behöver spanarens vägmarkeringar och sina redskap. Utan dem måste den stanna och förbereda en ny plan.',
    leverage: 'En smal passage på förföljarnas väg kan spärras utan att den lokala tillgången slås ut. [guide] har arbetskraft men saknar spanarens karta.',
    controlSign: 'En karta visar patrullens marschväg. Vid dörren ligger packade redskap med samma märkning som på ordern.',
    firstStep: 'Spanaren märker ut vägen och patrullen lastar sina redskap.',
    secondStep: 'Patrullen lämnar samlingsplatsen. De som står kvar vid målet måste få en varning eller en reträttväg.',
    planActive: 'Patrullens order att slå ut funktionen gäller fortfarande',
    reachActive: 'Patrullen har kvar de resurser och den åtkomst som ingreppet kräver'
  }
];

export const playStructures = [
  {
    id: 'open', label: 'Flera angreppspunkter',
    description: 'Börja med de utsatta, undersök tillgången, sök praktisk hjälp eller gå direkt till motparten. Flera insatser kan göras oberoende av varandra.',
    edges: [['entry', 'witness'], ['entry', 'source'], ['entry', 'control'], ['witness', 'source'], ['witness', 'control']],
    choice: 'En insats mot ordern, en insats på själva platsen och hjälp åt de utsatta förändrar olika delar av situationen. Ingen av dem kräver ett avslutande möte med befälet.'
  },
  {
    id: 'race', label: 'Kapplöpning',
    description: 'Motparten förbereder sitt genomförande samtidigt som gruppen agerar. En särskild passage ger möjlighet att hinna före eller hejda det på vägen.',
    edges: [['entry', 'witness'], ['entry', 'source'], ['witness', 'source'], ['witness', 'control'], ['entry', 'intercept'], ['control', 'intercept'], ['intercept', 'source']],
    choice: 'Välj mellan att hinna till målet, förbereda en insats längs motpartens väg eller påverka ordern vid samlingsplatsen. En grupp som delar upp sig kan göra mer, men har mindre stöd på varje plats.'
  }
];

export const focusProfiles = [
  {
    id: 'medicine', kind: 'object', label: 'Föremål · läkemedelskista', title: 'Läkemedlen',
    subject: 'läkemedelskistan', function: 'behandla de febersjuka i lägret',
    affected: 'de febersjuka i lägret', capabilities: ['portable', 'divisible'],
    properties: 'Två personer kan bära kistan. Flaskorna kan fördelas mellan flera mottagare, men varje utdelad dos minskar förrådet.',
    opening: 'Vid sjuklägret ligger människor under filtar. En fältskötare visar en tom medicinlåda och en lista över dem som behöver hjälp.',
    visible: 'De sjukas nästa utdelning har ställts in. En oanvänd läkemedelskista står samtidigt vid [site.source].',
    sourceSee: 'Kistan är märkt med sjuklägrets symbol. En lastögla sitter i varje gavel och flaskorna är packade i lösa fack.',
    sourceDo: 'Kontrollera innehållet, planera hur kistan kan bäras ut eller dela upp flaskorna mellan bärare.',
    sourceRisk: 'En hård stöt kan förstöra flaskor. Flyttas hela kistan blir andra mottagare utan sin del.',
    accessPlan: 'reservera läkemedelskistan för de egna sårade och föra bort den med evakueringskolonnen',
    pursuitPlan: 'bränna läkemedelskistan så att den förföljande styrkan inte kan använda medicinen',
    accessFinal: 'Kolonnen för bort läkemedelskistan. De sjuka i lägret står kvar utan de doser som behövs.',
    pursuitFinal: 'Patrullen bränner kistan. Medicinen är förlorad och de sjuka behöver vård eller transport från annat håll.',
    accessAfterHelp: 'Kolonnen för bort kistan med den återstående medicinen. Alla sjuka i lägret har redan fått dagens behandling; nästa behandling eller andra mottagare behöver en ny lösning.',
    pursuitAfterHelp: 'Patrullen bränner den kvarvarande medicinen. Dagens doser har redan använts till behandlingen i lägret, men nästa behandling kräver en ny leverans.',
    accessPreparation: 'Kistan märks för avhämtning och lastas på kolonnens vagn.',
    pursuitPreparation: 'Patrullen tar fram olja och en brandfilt för att kunna förstöra innehållet.',
    guideLabel: 'Fältskötare', guideResources: 'två bärare, en vårdvagn och ett tält för de sjukaste',
    guideLimit: 'Kan avvara vårdvagnen eller bärarna, men då blir transporten av de sjukaste svårare.',
    exchange: 'Kolonnen behöver en ledig vagn och två bärare. [guide] har en vårdvagn och två bärare, men de används till de sjukaste. Gruppen kan ordna en ersättning eller ta över deras arbete.',
    accessEvidence: 'Kistans transportbricka har bytts till kolonnens märkning. Den ursprungliga mottagaren är fortfarande sjuklägret.',
    pursuitEvidence: 'Vid kistan finns en markering för brännbart gods och ett beställt oljekrus. Lådorna intill saknar samma markering.',
    helperLabel: 'Fältapotekare', helperResources: 'en innehållsförteckning, vadderade bärväskor och kunskap om hur flaskorna ska fördelas',
    helperGoal: 'få medicinen till patienter utan att förstöra andra mottagares enda reserv',
    helperKnowledge: 'flaskorna kan delas upp och föras ut i flera mindre förpackningar',
    helperLimit: 'Kan fördela det som finns men inte framställa en ny leverans under detta spelmöte.',
    supportSee: 'Tomma bärväskor ligger bredvid en kopia av kistans innehållsförteckning.',
    supportDo: 'Förbered bärväskor, beräkna en begränsad utdelning eller jämför vilka mottagare som behöver medicin.',
    direct: {id: 'carry', label: 'För kistan till de sjuka', capability: 'portable', action: 'Ordna två bärare och en väg från [site.source] till [site.entry]. Använd bärväskorna vid [site.witness] om lasten behöver delas.', success: 'Medicinen har nått sjuklägret och delats ut. Motpartens ursprungliga plan kan inte längre nå kistan där den väntades finnas.', cost: 'Kistan används vid lägret. Andra mottagare behöver en ny leverans och motparten kan kräva ersättning.', setback: 'Transporten hejdas. Säkra flaskorna och välj en annan utfart eller lämna tillbaka lasten medan ni påverkar ordern.', effects: {controlHeld: false, peopleExposed: false}},
    alternative: 'Flytta de svårast sjuka med vårdvagnen till ett annat läger. Det räddar människor men lämnar medicinfrågan öppen.',
    sites: {entry: 'Sjuklägret', witness: 'Fältapoteket', control: 'Befälets kvarter', source: 'Förrådshuset', intercept: 'Lastvägens vägskäl', reserve: 'Det gamla sjukskjulet'}
  },
  {
    id: 'lockkeeper', kind: 'person', label: 'Person · slussmästare', title: 'Slussmästaren',
    subject: '[witness]', function: 'öppna slussen så att de strandade båtarna kan passera',
    affected: 'besättningarna och passagerarna på de strandade båtarna', capabilities: ['mobile', 'autonomous', 'canTeach'],
    properties: '[witness] har en egen vilja och kan gå med på att hjälpa, lämna platsen eller lära upp en ersättare. Tillträde till personen innebär inte samtycke.',
    opening: 'Båtar ligger tätt framför den stängda slussen. Från en kaj ropar en passagerare att dricksvattnet snart är slut.',
    visible: 'Båtfolket får inga besked om när slussen kan öppnas. [witness] finns vid manöverhuset men har ännu inte lovat att hjälpa.',
    sourceSee: '[witness] står vid slussens manöverhus med en packad väska. Genom ett fönster syns kugghjulens nötta lägesmärken.',
    sourceDo: 'Tala direkt med [witness], undersök slussen eller ordna det skydd som personen begär innan hjälpen kan börja.',
    sourceRisk: '[witness] vägrar arbeta under tvång. Ett felaktigt öppningsförsök kan skada porten och stänga farleden för längre tid.',
    accessPlan: 'hålla [witness] tillgänglig enbart för den egna kolonnens passage',
    pursuitPlan: 'ta [witness] i förvar så att ingen kan öppna slussen för den förföljande styrkan',
    accessFinal: 'Kolonnen för [witness] vidare till nästa sluss. De strandade båtarna blir kvar utan en van operatör.',
    pursuitFinal: 'Patrullen för [witness] till sitt förvar. Båtarna blir kvar och en fri medhjälpare måste återställa möjligheten till passage.',
    accessAfterHelp: 'Kolonnen för [witness] vidare till nästa sluss. De strandade båtarna har redan passerat. Personen och nya båtlag kan fortfarande behöva hjälp.',
    pursuitAfterHelp: 'Patrullen för [witness] till sitt förvar. De strandade båtarna har redan passerat. Personen behöver nu en egen väg ur förvaret.',
    accessPreparation: 'En eskort kallas fram för att följa [witness] till kolonnens båtar.',
    pursuitPreparation: 'Patrullen hämtar en förvaringsorder och delar upp sig för att bevaka manöverhusets dörrar.',
    guideLabel: 'Båtlagets företrädare', guideResources: 'två mindre båtar, rep och besättningar som kan arbeta vid slussen',
    guideLimit: 'Kan låna ut en båt, men då försvinner båtlagets reserv för att hämta strandade passagerare.',
    exchange: 'Kolonnen behöver ett erfaret båtlag till sin passage. [guide] har vana besättningar men måste behålla folk till passagerarnas båtar. Gruppen kan ta över en av uppgifterna.',
    accessEvidence: '[witness] berättar att befälet har förbjudit arbete åt andra båtlag och krävt beredskap för kolonnens passage.',
    pursuitEvidence: '[witness] har fått en kopia av förvarsordern och pekar ut spanaren som redan har kontrollerat manöverhusets utgångar.',
    helperLabel: 'Slussmästare', helperResources: 'slussens nyckel, kunskap om kugghjulens lägesmärken och möjlighet att lära upp en ersättare',
    helperGoal: 'få sin familj till en säker kaj och därefter själv välja om hjälpen ska ges på plats eller genom en ersättare',
    helperKnowledge: 'slussen kan öppnas säkert efter en avlastning; en ersättare behöver först öva manövern utan båtar',
    helperLimit: 'Går med på att hjälpa först när familjen har nått en säker kaj. Tvång eller ett löfte utan genomförd hjälp räcker inte.',
    supportSee: 'En arbetsjournal visar slussens lägesmärken. Ett meddelande anger vid vilken kaj slussmästarens familj väntar.',
    supportDo: 'Läs arbetsjournalen, förbered familjens båtfärd eller öva avlastningen av slussporten.',
    direct: {id: 'consent', label: 'Ordna hjälp med slussmästarens samtycke', capability: 'autonomous', action: 'Tala med [witness] vid [site.source]. För först familjen till en säker kaj med hjälp från [guide]. Be därefter [witness] frivilligt öppna slussen för de strandade båtarna.', success: '[witness] har frivilligt medverkat och de strandade båtarna har passerat. Personen är kvar vid slussen och behöver fortfarande en lösning på motpartens hot eller order.', cost: 'Familjens transport binder en båt. Gruppen behöver hålla arbetsplatsen säker medan slussen öppnas.', setback: '[witness] avböjer eftersom familjen fortfarande är utsatt. Kontakten finns kvar; gruppen kan genomföra skyddet eller arbeta mot motpartens order.', effects: {peopleExposed: false}},
    teaching: {id: 'teach', label: 'Lär upp en ersättare och ordna fri lejd', capability: 'canTeach', action: 'För familjen till säkerhet och be [witness] lära ett frivilligt båtlag manövern. Låt ersättaren öva utan båtar innan passagen genomförs. Ordna sedan en skyddad färd för [witness] bort från motpartens ingripande.', success: 'Ersättaren har öppnat slussen och båtarna har passerat. [witness] och familjen har lämnat platsen frivilligt via en säker väg. Motpartens ursprungliga ingripande kan inte nå personen där.', cost: 'Utbildningen tar en extra arbetsperiod och kräver att en båt hålls i reserv för familjens avfärd.', setback: 'Ersättaren behärskar ännu inte manövern eller avfärden är inte säkrad. Fortsätt öva, be om hjälp på plats eller påverka ordern.', effects: {controlHeld: false, peopleExposed: false}},
    alternative: 'För över passagerare till mindre båtar och använd en landningsplats nedanför slussen. Lasten och de stora båtarna blir kvar.',
    sites: {entry: 'Den strandade kajen', witness: 'Underhållsboden', control: 'Befälets kvarter', source: 'Slussens manöverhus', intercept: 'Gången över slussporten', reserve: 'Den skyddade kajen'}
  },
  {
    id: 'bridge', kind: 'place', label: 'Plats · flodbro', title: 'Överfarten',
    subject: 'flodbron', function: 'föra de strandade familjerna över floden',
    affected: 'familjerna på den bortre stranden', capabilities: ['fixed', 'canFortify'],
    properties: 'Bron ligger kvar där den är. Den kan hållas öppen, spärras eller förstöras. En reservpassage kräver båtar eller ett riktigt byggarbete.',
    opening: 'Vid brofästet väntar vagnar med tomma säten. På andra sidan floden står familjer med sina tillhörigheter.',
    visible: 'Familjerna är kvar på den bortre stranden. Bron är fortfarande hel och går att använda om någon kan säkra överfarten.',
    sourceSee: 'Bron är hel men smal. Under gångbanan sitter en bärande tvärbalk som kan nås från strandkanten.',
    sourceDo: 'Säkra brofästena, led över människor i mindre grupper eller kontrollera den åtkomliga tvärbalken.',
    sourceRisk: 'Vagnar kan inte mötas på bron. Om tvärbalken skadas måste överfarten stoppas tills den har stöttats.',
    accessPlan: 'stänga flodbron för andra och reservera hela överfarten för evakueringskolonnen',
    pursuitPlan: 'såga av brons bärande tvärbalk så att den förföljande styrkan inte kan använda överfarten',
    accessFinal: 'Kolonnen tar hela överfarten i bruk och stänger den för andra. Familjerna på bortre stranden blir kvar.',
    pursuitFinal: 'Tvärbalken ger vika och bron blir obrukbar. De kvarvarande familjerna behöver en annan väg över floden.',
    accessAfterHelp: 'Kolonnen tar hela överfarten i bruk och stänger den för andra. Familjerna har redan nått den säkra stranden, men andra resenärer kan inte längre använda bron.',
    pursuitAfterHelp: 'Tvärbalken ger vika och bron blir obrukbar. Familjerna har redan nått den säkra stranden; framtida resenärer behöver en annan överfart.',
    accessPreparation: 'Vakter bär fram vägbommar och märker ut kolonnens körfält.',
    pursuitPreparation: 'Patrullen binder ned sågar och kilar vid den bärande tvärbalken.',
    guideLabel: 'Resenärernas företrädare', guideResources: 'två dragdjur, bärhjälp och en mindre roddbåt',
    guideLimit: 'Roddbåten kan föra över en familj åt gången. Dragdjuren behövs till de tyngsta vagnarna.',
    exchange: 'Kolonnen behöver två dragdjur för sina tyngsta vagnar. [guide] har djuren, men då behöver familjernas vagnar annan draghjälp. Gruppen kan låna ut djuren och ordna den hjälpen.',
    accessEvidence: 'Markeringar på brobanan reserverar körfältet för kolonnen. Familjernas väntande vagnar har inte fått något körnummer.',
    pursuitEvidence: 'Nya snittmärken visar var tvärbalken ska sågas. Marken under balken har röjts så att ett arbetslag kan nå den.',
    helperLabel: 'Brobyggare', helperResources: 'stödplank, rep, en ritning och kunskap om den bärande tvärbalken',
    helperGoal: 'bevara en säker överfart och undvika att någon stannar på bron när den belastas för hårt',
    helperKnowledge: 'en tillfällig stötta skyddar tvärbalken, men inte båda brofästena samtidigt',
    helperLimit: 'Stödplanken räcker till tvärbalken eller en lastbrygga för roddbåten. Samma material kan inte användas på båda håll.',
    supportSee: 'En ritning ligger under ett knippe stödplank. Den bärande tvärbalken är markerad med kol.',
    supportDo: 'Studera balkens funktion, förbered stöttor eller bygg en bättre lastbrygga för roddbåten.',
    direct: {id: 'hold', label: 'Håll bron tills familjerna har passerat', capability: 'fixed', action: 'Fördela folk mellan brofästena och använd stödplanken från [site.witness] där de behövs mest. Led familjerna över innan motparten kan fullfölja sitt ingrepp.', success: 'Familjerna har nått den säkra stranden. Bron ligger kvar under hot och kan behöva försvaras igen eller överges.', cost: 'Gruppen måste hålla två brofästen med begränsat folk. Vagnar och tung last kan behöva lämnas kvar.', setback: 'En position måste överges. Dra tillbaka folk och börja med roddbåten medan en ny plan för bron förbereds.', effects: {peopleExposed: false}},
    alternative: 'Använd roddbåten och bygg en lastbrygga av stödplanken. Familjerna kan föras över i omgångar medan vagnar och tung last blir kvar.',
    sites: {entry: 'Det västra brofästet', witness: 'Brobyggarens bod', control: 'Befälets kvarter', source: 'Flodbron', intercept: 'Strandvägens krök', reserve: 'Den gamla lastbryggan'}
  }
];

export const modularKeys = ['pattern', 'structure', 'focus'];
export const modularPools = {pattern: conflictPatterns, structure: playStructures, focus: focusProfiles};
