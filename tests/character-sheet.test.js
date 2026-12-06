import test from 'node:test';
import assert from 'node:assert/strict';
import {characterDefaults,parseCharacter,numericFields,textFields} from '../dist/character-sheet.js';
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
test('invalid changes fail without mutating the saved sheet',()=>{
  const old=characterDefaults({name:'Test'}),before=structuredClone(old);
  for(const values of [{hp:'11',maxHp:'10'},{tempHp:'-1'},{level:'21'},{gp:'1.5'},{strength:''},{name:'  '},{inventory:{secret:true}}])assert.throws(()=>parseCharacter(values,old));
  assert.deepEqual(old,before);
});
