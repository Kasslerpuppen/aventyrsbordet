import test from 'node:test';
import assert from 'node:assert/strict';
import {completeCreatures,creatureById,creatures,CREATURE_REGISTRY_VERSION,CREATURE_STATBLOCK_DATA_VERSION} from '../dist/creature-registry.js';
import {creatureProfile,npcCombatProfile,participantSnapshot} from '../dist/combat-profile.js';
import {generateEncounter,ENCOUNTER_GENERATOR_VERSION} from '../dist/encounter-engine.js';
import {ENCOUNTER_STORY_VERSION} from '../dist/encounter-stories.js';
import {ENCOUNTER_COMPOSITION_VERSION,encounterCreatureTypes} from '../dist/encounter-composition.js';
import {createEncounterSnapshot} from '../dist/encounter-model.js';
import {encounterBudget,encounterDifficulty} from '../dist/encounter-rules.js';
import {ENCOUNTER_GENERATOR_UI_VERSION,mountEncounterGenerator} from '../dist/encounter-generator.js';
import {addParticipant,appendParticipants,createCombat,makeParticipant,setInitiative,startCombat,applyDamage,normalizeCombat} from '../dist/combat-model.js';

test('registry has complete profiles for representative creature types and the bandit saves',()=>{
 assert.equal(CREATURE_REGISTRY_VERSION,'1.2.0');assert.equal(CREATURE_STATBLOCK_DATA_VERSION,'2.0.0+data-1.1.0');
 assert.equal(creatures.length,322);assert.deepEqual(completeCreatures().map(creature=>creature.id).sort(),creatures.map(creature=>creature.id).sort());assert.ok(creatureById('goblin'));assert.equal(creatureById('goblin-warrior'),undefined);assert.ok(creatureById('tarrasque'));
 for(const creature of creatures){const profile=creatureProfile(creature);assert.equal(profile.dataCoverage,'full',creature.id);assert.equal(profile.sourceVersion,'SRD 5.2.1');assert.match(profile.source,/dndbeyond\.com\/srd/);assert.match(profile.datasetSource,/srd-5\.2\.1\/blob\/539e3d89fab0ab96c623a2bcce6874e91854acb3/);assert.equal(profile.ruleset,'SRD 5.2.1 / D&D 2024');assert.ok(profile.registryVersion);assert.ok(profile.attacks.length||profile.features.length,creature.id);assert.ok(profile.abilities.strength&&profile.savingThrows.strength!==undefined,creature.id)}
 const bandit=creatureProfile(creatureById('bandit'));
 assert.equal(bandit.contract,'aventyrsbordet.combat-profile');assert.equal(bandit.version,'1.0.0');
 assert.equal(bandit.savingThrows.dexterity,1);assert.equal(bandit.attacks.length,2);const guardian=creatureProfile(creatureById('shield-guardian'));assert.equal(guardian.attacks.find(attack=>attack.name==='Fist').damageExpression,'2d6+4');assert.equal(guardian.attacks.find(attack=>attack.name==='Fist').damageType,'bludgeoning');
 const ghost=creatureProfile(creatureById('ghost'));
 assert.ok(ghost.resistances.includes('necrotic')===false);assert.ok(ghost.immunities.includes('necrotic'));
 assert.ok(ghost.features.some(feature=>feature.name.startsWith('Possession')));
});

test('encounter generation is reproducible, coherent and builds a playable situation',()=>{
 const input={environment:'Ruin',partySize:4,level:5,difficulty:'moderate',seed:'ruin-5'};
 const first=generateEncounter(input),second=generateEncounter(input);
 assert.equal(ENCOUNTER_GENERATOR_VERSION,'2.0.0');assert.equal(ENCOUNTER_STORY_VERSION,'2.2.0');assert.equal(ENCOUNTER_COMPOSITION_VERSION,'1.0.0');assert.deepEqual(first,second);
 assert.equal(first.budget,encounterBudget(input));assert.ok(first.xp<=first.budget);
 assert.equal(first.difficulty,encounterDifficulty({xp:first.xp,partySize:input.partySize,level:input.level}));
 assert.equal(new Set(first.participants.map(person=>person.profile.id)).size,1,'one generated enemy group must not randomly combine unrelated creatures');
 assert.ok(first.situation.objective);assert.ok(first.situation.terrain);assert.ok(first.situation.tacticalNote);assert.ok(first.situation.twist);assert.match(first.situation.situation,/gravkammare|trappa|arkiv|sigill/i);
 assert.ok(first.situation.conflictTrigger);assert.ok(first.situation.approaches.some(text=>text.startsWith('Samtal:')));
 assert.ok(first.situation.approaches.some(text=>text.startsWith('Undvikande:')));assert.ok(encounterCreatureTypes.length>=14);
});

test('every official profile can be deliberately selected and keeps its provenance',()=>{
 for(const creature of creatures){const encounter=generateEncounter({environment:'Skog',partySize:12,level:20,difficulty:'high',creatureId:creature.id,seed:`select-${creature.id}`});assert.ok(encounter.participants.length>0,creature.id);assert.ok(encounter.participants.every(person=>person.profile.id===creature.id),creature.id);assert.equal(encounter.participants[0].profile.sourceVersion,'SRD 5.2.1',creature.id);assert.ok(encounter.participants.length<=6,creature.id)}
 assert.equal(creatureById('tarrasque').xp,155000);
});

