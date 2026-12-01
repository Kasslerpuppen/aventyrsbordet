import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {expeditionCatalog} from '../dist/expedition11-content.js';
import {chooseEdition11} from '../dist/adventure-edition11.js';
import {supportsExpedition} from '../dist/expedition11-rules.js';
import {expeditionEligibility} from '../dist/expedition11-engine.js';
import {compileReview} from '../dist/review-engine.js';
import {causalStoryMarkup} from '../dist/causal-view.js';
import {sceneOptionsMarkup} from '../dist/situation-view.js';
import {checkSituation} from '../dist/causal-engine.js';
import {modularResolution,threatConsequence} from '../dist/modular-engine.js';
import {generateSituationAdventure,createInitialState,validateState,resolveText,saveDraft,beginScene,recordSceneOutcome,advanceSituationThreat,rerollSituationAdventure,toggleSituationLock,retractSceneOutcome,sceneRoleKeys,replaceNPC,generateRoleNPC} from '../dist/model.js';
const make=o=>generateSituationAdventure({engine:3,contentVersion:11,family:'expedition',seed:'expedition-tests',resident:'empty',pressure:'quiet',...o});
function campaign(o){const state=createInitialState();state.draft=make(o);return{state,a:saveDraft(state,state.activeCampaignId)};}
const world=c=>c.state.campaigns[0].session.world;
function apply(c,id){const p=c.a.situation.approaches.find(p=>p.id===id);assert.ok(p,id);const scene=c.a.scenes.find(s=>s.key===p.sceneKey);beginScene(c.state,c.a.campaignId,c.a.id,scene.id);return recordSceneOutcome(c.state,c.a.campaignId,c.a.id,scene.id,{action:'Gruppen genomförde '+id,consequence:'Handlingen lyckades på platsen.',kind:'success',approachId:id,applyChanges:true});}
function enter(c,method='follow-rule'){
 if(!c.state.campaigns[0].session)beginScene(c.state,c.a.campaignId,c.a.id,c.a.scenes[0].id);
 if(method==='use-side'){if(!c.a.situation.initialConditions.sideWayFound)apply(c,'scout-side');apply(c,method);return;}
 if(world(c).conditions.markedBlocked)apply(c,'settle-resident');
 if(method==='follow-rule'&&!c.a.situation.initialConditions.lawKnown&&!world(c).conditions.lawKnown)apply(c,'study');apply(c,method);
}
function finish(c){const mode=c.a.situation.synthesis.model.mode;if(mode==='carry'){apply(c,'take');apply(c,'return');}if(mode==='activate'){apply(c,'align');apply(c,'light');}if(mode==='survey'){apply(c,'survey-near');apply(c,'survey-far');}if(mode==='release')apply(c,'hear');apply(c,'finish');}
function markup(d){const a=d.adventure,state=createInitialState(),o={esc:String,text:x=>resolveText(x,a,state,d),btn:()=>'',parts:'',footer:'',party:'Gruppen',displayDate:()=>'',sceneOptions:s=>sceneOptionsMarkup(a,s,o)};return causalStoryMarkup(a,o);}

test('only new expeditions change edition; the published edition 9 expedition compiles byte for byte',()=>{
 const fixture=JSON.parse(readFileSync(new URL('./fixtures/expedition9-published.json',import.meta.url)));assert.equal(createHash('sha256').update(JSON.stringify(compileReview(fixture.config))).digest('hex'),fixture.sha256);
 for(const [family,version]of [['expedition',11],['rescue',7],['spread',8],['recovery',9],['defense',9],['conflict',9],['dependency',9]])assert.equal(chooseEdition11({family,seed:'current-family'}).contentVersion,version);
 const state=createInitialState();state.draft=generateSituationAdventure({engine:3,contentVersion:9,family:'expedition',seed:fixture.config.seed,catalog:fixture.config.catalog});const before=JSON.stringify(state.draft);make({purpose:'echo'});assert.equal(JSON.stringify(state.draft),before);assert.doesNotThrow(()=>validateState(JSON.parse(JSON.stringify(state))));
});

