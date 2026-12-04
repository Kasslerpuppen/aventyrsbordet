import test from 'node:test';
import assert from 'node:assert/strict';
import {generateScenarioAdventure} from '../dist/model.js';
import {PlaceEngine} from '../dist/place-engine.js';
import {generatePlaceStaff,staffCatalog} from '../dist/place-staff.js';
import {placeProfessions} from '../dist/npc-generator/index.js';

test('scenario business requests select matching businesses and keep place description and use separate',()=>{
  const options={format:'epic',story:'bell',realm:'dwarf',seed:'spel-0'};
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
    assert.ok(place.use);
    assert.ok(place.description.startsWith(scene.text));
    assert.notEqual(place.description,place.use);
    assert.ok(['farm','trade','coast','mine'].includes(place.placeContext.setting));
    assert.ok(Array.isArray(place.placeContext.businesses));
    for(const business of place.placeContext.businesses){
      assert.ok(business.name&&business.label);
      if(business.type)assert.ok(business.operations?.services?.length);
      else assert.equal(business.operations,null);
      for(const person of business.staff){
        assert.ok(person.name&&person.profession&&person.roleLabel);
      }
    }
  }
  const entry=draft.adventure.scenes.find(scene=>scene.key==='entry');
  const entryPlace=places.get(entry.placeId);
  assert.equal(entryPlace.placeContext.type,'site');
  assert.equal(entryPlace.placeContext.setting,'trade');
  assert.deepEqual(entryPlace.placeContext.businesses,[]);
  assert.notEqual(entryPlace.description,entryPlace.use);
  const refuge=draft.adventure.scenes.find(scene=>scene.key==='refuge');
  const refugePlace=places.get(refuge.placeId);
  assert.equal(refugePlace.placeContext.setting,'trade');
  assert.ok(refugePlace.placeContext.businesses.some(business=>business.label==='Lådmakarnas verkstad'&&!business.type));
  const alternate=draft.adventure.scenes.find(scene=>scene.key==='alternate');
  const workshop=places.get(alternate.placeId);
  assert.equal(workshop.placeContext.type,'smith');
  assert.ok(workshop.placeContext.businesses.some(business=>business.type==='smith'&&business.label==='Klockverkstad'));
  assert.doesNotMatch(workshop.use,/\[(?:guide|witness|opponent|site\.)/);
});

test('PlaceEngine accepts story description and use and staffs with NPC 0.11 profiles',()=>{
  const engine=PlaceEngine.create('integration-inn',{type:'inn',size:1,setting:'trade',nameKind:'Värdshus',
    description:'En låg sal med ett ledigt bord.',use:'Här kan gruppen tala ostört.'},generatePlaceStaff);
  assert.equal(engine.root.description,'En låg sal med ett ledigt bord.');
  assert.equal(engine.root.use,'Här kan gruppen tala ostört.');
  const staff=engine.staff(engine.root);
  assert.equal(staff.length,1);
  assert.ok(staff[0].professionId);
  assert.ok(staff[0].workplace&&staff[0].duties.length&&staff[0].rules?.system==='dnd5e'&&staff[0].rules.statBlock);
  assert.equal(placeProfessions.length,19);
  assert.ok(staffCatalog.warehouse['Magasinsvakt']);
});
