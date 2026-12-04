import {buildScenario,validScenario} from './scenario-generator.js';
import {generateNPC as generateNPC011} from './npc-generator/index.js';
import {PlaceEngine} from './place-engine.js';
import {generatePlaceStaff} from './place-staff.js';
import {supportsExpedition as supportsExpedition11,expeditionEligibility as expeditionEligibility11,expeditionThreatPreview as expeditionThreatPreview11,expeditionEffects as expeditionEffects11,expeditionSceneRoles as expeditionSceneRoles11} from './expedition11-engine.js';
import {materializeExpedition as materializeExpedition11,validateExpeditionBindings as validateExpeditionBindings11,refreshExpeditionBindings as refreshExpeditionBindings11} from './expedition11-world.js';
import {supportsExpedition12,expeditionEligibility12,expeditionThreatPreview12,expeditionEffects12,expeditionSceneRoles12} from './expedition12-engine.js';
import {supportsExpedition,expeditionEligibility,expeditionThreatPreview,expeditionEffects,expeditionSceneRoles} from './expedition-engine.js';
import {materializeExpedition,validateExpeditionBindings,refreshExpeditionBindings} from './expedition-world.js';
import {supportsReview,reviewEligibility,reviewThreatPreview,reviewEffects} from './review-engine.js';
import {materializeReview,validateReviewBindings,refreshReviewBindings} from './review-world.js';
import {supportsSpread,spreadEligibility,spreadThreatPreview,spreadEffects} from './spread-engine.js';
import {materializeSpread,validateSpreadBindings,refreshSpreadBindings} from './spread-world.js';
import {supportsRescue,rescueEligibility,rescueThreatPreview,rescueEffects,rescueSceneRoles} from './rescue-engine.js';
import {materializeRescue,validateRescueBindings,refreshRescueBindings,rescuePersonName} from './rescue-world.js';
import {supportsAdventure,adventureEligibility,adventureThreatPreview,adventureEffects} from './adventure-edition6.js';
import {profilesForEdition6} from './quest-world.js';
import {monsters,monsterById} from './bestiary.js';
import {generateName,styleForAncestry,npcAncestries,validNameResult} from './names.js';
import {validMagicItem,itemProfile} from './items.js';
import {storyFrames,objectiveProfiles,frameFor,flavourProfiles,flavourCompatible,sampleFlavour,flavourTokens} from './flavour.js';
import {buildSituation,objectives,sceneKinds} from './situation.js';
import {chooseConfiguration,compileSituation,checkSituation,seededRandom,situationParts,newWorldState,threatEligibility,threatConsequence,conditionLabels,conditionLabelsFor,validateWorldState,supportsType,isSituation} from './causal-engine.js';
import {supportsConfiguration} from './modular-engine.js';
import {supportsStory} from './story-content.js';
import {compositionConfigurations,compositionPlanEligibility} from './composition-rules.js';
import {materializeBlueprint,validateBlueprintBindings,personName,profileFits} from './blueprint-world.js';
import {chooseBlueprint,supportsBlueprint,blueprintPlanEligibility,blueprintThreatPreview} from './blueprint-engine.js';
export {storyFrames,frameFor};
export const uid = () => crypto.randomUUID();
export const now = () => new Date().toISOString();
export function roll(sides) {
  const value = new Uint32Array(1), limit = 2**32 - 2**32 % sides;
  do { crypto.getRandomValues(value); } while (value[0] >= limit);
  return value[0] % sides + 1;
}
export const pick = items => items[roll(items.length)-1];
export const clone = object => structuredClone(object);

const professions = [
  {name:'färjevakt',tags:['vägvisare','lokalkännedom','transport'],goal:'få hem en lärling som inte kom tillbaka från sitt senaste uppdrag'},
  {name:'örtmästare',tags:['läkekonst','natur','kunskap'],goal:'säkra en sällsynt ört innan den enda växtplatsen förstörs'},
  {name:'arkivarie',tags:['kunskap','historia','hemligheter'],goal:'återfå ett utlånat dokument innan någon upptäcker att det saknas'},
  {name:'värdshusvärd',tags:['lokalkännedom','kontakter','rykten'],goal:'hålla gästerna trygga utan att förlora sitt värdshus'},
  {name:'kurir',tags:['transport','kontakter','hemligheter'],goal:'leverera ett brev till rätt person utan att avslöja avsändaren'},
  {name:'stigfinnare',tags:['vägvisare','natur','lokalkännedom'],goal:'hitta en försvunnen följeslagare innan spåren kallnar'},
  {name:'handelsombud',tags:['förhandling','kontakter','inflytande'],goal:'rädda ett avtal som annars lämnar hela byn utan vinterförråd'},
  {name:'tidigare vakt',tags:['strid','lokalkännedom','skydd'],goal:'skydda ett vittne utan att dra in sin gamla arbetsgivare'},
  {name:'reliksamlare',tags:['historia','hemligheter','inflytande'],goal:'komma över en släktklenod innan en rival säljer den vidare'},
  {name:'tempelvakt',tags:['skydd','historia','kunskap'],goal:'bryta ett gammalt löfte utan att någon annan behöver betala priset'}
];
const looks = [
  'En senig gestalt i en alldeles för stor oljerock. En grå fläta är sammanbunden med koppartråd och stövlarna bär spår av torkad lera.',
  'En kortväxt person med breda axlar och en omsorgsfullt lagad väst. Tre olika mässingsknappar glänser mot det mörka tyget.',
  'En lång, rakryggad gestalt med rakat huvud och en grön sidensjal. En handskriven lapp sticker upp ur varje ficka.',
  'En väderbiten person med mörka lockar och uppkavlade ärmar. Ett ensamt silverörhänge föreställer en trasig måne.',
  'En äldre gestalt i vinröd mantel med nötta kanter. Fingrarna är bläckfläckiga och en gul tråd sitter runt vänster ringfinger.',
  'En bredaxlad person med fräknigt ansikte och flätat, vitt hår. Ett litet snidat träd hänger vid halsen ovanpå en enkel linneskjorta.',
  'En spenslig gestalt med kortklippt hår och ljusa handskar. En knuten tygpåse dinglar från bältet och doftar starkt av rosmarin.',
  'En kraftig person med rundbågade glasögon och en sliten sammetsrock. Ett lapptäcke av färgglada stygn täcker ena armbågen.'
];
const portrayals = [
  {voice:'Tala lågt och bestämt. Låt varje svar följas av en kort paus.',manner:'Kontrollera en tänkt knop medan andra pratar.',pressure:'Vid hot söker personen närmaste utgång. Konkret hjälp gör svaren raka och generösa.',line:'Vi kan säkert hjälpa varandra. Men börja med att säga vad ni faktiskt behöver.'},
  {voice:'Tala snabbt och vänligt. Ställ en motfråga innan du svarar.',manner:'Räkna upp detaljer på fingrarna och börja sedan om.',pressure:'Under press rabblas praktiska invändningar. En tydlig arbetsfördelning lugnar personen.',line:'Vänta, vänta. Vem av er bestämmer, och vem av er tänker faktiskt göra jobbet?'},
  {voice:'Använd få ord, med torr humor och jämnt tonfall.',manner:'Vrid på en tänkt ring när samtalet blir personligt.',pressure:'Vid anklagelser blir personen tyst. Respekt för ett löfte får samtalet att öppna sig.',line:'Det finns en kort version och en sann version. Hur mycket tid har ni?'},
  {voice:'Tala varmt, långsamt och med noggrant uttalade namn.',manner:'Skjut fram en tänkt kopp till den som verkar mest orolig.',pressure:'Skydda först den mest utsatta. Erbjuder gruppen trygghet delas även obekväma sanningar.',line:'Sätt er. Ingen fattar kloka beslut stående med kallt vatten i stövlarna.'},
  {voice:'Tala formellt och precist. Rätta dina egna ord mitt i meningen.',manner:'Räta ut ett tänkt papper mot bordskanten.',pressure:'Kräv konkreta bevis vid press. Ett kontrollerbart faktum väger tyngre än smicker.',line:'Jag lovade att lyssna. Övertyga mig nu om att jag ska göra mer än så.'},
  {voice:'Tala mjukt och en aning förtroligt, som om ni redan delar en hemlighet.',manner:'Luta dig fram och kasta en snabb blick över axeln.',pressure:'Försök byta information mot en utväg. Ställ en lojalitetsfråga innan något känsligt avslöjas.',line:'Säg inte mitt namn när ni berättar det här vidare.'}
];

export function generateNPC(options={}) {
  const choose=options.pick??pick;
  const job = options.professionProfile ?? professions.find(p=>p.name===options.profession) ?? choose(professions);
  const style = choose(portrayals);
  const ancestry=options.ancestry||choose(npcAncestries);
  const name=generateName({style:options.nameStyle??styleForAncestry(ancestry),form:options.nameForm??'Blandat',pick:choose,exclude:options.excludeNames??[]}).name;
  return {id:uid(),name,ancestry,profession:job.name,tags:[...job.tags],appearance:choose(looks),voice:style.voice,manner:style.manner,goal:'Vill '+job.goal+'.',pressure:style.pressure,line:style.line,secret:choose(['Har lovat någon att tiga och vill hitta ett sätt att hålla löftet utan att ljuga.','Vet vem som kom tillbaka ensam förra natten.','Har en skuld till en person som gruppen ännu inte träffat.','Bär på en halv karta och vet inte vem som har den andra halvan.']),notes:'',memories:[],reactions:[],archived:false};
}
function generateScenarioPerson(options={}) {
  const {professionProfile,...settings}=options;
  const catalog=professionProfile?[professionProfile]:settings.catalog;
  return generateNPC011({...settings,...(catalog?{catalog}:{}),...(professionProfile?{profession:professionProfile.name,strictProfession:true}:{})});
}
export const professionNames = professions.map(p=>p.name);
const castRoles=[
  {key:'guide',label:'Uppdragsgivare',need:'Någon med lokalkännedom och skäl att be gruppen om hjälp.',tags:['lokalkännedom','kontakter','skydd']},
  {key:'witness',label:'Vägvisare och vittne',need:'Någon som känner platsen eller har den avgörande informationen.',tags:['vägvisare','kunskap','historia','natur']},
  {key:'opponent',label:'Motpart',need:'Någon med en egen agenda som kan förhandla eller hålla något hemligt.',tags:['inflytande','hemligheter','förhandling']}
];
export function generateRoleNPC(slot,excludedNames=[],options={}){
  const choose=options.pick??pick;
  const jobs=professions.filter(job=>job.tags.some(tag=>slot.tags.includes(tag)));
  const npc=generateNPC({...options,excludeNames:excludedNames,...(jobs.length?{profession:choose(jobs).name}:{})});
  const actor=options.actor;
  if(actor?.form)npc.manifestation=actor.form;
  if(actor?.functional)return npc;
  if(actor)Object.assign(npc,{profession:actor.label.toLocaleLowerCase('sv-SE'),tags:[...slot.tags],goal:'Vill '+actor.goal,secret:'Vet att '+actor.knowledge,pressure:actor.limit+'.'});
  return npc;
}
export function recentNamesFor(state){return [...(state.recentNames??[]),...state.npcs.map(n=>n.name),...(state.draft?.npcs??[]).map(n=>n.name)].slice(-180);}
export function rememberNames(state,names){state.recentNames=[...new Set([...(state.recentNames??[]),...names].reverse())].reverse().slice(-100);}
export function saveItem(state,campaignId=state.activeCampaignId){
  if(!state.campaigns.some(c=>c.id===campaignId)||!validMagicItem(state.itemDraft,state.campaigns.map(c=>c.id)))throw Error('Föremålet eller kampanjen saknas.');
  const items=state.items??=[];let item=items.find(i=>i.id===state.itemDraft.id);
  if(!item){item={...clone(state.itemDraft),campaignId};items.push(item);}return item;
}
export const terrains = ['Skog','Stad','Ruin','Kust'];
export const themes = ['Mysterium','Hjältedåd','Intrig'];
export const adventureTypes = ['Undersökning','Räddningsuppdrag','Utforskning','Hämtuppdrag','Förhandling'];
export const themeGuidance = {Mysterium:'Låt tydliga ledtrådar ge svar som väcker nya frågor. Ge avgörande information när gruppen undersöker rätt sak.',Hjältedåd:'Visa vem som behöver hjälp och vad som går att rädda. Låt mod, omtanke och praktiska lösningar få synliga följder.',Intrig:'Ge varje part ett begripligt mål. Låt förhandlingar och lojaliteter förändra vilka lösningar som är möjliga.'};
const places = {
  Skog:{start:'värdshuset vid skogsbrynet',route:'den övervuxna pilgrimsleden',end:'den övergivna helgedomen',hazard:'Stigen har rasat ner i en ravin. Färska märken visar var ett nytt rep kan fästas.',detail:'Dagg glittrar i spindelväven. Mellan träden hörs en ensam klocka.'},
  Stad:{start:'den stängda kvällsmarknaden',route:'gångarna under färgarnas kvarter',end:'det gamla klockhuset',hazard:'En låst slussport spärrar vägen. Vattenmärken visar att den kan passeras vid nästa sänkning.',detail:'Regnet har tömt gränderna. En enda lykta brinner bakom ett igenslaget fönster.'},
  Ruin:{start:'lägret vid den brutna porten',route:'de sjunkna valven',end:'den förseglade minnessalen',hazard:'En sprucken balk bär takets vikt. En gång längs ytterväggen går runt den svagaste delen.',detail:'Damm faller från ett valv utan vind. Under golvet svarar ett ihåligt knackande.'},
  Kust:{start:'värdshuset vid färjeläget',route:'strandstigen under klipporna',end:'den slocknade fyren',hazard:'Tidvattnet skär av strandstigen. Ovanför den finns spår efter en äldre serviceväg.',detail:'Saltstänket ligger som rimfrost på fönstren. Ute i dimman svarar ett ljus.'}
};
const atmosphere={Skog:'Låga grenar skuggar stigen utanför. Marken är mjuk av barr och fjolårslöv.',Stad:'Vagnar och steg hörs från gatan. Mellan husfasaderna syns en smal strimma himmel.',Ruin:'Damm ligger i de spruckna fogarna. Genom ett hål i muren syns ett gammalt valv.',Kust:'Saltstänk har torkat på väggarna. Vinden bär ljudet av vågor från strandkanten.'};
const plots = [
  {theme:'Mysterium',title:'Klockan som ringer baklänges',hook:'[guide] ber gruppen undersöka en klocka som ringer strax innan någon försvinner. [witness] såg den senaste försvunna personen vid gryningen.',secret:'[opponent] gömmer de försvunna undan en verklig fara, men klockans signal lockar nu faran närmare.',stakes:'Vid nästa gryning kommer ännu en signal. Då avslöjas gömstället.',reward:'En säker väg genom trakten och ett gammalt skyddsmynt från de räddade.',clue:'Alla försvunna bar en kopparbricka. En likadan bricka finns hos [witness].',final:'[opponent] håller porten stängd. Inifrån hörs människor som ber om vatten. Gruppen behöver ordna en säker väg ut och avgöra vem de kan lita på.'},
  {theme:'Mysterium',title:'Brevet från den tomma stolen',hook:'[guide] har fått ett brev skrivet med en försvunnen väns handstil. [witness] levererade det, men minns inte varifrån det kom.',secret:'[opponent] använder gamla brev för att föra samman dem som känner till en bortglömd gömma. Minnesluckorna orsakas av gömmans sigill.',stakes:'När brevet vittrar sönder vid midnatt sluts vägen till gömman för ett år.',reward:'Gömman innehåller den försvunna väns anteckningar och ett föremål som knyter an till kampanjen.',clue:'Brevets vattenstämpel avbildar en dörr som även finns på [witness] kartskiss.',final:'[opponent] står vid ett öppet sigill. På andra sidan finns spår efter den försvunna vännen. Gruppen kan förhandla om gemensam tillgång, stänga dörren eller gå in först.'},
  {theme:'Hjältedåd',title:'Den sista lyktan',hook:'[guide] behöver eskortera en lykta till ett gammalt skyddssigill innan mörkret faller. [witness] känner vägen men har tappat nyckeln till den sista porten.',secret:'[opponent] har tagit nyckeln för att tvinga fram hjälp åt sin egen instängda familj.',stakes:'Vid solnedgång bryts skyddet och vägen hem blir osäker för alla i trakten.',reward:'Ett löfte om hjälp, fri logi och en tjänst från lyktans väktare.',clue:'Vid vägkanten ligger ett barns vante och en skiss över en instängd sidogång.',final:'[opponent] visar var familjen sitter fast och håller nyckeln i öppen hand. Gruppen kan hinna rädda dem och tända lyktan om de delar upp arbetet.'},
  {theme:'Hjältedåd',title:'Bron före gryningen',hook:'[guide] försöker få en grupp resenärer i säkerhet innan en översvämning. [witness] vet var det gamla maskineriet som öppnar vägen finns.',secret:'[opponent] har stängt passagen för att hålla undan plundrare och vet inte att civila är på väg.',stakes:'Vattnet stiger. Efter tre tydliga förvarningar är den lägsta vägen oframkomlig.',reward:'Resenärernas förtroende och tillgång till deras nätverk av säkra rastplatser.',clue:'Maskineriets instruktioner visar hur porten kan öppnas från båda sidor samtidigt.',final:'[opponent] kräver ett tecken på att gruppen talar sanning. Någon måste hålla reglaget medan de andra leder resenärerna genom passagen.'},
  {theme:'Intrig',title:'Ett löfte av koppar',hook:'[guide] vill att gruppen hämtar ett avtal före ett avgörande rådsmöte. [witness] såg vem som flyttade dokumentet.',secret:'[opponent] har ett andra, giltigt avtal. Båda dokumenten skyddar olika människor, och någon har tjänat på att de aldrig jämförts.',stakes:'När rådet samlas väljs ett av avtalen som enda sanning. Den andra parten förlorar sitt hem.',reward:'En inflytelserik allierad och möjlighet att själv formulera villkoren för en ny uppgörelse.',clue:'De två sigillen är äkta men dokumenten hänvisar till samma saknade bilaga.',final:'[opponent] erbjuder originalet mot ett offentligt vittnesmål. Gruppen kan föra samman parterna, avslöja den saknade bilagan eller välja vem de stödjer.'},
  {theme:'Intrig',title:'Masken ingen vill bära',hook:'[guide] söker en försvunnen ceremonimask. [witness] såg den lämna en låst kista utan att låset bröts.',secret:'[opponent] har lånat masken med ägarens tillstånd. Ägaren vill nu få både masken och ett obekvämt vittne att försvinna.',stakes:'Vid kvällens ceremoni måste någon bära masken och ta ansvar för ett gammalt löfte.',reward:'Rätten att kalla på en lokal fraktion och en hemlighet som förändrar maktbalansen.',clue:'Kvittot i den tomma kistan är undertecknat av samma person som anmälde stölden.',final:'[opponent] lägger masken på bordet och visar lånebrevet. Gruppen behöver välja hur sanningen ska framföras och vem som ska skyddas när den blir offentlig.'}
];

