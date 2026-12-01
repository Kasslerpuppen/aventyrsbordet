import {defaultCatalog,operations} from './composition-content.js';
import {chooseComposition,satisfies,compositionPlanEligibility} from './composition-rules.js';
import {compileComposition,fillTemplate} from './composition-engine.js';
import {seededRandom} from './random.js';
import {generateName} from './names.js';
import {labActivities,labTransportReserve,labEnvironments,labResistances,labObjectiveTemplates} from './axis-lab-content.js';
export {labActivities,labEnvironments,labResistances};

const clone=x=>structuredClone(x);
const upper=text=>text?text[0].toLocaleUpperCase('sv-SE')+text.slice(1):'';
const prose=text=>upper(text).replace(/([.!?]\s+)([a-zåäö])/gu,(_,p,c)=>p+c.toLocaleUpperCase('sv-SE'));
const validId=value=>typeof value==='string'&&/^[a-z][a-z0-9_-]{0,60}$/.test(value);
const textOK=value=>typeof value==='string'&&value.trim()&&value.length<=3000;
const matches=(state,requires={})=>Object.entries(requires).every(([key,value])=>state[key]===value);
const baseKeys=new Set(['peopleExposed','partnerWaiting','aAvailable','bAvailable','reserveAvailable','routeBlocked','pressureActive','deadlineActive','needSecured','aStock','bStock']);
const accessDefaults={aAccess:true,bAccess:true,releaseAAllowed:true};
const activityInfinitive=a=>fillTemplate(operations[a.task.operation].infinitive,a.task.params);

function validateResistance(r){
  if(!r||!validId(r.id)||!textOK(r.label)||!textOK(r.intro)||!textOK(r.signs)||!['actor','nature','reaction'].includes(r.kind)||!r.initial||!Array.isArray(r.actions)||!r.actions.length)throw Error('Motståndsbyggdelen är ofullständig.');
  const owned=new Set([...Object.keys(accessDefaults),...Object.keys(r.initial)]);
  for(const [key,value]of Object.entries(r.initial))if(baseKeys.has(key)||typeof value!=='boolean')throw Error('Ett motstånd får inte skriva över huvudmål eller resurser.');
  const effects=values=>{if(!values||Object.entries(values).some(([key,value])=>!owned.has(key)||baseKeys.has(key)||typeof value!=='boolean'))throw Error('Motståndet ändrar ett otillåtet världsvillkor.');};
  const requires=values=>{if(!values||Object.entries(values).some(([key,value])=>(!owned.has(key)&&!baseKeys.has(key))||typeof value!=='boolean'))throw Error('Motståndet har en okänd förutsättning.');};
  const ids=new Set();for(const a of r.actions){if(!validId(a.id)||ids.has(a.id)||!['label','action','success','cost','site'].every(key=>textOK(a[key])))throw Error('Motståndets insats är ofullständig.');ids.add(a.id);effects(a.effects);requires(a.requires);}
  if(r.clock!==null){if(!Array.isArray(r.clock)||r.clock.length<1||r.clock.length>5)throw Error('En klocka behöver uttryckliga steg.');for(const step of r.clock){if(!textOK(step.label)||!textOK(step.text))throw Error('Klockan är ofullständig.');effects(step.effects);}}
  if(r.event){if(!textOK(r.event.label)||!textOK(r.event.text))throw Error('Motståndets händelse är ofullständig.');effects(r.event.effects);requires(r.event.requires);}
  for(const reaction of r.reactions??[]){requires(reaction.when);effects(reaction.effects);if(!textOK(reaction.text))throw Error('En reaktion behöver en följdtext.');}
  return r;
}

function validateEnvironment(e){
  if(!e||!validId(e.id)||!['label','setting','helperRole','helperSite','reserveSite','protection','weatherSigns','weatherImpact'].every(key=>textOK(e[key]))||!e.vehicle||!textOK(e.vehicle.label)||!textOK(e.vehicle.definite)||!textOK(e.vehicle.track)||!Array.isArray(e.passages)||!e.passages.length)throw Error('Miljöbyggdelen är ofullständig.');
  return e;
}

