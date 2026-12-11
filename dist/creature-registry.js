import {CREATURE_SOURCE,CREATURE_SOURCE_VERSION,CREATURE_STATBLOCKS_VERSION,CREATURE_DATASET_VERSION,creatureStatblocks} from './creature-statblocks.js';

export const CREATURE_REGISTRY_VERSION='1.2.0';
export const CREATURE_STATBLOCK_DATA_VERSION=`${CREATURE_STATBLOCKS_VERSION}+data-${CREATURE_DATASET_VERSION}`;
export const CREATURE_REGISTRY_SOURCE=CREATURE_SOURCE;
export const creatures=Object.freeze(Object.values(creatureStatblocks).map(creature=>Object.freeze({...creature,source:CREATURE_SOURCE,sourceVersion:CREATURE_SOURCE_VERSION,registryVersion:CREATURE_REGISTRY_VERSION,ruleset:'SRD 5.2.1 / D&D 2024',edition:'SRD 5.2.1 · D&D 2024',dataCoverage:'full'})));
export const creatureById=id=>creatures.find(creature=>creature.id===id);
export const completeCreatures=()=>creatures;