function composeFrame(frame){
  const hasSigns=Object.hasOwn(frame.axes.threat.options[0],'signs');
  return {...frame,hook:frame.hook+' [fl.obstacle.hook]',secret:frame.secret+' [fl.complication.reveal]',reward:'[fl.reward.text]',clue:frame.clue+' [fl.obstacle.clue]',travel:'[fl.obstacle.setup] '+frame.travel,final:'[fl.obstacle.solution] '+frame.final+' [fl.complication.choice]',readOpening:'[placeDetail] [placeAtmosphere]'+(hasSigns?' [fl.threat.signs]':'')};
}
function recentMethodIds(frame,history=[]){
  return (Array.isArray(history)?history:[]).filter(id=>frame.axes.method.options.some(method=>method.id===id)).slice(-2);
}
function flavourPlan(adventure){
  const existing=frameFor(adventure);
  if(existing)return {frame:existing,values:adventure.flavour,custom:adventure.customFlavour??{},locks:adventure.flavourLocks??[]};
  const index=plots.findIndex(plot=>adventure.hook===plot.hook||adventure.title===plot.title||adventure.title===plot.title+' · variant'||adventure.scenes.some(s=>s.clue===plot.clue));
  const frame=storyFrames.find(f=>f.legacyIndex===index);if(!frame)return null;
  const rewardText=adventure.reward===plots[index].reward?frame.reward:adventure.reward;
  const custom={reward:{id:'legacy-reward',label:rewardText.includes('[fl.target.')?'Målknuten belöning':'Ursprunglig belöning',text:rewardText}};
  return {frame,values:{...frame.defaults,obstacle:'none',complication:'none',reward:'legacy-reward'},custom,locks:adventure.flavourLocks??[],legacy:plots[index]};
}
export function adventureFlavour(adventure){
  const plan=flavourPlan(adventure);if(!plan)return [];
  const profiles=flavourProfiles(plan.frame,plan.values,plan.custom);
  return Object.entries(plan.frame.axes).map(([key,axis])=>({key,label:axis.label,value:profiles[key]?.label??'',id:plan.values[key],locked:plan.locks.includes(key),options:[...axis.options,...(plan.custom[key]?[plan.custom[key]]:[])].map(option=>({...option,compatible:flavourCompatible(plan.frame,{...plan.values,[key]:option.id},plan.custom)}))}));
}
function ensureFlavour(adventure){
  const plan=flavourPlan(adventure);if(!plan)throw Error('Äventyrets fria text saknar en känd grundsituation. Skapa ett nytt äventyr för att kombinera flavour-delar.');
  if(!plan.legacy)return plan.frame;
  const {frame,legacy}=plan,composed=composeFrame(frame);
  Object.assign(adventure,{storyKey:frame.key,flavour:{...plan.values},flavourLocks:[...plan.locks],customFlavour:plan.custom});
  for(const key of ['hook','secret','stakes','reward'])if(adventure[key]===legacy[key])adventure[key]=composed[key];
  for(const scene of adventure.scenes){
    if(scene.text===legacy.hook)scene.text=composed.hook;
    if(scene.text===legacy.final)scene.text=composed.final;
    if(scene.text==='[placeHazard] [witness] känner igen ett märke på den säkrare vägen.')scene.text=composed.travel;
    if(scene.clue===legacy.clue)scene.clue=composed.clue;
    if(scene.clue===legacy.secret)scene.clue=composed.secret;
    if(scene.title==='Spåren längs [placeRoute]'&&frame.travelTitle)scene.title=frame.travelTitle;
    if(scene.title==='Avgörandet vid [placeEnd]'&&frame.finalTitle)scene.title=frame.finalTitle;
    if(scene.read==='Bakom den sista porten lyser ett ensamt ljus. Någon väntar på er.'&&frame.readFinal)scene.read=frame.readFinal;
    if(scene.read==='[placeDetail]')scene.read=composed.readOpening;
  }
  return frame;
}
export function toggleFlavourLock(adventure,key){
  const plan=flavourPlan(adventure);if(!plan||!Object.hasOwn(plan.frame.axes,key))throw Error('Flavour-delen saknas.');
  const locks=adventure.flavourLocks??=[];
  adventure.flavourLocks=locks.includes(key)?locks.filter(value=>value!==key):[...locks,key];
  return adventure.flavourLocks.includes(key);
}
export function sceneHistory(state,adventureId,sceneId){
  return state.campaigns.flatMap(c=>[...(c.sessions??[]),...(c.session?[c.session]:[])].filter(session=>session.adventureId===adventureId).flatMap(session=>session.records.filter(record=>record.sceneId===sceneId).map(record=>{
    const legacy=record.notes===undefined?state.npcs.flatMap(n=>n.memories).find(m=>m.sessionId===session.id&&m.sceneId===sceneId):null;
    return {...record,notes:record.notes??legacy?.notes??'',sessionId:session.id,endedAt:session.endedAt??null,campaignId:c.id};
  }))).sort((a,b)=>b.startedAt.localeCompare(a.startedAt));
}
export function adventureHasPlayed(state,adventure){return state.npcs.some(n=>n.memories.some(m=>m.adventureId===adventure.id))||state.campaigns.some(c=>[...(c.sessions??[]),...(c.session?[c.session]:[])].some(session=>session.adventureId===adventure.id&&session.records.length));}

