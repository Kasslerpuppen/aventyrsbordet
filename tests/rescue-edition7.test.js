import test from 'node:test';
import assert from 'node:assert/strict';
import {rescueCatalog} from '../dist/rescue-content.js';
import {chooseEdition7} from '../dist/adventure-edition7.js';
import {chooseRescue,supportsRescue,checkRescue,rescueReading} from '../dist/rescue-engine.js';
import {generateSituationAdventure,createInitialState,resolveText,validateState,saveDraft,beginScene,recordSceneOutcome,advanceSituationThreat,setWorldCondition,retractSceneOutcome,rerollSituationAdventure,toggleSituationLock,editScene,sceneRoleKeys} from '../dist/model.js';
import {causalStoryMarkup} from '../dist/causal-view.js';
import {sceneOptionsMarkup} from '../dist/situation-view.js';
import {threatConsequence,modularResolution} from '../dist/modular-engine.js';
const make=options=>generateSituationAdventure({engine:3,contentVersion:7,family:'rescue',seed:'rescue7',...options});
const text=(d,v)=>resolveText(v,d.adventure,{npcs:[],places:[]},d);
const markup=d=>{const a=d.adventure,o={esc:String,text:v=>text(d,v),btn:()=>'',parts:'',footer:'',party:'Gruppen',displayDate:()=>'',sceneOptions:s=>sceneOptionsMarkup(a,s,o)};return causalStoryMarkup(a,o);};
function played(options){const state=createInitialState();state.draft=make(options);return {state,a:saveDraft(state,state.activeCampaignId)};}
const w=c=>c.state.campaigns[0].session.world;
const start=(c,key='entry')=>{const s=c.a.scenes.find(s=>s.key===key);beginScene(c.state,c.a.campaignId,c.a.id,s.id);return s;};
const apply=(c,id)=>{const plan=c.a.situation.approaches.find(p=>p.id===id),s=start(c,plan.sceneKey);return recordSceneOutcome(c.state,c.a.campaignId,c.a.id,s.id,{action:'Vi genomförde '+id,consequence:'Insatsen lyckades.',kind:'success',approachId:id,applyChanges:true});};
const tick=(c,trigger='time')=>advanceSituationThreat(c.state,c.a.campaignId,c.a.id,trigger);

test('only new rescues use edition 7; random still includes every earlier family and reproducible snapshots',()=>{
  const seen=new Set();for(let i=0;i<120;i++){const options={family:'Slumpa',seed:'root7-'+i},a=chooseEdition7(options);assert.deepEqual(a,chooseEdition7(options));seen.add(a.contentVersion===4?'dependency':a.family);assert.equal(a.contentVersion,a.family==='rescue'?7:a.contentVersion===4?4:6);}
  assert.deepEqual([...seen].sort(),['conflict','defense','dependency','expedition','menace','recovery','rescue','spread']);
  const d=make(),snapshot=JSON.stringify(d);generateSituationAdventure({engine:3,contentVersion:6,family:'rescue',seed:'old'});assert.equal(JSON.stringify(d),snapshot);
});

