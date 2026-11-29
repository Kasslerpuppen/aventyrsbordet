import {chooseBlueprint,blueprintValues,blueprintFingerprint,blueprintParts,blueprintFamilies,blueprintConfigurations,supportsBlueprint} from './blueprint-rules.js';
import {blueprintNarrative,spreadStep,reach,formatPart} from './blueprint-narrative.js';
export {chooseBlueprint,blueprintParts,blueprintFamilies,blueprintConfigurations,supportsBlueprint,blueprintFingerprint};
const copy=structuredClone;
const role=(key,label,goal,resources,knowledge,limit,tags)=>({key,label,goal,resources,knowledge,limit,next:goal,tags,functional:true});
const site=(key,name,purpose,see,action,resistance,gain,change,npcSlots=[],physical='')=>({key,name,function:purpose,see,do:action,resistance,gain,change,npcSlots,physical});
const plan=(id,label,sceneKey,action,requires,effects,extra={})=>({id,label,sceneKey,siteKeys:[sceneKey],action,success:'Den beskrivna åtgärden är genomförd. Kontrollera följderna innan de registreras.',cost:'Notera den tid, utrustning och de löften som faktiskt användes.',setback:'Notera det som lyckades och det som återstår. Ett försök ändrar inte automatiskt världsläget.',requires,effects,requiresCapabilities:[],...extra});
const atomLabels={peopleExposed:'Det prioriterade behovet är fortfarande olöst',pressureActive:'Den aktuella utvecklingen kan fortfarande fortsätta',controlHeld:'Det ursprungliga hindret eller angreppet kvarstår',needSecured:'En verklig oberoende ersättning har genomförts',informationKnown:'Gruppen har kontrollerat det avgörande underlaget',routeReady:'En väg som passar den verkliga lasten har ordnats',alternativeReady:'En verklig ersättningsresurs finns tillgänglig och har prövats'};

