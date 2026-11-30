import test from 'node:test';
import assert from 'node:assert/strict';
import {reviewCatalogs,dependencyCatalog} from '../dist/review-content.js';
import {chooseEdition9} from '../dist/adventure-edition9.js';
import {supportsReview} from '../dist/review-rules.js';
import {reviewEligibility,reviewConditionVisible} from '../dist/review-engine.js';
import {causalStoryMarkup} from '../dist/causal-view.js';
import {sceneOptionsMarkup} from '../dist/situation-view.js';
import {checkSituation} from '../dist/causal-engine.js';
import {modularResolution} from '../dist/modular-engine.js';
import {generateSituationAdventure,createInitialState,resolveText,validateState,saveDraft,beginScene,recordSceneOutcome,advanceSituationThreat,rerollSituationAdventure,toggleSituationLock,retractSceneOutcome} from '../dist/model.js';
const make=o=>generateSituationAdventure({engine:3,contentVersion:9,seed:'review',...o});
const world=c=>c.state.campaigns[0].session.world;
function campaign(o){const state=createInitialState();state.draft=make(o);return{state,a:saveDraft(state,state.activeCampaignId)};}
function apply(c,id){const p=c.a.situation.approaches.find(p=>p.id===id);assert.ok(p,id);const scene=c.a.scenes.find(s=>s.key===p.sceneKey);beginScene(c.state,c.a.campaignId,c.a.id,scene.id);return recordSceneOutcome(c.state,c.a.campaignId,c.a.id,scene.id,{action:'Gruppen genomförde '+id,consequence:'Handlingen lyckades på platsen.',kind:'success',applyChanges:true,approachId:id});}
function markup(d){const a=d.adventure,state=createInitialState(),o={esc:String,text:x=>resolveText(x,a,state,d),btn:()=>'',parts:'',footer:'',party:'Gruppen',displayDate:()=>'',sceneOptions:s=>sceneOptionsMarkup(a,s,o)};return causalStoryMarkup(a,o);}

test('the current router covers all families and preserves the published rescue, spread and explicit legacy routes',()=>{
 const seen=new Set();for(let i=0;i<100;i++){const c=chooseEdition9({seed:'review-random-'+i});seen.add(c.family);assert.equal(c.contentVersion,c.family==='spread'?8:c.family==='rescue'?7:9);}
 assert.deepEqual([...seen].sort(),['conflict','defense','dependency','expedition','menace','recovery','rescue','spread']);
 assert.equal(chooseEdition9({family:'spread-legacy',seed:'legacy'}).contentVersion,6);
 const state=createInitialState();for(const [family,contentVersion]of [['dependency',4],['recovery',5],['defense',6],['rescue',7],['spread',8]]){state.draft=generateSituationAdventure({engine:3,contentVersion,family,seed:'keep-'+family});const before=JSON.stringify(state.draft);make({family});assert.equal(JSON.stringify(state.draft),before);assert.doesNotThrow(()=>validateState(JSON.parse(JSON.stringify(state))));}
});

