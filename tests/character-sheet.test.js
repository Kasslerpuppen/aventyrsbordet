import test from 'node:test';
import assert from 'node:assert/strict';
import {characterDefaults,parseCharacter,characterFormMarkup,numericFields,textFields} from '../dist/character-sheet.js';
import {normalizeAttack,createWeaponAttack,attackValues,rollAttackDice} from '../dist/character-attacks.js';
import {weapons,WEAPON_CATALOG_VERSION} from '../dist/weapon-catalog.js';
import {homebrewWeapons,HOMEBREW_WEAPON_CATALOG_VERSION} from '../dist/weapon-homebrew.js';
import {createInitialState,validateState} from '../dist/model.js';
test('expanded sheet survives workspace export and reopen',()=>{
  const state=createInitialState(),old=characterDefaults({id:state.players[0].id});
  const sheet=parseCharacter({name:'Testhjälte',className:'Fighter',classSkillProficiencies:JSON.stringify(['athletics','perception']),backgroundId:'custom',backgroundName:'Sjöfarare',backgroundSkillProficiencies:JSON.stringify(['insight','survival']),experiencePoints:'300',tempHp:'7',gp:'42',strength:'17',inventory:'2 rep\n1 lykta',spells:'Ljus',spellSlots:'Nivå 1: 2 av 2',background:'Sjöfarare på Nordhavet'},old);
  state.players[0]=sheet;
  const reopened=validateState(JSON.parse(JSON.stringify(state))).players[0];
  assert.deepEqual(reopened,sheet);
  assert.equal(reopened.id,old.id);assert.equal(reopened.level,2);assert.equal(reopened.className,'Fighter');
  assert.equal(reopened.tempHp,7);assert.equal(reopened.gp,42);assert.equal(reopened.maxHp,16);assert.equal(reopened.hp,16);
  for(const field of [...textFields,...Object.keys(numericFields)])assert.ok(Object.hasOwn(reopened,field),field);
});
test('invalid changes fail without mutating the saved sheet',()=>{
  const old=characterDefaults({name:'Test'}),before=structuredClone(old);
  assert.equal(parseCharacter({name:'  '},old).name,'Ny rollperson');
  for(const values of [{hp:'11',maxHp:'10'},{tempHp:'-1'},{level:'21'},{gp:'1.5'},{strength:''},{inventory:{secret:true}}])assert.throws(()=>parseCharacter(values,old));
  assert.deepEqual(old,before);
});
test('legacy free equipment notes are preserved but the obsolete empty field is not rendered',()=>{
 const saved=characterDefaults({equipment:'Gamla fria utrustningsanteckningar'}),reopened=parseCharacter({name:'Test'},saved),field=(label,key,value)=>`<label>${label}<input name="${key}" value="${value}"></label>`,area=(label,key,value)=>`<label>${label}<textarea name="${key}">${value}</textarea></label>`,pair=(left,right)=>left+right,html=characterFormMarkup(reopened,{field,area,pair});
 assert.equal(reopened.equipment,'Gamla fria utrustningsanteckningar','removing the legacy field does not discard its saved data');
 assert.doesNotMatch(html,/name="equipment"/,'the empty legacy box is no longer shown above the structured inventory');
});
test('SRD weapon catalog produces structured attacks with computed hit and damage rolls',()=>{
  assert.equal(weapons.length,38);assert.equal(new Set(weapons.map(item=>item.id)).size,38);
  assert.equal(WEAPON_CATALOG_VERSION,'srd-5.2.1-weapons-v1');
  const attack=normalizeAttack({id:'sword',source:'srd',weaponId:'longsword',name:'Långsvärd',ability:'strength',proficient:true,damageDice:'1d8',damageType:'slashing',reach:5,versatileDamage:'1d10'});
  assert.deepEqual(attackValues(attack,{strength:16,proficiency:2}),{abilityMod:3,proficiency:2,baseAttackBonus:5,equipmentAttackBonus:0,attackBonus:5,baseDamageBonus:3,equipmentDamageBonus:0,damageBonus:3,damageExpression:'1d8+3',range:'5 fot räckvidd',equipmentSources:[]});
  const versatile=attackValues({...attack,twoHanded:true},{strength:16,proficiency:2});assert.equal(versatile.damageExpression,'1d10+3');
  const dagger=createWeaponAttack('dagger',{strength:12,dexterity:16});assert.equal(dagger.ability,'dexterity');assert.equal(attackValues(dagger,{dexterity:16}).range,'5 fot · kast 20/60 fot');
  assert.equal(createWeaponAttack('longbow',{}).ammunition,'Arrow');
  const result=rollAttackDice('1d8+3');assert.equal(result.dice.length,1);assert.ok(result.dice[0]>=1&&result.dice[0]<=8);assert.equal(result.total,result.dice[0]+3);
});
test('illustrated weapons outside the SRD use their own versioned profiles',()=>{
  assert.equal(homebrewWeapons.length,23);assert.equal(HOMEBREW_WEAPON_CATALOG_VERSION,'aventyrsbordet-original-weapons-v1');
  const attack=createWeaponAttack('bastard-sword',{strength:16});assert.equal(attack.source,'homebrew');assert.equal(attack.catalogVersion,HOMEBREW_WEAPON_CATALOG_VERSION);assert.equal(attack.damageDice,'1d10');assert.equal(attack.versatileDamage,'1d12');
});
test('manual calculation mode uses entered attack and damage bonuses without applying ability or proficiency math',()=>{
  const attack={...createWeaponAttack('longsword',{strength:18,proficiency:4}),manualAttackBonus:13,manualDamageBonus:6};
  const values=attackValues(attack,{calculationMode:'manual',strength:30,proficiency:20});
  assert.equal(values.attackBonus,13);assert.equal(values.damageExpression,'1d8+6');
});
test('form parsing preserves attack entries and rejects malformed attack data',()=>{
  const attack={id:'bow',source:'custom',name:'Kortbåge',ability:'dexterity',proficient:true,damageDice:'1d6',damageType:'piercing',reach:0,normalRange:80,longRange:320};
  const sheet=parseCharacter({name:'Testhjälte',attackEntries:JSON.stringify([attack]),attacks:'Gammal sparad text'});
  assert.equal(sheet.attackEntries[0].name,'Kortbåge');assert.equal(sheet.attackEntries[0].normalRange,80);assert.equal(sheet.attacks,'Gammal sparad text');
  assert.throws(()=>parseCharacter({name:'Testhjälte',attackEntries:'{trasig'}));
  assert.throws(()=>parseCharacter({name:'Testhjälte',attackEntries:JSON.stringify([{...attack,damageDice:'eld'}])}));
});
