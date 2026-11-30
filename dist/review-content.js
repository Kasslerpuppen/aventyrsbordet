// Edition 9: corrections are applied to new catalog snapshots only.
import {blueprintFamily} from './blueprint-rules.js';
import {questFamily} from './quest-rules.js';
import {defaultCatalog} from './composition-content.js';
const copy=structuredClone,axis=(c,key)=>c.axes.find(a=>a.key===key),option=(c,key,id)=>axis(c,key).options.find(o=>o.id===id);
export const reviewedFamilies=['recovery','defense','conflict','menace','expedition','dependency'];
const recovery=copy(blueprintFamily('recovery'));
for(const t of axis(recovery,'target').options){
  t.transport=t.transport.replace(/Oxen/g,'[object.focus.subject]').replace(/Sigillets/g,'[object.focus.possessive]');
  t.behavior=t.behavior.replace(/Oxen/g,'[object.focus.subject]');
  t.finish='Se till att '+t.need+'.';
  t.purpose={ox:'få upp rent dricksvatten åt byn',reader:'få hjälp att tyda brevet',seed:'rädda vårsådden',seal:'öppna bergspassagen för dem som väntar'}[t.id];
}
Object.assign(option(recovery,'target','reader'),{absence:'Byn har [object.document.definite], men ingen här kan tyda språket. Utan en översättning kan byn förlora sin betesmark.',finish:'Låt [witness] tyda [object.document.definite] tillsammans med byborna.'});
option(recovery,'target','ox').label='Brunnens dragdjur';
axis(recovery,'target').options.push(
  {id:'wardlight',label:'Ljuset som håller de döda borta',kind:'relic',ref:'[object.focus.definite]',origin:'[site.entry]',need:'de döda hålls borta från byns hus',absence:'Sedan ljuset försvann har de döda börjat vandra in mellan husen om natten. Vanliga eldar skrämmer dem inte.',trace:'[object.focus.trace]',effect:'[object.focus.effect]',transport:'[object.focus.subject] måste bäras upprätt. Om lågan slocknar kan den bara tändas på nytt vid byns gamla härd.',shared:'Människorna här behöver också ljuset för att hålla de döda borta från sina sovande.',restoration:'Byns gamla härd har rasat samman. Stenarna måste resas igen innan ljuset kan brinna där utan att slockna.',home:'De döda har nått de yttersta gårdarna. Nästa natt söker de sig in i byn.',behavior:'Ljuset håller de döda borta så långt dess sken når. En sluten kista stänger inne skenet.',repair:'en stadig bärställning',backup:'en annan välsignad eld som verkligen håller de döda borta',finish:'Ställ [object.focus.definite] i den gamla härden och låt skenet nå vägarna mellan husen.',placeCapabilities:['shelter'],objectCapabilities:['repelsDead','upright']},
  {id:'seasonstone',label:'Stenen som väcker våren',kind:'relic',ref:'[object.focus.definite]',origin:'[site.entry]',need:'den onaturliga kölden släpper greppet om byns åkrar',absence:'Frost växer över åkrarna mitt i sommaren. Det som ännu gror dör under nätterna.',trace:'[object.focus.trace]',effect:'[object.focus.effect]',transport:'[object.focus.subject] är för het att bära i bara händerna. Bygg en bår med stenbotten eller använd tänger och en värmetålig behållare.',shared:'De som har stenen vill behålla den för att tina en frusen brunn.',restoration:'Rötter har brutit upp stenens plats i våraltaret. Röj håligheten och res de fallna stöden innan stenen sätts tillbaka.',home:'Frosten har nått de sista gröna fälten. Nästa natt dör det som fortfarande växer.',behavior:'Stenen värmer bara den mark den vilar mot. Att bära den genom byn räcker inte för att bryta kölden över åkrarna.',repair:'en värmetålig bår',backup:'en annan källa till verklig värme över åkrarna',finish:'Sätt [object.focus.definite] i våraltaret och led värmen ut genom de gamla stenrännorna mot åkrarna.',placeCapabilities:['work'],objectCapabilities:['fieldWarmth','hot']}
);
option(recovery,'target','wardlight').purpose='hålla de döda borta från byn';
option(recovery,'target','wardlight').placeCapabilities=['shelter','oldHearth'];
option(recovery,'target','seasonstone').purpose='bryta kölden över åkrarna';
option(recovery,'target','seasonstone').placeCapabilities=['work','springAltar'];
Object.assign(option(recovery,'cause','mistake'),{fact:'Under en nattlig flykt kom den eftersökta personen eller packningen bort från sitt sällskap. [opponent] tog hand om den som kom fram och vet inte vem som väntar hemma.',problem:'[opponent] tror att ett återvändande leder tillbaka till samma fara som sällskapet flydde från.',opening:'Visa vad som har hänt hemma och ordna en väg som går att använda.',message:'En flykting lämnade en enkel skiss över vägen till [opponent].'});
option(recovery,'cause','mistake').fact='Under en nattlig flykt tog följet fel stig. Tillgången hamnade vid en annan rastplats och blev kvar när följet fortsatte. [opponent] finns där nu och vet inte vem som väntar hemma.';
option(recovery,'cause','order').fact=option(recovery,'cause','order').fact.replace('Ordern är äkta','Ordern är giltig');
option(recovery,'cause','order').fact='En fogde beordrade att tillgången skulle föras till [site.source]. [opponent] tog emot följet där. Fogden reste vidare utan att berätta för byborna.';
for(const contact of axis(recovery,'contact').options)contact.properties={contactCanTravel:contact.id!=='help'};
for(const clock of axis(recovery,'clock').options)if(['transfer','control'].includes(clock.id))clock.requires=['contactCanTravel'];
axis(recovery,'cause').options.push({id:'stolen',label:'Stulet under nattens överfall',fact:'Rövare tog det som saknas under ett nattligt överfall och sålde det vidare. [opponent] tog emot det utan att känna till överfallet.',problem:'Rövarna följer efter köparen och tänker kräva ännu en betalning.',opening:'Följ rövarnas spår, visa [opponent] vad som stulits och hindra rövarna från att ta det igen.',message:'En av de överfallna har ristat köparens väg i en träbit.',playFacets:['cause:stolen']});
axis(recovery,'clock').label='Motståndets utveckling';
axis(recovery,'clock').options.push(
  {id:'none',label:'Ingen bestämd tidsgräns',reviewPressure:{steps:[]}},
  {id:'storm',label:'En storm hotar hemvägen',reviewPressure:{environmental:true,deadline:'innan stormen stänger vägen',steps:['Mörka moln samlas över höjderna. Bäcken längs hemvägen stiger.','Vattnet river med sig träden vid det lägsta vadet. Den vanliga hemvägen går inte längre att använda.','Stormen gör färden omöjlig över öppen mark. Gruppen måste söka skydd eller använda en skyddad väg som den själv har ordnat.']}},
  {id:'pursuers',label:'Andra följer samma spår',reviewPressure:{deadline:'',steps:['Ett främmande följe frågar efter samma spår.','Följet når [site.source] och försöker ta det som gruppen söker.','Förföljarna spärrar den vanliga vägen hem. De kan avledas, besegras eller lämnas bakom på en annan väg.']}}
);

