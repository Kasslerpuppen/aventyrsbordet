import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {rescueCatalog} from '../dist/rescue-content.js';
import {chooseRescue,compileRescue,checkRescue} from '../dist/rescue-engine.js';
import {generateSituationAdventure,createInitialState,resolveText,validateState,rerollSituationAdventure,saveDraft,beginScene,recordSceneOutcome} from '../dist/model.js';
import {causalStoryMarkup} from '../dist/causal-view.js';
import {sceneOptionsMarkup} from '../dist/situation-view.js';
const make=options=>generateSituationAdventure({engine:3,contentVersion:7,family:'rescue',seed:'captivity-cause',foe:'raiders',barrier:'watch',asset:'passage',lair:'ruin',twist:'captives',pressure:'quiet',...options});
const read=(d,value)=>resolveText(value,d.adventure,{npcs:[],places:[]},d);
const fixture=JSON.parse(fs.readFileSync(new URL('./fixtures/rescue7-published.json',import.meta.url),'utf8'));
const markup=d=>{const a=d.adventure,o={esc:String,text:v=>read(d,v),btn:()=>'',parts:'',footer:'',party:'Gruppen',displayDate:()=>'',sceneOptions:s=>sceneOptionsMarkup(a,s,o)};return causalStoryMarkup(a,o);};

test('published edition 7 catalog snapshots retain their exact compiler output and remain valid backups',()=>{
  const state=createInitialState();
  for(const c of fixture.cases){const config=chooseRescue({...c.options,catalog:fixture.catalog}),data=compileRescue(config);assert.equal(createHash('sha256').update(JSON.stringify(data)).digest('hex'),c.sha256);
    const d=make({...c.options,catalog:fixture.catalog});assert.ok(!d.adventure.situation.synthesis.narrative.capture);state.draft=d;assert.doesNotThrow(()=>validateState(JSON.parse(JSON.stringify(state))));
  }
});

test('a needed healer is deliberately held for ransom; mundane captors gain no power to petrify people',()=>{
  const d=make({target:'healer'}),a=d.adventure,capture=a.situation.synthesis.narrative.capture;
  assert.equal(capture.purpose,'ransom');assert.equal(capture.captorObjectKey,'foe');assert.equal(capture.captiveActorKey,'witness');assert.match(capture.dependency.need,/behandling/);
  assert.match(read(d,a.hook),/förstenas\..+känner en behandling.+som gisslan för att pressa de drabbades familjer på lösen/);
  assert.match(read(d,a.secret),/vet att de drabbade behöver.+och utnyttjar det/);
  assert.doesNotMatch(read(d,a.hook),/soldaterna har förstenat|rövarna har förstenat|försteningsgift|magiska soldater/i);
  assert.equal(a.situation.config.catalog.axes.find(x=>x.key==='foe').options.find(x=>x.id==='raiders').properties.magical,false);
  assert.equal(capture.knowledge.source,'heard-at-capture');assert.match(read(d,a.situation.facts.find(x=>x.id==='capture-purpose').text),/Fångvaktarna kräver lösen från de drabbades familjer/);
  assert.match(read(d,a.situation.clues.find(x=>x.id==='capture-demand').text),/hörde.+kräva lösen/);assert.doesNotMatch(read(d,a.situation.clues.find(x=>x.id==='capture-demand').text),/vet att/);
  assert.doesNotMatch(markup(d),/undefined|\[(?:site|object|person|dependency)\./);assert.ok(checkRescue(a).passed);
});

test('the same declared strategy exploits a rune reader or guide without new component pairs or preassigned identities',()=>{
  for(const target of ['runes','pathfinder']){const d=make({target}),a=d.adventure;assert.equal(a.situation.synthesis.narrative.capture.purpose,'ransom');assert.ok(a.situation.actors.every(x=>!x.name&&!x.profession));assert.match(read(d,a.hook),/som gisslan för att pressa/);assert.match(read(d,a.secret),target==='runes'?/öppna skyddsrummet/:/nå den skyddade dalen/);assert.doesNotMatch(read(d,a.hook),/försten/);}
  const ordinary=make({target:'companion'});assert.ok(!ordinary.adventure.situation.synthesis.narrative.capture);assert.doesNotMatch(read(ordinary,ordinary.adventure.hook),/försten|skyddsrum|myrmark/);
});

test('new dependencies and captor identities compose through their declarations',()=>{
  const catalog=structuredClone(rescueCatalog),targets=catalog.axes.find(x=>x.key==='target'),foes=catalog.axes.find(x=>x.key==='foe');
  const source=targets.options.find(x=>x.id==='healer');targets.options.push({...source,id:'awakener',label:'Den som kan väcka de sovande',command:'Befria [witness] och väck de sovande',dependency:{problem:'Byborna har fallit i en förtrollad sömn.',ability:'kan väcka de sovande',need:'byborna behöver [person.witness.short] för att vakna',payers:'de sovandes anhöriga',request:'ber gruppen rädda [person.witness.short]'}});
  const foe=foes.options.find(x=>x.id==='raiders');foes.options.push({...foe,id:'mercenaries',label:'Ett annat beväpnat följe'});
  const d=make({catalog,target:'awakener',foe:'mercenaries'}),text=read(d,d.adventure.hook);assert.match(text,/förtrollad sömn/);assert.match(text,/som gisslan för att pressa de sovandes anhöriga på lösen/);assert.doesNotMatch(text,/försten/);assert.ok(checkRescue(d.adventure).passed);
});

test('other declared motives remain intact and a changed captivity link cannot pass validation',()=>{
  for(const foe of ['conclave','undying','predator']){const d=make({foe,barrier:'chasm',target:'healer'});assert.ok(!d.adventure.situation.synthesis.narrative.capture);assert.doesNotMatch(read(d,d.adventure.hook),/kräva lösen|pressa.+på lösen/);assert.ok(checkRescue(d.adventure).passed);}
  const d=make({target:'healer'});d.adventure.situation.synthesis.narrative.capture.dependency.need='Ett påhittat behov';assert.equal(checkRescue(d.adventure).passed,false);
});

test('rerolling the target recomputes the link while retaining compatible people; rescue still precedes actual treatment',()=>{
  const state=createInitialState();state.draft=make({target:'healer'});const d=state.draft,a=d.adventure,identities=a.cast.map(x=>x.npcId);
  rerollSituationAdventure(state,a,{values:{target:'runes'}},d);assert.deepEqual(a.cast.map(x=>x.npcId),identities);assert.match(a.situation.synthesis.narrative.capture.dependency.need,/öppna skyddsrummet/);assert.doesNotMatch(read(d,a.hook),/försten/);assert.doesNotThrow(()=>validateState(state));
  state.draft=make({target:'healer'});const saved=saveDraft(state,state.activeCampaignId),campaign=state.campaigns[0];
  for(const id of ['learn','get-counter','enter','free','agree','return']){const p=saved.situation.approaches.find(x=>x.id===id),scene=saved.scenes.find(x=>x.key===p.sceneKey);beginScene(state,saved.campaignId,saved.id,scene.id);recordSceneOutcome(state,saved.campaignId,saved.id,scene.id,{action:'Genomfört '+id,consequence:'Insatsen lyckades.',kind:'success',approachId:id,applyChanges:true});}
  assert.equal(campaign.session.world.conditions.peopleExposed,true);assert.equal(campaign.session.world.conditions.returned,true);assert.doesNotThrow(()=>validateState(JSON.parse(JSON.stringify(state))));
});