test('every component is materialized late, rendered completely and survives a backup',()=>{
 let count=0;
 for(const catalog of Object.values(reviewCatalogs))for(const axis of catalog.axes)for(const option of axis.options){
  const d=make({family:catalog.id,[axis.key]:option.id,seed:'review-'+catalog.id+'-'+axis.key+'-'+option.id}),a=d.adventure,state=createInitialState();
  assert.ok(checkSituation(a).passed,catalog.id+':'+option.id);assert.ok(a.situation.actors.every(x=>!x.name&&!x.profession));assert.ok(d.npcs.every(x=>x.profession));
  assert.equal(new Set(d.places.map(p=>p.name)).size,d.places.length);assert.equal(a.bindings.region.name,a.settlement);
  const html=markup(d);assert.doesNotMatch(html,/undefined|\[(?:site|object|person|group|support)\.|\{[a-z_]+\}/);
  state.draft=d;assert.doesNotThrow(()=>validateState(JSON.parse(JSON.stringify(state))));count++;
 }
 assert.ok(count>150);
 for(const first of dependencyCatalog.activities)for(const pressure of dependencyCatalog.pressures){const d=make({family:'dependency',first:first.id,pressure:pressure.id,seed:'dependency-'+first.id});assert.doesNotMatch(markup(d),/undefined|\[(?:site|object|person|group)\./);const state=createInitialState();state.draft=d;assert.doesNotThrow(()=>validateState(JSON.parse(JSON.stringify(state))));}
});

test('every reviewed family can be drawn without a mandatory deadline, including dependent work',()=>{
 for(const family of ['recovery','defense','conflict','menace','expedition','dependency']){
  const d=make({family,...(family==='dependency'?{pressure:'none'}:['defense','conflict'].includes(family)?{event:'none'}:{clock:'none'})});
  assert.equal(d.adventure.situation.threat.steps.length,0);assert.doesNotMatch(resolveText(d.adventure.situation.goal,d.adventure,createInitialState(),d),/gryningen|skiftbyte|midnatt|timmar/);
  assert.doesNotThrow(()=>modularResolution(d.adventure,{conditions:d.adventure.situation.initialConditions,steps:{},events:[]}));
 }
});

test('scene prose and play aids describe this draw rather than imaginary victims, burials or rifts',()=>{
 const d=make({family:'expedition',target:'warmth',foe:'raiders',barrier:'watch',asset:'ropes',twist:'rival',clock:'none'}),a=d.adventure;
 assert.notEqual(a.scenes.find(s=>s.key==='entry').read,a.hook);assert.doesNotMatch(markup(d),/Gräv fram fyndet efter raset|Något värre har sluppit ut|Målet är nått, men fångar finns kvar/);
 for(const key of ['captiveFree','consent','othersFree','riftOpen','targetLost','deadlineReached','anchorBroken'])assert.equal(reviewConditionVisible(a,key),false,key);
 assert.equal(supportsReview({family:'recovery',contact:'help',clock:'transfer'}),false);
 const care=make({family:'dependency',first:'stonecare',second:'forge',pressure:'none'});assert.match(care.adventure.situation.goal,/Behandla dem som/);
});

test('a relic can be taken from an undying guardian without destroying its soul or forcing combat',()=>{
 const c=campaign({family:'expedition',target:'beacon',foe:'undying',barrier:'watch',asset:'ropes',lair:'ruin',twist:'rival',clock:'none'});
 const before=JSON.stringify(c.a.situation.initialConditions);beginScene(c.state,c.a.campaignId,c.a.id,c.a.scenes[0].id);assert.equal(JSON.stringify(world(c).conditions),before);
 apply(c,'learn');apply(c,'divert');apply(c,'take');apply(c,'return');apply(c,'finish');
 assert.equal(world(c).conditions.foeStopped,false);assert.equal(world(c).conditions.anchorBroken,false);assert.equal(world(c).conditions.peopleExposed,false);assert.equal(modularResolution(c.a,world(c)).id,'secured');assert.doesNotThrow(()=>validateState(c.state));
});

test('reaching an undying foe does not destroy its soul, and a stopped threat does not free its victims',()=>{
 const c=campaign({family:'menace',target:'terror',foe:'undying',barrier:'watch',asset:'ropes',twist:'captives',clock:'none'});
 apply(c,'learn');apply(c,'get-counter');apply(c,'enter');assert.equal(world(c).conditions.anchorBroken,false);assert.throws(()=>apply(c,'face-foe'),/återstår/);
 assert.equal(c.a.bindings.objects.anchor.boundTo,c.a.bindings.objects.foe.entityId);
 apply(c,'find-anchor');apply(c,'break-anchor');apply(c,'face-foe');assert.equal(world(c).conditions.peopleExposed,true);assert.throws(()=>apply(c,'finish'),/återstår/);
 apply(c,'rescue-locals');apply(c,'finish');assert.equal(world(c).conditions.peopleExposed,false);
 assert.equal(supportsReview({family:'menace',target:'terror',foe:'predator'}),false);assert.equal(supportsReview({family:'menace',target:'tribute',foe:'predator'}),false);assert.equal(supportsReview({family:'menace',barrier:'watch',foe:'predator'}),false);
 assert.equal(supportsReview({family:'menace',clock:'night',foe:'predator'}),false);
 const contained=campaign({family:'menace',foe:'undying',barrier:'watch',asset:'ropes',twist:'captives',clock:'none'});apply(contained,'learn');apply(contained,'divert');apply(contained,'rescue-locals');apply(contained,'contain-foe');apply(contained,'finish');assert.equal(world(contained).conditions.anchorBroken,false);assert.equal(world(contained).conditions.peopleExposed,false);
});

test('weather continues after the enemy is defeated; an environmental collapse leaves a recoverable relic',()=>{
 const storm=campaign({family:'expedition',foe:'raiders',barrier:'watch',asset:'ropes',twist:'rival',clock:'storm'});
 apply(storm,'face-foe');for(let i=0;i<3;i++)advanceSituationThreat(storm.state,storm.a.campaignId,storm.a.id,'time');
 assert.equal(world(storm).conditions.deadlineReached,true);assert.equal(world(storm).conditions.focusTaken,false);assert.equal(world(storm).conditions.targetLost,false);assert.match(world(storm).events.findLast(x=>x.kind==='happened').consequence,/Ovädret/);
 const collapse=campaign({family:'expedition',foe:'raiders',barrier:'watch',asset:'ropes',twist:'rival',clock:'awakening'});
 apply(collapse,'face-foe');for(let i=0;i<3;i++)advanceSituationThreat(collapse.state,collapse.a.campaignId,collapse.a.id,'time');assert.equal(world(collapse).conditions.targetLost,true);
 apply(collapse,'recover-buried');assert.equal(world(collapse).conditions.focusTaken,true);assert.equal(world(collapse).conditions.targetLost,false);assert.ok(world(collapse).events.some(x=>x.consequence?.includes('begravs')));
});

test('an intact chain does not break because its guard was defeated; breaking it has a specific recorded consequence',()=>{
 const c=campaign({family:'menace',foe:'raiders',barrier:'watch',asset:'ropes',twist:'seal',clock:'none'});
 apply(c,'face-foe');assert.equal(world(c).conditions.riftOpen,false);
 const outcome=apply(c,'break-seal');assert.equal(world(c).conditions.riftOpen,true);
 const scene=c.a.scenes.find(s=>s.key==='source');retractSceneOutcome(c.state,c.a.campaignId,c.a.id,scene.id,outcome.id);assert.equal(world(c).conditions.riftOpen,false);
 apply(c,'close-rift');apply(c,'break-seal');assert.equal(world(c).conditions.riftOpen,false);
});

test('defense is complete after actual protection, even if the attacker remains; stopping an attack alone is insufficient',()=>{
 const c=campaign({family:'defense',target:'ritual',intent:'dead',method:'shadows',event:'none'});
 assert.throws(()=>apply(c,'keep-function'),/återstår/);apply(c,'stop-attack');assert.equal(world(c).conditions.peopleExposed,true);apply(c,'complete-defense');apply(c,'keep-function');assert.equal(world(c).conditions.peopleExposed,false);
 const escape=campaign({family:'defense',target:'evacuation',event:'none'});apply(escape,'complete-defense');apply(escape,'keep-function');assert.equal(world(escape).conditions.controlHeld,true);assert.equal(world(escape).conditions.peopleExposed,false);
 assert.equal(supportsReview({family:'defense',intent:'dead',method:'infiltration'}),false);
});

test('new dependent activities still need real work in both places and do not invent a shift-change deadline',()=>{
 const c=campaign({family:'dependency',first:'stonecare',second:'forge',pressure:'none'});
 apply(c,'releaseA');assert.equal(world(c).conditions.peopleExposed,true);assert.equal(world(c).conditions.partnerWaiting,true);
 apply(c,'workB');assert.equal(world(c).conditions.peopleExposed,true);assert.equal(world(c).conditions.partnerWaiting,false);
 apply(c,'workA');assert.equal(world(c).conditions.peopleExposed,false);assert.equal(modularResolution(c.a,world(c)).id,'complete');assert.doesNotThrow(()=>validateState(c.state));
});

test('quantities still constrain both groups and the story does not declare success for an unserved second group',()=>{
 const c=campaign({family:'conflict',resource:'cure',need:'same_time',scarcity:'blocked',event:'none'});apply(c,'serveA');
 const b=c.a.situation.approaches.find(p=>p.id==='serveB');assert.equal(reviewEligibility(c.a,b,world(c)).ready,false);apply(c,'check');apply(c,'recover-stock');apply(c,'serveB');assert.equal(modularResolution(c.a,world(c)).id,'both');
});

test('rerolls respect locks, keep notes and compatible identities, and create variants after play',()=>{
 const state=createInitialState();state.draft=make({family:'expedition',foe:'undying',barrier:'watch',asset:'ropes',clock:'none'});const d=state.draft,a=d.adventure,ids=a.cast.map(x=>x.npcId);a.notes='En koppling till den egna världen.';toggleSituationLock(a,'foe');assert.throws(()=>rerollSituationAdventure(state,a,{values:{foe:'raiders'}},d),/Lås upp/);
 rerollSituationAdventure(state,a,{values:{clock:'storm'}},d);assert.deepEqual(a.cast.map(x=>x.npcId),ids);assert.equal(a.notes,'En koppling till den egna världen.');assert.doesNotThrow(()=>validateState(state));
 const saved=saveDraft(state,state.activeCampaignId);beginScene(state,saved.campaignId,saved.id,saved.scenes[0].id);const before=JSON.stringify(saved),variant=rerollSituationAdventure(state,saved,{values:{clock:'none'},copy:true});assert.equal(JSON.stringify(saved),before);assert.notEqual(variant.id,saved.id);assert.doesNotThrow(()=>validateState(state));
 const dep=createInitialState();dep.draft=make({family:'dependency',first:'stonecare',second:'forge',pressure:'none'});rerollSituationAdventure(dep,dep.draft.adventure,{values:{first:'clinic'}},dep.draft);assert.doesNotThrow(()=>validateState(dep));
});

test('new component identities combine by declared properties without adding a story for a pair',()=>{
 const catalog=structuredClone(reviewCatalogs.expedition);for(const key of ['asset','lair']){const axis=catalog.axes.find(a=>a.key===key),value=structuredClone(axis.options.find(o=>o.id===(key==='asset'?'ropes':'ruin')));value.id='independent-'+key;axis.options.push(value);}
 const d=make({family:'expedition',catalog,foe:'undying',barrier:'watch',asset:'independent-asset',lair:'independent-lair',clock:'none'});assert.ok(checkSituation(d.adventure).passed);assert.doesNotMatch(markup(d),/undefined|\[(?:site|object|person)\./);
});
