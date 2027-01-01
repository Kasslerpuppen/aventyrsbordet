import test from 'node:test';
import assert from 'node:assert/strict';
import {optimal04} from '../dist/optimal04/api.js';
import {generateOptimal04,rerollOptimalWithLocks} from '../dist/optimal04/product-entry.js';
import {generateAdventure} from './fixtures/archived-optimal-product.js';
import {validScenario} from '../dist/scenario-contract.js';
import {activeBooks} from '../dist/optimal10/shelf.js';
import {experienceProfiles} from '../dist/optimal04/content/revision3/preferences.js';
import {huvudstadForms} from '../dist/optimal04/content/revision2/huvudstad-forms.js';
import {bindText} from '../dist/optimal04/compile.js';

const story='nar-huvudstaden-fick-hjul';
const selectors=[['entrance',['event','encounter','choice']],['middle',['incident','dispute','demonstration']],['finale',['threshold','claimant','pledge']]];
const cases=[];
const register=(name,fn)=>{cases.push([name,fn]);test(name,fn);};
export function runHuvudstadTests(){return cases.map(([name,fn])=>{fn();return name;});}

register('När huvudstaden fick hjul är registrerad i samtliga tre orsaksvarianter',()=>{
 assert.deepEqual(Object.keys(activeBooks[story]).sort(),['a','b','c']);
 for(const cause of ['a','b','c'])assert.ok(experienceProfiles[story][cause]);
});

register('alla 27 scenformer levererar sina 54 redaktionella uppläsningar',()=>{
 let count=0;
 for(const cause of ['a','b','c'])for(const [index,[axis,forms]] of selectors.entries())for(const form of forms)for(const length of ['short','long']){
  const options={story,cause,seed:`capital-${cause}-${index}-${form}-${length}`,entrance:'event',middle:'incident',finale:'threshold',length};
  options[axis]=form;
  const code=optimal04.selectPolished(options),r=optimal04.generate(code),source=huvudstadForms[cause][['opening','middle','finale'][index]][forms.indexOf(form)];
  assert.equal(r.v20.adventure[index]['scene-name'],source.title.split(' – ').slice(1).join(' – '));
  assert.equal(r.v20.adventure[index]['read-aloud'],bindText(source[length],r.world));
  assert.doesNotMatch(JSON.stringify(r.v20.adventure[index]),/\{\{[a-z]+\}\}/,'världsbindningar ska lösas före export');
  assert.ok(r.v20.adventure[index]['gm-support']['possible-paths']);
  assert.ok(r.v20.adventure[index]['gm-support']['success-consequences']);
  assert.ok(r.v20.adventure[index]['gm-support']['failure-consequences']);
  count++;
 }
 assert.equal(count,54);
});

register('manuella omval och låsningar bevarar övriga val',()=>{
 const base=optimal04.selectPolished({story,cause:'b',seed:'capital-manual',entrance:'event',middle:'incident',finale:'threshold',length:'long',tone:'dark',item:'second',motif:'duty'});
 const before=optimal04.decode(base),next=optimal04.decode(optimal04.reroll(base,'entrance','choice'));
 assert.equal(next.entrance,'choice');
 for(const key of [...Object.keys(optimal04.axes),'cause'])if(key!=='entrance')assert.equal(next[key],before[key]);
 for(const [axis,values] of Object.entries({...optimal04.axes,cause:['a','b','c']}))for(const value of values){
  const selected=optimal04.decode(optimal04.reroll(base,axis,value));
  assert.equal(selected[axis],value,`${axis} manuellt omvaldes`);
  for(const key of [...Object.keys(optimal04.axes),'cause'])if(key!==axis)assert.equal(selected[key],before[key],`${key} ändrades vid omval av ${axis}`);
 }
 const wrapped=`O05~adventure~${base}`;
 const locked=rerollOptimalWithLocks(wrapped,'capital-lock-seed',['cause','entrance','item','motif']);
 const after=optimal04.decode(locked.split('~').slice(2).join('~'));
 for(const key of ['cause','entrance','item','motif'])assert.equal(after[key],before[key]);
});

register('automatisk val och V20-kompatibel sparstruktur fungerar',()=>{
 const generated=generateAdventure({format:'optimal',story:`optimal-${story}`,seed:'capital-v20-compatibility'});
 const adventure=generated.adventure;
 assert.equal(adventure.scenario.grundhistoria.id,`optimal-${story}`);
 assert.equal(adventure.scenario.scener.length,3);
 assert.ok(validScenario(adventure,new Set(generated.places.map(place=>place.id))));
 const roundTrip=JSON.parse(JSON.stringify(adventure));
 assert.equal(roundTrip.generatedScenario.optimal.code,adventure.generatedScenario.optimal.code);
 assert.deepEqual(roundTrip.scenario.scener.map(scene=>scene['läs högt']),adventure.scenario.scener.map(scene=>scene['läs högt']));
 const reopened=generateOptimal04({format:'optimal',seed:roundTrip.generatedScenario.optimal.code});
 assert.deepEqual(reopened.adventure.scenario.scener.map(scene=>scene['läs högt']),roundTrip.scenario.scener.map(scene=>scene['läs högt']));
});
