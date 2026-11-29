import test from 'node:test';
import assert from 'node:assert/strict';
import {causes,situationTypes,pressures,relations,costs,chooseConfiguration,compileSituation,checkSituation,reachSituation,seededRandom,newWorldState,threatEligibility,validateWorldState,supportsType} from '../dist/causal-engine.js';
import {syncAdventureParty,generateSituationAdventure,rerollSituationAdventure,toggleSituationLock,rememberSituation,createInitialState,saveDraft,validateState,resolveText,beginScene,setWorldCondition,advanceSituationThreat,recordSceneOutcome,editScene,clone} from '../dist/model.js';
import {situationPaths,situationApproaches} from '../dist/situation.js';
import {causalStoryMarkup,causalSceneSupport,threatsMarkup,locationNetwork} from '../dist/causal-view.js';

test('all supported cause/type/pressure/relation/cost/length combinations form valid playable situations',()=>{
  let count=0;
  for(const cause of causes)for(const type of situationTypes)for(const pressure of pressures)for(const relation of relations)for(const cost of costs)for(const length of ['Kort äventyr','Längre äventyr']){
    if(!supportsType(cause.id,type))continue;
    const config=chooseConfiguration({seed:'exhaustive',cause:cause.id,type,pressure:pressure.id,relation:relation.id,cost:cost.id,length});
    const a=compileSituation(config),s=a.situation;
    assert.ok(checkSituation(a).passed,JSON.stringify(config));
    assert.equal(s.cause.origin,cause.cause);assert.deepEqual(s.facts.map(f=>f.text),cause.facts.map(f=>f.text));
    assert.equal(reachSituation(s).locations.size,a.scenes.length);
    for(const scene of a.scenes)assert.ok(situationPaths(a,scene).length>=2);
    assert.equal(situationApproaches(a).length,3);
    assert.ok(s.threat.steps.every(step=>step.trigger===pressure.id));
    count++;
  }
  assert.equal(count,causes.reduce((sum,c)=>sum+situationTypes.filter(t=>supportsType(c.id,t)).length,0)*pressures.length*relations.length*costs.length*2);
});

test('a seed reproduces configuration, prose, people and place names without reusing entity IDs',()=>{
  const opts={seed:'Skymning-42',type:'Kupp',terrain:'Kust',strengths:['Smygande','Hantverk']};
  const one=generateSituationAdventure(opts),two=generateSituationAdventure(opts,['water|Mysterium|time|mutual|time']);
  assert.deepEqual(one.adventure.situation,two.adventure.situation);
  for(const k of ['title','hook','secret','stakes','reward'])assert.equal(one.adventure[k],two.adventure[k]);
  assert.deepEqual(one.npcs.map(n=>[n.name,n.appearance,n.voice]),two.npcs.map(n=>[n.name,n.appearance,n.voice]));
  assert.deepEqual(one.places.map(p=>p.name),two.places.map(p=>p.name));
  assert.notEqual(one.adventure.id,two.adventure.id);assert.notEqual(one.npcs[0].id,two.npcs[0].id);
  assert.throws(()=>chooseConfiguration({seed:' '.repeat(2)}));assert.throws(()=>chooseConfiguration({type:'Slutstrid'}));assert.throws(()=>chooseConfiguration({strengths:['Okänd']}));
});

test('types change topology and the preparation contract, while tone and danger affect play guidance',()=>{
  const adventures=situationTypes.map(type=>generateSituationAdventure({seed:'types',cause:'bell',type}).adventure);
  const graphs=adventures.map(a=>a.situation.edges.map(e=>[e.from,e.to].sort().join('-')).sort().join('|'));
  assert.equal(new Set(graphs).size,situationTypes.length);
  assert.match(adventures[0].situation.structure.label,/undersökningsspår/);
  assert.match(adventures[1].situation.structure.details.map(x=>x.join(' ')).join(' '),/Vaktens rutin|Vägen ut/);
  assert.match(adventures[2].situation.goal,/väktare/);assert.equal(adventures[2].situation.focusKey,'source');
  const low=generateSituationAdventure({seed:'frames',danger:'Låg',theme:'Hjältedåd'}).adventure;
  const high=generateSituationAdventure({seed:'frames',danger:'Hög',theme:'Intrig'}).adventure;
  assert.match(low.scenes[0].challenge,/innan någon skadas/);assert.match(high.scenes[0].challenge,/livsfaran/);assert.notEqual(low.scenes[0].challenge,high.scenes[0].challenge);
});

