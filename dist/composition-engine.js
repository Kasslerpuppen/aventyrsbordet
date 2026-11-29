import {operations,skeleton} from './composition-content.js';
import {compositionKeys,chooseComposition,compositionConfigurations,compositionFingerprint,compositionParts,satisfies,compositionPlanEligibility} from './composition-rules.js';
export {compositionKeys,chooseComposition,compositionConfigurations,compositionFingerprint,compositionParts,compositionPlanEligibility};
const copy=x=>structuredClone(x),upper=text=>text[0].toLocaleUpperCase('sv-SE')+text.slice(1);
const prose=text=>upper(text).replace(/([.!?]\s+)([a-zåäö])/gu,(_,prefix,letter)=>prefix+letter.toLocaleUpperCase('sv-SE'));

export function fillTemplate(template,values){
  const text=template.replace(/\{\{([a-zA-Z]+)\}\}/g,(_,key)=>{if(typeof values[key]!=='string'||!values[key].trim())throw Error('En textbyggdel saknar värdet '+key+'.');return values[key];});
  if(/\{\{|\}\}/.test(text))throw Error('En textbyggdel har olösta fält.');
  return text;
}

function work(activity,provider){
  const op=operations[activity.task.operation],params={...activity.task.params,provider};
  return Object.fromEntries(['infinitive','goal','visible','action','verify','failure'].map(key=>[key,fillTemplate(op[key],params)]));
}
const plan=(id,label,sceneKey,siteKeys,action,success,cost,setback,requires,effects)=>({id,label,sceneKey,siteKeys,action:prose(action),success:prose(success),cost:prose(cost),setback:prose(setback),requires,effects,requiresCapabilities:[]});
const location=(key,name,purpose,see,action,resistance,gain,change,npcSlots=[])=>({key,name,function:purpose,see:prose(see),do:prose(action),resistance:prose(resistance),gain:prose(gain),change:prose(change),npcSlots});

