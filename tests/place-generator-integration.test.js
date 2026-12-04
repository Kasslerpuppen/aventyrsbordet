import test from 'node:test';
import assert from 'node:assert/strict';
import {generateScenarioAdventure} from '../dist/model.js';
import {PlaceEngine} from '../dist/place-engine.js';
import {generatePlaceStaff,staffCatalog} from '../dist/place-staff.js';
import {placeProfessions} from '../dist/npc-generator/index.js';

test('scenario place requests become seeded cards with description, use, environment, businesses and staff',()=>{
  const options={story:'flood',realm:'dwarf',seed:'place-engine-scenario-integration'};
  const draft=generateScenarioAdventure(options),again=generateScenarioAdventure(options);
  const places=new Map(draft.places.map(place=>[place.id,place]));
  assert.deepEqual(draft.places.map(place=>place.name),again.places.map(place=>place.name));
  assert.deepEqual(draft.places.map(place=>place.placeContext),again.places.map(place=>place.placeContext));
  const generatedNames=[...draft.npcs.map(person=>person.name),...draft.places.map(place=>place.name),
    ...draft.places.flatMap(place=>(place.placeContext.businesses??[]).flatMap(business=>(business.staff??[]).map(person=>person.name)))];
  assert.equal(new Set(generatedNames.map(name=>name.toLocaleLowerCase('sv-SE'))).size,generatedNames.length);
  assert.ok(draft.npcs.every(person=>person.rules?.system==='dnd5e'&&person.rules.statBlock));
  assert.ok(draft.npcs.every(person=>person.appearance&&person.voice&&person.manner&&person.pressure&&person.line));
  for(const scene of draft.adventure.scenes){
    const place=places.get(scene.placeId);
    assert.ok(place);
    assert.equal(place.use,scene.text);
    assert.ok(place.description.startsWith(scene.text));
    assert.ok(['farm','trade','coast','mine'].includes(place.placeContext.setting));
    assert.ok(Array.isArray(place.placeContext.businesses));
    for(const business of place.placeContext.businesses){
      assert.ok(business.name&&business.operations?.services?.length);
      for(const person of business.staff){
        assert.ok(person.name&&person.profession&&person.roleLabel);
      }
    }
  }
});

test('PlaceEngine accepts story description and use and staffs with N