import {backgroundForId} from './character-rules.js';

export const CHARACTER_ORIGIN_VERSION='phb-2024-origin-choices-v1';
export const ORIGIN_ABILITIES=['strength','dexterity','constitution','intelligence','wisdom','charisma'];
const defaultCustomAbilities=['strength','dexterity','constitution'];

export function normalizeBackgroundAbilityChoice(choice={},backgroundId=''){
  const background=backgroundForId(backgroundId),mode=choice?.mode==='two-one'?'two-one':'three-one';
  const allowed=background?.abilityScores??ORIGIN_ABILITIES;
  let abilities=background?allowed:[...(Array.isArray(choice?.abilities)?choice.abilities:defaultCustomAbilities)];
  abilities=[...new Set(abilities.filter(ability=>ORIGIN_ABILITIES.includes(ability)&&allowed.includes(ability)))].slice(0,3);
  if(abilities.length!==3)abilities=[...allowed].slice(0,3);
  let plus2=String(choice?.plus2??''),plus1=String(choice?.plus1??'');
  if(!abilities.includes(plus2))plus2='';
  if(!abilities.includes(plus1)||plus1===plus2)plus1='';
  if(mode==='two-one'&&(!plus2||!plus1)){
    plus2=abilities[0];plus1=abilities[1];
  }
  return {mode,abilities,plus2,plus1};
}

export function backgroundAbilityBonuses(choice={},backgroundId=''){
  const result=Object.fromEntries(ORIGIN_ABILITIES.map(ability=>[ability,0]));
  if(!backgroundId)return result;
  const normalized=normalizeBackgroundAbilityChoice(choice,backgroundId);
  if(normalized.mode==='two-one'){
    result[normalized.plus2]=2;result[normalized.plus1]=1;
  }else for(const ability of normalized.abilities)result[ability]=1;
  return result;
}