function build(config){
  const c=config.catalog,a=c.activities.find(x=>x.id===config.first),b=c.activities.find(x=>x.id===config.second);
  const ar=a.offers.find(x=>x.id===config.aOffer),br=b.offers.find(x=>x.id===config.bOffer),r=c.reserves.find(x=>x.id===config.reserve),p=c.passages.find(x=>x.id===config.passage),o=c.obstacles.find(x=>x.id===config.obstacle);
  if(!satisfies(br,a.task.need)||!satisfies(ar,b.task.need)||!p.modes.includes(r.mode)||!p.features[o.feature])throw Error('Byggdelarnas egenskaper passar inte ihop.');
  const aw=work(a,br.label+' från [opponent]'),bw=work(b,ar.label+' från [guide]');
  const start='[guide] behöver '+a.task.need.label+' för att '+aw.infinitive+'. [opponent] har '+br.label+', men håller resursen bunden tills '+bw.goal+'. För det arbetet behövs '+b.task.need.label+'. Hos [guide] finns '+ar.label+', som kan fylla det behovet, men resursen avvaras först när '+aw.goal+'. Båda väntar på att den andra ska börja.';
  const goal=upper(aw.goal)+'. '+upper(bw.goal)+'. Båda resultaten ska vara kontrollerade.';
  const observation={subject:r.id,trace:r.track,from:'witness',toward:'reserve',obstacle:o.id,place:'source',feature:p.features[o.feature]};
  const trace=upper(observation.trace)+' lämnar [site.witness] och fortsätter mot [site.reserve].';
  const obstacleText=o.cause+' '+o.effect+' '+observation.feature+'.';
  const clearAction=fillTemplate(o.clear,{feature:observation.feature,resource:r.label});
  const localResources=activity=>activity.offers.map(x=>x.label).join(', ')+(activity.task.stock?'; '+activity.task.stock:'');
  const stockA=a.task.stock?{aStock:true}:{},stockB=b.task.stock?{bStock:true}:{};
  const useA=a.task.stock?{aStock:false}:{},useB=b.task.stock?{bStock:false}:{};
  const initialConditions={peopleExposed:true,partnerWaiting:true,aAvailable:false,bAvailable:false,reserveAvailable:true,routeBlocked:true,pressureActive:true,deadlineActive:true,needSecured:false,...stockA,...stockB};
  const conditionLabels={
    peopleExposed:'Återstår: '+aw.infinitive,partnerWaiting:'Återstår: '+bw.infinitive,
    aAvailable:'[guide] har frigjort '+ar.label,bAvailable:'[opponent] har frigjort '+br.label,
    reserveAvailable:'[witness] kan fortfarande låna ut '+r.label,routeBlocked:observation.feature+' hindrar reservens förflyttning',
    pressureActive:'Parterna väntar fortfarande på varandras första insats',deadlineActive:'Nästa skiftbyte är fortfarande en tidsgräns',needSecured:'Gruppen har genomfört en insats med hjälp utifrån',
    ...(a.task.stock?{aStock:'Materialet finns kvar: '+a.task.stock}:{}),...(b.task.stock?{bStock:'Materialet finns kvar: '+b.task.stock}:{})
  };
  // Labels are used in checkbox controls as plain escaped text, not token prose.
  conditionLabels.aAvailable=a.role+' har frigjort '+ar.label;conditionLabels.bAvailable=b.role+' har frigjort '+br.label;conditionLabels.reserveAvailable=r.owner+' kan fortfarande låna ut '+r.label;
  const effectDescriptions={peopleExposed:upper(aw.goal)+'.',partnerWaiting:upper(bw.goal)+'.',aAvailable:ar.label+' kan användas till den andra insatsen.',bAvailable:br.label+' kan användas till den andra insatsen.',reserveAvailable:r.label+' är nu upptagen av den genomförda insatsen.',routeBlocked:observation.feature+' har säkrats för reservens förflyttning.',pressureActive:'Den ömsesidiga väntan är bruten.',deadlineActive:'Skiftbytet är inte längre en bindande tidsgräns.',needSecured:'En insats har genomförts med en verklig ersättningsresurs.',...(a.task.stock?{aStock:a.task.stock+' har använts i arbetet.'}:{}),...(b.task.stock?{bStock:b.task.stock+' har använts i arbetet.'}:{})};
  for(const values of [conditionLabels,effectDescriptions])for(const key of Object.keys(values))values[key]=prose(values[key]);

  const approaches=[
    plan('releaseA','Be om första insatsen från [guide]','entry',['entry'],
      'Be [guide] avvara '+ar.label+' tillfälligt trots det egna kvarvarande behovet. Avgränsa tid, säkerhet och återlämnande och få ett frivilligt åtagande.',
      '[guide] har faktiskt frigjort '+ar.label+'. Ingen av verksamheternas uppgifter är därmed utförd.',
      ar.limit+' Den som börjar tar en verklig risk medan det egna behovet återstår.',
      'Åtagandet görs inte. Gruppen kan söka ett mindre åtagande, fråga den andra parten eller använda en reserv.',{aAvailable:false},{aAvailable:true,pressureActive:false}),
    plan('releaseB','Be om första insatsen från [opponent]','control',['control'],
      'Be [opponent] avvara '+br.label+' tillfälligt trots det egna kvarvarande behovet. Avgränsa tid, säkerhet och återlämnande och få ett frivilligt åtagande.',
      '[opponent] har faktiskt frigjort '+br.label+'. Ingen av verksamheternas uppgifter är därmed utförd.',
      br.limit+' Den som börjar tar en verklig risk medan det egna behovet återstår.',
      'Åtagandet görs inte. Gruppens andra möjligheter finns kvar.',{bAvailable:false},{bAvailable:true,pressureActive:false}),
    plan('workA',upper(aw.infinitive),'entry',['entry'],aw.action+' '+aw.verify,
      upper(aw.goal)+'. '+ar.label+' kan nu avvaras. Den andra verksamhetens arbete räknas separat.',
      'Insatsen binder '+br.label+'. '+(a.task.stock?a.task.stock+' används.':'Bestäm vem som tar över efter arbetet.'),
      'Arbetet är bara delvis klart. Behåll delresultat och notera vad som saknas innan hela målet markeras.',{peopleExposed:true,bAvailable:true,...stockA},{peopleExposed:false,aAvailable:true,pressureActive:false,...useA}),
    plan('workB',upper(bw.infinitive),'control',['control'],bw.action+' '+bw.verify,
      upper(bw.goal)+'. '+br.label+' kan nu avvaras. Den första verksamhetens arbete räknas separat.',
      'Insatsen binder '+ar.label+'. '+(b.task.stock?b.task.stock+' används.':'Bestäm vem som tar över efter arbetet.'),
      'Arbetet är bara delvis klart. Behåll delresultat och notera vad som återstår.',{partnerWaiting:true,aAvailable:true,...stockB},{partnerWaiting:false,bAvailable:true,pressureActive:false,...useB}),
    plan('clear','Säkra reservens passage','source',['source'],clearAction+' Tillgängliga redskap: '+p.tools+'.',
      observation.feature+' hindrar inte längre förflyttningen av '+r.label+'. Reserven måste fortfarande lånas och användas i riktigt arbete.',
      'Arbetet tar tid och binder de redskap och personer gruppen faktiskt använder.',
      'Passagen håller inte för den planerade lasten. Avlasta, förstärk eller undersök den andra vägen.',{routeBlocked:true},{routeBlocked:false}),
    plan('detour','Ordna en annan väg för reserven','source',['source','witness','reserve'],p.detour+' Kontrollera att vägen verkligen fungerar för '+r.label+'.',
      'En annan kontrollerad väg gör att '+r.label+' kan tas till arbetsplatsen. Uppgiften där är ännu inte utförd.',
      'Omvägen tar ett extra arbetspass eller kräver ett verkligt tillträdesavtal.',
      'Omvägen passar inte reservens egenskaper. Undersök en annan väg eller arbeta med den ursprungliga passagen.',{routeBlocked:true},{routeBlocked:false})
  ];
  for(const [key,activity,w,pending,available,stock,use]of [['A',a,aw,'peopleExposed','aAvailable',stockA,useA],['B',b,bw,'partnerWaiting','bAvailable',stockB,useB]])if(satisfies(r,activity.task.need)){
    const reserveWork=work(activity,r.label+' från [witness]');
    approaches.push(plan('reserve'+key,'Använd '+r.label+' för att '+w.infinitive,'reserve',['reserve',key==='A'?'entry':'control'],
      'Få ett frivilligt lån från [witness]. '+r.terms+' '+reserveWork.action+' '+reserveWork.verify,
      upper(w.goal)+'. '+(key==='A'?ar.label:br.label)+' kan nu avvaras. Den andra verksamhetens uppgift återstår tills den faktiskt genomförts.',
      r.terms+' '+r.limit,
      'Lånet eller arbetet genomförs inte helt. Notera delresultat och de resurser som faktiskt har använts.',
      {[pending]:true,reserveAvailable:true,routeBlocked:false,...stock},{[pending]:false,[available]:true,reserveAvailable:false,needSecured:true,pressureActive:false,...use}));
  }

  const locations=[
    location('entry',a.site,'Första verksamhetens arbete',upper(aw.visible)+' '+a.local,'Undersök arbetet, tala med [guide] och bedöm vilka resurser som kan avvaras.',ar.limit,localResources(a),upper(aw.goal)+' kan uppnås med en faktisk insats.',['guide']),
    location('control',b.site,'Andra verksamhetens arbete',upper(bw.visible)+' '+b.local,'Undersök arbetet, tala med [opponent] och bedöm möjligheten till ett första åtagande.',br.limit,localResources(b),upper(bw.goal)+' kan uppnås utan att den andra uppgiften automatiskt blir klar.',['opponent']),
    location('witness',r.site,'En fristående resursägare',trace+' [witness] kan ange vilken resurs som lämnat gården.','Fråga om '+r.label+', kontrollera egenskaperna och förhandla om ett avgränsat lån.',r.terms,r.label+'; '+r.limit,'Ett frivilligt avtal kan ge en alternativ början, när passagen fungerar.',['witness']),
    location('source',p.label,'Ett platsbundet hinder',obstacleText+' '+o.sign,'Undersök '+observation.feature+', använd '+p.tools+' eller sök en annan väg.',r.label+' kan inte flyttas genom passagen innan hindret hanterats.',p.tools+' En annan väg kan undersökas.','En säkrad passage frigör en möjlighet men fullgör inget av huvudmålen.'),
    location('reserve','Reservens väntplats','Den konkreta ersättningsresursen',upper(r.label)+' väntar på andra sidan det skadade partiet. '+r.limit,'Bedöm om '+r.label+' passar en av insatserna och kontrollera vad ägaren faktiskt går med på.',r.terms+' Reserven kan inte utföra två samtidiga insatser.',r.label+' kan fylla: '+[satisfies(r,a.task.need)?a.task.need.label:null,satisfies(r,b.task.need)?b.task.need.label:null].filter(Boolean).join('; '), 'När reserven verkligen används registreras just det utförda arbetet.')
  ];
  if(config.length==='Längre äventyr')locations.push(location('extension','Materialupplaget','Material och konkurrerande användning','Pallningsvirke, rep och hela lastpallar ligger sorterade under ett provisoriskt tak.','Bedöm vilket material passagen kräver, fråga om ett lån eller ordna ett arbetsbyte.','Material som används till passagen kan inte samtidigt användas vid verksamheterna.','Ytterligare byggmaterial och möjlighet att förbereda en säkrare omväg.','Riktigt material kan minska risk eller frigöra andra redskap.'));
  const links=[['entry','control'],['entry','source'],['source','control'],['entry','witness'],['control','witness'],['witness','reserve'],['source','reserve'],...(config.length==='Längre äventyr'?[['witness','extension'],['extension','source'],['extension','reserve']]:[])];
  const edges=links.map(([from,to],index)=>({id:'edge-'+index,from,to,bidirectional:true,requiresFacts:[],action:'Gå mellan [site.'+from+'] och [site.'+to+'].',gain:'Gruppen kan undersöka, återvända och tala med de berörda.',risk:[from,to].some(x=>['source','reserve'].includes(x))?obstacleText+' En person kan undersöka passagen även när reservens transport ännu inte fungerar.':'Resurser som följer med gruppen kan inte samtidigt sköta arbetet på sin hemplats.'}));
  const facts=[{id:'first',text:'[guide] behöver '+a.task.need.label+'. [opponent] har '+br.label+', som fyller det behovet.',essential:true},{id:'second',text:'[opponent] behöver '+b.task.need.label+'. [guide] har '+ar.label+', som fyller det behovet.',essential:true},{id:'reserve',text:r.label+' kan fylla ett behov, men '+obstacleText.toLocaleLowerCase('sv-SE'),essential:false}];
  const sources={first:[['entry','iakttagelse',a.local+' Behovet är '+a.task.need.label+'.'],['control','samtal','[opponent] beskriver '+br.label+'. '+br.limit],['witness','arbetsunderlag','Uppgifternas arbetslistor kan jämföras. '+a.task.need.label+' kan utföras med '+br.label+'.']],second:[['control','iakttagelse',b.local+' Behovet är '+b.task.need.label+'.'],['entry','samtal','[guide] beskriver '+ar.label+'. '+ar.limit],['witness','arbetsunderlag',b.task.need.label+' kan utföras med '+ar.label+'.']],reserve:[['witness','spår',trace],['source','undersökning',obstacleText+' '+o.sign],['reserve','iakttagelse',r.label+' finns här. '+r.limit]]};
  const clues=facts.flatMap(fact=>sources[fact.id].map(([locationKey,channel,text],index)=>({id:fact.id+'-'+index,factId:fact.id,locationKey,channel,text,acquire:'Undersök källan eller fråga den berörda personen. Grunduppgiften kräver inget lyckat slag.',setback:'Ett bakslag kan ta tid eller göra avsikten känd. De andra källorna finns kvar.'})));
  const whyNow='Nästa skiftbyte kräver ett faktiskt besked. Det arbete som då återstår får följder för sin egen verksamhet.';
  const consequenceSlots=[{when:{peopleExposed:true},text:upper(aw.failure)},{when:{peopleExposed:false},text:upper(aw.goal)+'. Den hjälpen består.'},{when:{partnerWaiting:true},text:upper(bw.failure)},{when:{partnerWaiting:false},text:upper(bw.goal)+'. Den hjälpen består.'}];
  const threat={label:'Tiden går även när väntan bryts',steps:[{id:'warning',actorKey:'guide',trigger:'plan',triggerText:'När skiftbytet aviseras',requires:['deadlineActive'],consequence:whyNow},{id:'delay',actorKey:'opponent',trigger:'time',triggerText:'När en arbetsperiod passerar',requires:['deadlineActive'],consequence:'Resurserna är fortfarande bundna till det arbete som återstår. Bedöm varje verksamhets faktiska läge.'},{id:'deadline',actorKey:'opponent',trigger:'plan',triggerText:'När nästa skiftbyte faktiskt inträffar',requires:['deadlineActive'],consequence:upper(aw.failure)+' '+upper(bw.failure),consequenceSlots}],exposure:{requires:['peopleExposed'],consequence:upper(aw.failure)}};
  const endings=[{id:'complete',label:'Båda behoven är uppfyllda',all:{peopleExposed:false,partnerWaiting:false},text:goal+' Notera hur resurserna användes och vilka löften som återstår.'},{id:'first',label:'Den första verksamheten har fått hjälp',all:{peopleExposed:false,partnerWaiting:true},text:upper(aw.goal)+'. Arbetet med att '+bw.infinitive+' återstår.'},{id:'second',label:'Den andra verksamheten har fått hjälp',all:{peopleExposed:true,partnerWaiting:false},text:upper(bw.goal)+'. Arbetet med att '+aw.infinitive+' återstår.'},{id:'late',label:'Skiftbytet kom med olösta behov',all:{peopleExposed:true,partnerWaiting:true},finalStepHappened:true,text:'Registrera följderna för de uppgifter som ännu inte är färdiga. Redan gjorda delinsatser finns kvar.'}];
  const actors=[{key:'guide',label:a.role,goal:upper(aw.goal)+'.',resources:localResources(a),knowledge:a.local,limit:ar.limit,next:'håller '+ar.label+' vid det egna arbetet tills en annan genomförbar början finns.'},{key:'opponent',label:b.role,goal:upper(bw.goal)+'.',resources:localResources(b),knowledge:b.local,limit:br.limit,next:'håller '+br.label+' vid det egna arbetet och väntar på besked.'},{key:'witness',label:r.owner,goal:'få en avgränsad och genomförbar utlåning',resources:r.label,knowledge:r.limit,limit:r.terms,next:'vill ha besked innan reserven binds till någon annan uppgift.'}];
  const synthesis={rule:skeleton.id,dependencies:[{consumer:'guide',need:copy(a.task.need),provider:'opponent',resource:copy(br),releasedWhen:'partnerWaiting=false'},{consumer:'opponent',need:copy(b.task.need),provider:'guide',resource:copy(ar),releasedWhen:'peopleExposed=false'}],observation,obstacle:{id:o.id,feature:observation.feature,blocks:r.id},consumption:{a:a.task.stock,b:b.task.stock}};
  const s={version:3,contentVersion:4,revision:1,config:copy(config),locks:[],fingerprint:compositionFingerprint(config),generation:{mode:'seed',recent:[],freeKeys:[]},story:{...skeleton,goalConditions:{peopleExposed:false,partnerWaiting:false}},synthesis,
    focus:{id:'dependency',kind:'relationship',label:a.label+' och '+b.label,subject:'verksamheternas resurser',function:goal,properties:ar.limit+' '+br.limit,capabilities:['reciprocal'],actorKey:null},
    cause:{id:'dependency',label:skeleton.label,conflict:skeleton.start,origin:start,whyNow,visible:upper(aw.visible),stakes:upper(aw.failure)+' '+upper(bw.failure),relief:goal,alternative:'En fristående resurs kan fylla ett behov när dess hinder har hanterats.',rescueRisk:obstacleText},goal,actors,locations,facts,clues,edges,approaches,entryKey:'entry',focusKey:'source',
    relation:{id:'dependency',label:'Vad parterna väntar på',text:start,offer:'En part kan göra ett avgränsat första åtagande eller få verklig hjälp utifrån.',connections:[{label:'Två bundna resurser'},{label:'En möjlig ersättning'},{label:'Villkor för utlåning'}]},
    structure:{id:'composed',label:'Platser, människor och hinder',details:[['Det första behovet',a.task.need.label+' kan fyllas av '+br.label+'.'],['Det andra behovet',b.task.need.label+' kan fyllas av '+ar.label+'.'],['Spelarnas väg','Välj besöksordning, gör egna åtaganden, byt resurser eller använd hjälp utifrån. Ett frivilligt löfte är inte samma sak som utfört arbete.'],['Kontrollera resultatet',aw.verify+' '+bw.verify]]},initialConditions,conditionLabels,effectDescriptions,threat,endings,creatures:[]};
  const atmosphere={Skog:'Fuktig bark doftar längs vägen.',Stad:'Vagnar skramlar förbi och folk stannar för att lyssna.',Ruin:'Nya stöttor står mot gammal sten.',Kust:'Saltvind drar i presenningar och lastlinor.'};
  const tone={Mysterium:'Låt gruppen jämföra underlag från flera håll.',Hjältedåd:'Visa vem en konkret insats hjälper.',Intrig:'Låt varje part ange vad den kan ge och vad den behöver.'};
  const scenes=locations.map(site=>({key:site.key,kind:site.key==='entry'?'entry':site.key==='source'?'focus':'site',title:'[site.'+site.key+']',read:site.see+(site.key==='entry'?' '+atmosphere[config.terrain]:''),text:site.do+' '+site.resistance,clue:clues.filter(x=>x.locationKey===site.key).map(x=>x.text).join(' ')||site.gain,challenge:(config.danger==='Hög'?'Visa livsfara och en reträttväg före riskfyllt arbete.':config.danger==='Låg'?'Visa faran före följden; ett bakslag kan kosta tid eller material.':'Visa skaderisk och hur arbetet kan säkras.')+' '+tone[config.theme],npcSlots:[...site.npcSlots],done:false,sessionNotes:''}));
  return {title:a.label+' och '+b.label+' · ingen kan börja',type:config.type,terrain:config.terrain,theme:config.theme,hook:start,secret:ar.limit+' '+br.limit+' [witness] har en möjlig ersättning, men utlåningen har egna villkor.',stakes:s.cause.stakes,reward:'De hjälptas förtroende och överenskommen ersättning. Avlösning, återlämnande och förbrukat material följer med till fortsättningen.',situation:s,scenes};
}

