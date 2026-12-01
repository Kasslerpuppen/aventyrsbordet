import {defaultCatalog,operations} from './composition-content.js';
import {chooseComposition,satisfies,compositionPlanEligibility} from './composition-rules.js';
import {compileComposition,fillTemplate} from './composition-engine.js';
import {seededRandom} from './random.js';
import {generateName} from './names.js';
import {labActivities,labTransportReserve,labEnvironments,labResistances,labObjectiveTemplates,labWorkText} from './axis-lab-content.js';
export {labActivities,labEnvironments,labResistances};

const clone=x=>structuredClone(x);
const upper=text=>text?text[0].toLocaleUpperCase('sv-SE')+text.slice(1):'';
const prose=text=>upper(text).replace(/([.!?]\s+)([a-zåäö])/gu,(_,p,c)=>p+c.toLocaleUpperCase('sv-SE'));
const validId=value=>typeof value==='string'&&/^[a-z][a-z0-9_-]{0,60}$/.test(value);
const textOK=value=>typeof value==='string'&&value.trim()&&value.length<=3000;
const matches=(state,requires={})=>Object.entries(requires).every(([key,value])=>state[key]===value);
const baseKeys=new Set(['peopleExposed','partnerWaiting','aAvailable','bAvailable','reserveAvailable','routeBlocked','pressureActive','deadlineActive','needSecured','aStock','bStock']);
const accessDefaults={aAccess:true,bAccess:true,releaseAAllowed:true};
const timeOK=value=>Number.isInteger(value)&&value>=0&&value<=600;
const activityInfinitive=a=>fillTemplate(operations[a.task.operation].infinitive,a.task.params);

function validateResistance(r){
  if(!r||!validId(r.id)||!textOK(r.label)||!textOK(r.intro)||!textOK(r.signs)||!['actor','nature','reaction'].includes(r.kind)||!r.initial||!Array.isArray(r.actions)||!r.actions.length)throw Error('Motståndsbyggdelen är ofullständig.');
  const owned=new Set([...Object.keys(accessDefaults),...Object.keys(r.initial)]);
  for(const [key,value]of Object.entries(r.initial))if(baseKeys.has(key)||typeof value!=='boolean')throw Error('Ett motstånd får inte skriva över huvudmål eller resurser.');
  const effects=values=>{if(!values||Object.entries(values).some(([key,value])=>!owned.has(key)||baseKeys.has(key)||typeof value!=='boolean'))throw Error('Motståndet ändrar ett otillåtet världsvillkor.');};
  const requires=values=>{if(!values||Object.entries(values).some(([key,value])=>(!owned.has(key)&&!baseKeys.has(key))||typeof value!=='boolean'))throw Error('Motståndet har en okänd förutsättning.');};
  const ids=new Set();for(const a of r.actions){if(!validId(a.id)||ids.has(a.id)||!['label','action','success','cost','site'].every(key=>textOK(a[key]))||!timeOK(a.minutes))throw Error('Motståndets insats är ofullständig.');ids.add(a.id);effects(a.effects);requires(a.requires);}
  if(r.clock!==null){
    if(!Array.isArray(r.clock)||r.clock.length<1||r.clock.length>5)throw Error('En klocka behöver uttryckliga steg.');
    let last=0;for(const step of r.clock){if(!textOK(step.label)||!textOK(step.text)||!timeOK(step.atMinutes)||step.atMinutes<=last)throw Error('Klockan behöver ordnade tidpunkter.');last=step.atMinutes;effects(step.effects);for(const c of step.consequences??[]){requires(c.when);effects(c.effects);if(!textOK(c.text))throw Error('En stormföljd saknar text.');}}
  }
  if(r.event){if(!textOK(r.event.label)||!textOK(r.event.text))throw Error('Motståndets händelse är ofullständig.');effects(r.event.effects);requires(r.event.requires);}
  for(const reaction of r.reactions??[]){requires(reaction.when);effects(reaction.effects);if(!textOK(reaction.text))throw Error('En reaktion behöver en följdtext.');}
  if(r.requiredFacts&&!r.requiredFacts.every(key=>/^[a-zA-Z]+$/.test(key)))throw Error('Motståndet begär ett ogiltigt fält.');
  return r;
}

