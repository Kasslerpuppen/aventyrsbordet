import test from 'node:test';
import assert from 'node:assert/strict';
import {generateOptimal04} from '../dist/optimal04/product-entry.js';
import {activeBooks,registry} from '../dist/optimal10/shelf.js';
import {deBrutnaEdarnasTidVariants} from '../dist/optimal04/content/revision2/de-brutna-edarnas-tid.js';

const story='optimal-de-brutna-edarnas-tid';
const causes=['a','b','c'];

test('De brutna edarnas tid går via äventyrskatalogen med tre separata orsaksval',()=>{
 assert.ok(registry['de-brutna-edarnas-tid']);
 assert.deepEqual(Object.keys(activeBooks['de-brutna-edarnas-tid']).sort(),causes);
 assert.equal(deBrutnaEdarnasTidVariants.length,3);
 for(const [index,cause] of causes.entries()){
  const out=generateOptimal04({format:'optimal',story,cause,seed:`de-brutna-${cause}-roundtrip`});
  const {adventure}=out;
  assert.equal(adventure.scenario.grundhistoria.id,story);
  assert.equal(adventure.scenario.scener.length,3);
  assert.equal(out.items.length,0,'manuset får inte skapa ersättningsföremål');
  assert.ok(adventure.scenario.scener.every(scene=>scene['läs högt']?.length>80));
  assert.ok(adventure.scenario.scener.every(scene=>scene.actions?.length>=2));
  assert.ok(adventure.scenario.scener.every(scene=>scene.fields.some(field=>field.id==='possible-paths')&&scene.fields.some(field=>field.id==='clues')));
  assert.ok(adventure.generatedScenario.optimal.plan.knowledge.length>0,'kunskapsstödet ska ingå i den sparade planen');
  if(cause==='a'){
   const edshouse=deBrutnaEdarnasTidVariants[index].scenes.find(scene=>Object.values(scene.forms).some(form=>form.place.includes('Edshusets sal')));
   assert.ok(edshouse,'A ska behålla edshuset som scenplats');
   assert.ok(Object.values(edshouse.forms).filter(form=>form.place.includes('Edshuset')).every(form=>form.placeType==='site'));
  }
  const saved=JSON.parse(JSON.stringify(adventure));
  const reopened=generateOptimal04({format:'optimal',seed:saved.generatedScenario.optimal.code}).adventure;
  assert.deepEqual(reopened.scenario.scener.map(scene=>scene['läs högt']),saved.scenario.scener.map(scene=>scene['läs högt']));
  assert.equal(reopened.generatedScenario.optimal.code,saved.generatedScenario.optimal.code);
 }
});
