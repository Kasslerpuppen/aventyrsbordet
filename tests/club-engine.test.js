import test from 'node:test';
import assert from 'node:assert/strict';
import {conflictPatterns,playStructures,focusProfiles,modularConfigurations,chooseModularConfiguration,compileModularSituation,modularResolution,modularParts} from '../dist/modular-engine.js';
import {generateSituationAdventure,createInitialState,saveDraft,validateState,clone,resolveText,beginScene,recordSceneOutcome,advanceSituationThreat,rerollSituationAdventure,toggleSituationLock} from '../dist/model.js';
import {checkSituation,newWorldState} from '../dist/causal-engine.js';
import {causalStoryMarkup,causalSceneSupport} from '../dist/causal-view.js';
import {sceneOptionsMarkup} from '../dist/situation-view.js';

const make=(options={},history=[])=>generateSituationAdventure({engine:3,contentVersion:2,...options},history);
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function played(options={}){const state=createInitialState();state.draft=make({seed:'club-play',pattern:'pursuit',structure:'open',focus:'chart',...options});const a=saveDraft(state,state.activeCampaignId);return {state,a,campaignId:state.activeCampaignId};}
function apply(c,id){const p=c.a.situation.approaches.find(x=>x.id===id);assert.ok(p,id);const scene=c.a.scenes.find(x=>x.key===p.sceneKey);beginScene(c.state,c.campaignId,c.a.id,scene.id);return recordSceneOutcome(c.state,c.campaignId,c.a.id,scene.id,{action:p.action,consequence:p.success,kind:'success',applyChanges:true,approachId:id});}

test('five relationships, five structures and five functional focuses admit 86 coherent combinations and reject the others',()=>{
  assert.equal(conflictPatterns.length,5);assert.equal(playStructures.length,5);assert.equal(focusProfiles.length,5);
  const rows=modularConfigurations();assert.equal(rows.length,86);
  for(const pattern of conflictPatterns)for(const structure of playStructures)for(const focus of focusProfiles){
    const options={pattern:pattern.id,structure:structure.id,focus:focus.id,seed:'contract'};
    if(rows.some(row=>row.pattern===pattern.id&&row.structure===structure.id&&row.focus===focus.id))assert.doesNotThrow(()=>compileModularSituation(chooseModularConfiguration(options)));
    else assert.throws(()=>chooseModularConfiguration(options));
  }
  assert.ok(!rows.some(row=>row.pattern==='missing'&&row.focus==='bridge'));
  assert.ok(rows.filter(row=>row.structure==='defense').every(row=>['pursuit','accusation'].includes(row.pattern)));
  assert.ok(rows.filter(row=>row.structure==='investigation').every(row=>['missing','accusation'].includes(row.pattern)));
});