function validateEnvironment(e){
  if(!e||!validId(e.id)||!['label','setting','helperRole','helperSite','reserveSite','deliveryRoute','routeDescription','approach','sideApproach','sideRisk','workProtection','routeProtection','protectionCost','routeCost','weatherSigns','workImpact','routeImpact'].every(key=>textOK(e[key]))||!e.vehicle||!textOK(e.vehicle.label)||!textOK(e.vehicle.definite)||!textOK(e.vehicle.track)||!Array.isArray(e.passages)||!e.passages.length||!timeOK(e.travelMinutes))throw Error('Miljöbyggdelen är ofullständig.');
  return e;
}

export function bindEnvironment(environment,activities=labActivities){
  const e=validateEnvironment(clone(environment)),catalog=clone(defaultCatalog);
  const bind=r=>r.binding==='transport'?{...r,label:e.vehicle.label,mode:e.vehicle.mode,capacity:clone(e.vehicle.capacity),track:e.vehicle.track}:r;
  for(const original of activities){const a=clone(original);a.offers=a.offers.map(bind);const index=catalog.activities.findIndex(x=>x.id===a.id);if(index===-1)catalog.activities.push(a);else catalog.activities[index]=a;}
  catalog.reserves=[{...bind(clone(labTransportReserve)),owner:e.helperRole,site:e.helperSite}];
  catalog.passages=clone(e.passages);return catalog;
}