function build(config){
  const v=blueprintValues(config),n=blueprintNarrative(config.family,v),m=n.model,x=n.sections,f=config.family;
  const initial={peopleExposed:true,pressureActive:true,controlHeld:true,needSecured:false,informationKnown:false,routeReady:false,alternativeReady:false};
  const labels={...atomLabels},effects={};
  const flag=(key,value,label,effect)=>{initial[key]=value;labels[key]=label;effects[key]=effect??label;};
  const req={objects:{records:{kind:'records',requires:['names','times','routes','written']}},places:{},groups:{}},locations=[],approaches=[],steps=[];
  const actors=[
    role('guide','Företrädare för dem som behöver hjälp',x.goal,'de berördas resurser och lokala kontakter',x.start,'kan inte ensam lösa det andra partens beslut eller det fysiska hindret',['kontakter','skydd']),
    role('opponent',f==='defense'?'Angriparens ledare':f==='spread'?'Den som håller förbindelserna igång':f==='conflict'?'Den andra gruppens företrädare':'Den som kan ordna åtkomst',x.contact??x.truth,'[object.records.definite] och de resurser som anges i situationen',x.truth,'har de intressen och begränsningar som anges i handlingen',['inflytande','förhandling']),
    role('witness','Någon med relevant kunskap','hjälpa till att pröva det avgörande underlaget','kunskap om det valda arbetet och de lokala förhållandena',x.truth,'hjälp behöver avgränsas och får inte räknas som redan utfört arbete',['kunskap','historia'])
  ];
  const needs=(key,caps=['land'],layout='open')=>{req.places[key]={kind:'place',requires:[...caps],layout};};
  const addSite=(key,name,purpose,see,action,gain,npcSlots=[],physical='')=>locations.push(site(key,name,purpose,see,action,x.complication??'Kontrollera resurser och tillträde innan arbetet genomförs.',gain,'Följden beror på den insats som faktiskt har genomförts.',npcSlots,physical));
  const addClock=(id,text,index,requires=['pressureActive'])=>steps.push({id,actorKey:'opponent',trigger:'time',triggerText:'När nästa angivna förändring faktiskt inträffar',requires,consequence:text,phase:index});
  if(f==='recovery'){
    const focus=m.person?'[witness]':'[object.focus.definite]';
    if(!m.person)req.objects.focus={kind:m.kind,requires:m.objectCaps};
    else{actors[2]=role('witness','Den eftersökta personen','avgöra hur en frivillig återkomst kan ske','den kunskap som behövs för uppgiften',x.properties,'återkomsten kräver personens eget samtycke och en fungerande färd',['kunskap','historia']);req.objects.document={kind:'document',requires:['ancient','legal']};}
    needs('entry',m.placeCaps);needs('source',m.sourceCaps,m.place);needs('control',['land','work']);needs('witness',['land','travel']);
    actors[0].goal='återställa den saknade funktionen vid [site.entry]';actors[0].resources=v.target.absence;actors[0].limit=x.clock;actors[0].next='samlar hjälp och visar gruppen det spår som finns';
    actors[1].goal=m.contact==='trade'?'få '+v.place.bargain+' utfört i utbyte mot åtkomst':m.contact==='help'?'ordna avlösning för sitt febersjuka barn':m.contact==='need'?'behålla hjälp till det andra behov som beskrivs':'ordna ett uttryckligt mandat för förflyttningen';
    actors[1].resources='kan ordna tillträde vid [site.source] och har [object.records.definite]';actors[1].limit=x.contact;actors[1].next='håller fast vid det angivna villkoret för åtkomst';
    if(!m.person){actors[2].knowledge=x.noticed;actors[2].resources='egna iakttagelser av spåret och förflyttningen';actors[2].next='jämför tider och spår med andra som såg avfärden';}
    flag('located',false,'Det som saknas har återfunnits på riktigt');
    flag('accessOpen',false,'Gruppen har ordnat verklig åtkomst');
    flag('returned',false,'Det som saknas har återförts');
    flag('consent',!m.person,'Den berörda personen har samtyckt till just den föreslagna färden');
    flag('functionReady',m.complication!=='restore','Arbetsplatsen och redskapen kan användas');
    flag('homeSafe',v.cause.id!=='safety','Ursprungsplatsen är säker nog för återkomsten');
    initial.routeReady=!['cutoff','hazard'].includes(m.place)&&!['transport','route'].includes(m.complication);
    addSite('entry','Behovets plats','Den funktion som saknas',x.noticed,x.start,x.goal,['guide']);
    addSite('source','Den faktiska vistelseorten','Det som gruppen söker',x.place+' '+x.properties,x.complication,focus+' finns här.',['opponent',...(m.person?['witness']:[])],x.place);
    addSite('control','Platsen där åtkomst avgörs','Villkor för tillträde',x.contact,'Tala med [opponent] om villkoren för åtkomst.',x.contact,['opponent']);
    addSite('witness','En plats för oberoende kontroll','Spår och bekräftelser',x.noticed,'Jämför spåren och uppgifterna med vad som faktiskt finns på plats.',x.originProblem,m.person?[]:['witness']);
    approaches.push(plan('locate','Återfinn det som saknas','source','Följ det kontrollerade spåret till [site.source] och kontrollera identiteten på '+focus+'.',{located:false},{located:true,informationKnown:true}),
      plan('access','Ordna åtkomst','control',x.contact,{accessOpen:false},{accessOpen:true,controlHeld:false}),
      plan('route','Ordna en färd som lasten klarar','source',x.place+' '+x.complication+' Kontrollera att vald väg och utrustning verkligen bär lasten.',{routeReady:false},{routeReady:true}),
      plan('return','Genomför återförandet','source','För '+focus+' till [site.entry] längs den säkrade vägen. Registrera först när färden verkligen är genomförd.',{located:true,accessOpen:true,routeReady:true,consent:true,returned:false},{returned:true}),
      plan('restore','Återställ den saknade funktionen','entry',x.goal,{returned:true,functionReady:true,homeSafe:true,peopleExposed:true},{peopleExposed:false}));
    if(m.person)approaches.push(plan('consent','Kom överens med den eftersökta','source','Låt [witness] själv ta ställning till färd, villkor och kvarvarande skyldigheter.',{located:true,consent:false},{consent:true}));
    if(!initial.functionReady)approaches.push(plan('repair','Gör funktionen användbar','entry',x.complication,{functionReady:false},{functionReady:true}));
    if(!initial.homeSafe)approaches.push(plan('safe-home','Säkra platsen för återkomsten','entry',x.originProblem+' Genomför och kontrollera en verklig säkring innan återkomsten räknas som trygg.',{homeSafe:false},{homeSafe:true}));
    addClock('warning','Ett bud visar att tiden börjar bli knapp. '+x.clock,0);
    addClock('preparation','De som ska genomföra nästa förändring har börjat sina förberedelser. '+x.clock,1);
    addClock('deadline',x.clock,2);
  }else if(f==='defense'){
    req.groups.hostile={type:m.groupType,function:v.intent.purpose};
    needs('entry',['land','shelter']);needs('source',[...m.placeCaps,...v.layout.siteCapabilities],m.layout);needs('control',['land','travel']);needs('witness',['land','work']);
    flag('deadlineReached',false,'Gryningen och försvarets hållpunkt har faktiskt nåtts');
    flag('functionLost',false,'Den skyddade funktionen har slagits ut');
    flag('prepared',false,'Det valda försvaret har faktiskt byggts och bemannats');
    if(m.wanted)actors[2]=role('witness','Den som angriparen kräver utlämnad','själv avgöra hur kravet ska bemötas',m.demand,x.truth,'kan inte lämnas ut som om personen vore ett föremål',['lokalkännedom','kunskap']);
    const defenseContext={...v.target,...v.layout,demand:m.wanted?'[witness]':v.target.demand},defenseText=value=>formatPart(value,defenseContext).replace(/\[opponent\]s\b/g,'[person.opponent.possessive]');
    actors[0].goal='bevara funktionen vid [site.source] till gryningen';actors[0].resources=x.resources;actors[0].limit=x.complication;actors[0].next='fördelar de tillgängliga försvararna och begär besked om obevakade vägar';
    actors[1].goal=defenseText(v.intent.purpose);actors[1].resources='de beväpnade deltagarna i [group.hostile.name]';actors[1].limit=defenseText(v.intent.leverage);actors[1].next=defenseText(v.method.act);
    if(!m.wanted){actors[2].knowledge=x.place;actors[2].resources='iakttagelser av angreppet: '+v.method.sign;actors[2].next='visar var angriparen kan komma åt den skyddade funktionen';}
    if(m.ally){req.groups.allied={type:'armed',function:'bidra med försvarare mot avtalad kontroll över en post'};actors.push(role('ally','Den erbjudna hjälpens företrädare','få kontroll över sin tilldelade försvarspunkt',x.resources,'vet vilka resurser följet kan avvara','kräver tydliga villkor för vem som bestämmer vid posten',['inflytande','skydd']));}
    addSite('entry','De berördas samlingsplats','Behov och förberedelser',x.noticed,x.resources,x.goal,['guide']);
    addSite('source','Det som ska försvaras','Försvarets verkliga hållpunkt',x.place,x.actions,x.resources,['guide',...(m.wanted?['witness']:[]),...(m.ally?['ally']:[])],x.place);
    addSite('control','Angriparens utgångspunkt','Motpartens avsikt och förmåga',x.truth,'Undersök förberedelserna och tala med [opponent] om det konkreta kravet.',x.truth,['opponent']);
    addSite('witness','Platsen för stöd och underlag','Hjälp och oberoende uppgifter',x.complication,x.actions,x.resources,m.wanted?[]:['witness']);
    approaches.push(plan('prepare','Förbered och bemanna försvaret','source',x.actions,{prepared:false},{prepared:true,routeReady:true}),
      plan('stop-attack','Bryt det aktuella angreppet','source',x.truth+' Hejda det faktiska försöket, få deltagarna att avstå eller gör dess genomförande omöjligt.',{controlHeld:true},{controlHeld:false,pressureActive:false}),
      plan('keep-function','Kontrollera resultatet vid hållpunkten','source',x.goal+' Kontrollera att funktionen fortfarande är användbar när hållpunkten nås.',{deadlineReached:true,functionLost:false,controlHeld:false,peopleExposed:true},{peopleExposed:false}));
    addClock('warning',x.noticed,0,['deadlineActive']);addClock('change',x.clock,1,['deadlineActive']);addClock('dawn','Gryningen är här. Bedöm det försvar och den hjälp som faktiskt har genomförts.',2,['deadlineActive']);
    flag('deadlineActive',true,'Tiden går fortfarande fram mot gryningen');
  }else if(f==='spread'){
    const keys=['origin','entry','east','west','source'];
    req.objects.cause={kind:'cause',requires:m.causeCaps};
    req.support={kind:'support',requires:[...m.placeCaps,...v.cost.requires]};
    for(const key of keys)needs(key,m.placeCaps);needs('reserve',[...m.placeCaps,...(m.carrier==='travelers'?['shelter']:[])]);
    flag('sourceStopped',false,'Den ursprungliga spridningskällan är stoppad');flag('remedyKnown',false,'En fungerande rening har prövats');flag('safeService',false,'Nödvändig hjälp fungerar via en kontrollerad ersättning');flag('everAffected',false,'Den skyddade platsen har drabbats någon gång');
    for(let i=0;i<keys.length;i++)flag('affected'+i,m.initial.includes(i),'Påverkan finns vid plats '+(i+1));
    for(let i=0;i<m.planned.length;i++)flag('link'+i,true,'Förbindelse '+(i+1)+' kan fortfarande föra påverkan vidare');
    actors[1].knowledge=x.contact;actors[1].goal=x.contact;
    actors[0].goal='skydda [site.source] och samtidigt ordna den nödvändiga hjälpen';actors[0].resources='kontakter vid [site.source] och de mottagare som väntar på hjälp';actors[0].limit=x.complication;actors[0].next='efterfrågar en säker ersättning innan de ordinarie förbindelserna bryts';
    actors[1].goal=({unaware:'hålla den vanliga verksamheten igång och förstå de oförklarliga fallen',dependent:'behålla den försörjning eller säkerhet som ännu saknar ersättning',profit:'behålla inkomsten från uthyrda skyddsamuletter',wrong_cure:'hjälpa de drabbade med den metod personen tror fungerar'})[v.actor.id]??'hålla den vanliga verksamheten igång';
    actors[1].resources='[object.records.definite] och tillträde till de ordinarie förbindelserna';actors[1].limit=x.contact;actors[1].next=formatPart(v.actor.fact,{...v.carrier,actor_cap:'[opponent]'});
    actors[2].resources='[support.resources]';actors[2].goal='hjälpa de berörda utan att föra påverkan vidare';
    for(const [index,key]of keys.entries())addSite(key,'Plats med funktion i spridningen',index===m.target?'Platsen som ännu kan skyddas':index===0?'Spridningens ursprung':'En faktisk förbindelse',index===1?x.noticed:index===0?x.truth:'Den här platsen ingår i de kända förbindelserna. '+x.network,x.actions,index===m.target?x.goal:x.network,index===1?['opponent']:index===m.target?['guide']:[], 'Platsen är förbunden enligt det angivna nätet.');
    locations.sort((a,b)=>(a.key==='entry'?-1:b.key==='entry'?1:0));
    addSite('reserve','En fristående hjälpresurs','Hjälp som hållits skild från påverkan','[witness] har [support.resources].','[support.action]','En kontrollerad ersättning kan hålla hjälpen igång utan den farliga förbindelsen.',['witness']);
    approaches.push(plan('trace','Kontrollera hur påverkan förs vidare','entry',x.actions,{informationKnown:false},{informationKnown:true}),
      plan('stop-source','Stoppa den ursprungliga källan','origin',v.carrier.source_action,{informationKnown:true,sourceStopped:false},{sourceStopped:true}),
      plan('safe-service','Genomför den säkra hjälpen','reserve','[support.action]',{safeService:false},{safeService:true}),
      plan('test-remedy','Pröva hur påverkan kan avlägsnas','reserve','Pröva en avgränsad åtgärd tillsammans med [witness]. Registrera bara ett fungerande resultat efter att det har kontrollerats; ett försök är inte ett belägg.',{informationKnown:true,remedyKnown:false},{remedyKnown:true}),
      plan('protect','Kontrollera att den skyddade platsen är säkrad','source',x.goal,{safeService:true,everAffected:false,peopleExposed:true},{peopleExposed:false},{guard:'no-transmission-path'}));
    m.planned.forEach(([a,b],index)=>approaches.push(plan('cut-'+index,'Bryt förbindelse '+(index+1),keys[a],'Bryt den konkreta överföringen mellan '+m.nodes[a]+' och '+m.nodes[b]+'. Kontrollera även vad som redan förts vidare.',{['link'+index]:true},{['link'+index]:false})));
    keys.forEach((key,index)=>approaches.push(plan('clean-'+index,'Rensa den påverkade platsen',key,'Genomför den prövade reningen här. Håll inkommande förbindelser under kontroll så att platsen inte påverkas igen.',{remedyKnown:true,['affected'+index]:true},{['affected'+index]:false})));
    m.waves.forEach((_,index)=>addClock('wave-'+index,'Nästa användning av förbindelserna sker efter '+m.hours[index]+' timmar.',index));
  }else{
    req.objects.stock={kind:m.stockKind,requires:m.stockCaps};req.groups.first={type:m.aGroupKind,function:v.resource.need_a};req.groups.second={type:m.bGroupKind,function:v.resource.need_b};
    needs('entry',['land','shelter']);needs('source',m.placeCaps);needs('control',['land','work']);needs('witness',['land','work']);
    flag('stockRecovered',false,'Den extra tillgången har faktiskt återfunnits eller räddats');flag('secondaryDone',false,'Den andra gruppen har fått sina ursprungliga sex');flag('secondaryExtra',false,'De nya behövandes två extra har tillgodosetts');flag('newDemand',false,'De ytterligare behövande har kommit fram');flag('reservationTaken',false,'Den tredje gruppen har hämtat sin utlovade del');flag('turnReturned',false,'Kapaciteten är ledig igen efter en verkligt avslutad användning');flag('usesSeparated',!m.unsafe,'Gruppernas användningar kan genomföras utan att skada varandra');
    addSite('entry','Första gruppens samlingsplats','Det prioriterade behovet',x.noticed,x.needs,x.goal,['guide']);
    addSite('source','Den begränsade tillgångens plats','Mängder och verklig användning',x.quantity+' '+x.truth,x.actions,x.quantity,['witness']);
    addSite('control','Andra gruppens samlingsplats','Det andra verkliga behovet',x.needs+' '+x.power,x.contact,x.needs,['opponent']);
    addSite('witness','Platsen för underlag och kontroll','Listor, villkor och tidigare löften',x.contact,'Läs [object.records.definite] och kontrollera mottagare och mängder.',x.truth,['witness']);
    actors[0].goal='få sex '+m.unit+' åt [group.first.name] för att '+v.resource.need_a;actors[0].resources=x.power;actors[0].limit=x.contact;actors[0].next='försöker säkra den första gruppens sex innan tiden löper ut';
    actors[1].goal='få sex '+m.unit+' åt [group.second.name] för att '+v.resource.need_b;actors[1].knowledge=x.power;actors[1].resources=x.power;actors[1].limit=x.contact;actors[1].next='kräver besked om den andra gruppens andel innan någon hämtar ut tillgången';
    actors[2].goal='genomföra en fördelning som går att kontrollera';actors[2].knowledge=x.quantity;actors[2].resources='[object.records.definite] med mottagare, mängder och tidigare löften';actors[2].limit=x.contact;actors[2].next='begär en förteckning som de båda grupperna kan kontrollera';
    approaches.push(plan('check','Kontrollera listor och verklig mängd','witness',x.actions,{informationKnown:false},{informationKnown:true}),
      plan('serveA','Genomför hjälpen till första gruppen','source','Lämna sex '+m.unit+' till [group.first.name] och kontrollera att det angivna behovet verkligen möts.',{peopleExposed:true,usesSeparated:true},{peopleExposed:false,...(m.reusable?{turnReturned:false}:{})},{allocation:'first'}),
      plan('serveB','Genomför andra gruppens ursprungliga hjälp','source','Lämna sex '+m.unit+' till [group.second.name] och kontrollera den verkliga användningen.',{secondaryDone:false,newDemand:false,usesSeparated:true},{secondaryDone:true,...(m.reusable?{turnReturned:false}:{})},{allocation:'second'}),
      plan('serveBExpanded','Hjälp den utökade andra gruppen','source','Lämna åtta '+m.unit+' till den andra gruppen, inklusive de nya behövande.',{secondaryDone:false,newDemand:true,usesSeparated:true},{secondaryDone:true,secondaryExtra:true,...(m.reusable?{turnReturned:false}:{})},{allocation:'expanded'}),
      plan('serveExtra','Hjälp de ytterligare behövande','source','Lämna ytterligare två '+m.unit+' till dem som tillkommit. Den redan genomförda hjälpen räknas fortfarande.',{secondaryDone:true,secondaryExtra:false,newDemand:true,usesSeparated:true},{secondaryExtra:true,...(m.reusable?{turnReturned:false}:{})},{allocation:'extra'}));
    if(m.afterRepair>m.available)approaches.push(plan('recover-stock','Gör den extra tillgången användbar','source',x.actions,{informationKnown:true,stockRecovered:false},{stockRecovered:true}));
    if(m.reusable&&m.relation==='different_time')approaches.push(plan('return-capacity','Gör kapaciteten ledig för nästa användning','source','Kontrollera att den första användningen verkligen är avslutad. För tillbaka färdmedlet eller låt nästa grupp ta över de lediga platserna.',{turnReturned:false},{turnReturned:true},{guard:'prior-use'}));
    if(m.unsafe)approaches.push(plan('separate-use','Skilj de skadliga användningarna åt','source',v.resource.share_action,{usesSeparated:false},{usesSeparated:true}));
    if(m.alternative){
      needs('reserve',v.resource.alternateCaps);
      addSite('reserve','En möjlig ersättning','Oberoende hjälp åt den andra gruppen',v.resource.substitute,v.resource.alternative_action,'Kontrollera att samma verkliga behov tillgodoses.',['witness','opponent']);
      actors[2].knowledge+=' Personen känner också till hur den beskrivna ersättningen kan genomföras.';
      flag('alternativeForB',false,'Den andra gruppens verkliga ersättning har genomförts');
      approaches.push(plan('alternativeB','Genomför andra gruppens ersättning','reserve',v.resource.alternative_action,{alternativeForB:false},{alternativeForB:true,secondaryDone:true},{externalAllocation:true}),plan('alternativeBExtra','Hjälp de tillkomna via ersättningen','reserve','Låt också de två tillkomna få verklig hjälp genom den kontrollerade ersättningen.',{alternativeForB:true,newDemand:true,secondaryExtra:false},{secondaryExtra:true},{externalAllocation:true}));
    }
    addClock('warning',v.event.warning,0);addClock('change',v.event.change,1);addClock('consequence',v.event.final,2);
  }
  if(f!=='spread')approaches.push(plan('alternative','Tillgodose behovet med en verklig ersättning','entry','Använd den fristående resurs som gruppen faktiskt har ordnat. Kontrollera samma konkreta slutvillkor som för den ursprungliga lösningen.',{alternativeReady:true,peopleExposed:true},{peopleExposed:false,needSecured:true}));
  for(const key of Object.keys(initial))effects[key]??=labels[key];
  const edges=[];
  if(f==='spread')for(const [index,[a,b]]of m.edges.entries())edges.push({id:'path-'+index,from:['origin','entry','east','west','source'][a],to:['origin','entry','east','west','source'][b],bidirectional:true,requiresFacts:[],requiresItems:[],action:'Gå mellan de angivna platserna utan att föra påverkan vidare.',gain:'En ny källa kan undersökas.',risk:x.complication});
  else for(const [from,to]of [['entry','source'],['entry','witness'],['entry','control'],['control','source'],['witness','source'],['witness','control']])edges.push({id:'path-'+edges.length,from,to,bidirectional:true,requiresFacts:[],requiresItems:[],action:'Ta er mellan [site.'+from+'] och [site.'+to+'].',gain:'Gruppen kan undersöka platsen och tala med de berörda.',risk:x.complication??'Bedöm platsens hinder före en riskfylld förflyttning.'});
  if(f==='spread')edges.push({id:'path-reserve',from:'entry',to:'reserve',bidirectional:true,requiresFacts:[],requiresItems:[],action:'Ordna en säker överlämning vid [site.reserve].',gain:'[support.resources]',risk:'Påverkade personer och föremål behöver hållas skilda från den säkra hjälpen.'});
  if(f==='conflict'&&m.alternative)edges.push({id:'path-reserve',from:'control',to:'reserve',bidirectional:true,requiresFacts:[],requiresItems:[],action:'Undersök [site.reserve] och genomför den möjliga ersättningen.',gain:'Den andra gruppens hjälp kan ordnas utan att ta av den första tillgången.',risk:'Möjligheten behöver prövas innan den kan räknas som verklig hjälp.'});
  const facts=[{id:'need',text:x.goal,essential:true},{id:'observation',text:x.noticed,essential:true},{id:'underlying',text:x.truth,essential:false}];
  const clues=[{id:'need-guide',factId:'need',locationKey:'entry',channel:'samtal',text:'[guide] beskriver vilka som behöver hjälp och vad som måste fungera. '+x.goal},{id:'observation-entry',factId:'observation',locationKey:'entry',channel:'iakttagelse',text:x.noticed},{id:'underlying-control',factId:'underlying',locationKey:f==='spread'?'origin':'control',channel:'undersökning',text:x.truth}].map(clue=>({...clue,requiresFacts:[],requiresItems:[],acquire:'Undersök den angivna källan. Om underlaget hålls undan behöver gruppen först komma åt det; ett besök räknas inte som ett automatiskt fynd.',setback:'Ett bakslag kan kosta tid eller tillträde. Andra vägar och egna försök finns kvar.'}));
  const endings=[{id:'secured',label:'Det prioriterade behovet är tillgodosett',all:{peopleExposed:false},text:x.goal+' Notera vad som faktiskt genomförts och vilka andra behov som återstår.'},{id:'partial',label:'Förberedelser finns, men behovet återstår',all:{peopleExposed:true,informationKnown:true},text:'Underlaget är kontrollerat. Utför den verkliga hjälpen innan målet räknas som uppnått.'}];
  if(f==='spread')endings.unshift({id:'affected',label:'Den skyddade platsen har drabbats',all:{everAffected:true},text:'Den ursprungliga hållpunkten missades. Fortsatt hjälp kan fortfarande begränsa följderna.'});
  if(f==='conflict')endings.unshift({id:'both',label:'Båda gruppernas behov är tillgodosedda',all:{peopleExposed:false,secondaryDone:true},any:[{newDemand:false},{secondaryExtra:true}],text:'Båda gruppernas faktiska hjälp har genomförts. Tidigare förbrukning, löften och registrerade följder finns kvar.'});
  const sections=Object.entries(x).filter(([key])=>!['start','goal','noticed','clock'].includes(key));
  const sectionLabels={truth:'Vad som faktiskt hänt',originProblem:'Vad orsaken innebär',place:'Spelbara förutsättningar',contact:'Personernas villkor',properties:'Vad som behöver bevaras',complication:'Det som gör lösningen svår',resources:'Resurser på plats',actions:'Saker gruppen kan ta tag i',network:'De kända förbindelserna',cuts:'Vad nätet innebär',needs:'Hur behoven hänger ihop',power:'Vem som kan genomdriva ett beslut',quantity:'Mängder som behöver stämma'};
  const s={version:3,contentVersion:5,revision:1,config:copy(config),locks:[],fingerprint:blueprintFingerprint(config),generation:{mode:'seed',recent:[],freeKeys:[]},story:{id:f,label:config.catalog.label,start:config.catalog.start},synthesis:{model:m,choices:Object.fromEntries(config.catalog.axes.map(a=>[a.key,config[a.key]]))},requirements:req,
    focus:{id:f,kind:'situation',label:config.catalog.label,subject:'handlingens funktionella krav',function:x.goal,properties:x.complication??x.truth,capabilities:[],actorKey:null},cause:{id:f,label:config.catalog.label,origin:x.start,visible:x.noticed,whyNow:x.clock,stakes:x.clock,relief:x.goal,alternative:'En egen lösning behöver uppfylla samma konkreta slutvillkor.',rescueRisk:x.complication??'Bedöm den aktuella faran.'},goal:x.goal,actors,locations,facts,clues,edges,approaches,entryKey:'entry',focusKey:'source',
    relation:{id:f,label:'Roller, resurser och villkor',text:x.truth,offer:approaches[0].action,connections:[{from:'guide',to:'opponent',label:'De konkreta behoven'},{from:'guide',to:'witness',label:'Kunskap och hjälp'},{from:'opponent',to:'witness',label:'Underlag och befogenheter'}]},structure:{id:f,label:'Öppna vägar genom situationen',details:sections.map(([key,text])=>[sectionLabels[key]??key,text])},initialConditions:initial,conditionLabels:labels,effectDescriptions:effects,threat:{label:'Utveckling om ingen ingriper',steps,exposure:{requires:['peopleExposed'],consequence:x.clock}},endings,creatures:[]};
  if(m.ally)s.relation.connections.push({from:'guide',to:'ally',label:'Hjälp med egna villkor'});
  const scenes=locations.map(p=>({key:p.key,kind:p.key==='entry'?'entry':p.key==='source'?'focus':'site',title:'[site.'+p.key+']',read:p.see,text:[...new Set([p.do,p.resistance])].join(' '),clue:clues.filter(c=>c.locationKey===p.key).map(c=>c.text).join(' ')||p.gain,challenge:'Visa den faktiska faran och en reträttväg. Registrera bara det som faktiskt har hänt.',npcSlots:p.npcSlots,done:false,sessionNotes:''}));
  return {title:config.catalog.label,type:config.type,terrain:config.terrain,theme:config.theme,hook:x.start,secret:x.truth,stakes:x.clock,reward:'Överenskommen ersättning och de berördas fortsatta förtroende. Notera vem som har fått vad och vilka löften som återstår.',situation:s,scenes};
}

