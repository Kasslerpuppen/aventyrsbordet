import test from 'node:test';
import assert from 'node:assert/strict';
import {generateRoleNPC} from '../dist/model.js';
import {seededRandom} from '../dist/random.js';
import {generateWildLab,wildText} from '../dist/wild-lab-engine.js';
import {generateAxisLab,labText} from '../dist/axis-lab-engine.js';

const make=options=>generateWildLab({seed:'personprov-1',environment:'canal',cause:'collapse',resistance:'profiteer',identifier:'green_coat',trail:'fibres',object:'copper_lantern',...options});
const portrayal=['id','name','ancestry','voice','manner','pressure','line'];

test('adventure people use the existing complete NPC generator and link the same identities into the cast and prose',()=>{
  const lab=make(),rng=seededRandom(lab.seed+'-missing-person-npc-target');
  const original=generateRoleNPC({tags:['natur','kunskap','historia']},[],{pick:items=>items[Math.floor(rng()*items.length)]});
  const target=lab.npcs.find(n=>n.key==='target');
  for(const field of ['name','ancestry','profession','tags','voice','manner','pressure','line'])assert.deepEqual(target[field],original[field]);
  assert.equal(lab.npcs.length,4);assert.equal(new Set(lab.npcs.map(n=>n.id)).size,4);
  for(const npc of lab.npcs){
    for(const key of ['appearance','goal','secret','voice','manner','pressure','line','profession','ancestry'])assert.ok(npc[key]?.trim());
    for(const key of ['memories','reactions','tags'])assert.ok(Array.isArray(npc[key]));
    assert.equal(npc.name,lab.names[npc.key]);assert.equal(lab.adventure.cast.find(c=>c.key===npc.key).npcId,npc.id);
  }
  assert.ok(lab.adventure.hook.includes(target.name));assert.equal(target.ancestry,lab.npcs.find(n=>n.key==='sibling').ancestry);
  assert.match(target.appearance,/grön rock/);assert.doesNotMatch(target.appearance,/vinröd|halsduk/);
  assert.equal(target.goal,lab.cause.targetWish);assert.equal(target.secret,lab.cause.truth);
  assert.ok(wildText(lab,lab.npcs.find(n=>n.key==='antagonist').goal).includes('kopparlyktan'));
});

test('changing a component preserves NPC identities and portrayal while updating the relevant facts and motivation',()=>{
  const base=make(),changed=[make({identifier:'wine_scarf'}),make({cause:'lost'}),make({environment:'road'}),make({resistance:'storm'})];
  for(const next of changed)for(const npc of next.npcs){const before=base.npcs.find(n=>n.key===npc.key);for(const field of portrayal)assert.equal(npc[field],before[field]);}
  const target=lab=>lab.npcs.find(n=>n.key==='target');
  assert.notEqual(target(base).appearance,target(changed[0]).appearance);
  assert.notEqual(target(base).goal,target(changed[1]).goal);
  assert.notEqual(base.npcs.find(n=>n.key==='witness').secret,changed[2].npcs.find(n=>n.key==='witness').secret);
  assert.notDeepEqual(base.npcs.map(n=>n.name),make({seed:'personprov-2'}).npcs.map(n=>n.name));
});

test('the water skeleton also creates full NPC cards with goals, knowledge and roles bound to the selected activity and environment',()=>{
  const lab=generateAxisLab({seed:'vattenpersoner-1',environment:'canal',resistance:'profiteer'});
  assert.equal(lab.npcs.length,4);
  const guide=lab.npcs.find(n=>n.key==='guide'),owner=lab.npcs.find(n=>n.key==='witness');
  assert.equal(guide.profession,'brunnsvakt');assert.equal(guide.goal,lab.objective.first);assert.equal(owner.profession,'pråmägare');
  assert.match(owner.secret,/pråm/);
  for(const npc of lab.npcs){assert.ok(npc.voice);assert.ok(npc.manner);assert.ok(npc.pressure);assert.equal(lab.adventure.cast.find(c=>c.key===npc.key).npcId,npc.id);}
  assert.ok(labText(lab,lab.adventure.hook).includes(guide.name));
});

test('weather and a rescue party do not acquire an unrelated rival NPC',()=>{
  for(const resistance of ['storm','unrest'])for(const lab of [make({resistance}),generateAxisLab({seed:'personprov-1',environment:'road',resistance})]){
    assert.equal(lab.npcs.length,3);assert.ok(!lab.npcs.some(n=>n.key==='antagonist'));assert.ok(!lab.adventure.cast.some(n=>n.key==='antagonist'));
  }
});
