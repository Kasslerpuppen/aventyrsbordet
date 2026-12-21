import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {generateOptimal04} from '../dist/optimal04/product-entry.js';
import {optimal04} from '../dist/optimal04/api.js';
import {bindText} from '../dist/optimal04/compile.js';
import {scenarioFieldsMarkup} from '../dist/scenario-view.js';
import {activeBooks,registry} from '../dist/optimal10/shelf.js';
import {deBrutnaEdarnasTidVariants} from '../dist/optimal04/content/revision2/de-brutna-edarnas-tid.js';

const story='optimal-de-brutna-edarnas-tid';
const causes=['a','b','c'];

test('De brutna edarnas tid går via äventyrskatalogen med tre separata orsaksval',()=>{
 assert.ok(registry['de-brutna-edarnas-tid']);
 assert.deepEqual(Object.keys(activeBooks['de-brutna-edarnas-tid']).sort(),causes);
 assert.equal(deBrutnaEdarnasTidVariants.length,3);
 for(const [index,cause] of causes.entries()){
  const out=generateOptimal04({format:'optimal',story,cause,seed:`de-brutna-${cause}-roundtrip`});
  const {adventure}=out;
  assert.equal(adventure.scenario.grundhistoria.id,story);
  assert.equal(adventure.scenario.scener.length,3);
  assert.equal(out.items.length,0,'manuset får inte skapa ersättningsföremål');
  assert.ok(adventure.scenario.scener.every(scene=>scene['läs högt']?.length>80));
  assert.ok(adventure.scenario.scener.every(scene=>scene.actions?.length>=2));
  assert.ok(adventure.scenario.scener.every(scene=>scene.fields.some(field=>field.id==='possible-paths')&&scene.fields.some(field=>field.id==='clues')));
  assert.ok(adventure.generatedScenario.optimal.plan.knowledge.length>0,'kunskapsstödet ska ingå i den sparade planen');
  assert.ok(['setup','support','against','reserve','proposal'].every(key=>adventure.generatedScenario.optimal.plan.knowledge[0][key]?.length>0));
  const decoded=optimal04.decode(adventure.generatedScenario.optimal.code);
  const core=optimal04.generate(adventure.generatedScenario.optimal.code);
  const selectedForms=[decoded.entrance,decoded.middle,decoded.finale];
  const pack=activeBooks['de-brutna-edarnas-tid'][cause];
  for(const [sceneIndex,formKey] of selectedForms.entries()){
   const actual=adventure.scenario.scener[sceneIndex].fields.find(field=>field.id==='clues').text;
   assert.equal(actual,bindText(pack.scenes[sceneIndex].forms[formKey].clues,core.world));
   assert.doesNotMatch(actual,/Se DEL\s*6/i);
   assert.doesNotMatch(actual,/Vad rollpersonerna försöker fastställa|Stöd:|Motbelägg:/);
   assert.doesNotMatch(scenarioFieldsMarkup(adventure.scenario.scener[sceneIndex],text=>String(text)),/\bDEL\s*\d/i);
  }
  const expectedBackground=pack.presentation.background.map(text=>bindText(text,core.world));
  assert.deepEqual(adventure.scenario.bakgrund.delar.map(part=>part.text),expectedBackground);
  assert.equal(adventure.scenario.bakgrund.delar.length,pack.presentation.background.length);
  assert.ok(adventure.cast.every(person=>person.need.startsWith('Vill ')&&!person.need.startsWith('Vill Vill ')&&!person.need.includes('..')));
  const support=adventure.scenario.spelstod;
  assert.ok(support?.includes('Samlat kunskapsstöd för spelledaren:')&&support.includes('Slutsatsgräns:')&&support.includes('Motbelägg:'));
  assert.doesNotMatch(support,/\bDEL\s*\d/i);
  for(const [questionIndex,question] of pack.knowledge.display.entries()){
   const label=`Kunskapsfråga ${questionIndex+1}: ${bindText(question.question,core.world)}`;
   assert.equal(support.split(label).length-1,1);
   for(const key of ['scope','evidence','criteria','support','against','limit','consequences'])if(question[key])assert.ok(support.includes(bindText(question[key],core.world)),`${questionIndex}:${key} ska vara läsbart stöd`);
  }
  assert.ok(adventure.scenario.scener.every(scene=>!scene.fields.some(field=>field.text?.includes('Samlat kunskapsstöd för spelledaren:'))));
  assert.ok(adventure.scenario.scener.every(scene=>!scenarioFieldsMarkup(scene,text=>String(text)).includes('Kunskapsfråga')));
  assert.ok(adventure.scenario.scener.every(scene=>!scene.fields.some(field=>field.text?.includes('Om uppgifterna inte styrkts tidigare:'))));
  if(cause==='a'){
   const edshouse=deBrutnaEdarnasTidVariants[index].scenes.find(scene=>Object.values(scene.forms).some(form=>form.place.includes('Edshusets sal')));
   assert.ok(edshouse,'A ska behålla edshuset som scenplats');
   assert.ok(Object.values(edshouse.forms).filter(form=>form.place.includes('Edshuset')).every(form=>form.placeType==='site'));
  }
  const saved=JSON.parse(JSON.stringify(adventure));
  const reopened=generateOptimal04({format:'optimal',seed:saved.generatedScenario.optimal.code}).adventure;
  assert.deepEqual(reopened.scenario.scener.map(scene=>scene['läs högt']),saved.scenario.scener.map(scene=>scene['läs högt']));
  assert.equal(reopened.generatedScenario.optimal.code,saved.generatedScenario.optimal.code);
 }
});

