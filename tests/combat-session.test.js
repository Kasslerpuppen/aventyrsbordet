import test from 'node:test';
import assert from 'node:assert/strict';
import {createCombatSession,normalizeCombatSession,COMBAT_SESSION_CONTRACT,COMBAT_SESSION_VERSION} from '../dist/combat-session.js';
import {createCombat,makeParticipant,addParticipant,applyDamage} from '../dist/combat-model.js';

test('one versioned combat session preserves preparation, scene and active combat state',()=>{
 const setup=addParticipant(createCombat(),makeParticipant({id:'hero',source:'character',sourceId:'hero',side:'ally',name:'Mira',hp:20,maxHp:20,ac:15}));
 const prepared={...setup,encounterSituation:{environment:'Skog',situation:'En vaktpost står vid bron.',behavior:'De bevakar vägen.',conflictTrigger:'Någon försöker passera.',approaches:['Samtal','Undvikande']}};
 let session=createCombatSession({id:'strid-1',name:'Strid 1',combatState:prepared});
 assert.equal(session.contract,COMBAT_SESSION_CONTRACT);assert.equal(session.version,COMBAT_SESSION_VERSION);assert.equal(session.type,'Strid');
 session=normalizeCombatSession(JSON.parse(JSON.stringify(session)));
 session.combatState=applyDamage(session.combatState,'hero',4);
 const reopened=normalizeCombatSession(JSON.parse(JSON.stringify(session)));
 assert.equal(reopened.combatState.participants[0].hp,16);assert.equal(reopened.combatState.encounterSituation.situation,'En vaktpost står vid bron.');
});

test('combat session rejects unsupported versioned formats',()=>{
 assert.throws(()=>normalizeCombatSession({contract:COMBAT_SESSION_CONTRACT,version:'99.0.0',id:'s',name:'Strid'}),/version/);
});
