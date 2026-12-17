import test from 'node:test';
import assert from 'node:assert/strict';
import {generateOptimal04} from '../dist/optimal04/product-entry.js';
import {activeBooks} from '../dist/optimal10/shelf.js';
import {experienceProfiles} from '../dist/optimal04/content/revision3/preferences.js';
import {scenarioFormats} from '../dist/generator-engine.js';

test('Ryttare i natten har aktiva, profilerade A/B/C-planer',()=>{
 const plan=activeBooks['ryttare-i-natten'];assert.ok(plan);assert.deepEqual(Object.keys(plan).sort(),['a','b','c']);
 assert.equal(scenarioFormats.optimal.label,'Optimal');
 for(const cause of ['a','b','c'])assert.ok(experienceProfiles['ryttare-i-natten'][cause]);
});
for(const cause of ['a','b','c'])test(`Ryttare i natten ${cause.toUpperCase()} genererar reproducerbart O04-äventyr`,()=>{
 const options={format:'optimal',story:'optimal-ryttare-i-natten',cause,seed:`ryttare-test-${cause}`};
 const first=generateOptimal04(options),again=generateOptimal04(options),a=first.adventure;
 assert.equal(a.generatedScenario.optimal.code,again.adventure.generatedScenario.optimal.code);
 assert.match(a.generatedScenario.optimal.code,new RegExp(`~ryttare-i-natten~[^~]+~.*~${cause}$`));
 assert.equal(a.scenario.grundhistoria.id,'optimal-ryttare-i-natten');
 assert.equal(a.scenario.scener.length,3);assert.ok(first.npcs.length>=3);assert.ok(first.places.length>=1);
 assert.ok(first.items.length>=2);
 const toolNames=activeBooks['ryttare-i-natten'][cause].implements.map(item=>item.name);
 if(cause==='a')assert.ok(toolNames.includes('Vagnens dragrep'));
 if(cause==='b')assert.ok(toolNames.includes('Förrådsbodens nyckel'));
 if(cause==='c')assert.ok(toolNames.includes('Trossens klövjesadel'));
});