export function bindEnvironment(environment,activities=labActivities){
  const e=validateEnvironment(clone(environment)),catalog=clone(defaultCatalog);
  // Slots denote functions, not names of a particular pair or story.
  const bind=r=>r.binding==='transport'?{...r,label:e.vehicle.label,mode:e.vehicle.mode,capacity:clone(e.vehicle.capacity),track:e.vehicle.track}:r;
  for(const original of activities){const a=clone(original);a.offers=a.offers.map(bind);const index=catalog.activities.findIndex(x=>x.id===a.id);if(index===-1)catalog.activities.push(a);else catalog.activities[index]=a;}
  catalog.reserves=[{...bind(clone(labTransportReserve)),owner:e.helperRole,site:e.helperSite}];
  catalog.passages=clone(e.passages);
  return catalog;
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
  const catalog=bindEnvironment(environment,activities);
  const first=options.first??'water_supply',second=options.second??'village_pump';
  const config=chooseComposition({catalog,first,second,reserve:'extra_transport',terrain:environment.terrain,seed,length:'Kort äventyr',theme:'Hjältedåd',danger:'Medel'});
  const data=compileComposition(config),s=data.situation,a=catalog.activities.find(x=>x.id===first),b=catalog.activities.find(x=>x.id===second);
  const aOffer=a.offers.find(x=>x.id===config.aOffer),bOffer=b.offers.find(x=>x.id===config.bOffer);
  const stake=a.task.stake??b.task.stake;
  if(resistance.requiresStake&&(!stake||!['people','need','atRisk','profiteer','emergency','failure'].every(key=>textOK(stake[key]))))throw Error('Det här motståndet behöver en konkret brist, drabbade och följder.');
  const rng=seededRandom(seed+'-people'),draw=items=>items[Math.floor(rng()*items.length)],used=[];
  const name=()=>{const n=generateName({style:'human',kind:'person',pick:draw,exclude:used}).name;used.push(n);return n;};
  const names={guide:name(),opponent:name(),witness:name(),antagonist:name()};
  const goalA=a.task.objective??fillTemplate(labObjectiveTemplates[a.task.operation],a.task.params),goalB=b.task.objective??fillTemplate(labObjectiveTemplates[b.task.operation],b.task.params);
  const frame={siteA:'[site.entry]',siteB:'[site.control]',resourceA:aOffer.label,resourceB:bOffer.label,vehicle:environment.vehicle.label,vehicleDefinite:environment.vehicle.definite,taskA:activityInfinitive(a),taskB:activityInfinitive(b),objectiveA:goalA,objectiveB:goalB,
    people:stake?.people??'de berörda',need:stake?.need??'hjälp',atRisk:stake?.atRisk??'de mest utsatta',profiteer:stake?.profiteer??'uppköpare',profiteerDefinite:stake?.profiteerDefinite??stake?.profiteer??'motparten',emergency:stake?.emergency??'ett begränsat nödförråd'};
  frame.antagonist=(resistance.actorRole?fillTemplate(resistance.actorRole,frame)+' ':'')+names.antagonist;
  for(const key of ['setting','protection','weatherSigns','weatherImpact'])frame[key]=fillTemplate(environment[key],frame);
  const render=t=>prose(fillTemplate(t,frame));
  const roleA=(a.proseRole??a.role.toLocaleLowerCase('sv-SE'))+' '+names.guide,roleB=(b.proseRole??b.role.toLocaleLowerCase('sv-SE'))+' '+names.opponent;
  const displayNames={guide:roleA,opponent:roleB,witness:environment.helperRole.toLocaleLowerCase('sv-SE')+' '+names.witness};
  s.experiment='environment-resistance-1';s.fingerprint+='|'+environment.id+'|'+resistance.id;
  s.goal=goalA+' '+goalB;s.story={...s.story,goalConditions:{peopleExposed:false,partnerWaiting:false}};
  s.cause.origin='[guide] behöver '+bOffer.label+' för att '+frame.taskA+'. [opponent] behöver i sin tur '+aOffer.label+' för att '+frame.taskB+'. '+aOffer.limit+' '+bOffer.limit;
  s.cause.whyNow=render(resistance.intro);s.cause.stakes=stake?.failure??s.cause.stakes;
  s.cause.visible=s.locations.find(x=>x.key==='entry').see;
  s.locations.find(x=>x.key==='entry').see+=' '+frame.setting;
  s.locations.find(x=>x.key==='reserve').name=environment.reserveSite;
  s.locations.find(x=>x.key==='witness').name=environment.helperSite;
  for(const actor of s.actors){actor.name=names[actor.key];actor.goal=actor.key==='guide'?goalA:actor.key==='opponent'?goalB:actor.goal;}
  delete s.initialConditions.deadlineActive;delete s.conditionLabels.deadlineActive;delete s.effectDescriptions.deadlineActive;
  s.initialConditions={...s.initialConditions,...accessDefaults,...clone(resistance.initial)};
  s.conditionLabels={...s.conditionLabels,aAccess:'Arbetet vid '+a.site+' kan genomföras',bAccess:'Arbetet vid '+b.site+' kan genomföras',releaseAAllowed:'Den första hjälpen kan lämna platsen',resistanceActive:'Det valda motståndet är fortfarande aktivt',weatherSecured:'Väderskydden håller',emergencyStock:'Det begränsade nödförrådet finns kvar'};
  for(const plan of s.approaches){
    if(plan.id==='releaseA')plan.requires.releaseAAllowed=true;
    if(['workA','reserveA'].includes(plan.id))plan.requires.aAccess=true;
    if(['workB','reserveB'].includes(plan.id))plan.requires.bAccess=true;
  }
  const opposition={id:resistance.id,label:resistance.label,kind:resistance.kind,intro:render(resistance.intro),signs:render(resistance.signs),actor:resistance.kind==='actor'?{name:names.antagonist,role:fillTemplate(resistance.actorRole??'motpart',frame)}:null,
    clock:resistance.clock?.map(step=>({...clone(step),text:render(step.text)}))??null,
    event:resistance.event?{...clone(resistance.event),text:render(resistance.event.text)}:null,
    reactions:(resistance.reactions??[]).map(r=>({...clone(r),text:render(r.text)}))};
  for(const action of resistance.actions){if(!s.locations.some(x=>x.key===action.site))throw Error('Motståndets insats hänvisar till en okänd plats.');s.approaches.push({id:'resistance-'+action.id,label:render(action.label),sceneKey:action.site,siteKeys:[action.site],action:render(action.action),success:render(action.success),cost:render(action.cost),setback:'Insatsen genomfördes inte. Behåll faktiska delresultat och välj en annan väg.',requires:clone(action.requires),effects:clone(action.effects),requiresCapabilities:[]});}
  s.threat={label:resistance.label,steps:[],exposure:{requires:['peopleExposed'],consequence:s.cause.stakes}};
  s.endings=s.endings.filter(x=>x.id!=='late').map(x=>({...x,text:x.id==='complete'?s.goal+' Genomförda kostnader och löften finns kvar.':x.id==='first'?goalA+' Det andra målet återstår.':goalB+' Det första målet återstår.'}));
  s.synthesis.environment={id:environment.id,vehicle:clone(environment.vehicle),passage:config.passage};
  s.synthesis.resistance={id:resistance.id,hasClock:Boolean(opposition.clock),initial:clone(resistance.initial)};
  for(const scene of data.scenes){const site=s.locations.find(x=>x.key===scene.key);scene.read=site.see;scene.text=site.do+' '+site.resistance;}
  data.title=a.label+' och '+b.label;data.hook=s.cause.origin;data.stakes=s.cause.stakes;
  const lab={schema:'axis-lab-1',baseCommit:'1cb2ab18326250dd91440faf039b8a1e84eb1ea8',seed,environment:clone(environment),resistance:opposition,adventure:data,names,displayNames,frame,objective:{first:goalA,second:goalB},stake:clone(stake??null),modules:{activities,environments,resistances}};
  const report=checkAxisLab(lab);if(!report.passed)throw Error('Provet höll inte: '+report.checks.filter(x=>!x.ok).map(x=>x.label).join(', '));
  return lab;
}

