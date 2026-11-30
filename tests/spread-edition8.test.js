import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {spreadCatalog} from '../dist/spread-content.js';
import {chooseEdition8} from '../dist/adventure-edition8.js';
import {chooseSpread,supportsSpread,spreadParts} from '../dist/spread-rules.js';
import {checkSpread,spreadEligibility,spreadReading,spreadThreatPreview} from '../dist/spread-engine.js';
import {compileAdventure} from '../dist/adventure-edition6.js';
import {generateSituationAdventure,createInitialState,resolveText,validateState,saveDraft,beginScene,recordSceneOutcome,advanceSituationThreat,setWorldCondition,retractSceneOutcome,rerollSituationAdventure,toggleSituationLock} from '../dist/model.js';
import {causalStoryMarkup} from '../dist/causal-view.js';
import {sceneOptionsMarkup} from '../dist/situation-view.js';
import {modularResolution,threatConsequence} from '../dist/modular-engine.js';
const make=options=>generateSituationAdventure({engine:3,contentVersion:8,family:'spread',seed:'spread8',...options});
const read=(d,v)=>resolveText(v,d.adventure,{npcs:[],places:[]},d);
const markup=(d,play=false)=>{const a=d.adventure,o={esc:String,text:v=>read(d,v),btn:()=>'',parts:'',footer:'',party:'Gruppen',displayDate:()=>'',play,world:play?{conditions:a.situation.initialConditions,steps:{},events:[]}:null,sceneOptions:s=>sceneOptionsMarkup(a,s,o)};return causalStoryMarkup(a,o);};
function played(options){const state=createInitialState();state.draft=make({effect:'territory',carrier:'objects',network:'hub',discovery:'witness',actor:'unaware',remedy:'spring',pressure:'guard',...options});return {state,a:saveDraft(state,state.activeCampaignId)};}
const world=c=>c.state.campaigns[0].session.world;
const start=(c,key='entry')=>{const scene=c.a.scenes.find(s=>s.key===key);beginScene(c.state,c.a.campaignId,c.a.id,scene.id);return scene;};
function apply(c,id){const p=c.a.situation.approaches.find(x=>x.id===id),s=start(c,p.sceneKey);return recordSceneOutcome(c.state,c.a.campaignId,c.a.id,s.id,{action:'Genomfört '+id,consequence:'Det beskrivna resultatet inträffade.',kind:'success',approachId:id,applyChanges:true});}
const tick=c=>advanceSituationThreat(c.state,c.a.campaignId,c.a.id,'plan');

test('new random draws retain all families, upgrade only spread, and preserve explicit access to the old model',()=>{
  const seen=new Set();for(let i=0;i<90;i++){const options={family:'Slumpa',seed:'root8-'+i},a=chooseEdition8(options);assert.deepEqual(a,chooseEdition8(options));seen.add(a.family??a.story);assert.equal(a.contentVersion,a.family==='spread'?8:a.family==='rescue'?7:a.contentVersion===4?4:6);}
  for(const family of ['spread','rescue','recovery','defense','conflict','menace','expedition'])assert.ok(seen.has(family),family);
  assert.equal(chooseEdition8({family:'spread-legacy',seed:'old'}).contentVersion,6);
  const fixture=JSON.parse(fs.readFileSync(new URL('./fixtures/spread6-published.json',import.meta.url),'utf8'));
  assert.equal(createHash('sha256').update(JSON.stringify(compileAdventure(fixture.config))).digest('hex'),fixture.sha256);
  const old=generateSituationAdventure(fixture.config),state=createInitialState();state.draft=old;assert.doesNotThrow(()=>validateState(JSON.parse(JSON.stringify(state))));
});

