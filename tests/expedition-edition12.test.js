import test from 'node:test';
import assert from 'node:assert/strict';
import {generateSituationAdventure,createInitialState,saveDraft,beginScene,recordSceneOutcome,validateState,rerollSituationAdventure,resolveText} from '../dist/model.js';
import {checkSituation} from '../dist/causal-engine.js';
import {causalStoryMarkup} from '../dist/causal-view.js';
import {sceneOptionsMarkup} from '../dist/situation-view.js';

const make=options=>generateSituationAdventure({engine:3,contentVersion:13,family:'expedition',seed:'edition12-tests',resident:'empty',pressure:'quiet',...options});

test('expedition 12 maps real endpoint choices to links without changing edition 11',()=>{
 for(const purpose of ['ember','beacon','path','echo'])for(const layout of ['ring','levels','wings']){
  const d=make({purpose,layout,seed:`map-${purpose}-${layout}`}),a=d.adventure,s=a.situation,actions=new Map(s.approaches.map(p=>[p.id,p]));
  assert.equal(s.contentVersion,12);assert.ok(checkSituation(a).passed,purpose+'/'+layout);
  assert.ok(s.edges.every(e=>e.decisionApproachIds.length>0&&e.decisionApproachIds.every(id=>[e.from,e.to].includes(actions.get(id)?.sceneKey))));
  assert.ok(s.edges.filter(e=>new Set(e.decisionApproachIds.map(id=>JSON.stringify(actions.get(id).effects))).size>1).length>=2);
 }
 const old=generateSituationAdventure({engine:3,contentVersion:11,family:'expedition',seed:'map-ember-ring',purpose:'ember',layout:'ring',law:'sand',resident:'empty',pressure:'quiet'}).adventure;
 assert.equal(old.situation.contentVersion,11);assert.ok(old.situation.edges.every(e=>!e.decisionApproachIds));assert.ok(checkSituation(old).passed);
});

test('map choices lead to actual consequences and render alongside the map',()=>{
 const d=make({seed:'route-consequence',purpose:'ember',layout:'ring',law:'sand'}),state=createInitialState();state.draft=d;const saved=saveDraft(state,state.activeCampaignId),gate=saved.scenes.find(x=>x.key==='gate');
 beginScene(state,saved.campaignId,saved.id,gate.id);
 const outcome=recordSceneOutcome(state,saved.campaignId,saved.id,gate.id,{action:'Gruppen bröt upp anordningen.',consequence:'De tog sig igenom med buller.',kind:'success',approachId:'force-entry',applyChanges:true});
 const world=state.campaigns[0].session.world;assert.equal(world.conditions.damageHere,true);assert.equal(world.conditions.noiseMade,true);assert.ok(outcome.worldChanges.some(x=>x.key==='everDamaged'));
 const o={esc:String,text:x=>resolveText(x,saved,state,d),btn:()=>'',parts:'',footer:'',party:'Gruppen',displayDate:()=>'',sceneOptions:scene=>sceneOptionsMarkup(saved,scene,o)},markup=causalStoryMarkup(saved,o);
 assert.ok(markup.includes('Val längs förbindelserna'));assert.ok(markup.includes('Bryt sönder anordningen'));assert.doesNotMatch(markup,/undefined|\[(?:site|object|person|group|law)\./);
});

test('rerolling a new expedition keeps its map links and remains a valid save',()=>{
 const d=make({seed:'route-reroll',purpose:'ember',layout:'ring',law:'sand'}),state=createInitialState();state.draft=d;const saved=saveDraft(state,state.activeCampaignId);
 const variant=rerollSituationAdventure(state,saved,{values:{layout:'levels'},copy:true},d);
 assert.equal(variant.situation.contentVersion,12);assert.equal(variant.situation.config.layout,'levels');assert.ok(variant.situation.edges.every(e=>e.decisionApproachIds.length));assert.doesNotThrow(()=>validateState(state));
});