test('each option produces a coherent local geography, bound prose and a valid backup with late NPC identities',()=>{
  const state=createInitialState();assert.equal(rescueCatalog.axes.length,7);
  for(const axis of rescueCatalog.axes)for(const option of axis.options){
    const d=make({[axis.key]:option.id,seed:axis.key+'-'+option.id}),a=d.adventure;
    assert.ok(checkRescue(a).passed,axis.key+':'+option.id);assert.ok(a.situation.actors.every(x=>!x.name&&!x.profession));
    assert.equal(new Set(d.places.map(p=>p.name)).size,4);assert.equal(a.bindings.places.entry.name,a.settlement);
    assert.ok(Object.values(a.bindings.places).every(b=>b.geography.includes(a.settlement)||b.geography==='hemorten'));
    assert.doesNotMatch(markup(d),/undefined|\[(?:site|object|person|group)\.|vägg.*lyftas undan|jakten når|det finns ingen särskild uppgift/i);
    const knowledge=a.situation.synthesis.narrative.knowledge;assert.ok(knowledge.partyDoesNotKnow.includes('current-prisoner-health'));assert.equal(knowledge.gm.prisonerAlive,true);
    state.draft=d;assert.doesNotThrow(()=>validateState(JSON.parse(JSON.stringify(state))));
  }
});

test('the original sample distinguishes eyewitness evidence from tracks, and resolves exact physical work',()=>{
  const d=make({seed:'8f0451c9-da82-4054-aa4e-d16370ba1b37',target:'companion',foe:'raiders',barrier:'chasm',asset:'passage',lair:'buried',twist:'captives',pressure:'search'}),a=d.adventure;
  assert.match(text(d,a.hook),/färjevakten Kharul Balasnaar/);assert.equal((text(d,a.hook).match(/Kharul Balasnaar/g)||[]).length,1);
  assert.match(text(d,a.situation.synthesis.narrative.paragraphs.known),/vid liv.*i går/);assert.match(text(d,a.situation.clues.find(c=>c.id==='direction-traces').text),/inte hur fången mår/);
  assert.match(text(d,a.bindings.objects.counter.use),/Tre lösa stenblock/);assert.match(text(d,a.bindings.objects.counter.use),/ett i taget/);
  assert.equal(a.situation.threat.steps[0].trigger,'attention');assert.doesNotMatch(text(d,a.situation.goal),/gryning|innan|rådsmöte/);
});

test('compatibility follows capabilities, while a newly added component composes without paired rules',()=>{
  assert.equal(supportsRescue({family:'rescue',foe:'raiders',barrier:'ward'}),false);
  assert.equal(supportsRescue({family:'rescue',foe:'undying',barrier:'watch',asset:'passage'}),true);
  assert.equal(supportsRescue({family:'rescue',foe:'predator',barrier:'watch'}),false);
  assert.equal(supportsRescue({family:'rescue',twist:'rival',pressure:'mob'}),false);
  const catalog=structuredClone(rescueCatalog),axis=catalog.axes.find(a=>a.key==='asset'),ropes=axis.options.find(o=>o.id==='ropes');axis.options.push({...ropes,id:'hook-team',label:'En annan klätterhjälp'});
  const d=make({catalog,asset:'hook-team',barrier:'watch',foe:'raiders'});assert.ok(checkRescue(d.adventure).passed);assert.doesNotMatch(markup(d),/undefined|\[object\./);
});

test('guards can be overcome directly, while a chasm and a magical door retain their own physical requirements',()=>{
  const force=played({foe:'raiders',barrier:'watch',pressure:'quiet',twist:'captives'});apply(force,'face-foe');apply(force,'free');apply(force,'agree');apply(force,'return');assert.equal(w(force).conditions.peopleExposed,false);
  for(const barrier of ['chasm','ward']){const c=played({foe:'conclave',barrier,asset:'passage',pressure:'quiet'});apply(c,'face-foe');assert.equal(w(c).conditions.barrierCleared,false);assert.throws(()=>apply(c,'free'),/återstår/);apply(c,'learn');apply(c,'get-counter');apply(c,'enter');apply(c,'free');assert.equal(w(c).conditions.captiveFree,true);}
});

test('a captive can escape an undying enemy without killing it, and contact memories begin after an actual meeting',()=>{
  const c=played({target:'companion',foe:'undying',barrier:'watch',asset:'passage',twist:'captives',pressure:'search'}),source=start(c,'source'),id=c.a.cast.find(x=>x.key==='witness').npcId,npc=c.state.npcs.find(n=>n.id===id);
  assert.ok(!sceneRoleKeys(c.a,source,w(c)).includes('witness'));assert.equal(npc.memories.length,0);assert.throws(()=>apply(c,'face-foe'),/återstår/);
  apply(c,'learn');apply(c,'get-counter');apply(c,'enter');assert.equal(npc.memories.length,0);
  apply(c,'free');assert.ok(npc.memories.some(m=>m.sceneId===source.id));assert.ok(sceneRoleKeys(c.a,source,w(c)).includes('witness'));
  apply(c,'agree');apply(c,'return');assert.equal(w(c).conditions.peopleExposed,false);assert.equal(w(c).conditions.foeStopped,false);assert.equal(w(c).conditions.anchorBroken,false);
  assert.ok(!sceneRoleKeys(c.a,source,w(c)).includes('witness'));assert.ok(sceneRoleKeys(c.a,c.a.scenes.find(s=>s.key==='entry'),w(c)).includes('witness'));assert.doesNotThrow(()=>validateState(c.state));
});

test('flooding continues after the enemy is stopped, but cannot undo a completed rescue; consequences are snapshots',()=>{
  const c=played({target:'companion',foe:'raiders',barrier:'watch',asset:'passage',lair:'ravine',twist:'captives',pressure:'storm'});apply(c,'face-foe');assert.equal(w(c).conditions.pressureActive,true);tick(c);tick(c);tick(c);assert.equal(w(c).conditions.usualExitBlocked,true);
  const step=c.a.situation.threat.steps[2],snapshot=threatConsequence(c.a,step,w(c));apply(c,'escape-route');assert.equal(threatConsequence(c.a,step,w(c)),snapshot);apply(c,'free');apply(c,'agree');apply(c,'return');assert.equal(w(c).conditions.peopleExposed,false);
  assert.match(rescueReading(c.a,c.a.scenes.find(s=>s.key==='source'),w(c)),/kommit hem/);assert.equal(modularResolution(c.a,w(c)).id,'others-remain');assert.doesNotThrow(()=>validateState(c.state));
});

test('quiet rescues have no artificial deadline and the post-rescue task remains a separate real action',()=>{
  const c=played({target:'healer',foe:'raiders',barrier:'watch',asset:'ropes',twist:'captives',pressure:'quiet'});assert.equal(c.a.situation.threat.steps.length,0);apply(c,'face-foe');apply(c,'free');apply(c,'agree');apply(c,'return');assert.equal(w(c).conditions.peopleExposed,true);apply(c,'finish');assert.equal(w(c).conditions.peopleExposed,false);
});

test('conditional rift effects and undo preserve later world changes',()=>{
  const c=played({foe:'conclave',barrier:'watch',twist:'seal',pressure:'search'}),outcome=apply(c,'face-foe');assert.equal(w(c).conditions.riftOpen,true);
  setWorldCondition(c.state,c.a.campaignId,c.a.id,'riftOpen',false);const scene=c.a.scenes.find(s=>s.key==='source');retractSceneOutcome(c.state,c.a.campaignId,c.a.id,scene.id,outcome.id);assert.equal(w(c).conditions.riftOpen,false);assert.equal(outcome.worldChangesRetained,true);
});

test('rerolls retain compatible identities, notes and locks while refreshing the route; played adventures require a variant',()=>{
  const state=createInitialState();state.draft=make({foe:'raiders',barrier:'chasm',asset:'passage',lair:'buried',twist:'captives',pressure:'storm'});const d=state.draft,a=d.adventure,ids=a.cast.map(x=>x.npcId),sourceId=a.bindings.places.source.entityId;
  a.notes='Spelgruppens anteckningar';const card=d.places.find(p=>p.id===sourceId);card.notes='En känd stig';toggleSituationLock(a,'foe');assert.throws(()=>rerollSituationAdventure(state,a,{keys:['foe']},d),/Lås upp/);
  rerollSituationAdventure(state,a,{values:{pressure:'quiet'}},d);assert.equal(a.bindings.places.source.entityId,sourceId);assert.deepEqual(a.cast.map(x=>x.npcId),ids);assert.doesNotMatch(a.bindings.places.source.features.escapeWork,/översvämmade/);assert.equal(card.notes,'En känd stig');
  const scene=a.scenes.find(s=>s.key==='source');card.name='Vårt gamla valv';editScene(state,a,scene.id,{...scene,npcSlots:scene.npcSlots},d);assert.match(text(d,'[site.source.at]'),/I Vårt gamla valv/);assert.doesNotThrow(()=>validateState(state));
  const saved=saveDraft(state,state.activeCampaignId);beginScene(state,saved.campaignId,saved.id,saved.scenes[0].id);const before=JSON.stringify(saved);assert.throws(()=>rerollSituationAdventure(state,saved,{values:{pressure:'search'}}),/variant/);
  const variant=rerollSituationAdventure(state,saved,{values:{pressure:'search'},copy:true});assert.notEqual(variant.id,saved.id);assert.equal(JSON.stringify(saved),before);assert.equal(variant.notes,a.notes);assert.doesNotThrow(()=>validateState(state));
});
