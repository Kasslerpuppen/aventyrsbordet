import test from 'node:test';
import assert from 'node:assert/strict';
import {causes,situationTypes,checkSituation,situationCreatures,supportsType} from '../dist/causal-engine.js';
import {supportedCause} from '../dist/cause-support.js';
import {monsters,monsterById,monsterSource,validCreatureReferences} from '../dist/bestiary.js';
import {generateSituationAdventure,createInitialState,saveDraft,validateState,resolveText,generateEncounter,clone} from '../dist/model.js';
import {situationPaths,situationApproaches} from '../dist/situation.js';
import {causalStoryMarkup,causalSceneSupport} from '../dist/causal-view.js';

test('all causes have authored support for travel, defense, negotiation and each location change',()=>{
  assert.equal(causes.length,24);assert.equal(situationTypes.length,6);
  for(const raw of causes){const c=supportedCause(raw);
    for(const [part,fields]of Object.entries({expedition:['discovery','slow','fast','burden'],defense:['protect','advance','weakness','tradeoff'],negotiation:['offer','redLine','guarantee']}))for(const key of fields)assert.ok(c[part]?.[key]?.trim(),c.id+' '+part+'.'+key);
    assert.ok(c.exposure);for(const site of Object.values(c.sites))assert.ok(site.change?.trim());
    assert.ok(validCreatureReferences(c.creatures??[],Object.keys(c.sites).map(key=>({key}))));
  }
});

test('expeditions expose two independently reachable routes with different preparation costs and a return objective',()=>{
  for(const c of causes.filter(c=>supportsType(c.id,'Expedition'))){const a=generateSituationAdventure({seed:'routes',cause:c.id,type:'Expedition'}).adventure;
    const paths=situationPaths(a,a.scenes.find(s=>s.key==='entry'));
    assert.equal(paths.length,2);assert.match(paths.map(p=>p.risk).join(' '),/extra tidsperiod/);assert.match(paths.map(p=>p.risk).join(' '),/Sparar en etapp/);
    assert.notEqual(paths[0].action,paths[1].action);assert.notEqual(paths[0].sceneId,paths[1].sceneId);assert.match(a.situation.goal,/För tillbaka/);
    assert.deepEqual(situationApproaches(a).map(p=>p.id),['survey','shortcut','relay']);assert.ok(checkSituation(a).passed);
  }
});

test('defense allocates protection, preparation and interruption; negotiation makes verifiable limited agreements possible',()=>{
  for(const c of causes){
    if(supportsType(c.id,'Försvar')){const defense=generateSituationAdventure({seed:'priorities',cause:c.id,type:'Försvar'}).adventure;
    assert.equal(new Set(defense.situation.structure.priorities.map(p=>p.siteKey)).size,3);
    assert.deepEqual(situationApproaches(defense).map(p=>p.id),['hold','interrupt','withdraw']);}
    if(!supportsType(c.id,'Förhandling'))continue;
    const talk=generateSituationAdventure({seed:'terms',cause:c.id,type:'Förhandling'}).adventure,terms=talk.situation.structure.terms;
    assert.ok(terms.offer&&terms.redLine&&terms.guarantee);assert.notEqual(terms.offer,terms.guarantee);
    assert.deepEqual(situationApproaches(talk).map(p=>p.id),['exchange','trial','separate']);assert.ok(checkSituation(talk).passed);
  }
});

test('monster-bearing adventures use known 5e identities, not level-scaled invented versions',()=>{
  for(const c of causes){const low=generateSituationAdventure({seed:'canon',cause:c.id,danger:'Låg'}).adventure,high=generateSituationAdventure({seed:'canon',cause:c.id,danger:'Hög'}).adventure;
    assert.deepEqual(low.situation.creatures,high.situation.creatures);
    for(const ref of situationCreatures(low)){const m=monsterById(ref.monsterId);assert.ok(m);assert.equal(m.source,monsterSource);assert.ok(m.edition.includes('5.2.1'));}
  }
  const goblins=generateSituationAdventure({seed:'goblin-card',cause:'treaty'});assert.equal(goblins.npcs.find(n=>n.id===goblins.adventure.cast.find(s=>s.key==='opponent').npcId).ancestry,'Goblin');
  const old=generateSituationAdventure({seed:'old-ghost',cause:'bell'}).adventure;delete old.situation.creatures;
  assert.equal(situationCreatures(old)[0].monsterId,'ghost');assert.ok(checkSituation(old).passed);
});

test('new combat generation preserves canonical profiles at every party level, terrain and difficulty',()=>{
  for(let level=1;level<=20;level++)for(const terrain of ['Skog','Stad','Ruin','Kust'])for(const difficulty of ['Låg','Medel','Hög']){
    const e=generateEncounter({terrain,difficulty,kind:'Strid',levels:[level,level,level,level]});
    assert.ok(e.groups.length);assert.ok(e.xp<=e.budget);assert.equal(e.xp,e.groups.reduce((n,g)=>n+g.count*g.xp,0));
    for(const g of e.groups){const m=monsterById(g.monsterId);assert.ok(m);assert.equal(g.name,m.name);for(const key of ['hp','ac','xp','bonus','damage','attack','attacks','initiative','source'])assert.equal(g[key],m[key]);}
  }
  assert.equal(new Set(monsters.map(m=>m.id)).size,monsters.length);
});

test('imports reject invented monster identities and tampered canonical statistics while retaining older snapshots',()=>{
  const state=createInitialState();state.draft=generateSituationAdventure({seed:'source-validation',cause:'guardian',type:'Räddning'});saveDraft(state,state.activeCampaignId);
  state.campaigns[0].encounters.push(generateEncounter({kind:'Strid'}));assert.doesNotThrow(()=>validateState(state));
  for(const mutate of [s=>s.adventures.at(-1).situation.creatures[0].monsterId='my-own-golem',s=>s.adventures.at(-1).situation.creatures[0].siteKey='missing',s=>s.campaigns[0].encounters[0].groups[0].hp=1,s=>s.campaigns[0].encounters[0].groups[0].source='javascript:alert(1)']){const bad=clone(state);mutate(bad);assert.throws(()=>validateState(bad));}
  const old=clone(state),g=old.campaigns[0].encounters[0].groups[0];delete g.monsterId;g.name='Äldre sparad egen varelse';assert.doesNotThrow(()=>validateState(old));
});

test('every cause and type renders its real names, plans and creature sources without unresolved tokens',()=>{
  const state=createInitialState(),esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  for(const cause of causes)for(const type of situationTypes){
    if(!supportsType(cause.id,type))continue;
    const draft=generateSituationAdventure({seed:'render-all',cause:cause.id,type,length:'Längre äventyr'}),a=draft.adventure;
    const options={text:(value,plain=false)=>plain?resolveText(value,a,state,draft):esc(resolveText(value,a,state,draft)),esc,btn:()=>'',parts:'',footer:'',party:'Grupp',displayDate:()=>'',sceneOptions:()=>''};
    const html=causalStoryMarkup(a,options)+a.scenes.map(s=>causalSceneSupport(a,s,options)).join('');
    assert.doesNotMatch(html,/undefined|\[site\.|\[guide\]|\[opponent\]|\[witness\]/,cause.id+' '+type);
    for(const ref of a.situation.creatures)assert.ok(html.includes(monsterById(ref.monsterId).name));
    if(a.situation.creatures.length)assert.ok(html.includes(monsterSource));
  }
});