test('quality rejects inaccessible facts, shared clue bottlenecks, invalid references and contradictory cause data',()=>{
  const base=generateSituationAdventure({seed:'quality',type:'Mysterium'}).adventure;
  const mutate=fn=>{const a=clone(base);fn(a,a.situation);assert.equal(checkSituation(a).passed,false);};
  mutate((a,s)=>{s.edges=s.edges.filter(e=>![e.from,e.to].includes('source'));});
  mutate((a,s)=>{for(const clue of s.clues.filter(c=>c.factId==='remedy'))clue.requiresFacts=['remedy'];});
  mutate((a,s)=>{for(const clue of s.clues)clue.locationKey='entry';});
  mutate((a,s)=>{s.cause.origin='En oförenlig orsak.';});
  mutate((a,s)=>{s.clues[0].factId='missing';});
  mutate((a,s)=>{s.edges[0].to='missing';});
  mutate(a=>{a.scenes[1].key=a.scenes[0].key;});
  mutate((a,s)=>{s.approaches[0].sceneKey='missing';});
  mutate((a,s)=>{s.threat.steps[0].requires=['unknown'];});
  mutate((a,s)=>{s.structure.details=null;});
});

test('locks protect selections, dependent facts rebuild, and linked cards retain their identity until the cause changes',()=>{
  const state=createInitialState();state.draft=generateSituationAdventure({seed:'locks',cause:'water',type:'Mysterium'});
  const draft=state.draft,a=draft.adventure,cast=clone(a.cast),ids=a.scenes.map(s=>s.id),places=a.scenes.map(s=>s.placeId);
  toggleSituationLock(a,'cause');toggleSituationLock(a,'type');
  const before=clone(state);assert.throws(()=>rerollSituationAdventure(state,a,{keys:['cause']},draft),/Lås upp/);assert.deepEqual(state,before);
  rerollSituationAdventure(state,a,{keys:['pressure','relation']},draft);
  assert.equal(a.situation.config.cause,'water');assert.equal(a.type,'Mysterium');assert.deepEqual(a.cast,cast);assert.deepEqual(a.scenes.map(s=>s.id),ids);assert.deepEqual(a.scenes.map(s=>s.placeId),places);
  assert.notEqual(a.situation.config.pressure,before.draft.adventure.situation.config.pressure);
  assert.ok(checkSituation(a).passed);assert.doesNotThrow(()=>validateState(state));
  toggleSituationLock(a,'cause');rerollSituationAdventure(state,a,{values:{cause:'grain'}},draft);
  assert.equal(a.situation.cause.id,'grain');assert.match(a.hook,/drivaxel/);assert.doesNotMatch(a.hook,/cistern/);
  assert.ok(a.scenes.every(s=>!places.includes(s.placeId)));assert.deepEqual(a.cast.map(x=>x.npcId),cast.map(x=>x.npcId));
  assert.deepEqual(a.scenes.map(s=>s.id),ids);assert.equal(a.situation.revision,3);
  saveDraft(state,state.activeCampaignId);assert.doesNotThrow(()=>validateState(state));
});