test('A5 visar sina egna ledtrådar utan A4:s fogledtråd',()=>{
 const out=generateOptimal04({format:'optimal',story,cause:'a',seed:'de-brutna-a5-preview',entrance:'event',middle:'dispute',finale:'pledge'});
 const middle=out.adventure.scenario.scener[1];
 const clues=middle.fields.find(field=>field.id==='clues').text;
 const view=scenarioFieldsMarkup(middle,text=>String(text));
 const pack=activeBooks['de-brutna-edarnas-tid'].a;
 assert.equal(middle.title,pack.scenes[1].forms.dispute.title);
 assert.match(clues,/Utsädesmärkena/);
 assert.doesNotMatch(clues,/öppna fogen/i);
 assert.doesNotMatch(clues,/Se DEL\s*6/i);
 assert.doesNotMatch(view,/Samlat kunskapsstöd för spelledaren/);
 assert.match(out.adventure.scenario.spelstod,/Samlat kunskapsstöd för spelledaren/);
 assert.doesNotMatch(view,/\bDEL\s*\d/i);
});

test('en annan vald scenform behåller lokalt stöd och paketstödet på äventyrsnivå',()=>{
 const out=generateOptimal04({format:'optimal',story,cause:'b',seed:'de-brutna-b-alternative-form',entrance:'event',middle:'incident',finale:'pledge'});
 const middle=out.adventure.scenario.scener[1],view=scenarioFieldsMarkup(middle,text=>String(text));
 assert.equal(middle.title,activeBooks['de-brutna-edarnas-tid'].b.scenes[1].forms.incident.title);
 assert.ok(middle.fields.find(field=>field.id==='clues')?.text.length>0);
 assert.doesNotMatch(view,/Samlat kunskapsstöd för spelledaren|Kunskapsfråga/);
 assert.match(out.adventure.scenario.spelstod,/Kunskapsfråga 1:/);
 assert.match(out.adventure.scenario.spelstod,/Belägg:/);
 assert.match(out.adventure.scenario.spelstod,/Slutsatsgräns:/);
});

test('Under snön behåller samma kod sina tidigare ledtrådar',()=>{
 const code='O04~library3~under-snon~same-code-under-snon-check~court~guide~event~dispute~pledge~human~long~second~first~duty~a';
 const out=generateOptimal04({format:'optimal',seed:code});
 const clues=out.adventure.scenario.scener[1].fields.find(field=>field.id==='clues').text;
 assert.equal(out.adventure.generatedScenario.optimal.code,code);
 assert.equal(createHash('sha256').update(clues).digest('hex'),'f8390591a427b402c53bd2ca3b87de9adff6f52e1a638e033be1d42e32099763');
});
