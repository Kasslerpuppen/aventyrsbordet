import {COMBAT_PROFILE_CONTRACT,COMBAT_PROFILE_VERSION,normalizeCombatProfile} from './combat-profile.js';
import {ENCOUNTER_RULES_VERSION,encounterDifficulty} from './encounter-rules.js';

export const ENCOUNTER_CONTRACT='aventyrsbordet.encounter';
export const ENCOUNTER_VERSION='1.0.0';
export function normalizeEncounter(raw){
 if(!raw||raw.contract!==ENCOUNTER_CONTRACT||raw.version!==ENCOUNTER_VERSION||raw.rulesVersion!==ENCOUNTER_RULES_VERSION||!raw.input||!Array.isArray(raw.participants)||!raw.participants.length||raw.participants.length>36)throw Error('Mötesdatan stöds inte.');
 const input={environment:String(raw.input.environment??'Skog'),partySize:Number(raw.input.partySize),level:Number(raw.input.level),difficulty:String(raw.input.difficulty),creatureType:String(raw.input.creatureType??'any'),creatureId:String(raw.input.creatureId??'').slice(0,120)};
 if(!Number.isInteger(input.partySize)||input.partySize<1||input.partySize>12||!Number.isInteger(input.level)||input.level<1||input.level>20)throw Error('Gruppens storlek eller nivå är ogiltig.');
 const participants=raw.participants.map((entry,index)=>{const profile=normalizeCombatProfile(entry.profile);if(typeof entry.id!=='string'||typeof entry.name!=='string'||!Number.isInteger(entry.hp)||entry.hp<0||entry.hp>profile.hp)throw Error('En mötesdeltagare är ogiltig.');return {...structuredClone(entry),profile,id:entry.id,name:entry.name,hp:entry.hp,maxHp:profile.hp,sourceId:entry.sourceId??`${profile.id}-${index}`}});
 const xp=participants.reduce((total,entry)=>total+entry.profile.xp,0);
 return {contract:ENCOUNTER_CONTRACT,version:ENCOUNTER_VERSION,rulesVersion:ENCOUNTER_RULES_VERSION,createdBy:String(raw.createdBy??'encounter-generator-v1').slice(0,120),input,participants,xp,budget:Number.isInteger(raw.budget)?raw.budget:0,difficulty:encounterDifficulty({xp,partySize:input.partySize,level:input.level}),situation:structuredClone(raw.situation??{}),seed:String(raw.seed??'').slice(0,120),notes:String(raw.notes??'').slice(0,5000)};
}
export function createEncounterSnapshot(raw){return normalizeEncounter(structuredClone(raw));}
export function profileContractInfo(){return {contract:COMBAT_PROFILE_CONTRACT,version:COMBAT_PROFILE_VERSION};}
