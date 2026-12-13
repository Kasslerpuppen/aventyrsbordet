import test from 'node:test';
import assert from 'node:assert/strict';
import {characterDefaults,parseCharacter} from '../dist/character-model.js';
import {effectiveCharacter,equipmentState,MAGIC_ITEM_CATALOG,ITEM_CATALOG_VERSION} from '../dist/character-items.js';
import {attackValues,combatAttacksForCharacter,createWeaponAttack} from '../dist/character-attacks.js';
import {normalizeEquipmentEntries} from '../dist/character-items.js';
import {deriveCharacter,savingThrowValues,skillValues} from '../dist/character-progression.js';
import {makeTransfer,parseTransferJSON,CHARACTER_TRANSFER_VERSION,CHARACTER_SAVE_VERSION} from '../dist/character-transfer.js';
import {characterDeskCards} from '../dist/character-desk-model.js';

const gear=(id,catalogItemId,extra={})=>{const definition=MAGIC_ITEM_CATALOG.find(item=>item.id===catalogItemId);return {id,name:definition?.name??id,quantity:1,category:'Magi',catalogItemId,catalogVersion:ITEM_CATALOG_VERSION,equipmentSlot:definition?.slot??'',requiresAttunement:definition?.requiresAttunement??false,equipped:false,attuned:false,effects:definition?.effects??[],...extra};};
const hero=(extra={})=>characterDefaults({id:'hero-items',name:'Astra',className:'Fighter',experiencePoints:0,baseAbilityScores:{strength:16,dexterity:18,constitution:14,intelligence:10,wisdom:10,charisma:10,...extra.baseAbilityScores,...(extra.dexterity!==undefined?{dexterity:extra.dexterity}:{})},armorId:'chain-mail',classSkillProficiencies:['athletics','perception'],attackEntries:[{id:'sword',name:'Långsvärd',ability:'strength',proficient:true,damageDice:'1d8',damageType:'slashing',addAbilityDamage:true}],...extra});

test('equipped magical heavy armor respects both positive and negative Dexterity modifiers',()=>{
 for(const dexterity of [18,8]){const character=hero({dexterity,equipmentEntries:[gear('armor','armor-plus-1',{equipped:true,baseArmorId:'chain-mail'})]});assert.equal(effectiveCharacter(character).ac,17);}
 const mediumPositive=hero({dexterity:18,equipmentEntries:[gear('armor','armor-plus-1',{equipped:true,baseArmorId:'hide'})]});assert.equal(effectiveCharacter(mediumPositive).ac,15);
 const mediumNegative=hero({dexterity:8,equipmentEntries:[gear('armor','armor-plus-1',{equipped:true,baseArmorId:'hide'})]});assert.equal(effectiveCharacter(mediumNegative).ac,12);
});

test('magical shield adds its basic shield AC and magical bonus once; armor choice is exclusive',()=>{
 const character=hero({equipmentEntries:[gear('shield','shield-plus-1',{equipped:true})]});assert.equal(effectiveCharacter(character).ac,19);
 const switched=hero({equipmentEntries:[gear('shield','shield-plus-1',{equipped:false})]});assert.equal(effectiveCharacter(switched).ac,16);
 const invalid=hero({equipmentEntries:[gear('a','armor-plus-1',{equipped:true}),gear('b','armor-plus-2',{equipped:true})]});assert.throws(()=>parseCharacter({equipmentEntries:JSON.stringify(invalid.equipmentEntries)},invalid),/en rustning/i);
});

test('tracked armor and shields control automatic AC while legacy fields remain fallbacks',()=>{
 const armor={id:'mundane-armor',name:'Ringbrynja',quantity:1,category:'Utrustning',equipmentSlot:'armor',baseArmorId:'chain-mail',equipped:false,effects:[]};
 const stored=hero({dexterity:18,equipmentEntries:[armor]});assert.equal(effectiveCharacter(stored).ac,14,'an inventory armor entry that is not worn does not contribute AC');
 assert.equal(effectiveCharacter({...stored,equipmentEntries:[{...armor,equipped:true}]}).ac,16,'wearing the armor applies its base AC');
 const shield={id:'mundane-shield',name:'Sköld',quantity:1,category:'Utrustning',equipmentSlot:'shield',equipped:false,effects:[]};
 const legacyShield=hero({shieldEquipped:true,equipmentEntries:[shield]});assert.equal(effectiveCharacter(legacyShield).ac,16,'an inventory shield row takes control from the legacy AC checkbox even while unequipped');
 assert.equal(effectiveCharacter({...legacyShield,equipmentEntries:[{...shield,equipped:true}]}).ac,18,'wearing the tracked shield adds its AC exactly once');
});