export function generateAdventure(options={},recentPlaces=[]) {
  const terrain = terrains.includes(options.terrain)?options.terrain:pick(terrains), theme=themes.includes(options.theme)?options.theme:pick(themes);
  const pool=objectiveProfiles;
  const optionsByType=pool.filter(p=>p.type===options.type);
  const frame=pool.find(f=>f.key===options.storyKey)??pick(optionsByType.length?optionsByType:pool.filter(p=>p.theme===theme));
  const situation=buildSituation(frame,options.length==='Längre äventyr',uid),scenes=situation.scenes;
  const npcs=[];
  const cast=castRoles.map(role=>{const npc=generateRoleNPC(role,npcs.map(n=>n.name));npcs.push(npc);return {...clone(role),npcId:npc.id};});
  const generatedPlaces=[];
  if(options.generatePlaces!==false){
    const startKinds=terrain==='Stad'?['Affär','Värdshus']:['escape','restore'].includes(frame.key)?['By','Värdshus']:['By','Värdshus','Affär'];
    const start=generatePlace({kind:pick(startKinds),purpose:'adventure'},recentPlaces);
    const end=generatePlace({kind:terrain==='Stad'?pick(['Affär','Värdshus']):'By',purpose:'adventure'},[...recentPlaces,start]);
    generatedPlaces.push(start,end);
    for(const scene of scenes){if(['entry','help'].includes(scene.kind))scene.placeId=start.id;if(['terms','focus'].includes(scene.kind))scene.placeId=end.id;}
  }
  const recentMethods=recentMethodIds(frame,options.recentMethods);
  const fixed=options.length==='Längre äventyr'?{}:{[pick(['obstacle','complication'])]:'none'};
  const flavour=options.flavourValues?{...frame.defaults,...options.flavourValues}:sampleFlavour(frame,fixed,Object.keys(frame.axes).filter(key=>!Object.hasOwn(fixed,key)),[],pick,{}, {method:recentMethods});
  if(!flavourCompatible(frame,flavour))throw Error('Flavour-delarna behöver en annan kombination för att hänga ihop.');
  const partyMode=options.partyMode==='custom'?'custom':'campaign';
  const partyLevels=partyMode==='custom'?parsePartyLevels(options.partyLevels??''):[];
  return {adventure:{id:uid(),campaignId:null,title:frame.title,terrain,theme,type:frame.type,storyKey:frame.key,flavour,flavourLocks:[],customFlavour:{},partyMode,partyLevels,level:partyLevels.length&&new Set(partyLevels).size===1?partyLevels[0]:null,partySize:partyLevels.length,...situation,cast,status:'Planerat',notes:'',createdAt:now()},npcs,places:generatedPlaces};
}
export function generateScenarioAdventure(options={}){
  return buildScenario(options,{makeId:uid,timestamp:now,makePerson:generateScenarioPerson,makePlace:generatePlace,makeName:generateName});
}
export function generateSituationAdventure(options={},history=[]){
  const config=chooseConfiguration(options,history),data=compileSituation(config);
  data.situation.generation={mode:options.seed?'seed':'history',recent:options.seed?[]:history.slice(-30).map(x=>typeof x==='string'?x:x.fingerprint),freeKeys:options.seed?[]:situationParts(data).filter(p=>!p.options.some(o=>o.id===options[p.key])).map(p=>p.key)};
  if(!checkSituation(data).passed)throw Error('Kombinationen upprepar en nyligen skapad situation. Ändra ett val eller ange ett frö för att återskapa den.');
  if([5,6,7,8,9,10,11,12].includes(config.contentVersion))return materializeNewSituation(data,config,options);
  const rng=seededRandom(config.seed+'-presentation'),choose=items=>items[Math.floor(rng()*items.length)];
  const npcs=[],cast=castRoles.map(role=>{
    const actor=data.situation.actors.find(a=>a.key===role.key),npc=generateRoleNPC(role,[...(options.recentNames??[]),...npcs.map(n=>n.name)],{pick:choose,actor,...(actor.ancestry?{ancestry:actor.ancestry}:{})});
    npcs.push(npc);return {...clone(role),label:actor.label,need:actor.goal,npcId:npc.id};
  });
  const generatedSettlement=generateName({kind:'place',placeKind:'Ort',pick:choose,exclude:options.recentSettlements??[]}).name;
  const settlement=config.engine===3&&typeof options.settlement==='string'&&options.settlement.trim()&&options.settlement.length<=140?options.settlement:generatedSettlement;
  const placeText=value=>config.engine!==3?value:value.replace(/\[(guide|opponent|witness)\]/g,(_,key)=>config.contentVersion>=3?data.situation.actors.find(actor=>actor.key===key).label.toLocaleLowerCase('sv-SE'):({guide:'företrädaren',opponent:'befälet',witness:data.situation.focus.kind==='person'?'slussmästaren':'medhjälparen'}[key])).replace(/\[site\.([a-z]+)\]/g,(token,key)=>{const site=data.situation.locations.find(site=>site.key===key);return site?site.name+' i '+settlement:token;});
  const places=data.situation.locations.map(site=>({id:uid(),name:site.name+' i '+settlement,kind:'Äventyrsplats',description:placeText(site.see),use:placeText(site.do+' '+site.gain),notes:'',fingerprint:'situation|'+(config.cause??data.situation.fingerprint)+'|'+site.key,campaignIds:[],archived:false}));
  const scenes=data.scenes.map(scene=>({...scene,id:uid(),placeId:places[data.situation.locations.findIndex(p=>p.key===scene.key)].id}));
  const partyMode=options.partyMode==='custom'?'custom':'campaign',partyLevels=partyMode==='custom'?parsePartyLevels(options.partyLevels??''):[];
  return {adventure:{id:uid(),campaignId:null,...data,settlement,scenes,cast,partyMode,partyLevels,level:partyLevels.length&&new Set(partyLevels).size===1?partyLevels[0]:null,partySize:partyLevels.length,status:'Planerat',notes:'',createdAt:now()},npcs,places};
}
function materializeNewSituation(data,config,options){
  const rng=seededRandom(config.seed+'-presentation'),choose=items=>items[Math.floor(rng()*items.length)];
  const settlement=typeof options.settlement==='string'&&options.settlement.trim()&&options.settlement.length<=140?options.settlement:generateName({kind:'place',placeKind:'Ort',pick:choose,exclude:options.recentSettlements??[]}).name;
  const world=(config.contentVersion===12&&config.family==='expedition'||config.contentVersion===11?materializeExpedition11:config.contentVersion===10?materializeExpedition:config.contentVersion===9?materializeReview:config.contentVersion===8?materializeSpread:config.contentVersion===7?materializeRescue:materializeBlueprint)(data,{choose,makeId:uid,settlement,...(config.contentVersion===6?{profiles:profilesForEdition6(config.family)}:{}),recentNames:options.recentNames??[],npcFactory:(actor,exclude)=>generateRoleNPC({key:actor.key,label:actor.label,need:actor.goal,tags:actor.tags},exclude,{pick:choose,actor})});
  const scenes=data.scenes.map(scene=>({...scene,id:uid(),placeId:world.places.find(place=>place.fingerprint.endsWith('|'+scene.key)).id}));
  const partyMode=options.partyMode==='custom'?'custom':'campaign',partyLevels=partyMode==='custom'?parsePartyLevels(options.partyLevels??''):[];
  const adventure={id:uid(),campaignId:null,...data,title:data.title+' · '+settlement,settlement,scenes,cast:world.cast,bindings:world.bindings,partyMode,partyLevels,level:partyLevels.length&&new Set(partyLevels).size===1?partyLevels[0]:null,partySize:partyLevels.length,status:'Planerat',notes:'',createdAt:now()};
  const draft={adventure,npcs:world.npcs,places:world.places};
  for(const place of world.places){place.description=resolveText(place.description,adventure,{npcs:[],places:[]},draft);place.use=resolveText(place.use,adventure,{npcs:[],places:[]},draft);}
  if([7,8,9,10,11,12].includes(config.contentVersion))adventure.title=resolveText(data.title,adventure,{npcs:[],places:[]},draft)+' · '+settlement;
  return draft;
}
export function rememberSituation(state,adventure){
  if(!isSituation(adventure))return;
  const value=adventure.situation.fingerprint,recent=state.recentSituations??=[];
  if(recent.at(-1)!==value)state.recentSituations=[...recent,value].slice(-30);
}
export function toggleSituationLock(adventure,key){
  if(!situationParts(adventure).some(p=>p.key===key))throw Error('Delen saknas.');
  const s=adventure.situation;s.locks=s.locks.includes(key)?s.locks.filter(k=>k!==key):[...s.locks,key];
}
function rerollBlueprintAdventure(state,adventure,{keys,values,copy},draft){
  const s=adventure.situation,parts=situationParts(adventure),selected=[...new Set([...keys,...Object.keys(values)])];
  if(!selected.length)throw Error('Välj minst en del att slumpa om.');
  if(selected.some(key=>!parts.some(p=>p.key===key)||s.locks.includes(key)))throw Error('Lås upp de valda delarna först.');
  if(adventureHasPlayed(state,adventure)&&!copy)throw Error('Spelade äventyr behöver en ny variant.');
  const rerollInput={...s.config,seed:uid(),settlement:adventure.settlement,...(s.contentVersion===12&&s.config.family==='expedition'?{contentVersion:13}:{})};if(s.contentVersion===9&&s.config.family==='dependency'&&selected.some(k=>['first','second'].includes(k))){delete rerollInput.aOffer;delete rerollInput.bOffer;}
  let candidates=[rerollInput];
  for(const key of selected){
    const part=parts.find(p=>p.key===key),choices=Object.hasOwn(values,key)?[values[key]]:part.options.filter(o=>o.id!==part.value).map(o=>o.id);
    if(choices.some(id=>!part.options.some(o=>o.id===id)))throw Error('Valet saknas.');
    candidates=candidates.flatMap(config=>choices.map(id=>({...config,[key]:id})));
  }
  candidates=candidates.filter(s.contentVersion===12&&s.config.family==='expedition'?supportsExpedition12:s.contentVersion===11?supportsExpedition11:s.contentVersion===10?supportsExpedition:s.contentVersion===9?supportsReview:s.contentVersion===8?supportsSpread:s.contentVersion===7?supportsRescue:s.contentVersion===6?supportsAdventure:supportsBlueprint);
  if(!candidates.length)throw Error('De valda byggdelarna passar inte ihop. Ändra fler delar tillsammans.');
  const fresh=generateSituationAdventure(pick(candidates)),a={...clone(adventure),...fresh.adventure,id:copy?uid():adventure.id,campaignId:adventure.campaignId,notes:adventure.notes,createdAt:copy?now():adventure.createdAt,partyMode:adventure.partyMode,partyLevels:clone(adventure.partyLevels)};
  const people=[...state.npcs,...(draft?.npcs??[])],newNPCs=[],newPlaces=[];
  for(const slot of a.cast){
    const old=adventure.cast.find(x=>x.key===slot.key),npc=people.find(n=>n.id===old?.npcId);
    if(npc&&slot.tags.some(tag=>npc.tags.includes(tag))&&(![10,11,12].includes(s.contentVersion)||(npc.manifestation??'living')===a.situation.actors.find(x=>x.key===slot.key).form))slot.npcId=npc.id;
    else newNPCs.push(fresh.npcs.find(n=>n.id===slot.npcId));
  }
  for(const [key,need]of Object.entries(a.situation.requirements.objects)){
    const old=adventure.bindings.objects[key];
    if(old?.kind===need.kind&&need.requires.every(cap=>old.caps.includes(cap))&&(!need.bindTo||old.boundTo===a.bindings.objects[need.bindTo]?.entityId))a.bindings.objects[key]=clone(old);
  }
  for(const [key,need]of Object.entries(a.situation.requirements.groups)){
    const old=adventure.bindings.groups[key];
    if(old?.type===need.type)a.bindings.groups[key]={...clone(old),function:need.function};
  }
  const supportNeed=a.situation.requirements.support,oldSupport=adventure.bindings.support;
  if(supportNeed&&oldSupport&&supportNeed.requires.every(cap=>oldSupport.caps.includes(cap)))a.bindings.support=clone(oldSupport);
  a.scenes=a.scenes.map(scene=>{
    const oldScene=adventure.scenes.find(x=>x.key===scene.key),oldBinding=adventure.bindings.places[scene.key],need=a.situation.requirements.places[scene.key];
    const oldPlace=[...state.places,...(draft?.places??[])].find(p=>p.id===oldBinding?.entityId);
    if(oldPlace&&oldBinding.layout===need.layout&&need.requires.every(cap=>oldBinding.caps.includes(cap))){scene.placeId=oldPlace.id;a.bindings.places[scene.key]={...clone(oldBinding),requirements:clone(need)};}
    else newPlaces.push(fresh.places.find(p=>p.id===scene.placeId));
    if(!oldScene)return scene;
    const played=sceneHistory(state,adventure.id,oldScene.id).length>0;
    const merged={...scene,id:copy?scene.id:oldScene.id,done:copy?false:oldScene.done,sessionNotes:copy&&(played||oldScene.notesSessionId)?'':oldScene.sessionNotes,notesSessionId:copy?null:oldScene.notesSessionId};
    for(const key of oldScene.authoredFields??[])merged[key]=oldScene[key];
    if(oldScene.authoredFields)merged.authoredFields=[...oldScene.authoredFields];
    if(oldScene.extraNpcIds)merged.extraNpcIds=[...oldScene.extraNpcIds];
    return merged;
  });
  a.situation.revision=s.revision+1;a.situation.locks=[...s.locks];
  a.authoredOverview=adventure.authoredOverview??[];for(const key of a.authoredOverview)a[key]=adventure[key];
  if(copy){a.title+=' · variant';a.status='Planerat';}
  const allNPCs=[...people,...newNPCs],allPlaces=[...state.places,...(draft?.places??[]),...newPlaces];
  if(s.contentVersion===12&&s.config.family==='expedition'||s.contentVersion===11)refreshExpeditionBindings11(a,allPlaces);
  if(s.contentVersion===10)refreshExpeditionBindings(a,allPlaces);
  if(s.contentVersion===9)refreshReviewBindings(a,allPlaces);
  if(s.contentVersion===8)refreshSpreadBindings(a,allPlaces);
  if(s.contentVersion===7)refreshRescueBindings(a,allPlaces);
  const integrity=checkSituation(a),bindingsOK=(s.contentVersion===12&&s.config.family==='expedition'||s.contentVersion===11?validateExpeditionBindings11:s.contentVersion===10?validateExpeditionBindings:s.contentVersion===9?validateReviewBindings:s.contentVersion===8?validateSpreadBindings:s.contentVersion===7?validateRescueBindings:validateBlueprintBindings)(a,allNPCs,allPlaces);
  if(!integrity.passed||!bindingsOK)throw Error('Ändringen gav ogiltiga samband: '+integrity.checks.filter(x=>!x.ok).map(x=>x.label).join(', ')+(bindingsOK?'':' plats- eller personkopplingar saknas.') );
  const context={adventure:a,npcs:allNPCs,places:allPlaces};
  if(s.contentVersion===8&&!a.authoredOverview.includes('title'))a.title=a.situation.synthesis.titleTemplate+' · '+a.settlement+(copy?' · variant':'');
  if(s.contentVersion===7&&!a.authoredOverview.includes('title'))a.title=resolveText('Räddningen [site.source.at]',a,state,context)+' · '+a.settlement+(copy?' · variant':'');
  for(const place of newPlaces){const scene=a.scenes.find(x=>x.placeId===place.id),site=a.situation.locations.find(x=>x.key===scene.key);place.description=resolveText(a.bindings.places[scene.key].description+' '+site.physical,a,state,context);place.use=resolveText('Platsens funktion: '+site.function+'.',a,state,context);}
  if(draft){draft.npcs.push(...newNPCs);draft.places.push(...newPlaces);}
  else{state.npcs.push(...newNPCs);for(const place of newPlaces){place.campaignIds=[a.campaignId];state.places.push(place);}}
  syncAdventureParty(state,a,a.campaignId??draft?.targetCampaignId??state.activeCampaignId);rememberSituation(state,a);
  if(copy){if(draft)draft.adventure=a;else state.adventures.push(a);return a;}
  Object.assign(adventure,a);return adventure;
}
export function rerollSituationAdventure(state,adventure,{keys=[],values={},copy=false}={},draft=null){
  if([5,6,7,8,9,10,11,12].includes(adventure.situation?.contentVersion))return rerollBlueprintAdventure(state,adventure,{keys,values,copy},draft);
  const s=adventure.situation,parts=situationParts(adventure),selected=[...new Set([...keys,...Object.keys(values)])];
  if(!parts.length||!selected.length)throw Error('Välj minst en del att slumpa om.');
  if(selected.some(key=>!parts.some(p=>p.key===key)||s.locks.includes(key)))throw Error('Lås upp de valda delarna först.');
  if(adventureHasPlayed(state,adventure)&&!copy)throw Error('Spelade äventyr behöver en ny variant.');
  const input={...s.config,seed:uid()};
  if(s.version===3){input.settlement=adventure.settlement;input.contentVersion=s.contentVersion;}
  if(s.contentVersion===4){delete input.aOffer;delete input.bOffer;}
  if(selected.includes('cause'))delete input.family;
  let candidates=[input];
  for(const key of selected){const part=parts.find(p=>p.key===key),choices=Object.hasOwn(values,key)?[values[key]]:part.options.filter(o=>o.id!==part.value).map(o=>o.id);if(choices.some(id=>!part.options.some(o=>o.id===id)))throw Error('Valet saknas.');candidates=candidates.flatMap(c=>choices.map(id=>({...c,[key]:id})));}
  candidates=candidates.filter(c=>s.version===3?(s.contentVersion===4?compositionConfigurations(c).length>0:s.contentVersion===3?supportsStory(c):s.contentVersion===1||supportsConfiguration(c)):supportsType(c.cause,c.type));
  if(!candidates.length)throw Error('De valda delarna ger ingen stödd äventyrstyp. Ändra typ eller grundorsak tillsammans, eller lås upp ett av dem.');
  Object.assign(input,pick(candidates));
  const fresh=generateSituationAdventure(input),a={...clone(adventure),...fresh.adventure,id:copy?uid():adventure.id,campaignId:adventure.campaignId,cast:adventure.cast.map(slot=>({...clone(slot),label:fresh.adventure.cast.find(x=>x.key===slot.key).label,need:fresh.adventure.cast.find(x=>x.key===slot.key).need})),notes:adventure.notes,createdAt:copy?now():adventure.createdAt,partyMode:adventure.partyMode,partyLevels:clone(adventure.partyLevels)};
  a.situation.revision=s.revision+1;a.situation.locks=[...s.locks];
  const replacePlaces=s.version===3?['first','second','reserve','passage','obstacle','story','skin','pattern','focus','structure','terrain'].some(key=>input[key]!==s.config[key]):input.cause!==s.config.cause;
  a.scenes=a.scenes.map(scene=>{
    const old=adventure.scenes.find(old=>old.key===scene.key);if(!old)return scene;
    const played=sceneHistory(state,adventure.id,old.id).length>0;
    const merged={...scene,id:copy?scene.id:old.id,placeId:replacePlaces?scene.placeId:old.placeId,done:copy?false:old.done,sessionNotes:copy&&(played||old.notesSessionId)?'':old.sessionNotes,notesSessionId:copy?null:old.notesSessionId};
    if(old.authoredFields?.length){merged.authoredFields=[...old.authoredFields];for(const key of old.authoredFields)merged[key]=old[key];}
    if(old.extraNpcIds)merged.extraNpcIds=[...old.extraNpcIds];return merged;
  });
  a.authoredOverview=adventure.authoredOverview??[];for(const key of a.authoredOverview)a[key]=adventure[key];
  if(copy){a.title+=' · variant';a.status='Planerat';}
  if(!checkSituation(a).passed)throw Error('Ändringen gav ogiltiga samband.');
  const newPlaces=replacePlaces?fresh.places:[];
  if(draft)draft.places.push(...newPlaces);else for(const p of newPlaces){p.campaignIds=[a.campaignId];state.places.push(p);}
  syncAdventureParty(state,a,a.campaignId??draft?.targetCampaignId??state.activeCampaignId);rememberSituation(state,a);
  if(copy){if(draft)draft.adventure=a;else state.adventures.push(a);return a;}
  Object.assign(adventure,a);return adventure;
}
function activeWorld(state,campaignId,adventureId){
  const c=state.campaigns.find(c=>c.id===campaignId),a=state.adventures.find(a=>a.id===adventureId&&a.campaignId===campaignId);
  if(!isSituation(a)||!c.session||c.session.adventureId!==a.id||c.session.endedAt||!c.session.records.length)throw Error('Starta en plats i äventyret innan världsläget ändras.');
  if(c.session.world?.revision!==a.situation.revision)throw Error('Spelmötet hör till en annan version av situationen.');
  return {a,world:c.session.world};
}
export function setWorldCondition(state,campaignId,adventureId,key,value){
  const {a,world}=activeWorld(state,campaignId,adventureId),labels=conditionLabelsFor(a);
  if(!Object.hasOwn(labels,key)||typeof value!=='boolean')throw Error('Villkoret saknas.');
  if(world.conditions[key]===value)return;
  world.conditions[key]=value;world.events.push({id:uid(),at:now(),kind:'condition',text:resolveText(labels[key],a,state)+': '+(value?'gäller':'gäller inte')+'.'});
}
export function advanceSituationThreat(state,campaignId,adventureId,trigger){
  const {a,world}=activeWorld(state,campaignId,adventureId),next=threatEligibility(a,world);
  if(!next)throw Error('Alla hotsteg är redan hanterade.');
  if(next.step.trigger!==trigger)throw Error('Det här hotsteget har en annan utlösare.');
  const status=next.blocked.length?'averted':'happened';
  const preview=a.situation.contentVersion===12&&a.situation.config.family==='expedition'?expeditionThreatPreview12(a,next.step,world):a.situation.contentVersion===11?expeditionThreatPreview11(a,next.step,world):a.situation.contentVersion===10?expeditionThreatPreview(a,next.step,world):a.situation.contentVersion===9?reviewThreatPreview(a,next.step,world):a.situation.contentVersion===8?spreadThreatPreview(a,next.step,world):a.situation.contentVersion===7?rescueThreatPreview(a,next.step,world):a.situation.contentVersion===6?adventureThreatPreview(a,next.step,world):a.situation.contentVersion===5?blueprintThreatPreview(a,next.step,world):null;
  const labels=conditionLabelsFor(a);
  const consequence=resolveText(preview?.consequence??threatConsequence(a,next.step,world),a,state);
  if(status==='happened'&&preview)for(const [key,value]of Object.entries(preview.changes))setWorldCondition(state,campaignId,adventureId,key,value);
  world.steps[next.step.id]=status;
  world.events.push({id:uid(),at:now(),kind:status,stepId:next.step.id,...(status==='happened'?{consequence}:{}),text:resolveText(status==='averted'?'Hotsteget stoppades: '+next.blocked.map(k=>labels[k]).join('; ')+'.':'Utlösaren inträffade: '+consequence,a,state)});
  return status;
}
export function personFor(state,adventure,slot,draft=null){const id=adventure.cast.find(s=>s.key===slot)?.npcId;return state.npcs.find(p=>p.id===id)??draft?.npcs.find(p=>p.id===id);}
export function resolveText(text,adventure,state,draft=null){
  if([7,8,9,10,11,12].includes(adventure.situation?.contentVersion)){
    const b=adventure.bindings,people=adventure.cast.map(slot=>personFor(state,adventure,slot.key,draft)).filter(Boolean);
    for(let pass=0;pass<12;pass++){
      const before=String(text??'');
      text=before.replace(/\[(object|group)\.([a-zA-Z]+)\.([a-zA-Z]+)\]/g,(token,type,key,field)=>b?.[type==='object'?'objects':'groups']?.[key]?.[field]??token)
        .replace(/\[person\.([a-zA-Z]+)\.([a-zA-Z]+)\]/g,(token,key,form)=>{const npc=personFor(state,adventure,key,draft);return npc?rescuePersonName(npc,form,people):token;})
        .replace(/\[site\.([a-zA-Z]+)(?:\.([a-zA-Z]+))?\]/g,(token,key,form)=>{
          const binding=b?.places?.[key],scene=adventure.scenes.find(x=>x.key===key),card=state.places?.find(x=>x.id===scene?.placeId)??draft?.places?.find(x=>x.id===scene?.placeId),name=card?.name??binding?.name;
          if(!binding||!name)return token;
          return !form?name:form==='at'?binding.preposition+' '+([8,9,10,11,12].includes(adventure.situation.contentVersion)?name.replace(/^(Den|Det|De) /,s=>s.toLocaleLowerCase('sv-SE')):name):form==='near'?binding.geography:binding.features?.[form]??token;
        })
        .replace(/\[([a-zA-Z]+)\]/g,(token,key)=>adventure.cast.some(slot=>slot.key===key)?personFor(state,adventure,key,draft)?.name??token:token);
      if(text===before)break;
    }
  }

  if(adventure.situation?.contentVersion===6){
    const b=adventure.bindings;
    for(let pass=0;pass<8;pass++){
      const before=String(text??'');
      text=before.replace(/\[(object|group)\.([a-zA-Z]+)\.([a-zA-Z]+)\]/g,(token,type,key,field)=>b?.[type==='object'?'objects':'groups']?.[key]?.[field]??token)
        .replace(/\[support\.([a-zA-Z]+)\]/g,(token,field)=>b?.support?.[field]??token)
        .replace(/\[person\.([a-zA-Z]+)\.([a-zA-Z]+)\]/g,(token,key,form)=>{const npc=personFor(state,adventure,key,draft);return npc?personName(npc,form):token;})
        .replace(/\[([a-zA-Z]+)\]/g,(token,key)=>adventure.cast.some(slot=>slot.key===key)?personFor(state,adventure,key,draft)?.name??token:token)
        .replace(/\[site\.([a-zA-Z]+)\]/g,(token,key)=>{const scene=adventure.scenes.find(x=>x.key===key),place=state.places?.find(x=>x.id===scene?.placeId)??draft?.places?.find(x=>x.id===scene?.placeId);return place?.name??token;});
      if(text===before)break;
    }
  }

  if(adventure.situation?.contentVersion===5){
    const bindings=adventure.bindings;
    text=String(text??'').replace(/\[(object|group)\.([a-zA-Z]+)\.([a-zA-Z]+)\]/g,(token,type,key,field)=>bindings?.[type==='object'?'objects':'groups']?.[key]?.[field]??token)
      .replace(/\[support\.([a-zA-Z]+)\]/g,(token,field)=>bindings?.support?.[field]??token)
      .replace(/\[person\.([a-zA-Z]+)\.([a-zA-Z]+)\]/g,(token,key,form)=>{const npc=personFor(state,adventure,key,draft);return npc?personName(npc,form):token;})
      .replace(/\[([a-zA-Z]+)\]/g,(token,key)=>adventure.cast.some(slot=>slot.key===key)?personFor(state,adventure,key,draft)?.name??token:token);
  }
  if(isSituation(adventure))text=String(text??'').replace(/\[site\.([a-z][a-zA-Z0-9_-]*)\]/g,(token,key)=>{const scene=adventure.scenes.find(s=>s.key===key),card=state.places?.find(p=>p.id===scene?.placeId)??draft?.places?.find(p=>p.id===scene?.placeId);return card?.name??adventure.situation.locations.find(p=>p.key===key)?.name??token;});
  const environment=places[adventure.terrain]??places.Skog,keys={placeStart:'start',placeRoute:'route',placeEnd:'end',placeDetail:'detail',placeEndDetail:'endDetail',placeAtmosphere:'atmosphere',placeHazard:'hazard'};
  const find=id=>state.places?.find(place=>place.id===id)??draft?.places?.find(place=>place.id===id);
  const start=find((adventure.scenes.find(s=>s.kind==='entry')??adventure.scenes[0])?.placeId),end=find((adventure.scenes.find(s=>s.kind==='focus')??adventure.scenes.at(-1))?.placeId);
  const location={...environment,atmosphere:atmosphere[adventure.terrain]??atmosphere.Skog,endDetail:'Vid '+environment.end+' väntar någon på er.',...(start?{start:start.name,detail:start.description}:{}),...(end?{end:end.name,endDetail:end.description}:{})};
  if(adventure.scenario)text=String(text??'').replace(/\[crisis\.wave\]/g,token=>adventure.scenario.fields.crisisWave??token)
    .replace(/\[([a-z]+)\]/g,(token,key)=>
    adventure.cast.some(slot=>slot.key===key)?personFor(state,adventure,key,draft)?.name??token:token)
    .replace(/\[site\.([a-z]+)\]/g,(token,key)=>{
    const scene=adventure.scenes.find(item=>item.key===key);
    return find(scene?.placeId)?.name??token;
  });
  const flavour=flavourTokens(adventure);let rendered=String(text??'');
  for(let pass=0;pass<8;pass++){const next=rendered.replace(/\[(guide|witness|opponent|placeStart|placeRoute|placeEnd|placeDetail|placeEndDetail|placeAtmosphere|placeHazard|fl\.[a-zA-Z]+\.[a-zA-Z]+|ctx\.[a-zA-Z]+)\]/g,(token,key)=>key.startsWith('fl.')||key.startsWith('ctx.')?(flavour[key]??token):keys[key]?location[keys[key]]:personFor(state,adventure,key,draft)?.name??'Okänd NPC');if(next===rendered)break;rendered=next;}
  rendered=rendered.replace(/ {2,}/g,' ').trim();
  return [7,8,9,10,11,12].includes(adventure.situation?.contentVersion)?rendered.replace(/(^|[.!?]\s+)([a-zåäö])/gu,(_,prefix,letter)=>prefix+letter.toLocaleUpperCase('sv-SE')):rendered;
}
export function parsePartyLevels(value){
  const levels=Array.isArray(value)?value.map(Number):String(value).trim().split(/\s*,\s*/).map(v=>/^(?:[1-9]|1\d|20)$/.test(v)?Number(v):NaN);
  if(!levels.length||levels.length>12||levels.some(n=>!Number.isInteger(n)||n<1||n>20))throw Error('Ange 1–12 nivåer mellan 1 och 20, separerade med kommatecken.');
  return levels;
}
export function campaignParty(state,campaignId){
  const campaign=state.campaigns.find(c=>c.id===campaignId),players=(campaign?.playerIds??[]).map(id=>state.players.find(p=>p.id===id)).filter(Boolean);
  return {mode:'campaign',campaignId,players,playerIds:players.map(p=>p.id),levels:players.map(p=>p.level)};
}
export function adventureParty(state,adventure,campaignId=adventure.campaignId??state.activeCampaignId){
  return adventure.partyMode==='custom'?{mode:'custom',campaignId,players:[],playerIds:[],levels:[...adventure.partyLevels]}:campaignParty(state,campaignId);
}
export function syncAdventureParty(state,adventure,campaignId){
  adventure.partyMode??='campaign';
  const party=adventureParty(state,adventure,campaignId);
  adventure.partyLevels=[...party.levels];adventure.partySize=party.levels.length;
  adventure.level=party.levels.length&&new Set(party.levels).size===1?party.levels[0]:null;
  return party;
}
export function refreshPartyData(state){
  for(const a of state.adventures)syncAdventureParty(state,a,a.campaignId);
  if(state.draft)syncAdventureParty(state,state.draft.adventure,state.draft.targetCampaignId??state.activeCampaignId);
}
export function rememberAdventureMethod(state,adventure){
  const method=adventure.flavour?.method,recent=state.recentMethods??[];
  if(method&&recent.at(-1)!==method)state.recentMethods=[...recent,method].slice(-12);
}
export function suggestions(state,slot,campaignId,exclude=[]){
  return state.npcs.filter(n=>!n.archived&&!exclude.includes(n.id)&&(!slot.manifestation||(n.manifestation??'living')===slot.manifestation)).map(n=>{
    const matches=slot.tags.filter(t=>n.tags.includes(t)),history=n.memories.filter(m=>m.campaignId===campaignId);
    return {npc:n,score:matches.length*4+(history.length?2:0),reasons:[...matches,...(history.length?['har mött gruppen']:[])]};
  }).filter(s=>s.score>=4).sort((a,b)=>b.score-a.score).slice(0,3);
}
export function adventurePlaceIds(adventure){
  return [...new Set([...adventure.scenes.map(scene=>scene.placeId).filter(Boolean),
    ...(adventure.scenario?.hearths??[]).map(hearth=>hearth.placeId)])];
}
export function saveDraft(state,campaignId){
  const draft=state.draft,c=state.campaigns.find(c=>c.id===campaignId);
  if(!draft||!c)throw Error('Välj en kampanj.');
  const adventure=clone(draft.adventure);
  adventure.campaignId=c.id;
  syncAdventureParty(state,adventure,c.id);
  const newNPCs=adventure.cast.filter(slot=>!state.npcs.some(n=>n.id===slot.npcId)).map(slot=>draft.npcs.find(n=>n.id===slot.npcId));
  const usedPlaces=adventurePlaceIds(adventure).map(id=>state.places.find(place=>place.id===id)??draft.places?.find(place=>place.id===id));
  if(newNPCs.some(npc=>!npc))throw Error('En NPC saknas.');
  if(usedPlaces.some(place=>!place))throw Error('En plats saknas.');
  state.npcs.push(...newNPCs.map(clone));
  for(const used of usedPlaces){let place=state.places.find(p=>p.id===used.id);if(!place){place=clone(used);state.places.push(place);}if(!place.campaignIds.includes(c.id))place.campaignIds.push(c.id);}
  rememberAdventureMethod(state,adventure);rememberSituation(state,adventure);
  state.adventures.push(adventure);state.draft=null;state.activeCampaignId=c.id;return adventure;
}
export const makeCampaign=(name,description='')=>({id:uid(),name,description,playerIds:[],notes:'',encounters:[],session:null,sessions:[],combat:{entries:[],activeId:null,round:1}});
export function editScene(state,adventure,sceneId,values,draft=null){
  const scene=adventure.scenes.find(s=>s.id===sceneId),fields=['title','read','text','clue','challenge'];
  if(!scene||fields.some(key=>typeof values[key]!=='string')||typeof values.placeId!=='string'||!Array.isArray(values.npcSlots)||values.npcSlots.some(key=>!adventure.cast.some(slot=>slot.key===key)))throw Error('Scenen eller dess deltagare kunde inte hittas.');
  if(adventure.scenario&&values.placeId!==scene.placeId)throw Error('Redigera scenarioplatsen på dess platskort.');
  const ownDraft=draft?.adventure.id===adventure.id?draft:null;
  const place=state.places.find(p=>p.id===values.placeId)??(!adventure.campaignId?ownDraft?.places?.find(p=>p.id===values.placeId):null);
  if(values.placeId&&!place)throw Error('Spara platskortet i biblioteket innan det används i ett annat äventyr.');
  const campaign=adventure.campaignId?state.campaigns.find(c=>c.id===adventure.campaignId):null;
  if(adventure.campaignId&&!campaign)throw Error('Kampanjen kunde inte hittas.');
  if([5,6,7,8,9,10,11,12].includes(adventure.situation?.contentVersion)){
    const need=adventure.situation.requirements.places[scene.key];
    if(!place||!profileFits({...place.blueprintProfile,kind:'place'},need))throw Error('Välj ett platskort som uppfyller platsens fysiska krav.');
    if(place.id!==scene.placeId)adventure.bindings.places[scene.key]={entityId:place.id,profileId:place.blueprintProfile.id,name:place.name,caps:[...place.blueprintProfile.caps],layout:need.layout,description:place.blueprintProfile.description,requirements:clone(need)};
  }
  if(isSituation(adventure))scene.authoredFields=[...new Set([...(scene.authoredFields??[]),...fields.filter(key=>values[key]!==scene[key])])];
  Object.assign(scene,Object.fromEntries(fields.map(key=>[key,values[key]])),{placeId:values.placeId,npcSlots:[...new Set(values.npcSlots)]});
  if(adventure.situation?.contentVersion===12&&adventure.situation.config.family==='expedition'||adventure.situation?.contentVersion===11)refreshExpeditionBindings11(adventure,[...state.places,...(ownDraft?.places??[])]);
  if(adventure.situation?.contentVersion===10)refreshExpeditionBindings(adventure,[...state.places,...(ownDraft?.places??[])]);
  if(adventure.situation?.contentVersion===9)refreshReviewBindings(adventure,[...state.places,...(ownDraft?.places??[])]);
  if(adventure.situation?.contentVersion===8)refreshSpreadBindings(adventure,[...state.places,...(ownDraft?.places??[])]);
  if(adventure.situation?.contentVersion===7)refreshRescueBindings(adventure,[...state.places,...(ownDraft?.places??[])]);
  if(place&&campaign&&!place.campaignIds.includes(campaign.id))place.campaignIds.push(campaign.id);
  if(campaign?.session?.adventureId===adventure.id&&!campaign.session.endedAt&&campaign.session.sceneId===sceneId&&campaign.session.records.some(r=>r.sceneId===sceneId))beginScene(state,campaign.id,adventure.id,sceneId);
  return scene;
}
export const sceneRoleKeys=(a,scene,world=null)=>a.situation?.contentVersion===12&&a.situation.config.family==='expedition'?expeditionSceneRoles12(a,scene,world):a.situation?.contentVersion===11?expeditionSceneRoles11(a,scene,world):a.situation?.contentVersion===10?expeditionSceneRoles(a,scene,world):a.situation?.contentVersion===7?rescueSceneRoles(a,scene,world):scene.npcSlots;
export function beginScene(state,campaignId,adventureId,sceneId){
  const c=state.campaigns.find(c=>c.id===campaignId),a=state.adventures.find(a=>a.id===adventureId&&a.campaignId===campaignId),s=a?.scenes.find(s=>s.id===sceneId);
  if(!c||!a||!s)throw Error('Scenen kunde inte hittas.');
  if(!c.session||c.session.adventureId!==a.id||c.session.endedAt){
    if(c.session){c.session.endedAt??=now();(c.sessions??=[]).push(clone(c.session));}
    c.session={id:uid(),adventureId:a.id,startedAt:now(),records:[],...(isSituation(a)?{world:newWorldState(a)}:{})};
    if(a.status==='Avslutat'||a.scenes.every(scene=>scene.done))for(const scene of a.scenes)scene.done=false;
  }
  c.session.sceneId=s.id;a.status='Pågår';
  let record=c.session.records.find(r=>r.sceneId===s.id);
  if(!record){if(s.notesSessionId&&s.notesSessionId!==c.session.id)s.sessionNotes='';record={sceneId:s.id,npcIds:[...new Set([...sceneRoleKeys(a,s,c.session.world).map(key=>a.cast.find(slot=>slot.key===key)?.npcId).filter(Boolean),...(s.extraNpcIds??[])])],playerIds:[...c.playerIds],startedAt:now(),sceneTitle:resolveText(s.title,a,state),context:resolveText(s.text,a,state)};s.done=false;c.session.records.push(record);}
  else {for(const id of [...sceneRoleKeys(a,s,c.session.world).map(key=>a.cast.find(slot=>slot.key===key)?.npcId),...(s.extraNpcIds??[])].filter(Boolean))if(!record.npcIds.includes(id))record.npcIds.push(id);}
  syncSceneMemory(state,c,a,s,record);return s;
}
export function syncSceneMemory(state,c,a,s,record){
  record.notes=s.sessionNotes;record.completed=!!s.done;s.notesSessionId=c.session.id;
  for(const npcId of record.npcIds){
    const npc=state.npcs.find(n=>n.id===npcId);if(!npc)continue;
    let memory=npc.memories.find(m=>m.sessionId===c.session.id&&m.sceneId===s.id);
    if(!memory){memory={id:uid(),source:'automatic',sessionId:c.session.id,sceneId:s.id,campaignId:c.id,adventureId:a.id,startedAt:record.startedAt,playerIds:[...record.playerIds],sceneTitle:resolveText(s.title,a,state),context:resolveText(s.text,a,state)};npc.memories.push(memory);}
    memory.notes=s.sessionNotes;memory.completed=!!s.done;memory.updatedAt=now();
    if(record.outcomes)memory.outcomes=clone(record.outcomes);
  }
}
export function updateSceneNotes(state,campaignId,adventureId,sceneId,notes){
  const c=state.campaigns.find(c=>c.id===campaignId),a=state.adventures.find(a=>a.id===adventureId),s=a?.scenes.find(s=>s.id===sceneId);
  if(!c||!a||!s)return;
  s.sessionNotes=notes;
  const record=c.session?.adventureId===a.id&&!c.session.endedAt&&c.session.records.find(r=>r.sceneId===s.id);
  if(record)syncSceneMemory(state,c,a,s,record);else s.notesSessionId=null;
}
export function completeScene(state,campaignId,adventureId,sceneId){
  const s=beginScene(state,campaignId,adventureId,sceneId);s.done=true;
  updateSceneNotes(state,campaignId,adventureId,sceneId,s.sessionNotes);
  const adventure=state.adventures.find(a=>a.id===adventureId);if(adventure.scenes.every(scene=>scene.done))adventure.status='Avslutat';
}
function activeSceneRecord(state,campaignId,adventureId,sceneId){
  const c=state.campaigns.find(c=>c.id===campaignId),a=state.adventures.find(a=>a.id===adventureId&&a.campaignId===campaignId),s=a?.scenes.find(s=>s.id===sceneId);
  const record=c?.session&&c.session.adventureId===adventureId&&!c.session.endedAt&&c.session.sceneId===sceneId?c.session.records.find(r=>r.sceneId===sceneId):null;
  if(!a||!s||!record)throw Error('Starta scenen när den faktiskt spelas innan du noterar ett utfall.');
  return {c,a,s,record};
}
export function recordSceneOutcome(state,campaignId,adventureId,sceneId,{action,consequence,kind='custom',conclude=false,approachId=null,applyChanges=false}={}){
  const {c,a,s,record}=activeSceneRecord(state,campaignId,adventureId,sceneId);
  if(typeof action!=='string'||!action.trim()||action.length>3000||typeof consequence!=='string'||!consequence.trim()||consequence.length>6000||!['success','cost','setback','custom'].includes(kind)||typeof conclude!=='boolean')throw Error('Beskriv vad gruppen gjorde och vilken följd det fick.');
  if(typeof applyChanges!=='boolean')throw Error('Välj om världsläget faktiskt har förändrats.');
  const plan=a.situation?.version===3?a.situation.approaches.find(item=>item.id===approachId):null;
  if(applyChanges&&(!plan||!plan.siteKeys.includes(s.key)||!['success','cost'].includes(kind)))throw Error('Välj ett genomfört utfall för den här platsens insats innan dess förändringar registreras.');
  if(applyChanges&&a.situation.contentVersion===4){const eligibility=compositionPlanEligibility(a,plan,c.session.world);if(!eligibility.ready)throw Error('Insatsens förutsättningar är inte registrerade: '+eligibility.missing.join('; ')+'.');}
  if(applyChanges&&a.situation.contentVersion===5){const eligibility=blueprintPlanEligibility(a,plan,c.session.world);if(!eligibility.ready)throw Error('Insatsens förutsättningar är inte uppfyllda: '+eligibility.missing.join('; ')+'.');}
  if(applyChanges&&a.situation.contentVersion===11){const eligibility=expeditionEligibility11(a,plan,c.session.world);if(!eligibility.ready)throw Error('Det återstår saker innan detta kan vara gjort: '+eligibility.missing.join('; ')+'.');}
  if(applyChanges&&a.situation.contentVersion===12&&a.situation.config.family==='expedition'){const eligibility=expeditionEligibility12(a,plan,c.session.world);if(!eligibility.ready)throw Error('Det återstår saker innan detta kan vara gjort: '+eligibility.missing.join('; ')+'.');}
  if(applyChanges&&a.situation.contentVersion===10){const eligibility=expeditionEligibility(a,plan,c.session.world);if(!eligibility.ready)throw Error('Det återstår saker innan detta kan vara gjort: '+eligibility.missing.join('; ')+'.');}
  if(applyChanges&&a.situation.contentVersion===9){const eligibility=reviewEligibility(a,plan,c.session.world);if(!eligibility.ready)throw Error('Det återstår saker innan detta kan vara gjort: '+eligibility.missing.join('; ')+'.');}
  if(applyChanges&&a.situation.contentVersion===8){const eligibility=spreadEligibility(a,plan,c.session.world);if(!eligibility.ready)throw Error('Det återstår saker innan detta kan vara gjort: '+eligibility.missing.join('; ')+'.');}
  if(applyChanges&&a.situation.contentVersion===7){const eligibility=rescueEligibility(a,plan,c.session.world);if(!eligibility.ready)throw Error('Det återstår saker innan detta kan vara gjort: '+eligibility.missing.join('; ')+'.');}
  if(applyChanges&&a.situation.contentVersion===6){const eligibility=adventureEligibility(a,plan,c.session.world);if(!eligibility.ready)throw Error('Det återstår saker innan detta kan vara gjort: '+eligibility.missing.join('; ')+'.');}
  const outcome={id:uid(),at:now(),action:action.trim(),consequence:consequence.trim(),kind,concludes:conclude,retracted:false};
  if(applyChanges){
    const {world}=activeWorld(state,campaignId,adventureId),beforeEvents=world.events.length;
    outcome.worldChanges=Object.entries(a.situation.contentVersion===12&&a.situation.config.family==='expedition'?expeditionEffects12(a,plan,world):a.situation.contentVersion===11?expeditionEffects11(a,plan,world):a.situation.contentVersion===10?expeditionEffects(a,plan,world):a.situation.contentVersion===9?reviewEffects(a,plan,world):a.situation.contentVersion===8?spreadEffects(a,plan,world):a.situation.contentVersion===7?rescueEffects(a,plan,world):a.situation.contentVersion===6?adventureEffects(a,plan,world):plan.effects).filter(([key,value])=>world.conditions[key]!==value).map(([key,value])=>({key,before:world.conditions[key],after:value}));
    for(const change of outcome.worldChanges)setWorldCondition(state,campaignId,adventureId,change.key,change.after);
    outcome.worldEventIds=world.events.slice(beforeEvents).map(event=>event.id);outcome.approachId=plan.id;
  }
  (record.outcomes??=[]).push(outcome);
  if(conclude){s.done=true;a.status='Avslutat';}
  if([7,10,11].includes(a.situation?.contentVersion))for(const key of sceneRoleKeys(a,s,c.session.world)){const id=a.cast.find(slot=>slot.key===key)?.npcId;if(id&&!record.npcIds.includes(id))record.npcIds.push(id);}
  syncSceneMemory(state,c,a,s,record);
  if(conclude)c.session.endedAt=now();
  return outcome;
}
export function retractSceneOutcome(state,campaignId,adventureId,sceneId,outcomeId){
  const {c,a,s,record}=activeSceneRecord(state,campaignId,adventureId,sceneId),outcome=record.outcomes?.find(item=>item.id===outcomeId);
  if(!outcome)throw Error('Utfallet kunde inte hittas.');
  if(outcome.retracted)return outcome;
  if(outcome.worldChanges?.length){
    const world=c.session.world;
    if(world.events.at(-1)?.id===outcome.worldEventIds.at(-1)&&outcome.worldChanges.every(change=>world.conditions[change.key]===change.after)){
      for(const change of outcome.worldChanges)setWorldCondition(state,campaignId,adventureId,change.key,change.before);
      outcome.worldChangesReverted=true;
    }else outcome.worldChangesRetained=true;
  }
  outcome.retracted=true;syncSceneMemory(state,c,a,s,record);return outcome;
}
export function replaceNPC(state,adventure,slotKey,npcId,draft=null){
  const slot=adventure.cast.find(s=>s.key===slotKey),npc=state.npcs.find(n=>n.id===npcId)??draft?.npcs.find(n=>n.id===npcId);
  if(!slot||!npc||adventure.cast.some(s=>s.key!==slotKey&&s.npcId===npcId))throw Error('Välj en annan NPC för den rollen.');
  if([10,11].includes(adventure.situation?.contentVersion)&&(npc.manifestation??'living')!==adventure.situation.actors.find(x=>x.key===slotKey).form)throw Error('Välj ett minne av en död person för den bundna rösten, och en levande person för de andra rollerna.');
  slot.npcId=npcId;
  // Existing encounter records retain the actual people who participated.
  return npc;
}

