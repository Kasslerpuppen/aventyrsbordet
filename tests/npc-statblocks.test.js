import test from 'node:test';
import assert from 'node:assert/strict';
import {generateAdventure,generatePerson,generateSettlement} from './fixtures/archived-optimal-product.js';
import {generateNPC,generateRoleNPC,generatePlace} from '../dist/model.js';
import {dnd5eProfileIds} from '../dist/npc-generator/index.js';

function assertStatBlock(npc,label){
  assert.ok(npc?.rules,`${label} keeps the NPC rules`);
  assert.equal(npc.rules.system,'dnd5e');
  assert.equal(npc.rules.edition,'2024');
  assert.ok(dnd5eProfileIds.includes(npc.rules.profileId),`${label} uses an existing NPC profile`);
  const stat=npc.rules.statBlock;
  assert.ok(stat,`${label} has a generated statblock`);
  assert.ok(Number.isFinite(stat.armorClass)&&stat.armorClass>0);
  assert.ok(Number.isFinite(stat.hitPoints)&&stat.hitPoints>0);
  assert.equal(Object.keys(stat.abilities).length,6);
  assert.ok(stat.actions.length>0&&stat.tactics);
  const saved=JSON.parse(JSON.stringify(npc));
  assert.deepEqual(saved.rules,npc.rules,`${label} survives JSON save and reopen`);
  return saved;
}

test('standalone NPC creation uses an existing editable 2024 statblock by default',()=>{
  const npc=assertStatBlock(generatePerson({profession:'färjevakt',seed:'standalone-statblock'}),'standalone NPC');
  assert.equal(npc.profession,'färjevakt');
  const edited=structuredClone(npc);edited.rules.statBlock.armorClass=19;
  assert.equal(edited.id,npc.id);assert.equal(edited.rules.profileId,npc.rules.profileId);assert.equal(edited.rules.statBlock.armorClass,19);
});

test('automatic 2024 profiles vary by role and now cover broad NPC roles',()=>{
  assert.ok(dnd5eProfileIds.length>=9,'the catalogue should include broad everyday and combat profiles');
  const guard=generateNPC({profession:'färjevakt',seed:'profile-role-guard'});
  const explorer=generateNPC({profession:'stigfinnare',seed:'profile-role-explorer'});
  const scholar=generateNPC({profession:'arkivarie',seed:'profile-role-scholar'});
  assert.ok(['guard','veteran','duelist','brawler'].includes(guard.rules.profileId));
  assert.ok(['scout','archer'].includes(explorer.rules.profileId));
  assert.ok(['scholar','commoner'].includes(scholar.rules.profileId));
  assert.equal(guard.rules.profileId,generateNPC({profession:'färjevakt',seed:'profile-role-guard'}).rules.profileId);
});

test('adventure cast keeps each generated role, profession and statblock',()=>{
  for(const [label,draft] of [
    ['Optimal 1.1 adventure',generateAdventure({format:'optimal',story:'optimal-ryttare-i-natten',cause:'a',seed:'optimal11-statblock'})],
    ['Optimal 1.2 adventure',generateAdventure({format:'optimal',story:'optimal-de-sista-arvtagarna-v2',cause:'a',seed:'optimal12-statblock'})]
  ]){
    assert.ok(draft.npcs.length);
    for(const slot of draft.adventure.cast){
      const npc=draft.npcs.find(person=>person.id===slot.npcId);
      assert.ok(npc,'cast slot resolves to its generated NPC');
      assertStatBlock(npc,`${label} ${slot.label}`);
      assert.ok(npc.profession&&npc.tags.length,`${label} retains generated profile`);
    }
  }
});

test('place staff keeps its profession profile, work assignment and editable statblock',()=>{
  const place=generateSettlement({type:'inn',size:3,setting:'trade',seed:'place-staff-statblock'});
  const people=[...(place.root.staff??[]),...place.children.flatMap(child=>child.staff??[])];
  assert.ok(people.length>0);
  for(const person of people){
    assertStatBlock(person,`place staff ${person.roleLabel}`);
    assert.ok(person.professionId&&person.workplace&&person.duties?.length);
  }
  const legacy=generatePlace({seed:'story-place-statblock',profile:{nameKind:'Värdshus',description:'En låg sal.',use:'Samtal vid bordet.',setting:'trade',business:{type:'inn',label:'Värdshus'}}});
  const storyStaff=legacy.placeContext.businesses.flatMap(business=>business.staff??[]);
  assert.ok(storyStaff.length);
  for(const person of storyStaff)assertStatBlock(person,'story place staff');
});

test('legacy NPC and role factories also include a default profile without losing role data',()=>{
  const npc=assertStatBlock(generateNPC({seed:'legacy-npc-statblock'}),'legacy NPC');
  const role=assertStatBlock(generateRoleNPC({key:'guide',label:'Vägvisare',need:'visa vägen',tags:['vägvisare']},[],{seed:'legacy-role-statblock'}),'legacy role NPC');
  assert.ok(npc.profession&&role.tags.includes('vägvisare'));
});
