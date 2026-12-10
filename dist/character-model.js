import {normalizeAttacks} from './character-attacks.js';
import {normalizeResources,classForName,proficiencyBonusForLevel} from './character-rules.js';
import {normalizeRecords} from './character-records.js';

export const CHARACTER_MODEL_VERSION='character-model-v5';
export const numericFields={level:[1,20,1],ac:[0,99,10],initiative:[-30,30,0],hp:[0,9999,10],maxHp:[1,9999,10],tempHp:[0,9999,0],speed:[0,999,30],proficiency:[0,20,2],hitDiceTotal:[0,20,1],hitDiceRemaining:[0,20,1],hitDieSize:[4,12,8],exhaustion:[0,6,0],spellAttack:[-20,50,0],spellSaveDc:[0,99,0],spellPointsCurrent:[0,999999,0],spellPointsMax:[0,999999,0],strength:[1,30,10],dexterity:[1,30,10],constitution:[1,30,10],intelligence:[1,30,10],wisdom:[1,30,10],charisma:[1,30,10],cp:[0,999999999,0],sp:[0,999999999,0],ep:[0,999999999,0],gp:[0,999999999,0],pp:[0,999999999,0]};
export const textFields=['name','player','ancestry','lineage','size','className','subclass','spellcastingAbility','background','skills','features','languages','defenses','attacks','spells','spellSlots','equipment','inventory','notes','hitDice','deathSaves'];
export function characterDefaults(character={}){
  const result={...Object.fromEntries(textFields.map(key=>[key,''])),...Object.fromEntries(Object.entries(numericFields).map(([key,[,,value]])=>[key,value])),portrait:'',attackEntries:[],resources:[],featureEntries:[],equipmentEntries:[],spellEntries:[],...character};
  if(!Object.hasOwn(character,'hitDieSize'))result.hitDieSize=classForName(result.className)?.hitDie??8;
  if(!Object.hasOwn(character,'hitDiceTotal'))result.hitDiceTotal=result.level;
  if(!Object.hasOwn(character,'hitDiceRemaining'))result.hitDiceRemaining=result.hitDiceTotal;
  const level=Number(result.level);
  result.proficiency=proficiencyBonusForLevel(Number.isInteger(level)&&level>=1&&level<=20?level:1);
  result.attackEntries=normalizeAttacks(character.attackEntries);result.resources=normalizeResources(character.resources);for(const [kind,key] of [['features','featureEntries'],['equipment','equipmentEntries'],['spells','spellEntries']])result[key]=normalizeRecords(kind,character[key]);return result;
}
export function parseCharacter(values,original={}){
  const result=characterDefaults(original);
  for(const key of textFields)if(Object.hasOwn(values,key)){
    if(typeof values[key]!=='string'||values[key].length>12000)throw Error('Ogiltig text i '+key+'.');
    result[key]=values[key];
  }
  if(Object.hasOwn(values,'portrait')){
    const portrait=values.portrait;
    if(typeof portrait!=='string'||portrait.length>160_000||portrait!==''&&!/^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/.test(portrait))throw Error('Porträttet måste vara en JPEG-bild under 120 kB.');
    result.portrait=portrait;
  }
  for(const [key,[min,max]] of Object.entries(numericFields))if(Object.hasOwn(values,key)){
    const value=(typeof values[key]!=='number'&&typeof values[key]!=='string')||values[key]===''?NaN:Number(values[key]);
    if(!Number.isInteger(value)||value<min||value>max)throw Error('Ogiltigt värde i '+key+'.');
    result[key]=value;
  }
  result.proficiency=proficiencyBonusForLevel(result.level);
  if(result.hitDiceRemaining>result.hitDiceTotal)throw Error('Återstående Hit Dice kan inte överstiga totalen.');
  if(![4,6,8,10,12].includes(result.hitDieSize))throw Error('Välj en giltig Hit Die: d4, d6, d8, d10 eller d12.');
  if(Object.hasOwn(values,'resources')){
    let resources=values.resources;try{if(typeof resources==='string')resources=JSON.parse(resources);}catch{throw Error('Resurserna kunde inte läsas.');}
    result.resources=normalizeResources(resources);
  }else result.resources=normalizeResources(result.resources);
  if(Object.hasOwn(values,'attackEntries'))result.attackEntries=normalizeAttacks(values.attackEntries);for(const [kind,key] of [['features','featureEntries'],['equipment','equipmentEntries'],['spells','spellEntries']])if(Object.hasOwn(values,key))result[key]=normalizeRecords(kind,values[key]);
  if(!result.name.trim())throw Error('Ange rollpersonens namn.');
  if(result.hp>result.maxHp)throw Error('Nuvarande HP kan inte vara högre än max HP.');
  if(result.spellPointsCurrent>result.spellPointsMax)throw Error('Kvarvarande Spell points kan inte överstiga maxvärdet.');
  return result;
}
