import test from 'node:test';
import assert from 'node:assert/strict';
import {classifyAttackRoll,criticalDamageFormula,resolveDamage} from '../dist/combat-rules.js';

test('natural 20 hits critically and natural 1 fumbles regardless of AC',()=>{
 assert.deepEqual(classifyAttackRoll({natural:20,total:4,targetAC:25}),{hit:true,critical:true,fumble:false});
 assert.deepEqual(classifyAttackRoll({natural:1,total:30,targetAC:10}),{hit:false,critical:false,fumble:true});
 assert.equal(classifyAttackRoll({natural:9,total:10,targetAC:10}).hit,true);
 assert.equal(classifyAttackRoll({natural:9,total:9,targetAC:10}).hit,false);
});

test('critical damage doubles only dice and leaves modifiers unchanged',()=>{
 assert.equal(criticalDamageFormula('2d6+3'),'4d6+3');
 assert.equal(criticalDamageFormula('1d8'),'2d8');
 assert.equal(criticalDamageFormula('7'),'7');
});

test('damage defenses apply once, round resistance down, and ignore non-damage immunities',()=>{
 assert.equal(resolveDamage(5,'fire',{resistances:['fire']}).applied,2);
 assert.equal(resolveDamage(5,'fire',{immunities:['fire','poisoned']}).applied,0);
 assert.equal(resolveDamage(5,'fire',{vulnerabilities:['fire']}).applied,10);
 assert.equal(resolveDamage(5,'fire',{resistances:['fire'],vulnerabilities:['fire']}).applied,5);
 assert.equal(resolveDamage(5,'slashing',{resistances:['and slashing from nonmagical attacks']},{magical:true}).applied,5);
 assert.equal(resolveDamage(5,'slashing',{resistances:['and slashing from nonmagical attacks']},{magical:false}).applied,2);
 assert.equal(resolveDamage(5,'slashing',{resistances:['and slashing from nonmagical attacks not made with silvered weapons']},{silvered:true}).applied,5);
 const splitCondition=['acid','cold','fire','lightning','thunder; bludgeoning','piercing','and slashing from nonmagical attacks'];
 assert.equal(resolveDamage(5,'fire',{resistances:splitCondition},{magical:true}).applied,2,'other damage types in the same profile keep their resistance');
 assert.equal(resolveDamage(5,'slashing',{resistances:splitCondition},{magical:true}).applied,5,'split conditional resistance does not affect magical attacks');
 assert.equal(resolveDamage(5,'slashing',{resistances:splitCondition},{magical:false}).applied,2);
 assert.equal(resolveDamage(5,'cold; fire',{resistances:['fire']}).applied,5,'mixed damage is left unchanged for separate adjudication');
});
