import {compileExpedition as compile11,expeditionParts as parts11,expeditionConsequence as consequence11,expeditionEligibility as eligibility11,expeditionEffects as effects11,expeditionThreatPreview as threatPreview11,expeditionSceneRoles as sceneRoles11,expeditionConditionVisible as conditionVisible11,expeditionRemaining as remaining11} from './expedition11-engine.js';
import {supportsExpedition as supports11} from './expedition11-rules.js';

export const supportsExpedition12=supports11;
export const expeditionFingerprint12=c=>['v3.12',...c.catalog.axes.map(a=>c[a.key])].join('|');
export const expeditionParts12=parts11;

function addRouteChoices(data){
 const s=data.situation,approaches=new Map(s.approaches.map(p=>[p.id,p])),roles={gate:['study','follow-rule','force-entry','settle-resident','drive-off','distract-beast'],control:['scout-side','use-side','secure-side-exit','settle-resident','drive-off','distract-beast'],witness:['secure-exit','survey-far'],source:{carry:['take'],activate:['align','light'],survey:['survey-near'],release:['hear','finish']}[s.synthesis.model.mode]??[]};
 for(const edge of s.edges){
  const endpoints=new Set([edge.from,edge.to]),ids=new Set([...endpoints].flatMap(key=>roles[key]??[]));
  edge.decisionApproachIds=[...ids].filter(id=>approaches.has(id)&&endpoints.has(approaches.get(id).sceneKey));
 }
 return data;
}

export function compileExpedition12(config){
 const base=compile11({...config,contentVersion:11}),s=base.situation;
 s.contentVersion=12;s.config={...s.config,contentVersion:12};
 s.fingerprint=expeditionFingerprint12(s.config);
 s.structure={...s.structure,id:'expedition12',label:'Vägar och vägval',details:[...s.structure.details,['Val längs vägarna','Varje förbindelse visar vilka registrerbara handlingar som går att välja vid dess ändar. Gruppen väljer själv vilka rum den besöker.']]};
 return addRouteChoices(base);
}

export function checkExpedition12(adventure){
 try{
  const s=adventure.situation;if(s?.contentVersion!==12||s.config?.family!=='expedition')return{passed:false,checks:[]};
  const expected=compileExpedition12(s.config),fields=['story','synthesis','requirements','focus','cause','goal','actors','locations','facts','clues','edges','approaches','entryKey','focusKey','relation','structure','initialConditions','conditionLabels','effectDescriptions','threat','endings'],canonical=fields.every(key=>JSON.stringify(s[key])===JSON.stringify(expected.situation[key])),actions=new Map(s.approaches.map(p=>[p.id,p]));
  const links=s.edges.every(edge=>Array.isArray(edge.decisionApproachIds)&&edge.decisionApproachIds.length>0&&edge.decisionApproachIds.every(id=>actions.has(id)&&[edge.from,edge.to].includes(actions.get(id).sceneKey)));
  const meaningful=s.edges.filter(edge=>new Set(edge.decisionApproachIds.map(id=>JSON.stringify(actions.get(id).effects))).size>1).length>=2;
  const sites=new Set(s.locations.map(p=>p.key)),atoms=new Set(Object.keys(s.initialConditions)),sceneRefs=adventure.scenes.length===sites.size&&new Set(adventure.scenes.map(x=>x.key)).size===sites.size&&adventure.scenes.every(p=>sites.has(p.key)&&p.npcSlots.every(k=>s.actors.some(x=>x.key===k))),actionRefs=s.approaches.every(p=>sites.has(p.sceneKey)&&[...Object.keys(p.requires),...Object.keys(p.effects),...(p.conditionalEffects??[]).flatMap(e=>[...Object.keys(e.when),...Object.keys(e.effects)])].every(k=>atoms.has(k))),shape=s.fingerprint===expeditionFingerprint12(s.config)&&Number.isInteger(s.revision)&&s.revision>0&&Array.isArray(s.locks)&&s.locks.every(k=>s.config.catalog.axes.some(a=>a.key===k))&&['seed','history'].includes(s.generation.mode)&&Array.isArray(s.generation.freeKeys);
  const checks=[{label:'Utgåva 12 återskapar samma förberedelse',ok:canonical&&shape&&sceneRefs&&actionRefs,detail:'Kantval och platsdata följer den versionsmärkta källan.'},{label:'Förbindelserna visar lokala handlingar med olika följder',ok:links&&meaningful,detail:'Kartvalen länkar till verkliga, registrerbara handlingar vid platsens ändpunkter.'}];
  return{passed:checks.every(x=>x.ok),checks};
 }catch{return{passed:false,checks:[]};}
}
export const expeditionEligibility12=eligibility11;
export const expeditionEffects12=effects11;
export const expeditionThreatPreview12=threatPreview11;
export const expeditionConsequence12=consequence11;
export const expeditionSceneRoles12=sceneRoles11;
export const expeditionConditionVisible12=conditionVisible11;
export const expeditionRemaining12=remaining11;
