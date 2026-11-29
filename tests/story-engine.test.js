import test from 'node:test';
import assert from 'node:assert/strict';
import {stories,skins,storyConfigurations,chooseStoryConfiguration} from '../dist/story-engine.js';
import {generateSituationAdventure,createInitialState,saveDraft,validateState,resolveText,beginScene,recordSceneOutcome,rerollSituationAdventure,toggleSituationLock,clone,advanceSituationThreat} from '../dist/model.js';
import {checkSituation,newWorldState,situationParts} from '../dist/causal-engine.js';
import {modularResolution,threatConsequence} from '../dist/modular-engine.js';
import {causalStoryMarkup,causalSceneSupport} from '../dist/causal-view.js';
import {sceneOptionsMarkup} from '../dist/situation-view.js';

const make=options=>generateSituationAdventure({engine:3,contentVersion:3,seed:'story-proof',story:'dependency',skin:'medicine',...options});
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function played(options={}){const state=createInitialState();state.draft=make(options);return {state,a:saveDraft(state,state.activeCampaignId)};}
function apply(c,id){const plan=c.a.situation.approaches.find(x=>x.id===id),scene=c.a.scenes.find(x=>x.key===plan.sceneKey);beginScene(c.state,c.a.campaignId,c.a.id,scene.id);recordSceneOutcome(c.state,c.a.campaignId,c.a.id,scene.id,{action:plan.action,consequence:plan.success,kind:'success',applyChanges:true,approachId:id});return c.state.campaigns[0].session.world;}

test('one abstract start and goal supports genuinely different resources, methods and concrete end conditions',()=>{
  const variants=skins.map(skin=>make({skin:skin.id}).adventure);
  assert.equal(new Set(variants.map(a=>a.situation.story.start)).size,1);
  assert.equal(new Set(variants.map(a=>a.situation.story.goal)).size,1);
  assert.equal(new Set(variants.map(a=>JSON.stringify(a.situation.story.goalConditions))).size,1);
  assert.equal(new Set(variants.map(a=>a.situation.goal)).size,3);
  assert.match(JSON.stringify(variants[0]),/doserings|dosering/);
  assert.match(JSON.stringify(variants[1]),/öronmärk|lockfoder/);
  assert.match(JSON.stringify(variants[2]),/takstö|härd/);
  assert.doesNotMatch(JSON.stringify(variants[1]),/läkemedel|fältskär|sårvårdstält|patienter/i);
  assert.doesNotMatch(JSON.stringify(variants[2]),/getter|läkemedel|sårvårdstält|patienter/i);
});

