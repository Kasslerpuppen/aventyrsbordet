import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
import {generateAdventure,scenarioFormats,scenarioStories,rerollOptimal} from './fixtures/archived-optimal-product.js';
import {validScenario} from '../dist/scenario-contract.js';

const bridge=readFileSync(new URL('../dist/campaign-bridge.js',import.meta.url),'utf8');
function saveAndReopen(out){
 let id=0,saved;const campaignDraft={items:[]};
 const context={window:{dispatchEvent(){return true;}},CustomEvent:class{},campaignDraft,structuredClone,
  newId:()=>String(++id),parentFor:()=>null,saveCampaign:()=>{saved=JSON.stringify(campaignDraft);return true;},visitDesk(){},showToast(){}};
 vm.runInNewContext(bridge,context);context.window.avbordGeneratorHost.addAdventure(out);
 return JSON.parse(saved);
}

test('only Optimal is offered and retired adventure formats fail clearly',()=>{
 assert.deepEqual(Object.keys(scenarioFormats),['optimal']);
 assert.ok(scenarioStories.length>0&&scenarioStories.every(story=>story.format==='optimal'));
 for(const format of ['protector','journey','protection','sidequest'])assert.throws(()=>generateAdventure({format,seed:'retired-format'}),new RegExp(`avvecklats.*Optimal`));
 assert.throws(()=>generateAdventure({format:'unknown'}),/Okänt äventyrsformat.*Optimal/);
 assert.throws(()=>generateAdventure({format:'optimal',story:'journey-1'}),/inte tillgänglig.*Optimal/);
 assert.throws(()=>generateAdventure({seed:'F39:retired'}),/äldre äventyrskoden.*avvecklats/);
});

test('Optimal 1.1 and 1.2 generate, reroll, save and reopen through the campaign bridge',()=>{
 const cases=[
  {story:'optimal-ryttare-i-natten',seed:'active-optimal-11',realm:'Slumpa',layout:'court',reroll:['layout','service'],expected:'service'},
  {story:'optimal-de-sista-arvtagarna-v2',seed:'active-optimal-12',realm:'north',dynastisktAnsprak:'arvmarke',reroll:['dynastisktAnsprak','uppbord'],expected:'uppbord'},
 ];
 for(const options of cases){
  const {reroll,expected,...selection}=options;
  const original=generateAdventure({format:'optimal',cause:'a',...selection});
  assert.equal(original.adventure.scenario.generator.format,'optimal');
  assert.ok(validScenario(original.adventure,new Set(original.places.map(place=>place.id))));
  assert.ok(original.npcs.every(person=>person.rules?.statBlock));
  const code=original.adventure.generatedScenario.optimal.code;
  const nextCode=rerollOptimal(code,...reroll);
  assert.notEqual(nextCode,code);
  const rerolled=generateAdventure({seed:nextCode});
  assert.equal(rerolled.adventure.generatedScenario.optimal.selection[reroll[0]],expected);
  assert.ok(validScenario(rerolled.adventure,new Set(rerolled.places.map(place=>place.id))));
  const reopened=saveAndReopen(rerolled),adventure=reopened.items.find(item=>item.type==='Äventyr');
  assert.ok(adventure);
  assert.equal(adventure.generatedScenario.optimal.code,nextCode);
  assert.equal(adventure.generatedAdventure.scener.length,rerolled.adventure.scenario.scener.length);
  const scenes=reopened.items.filter(item=>item.type==='Scen'&&item.parent===adventure.id);
  assert.equal(scenes.length,rerolled.adventure.scenes.length);
  assert.ok(scenes.some(scene=>scene.scene?.openingScene));
  assert.ok(scenes.some(scene=>scene.scene?.endingScene));
 }
});
