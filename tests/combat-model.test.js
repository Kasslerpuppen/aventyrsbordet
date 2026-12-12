import test from 'node:test';
import assert from 'node:assert/strict';
import {addParticipant,adjustHitPoints,adjustTemporaryHitPoints,applyDamage,createCombat,endCombat,makeParticipant,markTurnStep,nextTurn,normalizeCombat,previousTurn,reorderParticipant,resolveDeathSave,setInitiative,setInitiativeGroup,startCombat,toggleCondition,undoHitPointChange,useReaction} from '../dist/combat-model.js';

const combatant=(id,extra={})=>makeParticipant({id,name:id,source:'manual',hp:12,maxHp:12,ac:14,initiativeBonus:2,...extra});

test('combat state validates and stores independent participants',()=>{
  let state=createCombat();
  state=addParticipant(state,combatant('hero',{side:'ally'}));
  state=addParticipant(state,combatant('foe',{side:'opponent'}));
  assert.equal(state.version,1);
  assert.equal(state.rulesVersion,'srd-5.2.1-combat-1');
  assert.deepEqual(state.order,['hero','foe']);
  assert.throws(()=>normalizeCombat({...state,participants:[...state.participants,state.participants[0]]}),/ogiltiga värden/);
  const saved=addParticipant(createCombat(),combatant('saved',{source:'character',sourceId:'char-1'}));
  assert.throws(()=>addParticipant(saved,combatant('same',{source:'character',sourceId:'char-1'})),/finns redan/);
});

test('adding a participant preserves a manually chosen initiative order',()=>{
  let state=addParticipant(createCombat(),combatant('first'));
  state=addParticipant(state,combatant('second'));
  state=setInitiative(state,'first',8);
  state=setInitiative(state,'second',19);
  state=reorderParticipant(state,'first','second');
  state=addParticipant(state,combatant('third'));
  state=setInitiative(state,'third',20);
  assert.deepEqual(state.order,['first','second','third']);
});

test('initiative rolls sort initially and manual drag order keeps the results',()=>{
  let state=addParticipant(createCombat(),combatant('slow'));
  state=addParticipant(state,combatant('fast'));
  state=setInitiative(state,'slow',8);
  state=setInitiative(state,'fast',19);
  assert.deepEqual(state.order,['fast','slow']);
  state=reorderParticipant(state,'slow','fast');
  assert.deepEqual(state.order,['slow','fast']);
  assert.equal(state.participants.find(p=>p.id==='slow').initiative,8);
  state=startCombat(state);
  assert.equal(state.activeId,'slow');
  assert.equal(state.round,1);
  state=nextTurn(state);
  assert.equal(state.activeId,'fast');
  state=nextTurn(state);
  assert.equal(state.activeId,'slow');
  assert.equal(state.round,2);
});

test('identical monster group can share one initiative result',()=>{
  const group='wolves';
  let state=addParticipant(createCombat(),combatant('wolf-1',{groupId:group}));
  state=addParticipant(state,combatant('wolf-2',{groupId:group}));
  state=setInitiativeGroup(state,group,14);
  assert.deepEqual(state.participants.map(p=>p.initiative),[14,14]);
});

test('damage consumes temporary HP first and HP changes can be undone',()=>{
  let state=addParticipant(createCombat(),combatant('hero',{hp:10,maxHp:12,tempHp:4}));
  state=adjustHitPoints(state,'hero',-6);
  assert.deepEqual([state.participants[0].hp,state.participants[0].tempHp],[8,0]);
  state=undoHitPointChange(state);
  assert.deepEqual([state.participants[0].hp,state.participants[0].tempHp],[10,4]);
  state=adjustTemporaryHitPoints(state,'hero',3);
  assert.equal(state.participants[0].tempHp,7);
  state=undoHitPointChange(state);
  assert.equal(state.participants[0].tempHp,4);
  state=adjustHitPoints(state,'hero',50);
  assert.equal(state.participants[0].hp,12);
  assert.throws(()=>adjustHitPoints(state,'missing',-1));
});