export function latestReaction(npc,playerId){return (npc.reactions??[]).filter(r=>r.playerId===playerId&&!r.retracted).at(-1)??null;}
export function recordNPCReaction(state,{npcId,playerId,attitude,campaignId=state.activeCampaignId}){
  const npc=state.npcs.find(n=>n.id===npcId),player=state.players.find(p=>p.id===playerId),c=state.campaigns.find(c=>c.id===campaignId);
  if(!npc||!player||!c||!['like','dislike','neutral'].includes(attitude))throw Error('NPC, rollperson eller reaktion kunde inte hittas.');
  const session=c.session&&!c.session.endedAt?c.session:null;
  const record=session?.records.find(r=>r.sceneId===session.sceneId&&r.npcIds.includes(npcId)&&r.playerIds.includes(playerId));
  const context=record?{sessionId:session.id,adventureId:session.adventureId,sceneId:record.sceneId}:{sessionId:null,adventureId:null,sceneId:null};
  const previous=latestReaction(npc,playerId);
  if(previous?.attitude===attitude&&previous.campaignId===c.id&&previous.sessionId===context.sessionId&&previous.sceneId===context.sceneId)return previous;
  const adventure=state.adventures.find(a=>a.id===context.adventureId),scene=adventure?.scenes.find(s=>s.id===context.sceneId);
  const reaction={id:uid(),playerId,attitude,at:now(),note:'',campaignId:c.id,campaignName:c.name,adventureTitle:adventure?.title??'',sceneTitle:scene?resolveText(scene.title,adventure,state):'',...context,retracted:false};
  (npc.reactions??=[]).push(reaction);
  return reaction;
}
export function undoNPCReaction(state,npcId,reactionId){
  const reaction=state.npcs.find(n=>n.id===npcId)?.reactions?.find(r=>r.id===reactionId);
  if(!reaction)throw Error('Noteringen kunde inte hittas.');
  reaction.retracted=true;return reaction;
}

