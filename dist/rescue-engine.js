import {deriveCaptivity} from './rescue-captivity.js';
import {rescueCatalog} from './rescue-content.js';
import {seededRandom} from './random.js';
const clone=structuredClone;
const fixed=v=>typeof v==='string'&&v&&v!=='Slumpa';
export const rescueFamily=catalog=>catalog?.id==='rescue'&&catalog.edition===7?catalog:rescueCatalog;
export const rescueFingerprint=c=>['v3.7','rescue',...rescueFamily(c.catalog).axes.map(a=>c[a.key])].join('|');
const caps=values=>new Set(Object.values(values).flatMap(v=>[...(v.provides??[]),...Object.entries(v.properties??{}).filter(([,x])=>x).map(([k])=>k)]));
function compatible(values,possible=caps(values)){
  const facets=new Set();
  for(const v of Object.values(values)){
    if((v.requires??[]).some(k=>!possible.has(k))||v.anyOf&&!v.anyOf.some(k=>possible.has(k)))return false;
    for(const f of v.playFacets??[]){if(facets.has(f))return false;facets.add(f);}
  }
  return true;
}
const shuffled=(pool,rng)=>{const p=[...pool];for(let i=p.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[p[i],p[j]]=[p[j],p[i]];}return p;};
export function* rescueRows(options={},rng=null){
  const catalog=rescueFamily(options.catalog),pools=catalog.axes.map(a=>fixed(options[a.key])?a.options.filter(o=>o.id===options[a.key]):rng?shuffled(a.options,rng):a.options);
  function* visit(i,row,values){
    const possible=caps({...values,...Object.fromEntries(pools.slice(i).flat().map((v,k)=>['remaining'+k,v]))});
    if(!compatible(values,possible))return;
    if(i===catalog.axes.length){if(compatible(values))yield {family:'rescue',...row};return;}
    const key=catalog.axes[i].key;for(const v of pools[i])yield* visit(i+1,{...row,[key]:v.id},{...values,[key]:v});
  }
  yield* visit(0,{},{});
}
export const supportsRescue=options=>!rescueRows(options).next().done;
export function chooseRescue(options={},history=[]){
  const catalog=rescueFamily(options.catalog);
  if(catalog.axes.length!==7||new Set(catalog.axes.map(a=>a.key)).size!==7||catalog.axes.some(a=>!a.options?.length||a.options.length>30))throw Error('Räddningsförsökets byggdelar är ogiltiga.');
  const seed=String(options.seed??crypto.randomUUID()).trim();if(!seed||seed.length>120)throw Error('Fröet behöver vara 1–120 tecken.');
  const rng=seededRandom(seed),rows=rescueRows(options,rng),recent=new Set(history.slice(-30).map(x=>typeof x==='string'?x:x.fingerprint));let first=null,row=null;
  for(const r of rows){first??=r;if(options.seed||!recent.has(rescueFingerprint({...r,catalog}))){row=r;break;}}row??=first;
  if(!row)throw Error('De valda byggdelarna passar inte ihop. Byt en del eller välj Slumpa.');
  const pick=p=>p[Math.floor(rng()*p.length)],terrain=fixed(options.terrain)?options.terrain:pick(['Skog','Stad','Ruin','Kust']),theme=fixed(options.theme)?options.theme:pick(['Mysterium','Hjältedåd','Intrig']);
  const length=options.length??'Kort äventyr',danger=options.danger??'Medel',strengths=options.strengths??[];
  if(!['Skog','Stad','Ruin','Kust'].includes(terrain)||!['Mysterium','Hjältedåd','Intrig'].includes(theme)||!['Kort äventyr','Längre äventyr'].includes(length)||!['Låg','Medel','Hög'].includes(danger)||!Array.isArray(strengths)||strengths.some(x=>!['Förhandling','Smygande','Hantverk','Kunskap','Rörlighet'].includes(x)))throw Error('Välj giltiga ramar.');
  return {...row,engine:3,contentVersion:7,catalog:clone(catalog),seed,terrain,theme,length,danger,strengths:[...new Set(strengths)],type:'Öppen situation'};
}
export const rescueParts=a=>a.situation.config.catalog.axes.map(axis=>({key:axis.key,label:axis.label,value:a.situation.config[axis.key],locked:a.situation.locks.includes(axis.key),options:axis.options.map(o=>({id:o.id,label:o.label,compatible:supportsRescue({...a.situation.config,[axis.key]:o.id})}))}));
const role=(key,label,goal,resources,knowledge,limit,tags,next)=>({key,label,goal,resources,knowledge,limit,tags,next,functional:true});
const plan=(id,label,sceneKey,action,requires,effects,extra={})=>({id,label,sceneKey,siteKeys:[sceneKey],action,requires,effects,requiresCapabilities:[],success:'Beskriv hur gruppen lyckas och vad som ändras på platsen.',cost:'Låt priset följa försöket: ljud som röjer gruppen, trasig utrustning, en skuld eller en svårare väg ut.',setback:'Låt fångvaktaren eller platsen reagera, men behåll en möjlighet att dra sig undan och försöka på annat sätt.',...extra});
function values(c){return Object.fromEntries(c.catalog.axes.map(a=>[a.key,a.options.find(v=>v.id===c[a.key])]));}
function build(config){
  const v=values(config),{target,foe,barrier,asset,lair,twist,pressure}=v;
  const captivity=deriveCaptivity(target,foe);
  const motive=captivity?.motive??'[object.foe.shortSubject] '+foe.motive+'.';
  const opening=captivity?.opening??'[object.foe.subject] har rövat bort [person.witness.identification] och håller fången [site.source.at], [site.source.near]. '+target.reason;
  const goal=target.command.replaceAll('[witness]','[person.witness.short]')+'.'+(pressure.deadline?' Få ut fången '+pressure.deadline+'.':'');
  const evidence=(captivity?captivity.observedDemand+' ':'')+'[person.guide.short] såg [person.witness.short] vid liv när fången fördes bort i går. Spåren vid bakhållet visar åt vilket håll följet gick. De säger inget säkert om hur fången mår nu.';
  const path='[site.source.approach] '+barrier.rule;
  const routeLead=asset.lead;
  const aftermath=twist.fact+' '+target.need;
  const requirements={objects:{foe:{kind:'foe',requires:foe.need},counter:{kind:'counter',requires:asset.need}},groups:{},places:{
    entry:{kind:'place',requires:['rescueHome'],layout:'open'},witness:{kind:'place',requires:['rescueTrace'],layout:'open'},control:{kind:'place',requires:[...asset.location],layout:'open'},source:{kind:'place',requires:[...lair.caps,...(pressure.placeNeeds??[])],layout:'open'}
  }};
  for(const need of Object.values(requirements.places))need.requires.push('rescueDetail');
  if(foe.properties.soulBound)requirements.objects.anchor={kind:'soulVessel',requires:['soulBound','breakable']};
  const actors=[
    role('guide','Den som ber om hjälp',target.guideGoal,'en trygg plats i byn och det som behövs för en kort färd',evidence,'såg bortförandet men har inte varit inne i gömstället',['kontakter','skydd'],'försöker få någon att hjälpa till innan fler ger upp hoppet'),
    role('opponent','Den som känner en annan väg','hjälpa gruppen att nå fram till fångarna',routeLead,asset.explanation,'känner till möjligheten men har ännu inte prövat den vid det nuvarande hindret',['vägvisare','kunskap','lokalkännedom'],'visar var hjälpmedlet eller vägvisningen finns'),
    role('witness',target.role,'komma levande hem och hjälpa dem som väntar','egen kunskap och det som går att se från fångrummet','[site.source.holding] Fången har sett hur bevakningen rör sig utanför rummet.','kan inte lämna rummet utan hjälp',target.tags,'lyssnar efter vad som händer utanför och försöker hålla modet uppe')
  ];
  const conditions={peopleExposed:true,pressureActive:pressure.id!=='quiet',controlHeld:true,informationKnown:false,counterHeld:false,barrierCleared:false,anchorBroken:false,foeStopped:false,foeDistracted:false,routeReady:false,captiveFree:false,consent:false,returned:false,othersFree:twist.id!=='captives',rivalSettled:twist.id!=='rival',riftClosed:twist.id!=='seal',riftOpen:false,alarmRaised:false,usualExitBlocked:false};
  const labels={peopleExposed:'Räddningen eller hjälpen efteråt återstår',pressureActive:'Den beskrivna utvecklingen kan fortfarande fortsätta',controlHeld:'Fienden har kvar sitt grepp om gömstället',informationKnown:'Gruppen har undersökt hindret på plats',counterHeld:'Hjälpmedlet eller den andra vägen är redo att användas',barrierCleared:'Gruppen kan nå rummet där fången hålls',anchorBroken:'Föremålet som binder själen är förstört',foeStopped:'Fienden är varaktigt besegrad eller fördriven',foeDistracted:'Fienden har lockats bort från fångarnas rum',routeReady:'En användbar väg tillbaka har säkrats',captiveFree:'Den bortrövade är fri från fångvaktaren',consent:'Den räddade vill följa med på den föreslagna vägen',returned:'Den räddade är tillbaka i byn',othersFree:'De andra fångarna har också befriats',rivalSettled:'Det andra räddningsförsöket har samordnats eller stoppats',riftClosed:'Sprickan mot djupet är spärrad',riftOpen:'Något har sluppit ut ur sprickan',alarmRaised:'Bevakningen har upptäckt intrånget',usualExitBlocked:'Den vanliga utgången går inte att använda obemärkt'};
  const effects={...labels,peopleExposed:'Räddningen och den nödvändiga hjälpen är genomförda.',pressureActive:'Den planerade utvecklingen avbryts.',controlHeld:'Fienden har förlorat greppet om gömstället.'};
  const locations=[
    {key:'entry',name:'Byn',function:'Mötet med uppdragsgivaren',see:'[person.guide.short] väntar vid [site.entry.meeting]. Ett föremål från överfallet ligger på trappsteget: fångens trasiga mantelspänne.',do:'Lyssna på [person.guide.short], undersök det som hittats vid överfallet och fråga efter vägen norrut.',resistance:'Uppdragsgivaren kan berätta om bortförandet, men inte om det som hänt inne i gömstället sedan dess.',gain:evidence,change:'När den räddade kommer hem kan uppdragsgivaren hjälpa till med vila och fortsatt vård.',npcSlots:['guide'],physical:''},
    {key:'witness',name:'Bakhållet',function:'Spåret norrut',see:'På marken ligger [object.foe.trace]. Spåren fortsätter från vägen mot höjden där gömstället ligger.',do:'Följ spåren fram till gömstället och undersök ingången från skydd. '+barrier.rule,resistance:'Det går att bli upptäckt om gruppen visar sig på den öppna vägen.',gain:'Spåren visar vägen till gömstället. Först där går det att undersöka hindret.',change:'En spaning kan avslöja både den bevakade vägen och en möjlighet att gå runt den.',npcSlots:[],physical:''},
    {key:'control',name:'Omvägen',function:'Hjälpen som kan göra färden möjlig',see:'[site.control.appearance] [person.opponent.short] visar var gruppen ska leta.',do:'[object.counter.get]',resistance:'[site.control.retrieveRisk]',gain:asset.explanation,change:'När gruppen har undersökt möjligheten kan den prövas vid gömstället.',npcSlots:['opponent'],physical:''},
    {key:'source',name:'Gömstället',function:'Fångvaktaren och fångarna',see:'[site.source.approach]',do:barrier.rule+' '+foe.behavior,resistance:barrier.force,gain:'Bara för spelledaren: [site.source.holding] '+aftermath,change:'En väg in måste också kunna användas när gruppen har en befriad fånge med sig.',npcSlots:[],physical:''}
  ];
  const getLabels={ropes:'Hämta klätterutrustningen',passage:'Leta upp den bortglömda gången',dust:'Hämta det som bryter tecknet',tuning:'Hämta redskapet och pröva tonen',soulglass:'Hämta redskapet som finner själen',soulguide:'Följ spåren efter den bundna själen'};
  const plans=[
    plan('learn','Spana på ingången','witness','Följ spåren fram till gömstället. Stanna i skydd och undersök vägen till fångarnas rum. '+barrier.rule,{informationKnown:false},{informationKnown:true},{siteKeys:['witness','source']}),
    plan('get-counter',getLabels[asset.id]??'Undersök den andra möjligheten','control','[object.counter.get]',{counterHeld:false},{counterHeld:true}),
    plan('enter','Ta er fram till fången','source','[object.counter.use] '+asset.explanation,{informationKnown:true,counterHeld:true,barrierCleared:false},{barrierCleared:true,...((asset.provides.includes('crossing')||asset.provides.includes('insideWay'))&&pressure.id!=='storm'&&twist.id!=='collapse'?{routeReady:true}:{}),...(barrier.id==='soul'?{anchorBroken:true}: {})}),
    plan('escape-route','Säkra en väg tillbaka','source','[site.source.escapeWork] Prova vägen innan de befriade förs igenom.',{routeReady:false},{routeReady:true}),
    plan('divert','Dra bort fångvaktaren','source','Skapa en avledning som passar [object.foe.definite]. Låt någon föra oväsen bortom ingången medan resten håller sig undan. Försök inte föra fångarna förbi förrän det finns en verklig lucka i bevakningen.',{informationKnown:true,foeDistracted:false},{foeDistracted:true,...(barrier.forceOpens?{barrierCleared:true}: {})}),
    plan('face-foe','Bryt fiendens motstånd','source',foe.fight,{foeStopped:false,...(foe.properties.soulBound?{anchorBroken:true}: {})},{foeStopped:true,controlHeld:false,...(pressure.id==='storm'?{}:{pressureActive:false}),...(barrier.forceOpens?{barrierCleared:true,...(pressure.id!=='storm'&&twist.id!=='collapse'?{routeReady:true}:{})}: {})}),
    plan('free','Befria den bortrövade','source','Ta er fram till [person.witness.short] och öppna låset, lossa bojorna eller bryt bindningen. '+(barrier.id==='soul'?'Bindningen är bruten först när [object.anchor.definite] har förstörts.':'Fången kan berätta vad som har hänt i rummet och vem som mer behöver hjälp.'),{barrierCleared:true,captiveFree:false,...(barrier.id==='soul'?{anchorBroken:true}: {})},{captiveFree:true}),
    plan('agree','Planera flykten tillsammans','source','Låt [person.witness.short] berätta hur mycket kraft som finns kvar och vad som går att göra. Välj en väg som de befriade klarar och bestäm var ni möts om gruppen splittras.',{captiveFree:true,consent:false},{consent:true}),
    plan('return','För den räddade hem','source','Följ [person.witness.short] tillbaka till byn. Håll ihop gruppen och använd den säkrade vägen. Räddningen är genomförd först när fången verkligen har kommit undan.',{captiveFree:true,consent:true,routeReady:true,returned:false},{returned:true,pressureActive:false,...(target.id==='companion'?{peopleExposed:false}: {})})
  ];
  if(target.id!=='companion')plans.push(plan('finish','Hjälp dem som väntar','entry',target.finish,{returned:true,peopleExposed:true},{peopleExposed:false}));
  if(foe.properties.soulBound&&barrier.id!=='soul')plans.push(plan('find-anchor','Finn den bundna själen','source','Fråga [person.witness.short] om det föremål som tjänarna bär in till [site.source.anchorHiding]. Undersök gömstället och förstör [object.anchor.definite]. Fiendens kropp kan därefter dödas för gott.',{captiveFree:true,anchorBroken:false},{anchorBroken:true}));
  if(twist.id==='captives')plans.push(plan('other-captives','Befria de andra fångarna','source',twist.action,{barrierCleared:true,othersFree:false},{othersFree:true}));
  if(twist.id==='rival'||pressure.id==='mob')plans.push(plan('rivals','Samordna räddningsförsöket','entry',twist.id==='rival'?twist.action:'Prata med de anhöriga innan de går fram. Ge dem en uppgift som hjälper flykten och bestäm en signal som betyder att fångarna är ute.',{rivalSettled:false},{rivalSettled:true,...(pressure.id==='mob'?{pressureActive:false}: {})}));
  if(pressure.id==='mob')conditions.rivalSettled=false;
  if(twist.id==='seal'){
    plans.push(plan('close-rift','Spärra sprickan mot djupet','source',twist.action,{barrierCleared:true,riftClosed:false},{riftClosed:true,riftOpen:false}));
    const fight=plans.find(p=>p.id==='face-foe');fight.conditionalEffects=[{when:{riftClosed:false},effects:{riftOpen:true}}];fight.success='Om fienden dödas innan sprickan spärrats kan något slippa ut ur djupet. Spela följden där och då.';
  }
  const facts=[
    {id:'capture',text:'Den bortrövade levde när bortförandet skedde i går.',essential:true},
    {id:'direction',text:'Spåren från bakhållet leder till gömstället norr om byn.',essential:true},
    {id:'barrier',text:barrier.rule,essential:true},
    {id:'aid',text:asset.explanation,essential:false}
  ];
  if(captivity)facts.push({id:'capture-purpose',text:captivity.demandFact,essential:false});
  const clues=[
    {id:'capture-guide',factId:'capture',locationKey:'entry',channel:'ögonvittne',text:'[person.guide.short] såg fången vid liv under bortförandet i går. Uppdragsgivaren vet inte vad som har hänt inne i gömstället efteråt.'},
    {id:'direction-traces',factId:'direction',locationKey:'witness',channel:'spår',text:'[object.foe.trailSubject] fortsätter mot gömstället. De visar färdvägen, men inte hur fången mår.'},
    {id:'barrier-observation',factId:'barrier',locationKey:'source',channel:'iakttagelse',text:barrier.rule},
    {id:'aid-helper',factId:'aid',locationKey:'control',channel:'kunskap och försök',text:routeLead+' '+asset.explanation}
  ].concat(captivity?[{id:'capture-demand',factId:'capture-purpose',locationKey:'entry',channel:'ögonvittne',text:captivity.observedDemand}]:[]).map(c=>({...c,requiresFacts:[],requiresItems:[],acquire:'Undersök den angivna källan. Skilj mellan det som någon vet och det gruppen själv har sett.',setback:'Ett bakslag kan röja gruppen eller kosta tid, men spåren försvinner inte för att ett slag misslyckas.'}));
  const edge=(id,from,to,distance,description)=>({id,from,to,bidirectional:true,requiresFacts:[],requiresItems:[],action:description,gain:to==='source'?barrier.rule:to==='control'?routeLead:evidence,risk:to==='source'?'Den öppna infarten går att se från gömstället.':'Synliga spår efter gruppen kan väcka misstankar.',distance});
  const edges=[edge('home-traces','entry','witness','en kort promenad','Följ vägen från byn till bakhållet.'),edge('traces-lair','witness','source','ett par timmars färd','Följ spåren norrut till gömstället.'),edge('home-aid','entry','control','en kort omväg västerut','Följ [person.opponent.short] till platsen där hjälpen finns.'),edge('aid-lair','control','source','en stig tillbaka till spåret norrut','Ta stigen tillbaka till spåret och fortsätt mot gömstället.')];
  const threat={label:pressure.id==='quiet'?'Fångvaktarens reaktioner':pressure.label,steps:pressure.steps.map((text,phase)=>({id:'pressure-'+phase,phase,actorKey:null,trigger:pressure.trigger,triggerText:pressure.triggerTexts?.[phase]??(pressure.trigger==='time'?['När utvecklingen börjar','När faran kommer närmare','När den sista förändringen inträffar'][phase]:['När gruppen lämnar tydliga spår','När fienden får fler tecken på intrånget','När situationen trappas upp igen'][phase]),requires:['pressureActive'],consequence:text})),exposure:{requires:['peopleExposed'],consequence:'Fången är kvar tills någon faktiskt befriar personen och för hem den.'}};
  const endings=[{id:'released-danger',label:'Fången kan räddas, men något har sluppit ut',all:{riftOpen:true},text:'Sprickan mot djupet är öppen. Låt den nya faran påverka flykten och dem som stannar kvar.'},{id:'others-remain',label:'Den bortrövade är hemma, andra fångar finns kvar',all:{returned:true,othersFree:false},text:'Gruppen har fört hem [person.witness.short]. De andra fångarna behöver fortfarande hjälp.'},{id:'needs-help',label:'Fången är räddad, men hjälpen efteråt återstår',all:{returned:true,peopleExposed:true},text:target.need},{id:'secured',label:'Räddningen är genomförd',all:{peopleExposed:false},text:'[person.witness.short] är hemma. Låt de återförenade reagera på vad gruppen gjorde, och följ upp de löften som gavs under färden.'}].filter(e=>e.id==='released-danger'?twist.id==='seal':e.id==='others-remain'?twist.id==='captives':e.id==='needs-help'?target.id!=='companion':true);
  const narrative={version:1,audience:'gm',paragraphs:{opening,known:evidence,path,opportunity:routeLead+' '+asset.explanation,escape:aftermath,pressure:pressure.opening},knowledge:{guide:[{fact:'capture',certainty:'observed',time:'yesterday'},{fact:'direction',certainty:'trace',time:'after-capture'}],opponent:[{fact:'aid',certainty:'knows-use',untestedHere:true}],partyDoesNotKnow:['current-prisoner-health','interior-layout'],gm:{prisonerAlive:true,locationKey:'source'}},geography:{homeKey:'entry',traceKey:'witness',aidKey:'control',lairKey:'source',relations:edges.map(e=>({from:e.from,to:e.to,distance:e.distance}))},route:{barrierKind:barrier.id,allowedCapabilities:barrier.anyOf,chosenCapabilities:asset.provides,alternativeIsKnown:asset.id==='passage'},prisonerNpcKey:'witness'};
  if(captivity){narrative.capture=captivity.link;narrative.knowledge.guide.push({fact:'capture-purpose',certainty:'heard-demand',time:'yesterday'});}
  const s={version:3,contentVersion:7,revision:1,config:clone(config),fingerprint:rescueFingerprint(config),locks:[],generation:{mode:'seed',recent:[],freeKeys:[]},story:{id:'rescue',label:config.catalog.label,start:config.catalog.start},synthesis:{model:{family:'rescue',target:target.id,barrier:barrier.id,asset:asset.id,twist:twist.id,pressure:pressure.id,soulBound:foe.properties.soulBound},narrative,choices:Object.fromEntries(config.catalog.axes.map(a=>[a.key,config[a.key]]))},requirements,focus:{id:'rescue',kind:'person',label:target.role,subject:'[person.witness.full]',function:goal,properties:path,capabilities:[],actorKey:'witness'},cause:{id:'rescue',label:'Bortförandet',origin:opening,visible:evidence,whyNow:pressure.opening,stakes:pressure.opening,relief:goal,alternative:'Gruppen kan också finna en egen väg till fången.',rescueRisk:twist.fact},goal,actors,locations,facts,clues,edges,approaches:plans,entryKey:'entry',focusKey:'source',relation:{id:'rescue',label:'Människorna i räddningsförsöket',text:motive,offer:routeLead,connections:[{from:'guide',to:'witness',label:'Vill få hem'},{from:'opponent',to:'guide',label:'Kan visa en möjlighet'},{from:'opponent',to:'witness',label:'Vill hjälpa'}]},structure:{id:'rescue',label:'Vägen in och flykten ut',details:[['Vägen till fången',path],['En möjlighet',routeLead+' '+asset.explanation],['När fången är fri',aftermath]]},initialConditions:conditions,conditionLabels:labels,effectDescriptions:effects,threat,endings,creatures:[]};
  const scenes=locations.map(p=>({key:p.key,kind:p.key==='entry'?'entry':p.key==='source'?'focus':'site',title:'[site.'+p.key+']',read:p.see,text:p.do,clue:clues.filter(c=>c.locationKey===p.key).map(c=>c.text).join(' ')||p.gain,challenge:p.resistance,npcSlots:p.npcSlots,done:false,sessionNotes:''}));
  return {title:'Räddningen [site.source.at]',type:config.type,terrain:config.terrain,theme:config.theme,hook:opening,secret:motive,stakes:pressure.opening,reward:'Den räddade kommer hem. De som hjälpt till och de löften som gavs kan bli nya band till bygden.',situation:s,scenes};
}
export const compileRescue=config=>build(chooseRescue(config));
const canonicalFields=['story','synthesis','requirements','focus','cause','goal','actors','locations','facts','clues','edges','approaches','entryKey','focusKey','relation','structure','initialConditions','conditionLabels','effectDescriptions','threat','endings','creatures'];
export function checkRescue(a){
  try{const s=a.situation;if(s?.contentVersion!==7||s.config.family!=='rescue'||!s.config.catalog.axes.every(axis=>axis.options.some(o=>o.id===s.config[axis.key])))return {passed:false,checks:[]};
    const expected=build(chooseRescue(s.config)).situation,canonical=canonicalFields.every(k=>JSON.stringify(s[k])===JSON.stringify(expected[k]));
    const places=new Set(s.locations.map(p=>p.key)),actors=new Set(s.actors.map(p=>p.key)),refs=a.scenes.length===places.size&&new Set(a.scenes.map(p=>p.key)).size===places.size&&a.scenes.every(p=>places.has(p.key)&&p.npcSlots.every(k=>actors.has(k)))&&s.edges.every(e=>places.has(e.from)&&places.has(e.to));
    const shape=s.fingerprint===rescueFingerprint(s.config)&&s.revision>0&&Number.isInteger(s.revision)&&Array.isArray(s.locks)&&s.locks.every(k=>s.config.catalog.axes.some(a=>a.key===k))&&['seed','history'].includes(s.generation.mode)&&Array.isArray(s.generation.recent)&&Array.isArray(s.generation.freeKeys)&&s.generation.freeKeys.every(k=>s.config.catalog.axes.some(a=>a.key===k));
    const checks=[{label:'Ett sammanhängande räddningsförsök',ok:canonical&&shape,detail:'Mål, hinder, hjälp och följder kommer från samma fakta.'},{label:'Källor och platser hänger ihop',ok:refs,detail:'Ett vittnesmål gäller bortförandet. Spår visar en väg, inte fångens nuvarande tillstånd.'}];return {passed:checks.every(c=>c.ok),checks};
  }catch{return {passed:false,checks:[]};}
}
export function rescueEligibility(a,p,w){const missing=Object.entries(p.requires).filter(([k,v])=>w.conditions[k]!==v).map(([k,v])=>(v?'Behöver vara gjort: ':'Gäller redan: ')+a.situation.conditionLabels[k]);return {ready:!missing.length,missing};}
export function rescueThreatPreview(a,step,world){
  const c=world.conditions,m=a.situation.synthesis.model,changes={};let consequence=step.consequence;
  if(c.returned)return {changes:{pressureActive:false},consequence:'Den räddade är redan hemma. Den här utvecklingen påverkar inte den genomförda flykten.'};
  if(c.foeStopped&&m.pressure!=='storm')return {changes:{pressureActive:false},consequence:'Fienden är hejdad. Den planerade upptrappningen blir inte av.'};
  if(step.phase>=1&&['search','reinforcements','mob'].includes(m.pressure))changes.alarmRaised=true;
  if(step.phase===2){changes.usualExitBlocked=true;if(m.pressure==='storm'){consequence+=c.routeReady?' Gruppen har redan säkrat en väg som inte beror på den låga stigen.':' Gruppen behöver nu ordna en annan väg ut.';}}
  return {changes,consequence};
}
export function rescueConsequence(a,step,w){const saved=w?.steps?.[step.id]==='happened'?w.events.findLast(e=>e.kind==='happened'&&e.stepId===step.id):null;return saved?.consequence??rescueThreatPreview(a,step,w??{conditions:a.situation.initialConditions}).consequence;}
export function rescueEffects(a,p,w){const out={...p.effects};for(const e of p.conditionalEffects??[])if(Object.entries(e.when).every(([k,v])=>w.conditions[k]===v))Object.assign(out,e.effects);return out;}
export function rescueSceneRoles(a,scene,world){
  const roles=[...scene.npcSlots],c=world?.conditions;
  if(c&&(c.returned?scene.key==='entry':c.consent&&c.captiveFree||c.captiveFree&&scene.key==='source'))roles.push('witness');
  return [...new Set(roles)];
}
export function rescueReading(a,scene,w){
  if(!w?.events.length)return null;const c=w.conditions;
  if(scene.key==='entry'&&c.returned)return '[person.witness.short] är tillbaka i byn. '+(c.peopleExposed?'Den hjälp som behövs efter flykten återstår.':'Räddningsförsöket är genomfört.');
  if(scene.key==='source')return [c.returned?'Den bortrövade har kommit hem.':c.captiveFree?'[person.witness.short] har lämnat fångrummet.':'[site.source.approach]',c.foeStopped?'Fienden är hejdad.':c.foeDistracted?'Fångvaktaren har dragits bort från rummet.':'',c.barrierCleared?'Gruppen har öppnat en väg fram till fångarna.':'',c.alarmRaised&&!c.foeStopped?'Bevakningen känner till intrånget.':'',c.usualExitBlocked&&!c.routeReady?'Den vanliga vägen ut går inte att använda utan att bevakningen bryts eller en ny väg ordnas.':'',c.riftOpen?'Sprickan mot djupet är öppen.':''].filter(Boolean).join(' ');
  return null;
}
export const rescueRemaining=(a,w)=>w.conditions.returned?(w.conditions.peopleExposed?'Den bortrövade är hemma. Hjälpen efteråt återstår.':w.conditions.othersFree?'Räddningen är genomförd.':'Den bortrövade är hemma, men andra fångar finns kvar.'):a.situation.goal;

export function rescueConditionVisible(a,key){
  const m=a.situation.synthesis.model;
  if(key==='anchorBroken')return m.soulBound;
  if(key==='othersFree')return m.twist==='captives';
  if(key==='rivalSettled')return m.twist==='rival'||m.pressure==='mob';
  if(['riftClosed','riftOpen'].includes(key))return m.twist==='seal';
  if(['pressureActive','usualExitBlocked'].includes(key))return m.pressure!=='quiet';
  return true;
}