test('a changed saved cause creates new place cards without changing shared originals, and authored fields survive',()=>{
  const state=createInitialState();state.draft=generateSituationAdventure({seed:'shared',cause:'water'});
  const a=saveDraft(state,state.activeCampaignId),oldCards=clone(state.places),scene=a.scenes[0];
  editScene(state,a,scene.id,{...scene,read:'Min egen uppläsning.',npcSlots:scene.npcSlots,placeId:scene.placeId});
  a.authoredOverview=['title'];a.title='Min titel';a.notes='Mitt löfte.';
  const b=rerollSituationAdventure(state,a,{values:{cause:'bell'},copy:true});
  assert.notEqual(a.id,b.id);assert.equal(a.situation.cause.id,'water');assert.equal(b.situation.cause.id,'bell');
  assert.equal(b.scenes[0].read,'Min egen uppläsning.');assert.equal(b.notes,'Mitt löfte.');assert.match(b.title,/Min titel/);
  for(const old of oldCards)assert.deepEqual(state.places.find(p=>p.id===old.id),old);
  assert.doesNotThrow(()=>validateState(state));
});

test('generation history is bounded and persisted, and prefers unused combinations over recent exact repeats',()=>{
  const state=createInitialState();
  for(let i=0;i<60;i++){
    const draft=generateSituationAdventure({},state.recentSituations);
    assert.ok(!state.recentSituations.includes(draft.adventure.situation.fingerprint));
    rememberSituation(state,draft.adventure);
  }
  assert.equal(state.recentSituations.length,30);assert.deepEqual(validateState(state).recentSituations,state.recentSituations);
  const old=clone(state);delete old.recentSituations;assert.deepEqual(validateState(old).recentSituations,[]);
});

test('narrow constraints reuse the least recent combination only after all legal choices have been used',()=>{
  const options={cause:'bell',type:'Kupp',pressure:'time',relation:'ally'},history=[];
  for(let i=0;i<3;i++){const draft=generateSituationAdventure(options,history);const fp=draft.adventure.situation.fingerprint;assert.ok(!history.includes(fp));history.push(fp);}
  const repeated=generateSituationAdventure(options,history).adventure;
  assert.equal(repeated.situation.fingerprint,history[0]);assert.ok(checkSituation(repeated).passed);
  assert.match(checkSituation(repeated).checks.at(-1).detail,/Alle|Alla kombinationer/);
});

test('world changes require an actual session, follow triggers and causal conditions, and do not confuse rescue with resource access',()=>{
  const state=createInitialState(),cid=state.activeCampaignId;
  state.draft=generateSituationAdventure({seed:'world',cause:'water',type:'Räddning',pressure:'time'});
  const a=saveDraft(state,cid),c=state.campaigns[0],before=clone(state.npcs);
  assert.throws(()=>setWorldCondition(state,cid,a.id,'peopleExposed',false),/Starta/);
  assert.throws(()=>advanceSituationThreat(state,cid,a.id,'time'),/Starta/);assert.deepEqual(state.npcs,before);
  beginScene(state,cid,a.id,a.scenes[0].id);const world=c.session.world;
  setWorldCondition(state,cid,a.id,'peopleExposed',false);
  assert.equal(threatEligibility(a,world).blocked.length,0);assert.throws(()=>advanceSituationThreat(state,cid,a.id,'supply'),/annan utlösare/);
  assert.equal(advanceSituationThreat(state,cid,a.id,'time'),'happened');
  setWorldCondition(state,cid,a.id,'controlHeld',false);
  assert.equal(advanceSituationThreat(state,cid,a.id,'time'),'averted');assert.equal(advanceSituationThreat(state,cid,a.id,'time'),'averted');
  assert.throws(()=>advanceSituationThreat(state,cid,a.id,'time'),/Alla hotsteg/);
  assert.ok(validateWorldState(world,a));assert.equal(world.events.filter(e=>e.kind==='averted').length,2);
  assert.deepEqual(validateState(state).campaigns[0].session.world,world);
  const frozen=clone(world);c.session.endedAt=new Date().toISOString();
  assert.throws(()=>setWorldCondition(state,cid,a.id,'pressureActive',false));
  beginScene(state,cid,a.id,a.scenes[0].id);assert.deepEqual(c.sessions.at(-1).world,frozen);assert.deepEqual(c.session.world,newWorldState(a));
});