test('typed damage uses participant resistances, immunities and vulnerabilities',()=>{
 let state=addParticipant(createCombat(),combatant('resistant',{tempHp:1,resistances:['fire']}));
 state=applyDamage(state,'resistant',5,{damageType:'fire'});
 assert.deepEqual([state.participants[0].hp,state.participants[0].tempHp],[11,0],'rounded resistance damage consumes temporary HP first');
 state=undoHitPointChange(state);
 state=addParticipant(state,combatant('immune',{immunities:['cold']}));
 state=applyDamage(state,'immune',5,{damageType:'cold'});
 assert.equal(state.participants.find(p=>p.id==='immune').hp,12);
 state=addParticipant(state,combatant('vulnerable',{profile:{vulnerabilities:['thunder']}}));
 state=applyDamage(state,'vulnerable',3,{damageType:'thunder'});
 assert.equal(state.participants.find(p=>p.id==='vulnerable').hp,6);
});

test('turn progress, conditions and reactions remain explicit state',()=>{
  let state=addParticipant(createCombat(),combatant('hero'));
  state=setInitiative(state,'hero',10);
  state=startCombat(state);
  state=markTurnStep(state,'bonus',true);
  assert.equal(state.progress.bonus,true);
  state=toggleCondition(state,'hero','Förgiftad');
  assert.deepEqual(state.participants[0].conditions,['Förgiftad']);
  state=useReaction(state,'hero');
  assert.equal(state.participants[0].reactionAvailable,false);
  state=nextTurn(state);
  assert.equal(state.participants[0].reactionAvailable,true);
  assert.equal(endCombat(state).phase,'ended');
});

test('natural death saves stabilize, revive, and kill with fumble rules',()=>{
  let state=addParticipant(createCombat(),combatant('hero',{source:'character',sourceId:'pc-hero',side:'ally',hp:0}));
  state=resolveDeathSave(state,'hero',1);
  assert.equal(state.participants[0].deathSaves.failures,2);
  state=resolveDeathSave(state,'hero',4);
  assert.equal(state.participants[0].dead,true);
  state=undoHitPointChange(state);assert.equal(state.participants[0].dead,false);
  state=resolveDeathSave(state,'hero',20);
  assert.equal(state.participants[0].hp,1);
  state=adjustHitPoints(state,'hero',-1);
  state=resolveDeathSave(state,'hero',10);state=resolveDeathSave(state,'hero',10);state=resolveDeathSave(state,'hero',10);
  assert.equal(state.participants[0].deathSaves.stable,true);
});

test('monster death skips turns, removes it from the roster of targets, and undo restores it',()=>{
  let state=addParticipant(createCombat(),combatant('hero',{side:'ally'}));
  state=addParticipant(state,combatant('goblin',{side:'opponent',hp:3,maxHp:3}));
  state=setInitiative(state,'hero',20);state=setInitiative(state,'goblin',10);state=startCombat(state);
  state=applyDamage(state,'goblin',3);
  assert.equal(state.participants[1].dead,true);
  state=nextTurn(state);
  assert.equal(state.activeId,'hero');
  state=previousTurn(state);
  assert.equal(state.activeId,'hero','dead participant is skipped in either direction');
  state=undoHitPointChange(state);
  assert.equal(state.participants[1].dead,false);
});

test('a knocked out character receives death saves on their own turn',()=>{
  let state=addParticipant(createCombat(),combatant('hero',{source:'character',sourceId:'pc-hero',side:'ally',hp:1}));
  state=addParticipant(state,combatant('foe',{side:'opponent'}));
  state=setInitiative(state,'hero',20);state=setInitiative(state,'foe',10);state=startCombat(state);
  state=adjustHitPoints(state,'hero',-1);
  assert.equal(state.participants[0].knockedOut,true);
  state=nextTurn(state);state=nextTurn(state);
  assert.equal(state.activeId,'hero');
  state=resolveDeathSave(state,'hero',10);
  assert.equal(state.participants[0].deathSaves.successes,1);
});
