import test from 'node:test';
import assert from 'node:assert/strict';
import {conflictPatterns, playStructures, focusProfiles, modularConfigurations, modularResolution} from '../dist/modular-engine-v1.js';
import {checkSituation, newWorldState, situationParts} from '../dist/causal-engine.js';
import {generateSituationAdventure, createInitialState, saveDraft, validateState, resolveText, clone,
  beginScene, recordSceneOutcome, retractSceneOutcome, advanceSituationThreat, setWorldCondition,
  rerollSituationAdventure, toggleSituationLock, adventureHasPlayed} from '../dist/model.js';
import {situationPaths} from '../dist/situation.js';
import {causalStoryMarkup, causalSceneSupport} from '../dist/causal-view.js';
import {sceneOptionsMarkup} from '../dist/situation-view.js';
import {readingMarkup} from '../dist/modular-view.js';

const generate = (options = {}, history = []) => generateSituationAdventure({engine: 3, contentVersion: 1, ...options}, history);
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
function playable(focus = 'bridge', extra = {}) {
  const state = createInitialState();
  state.draft = generate({seed: 'actual-play', pattern: 'pursuit', structure: 'open', focus, ...extra});
  const a = saveDraft(state, state.activeCampaignId);
  return {state, a, campaignId: state.activeCampaignId};
}
function apply(context, approachId, options = {}) {
  const {state, a, campaignId} = context, plan = a.situation.approaches.find(plan => plan.id === approachId);
  const scene = a.scenes.find(scene => scene.key === plan.sceneKey);
  beginScene(state, campaignId, a.id, scene.id);
  return recordSceneOutcome(state, campaignId, a.id, scene.id, {action: plan.action, consequence: plan.success,
    kind: 'success', approachId, applyChanges: true, ...options});
}