export function labText(lab,text){
  return prose(String(text??'').replace(/\[(guide|opponent|witness)\]/g,(_,key)=>lab.displayNames[key]).replace(/\[site\.([a-z]+)\]/g,(token,key)=>lab.adventure.situation.locations.find(x=>x.key===key)?.name??token));
}

export function newAxisWorld(lab){return {fingerprint:lab.adventure.situation.fingerprint,conditions:clone(lab.adventure.situation.initialConditions),stage:0,events:[]};}

function checkWorld(lab,world){
  const expected=lab.adventure.situation.initialConditions;
  if(world.fingerprint!==lab.adventure.situation.fingerprint||Object.keys(world.conditions).length!==Object.keys(expected).length||!Object.keys(expected).every(k=>typeof world.conditions[k]==='boolean')||!Number.isInteger(world.stage)||world.stage<0||world.stage>(lab.resistance.clock?.length??0)||!Array.isArray(world.events))throw Error('Världsläget hör inte till det här provet.');
}

function reactions(lab,world){
  for(const reaction of lab.resistance.reactions)if(matches(world.conditions,reaction.when)&&Object.entries(reaction.effects).some(([k,v])=>world.conditions[k]!==v)){
    Object.assign(world.conditions,reaction.effects);world.events.push({id:'event-'+(world.events.length+1),type:'reaction',text:reaction.text});
  }
}

