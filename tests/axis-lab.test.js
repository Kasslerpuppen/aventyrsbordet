import test from 'node:test';
import assert from 'node:assert/strict';
import {generateAxisLab,compareAxisLab,labText,newAxisWorld,performAxisAction,advanceAxisResistance,checkAxisLab,canCompleteAxisLab,labActivities,labEnvironments,labResistances} from '../dist/axis-lab-engine.js';
import {generateSituationAdventure,createInitialState,validateState} from '../dist/model.js';

const clone=x=>structuredClone(x);
const make=options=>generateAxisLab({seed:'vatten-1',environment:'canal',resistance:'profiteer',...options});
const perform=(lab,ids)=>ids.reduce((world,id)=>performAxisAction(lab,world,id),newAxisWorld(lab));

test('nine generated combinations preserve skeleton, goals, people and core resources while the two axes vary',()=>{
  const rows=compareAxisLab({seed:'vatten-1'});assert.equal(rows.length,9);
  assert.equal(new Set(rows.map(x=>x.adventure.situation.goal)).size,1);
  assert.equal(new Set(rows.map(x=>x.adventure.situation.story.id)).size,1);
  assert.equal(new Set(rows.map(x=>JSON.stringify(x.names))).size,1);
  assert.equal(new Set(rows.map(x=>x.environment.vehicle.mode)).size,3);
  for(const lab of rows){
    assert.ok(checkAxisLab(lab).passed,lab.environment.id+' / '+lab.resistance.id);
    assert.ok(canCompleteAxisLab(lab));
    const s=lab.adventure.situation,need=s.synthesis.dependencies.find(x=>x.consumer==='guide');
    assert.equal(need.resource.mode,lab.environment.vehicle.mode);
    assert.equal(need.resource.capacity.carry,4);assert.equal(need.need.amount,3);
    assert.equal(s.synthesis.observation.trace,lab.environment.vehicle.track);
    for(const text of [s.goal,lab.adventure.hook,lab.resistance.intro,...s.locations.map(x=>x.see),...s.approaches.flatMap(x=>[x.action,x.success,x.cost])])assert.doesNotMatch(labText(lab,text),/undefined|\{\{|\[site\.|\[guide\]|skiftbyte|gryningen|stoppa leverera|Den lilla nödförrådet/);
  }
});

test('changing only resistance keeps environment, route and all task bindings stable',()=>{
  const rows=labResistances.map(r=>make({environment:'road',resistance:r.id}));
  assert.equal(new Set(rows.map(x=>JSON.stringify(x.adventure.situation.synthesis.dependencies))).size,1);
  assert.equal(new Set(rows.map(x=>JSON.stringify(x.adventure.situation.synthesis.environment))).size,1);
  assert.equal(rows[0].adventure.situation.initialConditions.aAccess,false);
  assert.equal(rows[1].adventure.situation.initialConditions.aAccess,true);
  assert.equal(rows[2].adventure.situation.initialConditions.releaseAAllowed,false);
});

test('a new environment value creates three new combinations from data alone',()=>{
  const extra=clone(labEnvironments[0]);extra.id='islands';extra.label='Skärgårdsby';extra.vehicle.label='en seglande lastbåt';extra.vehicle.definite='lastbåten';extra.vehicle.track='släpspår vid båtplatsen';extra.helperRole='Båtägare';extra.helperSite='Båtgården';extra.reserveSite='Den skyddade viken';
  const rows=compareAxisLab({seed:'vatten-1',environments:[...labEnvironments,extra]});
  assert.equal(rows.length,12);assert.equal(new Set(rows.map(x=>x.adventure.situation.goal)).size,1);
  for(const lab of rows.filter(x=>x.environment.id==='islands')){assert.equal(lab.adventure.situation.synthesis.dependencies[0].resource.label,'en seglande lastbåt');assert.ok(lab.adventure.situation.locations.find(x=>x.key==='witness').see.includes('Släpspår vid båtplatsen'));assert.ok(checkAxisLab(lab).passed);}
});

test('a new untimed resistance module creates three new combinations without new engine code',()=>{
  const extra=clone(labResistances[0]);extra.id='bandits';extra.label='Stråtrövare';extra.actorRole='rövarhövdingen';extra.intro='{{antagonist}} har lagt beslag på tillfarten till {{siteA}}. Rövarna kräver en del av {{need}} för att släppa fram hjälpen.';extra.signs='Rövare bevakar tillfarten till {{siteA}}.';
  const rows=compareAxisLab({seed:'vatten-1',resistances:[...labResistances,extra]});assert.equal(rows.length,12);
  for(const lab of rows.filter(x=>x.resistance.id==='bandits')){assert.equal(lab.resistance.clock,null);assert.match(lab.resistance.intro,/Rövarna kräver/);assert.ok(checkAxisLab(lab).passed);assert.equal(lab.adventure.situation.initialConditions.aAccess,false);}
});

test('resistance descriptions bind to a newly supplied need rather than carrying a water story',()=>{
  const extra=clone(labActivities[0]);extra.id='flour_supply';extra.label='Matsändningen';extra.site='Matboden';extra.proseRole='förrådsvakten';extra.task.params={subject:'mjölsäckarna',origin:'matboden',destination:'byns matförråd'};delete extra.task.objective;
  extra.task.stake={people:'byfamiljerna',need:'mjöl',atRisk:'barnen',profiteer:'spannmålshandlare',profiteerDefinite:'spannmålshandlaren',emergency:'en korg med bröd',failure:'Maten räcker inte till alla.'};
  for(const resistance of ['profiteer','unrest']){
    const lab=make({first:extra.id,activities:[...labActivities,extra],resistance});
    assert.match(lab.resistance.intro,/mjöl/);assert.doesNotMatch(lab.resistance.intro,/dricksvatten|vattenhandlar/);assert.ok(checkAxisLab(lab).passed);
  }
  const noStake=clone(extra);delete noStake.task.stake;
  assert.throws(()=>make({first:noStake.id,activities:[...labActivities,noStake],resistance:'unrest'}),/konkret brist/);
});

test('a third party actively blocks work without any clock and dealing with it does not complete goals',()=>{
  const lab=make();let world=perform(lab,['releaseB']);const before=JSON.stringify(world);
  assert.throws(()=>performAxisAction(lab,world,'workA'),/Förutsättningar/);assert.equal(JSON.stringify(world),before);
  world=performAxisAction(lab,world,'resistance-deal');assert.equal(world.conditions.peopleExposed,true);assert.equal(world.conditions.partnerWaiting,true);
  world=performAxisAction(lab,world,'workA');world=performAxisAction(lab,world,'workB');assert.equal(world.conditions.peopleExposed,false);assert.equal(world.conditions.partnerWaiting,false);
  const fresh=newAxisWorld(lab),move=advanceAxisResistance(lab,fresh);assert.equal(move.stage,0);assert.equal(lab.resistance.clock,null);
});

test('only the storm has timed stages; securing work restores access and preserves earlier consequences',()=>{
  const lab=make({environment:'mountain',resistance:'storm'});let world=newAxisWorld(lab);
  assert.equal(lab.resistance.clock.length,3);assert.ok(!Object.hasOwn(world.conditions,'deadlineActive'));
  world=advanceAxisResistance(lab,world);world=advanceAxisResistance(lab,world);world=advanceAxisResistance(lab,world);
  assert.equal(world.conditions.aAccess,false);assert.equal(world.conditions.bAccess,false);
  assert.equal(world.conditions.peopleExposed,true);assert.equal(world.conditions.partnerWaiting,true);
  const snapshots=clone(world.events);
  world=performAxisAction(lab,world,'resistance-secure_weather');
  assert.equal(world.conditions.weatherSecured,true);assert.equal(world.conditions.peopleExposed,true);assert.equal(world.conditions.partnerWaiting,true);
  for(const id of ['releaseB','workA','workB'])world=performAxisAction(lab,world,id);
  assert.equal(world.conditions.peopleExposed,false);assert.equal(world.conditions.partnerWaiting,false);assert.deepEqual(world.events.slice(0,3),snapshots);
  assert.throws(()=>advanceAxisResistance(lab,world));
});

test('unrest is a reusable untimed obstacle; emergency help calms it without fulfilling either main goal',()=>{
  const lab=make({resistance:'unrest'});let world=advanceAxisResistance(lab,newAxisWorld(lab));
  assert.equal(world.stage,0);assert.equal(lab.resistance.clock,null);assert.equal(world.conditions.bAccess,false);
  assert.throws(()=>performAxisAction(lab,world,'releaseA'));
  world=performAxisAction(lab,world,'resistance-emergency_help');
  assert.equal(world.conditions.emergencyStock,false);assert.equal(world.conditions.resistanceActive,false);assert.equal(world.conditions.bAccess,true);
  assert.equal(world.conditions.peopleExposed,true);assert.equal(world.conditions.partnerWaiting,true);
  assert.throws(()=>performAxisAction(lab,world,'resistance-emergency_help'));
  for(const id of ['releaseA','workB','workA'])world=performAxisAction(lab,world,id);
  assert.equal(world.conditions.peopleExposed,false);assert.equal(world.conditions.partnerWaiting,false);
});

test('a full delivery can also resolve unrest while the pump and its materials remain unfinished',()=>{
  const lab=make({resistance:'unrest'});let world=advanceAxisResistance(lab,newAxisWorld(lab));
  for(const id of ['releaseB','workA'])world=performAxisAction(lab,world,id);
  assert.equal(world.conditions.peopleExposed,false);assert.equal(world.conditions.partnerWaiting,true);assert.equal(world.conditions.bStock,true);
  assert.equal(world.conditions.resistanceActive,false);assert.equal(world.conditions.bAccess,true);assert.ok(world.events.some(x=>x.type==='reaction'));
  world=performAxisAction(lab,world,'workB');assert.equal(world.conditions.bStock,false);
  const before=JSON.stringify(world);assert.throws(()=>performAxisAction(lab,world,'workB'));assert.equal(JSON.stringify(world),before);
});

test('resistance modules cannot erase goals, fabricate material or secretly add timed steps',()=>{
  for(const mutate of [r=>r.initial.peopleExposed=false,r=>r.actions[0].effects.partnerWaiting=false,r=>r.actions[0].effects.bStock=true,r=>r.clock=undefined]){const bad=clone(labResistances[0]);mutate(bad);assert.throws(()=>make({resistances:[bad]}));}
  const lab=make(),other=make({environment:'road'});assert.throws(()=>performAxisAction(lab,newAxisWorld(other),'releaseB'),/hör inte/);
});

test('the published edition 4 remains separate and saved cases keep their original compiler',()=>{
  const before=generateSituationAdventure({engine:3,contentVersion:4,first:'herd',second:'merchant',seed:'frozen-v4'}),snapshot=JSON.stringify(before.adventure.situation);
  compareAxisLab({seed:'vatten-1'});
  assert.equal(JSON.stringify(before.adventure.situation),snapshot);
  const state=createInitialState();state.draft=before;assert.doesNotThrow(()=>validateState(state));
});