export function compileBlueprint(config){const normalized=chooseBlueprint(config);const result=build(normalized);if(!checkBlueprint(result).passed)throw Error('Skelettets krav eller hänvisningar håller inte ihop.');return result;}

export function blueprintPlanEligibility(adventure,plan,world){
  const s=adventure.situation,m=s.synthesis.model,c=world.conditions;
  const missing=Object.entries(plan.requires??{}).filter(([key,value])=>c[key]!==value).map(([key,value])=>(value?'Kräver: ':'Behöver vara avslutat: ')+(s.conditionLabels[key]??key));
  if(plan.guard==='no-transmission-path'){
    const blocked=m.planned.filter((_,index)=>!c['link'+index]);
    const sources=m.nodes.map((_,i)=>i).filter(i=>c['affected'+i]&&!(i===0&&c.sourceStopped));
    if(reach(sources,m.planned,blocked).has(m.target))missing.push('Det finns fortfarande en känd spridningsväg till målplatsen.');
  }
  if(plan.guard==='prior-use'&&!(c.peopleExposed===false&&!c.needSecured||c.secondaryDone&&!c.alternativeForB))missing.push('Ingen första användning av den gemensamma kapaciteten är genomförd ännu.');
  if(plan.allocation){
    const capacity=(c.stockRecovered?m.afterRepair:m.available)-(c.reservationTaken?2:0),own=plan.allocation==='first'?6:plan.allocation==='expanded'?8:plan.allocation==='extra'?2:6;
    const usedA=c.peopleExposed||c.needSecured?0:6,usedB=c.alternativeForB?0:(c.secondaryDone?6:0)+(c.secondaryExtra?2:0);
    if(m.reusable&&m.relation==='different_time'){
      if(Math.max(usedA,usedB,own)>capacity)missing.push('Kapaciteten räcker inte till den valda användningen.');
      if((usedA||usedB)&&!c.turnReturned)missing.push('Kapaciteten har inte blivit ledig igen efter den tidigare användningen.');
    }else if(usedA+usedB+own>capacity)missing.push('Det finns bara '+Math.max(0,capacity-usedA-usedB)+' '+m.unit+' kvar; insatsen kräver '+own+'.');
  }
  return {ready:missing.length===0,missing};
}