test('played variants have fresh place links and a fresh world; real outcomes remain frozen on the original',()=>{
  const state=createInitialState(),cid=state.activeCampaignId;state.draft=generateSituationAdventure({seed:'variant'});
  const a=saveDraft(state,cid),scene=a.scenes[0];beginScene(state,cid,a.id,scene.id);
  setWorldCondition(state,cid,a.id,'pressureActive',false);advanceSituationThreat(state,cid,a.id,a.situation.config.pressure);
  recordSceneOutcome(state,cid,a.id,scene.id,{action:'Vi hjälpte till.',consequence:'Ett riktigt löfte gavs.'});
  const before=clone(state.campaigns[0].session);assert.throws(()=>rerollSituationAdventure(state,a,{keys:['type']}),/variant/);
  const b=rerollSituationAdventure(state,a,{keys:['type'],copy:true});
  assert.deepEqual(state.campaigns[0].session,before);assert.ok(b.scenes.every(s=>!s.sessionNotes&&!s.done));
  for(const site of b.scenes)assert.ok(situationPaths(b,site).every(p=>b.scenes.some(s=>s.id===p.sceneId)));
  beginScene(state,cid,b.id,b.scenes[0].id);assert.deepEqual(state.campaigns[0].sessions.at(-1),{...before,endedAt:state.campaigns[0].sessions.at(-1).endedAt});
  assert.deepEqual(state.campaigns[0].session.world,newWorldState(b));assert.doesNotThrow(()=>validateState(state));
});

test('backups reject malformed causal data and out-of-order or stale world states',()=>{
  const state=createInitialState();state.draft=generateSituationAdventure({seed:'backup'});const a=saveDraft(state,state.activeCampaignId);
  beginScene(state,state.activeCampaignId,a.id,a.scenes[0].id);
  for(const mutate of [s=>s.adventures.at(-1).situation.locations[0].gain=null,s=>s.adventures.at(-1).situation.clues[0].requiresFacts=['missing'],s=>s.campaigns[0].session.world.revision++,s=>s.campaigns[0].session.world.steps['threat-2']='happened',s=>s.campaigns[0].session.world.conditions.peopleExposed='no']){
    const bad=clone(state);mutate(bad);assert.throws(()=>validateState(bad));
  }
  assert.deepEqual(validateState(JSON.parse(JSON.stringify(state))),state);
});

test('earlier v2 drafts acquire only missing derived metadata while their identities and text remain intact',()=>{
  const state=createInitialState();state.draft=generateSituationAdventure({seed:'earlier-v2'});
  syncAdventureParty(state,state.draft.adventure,state.activeCampaignId);
  const original=clone(state.draft),s=state.draft.adventure.situation;
  delete s.generation;delete s.threat.exposure;for(const site of s.locations)delete site.change;
  const restored=validateState(state);
  assert.deepEqual(restored.draft,original);
  restored.draft.adventure.situation.cause.origin='Ett motsägande påstående.';
  assert.throws(()=>validateState(restored));
});

test('views bind current entities, escape imports and seeds, and never create memories while showing a preparation',()=>{
  const state=createInitialState(),draft=generateSituationAdventure({seed:'<img src=x onerror=alert(1)>',cause:'bridge',type:'Kupp'}),a=draft.adventure;
  draft.npcs[0].name='<script>bad()</script>';draft.places[0].name='Mitt återkommande färjeläge';
  const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const options={text:(value,plain=false)=>plain?resolveText(value,a,state,draft):esc(resolveText(value,a,state,draft)),esc,btn:()=>'',parts:'',footer:'',party:'Grupp',displayDate:()=>'',sceneOptions:()=>''};
  const before=clone(draft),html=causalStoryMarkup(a,options)+causalSceneSupport(a,a.scenes[0],options)+threatsMarkup(a,{...options,play:true});
  assert.match(html,/Mitt återkommande färjeläge/);assert.match(html,/&lt;img/);assert.match(html,/&lt;script/);assert.doesNotMatch(html,/<script|<img|\[site\.|\[guide\]|undefined/);
  assert.deepEqual(draft,before);assert.ok(draft.npcs.every(n=>n.memories.length===0));
  assert.match(locationNetwork(a,options),/href="#scene-/);
});
