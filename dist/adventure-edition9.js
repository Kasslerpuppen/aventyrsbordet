import * as previous from './adventure-edition8.js';
import {reviewedFamilies} from './review-content.js';
import {reviewFamily,supportsReview,chooseReview,reviewConfigurations} from './review-rules.js';
import {seededRandom} from './random.js';
export const adventureFamilies=previous.adventureFamilies;
export const adventureFamily=(id,catalog)=>reviewedFamilies.includes(id)&&id!=='dependency'?reviewFamily(id,catalog):previous.adventureFamily(id,catalog);
export const supportsAdventure=options=>reviewedFamilies.includes(options.family)?supportsReview(options):previous.supportsAdventure(options);
export function chooseEdition9(options={},history=[]){
 const seed=String(options.seed??crypto.randomUUID()),pool=[...adventureFamilies.map(f=>f.id),'dependency'],family=!options.family&&options.story==='dependency'?'dependency':!options.family||options.family==='Slumpa'?pool[Math.floor(seededRandom(seed+'-grundhistoria')()*pool.length)]:options.family;
 return reviewedFamilies.includes(family)?chooseReview({...options,seed,family},history):previous.chooseEdition8({...options,seed,family},history);
}
export function edition9Configurations(options={}){
 if(!options.family||options.family==='Slumpa')return [...adventureFamilies.flatMap(f=>edition9Configurations({...options,family:f.id})),...reviewConfigurations({...options,family:'dependency'})];
 return reviewedFamilies.includes(options.family)?reviewConfigurations(options):previous.edition8Configurations(options);
}