export function blueprintThreatPreview(adventure,step,world){
  const s=adventure.situation,m=s.synthesis.model,c=world.conditions,phase=step.phase,changes={};let consequence=step.consequence;
  if(s.config.family==='spread'){
    const active=phase>=1&&m.future?m.planned:m.edges,blocked=m.planned.filter((_,i)=>!c['link'+i]);
    let affected=new Set(m.nodes.map((_,i)=>i).filter(i=>c['affected'+i]));
    if(!c.sourceStopped)affected.add(0);
    const isolated=c.sourceStopped?[0]:[];
    for(let n=0;n<m.waves[phase];n++)affected=spreadStep(affected,active,blocked,isolated);
    const added=[...affected].filter(i=>!c['affected'+i]);
    for(const i of added)changes['affected'+i]=true;
    if(affected.has(m.target))changes.everAffected=true;
    consequence='Efter '+m.hours[phase]+' timmar: '+(added.length?'nya påverkade platser är '+added.map(i=>m.nodes[i]).join(', ')+'.':'inga nya fall tillkommer med de förbindelser och det världsläge som gäller nu.');
    if(m.future&&phase===1)consequence+=' Den planerade direktförbindelsen börjar användas om den inte har stoppats.';
  }else if(s.config.family==='defense'&&phase===2){changes.deadlineReached=true;changes.deadlineActive=false;consequence=c.controlHeld?'Gryningen är här och det aktuella angreppet är ännu inte registrerat som avbrutet. Bedöm vad som faktiskt kan hållas och notera utfallet.':'Gryningen är här. Det registrerade angreppet är avbrutet; kontrollera den skyddade funktionen och kvarvarande behov.';}
  else if(s.config.family==='conflict'&&phase===1){if(m.event==='arrivals')changes.newDemand=true;if(m.event==='shrink')changes.reservationTaken=true;}
  else if(!c.peopleExposed)consequence='Den redan genomförda hjälpen består. '+step.consequence;
  return {changes,consequence};
}

