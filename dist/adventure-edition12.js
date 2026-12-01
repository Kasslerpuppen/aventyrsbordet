import * as previous from './adventure-edition11.js';
import {reviewCatalogs} from './review-content.js';
import {seededRandom} from './random.js';

export const adventureFamilies=previous.adventureFamilies;
export const adventureFamily=previous.adventureFamily;
export const supportsAdventure=previous.supportsAdventure;

const recoveryActions={
  ox:'Låna en andra oxe från vallböndernas stall vid [site.entry]. Prova selen med en tom kärra innan den körs till brunnen.',
  reader:'Be skrivaren i rådshuset vid [site.entry] göra en avskrift ur fogdens diarier. Jämför namn och sigill med byrådets handlingar innan avskriften godtas.',
  seed:'Byt till utsäde ur gårdens reservlada och låna en torr åkerlott av grannbyn. Prova grobarheten i en rad före full sådd.',
  seal:'Ta den gamla servicegången vid [site.entry]. Be vägvisaren öppna den och pröva passagen med en lastad vagn innan följet går igenom.',
  wardlight:'Låna nattväktarnas välsignade lyktor från gravkapellet vid [site.entry]. Ställ dem längs husvägen före mörkrets inbrott.',
  seasonstone:'Hämta glödstenar från värmerummet vid [site.entry] och lägg dem i bevattningsrännorna. Prova vid åkerkanten och utöka först när kylan faktiskt släpper.'
};

function catalogFor(family,provided){
 const catalog=structuredClone(provided??reviewCatalogs[family]);
 catalog.reviewEdition=12;
 if(family==='recovery')for(const target of catalog.axes.find(axis=>axis.key==='target').options){
  const action=recoveryActions[target.id];
  if(action)target.backupAction=action;
 }
 return catalog;
}

export function chooseEdition12(options={},history=[]){
 const seed=String(options.seed??crypto.randomUUID()),pool=[...adventureFamilies.map(f=>f.id),'dependency'];
 const family=!options.family&&options.story==='dependency'?'dependency':!options.family||options.family==='Slumpa'?pool[Math.floor(seededRandom(seed+'-grundhistoria')()*pool.length)]:options.family;
 const next={...options,seed,family};
 if(['recovery','defense'].includes(family))next.catalog=catalogFor(family,options.catalog);
 return previous.chooseEdition11(next,history);
}

export function edition12Configurations(options={}){
 if(!options.family||options.family==='Slumpa')return [...adventureFamilies.flatMap(f=>edition12Configurations({...options,family:f.id})),...previous.edition11Configurations({...options,family:'dependency'})];
 if(['recovery','defense'].includes(options.family))return previous.edition11Configurations({...options,catalog:catalogFor(options.family,options.catalog)});
 return previous.edition11Configurations(options);
}
