import {normalizeCombatProfile} from './combat-profile.js';

export const CREATURE_PACK_CONTRACT='aventyrsbordet.creature-pack';
export const CREATURE_PACK_VERSION='1.0.0';

export function normalizeCreaturePack(raw){
 if(!raw||raw.contract!==CREATURE_PACK_CONTRACT||raw.version!==CREATURE_PACK_VERSION||!Array.isArray(raw.creatures)||!raw.creatures.length||raw.creatures.length>500)throw Error('Varelsepaketet har ett format som inte stöds.');
 const ids=new Set(),creatures=raw.creatures.map(entry=>{const profile=normalizeCombatProfile(entry);if(ids.has(profile.id))throw Error('Paketet innehåller dubbla varelse-ID:n.');ids.add(profile.id);if(!entry.abilities||!entry.savingThrows||!entry.skills||!Array.isArray(entry.resistances)||!Array.isArray(entry.immunities)||!Array.isArray(entry.vulnerabilities)||!Array.isArray(entry.attacks)||!Array.isArray(entry.features)||!Array.isArray(entry.spells)||!entry.speed||!profile.attacks.length&&!profile.features.length&&!profile.spells.length)throw Error(`${profile.name} saknar en eller flera delar av stridsstatblocket.`);return {...profile,dataCoverage:'full',source:String(entry.source??raw.source??'Eget varelsepaket').slice(0,200),packName:String(raw.name??'Importerade varelser').slice(0,100)}});
 return {contract:CREATURE_PACK_CONTRACT,version:CREATURE_PACK_VERSION,name:String(raw.name??'Importerade varelser').slice(0,100),source:String(raw.source??'Eget varelsepaket').slice(0,200),creatures};
}

export function parseCreaturePack(text){let data;try{data=JSON.parse(text)}catch{throw Error('Filen innehåller inte giltig JSON.')}return normalizeCreaturePack(data)}
