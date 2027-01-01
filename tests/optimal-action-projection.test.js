import test from 'node:test';
import assert from 'node:assert/strict';
import {generateAdventure} from './fixtures/archived-optimal-product.js';
import {optimal04} from '../dist/optimal04/api.js';

const story='nar-huvudstaden-fick-hjul';
const selection={story,cause:'a',layout:'court',person:'keeper',entrance:'event',middle:'incident',finale:'threshold',tone:'human',length:'long',item:'first',portrait:'first',motif:'care'};

test('P3 exponerar varje kompilerad handling som ett eget strukturerat kort',()=>{
 const code=optimal04.selectPolished({...selection,seed:'p3-action-card'}),result=optimal04.generate(code);
 const counts=result.render.scenes.map(scene=>scene.actions.length);
 assert.deepEqual(counts,[3,4,2]);
 assert.ok(new Set(counts).size>1,'handlingsantalet är inte variabelt mellan scener');
 for(const [index,scene] of result.render.scenes.entries()){
  const slot=['opening','middle','finale'][index];
  const planActions=result.plan.actions.filter(action=>action.slot===slot);
  assert.deepEqual(scene.actions.map(action=>action.id),planActions.map(action=>action.id));
  for(const action of scene.actions){
   assert.ok(action.function&&action.operation);
   assert.ok(action.condition?.requirements?.length>0);
   assert.ok(action.condition?.checks?.length>0);
   assert.ok(action.routes.length>0);
   assert.ok(action.success&&action.failure);
   assert.equal(action.consequences.success,action.success);
   assert.equal(action.consequences.failure,action.failure);
   assert.ok(action.routes.every(route=>route.requirements&&route.checks&&route.success&&route.failure));
  }
 }
});

test('P3-korten följer med genom ordinarie produktväg och JSON-sparning',()=>{
 const first=generateAdventure({format:'optimal',story:`optimal-${story}`,seed:'p3-product-card'}),roundTrip=JSON.parse(JSON.stringify(first.adventure));
 assert.deepEqual(first.adventure.scenario.scener.map(scene=>scene.actions.length),[3,4,2]);
 assert.deepEqual(first.adventure.scenes.map(scene=>scene.actions.length),[3,4,2]);
 assert.deepEqual(roundTrip.scenario.scener.map(scene=>scene.actions),first.adventure.scenario.scener.map(scene=>scene.actions));
 assert.deepEqual(roundTrip.scenes.map(scene=>scene.actions),first.adventure.scenes.map(scene=>scene.actions));
});