const defense=copy(blueprintFamily('defense'));
const defenseGoals={
 refuge:{function:'de skyddssökande kan stanna utom angriparens räckhåll',purpose:'hålla de skyddssökande i säkerhet',command:'Försvara skyddsrummet och dem som söker sig dit.',ongoing:'De skyddssökande behöver vila under tak. Några är ännu på väg och måste kunna släppas in.',holdAction:'Håll ingångarna säkra medan de skyddssökande vilar. Ordna en bevakad väg vidare eller gör platsen säker nog för dem att stanna.'},
 stock:{function:'provianten når dem som behöver den',purpose:'rädda provianten åt dem som väntar',command:'Skydda provianten och för den till dem som väntar.',ongoing:'Lastarna packar kärrorna medan angreppet förbereds. Maten måste nå dem som väntar på andra sidan området.',holdAction:'Lasta provianten och för den förbi angriparna till dem som ska äta den.'},
 passage:{function:'de väntande kommer genom passagen och vidare i säkerhet',purpose:'hålla passagen öppen för dem som behöver komma undan',command:'Håll passagen öppen tills de väntande har kommit igenom.',ongoing:'Små sällskap närmar sig passagen från utsidan. Om hela vägen stängs blir de kvar framför angriparen.',holdAction:'För de väntande genom passagen och säkra deras fortsatta väg.'},
 evacuation:{function:'de sista civila kommer över till den säkra stranden',purpose:'få de civila över till den säkra stranden',command:'Håll färjeläget tills de sista civila har kommit över.',ongoing:'Färjan tar ombord människor medan angriparna närmar sig. Bryggan och vägen ner till den måste hållas fria.',holdAction:'Håll bryggan fri och för över de sista civila till den säkra stranden.'}
};
for(const t of axis(defense,'target').options)Object.assign(t,defenseGoals[t.id]);
axis(defense,'target').options.push({id:'ritual',label:'Riten som stänger gravporten',ref:'gravporten',function:'gravporten sluts utan att de döda tar sig igenom',core:'runcirkeln',a:'runstenarna',b:'eldskålen',support:'stigen till cirkeln',ongoing:'De som utför riten måste nå alla runstenar och hålla elden brinnande.',demand:'den som leder riten',damage:'Om runstenarna krossas kan porten inte stängas med denna rit.',continuous:true,placeCapabilities:['runeSite'],holdAction:'Skydda dem som går mellan runstenarna och håll elden vid liv tills gravporten faktiskt har slutits.'});
Object.assign(option(defense,'target','ritual'),{command:'Försvara runcirkeln tills gravporten har slutits.',purpose:'sluta gravporten utan att de döda kommer igenom'});
Object.assign(option(defense,'intent','capture'),{reason:'[opponent] vill göra {core} till det egna följets fäste och driva bort dem som redan finns där.',leverage:'Locka bort [person.opponent.possessive] folk, skär av deras väg in eller få dem att dra sig tillbaka medan de skyddade kommer undan.'});
Object.assign(option(defense,'intent','destroy'),{reason:'[opponent] vill ödelägga {core} så att ingen annan kan använda platsen. De som redan finns där tänker inte lämna den utan motstånd.'});
Object.assign(option(defense,'intent','surrender'),{reason:'[opponent] vill ha tillbaka {demand}, som såg var följet gömde sitt byte. Personen flydde hit och tänker inte följa med frivilligt.',leverage:'Håll {demand} skyddad. För personen undan, avslöja gömstället för fler eller få angriparens folk att tvivla på ledarens sak.'});
for(const i of axis(defense,'intent').options)i.properties={deceivers:true};
axis(defense,'intent').options.push({id:'dead',label:'Släppa in de döda',purpose:'öppna vägen till {core} för de döda',leader:'[opponent]',enemy:'[group.hostile.name]',reason:'[opponent] har bundit de döda till sin vilja och tänker låta dem ta dem som söker skydd vid {core}.',finish:'De döda försöker bryta sig in och drar ner den som kommer inom räckhåll.',leverage:'Bryt [person.opponent.possessive] grepp om de döda, locka bort skaran eller håll den utanför medan de skyddade tar sig undan.',groupType:'undead',properties:{magical:true}});
option(defense,'method','infiltration').requires=['deceivers'];
Object.assign(option(defense,'method','infiltration'),{sign:'Ett igenkänningstecken har hittats utanför försvarslinjen. Någon har försökt kopiera försvararnas kläder och signaler.',response:'Fråga nyanlända vem de följer och låt dem visa att de inte bär dolda vapen. Följ misstänkta på avstånd för att se vem de söker upp.'});
option(defense,'constraint','collateral').fact='{nearby_cap} försörjer människor som står utanför konflikten. Försvaret får inte förstöra deras vatten.';
axis(defense,'method').options.push({id:'shadows',label:'De döda tränger genom springorna',requires:['magical'],sign:'Svart rimfrost växer runt dörrspringorna. Fingrar syns i sprickor som är för smala för en människa.',act:'De döda pressar sig genom springorna runt {core}. Salt och en obruten eldlinje kan hålla en öppning stängd.',response:'Häll salt i springorna och flytta eldskålar till de öppningar där rimfrosten växer. Låt någon bevaka elden.',playFacets:['method:shadows']});
axis(defense,'event').options.push({id:'none',label:'Angriparen reagerar på gruppen',warning:'Angriparen söker efter en svag punkt.',change:'',end:'',reviewPressure:{steps:[]}});

