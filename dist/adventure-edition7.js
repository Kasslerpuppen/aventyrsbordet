import * as previous from './adventure-edition6.js';
import {rescueCatalog} from './rescue-content.js';
import {chooseRescue,supportsRescue,rescueRows} from './rescue-engine.js';
export const adventureFamilies=previous.adventureFamilies.map(f=>f.id==='rescue'?{id:f.id,label:rescueCatalog.label,start:rescueCatalog.start}:f);
export const adventureFamily=(id,catalog)=>id==='rescue'?catalog?.id==='rescue'?catalog:rescueCatalog:previous.adventureFamily(id,catalog);
export const supportsAdventure=options=>options.family==='rescue'&&(!options.catalog||options.catalog.edition===7)?supportsRescue(options):previous.supportsAdventure(options);
export function chooseEdition7(options={},history=[]){
  if(options.family==='rescue')return chooseRescue(options,history);
  const selected=previous.chooseAdventure({...options,contentVersion:6},history);
  return selected.family==='rescue'?chooseRescue({...options,family:'rescue',seed:selected.seed,catalog:options.catalog?.edition===7?options.catalog:undefined},history):selected;
}
export function edition7Configurations(options){return options.family==='rescue'?[...rescueRows(options)]:previous.adventureConfigurations(options);}
