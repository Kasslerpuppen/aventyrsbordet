import * as previous from './adventure-edition12.js';
import {spreadCatalog} from './spread-content.js';
import {spreadFamily,supportsSpread,spreadRows} from './spread-rules.js';
import {seededRandom} from './random.js';
import {chooseExpedition12,expeditionRows12} from './adventure-expedition12.js';

export const adventureFamilies=previous.adventureFamilies;
export const adventureFamily=(id,catalog)=>id==='spread'?spreadFamily(catalog?.edition===9?catalog:currentSpreadCatalog):previous.adventureFamily(id,catalog);
export const supportsAdventure=options=>options.family==='spread'?supportsSpread(options):previous.supportsAdventure(options);

function catalogForEdition9(provided){
 const catalog=structuredClone(provided??spreadCatalog);
 catalog.id='spread';
 catalog.edition=9;
 return catalog;
}
const currentSpreadCatalog=catalogForEdition9();

export function chooseEdition13(options={},history=[]){
 const seed=String(options.seed??crypto.randomUUID()),pool=[...adventureFamilies.map(f=>f.id),'dependency'];
 const family=!options.family&&options.story==='dependency'?'dependency':!options.family||options.family==='Slumpa'?pool[Math.floor(seededRandom(seed+'-grundhistoria')()*pool.length)]:options.family;
 const next={...options,seed,family};
 if(family==='spread')next.catalog=catalogForEdition9(options.catalog);
 if(family==='expedition')return chooseExpedition12(next,history);
 return previous.chooseEdition12(next,history);
}

export function edition13Configurations(options={}){
 if(!options.family||options.family==='Slumpa')return [...adventureFamilies.flatMap(f=>edition13Configurations({...options,family:f.id})),...previous.edition12Configurations({...options,family:'dependency'})];
 if(options.family==='spread')return [...spreadRows({...options,catalog:catalogForEdition9(options.catalog)})];
 if(options.family==='expedition')return [...expeditionRows12(options)];
 return previous.edition12Configurations(options);
}
