import * as previous from './adventure-edition7.js';
import * as edition6 from './adventure-edition6.js';
import {spreadCatalog} from './spread-content.js';
import {chooseSpread,supportsSpread,spreadRows} from './spread-rules.js';
import {seededRandom} from './random.js';
export const adventureFamilies=previous.adventureFamilies.map(f=>f.id==='spread'?{id:f.id,label:spreadCatalog.label,start:spreadCatalog.start}:f);
export const adventureFamily=(id,catalog)=>id==='spread'?catalog?.edition===8?catalog:spreadCatalog:id==='spread-legacy'?{...edition6.adventureFamily('spread',catalog),id:'spread-legacy',label:'Bryt en spridning · äldre upplägg'}:previous.adventureFamily(id,catalog);
export const supportsAdventure=options=>options.family==='spread'?supportsSpread(options):options.family==='spread-legacy'?edition6.supportsAdventure({...options,family:'spread'}):previous.supportsAdventure(options);
export function chooseEdition8(options={},history=[]){const seed=String(options.seed??crypto.randomUUID()),pool=[...adventureFamilies.map(f=>f.id),'dependency'],family=!options.family||options.family==='Slumpa'?pool[Math.floor(seededRandom(seed+'-grundhistoria')()*pool.length)]:options.family;if(family==='spread')return chooseSpread({...options,seed,family},history);if(family==='spread-legacy')return edition6.chooseAdventure({...options,seed,family:'spread',catalog:undefined},history);return previous.chooseEdition7({...options,seed,family},history);}
export function edition8Configurations(options={}){
  if(!options.family||options.family==='Slumpa')return [...adventureFamilies.flatMap(f=>edition8Configurations({...options,family:f.id})),...previous.edition7Configurations({...options,family:'dependency'})];
  return options.family==='spread'?[...spreadRows(options)]:options.family==='spread-legacy'?edition6.adventureConfigurations({...options,family:'spread'}):previous.edition7Configurations(options);
}
