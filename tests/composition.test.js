import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {defaultCatalog} from '../dist/composition-content.js';
import {dependencyBindings,compositionConfigurations,chooseComposition,satisfies,compositionParts} from '../dist/composition-rules.js';
import {generateSituationAdventure,createInitialState,saveDraft,validateState,beginScene,recordSceneOutcome,advanceSituationThreat,resolveText,rerollSituationAdventure,toggleSituationLock,clone,retractSceneOutcome} from '../dist/model.js';
import {checkSituation} from '../dist/causal-engine.js';
import {modularResolution,threatConsequence} from '../dist/modular-engine.js';
import {causalStoryMarkup,causalSceneSupport,threatsMarkup} from '../dist/causal-view.js';
import {sceneOptionsMarkup} from '../dist/situation-view.js';
import {readingMarkup} from '../dist/modular-view.js';

const make=options=>generateSituationAdventure({engine:3,contentVersion:4,first:'herd',second:'merchant',seed:'composed-proof',...options});
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function played(options={}){const state=createInitialState();state.draft=make(options);return {state,a:saveDraft(state,state.activeCampaignId)};}
function apply(c,id){const p=c.a.situation.approaches.find(x=>x.id===id),scene=c.a.scenes.find(x=>x.key===p.sceneKey);assert.ok(p,id);beginScene(c.state,c.a.campaignId,c.a.id,scene.id);return recordSceneOutcome(c.state,c.a.campaignId,c.a.id,scene.id,{action:p.action,consequence:p.success,kind:'success',applyChanges:true,approachId:id});}
const world=c=>c.state.campaigns[0].session.world;

test('a new activity creates several new coherent pairings from data alone, without a new story or renderer',()=>{
  const extra=JSON.parse(readFileSync(new URL('../examples/activity-theatre.json',import.meta.url),'utf8'));
  assert.ok(!defaultCatalog.activities.some(x=>x.id===extra.id));
  assert.doesNotMatch(JSON.stringify(extra),/clinic|forge|sawmill|ferry|cases|pairings|\[guide\]|\[opponent\]/);
  const catalog=clone(defaultCatalog);catalog.activities.push(extra);
  const partners=[...new Set(dependencyBindings(catalog).filter(x=>x.first===extra.id).map(x=>x.second))];
  assert.ok(partners.length>=3,partners.join(','));
  for(const second of partners){
    const draft=make({catalog,first:extra.id,second}),s=draft.adventure.situation;
    assert.ok(checkSituation(draft.adventure).passed,second);
    assert.match(draft.adventure.hook,/scenutrustningen/);assert.match(s.goal,/teaterscenen/);
    assert.ok(s.synthesis.dependencies.every(d=>satisfies(d.resource,d.need)));
    const state=createInitialState();state.draft=draft;assert.doesNotThrow(()=>validateState(JSON.parse(JSON.stringify(state))));
  }
});

test('the same generic solver changes its results when capacity, mobility, consent or transport mode changes',()=>{
  const cycle=catalog=>dependencyBindings(catalog).some(x=>x.first==='herd'&&x.second==='merchant');
  assert.equal(cycle(defaultCatalog),true);
  for(const mutate of [c=>c.activities.find(x=>x.id==='herd').offers[0].capacity.carry=2,c=>c.activities.find(x=>x.id==='herd').offers[0].mobile=false,c=>c.activities.find(x=>x.id==='merchant').offers[0].consent=false,c=>c.activities.find(x=>x.id==='herd').offers[0].reusable=false,c=>c.activities.find(x=>x.id==='merchant').task.need.modes=['boat']]){
    const catalog=clone(defaultCatalog);mutate(catalog);assert.equal(cycle(catalog),false);
    assert.throws(()=>make({catalog,first:'herd',second:'merchant'}));
  }
  assert.throws(()=>make({first:'herd',second:'herd'}));
  assert.throws(()=>make({first:'herd',second:'clinic'}));
  assert.throws(()=>make({reserve:'barge',passage:'bridge'}));
  assert.throws(()=>make({reserve:'mule',passage:'bridge',obstacle:'driftwood'}));
});

test('a new place property and obstacle compose the requested observation without a new observation renderer',()=>{
  const catalog=clone(defaultCatalog);
  catalog.passages.push({id:'ledge',label:'Stigen ovanför ravinen',modes:['pack'],features:{fence:'säkerhetsstaketet vid ravinen'},tools:'rep och lösa stängselslanor',detour:'Undersök en säkrare stig för packdjur.'});
  catalog.obstacles.push({id:'rockfall',label:'Stenras vid staketet',feature:'fence',cause:'Ett löst block',effect:'har slagit sönder',clear:'Stötta {{feature}} innan {{resource}} förs förbi.',sign:'Träflisor ligger under en färsk brottyta.'});
  const {adventure:a}=make({catalog,reserve:'mule',passage:'ledge',obstacle:'rockfall'});
  assert.match(a.situation.locations.find(x=>x.key==='witness').see,/Hovavtryck lämnar \[site.witness\]/);
  assert.match(a.situation.locations.find(x=>x.key==='source').see,/Ett löst block har slagit sönder säkerhetsstaketet vid ravinen/);
  assert.ok(a.situation.approaches.find(x=>x.id==='clear').action.includes('säkerhetsstaketet vid ravinen'));
});

