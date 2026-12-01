import test from 'node:test';
import assert from 'node:assert/strict';
import {generateWildLab,compareWildLab,wildText,wildEnvironments,disappearanceCauses,newAxisWorld,axisActionEligibility,performAxisAction,advanceAxisResistance,labGoalReached,checkWildLab,recordWildOutcome,canCompleteWildLab} from '../dist/wild-lab-engine.js';
import {labResistances,generateAxisLab} from '../dist/axis-lab-engine.js';
import {wildResistanceBindings} from '../dist/wild-lab-content.js';
const clone=x=>structuredClone(x);
const make=o=>generateWildLab({seed:'skugga-1',environment:'mountain',cause:'shadow',resistance:'profiteer',...o});
const perform=(lab,ids,world=newAxisWorld(lab))=>ids.reduce((w,id)=>performAxisAction(lab,w,id),world);

test('all 27 bindings preserve the missing-person start, goal and people while independent axes change rules, places and opposition',()=>{
  const all=compareWildLab({seed:'skugga-1'});assert.equal(all.length,27);
  assert.equal(new Set(all.map(x=>JSON.stringify(x.names))).size,1);
  assert.equal(new Set(all.map(x=>x.adventure.situation.goal)).size,1);
  assert.equal(new Set(all.map(x=>x.adventure.situation.story.id)).size,1);
  assert.equal(new Set(all.map(x=>x.cause.rule)).size,3);
  assert.equal(new Set(all.map(x=>x.environment.refuge)).size,3);
  for(const lab of all){assert.ok(checkWildLab(lab).passed);assert.equal(Boolean(lab.resistance.clock),lab.resistance.id==='storm');
    const s=lab.adventure.situation,shown=[lab.adventure.hook,s.goal,lab.cause.truth,lab.cause.rule,lab.resistance.intro,lab.resistance.details,...s.locations.flatMap(p=>[p.see,p.do,p.resistance]),...s.approaches.flatMap(p=>[p.label,p.action,p.success,p.cost])].map(t=>wildText(lab,t)).join('\n');
    assert.doesNotMatch(shown,/\{\{|\[site\.|\[(target|sibling|witness|antagonist)\]|undefined|pumpaxel|vattenförråd|skiftbyte|gryningen/);
  }
});

test('search and water really share resistance effects and the same outcome recorder',()=>{
  for(const r of labResistances){const lab=make({resistance:r.id}),s=lab.adventure.situation;
    assert.deepEqual(lab.pressureRules.initial,r.initial);
    for(const a of r.actions){const p=s.approaches.find(x=>x.id==='resistance-'+a.id);assert.deepEqual(p.effects,a.effects);for(const [k,v]of Object.entries(a.requires))assert.equal(p.requires[k],v);}
    for(let i=0;i<(r.clock?.length??0);i++){assert.equal(lab.resistance.clock[i].atMinutes,r.clock[i].atMinutes);assert.deepEqual(lab.resistance.clock[i].effects,r.clock[i].effects);assert.deepEqual(lab.resistance.clock[i].consequences.map(c=>c.effects),(r.clock[i].consequences??[]).map(c=>c.effects));}
  }
  const water=generateAxisLab({environment:'road',resistance:'profiteer',seed:'vatten-1'}),world=perform(water,['releaseA','workB','localA']);assert.ok(labGoalReached(water,world.conditions));
});

test('any one of three independent clues locates the route, but neither a clue nor reaching the room frees or rescues the person',()=>{
  const lab=make();for(const id of ['track','witness','overlook']){
    let world=perform(lab,[id]);assert.equal(world.conditions.routeKnown,true);assert.equal(world.conditions.partnerWaiting,true);assert.equal(world.conditions.personFree,false);assert.equal(world.conditions.peopleExposed,true);
    world=perform(lab,['alternate','find'],world);assert.equal(world.conditions.partnerWaiting,false);assert.equal(world.conditions.proofKnown,true);assert.equal(world.conditions.personFree,false);assert.equal(world.conditions.peopleExposed,true);
    assert.equal(axisActionEligibility(lab,world,'return').ready,false);
  }
});

test('every cause has two workable interventions with separate finding, freeing and safe-return outcomes in all places and opposition kinds',()=>{
  for(const e of wildEnvironments)for(const cause of disappearanceCauses)for(const r of labResistances)for(const method of cause.actions){
    const lab=make({environment:e.id,cause:cause.id,resistance:r.id});let world=newAxisWorld(lab);
    assert.throws(()=>performAxisAction(lab,world,'cause-'+method.id));
    world=perform(lab,['track','alternate','find','cause-'+method.id],world);
    assert.equal(world.conditions.personFree,true);assert.equal(world.conditions.peopleExposed,true);assert.equal(world.conditions.causeDanger,method.leavesDanger);
    if(r.id==='storm')world=performAxisAction(lab,world,'resistance-shelter_work');
    world=performAxisAction(lab,world,'return');assert.ok(labGoalReached(lab,world.conditions));
  }
});

test('a magical rescue can leave the lure active or permanently break it, preserving the actual choice',()=>{
  for(const [cause,temporary,permanent]of [['shadow','darken','nails'],['echo','deafen','silence']]){
    const lab=make({cause});const base=perform(lab,['track','alternate','find']);
    const a=perform(lab,['cause-'+temporary,'return'],base),b=perform(lab,['cause-'+permanent,'return'],base);
    assert.ok(labGoalReached(lab,a.conditions));assert.ok(labGoalReached(lab,b.conditions));assert.equal(a.conditions.causeDanger,true);assert.equal(b.conditions.causeDanger,false);assert.notDeepEqual(a.events,b.events);
  }
});

test('the impatient rescue party needs a fresh proof and may block a return, without acquiring a clock',()=>{
  const lab=make({resistance:'unrest'});let world=newAxisWorld(lab);assert.equal(lab.resistance.clock,null);
  assert.equal(axisActionEligibility(lab,world,'guide').ready,false);assert.throws(()=>performAxisAction(lab,world,'resistance-relief_delivery'));
  world=perform(lab,['overlook','alternate','find','cause-nails'],world);world=advanceAxisResistance(lab,world);
  assert.equal(world.conditions.bAccess,false);assert.throws(()=>performAxisAction(lab,world,'return'));
  world=performAxisAction(lab,world,'resistance-relief_delivery');assert.equal(world.conditions.reliefDelivered,true);assert.equal(world.conditions.peopleExposed,true);assert.equal(world.conditions.bAccess,true);
  world=performAxisAction(lab,world,'return');assert.ok(labGoalReached(lab,world.conditions));assert.equal(world.elapsedMinutes,0);
});

test('a late storm preserves the found person and completed release while requiring its own return preparation',()=>{
  const lab=make({resistance:'storm'});let world=perform(lab,['track','alternate','find','cause-nails']);
  const snapshots=clone(world.events);world=advanceAxisResistance(lab,world,150);
  assert.equal(world.conditions.personFree,true);assert.equal(world.conditions.partnerWaiting,false);assert.equal(world.conditions.peopleExposed,true);assert.equal(world.conditions.bAccess,false);assert.equal(world.conditions.aAccess,true);
  assert.ok(canCompleteWildLab(lab,world));world=perform(lab,['resistance-shelter_work','return'],world);
  assert.ok(labGoalReached(lab,world.conditions));assert.deepEqual(world.events.slice(0,snapshots.length),snapshots);
});

test('a new place or cause adds nine bindings as data without adding renderer branches or complete stories',()=>{
  const e=clone(wildEnvironments[0]);e.id='marsh';e.wildLabel='Vasshavet';e.refuge='Den gamla fyrbåken';e.proseNames.refuge='den gamla fyrbåken';e.landscape='Vass och grått vatten omger en gammal fyrbåk.';
  const extraPlaces=compareWildLab({environments:[...wildEnvironments,e],seed:'skugga-1'});assert.equal(extraPlaces.length,36);assert.equal(extraPlaces.filter(x=>x.environment.id==='marsh').length,9);
  const c=clone(disappearanceCauses[0]);c.id='mirror';c.label='Spegelns skugga';c.rule='Spegelns täckta yta bryter ljuset. Skuggans spikar kan fortfarande lossas.';
  const extraCauses=compareWildLab({causes:[...disappearanceCauses,c],seed:'skugga-1'});assert.equal(extraCauses.length,36);assert.equal(extraCauses.filter(x=>x.cause.id==='mirror').length,9);
});

test('module injections cannot forge a rescue, hide a clock or grant success through cause data',()=>{
  for(const mutate of [r=>r.initial.peopleExposed=false,r=>r.actions[0].effects.personFree=true,r=>r.reactions[0].effects.partnerWaiting=false,r=>r.clock=undefined]){const r=clone(labResistances[0]);mutate(r);assert.throws(()=>make({resistances:[r]}));}
  const cause=clone(disappearanceCauses[0]);cause.actions[0].effects={peopleExposed:false};assert.throws(()=>make({causes:[cause]}));
  const bindings=clone(wildResistanceBindings);bindings[0].actions.deal.requires={invented:true};assert.throws(()=>make({bindings}));
});

test('own solutions record completed work without inventing a found person or recording anything on a read',()=>{
  const lab=make(),world=newAxisWorld(lab),before=JSON.stringify(world);wildText(lab,lab.cause.rule);checkWildLab(lab);assert.equal(JSON.stringify(world),before);
  assert.throws(()=>recordWildOutcome(lab,world,'free','Vi bröt bindningen.'));assert.throws(()=>recordWildOutcome(lab,world,'route',''));
  let next=recordWildOutcome(lab,world,'route','Gruppen följde lyktans ljus från en annan utsiktspunkt.');next=recordWildOutcome(lab,next,'entry','Vi tog oss in genom ett hål i muren.');next=performAxisAction(lab,next,'find');
  next=recordWildOutcome(lab,next,'free','Vi skärmade av lyktan med en sköld och hjälpte personen ur cirkeln.');assert.equal(next.conditions.peopleExposed,true);assert.equal(next.events.filter(e=>e.type==='own').length,3);next=performAxisAction(lab,next,'return');assert.ok(labGoalReached(lab,next.conditions));
});
