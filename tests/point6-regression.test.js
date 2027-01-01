import test from 'node:test';
import assert from 'node:assert/strict';
import {generateAdventure} from './fixtures/archived-optimal-product.js';

test('Optimal produktprojektion binder namn även i bakgrundens fakta',()=>{
 for(const story of ['optimal-under-snon','optimal-nar-huvudstaden-fick-hjul']){
  const out=generateAdventure({format:'optimal',story,seed:`point6-binding-${story}`,cause:'a'});
  const facts=out.adventure.scenario.bakgrund.fakta;
  assert.doesNotMatch(JSON.stringify(facts),/\{\{[a-z]+\}\}/);
  assert.ok(Object.values(facts).every(value=>typeof value==='string'||(value&&typeof value==='object')));
 }
});
