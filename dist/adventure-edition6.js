import {seededRandom} from './random.js';
import {blueprintFamilies,blueprintFamily,chooseBlueprint,blueprintConfigurations,supportsBlueprint} from './blueprint-rules.js';
import {compileBlueprint,blueprintPlanEligibility,blueprintThreatPreview,blueprintConsequence} from './blueprint-engine.js';
import {blueprintReading,blueprintRemaining} from './blueprint-view.js';
import {questFamilies,questFamily,chooseQuest,questConfigurations,supportsQuest,questParts} from './quest-rules.js';
import {compileQuest,checkQuest,questEligibility,questThreatPreview,questConsequence,questReading,questRemaining} from './quest-engine.js';
import {chooseComposition,compositionConfigurations} from './composition-rules.js';
export const adventureFamilies=[...blueprintFamilies,...questFamilies];
export const adventureFamily=(id,catalog)=>questFamily(id,catalog)??blueprintFamily(id,catalog);
export const isQuestFamily=id=>questFamilies.some(f=>f.id===id);
const isRandom=value=>!value||value==='Slumpa';
export function supportsAdventure(options){return isQuestFamily(options.family)?supportsQuest(options):options.family==='dependency'?compositionConfigurations(options).length>0:supportsBlueprint(options);}
export function adventureConfigurations(options={}){if(isRandom(options.family))return [...adventureFamilies.flatMap(f=>adventureConfigurations({...options,family:f.id})),...compositionConfigurations(options)];return isQuestFamily(options.family)?questConfigurations(options):options.family==='dependency'?compositionConfigurations(options):blueprintConfigurations(options);}
export function chooseAdventure(options={},history=[]){
  const seed=String(options.seed??crypto.randomUUID()).trim();if(!seed||seed.length>120)throw Error('Fröet behöver vara 1–120 tecken.');
  const pool=[...adventureFamilies.map(f=>f.id),'dependency'];
  const family=isRandom(options.family)?pool[Math.floor(seededRandom(seed+'-grundhistoria')()*pool.length)]:options.family;
  if(!pool.includes(family))throw Error('Grundhistorien saknas.');
  if(family==='dependency')return chooseComposition({...options,seed,story:'dependency'},history);
  const config=isQuestFamily(family)?chooseQuest({...options,family,seed},history):chooseBlueprint({...options,family,seed},history.map(x=>(typeof x==='string'?x:x.fingerprint).replace(/^v3\.6\|/,'v3.5|')));
  return {...config,contentVersion:6};
}
export function adventureFingerprint(config){return ['v3.6',config.family,...adventureFamily(config.family,config.catalog).axes.map(axis=>config[axis.key])].join('|');}
function polishOldBlueprint(config){
  // Edition 5 keeps its exact compiler. New generations get a separate prose
  // edition; saved adventures are never rewritten behind the user's back.
  const data=compileBlueprint({...config,contentVersion:5}),s=data.situation,v=s.synthesis.model;
  s.contentVersion=6;s.config.contentVersion=6;s.fingerprint=adventureFingerprint(s.config);
  if(config.family==='recovery'){
    const old=data.hook;
    const opening=v.person?'[person.witness.introduction] har försvunnit från [site.entry]. Byn har [object.document.definite], som ska bevisa rätten till betesmarken vid nästa rådsmöte. Brevet är skrivet på ett gammalt språk som bara [witness] kan tyda. Utan den hjälpen kan byn förlora betesmarken.':old.replace(' saknas från ',' har försvunnit från ');
    const oldAbsence='Utan en läsning kan byn inte styrka sin rätt till den betesmark som ska avgöras vid nästa rådsmöte.';
    function replace(value){if(typeof value==='string')return value.replaceAll(old,opening).replaceAll(oldAbsence,'Byn har brevet men behöver [witness] för att tyda texten.').replaceAll('Kontrollera identiteten på [witness]','Ta reda på om [witness] finns där').replaceAll('kontrollera identiteten på [witness]','ta reda på om [witness] finns där');if(Array.isArray(value))return value.map(replace);if(value&&typeof value==='object')return Object.fromEntries(Object.entries(value).map(([key,item])=>[key,key==='config'?item:replace(item)]));return value;}
    const rewritten=replace(data);Object.assign(data,rewritten);
    if(v.person){
      const previous=data.situation.goal,when=({home:'före rådsmötet i morgon',transfer:'innan nästa uppdrag börjar i gryningen',control:'innan den ansvariga vid gömstället byts ut i gryningen',rival:'innan det andra följet hinner fram'})[v.clock];
      const improved='Få hem [witness] '+when+', så att byn kan få hjälp att tyda [object.document.definite].';
      function replaceGoal(value){if(typeof value==='string')return value.replaceAll(previous,improved);if(Array.isArray(value))return value.map(replaceGoal);if(value&&typeof value==='object')return Object.fromEntries(Object.entries(value).map(([key,item])=>[key,key==='config'?item:replaceGoal(item)]));return value;}
      Object.assign(data,replaceGoal(data));
      data.situation.actors[0].goal='få hem [witness] och hjälpa byn att tyda [object.document.definite]';
      data.situation.actors[2].goal='komma hem och hjälpa byn att tyda brevet';
    }
    const a=data.situation.approaches;
    for(const p of a){if(p.id==='locate'){p.label=v.person?'Hitta den försvunna':'Hitta det som har försvunnit';p.action=v.person?'Följ spåren till [site.source] och leta efter [witness].':'Följ spåren till [site.source] och leta efter [object.focus.definite].';}if(p.id==='route')p.label='Ordna en väg hem';if(p.id==='return')p.label=v.person?'Följ den försvunna hem':'För det försvunna hem';if(p.id==='restore')p.label=v.person?'Låt den räddade hjälpa byn':'Få det ni hämtat att göra nytta';}
  }
  return data;
}
export function compileAdventure(config){return isQuestFamily(config.family)?compileQuest(config):polishOldBlueprint(config);}
export function adventureParts(a){if(isQuestFamily(a.situation.config.family))return questParts(a);return a.situation.config.catalog.axes.map(axis=>({key:axis.key,label:axis.label,value:a.situation.config[axis.key],locked:a.situation.locks.includes(axis.key),options:axis.options.map(o=>({id:o.id,label:o.label,compatible:supportsAdventure({...a.situation.config,[axis.key]:o.id})}))}));}
export function checkAdventure(a){
  if(isQuestFamily(a.situation?.config?.family))return checkQuest(a);
  try{
    const s=a.situation;if(s?.contentVersion!==6||!s.config?.catalog?.axes?.every(axis=>axis.options?.some(o=>o.id===s.config[axis.key])))return {passed:false,checks:[]};
    const expected=polishOldBlueprint(s.config).situation,fields=['story','synthesis','requirements','focus','cause','goal','actors','locations','facts','clues','edges','approaches','entryKey','focusKey','relation','structure','initialConditions','conditionLabels','effectDescriptions','threat','endings','creatures'];
    const canonical=fields.every(k=>JSON.stringify(s[k])===JSON.stringify(expected[k]));
    const keys=new Set(s.locations.map(p=>p.key));
    const shape=s.fingerprint===adventureFingerprint(s.config)&&Number.isInteger(s.revision)&&s.revision>0&&Array.isArray(s.locks)&&s.locks.every(k=>s.config.catalog.axes.some(a=>a.key===k))&&['seed','history'].includes(s.generation.mode)&&Array.isArray(s.generation.recent)&&Array.isArray(s.generation.freeKeys)&&s.generation.freeKeys.every(k=>s.config.catalog.axes.some(a=>a.key===k));
    const refs=a.scenes.length===keys.size&&new Set(a.scenes.map(x=>x.key)).size===keys.size&&a.scenes.every(scene=>keys.has(scene.key)&&scene.npcSlots.every(k=>s.actors.some(actor=>actor.key===k)));
    const checks=[{label:'Start, mål och byggdelar hänger ihop',ok:canonical&&shape,detail:'Sparade byggdelar används för att återskapa samma handling.'},{label:'Platserna går att spela',ok:refs,detail:'Varje scen hör till en plats och använder personer som ingår i äventyret.'}];return {passed:checks.every(c=>c.ok),checks};
  }catch{return {passed:false,checks:[]};}
}
export const adventureEligibility=(a,p,w)=>isQuestFamily(a.situation.config.family)?questEligibility(a,p,w):blueprintPlanEligibility(a,p,w);
export const adventureThreatPreview=(a,p,w)=>isQuestFamily(a.situation.config.family)?questThreatPreview(a,p,w):blueprintThreatPreview(a,p,w);
export const adventureConsequence=(a,p,w)=>isQuestFamily(a.situation.config.family)?questConsequence(a,p,w):blueprintConsequence(a,p,w);
export const adventureReading=(a,s,w)=>isQuestFamily(a.situation.config.family)?questReading(a,s,w):blueprintReading(a,s,w);
export const adventureRemaining=(a,w)=>isQuestFamily(a.situation.config.family)?questRemaining(a,w):blueprintRemaining(a,w);
export function adventureEffects(a,plan,world){const effects={...plan.effects};for(const extra of plan.conditionalEffects??[])if(Object.entries(extra.when).every(([key,v])=>world.conditions[key]===v))Object.assign(effects,extra.effects);return effects;}
