import test from 'node:test';
import assert from 'node:assert/strict';
import {generateOptimal04} from '../dist/optimal04/product-entry.js';
import {optimal04} from '../dist/optimal04/api.js';
import {rerollOptimal,rerollOptimalWithLocks} from '../dist/optimal04/product-entry.js';
import {activeBooks} from '../dist/optimal10/shelf.js';
import {experienceProfiles} from '../dist/optimal04/content/revision3/preferences.js';
import {generateAdventure,scenarioFormats,optimalAxes,optimalActiveAxes} from './fixtures/archived-optimal-product.js';
import {validScenario} from '../dist/scenario-contract.js';
import {scenarioFieldsMarkup} from '../dist/scenario-view.js';

test('Ryttare i natten har aktiva, profilerade A/B/C-planer',()=>{
 const plan=activeBooks['ryttare-i-natten'];assert.ok(plan);assert.deepEqual(Object.keys(plan).sort(),['a','b','c']);
 assert.equal(scenarioFormats.optimal.label,'Optimal');
 for(const cause of ['a','b','c'])assert.ok(experienceProfiles['ryttare-i-natten'][cause]);
});
test('ordinarie produktväg slumpväljer alla axlar, inklusive uppläsningslängd',()=>{
 const allowed={...optimalAxes,cause:optimalActiveAxes.cause},counts=Object.fromEntries(Object.entries(allowed).map(([axis,values])=>[axis,Object.fromEntries(values.map(value=>[value,0]))])),vectors=new Set();
 for(let i=0;i<1000;i++){
  const out=generateAdventure({format:'optimal',story:'optimal-ryttare-i-natten',seed:`product-auto-${i}`}),a=out.adventure,d=optimal04.decode(a.generatedScenario.seed);
  vectors.add(Object.keys(allowed).map(axis=>d[axis]).join('|'));
  for(const [axis] of Object.entries(allowed))counts[axis][d[axis]]++;
  const {story:storyId,...selection}=d;assert.deepEqual(a.generatedScenario.optimal.selection,selection);
  assert.ok(a.scenes.every((scene,index)=>scene.read===a.scenario.scener[index]['läs högt']&&scene.read.length>0));
  assert.ok(a.generatedScenario.optimal.requirements.every(q=>q.level!=='required'||q.evidence.length>0));
 }
 for(const [axis,values] of Object.entries(counts))for(const [value,count] of Object.entries(values))assert.ok(count>0,`${axis}:${value} valdes aldrig: ${JSON.stringify(values)}`);
 assert.ok(vectors.size>900,`För få unika axelvektorer: ${vectors.size}`);
});
test('ordinarie produktväg respekterar manuella val och samma seed återger samma innehåll',()=>{
 const manual={cause:'c',layout:'service',person:'guide',entrance:'choice',middle:'dispute',finale:'pledge',tone:'epic',length:'short',item:'second',portrait:'second',motif:'inheritance'},options={format:'optimal',story:'optimal-ryttare-i-natten',seed:'product-manual-repro',...manual},first=generateAdventure(options),again=generateAdventure(options),d=optimal04.decode(first.adventure.generatedScenario.seed);
 for(const [axis,value] of Object.entries(manual))assert.equal(d[axis],value,`${axis} manuellt val åsidosattes`);
 const snapshot=out=>JSON.stringify({selection:optimal04.decode(out.adventure.generatedScenario.seed),reads:out.adventure.scenes.map(s=>s.read),people:out.npcs.map(n=>[n.name,n.appearance,n.goal,n.line]),places:out.places.map(p=>[p.name,p.description,p.use,p.placeContext.setting])});
 assert.equal(snapshot(first),snapshot(again));
});
for(const cause of ['a','b','c'])test(`Ryttare i natten ${cause.toUpperCase()} genererar reproducerbart O04-äventyr`,()=>{
 const options={format:'optimal',story:'optimal-ryttare-i-natten',cause,seed:`ryttare-test-${cause}`};
 const first=generateOptimal04(options),again=generateOptimal04(options),a=first.adventure;
 assert.equal(a.generatedScenario.optimal.code,again.adventure.generatedScenario.optimal.code);
 assert.match(a.generatedScenario.optimal.code,new RegExp(`~ryttare-i-natten~[^~]+~.*~${cause}$`));
 assert.equal(a.scenario.grundhistoria.id,'optimal-ryttare-i-natten');
 assert.equal(a.scenario.scener.length,3);assert.ok(first.npcs.length>=3);assert.ok(first.places.length>=1);
 assert.ok(first.items.length>=2);
 const toolNames=activeBooks['ryttare-i-natten'][cause].implements.map(item=>item.name);
 if(cause==='a')assert.ok(toolNames.includes('Vagnens dragrep'));
 if(cause==='b')assert.ok(toolNames.includes('Förrådsbodens nyckel'));
 if(cause==='c')assert.ok(toolNames.includes('Trossens klövjesadel'));
});

