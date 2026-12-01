// Experimental, independent axes. No environment × resistance story table.
export const labActivities=[
  {id:'water_supply',label:'Vattenhämtningen',role:'Brunnsvakt',proseRole:'brunnsvakten',site:'Reservbrunnen',
    task:{operation:'deliver',kind:'goods',params:{subject:'vattenkärlen med rent dricksvatten',origin:'reservbrunnen',destination:'byns gemensamma vattenförråd'},need:{capability:'carry',amount:3,modes:['boat','cart','pack'],label:'en transport för byns vattenkärl'},stock:null,objective:'Ge byborna en full leverans av rent dricksvatten.',
      stake:{people:'byborna',need:'rent dricksvatten',atRisk:'barn och sjuka',profiteer:'vattenhandlare',profiteerDefinite:'vattenhandlaren',emergency:'två förseglade vattenkrus',failure:'De sista vattenkrusen räcker inte till alla. Barn och sjuka riskerar att bli utan rent vatten.'}},
    offers:[{id:'pump_workers',label:'två pumpkunniga hantverkare',mode:'person',capacity:{craft:2,hands:2},track:'stövelspår',limit:'Hantverkarna håller reservbrunnens provisoriska stöttor säkra. Brunnsvakten vill ha vatten i byns förråd innan de lämnar brunnen.',mobile:true,reusable:true,consent:true}],
    local:'Vatten kan hämtas vid reservbrunnen. Två pumpkunniga hantverkare stöttar den skadade brunnsöppningen medan kärlen fylls.'},
  {id:'village_pump',label:'Bypumpen',role:'Pumpmästare',proseRole:'pumpmästaren',site:'Bypumpen',
    task:{operation:'repair',kind:'mechanism',params:{subject:'byns vattenpump',result:'återställd',damage:'en sprucken pumpaxel',material:'en reservaxel och nya fästen'},need:{capability:'craft',amount:2,modes:['person'],label:'två hantverkskunniga personer till pumpaxeln'},stock:'reservaxeln och de nya fästena'},
    offers:[{id:'transport',binding:'transport',label:'en hästdragen lastvagn',mode:'cart',capacity:{carry:4},track:'hjulspår',limit:'Pumpmästaren håller transporten i beredskap för nya materialhämtningar tills pumpen är lagad.',mobile:true,reusable:true,consent:true}],
    local:'Pumpen står still. Reservaxeln ligger färdig att monteras, men pumpmästaren behöver två kunniga personer som kan hjälpa till.'}
];

export const labTransportReserve={id:'extra_transport',binding:'transport',label:'en hästdragen lastvagn',mode:'cart',capacity:{carry:4},track:'hjulspår',limit:'Transportens lastkapacitet räcker till uppgiften, men den behöver bemanning och en säker färdväg.',mobile:true,reusable:true,consent:true,owner:'Transportägare',site:'Uthyrarens gård',terms:'Kom överens om bemanning, ersättning och hur transporten lämnas tillbaka.'};

