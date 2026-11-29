import test from 'node:test';
import assert from 'node:assert/strict';
import {createInitialState,generateAdventure,saveDraft,beginScene,recordSceneOutcome,retractSceneOutcome,rerollAdventureParts,resolveText,validateState,clone,storyFrames} from '../dist/model.js';
import {objectiveProfiles} from '../dist/flavour.js';
import {situationPaths,situationApproaches,situationCondition} from '../dist/situation.js';
import {sceneOptionsMarkup,outcomesMarkup} from '../dist/situation-view.js';
const setup=(options={})=>{const state=createInitialState();state.draft=generateAdventure(options);return {state,a:saveDraft(state,state.activeCampaignId),c:state.campaigns[0]};};
const saved=state=>validateState(JSON.parse(JSON.stringify(state)));
const esc=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

test('new adventures use task contracts independently of legacy plot prose',()=>{
  const frame=storyFrames.find(f=>f.key==='escape'),before={hook:frame.hook,final:frame.final};
  try{frame.hook='OLD PLOT OPENING';frame.final='OLD REQUIRED ENDING';const {adventure:a}=generateAdventure({storyKey:'escape'});assert.equal(a.situation.objective,'evacuate-people');assert.doesNotMatch(JSON.stringify(a),/OLD PLOT/);assert.ok(!('final' in objectiveProfiles.find(p=>p.key==='escape')));}
  finally{Object.assign(frame,before);}
});
test('every supported target and method has connected alternative paths with resolved context',()=>{
  const state=createInitialState();
  for(const profile of objectiveProfiles)for(const target of profile.axes.target.options)for(const method of profile.axes.method.options){
    const values={target:target.id,method:method.id,...(['escape','restore'].includes(profile.key)?{threat:'warband'}:{})};
    if(method.blocksTargets?.includes(target.id))continue;
    for(const length of ['Kort äventyr','Längre äventyr']){
      const draft=generateAdventure({storyKey:profile.key,flavourValues:values,length}),a=draft.adventure,entry=a.scenes.find(s=>s.kind==='entry'),lead=a.scenes.find(s=>s.kind==='lead'),focus=a.scenes.find(s=>s.kind==='focus');
      const first=situationPaths(a,entry);assert.ok(first.some(p=>p.sceneId===lead.id));assert.ok(first.some(p=>p.sceneId!==lead.id));
      const pending=[entry.id],visited=new Set();
      while(pending.length){const id=pending.pop();if(visited.has(id))continue;visited.add(id);const scene=a.scenes.find(s=>s.id===id);for(const path of situationPaths(a,scene)){assert.ok(a.scenes.some(s=>s.id===path.sceneId));assert.notEqual(path.sceneId,id);pending.push(path.sceneId);}}
      assert.equal(visited.size,a.scenes.length);
      // A direct contact must be playable without traversing the evidence/route node.
      const withoutLead=[entry.id],seen=new Set();while(withoutLead.length){const id=withoutLead.pop();if(seen.has(id)||id===lead.id)continue;seen.add(id);withoutLead.push(...situationPaths(a,a.scenes.find(s=>s.id===id)).map(p=>p.sceneId));}assert.ok(seen.has(focus.id));
      const prose=[situationCondition(a),...a.scenes.flatMap(s=>situationPaths(a,s).flatMap(p=>[p.label,p.action,p.gain,p.risk])),...situationApproaches(a).flatMap(p=>[p.action,p.success,p.cost,p.setback])].map(s=>resolveText(s,a,state,draft)).join('\n');
      assert.doesNotMatch(prose,/\[(?:ctx|fl)\.|\[(?:guide|witness|opponent|place)/);
    }
  }
});
test('places and paths use scene identities rather than their display order',()=>{
  const {state,a}=setup({storyKey:'claims',length:'Längre äventyr'}),entry=a.scenes.find(s=>s.kind==='entry'),focus=a.scenes.find(s=>s.kind==='focus');
  const placeNames=resolveText('[placeStart] [placeEnd]',a,state),paths=Object.fromEntries(a.scenes.map(s=>[s.id,situationPaths(a,s)]));
  a.scenes.reverse();assert.equal(resolveText('[placeStart] [placeEnd]',a,state),placeNames);
  for(const scene of a.scenes)assert.deepEqual(situationPaths(a,scene),paths[scene.id]);
  assert.equal(a.scenes.find(s=>s.kind==='help').placeId,entry.placeId);assert.equal(a.scenes.find(s=>s.kind==='terms').placeId,focus.placeId);assert.doesNotThrow(()=>saved(state));
});
test('rerolls and NPC or place renames propagate into paths without stale links',()=>{
  const {state,a}=setup({storyKey:'escape',flavourValues:{target:'travelers',threat:'flood',method:'machinery'}}),beforeIds=a.scenes.map(s=>s.id);
  rerollAdventureParts(state,a,{flavourValues:{target:'orc-diplomat',threat:'volcano',method:'mountain-pass'}});
  state.npcs.find(n=>n.id===a.cast[1].npcId).name='Vägvisaren Ny';state.places.find(p=>p.id===a.scenes.at(-1).placeId).name='Den nya fristaden';
  const prose=[...a.scenes.flatMap(s=>situationPaths(a,s).flatMap(p=>[p.label,p.action,p.gain,p.risk])),...situationApproaches(a).flatMap(p=>[p.action,p.success,p.cost,p.setback])].map(s=>resolveText(s,a,state)).join('\n');
  assert.match(prose,/Vägvisaren Ny/);assert.match(prose,/Den nya fristaden/);assert.match(prose,/diplomaten/);assert.doesNotMatch(prose,/resenärerna|översvämning|maskineri|reglage/);assert.deepEqual(a.scenes.map(s=>s.id),beforeIds);
});
test('viewing paths and solutions never records an encounter or an outcome',()=>{
  const {state,a}=setup(),before=clone(state),s=a.scenes.at(-1),options={text:(value,plain=false)=>plain?resolveText(value,a,state):esc(resolveText(value,a,state)),esc,btn:(label,action)=>'<button data-action="'+action+'">'+esc(label)+'</button>'};
  const html=sceneOptionsMarkup(a,s,{...options,play:true});assert.match(html,/Vägar vidare|lösningar/);assert.doesNotMatch(html,/data-action="scene-outcome"/);assert.deepEqual(state,before);
  assert.match(sceneOptionsMarkup(a,s,{...options,play:true,active:true}),/data-action="scene-outcome"/);
});
test('outcomes require an actually active scene and validate atomically',()=>{
  const {state,a,c}=setup(),s=a.scenes[0],input={action:'Gruppen ber om hjälp.',consequence:'En ledsagare följer med.'},before=clone(state);
  assert.throws(()=>recordSceneOutcome(state,c.id,a.id,s.id,input));assert.deepEqual(state,before);
  beginScene(state,c.id,a.id,s.id);const active=clone(state);
  for(const invalid of [{...input,action:''},{...input,kind:'predicted'},{...input,consequence:'x'.repeat(6001)}]){assert.throws(()=>recordSceneOutcome(state,c.id,a.id,s.id,invalid));assert.deepEqual(state,active);}
  assert.throws(()=>recordSceneOutcome(state,c.id,a.id,a.scenes[1].id,input));assert.deepEqual(state,active);
});
test('actual outcomes and corrections reach present NPCs without changing attitudes or ordinary notes',()=>{
  const {state,a,c}=setup(),s=a.scenes[0];beginScene(state,c.id,a.id,s.id);const notes=s.sessionNotes,reactions=clone(state.npcs.map(n=>n.reactions));
  const outcome=recordSceneOutcome(state,c.id,a.id,s.id,{action:'Gruppen lovade hjälp.',consequence:'Lyra ska återlämna kartan före nästa gryning.',kind:'cost'}),record=c.session.records[0];
  for(const npc of state.npcs){const m=npc.memories.find(m=>m.adventureId===a.id&&m.sceneId===s.id);if(record.npcIds.includes(npc.id))assert.deepEqual(m.outcomes,[outcome]);else assert.equal(m,undefined);}
  assert.equal(s.sessionNotes,notes);assert.deepEqual(state.npcs.map(n=>n.reactions),reactions);
  retractSceneOutcome(state,c.id,a.id,s.id,outcome.id);assert.equal(record.outcomes[0].retracted,true);assert.equal(record.outcomes[0].consequence,outcome.consequence);
  assert.deepEqual(saved(state),state);
});
test('an outcome survives without any NPC and ended records remain frozen on replay',()=>{
  const {state,a,c}=setup(),s=a.scenes[0];s.npcSlots=[];beginScene(state,c.id,a.id,s.id);
  recordSceneOutcome(state,c.id,a.id,s.id,{action:'Gruppen väljer leden.',consequence:'De lämnar vagnen vid porten.'});c.session.endedAt=new Date().toISOString();const history=clone(c.session);
  assert.throws(()=>retractSceneOutcome(state,c.id,a.id,s.id,history.records[0].outcomes[0].id));assert.deepEqual(c.session,history);
  beginScene(state,c.id,a.id,s.id);assert.deepEqual(c.sessions.at(-1),history);assert.equal(c.session.records[0].outcomes,undefined);assert.doesNotThrow(()=>saved(state));
});
test('an adventure can conclude with skipped scenes and replay retains the actual ending',()=>{
  const {state,a,c}=setup({storyKey:'claims',length:'Längre äventyr'}),focus=a.scenes.at(-1);beginScene(state,c.id,a.id,focus.id);
  recordSceneOutcome(state,c.id,a.id,focus.id,{action:'Parterna enas om att dela tillgången.',consequence:'Gruppen ska bevittna den första överlämningen.',conclude:true});
  assert.equal(a.status,'Avslutat');assert.ok(c.session.endedAt);assert.ok(a.scenes.some(s=>!s.done));assert.equal(c.session.records.length,1);const ended=clone(c.session);
  const before=clone(state);assert.throws(()=>recordSceneOutcome(state,c.id,a.id,focus.id,{action:'Ny händelse',consequence:'Skulle skriva över historiken.'}));assert.deepEqual(state,before);
  beginScene(state,c.id,a.id,a.scenes[0].id);assert.ok(a.scenes.every(s=>!s.done));assert.deepEqual(c.sessions.at(-1),ended);assert.equal(c.session.records[0].outcomes,undefined);assert.doesNotThrow(()=>saved(state));
});
test('a played variant gets its own scene links and never inherits actual outcomes',()=>{
  const {state,a,c}=setup(),s=a.scenes[0];beginScene(state,c.id,a.id,s.id);recordSceneOutcome(state,c.id,a.id,s.id,{action:'Ett löfte gavs.',consequence:'En skuld finns kvar.'});const before=clone(a),session=clone(c.session),memories=clone(state.npcs);
  const variant=rerollAdventureParts(state,a,{flavourKeys:['target'],copy:true});const oldIds=new Set(a.scenes.map(s=>s.id));
  for(const scene of variant.scenes){assert.equal(oldIds.has(scene.id),false);for(const path of situationPaths(variant,scene))assert.ok(variant.scenes.some(s=>s.id===path.sceneId));}
  assert.deepEqual(a,before);assert.deepEqual(c.session,session);assert.deepEqual(state.npcs,memories);assert.doesNotThrow(()=>saved(state));
});
test('backups reject broken situation identities and corrupt outcome records',()=>{
  const {state,a,c}=setup(),s=a.scenes[0];beginScene(state,c.id,a.id,s.id);recordSceneOutcome(state,c.id,a.id,s.id,{action:'Ett val.',consequence:'En följd.'});
  const mutations=[raw=>{delete raw.adventures.at(-1).storyKey;delete raw.adventures.at(-1).situation.objective;},raw=>raw.adventures.at(-1).situation.objective='unknown',raw=>raw.adventures.at(-1).scenes[1].kind='entry',raw=>raw.adventures.at(-1).scenes[1].id=s.id,raw=>raw.campaigns[0].session.records[0].outcomes[0].consequence=42,raw=>raw.npcs.find(n=>n.memories.some(m=>m.adventureId===a.id)).memories[0].outcomes[0].id='bad"id'];
  for(const mutate of mutations){const broken=clone(state);mutate(broken);assert.throws(()=>validateState(broken));}
  const legacy=clone(state);for(const adventure of legacy.adventures){delete adventure.situation;for(const scene of adventure.scenes)delete scene.kind;}assert.doesNotThrow(()=>validateState(legacy));
});
test('outcome display escapes saved prose instead of evaluating it as markup',()=>{
  const html=outcomesMarkup([{at:new Date().toISOString(),kind:'custom',action:'<img src=x onerror=alert(1)>',consequence:'<script>bad()</script>',retracted:false}],{esc,displayDate:()=>'',btn:()=>''});
  assert.doesNotMatch(html,/<img|<script/);assert.match(html,/&lt;img/);assert.match(html,/&lt;script/);
});
test('task facts explain the relevant contact or protective function without circular destination directions',()=>{
  const state=createInitialState(),message=generateAdventure({storyKey:'message',flavourValues:{target:'whisper',motive:'promise'}});
  assert.doesNotMatch(resolveText(message.adventure.secret,message.adventure,state,message),/de försvunna/);
  for(const target of objectiveProfiles.find(p=>p.key==='restore').axes.target.options){
    const draft=generateAdventure({storyKey:'restore',flavourValues:{target:target.id}}),a=draft.adventure;
    assert.ok(resolveText(a.hook,a,state,draft).includes(target.effect));
  }
  const draft=generateAdventure({storyKey:'claims',flavourValues:{target:'charter',method:'echo',obstacle:'none',complication:'none'}}),a=draft.adventure,focus=a.scenes.find(s=>s.kind==='focus');
  const prose=resolveText(focus.text,a,state,draft);assert.match(prose,/hämta fribrevet hos/);assert.doesNotMatch(prose,/följa minnesbildens spår till/);
});
