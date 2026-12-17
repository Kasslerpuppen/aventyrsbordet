import {generateOptimal as generate02,optimalStories} from '../optimal02/product-entry.js';
import {optimalLiterary as optimal03} from './l2/acceptance/api.js';
import {validScenario} from '../scenario-contract.js';
import {projectProduct} from '../optimal02/projection.js';
import {invariant,picker} from '../optimal02/world.js';
export {optimalStories};
export function generateOptimal03(options={}){
 const raw=String(options.seed??'').trim(),explicit=Boolean(raw),seed=raw||globalThis.crypto.randomUUID();
 if(/^O02~/i.test(raw))return generate02(options);
 invariant(!/^(O01\.|F39[:\-]|V19[:\-])/i.test(raw),'Den frysta koden måste läsas via arkivet; den konverteras inte automatiskt till O03.');
 const requested=options.story?.startsWith('optimal-')?options.story:null,realm=options.realm&&options.realm!=='Slumpa'?options.realm:null,experience=options.experience&&options.experience!=='Slumpa'?options.experience:null;
 let code=raw;
 if(!/^O03~/i.test(raw)){
  const intent=experience?{require:{experience}}:{},variants=optimal03.listIntent(intent),pool=optimalStories.filter(s=>(!requested||s.id===requested)&&(!realm||s.realm===realm)&&variants.some(x=>x.story===s.key));
  invariant(pool.length,'Inget kompatibelt Optimal-äventyr för valt rike, grundhistoria och spelupplevelse.');
  const story=picker(seed+'|story')(pool).key;
  code=optimal03.select({story,intent,seed,layout:options.layout||undefined,person:options.person||undefined,entrance:options.entrance||undefined,tone:options.tone||undefined,length:options.length||'long',item:options.item||undefined,portrait:options.portrait||undefined,middle:options.middle||undefined,finale:options.finale||undefined,motif:options.motif||undefined});
 }
 const result=optimal03.generate(code),chosen=optimalStories.find(s=>s.key===result.story);
 invariant(!realm||chosen.realm===realm,'Koden tillhör ett annat rike än valt rike');invariant(!requested||chosen.id===requested,'Koden tillhör en annan grundhistoria än den valda');
 if(experience)invariant(optimal03.listIntent({require:{experience}}).some(x=>x.code===result.baseCode),'Koden uppfyller inte önskad spelupplevelse');
 const out=projectProduct(result,{seedExplicit:explicit,mode:result.selection.length});
 invariant(validScenario(out.adventure,new Set(out.places.map(p=>p.id))),'Produktionens scenariovalidering avvisade Optimal 0.3');return out;
}