test('six independent axes and every option render complete bound worlds and a valid backup',()=>{
 assert.equal(expeditionCatalog.axes.length,6);
 for(const axis of expeditionCatalog.axes)for(const option of axis.options){const d=make({resident:'Slumpa',pressure:'Slumpa',[axis.key]:option.id,seed:'component-'+axis.key+'-'+option.id}),a=d.adventure,state=createInitialState();assert.ok(checkSituation(a).passed,axis.key+':'+option.id);assert.ok(a.situation.actors.every(x=>!x.name&&!x.profession));assert.equal(new Set(d.places.map(p=>p.name)).size,d.places.length);assert.equal(a.bindings.region.name,a.settlement);assert.doesNotMatch(markup(d),/undefined|\[(?:site|object|person|group|law)\./);state.draft=d;assert.doesNotThrow(()=>validateState(JSON.parse(JSON.stringify(state))));}
});

test('each purpose has different real completion requirements and can use the rule or the side route',()=>{
 const signatures=new Set();for(const purpose of expeditionCatalog.axes[0].options)for(const method of ['follow-rule','use-side']){
  const c=campaign({purpose:purpose.id});beginScene(c.state,c.a.campaignId,c.a.id,c.a.scenes[0].id);const before=JSON.stringify(world(c));beginScene(c.state,c.a.campaignId,c.a.id,c.a.scenes.find(s=>s.key==='gate').id);assert.equal(JSON.stringify(world(c)),before);
  assert.throws(()=>apply(c,'finish'),/återstår/);enter(c,method);assert.equal(world(c).conditions.peopleExposed,true);finish(c);assert.equal(world(c).conditions.peopleExposed,false);assert.equal(modularResolution(c.a,world(c)).id,'complete');signatures.add(JSON.stringify(c.a.situation.approaches.find(p=>p.id==='finish').requires));assert.doesNotThrow(()=>validateState(c.state));
 }assert.equal(signatures.size,4);
});

test('a guard blocks the marked way; agreement, combat and an unmarked route have different consequences',()=>{
 const pact=campaign({purpose:'ember',resident:'warden',law:'mirror',discovery:'reaction'});beginScene(pact.state,pact.a.campaignId,pact.a.id,pact.a.scenes[0].id);assert.throws(()=>apply(pact,'follow-rule'),/återstår/);assert.throws(()=>apply(pact,'force-entry'),/återstår/);apply(pact,'settle-resident');enter(pact,'force-entry');assert.equal(world(pact).conditions.promiseBroken,true);assert.equal(world(pact).conditions.everDamaged,true);
 const side=campaign({purpose:'ember',resident:'warden'});enter(side,'use-side');assert.equal(world(side).conditions.residentSettled,false);assert.equal(world(side).conditions.termsPromised,false);assert.equal(world(side).conditions.damageHere,false);finish(side);assert.equal(world(side).conditions.peopleExposed,false);
 const battle=campaign({purpose:'ember',resident:'claimant'});apply(battle,'drive-off');assert.equal(world(battle).conditions.accessOpen,false);apply(battle,'force-entry');assert.equal(world(battle).conditions.noiseMade,true);assert.equal(world(battle).conditions.promiseBroken,false);
});

test('a bound memory has an actual history, chooses release and can be freed with or without a broken promise',()=>{
 const c=campaign({purpose:'echo',resident:'warden',law:'tone'});const ghost=c.a.cast.find(s=>s.key==='witness'),npc=c.state.npcs.find(n=>n.id===ghost.npcId),source=c.a.scenes.find(s=>s.key==='source');
 assert.equal(npc.manifestation,'echo');assert.match(resolveText(c.a.situation.synthesis.narrative.memory,c.a,c.state),/Kedjan till stenklockan brast/);assert.equal(npc.memories.length,0);enter(c);apply(c,'hear');assert.equal(npc.memories.length,1);apply(c,'amend-promise');apply(c,'finish');assert.equal(world(c).conditions.promiseBroken,false);assert.equal(world(c).conditions.echoReleased,true);assert.ok(!sceneRoleKeys(c.a,source,world(c)).includes('witness'));assert.equal(npc.memories.length,1);
 const broken=campaign({purpose:'echo',resident:'warden'});enter(broken);apply(broken,'hear');apply(broken,'finish');assert.equal(world(broken).conditions.promiseBroken,true);assert.equal(modularResolution(broken.a,world(broken)).id,'broken-promise');
 const living=c.state.npcs.find(n=>n.id===c.a.cast.find(s=>s.key==='guide').npcId);assert.throws(()=>replaceNPC(c.state,c.a,'witness',living.id),/annan NPC|minne av en död/);
 const actor=c.a.situation.actors.find(x=>x.key==='witness'),fresh=generateRoleNPC(ghost,[],{actor});assert.equal(fresh.manifestation,'echo');c.state.npcs.push(fresh);replaceNPC(c.state,c.a,'witness',fresh.id);assert.doesNotThrow(()=>validateState(c.state));
});

test('weather can close a low exit; preparing the actual upper route preserves it and recorded events remain true',()=>{
 for(const prepare of [false,true]){const c=campaign({purpose:'ember',pressure:'rain',layout:'levels'});enter(c);apply(c,'take');if(prepare)apply(c,'secure-exit');for(let i=0;i<3;i++)advanceSituationThreat(c.state,c.a.campaignId,c.a.id,'time');assert.equal(world(c).conditions.exitReady,prepare);const step=c.a.situation.threat.steps[2],before=threatConsequence(c.a,step,world(c));if(!prepare){assert.throws(()=>apply(c,'return'),/återstår/);apply(c,'secure-exit');}assert.equal(threatConsequence(c.a,step,world(c)),before);apply(c,'return');apply(c,'finish');assert.equal(world(c).conditions.peopleExposed,false);}
});

test('later arrivals are independent of the current inhabitant and can force a real repair or another exit',()=>{
 const c=campaign({purpose:'beacon',resident:'warden',pressure:'rivals'});enter(c);apply(c,'align');apply(c,'light');for(let i=0;i<3;i++)advanceSituationThreat(c.state,c.a.campaignId,c.a.id,'plan');assert.equal(world(c).conditions.exitBlocked,true);assert.throws(()=>apply(c,'finish'),/återstår/);apply(c,'restore-exit');apply(c,'finish');assert.equal(world(c).conditions.beaconLit,true);assert.equal(world(c).conditions.peopleExposed,false);
});

test('helping a stranded party is separate from the main task and moves the actual meeting to the entrance',()=>{
 const c=campaign({purpose:'beacon',resident:'stranded'}),outer=c.a.scenes.find(s=>s.key==='control'),home=c.a.scenes.find(s=>s.key==='entry');apply(c,'settle-resident');assert.ok(!sceneRoleKeys(c.a,outer,world(c)).includes('opponent'));assert.ok(sceneRoleKeys(c.a,home,world(c)).includes('opponent'));assert.equal(world(c).conditions.peopleExposed,true);enter(c);finish(c);assert.equal(modularResolution(c.a,world(c)).id,'complete');
 const left=campaign({purpose:'beacon',resident:'stranded'});enter(left);finish(left);assert.equal(modularResolution(left.a,world(left)).id,'left-behind');
});

test('a beast has no invented NPC negotiation; distracting it uses a real finite lure',()=>{
 const c=campaign({purpose:'path',resident:'nest'});assert.ok(c.a.bindings.objects.resident);assert.ok(!c.a.cast.some(s=>s.key==='opponent'));assert.ok(!c.a.situation.approaches.some(p=>p.id==='settle-resident'));apply(c,'distract-beast');assert.throws(()=>apply(c,'distract-beast'),/återstår/);assert.equal(world(c).conditions.baitUsed,true);enter(c,'use-side');finish(c);assert.equal(world(c).conditions.peopleExposed,false);
});

test('noise respects a pact, a returning beast and a secured side route without inventing an observer',()=>{
 for(const resident of ['empty','stranded'])assert.equal(supportsExpedition({resident,pressure:'attention'}),false);
 const pact=campaign({purpose:'ember',resident:'warden',law:'tone',pressure:'attention'});enter(pact);for(let i=0;i<3;i++)advanceSituationThreat(pact.state,pact.a.campaignId,pact.a.id,'plan');assert.equal(world(pact).conditions.exitReady,true);assert.equal(world(pact).conditions.markedBlocked,false);
 const broken=campaign({purpose:'ember',resident:'warden',law:'tone',pressure:'attention'});enter(broken,'force-entry');for(let i=0;i<3;i++)advanceSituationThreat(broken.state,broken.a.campaignId,broken.a.id,'plan');assert.equal(world(broken).conditions.exitReady,false);assert.equal(world(broken).conditions.markedBlocked,true);
 const beast=campaign({purpose:'ember',resident:'nest',law:'tone',pressure:'attention'});apply(beast,'distract-beast');enter(beast);for(let i=0;i<3;i++)advanceSituationThreat(beast.state,beast.a.campaignId,beast.a.id,'plan');assert.equal(world(beast).conditions.residentSettled,false);assert.equal(world(beast).conditions.exitReady,false);assert.equal(world(beast).conditions.baitUsed,true);
 for(const pressure of ['attention','rivals','rain']){const c=campaign({purpose:'ember',resident:'claimant',pressure});apply(c,'drive-off');enter(c,'use-side');for(let i=0;i<3;i++)advanceSituationThreat(c.state,c.a.campaignId,c.a.id,pressure==='rain'?'time':'plan');assert.equal(world(c).conditions.exitReady,pressure!=='rain');}
 const otherWay=campaign({purpose:'ember',pressure:'rivals'});enter(otherWay);for(let i=0;i<3;i++)advanceSituationThreat(otherWay.state,otherWay.a.campaignId,otherWay.a.id,'plan');assert.equal(world(otherWay).conditions.exitReady,false);if(!world(otherWay).conditions.sideWayFound)apply(otherWay,'scout-side');apply(otherWay,'secure-side-exit');assert.equal(world(otherWay).conditions.exitReady,true);
});

test('retracting a damaging action preserves later completed work and does not invent an unmade promise',()=>{
 const c=campaign({purpose:'beacon'}),outcome=apply(c,'force-entry');apply(c,'align');const scene=c.a.scenes.find(s=>s.key==='gate');beginScene(c.state,c.a.campaignId,c.a.id,scene.id);retractSceneOutcome(c.state,c.a.campaignId,c.a.id,scene.id,outcome.id);assert.equal(world(c).conditions.beaconAligned,true);assert.equal(world(c).conditions.damageHere,true);assert.equal(outcome.worldChangesRetained,true);assert.equal(world(c).conditions.termsPromised,false);
 const immediate=campaign({purpose:'beacon'}),last=apply(immediate,'force-entry'),gate=immediate.a.scenes.find(s=>s.key==='gate');retractSceneOutcome(immediate.state,immediate.a.campaignId,immediate.a.id,gate.id,last.id);assert.equal(world(immediate).conditions.damageHere,false);
});

test('rerolls preserve notes and compatible identities but replace geometry and never cast a living person as a ghost',()=>{
 const state=createInitialState();state.draft=make({purpose:'ember',resident:'warden',layout:'ring'});const d=state.draft,a=d.adventure,guide=a.cast.find(s=>s.key==='guide').npcId,place=a.scenes.find(s=>s.key==='source').placeId;a.notes='Egen kampanjkoppling.';toggleSituationLock(a,'law');assert.throws(()=>rerollSituationAdventure(state,a,{keys:['law']},d),/Lås upp/);rerollSituationAdventure(state,a,{values:{layout:'levels'}},d);assert.equal(a.cast.find(s=>s.key==='guide').npcId,guide);assert.notEqual(a.scenes.find(s=>s.key==='source').placeId,place);assert.equal(a.notes,'Egen kampanjkoppling.');rerollSituationAdventure(state,a,{values:{purpose:'echo'}},d);const ghostId=a.cast.find(s=>s.key==='witness').npcId;assert.equal(d.npcs.find(n=>n.id===ghostId).manifestation,'echo');assert.doesNotThrow(()=>validateState(state));
 const saved=saveDraft(state,state.activeCampaignId);beginScene(state,saved.campaignId,saved.id,saved.scenes[0].id);const before=JSON.stringify(saved),variant=rerollSituationAdventure(state,saved,{values:{purpose:'beacon'},copy:true});assert.equal(JSON.stringify(saved),before);assert.notEqual(variant.id,saved.id);assert.doesNotThrow(()=>validateState(state));
});

test('new component identities combine by capabilities rather than a table of paired stories',()=>{
 const catalog=structuredClone(expeditionCatalog);for(const key of ['law','layout']){const axis=catalog.axes.find(a=>a.key===key),x=structuredClone(axis.options[0]);x.id='new-'+key;axis.options.push(x);}const d=make({catalog,law:'new-law',layout:'new-layout'});assert.ok(checkSituation(d.adventure).passed);assert.doesNotMatch(markup(d),/undefined|\[(?:site|object|person|law)\./);const limited=structuredClone(catalog);limited.axes.find(a=>a.key==='layout').options.find(a=>a.id==='new-layout').provides=[];assert.equal(supportsExpedition({catalog:limited,layout:'new-layout',law:'new-law'}),false);
});


test('environmental magic combines across tasks and rooms; riding the wind secures an actual upper return',()=>{
 for(const law of ['sand','wind'])for(const purpose of ['ember','beacon','path','echo'])for(const layout of ['ring','levels','wings']){const c=campaign({law,purpose,layout});enter(c);finish(c);assert.equal(world(c).conditions.peopleExposed,false);assert.doesNotThrow(()=>validateState(c.state));assert.doesNotMatch(markup({adventure:c.a,npcs:c.state.npcs,places:c.state.places}),/undefined|\[(?:site|object|person|law)\./);}
 const flight=campaign({law:'wind',purpose:'ember',pressure:'rain',discovery:'reaction'});apply(flight,'ride-wind');assert.equal(world(flight).conditions.highExitReady,true);assert.equal(world(flight).conditions.damageHere,false);for(let i=0;i<3;i++)advanceSituationThreat(flight.state,flight.a.campaignId,flight.a.id,'time');assert.equal(world(flight).conditions.exitReady,true);finish(flight);assert.equal(world(flight).conditions.peopleExposed,false);
});