for(const cause of ['a','b','c'])test(`Ryttare i natten ${cause.toUpperCase()} går genom Optimal 1.1 och behåller semantiska bindningar`,()=>{
 const seed=`ryttare-optimal11-${cause}`;
 const base=optimal04.selectPolished({story:'ryttare-i-natten',cause,seed});
 const code=`O05~adventure~${base}`;
 const first=generateOptimal04({format:'optimal',seed:code}),again=generateOptimal04({format:'optimal',seed:code});
 const a=first.adventure,m=a.generatedScenario.optimal,againMeta=again.adventure.generatedScenario.optimal;
 assert.equal(m.edition.version,'1.1.0');
 assert.equal(m.code,againMeta.code);
 const textSnapshot=x=>JSON.stringify({title:x.adventure.title,hook:x.adventure.hook,secret:x.adventure.secret,scenes:x.adventure.scenario.scener.map(({title,role,fields,situation,handling,framgang,misslyckande})=>({title,role,fields,situation,handling,framgang,misslyckande})),people:x.npcs.map(({name,goal,line})=>({name,goal,line})),places:x.places.map(({name,description,use})=>({name,description,use})),items:x.items.map(({name,appearance,history,limits})=>({name,appearance,history,limits}))});
 assert.equal(textSnapshot(first),textSnapshot(again),'samma explicita seed ska återge samma äventyrstext och bundna innehåll');
 assert.equal(m.selection.cause,cause);
 assert.equal(a.scenario.schema.id,'aventyrsbordet.adventure');
 assert.equal(a.scenario.schema.version,'2.0.0');
 assert.equal(a.scenario.generator.version,'20.0.0');
 assert.equal(a.scenario.generator.format,'optimal');
 assert.ok(validScenario(a,new Set(first.places.map(p=>p.id))));
 assert.equal(a.scenario.scener.length,3);
 const fieldIds=['gm-situation','task','actors','clues','possible-paths','success-consequences','failure-consequences','waiting-consequences'];
 for(const [index,scene] of a.scenario.scener.entries()){
  assert.deepEqual(scene.fields.map(f=>f.id),fieldIds,`${scene.role} maps all Optimal content into V20 fields`);
  assert.ok(scene.fields.every(f=>typeof f.label==='string'&&f.label.trim()&&typeof f.text==='string'&&f.text.trim()),`${scene.role} V20 fields have labels and text`);
  assert.equal(scene.situation,scene.fields[0].text);
  assert.equal(scene.handling,scene.fields[4].text);
  if(scene.trials){
   assert.ok(scene.trials.length>0,`${scene.role} retains the structured trials behind its V20 summary`);
   assert.ok(scene.framgang&&scene.misslyckande,`${scene.role} retains the generic V20 outcome summaries`);
   assert.ok(scenarioFieldsMarkup(scene,String).length>0,`${scene.role} renders its structured V20 support`);
  }else{
   assert.equal(scene.framgang,scene.fields[5].text);
   assert.equal(scene.misslyckande,scene.fields[6].text);
  }
  assert.equal(a.scenes[index].text,scene.handling);
  assert.equal(a.scenes[index].placeId,scene.plats.id);
  assert.ok(scene.personIds.every(key=>a.cast.some(slot=>slot.key===key)));
 }
 assert.ok(first.npcs.some(n=>n.id===a.scenario.bakgrund.fakta.person.generatorId));
 assert.ok(first.items.every(i=>i.kind==='story'&&i.slot&&i.owner));
 const ids=new Set([...first.npcs,...first.places,...first.items].map(x=>x.id));
 for(const [slot,id] of Object.entries(m.bindings))assert.ok(ids.has(id),`${slot} pekar på ett existerande kort`);
 for(const scene of a.scenario.scener)assert.ok(first.places.some(p=>p.id===scene.plats.id));
 assert.ok(a.scenario.guide[1].text.trim());
});

test('Optimal 1.1 omval behåller övriga val som låsta och byter bara vald axel',()=>{
 const base=optimal04.selectPolished({story:'ryttare-i-natten',cause:'a',seed:'ryttare-reroll'});
 const code=`O05~adventure~${base}`;
 const before=optimal04.decode(base);
 for(const [axis,value] of [['cause','b'],['layout','court'],['person','guide'],['entrance','choice'],['middle','incident'],['finale','pledge'],['tone','epic'],['length','short'],['item','second'],['portrait','first'],['motif','care']]){
  const next=rerollOptimal(code,axis,value),wrapped=next.split('~').slice(0,2).join('~'),nextBase=next.split('~').slice(2).join('~'),after=optimal04.decode(nextBase);
  assert.equal(wrapped,'O05~adventure');assert.equal(after[axis],value);
  for(const key of [...Object.keys(optimal04.axes),'cause'])if(key!==axis)assert.equal(after[key],before[key],`${key} ändrades vid omval av ${axis}`);
  const generated=generateOptimal04({format:'optimal',seed:next});
  assert.equal(generated.adventure.generatedScenario.optimal.selection.cause,after.cause);
 }
});

test('Optimal 1.1 låsbaserat omval bevarar låsta axlar och reproducerar de olåsta',()=>{
 const base=optimal04.selectPolished({story:'ryttare-i-natten',cause:'b',seed:'ryttare-lock-base'}),code=`O05~adventure~${base}`;
 const before=optimal04.decode(base),locks=['cause','layout','item','motif'];
 const first=rerollOptimalWithLocks(code,'ryttare-lock-next',locks),again=rerollOptimalWithLocks(code,'ryttare-lock-next',locks);
 assert.equal(first,again);assert.ok(first.startsWith('O05~adventure~'));
 const next=optimal04.decode(first.split('~').slice(2).join('~'));
 for(const axis of locks)assert.equal(next[axis],before[axis]);
 assert.ok(Object.keys(optimal04.axes).some(axis=>!locks.includes(axis)&&next[axis]!==before[axis]));
 const generated=generateOptimal04({format:'optimal',seed:first});
 assert.equal(generated.adventure.generatedScenario.optimal.selection.cause,'b');
});