function migrateEnvironmentMarkers(adventure){
  const environment=places[adventure.terrain];if(!environment)return;
  const replacements=[['hazard','placeHazard'],['detail','placeDetail'],['start','placeStart'],['route','placeRoute'],['end','placeEnd']];
  for(const s of adventure.scenes)for(const key of ['title','read','text','clue','challenge'])for(const [from,to]of replacements)s[key]=s[key].split(environment[from]).join('['+to+']');
}
export function rerollAdventureParts(state,adventure,{terrain=false,theme=false,type=false,npcKeys=[],flavourKeys=[],flavourValues={},flavourCustomValues={},copy=false}={},draft=null){
  const selectedFlavour=[...new Set([...flavourKeys,...Object.keys(flavourValues),...Object.keys(flavourCustomValues)])];
  if(!terrain&&!theme&&!type&&!npcKeys.length&&!selectedFlavour.length)throw Error('Välj minst en del att slå om.');
  if(npcKeys.some(key=>!adventure.cast.some(s=>s.key===key)))throw Error('En NPC-roll kunde inte hittas.');
  if((type||selectedFlavour.length)&&adventureHasPlayed(state,adventure)&&!copy)throw Error('Skapa en ny variant för att ändra grundstory eller flavour när äventyret har börjat spelas.');
  const a=clone(adventure);
  if(copy){a.id=uid();a.title+=' · variant';a.createdAt=now();a.status='Planerat';a.scenes=a.scenes.map(s=>({...s,id:uid(),done:false,sessionNotes:s.notesSessionId!==null&&(s.notesSessionId||sceneHistory(state,adventure.id,s.id).length)?'':s.sessionNotes,notesSessionId:null}));}
  migrateEnvironmentMarkers(a);
  const different=(items,current)=>pick(items.filter(item=>item!==current));
  if(terrain)a.terrain=different(terrains,a.terrain);
  if(theme)a.theme=different(themes,a.theme);
  if(type){
    const fresh=generateAdventure({terrain:a.terrain,theme:a.theme,type:different(adventureTypes,a.type),length:a.scenes.length>3?'Längre äventyr':'Kort äventyr',generatePlaces:false,recentMethods:state.recentMethods}).adventure;
    fresh.scenes.forEach((scene,i)=>{const previous=a.scenes.find(s=>s.kind===scene.kind)??a.scenes[i];if(previous?.placeId)scene.placeId=previous.placeId;});
    for(const key of ['title','type','hook','secret','stakes','reward','storyKey','flavour','flavourLocks','customFlavour','situation'])a[key]=fresh[key];
    a.scenes=fresh.scenes;
  }
  if(selectedFlavour.length){
    const frame=ensureFlavour(a),locks=a.flavourLocks??[];
    if(selectedFlavour.some(key=>!Object.hasOwn(frame.axes,key)))throw Error('Flavour-delen saknas.');
    const randomKeys=flavourKeys.filter(key=>!locks.includes(key)&&!Object.hasOwn(flavourValues,key)&&!Object.hasOwn(flavourCustomValues,key));
    if(!randomKeys.length&&!Object.keys(flavourValues).length&&!Object.keys(flavourCustomValues).length)throw Error('Lås upp minst en flavour-del först.');
    const custom=a.customFlavour??={};
    const desired={...a.flavour,...flavourValues};
    for(const [key,input]of Object.entries(flavourCustomValues)){
      const fields=Object.keys(frame.axes[key].options[0]).filter(field=>typeof frame.axes[key].options[0][field]==='string'&&field!=='id');
      if(fields.some(field=>typeof input[field]!=='string')||!input.label.trim())throw Error('Fyll i delens namn och beskrivningsfält.');
      custom[key]={id:'custom-'+uid(),...Object.fromEntries(fields.map(field=>[field,input[field]]))};desired[key]=custom[key].id;
    }
    if(!flavourCompatible(frame,desired,custom))throw Error('Det valet går inte ihop med de andra detaljerna. Välj en annan detalj eller slå om flera tillsammans.');
    a.flavour=sampleFlavour(frame,desired,randomKeys,locks,pick,custom,{method:recentMethodIds(frame,state.recentMethods)});
  }
  const generated=[];
  for(const key of npcKeys){
    const oldNames=a.cast.map(slot=>state.npcs.find(n=>n.id===slot.npcId)?.name??draft?.npcs.find(n=>n.id===slot.npcId)?.name);
    const npc=generateRoleNPC(a.cast.find(slot=>slot.key===key),oldNames);generated.push(npc);
    a.cast.find(slot=>slot.key===key).npcId=npc.id;
  }
  if(draft)draft.npcs.push(...generated);else state.npcs.push(...generated);
  syncAdventureParty(state,a,a.campaignId??draft?.targetCampaignId??state.activeCampaignId);
  if(!adventureHasPlayed(state,a))upgradeSceneGuidance(a);
  if(type||selectedFlavour.includes('method'))rememberAdventureMethod(state,a);
  if(copy){if(draft)draft.adventure=a;else state.adventures.push(a);return a;}
  Object.assign(adventure,a);return adventure;
}

