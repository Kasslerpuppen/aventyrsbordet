import test from 'node:test';
import assert from 'node:assert/strict';
import {blueprintCatalog} from '../dist/blueprint-content.js';
import {blueprintFamilies,blueprintFamily,blueprintConfigurations,supportsBlueprint} from '../dist/blueprint-rules.js';
import {compileBlueprint,checkBlueprint,blueprintPlanEligibility,blueprintThreatPreview} from '../dist/blueprint-engine.js';
import {materializeBlueprint,worldProfiles,profileFits,validateBlueprintBindings} from '../dist/blueprint-world.js';
import {spreadStep} from '../dist/blueprint-narrative.js';
import {generateSituationAdventure,generateRoleNPC,professionNames,resolveText,createInitialState,saveDraft,validateState,beginScene,recordSceneOutcome,advanceSituationThreat,setWorldCondition,rerollSituationAdventure,toggleSituationLock,retractSceneOutcome,editScene,generatePlace} from '../dist/model.js';
import {newWorldState} from '../dist/causal-engine.js';
import {modularResolution,threatConsequence} from '../dist/modular-engine.js';
import {causalStoryMarkup} from '../dist/causal-view.js';
import {sceneOptionsMarkup} from '../dist/situation-view.js';
import {readingMarkup} from '../dist/modular-view.js';
const make=options=>generateSituationAdventure({engine:3,contentVersion:5,seed:'blueprint-test',family:'recovery',...options});
function played(options){const state=createInitialState();state.draft=make(options);return {state,a:saveDraft(state,state.activeCampaignId)};}
function apply(c,id,extra={}){const plan=c.a.situation.approaches.find(p=>p.id===id);assert.ok(plan,id);const scene=c.a.scenes.find(s=>s.key===plan.sceneKey);beginScene(c.state,c.a.campaignId,c.a.id,scene.id);return recordSceneOutcome(c.state,c.a.campaignId,c.a.id,scene.id,{action:'Genomförd insats: '+id,consequence:'Det beskrivna arbetet är utfört och kontrollerat.',kind:'success',applyChanges:true,approachId:id,...extra});}
const world=c=>c.state.campaigns[0].session.world;
const set=(c,key,value)=>setWorldCondition(c.state,c.a.campaignId,c.a.id,key,value);
const tick=c=>advanceSituationThreat(c.state,c.a.campaignId,c.a.id,'time');
function rendered(d,state){const a=d.adventure,o={esc:String,text:v=>resolveText(v,a,state,d),btn:()=>'',parts:'',footer:'',party:'Gruppen',displayDate:()=>'',sceneOptions:scene=>sceneOptionsMarkup(a,scene,o)};return causalStoryMarkup(a,o);}

test('four situation families expose seven independent axes; roles and world requirements precede the existing NPC generator',()=>{
  assert.equal(blueprintFamilies.length,4);
  for(const family of blueprintCatalog.families){
    assert.equal(family.axes.length,7);assert.equal(new Set(family.axes.map(a=>a.key)).size,7);
    const data=compileBlueprint({family:family.id,seed:'late-casting'}),calls=[];
    assert.ok(checkBlueprint(data).passed);assert.equal(data.bindings,undefined);
    assert.ok(data.situation.actors.every(a=>a.functional&&!a.name&&!a.profession));
    const result=materializeBlueprint(data,{choose:pool=>pool[0],makeId:()=>crypto.randomUUID(),settlement:'Testby',npcFactory:(actor,exclude)=>{assert.ok(data.situation.goal);assert.ok(data.situation.requirements.places.source);calls.push(actor.key);return generateRoleNPC(actor,exclude,{actor,pick:pool=>pool[0]});}});
    assert.deepEqual(calls,data.situation.actors.map(a=>a.key));assert.ok(result.npcs.every(n=>professionNames.includes(n.profession)));
    assert.equal(new Set(result.npcs.map(n=>n.name)).size,result.npcs.length);
    assert.ok(result.npcs.every((n,i)=>n.tags.some(tag=>data.situation.actors[i].tags.includes(tag))));
  }
});

