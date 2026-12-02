import {generateNPC} from './npc-generator.js';
import {seededRandom} from './random.js';

export function seededPicker(seed){
  const random=seededRandom(seed);
  return items=>items[Math.floor(random()*items.length)];
}

function stableId(seed){
  return 'npc-'+Array.from(String(seed),character=>character.codePointAt(0).toString(36)).join('-');
}

export function generateNPCFromSeed(seed,options={}){
  return generateNPC({...options,id:options.id??stableId(seed),pick:seededPicker(seed)});
}

export function generateNPCVariants(seed,count=3,options={}){
  if(!Number.isInteger(count)||count<1||count>20)throw Error('Skapa mellan 1 och 20 NPC:er åt gången.');
  return Array.from({length:count},(_,index)=>generateNPCFromSeed(`${seed}/npc/${index+1}`,options));
}
