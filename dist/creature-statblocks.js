import {SRD_CREATURE_ATTRIBUTION,SRD_CREATURE_DATA_LICENSE,SRD_CREATURE_DATA_SOURCE,SRD_CREATURE_DATA_VERSION,srdCreatureRecords} from './srd-creature-records.js';

export const CREATURE_STATBLOCKS_VERSION='2.0.0';
export const CREATURE_SOURCE_VERSION='SRD 5.2.1';
export const CREATURE_SOURCE='https://www.dndbeyond.com/srd';
export const CREATURE_SOURCE_TITLE='System Reference Document 5.2.1';
export const CREATURE_SOURCE_LICENSE=SRD_CREATURE_DATA_LICENSE;
export const CREATURE_SOURCE_ATTRIBUTION=SRD_CREATURE_ATTRIBUTION;
export const CREATURE_DATASET_SOURCE=SRD_CREATURE_DATA_SOURCE;
export const CREATURE_DATASET_VERSION=SRD_CREATURE_DATA_VERSION;

const xpByCr={'0':10,'1/8':25,'1/4':50,'1/2':100,'1':200,'2':450,'3':700,'4':1100,'5':1800,'6':2300,'7':2900,'8':3900,'9':5000,'10':5900,'11':7200,'12':8400,'13':10000,'14':11500,'15':13000,'16':15000,'17':18000,'18':20000,'19':22000,'20':25000,'21':33000,'22':41000,'23':50000,'24':62000,'25':75000,'26':90000,'27':105000,'28':120000,'29':135000,'30':155000};
const abilityNames={str:'strength',dex:'dexterity',con:'constitution',int:'intelligence',wis:'wisdom',cha:'charisma'};
const records=items=>Array.isArray(items)?items:[];
const textRecord=item=>typeof item==='string'?{name:item.split(':')[0],detail:item}:({name:String(item?.name??''),detail:String(item?.description??'')});
const asStrings=items=>records(items).map(item=>typeof item==='string'?item:String(item?.name??'')).filter(Boolean);
function statBlock(record){
 const block=record.block??{},actions=records(block.actions),attacks=[],features=[];
 for(const action of actions){
  if(Number.isFinite(Number(action.attack_bonus))||Array.isArray(action.damage)){
   const description=String(action.description??''),damages=records(action.damage),rangeMatch=description.match(/range\s+(\d+)\s*\/\s*(\d+)\s*ft\.?/i),reachMatch=description.match(/reach\s+(\d+)\s*ft\.?/i);
   const kind=/melee\s+or\s+ranged/i.test(description)?'melee-or-ranged':/^ranged/i.test(description.trim())?'ranged':'melee';
   attacks.push({name:String(action.name??'Attack'),kind,hitBonus:Number(action.attack_bonus)||0,damageExpression:damages.map(damage=>String(damage.dice??'')).filter(Boolean).join(' + '),damageType:damages.map(damage=>String(damage.type??'')).filter(Boolean).join(' + '),...(rangeMatch?{rangeFeet:[Number(rangeMatch[1]),Number(rangeMatch[2])]}:{}),...(reachMatch?{reachFeet:Number(reachMatch[1])}:{}),detail:description});
  }else features.push(textRecord(action));
 }
 for(const key of ['traits','bonus_actions','reactions','legendary_actions'])features.push(...records(block[key]).map(textRecord));
 const abilities=Object.fromEntries(Object.entries(abilityNames).map(([short,long])=>[short,Number(block.ability_scores?.[short]??10)]));
 const savingThrows=Object.fromEntries(Object.entries(block.saving_throws??{}).map(([short,value])=>[abilityNames[short]??short,Number(value)]));
 const senses=Object.entries(block.senses??{}).map(([name,value])=>`${name.replaceAll('_',' ')} ${value}${name==='passive_perception'?'':' ft.'}`);
 if(records(block.condition_immunities).length)features.push({name:'Condition immunities',detail:records(block.condition_immunities).join(', ')});
 return {armorClass:record.ac,hitPoints:record.hp,speed:block.speed??{walk:30},abilities,savingThrows,skills:block.skills??{},resistances:asStrings(block.damage_resistances),immunities:[...asStrings(block.damage_immunities),...asStrings(block.condition_immunities)],vulnerabilities:asStrings(block.damage_vulnerabilities),attacks,features,spells:[],size:record.size,creatureType:record.type,senses,languages:records(block.languages),initiativeBonus:record.initiative};
}
const slug=value=>String(value??'').toLocaleLowerCase('en-US').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');

export const creatureStatblocks=Object.freeze(Object.fromEntries(srdCreatureRecords.map(record=>{
 const cr=String(record.cr??'0'),profile=statBlock(record),id=slug(record.id||record.name);
 return [id,{id,name:record.name,kind:record.type==='beast'?'animal':record.type==='humanoid'?'humanoid':'monster',creatureType:record.type,size:record.size,cr,xp:xpByCr[cr]??0,ac:record.ac,hp:record.hp,initiative:record.initiative,statBlock:profile,source:CREATURE_SOURCE,sourceVersion:CREATURE_SOURCE_VERSION,datasetSource:CREATURE_DATASET_SOURCE,registryVersion:`${CREATURE_STATBLOCKS_VERSION}+data-${CREATURE_DATASET_VERSION}`,ruleset:'SRD 5.2.1 / D&D 2024',edition:'SRD 5.2.1 · D&D 2024',dataCoverage:'full'}];
})));