test('every axis option produces coherent, fully bound text and a reproducible backup',()=>{
  const state=createInitialState();let total=0;
  for(const family of blueprintCatalog.families)for(const axis of family.axes)for(const option of axis.options){
    const draft=make({family:family.id,[axis.key]:option.id,seed:family.id+'-'+axis.key+'-'+option.id}),a=draft.adventure;
    state.draft=draft;assert.doesNotThrow(()=>validateState(JSON.parse(JSON.stringify(state))));
    assert.ok(validateBlueprintBindings(a,[...state.npcs,...draft.npcs],[...state.places,...draft.places]));
    assert.doesNotMatch(rendered(draft,state),/undefined|\[(?:site|object|group|person|support)\.|\[(?:guide|witness|opponent|ally)\]|\{[a-z_]+\}|\b[AB]:s\b|det gamla det gamla/);
    for(const [key,need]of Object.entries(a.situation.requirements.places))assert.ok(profileFits({...draft.places.find(p=>p.id===a.bindings.places[key].entityId).blueprintProfile,kind:'place'},need));
    total++;
  }
  assert.equal(total,112);
});

test('profile matching rejects incompatible capabilities and supports a new profile without story-specific rules',()=>{
  assert.equal(profileFits({kind:'animal',caps:['hauling']},{kind:'animal',requires:['hauling','cloven']}),false);
  const data=compileBlueprint({family:'recovery',target:'ox',seed:'new-world-profile'}),profiles=structuredClone(worldProfiles);
  const factory=actor=>generateRoleNPC(actor,[],{actor});
  profiles.objects=profiles.objects.filter(p=>p.kind!=='animal');
  assert.throws(()=>materializeBlueprint(data,{choose:p=>p[0],npcFactory:factory,makeId:()=>crypto.randomUUID(),settlement:'Testby',profiles}),/Inget föremål/);
  profiles.objects.push({id:'draft-yak',kind:'animal',caps:['hauling','cloven','heavy'],definite:'dragjaken',indefinite:'en dragjak',trace:'Klövavtryck',effect:'Tunga släpmärken',description:'Ett tungt dragdjur.'});
  const result=materializeBlueprint(data,{choose:p=>p[0],npcFactory:factory,makeId:()=>crypto.randomUUID(),settlement:'Testby',profiles});
  assert.equal(result.bindings.objects.focus.definite,'dragjaken');
  assert.equal(supportsBlueprint({family:'spread',carrier:'sound',cost:'stranded'}),false);
  assert.equal(supportsBlueprint({family:'defense',target:'refuge',constraint:'inuse'}),false);
});

test('a new independent option is data; the compiler and renderer need no new case',()=>{
  const catalog=structuredClone(blueprintFamily('defense'));
  catalog.axes.find(a=>a.key==='resources').options.push({id:'watch',label:'Ett tränat vaktlag',fact:'Sex vakter kan skicka ljussignaler mellan posterna.',decision:'Bemanna två poster och prova ljussignalen innan angreppet.',playFacets:['resources:watch']});
  const draft=make({family:'defense',catalog,resources:'watch'});
  assert.match(JSON.stringify(draft.adventure.situation.structure),/Sex vakter/);
  assert.match(rendered(draft,createInitialState()),/prova ljussignalen/);
});

test('returning a person requires consent and a real return; preparation does not restore the function',()=>{
  const c=played({target:'reader',cause:'safety',place:'cutoff',contact:'trade',complication:'restore'});
  apply(c,'locate');apply(c,'access');apply(c,'route');
  const snapshot=JSON.stringify(c.state.campaigns[0].session.world);
  assert.throws(()=>apply(c,'return'),/förutsättningar/);assert.equal(JSON.stringify(world(c)),snapshot);
  assert.equal(world(c).conditions.peopleExposed,true);
  apply(c,'consent');apply(c,'return');
  assert.throws(()=>apply(c,'restore'),/förutsättningar/);
  apply(c,'repair');apply(c,'safe-home');apply(c,'restore');
  assert.equal(modularResolution(c.a,world(c)).id,'secured');assert.doesNotThrow(()=>validateState(c.state));
});

test('a defense must last to its actual holdpoint; preparing or stopping one attack is insufficient',()=>{
  const c=played({family:'defense',target:'evacuation',resources:'ally',constraint:'bystanders'});
  apply(c,'prepare');assert.equal(world(c).conditions.peopleExposed,true);
  apply(c,'stop-attack');assert.throws(()=>apply(c,'keep-function'),/förutsättningar/);
  tick(c);tick(c);tick(c);assert.equal(world(c).conditions.deadlineReached,true);
  set(c,'functionLost',true);assert.throws(()=>apply(c,'keep-function'),/förutsättningar/);
  set(c,'functionLost',false);apply(c,'keep-function');assert.equal(modularResolution(c.a,world(c)).id,'secured');
});

test('spread advances one edge per wave, retains affected branches, and can be transmitted again by an active source',()=>{
  assert.deepEqual([...spreadStep(new Set([0]),[[0,1],[1,2],[2,3]])],[0,1]);
  const c=played({family:'spread',carrier:'water',network:'chain',pace:'steady',cost:'supply'});
  apply(c,'trace');apply(c,'test-remedy');apply(c,'clean-0');assert.equal(world(c).conditions.affected0,false);
  tick(c);assert.equal(world(c).conditions.affected0,true);assert.equal(world(c).conditions.affected2,true);assert.equal(world(c).conditions.affected3,false);
  apply(c,'stop-source');tick(c);assert.equal(world(c).conditions.affected3,true);
});

test('both spread branches and a scheduled shortcut matter; secure help is separate from blocking transmission',()=>{
  const c=played({family:'spread',carrier:'objects',network:'branches',pace:'jump',cost:'cure'});
  apply(c,'trace');apply(c,'stop-source');
  const m=c.a.situation.synthesis.model;assert.ok(m.cuts[0].length>=2);
  apply(c,'safe-service');
  assert.throws(()=>apply(c,'protect'),/spridningsväg/);
  for(const [a,b]of m.cuts[0])apply(c,'cut-'+m.planned.findIndex(edge=>edge[0]===a&&edge[1]===b));
  apply(c,'protect');assert.equal(world(c).conditions.peopleExposed,false);assert.equal(world(c).conditions.pressureActive,true);
  tick(c);tick(c);assert.equal(world(c).conditions.everAffected,false);
  const step=c.a.situation.threat.steps[1],recorded=threatConsequence(c.a,step,world(c));
  set(c,'link0',!world(c).conditions.link0);assert.equal(threatConsequence(c.a,step,world(c)),recorded);
});

test('a place that was affected cannot later count as protected before infection',()=>{
  const c=played({family:'spread',carrier:'objects',network:'hub',pace:'accelerating',cost:'supply'});
  apply(c,'trace');apply(c,'test-remedy');tick(c);tick(c);assert.equal(world(c).conditions.everAffected,true);
  apply(c,'clean-4');apply(c,'safe-service');
  assert.throws(()=>apply(c,'protect'),/förutsättningar/);assert.equal(modularResolution(c.a,world(c)).id,'affected');
});

test('eight consumable units cannot satisfy twelve; recovered stock is finite and allocations cannot repeat',()=>{
  const c=played({family:'conflict',resource:'water',need:'same_time',scarcity:'hidden',event:'decision'});
  apply(c,'serveA');const before=JSON.stringify(world(c));
  assert.throws(()=>apply(c,'serveB'),/bara 2/);assert.equal(JSON.stringify(world(c)),before);
  apply(c,'check');apply(c,'recover-stock');apply(c,'serveB');
  assert.equal(modularResolution(c.a,world(c)).id,'both');assert.throws(()=>apply(c,'serveA'),/förutsättningar/);
  assert.throws(()=>apply(c,'recover-stock'),/förutsättningar/);assert.doesNotThrow(()=>validateState(c.state));
});

test('reusable capacity needs a completed previous use; a later demand preserves the original six helped',()=>{
  const c=played({family:'conflict',resource:'transport',need:'different_time',scarcity:'real',event:'arrivals'});
  beginScene(c.state,c.a.campaignId,c.a.id,c.a.scenes[0].id);
  assert.throws(()=>apply(c,'return-capacity'),/Ingen första användning/);
  apply(c,'serveA');assert.throws(()=>apply(c,'serveB'),/inte blivit ledig/);
  apply(c,'return-capacity');apply(c,'serveB');tick(c);tick(c);
  assert.equal(world(c).conditions.secondaryDone,true);assert.equal(world(c).conditions.newDemand,true);assert.equal(world(c).conditions.secondaryExtra,false);
  assert.notEqual(modularResolution(c.a,world(c))?.id,'both');
  apply(c,'return-capacity');apply(c,'serveExtra');assert.equal(modularResolution(c.a,world(c)).id,'both');
});

test('an alternative uses a separately generated compatible place and does not pre-serve later arrivals',()=>{
  const c=played({family:'conflict',resource:'cure',need:'alternative',scarcity:'real',event:'arrivals'});
  assert.ok(c.a.bindings.places.reserve.caps.includes('runeSite'));
  apply(c,'alternativeB');assert.equal(world(c).conditions.secondaryExtra,false);
  apply(c,'serveA');tick(c);tick(c);assert.equal(world(c).conditions.secondaryDone,true);
  apply(c,'alternativeBExtra');assert.equal(modularResolution(c.a,world(c)).id,'both');
});

test('rerolls preserve compatible identities and own text; played originals remain intact as variants',()=>{
  const state=createInitialState();state.draft=make({family:'recovery',target:'ox',cause:'mistake',contact:'trade',complication:'transport',clock:'home'});
  const draft=state.draft,a=draft.adventure,ids=a.cast.map(x=>x.npcId),focus=a.bindings.objects.focus.entityId,places=a.scenes.map(x=>x.placeId);
  a.notes='Behåll denna koppling.';a.scenes[0].read='Min egen öppning.';a.scenes[0].authoredFields=['read'];
  toggleSituationLock(a,'target');assert.throws(()=>rerollSituationAdventure(state,a,{keys:['target']},draft),/Lås upp/);
  rerollSituationAdventure(state,a,{values:{clock:'rival'}},draft);
  assert.deepEqual(a.cast.map(x=>x.npcId),ids);assert.equal(a.bindings.objects.focus.entityId,focus);assert.deepEqual(a.scenes.map(x=>x.placeId),places);assert.equal(a.scenes[0].read,'Min egen öppning.');
  assert.doesNotThrow(()=>validateState(JSON.parse(JSON.stringify(state))));
  const saved=saveDraft(state,state.activeCampaignId);beginScene(state,saved.campaignId,saved.id,saved.scenes[0].id);const original=JSON.stringify(saved);
  assert.throws(()=>rerollSituationAdventure(state,saved,{keys:['clock']}),/ny variant/);
  const variant=rerollSituationAdventure(state,saved,{values:{clock:'transfer'},copy:true});assert.notEqual(variant.id,saved.id);assert.equal(JSON.stringify(saved),original);assert.equal(variant.notes,'Behåll denna koppling.');assert.doesNotThrow(()=>validateState(state));
});

test('scene editing cannot silently substitute a physically incompatible place; current cards remain editable',()=>{
  const c=played({target:'ox'}),scene=c.a.scenes.find(s=>s.key==='entry');
  const fields=Object.fromEntries(['title','read','text','clue','challenge'].map(k=>[k,scene[k]]));
  assert.doesNotThrow(()=>editScene(c.state,c.a,scene.id,{...fields,placeId:scene.placeId,npcSlots:scene.npcSlots}));
  const unrelated=generatePlace({kind:'By'});c.state.places.push(unrelated);const before=JSON.stringify(scene);
  assert.throws(()=>editScene(c.state,c.a,scene.id,{...fields,placeId:unrelated.id,npcSlots:scene.npcSlots}),/fysiska krav/);assert.equal(JSON.stringify(scene),before);
});

test('outcomes require explicit effects, and retracting an early outcome preserves later world changes',()=>{
  const c=played({target:'ox',cause:'mistake',place:'guarded',complication:'restore'});
  apply(c,'locate',{applyChanges:false});assert.equal(world(c).conditions.located,false);
  const outcome=apply(c,'locate');set(c,'located',false);set(c,'located',true);
  const p=c.a.situation.approaches.find(x=>x.id==='locate'),scene=c.a.scenes.find(s=>s.key===p.sceneKey);
  retractSceneOutcome(c.state,c.a.campaignId,c.a.id,scene.id,outcome.id);
  assert.equal(world(c).conditions.located,true);assert.equal(outcome.worldChangesRetained,true);
  assert.doesNotThrow(()=>validateState(c.state));
  const markup=readingMarkup(c.a,scene,world(c),{text:x=>x});assert.doesNotMatch(markup,/undefined/);
});