test('unknown-XP custom creatures never crowd budgeted random encounters and remain explicitly usable',()=>{
 const custom={id:'zero-xp-creature',name:'Egen varelse',ac:12,hp:10,xp:0,source:'Eget material',attacks:[{name:'Klo',kind:'melee',hitBonus:2,damageExpression:'1d4',damageType:'slashing'}]};
 const random=generateEncounter({partySize:4,level:3,difficulty:'moderate',seed:'budget-no-zero-xp',creatureProfiles:[custom]});assert.ok(random.xp>0);assert.notEqual(random.participants[0].profile.id,custom.id);
 const chosen=generateEncounter({partySize:4,level:3,difficulty:'moderate',seed:'explicit-zero-xp',creatureProfiles:[custom],creatureId:custom.id});assert.equal(chosen.participants[0].profile.id,custom.id);assert.match(chosen.notes,/ingen XP-uppgift/);
});

test('encounter situation library varies across creature hooks and the four scene environments',()=>{
 const environments=['Skog','Stad','Ruin','Kust'],scenes=new Map(environments.map(environment=>[environment,new Set()]));for(let index=0;index<256;index++){const environment=environments[index%4],encounter=generateEncounter({environment,partySize:4,level:5,difficulty:'moderate',creatureId:'wolf',seed:`story-variation-${index}`});scenes.get(environment).add(encounter.situation.situation)}
 for(const [environment,values] of scenes)assert.ok(values.size>=14,`${environment} should show broad scene variation, got ${values.size}`);
 const undead=generateEncounter({environment:'Ruin',partySize:4,level:5,difficulty:'moderate',creatureType:'undead',seed:'type-filter'});assert.ok(undead.participants.every(person=>person.profile.creatureType==='undead'));
});

test('all sixteen scenes stay inside their selected environment and the cabin remains uncommon',()=>{
 const examples={
  Skog:/timmerbro|skogshuggarglänta|jaktstuga|bäck|skogsväg|glödbrand|vägmarkeringarna|packhäst|träklockspel|kolgrop|skogsmarken|gränssten|död gran|järnring|kartor hänger|bikupa/i,
  Stad:/marknadsstånden|portvakt|kanalbro|gränd|lagerlokal|vattenpump|procession|tornur|husnumren|tvättlina|bageri|kritmärke|stadsport|urmakarlärling|lös vagn|offentligt anslagen karta/i,
  Ruin:/arkivrum|sigillkammare|trappa har brustit|gravkammare|runristad dörr|cistern|stenstaty|rötter har brutit|vägginskrift|stenmasker|stenaltare|mosaikgolv|sand rinner|tre små klockor|en karta har huggits|festmåltid/i,
  Kust:/skeppsvrak|fyr har slocknat|fiskebåt|grottöppning|klippstig|fisknät|tidvattenpölar|nödsignal|säl har fastnat|tidvattenmärken|tre flaskor|signalmast|stenport|dykarklocka|svarta stenar|stenlagd väg/i,
 };
 const scenes=new Map(Object.keys(examples).map(environment=>[environment,new Set()]));let forestCabins=0;
 for(const [environment,pattern] of Object.entries(examples))for(let index=0;index<240;index++){
  const encounter=generateEncounter({environment,partySize:4,level:5,difficulty:'moderate',creatureId:'bandit',seed:`environment-${environment}-${index}`}),situation=encounter.situation.situation;
  assert.match(situation,pattern,`${environment} must use a scene from its own environment`);scenes.get(environment).add(situation);
  if(environment==='Skog'){assert.doesNotMatch(JSON.stringify(encounter.situation),/marknadsstånd|torg|portvakt|kanalbro|gränd|värdshus|lagerlokal|tornur|procession|folkmassan/i);if(/jaktstuga/i.test(situation))forestCabins++;}
 }
 for(const [environment,values] of scenes)assert.equal(values.size,16,`${environment} should provide sixteen distinct scenes`);
 assert.ok(forestCabins<=20,'the cabin should remain an uncommon forest scene');
});

test('encounter setup UI is a mountable module with a separate version',()=>{
 assert.equal(ENCOUNTER_GENERATOR_UI_VERSION,'2.1.0');assert.equal(typeof mountEncounterGenerator,'function');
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
 const combat=normalizeCombat({...createCombat(),encounterSituation:{environment:'Skog',version:'2.0.0',creatureType:'beast',situation:'Vakter blockerar bron.',objective:'Rädda resenären.',terrain:'Hala plankor.',behavior:'De håller formation.',tacticalNote:'Använd flyghastigheten.',conflictTrigger:'Någon går till attack.',approaches:['Samtal: visa ett sigill.','Undvikande: ta stigen.'],twist:'Bron brister.'}});
 assert.equal(combat.encounterSituation.environment,'Skog');assert.equal(combat.encounterSituation.situation,'Vakter blockerar bron.');assert.equal(combat.encounterSituation.objective,'Rädda resenären.');assert.equal(combat.encounterSituation.terrain,'Hala plankor.');assert.equal(combat.encounterSituation.tacticalNote,'Använd flyghastigheten.');assert.equal(combat.encounterSituation.twist,'Bron brister.');assert.equal(combat.encounterSituation.conflictTrigger,'Någon går till attack.');assert.equal(combat.encounterSituation.approaches.length,2);
 assert.equal(normalizeCombat({...combat,encounterSituation:{situation:'x'.repeat(5000)}}).encounterSituation.situation.length,2000);
});

test('NPC statblock adapts into the common combat profile and derives unlisted saves',()=>{
 const npc=npcCombatProfile({id:'npc-1',name:'Tova',rules:{statBlock:{label:'Vakt',armorClass:15,hitPoints:13,speedFeet:30,abilities:{str:14,dex:12,con:12,int:10,wis:12,cha:10},actions:[{name:'Spjut',type:'melee',toHit:4,damage:'1d6+2'}],tactics:'Håller passagen.'}}});
 assert.equal(npc.kind,'npc');assert.equal(npc.savingThrows.strength,2);assert.equal(npc.ac,15);assert.equal(npc.attacks[0].name,'Spjut');
});
