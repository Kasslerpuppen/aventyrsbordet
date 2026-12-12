import test from 'node:test';
import assert from 'node:assert/strict';
import {createDeskView,normalizeDeskViews,projectDeskViews,inventoryGroupKey} from '../dist/desk-card-views.js';
import {splitDeskNote,joinDeskNote} from '../dist/desk-notes.js';
import {generateEncounter} from '../dist/encounter-engine.js';
import {createCombat,appendParticipants,normalizeCombat} from '../dist/combat-model.js';
import {participantActions} from '../dist/combat-participant-actions.js';

test('desk instances keep their own filters but reference shared records and respect character identity',()=>{
 const entries=[{id:'arrow',name:'Pilar',quantity:20},{id:'food',name:'Mat',quantity:3}];
 const cards=[{id:'inventory-hero',type:'Inventory',entries},{id:'spell-light',type:'Spell',name:'Ljus',record:{id:'light',level:0}}];
 const quiver={...createDeskView('hero','Inventory','quiver'),name:'Koger',itemIds:['arrow']},food={...createDeskView('hero','Inventory','food'),itemIds:['food']},magic={...createDeskView('hero','Spell','magic'),spellCardId:'spell-light'};
 const layout={cardViews:{version:1,entries:[quiver,food,magic,createDeskView('someone-else','Inventory','other')]}};
 const views=projectDeskViews(cards,layout,'hero');assert.equal(views.length,3);assert.equal(views[0].entries[0],entries[0]);assert.deepEqual(views[1].entries.map(item=>item.id),['food']);assert.equal(views[2].record,cards[1].record);
 entries[0].quantity--;assert.equal(projectDeskViews(cards,layout,'hero')[0].entries[0].quantity,19);
 assert.equal(projectDeskViews([],layout,'hero')[2].record.id,undefined,'removed spells do not leave stale actions');
 assert.notEqual(inventoryGroupKey('hero','a'),inventoryGroupKey('hero','b'));assert.deepEqual(normalizeDeskViews({}),{version:1,entries:[]});assert.throws(()=>normalizeDeskViews({cardViews:{version:2}}));
 assert.deepEqual(normalizeDeskViews(JSON.parse(JSON.stringify(layout))),layout.cardViews);
});
test('a generated note heading and full multiline body survive editing without losing sections',()=>{
 const raw='Uppdrag: Första raden.\n\nEn längre fortsättning.\nLedtråd: Nya spår.';
 const parts=splitDeskNote(raw);assert.equal(parts.title,'Uppdrag');assert.equal(parts.body,'Första raden.\n\nEn längre fortsättning.\nLedtråd: Nya spår.');assert.equal(joinDeskNote(parts.title,parts.body,parts),raw);
 const plain=splitDeskNote('Ingen rubrik\nBara text.');assert.equal(joinDeskNote(plain.title,plain.body,plain),'Ingen rubrik\nBara text.');
});
test('generated and older saved encounter participants recover the statblock attacks in combat',()=>{
 for(const creatureId of ['worg','wolf','bandit','adult-red-dragon']){
  const encounter=generateEncounter({creatureId,seed:'attack-recovery'}),participants=encounter.participants.map(p=>({...p,attacks:[]}));
  const combat=normalizeCombat(JSON.parse(JSON.stringify(appendParticipants(createCombat(),participants))));
  assert.ok(combat.participants[0].attacks.length);assert.equal(combat.participants[0].attacks[0].damageExpression,participants[0].profile.attacks[0].damageExpression);assert.equal(combat.participants[0].hp,participants[0].hp);
 }
 assert.deepEqual(participantActions({attacks:[{name:'Spjut',type:'melee',toHit:4,damage:'1d6+2'}]})[0],{name:'Spjut',type:'melee',toHit:4,damage:'1d6+2',kind:'melee',hitBonus:4,damageExpression:'1d6+2',damageType:''});
});