test('all supported stories and skins render complete, bound playable worlds and survive export and import',()=>{
  const base=createInitialState(),rows=storyConfigurations();
  assert.equal(stories.length,5);assert.equal(skins.length,3);
  assert.ok(!rows.some(x=>x.story==='missing'&&x.skin==='forge'));
  for(const row of rows)for(const length of ['Kort äventyr','Längre äventyr']){
    const draft=make({...row,length}),a=draft.adventure;
    assert.ok(checkSituation(a).passed,JSON.stringify(row));
    const o={esc,text:(value,plain=false)=>plain?resolveText(value,a,base,draft):esc(resolveText(value,a,base,draft)),btn:()=>'',parts:'',footer:'',party:'Gruppen',displayDate:()=>'',sceneOptions:scene=>sceneOptionsMarkup(a,scene,o)};
    const html=causalStoryMarkup(a,o)+a.scenes.map(scene=>causalSceneSupport(a,scene,o)).join('');
    assert.match(html,/Startläge/);assert.match(html,/Mål/);assert.match(html,/Spelbara platskort/);
    assert.doesNotMatch(html,/undefined|\[site\.|\[guide\]|\[witness\]|\[opponent\]/,JSON.stringify(row));
    const state=clone(base);state.draft=draft;assert.doesNotThrow(()=>validateState(JSON.parse(JSON.stringify(state))),JSON.stringify(row));
    assert.ok(a.situation.locations.length>=5);
    assert.ok(a.situation.edges.every(edge=>edge.bidirectional));
    for(const scene of a.scenes){assert.ok(!scene.read.includes(a.hook));assert.ok(!scene.text.includes(a.hook));}
  }
});

test('helping either party does not invent the other completed task, in either order',()=>{
  for(const skin of skins)for(const first of ['primary','partner']){
    const c=played({skin:skin.id}),main=skin.direct.id;
    let world=apply(c,first==='primary'?main:'partner');
    assert.equal(world.conditions.peopleExposed,first!=='primary');
    assert.equal(world.conditions.partnerWaiting,first!=='partner');
    assert.notEqual(modularResolution(c.a,world)?.id,'settled');
    world=apply(c,first==='primary'?'partner':main);
    assert.equal(modularResolution(c.a,world).id,'settled');
    assert.doesNotThrow(()=>validateState(c.state));
  }
});

test('a reserve starts work without completing either need; an independent path completes only the work actually done',()=>{
  const c=played({skin:'goats'});
  let world=apply(c,'interrupt');
  assert.equal(world.conditions.pressureActive,false);assert.equal(world.conditions.peopleExposed,true);assert.equal(world.conditions.partnerWaiting,true);
  assert.equal(modularResolution(c.a,world),null);
  world=apply(c,'alternative');
  assert.equal(world.conditions.peopleExposed,false);assert.equal(world.conditions.partnerWaiting,true);
  assert.equal(modularResolution(c.a,world).id,'helped');
  apply(c,'partner');assert.equal(modularResolution(c.a,world).id,'settled');
});

test('a missing target has three discoverable trails and finding it does not grant the help',()=>{
  const c=played({story:'missing',skin:'goats'}),s=c.a.situation;
  assert.equal(s.focusKey,'refuge');
  assert.equal(new Set(s.clues.filter(x=>x.factId==='where').map(x=>x.locationKey)).size,3);
  assert.ok(s.edges.filter(x=>x.to==='refuge').every(x=>x.requiresFacts.includes('where')));
  assert.doesNotMatch(s.locations.find(x=>x.key==='source').see,/Getter står på tre avsatser/);
  assert.equal(s.cause.visible,s.locations.find(x=>x.key==='source').see);
  assert.match(s.locations.find(x=>x.key==='refuge').see,/Getterna står tätt i lä/);
  let world=apply(c,'locate');assert.equal(world.conditions.controlHeld,false);assert.equal(world.conditions.peopleExposed,true);
  world=apply(c,'herd');assert.equal(world.conditions.peopleExposed,false);
});

test('refuting the accusation does not forge repairs or a harvested field',()=>{
  const c=played({story:'accusation',skin:'forge'});
  const world=apply(c,'prove');
  assert.equal(world.conditions.pressureActive,false);assert.equal(world.conditions.peopleExposed,true);
  assert.equal(modularResolution(c.a,world),null);
  apply(c,'alternative');assert.equal(modularResolution(c.a,world).id,'settled');
});

test('late developments preserve completed help and retain their recorded consequences',()=>{
  const c=played({skin:'goats'}),world=apply(c,'herd');
  for(const step of c.a.situation.threat.steps)advanceSituationThreat(c.state,c.a.campaignId,c.a.id,step.trigger);
  const step=c.a.situation.threat.steps.at(-1),snapshot=world.events.at(-1).consequence;
  assert.equal(world.steps[step.id],'happened');
  assert.match(snapshot,/redan uppnått/);
  assert.doesNotMatch(snapshot,/Getter som är kvar på sluttningen/);
  world.conditions.peopleExposed=true;
  assert.equal(threatConsequence(c.a,step,world),snapshot);
});

test('a locked story can be reskinned throughout while keeping identities, the settlement and earlier editions intact',()=>{
  const state=createInitialState(),old=generateSituationAdventure({engine:3,contentVersion:2,pattern:'dependency',structure:'open',focus:'medicine',seed:'earlier'});
  const oldSnapshot=JSON.stringify(old);
  state.draft=make();const draft=state.draft,a=draft.adventure,ids=a.cast.map(x=>x.npcId),settlement=a.settlement;
  toggleSituationLock(a,'story');
  rerollSituationAdventure(state,a,{values:{skin:'goats'}},draft);
  assert.equal(a.situation.config.story,'dependency');assert.equal(a.situation.config.skin,'goats');
  assert.deepEqual(a.cast.map(x=>x.npcId),ids);assert.equal(a.settlement,settlement);
  assert.deepEqual(situationParts(a).map(x=>x.key),['story','skin']);
  assert.match(a.situation.goal,/hjord/);assert.doesNotMatch(JSON.stringify(a.situation),/läkemedel|patienter|sårvårdstält/i);
  assert.equal(JSON.stringify(old),oldSnapshot);assert.ok(checkSituation(old.adventure).passed);
  assert.doesNotThrow(()=>validateState(state));
  assert.throws(()=>rerollSituationAdventure(state,a,{values:{story:'missing'}},draft));
});

test('incompatible bindings and tampered anchors are rejected; seeds reproduce both facts and identities',()=>{
  assert.throws(()=>make({story:'missing',skin:'forge'}));
  const draft=make({skin:'goats'}),again=make({skin:'goats'});
  assert.deepEqual(draft.adventure.situation,again.adventure.situation);
  assert.deepEqual(draft.npcs.map(x=>x.name),again.npcs.map(x=>x.name));
  for(const mutate of [s=>s.goal='En annan historia',s=>s.story.goalConditions={peopleExposed:false},s=>s.approaches[0].effects.partnerWaiting=false,s=>s.edges[0].to='missing']){
    const bad=clone(draft.adventure);mutate(bad.situation);assert.equal(checkSituation(bad).passed,false);
  }
  const history=[];
  for(let i=0;i<3;i++){const config=chooseStoryConfiguration({story:'dependency'},history);assert.ok(!history.includes('v3.3|dependency|'+config.skin));history.push('v3.3|dependency|'+config.skin);}
});

test('a longer world adds a playable optional place; presentation settings do not change the skeleton',()=>{
  const short=make({skin:'goats',terrain:'Skog',theme:'Mysterium'}).adventure,long=make({skin:'goats',length:'Längre äventyr',terrain:'Kust',theme:'Intrig'}).adventure;
  assert.deepEqual(short.situation.story,long.situation.story);
  assert.equal(long.situation.locations.length,short.situation.locations.length+1);
  const extra=long.situation.locations.find(x=>x.key==='extension');
  assert.match(extra.gain,/handkärra/);assert.ok(long.situation.edges.filter(x=>x.from==='extension'||x.to==='extension').length>=2);
  assert.notEqual(short.scenes[0].read,long.scenes[0].read);assert.notEqual(short.scenes[0].challenge,long.scenes[0].challenge);
  assert.equal(short.situation.fingerprint,long.situation.fingerprint);
  const fresh=createInitialState({engine:3,contentVersion:3});assert.equal(fresh.adventures[0].situation.contentVersion,3);assert.doesNotThrow(()=>validateState(fresh));
});
