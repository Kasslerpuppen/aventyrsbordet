import {normalizeCombatProfile} from './combat-profile.js';

export const CUSTOM_CREATURE_VERSION='custom-creature-1.0.0';
const abilities=['strength','dexterity','constitution','intelligence','wisdom','charisma'];

export function createCustomCreatureProfile(input={},id=`custom-creature-${crypto.randomUUID?.()??Date.now()}`){
 const integer=(value,label,min,max)=>{const number=Number(value);if(!Number.isInteger(number)||number<min||number>max)throw Error(`${label} måste vara ett heltal mellan ${min} och ${max}.`);return number};
 const ac=integer(input.ac,'Rustningsklass',1,40),hp=integer(input.hp,'Träffpoäng',1,10000),speed=integer(input.speed??30,'Förflyttning',0,1000);
 const scores=Object.fromEntries(abilities.map(key=>[key,integer(input[key]??10,key,1,30)]));
 const hitBonus=integer(input.hitBonus??0,'Attackbonus',-20,40),xp=integer(input.xp??0,'XP',0,10000000);
 const name=String(input.name??'').trim()||'Ny varelse',source=String(input.source??'').trim()||'Egen källa',ruleset=String(input.ruleset??'').trim()||'Eget regelsystem';
 const attackName=String(input.attackName??'').trim()||'Attack',damageExpression=String(input.damageExpression??'').trim()||'1d6',damageType=String(input.damageType??'').trim()||'bludgeoning';
 const features=String(input.features??'').split(/\n+/).map(item=>item.trim()).filter(Boolean);
 const profile=normalizeCombatProfile({id,name,kind:'monster',ruleset,challengeRating:String(input.challengeRating??'').trim()||null,xp,ac,hp,speed:{walk:speed},abilities:scores,savingThrows:{},skills:{},resistances:[],immunities:[],vulnerabilities:[],attacks:[{name:attackName,kind:'melee',hitBonus,reachFeet:5,damageExpression,damageType}],features,tactics:String(input.tactics??'').trim(),source,sourceVersion:'user-provided',registryVersion:CUSTOM_CREATURE_VERSION,dataCoverage:'full'});
 return profile;
}