test('every option produces concrete bound prose, compatible late identities and a valid export',()=>{
  const state=createInitialState();assert.equal(spreadCatalog.axes.length,7);
  for(const axis of spreadCatalog.axes)for(const option of axis.options){
    const d=make({[axis.key]:option.id,seed:'option8-'+axis.key+'-'+option.id}),a=d.adventure;assert.ok(checkSpread(a).passed,axis.key+':'+option.id);assert.equal(spreadParts(a).length,7);
    assert.equal(new Set(d.places.map(x=>x.name)).size,d.places.length);assert.equal(a.bindings.places.entry.name,a.settlement);assert.ok(a.situation.actors.every(x=>!x.name&&!x.profession));
    for(const play of [false,true])assert.doesNotMatch(markup(d,play),/undefined|\[(?:site|object|person|support|group)\.|\{[a-zA-Z]+\}|En magisk påverkan|mottagare|mat- och redskapsleveranser|efter \d+ timmar/i);
    const cause=a.bindings.objects.cause;if(a.situation.config.actor==='bound')assert.ok(cause.caps.includes('voiced'));if(a.situation.config.actor==='wrong_cure')assert.ok(a.bindings.objects.ward.caps.includes('wardsCurse'));
    assert.ok(a.situation.requirements.support===undefined);assert.ok(a.situation.initialConditions.safeService===undefined);
    state.draft=d;assert.doesNotThrow(()=>validateState(JSON.parse(JSON.stringify(state))));
  }
});

test('capabilities reject impossible receivers and water flowing in a cycle without adding fictional repairs',()=>{
  assert.equal(supportsSpread({effect:'decay',carrier:'sound'}),false);assert.equal(supportsSpread({effect:'decay',carrier:'sleepers'}),false);assert.equal(supportsSpread({effect:'decay',carrier:'water',network:'hub'}),true);assert.equal(supportsSpread({carrier:'water',network:'cycle'}),false);
  assert.throws(()=>make({effect:'decay',carrier:'sound'}),/passar inte/);
});

test('the cited premise becomes a grave curse with physical danger, a real source and a cure',()=>{
  const d=make({effect:'territory',carrier:'objects',network:'hub',discovery:'delayed',actor:'unaware',remedy:'spring',pressure:'guard'}),a=d.adventure;
  assert.match(read(d,a.hook),/barrikaderat.+gravplundrare/);assert.match(read(d,a.hook),/Gravsilvret smittar vid beröring/);assert.match(read(d,a.secret),/Silvret togs ur graven/);assert.match(read(d,a.situation.synthesis.narrative.remedy),/källa som bryter gravförbannelser/);
  assert.match(read(d,a.situation.synthesis.narrative.obstacle),/svarta rötter/);assert.doesNotMatch(read(d,a.situation.goal),/och bryta|4 timmar|leverans|försörj/);
});

test('visiting creates no transmission; actual transfers spread one directed step and interrupted paths protect the refuge',()=>{
  const c=played();start(c,'entry');const initial=JSON.stringify(world(c));start(c,'source');assert.equal(JSON.stringify(world(c)),initial);assert.throws(()=>advanceSituationThreat(c.state,c.a.campaignId,c.a.id,'time'),/annan utlösare/);
  apply(c,'trace');apply(c,'cut-3');apply(c,'protect');tick(c);assert.equal(world(c).conditions.affected4,false);assert.equal(world(c).conditions.havenSecured,true);assert.equal(world(c).conditions.affected2,true);assert.equal(world(c).conditions.peopleExposed,true);
  assert.doesNotThrow(()=>validateState(c.state));
});

test('stopping the source does not cure existing victims; the ritual and follow-up are real separate acts',()=>{
  const c=played();apply(c,'trace');apply(c,'reach-source');apply(c,'stop-source');assert.equal(world(c).conditions.affected1,true);tick(c);assert.equal(world(c).conditions.affected4,true);assert.equal(world(c).conditions.sourceStopped,true);assert.throws(()=>apply(c,'finish'),/återstår/);
  apply(c,'get-remedy');for(let i=0;i<5;i++)if(world(c).conditions['affected'+i])apply(c,'clean-'+i);apply(c,'protect');apply(c,'finish');assert.equal(world(c).conditions.peopleExposed,false);assert.equal(world(c).conditions.everAffected,true);assert.equal(modularResolution(c.a,world(c)).id,'free-after-loss');assert.doesNotThrow(()=>validateState(JSON.parse(JSON.stringify(c.state))));
});

test('a cured place can be infected again; undo preserves later infection and played consequences are snapshots',()=>{
  const c=played({network:'chain'});apply(c,'trace');tick(c);apply(c,'get-remedy');const outcome=apply(c,'clean-2');assert.equal(world(c).conditions.cleared2,true);tick(c);assert.equal(world(c).conditions.affected2,true);assert.equal(world(c).conditions.cleared2,false);
  const step=c.a.situation.threat.steps[1],snapshot=threatConsequence(c.a,step,world(c));setWorldCondition(c.state,c.a.campaignId,c.a.id,'sourceStopped',true);assert.equal(threatConsequence(c.a,step,world(c)),snapshot);
  start(c,'east');retractSceneOutcome(c.state,c.a.campaignId,c.a.id,c.a.scenes.find(s=>s.key==='east').id,outcome.id);assert.equal(world(c).conditions.affected2,true);assert.equal(outcome.worldChangesRetained,true);
});

test('unaffected places are not described as cured; delayed symptoms stay distinct from the hidden state',()=>{
  const c=played({network:'chain',discovery:'delayed'});start(c);const east=c.a.scenes.find(s=>s.key==='east');assert.doesNotMatch(east.read,/avtryck finns|melodi|barrikad/);assert.match(spreadReading(c.a,east,world(c)),/ännu inte brutit ut/);tick(c);assert.match(spreadReading(c.a,east,world(c)),/fulla verkan kan märkas först/);
});

test('rerolls preserve compatible people, notes and locks, while name fragments remain tied to their actual source',()=>{
  const state=createInitialState();state.draft=make({effect:'memory',carrier:'objects',network:'hub',remedy:'name',actor:'unaware',pressure:'collector'});const d=state.draft,a=d.adventure,people=a.cast.map(x=>x.npcId),oldSource=a.bindings.objects.cause.entityId,oldRemedy=a.bindings.objects.remedy.entityId;
  a.notes='Behåll detta';toggleSituationLock(a,'effect');assert.throws(()=>rerollSituationAdventure(state,a,{keys:['effect']},d),/Lås upp/);
  rerollSituationAdventure(state,a,{values:{carrier:'sound'}},d);assert.deepEqual(a.cast.map(x=>x.npcId),people);assert.notEqual(a.bindings.objects.cause.entityId,oldSource);assert.notEqual(a.bindings.objects.remedy.entityId,oldRemedy);assert.equal(a.bindings.objects.remedy.boundTo,a.bindings.objects.cause.entityId);assert.equal(a.bindings.objects.remedy.trueName,a.bindings.objects.cause.trueName);assert.equal(a.notes,'Behåll detta');assert.doesNotThrow(()=>validateState(state));
  const saved=saveDraft(state,state.activeCampaignId);beginScene(state,saved.campaignId,saved.id,saved.scenes[0].id);const snapshot=JSON.stringify(saved);assert.throws(()=>rerollSituationAdventure(state,saved,{values:{pressure:'guard'}}),/variant/);const copy=rerollSituationAdventure(state,saved,{values:{pressure:'guard'},copy:true});assert.notEqual(copy.id,saved.id);assert.equal(JSON.stringify(saved),snapshot);assert.doesNotThrow(()=>validateState(state));
});

test('new effects and a renamed ritual compose without adding effect-carrier or source-remedy plot tables',()=>{
  const catalog=structuredClone(spreadCatalog),axis=catalog.axes.find(x=>x.key==='effect'),base=axis.options.find(x=>x.id==='memory');axis.options.push({...base,id:'frost',title:'Frosten i hjärtat',label:'Frosten i hjärtat',opening:'Människor [site.entry.at] fryser trots värmen.',symptom:'Rimfrost växer på de drabbades hud.',goal:'Befria de drabbade från frosten',need:'bryta frosten',seen:'Rimfrost växer på en människas hud.'});
  const rituals=catalog.axes.find(x=>x.key==='remedy');rituals.options.push({...rituals.options.find(x=>x.id==='name'),id:'ancestral-name',label:'En återfunnen namnruna'});
  const d=make({catalog,effect:'frost',carrier:'sound',remedy:'ancestral-name'});assert.match(read(d,d.adventure.hook),/Rimfrost|fryser/);assert.equal(d.adventure.bindings.objects.remedy.boundTo,d.adventure.bindings.objects.cause.entityId);assert.ok(checkSpread(d.adventure).passed);assert.doesNotMatch(markup(d),/undefined|\[object\./);
});


test('transmission can recur after the initial three events without rewriting earlier consequences',()=>{
  const c=played({network:'chain'});start(c);tick(c);tick(c);tick(c);const oldEvents=structuredClone(world(c).events);apply(c,'get-remedy');apply(c,'clean-2');assert.equal(world(c).conditions.affected2,false);tick(c);assert.equal(world(c).conditions.affected2,true);assert.deepEqual(world(c).events.slice(0,oldEvents.length),oldEvents);assert.equal(world(c).events.filter(e=>e.kind==='happened').length,4);assert.doesNotThrow(()=>validateState(JSON.parse(JSON.stringify(c.state))));
});
