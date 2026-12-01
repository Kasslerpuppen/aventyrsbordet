import {labResistances,generateAxisLab} from './axis-lab-engine.js';
import {wildEnvironments,disappearanceCauses,missingPersonSkeleton,wildResistanceBindings} from './wild-lab-content.js';
import {newAxisWorld,axisActionEligibility,performAxisAction,advanceAxisResistance,labGoalReached} from './lab-world.js';
import {seededRandom} from './random.js';
import {generateName} from './names.js';
import {fillTemplate} from './composition-engine.js';
export {wildEnvironments,disappearanceCauses,newAxisWorld,axisActionEligibility,performAxisAction,advanceAxisResistance,labGoalReached};

const clone=x=>structuredClone(x),upper=s=>s?s[0].toLocaleUpperCase('sv-SE')+s.slice(1):'';
const prose=s=>upper(s).replace(/([.!?]\s+)([a-zåäö])/gu,(_,p,c)=>p+c.toLocaleUpperCase('sv-SE'));
const matches=(state,requires={})=>Object.entries(requires).every(([key,v])=>state[key]===v);
const textOK=s=>typeof s==='string'&&s.trim()&&s.length<=5000;
const idOK=s=>typeof s==='string'&&/^[a-z][a-z0-9_-]{0,60}$/.test(s);
const timeOK=n=>Number.isInteger(n)&&n>=0&&n<=600;
const definitionKeys=['label','action','success','cost'];
const forbidden=new Set(['peopleExposed','partnerWaiting','routeKnown','personFree','proofKnown','causeDanger']);

function validatePools(environments,causes,resistances,bindings){
  for(const pool of [environments,causes,resistances,bindings])if(!Array.isArray(pool)||!pool.length||pool.length>20||new Set(pool.map(x=>x.id)).size!==pool.length||pool.some(x=>!idOK(x.id)))throw Error('Urvalet av byggdelar är ogiltigt.');
  for(const e of environments)if(!['wildLabel','entry','outlook','refuge','safe','landscape','entryView','trace','witness','overlook','passage','approach','position','alternate','alternateRisk','refugeView','workImpact','routeImpact','protectReturn','protectRoute','protectionCost','routeCost','weatherSigns','proofJourney'].every(k=>textOK(e[k]))||!['approachMinutes','alternateMinutes','returnMinutes'].every(k=>timeOK(e[k])))throw Error('Miljön saknar en spelbar plats eller färdväg.');
  for(const c of causes)if(typeof c.magic!=='boolean'||!['label','departure','sign','truth','rule','targetWish','aftermath'].every(k=>textOK(c[k]))||!Array.isArray(c.actions)||c.actions.length<2||new Set(c.actions.map(x=>x.id)).size!==c.actions.length||c.actions.some(a=>!idOK(a.id)||typeof a.leavesDanger!=='boolean'||!definitionKeys.every(k=>textOK(a[k]))||!timeOK(a.minutes)||Object.hasOwn(a,'effects')))throw Error('Orsaken behöver en regel och minst två ingrepp. Målföljder ägs av skelettet.');
  for(const r of resistances){
    const owned=new Set(['aAccess','bAccess','releaseAAllowed',...Object.keys(r.initial??{})]);
    const validEffects=effects=>effects&&Object.entries(effects).every(([k,v])=>owned.has(k)&&!forbidden.has(k)&&typeof v==='boolean');
    const validRequires=requires=>requires&&Object.entries(requires).every(([k,v])=>(owned.has(k)||forbidden.has(k))&&typeof v==='boolean');
    if(!['actor','nature','reaction'].includes(r.kind)||!validEffects(r.initial)||!Array.isArray(r.actions)||!r.actions.length)throw Error('Motståndet får inte skriva över upptäckt, frigörelse eller räddning.');
    for(const a of r.actions)if(!idOK(a.id)||!validEffects(a.effects)||!validRequires(a.requires)||!timeOK(a.minutes))throw Error('Motståndets följder är ogiltiga.');
    if(r.clock!==null){if(!Array.isArray(r.clock)||!r.clock.length)throw Error('En klocka behöver uttryckliga tidpunkter.');let last=0;for(const step of r.clock){if(!timeOK(step.atMinutes)||step.atMinutes<=last||!validEffects(step.effects))throw Error('Klockans ordning eller följder är ogiltiga.');last=step.atMinutes;for(const c of step.consequences??[])if(!validRequires(c.when)||!validEffects(c.effects))throw Error('En väderföljd ändrar fel villkor.');}}
    if(r.event&&(!validEffects(r.event.effects)||!validRequires(r.event.requires)))throw Error('Händelsens följder är ogiltiga.');
    for(const reaction of r.reactions??[])if(!validEffects(reaction.effects)||!validRequires(reaction.when))throw Error('En motståndsreaktion ändrar ett huvudmål.');
    const b=bindings.find(x=>x.id===r.id);if(!b||!['label','intro','signs','details'].every(k=>textOK(b[k]))||r.actions.some(a=>!b.actions?.[a.id]||!definitionKeys.every(k=>textOK(b.actions[a.id][k]))))throw Error('Motståndet saknar textbindningar.');
  }
}