test('every supported combination binds its evidence, tasks and observation and survives a backup',()=>{
  const base=createInitialState(),rows=compositionConfigurations();assert.ok(rows.length>0);
  for(const [i,row]of rows.entries()){
    const draft=make({...row,length:i%2?'Längre äventyr':'Kort äventyr'}),a=draft.adventure,s=a.situation;
    assert.ok(checkSituation(a).passed,JSON.stringify(row));
    const o={esc,text:(v,plain=false)=>plain?resolveText(v,a,base,draft):esc(resolveText(v,a,base,draft)),btn:()=>'',parts:'',footer:'',party:'Gruppen',displayDate:()=>'',sceneOptions:scene=>sceneOptionsMarkup(a,scene,o)};
    const html=causalStoryMarkup(a,o)+a.scenes.map(scene=>causalSceneSupport(a,scene,o)).join('');
    assert.match(html,/Startläge/);assert.match(html,/Förutsättningar/);
    assert.doesNotMatch(html,/undefined|\{\{|\[site\.|\[guide\]|\[opponent\]|\[witness\]/,JSON.stringify(row));
    const reserve=s.config.catalog.reserves.find(x=>x.id===s.config.reserve),passage=s.config.catalog.passages.find(x=>x.id===s.config.passage),obstacle=s.config.catalog.obstacles.find(x=>x.id===s.config.obstacle);
    assert.equal(s.synthesis.observation.trace,reserve.track);assert.equal(s.synthesis.observation.feature,passage.features[obstacle.feature]);
    assert.ok(s.locations.find(x=>x.key==='source').see.includes(passage.features[obstacle.feature]));
    assert.ok(s.locations.find(x=>x.key==='witness').see.toLowerCase().includes(reserve.track));
    const state=clone(base);state.draft=draft;assert.doesNotThrow(()=>validateState(JSON.parse(JSON.stringify(state))));
  }
});

test('either party can begin; a release creates availability but no completed work',()=>{
  for(const first of ['A','B']){
    const c=played();apply(c,'release'+first);
    assert.equal(world(c).conditions.peopleExposed,true);assert.equal(world(c).conditions.partnerWaiting,true);
    assert.equal(modularResolution(c.a,world(c)),null);
    apply(c,first==='A'?'workB':'workA');
    assert.equal(world(c).conditions.peopleExposed,first==='A');assert.equal(world(c).conditions.partnerWaiting,first==='B');
    apply(c,first==='A'?'workA':'workB');
    assert.equal(modularResolution(c.a,world(c)).id,'complete');assert.doesNotThrow(()=>validateState(c.state));
  }
});

test('work cannot fabricate a missing resource; consumption happens once and rejection is atomic',()=>{
  const c=played({first:'clinic',second:'forge',reserve:'extra_porters',passage:'bridge',obstacle:'gate'});
  const scene=c.a.scenes.find(x=>x.key==='entry');beginScene(c.state,c.a.campaignId,c.a.id,scene.id);
  let before=JSON.stringify(world(c));assert.throws(()=>apply(c,'workA'),/förutsättningar/);assert.equal(JSON.stringify(world(c)),before);
  apply(c,'releaseB');const result=apply(c,'workA');
  assert.equal(world(c).conditions.aStock,false);assert.equal(world(c).conditions.partnerWaiting,true);
  before=JSON.stringify(world(c));assert.throws(()=>apply(c,'workA'));assert.equal(JSON.stringify(world(c)),before);
  retractSceneOutcome(c.state,c.a.campaignId,c.a.id,scene.id,result.id);
  assert.equal(world(c).conditions.aStock,true);assert.equal(world(c).conditions.peopleExposed,true);
});

test('a reserve has its own physical prerequisite and cannot be used twice',()=>{
  const c=played({first:'clinic',second:'forge',reserve:'extra_porters',passage:'yard',obstacle:'rubble'});
  assert.throws(()=>apply(c,'reserveA'));
  apply(c,'clear');assert.equal(world(c).conditions.peopleExposed,true);assert.equal(world(c).conditions.partnerWaiting,true);
  apply(c,'reserveA');assert.equal(world(c).conditions.reserveAvailable,false);assert.equal(world(c).conditions.peopleExposed,false);assert.equal(world(c).conditions.partnerWaiting,true);
  assert.throws(()=>apply(c,'reserveB'));
  apply(c,'workB');assert.equal(modularResolution(c.a,world(c)).id,'complete');
  const scene=c.a.scenes.find(x=>x.key==='source'),html=readingMarkup(c.a,scene,world(c),{text:x=>x});assert.match(html,/kontrollerad väg/);assert.doesNotMatch(html,/har slagit sönder/);
});

test('a boat reserve generates water observations and never offers work it cannot perform',()=>{
  const draft=make({reserve:'barge',passage:'channel',obstacle:'driftwood'}),s=draft.adventure.situation;
  assert.match(s.locations.find(x=>x.key==='witness').see,/Dragmärken vid vattenbrynet/);
  assert.match(s.locations.find(x=>x.key==='source').see,/porten i lastrännan/);
  assert.ok(!s.approaches.some(x=>x.id==='reserveA'));assert.ok(s.approaches.some(x=>x.id==='reserveB'));
});

test('word forms belong to the target component and generated sentences keep their boundaries',()=>{
  const catalog=clone(defaultCatalog),task=catalog.activities.find(x=>x.id==='ferry').task;
  task.params.subject='färjans styranordning';task.params.result='återställd';
  const a=make({catalog,first:'forge',second:'ferry'}).adventure;
  assert.match(a.situation.goal,/styranordning är återställd/);
  assert.match(a.scenes[0].read,/\. På arbetsytan finns/);
  assert.doesNotMatch(a.scenes[0].read,/\. förberedda/);
});

test('the clock keeps running after the circular wait breaks and preserves each completed result independently',()=>{
  const c=played();apply(c,'releaseA');apply(c,'workB');
  assert.equal(world(c).conditions.pressureActive,false);
  for(const step of c.a.situation.threat.steps)advanceSituationThreat(c.state,c.a.campaignId,c.a.id,step.trigger);
  const step=c.a.situation.threat.steps.at(-1),snapshot=world(c).events.at(-1).consequence;
  assert.equal(world(c).steps[step.id],'happened');assert.match(snapshot,/Djur som ännu/);assert.match(snapshot,/Livsmedelslasten har nått/);assert.doesNotMatch(snapshot,/Den last som ännu/);
  world(c).conditions.partnerWaiting=true;assert.equal(threatConsequence(c.a,step,world(c)),snapshot);
  const opts={esc,text:v=>v,btn:()=>'',displayDate:()=>'',world:world(c)};
  assert.match(threatsMarkup(c.a,opts),/Återstående mål/);
});

test('rerolling an independent activity rebuilds actual relationships and preserves a locked activity and old editions',()=>{
  const state=createInitialState();state.draft=make({first:'forge',second:'clinic',reserve:'extra_porters',passage:'bridge',obstacle:'gate'});
  const draft=state.draft,a=draft.adventure,cast=a.cast.map(x=>x.npcId),old=generateSituationAdventure({engine:3,contentVersion:3,story:'dependency',skin:'goats',seed:'old'}),snapshot=JSON.stringify(old);
  toggleSituationLock(a,'first');rerollSituationAdventure(state,a,{values:{second:'sawmill'}},draft);
  assert.equal(a.situation.config.first,'forge');assert.equal(a.situation.config.second,'sawmill');
  assert.deepEqual(a.cast.map(x=>x.npcId),cast);assert.match(a.hook,/drivverk/);assert.doesNotMatch(a.hook,/febersjuka|läkemedel/);
  assert.equal(JSON.stringify(old),snapshot);assert.ok(checkSituation(old.adventure).passed);assert.doesNotThrow(()=>validateState(state));
  assert.equal(compositionParts(a).find(x=>x.key==='first').locked,true);
});

test('snapshots reproduce with seeds, reject altered links and keep injected text escaped',()=>{
  const a=make(),b=make();assert.deepEqual(a.adventure.situation,b.adventure.situation);assert.deepEqual(a.npcs.map(x=>x.name),b.npcs.map(x=>x.name));
  for(const mutate of [s=>s.synthesis.dependencies[0].resource.capacity.handling=99,s=>s.approaches.find(x=>x.id==='workA').requires={},s=>s.goal='another goal',s=>s.synthesis.observation.feature='a missing feature']){const bad=clone(a.adventure);mutate(bad.situation);assert.equal(checkSituation(bad).passed,false);}
  const catalog=clone(defaultCatalog);catalog.activities.find(x=>x.id==='herd').task.params.subject='<img src=x onerror=alert(1)>';
  const draft=make({catalog}),state=createInitialState(),o={esc,text:v=>esc(resolveText(v,draft.adventure,state,draft)),btn:()=>'',parts:'',footer:'',party:'Gruppen',displayDate:()=>'',sceneOptions:()=>''};
  const html=causalStoryMarkup(draft.adventure,o);assert.ok(html.includes('&lt;img'));assert.ok(!html.includes('<img'));
  const bad=clone(defaultCatalog);bad.activities[0].cases={merchant:{}};assert.throws(()=>chooseComposition({catalog:bad}));
});