test('the small component set composes every pattern, structure and focus across the presentation settings', () => {
  assert.equal(conflictPatterns.length, 2); assert.equal(playStructures.length, 2); assert.equal(focusProfiles.length, 3);
  const combinations = modularConfigurations();
  assert.equal(combinations.length, 12);
  const state = createInitialState();
  for (const row of combinations) for (const length of ['Kort äventyr', 'Längre äventyr'])
    for (const terrain of ['Skog', 'Stad', 'Ruin', 'Kust']) for (const theme of ['Mysterium', 'Hjältedåd', 'Intrig']) {
      const draft = generate({...row, length, terrain, theme, seed: '<component-test>'}), a = draft.adventure;
      assert.ok(checkSituation(a).passed, JSON.stringify(row));
      const o = {text: (value, plain = false) => plain ? resolveText(value, a, state, draft) : esc(resolveText(value, a, state, draft)),
        esc, btn: () => '', parts: '', footer: '', party: 'Gruppen', displayDate: () => '',
        sceneOptions: scene => sceneOptionsMarkup(a, scene, o)};
      const html = causalStoryMarkup(a, o) + a.scenes.map(scene => causalSceneSupport(a, scene, o)).join('');
      assert.doesNotMatch(html, /undefined|\[site\.|\[guide\]|\[witness\]|\[opponent\]/);
      assert.ok(html.includes('&lt;component-test&gt;'));
      assert.ok(!html.includes('Det sparade typvalet behöver ses över'));
      assert.notEqual(a.hook, a.scenes[0].read);
      assert.notEqual(a.situation.cause.visible, a.scenes[0].read);
      assert.doesNotMatch(draft.places.map(place => place.description + place.use).join(' '), /\[(site\.|guide|witness|opponent)/);
      for (const scene of a.scenes) for (const path of situationPaths(a, scene))
        assert.ok(a.scenes.some(next => next.id === path.sceneId));
      assert.equal(draft.npcs.length, 3);
      assert.ok(draft.npcs.every(npc => !npc.memories.length));
    }
});

test('substitutions change available actions and preserve a person’s consent and a place’s immobility', () => {
  const situations = Object.fromEntries(focusProfiles.map(focus => [focus.kind, generate({seed: 'properties', focus: focus.id}).adventure]));
  const ids = kind => situations[kind].situation.approaches.map(plan => plan.id);
  assert.ok(ids('object').includes('carry') && ids('object').includes('ration'));
  assert.ok(!ids('person').includes('carry') && !ids('person').includes('ration'));
  assert.ok(ids('person').includes('consent'));
  assert.ok(ids('person').includes('teach'));
  assert.ok(ids('place').includes('hold') && !ids('place').includes('carry'));
  const person = situations.person.situation;
  assert.equal(person.focus.actorKey, 'witness');
  assert.match(person.approaches.find(plan=>plan.id==='agreement').action,/frivillig medverkan.*samtycke/);
  assert.match(person.actors.find(actor => actor.key === 'witness').limit, /familjen.*säker kaj.*Tvång/);
  const direct = kind => situations[kind].situation.approaches.find(plan => ['carry', 'consent', 'hold'].includes(plan.id));
  assert.deepEqual(direct('place').effects, {peopleExposed: false});
  assert.deepEqual(direct('object').effects, {controlHeld: false, peopleExposed: false});
  assert.equal(direct('person').requiresCapabilities[0], 'autonomous');
  assert.deepEqual(direct('person').effects, {peopleExposed: false});
  assert.deepEqual(situations.person.situation.approaches.find(plan=>plan.id==='teach').effects, {controlHeld:false,peopleExposed:false});
  assert.match(situations.place.situation.cause.origin, /flodbron/);
});

test('switching structure introduces a new place, route and intervention instead of only changing a label', () => {
  const open = generate({seed: 'topology', pattern: 'pursuit', focus: 'bridge', structure: 'open'}).adventure;
  const race = generate({seed: 'topology', pattern: 'pursuit', focus: 'bridge', structure: 'race'}).adventure;
  assert.equal(open.scenes.length, 4); assert.equal(race.scenes.length, 5);
  assert.ok(!open.situation.locations.some(site => site.key === 'intercept'));
  assert.ok(race.situation.locations.some(site => site.key === 'intercept'));
  assert.deepEqual(race.situation.structure.rivalRoute, ['control', 'intercept', 'source']);
  assert.ok(race.situation.approaches.some(plan => plan.id === 'intercept' && plan.sceneKey === 'intercept'));
  assert.notDeepEqual(open.situation.edges.map(edge => [edge.from, edge.to]), race.situation.edges.map(edge => [edge.from, edge.to]));
  assert.match(open.situation.locations.find(site => site.key === 'source').resistance, /Patrullens/);
  const access = generate({seed: 'topology', pattern: 'access', focus: 'bridge', structure: 'open'}).adventure;
  assert.match(access.situation.locations.find(site => site.key === 'source').resistance, /Vakterna.*ensamrätt/);
  assert.notEqual(open.situation.threat.steps.at(-1).consequence, access.situation.threat.steps.at(-1).consequence);
});

test('seeds reproduce components, words and generated names independently of history; cosmetic changes keep the same core fingerprint', () => {
  const options = {seed: 'reproduce', pattern: 'pursuit', structure: 'race', focus: 'lockkeeper'};
  const first = generate(options), second = generate(options, [first.adventure.situation.fingerprint]);
  assert.deepEqual(first.adventure.situation, second.adventure.situation);
  assert.deepEqual(first.npcs.map(npc => npc.name), second.npcs.map(npc => npc.name));
  assert.deepEqual(first.places.map(place => place.name), second.places.map(place => place.name));
  assert.notEqual(first.adventure.id, second.adventure.id);
  assert.equal(first.adventure.situation.fingerprint, generate({...options, terrain: 'Stad', theme: 'Intrig'}).adventure.situation.fingerprint);
  const history = [];
  for (let index = 0; index < 12; index++) {
    const a = generate({}, history).adventure;
    assert.ok(!history.includes(a.situation.fingerprint)); history.push(a.situation.fingerprint);
  }
  assert.ok(checkSituation(generate({}, history).adventure).passed);
  const fixed = {pattern: 'access', structure: 'open', focus: 'medicine'}, old = generate(fixed).adventure.situation.fingerprint;
  const reused = generate(fixed, [old]);
  assert.ok(checkSituation(reused.adventure).passed);
  assert.match(checkSituation(reused.adventure).checks.at(-1).detail, /återanvänds/);
});

test('helping people can leave the target under threat; stopping the plan leaves people needing help', () => {
  const rescued = playable('bridge'); apply(rescued, 'hold');
  const world = rescued.state.campaigns[0].session.world;
  assert.deepEqual(world.conditions, {controlHeld: true, pressureActive: true, peopleExposed: false});
  assert.equal(modularResolution(rescued.a, world).id, 'partial');
  for (let index = 0; index < 3; index++) assert.equal(advanceSituationThreat(rescued.state, rescued.campaignId, rescued.a.id, 'plan'), 'happened');
  assert.equal(modularResolution(rescued.a, world).id, 'partial');
  assert.ok(rescued.a.scenes.some(scene => !scene.done));
  const interrupted = playable('bridge'); apply(interrupted, 'interrupt');
  const stoppedWorld = interrupted.state.campaigns[0].session.world;
  assert.equal(stoppedWorld.conditions.peopleExposed, true);
  assert.equal(modularResolution(interrupted.a, stoppedWorld), null);
  assert.equal(advanceSituationThreat(interrupted.state, interrupted.campaignId, interrupted.a.id, 'plan'), 'averted');
  const extracted = playable('medicine'); apply(extracted, 'carry');
  assert.equal(modularResolution(extracted.a, extracted.state.campaigns[0].session.world).id, 'secured');
  assert.equal(extracted.a.status, 'Pågår'); // A state classification never fabricates an ending.
  const voluntary = playable('lockkeeper'); apply(voluntary, 'consent');
  assert.equal(modularResolution(voluntary.a, voluntary.state.campaigns[0].session.world).id, 'partial');
  const substitute = playable('lockkeeper'); apply(substitute, 'teach');
  assert.equal(modularResolution(substitute.a, substitute.state.campaigns[0].session.world).id, 'secured');
  const lost = playable('bridge');
  beginScene(lost.state, lost.campaignId, lost.a.id, lost.a.scenes[0].id);
  for (let index = 0; index < 3; index++) advanceSituationThreat(lost.state, lost.campaignId, lost.a.id, 'plan');
  assert.equal(modularResolution(lost.a, lost.state.campaigns[0].session.world).id, 'lost');
  const lostSource=lost.a.scenes.find(scene=>scene.key==='source');
  assert.match(readingMarkup(lost.a,lostSource,lost.state.campaigns[0].session.world,{text:esc}),/PLATSEN EFTER DET REGISTRERADE INGREPPET/);
  assert.match(readingMarkup(lost.a,lostSource,lost.state.campaigns[0].session.world,{text:esc}),/bron blir obrukbar/);
  for (const context of [rescued, interrupted, extracted, voluntary, substitute, lost]) assert.doesNotThrow(() => validateState(context.state));
});

test('changes require an actual scene and an explicit completed outcome; failed attempts are atomic', () => {
  const c = playable('lockkeeper'), source = c.a.scenes.find(scene => scene.key === 'source');
  assert.throws(() => recordSceneOutcome(c.state, c.campaignId, c.a.id, source.id, {action: 'Pröva', consequence: 'Ett försök'}));
  beginScene(c.state, c.campaignId, c.a.id, source.id);
  const world = c.state.campaigns[0].session.world, snapshot = JSON.stringify(c.state);
  assert.throws(() => recordSceneOutcome(c.state, c.campaignId, c.a.id, source.id, {
    action: 'Vi försökte', consequence: 'Det gick inte', kind: 'setback', approachId: 'consent', applyChanges: true}));
  assert.throws(() => recordSceneOutcome(c.state, c.campaignId, c.a.id, source.id, {
    action: 'Vi försökte', consequence: 'Det gick', kind: 'success', approachId: 'interrupt', applyChanges: true}));
  assert.equal(JSON.stringify(c.state), snapshot);
  recordSceneOutcome(c.state, c.campaignId, c.a.id, source.id, {
    action: 'Vi talade med personen', consequence: 'Samtalet är noterat', kind: 'success', approachId: 'consent'});
  assert.deepEqual(world.conditions, c.a.situation.initialConditions);
  apply(c, 'consent');
  assert.equal(world.conditions.peopleExposed, false);
});

test('a later threat preserves completed help in its text and retains the actual consequence as a snapshot', () => {
  for(const [focus,method,expected]of [['medicine','ration',/redan.*dagens behandling|Dagens doser har redan/],['lockkeeper','consent',/båtarna har redan passerat/],['bridge','hold',/Familjerna har redan nått/]])for(const pattern of ['access','pursuit']){
    const c=playable(focus,{pattern});apply(c,method);
    for(let index=0;index<3;index++)advanceSituationThreat(c.state,c.campaignId,c.a.id,'plan');
    const world=c.state.campaigns[0].session.world,event=world.events.at(-1),source=c.a.scenes.find(scene=>scene.key==='source');
    assert.match(event.consequence,expected);
    assert.doesNotMatch(event.consequence,/Båtarna blir kvar|Familjerna på bortre stranden blir kvar|De sjuka i lägret står kvar utan/);
    const snapshot=event.consequence;
    setWorldCondition(c.state,c.campaignId,c.a.id,'peopleExposed',true);
    const html=readingMarkup(c.a,source,world,{text:esc});
    assert.ok(html.includes(esc(snapshot)));
    assert.equal(event.consequence,snapshot);
    assert.doesNotThrow(()=>validateState(c.state));
    const corrupt=clone(c.state);corrupt.campaigns[0].session.world.events.find(event=>event.stepId).stepId='unknown';
    assert.throws(()=>validateState(corrupt));
  }
});

test('undo restores the last outcome’s changes, and preserves later world changes', () => {
  const c = playable('medicine'), outcome = apply(c, 'carry'), source = c.a.scenes.find(scene => scene.key === 'source');
  const world = c.state.campaigns[0].session.world;
  retractSceneOutcome(c.state, c.campaignId, c.a.id, source.id, outcome.id);
  assert.deepEqual(world.conditions, c.a.situation.initialConditions);
  assert.equal(outcome.worldChangesReverted, true);
  const next = apply(c, 'carry');
  setWorldCondition(c.state, c.campaignId, c.a.id, 'pressureActive', false);
  retractSceneOutcome(c.state, c.campaignId, c.a.id, source.id, next.id);
  assert.equal(next.worldChangesRetained, true);
  assert.equal(world.conditions.peopleExposed, false); assert.equal(world.conditions.pressureActive, false);
  assert.doesNotThrow(() => validateState(c.state));
});

test('focus and structure changes preserve cast identities, authored prose and played originals', () => {
  const state = createInitialState();
  state.draft = generate({seed: 'reroll', pattern: 'access', structure: 'open', focus: 'medicine'});
  const draft = state.draft, a = draft.adventure, ids = a.cast.map(slot => slot.npcId), oldPlaces = clone(draft.places),settlement=a.settlement;
  toggleSituationLock(a, 'pattern');
  a.scenes.find(scene => scene.key === 'source').authoredFields = ['text'];
  a.scenes.find(scene => scene.key === 'source').text = 'Min egen beskrivning.';
  rerollSituationAdventure(state, a, {values: {focus: 'lockkeeper', structure: 'race'}}, draft);
  assert.deepEqual(a.cast.map(slot => slot.npcId), ids);
  assert.equal(a.situation.config.pattern, 'access'); assert.equal(a.scenes.length, 5);
  assert.equal(a.settlement,settlement);
  assert.equal(a.scenes.find(scene => scene.key === 'source').text, 'Min egen beskrivning.');
  assert.deepEqual(draft.places.slice(0, oldPlaces.length), oldPlaces);
  assert.ok(a.scenes.every(scene => !oldPlaces.some(place => place.id === scene.placeId)));
  assert.throws(() => rerollSituationAdventure(state, a, {keys: ['pattern']}, draft));
  assert.deepEqual(situationParts(a).map(part => part.key), ['pattern', 'structure', 'focus']);
  saveDraft(state, state.activeCampaignId);
  beginScene(state, state.activeCampaignId, a.id, a.scenes[0].id);
  const saved = state.adventures.at(-1); assert.ok(adventureHasPlayed(state, saved));
  const original = JSON.stringify(saved);
  assert.throws(() => rerollSituationAdventure(state, saved, {values: {focus: 'bridge'}}));
  const variant = rerollSituationAdventure(state, saved, {values: {focus: 'bridge'}, copy: true});
  assert.equal(JSON.stringify(saved), original); assert.notEqual(variant.id, saved.id);
  assert.deepEqual(variant.cast.map(slot => slot.npcId), ids);
  assert.ok(checkSituation(variant).passed);
  assert.doesNotThrow(() => validateState(state));
});

test('imports preserve all engine generations and reject broken modular references, coercive substitutions and manipulated effects', () => {
  const state = createInitialState();
  state.draft = generateSituationAdventure({seed: 'older', cause: 'water', type: 'Mysterium'});
  saveDraft(state, state.activeCampaignId);
  state.draft = generate({seed: 'newer', focus: 'lockkeeper'}); saveDraft(state, state.activeCampaignId);
  assert.deepEqual(validateState(clone(state)).adventures.map(a => a.situation.version), [1, 2, 3]);
  for (const mutate of [
    s => s.locations.pop(), s => s.edges[0].to = 'missing', s => s.clues[0].locationKey = 'missing',
    s => s.focus.capabilities.push('portable'), s => s.approaches[2].requiresCapabilities = [],
    s => s.approaches[0].effects.unknown = false, s => s.approaches[0].effects.peopleExposed = true,
    s => s.actors.find(actor => actor.key === 'witness').limit = 'Kan tas med under tvång.',
    s => s.config.engine = 2, s => s.threat.steps[0].requires = [], s => s.endings[0].all = {},
    s => s.generation.freeKeys = ['cause']
  ]) {
    const bad = clone(state); mutate(bad.adventures.at(-1).situation);
    assert.throws(() => validateState(bad));
  }
  const world = newWorldState(state.adventures.at(-1));
  assert.equal(modularResolution(state.adventures.at(-1), world), null);
});