export function blueprintConsequence(adventure,step,world){
  const recorded=world?.steps[step.id]==='happened'?world.events.findLast(e=>e.stepId===step.id&&e.kind==='happened'):null;
  return recorded?.consequence??blueprintThreatPreview(adventure,step,world??{conditions:adventure.situation.initialConditions}).consequence;
}

export function checkBlueprint(adventure){
  try{
    const s=adventure.situation;if(s?.version!==3||s.contentVersion!==5)return {passed:false,checks:[]};
    if(!s.config?.catalog?.axes?.every(axis=>axis.options?.some(option=>option.id===s.config[axis.key])))return {passed:false,checks:[]};
    const config=chooseBlueprint(s.config),expected=build(config).situation;
    const fields=['story','synthesis','requirements','focus','cause','goal','actors','locations','facts','clues','edges','approaches','entryKey','focusKey','relation','structure','initialConditions','conditionLabels','effectDescriptions','threat','endings','creatures'];
    const canonical=fields.every(key=>JSON.stringify(s[key])===JSON.stringify(expected[key]));
    const keys=new Set(s.locations.map(p=>p.key)),actorKeys=new Set(s.actors.map(a=>a.key));
    const references=s.edges.every(e=>keys.has(e.from)&&keys.has(e.to))&&s.approaches.every(p=>keys.has(p.sceneKey)&&p.siteKeys.every(key=>keys.has(key))&&Object.entries(p.effects).every(([key,value])=>Object.hasOwn(s.initialConditions,key)&&typeof value==='boolean'))&&adventure.scenes.length===keys.size&&adventure.scenes.every(scene=>keys.has(scene.key)&&scene.npcSlots.every(key=>actorKeys.has(key)));
    const shape=s.fingerprint===blueprintFingerprint(config)&&Number.isInteger(s.revision)&&s.revision>0&&Array.isArray(s.locks)&&s.locks.every(key=>config.catalog.axes.some(a=>a.key===key))&&['seed','history'].includes(s.generation.mode)&&Array.isArray(s.generation.recent)&&Array.isArray(s.generation.freeKeys)&&s.generation.freeKeys.every(key=>config.catalog.axes.some(a=>a.key===key));
    const functional=s.actors.every(actor=>actor.functional&&!actor.name&&!actor.profession)&&Object.keys(s.requirements.places).length===keys.size;
    const checks=[{label:'Start och mål följer de valda byggdelarna',ok:canonical&&shape,detail:'Sju axlar byggs med samma regler; sparade byggdelar används vid återskapande.'},{label:'Personer, platser och föremål fyller krav',ok:functional,detail:'Handlingen anger funktioner och relationer. Identiteter och konkreta profiler tilldelas därefter.'},{label:'Hänvisningar och verkliga insatser hänger ihop',ok:references,detail:'Att undersöka eller förbereda uppfyller inte automatiskt det slutliga behovet.'}];
    return {passed:checks.every(x=>x.ok),checks};
  }catch{return {passed:false,checks:[{label:'Giltig byggd situation',ok:false,detail:'En byggdel, hänvisning eller ett krav är ogiltigt.'}]};}
}
