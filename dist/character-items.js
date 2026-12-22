import {SRD_ARMOR} from './character-rules.js';
import {validDeskImage} from './desk-image.js';
import {weapons,WEAPON_CATALOG_VERSION} from './weapon-catalog.js';
import {homebrewWeapons,HOMEBREW_WEAPON_CATALOG_VERSION} from './weapon-homebrew.js';

// Effect vocabulary and SRD 5.2.1 item records stay independent of form/UI.
export const CHARACTER_ITEMS_VERSION='character-items-v1.3.0';
export const CHARACTER_EFFECT_MODEL_VERSION='character-equipment-effects-v1.1.0';
const source='https://media.dndbeyond.com/compendium-images/srd/5.2/SRD_CC_v5.2.1.pdf';
const item=(id,name,slot,attune,effects,extra={})=>({id,name,slot,requiresAttunement:attune,effects,source,sourceVersion:'SRD 5.2.1',...extra});
export const MAGIC_ITEM_CATALOG=[
 item('armor-plus-1','Rustning +1','armor',false,[{type:'acBonus',value:1}],{baseArmorRequired:true}),
 item('armor-plus-2','Rustning +2','armor',false,[{type:'acBonus',value:2}],{baseArmorRequired:true}),
 item('armor-plus-3','Rustning +3','armor',false,[{type:'acBonus',value:3}],{baseArmorRequired:true}),
 item('shield-plus-1','Sköld +1','shield',false,[{type:'acBonus',value:1}],{baseAc:2}),
 item('shield-plus-2','Sköld +2','shield',false,[{type:'acBonus',value:2}],{baseAc:2}),
 item('shield-plus-3','Sköld +3','shield',false,[{type:'acBonus',value:3}],{baseAc:2}),
 item('weapon-plus-1','Vapen +1','weapon',false,[{type:'weaponAttackBonus',value:1},{type:'weaponDamageBonus',value:1}],{weaponRequired:true}),
 item('weapon-plus-2','Vapen +2','weapon',false,[{type:'weaponAttackBonus',value:2},{type:'weaponDamageBonus',value:2}],{weaponRequired:true}),
 item('weapon-plus-3','Vapen +3','weapon',false,[{type:'weaponAttackBonus',value:3},{type:'weaponDamageBonus',value:3}],{weaponRequired:true}),
 item('cloak-protection','Skyddskappa','body',true,[{type:'acBonus',value:1},{type:'savingThrowBonus',value:1}]),
 item('ring-protection','Skyddsring','ring',true,[{type:'acBonus',value:1},{type:'savingThrowBonus',value:1}]),
 item('amulet-health','Hälsans amulett','neck',true,[{type:'abilitySet',ability:'constitution',value:19}]),
 item('gauntlets-ogre-power','Ogrekraftens handskar','hands',true,[{type:'abilitySet',ability:'strength',value:19}]),
 item('stone-good-luck','Lyckoamulett (Luckstone)','wondrous',true,[{type:'savingThrowBonus',value:1},{type:'abilityCheckBonus',value:1}]),
 item('armor-resistance','Resistensrustning','armor',true,[],{baseArmorRequired:true,choiceEffect:true}),
 item('ring-resistance','Resistensring','ring',true,[],{choiceEffect:true}),
 item('boots-striding-springing','Gång- och språngstövlar','feet',true,[{type:'minimumSpeed',value:30}],{sourceNote:'Gäller gånghastighet när den är lägre än 30 fot.'})
];
export const ITEM_CATALOG_VERSION='srd-5.2.1-magic-items-1.0.0';
export const ITEM_SLOTS=[['armor','Rustning'],['shield','Sköld'],['weapon','Vapen'],['body','Kropp'],['ring','Ring'],['neck','Hals'],['hands','Händer'],['feet','Fötter'],['wondrous','Annat']];
export const ITEM_EFFECT_TYPES=[['acBonus','AC-bonus'],['weaponAttackBonus','Vapen: träffbonus'],['weaponDamageBonus','Vapen: skadebonus'],['abilityBonus','Grundegenskap: bonus'],['abilitySet','Grundegenskap: miniminivå'],['savingThrowBonus','Räddningsslag: bonus'],['abilityCheckBonus','Egenskapstest: bonus'],['speedBonus','Förflyttning: bonus'],['minimumSpeed','Förflyttning: miniminivå'],['resistance','Resistens']];
export const ABILITY_IDS=['strength','dexterity','constitution','intelligence','wisdom','charisma'];
export const DAMAGE_TYPES=['acid','bludgeoning','cold','fire','force','lightning','necrotic','piercing','poison','psychic','radiant','slashing','thunder'];
const integer=(n,min,max)=>Number.isInteger(Number(n))&&Number(n)>=min&&Number(n)<=max;
export function normalizeItemEffects(raw){
 if(raw==null)return [];
 if(!Array.isArray(raw)||raw.length>20)throw Error('Ett föremål kan ha högst 20 strukturerade effekter.');
 return raw.map(effect=>{if(!effect||!ITEM_EFFECT_TYPES.some(([type])=>type===effect.type))throw Error('Okänd utrustningseffekt.');const result={type:effect.type};
  if(['acBonus','weaponAttackBonus','weaponDamageBonus','abilityBonus','savingThrowBonus','abilityCheckBonus','speedBonus'].includes(result.type)){if(!integer(effect.value,-99,99))throw Error('Effektens värde måste vara ett heltal mellan −99 och 99.');result.value=Number(effect.value);}
  if(['abilitySet','minimumSpeed'].includes(result.type)){const min=result.type==='abilitySet'?1:0,max=result.type==='abilitySet'?30:999;if(!integer(effect.value,min,max))throw Error('Effektens målvärde är ogiltigt.');result.value=Number(effect.value);}
  if(['abilityBonus','abilitySet'].includes(result.type)){if(!ABILITY_IDS.includes(effect.ability))throw Error('Välj en grundegenskap för föremålseffekten.');result.ability=effect.ability;}
  if(result.type==='savingThrowBonus'&&effect.ability){if(!ABILITY_IDS.includes(effect.ability))throw Error('Välj en grundegenskap för bonusen på räddningsslag.');result.ability=effect.ability;}
  if(result.type==='resistance'){if(!DAMAGE_TYPES.includes(effect.damageType))throw Error('Välj en skadetyp för resistensen.');result.damageType=effect.damageType;}
  return result;
 });
}
function itemDefinition(entry){return MAGIC_ITEM_CATALOG.find(item=>item.id===entry.catalogItemId)??null;}
export function normalizeEquipmentEntries(entries){
 if(!Array.isArray(entries))return entries;
 return entries.map(entry=>{const definition=itemDefinition(entry),standardWeapon=weapons.find(item=>item.id===entry.weaponId),homebrewWeapon=homebrewWeapons.find(item=>item.id===entry.weaponId),weapon=standardWeapon??homebrewWeapon;let effects=normalizeItemEffects(entry.effects??definition?.effects??[]);if(definition?.choiceEffect&&entry.choiceDamageType)effects=[...effects.filter(effect=>effect.type!=='resistance'),{type:'resistance',damageType:entry.choiceDamageType}];const slot=definition?.slot??(ITEM_SLOTS.some(([id])=>id===entry.equipmentSlot)?entry.equipmentSlot:'');
  return {...entry,equipmentSlot:weapon?'weapon':slot,weaponId:weapon?.id??'',weaponCatalogVersion:standardWeapon?WEAPON_CATALOG_VERSION:homebrewWeapon?HOMEBREW_WEAPON_CATALOG_VERSION:'',weaponModifier:weapon&&Number.isInteger(Number(entry.weaponModifier))?Math.max(-3,Math.min(3,Number(entry.weaponModifier))):0,weaponMagic:entry.weaponMagic===true,weaponArtworkKey:/^[a-z0-9-]{1,80}$/.test(entry.weaponArtworkKey??'')?entry.weaponArtworkKey:'',weaponImage:validDeskImage(entry.weaponImage)&&entry.weaponImage.dataUrl.length<=120000?entry.weaponImage:null,equipped:entry.equipped===true,requiresAttunement:entry.requiresAttunement===true||definition?.requiresAttunement===true,attuned:entry.attuned===true,baseArmorId:SRD_ARMOR.some(armor=>armor.id===entry.baseArmorId)?entry.baseArmorId:'',linkedAttackId:String(entry.linkedAttackId??'').slice(0,160),choiceDamageType:DAMAGE_TYPES.includes(entry.choiceDamageType)?entry.choiceDamageType:'',effects,source:definition?.source??String(entry.source||homebrewWeapon?.source||(standardWeapon?'SRD 5.2.1':'')),sourceVersion:definition?.sourceVersion??String(entry.sourceVersion||homebrewWeapon?.sourceVersion||(standardWeapon?WEAPON_CATALOG_VERSION:''))};
 });
}
export function equipmentState(character={}, {strict=false}={}){
 const entries=normalizeEquipmentEntries(character.equipmentEntries??[]),equipped=entries.filter(entry=>entry.equipped);
 const errors=[];
 const counts=new Map();for(const entry of equipped){if(['armor','shield'].includes(entry.equipmentSlot))counts.set(entry.equipmentSlot,(counts.get(entry.equipmentSlot)??0)+1);}
 for(const [slot,count] of counts)if(count>1)errors.push(`Bara en ${slot==='armor'?'rustning':'sköld'} kan vara utrustad åt gången.`);
 const attuned=entries.filter(entry=>entry.requiresAttunement&&entry.attuned);if(attuned.length>3)errors.push('En rollperson kan vara attunerad till högst tre föremål.');const attunedCopies=new Set();for(const entry of attuned){const key=entry.catalogItemId||entry.name.trim().toLocaleLowerCase();if(attunedCopies.has(key))errors.push('Du kan inte vara attunerad till mer än en kopia av samma föremål.');attunedCopies.add(key);}
 const validAttuned=new Set(),acceptedAttunements=new Set();for(const entry of attuned){const key=entry.catalogItemId||entry.name.trim().toLocaleLowerCase();if(validAttuned.size<3&&!acceptedAttunements.has(key)){acceptedAttunements.add(key);validAttuned.add(entry.id);}}
 const active=equipped.filter(entry=>!entry.requiresAttunement||validAttuned.has(entry.id));
 const shield=active.find(entry=>entry.equipmentSlot==='shield'),armor=active.find(entry=>entry.equipmentSlot==='armor');
 const attacks=character.attackEntries??[],weapons=active.filter(item=>item.equipmentSlot==='weapon');if(weapons.length>2)errors.push('Högst två vapen kan hållas utrustade samtidigt.');for(const entry of weapons){if(!entry.linkedAttackId||!attacks.some(attack=>attack.id===entry.linkedAttackId))continue;const attack=attacks.find(value=>value.id===entry.linkedAttackId);if(attack.twoHanded&&(shield||weapons.length>1))errors.push('Ett tvåhandsvapen kräver båda händerna och kan inte användas med sköld eller annat vapen.');}
 if(strict&&errors.length)throw Error(errors[0]);
 const effects=[];for(const entry of active){if(entry.equipmentSlot==='armor'&&armor?.id!==entry.id||entry.equipmentSlot==='shield'&&shield?.id!==entry.id)continue;for(const effect of entry.effects){if(['weaponAttackBonus','weaponDamageBonus'].includes(effect.type)&&(!entry.linkedAttackId||!attacks.some(attack=>attack.id===entry.linkedAttackId)))continue;effects.push({itemId:entry.id,itemName:entry.name,equipped:true,attuned:!entry.requiresAttunement||entry.attuned,linkedAttackId:entry.linkedAttackId,...effect});}const modifier=Math.max(-3,Math.min(3,Number(entry.weaponModifier)||0));if(entry.equipmentSlot==='weapon'&&entry.weaponId&&modifier!==0&&entry.linkedAttackId&&attacks.some(attack=>attack.id===entry.linkedAttackId)&&!/^weapon-plus-/.test(entry.catalogItemId??'')){effects.push({itemId:entry.id,itemName:entry.name,equipped:true,attuned:true,linkedAttackId:entry.linkedAttackId,type:'weaponAttackBonus',value:modifier},{itemId:entry.id,itemName:entry.name,equipped:true,attuned:true,linkedAttackId:entry.linkedAttackId,type:'weaponDamageBonus',value:modifier});}}
 const combined=[];for(const effect of effects){const key=[effect.itemName.toLocaleLowerCase(),effect.type,effect.ability??'',effect.damageType??'',effect.linkedAttackId??''].join('|'),existing=combined.find(item=>item.combineKey===key);if(!existing)combined.push({...effect,combineKey:key});else if(Number(effect.value)>Number(existing.value))existing.value=effect.value;}for(const effect of combined)delete effect.combineKey;
 return {entries,active,armor,shield,effects:combined,attunedCount:attuned.length,errors};
}
export function equipmentEffectSummary(character={}){return equipmentState(character).effects.map(({itemId,itemName,...effect})=>({itemId,itemName,...effect}));}
export function effectiveCharacter(character={}){
 const state=equipmentState(character),score={};for(const ability of ABILITY_IDS){const base=Number(character[ability]??10),sets=state.effects.filter(effect=>effect.type==='abilitySet'&&effect.ability===ability).map(effect=>effect.value);const setValue=sets.length?Math.max(base,...sets):base;score[ability]=setValue+state.effects.filter(effect=>effect.type==='abilityBonus'&&effect.ability===ability).reduce((sum,effect)=>sum+effect.value,0);}
 const tracksArmor=state.entries.some(entry=>entry.equipmentSlot==='armor'),tracksShield=state.entries.some(entry=>entry.equipmentSlot==='shield'),wornArmor=state.entries.find(entry=>entry.equipped&&entry.equipmentSlot==='armor'),wornShield=state.entries.find(entry=>entry.equipped&&entry.equipmentSlot==='shield'),armorBaseId=tracksArmor?(wornArmor?.baseArmorId||(wornArmor?character.armorId:'unarmored')):character.armorId,armor=SRD_ARMOR.find(item=>item.id===armorBaseId)??SRD_ARMOR[0],dex=Math.floor((score.dexterity-10)/2),klass=String(character.className??'').toLowerCase();let ac=Number(character.ac??10);
 if(character.calculationMode!=='manual'){
  ac=armor.base+(armor.maxDex===0?0:Math.min(dex,armor.maxDex??dex));
  if(armor.id==='unarmored'&&klass.startsWith('barbarian'))ac=10+dex+Math.floor((score.constitution-10)/2);
  if(armor.id==='unarmored'&&klass.startsWith('monk')&&!wornShield)ac=10+dex+Math.floor((score.wisdom-10)/2);
  if(wornShield)ac+=Number(itemDefinition(wornShield)?.baseAc??2);
  else if(!tracksShield&&character.shieldEquipped)ac+=2;
 }else if(wornShield)ac+=Number(itemDefinition(wornShield)?.baseAc??2);
 ac+=state.effects.filter(effect=>effect.type==='acBonus').reduce((sum,effect)=>sum+effect.value,0);
 const speedEffects=state.effects.filter(effect=>effect.type==='speedBonus').reduce((sum,effect)=>sum+effect.value,0),minimum=Math.max(0,...state.effects.filter(effect=>effect.type==='minimumSpeed').map(effect=>effect.value));
 const spellAbility=String(character.spellcastingAbility??'').toLowerCase(),spellDelta=ABILITY_IDS.includes(spellAbility)&&character.calculationMode!=='manual'?Math.floor((score[spellAbility]-10)/2)-Math.floor((Number(character[spellAbility]??10)-10)/2):0,speciesAbility=String(character.speciesSpellAbility??'').toLowerCase(),speciesDelta=ABILITY_IDS.includes(speciesAbility)&&character.calculationMode!=='manual'?Math.floor((score[speciesAbility]-10)/2)-Math.floor((Number(character[speciesAbility]??10)-10)/2):0;
 return {...character,...score,spellAttack:Number(character.spellAttack??0)+spellDelta,spellSaveDc:Number(character.spellSaveDc??0)+spellDelta,speciesSpellAttack:Number(character.speciesSpellAttack??0)+speciesDelta,speciesSpellSaveDc:Number(character.speciesSpellSaveDc??0)+speciesDelta,ac,baseValues:{ac:character.ac,abilities:Object.fromEntries(ABILITY_IDS.map(id=>[id,character[id]])),speed:character.speed},effective:{ac,abilities:score,speed:Math.max(Number(character.speed??0)+speedEffects,minimum),initiative:Number(character.initiative??0),spellAttack:Number(character.spellAttack??0)+spellDelta,spellSaveDc:Number(character.spellSaveDc??0)+spellDelta,savingThrows:state.effects.filter(effect=>effect.type==='savingThrowBonus').reduce((sum,effect)=>sum+effect.value,0),resistances:[...new Set(state.effects.filter(effect=>effect.type==='resistance').map(effect=>effect.damageType))],sources:state.effects,attunedCount:state.attunedCount,validationErrors:state.errors}};
}
export function equipmentAttackBonuses(character={},attackId=''){
 const effects=equipmentState(character).effects.filter(effect=>effect.linkedAttackId===attackId);
 return {attack:effects.filter(effect=>effect.type==='weaponAttackBonus').reduce((sum,effect)=>sum+effect.value,0),damage:effects.filter(effect=>effect.type==='weaponDamageBonus').reduce((sum,effect)=>sum+effect.value,0),sources:effects};
}
export function equipmentSavingBonus(character={},ability=''){
 return equipmentState(character).effects.filter(effect=>effect.type==='savingThrowBonus'&&(!effect.ability||effect.ability===ability)).reduce((sum,effect)=>sum+effect.value,0);
}
export function equipmentSkillBonus(character={}){return equipmentState(character).effects.filter(effect=>effect.type==='abilityCheckBonus').reduce((sum,effect)=>sum+effect.value,0);}