// XP budgets and canonical creature profiles use the 2024 5e rules.
export const xpBudgets=[[50,75,100],[100,150,200],[150,225,400],[250,375,500],[500,750,1100],[600,1000,1400],[750,1300,1700],[1000,1700,2100],[1300,2000,2600],[1600,2300,3100],[1900,2900,4100],[2200,3700,4700],[2600,4200,5400],[2900,4900,6200],[3300,5400,7800],[3800,6100,9800],[4500,7200,11700],[5000,8700,14200],[5500,10700,17200],[6400,13200,22000]];
const encounterFlavors={
  Skog:{opening:'Fågelsången tystnar. Över stigen ligger en färsk stam, men inga märken efter en yxa.',social:'En vedhuggare behöver hjälp med en vagn som blockerar en arbetsstig. Hjälpen kan ge gruppen en genväg och en ny kontakt.',discovery:'Svaga fotspår löper längs en ring av svampar. I mitten ligger en torr packning trots regnet.',tactic:'Söker skydd bakom träden och försöker stänga vägen till öppningen.'},
  Stad:{opening:'Någon stänger grändens båda portar. En lykta tänds på taket ovanför er.',social:'Två kurirer gör anspråk på samma förseglade brev. Den ena känner mottagaren, den andra kan bevisa vem som skickade det.',discovery:'Ett brunnslock skakar vid varje klockslag. Under det hörs röster som räknar ner.',tactic:'Håller en trång passage och försöker få gruppen att dela upp sig.'},
  Ruin:{opening:'Sanden på golvet rinner mot en stängd dörr. Ett föremål dras långsamt under springan.',social:'En stenhuggare försöker läsa en skadad byggnadsinskrift. Ett fragment i nästa rum kan ge en del av svaret.',discovery:'En rad väggbilder har ändrats sedan gruppen passerade. Den sista visar en nyöppnad sidodörr.',tactic:'Stannar nära sitt sigill. Ett tydligt brott i golvmönstret ger gruppen en väg runt.'},
  Kust:{opening:'Ett rep spänns under vattenytan. Ute på revet släcks tre ljus samtidigt.',social:'En lots kräver hjälp att bärga en liten båt innan färden fortsätter. Passageraren ombord vägrar säga sitt namn.',discovery:'Tidvattnet blottar en trappa som saknas på kartan. Färska repmärken visar att någon varit här före er.',tactic:'Söker fast mark och försöker använda vågorna för att skilja gruppen åt.'}
};
export function generateEncounter({terrain='Skog',kind='Blandat',difficulty='Medel',levels=[3,3,3,3]}={}){
  if(!terrains.includes(terrain)||!['Strid','Socialt','Upptäckt','Blandat'].includes(kind)||!['Låg','Medel','Hög'].includes(difficulty)||!Array.isArray(levels)||levels.length>12||levels.some(n=>!Number.isInteger(n)||n<1||n>20))throw Error('Ange 1–12 nivåer mellan 1 och 20.');
  const flavor=encounterFlavors[terrain];if(kind==='Blandat')kind=pick(levels.length?['Strid','Socialt','Upptäckt']:['Socialt','Upptäckt']);
  if(kind==='Strid'&&!levels.length)throw Error('Koppla rollpersoner till kampanjen eller välj en annan grupp inför planering.');
  const result={id:uid(),terrain,kind,difficulty,partyLevels:[...levels],title:kind==='Socialt'?'Någon behöver ett svar':kind==='Upptäckt'?'Spår av något större':'Ett hinder på vägen',opening:flavor[kind==='Socialt'?'social':kind==='Upptäckt'?'discovery':'opening'],groups:[],notes:''};
  if(kind!=='Strid')return result;
  const budget=levels.reduce((sum,n)=>sum+xpBudgets[n-1][['Låg','Medel','Hög'].indexOf(difficulty)],0);
  let remaining=budget;
  const count=Math.min(levels.length*2,Math.max(2,levels.length+roll(3)-2));
  const pool=monsters.filter(m=>m.terrains.includes(terrain)&&m.xp<=xpBudgets[Math.min(...levels)-1][2]*2).sort((a,b)=>a.xp-b.xp);
  for(let left=count;left>0&&remaining>=25;left--){
    const available=pool.filter(m=>m.xp<=remaining);if(!available.length)break;
    const target=available.filter(m=>m.xp<=remaining/left*1.15).at(-1)?.xp??available[0].xp;
    const existing=result.groups.map(g=>monsterById(g.monsterId));
    const sameTier=available.filter(m=>m.xp===target);
    const allies=existing.length?sameTier.filter(m=>existing.some(old=>old.id===m.id)):sameTier;
    const monster=pick(allies.length?allies:sameTier);
    let group=result.groups.find(g=>g.monsterId===monster.id);
    if(!group){group={monsterId:monster.id,name:monster.name,xp:monster.xp,ac:monster.ac,hp:monster.hp,initiative:monster.initiative,bonus:monster.bonus,damage:monster.damage,attack:monster.attack,attacks:monster.attacks,source:monster.source,edition:monster.edition,tactics:monster.rulesNote,count:0};result.groups.push(group);}
    group.count++;remaining-=monster.xp;
  }
  result.opening='Vid '+({Skog:'skogsstigen',Stad:'kvarterets passage',Ruin:'den gamla ingången',Kust:'strandleden'}[terrain])+' finns '+result.groups.map(g=>g.count+' × '+g.name).join(' och ')+'. Visa deras läge och avsikt innan initiativ slås; gruppen kan också försöka ta en annan väg eller ändra situationen.';
  result.budget=budget;result.xp=budget-remaining;return result;
}
export function rollDice(expression){
  const normalized=String(expression).toLowerCase().replace(/\s+/g,'');
  if(normalized.length>100||!/^[+-]?\w+(?:[+-]\w+)*$/.test(normalized))throw Error('Skriv till exempel 2d6+3 eller 2d20kh1.');
  let total=0,count=0,modifier=0;const groups=[];
  for(const part of normalized.match(/[+-]?\w+/g)){
    const sign=part.startsWith('-')?-1:1,value=part.replace(/^[+-]/,'');
    if(/^\d{1,4}$/.test(value)){modifier+=sign*Number(value);continue;}
    const m=value.match(/^(\d{0,2})d(\d{1,4})(?:(kh|kl)(\d{1,2}))?$/);
    if(!m)throw Error('Ogiltigt tärningsuttryck.');
    const amount=Number(m[1]||1),sides=Number(m[2]),keep=Number(m[4]||amount);count+=amount;
    if(amount<1||sides<2||sides>1000||count>60||keep<1||keep>amount)throw Error('Högst 60 tärningar med 2–1000 sidor.');
    const faces=Array.from({length:amount},(_,i)=>({i,value:roll(sides)}));
    const ranked=[...faces].sort((a,b)=>m[3]==='kl'?a.value-b.value:b.value-a.value),kept=new Set(ranked.slice(0,keep).map(f=>f.i));
    const subtotal=sign*ranked.slice(0,keep).reduce((sum,f)=>sum+f.value,0);total+=subtotal;
    groups.push({label:(sign<0?'− ':'')+amount+'d'+sides,faces:faces.map(f=>({...f,kept:kept.has(f.i)})),subtotal});
  }
  if(!count)throw Error('Uttrycket behöver minst en tärning.');
  return {id:uid(),expression:normalized,total:total+modifier,modifier,groups,at:now()};
}

