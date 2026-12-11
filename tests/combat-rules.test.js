import test from 'node:test';
import assert from 'node:assert/strict';
import {classifyAttackRoll,criticalDamageFormula} from '../dist/combat-rules.js';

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
