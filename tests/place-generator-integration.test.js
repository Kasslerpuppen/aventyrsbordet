import test from 'node:test';
import assert from 'node:assert/strict';
import {generateScenarioAdventure} from '../dist/model.js';
import {generateSettlement} from '../dist/generator-engine.js';
import {PlaceEngine} from '../dist/place-engine.js';
import {generatePlaceStaff,staffCatalog} from '../dist/place-staff.js';
import {placeProfessions} from '../dist/npc-generator/index.js';

test('scenario places keep description and use separate and staff cards stay unique',()=>{
  const options={format:'protector',story:'protector-v19-2',realm:'dwarf',seed:'spel-0'};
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
    assert.ok(place.description);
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
  assert.equal(placeProfessions.length,25);
  assert.ok(staffCatalog.warehouse['Magasinsvakt']);
});


test('platslägen använder rätt bestämd form och vald miljö; palats och läger får seedad personal',()=>{
  const expected={village:'Byn',city:'Staden',inn:'Värdshuset',shop:'Handelsboden',smith:'Smedjan',farm:'Gården',fish:'Fiskboden',mine:'Gruvförrådet',bakery:'Bageriet',warehouse:'Lagret',court:'Palatset',house:'Huset',archive:'Arkivet',library:'Biblioteket',camp:'Lägret vid',barn:'Ladan',workshop:'Verkstaden','animal-house':'Djurhuset'};
  for(const [type,subject] of Object.entries(expected)){
    const place=generateSettlement({type,setting:'trade',seed:'grammar-'+type});
    const location=place.root.descriptionDimensions.find(dimension=>dimension.id==='location').text;
    assert.ok(location.startsWith(`${subject} ${place.root.name} ligger `),`${type}: ${location}`);
    assert.ok(place.root.description.startsWith(location.slice(0,-1)),`${type}: description should begin with location dimension`);
  }
  const camp=generateSettlement({type:'camp',setting:'trade',seed:'camp-trade-location'});
  const campLocation=camp.root.descriptionDimensions.find(dimension=>dimension.id==='location').text;
  assert.doesNotMatch(campLocation,/jordbruksbygd/);
  assert.match(campLocation,/^Lägret vid .+ ligger (där två handelsleder möts|intill det gamla tullhuset vid vägen|bakom marknadstorget där vagnarna stannar|längs den väl använda handelsvägen)\./);
  assert.match(camp.root.description,/^Lägret vid .+ ligger /);
  for(const type of ['court','camp']){
    const first=generateSettlement({type,setting:'trade',seed:'staff-'+type});
    const again=generateSettlement({type,setting:'trade',seed:'staff-'+type});
    assert.ok(first.root.staff.length>=2);
    assert.deepEqual(first.root.staff.map(person=>[person.name,person.roleLabel]),again.root.staff.map(person=>[person.name,person.roleLabel]));
    const staffDimension=first.root.descriptionDimensions.find(dimension=>dimension.id==='staff');
    assert.ok(first.root.staff.every(person=>staffDimension.text.includes(person.name)));
    assert.ok(first.root.staff.every(person=>person.rules?.statBlock));
  }
});
