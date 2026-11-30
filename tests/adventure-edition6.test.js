import test from 'node:test';
import assert from 'node:assert/strict';
import {questCatalog} from '../dist/quest-content.js';
import {questFamily,supportsQuest} from '../dist/quest-rules.js';
import {adventureFamilies,chooseAdventure,supportsAdventure} from '../dist/adventure-edition6.js';
import {profileFits} from '../dist/blueprint-world.js';
import {generateSituationAdventure,createInitialState,validateState,resolveText,saveDraft,beginScene,recordSceneOutcome,advanceSituationThreat,setWorldCondition,rerollSituationAdventure,toggleSituationLock,retractSceneOutcome,professionNames} from '../dist/model.js';
import {checkSituation} from '../dist/causal-engine.js';
import {modularResolution,threatConsequence} from '../dist/modular-engine.js';
import {causalStoryMarkup} from '../dist/causal-view.js';
import {sceneOptionsMarkup} from '../dist/situation-view.js';
import {readingMarkup} from '../dist/modular-view.js';
const make=options=>generateSituationAdventure({engine:3,contentVersion:6,family:'rescue',seed:'edition6',...options});
function played(options){const state=createInitialState();state.draft=make(options);return {state,a:saveDraft(state,state.activeCampaignId)};}
const w=c=>c.state.campaigns[0].session.world;
function start(c,key='entry'){const scene=c.a.scenes.find(s=>s.key===key);beginScene(c.state,c.a.campaignId,c.a.id,scene.id);return scene;}
function apply(c,id,extra={}){const plan=c.a.situation.approaches.find(p=>p.id===id);assert.ok(plan,id);const scene=start(c,plan.sceneKey);return recordSceneOutcome(c.state,c.a.campaignId,c.a.id,scene.id,{action:'Vi genomförde: '+id,consequence:'Vi lyckades med den beskrivna handlingen.',kind:'success',applyChanges:true,approachId:id,...extra});}
const tick=c=>advanceSituationThreat(c.state,c.a.campaignId,c.a.id,'time');
function markup(d,state){const a=d.adventure,o={esc:String,text:v=>resolveText(v,a,state,d),btn:()=>'',parts:'',footer:'',party:'Gruppen',displayDate:()=>'',sceneOptions:scene=>sceneOptionsMarkup(a,scene,o)};return causalStoryMarkup(a,o);}

test('random means every old and added family; the same seed and choices reproduce the same family and facts',()=>{
  const seen=new Set();
  for(let i=0;i<180;i++){const options={family:'Slumpa',seed:'family-'+i},a=chooseAdventure(options),b=chooseAdventure(options);assert.deepEqual(a,b);seen.add(a.contentVersion===4?'dependency':a.family);}
  assert.deepEqual([...seen].sort(),[...adventureFamilies.map(f=>f.id),'dependency'].sort());
  for(const family of ['recovery','defense','spread','conflict','rescue','menace','expedition','dependency']){const d=make({family});assert.equal(d.adventure.situation.story.id,family);assert.ok(checkSituation(d.adventure).passed);}
});

test('existing stories and saved editions remain available; new prose makes the reader and the existing document explicit',()=>{
  const state=createInitialState(),old=generateSituationAdventure({engine:3,contentVersion:5,family:'recovery',target:'reader',seed:'Rao'});
  state.draft=old;validateState(state);const snapshot=JSON.stringify(old);make({family:'recovery',target:'reader',seed:'Rao'});assert.equal(JSON.stringify(old),snapshot);
  const fresh=make({family:'recovery',target:'reader',seed:'Rao'}),a=fresh.adventure,text=resolveText(a.hook,a,state,fresh);
  assert.match(text,/har försvunnit/);assert.match(text,/Byn har/);assert.match(text,/språk som bara .+ kan tyda/);assert.doesNotMatch(text,/Utan en läsning|dokumentens identitet|det gamla det gamla/);
  assert.ok(fresh.npcs.every(n=>professionNames.includes(n.profession)));state.draft=fresh;assert.doesNotThrow(()=>validateState(JSON.parse(JSON.stringify(state))));
});

