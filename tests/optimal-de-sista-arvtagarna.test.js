import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
import {optimal04} from '../dist/optimal04/api.js';
import {generateOptimal04} from '../dist/optimal04/product-entry.js';
import {deSistaArvtagarnaVariants} from '../dist/optimal04/content/revision2/de-sista-arvtagarna.js';
import {deSistaArvtagarnaSource as source} from '../dist/optimal04/content/revision2/de-sista-arvtagarna-source.js';
import {intentSummary,profileForCode} from '../dist/optimal-intent.js';

const bridge=readFileSync(new URL('../dist/campaign-bridge.js',import.meta.url),'utf8');
const selectors=[['event','encounter','choice'],['incident','dispute','demonstration'],['threshold','claimant','pledge']];
function makeCode(cause,seed,sceneIndex,selector){
 return optimal04.selectActive({story:'de-sista-arvtagarna',seed,cause,entrance:sceneIndex===0?selector:'event',middle:sceneIndex===1?selector:'incident',finale:sceneIndex===2?selector:'threshold',tone:'human',length:'long',item:'first',portrait:'first',motif:'care'});
}
function saveAndReload(out){
 let saved;const campaignDraft={items:[]};let id=0;
 const context={window:{dispatchEvent(){}},CustomEvent:class{},campaignDraft,structuredClone,newId:()=>String(++id),parentFor:()=>null,saveCampaign:()=>{saved=JSON.stringify(campaignDraft);return true;},visitDesk(){},showToast(){}};
 vm.runInNewContext(bridge,context);context.window.avbordGeneratorHost.addAdventure(out);return JSON.parse(saved);
}

test('all 27 source forms retain local reads, waiting, clues, and selected DEL 5 actions',()=>{
 let checked=0;
 for(const cause of ['a','b','c']){
  const variant=deSistaArvtagarnaVariants.find(pack=>pack.label===source[cause].title);
  assert.ok(variant,`${cause} package is registered`);
  assert.equal(variant.scenes.length,3);assert.equal(source[cause].forms.length,9);
  assert.equal(variant.family,'departure');
  for(let sceneIndex=0;sceneIndex<3;sceneIndex++)for(let formIndex=0;formIndex<3;formIndex++){
   const src=source[cause].forms[sceneIndex*3+formIndex],mapped=variant.scenes[sceneIndex].forms[selectors[sceneIndex][formIndex]];
   assert.equal(mapped.sourceId,src.heading.match(/\b([ABC]\d+)\s+–/)?.[1]);
   assert.equal(mapped.readsByLength.short,src['Läs högt – kort']);
   assert.equal(mapped.readsByLength.long,src['Läs högt – lång']);
   assert.equal(mapped.waiting,src['Väntan/uteblivet ingripande']);
   assert.equal(mapped.clues,src['Ledtrådar och belägg']??'');
   assert.ok(mapped.situation.includes(src['Spelledarsituation']));
   assert.ok(mapped.situation.includes(src['Tillämpliga handlingsvägar']));
   assert.ok(mapped.actions.length>0,`${src.heading} has actions`);
   for(const action of mapped.actions){assert.ok(source[cause].actions.some(row=>row.title===action.way),`${src.heading}: ${action.way} maps to DEL 5`);assert.ok(src['Tillämpliga handlingsvägar'].toLocaleLowerCase('sv-SE').includes(action.way.toLocaleLowerCase('sv-SE')),`${src.heading}: ${action.way} is named by the form`);}
   if(sceneIndex===2)assert.deepEqual([...new Set(mapped.actions.map(action=>action.operation))].sort(),['disperse','settle']);
   checked++;
  }
 }
 assert.equal(checked,27);
});

test('all cause packages are selectable and have intent profiles',()=>{
 assert.equal(intentSummary({story:'de-sista-arvtagarna'}).plans,3);
 const backgrounds=[];
 for(const cause of ['a','b','c']){
  assert.ok(profileForCode(makeCode(cause,`dsa-profile-${cause}`,0,'event'))?.profile.experience.length);
  const variant=deSistaArvtagarnaVariants.find(pack=>pack.label===source[cause].title);
  assert.ok(variant.background.length>=2);
  assert.ok(variant.background.join(' ').includes(source[cause].background));
  assert.ok(!variant.background.includes(source[cause].commonPlayerIntro),'DEL 0 stays out of player facing background');
  backgrounds.push(variant.background.join(' '));
 }
 assert.equal(new Set(backgrounds).size,3,'each cause has its own DEL 1.5 background');
});

test('all 27 forms generate through Optimal with scene-local support and both reads',()=>{
 let checked=0;
 for(const cause of ['a','b','c'])for(let sceneIndex=0;sceneIndex<3;sceneIndex++)for(const selector of selectors[sceneIndex]){
  const result=optimal04.generate(makeCode(cause,`dsa-${cause}-${sceneIndex}-${selector}`,sceneIndex,selector));
  assert.equal(result.story,'de-sista-arvtagarna');assert.equal(result.selection.cause,cause);assert.equal(result.render.scenes.length,3);
  assert.ok(result.render.scenes[sceneIndex].actions.length>0);
  assert.ok(result.render.scenes[sceneIndex]['gm-support']['waiting-consequences']);
  checked++;
 }
 assert.equal(checked,27);
});

test('generated A package saves, serializes and reopens its selected scene support',()=>{
 const out=generateOptimal04({format:'optimal',story:'optimal-de-sista-arvtagarna',cause:'a',seed:'dsa-save-reopen'});
 const adventure=out.adventure,scenario=adventure.scenario;
 assert.equal(scenario.grundhistoria.id,'optimal-de-sista-arvtagarna');
 assert.match(scenario.spelstod,/Är gårdarna övergivna\?/);
 assert.match(scenario.spelstod,/Kan ledaren tala för grenen\?/);
 assert.ok(!adventure.secret.includes(source.a.commonGmSupport),'DEL 0 stays out of saved adventure notes');
 assert.ok(!scenario.bakgrund.delar.some(part=>part.text===source.a.commonPlayerIntro),'DEL 0 stays out of player facing background');
 const saved=saveAndReload(out),savedAdventure=saved.items.find(item=>item.type==='Äventyr');
 assert.ok(savedAdventure,'adventure is saved');
 assert.ok(savedAdventure.note.includes('Är gårdarna övergivna?'));
 assert.ok(!savedAdventure.note.includes('Under färden erbjuder västerns drottning'));
 assert.equal(savedAdventure.generatedAdventure.scener.length,3);
 const generated=savedAdventure.generatedAdventure.scener;
 for(const scene of generated){
  const wait=scene.fields.find(field=>field.id==='waiting-consequences');
  assert.ok(wait?.text,'serialized scene keeps waiting field');
  assert.ok(scene.actions.length>0,'serialized scene keeps actions');
 }
 const originalForms=source.a.forms;
 for(const scene of generated){
  const wait=scene.fields.find(field=>field.id==='waiting-consequences').text;
  assert.ok(originalForms.some(form=>form['Väntan/uteblivet ingripande']===wait));
 }
 assert.deepEqual(out.items,[],'DEL 7 record remains unavailable under the shared one-or-two item contract');
});
