import {monsters} from './bestiary.js';
import {CREATURE_SOURCE,CREATURE_SOURCE_VERSION,CREATURE_STATBLOCKS_VERSION,creatureStatblocks} from './creature-statblocks.js';

export const CREATURE_REGISTRY_VERSION='1.1.0';
export const CREATURE_STATBLOCK_DATA_VERSION=CREATURE_STATBLOCKS_VERSION;
const source=CREATURE_SOURCE;

export const creatures=Object.freeze(monsters.map(monster=>{
 const profile=creatureStatblocks[monster.id];
 if(!profile)throw Error(`Varelse saknar fullständig SRD-stridsprofil: ${monster.id}`);
 return Object.freeze({...monster,...profile,statBlock:structuredClone(profile.statBlock),source,sourceVersion:CREATURE_SOURCE_VERSION,registryVersion:CREATURE_REGISTRY_VERSION,ruleset:'SRD 5.2.1 / D&D 2024',edition:'SRD 5.2.1 · D&D 2024',dataCoverage:'full'});
}));
export const creatureById=id=>creatures.find(creature=>creature.id===id);
export const completeCreatures=()=>creatures.filter(creature=>creature.dataCoverage==='full');
