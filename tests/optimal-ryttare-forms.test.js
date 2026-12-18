import test from 'node:test';
import assert from 'node:assert/strict';
import {optimal04} from '../dist/optimal04/api.js';
import {generateOptimal04} from '../dist/optimal04/product-entry.js';
import {bindText} from '../dist/optimal04/compile.js';
import {ryttareForms} from '../dist/optimal04/content/revision2/ryttare-forms.js';

const causes=['a','b','c'];
const selectors=[['event','encounter','choice'],['incident','dispute','demonstration'],['threshold','claimant','pledge']];
const axes={
 layout:['court','service'],person:['keeper','guide'],entrance:selectors[0],middle:selectors[1],finale:selectors[2],
 tone:['human','dark','epic'],length:['short','long','mixed'],item:['first','second'],portrait:['first','second'],motif:['care','duty','inheritance']
};
const formAt=(cause,index,selection)=>ryttareForms[cause][index][selection[['entrance','middle','finale'][index]]];

for(const cause of causes)test(`27 källformer i ${cause.toUpperCase()} realiseras i längdval och V20`,()=>{
 let count=0;
 for(let index=0;index<3;index++)for(const formName of selectors[index])for(const length of axes.length){
  const options={story:'ryttare-i-natten',cause,seed:`ryttare-forms-${cause}-${index}-${formName}-${length}`,
   entrance:'event',middle:'incident',finale:'threshold',tone:'human',length,item:'first',portrait:'first',motif:'care',layout:'court',person:'keeper'};
  options[['entrance','middle','finale'][index]]=formName;
  const code=optimal04.selectPolished(options),r=optimal04.generate(code),source=formAt(cause,index,options),scene=r.v20.adventure[index];
  assert.equal(scene['scene-name'],source.title);
  assert.equal(scene.place,r.world.places[index].name);
  for(const slot of source.foreground){assert.ok(r.world.people.some(person=>person.slot===slot),`Missing bound person ${slot}`);assert.ok(r.render.scenes[index].personSlots.includes(slot),`V20 lost bound person ${slot}`);}
  assert.equal(scene['read-aloud'],bindText(source.readsByLength[length==='mixed'&&index===1?'short':length==='mixed'?'long':length],r.world));
  assert.equal(scene['gm-support'].clues.startsWith(bindText(source.clues,r.world)),true);
  assert.equal(scene['gm-support'].quest,bindText(source.quest||r.render.goal,r.world));
  if(source.stakes)assert.equal(scene['gm-support'].stakes,bindText(source.stakes,r.world));else assert.ok(scene['gm-support'].stakes);
  const paths=scene['gm-support']['possible-paths'];
  const successes=scene['gm-support']['success-consequences'];
  const failures=scene['gm-support']['failure-consequences'];
  assert.ok(paths&&successes&&failures,`${cause}/${index}/${formName} retains actions and both outcomes`);
  for(const action of source.actions){
   assert.ok(paths.includes(action.way),`Missing player choice: ${action.way}`);
   assert.ok(successes.includes(action.success),`Missing success consequence: ${action.success}`);
   assert.ok(failures.includes(action.failure),`Missing failure consequence: ${action.failure}`);
  }
  assert.doesNotMatch(JSON.stringify(scene),/\{\{[a-z]+\}\}/,'semantic tokens bind before V20');
  count++;
 }
 assert.equal(count,27,'all 9 forms × short, long and mixed-length behavior');
});

test('V20 visar manusets kompletta scenform efter projektion och innehållsexport',()=>{
 for(const cause of causes)for(let index=0;index<3;index++)for(const formName of selectors[index])for(const length of ['short','long']){
  const options={story:'ryttare-i-natten',cause,seed:`ryttare-v20-${cause}-${index}-${formName}-${length}`,
   entrance:'event',middle:'incident',finale:'threshold',tone:'human',length,item:'first',portrait:'first',motif:'care',layout:'court',person:'keeper'};
  options[['entrance','middle','finale'][index]]=formName;
  const code=optimal04.selectPolished(options),core=optimal04.generate(code),out=generateOptimal04({format:'optimal',seed:`O05~adventure~${code}`}),scene=out.adventure.scenario.scener[index],source=formAt(cause,index,options);
  assert.equal(scene.title,source.title);
  assert.equal(scene['läs högt'],bindText(source.readsByLength[length],core.world));
  assert.equal(scene.plats.name,core.world.places[index].name);
  for(const slot of source.foreground){const binding=out.adventure.cast.find(person=>person.key===slot),person=out.npcs.find(npc=>npc.id===binding?.npcId);assert.ok(person,`No saved person card for ${slot}`);assert.ok(scene.personIds.includes(slot),`V20 scene is not linked to ${slot}`);}
  assert.equal(scene.fields.find(x=>x.id==='clues').text.includes(bindText(source.clues,core.world)),true);
  assert.ok(validV20(out.adventure.scenario));
  assert.ok(core.text.includes(scene['läs högt']));
  assert.ok(core.text.includes(source.actions[0].way));
  assert.ok(core.text.includes(source.actions[0].success));
  assert.ok(core.text.includes(source.actions[0].failure));
 }
});

function validV20(scenario){
 return scenario.schema?.id==='aventyrsbordet.adventure'&&scenario.schema?.version==='2.0.0'&&scenario.scener?.length===3&&scenario.scener.every(scene=>scene.fields?.some(field=>field.id==='possible-paths'&&field.text.trim())&&scene.fields.some(field=>field.id==='success-consequences'&&field.text.trim())&&scene.fields.some(field=>field.id==='failure-consequences'&&field.text.trim()));
}

test('A/B/C/alla axlar: kärnan godtar varje tillåten kombination reproducerbart',()=>{
 let count=0;
 const keys=Object.keys(axes);
 function visit(index,selection){
  if(index<keys.length){const key=keys[index];for(const value of axes[key])visit(index+1,{...selection,[key]:value});return;}
  for(const cause of causes){
   const options={story:'ryttare-i-natten',cause,seed:`ryttare-matrix-${cause}-${Object.values(selection).join('-')}`,...selection};
   const code=optimal04.selectPolished(options),r=optimal04.generate(code);
   assert.equal(r.selection.cause,cause);
   assert.equal(r.v20.adventure.length,3);
   for(let scene=0;scene<3;scene++){
    const source=formAt(cause,scene,selection);
    assert.equal(r.v20.adventure[scene]['scene-name'],source.title);
    assert.equal(r.v20.adventure[scene]['read-aloud'],bindText(source.readsByLength[selection.length==='mixed'&&scene===1?'short':selection.length==='mixed'?'long':selection.length],r.world));
   }
   count++;
  }
 }
 visit(0,{});
 assert.equal(count,34992);
});
