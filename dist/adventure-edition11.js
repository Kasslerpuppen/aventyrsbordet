import * as previous from './adventure-edition9.js';
import {expeditionFamily,chooseExpedition,expeditionRows,supportsExpedition} from './expedition11-rules.js';
import {seededRandom} from './random.js';
export const adventureFamilies=previous.adventureFamilies;
export const adventureFamily=(id,catalog)=>id==='expedition'?expeditionFamily(catalog):previous.adventureFamily(id,catalog);
export const supportsAdventure=c=>c.family==='expedition'?supportsExpedition(c):previous.supportsAdventure(c);
export function chooseEdition11(options={},history=[]){
 const seed=String(options.seed??crypto.randomUUID()),pool=[...adventureFamilies.map(f=>f.id),'dependency'],family=!options.family&&options.story==='dependency'?'dependency':!options.family||options.family==='Slumpa'?pool[Math.floor(seededRandom(seed+'-grundhistoria')()*pool.length)]:options.family;
 return family==='expedition'?chooseExpedition({...options,seed,family},history):previous.chooseEdition9({...options,seed,family},history);
}
export function edition11Configurations(options={}){if(!options.family||options.family==='Slumpa')return [...adventureFamilies.flatMap(f=>edition11Configurations({...options,family:f.id})),...previous.edition9Configurations({...options,family:'dependency'})];return options.family==='expedition'?[...expeditionRows(options)]:previous.edition9Configurations(options);}