test('all current combinations and lengths render bound people, places, effects and independent evidence and survive a backup',()=>{
  const base=createInitialState();
  for(const row of modularConfigurations())for(const length of ['Kort äventyr','Längre äventyr']){
    const draft=make({...row,length,seed:'<club-check>'}),a=draft.adventure;
    assert.equal(a.situation.contentVersion,2);assert.ok(checkSituation(a).passed,JSON.stringify(row));
    const o={esc,text:(value,plain=false)=>plain?resolveText(value,a,base,draft):esc(resolveText(value,a,base,draft)),btn:()=>'',parts:'',footer:'',party:'Gruppen',displayDate:()=>'',sceneOptions:scene=>sceneOptionsMarkup(a,scene,o)};
    const html=causalStoryMarkup(a,o)+a.scenes.map(scene=>causalSceneSupport(a,scene,o)).join('');
    assert.doesNotMatch(html,/undefined|\[site\.|\[guide\]|\[opponent\]|\[witness\]/,JSON.stringify(row));
    assert.ok(html.includes('&lt;club-check&gt;'));
    assert.notEqual(a.hook,a.scenes[0].read);
    const state=clone(base);state.draft=draft;assert.doesNotThrow(()=>validateState(state),JSON.stringify(row));
    assert.equal(newWorldState(a).conditions.needSecured,false);
    if(row.structure==='split')assert.equal(a.situation.structure.coordination.length,2);
    if(row.structure==='defense')assert.ok(a.situation.structure.holdUntil&&a.situation.structure.priorities.length===3);
    if(row.pattern==='accusation')assert.ok(a.situation.facts.some(f=>f.id==='truth'));
  }
});

test('a missing person is absent from the last known place and has an independent discoverable refuge',()=>{
  const c=played({pattern:'missing',structure:'investigation',focus:'lockkeeper'}),s=c.a.situation;
  assert.equal(s.focusKey,'refuge');assert.ok(s.facts.some(f=>f.id==='where'));
  assert.equal(new Set(s.clues.filter(clue=>clue.factId==='where').map(clue=>clue.locationKey)).size,3);
  assert.ok(s.edges.filter(edge=>edge.to==='refuge'||edge.from==='refuge').every(edge=>edge.requiresFacts.includes('where')));
  const source=c.a.scenes.find(scene=>scene.key==='source'),refuge=c.a.scenes.find(scene=>scene.key==='refuge'),npcId=c.a.cast.find(slot=>slot.key==='witness').npcId;
  beginScene(c.state,c.campaignId,c.a.id,source.id);
  assert.equal(c.state.npcs.find(n=>n.id===npcId).memories.length,0);
  beginScene(c.state,c.campaignId,c.a.id,refuge.id);
  assert.equal(c.state.npcs.find(n=>n.id===npcId).memories.length,1);
  apply(c,'locate');
  const world=c.state.campaigns[0].session.world;
  assert.equal(world.conditions.controlHeld,false);assert.equal(world.conditions.peopleExposed,true);
  assert.equal(modularResolution(c.a,world),null);
  assert.equal(advanceSituationThreat(c.state,c.campaignId,c.a.id,'plan'),'averted');
  assert.doesNotThrow(()=>validateState(c.state));
});

test('refuting an accusation stops its sanction without fabricating help for the people who need it',()=>{
  const c=played({pattern:'accusation',structure:'investigation',focus:'bridge'});
  assert.match(c.a.situation.facts.find(f=>f.id==='truth').text,/överlastad vagn/);
  apply(c,'prove');const world=c.state.campaigns[0].session.world;
  assert.equal(world.conditions.pressureActive,false);assert.equal(world.conditions.peopleExposed,true);
  assert.equal(modularResolution(c.a,world),null);
  assert.equal(advanceSituationThreat(c.state,c.campaignId,c.a.id,'plan'),'averted');
  assert.doesNotThrow(()=>validateState(c.state));
});

test('reciprocal dependency is expressed through actual resources and separate simultaneous work sites',()=>{
  const c=played({pattern:'dependency',structure:'split',focus:'bridge'}),s=c.a.situation;
  assert.match(s.cause.origin,/Båda väntar/);assert.doesNotMatch(s.cause.origin,/evakueringskolonn|patrullen|uppbådet/i);
  assert.ok(s.structure.coordination.some(item=>item.siteKey==='secondary'));
  assert.ok(s.structure.coordination.some(item=>item.siteKey===s.focusKey));
  apply(c,'interrupt');const world=c.state.campaigns[0].session.world;
  assert.equal(world.conditions.peopleExposed,true);assert.equal(world.conditions.pressureActive,false);
  assert.equal(s.threat.steps[0].actorKey,'guide');
  assert.doesNotThrow(()=>validateState(c.state));
});

test('verified information can survive the original while boats still require actual help',()=>{
  const c=played({focus:'chart'});apply(c,'verify');let world=c.state.campaigns[0].session.world;
  assert.equal(world.conditions.needSecured,true);assert.equal(world.conditions.peopleExposed,true);
  assert.equal(world.conditions.controlHeld,true);assert.equal(modularResolution(c.a,world),null);
  apply(c,'copy');world=c.state.campaigns[0].session.world;
  assert.equal(world.conditions.peopleExposed,false);assert.equal(world.conditions.controlHeld,true);
  assert.equal(modularResolution(c.a,world).id,'secured');
  for(let i=0;i<3;i++)assert.equal(advanceSituationThreat(c.state,c.campaignId,c.a.id,'plan'),'happened');
  assert.equal(modularResolution(c.a,world).id,'secured');
  assert.match(world.events.at(-1).consequence,/kontrollerade kartkopior/);
  assert.doesNotThrow(()=>validateState(c.state));
  const bad=clone(c.state);delete bad.campaigns[0].session.world.conditions.needSecured;assert.throws(()=>validateState(bad));
});

test('a collective can commit to separate deliveries without treating its spokesperson as all participants',()=>{
  const c=played({focus:'couriers',structure:'split'}),s=c.a.situation;
  assert.ok(s.focus.capabilities.includes('canSplit'));
  assert.match(s.actors.find(actor=>actor.key==='witness').limit,/varje deltagares faktiska åtagande/);
  const divide=s.approaches.find(plan=>plan.id==='divide');
  assert.match(divide.action,/varje kurir.*mottagare.*leveransbekräftelser/);
  apply(c,'divide');const world=c.state.campaigns[0].session.world;
  assert.equal(world.conditions.peopleExposed,false);assert.equal(world.conditions.pressureActive,true);
  assert.equal(modularResolution(c.a,world).id,'partial');
  assert.doesNotThrow(()=>validateState(c.state));
});

test('compatibility applies to manual choices and joint rerolls, preserving a locked focus and an earlier edition',()=>{
  const state=createInitialState();state.draft=make({seed:'current',pattern:'pursuit',structure:'defense',focus:'bridge'});
  const a=state.draft.adventure,before=JSON.stringify(a);
  assert.equal(modularParts(a).find(p=>p.key==='pattern').options.find(x=>x.id==='missing').compatible,false);
  assert.throws(()=>rerollSituationAdventure(state,a,{values:{pattern:'missing'}},state.draft));assert.equal(JSON.stringify(a),before);
  toggleSituationLock(a,'focus');rerollSituationAdventure(state,a,{keys:['pattern','structure']},state.draft);
  assert.equal(a.situation.config.focus,'bridge');assert.ok(checkSituation(a).passed);
  state.draft=generateSituationAdventure({engine:3,contentVersion:1,seed:'earlier',pattern:'access',structure:'open',focus:'medicine'});
  const old=state.draft.adventure;rerollSituationAdventure(state,old,{values:{structure:'race'}},state.draft);
  assert.equal(old.situation.contentVersion,1);assert.equal(Object.keys(old.situation.initialConditions).length,3);
  assert.ok(checkSituation(old).passed);assert.doesNotThrow(()=>validateState(state));
});

test('seeded and unseeded choices retain their contracts; color changes do not inflate structural counts',()=>{
  const options={seed:'new-world',pattern:'missing',structure:'investigation',focus:'chart'};
  const first=make(options),second=make(options,[first.adventure.situation.fingerprint]);
  assert.deepEqual(first.adventure.situation,second.adventure.situation);assert.deepEqual(first.npcs.map(n=>n.name),second.npcs.map(n=>n.name));
  const color=make({...options,terrain:'Kust',theme:'Intrig'});assert.equal(first.adventure.situation.fingerprint,color.adventure.situation.fingerprint);
  const history=[];for(let i=0;i<30;i++){const a=make({},history).adventure;assert.ok(!history.includes(a.situation.fingerprint));history.push(a.situation.fingerprint);}
  assert.equal(new Set(history).size,30);
});

test('new relationships keep their own motives and physical locations when focus methods are rebound',()=>{
  for(const row of modularConfigurations().filter(row=>['missing','dependency'].includes(row.pattern))){
    const a=make({...row,seed:'contextual-methods'}).adventure,s=a.situation;
    assert.doesNotMatch(a.hook,/Följ vittnesuppgifter|Två förberedelser behöver|Flera insatser kan/);
    assert.notEqual(s.cause.whyNow,s.structure.details[0][1]);
    if(row.pattern==='missing'&&row.focus==='lockkeeper'){
      assert.match(s.locations.find(site=>site.key==='refuge').see,/båthuset/);
      assert.doesNotMatch(s.locations.find(site=>site.key==='refuge').see,/står vid slussens manöverhus/);
      const help=s.approaches.find(plan=>plan.id==='consent');
      assert.match(help.action,/\[site.refuge\].*tillbaka till \[site.source\]/);
      assert.doesNotMatch(help.success,/motpartens hot|ursprungliga ingripande/);
    }
    if(row.pattern==='dependency')for(const plan of s.approaches.filter(plan=>['carry','consent','teach','assemble','divide','copy'].includes(plan.id))){
      assert.doesNotMatch(plan.success,/motparten planerade sitt ingripande|motpartens hot|ursprungliga ingripande/i);
      assert.equal(plan.effects.controlHeld,undefined);
    }
    if(row.structure==='investigation'){
      assert.ok(s.structure.hypothesis.finding);
      assert.ok(s.approaches.some(plan=>plan.id==='testTrail'&&plan.siteKeys.includes('trail')));
      assert.equal(s.locations.find(site=>site.key==='trail').gain,s.structure.hypothesis.finding);
    }
  }
});