export function compileComposition(config){const a=build(config),check=checkComposition(a);if(!check.passed)throw Error('Sammansättningen höll inte: '+check.checks.filter(x=>!x.ok).map(x=>x.label).join(', '));return a;}

export function compositionConsequence(adventure,step,world){
  const recorded=world?.steps[step.id]==='happened'?world.events?.findLast(event=>event.stepId===step.id&&event.kind==='happened'):null;
  if(recorded?.consequence)return recorded.consequence;
  return step.consequenceSlots?step.consequenceSlots.filter(slot=>Object.entries(slot.when).every(([key,value])=>(world?.conditions??adventure.situation.initialConditions)[key]===value)).map(slot=>slot.text).join(' '):step.consequence;
}

export function checkComposition(adventure){
  const invalid=()=>({passed:false,checks:[{label:'Giltig genererad situation',ok:false,detail:'En byggdel eller ett samband är ogiltigt.'}]});
  try{
    const s=adventure.situation;if(s?.version!==3||s.contentVersion!==4)return invalid();
    const config=chooseComposition(s.config),expected=build(config).situation,same=key=>JSON.stringify(s[key])===JSON.stringify(expected[key]);
    const canonical=['story','synthesis','focus','cause','goal','actors','locations','facts','clues','edges','approaches','entryKey','focusKey','relation','structure','initialConditions','conditionLabels','effectDescriptions','threat','endings','creatures'].every(same);
    const shape=Object.keys(config).every(key=>JSON.stringify(config[key])===JSON.stringify(s.config[key]))&&Number.isInteger(s.revision)&&s.revision>0&&Array.isArray(s.locks)&&new Set(s.locks).size===s.locks.length&&s.locks.every(x=>compositionKeys.includes(x))&&s.fingerprint===compositionFingerprint(config)&&['seed','history'].includes(s.generation.mode)&&Array.isArray(s.generation.recent)&&s.generation.recent.length<=30&&s.generation.recent.every(x=>typeof x==='string'&&x.length<=300)&&Array.isArray(s.generation.freeKeys)&&new Set(s.generation.freeKeys).size===s.generation.freeKeys.length&&s.generation.freeKeys.every(x=>compositionKeys.includes(x))&&adventure.type===config.type&&adventure.terrain===config.terrain&&adventure.theme===config.theme;
    const sceneRefs=adventure.scenes.length===s.locations.length&&new Set(adventure.scenes.map(x=>x.key)).size===s.locations.length&&s.locations.every(site=>adventure.scenes.some(scene=>scene.key===site.key&&['title','read','text','clue','challenge'].every(key=>typeof scene[key]==='string')&&scene.npcSlots.every(key=>s.actors.some(actor=>actor.key===key))));
    const matched=s.synthesis.dependencies.every(d=>satisfies(d.resource,d.need));
    const starts=s.approaches.filter(x=>Object.entries(x.requires).every(([key,value])=>s.initialConditions[key]===value));
    const canFinish=initial=>{const queue=[initial],seen=new Set();while(queue.length){const state=queue.shift(),key=JSON.stringify(state);if(seen.has(key))continue;seen.add(key);if(!state.peopleExposed&&!state.partnerWaiting)return true;for(const action of s.approaches)if(Object.entries(action.requires).every(([k,v])=>state[k]===v))queue.push({...state,...action.effects});}return false;};
    const checks=[{label:'Behoven matchar resursernas faktiska egenskaper',ok:shape&&canonical&&matched,detail:'Kapacitet, färdsätt, rörlighet och frivillighet prövas utan tabeller över färdiga par.'},{label:'Båda början och mål är härledda',ok:canonical&&starts.length>=2&&canFinish(s.initialConditions),detail:'Den cirkulära väntan och möjliga vägar till båda målen följer av de valda arbetsuppgifterna.'},{label:'Observationen följer spår, plats och hinder',ok:canonical&&sceneRefs,detail:'Spåret kommer från en faktisk resurs. Hindret påverkar en egenskap som finns på den valda platsen.'},{label:'Genomförd hjälp räknas separat',ok:canonical&&s.approaches.find(x=>x.id==='workA').effects.partnerWaiting===undefined&&s.approaches.find(x=>x.id==='workB').effects.peopleExposed===undefined,detail:'Löften, förberedelser, förbrukat material och utfört arbete har egna följder.'},{label:'Utbyte och hjälp utifrån fungerar',ok:canonical&&canFinish({...s.initialConditions,aAvailable:true})&&canFinish({...s.initialConditions,bAvailable:true})&&s.approaches.some(x=>x.id.startsWith('reserve')),detail:'Vardera parten kan börja. En kompatibel reserv kan också bryta väntan utan dubbel användning.'}];
    return {passed:checks.every(x=>x.ok),checks};
  }catch{return invalid();}
}
