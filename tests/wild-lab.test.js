import test from 'node:test';
import assert from 'node:assert/strict';
import {generateWildLab,compareWildLab,compareInvestigationLab,wildText,wildEnvironments,disappearanceCauses,newAxisWorld,axisActionEligibility,performAxisAction,advanceAxisResistance,labGoalReached,checkWildLab,recordWildOutcome,canCompleteWildLab,personIdentifiers,relevantObjects,searchTrails,wildComponentChoices} from '../dist/wild-lab-engine.js';
import {labResistances,generateAxisLab} from '../dist/axis-lab-engine.js';
import {wildResistanceBindings} from '../dist/wild-lab-content.js';
const clone=x=>structuredClone(x);
const make=o=>generateWildLab({seed:'skugga-1',environment:'mountain',cause:'shadow',resistance:'profiteer',...o});
const perform=(lab,ids,world=newAxisWorld(lab))=>ids.reduce((w,id)=>performAxisAction(lab,w,id),world);

test('the investigation story tests a route loop before breaking it and preserves distinct consequences',()=>{
  const rows=compareInvestigationLab({seed:'undersokning-1'});
  assert.equal(rows.length,wildEnvironments.length*labResistances.length);
  for(const lab of rows){
    const s=lab.adventure.situation;
    assert.equal(s.story.id,'investigation');assert.ok(checkWildLab(lab).passed);
    for(const [clue,testId] of [['trace_loop','test_reflection'],['ask_witness','test_shadow'],['watch_the_path','test_marker']]){
      let world=newAxisWorld(lab);
      if(lab.resistance.id==='profiteer')world=perform(lab,['resistance-deal'],world);
      world=perform(lab,[clue],world);
      assert.equal(world.conditions.ruleKnown,false);
      world=perform(lab,[testId],world);
      assert.equal(world.conditions.ruleKnown,true);
      assert.equal(world.conditions.proofKnown,true);
      const covered=perform(lab,['cover_anchor'],world),turned=perform(lab,['turn_anchor'],world);
      assert.equal(labGoalReached(lab,covered.conditions),true);
      assert.equal(labGoalReached(lab,turned.conditions),true);
      assert.equal(covered.conditions.causeDanger,true);
      assert.equal(turned.conditions.causeDanger,false);
    }
  }
});

test('investigation storm closes the work site at 90 minutes and the bound route matches the place',()=>{
  const labs=compareInvestigationLab({seed:'stormprov-1',resistances:labResistances.filter(r=>r.id==='storm')});
  assert.equal(labs.length,wildEnvironments.length);
  for(const lab of labs){
    const route=lab.adventure.situation.approaches.find(a=>a.id==='resistance-secure_route');
    assert.ok(route.action.includes(lab.environment.investigationRoute));
    assert.doesNotMatch([route.action,route.cost].join(' '),/vattenlast|\[keeper\]|gårdsport|luftsluss/);
    assert.equal(lab.adventure.situation.initialConditions.workAccessible,true);
  }
  const lab=labs.find(x=>x.environment.id==='road');
  let world=perform(lab,['trace_loop','ask_witness','watch_the_path','test_shadow']);
  assert.equal(world.elapsedMinutes,75);
  world=advanceAxisResistance(lab,world,15);
  assert.equal(world.elapsedMinutes,90);
  assert.equal(world.conditions.workAccessible,false);
  assert.equal(world.conditions.bAccess,true);
  assert.equal(axisActionEligibility(lab,world,'cover_anchor').ready,false);
  assert.equal(axisActionEligibility(lab,world,'resistance-shelter_work').ready,true);
  world=perform(lab,['resistance-shelter_work'],world);
  assert.equal(world.conditions.workAccessible,true);
  assert.equal(axisActionEligibility(lab,world,'cover_anchor').ready,true);
});

test('the unsettled crowd needs confirmed evidence before it accepts the experiment',()=>{
  const lab=generateWildLab({seed:'skugga-1',skeleton:'investigation',environment:'mountain',resistance:'unrest'});
  const response='resistance-relief_delivery';let world=newAxisWorld(lab);
  assert.equal(axisActionEligibility(lab,world,response).ready,false);
  world=perform(lab,['ask_witness','test_shadow'],world);
  assert.equal(world.conditions.proofKnown,true);assert.equal(world.conditions.ruleKnown,true);
  assert.equal(axisActionEligibility(lab,world,response).ready,true);
  world=perform(lab,[response],world);
  assert.equal(world.conditions.resistanceActive,false);assert.equal(world.conditions.ruleKnown,true);assert.equal(world.conditions.proofKnown,true);
});

