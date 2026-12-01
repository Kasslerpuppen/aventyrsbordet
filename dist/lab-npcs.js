import {generateRoleNPC} from './model.js';
import {seededRandom} from './random.js';

// Reuse the app's complete NPC generator. A separate stream per role keeps
// identities and portrayal stable when another adventure component changes.
export function generateLabNPCs(seed,namespace,roles){
  const people=[],used=[];
  for(const role of roles){
    const rng=seededRandom(seed+'-'+namespace+'-npc-'+role.key);
    const relative=people.find(n=>n.key===role.sameAncestryAs);
    const npc=generateRoleNPC(role,used,{pick:items=>items[Math.floor(rng()*items.length)],...(relative?{ancestry:relative.ancestry}:{})});
    people.push({...npc,id:['lab',namespace,seed,role.key].join('|'),key:role.key,roleLabel:role.label});
    used.push(npc.name);
  }
  return people;
}
