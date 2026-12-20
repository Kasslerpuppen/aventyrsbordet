import test from 'node:test';
import assert from 'node:assert/strict';
import {optimal04} from '../dist/optimal04/api.js';
import {registry,books} from '../dist/optimal10/shelf.js';
import {revisionCatalog} from '../dist/optimal04/content/revision2/index.js';
import {underSnonSource} from '../dist/optimal04/content/revision2/under-snon-source.js';
import {bindText} from '../dist/optimal04/compile.js';

const axes=[['event','encounter','choice'],['incident','dispute','demonstration'],['threshold','claimant','pledge']];
const sceneKeys=['entrance','middle','finale'];
const selections=[['short','long']];

test('Under snön realizes all 27 authored forms and 54 reads through V20',()=>{
 let count=0;
 for(const cause of ['a','b','c']) for(let scene=0;scene<3;scene++) for(let form=0;form<3;form++) for(const length of selections[0]){
  const options={story:'under-snon',seed:`under-snon-${cause}-${scene}-${form}-${length}`,cause,length};
  for(let i=0;i<3;i++)options[sceneKeys[i]]=axes[i][i===scene?form:0];
  const code=optimal04.selectActive(options,registry,revisionCatalog);
  const result=optimal04.generate(code,registry,revisionCatalog,books);
  const source=underSnonSource[['a','b','c'].indexOf(cause)].scenes[scene].forms[form];
  const card=result.v20.adventure[scene];
  assert.equal(card['scene-name'],source.title.replace('Signes','Hennes').replace('Signe','henne'));
  const chosen=revisionCatalog['under-snon'][cause].scenes[scene].forms[axes[scene][form]];
  assert.equal(card['read-aloud'],bindText(chosen.readsByLength[length],result.world));
  assert.doesNotMatch(JSON.stringify(card),/\{\{[a-z]+\}\}/);
  assert.ok(card['gm-support']['gm-situation'].length>80);
  assert.ok(card['gm-support']['clues'].length>80);
  assert.ok(result.render.literary.scenes[scene].blocks.includes(`under-snon.${['opening','middle','finale'][scene]}.${axes[scene][form]}`));
  count++;
 }
 assert.equal(count,54);
});

test('cause plans preserve separate causal truths and final operation contracts',()=>{
 const secrets=['dödade Einar','ingrep när Einar höll fast','dog av naturliga orsaker'];
 for(const [i,cause] of ['a','b','c'].entries()){
  const code=optimal04.selectActive({story:'under-snon',seed:`cause-${cause}`,cause},registry,revisionCatalog);
  const result=optimal04.generate(code,registry,revisionCatalog,books);
  assert.match(result.render.secret,new RegExp(secrets[i].replace(/[.*+?^${}()|[\]\\]/g,'\\$&')));
  assert.deepEqual(result.plan.strategies.filter(x=>x.slot==='finale'&&x.id.endsWith('/main')).map(x=>x.operation).sort(),['publish','reconcile']);
 }
});

test('Under snön registreras i vanliga kataloger och projiceras till redigerbara scenkort',async()=>{
 const {generateOptimal04}=await import('../dist/optimal04/product-entry.js');
 const {activeBooks}=await import('../dist/optimal10/shelf.js');
 assert.ok(activeBooks['under-snon']);
 for(const cause of ['a','b','c']){
  const out=generateOptimal04({format:'optimal',story:'optimal-under-snon',cause,seed:`product-under-snon-${cause}`});
  const adventure=out.adventure;
  assert.equal(adventure.scenario.grundhistoria.id,'optimal-under-snon');
  assert.equal(adventure.scenario.scener.length,3);
  assert.ok(out.npcs.length>=3);
  assert.ok(out.places.length>=1);
  assert.ok(out.items.length>=2);
  assert.ok(adventure.scenario.scener.every((scene,i)=>scene['läs högt']?.length>0&&adventure.scenes[i].read===scene['läs högt']));
  for(const scene of adventure.scenario.scener)assert.doesNotMatch(JSON.stringify(scene),/\{\{[a-z]+\}\}/);
  const code=adventure.generatedScenario.optimal.code,core=optimal04.generate(code,registry,revisionCatalog,books);
  assert.ok(core.text.includes(adventure.scenario.scener[0]['läs högt']));
  assert.ok(adventure.scenario.scener.every(scene=>scene.personIds.every(id=>adventure.cast.some(person=>person.key===id))));
 }
});