test('all structural bindings preserve the missing-person start, goal and people while independent axes change rules, places and opposition',()=>{
  const all=compareWildLab({seed:'skugga-1'});assert.equal(all.length,wildEnvironments.length*disappearanceCauses.length*labResistances.length);
  assert.equal(new Set(all.map(x=>JSON.stringify(x.names))).size,1);
  assert.equal(new Set(all.map(x=>x.adventure.situation.goal)).size,1);
  assert.equal(new Set(all.map(x=>x.adventure.situation.story.id)).size,1);
  assert.equal(new Set(all.map(x=>x.cause.id)).size,disappearanceCauses.length);
  assert.equal(new Set(all.map(x=>x.environment.refuge)).size,3);
  for(const lab of all){assert.ok(checkWildLab(lab).passed);assert.equal(Boolean(lab.resistance.clock),lab.resistance.id==='storm');
    const s=lab.adventure.situation,shown=[lab.adventure.hook,s.goal,lab.cause.truth,lab.cause.rule,lab.resistance.intro,lab.resistance.details,...s.locations.flatMap(p=>[p.see,p.do,p.resistance]),...s.approaches.flatMap(p=>[p.label,p.action,p.success,p.cost])].map(t=>wildText(lab,t)).join('\n');
    assert.doesNotMatch(shown,/\{\{|\[site\.|\[(target|sibling|witness|antagonist|keeper)\]|undefined|pumpaxel|vattenförråd|skiftbyte|gryningen/);
  }
});

test('comparison keeps the selected identifying feature and trail across all combinations',()=>{
  const all=compareWildLab({seed:'skugga-1',identifier:'raven_clasp',trail:'broken_token'});
  assert.equal(all.length,wildEnvironments.length*disappearanceCauses.length*labResistances.length);
  assert.deepEqual(new Set(all.map(x=>x.identifier.id)),new Set(['raven_clasp']));
  assert.deepEqual(new Set(all.map(x=>x.trail.id)),new Set(['broken_token']));
  assert.ok(all.every(x=>x.adventure.hook.includes('korpformat bronsspänne')&&!/vinröd/i.test(x.adventure.hook)));
  assert.ok(all.every(x=>checkWildLab(x).passed));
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

test('every binding cause has two workable interventions with separate finding, freeing and safe-return outcomes in all places and opposition kinds',()=>{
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

test('new places and causes extend the grid as data without adding renderer branches or complete stories',()=>{
  const e=clone(wildEnvironments[0]);e.id='marsh';e.wildLabel='Vasshavet';e.refuge='Den gamla fyrbåken';e.proseNames.refuge='den gamla fyrbåken';e.landscape='Vass och grått vatten omger en gammal fyrbåk.';
  const extraPlaces=compareWildLab({environments:[...wildEnvironments,e],seed:'skugga-1'});assert.equal(extraPlaces.length,(wildEnvironments.length+1)*disappearanceCauses.length*labResistances.length);assert.equal(extraPlaces.filter(x=>x.environment.id==='marsh').length,disappearanceCauses.length*labResistances.length);
  const c=clone(disappearanceCauses[0]);c.id='mirror';c.label='Spegelns skugga';c.rule='Spegelns täckta yta bryter ljuset. Skuggans spikar kan fortfarande lossas.';
  const extraCauses=compareWildLab({causes:[...disappearanceCauses,c],seed:'skugga-1'});assert.equal(extraCauses.length,wildEnvironments.length*(disappearanceCauses.length+1)*labResistances.length);assert.equal(extraCauses.filter(x=>x.cause.id==='mirror').length,9);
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

test('lost and voluntarily hiding people need no release operation, while finding them still does not count as a safe return',()=>{
  for(const cause of ['lost','hiding'])for(const e of wildEnvironments)for(const r of labResistances){
    const lab=make({cause,environment:e.id,resistance:r.id}),s=lab.adventure.situation;
    assert.equal(s.initialConditions.personFree,true);assert.equal(s.initialConditions.causeDanger,false);assert.equal(s.approaches.filter(a=>a.id.startsWith('cause-')).length,0);
    let world=perform(lab,['track','alternate','find']);assert.equal(world.conditions.peopleExposed,true);assert.ok(!world.events.at(-1).text.includes('bunden eller instängd'));
    if(r.id==='storm')world=performAxisAction(lab,world,'resistance-shelter_work');
    world=performAxisAction(lab,world,'return');assert.ok(labGoalReached(lab,world.conditions));assert.ok(!world.events.some(e=>e.action?.startsWith('cause-')));
  }
});

test('identifiers, traces and objects vary independently while names, places, goal and opposition stay fixed',()=>{
  const base=make({identifier:'wine_scarf',trail:'footprints',object:'moon_crystal'});
  const clothes=make({identifier:'green_coat',trail:'footprints',object:'moon_crystal'});
  const trace=make({identifier:'wine_scarf',trail:'fibres',object:'moon_crystal'});
  const item=make({identifier:'wine_scarf',trail:'footprints',object:'copper_lantern'});
  for(const other of [clothes,trace,item]){assert.deepEqual(other.names,base.names);assert.equal(other.adventure.situation.goal,base.adventure.situation.goal);assert.equal(other.environment.id,base.environment.id);assert.equal(other.resistance.id,base.resistance.id);}
  assert.notEqual(clothes.adventure.hook,base.adventure.hook);assert.equal(trace.adventure.hook,base.adventure.hook);assert.notEqual(trace.adventure.situation.locations[0].see,base.adventure.situation.locations[0].see);
  assert.equal(item.adventure.hook,base.adventure.hook);assert.notEqual(item.cause.rule,base.cause.rule);
  const display=wildText(base,[base.adventure.hook,base.cause.rule,base.resistance.intro,...base.adventure.situation.approaches.map(a=>a.action)].join('\n'));
  assert.match(display,/månkristallen/);assert.doesNotMatch(display,/silverlykt|röd mantel|sista säkra platsen/);
});

test('objects and clues must possess the properties their selected cause, opposition and identifier use',()=>{
  assert.throws(()=>make({object:'carved_staff'}),/passar inte/);
  assert.throws(()=>make({cause:'echo',object:'moon_crystal'}),/passar inte/);
  assert.throws(()=>make({identifier:'raven_clasp',trail:'fibres'}),/passar inte/);
  assert.throws(()=>make({identifier:'wine_scarf',trail:'broken_token'}),/passar inte/);
  assert.throws(()=>make({object:'candle'}),/passar inte/);
  const candle=make({resistance:'storm',object:'candle'});assert.match(candle.cause.rule,/ljuset/);
  for(const object of ['bronze_bell','silver_bell'])assert.ok(checkWildLab(make({cause:'echo',object})).passed);
  const choices=wildComponentChoices({cause:'shadow',identifier:'raven_clasp',resistance:'profiteer',environment:'canal'});
  assert.equal(choices.trails.find(t=>t.id==='fibres').compatible,false);assert.equal(choices.trails.find(t=>t.id==='broken_token').compatible,true);
  assert.equal(choices.objects.find(o=>o.id==='moon_crystal').compatible,true);assert.equal(choices.objects.find(o=>o.id==='bronze_bell').compatible,false);
});

test('the same trace uses terrain facts instead of footprints across water or a fixed red cloth',()=>{
  for(const e of wildEnvironments)for(const identifier of personIdentifiers)for(const trail of searchTrails){
    if(!trail.requiresTags.every(t=>identifier.tags.includes(t)))continue;
    const lab=make({environment:e.id,identifier:identifier.id,trail:trail.id,object:'moon_crystal'}),action=lab.adventure.situation.approaches.find(a=>a.id==='track');
    const view=wildText(lab,lab.adventure.situation.locations[0].see+' '+action.action);
    assert.doesNotMatch(view,/röd mantel|silverlykt|sista säkra/);
    if(e.trailMedium==='water')assert.match(view,/båt|brygg|vattenled/);
    else assert.doesNotMatch(action.action,/båtköl|vattenleden|bryggan där båtar/);
  }
});

test('a new compatible object and a new identifier each compose existing prose without adding story or renderer code',()=>{
  const object={id:'star_stone',label:'Stjärnsten',tags:['light','rigid','portable','valued'],indefinite:'en blå stjärnsten',definite:'stjärnstenen'};
  const identifier={id:'feather_hat',label:'Hatt med vita fjädrar',tags:['token','footwear'],lastSeen:'bar en bred hatt med vita fjädrar',visual:'hatten med de vita fjädrarna',fragment:'en avbruten vit fjäder',fragments:'vita fjädrar',footprints:'stövelavtryck med ett runt hål i sulan',proof:'Be {{target}} lämna en vit fjäder och ett besked till {{sibling}}.'};
  for(const e of wildEnvironments)for(const r of labResistances){
    const lab=make({environment:e.id,resistance:r.id,object:object.id,objects:[...relevantObjects,object],identifier:identifier.id,identifiers:[...personIdentifiers,identifier],trail:'broken_token'});
    const view=wildText(lab,[lab.adventure.hook,lab.cause.truth,lab.cause.rule,lab.resistance.intro,...lab.adventure.situation.approaches.map(a=>a.action)].join('\n'));
    assert.match(view,/stjärnstenen/);assert.match(view,/vita fjädrar|vit fjäder/);assert.doesNotMatch(view,/bronsbit|silverlykt|vinröd|röd mantel/);assert.ok(checkWildLab(lab).passed);
  }
});

test('the corrected Swedish opening distinguishes where somebody was last seen from where they will be safe',()=>{
  for(const e of wildEnvironments){const lab=make({environment:e.id,identifier:'raven_clasp',trail:'footprints',object:'moon_crystal'}),opening=wildText(lab,lab.adventure.hook);
    assert.match(opening,/sågs senast vid/);assert.match(opening,/Personen bar ett stort korpformat bronsspänne/);assert.doesNotMatch(opening,/Då bar en|sista säkra|röd mantel|silverlykt/);
    assert.ok(opening.includes(e.proseNames.entry));assert.ok(!opening.includes(e.proseNames.safe));assert.ok(wildText(lab,lab.adventure.situation.goal).includes(e.proseNames.safe));
  }
});