const conflict=copy(blueprintFamily('conflict'));
for(const r of axis(conflict,'resource').options)[r.firstName,r.secondName]=({water:['byborna','verkstadsfolket'],shelter:['de hemlösa familjerna','de resande med lastdjuren'],cure:['de sjuka byborna','de sjuka gruvarbetarna'],transport:['de strandsatta','herdarna och deras får']})[r.id];
option(conflict,'resource','transport').secondName='herdarna';
for(const r of axis(conflict,'resource').options)r.recoverAction={water:'Säkra cisternens tak, röj vägen till tappstället och tappa upp reservvattnet i rena kärl.',shelter:'Stötta ingångens lösa stenar och öppna vägen in till den torra sovytan.',cure:'Lossa förrådsdörrens fastkilade lås utan att slå sönder flaskorna på andra sidan.',transport:'Röj den blockerade bryggan, lossa reservpråmens förtöjning och prova att den håller tätt.'}[r.id];
option(conflict,'event','seizure').final='De som redan har tagit eller använt sin del tänker inte lämna tillbaka den. Följderna för dem som blev utan finns kvar.';
axis(conflict,'event').options.push({id:'none',label:'Ingen bestämd tidsgräns',deadline:'',warning:'De båda grupperna väntar vid den begränsade tillgången.',change:'',final:'',reviewPressure:{steps:[]}});
axis(conflict,'barrier').options.push({id:'flood',label:'En farlig väg skiljer grupperna åt',fact:'En översvämmad fåra skiljer grupperna åt. Det går att ropa över vattnet, men ett försök att simma över är farligt.',action:'Spänn en ledlina, ordna en liten båt eller för ett samtal från varsin strand. Låt någon från båda grupperna se vad som hämtas ut.'});

