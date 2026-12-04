import test from 'node:test';
import assert from 'node:assert/strict';
import {
  beginScene, createInitialState, editScene, generateScenarioAdventure, recordSceneOutcome,
  resolveText, saveDraft, validateState
} from '../dist/model.js';
import {scenarioFormats, scenarioLengths, scenarioStories, setScenarioArchetypes} from '../dist/scenario-generator.js';

const resolved = (draft, value) => resolveText(value,draft.adventure,{npcs:[],places:[]},draft);
const textValues = (draft) => {
  const {adventure:a} = draft;
  return [a.hook,a.secret,a.stakes,a.reward,...a.scenario.paragraphs,
    ...Object.values(a.scenario.fields),...a.scenes.flatMap(s=>[s.title,s.read,s.text,s.clue,s.challenge]),
    ...a.scenario.routes.flatMap(r=>[r.action,r.success,r.cost,r.setback]),
    ...a.scenario.clock.flatMap(s=>[s.trigger,s.consequence])].map(value=>resolved(draft,value));
};

test('all scenario stories bind generated cards and reproduce their texts by seed', () => {
  for(const story of scenarioStories) for(const [length] of scenarioLengths) for(let index=0;index<6;index++){
    const options={format:story.format,story:story.id,length,seed:'scenario-'+index};
    const draft=generateScenarioAdventure(options);
    const again=generateScenarioAdventure(options);
    const {adventure:a,npcs,places}=draft;
    assert.equal(a.scenario.paragraphs.length,scenarioFormats[story.format].sections.length);
    assert.deepEqual(textValues(draft),textValues(again));
    assert.deepEqual(npcs.map(n=>n.name),again.npcs.map(n=>n.name));
    assert.deepEqual(places.map(p=>p.name),again.places.map(p=>p.name));
    assert.equal(new Set([...npcs,...places].map(item=>item.name)).size,npcs.length+places.length);
    assert.equal(new Set(a.scenes.map(s=>s.placeId)).size,places.length);
    assert.ok(a.scenario.routes.every(route=>route.sites.every(key=>a.scenes.some(s=>s.key===key))));
    assert.ok(a.scenes.every(s=>resolved(draft,s.title)===places.find(p=>p.id===s.placeId).name));
    for(const value of textValues(draft))assert.doesNotMatch(value,/\[(?:site\.|guide\]|witness\]|opponent\])|\{\w+\}|Okänd NPC/);
  }
  assert.throws(()=>generateScenarioAdventure({format:'investigation',story:'mountain'}),/hör till formatet/);
  assert.equal(generateScenarioAdventure({format:'investigation',story:'Slumpa'}).adventure.scenario.story,'ledger');
});

test('scenario archetypes, backup and campaign play preserve the names, places and branches',()=>{
  const state=createInitialState();
  const draft=state.draft=generateScenarioAdventure({format:'epic',story:'mountain',seed:'bokens-berg'});
  const a=draft.adventure;
  const before=structuredClone(draft);
  setScenarioArchetypes(a,'short',a.scenario.revision+1);
  assert.notDeepEqual(a.scenario.paragraphs,before.adventure.scenario.paragraphs);
  assert.deepEqual(a.scenario.routes,before.adventure.scenario.routes);
  assert.deepEqual(a.scenes,before.adventure.scenes);
  assert.deepEqual(draft.npcs,before.npcs);
  assert.deepEqual(draft.places,before.places);
  assert.equal(a.scenario.routes.length,3);
  assert.match(a.scenario.routes.find(r=>r.label==='Öppna hästleden').cost,/Gravarnas framtid/);
  assert.doesNotThrow(()=>validateState(JSON.parse(JSON.stringify(state))));
  const c=state.activeCampaignId, saved=saveDraft(state,c);
  assert.ok(draft.npcs.every(npc=>state.npcs.some(n=>n.id===npc.id)));
  assert.ok(draft.places.every(place=>state.places.some(p=>p.id===place.id&&p.campaignIds.includes(c))));
  const stage=saved.scenes.find(s=>s.key==='alternate');
  const place=state.places.find(p=>p.id===stage.placeId);
  place.name='Nytt namn på hästleden';
  assert.equal(resolveText(stage.title,saved,state),place.name);
  assert.throws(()=>editScene(state,saved,stage.id,{...stage,placeId:''}),/platskort/);
  beginScene(state,c,saved.id,stage.id);
  recordSceneOutcome(state,c,saved.id,stage.id,{action:'Gruppen öppnade hästleden.',consequence:'Kornet kom fram. Broarna är stängda.',conclude:true});
  assert.equal(saved.status,'Avslutat');
  assert.equal(state.campaigns[0].session.records[0].outcomes.length,1);
  assert.doesNotThrow(()=>validateState(JSON.parse(JSON.stringify(state))));
});