test('weapon art data, magic colors and modifier bonuses persist with linked equipment',()=>{
 const attack=createWeaponAttack('bastard-sword',{strength:16}),image={contract:'aventyrsbordet.desk-image',version:1,dataUrl:'data:image/jpeg;base64,AAAA',width:1,height:1};
 const item=normalizeEquipmentEntries([{id:'bastard',name:'Bastardsvärd',category:'Utrustning',equipmentSlot:'weapon',weaponId:'bastard-sword',weaponModifier:2,weaponMagic:true,weaponArtworkKey:'bastard-sword',weaponImage:image,equipped:true,linkedAttackId:attack.id}])[0];
 const character=hero({attackEntries:[attack],equipmentEntries:[item]});const values=attackValues(attack,character);
 assert.equal(values.attackBonus,5);assert.equal(values.equipmentDamageBonus,2);assert.equal(item.weaponImage.dataUrl,image.dataUrl);assert.equal(item.source,'Äventyrsbordet');
 const reopened=parseCharacter({equipmentEntries:JSON.stringify([item]),attackEntries:JSON.stringify([attack])},character);assert.equal(reopened.equipmentEntries[0].weaponImage.dataUrl,image.dataUrl);assert.equal(attackValues(reopened.attackEntries[0],reopened).equipmentDamageBonus,2);
});
test('weapon effects apply only to the linked equipped weapon and are removed without stale bonuses',()=>{
 const attack=hero().attackEntries[0],entry=gear('weapon','weapon-plus-1',{equipped:true,linkedAttackId:attack.id});
 const character=hero({equipmentEntries:[entry]});const values=attackValues(attack,character);assert.equal(values.attackBonus,6);assert.equal(values.damageExpression,'1d8+4');assert.equal(values.equipmentAttackBonus,1);assert.deepEqual(values.equipmentSources.map(source=>source.itemName),['Vapen +1','Vapen +1']);
 assert.equal(attackValues(attack,hero({equipmentEntries:[{...entry,equipped:false}]})).attackBonus,5);
 assert.equal(attackValues(attack,hero({equipmentEntries:[{...entry,linkedAttackId:'other'}]})).attackBonus,5);
});

test('attunement, combined bonuses, ability changes and effect attribution are calculated together',()=>{
 const character=hero({equipmentEntries:[gear('cloak','cloak-protection',{equipped:true,attuned:true}),gear('ring','ring-protection',{equipped:true,attuned:true}),gear('strength','gauntlets-ogre-power',{equipped:true,attuned:true}),gear('custom','homebrew',{name:'Vandrarkristall',equipmentSlot:'wondrous',equipped:true,requiresAttunement:false,effects:[{type:'speedBonus',value:5},{type:'resistance',damageType:'fire'},{type:'abilityCheckBonus',value:1}]})]});
 const effective=effectiveCharacter(character);assert.equal(effective.strength,19);assert.equal(effective.ac,18);assert.equal(effective.effective.speed,35);assert.deepEqual(effective.effective.resistances,['fire']);assert.equal(savingThrowValues(character)[0].bonus,8);assert.equal(skillValues(character).find(skill=>skill.id==='athletics').bonus,7);assert.deepEqual(effective.effective.sources.map(source=>source.itemName),['Skyddskappa','Skyddskappa','Skyddsring','Skyddsring','Ogrekraftens handskar','Vandrarkristall','Vandrarkristall','Vandrarkristall']);
 assert.equal(characterDeskCards(character)[0].appearance.includes('AC 18'),true);
 assert.equal(combatAttacksForCharacter(character)[0].attackBonus,6,'effective Strength and weapon proficiency feed the combat attack');
});

test('inventory alone is inactive, unequipping and removing recalculate from the base, and manual values stay intact',()=>{
 const inventoryOnly=hero({equipmentEntries:[gear('cloak','cloak-protection',{attuned:true})]});assert.equal(effectiveCharacter(inventoryOnly).ac,16);assert.equal(equipmentState(inventoryOnly).effects.length,0);
 const equipped=hero({equipmentEntries:[gear('cloak','cloak-protection',{equipped:true,attuned:true})]});assert.equal(effectiveCharacter(equipped).ac,17);
 const removed=hero({equipmentEntries:[]});assert.equal(effectiveCharacter(removed).ac,16);
 const manual=hero({calculationMode:'manual',ac:23,strength:14,manualSaveBonuses:{strength:7},attackEntries:[{id:'sword',name:'Långsvärd',ability:'strength',manualAttackBonus:12,manualDamageBonus:4,damageDice:'1d8',addAbilityDamage:true}],equipmentEntries:[gear('cloak','cloak-protection',{equipped:true,attuned:true}),gear('gauntlets','gauntlets-ogre-power',{equipped:true,attuned:true})]});
 const effectiveManual=effectiveCharacter(manual);assert.equal(manual.ac,23);assert.equal(effectiveManual.ac,24);assert.equal(manual.strength,14);assert.equal(effectiveManual.strength,19);assert.equal(savingThrowValues(manual)[0].bonus,8);assert.equal(attackValues(manual.attackEntries[0],manual).attackBonus,12);assert.equal(attackValues(manual.attackEntries[0],manual).damageExpression,'1d8+4');
});

