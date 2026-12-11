// Versioned shared statblock contract for generated NPCs and registered creatures.
export const COMBAT_PROFILE_CONTRACT='aventyrsbordet.combat-profile';
export const COMBAT_PROFILE_VERSION='1.0.0';
const ABILITIES=['strength','dexterity','constitution','intelligence','wisdom','charisma'];
const ABILITY_KEYS={str:'strength',dex:'dexterity',con:'constitution',int:'intelligence',wis:'wisdom',cha:'charisma'};
const modifier=score=>Math.floor((Number(score??10)-10)/2);

export function normalizeCombatProfile(value){
 if(!value||typeof value!=='object'||typeof value.id!=='string'||typeof value.name!=='string'||!Number.isInteger(value.ac)||!Number.isInteger(value.hp)||value.hp<1)throw Error('Stridsprofilen är ogiltig.');
 const abilities=Object.fromEntries(ABILITIES.map(key=>[key,Number.isFinite(Number(value.abilities?.[key]))?Number(value.abilities[key]):10]));
 const savingThrows=Object.fromEntries(ABILITIES.map(key=>[key,Number.isInteger(value.savingThrows?.[key])?value.savingThrows[key]:modifier(abilities[key])]));
 const strings=key=>Array.isArray(value[key])?value[key].filter(item=>typeof item==='string').slice(0,100):[];
 const records=key=>(Array.isArray(value[key])?value[key]:[]).map((item,index)=>typeof item==='string'?{id:`${key}-${index}`,name:item.split(':')[0],detail:item}:item&&typeof item==='object'?structuredClone(item):null).filter(Boolean);
 return {contract:COMBAT_PROFILE_CONTRACT,version:COMBAT_PROFILE_VERSION,id:value.id,name:value.name,source:String(value.source??''),sourceVersion:value.sourceVersion??null,datasetSource:value.datasetSource??null,registryVersion:value.registryVersion??null,ruleset:value.ruleset??'SRD 5.2.1 / D&D 2024',kind:['npc','monster','animal','humanoid'].includes(value.kind)?value.kind:'monster',creatureType:value.creatureType??null,size:value.size??null,challengeRating:value.challengeRating??null,xp:Number.isInteger(value.xp)?value.xp:0,ac:value.ac,hp:value.hp,speed:value.speed??{walk:30},initiativeBonus:Number.isInteger(value.initiativeBonus)?value.initiativeBonus:null,abilities,savingThrows,skills:value.skills&&typeof value.skills==='object'?{...value.skills}:{},resistances:strings('resistances'),immunities:strings('immunities'),vulnerabilities:strings('vulnerabilities'),senses:strings('senses'),languages:strings('languages'),attacks:Array.isArray(value.attacks)?structuredClone(value.attacks):[],features:records('features'),spells:records('spells'),tactics:String(value.tactics??''),dataCoverage:value.dataCoverage??'full'};
}

export function creatureProfile(creature){
 if(!creature)throw Error('Varelsen saknas i registret.');
 const stat=creature.statBlock,abilities=Object.fromEntries(Object.entries(ABILITY_KEYS).map(([short,long])=>[long,Number(stat.abilities?.[short]??10)]));
 return normalizeCombatProfile({...stat,abilities,speed:stat.speed??{walk:stat.speedFeet??30,...(stat.flyFeet?{fly:stat.flyFeet}:{})},ac:stat.armorClass,hp:stat.hitPoints,id:creature.id,name:creature.name,kind:creature.kind??'monster',creatureType:creature.creatureType??stat.creatureType,size:creature.size??stat.size,initiativeBonus:stat.initiativeBonus??creature.initiative,challengeRating:creature.cr,xp:creature.xp,source:creature.source,sourceVersion:creature.sourceVersion,datasetSource:creature.datasetSource,registryVersion:creature.registryVersion,ruleset:creature.ruleset,dataCoverage:creature.dataCoverage??'full'});
}

export function npcCombatProfile(person){
 const stat=person?.rules?.statBlock;if(!stat)throw Error('Personen saknar ett stridsstatblock.');
 const abilities=Object.fromEntries(Object.entries(ABILITY_KEYS).map(([short,long])=>[long,Number(stat.abilities?.[short]??10)]));
 const attacks=(stat.actions??[]).filter(action=>action?.type==='melee'||action?.type==='ranged').map(action=>({name:action.name,kind:action.type,hitBonus:Number(action.toHit)||0,rangeFeet:action.rangeFeet??null,damageExpression:action.damage??'',damageType:action.damageType??''}));
 return normalizeCombatProfile({id:person.id,name:person.name,kind:'npc',challengeRating:null,xp:0,ac:stat.armorClass,hp:stat.hitPoints,speed:{walk:stat.speedFeet??30},abilities,savingThrows:stat.savingThrows,skills:stat.skills,resistances:stat.resistances,immunities:stat.immunities,attacks,features:(stat.actions??[]).filter(action=>!['melee','ranged'].includes(action?.type)).concat(stat.traits??[]),tactics:stat.tactics,source:'person-card'});
}

export function participantSnapshot(profile,{id,sourceId,groupId=null,name=profile.name,hp=profile.hp}={}){
 const normalized=normalizeCombatProfile(profile);
 return {id,sourceId,groupId,source:normalized.kind==='npc'?'npc':'monster',side:'opponent',name,hp,maxHp:normalized.hp,ac:normalized.ac,speed:typeof normalized.speed==='number'?normalized.speed:normalized.speed.walk??30,initiativeBonus:normalized.initiativeBonus??modifier(normalized.abilities.dexterity),savingThrows:{...normalized.savingThrows},attacks:structuredClone(normalized.attacks),features:[...normalized.features,...normalized.spells],profile:normalized,dead:false,knockedOut:false,deathSaves:{successes:0,failures:0,stable:false},conditions:[],tempHp:0,reactionAvailable:true,initiative:null};
}
