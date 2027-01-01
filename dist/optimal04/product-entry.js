import {unpack,composeEdition} from '../optimal10/edition.js';
import {generateOptimal03,optimalStories as archivedStories} from '../optimal03/product-entry.js';
import {optimalLiterary as archived} from '../optimal03/l2/acceptance/api.js';
import {registry as catalog,activeBooks,origins} from '../optimal10/shelf.js';
import {families} from './contracts.js';
import {optimal04} from './api.js';
import {projectProduct} from '../optimal02/projection.js';
import {invariant,picker} from '../optimal02/world.js';
import {validScenario} from '../scenario-contract.js';
import {activeOptimal11Ids} from '../optimal-catalog.js';
export const archivedOptimal11Stories=Object.freeze(Object.values(activeBooks).map(({a:p})=>Object.freeze({id:'optimal-'+p.id,format:'optimal',title:families[p.family].label+' · '+p.title,key:p.id,realm:p.realm,family:p.family})));
export const newStories=Object.freeze(archivedOptimal11Stories.filter(story=>activeOptimal11Ids.includes(story.id)));
export const optimalStories=Object.freeze([...archivedStories,...archivedOptimal11Stories]);
export const decodeOptimal=code=>/^O05~/i.test(code)?{...decodeOptimal(unpack(code).base),scope:unpack(code).scope}:/^O04~/i.test(code)?optimal04.decode(code):archived.decode(code);
export const rerollOptimal=(code,axis,value)=>/^O05~/i.test(code)?'O05~'+unpack(code).scope+'~'+rerollOptimal(unpack(code).base,axis,value):/^O04~/i.test(code)?optimal04.reroll(code,axis,value):archived.reroll(code,axis,value);
export function rerollOptimalWithLocks(code,seed,lockedAxes=[]){
 const wrapped=/^O05~/i.test(code)?unpack(code):null,base=wrapped?.base??code;
 invariant(/^O04~/i.test(base),'Låsbaserat omval kräver en aktiv O04-kod.');
 invariant(typeof seed==='string'&&seed.trim(),'Låsbaserat omval kräver ett seed.');
 const d=optimal04.decode(base),allowed=[...Object.keys(optimal04.axes),'cause'];
 invariant(Array.isArray(lockedAxes)&&lockedAxes.every(k=>allowed.includes(k)),'Okänd låsaxel.');
 const locked=Object.fromEntries([...new Set(lockedAxes)].map(k=>[k,d[k]]));
 const next=optimal04.selectPolished({story:d.story,seed:seed.trim(),...locked});
 return wrapped?'O05~'+wrapped.scope+'~'+next:next;
}
export function generateOptimal04(options={}){
 const raw=String(options.seed??'').trim(),explicit=Boolean(raw),seed=raw||globalThis.crypto.randomUUID(),requested=options.story?.startsWith('optimal-')?options.story:null,realm=options.realm&&options.realm!=='Slumpa'?options.realm:null,experience=options.experience&&options.experience!=='Slumpa'?options.experience:null;
 if(/^O05~/i.test(raw)){
  const {scope,base}=unpack(raw);
  return composeEdition((/^O04/i.test(base)?optimal04:archived).generate(base),scope);
 }
 if(/^O0[23]~/i.test(raw)||/^(O01\.|F39[:\-]|V19[:\-])/i.test(raw))return generateOptimal03(options);
 let code=raw;
 if(!/^O04~/i.test(raw)){
  const legacyKeys=experience?new Set(archived.listIntent({require:{experience}}).map(x=>x.story)):null;
  const pool=optimalStories.filter(s=>(!requested||s.id===requested)&&(!realm||s.realm===realm)&&(!experience||(catalog[s.key]?families[catalog[s.key].family].experience.includes(experience):legacyKeys.has(s.key))));
  invariant(pool.length,'Inget kompatibelt Optimal-äventyr för valt rike, grundhistoria och spelupplevelse.');const chosen=picker(seed+'|story')(pool);
  if(!catalog[chosen.key]){const out=generateOptimal03({...options,story:chosen.id,seed});out.adventure.generatedScenario.seedExplicit=explicit;return out;}
  if(origins[chosen.key])return composeEdition(optimal04.generate(optimal04.selectPolished({...options,story:chosen.key,seed})),'adventure');
  code=optimal04.selectActive({...options,story:chosen.key,seed});
 }
 const r=optimal04.generate(code),chosen=catalog[r.story];
 invariant(!realm||realm===chosen.realm,'Koden tillhör ett annat rike än valt rike');invariant(!requested||requested==='optimal-'+r.story,'Koden tillhör en annan grundhistoria än den valda');invariant(!experience||families[chosen.family].experience.includes(experience),'Koden uppfyller inte önskad spelupplevelse');
 const out=projectProduct(r,{seedExplicit:explicit,mode:r.selection.length});invariant(validScenario(out.adventure,new Set(out.places.map(p=>p.id))),'Produktionens scenariovalidering avvisade Optimal 0.4');return out;
}