test('attunement cap and two-handed weapon/shield incompatibility are enforced',()=>{
 const four=['cloak-protection','ring-protection','gauntlets-ogre-power','amulet-health'].map((id,index)=>gear(`item-${index}`,id,{equipped:true,attuned:true}));
 const overAttuned=hero({equipmentEntries:four});assert.throws(()=>parseCharacter({equipmentEntries:JSON.stringify(overAttuned.equipmentEntries)},overAttuned),/högst tre/i);
 const attack={...hero().attackEntries[0],twoHanded:true};
 const incompatible=hero({attackEntries:[attack],equipmentEntries:[gear('weapon','weapon-plus-1',{equipped:true,linkedAttackId:attack.id}),gear('shield','shield-plus-1',{equipped:true})]});assert.throws(()=>parseCharacter({equipmentEntries:JSON.stringify(incompatible.equipmentEntries)},incompatible),/tvåhandsvapen/i);
});

test('custom effects use the same validated schema and character transfer preserves equipment through reopen',async()=>{
 assert.throws(()=>hero({equipmentEntries:[gear('custom','custom',{effects:[{type:'resistance',damageType:'imaginary'}]})]}),/skadetyp/i);
 const character=parseCharacter({equipmentEntries:[gear('armor','armor-plus-2',{equipped:true,baseArmorId:'chain-mail'}),gear('ring','ring-protection',{equipped:true,attuned:true})]},hero());
 const transfer=await makeTransfer(character),reopened=await parseTransferJSON(JSON.stringify(transfer));assert.equal(transfer.version,CHARACTER_TRANSFER_VERSION);assert.equal(transfer.version,10);assert.equal(CHARACTER_SAVE_VERSION,5);assert.equal(reopened.character.equipmentEntries[0].catalogItemId,'armor-plus-2');assert.equal(effectiveCharacter(reopened.character).ac,19);assert.equal(reopened.character.equipmentEntries[1].attuned,true);
 const previousFormat=await parseTransferJSON(JSON.stringify({...transfer,version:9}));assert.equal(previousFormat.version,10);assert.equal(effectiveCharacter(previousFormat.character).ac,19,'v9 equipment transfers upgrade without losing active armor or effects');
});


test('Constitution equipment changes HP at every level, preserves wounds and reverses without stacking',()=>{
 for(const experiencePoints of [0,6500,355000]){
  const base=hero({experiencePoints}),amulet=gear('health','amulet-health',{equipped:true,attuned:true});
  const worn=deriveCharacter({...base,hp:base.maxHp-3,equipmentEntries:[amulet]},{previous:{...base,hp:base.maxHp-3},preserveCurrentHp:true});
  assert.equal(worn.maxHp,base.maxHp+2*base.level);
  assert.equal(worn.hp,worn.maxHp-3);
  assert.equal(worn.constitution,base.constitution,'base CON stays intact');
  assert.equal(deriveCharacter(worn).maxHp,worn.maxHp,'recalculation never stacks HP');
  const removed=deriveCharacter({...worn,equipmentEntries:[]},{previous:worn,preserveCurrentHp:true});
  assert.equal(removed.maxHp,base.maxHp);assert.equal(removed.hp,base.maxHp-3);
  for(const flags of [{equipped:false,attuned:true},{equipped:true,attuned:false}])assert.equal(hero({experiencePoints,equipmentEntries:[{...amulet,...flags}]}).maxHp,base.maxHp);
 }
 const strong=hero({baseAbilityScores:{strength:16,dexterity:18,constitution:20,intelligence:10,wisdom:10,charisma:10}});
 assert.equal(deriveCharacter({...strong,equipmentEntries:[gear('health','amulet-health',{equipped:true,attuned:true})]}).maxHp,strong.maxHp);
 const manual=hero({calculationMode:'manual',maxHp:47,initiative:8,equipmentEntries:[gear('health','amulet-health',{equipped:true,attuned:true})]});
 assert.equal(manual.maxHp,47);assert.equal(manual.initiative,8);
});

test('Dexterity equipment and Luckstone affect initiative; effective Constitution affects short-rest healing',async()=>{
 const dex=gear('dex','',{equipped:true,effects:[{type:'abilityBonus',ability:'dexterity',value:2}]}),luck=gear('luck','stone-good-luck',{equipped:true,attuned:true});
 const base=hero(),equipped=hero({equipmentEntries:[dex,luck]});assert.equal(equipped.initiative,base.initiative+2);
 const {finishRest}=await import('../dist/character-rest.js');
 const worn=hero({equipmentEntries:[gear('health','amulet-health',{equipped:true,attuned:true})],hp:1});
 const rested=finishRest(worn,'short',{hitDiceToSpend:1,random:()=>0}).character;
 assert.equal(rested.hp,6,'a roll of 1 gains effective CON +4');
 assert.equal(finishRest(worn,'long').character.hp,worn.maxHp);
});
