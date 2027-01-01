import test from 'node:test';
import assert from 'node:assert/strict';
import {generateAdventure,scenarioStories,rerollOptimal,rerollOptimalWithLocks,generatePerson,generateSettlement,createAdventureGenerator,emptyAdventureCatalogMessage} from '../dist/generator-engine.js';
import {newStories,archivedOptimal11Stories} from '../dist/optimal04/product-entry.js';
import {optimal12Stories,archivedOptimal12Stories} from '../dist/optimal12/product-entry.js';
import {activeOptimal11Ids,activeOptimal12Ids} from '../dist/optimal-catalog.js';

test('production catalogs use only explicit active registrations',()=>{
 assert.deepEqual(newStories.map(story=>story.id),activeOptimal11Ids);
 assert.deepEqual(optimal12Stories.map(story=>story.id),activeOptimal12Ids);
 assert.deepEqual(scenarioStories,[...newStories,...optimal12Stories]);
 assert.ok(archivedOptimal11Stories.length&&archivedOptimal12Stories.length,'regression fixture content is preserved');
});
test('empty catalog refuses random, intent, old IDs, old codes and rerolls without breaking person/place generation',()=>{
 const empty=createAdventureGenerator([]);
 assert.deepEqual(empty.stories,[]);
 assert.throws(()=>empty.generateAdventure(),{message:emptyAdventureCatalogMessage});
 assert.throws(()=>empty.generateAdventure({mode:'intent'}),{message:emptyAdventureCatalogMessage});
 for(const source of [archivedOptimal11Stories[0],archivedOptimal12Stories[0]]){
  const fixture=createAdventureGenerator([source.id]);
  const out=fixture.generateAdventure({story:source.id,seed:'catalog-fixture',cause:'a'}),code=out.adventure.generatedScenario.optimal.code;
  assert.throws(()=>empty.generateAdventure({story:source.id}),/inte tillgänglig/);
  assert.throws(()=>empty.generateAdventure({seed:code}),{message:emptyAdventureCatalogMessage});
  assert.throws(()=>empty.rerollOptimal(code,'cause'),{message:emptyAdventureCatalogMessage});
  assert.throws(()=>empty.rerollOptimalWithLocks(code,'newseed',[]),{message:emptyAdventureCatalogMessage});
  // The actual product must reject archives not explicitly re-registered. This
  // assertion continues to work when new manuscripts are added later.
  if(!scenarioStories.some(s=>s.id===source.id)){
    assert.throws(()=>generateAdventure({story:source.id}),/inte tillgänglig/);
    assert.throws(()=>generateAdventure({seed:code}),/inte tillgänglig|Inga äventyr/);
    assert.throws(()=>rerollOptimal(code,'cause'),/inte tillgänglig|Inga äventyr/);
    assert.throws(()=>rerollOptimalWithLocks(code,'newseed',[]),/inte tillgänglig|Inga äventyr/);
  }
 }
 assert.ok(generatePerson({seed:'person-after-reset'}).name);
 assert.ok(generateSettlement({seed:'place-after-reset',type:'inn'}).root.name);
});
test('a nonempty explicit registration does not revive unregistered stories',()=>{
 const [a,b]=archivedOptimal11Stories;
 const fixture=createAdventureGenerator([a.id]);
 assert.equal(fixture.generateAdventure({seed:'one-story'}).adventure.scenario.grundhistoria.id,a.id);
 const other=createAdventureGenerator([b.id]).generateAdventure({seed:'other-story'}).adventure.generatedScenario.optimal.code;
 assert.throws(()=>fixture.generateAdventure({seed:other}),/inte tillgänglig/);
 assert.throws(()=>fixture.generateAdventure({story:b.id}),/inte tillgänglig/);
 assert.throws(()=>fixture.rerollOptimal(other,'cause'),/inte tillgänglig/);
});
