import test from 'node:test';
import assert from 'node:assert/strict';
import {generateScenarioAdventure} from '../dist/model.js';
import {generateAdventure} from '../dist/generator-engine.js';

const sentenceCount=text=>String(text).split(/(?<=[.!?])\s+/).filter(Boolean).length;

test('Journey kort och lång scenuppläsning skiljer sig generellt',()=>{
 const options={format:'journey',story:'journey-1',realm:'north',seed:'point6-journey-length'};
 const short=generateScenarioAdventure({...options,length:'short'}).adventure.scenes;
 const long=generateScenarioAdventure({...options,length:'long'}).adventure.scenes;
 assert.equal(short.length,long.length);
 assert.ok(short.some((scene,index)=>scene.read!==long[index].read),'Journey använder fortfarande samma uppläsning i kort och lång längd');
 short.forEach((scene,index)=>{
  assert.ok(sentenceCount(scene.read)<=3,`Kort Journey-uppläsning ${index} är inte kortad`);
  assert.ok(long[index].read.startsWith(scene.read),`Kort Journey-uppläsning ${index} följer inte långversionen`);
 });
});

test('Optimal produktprojektion binder namn även i bakgrundens fakta',()=>{
 for(const story of ['optimal-under-snon','optimal-nar-huvudstaden-fick-hjul']){
  const out=generateAdventure({format:'optimal',story,seed:`point6-binding-${story}`,cause:'a'});
  const facts=out.adventure.scenario.bakgrund.fakta;
  assert.doesNotMatch(JSON.stringify(facts),/\{\{[a-z]+\}\}/);
  assert.ok(Object.values(facts).every(value=>typeof value==='string'||(value&&typeof value==='object')));
 }
});
