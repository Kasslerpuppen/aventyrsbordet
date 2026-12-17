// Entry for the verified product SHA. Installed in dist/optimal02/, not run in the test fixture.
import {validScenario} from '../scenario-contract.js';
import {baseCatalog,baseApi,baseEngine} from './base-bundle.js';
import {connectBase} from './base.js';
import {createOptimal02} from './api.js';
import {projectProduct} from './projection.js';
import {invariant,picker} from './world.js';
const stories=[['keld','Uppbrottet · Keld','dwarves'],['salo','Uppbrottet · Sälö','south'],['vindex','Uppbrottet · Vindex','heartlands'],['rorkrona','Den bundna beskyddaren · Flodmodern','south'],['asktronen','Den bundna beskyddaren · Asktronen','north'],['lyrhamn','Stoppa utbredningen · Lyrhamn','south'],['mahr','Stoppa utbredningen · Mahr','heartlands']];
export const optimalStories=Object.freeze(stories.map(([id,title,realm])=>Object.freeze({id:'optimal-'+id,format:'optimal',title,key:id,realm})));
export const optimalAPI=createOptimal02(connectBase(baseApi,baseEngine,baseCatalog));
export const readFrozenOptimal=code=>baseApi.generate(code);
export function generateOptimal(options={}){
 const raw=String(options.seed??'').trim(),explicit=Boolean(raw),seed=raw||globalThis.crypto.randomUUID();
 const requested=options.story?.startsWith('optimal-')?options.story:null;
 const realm=options.realm&&options.realm!=='Slumpa'?options.realm:null;
 const experience=options.experience&&options.experience!=='Slumpa'?options.experience:null;
 let code;
 if(/^O02~/i.test(raw))code=raw;
 else{
  invariant(!/^(O01\.|F39[:\-]|V19[:\-])/i.test(raw),'Den frysta koden måste läsas via arkivet; den konverteras inte automatiskt till O02.');
  const intent=experience?{require:{experience}}:{};
  const pool=optimalStories.filter(s=>(!requested||s.id===requested)&&(!realm||s.realm===realm)&&optimalAPI.listIntent(intent).some(x=>x.story===s.key));
  invariant(pool.length,'Inget kompatibelt Optimal-äventyr för valt rike, grundhistoria och spelupplevelse.');
  const story=picker(seed+'|story')(pool).key;
  code=optimalAPI.select({story,intent,seed,layout:options.layout||undefined,person:options.person||undefined});
 }
 const result=optimalAPI.generate(code),chosen=optimalStories.find(s=>s.key===result.story);
 invariant(!realm||chosen.realm===realm,'Koden tillhör ett annat rike än valt rike');
 invariant(!requested||chosen.id===requested,'Koden tillhör en annan grundhistoria än den valda');
 if(experience)invariant(optimalAPI.listIntent({require:{experience}}).some(x=>x.code===result.baseCode),'Koden uppfyller inte önskad spelupplevelse');
 const out=projectProduct(result,{seedExplicit:explicit,mode:options.length??'long'});
 invariant(validScenario(out.adventure,new Set(out.places.map(p=>p.id))),'Produktionens scenariovalidering avvisade Optimal-projektionen');
 return out;
}
