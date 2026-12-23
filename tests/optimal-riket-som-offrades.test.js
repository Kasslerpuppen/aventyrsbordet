import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
import {optimal04} from '../dist/optimal04/api.js';
import {generateOptimal04} from '../dist/optimal04/product-entry.js';
import {riketVariants} from '../dist/optimal04/content/revision2/riket-som-offrades.js';
import {riketSource} from '../dist/optimal04/content/revision2/riket-som-offrades-source.js';
import {intentSummary,profileForCode} from '../dist/optimal-intent.js';

const bridge=readFileSync(new URL('../dist/campaign-bridge.js',import.meta.url),'utf8');
const selectors=[['event','encounter','choice'],['incident','dispute','demonstration'],['threshold','claimant','pledge']];

function makeCode(cause,seed,slot,selector){
 return optimal04.selectActive({story:'riket-som-offrades',seed,cause,entrance:slot===0?selector:'event',middle:slot===1?selector:'incident',finale:slot===2?selector:'threshold',tone:'human',length:'long',item:'first',portrait:'first',motif:'care'});
}
function saveAndReload(out){
 let saved;const campaignDraft={items:[]};let id=0;
 const context={window:{dispatchEvent(){}},CustomEvent:class{},campaignDraft,structuredClone,newId:()=>String(++id),parentFor:()=>null,saveCampaign:()=>{saved=JSON.stringify(campaignDraft);return true;},visitDesk(){},showToast(){}};
 vm.runInNewContext(bridge,context);context.window.avbordGeneratorHost.addAdventure(out);return JSON.parse(saved);
}

test('all 27 source forms retain local waiting, short and long reads, clues, and selected DEL 5 paths',()=>{
 let checked=0;
 for(const cause of ['a','b','c']){
  const variant=riketVariants.find(pack=>pack.label===riketSource[cause].title);
  assert.ok(variant,`${cause} package is registered`);
  assert.equal(variant.scenes.length,3);
  assert.equal(variant.playProfile,riketSource[cause].playProfile);
  assert.equal(riketSource[cause].forms.length,9);
  for(let sceneIndex=0;sceneIndex<3;sceneIndex++)for(let formIndex=0;formIndex<3;formIndex++){
   const source=riketSource[cause].forms[sceneIndex*3+formIndex],mapped=variant.scenes[sceneIndex].forms[selectors[sceneIndex][formIndex]];
   assert.equal(mapped.sourceId,source.heading.match(/\b([ABC]\d+)\s+–/)?.[1]);
   assert.equal(mapped.readsByLength.short,source['Läs högt – kort']);
   assert.equal(mapped.readsByLength.long,source['Läs högt – lång']);
   assert.equal(mapped.waiting,source['Väntan/uteblivet ingripande']);
   assert.ok(mapped.actions.length>0,`${source.heading} has local actions`);
   assert.ok(mapped.situation.includes(source['Tillämpliga handlingsvägar']));
   checked++;
  }
 }
 assert.equal(checked,27);
});

test('all cause packages are selectable through intent profiles',()=>{
 assert.equal(intentSummary({story:'riket-som-offrades'}).plans,3);
 for(const cause of ['a','b','c']){
  const code=makeCode(cause,`riket-profile-${cause}`,0,'event');
  assert.ok(profileForCode(code)?.profile.experience.length,`${cause} has an experience profile`);
 }
});

test('all 27 forms run through the Optimal generator and preserve the selected package',()=>{
 let checked=0;
 for(const cause of ['a','b','c'])for(let sceneIndex=0;sceneIndex<3;sceneIndex++)for(const selector of selectors[sceneIndex]){
  const result=optimal04.generate(makeCode(cause,`riket-${cause}-${sceneIndex}-${selector}`,sceneIndex,selector));
  assert.equal(result.story,'riket-som-offrades');
  assert.equal(result.selection.cause,cause);
  assert.equal(result.render.scenes.length,3);
  assert.ok(result.render.scenes[sceneIndex].actions.length>0);
  assert.ok(result.render.scenes[sceneIndex]['gm-support']['waiting-consequences']);
  checked++;
 }
 assert.equal(checked,27);
});

test('A7 preview and serialized adventure retain local waiting and adventure-level DEL 6 support',()=>{
 const out=generateOptimal04({format:'optimal',seed:makeCode('a','riket-a7-save',2,'threshold')});
 const adventure=out.adventure,scene=adventure.scenario.scener[2];
 assert.doesNotMatch(JSON.stringify(adventure.scenario),/\{\{(?:contact|expert|authority|opening|middle|finale)\}\}/);
 const expected=riketSource.a.forms[6]['Väntan/uteblivet ingripande'];
 assert.ok(scene.fields.some(field=>field.id==='waiting-consequences'&&field.text.includes(expected)));
 assert.match(adventure.scenario.spelstod,/Är sprickorna vattenvallens tryck/);
 assert.ok(!adventure.scenario.scener[2].fields.some(field=>field.text?.includes('Är sprickorna vattenvallens tryck')));
 const saved=saveAndReload(out),savedAdventure=saved.items.find(item=>item.type==='Äventyr');
 const savedScene=saved.items.find(item=>item.type==='Scen'&&item.parent===savedAdventure.id&&item.scene?.optimalSceneId===savedAdventure.generatedAdventure.scener[2].id);
 assert.ok(savedScene,'A7 scene is saved and reopens');
 assert.ok(savedScene.scene.actions.length>0);
 assert.ok(savedAdventure.note.includes('Är sprickorna vattenvallens tryck'));
 assert.ok(savedAdventure.generatedAdventure.scener[2].fields.some(field=>field.id==='waiting-consequences'&&field.text.includes(expected)));
});