export const labEnvironments=[
  {id:'canal',label:'Kanalby',terrain:'Kust',setting:'Husen ligger längs kanalen. Smala bryggor förbinder gårdarna med vattnet.',siteSuffix:'vid kanalen',
    vehicle:{label:'en flatbottnad lastpråm',definite:'lastpråmen',mode:'boat',capacity:{carry:4},track:'dragmärken längs strandkanten'},helperRole:'Pråmägare',helperSite:'Pråmägarens brygga',reserveSite:'Den gamla lastkajen',
    passages:[{id:'lab_channel',label:'Slussrännan',modes:['boat'],features:{watergate:'porten i slussrännan'},tools:'båtshakar, förtöjningslinor och en strandvinsch',detour:'Loda den äldre rännan runt ön och kontrollera att den är djup nog för pråmen.'}],
    protection:'Förtöj {{vehicleDefinite}} i lä, förankra lasten och bygg vindskydd vid den öppna arbetsytan vid {{siteB}}.',weatherSigns:'Vinden driver korta, branta vågor mot bryggorna.',weatherImpact:'Vågorna gör färden farlig och vatten slår in över arbetsbryggan vid {{siteB}}.'},
  {id:'road',label:'Landsvägsby',terrain:'Stad',setting:'Byvägen löper mellan brunnen, gårdarna och pumphuset. Tunga hjul har gjort djupa spår i leran.',siteSuffix:'vid landsvägen',
    vehicle:{label:'en hästdragen lastvagn',definite:'lastvagnen',mode:'cart',capacity:{carry:4},track:'hjulspår'},helperRole:'Åkare',helperSite:'Åkarens gård',reserveSite:'Vagnsskjulet',
    passages:[{id:'lab_bridge',label:'Bron över bäcken',modes:['cart'],features:{ramp:'brons träramp',bank:'vägbanken vid brofästet',gate:'grinden vid brofästet'},tools:'rep, pallningsvirke och en handvinsch',detour:'Undersök den längre landsvägen runt bäcken och kontrollera att vagnens last kan föras fram där.'}],
    protection:'Spänn upp ett stadigt regnskydd vid {{siteB}}, täck materialet och förstärk tillfarten för {{vehicleDefinite}}.',weatherSigns:'Regnet mörknar vägbanan och bäcken börjar stiga.',weatherImpact:'Vägen blir ofarbar för den tunga transporten och regnet översvämmar den öppna arbetsytan vid {{siteB}}.'},
  {id:'mountain',label:'Bergsby',terrain:'Skog',setting:'Brunnen och pumphuset ligger på var sin avsats. Mellan dem går en smal stig längs ravinen.',siteSuffix:'vid bergsstigen',
    vehicle:{label:'två stadiga packmulor',definite:'packmulorna',mode:'pack',capacity:{carry:4},track:'hovavtryck'},helperRole:'Packdjursägare',helperSite:'Packdjursgården',reserveSite:'Den skyddade fållan',
    passages:[{id:'lab_ledge',label:'Spången vid ravinen',modes:['pack'],features:{ramp:'spångens påfart',bank:'stigens kant vid ravinen',gate:'lastgrinden vid spången'},tools:'säkringsrep, stöttor och lösa plankor',detour:'Undersök den längre boskapsstigen ovanför ravinen och säkra lösa partier innan mulorna leds fram.'}],
    protection:'Förankra lasten och materialet, ordna lä för {{vehicleDefinite}} och bygg ett stagat vindskydd vid {{siteB}}.',weatherSigns:'Byvindar driver grus över stigen och molnen sluter sig kring de högre avsatserna.',weatherImpact:'Stormbyarna gör ravinstigen farlig för transporten och det går inte att arbeta säkert vid avsatsen intill {{siteB}}.'}
];