export const placeTypes=['Värdshus','Affär','By'];
const placeParts={
  Värdshus:{
    names:['Sista färjan','Huset med de blå luckorna','Kopparskålen','Hos Veda','Tolv steg från bron','Två systrars bord','Stallet utan hästar','Långbänken','Hjortens vila','Nattöppet vid kvarnen','Gläntan','Sju koppar'],
    buildings:['Ett lågt gästgiveri av rödmålat timmer, med en matsal som vetter mot gården.','En gammal mjölkvarn där sovrummen ligger ovanför det avstannade hjulet.','Tre sammanbyggda stenhus med en smal innergård och tvättlinor mellan taken.','Ett ombyggt stall där de gamla spiltorna blivit små alkover för gäster.','Ett ljust värdshus med glasveranda, välputsade golv och en anslagstavla stor som en dörr.','En före detta tullstation med tjocka väggar och ett kök som tar upp halva huset.','En enkel gård där gästerna äter vid samma bord som familjen som driver stället.','Ett smalt hus i tre våningar, med en knarrande trappa längs ytterväggen.'],
    senses:['Det doftar rostat korn och färskt bröd.','Mynta torkar i takbjälkarna medan soppsleven slår mot en järngryta.','Det är ovanligt tyst; golven är täckta av tjocka, färgglada mattor.','Öppna fönster släpper in svalt drag och ljudet från en trasig vindflöjel.','Röken från köket bär en tydlig doft av äpple och enbär.','En katt sover på den enda varma stolen.','Golvplankorna är nyskurade och hala under stövlarna.','Alla muggar har olika form och gästens namn skrivs med krita på bordet.'],
    activity:['I kväll försöker ett resande teatersällskap laga sina kulisser i matsalen.','Två grannar möts varje kväll för ett schackparti som ingen ännu har vunnit.','En stor familjemiddag lämnar bara plats vid köksbordet.','Gästerna byter vägbeskrivningar i stället för nyheter.','Värden söker någon som kan hjälpa till att hämta en felstyrd leverans.','En kartritare betalar sitt rum genom att rita av gästernas reseminnen.','Köket stänger tidigt eftersom hela personalen ska på ett bröllop.','I dag får den som lagar något trasigt i huset sin middag gratis.'],
    uses:['En plats för vila och rykten. Gästerna berättar gärna om sin väg hit.','Här går det att få mat, en säng och hjälp att ordna skjuts.','Värden kan förmedla lokala kontakter om gruppen gör ett gott första intryck.','Ett naturligt ställe att samla gruppen och höra vad som pågår i trakten.']
  },
  Affär:{
    names:['Nål & not','Långa disken','Aros omlastning','Den tredje lådan','Vass & söner','Allt för vägen','Rätt vikt','Sömmar och spännen','Bland hyllorna','Lilla lagret','Bergas bruksting','Verkstad nio'],
    buildings:['En öppen bod med varorna i numrerade lådor och ett reparationsbord vid entrén.','En före detta bagarstuga med hyllor i den gamla ugnsnischen.','En luftig sal där varorna hänger från taket i stället för att stå på hyllor.','Ett litet marknadsstånd som fälls ihop till en vagn när dagen är slut.','En ordentlig butik med prydliga montrar och en mycket smal kundgång.','Ett stort förråd där kunderna själva fyller en korg och väger den vid utgången.','En verkstad med butiksdisk mot gatan och arbetsbänkar bakom ett draperi.','Ett lagat stenhus med färgprov målade runt varje fönster.'],
    senses:['Det luktar läderfett och vått rep.','Små papperslappar anger både pris och vem som tillverkat varje sak.','En fjäderklocka pinglar även när ingen rör dörren.','Lådor med röd jord står under växter i fönstret.','Någon slipar ett verktyg i rummet intill med jämna, långsamma drag.','Prislapparna är skrivna på tre språk men siffrorna är samma.','En stor träskylt förbjuder kunder att provblåsa i visselpiporna.','Ljuset bryts genom flaskor av grönt och bärnstensfärgat glas.'],
    activity:['I dag köps fungerande begagnad utrustning in mot tillgodokvitton.','Ägaren kan beställa ovanliga saker, men vill ha en tydlig skiss först.','En felmärkt leverans har gjort att alla frågar efter samma sak.','En lärling demonstrerar sin första lyckade reparation för varje kund.','Butiken erbjuder lagning medan kunderna väntar.','Den sista varan av en viss sort är reserverad åt någon som aldrig kommer.','Kunden före gruppen betalar med en tjänst i stället för mynt.','Ägaren sätter ihop färdiga resepaket efter väder och färdväg.'],
    uses:['Säljer och lagar vanlig reseutrustning. Specialbeställningar kräver tid.','Har vardagsvaror, verktyg och material; ovanliga föremål kan bytas in.','En bra källa till lokala leverantörer och praktiska råd.','Här kan gruppen fylla på förbrukningsvaror och hitta hantverkare.']
  },
  By:{
    names:['Sävvik','Kvarnhult','Lillås','Trebrunnar','Brokärr','Videslätt','Klockarud','Rödkulla','Stenlycke','Alvik','Mossby','Långvad'],
    buildings:['En tät samling låga hus runt tre gemensamma brunnar.','En lång rad gårdar längs en upphöjd väg, med små broar över dikena.','En by byggd i terrasser där varje familj sköter sin del av stödmuren.','Två husklungor på varsin sida om en gammal bro som stängs varje kväll.','Ett dussin gårdar runt en överdimensionerad samlingssal.','En gammal arbetsplats som blivit en by, där förråden nu är bostäder.','Små hus med vida mellanrum och långa gemensamma odlingsbäddar.','En kompakt by med sammanbyggda gårdar och gångar genom husen.'],
    senses:['Färgat garn hänger mellan grindstolparna för att torka.','Från en gemensam ugn doftar det bröd hela förmiddagen.','Små vindhjul på taken knäpper i olika takt.','Huvudvägen sopas noggrant medan bakgårdarna svämmar över av virke.','Inga husnummer finns; dörrarna känns igen på målade växter.','Varje träd på torget har en liten bänk byggd runt stammen.','Det hörs fler snickarhammare än samtal längs huvudgatan.','Vid varje gård står ett lånat redskap med ägarens färg målad på skaftet.'],
    activity:['I dag samlas byn för att bestämma hur den gemensamma ladan ska användas.','Veckans bytesmarknad hålls trots att inga handelsvagnar har kommit.','Alla förbereder ett firande, men ingen är överens om vilken dag det ska hållas.','En ny familj försöker lära sig byns många oskrivna regler.','En trasig pump har gjort att invånarna turas om att bära vatten.','Byborna samlar in namn till en ny vägskylt som ska ersätta den gamla.','De vuxna bygger ett tak tillsammans medan barnen räknar varje nyanländ främling.','En kringvandrande lärare har fått samlingssalen att bli skola i en vecka.'],
    uses:['En liten rastpunkt med enkel logi, hantverkare och hjälp mot en gentjänst.','Här går det att vila, köpa förnödenheter och lära känna traktens vardag.','Byn kan bli en återkommande trygg plats om gruppen bygger förtroende.','En bas för korta utfärder där nya ansikten snabbt blir ihågkomna.']
  }
};
const adventureActivities={
  Värdshus:['Gästerna byter vägbeskrivningar vid ett stort bord nära dörren.','Ett avskilt bord hålls ledigt för ett väntat möte.','Värden har röjt undan ett hörn där resenärer kan planera sin fortsatta färd.','På en anslagstavla samlas handritade kartor och meddelanden till resande.'],
  Affär:['Ett arbetsbord är röjt för att granska kundernas papper och föremål.','Ägaren sätter ihop resepaket efter väder och färdväg.','Kunder väntar på att få sina leveranser och kvitton kontrollerade.','Bakom disken finns en liten plats där känsliga ärenden kan diskuteras ostört.'],
  By:['Vid samlingshuset väntar folk på besked om vägarna runt byn.','Byborna håller en mötesplats fri för dem som behöver förhandla.','Några invånare delar ut vatten till nyanlända medan andra kontrollerar vad som behöver lagas.','På torget sitter vägvisningar och meddelanden som uppdateras av de senast anlända.']
};
const adventureSiteDetails={
  Ort:['Trampad jord ligger hård längs husväggarna.','Vid vägskälet står en låg sittbänk med nötta kanter.'],
  Värdshus:['De yttersta borden har märken efter otaliga lerkrus.','En djup fönsternisch ger plats för ett samtal vid sidan av salen.'],
  Affär:['En låg arbetsbänk står närmast fönstret.','Tunna brädor skyddar golvet kring arbetsplatsen.'],
  Ruin:['En mörk fuktlinje löper genom fogarna.','Sand och murbruk har samlats i de djupaste springorna.'],
  Berg:['Det ekar kort mellan de närmaste stenväggarna.','Mindre stenskärvor knastrar där berget lämnar plats åt en stig.']
};
export function generatePlace(options={},recent=[]){
  if(options.profile){
    const {nameKind,description,use}=options.profile;
    const typeByKind={Ort:'village',Värdshus:'inn',Affär:'shop',Skog:'farm',Ruin:'warehouse',Berg:'mine',Vatten:'fish'};
    const settingByKind={Ort:'farm',Värdshus:'trade',Affär:'trade',Skog:'farm',Ruin:'mine',Berg:'mine',Vatten:'coast'};
    const seed=String(options.seed??JSON.stringify(['scenario-place',nameKind,description,use]));
    const previousNames=recent.flatMap(place=>[place.name,...(place.placeContext?.businesses??[]).flatMap(business=>(business.staff??[]).map(person=>person.name))]);
    const engine=PlaceEngine.create(seed,{
      type:typeByKind[nameKind]??'village',size:'random',setting:options.setting??settingByKind[nameKind]??'farm',
      nameKind,nameStyle:options.nameStyle??'human',description,use,
      excludeNames:[...previousNames,...(options.excludeNames??[])],pick:options.pick
    },generatePlaceStaff);
    const root=engine.root;
    const sites=root.type==='city'?engine.children(root).flatMap(engine.children):root.type==='village'?engine.children(root):[root];
    const businesses=sites.filter(site=>engine.operations(site));
    const placeContext={type:root.type,setting:root.setting,population:root.population,
      businesses:businesses.map(site=>({type:site.type,name:site.name,operations:engine.operations(site),
        staff:engine.staff(site).map(({name,ancestry,profession,roleLabel})=>({name,ancestry,profession,roleLabel}))}))};
    const details=adventureSiteDetails[nameKind],fullDescription=details?root.description+' '+(options.pick??pick)(details):root.description;
    return {id:uid(),kind:'Äventyrsplats',name:root.name,description:fullDescription,use:root.use,placeContext,notes:'',campaignIds:[],archived:false,fingerprint:['Äventyrsplats',root.name,fullDescription,root.setting].join('|'),createdAt:now()};
  }
  const kind=placeTypes.includes(options.kind)?options.kind:pick(placeTypes),parts=placeParts[kind];
  const last=[],seen=new Set();
  for(const place of [...recent].reverse())if(place.kind===kind&&!seen.has(place.id)){last.unshift(place);seen.add(place.id);if(last.length===5)break;}
  const choose=(values,predicate)=>{const available=values.filter(predicate);return pick(available.length?available:values);};
  const activities=options.purpose==='adventure'?adventureActivities[kind]:parts.activity;
  const name=generateName({kind:'place',placeKind:kind==='By'?'Ort':kind,exclude:recent.map(p=>p.name)}).name,building=choose(parts.buildings,v=>!last.some(p=>p.description.startsWith(v))),sense=choose(parts.senses,v=>!last.slice(-2).some(p=>p.description.includes(v))),activity=choose(activities,v=>!last.slice(-2).some(p=>p.description.includes(v))),fingerprint=kind+'|'+name+'|'+building+'|'+sense+'|'+activity;
  return {id:uid(),kind,name,description:building+' '+sense+' '+activity,use:pick(parts.uses),notes:'',campaignIds:[],archived:false,fingerprint,createdAt:now()};
}

export function createInitialState({engine=1,contentVersion}={}){
  const c=makeCampaign('Skuggor över Svartvatten','En handelsväg som tystnat. En klocka ingen längre vill höra. Och en by som behöver veta vem den kan lita på.');
  const players=[
    {id:uid(),name:'Lyra Vindfot',player:'Alva',ancestry:'Halvling',className:'Rogue',level:3,ac:15,maxHp:24,hp:24,initiative:3,notes:'Letar efter sin försvunna bror.'},
    {id:uid(),name:'Thorn Ekjärn',player:'Noah',ancestry:'Dvärg',className:'Fighter',level:3,ac:18,maxHp:31,hp:31,initiative:1,notes:'Har en skuld till tempelvakten i Svartvatten.'},
    {id:uid(),name:'Eira Månskärva',player:'Sam',ancestry:'Alv',className:'Wizard',level:3,ac:13,maxHp:20,hp:20,initiative:2,notes:'Känner igen de gamla sigillen.'},
    {id:uid(),name:'Milo Solstrå',player:'Robin',ancestry:'Gnom',className:'Cleric',level:3,ac:16,maxHp:25,hp:25,initiative:0,notes:'Vill göra mer nytta än skada.'}
  ];c.playerIds=players.map(p=>p.id);
  const draft=engine===3&&contentVersion===13?generateSituationAdventure({engine:3,contentVersion:13,seed:'Nya-vagar-i-Svartvatten',terrain:'Skog',theme:'Hjältedåd'}):engine===3&&contentVersion===12?generateSituationAdventure({engine:3,contentVersion:12,seed:'Nya-vagar-i-Svartvatten',terrain:'Skog',theme:'Hjältedåd'}):engine===3&&contentVersion===11?generateSituationAdventure({engine:3,contentVersion:11,seed:'Nya-vagar-i-Svartvatten',terrain:'Skog',theme:'Hjältedåd'}):engine===3&&contentVersion===10?generateSituationAdventure({engine:3,contentVersion:10,seed:'Nya-vagar-i-Svartvatten',terrain:'Skog',theme:'Hjältedåd'}):engine===3&&contentVersion===9?generateSituationAdventure({engine:3,contentVersion:9,seed:'Nya-vagar-i-Svartvatten',terrain:'Skog',theme:'Hjältedåd'}):engine===3&&contentVersion===8?generateSituationAdventure({engine:3,contentVersion:8,seed:'Nya-vagar-i-Svartvatten',terrain:'Skog',theme:'Hjältedåd'}):engine===3&&contentVersion===7?generateSituationAdventure({engine:3,contentVersion:7,seed:'Nya-vagar-i-Svartvatten',terrain:'Skog',theme:'Hjältedåd'}):engine===3&&contentVersion===6?generateSituationAdventure({engine:3,contentVersion:6,seed:'Nya-vagar-i-Svartvatten',terrain:'Skog',theme:'Hjältedåd'}):engine===3&&contentVersion===5?generateSituationAdventure({engine:3,contentVersion:5,family:'recovery',seed:'Svartvattens-saknade',terrain:'Skog',theme:'Hjältedåd'}):engine===3&&contentVersion===4?generateSituationAdventure({engine:3,contentVersion:4,seed:'Svartvattens-resurser',first:'herd',second:'merchant',terrain:'Skog',theme:'Hjältedåd'}):engine===3&&contentVersion===3?generateSituationAdventure({engine:3,contentVersion:3,seed:'Svartvattens-hjord',story:'dependency',skin:'goats',terrain:'Skog',theme:'Hjältedåd'}):engine===3?generateSituationAdventure({engine:3,seed:'Svartvattens-overfart',pattern:'pursuit',structure:'race',focus:'bridge',terrain:'Kust',theme:'Hjältedåd'}):engine===2?generateSituationAdventure({seed:'Svartvattens-klocka',cause:'bell',type:'Mysterium',terrain:'Kust',theme:'Mysterium'}):generateAdventure({terrain:'Skog',theme:'Mysterium',level:3,partySize:4});
  if(engine!==3)draft.adventure.title=engine===2?'Klockan före mörkret':'Klockan under mossan';
  if(engine===1){
  Object.assign(draft.npcs[0],{profession:'färjevakt',tags:['vägvisare','lokalkännedom','transport'],appearance:looks[0],voice:portrayals[0].voice,manner:portrayals[0].manner,goal:'Vill få hem sin försvunna lärling utan att lämna färjan obevakad.',pressure:portrayals[0].pressure,line:'Över floden kommer ni. Frågan är vad ni tänker ta med er tillbaka.'});
  Object.assign(draft.npcs[1],{profession:'arkivarie',tags:['kunskap','historia','hemligheter']});
  Object.assign(draft.npcs[2],{profession:'reliksamlare',tags:['inflytande','hemligheter','historia']});
  }
  players[0].notes+=' Litar på '+draft.npcs[0].name+'.';
  const state={version:1,recentSituations:[],recentMethods:[],recentNames:[],nameDraft:[],items:[],itemDraft:null,itemHistory:[],activeCampaignId:c.id,campaigns:[c],players,npcs:[],adventures:[],places:[],placeDraft:null,placeHistory:[],draft,diceHistory:[],encounterDraft:null};
  saveDraft(state,c.id);return state;
}

