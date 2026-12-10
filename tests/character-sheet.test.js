import test from 'node:test';
import assert from 'node:assert/strict';
import {characterDefaults,parseCharacter,numericFields,textFields} from '../dist/character-sheet.js';
import {normalizeAttack,createWeaponAttack,attackValues,rollAttackDice} from '../dist/character-attacks.js';
import {weapons,WEAPON_CATALOG_VERSION} from '../dist/weapon-catalog.js';
import {createInitialState,validateState} from '../dist/model.js';
test('expanded sheet survives workspace export and reopen, preserving old characters',()=>{
  const state=createInitialState(),old=structuredClone(state.players[0]);
  const sheet=parseCharacter({name:'Testhjälte',tempHp:'7',gp:'42',strength:'17',inventory:'2 rep\n1 lykta',spells:'Ljus',spellSlots:'Nivå 1: 2 av 2',background:'Sjöfarare'},old);
  state.players[0]=sheet;
  const reopened=validateState(JSON.parse(JSON.stringify(state))).players[0];
  assert.deepEqual(reopened,sheet);
  assert.equal(reopened.id,old.id);assert.equal(reopened.hp,old.hp);assert.equal(reopened.className,old.className);
  assert.equal(reopened.tempHp,7);assert.equal(reopened.gp,42);
  for(const field of [...textFields,...Object.keys(numericFields)])assert.ok(Object.hasOwn(reopened,field),field);
});
test('proficiency is derived from level and ignores saved or submitted manual overrides',()=>{
  assert.equal(characterDefaults({level:17,proficiency:2}).proficiency,6);
  assert.equal(parseCharacter({name:'Testhjälte',level:'5',proficiency:'20'}).proficiency,3);
  assert.equal(parseCharacter({name:'Testhjälte',level:'9'}).proficiency,4);
});
test('invalid changes fail without mutating the saved sheet',()=>{
  const old=characterDefaults({name:'Test'}),before=structuredClone(old);
  for(const values of [{hp:'11',maxHp:'10'},{tempHp:'-1'},{level:'21'},{gp:'1.5'},{strength:''},{name:'  '},{inventory:{secret:true}}])assert.throws(()=>parseCharacter(values,old));
  assert.deepEqual(old,before);
});
test('built-in spell points and optional spell damage survive save and validation',()=>{
  const sheet=parseCharacter({name:'Magiker',spellPointsCurrent:'3',spellPointsMax:'5',spellEntries:JSON.stringify([{id:'fire',name:'Eldklot',level:3,damage:'8d6',spellPointCost:2,resourceId:'spell-points'}])});
  assert.equal(sheet.spellPointsCurrent,3);assert.equal(sheet.spellPointsMax,5);assert.equal(sheet.spellEntries[0].damage,'8d6');assert.equal(sheet.spellEntries[0].spellPointCost,2);
  assert.throws(()=>parseCharacter({name:'Magiker',spellPointsCurrent:'6',spellPointsMax:'5'}),/Spell points/);
});
test('SRD weapon catalog produces structured attacks with computed hit and damage rolls',()=>{
  assert.equal(weapons.length,38);assert.equal(new Set(weapons.map(item=>item.id)).size,38);
  assert.equal(WEAPON_CATALOG_VERSION,'srd-5.2.1-weapons-v1');
  const attack=normalizeAttack({id:'sword',source:'srd',weaponId:'longsword',name:'Långsvärd',ability:'strength',proficient:true,damageDice:'1d8',damageType:'slashing',reach:5,versatileDamage:'1d10'});
  assert.deepEqual(attackValues(attack,{strength:16,proficiency:2}),{abilityMod:3,proficiency:2,attackBonus:5,damageExpression:'1d8+3',range:'5 fot räckvidd'});
  const versatile=attackValues({...attack,twoHanded:true},{strength:16,proficiency:2});assert.equal(versatile.damageExpression,'1d10+3');
  const dagger=createWeaponAttack('dagger',{strength:12,dexterity:16});assert.equal(dagger.ability,'dexterity');assert.equal(attackValues(dagger,{dexterity:16}).range,'5 fot · kast 20/60 fot');
  assert.equal(createWeaponAttack('longbow',{}).ammunition,'Arrow');
  const result=rollAttackDice('1d8+3');assert.equal(result.dice.length,1);assert.ok(result.dice[0]>=1&&result.dice[0]<=8);assert.equal(result.total,result.dice[0]+3);
});
test('form parsing preserves attack entries and rejects malformed attack data',()=>{
  const attack={id:'bow',source:'custom',name:'Kortbåge',ability:'dexterity',proficient:true,damageDice:'1d6',damageType:'piercing',reach:0,normalRange:80,longRange:320};
  const sheet=parseCharacter({name:'Testhjälte',attackEntries:JSON.stringify([attack]),attacks:'Gammal sparad text'});
  assert.equal(sheet.attackEntries[0].name,'Kortbåge');assert.equal(sheet.attackEntries[0].normalRange,80);assert.equal(sheet.attacks,'Gammal sparad text');
  assert.throws(()=>parseCharacter({name:'Testhjälte',attackEntries:'{trasig'}));
  assert.throws(()=>parseCharacter({name:'Testhjälte',attackEntries:JSON.stringify([{...attack,damageDice:'eld'}])}));
});

test('portrait defaults empty and accepts only bounded JPEG data URLs',()=>{
  assert.equal(characterDefaults({}).portrait,'');
  const portrait='data:image/jpeg;base64,'+Buffer.from('small image').toString('base64');
  assert.equal(parseCharacter({name:'Porträtt',portrait}).portrait,portrait);
  assert.throws(()=>parseCharacter({name:'Porträtt',portrait:'data:image/png;base64,AAAA'}),/JPEG/);
  assert.throws(()=>parseCharacter({name:'Porträtt',portrait:'x'.repeat(160001)}),/JPEG/);
});
