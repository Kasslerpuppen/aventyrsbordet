import test from 'node:test';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {generatePerson,generateSettlement,placeTypeLabels} from '../dist/generator-engine.js';

test('an empty person seed uses fresh randomness while a supplied seed stays reproducible',()=>{
  const people=Array.from({length:8},()=>generatePerson({seed:''}));
  assert.ok(new Set(people.map(person=>JSON.stringify([person.name,person.profession,person.appearance,person.goal,person.line]))).size>1);
  const make=()=>generatePerson({seed:'person-seed'});
  const first=make(),again=make();
  for(const key of ['name','ancestry','profession','appearance','voice','manner','goal','pressure','secret','line','rules'])assert.deepEqual(first[key],again[key],key);
});

test('places have a Swedish description and do not expose city-district as a standalone choice',async()=>{
  const village=generateSettlement({type:'village',setting:'farm',seed:'place-description'});
  const business=generateSettlement({type:'inn',setting:'trade',seed:'inn-description'});
  const internalDistrict=generateSettlement({type:'district',seed:'district-is-internal'});
  assert.ok(village.root.description);
  assert.ok(business.root.description);
  assert.equal(internalDistrict.root.type,'village');
  assert.equal(placeTypeLabels.district,'Stadsdel');
  const ui=await readFile(new URL('../dist/generator-ui.js',import.meta.url),'utf8');
  assert.doesNotMatch(ui,/\['district','Stadsdel'\]/);
  assert.match(ui,/placeLabel\(p\.root\.type\)/);
  assert.match(ui,/settingLabel\(p\.root\.setting\)/);
  assert.match(ui,/placeHeading\(c\.name,c\.type\)/);
  assert.match(ui,/\['court','Palats'\]/);
  assert.match(ui,/descriptionDimensions\?\.length/);
});

test('generated people and places are attached to the campaign root desk',async()=>{
  const bridge=await readFile(new URL('../dist/campaign-bridge.js',import.meta.url),'utf8');
  const gui=await readFile(new URL('../dist/gui.js',import.meta.url),'utf8');
  assert.match(bridge,/function addToRootDesk\(item\)/);
  assert.match(bridge,/root\.extra\.push\(item\.id\)/);
  assert.match(bridge,/visitDesk\('root'\)/);
  assert.match(bridge,/addPerson\(npc\)\{[^}]*addToRootDesk\(item\)/);
  assert.match(bridge,/addPlace\(result\)\{[\s\S]*?addToRootDesk\(item\)/);
  assert.match(gui,/detailText\(host,'Beskrivning',place\.description\|\|entry\.note\)/);
  assert.match(gui,/place\.descriptionDimensions\?\?\[\]/);
  assert.match(bridge,/descriptionDimensions:structuredClone\(p\.descriptionDimensions\?\?\[\]\)/);
  assert.match(gui,/for\(const business of businesses\)if\(business\.staff\?\.length\)appendStaffGroup\(headingFor\(business\),business\.staff\)/);
  assert.match(gui,/name===label\?name:\[name,label\]/);
});


test('platsparning sparar dimensionsdelar, byggnadskomponenter och rum med ägarrelation',async()=>{
 const bridge=await readFile(new URL('../dist/campaign-bridge.js',import.meta.url),'utf8');
 const campaignDraft={items:[]};let nextId=0;
 const context={window:{dispatchEvent(){return true}},CustomEvent:class{},campaignDraft,structuredClone,
  newId:()=>`card-${++nextId}`,parentFor:()=>null,saveCampaign:()=>true,visitDesk(){},showDeskDetail(){},showToast(){}};
 vm.runInNewContext(bridge,context);
 const result=generateSettlement({type:'court',seed:'saved-palace'});
 context.window.avbordGeneratorHost.addPlace(result);
 const place=campaignDraft.items.find(item=>item.type==='Plats');
 assert.equal(place.placeData.descriptionDimensions.length,4);
 assert.ok(place.placeData.staff.length>=2);
 assert.equal(place.placeData.subplaces.length,4);
 assert.ok(place.placeData.subplaces.every(room=>room.parentId===place.id&&room.id&&room.sourceId));
});