export function generateAxisLab(options={}){
  const seed=String(options.seed??'vatten-1').trim();if(!seed||seed.length>100)throw Error('Fröet behöver 1–100 tecken.');
  const environments=clone(options.environments??labEnvironments),resistances=clone(options.resistances??labResistances),activities=clone(options.activities??labActivities);
  if(!environments.length||!resistances.length||environments.length>15||resistances.length>15||new Set(environments.map(x=>x.id)).size!==environments.length||new Set(resistances.map(x=>x.id)).size!==resistances.length)throw Error('Urvalet av byggdelar är ogiltigt.');
  environments.forEach(validateEnvironment);resistances.forEach(validateResistance);
  const choose=seededRandom(seed+'-axes'),pick=items=>items[Math.floor(choose()*items.length)];
  const environment=options.environment&&options.environment!=='Slumpa'?environments.find(x=>x.id===options.environment):pick(environments);
  const resistance=options.resistance&&options.resistance!=='Slumpa'?resistances.find(x=>x.id===options.resistance):pick(resistances);
  if(!environment||!resistance)throw Error('Okänd miljö eller okänt motstånd.');
  const catalog=bindEnvironment(environment,activities),first=options.first??'water_supply',second=options.second??'village_pump';
  const config=chooseComposition({catalog,first,second,reserve:'extra_transport',terrain:environment.terrain,seed,length:'Kort äventyr',theme:'Hjältedåd',danger:'Medel'});
  const data=compileComposition(config),s=data.situation,a=catalog.activities.find(x=>x.id===first),b=catalog.activities.find(x=>x.id===second);
  const aOffer=a.offers.find(x=>x.id===config.aOffer),bOffer=b.offers.find(x=>x.id===config.bOffer),stake=a.task.stake??b.task.stake;
  if(resistance.requiresStake&&(!stake||!(resistance.requiredFacts??['people','need','atRisk','failure']).every(key=>textOK(stake[key]))))throw Error('Det här motståndet behöver en konkret brist, drabbade och följder.');
  const rng=seededRandom(seed+'-people'),draw=items=>items[Math.floor(rng()*items.length)],used=[];
  const name=()=>{const n=generateName({style:'human',kind:'person',pick:draw,exclude:used}).name;used.push(n);return n;};
  const names={guide:name(),opponent:name(),witness:name(),antagonist:name()};
  const goalA=a.task.objective??fillTemplate(labObjectiveTemplates[a.task.operation],a.task.params),goalB=b.task.objective??fillTemplate(labObjectiveTemplates[b.task.operation],b.task.params);
  const displayNames={guide:(a.proseRole??a.role.toLocaleLowerCase('sv-SE'))+' '+names.guide,opponent:(b.proseRole??b.role.toLocaleLowerCase('sv-SE'))+' '+names.opponent,witness:(environment.helperProseRole??environment.helperRole.toLocaleLowerCase('sv-SE'))+' '+names.witness};
  const frame={...Object.fromEntries(Object.entries(stake??{}).filter(([,v])=>typeof v==='string')),siteA:'[site.entry]',siteB:'[site.control]',helper:'[witness]',resourceA:aOffer.label,resourceB:bOffer.label,vehicle:environment.vehicle.label,vehicleDefinite:environment.vehicle.definite,taskA:activityInfinitive(a),taskB:activityInfinitive(b),objectiveA:goalA,objectiveB:goalB};
  for(const key of ['setting','approach','sideApproach','sideRisk','weatherSigns','workImpact','routeImpact','workProtection','routeProtection','protectionCost','routeCost'])frame[key]=fillTemplate(environment[key],frame);
  frame.antagonist=(resistance.actorRole?fillTemplate(resistance.actorRole,frame)+' ':'')+names.antagonist;
  const render=t=>prose(fillTemplate(t,frame));
  s.experiment='environment-resistance-2';s.fingerprint+='|lab2|'+environment.id+'|'+resistance.id;
  s.goal=goalA+' '+goalB;s.story={...s.story,goalConditions:{peopleExposed:false,partnerWaiting:false}};
  s.cause.origin='[guide] behöver '+bOffer.label+' för att '+frame.taskA+'. '+aOffer.limit+' [opponent] behöver '+aOffer.label+' för att '+frame.taskB+'. '+bOffer.limit;
  s.cause.whyNow=render(resistance.intro);s.cause.stakes=stake?.failure??s.cause.stakes;
  const site=key=>s.locations.find(x=>x.key===key);
  site('entry').see=a.local+' '+frame.setting;site('control').see=b.local;
  site('entry').do='Tala med [guide] och undersök det som hindrar arbetet.';
  site('control').do='Tala med [opponent] och undersök det som hindrar arbetet.';
  site('reserve').name=environment.reserveSite;site('witness').name=environment.helperSite;
  site('witness').see=upper(environment.vehicle.track)+' leder mot [site.reserve]. [witness] pekar ut platsen där '+environment.vehicle.definite+' väntar.';
  site('witness').do='Be [witness] låna ut '+environment.vehicle.definite+' och följa med som förare.';
  site('witness').gain=environment.vehicle.label+' och en förare.';
  site('reserve').see=upper(environment.vehicle.label)+' väntar här. '+labTransportReserve.limit;
  site('reserve').do='Hämta transporten när vägen från [site.source] är öppen och ägaren gått med på lånet.';
  site('reserve').gain=upper(environment.vehicle.label)+' och en förare.';site('reserve').resistance=labTransportReserve.terms;
  site('source').gain=site('source').gain.replace(/(\S) En annan/u,'$1. En annan');
  for(const detail of resistance.siteDetails??[]){const place=site(detail.site);if(!place)throw Error('Motståndet saknar en spelbar plats.');for(const key of ['see','do','resistance'])if(detail[key])place[key]+=' '+render(detail[key]);}
  s.cause.visible=site('entry').see;
  for(const actor of s.actors){actor.name=names[actor.key];actor.goal=actor.key==='guide'?goalA:actor.key==='opponent'?goalB:actor.goal;}
  delete s.initialConditions.deadlineActive;delete s.conditionLabels.deadlineActive;delete s.effectDescriptions.deadlineActive;
  s.initialConditions={...s.initialConditions,...accessDefaults,...clone(resistance.initial)};
  s.conditionLabels={...s.conditionLabels,peopleExposed:goalA,partnerWaiting:goalB,aAccess:'Lasten kan hämtas och föras fram',bAccess:'Arbetsplatsen kan användas',releaseAAllowed:'Byborna släpper fram hjälpen',resistanceActive:'Motståndet är aktivt',workProtected:'Arbetsplatsen har väderskydd',routeProtected:'En skyddad färdväg är ordnad',reliefDelivered:'Den första hjälpen har nått de utsatta'};
  const renderWork=(p,activity,own,provider,pending,available)=>{
    const text=labWorkText[activity.task.operation];if(!text){p.minutes=activity.task.minutes??30;return;}
    const values={...activity.task.params,provider,ownResource:own.label,stock:activity.task.stock??'Inget förbrukningsmaterial'};
    p.action=prose(fillTemplate(text.action,values));p.success=prose(fillTemplate(text.success,values));p.cost=prose(fillTemplate(text.cost,values));
    p.minutes=(activity.task.minutes??30)+(activity.task.operation==='deliver'?environment.travelMinutes:0);
    p.requires[pending]=true;p.effects[available]=true;
  };
  for(const p of s.approaches){
    const suffix=p.id.endsWith('A')?'A':'B',activity=suffix==='A'?a:b,own=suffix==='A'?aOffer:bOffer;
    if(p.id==='releaseA')p.requires.releaseAAllowed=true;
    if(['releaseA','releaseB'].includes(p.id)&&own.release){const f={...frame,owner:suffix==='A'?'[guide]':'[opponent]',ownerSite:suffix==='A'?'[site.entry]':'[site.control]',resource:own.label};for(const key of ['label','action','success','cost'])p[key]=prose(fillTemplate(own.release[key],f));p.minutes=own.release.minutes;}
    else if(['workA','workB','reserveA','reserveB'].includes(p.id)){
      const provider=p.id.startsWith('reserve')?environment.vehicle.label+' med [witness]':(suffix==='A'?bOffer.label+' från [opponent]':aOffer.label+' från [guide]');
      renderWork(p,activity,own,provider,suffix==='A'?'peopleExposed':'partnerWaiting',suffix==='A'?'aAvailable':'bAvailable');
      if(p.id.startsWith('reserve')){p.action='Avtala med [witness]. '+labTransportReserve.terms+' '+p.action;p.cost=labTransportReserve.terms;p.minutes+=15;}
    }else if(p.id==='clear'){p.minutes=45;p.success='Passagen är öppen för '+environment.vehicle.definite+'.';p.cost='Två personer arbetar med redskapen vid passagen.';}
    else if(p.id==='detour'){p.minutes=60;p.action=catalog.passages[0].detour;p.success='Omvägen är öppen för '+environment.vehicle.definite+'.';p.cost='Gruppen röjer och provar omvägen tillsammans med [witness].';}
    p.minutes??=15;
    if(['workA','reserveA'].includes(p.id))p.requires.aAccess=true;
    if(['workB','reserveB'].includes(p.id))p.requires.bAccess=true;
  }
  // Alternatives bind to a declared functional output, never a named partner.
  for(const [suffix,activity,other,otherSite] of [['A',a,b,'control'],['B',b,a,'entry']]){
    const alt=activity.task.alternative;if(!alt)continue;
    if(!activity.task.fulfills||activity.task.fulfills!==alt.requiresOutput)throw Error('En alternativ metod måste uppfylla samma behov.');
    if(!other.task.outputs?.includes(alt.requiresOutput))continue;
    const f={...frame,providerSite:'[site.'+otherSite+']'},pending=suffix==='A'?'peopleExposed':'partnerWaiting',otherPending=suffix==='A'?'partnerWaiting':'peopleExposed';
    const p={id:'local'+suffix,sceneKey:otherSite,siteKeys:[otherSite],requires:{[pending]:true,[otherPending]:false,[otherSite==='control'?'bAccess':'aAccess']:true},effects:{[pending]:false,[suffix==='A'?'aAvailable':'bAvailable']:true,pressureActive:false},minutes:alt.minutes,requiresCapabilities:[]};
    for(const key of ['label','action','success','cost'])p[key]=prose(fillTemplate(alt[key],f));s.approaches.push(p);
  }
  const renderConsequence=c=>({...clone(c),text:render(c.text)});
  const opposition={id:resistance.id,label:resistance.label,kind:resistance.kind,intro:render(resistance.intro),signs:render(resistance.signs),details:resistance.details?render(resistance.details):'',actor:resistance.kind==='actor'?{name:names.antagonist,role:fillTemplate(resistance.actorRole??'motpart',frame)}:null,
    clock:resistance.clock?.map(step=>({...clone(step),text:render(step.text),consequences:(step.consequences??[]).map(renderConsequence)}))??null,
    event:resistance.event?{...clone(resistance.event),text:render(resistance.event.text)}:null,reactions:(resistance.reactions??[]).map(renderConsequence)};
  for(const action of resistance.actions){if(!site(action.site))throw Error('Motståndets insats hänvisar till en okänd plats.');s.approaches.push({id:'resistance-'+action.id,label:render(action.label),sceneKey:action.site,siteKeys:[action.site],action:render(action.action),success:render(action.success),cost:render(action.cost),setback:'Insatsen avbryts. Notera tiden och det som blev gjort.',requires:clone(action.requires),effects:clone(action.effects),minutes:action.minutes,requiresCapabilities:[]});}
  s.threat={label:resistance.label,steps:[],exposure:{requires:['peopleExposed'],consequence:s.cause.stakes}};
  s.endings=s.endings.filter(x=>x.id!=='late').map(x=>({...x,text:x.id==='complete'?s.goal:x.id==='first'?goalA+' Återstår: '+goalB:goalB+' Återstår: '+goalA}));
  s.synthesis.environment={id:environment.id,vehicle:clone(environment.vehicle),passage:config.passage};s.synthesis.resistance={id:resistance.id,hasClock:Boolean(opposition.clock),initial:clone(resistance.initial)};
  for(const scene of data.scenes){const place=site(scene.key);scene.read=place.see;scene.text=place.do+' '+place.resistance;}
  data.title=a.label+' och '+b.label;data.hook=s.cause.origin;data.stakes=s.cause.stakes;
  const lab={schema:'axis-lab-2',baseCommit:'1cb2ab18326250dd91440faf039b8a1e84eb1ea8',seed,environment:clone(environment),resistance:opposition,adventure:data,names,displayNames,frame,objective:{first:goalA,second:goalB},stake:clone(stake??null),modules:{activities,environments,resistances}};
  const report=checkAxisLab(lab);if(!report.passed)throw Error('Provet höll inte: '+report.checks.filter(x=>!x.ok).map(x=>x.label).join(', '));return lab;
}