// Actions, effects and optional escalation are data. A non-timed resistance
// has no clock; it does not acquire one from the base dependency skeleton.
export const labResistances=[
  {id:'profiteer',label:'En motarbetande tredje part',kind:'actor',clock:null,requiresStake:true,
    actorRole:'{{profiteerDefinite}}',intro:'{{antagonist}} säljer {{need}} till {{people}} och tjänar på bristen. Personen har ställt vakter vid {{siteA}} för att stoppa arbetet med att {{taskA}}.',
    signs:'Vakter vänder bort dem som vill arbeta vid {{siteA}}. Kärl med samma handelsmärke står hos vakterna och hos {{antagonist}}.',
    initial:{resistanceActive:true,aAccess:false},
    actions:[
      {id:'deal',label:'Få motparten att dra tillbaka vakterna',site:'entry',action:'Sök upp {{antagonist}}. Erbjud en konkret annan inkomst, gör ett verkligt avtal eller visa varför vakterna inte kan fortsätta hindra arbetet.',success:'Vakterna lämnar {{siteA}} och arbetet kan genomföras. Inget av huvudmålen är därmed uppnått.',cost:'Motparten vill ha verklig ersättning eller en eftergift. Bestäm vad gruppen faktiskt lovar.',requires:{resistanceActive:true},effects:{resistanceActive:false,aAccess:true}},
      {id:'break_blockade',label:'Ta sig förbi eller bryta bevakningen',site:'entry',action:'Undersök vakternas uppställning. Ordna skydd för arbetarna, välj en annan ingång eller få bort vakterna från {{siteA}}.',success:'Gruppen har gjort arbetet möjligt vid {{siteA}}. Motpartens intressekonflikt och gruppens eventuella våld får följder.',cost:'Upptäckt, skador eller en öppen konflikt kan följa. Notera vad som faktiskt inträffar.',requires:{resistanceActive:true},effects:{resistanceActive:false,aAccess:true}}
    ],
    event:{label:'Låt motparten försöka hindra arbetet',text:'{{antagonist}} skickar fram vakterna för att hindra arbetet med att {{taskA}}.',requires:{resistanceActive:true,peopleExposed:true},effects:{aAccess:false}}},
  {id:'storm',label:'En annalkande storm',kind:'nature',requiresStake:false,
    intro:'En storm närmar sig. {{weatherSigns}} Om arbetsplatserna och transporten inte skyddas kan ovädret göra det fortsatta arbetet omöjligt.',
    signs:'{{weatherSigns}}',initial:{resistanceActive:true,weatherSecured:false},
    clock:[
      {label:'Ovädret visar sig',text:'{{weatherSigns}}',effects:{}},
      {label:'Stormen når byn',text:'{{weatherImpact}} Arbetsytan vid {{siteB}} behöver skyddas innan arbetet fortsätter.',effects:{bAccess:false}},
      {label:'Oskyddat arbete måste avbrytas',text:'{{weatherImpact}} Transporten och arbetet vid {{siteB}} kan inte fortsätta oskyddat.',effects:{aAccess:false,bAccess:false}}
    ],
    actions:[{id:'secure_weather',label:'Skydda transporten och arbetsplatserna',site:'source',action:'{{protection}} Kontrollera att skydden verkligen håller för last och arbete.',success:'Arbetet kan fortsätta i skydd trots ovädret. De båda huvudmålen återstår tills arbetet faktiskt har genomförts.',cost:'Skyddsarbetet binder verkliga händer, rep och byggmaterial. Det kan också kräva att gruppen släpper annan utrustning.',requires:{resistanceActive:true},effects:{resistanceActive:false,weatherSecured:true,aAccess:true,bAccess:true}}]},
  {id:'unrest',label:'Hotande oroligheter',kind:'reaction',clock:null,requiresStake:true,
    intro:'{{people}} fruktar att {{atRisk}} ska bli utan {{need}}. En folksamling vid {{siteA}} vägrar låta {{resourceA}} lämna platsen innan någon visar hur de mest utsatta ska få hjälp.',
    signs:'Föräldrar håller fram tomma kärl. Röster höjs när någon försöker föra bort folk eller utrustning från {{siteA}}.',
    initial:{resistanceActive:true,releaseAAllowed:false,emergencyStock:true},
    actions:[{id:'emergency_help',label:'Ordna en begränsad akut utdelning',site:'entry',action:'Öppna {{emergency}} som finns undanlagda vid {{siteA}} och fördela innehållet till {{atRisk}} inför de oroliga byborna. Förklara hur resten av arbetet ska gå till.',success:'Den omedelbara rädslan dämpas och byborna släpper fram hjälpen. Utdelningen är begränsad: huvudmålen behöver fortfarande genomföras.',cost:'Det lilla nödförrådet är förbrukat. Ingen kan använda samma förråd en gång till.',requires:{resistanceActive:true,emergencyStock:true},effects:{resistanceActive:false,emergencyStock:false,releaseAAllowed:true,bAccess:true}}],
    event:{label:'Låt oroligheterna övergå i ett uppror',text:'Folksamlingen tar kontroll över {{siteB}} och avbryter arbetet där. Kravet är att {{people}} först ska få {{need}}.',requires:{resistanceActive:true,peopleExposed:true},effects:{bAccess:false}},
    reactions:[{when:{peopleExposed:false},effects:{resistanceActive:false,releaseAAllowed:true,bAccess:true},text:'När den fulla leveransen kommit fram lugnar sig byborna. Det andra huvudmålet räknas fortfarande separat.'}]
  }
];

export const labObjectiveTemplates={deliver:'Se till att {{subject}} når {{destination}}.',repair:'Få {{subject}} att fungera igen.',care:'Ge {{subject}} {{treatment}}.',gather:'För {{subject}} i säkerhet i {{destination}}.'};
