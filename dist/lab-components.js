// Shared composition contract. Facts and goals belong to data; this module
// selects compatible components and binds the same action shape for both labs.
import {seededRandom} from './random.js';
import {fillTemplate} from './composition-engine.js';
const clone=x=>structuredClone(x);
const textOK=s=>typeof s==='string'&&s.trim().length>0;
export const labTextFields=['label','action','success','cost'];
export function hasLabTags(component,required=[]){return required.every(tag=>(component.tags??[]).includes(tag));}
export function selectLabComponent({pool,chosen,seed,slot,compatible=()=>true}){
  const available=pool.filter(compatible);
  if(chosen&&chosen!=='Slumpa'){
    const item=pool.find(x=>x.id===chosen);if(!item)throw Error('Okänt val för '+slot+'.');
    if(!compatible(item))throw Error(item.label+' passar inte som '+slot+' med de andra valen.');return item;
  }
  if(!available.length)throw Error('Det finns ingen passande byggdel för '+slot+'.');
  const random=seededRandom(seed+'-'+slot);return available[Math.floor(random()*available.length)];
}
export function compileLabAction(action,frame,{id=action.id,minutes=action.minutes}={}){
  const result={id,sceneKey:action.site,siteKeys:[action.site],requires:clone(action.requires??{}),effects:clone(action.effects??{}),minutes,requiresCapabilities:[]};
  for(const key of labTextFields)result[key]=fillTemplate(action[key],frame);return result;
}
export function validateLabSituation(s){
  if(!s?.story||!textOK(s.story.id)||!textOK(s.goal)||!textOK(s.fingerprint)||!s.initialConditions||!s.conditionLabels||!Array.isArray(s.locations)||!Array.isArray(s.approaches))throw Error('Grundhistorien saknar start, mål eller spelbara byggdelar.');
  const conditions=s.initialConditions,goals=s.story.goalConditions;
  if(!goals||!Object.keys(goals).length||Object.entries(conditions).some(([,v])=>typeof v!=='boolean')||Object.entries(goals).some(([k,v])=>!Object.hasOwn(conditions,k)||typeof v!=='boolean'))throw Error('Grundhistoriens mål saknar giltiga världsvillkor.');
  const ids=new Set(),places=new Set(s.locations.map(p=>p.key));
  if(places.size!==s.locations.length)throw Error('Platserna behöver skilda identiteter.');
  for(const a of s.approaches){
    if(!textOK(a.id)||ids.has(a.id)||!places.has(a.sceneKey)||!Number.isInteger(a.minutes)||a.minutes<0||a.minutes>600||!labTextFields.every(k=>textOK(a[k])))throw Error('En insats saknar plats, text eller tidsåtgång.');
    ids.add(a.id);for(const values of [a.requires,a.effects])if(!values||Object.entries(values).some(([k,v])=>!Object.hasOwn(conditions,k)||typeof v!=='boolean'||!textOK(s.conditionLabels[k])))throw Error('En insats ändrar ett okänt världsvillkor.');
  }
  return true;
}
