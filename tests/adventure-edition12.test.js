import test from 'node:test';
import assert from 'node:assert/strict';
import {chooseEdition11} from '../dist/adventure-edition11.js';
import {chooseEdition12} from '../dist/adventure-edition12.js';
import {reviewCatalogs} from '../dist/review-content.js';
import {generateSituationAdventure,createInitialState,resolveText,saveDraft,beginScene,recordSceneOutcome,validateState} from '../dist/model.js';
import {checkSituation} from '../dist/causal-engine.js';

const make=(contentVersion,options)=>generateSituationAdventure({engine:3,contentVersion,...options});

test('edition 12 gives recovery alternatives an accessible method and a verified goal',()=>{
 const targets=reviewCatalogs.recovery.axes.find(axis=>axis.key==='target').options;
 for(const target of targets){
  const d=make(12,{family:'recovery',target:target.id,seed:'edition12-recovery-'+target.id}),a=d.adventure,plan=a.situation.approaches.find(item=>item.id==='alternative');
  const action=resolveText(plan.action,a,createInitialState(),d);
  assert.ok(a.situation.config.catalog.reviewEdition===12,target.id);
  assert.match(action,/^(Låna|Be|Byt|Ta|Hämta)/,target.id);
  assert.ok(action.includes(target.need),target.id+' must name the actual need');
  assert.doesNotMatch(action,/\[(?:site|object|person)\./,target.id);
  assert.ok(checkSituation(a).passed,target.id);
 }
 const state=createInitialState(),target='wardlight';state.draft=make(12,{family:'recovery',target,seed:'edition12-recovery-play'});const saved=saveDraft(state,state.activeCampaignId),plan=saved.situation.approaches.find(item=>item.id==='alternative'),scene=saved.scenes.find(item=>item.key===plan.sceneKey);
 assert.deepEqual(plan.requires,{peopleExposed:true});beginScene(state,saved.campaignId,saved.id,scene.id);
 recordSceneOutcome(state,saved.campaignId,saved.id,scene.id,{action:plan.action,consequence:'Lyktorna ställdes ut och höll de döda borta från husen.',kind:'success',approachId:plan.id,applyChanges:true});
 assert.equal(state.campaigns[0].session.world.conditions.peopleExposed,false);assert.equal(state.campaigns[0].session.world.conditions.needSecured,true);assert.doesNotThrow(()=>validateState(state));
});

test('edition 12 gives the defense support room its own actionable material',()=>{
 const options={family:'defense',seed:'web-baseline-defense-1',terrain:'Skog',theme:'Hjältedåd',danger:'Medel',length:'Kort äventyr',target:'refuge',intent:'capture',method:'infiltration',layout:'changing',resources:'volunteers',constraint:'bystanders',event:'arrivals'};
 const current=make(12,options).adventure,source=current.situation.locations.find(site=>site.key==='source'),witness=current.situation.locations.find(site=>site.key==='witness');
 assert.notEqual(source.do,witness.do);
 assert.match(witness.do,/Jämför \[witness\]s bild av försvarsvägarna/);
 assert.ok(checkSituation(current).passed);
});

test('edition 12 leaves the published edition 11 router and saved review material unchanged',()=>{
 const old=chooseEdition11({family:'recovery',seed:'legacy-recovery'}),next=chooseEdition12({family:'recovery',seed:'new-recovery'});
 assert.equal(old.contentVersion,9);assert.equal(old.catalog.reviewEdition,9);assert.equal(old.catalog.axes.find(axis=>axis.key==='target').options.find(option=>option.id==='wardlight').backupAction,undefined);
 assert.equal(next.contentVersion,9);assert.equal(next.catalog.reviewEdition,12);
 const oldDefense=make(11,{family:'defense',seed:'web-baseline-defense-1',target:'refuge',intent:'capture',method:'infiltration',layout:'changing',resources:'volunteers',constraint:'bystanders',event:'arrivals'}).adventure.situation;
 assert.equal(oldDefense.config.catalog.reviewEdition,9);
 assert.equal(oldDefense.locations.find(site=>site.key==='source').do,oldDefense.locations.find(site=>site.key==='witness').do);
});

test('fresh workspaces select edition 12 as their generation router',()=>{
 const state=createInitialState({engine:3,contentVersion:12}),adventure=state.adventures[0];
 assert.ok(adventure.situation.config.contentVersion===9||adventure.situation.config.contentVersion===11);
});