function reviseQuest(id){
 const c=copy(questFamily(id));axis(c,'clock').label='Motståndets utveckling';
 for(const l of axis(c,'lair').options)l.detailCapability={ruin:'upperRuins',ravine:'cliffHold',roots:'rootRooms',buried:'buriedRooms'}[l.id];
 for(const foe of axis(c,'foe').options){delete foe.requires;foe.properties.dreamTravel=['conclave','undying'].includes(foe.id);foe.properties.extortion=foe.properties.followers;foe.expeditionRelation=({raiders:'[object.foe.subject] förvarar fyndet bland sitt byte och släpper det inte frivilligt.',conclave:'[object.foe.subject] förvarar fyndet bland beslagtagna föremål och bevakar rummen där de ligger.',undying:'[object.foe.subject] har lagt fyndet bland sina skatter och låter de döda vaka över det.',predator:'[object.foe.subject] har släpat fyndet till sitt bo. Det ligger bland sönderriven packning och benrester.'})[foe.id];}
 option(c,'foe','conclave').nightEntry='Besvärjarna drar de sovande genom deras skuggor till gömstället. Askan blir kvar där skuggan lossnar.';
 option(c,'foe','undying').nightEntry='Den odöda härskaren låter svarta händer växa ur skuggorna under sängarna och dra de sovande till gömstället.';
 for(const foe of axis(c,'foe').options){foe.properties.ritualist=foe.properties.dreamTravel;foe.properties.warded=foe.properties.dreamTravel;}
 option(c,'barrier','ward').requires=['warded'];
 option(c,'clock','night').requires=['ritualist'];
 option(c,'foe','predator').sign='Djupa kloavtryck och släpspår leder bort från den sönderrivna packningen.';
 option(c,'barrier','watch').requires=['followers'];
 option(c,'barrier','watch').rule='Vägen in bevakas. Larmtrådar löper genom bjällror och vidare till spända fjädrar. En avskuren tråd löser ut larmet.';
 for(const b of axis(c,'barrier').options){b.opensRoute=b.id==='chasm';b.breaksAnchor=b.id==='soul';b.blocksWeapons=b.id==='ward';b.canDistract=b.id==='watch';}
 option(c,'barrier','soul').rule='En bunden själ håller förseglade dörrar stängda inne i gömstället. Dörrarna öppnas när själens gömställe förstörs. Fienden kan också resa sig igen så länge själen är bunden.';
 const loc={ropes:['climbingCamp'],passage:['tunnelEntrance'],dust:['mine'],tuning:['bellRoom'],soulglass:['burial'],soulguide:['burial']};
 for(const a of axis(c,'asset').options)a.location=loc[a.id];
 option(c,'asset','ropes').lead='[opponent] känner till klätterutrustning vid [site.control]. Den kan förankras vid en öppning som går att nå från utsidan av [site.source].';
 option(c,'asset','passage').lead='[opponent] har sett gångmärken vid [site.control]. De visar var en gammal väg mot [site.source] börjar.';
 option(c,'twist','collapse').fact='Takbjälkar och trappfästen har ruttnat. Tunga steg och strid kan få återvägen att rasa.';
 option(c,'twist','collapse').action='Staga trappan eller fäst ett rep till utsidan innan fler går in. Låt de befriade eller dem som bär fyndet gå en i taget.';
 option(c,'twist','seal').fact='Under gömstället finns en spricka där något rör sig i mörkret. En tung kedja håller stenlocket på plats. Fästet står oskyddat där striden kan bryta ut.';
 option(c,'clock','storm').environmental=true;
 option(c,'clock','awakening').environmental=true;
 option(c,'clock','awakening').buriesTarget=true;
 for(const clock of axis(c,'clock').options)clock.trigger='time';
 axis(c,'clock').options.push({id:'none',label:'Ingen bestämd tidsgräns',deadline:'',warning:'Fienden reagerar på det som händer på platsen.',change:'',final:'',mode:'none'}, {id:'alarm',label:'Larmet sprids genom gömstället',deadline:'',warning:'Den som upptäcker intrång slår larm.',change:'Fienden flyttar sin bevakning mot ljudet. Andra delar av gömstället blir tillfälligt tomma.',final:'Fienden genomsöker platsen. Gruppen behöver gömma sig, avleda sökandet eller ta sig ut.',trigger:'plan',mode:'alarm'});
 if(id==='menace'){option(c,'target','terror').requires=['dreamTravel'];option(c,'target','tribute').requires=['extortion'];option(c,'target','raids').need='Gårdarna runt [site.entry] överfalls. Dörrar är sönderslagna och boskap har släpats bort. Flera familjer har redan flytt.';}
 if(id==='expedition')for(const t of axis(c,'target').options)t.label={beacon:'Ljuset i dimman',warmth:'Den onaturliga vintern',release:'De stulna skuggorna',treasure:'Skatten på den förbjudna platsen'}[t.id];
 const openingScenes=id==='expedition'?{beacon:'Dimman ligger tät över vägen. [guide] har hängt en släckt signallykta utanför dörren och lyssnar efter dem som inte kommit hem.',warmth:'Frost knastrar under skorna trots sommarvärmen i luften. [guide] visar en korg med svartfrusna plantor.',release:'Solen lyser över gården, men människorna kastar inga skuggor. En av dem försöker gå ut genom grinden och stannar tvärt som inför en osynlig vägg.',treasure:'[guide] breder ut en smutsig skiss över bordet och pekar på ingången till [site.source]. Spåren efter den senaste färden är fortfarande färska på stövlarna.'}:{raids:'En husdörr hänger i ett enda gångjärn. [guide] hjälper en skadad människa till en bänk medan andra samlar ihop det som lämnats kvar.',terror:'[guide] öppnar ett hus där någon försvann i natt. En svart fläck ligger under sängen. Dörrens regel sitter fortfarande kvar på insidan.',tribute:'Boskap har bundits vid vägkanten och matsäckar ligger färdigpackade. [guide] pekar ut dem som fienden har krävt att få med sig.',occupation:'Vakteldar syns vid vägarna ut ur byn. [guide] håller en skadad återvändare under armarna och leder in personen bakom en stängd dörr.'};
 for(const t of axis(c,'target').options)t.entryScene=openingScenes[t.id];
 return c;
}
export const reviewCatalogs=Object.fromEntries([recovery,defense,conflict,reviseQuest('menace'),reviseQuest('expedition')].map(c=>{c.reviewEdition=9;return[c.id,c];}));
export const dependencyCatalog=copy(defaultCatalog);
dependencyCatalog.reviewEdition=9;
dependencyCatalog.pressures=[{id:'none',label:'Ingen bestämd tidsgräns',steps:[]},{id:'storm',label:'Ovädret når bygden',environmental:true,steps:['Ett oväder närmar sig. Folk börjar säkra det som står utomhus.','Vindarna river i taken och vattnet stiger längs den lägsta vägen.','Ovädret är här. De uppgifter som ännu återstår får sina egna följder. Redan genomförd hjälp består.']}];
const offer=(id,label,capacity,limit)=>({id,label,mode:'person',capacity,track:'stövelspår',limit,mobile:true,reusable:true,consent:true});
dependencyCatalog.activities.push(
 {id:'stonecare',label:'De förstenade',role:'Läkekunnig',site:'Härbärget',task:{operation:'care',kind:'people',params:{subject:'de som börjat förstenas',treatment:'motmedlet innan stelheten når bröstet',supply:'kistan med motmedel',destination:'härbärgets sjukrum'},need:{capability:'carry',amount:2,modes:['person','pack','cart'],label:'bärhjälp till den tunga motmedelskistan'},stock:'de färdigbryggda motmedelsdoserna',verify:'Se att stelheten släpper hos var och en som har behandlats.'},offers:[offer('healers','två läkekunniga medhjälpare',{hands:2,carry:2},'Medhjälparna stöder de drabbades allt tyngre kroppar och kan inte gå innan behandlingen har genomförts.')],local:'Stengrå hud kryper uppför de drabbades armar. Motmedlet finns kvar i en tung kista hos bryggaren.'},
 {id:'gravebell',label:'Klockan mot de döda',role:'Klockvårdare',site:'Klockstapeln',task:{operation:'repair',kind:'mechanism',params:{subject:'gravklockans upphängning',result:'lagad',damage:'en brusten järnögla',material:'en smidd reservögla och kraftiga bärlinor'},need:{capability:'craft',amount:2,modes:['person'],label:'två hantverkskunniga till klockans upphängning'},stock:'reservöglan och bärlinorna',verify:'Ring klockan och se att upphängningen håller. De döda drar sig tillbaka så långt klangen når.'},offers:[offer('bellcrew','tre klockvårdare',{hands:3,carry:3},'Klockvårdarna håller den nedfallna klockan i rörelse med handsläggor för att hålla de döda borta. De kan lämna först när klockan går att ringa igen.')],local:'De döda samlas där klockans klang inte når fram. Klockan ligger på stockar under sin sönderslitna upphängning.'}
);
dependencyCatalog.activities.find(a=>a.id==='stonecare').task.objectForm='dem som börjat förstenas';