export function labText(lab,text){return prose(String(text??'').replace(/\[(guide|opponent|witness)\]/g,(_,key)=>lab.displayNames[key]).replace(/\[site\.([a-z]+)\]/g,(token,key)=>lab.adventure.situation.locations.find(x=>x.key===key)?.name??token));}
export function newAxisWorld(lab){return {fingerprint:lab.adventure.situation.fingerprint,conditions:clone(lab.adventure.situation.initialConditions),stage:0,elapsedMinutes:0,events:[]};}
function checkWorld(lab,world){
  const expected=lab.adventure.situation.initialConditions;
  if(world.fingerprint!==lab.adventure.situation.fingerprint||Object.keys(world.conditions).length!==Object.keys(expected).length||!Object.keys(expected).every(k=>typeof world.conditions[k]==='boolean')||!Number.isInteger(world.stage)||world.stage<0||world.stage>(lab.resistance.clock?.length??0)||!Number.isInteger(world.elapsedMinutes)||world.elapsedMinutes<0||!Array.isArray(world.events)||world.stage!==(lab.resistance.clock??[]).filter(step=>step.atMinutes<=world.elapsedMinutes).length||(!lab.resistance.clock&&world.elapsedMinutes!==0))throw Error('Världsläget hör inte till det här provet.');
}
function log(world,event){world.events.push({id:'event-'+(world.events.length+1),atMinutes:world.elapsedMinutes,...event});}
function reactions(lab,world){for(const r of lab.resistance.reactions)if(matches(world.conditions,r.when)&&Object.entries(r.effects).some(([k,v])=>world.conditions[k]!==v)){Object.assign(world.conditions,r.effects);log(world,{type:'reaction',text:r.text});}}
function tick(lab,world,minutes){
  if(!lab.resistance.clock)return;
  const target=world.elapsedMinutes+minutes;
  while(world.stage<lab.resistance.clock.length&&lab.resistance.clock[world.stage].atMinutes<=target){
    const step=lab.resistance.clock[world.stage++];world.elapsedMinutes=step.atMinutes;Object.assign(world.conditions,step.effects);
    const consequences=step.consequences.filter(c=>matches(world.conditions,c.when));for(const c of consequences)Object.assign(world.conditions,c.effects);
    log(world,{type:'clock',text:step.text+' '+consequences.map(c=>c.text).join(' ')});reactions(lab,world);
  }
  world.elapsedMinutes=target;
}
export function axisActionEligibility(lab,world,id,minutes){
  checkWorld(lab,world);const p=lab.adventure.situation.approaches.find(x=>x.id===id);if(!p)throw Error('Okänd insats.');
  const base=compositionPlanEligibility(lab.adventure,p,world);if(!base.ready)return base;
  const duration=minutes??p.minutes;if(!timeOK(duration))throw Error('Tiden behöver vara 0–600 hela minuter.');
  const forecast=clone(world);tick(lab,forecast,duration);
  const closed=Object.keys(accessDefaults).filter(key=>p.requires[key]===true&&!forecast.conditions[key]);
  return closed.length?{ready:false,missing:['Insatsen hinner inte bli klar innan stormen stoppar den. Ordna skydd eller en annan metod.']}:base;
}
export function performAxisAction(lab,world,id,{minutes}={}){
  const p=lab.adventure.situation.approaches.find(x=>x.id===id),eligibility=axisActionEligibility(lab,world,id,minutes);
  if(!eligibility.ready)throw Error('Förutsättningar återstår: '+eligibility.missing.join('; '));
  const next=clone(world);tick(lab,next,minutes??p.minutes);Object.assign(next.conditions,p.effects);
  log(next,{type:'action',action:id,text:p.success,cost:p.cost});reactions(lab,next);return next;
}
export function advanceAxisResistance(lab,world,minutes){
  checkWorld(lab,world);if(!world.conditions.peopleExposed&&!world.conditions.partnerWaiting)throw Error('Båda huvudmålen är redan uppnådda.');const next=clone(world),r=lab.resistance;
  if(r.clock){const duration=minutes??((r.clock[world.stage]?.atMinutes??world.elapsedMinutes+15)-world.elapsedMinutes);if(!timeOK(duration)||duration===0)throw Error('Ange 1–600 minuter.');tick(lab,next,duration);}
  else{if(!world.conditions.resistanceActive||!r.event||!matches(world.conditions,r.event.requires))throw Error('Händelsens förutsättningar gäller inte.');Object.assign(next.conditions,r.event.effects);log(next,{type:'opposition',text:r.event.text});reactions(lab,next);}
  return next;
}
export function compareAxisLab(options={}){return (options.environments??labEnvironments).flatMap(e=>(options.resistances??labResistances).map(r=>generateAxisLab({...options,environment:e.id,resistance:r.id})));}
export function canCompleteAxisLab(lab,conditions=lab.adventure.situation.initialConditions){
  const queue=[clone(conditions)],seen=new Set();while(queue.length){const state=queue.shift(),key=JSON.stringify(state);if(seen.has(key))continue;seen.add(key);if(!state.peopleExposed&&!state.partnerWaiting)return true;
    for(const a of lab.adventure.situation.approaches)if(matches(state,a.requires)){const next={...state,...a.effects};for(const r of lab.resistance.reactions)if(matches(next,r.when))Object.assign(next,r.effects);queue.push(next);}if(seen.size>5000)throw Error('För många tillstånd för provet.');
  }return false;
}
export function checkAxisLab(lab){
  try{const s=lab.adventure.situation,clock=lab.resistance.clock;
    const texts=[lab.adventure.hook,s.goal,lab.resistance.intro,lab.resistance.signs,lab.resistance.details,...s.locations.flatMap(x=>[x.name,x.see,x.do,x.resistance,x.gain]),...s.approaches.flatMap(x=>[x.action,x.success,x.cost]),...(clock??[]).flatMap(x=>[x.text,...x.consequences.map(c=>c.text)])].map(x=>labText(lab,x));
    const checks=[
      {label:'Samma skelett och två oberoende mål',ok:s.story.id==='dependency'&&s.synthesis.dependencies.length===2&&s.goal===lab.objective.first+' '+lab.objective.second},
      {label:'Transport, färdväg och spår hör till miljön',ok:s.synthesis.dependencies.every(d=>satisfies(d.resource,d.need))&&s.config.catalog.passages.find(p=>p.id===s.config.passage).modes.includes(lab.environment.vehicle.mode)&&s.synthesis.observation.trace===lab.environment.vehicle.track},
      {label:'Tidsgräns finns bara hos valt motstånd',ok:s.threat.steps.length===0&&!Object.hasOwn(s.initialConditions,'deadlineActive')&&(clock?clock.every(c=>c.atMinutes>0):clock===null)&&!texts.some(x=>/skiftbyte|gryningen|\{\{|\[site\.|\[guide\]|\[opponent\]|\[witness\]/.test(x))},
      {label:'Motståndsåtgärder uppfyller inga huvudmål',ok:s.approaches.filter(x=>x.id.startsWith('resistance-')).every(x=>!Object.keys(x.effects).some(k=>baseKeys.has(k)))},
      {label:'Det finns en fungerande väg till båda målen',ok:canCompleteAxisLab(lab)},
      {label:'Insatser har angiven tidsåtgång',ok:s.approaches.every(p=>timeOK(p.minutes))}
    ];return {passed:checks.every(x=>x.ok),checks};
  }catch{return {passed:false,checks:[{label:'Giltigt axelprov',ok:false}]};}
}
