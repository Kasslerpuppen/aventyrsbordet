import test from 'node:test';
import assert from 'node:assert/strict';
import {RESOURCE_NAMES_VERSION,defaultResourceName,withDefaultResourceName} from '../dist/resource-names.js';
import {characterDefaults,parseCharacter} from '../dist/character-model.js';
import {normalizeRecords} from '../dist/character-records.js';
import {normalizeResources} from '../dist/character-rules.js';

test('shared defaults are editable, localized and unique without coupling names to identity',()=>{
  assert.equal(RESOURCE_NAMES_VERSION,'resource-names-v1');
  assert.equal(defaultResourceName('campaign'), 'Ny kampanj');
  assert.equal(defaultResourceName('Kampanj',['Ny kampanj']), 'Ny kampanj 2');
  assert.equal(defaultResourceName('Person',[{name:'Ny person'},{name:'ny PERSON 2'}]),'Ny person 3');
  assert.equal(withDefaultResourceName('map','  '),'Ny karta');
  const a=characterDefaults({id:'pc-a'}),b=characterDefaults({id:'pc-b'});
  assert.equal(a.name,'Ny rollperson');assert.equal(b.name,'Ny rollperson');assert.notEqual(a.id,b.id);
});

test('blank resource and record names normalize while all other validation remains active',()=>{
  const resource=normalizeResources([{id:'resource-a',name:'',current:0,maximum:2,recovery:'long'}])[0];
  assert.equal(resource.name,'Ny resurs');assert.equal(resource.id,'resource-a');
  const entries=normalizeRecords('equipment',[{id:'item-a',name:'',quantity:1}]);
  assert.equal(entries[0].name,'Nytt föremål');assert.equal(entries[0].id,'item-a');
  const character=parseCharacter({id:'pc-a',name:' ',resources:[{id:'mana',name:'',current:0,maximum:1,recovery:'long'}]});
  assert.equal(character.name,'Ny rollperson');assert.equal(character.resources[0].name,'Ny resurs');
  assert.throws(()=>normalizeResources([{id:'resource-a',name:'',current:2,maximum:1,recovery:'long'}]),/antal/);
});
