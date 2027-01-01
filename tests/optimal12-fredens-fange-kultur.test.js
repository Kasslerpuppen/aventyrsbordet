import test from 'node:test';
import assert from 'node:assert/strict';
import {generateAdventure} from '../dist/generator-engine.js';
import {optimal12Stories} from '../dist/optimal12/product-entry.js';

const story='optimal-fredens-fange-kultur-v1';
const realms=['south','heartlands','north','elves','orcs','dwarves'];
const cells=['a1','a2','b1','b2','c1','c2'];
const profiles={
 south:['handelshusets palatsråd','motförseglat kontrakt','handelshusens kredit'],
 heartlands:['kronans lagkammare','sigillbrevet','böter'],
 north:['bosättningens tingplats','grannarna till ting','gästfrid'],
 elves:['husets minnesråd','minnesvittnen','husets minnesarkiv'],
 orcs:['klanrådets fästhall','klanvittnen','gottgörelse'],
 dwarves:['ättens runhall','runposten','skuld till hallen'],
};
const generate=(cell,realm='south',seed='seed-3')=>generateAdventure({format:'optimal',story,cause:cell[0],variant:cell[1],realm,seed});
const texts=out=>{
 const s=out.adventure.scenario;
 return {s,read:s.öppning['läs högt'],background:s.bakgrund.delar.map(part=>part.text),action:s.scener[0].actions[0]};
};

test('registrerar sex fristående celler och kör dem genom Optimal-adaptern för alla sex riken',()=>{
 const registered=optimal12Stories.find(item=>item.key==='fredens-fange-kultur-v1');
 assert.ok(registered);
 assert.deepEqual(registered.causes.map(([cause])=>cause),['a','b','c']);
 assert.deepEqual(registered.realms,realms);
 for(const cell of cells)for(const realm of realms){
  const out=generate(cell,realm),{s,read,background}=texts(out),expected=profiles[realm];
  assert.equal(out.adventure.generatedScenario.optimal.selection.variant,cell[1]);
  assert.equal(out.adventure.generatedScenario.optimal.selection.cause,cell[0].toUpperCase());
  assert.equal(s.rike.id,realm);
  assert.equal(s.scener.length,5,`${cell}/${realm}: ska ha start och fyra spelplatser`);
  assert.equal(out.npcs.length,3,`${cell}/${realm}: rollpersoner saknas`);
  assert.ok(out.npcs.filter(person=>person.goal?.trim()).length>=2,`${cell}/${realm}: två personmål krävs`);
  assert.ok(out.places.some(place=>place.use.includes(expected[0])),`${cell}/${realm}: beslutets institution saknas`);
  assert.ok(s.scener[0].actions[1].routes[0].approach.includes(expected[1]),`${cell}/${realm}: kulturens bevisväg saknas`);
  assert.ok(s.scener[0].actions[1].failure.includes(expected[2]),`${cell}/${realm}: kulturens följd saknas`);
  assert.ok(read && out.adventure.hook && out.adventure.hook!==read,`${cell}/${realm}: krok och uppläsning måste skilja sig`);
  assert.ok(background.length>=3);
  assert.ok(!JSON.stringify({read,background,actions:s.scener[0].actions}).includes('[['),`${cell}/${realm}: obunden komponent`);
  for(const scene of s.scener){
   assert.ok(out.places.some(place=>place.id===scene.plats.id),`${cell}/${realm}/${scene.key}: platsen är inte länkad`);
   assert.ok(scene.personIds.length>=2,`${cell}/${realm}/${scene.key}: två personer saknas`);
   assert.ok(scene.personIds.every(slot=>out.adventure.generatedScenario.optimal.bindings[slot]),`${cell}/${realm}/${scene.key}: personbindning saknas`);
   assert.ok(scene.actions.length>=2,`${cell}/${realm}/${scene.key}: två handlingar saknas`);
   assert.ok(scene.actions.every(action=>action.label&&action.routes?.some(route=>route.approach)&&action.success&&action.failure),`${cell}/${realm}/${scene.key}: handling saknar val, väg eller följd`);
  }
 }
});

test('seed ändrar bakgrund, öppning och spelkortets villkor, väg och följd inom varje cell',()=>{
 for(const cell of cells){
  const seen=new Map();
  for(let i=0;i<50&&seen.size<3;i++){
   const seed=`seed-${i}`,out=generate(cell,'south',seed),value=texts(out);
   if(!seen.has(value.background[1]))seen.set(value.background[1],{seed,...value});
  }
  assert.equal(seen.size,3,`${cell}: tre plotbärande frön kunde inte hittas`);
  const samples=[...seen.values()];
  for(let left=0;left<samples.length;left++)for(let right=left+1;right<samples.length;right++){
   const a=samples[left],b=samples[right];
   assert.notEqual(a.background[1],b.background[1],`${cell}: bakgrundens händelse ändras inte`);
   assert.notEqual(a.read,b.read,`${cell}: öppningens lästext ändras inte`);
   assert.notEqual(a.action.conditionText,b.action.conditionText,`${cell}: öppningsvillkor ändras inte`);
   assert.notEqual(a.action.routes[0].approach,b.action.routes[0].approach,`${cell}: tillvägagångssätt ändras inte`);
   assert.notEqual(a.action.success,b.action.success,`${cell}: framgång ändras inte`);
   assert.notEqual(a.action.failure,b.action.failure,`${cell}: bakslag ändras inte`);
  }
 }
});
