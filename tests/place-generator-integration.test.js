import test from 'node:test';
import assert from 'node:assert/strict';
import {generateSettlement} from '../dist/generator-engine.js';
import {PlaceEngine} from '../dist/place-engine.js';
import {generatePlaceStaff,staffCatalog} from '../dist/place-staff.js';
import {placeProfessions} from '../dist/npc-generator/index.js';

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