export function wildText(lab,text){
  const names={...lab.names,...lab.displayNames};return prose(String(text??'').replace(/\[([a-z]+)\]/g,(token,key)=>names[key]??token).replace(/\[site\.([a-z]+)\]/g,(token,key)=>lab.adventure.situation.locations.find(p=>p.key===key)?.proseName??lab.adventure.situation.locations.find(p=>p.key===key)?.name??token));
}
export function generateWildLab(options={}){
  if(options.skeleton==='dependency')return generateAxisLab(options);
  if(options.skeleton&&!['missing_person','Slumpa'].includes(options.skeleton))throw Error('Okänt skelett.');
  const seed=String(options.seed??'skugga-1').trim();if(!seed||seed.length>100)throw Error('Fröet behöver 1–100 tecken.');
  const environments=clone(options.environments??wildEnvironments),causes=clone(options.causes??disappearanceCauses),resistances=clone(options.resistances??labResistances),bindings=clone(options.bindings??wildResistanceBindings);
  validatePools(environments,causes,resistances,bindings);
  const rng=seededRandom(seed+'-wild-axes'),pick=(pool,id)=>id&&id!=='Slumpa'?pool.find(x=>x.id===id):pool[Math.floor(rng()*pool.length)];
  const e=pick(environments,options.environment),cause=pick(causes,options.cause),r=pick(resistances,options.resistance);if(!e||!cause||!r)throw Error('Okänd miljö, orsak eller motstånd.');
  const binding=bindings.find(x=>x.id===r.id),skeleton=clone(missingPersonSkeleton),nameRng=seededRandom(seed+'-wild-people'),used=[];
  const name=()=>{const n=generateName({style:'human',kind:'person',pick:items=>items[Math.floor(nameRng()*items.length)],exclude:used}).name;used.push(n);return n;};
  const names={target:name(),sibling:name(),witness:name(),antagonist:name()};
  const frame={...names,entry:'[site.entry]',outlook:'[site.outlook]',refuge:'[site.refuge]',safe:'[site.safe]',approach:e.approach,position:e.position,landscape:e.landscape,weatherSigns:e.weatherSigns};
  for(const key of ['trace','alternate','alternateRisk','workImpact','routeImpact','protectReturn','protectRoute','protectionCost','routeCost','proofJourney'])frame[key]=fillTemplate(e[key],frame);
  frame.witnessClue=fillTemplate(e.witness,frame);frame.overlookClue=fillTemplate(e.overlook,frame);
  if(binding.role)frame.antagonist=binding.role+' '+names.antagonist;
  const render=t=>prose(fillTemplate(t,frame));
  const conditions={...skeleton.initial,...clone(r.initial)};
  const location=(key,name,see,action,resistance)=>({key,name,proseName:e.proseNames?.[key]??name,see,do:action,resistance});
  const locations=[
    location('entry',e.entry,render(e.entryView)+' '+render(cause.sign),'Följ spåren, prata med de närstående eller sök en utsiktspunkt.','Spåren är tydliga nog att följa. Ingen avgörande uppgift kräver ett lyckat slag.'),
    location('outlook',e.outlook,render(e.landscape),render(e.witness)+' '+render(e.overlook),'Här finns två oberoende sätt att peka ut platsen.'),
    location('passage',e.passage,render(e.landscape),render(e.alternate),render(e.alternateRisk)),
    location('refuge',e.refuge,render(e.refugeView),render(cause.targetWish),render(cause.rule)),
    location('safe',e.safe,'Här kan gruppen vila och lämna över en räddad person till de närstående.','Ordna mottagande, hjälp och besked om det som finns kvar vid ruinen.','Här finns mat, filtar och hjälp från de närstående.')
  ];
  const plan=(a,id=a.id)=>{const p={id,sceneKey:a.site,siteKeys:[a.site],requires:clone(a.requires??{}),effects:clone(a.effects??{}),minutes:a.minutes??e[a.minutesFrom],requiresCapabilities:[]};for(const key of definitionKeys)p[key]=render(a[key]);return p;};
  const approaches=skeleton.actions.map(a=>plan(a));
  approaches.push(plan({id:'guide',label:'Låt vittnet hjälpa till att säkra omvägen',site:'outlook',minutes:30,requires:{releaseAAllowed:true,routeProtected:false},effects:{routeKnown:true,routeProtected:true,aAccess:true},action:'Be {{witness}} följa med och visa vägen. {{alternate}}',success:'Vittnet har hjälpt gruppen att förbereda en skyddad väg in.',cost:'Vittnet följer med och riskerar samma faror som gruppen. {{alternateRisk}}'}));
  for(const a of cause.actions)approaches.push(plan({...a,site:'refuge',requires:{partnerWaiting:false,personFree:false},effects:{personFree:true,causeDanger:a.leavesDanger}},'cause-'+a.id));
  const textStep=(step,i)=>{const b=binding.clock?.[i];if(!b)throw Error('En klocka saknar textbindning.');return {...clone(step),label:render(b.label),text:render(b.text),consequences:(step.consequences??[]).map((c,n)=>({...clone(c),text:render(b.consequences[n])}))};};
  const resistance={id:r.id,label:render(binding.label),kind:r.kind,intro:render(binding.intro),signs:render(binding.signs),details:render(binding.details),clock:r.clock?.map(textStep)??null,event:r.event?{...clone(r.event),label:render(binding.event.label),text:render(binding.event.text)}:null,reactions:(r.reactions??[]).map((reaction,i)=>({...clone(reaction),text:render(binding.reactions[i])}))};
  for(const a of r.actions){const b=binding.actions[a.id];approaches.push(plan({...a,...Object.fromEntries(definitionKeys.map(key=>[key,b[key]])),site:b.site??'passage',requires:{...a.requires,...(b.requires??{})}},'resistance-'+a.id));}
  // The chosen opposition is physically present, rather than only in a sidebar.
  const oppositionSite=r.kind==='reaction'?'entry':'passage';locations.find(p=>p.key===oppositionSite).see+=' '+resistance.intro+' '+resistance.signs;
  const goal=render(skeleton.goal),fingerprint=['wild-v1',skeleton.id,e.id,cause.id,r.id,seed].join('|');
  const s={story:{id:skeleton.id,label:skeleton.label,goalConditions:clone(skeleton.goals)},goal,fingerprint,initialConditions:conditions,conditionLabels:{peopleExposed:'Personen behöver komma i säkerhet',partnerWaiting:'Personen behöver hittas',routeKnown:'Vägen till platsen är känd',personFree:'Personen kan lämna bindningen eller hindret',causeDanger:'Faran finns kvar på platsen',proofKnown:'Ett färskt livstecken finns',aAccess:'En väg in är öppen',bAccess:'Återvägen är öppen',releaseAAllowed:'Vittnet kan följa med',workProtected:'Återvägen är förberedd för ovädret',routeProtected:'En skyddad väg in är förberedd',reliefDelivered:'Livstecknet har nått de närstående',resistanceActive:'Motståndet kan fortfarande ingripa'},approaches,locations};
  const lab={schema:'wild-lab-1',baseCommit:'1cb2ab18326250dd91440faf039b8a1e84eb1ea8',seed,environment:clone(e),cause:{...clone(cause),departure:render(cause.departure),truth:render(cause.truth),rule:render(cause.rule),targetWish:render(cause.targetWish),aftermath:render(cause.aftermath)},resistance,names,displayNames:{},accessKeys:['aAccess','bAccess','releaseAAllowed'],adventure:{title:render(cause.label)+' · '+e.wildLabel,hook:render(skeleton.start),stakes:render(cause.departure),situation:s},modules:{environments,causes,resistances,bindings},pressureRules:{initial:clone(r.initial),actions:r.actions.map(a=>({id:a.id,requires:clone(a.requires),effects:clone(a.effects)})),clock:clone(r.clock)}};
  const report=checkWildLab(lab);if(!report.passed)throw Error('Äventyrsprovet höll inte: '+report.checks.filter(x=>!x.ok).map(x=>x.label).join(', '));return lab;
}
export function compareWildLab(options={}){return (options.environments??wildEnvironments).flatMap(e=>(options.causes??disappearanceCauses).flatMap(c=>(options.resistances??labResistances).map(r=>generateWildLab({...options,skeleton:'missing_person',environment:e.id,cause:c.id,resistance:r.id}))));}
export function canCompleteWildLab(lab,world=newAxisWorld(lab)){
  const queue=[world],seen=new Set(),last=lab.resistance.clock?.at(-1)?.atMinutes??0;
  while(queue.length){const current=queue.shift(),key=JSON.stringify([current.conditions,current.stage,Math.min(current.elapsedMinutes,last)]);if(seen.has(key))continue;seen.add(key);if(labGoalReached(lab,current.conditions))return true;
    for(const action of lab.adventure.situation.approaches)if(axisActionEligibility(lab,current,action.id).ready)queue.push(performAxisAction(lab,current,action.id));
    if(seen.size>6000)throw Error('För många tillstånd för äventyrsprovet.');
  }return false;
}
export function checkWildLab(lab){
  try{const s=lab.adventure.situation,labels=s.conditionLabels,initial=s.initialConditions;
    const texts=[lab.adventure.hook,s.goal,lab.cause.truth,lab.cause.rule,lab.cause.targetWish,lab.cause.aftermath,lab.resistance.intro,lab.resistance.signs,lab.resistance.details,...s.locations.flatMap(p=>[p.see,p.do,p.resistance]),...s.approaches.flatMap(p=>definitionKeys.map(k=>p[k])),...(lab.resistance.clock??[]).flatMap(c=>[c.text,...c.consequences.map(n=>n.text)])].map(t=>wildText(lab,t));
    const checks=[
      {label:'Hitta, frigöra och rädda har skilda följder',ok:initial.peopleExposed&&initial.partnerWaiting&&!initial.personFree&&s.approaches.filter(a=>a.effects.peopleExposed===false).every(a=>a.requires.personFree&&a.requires.partnerWaiting===false)},
      {label:'Tre oberoende ledtrådar visar samma plats',ok:['track','witness','overlook'].every(id=>{const a=s.approaches.find(p=>p.id===id);return a&&a.effects.routeKnown===true&&!a.requires.partnerWaiting;})},
      {label:'Orsak och motstånd skapar inga automatiska räddningar',ok:s.approaches.filter(a=>a.id.startsWith('resistance-')).every(a=>!Object.keys(a.effects).some(k=>forbidden.has(k)))&&s.approaches.filter(a=>a.id.startsWith('cause-')).every(a=>a.requires.partnerWaiting===false&&a.effects.personFree===true&&!Object.hasOwn(a.effects,'peopleExposed'))},
      {label:'Alla texter och villkor är bundna',ok:!texts.some(t=>/\{\{|\[site\.|\[(target|sibling|witness|antagonist)\]|undefined|vattenförråd|pumpaxel/.test(t))&&s.approaches.every(a=>timeOK(a.minutes)&&s.locations.some(p=>p.key===a.sceneKey)&&Object.keys({...a.requires,...a.effects}).every(k=>Object.hasOwn(initial,k)&&textOK(labels[k])))},
      {label:'En väg till målet fungerar även med tidsföljder',ok:canCompleteWildLab(lab)}
    ];return {passed:checks.every(x=>x.ok),checks};
  }catch{return {passed:false,checks:[{label:'Giltigt äventyrsprov',ok:false}]};}
}
export function recordWildOutcome(lab,world,outcome,note){
  if(!textOK(note)||note.length>1000)throw Error('Beskriv kort vad gruppen genomförde.');
  const outcomes={route:{requires:{},effects:{routeKnown:true}},entry:{requires:{routeKnown:true},effects:{aAccess:true}},exit:{requires:{},effects:{bAccess:true}},free:{requires:{partnerWaiting:false},effects:{personFree:true}}};
  const change=outcomes[outcome];if(!change||!matches(world.conditions,change.requires))throw Error('Förutsättningarna för följden saknas.');
  // Validate the world via the same read-only action eligibility path.
  axisActionEligibility(lab,world,lab.adventure.situation.approaches[0].id);
  const next=clone(world);Object.assign(next.conditions,change.effects);next.events.push({id:'event-'+(next.events.length+1),atMinutes:next.elapsedMinutes,type:'own',text:note});return next;
}