export function axisActionEligibility(lab,world,id){
  const plan=lab.adventure.situation.approaches.find(x=>x.id===id);if(!plan)throw Error('Okänd insats.');
  return compositionPlanEligibility(lab.adventure,plan,world);
}

export function performAxisAction(lab,world,id){
  checkWorld(lab,world);const plan=lab.adventure.situation.approaches.find(x=>x.id===id),eligibility=axisActionEligibility(lab,world,id);
  if(!eligibility.ready)throw Error('Förutsättningar återstår: '+eligibility.missing.join('; '));
  const next=clone(world);Object.assign(next.conditions,plan.effects);
  next.events.push({id:'event-'+(next.events.length+1),type:'action',action:id,text:plan.success,cost:plan.cost});
  reactions(lab,next);return next;
}

export function advanceAxisResistance(lab,world){
  checkWorld(lab,world);if(!world.conditions.peopleExposed&&!world.conditions.partnerWaiting)throw Error('Båda huvudmålen är redan uppnådda.');if(!world.conditions.resistanceActive)throw Error('Motståndet har redan hanterats.');
  const next=clone(world),r=lab.resistance;
  if(r.clock){const step=r.clock[world.stage];if(!step)throw Error('Stormens sista steg är redan registrerat.');Object.assign(next.conditions,step.effects);next.stage++;next.events.push({id:'event-'+(next.events.length+1),type:'clock',text:step.text});}
  else{if(!r.event||!matches(world.conditions,r.event.requires))throw Error('Händelsens förutsättningar gäller inte.');Object.assign(next.conditions,r.event.effects);next.events.push({id:'event-'+(next.events.length+1),type:'opposition',text:r.event.text});}
  reactions(lab,next);return next;
}

export function compareAxisLab(options={}){
  const environments=options.environments??labEnvironments,resistances=options.resistances??labResistances;
  return environments.flatMap(e=>resistances.map(r=>generateAxisLab({...options,environment:e.id,resistance:r.id})));
}

export function canCompleteAxisLab(lab,conditions=lab.adventure.situation.initialConditions){
  const queue=[clone(conditions)],seen=new Set();
  while(queue.length){const state=queue.shift(),key=JSON.stringify(state);if(seen.has(key))continue;seen.add(key);if(!state.peopleExposed&&!state.partnerWaiting)return true;
    for(const action of lab.adventure.situation.approaches)if(matches(state,action.requires)){const next={...state,...action.effects};for(const r of lab.resistance.reactions)if(matches(next,r.when))Object.assign(next,r.effects);queue.push(next);}
    if(seen.size>5000)throw Error('För många tillstånd för provet.');
  }
  return false;
}

export function checkAxisLab(lab){
  try{
    const s=lab.adventure.situation,clock=lab.resistance.clock;
    const texts=[lab.adventure.hook,s.goal,lab.resistance.intro,lab.resistance.signs,...s.locations.flatMap(x=>[x.name,x.see,x.do,x.resistance]),...s.approaches.flatMap(x=>[x.action,x.success,x.cost]),...(clock??[]).map(x=>x.text)].map(x=>labText(lab,x));
    const checks=[
      {label:'Samma skelett och två oberoende mål',ok:s.story.id==='dependency'&&s.synthesis.dependencies.length===2&&s.goal===lab.objective.first+' '+lab.objective.second},
      {label:'Transport, färdväg och spår hör till miljön',ok:s.synthesis.dependencies.every(d=>satisfies(d.resource,d.need))&&s.config.catalog.passages.find(p=>p.id===s.config.passage).modes.includes(lab.environment.vehicle.mode)&&s.synthesis.observation.trace===lab.environment.vehicle.track},
      {label:'Tidsgräns finns bara hos valt motstånd',ok:s.threat.steps.length===0&&!Object.hasOwn(s.initialConditions,'deadlineActive')&&(clock?clock.length>0:clock===null)&&!texts.some(x=>/skiftbyte|gryningen|\{\{|\[site\.|\[guide\]|\[opponent\]|\[witness\]/.test(x))},
      {label:'Motståndsåtgärder uppfyller inga huvudmål',ok:s.approaches.filter(x=>x.id.startsWith('resistance-')).every(x=>!Object.keys(x.effects).some(k=>baseKeys.has(k)))},
      {label:'Det finns en fungerande väg till båda målen',ok:canCompleteAxisLab(lab)}
    ];
    return {passed:checks.every(x=>x.ok),checks};
  }catch{return {passed:false,checks:[{label:'Giltigt axelprov',ok:false}]};}
}
