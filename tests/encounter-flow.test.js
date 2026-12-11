import test from 'node:test';
import assert from 'node:assert/strict';
import {completeCreatures,creatureById} from '../dist/creature-registry.js';
import {creatureProfile,npcCombatProfile,participantSnapshot} from '../dist/combat-profile.js';
import {generateEncounter,ENCOUNTER_GENERATOR_VERSION} from '../dist/encounter-engine.js';
import {createEncounterSnapshot} from '../dist/encounter-model.js';
import {encounterBudget,encounterDifficulty} from '../dist/encounter-rules.js';
import {ENCOUNTER_GENERATOR_UI_VERSION,mountEncounterGenerator} from '../dist/encounter-generator.js';
import {addParticipant,appendParticipants,createCombat,makeParticipant,setInitiative,startCombat,applyDamage,normalizeCombat} from '../dist/combat-model.js';

test('registry has complete profiles for representative creature types and the bandit saves',()=>{
 assert.deepEqual(completeCreatures().map(creature=>creature.id).sort(),['bandit','ghost','shield-guardian','wolf']);
 const bandit=creatureProfile(creatureById('bandit'));
 assert.equal(bandit.contract,'aventyrsbordet.combat-profile');assert.equal(bandit.version,'1.0.0');
 assert.equal(bandit.savingThrows.dexterity,1);assert.equal(bandit.attacks.length,2);
 const ghost=creatureProfile(creatureById('ghost'));
 assert.ok(ghost.resistances.includes('necrotic')===false);assert.ok(ghost.immunities.includes('necrotic'));
 assert.ok(ghost.features.some(feature=>feature.name.startsWith('Possession')));
});

test('encounter generation is reproducible and spends the official XP budget',()=>{
 const input={environment:'Ruin',partySize:4,level:5,difficulty:'moderate',seed:'ruin-5'};
 const first=generateEncounter(input),second=generateEncounter(input);
 assert.equal(ENCOUNTER_GENERATOR_VERSION,'1.1.0');assert.deepEqual(first,second);
 assert.equal(first.budget,encounterBudget(input));assert.ok(first.xp<=first.budget);
 assert.equal(first.difficulty,encounterDifficulty({xp:first.xp,partySize:input.partySize,level:input.level}));
 assert.ok(first.situation.conflictTrigger);assert.ok(first.situation.approaches.some(text=>text.startsWith('Samtal:')));
 assert.ok(first.situation.approaches.some(text=>text.startsWith('Undvikande:')));
});

test('encounter setup UI is a mountable module with a separate version',()=>{
 assert.equal(ENCOUNTER_GENERATOR_UI_VERSION,'1.2.0');assert.equal(typeof mountEncounterGenerator,'function');
});

test('saved encounter survives storage round trip with statblock and instance values',()=>{
 const generated=generateEncounter({environment:'Skog',partySize:4,level:3,difficulty:'moderate',seed:'forest'});
 generated.participants[0].hp=2;generated.participants[0].conditions=['Grappled'];
 const reopened=createEncounterSnapshot(JSON.parse(JSON.stringify(generated)));
 assert.equal(reopened.contract,'aventyrsbordet.encounter');assert.equal(reopened.version,'1.0.0');
 assert.equal(reopened.participants[0].hp,2);assert.deepEqual(reopened.participants[0].conditions,['Grappled']);
 assert.ok(reopened.participants[0].profile.savingThrows);
});

test('encounter transfer appends full profiles without changing existing combat state',()=>{
 const existing=makeParticipant({id:'hero',source:'character',sourceId:'hero',side:'ally',name:'Mira',hp:17,maxHp:20,ac:16,initiativeBonus:2});
 let combat=addParticipant(createCombat(),existing);combat=setInitiative(combat,'hero',18);combat=startCombat(combat);combat=applyDamage(combat,'hero',3);
 const encounter=generateEncounter({environment:'Skog',partySize:4,level:3,difficulty:'moderate',seed:'woods'});
 const transferred=encounter.participants.map((saved,index)=>participantSnapshot(saved.profile,{id:`added-${index}`,sourceId:`${saved.sourceId}-imported`,name:saved.name}));
 const activeId=combat.activeId,existingParticipant=combat.participants[0];
 const merged=appendParticipants(combat,transferred);
 assert.equal(merged.phase,'active');assert.equal(merged.activeId,activeId);
 assert.equal(merged.participants.find(p=>p.id==='hero').hp,existingParticipant.hp);
 assert.equal(merged.participants.length,1+encounter.participants.length);
 for(const participant of merged.participants.slice(1)){assert.equal(participant.profile.contract,'aventyrsbordet.combat-profile');assert.deepEqual(participant.savingThrows,participant.profile.savingThrows)}
});

test('stridssituationen följer med genom stridsmodellens sparning och normalisering',()=>{
 const combat=normalizeCombat({...createCombat(),encounterSituation:{environment:'Skog',situation:'Vakter blockerar bron.',behavior:'De håller formation.',conflictTrigger:'Någon går till attack.',approaches:['Samtal: visa ett sigill.','Undvikande: ta stigen.']}});
 assert.equal(combat.encounterSituation.environment,'Skog');assert.equal(combat.encounterSituation.situation,'Vakter blockerar bron.');assert.equal(combat.encounterSituation.conflictTrigger,'Någon går till attack.');assert.equal(combat.encounterSituation.approaches.length,2);
 assert.equal(normalizeCombat({...combat,encounterSituation:{situation:'x'.repeat(5000)}}).encounterSituation.situation.length,2000);
});

test('NPC statblock adapts into the common combat profile and derives unlisted saves',()=>{
 const npc=npcCombatProfile({id:'npc-1',name:'Tova',rules:{statBlock:{label:'Vakt',armorClass:15,hitPoints:13,speedFeet:30,abilities:{str:14,dex:12,con:12,int:10,wis:12,cha:10},actions:[{name:'Spjut',type:'melee',toHit:4,damage:'1d6+2'}],tactics:'Håller passagen.'}}});
 assert.equal(npc.kind,'npc');assert.equal(npc.savingThrows.strength,2);assert.equal(npc.ac,15);assert.equal(npc.attacks[0].name,'Spjut');
});