export function validateState(raw){
  const fail=()=>{throw Error('Filen är inte en giltig säkerhetskopia av Äventyrsklubben.');};
  const idOK=value=>typeof value==='string'&&/^[A-Za-z0-9_-]{1,180}$/.test(value);
  if(!raw||raw.version!==1||!Array.isArray(raw.campaigns)||!raw.campaigns.length||!Array.isArray(raw.players)||!Array.isArray(raw.npcs)||!Array.isArray(raw.adventures))fail();
  // Bound data before traversing it. Local content is escaped by the UI as well.
  if(JSON.stringify(raw).length>8_000_000)fail();
  const walk=(value,depth=0)=>{if(depth>30)fail();if(typeof value==='string'&&value.length>100_000)fail();if(Array.isArray(value)&&value.length>5000)fail();if(value&&typeof value==='object')for(const [key,item]of Object.entries(value)){if(['__proto__','constructor','prototype'].includes(key))fail();walk(item,depth+1);}};walk(raw);
  raw.places??=[];raw.placeHistory??=[];raw.placeDraft??=null;
  if(!Array.isArray(raw.places)||!Array.isArray(raw.placeHistory))fail();
  const ids=new Set();
  for(const item of [...raw.campaigns,...raw.players,...raw.npcs,...raw.adventures,...raw.places]){if(!item||!idOK(item.id)||ids.has(item.id))fail();ids.add(item.id);}
  const pids=new Set(raw.players.map(p=>p.id)),nids=new Set(raw.npcs.map(n=>n.id)),cids=new Set(raw.campaigns.map(c=>c.id));
  const aids=new Set(raw.adventures.map(a=>a.id)),placeIds=new Set(raw.places.map(p=>p.id));
  const dateOK=value=>typeof value==='string'&&Number.isFinite(Date.parse(value));
  const validOutcomes=(outcomes,adventure)=>{
    const allowedConditions=conditionLabelsFor(adventure);
    if(outcomes===undefined)return;
    if(!Array.isArray(outcomes)||new Set(outcomes.map(item=>item?.id)).size!==outcomes.length)fail();
    for(const item of outcomes){
      if(!item||!idOK(item.id)||!dateOK(item.at)||typeof item.action!=='string'||!item.action.trim()||item.action.length>3000||typeof item.consequence!=='string'||!item.consequence.trim()||item.consequence.length>6000||!['success','cost','setback','custom'].includes(item.kind)||typeof item.retracted!=='boolean'||typeof item.concludes!=='boolean')fail();
      if(item.worldChanges!==undefined&&(!Array.isArray(item.worldChanges)||item.worldChanges.length>Object.keys(allowedConditions).length||new Set(item.worldChanges.map(change=>change?.key)).size!==item.worldChanges.length||item.worldChanges.some(change=>!change||!Object.hasOwn(allowedConditions,change.key)||typeof change.before!=='boolean'||typeof change.after!=='boolean')||!Array.isArray(item.worldEventIds)||item.worldEventIds.some(id=>!idOK(id))||typeof item.approachId!=='string'))fail();
    }
  };
  const validEncounter=e=>{
    if(!e||typeof e.id!=='string'||!['Strid','Socialt','Upptäckt'].includes(e.kind)||typeof e.title!=='string'||typeof e.opening!=='string'||!Array.isArray(e.groups))fail();
    for(const g of e.groups)if(!['name','damage','tactics'].every(k=>typeof g[k]==='string')||!['count','hp','ac','bonus','xp'].every(k=>Number.isInteger(g[k]))||g.count<1||g.count>24||g.hp<1)fail();
    for(const g of e.groups)if(g.monsterId!==undefined){const m=monsterById(g.monsterId);if(!m||g.name!==m.name||g.source!==m.source||g.edition!==m.edition||['xp','ac','hp','bonus','damage','attack','attacks','initiative'].some(key=>g[key]!==m[key]))fail();}
    if(e.kind==='Strid'&&(!Number.isInteger(e.budget)||!Number.isInteger(e.xp)||e.xp<0||e.xp>e.budget))fail();
  };
  const validSession=session=>{
    if(!session||!idOK(session.id)||!aids.has(session.adventureId)||!dateOK(session.startedAt)||!Array.isArray(session.records))fail();
    const scenes=raw.adventures.find(a=>a.id===session.adventureId)?.scenes;
    if(!Array.isArray(scenes))fail();
    for(const r of session.records)if(!scenes.some(s=>s.id===r.sceneId)||!Array.isArray(r.npcIds)||r.npcIds.some(id=>!nids.has(id))||!Array.isArray(r.playerIds)||r.playerIds.some(id=>!pids.has(id))||!dateOK(r.startedAt)||(r.notes!==undefined&&typeof r.notes!=='string')||(r.sceneTitle!==undefined&&typeof r.sceneTitle!=='string')||(r.context!==undefined&&typeof r.context!=='string'))fail();
    for(const record of session.records)validOutcomes(record.outcomes,raw.adventures.find(a=>a.id===session.adventureId));
    const adventure=raw.adventures.find(a=>a.id===session.adventureId);
    if(isSituation(adventure)&&!validateWorldState(session.world,adventure))fail();
  };
  const validNPC=n=>{
    if(!n||!idOK(n.id)||!['name','ancestry','profession','appearance','voice','manner','goal','pressure','line','secret','notes'].every(k=>typeof n[k]==='string')||!Array.isArray(n.tags)||n.tags.some(t=>typeof t!=='string')||!Array.isArray(n.memories))fail();
    for(const m of n.memories)if(typeof m.id!=='string'||typeof m.notes!=='string'||typeof m.sceneTitle!=='string'||typeof m.context!=='string'||!dateOK(m.startedAt)||!dateOK(m.updatedAt)||!Array.isArray(m.playerIds)||m.playerIds.some(id=>!pids.has(id))||!cids.has(m.campaignId)||!aids.has(m.adventureId))fail();
    for(const memory of n.memories)validOutcomes(memory.outcomes,raw.adventures.find(a=>a.id===memory.adventureId));
    n.reactions??=[];
    if(!Array.isArray(n.reactions))fail();
    for(const r of n.reactions){
      if(typeof r.id!=='string'||!pids.has(r.playerId)||!['like','dislike','neutral'].includes(r.attitude)||!dateOK(r.at)||typeof r.note!=='string'||!cids.has(r.campaignId)||(r.adventureId&&!aids.has(r.adventureId))||(r.retracted!==undefined&&typeof r.retracted!=='boolean'))fail();
      const adventure=raw.adventures.find(a=>a.id===r.adventureId),scene=adventure?.scenes?.find(s=>s.id===r.sceneId);
      if(r.sceneId&&!scene)fail();
      r.campaignName??=raw.campaigns.find(c=>c.id===r.campaignId).name;r.adventureTitle??=adventure?.title??'';r.sceneTitle??=scene?resolveText(scene.title,adventure,raw):'';
      if(!['campaignName','adventureTitle','sceneTitle'].every(key=>typeof r[key]==='string'))fail();
    }
  };
  if(!cids.has(raw.activeCampaignId))fail();
  for(const p of raw.players)if(typeof p.name!=='string'||!Number.isInteger(p.level)||p.level<1||p.level>20||!Number.isInteger(p.hp)||!Number.isInteger(p.maxHp)||p.maxHp<1||p.hp<0||p.hp>p.maxHp||!Number.isInteger(p.ac)||!Number.isInteger(p.initiative))fail();
  raw.npcs.forEach(validNPC);
  for(const c of raw.campaigns){if(typeof c.name!=='string'||typeof c.description!=='string'||typeof c.notes!=='string'||!Array.isArray(c.playerIds)||c.playerIds.some(id=>!pids.has(id))||!Array.isArray(c.encounters)||!c.combat||!Array.isArray(c.combat.entries)||!Number.isInteger(c.combat.round))fail();if(c.session&&(!Array.isArray(c.session.records)||!raw.adventures.some(a=>a.id===c.session.adventureId)))fail();for(const r of c.session?.records??[])if(!Array.isArray(r.npcIds)||r.npcIds.some(id=>!nids.has(id))||!Array.isArray(r.playerIds)||r.playerIds.some(id=>!pids.has(id)))fail();for(const e of c.combat.entries)if(typeof e.id!=='string'||typeof e.name!=='string'||!Number.isFinite(e.hp)||!Number.isFinite(e.maxHp)||!Number.isFinite(e.initiative))fail();}
  const validAdventure=(a,npcIds,allowedPlaces=placeIds)=>{
    if(!idOK(a.id)||typeof a.title!=='string'||!['hook','secret','stakes','reward','notes','status'].every(k=>typeof a[k]==='string')||!Array.isArray(a.cast)||!Array.isArray(a.scenes)||a.scenes.length<1)fail();
    const roleKeys=a.scenario?.version===2&&Array.isArray(a.scenario.roles)?a.scenario.roles:
      [5,6,7,8,9,10,11,12].includes(a.situation?.contentVersion)?a.situation.actors.map(actor=>actor.key):['guide','witness','opponent'];
    if(a.cast.some(s=>!roleKeys.includes(s.key)||!npcIds.has(s.npcId)||!Array.isArray(s.tags)||typeof s.label!=='string')||new Set(a.cast.map(s=>s.key)).size!==roleKeys.length)fail();
    for(const s of a.scenes)if(!idOK(s.id)||!['title','read','text','clue','challenge','sessionNotes'].every(k=>typeof s[k]==='string')||!Array.isArray(s.npcSlots)||s.npcSlots.some(k=>!a.cast.some(slot=>slot.key===k))||(s.placeId&&!allowedPlaces.has(s.placeId))||(s.extraNpcIds&&(!Array.isArray(s.extraNpcIds)||s.extraNpcIds.some(id=>!nids.has(id))))||(s.notesSessionId!==undefined&&s.notesSessionId!==null&&!idOK(s.notesSessionId)))fail();
    if(new Set(a.scenes.map(s=>s.id)).size!==a.scenes.length)fail();
    if(isSituation(a)){
      // These are derived presentation/receipt fields, introduced after the
      // first v2 draft format. Fill only absent fields; never repair core facts,
      // graph references, played events or user-authored prose implicitly.
      try{
        const s=a.situation;
        if(s.version===2&&(!s.generation||s.generation.freeKeys===undefined||!s.threat?.exposure||s.locations?.some(site=>site.change===undefined))){
          const legacy=s.typeRulesVersion===undefined,derived=compileSituation(chooseConfiguration({...s.config,seed:s.config.seed},[],{legacy}),{legacy}).situation;
          s.generation??=derived.generation;s.generation.freeKeys??=[];
          if(s.threat)s.threat.exposure??=derived.threat.exposure;
          for(const site of s.locations??[])if(site.change===undefined)site.change=derived.locations.find(other=>other.key===site.key)?.change;
        }
      }catch{fail();}
      if(!checkSituation(a).passed||a.storyKey!==undefined||a.type!==a.situation.config.type||a.terrain!==a.situation.config.terrain||a.theme!==a.situation.config.theme)fail();
      if([5,6,7,8,9,10,11,12].includes(a.situation.contentVersion)&&!(a.situation.contentVersion===12&&a.situation.config.family==='expedition'||a.situation.contentVersion===11?validateExpeditionBindings11:a.situation.contentVersion===10?validateExpeditionBindings:a.situation.contentVersion===9?validateReviewBindings:a.situation.contentVersion===8?validateSpreadBindings:a.situation.contentVersion===7?validateRescueBindings:validateBlueprintBindings)(a,[...raw.npcs,...(raw.draft?.npcs??[])],[...raw.places,...(raw.draft?.places??[])]))fail();
      for(const scene of a.scenes)if(scene.authoredFields!==undefined&&(!Array.isArray(scene.authoredFields)||scene.authoredFields.some(key=>!['title','read','text','clue','challenge'].includes(key))))fail();
      if(a.authoredOverview!==undefined&&(!Array.isArray(a.authoredOverview)||a.authoredOverview.some(key=>!['title','hook','secret','stakes','reward'].includes(key))))fail();
    }else if(a.situation!==undefined){
      if(!a.situation||a.situation.version!==1||!Object.hasOwn(objectives,a.storyKey)||a.situation.objective!==objectives[a.storyKey].action||a.scenes.some(s=>!sceneKinds.includes(s.kind)))fail();
      for(const kind of sceneKinds)if(a.scenes.filter(s=>s.kind===kind).length>1)fail();
      if(['entry','lead','focus'].some(kind=>!a.scenes.some(s=>s.kind===kind)))fail();
    }
    if(a.scenario!==undefined&&(!validScenario(a,allowedPlaces)||a.situation!==undefined||a.storyKey!==undefined))fail();
    if(a.storyKey!==undefined){
      const frame=frameFor(a);if(!frame||!a.flavour||typeof a.flavour!=='object'||Array.isArray(a.flavour))fail();
      a.flavourLocks??=[];a.customFlavour??={};
      if(!Array.isArray(a.flavourLocks)||a.flavourLocks.some(key=>!Object.hasOwn(frame.axes,key))||!flavourCompatible(frame,a.flavour,a.customFlavour))fail();
      for(const [key,profile]of Object.entries(a.customFlavour)){
        if(!Object.hasOwn(frame.axes,key)||!profile||typeof profile.id!=='string'||typeof profile.label!=='string')fail();
        const fields=Object.keys(frame.axes[key].options[0]).filter(field=>typeof frame.axes[key].options[0][field]==='string');
        if(fields.some(field=>typeof profile[field]!=='string'))fail();
      }
    }
    a.partyMode??='campaign';a.partyLevels??=[];
    if(!['campaign','custom'].includes(a.partyMode)||!Array.isArray(a.partyLevels)||a.partyLevels.some(n=>!Number.isInteger(n)||n<1||n>20)||(a.partyMode==='custom'&&!a.partyLevels.length))fail();
  };
  raw.adventures.forEach(a=>{if(!cids.has(a.campaignId))fail();validAdventure(a,nids);});
  if(raw.draft){raw.draft.places??=[];if(!Array.isArray(raw.draft.npcs)||!Array.isArray(raw.draft.places))fail();raw.draft.npcs.forEach(validNPC);validAdventure(raw.draft.adventure,new Set([...nids,...raw.draft.npcs.map(n=>n.id)]),new Set([...placeIds,...raw.draft.places.map(p=>p.id)]));}
  if(!Array.isArray(raw.diceHistory))fail();
  for(const p of [...raw.places,...raw.placeHistory,...(raw.placeDraft?[raw.placeDraft]:[]),...(raw.draft?.places??[])])if(!idOK(p.id)||!['name','kind','description','use','notes','fingerprint'].every(k=>typeof p[k]==='string')||!Array.isArray(p.campaignIds)||p.campaignIds.some(id=>!cids.has(id)))fail();
  for(const c of raw.campaigns){c.encounters.forEach(validEncounter);if(c.session)validSession(c.session);c.sessions??=[];if(!Array.isArray(c.sessions))fail();c.sessions.forEach(validSession);for(const e of c.combat.entries)if(!Number.isInteger(e.hp)||!Number.isInteger(e.maxHp)||e.hp<0||e.hp>e.maxHp||e.maxHp<1||!Number.isInteger(e.ac)||typeof e.notes!=='string'||(e.playerId&&!pids.has(e.playerId)))fail();}
  if(raw.encounterDraft)validEncounter(raw.encounterDraft);
  for(const d of raw.diceHistory){if(!d||typeof d.expression!=='string'||!Number.isFinite(d.total)||!Array.isArray(d.groups))fail();for(const g of d.groups)if(!Array.isArray(g.faces)||g.faces.some(f=>!Number.isInteger(f.value)||typeof f.kept!=='boolean'))fail();}
  if(raw.draft?.targetCampaignId&&!cids.has(raw.draft.targetCampaignId))fail();
  raw.recentMethods??=[...raw.adventures,...(raw.draft?[raw.draft.adventure]:[])].map(a=>a.flavour?.method).filter(Boolean).slice(-12);
  if(!Array.isArray(raw.recentMethods)||raw.recentMethods.length>12||raw.recentMethods.some(method=>typeof method!=='string'||!method||method.length>180))fail();
  raw.recentSituations??=[];
  if(!Array.isArray(raw.recentSituations)||raw.recentSituations.length>30||raw.recentSituations.some(x=>typeof x!=='string'||x.length>300))fail();
  raw.recentNames??=[];
  if(!Array.isArray(raw.recentNames)||raw.recentNames.length>100||raw.recentNames.some(x=>typeof x!=='string'||!x.trim()||x.length>180))fail();
  raw.nameDraft??=[];raw.items??=[];raw.itemDraft??=null;raw.itemHistory??=[];
  if(!Array.isArray(raw.nameDraft)||raw.nameDraft.length>20||raw.nameDraft.some(n=>!validNameResult(n))||!Array.isArray(raw.items)||!Array.isArray(raw.itemHistory)||raw.itemHistory.length>30||raw.itemHistory.some(id=>!itemProfile(id)))fail();
  for(const item of raw.items){if(ids.has(item.id)||!validMagicItem(item,[...cids]))fail();ids.add(item.id);}
  if(raw.itemDraft&&!validMagicItem(raw.itemDraft,[...cids]))fail();
  const oldMemories=new Map();
  for(const npc of raw.npcs)for(const memory of npc.memories){const key=memory.sessionId+'|'+memory.sceneId;if(!oldMemories.has(key))oldMemories.set(key,memory);}
  for(const campaign of raw.campaigns)for(const session of [...(campaign.sessions??[]),...(campaign.session?[campaign.session]:[])])for(const record of session.records){
    const scene=raw.adventures.find(a=>a.id===session.adventureId)?.scenes.find(s=>s.id===record.sceneId),legacy=oldMemories.get(session.id+'|'+record.sceneId);
    record.notes??=legacy?.notes??(session===campaign.session&&!session.endedAt?scene?.sessionNotes??'':'');
    record.completed??=legacy?.completed??false;record.sceneTitle??=legacy?.sceneTitle??'';record.context??=legacy?.context??'';
    if(session===campaign.session&&scene?.notesSessionId===undefined&&scene.sessionNotes===record.notes)scene.notesSessionId=session.id;
  }
  for(const adventure of [...raw.adventures,...(raw.draft?[raw.draft.adventure]:[])])if(!adventureHasPlayed(raw,adventure))upgradeSceneGuidance(adventure);
  refreshPartyData(raw);
  return clone(raw);
}
function upgradeSceneGuidance(adventure){
  const frame=storyFrames.find(frame=>frame.key===adventure.storyKey);if(!frame)return;
  const middle=adventure.scenes[1],last=adventure.scenes.at(-1),first=adventure.scenes[0];
  const composed=composeFrame(frame);
  if(first?.text===composed.hook){first.text='[ctx.openingText]';if(first.clue===composed.clue)first.clue='[ctx.openingClue]';}
  if(first&&['[placeDetail]','[placeDetail] [fl.threat.signs]'].includes(first.read))first.read=composeFrame(frame).readOpening;
  if(middle){
    if(middle.title==='Spåren längs [placeRoute]'||middle.title===frame.travelTitle)middle.title='[ctx.travelTitle]';
    if(middle.read==='Någon har tagit samma väg alldeles nyligen. Något viktigt har lämnats kvar längs vägen.')middle.read='[ctx.travelRead]';
    if(middle.challenge==='En säker omväg kostar tid. En snabb väg kräver att gruppen beskriver hur hindret säkras.')middle.challenge='[ctx.travelChallenge]';
  }
  if(last){
    if(last.title==='Avgörandet vid [placeEnd]'||last.title===frame.finalTitle)last.title='[ctx.finalTitle]';
    if(last.read==='Bakom den sista porten lyser ett ensamt ljus. Någon väntar på er.'||last.read===frame.readFinal)last.read='[ctx.finalRead]';
  }
}