test('each new family has seven axes and every option creates bound text, compatible profiles and a working backup',()=>{
  const state=createInitialState();
  for(const family of questCatalog.families){assert.equal(family.axes.length,7);for(const axis of family.axes)for(const option of axis.options){
    const d=make({family:family.id,[axis.key]:option.id,seed:family.id+'-'+axis.key+'-'+option.id}),a=d.adventure;
    assert.ok(checkSituation(a).passed);assert.ok(a.situation.actors.every(actor=>!actor.name&&!actor.profession));
    assert.ok(d.npcs.every(n=>professionNames.includes(n.profession)));assert.equal(new Set(d.npcs.map(n=>n.name)).size,d.npcs.length);
    const html=markup(d,state);assert.doesNotMatch(html,/undefined|\[(?:object|person|group|site)\.|\{[a-z]+\}|fribrev|rådsbeslut|mandat|följesedel|identitet fastslås/);
    for(const [key,need]of Object.entries(a.situation.requirements.objects))assert.ok(profileFits(a.bindings.objects[key],need));
    for(const [key,need]of Object.entries(a.situation.requirements.places))assert.ok(profileFits({...d.places.find(p=>p.id===a.bindings.places[key].entityId).blueprintProfile,kind:'place'},need));
    state.draft=d;assert.doesNotThrow(()=>validateState(JSON.parse(JSON.stringify(state))));
  }}
});

test('mundane and magical obstacles have different requirements; incompatible tools cannot repair them by renaming',()=>{
  assert.equal(supportsQuest({family:'rescue',foe:'raiders',barrier:'ward'}),false);
  assert.equal(supportsQuest({family:'rescue',barrier:'watch',asset:'dust'}),false);
  assert.equal(supportsQuest({family:'rescue',foe:'undying',barrier:'watch'}),false);
  assert.equal(supportsQuest({family:'rescue',foe:'undying',barrier:'soul',asset:'soulglass'}),true);
  assert.equal(supportsQuest({family:'rescue',foe:'raiders',barrier:'watch',asset:'ropes'}),true);
  assert.equal(supportsAdventure({family:'recovery',cause:'order',contact:'authority'}),false);
  const c=played({family:'menace',foe:'conclave',barrier:'ward',asset:'dust',twist:'captives'});start(c);
  const before=JSON.stringify(w(c));assert.throws(()=>apply(c,'face-foe'),/återstår/);assert.equal(JSON.stringify(w(c)),before);
  apply(c,'learn');apply(c,'get-counter');assert.equal(w(c).conditions.foeStopped,false);apply(c,'enter');assert.equal(w(c).conditions.foeStopped,false);apply(c,'face-foe');apply(c,'finish');assert.equal(w(c).conditions.peopleExposed,false);
});

test('an undying enemy cannot be defeated before the separate soul vessel is found and destroyed',()=>{
  const c=played({family:'menace',foe:'undying',barrier:'soul',asset:'soulguide',twist:'captives'});start(c);
  assert.ok(c.a.bindings.objects.anchor);assert.throws(()=>apply(c,'face-foe'),/återstår/);
  apply(c,'learn');apply(c,'get-counter');apply(c,'enter');assert.equal(w(c).conditions.anchorBroken,true);
  apply(c,'face-foe');assert.equal(w(c).conditions.foeStopped,true);assert.equal(w(c).conditions.peopleExposed,true);apply(c,'finish');assert.equal(modularResolution(c.a,w(c)).id,'unfinished-rescue');
});

test('a rescue allows infiltration without a forced battle, then a voluntary escape and actual help',()=>{
  const c=played({family:'rescue',target:'runes',foe:'raiders',barrier:'watch',asset:'passage',twist:'collapse',clock:'hunt'});
  apply(c,'learn');apply(c,'get-counter');apply(c,'enter');apply(c,'free');
  assert.equal(w(c).conditions.foeStopped,false);assert.throws(()=>apply(c,'return'),/återstår/);
  apply(c,'agree');assert.throws(()=>apply(c,'return'),/återstår/);apply(c,'escape-route');apply(c,'return');assert.equal(w(c).conditions.peopleExposed,true);
  apply(c,'finish');assert.equal(modularResolution(c.a,w(c)).id,'secured');assert.doesNotThrow(()=>validateState(c.state));
});

test('an expedition must bring back its actual artifact before its benefit is counted',()=>{
  const c=played({family:'expedition',target:'warmth',foe:'raiders',barrier:'chasm',asset:'ropes',twist:'rival',clock:'storm'});
  apply(c,'learn');apply(c,'get-counter');apply(c,'enter');assert.equal(w(c).conditions.routeReady,true);
  assert.throws(()=>apply(c,'finish'),/återstår/);apply(c,'take');apply(c,'return');apply(c,'finish');
  assert.equal(w(c).conditions.peopleExposed,false);assert.equal(w(c).conditions.foeStopped,false);assert.ok(c.a.bindings.objects.focus.caps.includes('warmth'));
});

test('breaking the enemy power can open an unsealed rift; the conditional consequence is recorded and can be retracted',()=>{
  const c=played({family:'menace',foe:'raiders',barrier:'watch',asset:'ropes',twist:'seal'});
  const outcome=apply(c,'face-foe');assert.equal(w(c).conditions.riftOpen,true);assert.ok(outcome.worldChanges.some(x=>x.key==='riftOpen'));
  const scene=c.a.scenes.find(s=>s.key==='source');retractSceneOutcome(c.state,c.a.campaignId,c.a.id,scene.id,outcome.id);assert.equal(w(c).conditions.riftOpen,false);
  apply(c,'learn');apply(c,'get-counter');apply(c,'enter');apply(c,'close-rift');apply(c,'face-foe');assert.equal(w(c).conditions.riftOpen,false);assert.equal(w(c).conditions.riftClosed,true);
});

test('recorded deadlines preserve their consequences; a ritual can move its still-captive victim while a storm only closes the way',()=>{
  const ritual=played({family:'rescue',foe:'conclave',barrier:'watch',asset:'ropes',clock:'night'});start(ritual);tick(ritual);tick(ritual);tick(ritual);
  assert.equal(w(ritual).conditions.targetLost,true);apply(ritual,'learn');apply(ritual,'get-counter');apply(ritual,'enter');assert.throws(()=>apply(ritual,'free'),/återstår/);
  const step=ritual.a.situation.threat.steps[2],snapshot=threatConsequence(ritual.a,step,w(ritual));setWorldCondition(ritual.state,ritual.a.campaignId,ritual.a.id,'foeStopped',true);assert.equal(threatConsequence(ritual.a,step,w(ritual)),snapshot);
  const storm=played({family:'rescue',foe:'raiders',barrier:'watch',asset:'ropes',clock:'storm'});start(storm);tick(storm);tick(storm);tick(storm);assert.equal(w(storm).conditions.targetLost,false);
  const read=readingMarkup(ritual.a,ritual.a.scenes.find(s=>s.key==='source'),w(ritual),{text:x=>x});assert.match(read,/inte längre kvar/);
});

test('a new component combines without changing the engine or adding a paired story',()=>{
  const catalog=structuredClone(questFamily('menace')),asset=catalog.axes.find(a=>a.key==='asset').options.find(a=>a.id==='ropes');
  catalog.axes.find(a=>a.key==='asset').options.push({...structuredClone(asset),id:'hook-team',label:'Ett nytt sätt att klättra',lead:'[opponent] visar en utväg från [site.control].'});
  const d=make({family:'menace',catalog,foe:'raiders',barrier:'watch',asset:'hook-team'});assert.match(JSON.stringify(d.adventure.situation.structure),/visar en utväg/);assert.ok(checkSituation(d.adventure).passed);
});

test('rerolls keep compatible identities and notes, and create a variant of an already played adventure',()=>{
  const state=createInitialState();state.draft=make({family:'rescue',foe:'raiders',barrier:'watch',asset:'ropes',clock:'hunt'});const d=state.draft,a=d.adventure;
  const npcs=a.cast.map(p=>p.npcId),foe=a.bindings.objects.foe.entityId,places=a.scenes.map(p=>p.placeId);
  a.notes='Koppling till kampanjen.';toggleSituationLock(a,'foe');assert.throws(()=>rerollSituationAdventure(state,a,{keys:['foe']},d),/Lås upp/);
  rerollSituationAdventure(state,a,{values:{clock:'storm'}},d);assert.deepEqual(a.cast.map(p=>p.npcId),npcs);assert.equal(a.bindings.objects.foe.entityId,foe);assert.deepEqual(a.scenes.map(p=>p.placeId),places);assert.doesNotThrow(()=>validateState(state));
  const saved=saveDraft(state,state.activeCampaignId);beginScene(state,saved.campaignId,saved.id,saved.scenes[0].id);const original=JSON.stringify(saved);
  const variant=rerollSituationAdventure(state,saved,{values:{clock:'awakening'},copy:true});assert.equal(JSON.stringify(saved),original);assert.notEqual(variant.id,saved.id);assert.equal(variant.notes,'Koppling till kampanjen.');assert.doesNotThrow(()=>validateState(state));
});
