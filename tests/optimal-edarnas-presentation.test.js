import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
import {optimal04} from '../dist/optimal04/api.js';
import {generateOptimal04} from '../dist/optimal04/product-entry.js';
import {bindText} from '../dist/optimal04/compile.js';
import {deBrutnaEdarnasVariants} from '../dist/optimal04/content/revision2/de-brutna-edarnas-tid.js';
import {deBrutnaEdarnasSource as source} from '../dist/optimal04/content/revision2/de-brutna-edarnas-tid-source.js';
import {deBrutnaEdarnasPaths as paths} from '../dist/optimal04/content/revision2/de-brutna-edarnas-paths.js';
import {actionCardPresentation,afterplayPresentation,displayConditionText,scenarioActionCardsMarkup,scenarioFieldsMarkup} from '../dist/scenario-view.js';
const generatorUi=readFileSync(new URL('../dist/generator-ui.js',import.meta.url),'utf8');

const bridge=readFileSync(new URL('../dist/campaign-bridge.js',import.meta.url),'utf8');
function generate(cause,seed,entrance='event'){
 const code=optimal04.selectActive({story:'de-brutna-edarnas-tid',cause,seed,entrance,middle:'dispute',finale:'pledge',tone:'human',length:'long',item:'first',portrait:'first',motif:'duty'});
 return generateOptimal04({format:'optimal',seed:code});
}
function saveAndReload(out){
 let saved;const campaignDraft={items:[]};let id=0;
 const context={window:{dispatchEvent(){}},CustomEvent:class{},campaignDraft,structuredClone,newId:()=>String(++id),parentFor:()=>null,saveCampaign:()=>{saved=JSON.stringify(campaignDraft);return true;},visitDesk(){},showToast(){}};
 vm.runInNewContext(bridge,context);context.window.avbordGeneratorHost.addAdventure(out);return JSON.parse(saved);
}
function nameBindingWorld(out){
 const people=out.adventure.cast.map(slot=>({slot:slot.key,name:out.npcs.find(npc=>npc.id===slot.npcId).name}));
 return {people,places:[],items:[]};
}

test('each package generator background contains only its DEL 1.5 paragraphs; DEL 6 stays separate',()=>{
 for(const cause of ['a','b','c']){
  const out=generate(cause,`edarnas-background-${cause}`),variant=deBrutnaEdarnasVariants.find(p=>p.label.startsWith(`Paket ${cause.toUpperCase()}`));
  const expected=variant.background.map(text=>bindText(text,nameBindingWorld(out)));
  assert.deepEqual(out.adventure.scenario.bakgrund.delar.map(part=>part.text),expected);
  const support=out.adventure.scenario.spelstod;
  assert.equal((support.match(/Kunskapsfråga \d:/g)??[]).length,3);
  assert.doesNotMatch(support,/\b(?:Se )?DEL \d/);
  assert.doesNotMatch(support,/Omfattning: .*Kunskapsfråga/);
  assert.notEqual(out.adventure.scenario.bakgrund.fakta.bevis,variant.knowledge.questions.map(q=>q.question).join(' '));
 }
});

function references(row){const out=[];for(const segment of String(row??'').split(/;\s*/)){for(const group of segment.matchAll(/DEL 5:\s*((?:\*\*[^*]+\*\*(?:\s+eller\s+)?)+)/g)){const approach=segment.slice(0,group.index).replace(/[\s(]+$/,'').replace(/[.;]+$/,'').trim();for(const match of group[1].matchAll(/\*\*([^*]+)\*\*/g))out.push({title:match[1],approach});}}return out;}
function cleanPathText(text){return text.replace(/\s*\(se\s+DEL\s+\d+(?:\.\d+)?[^)]*\)/gi,'').replace(/\s*\bse\s+DEL\s+\d+(?:\.\d+)?(?::\s*[^.!?]*(?:[.!?]|$))?/gi,'').replace(/\s*\(DEL\s+\d+(?:\.\d+)?(?::[^)]*)?\)/gi,'').trim();}

test('all 27 A/B/C scene forms map each DEL 5 reference to its own detailed action card',()=>{
 const selectors=[['event','encounter','choice'],['incident','dispute','demonstration'],['threshold','claimant','pledge']];
 let checked=0;
 for(const cause of ['a','b','c']){
  const variant=deBrutnaEdarnasVariants.find(p=>p.label.startsWith(`Paket ${cause.toUpperCase()}`));
  for(const [sceneIndex,slot] of ['opening','middle','finale'].entries())for(const [formIndex,src] of source[cause][slot].entries()){
   const mapped=variant.scenes[sceneIndex].forms[selectors[sceneIndex][formIndex]],refs=references(src['Tillämpliga handlingsvägar']),counts=new Map();
   refs.forEach(ref=>counts.set(ref.title,(counts.get(ref.title)??0)+1));
   assert.ok(refs.length>0,`${src.id} has no DEL 5 action mapping`);
   assert.equal(mapped.actions.length,refs.length,`${src.id} action card count`);
   refs.forEach((ref,index)=>{
    const path=paths[cause][ref.title],card=mapped.actions[index];assert.ok(path,`${src.id} missing DEL 5 source ${ref.title}`);
    const label=counts.get(ref.title)>1?`${ref.title} · ${ref.approach}`:ref.title;
    assert.equal(card.way,label,`${src.id} action title ${index+1}`);
    assert.equal(card.check,cleanPathText(`${path.requirements} ${path.preconditions}`),`${src.id} requirements ${index+1}`);
    assert.equal(card.success,cleanPathText(path.success),`${src.id} success ${index+1}`);
    assert.equal(card.failure,cleanPathText(path.failure),`${src.id} failure ${index+1}`);
    assert.doesNotMatch(JSON.stringify(card),/\b(?:Se )?DEL \d/);
   });checked++;
  }
 }
 assert.equal(checked,27);
});

test('one saved and reopened scene per package retains its action cards; generator support is separately collapsible',()=>{
 for(const cause of ['a','b','c']){
  const out=generate(cause,`edarnas-action-save-${cause}`),opening=out.adventure.scenario.scener[0];
  assert.ok(opening.actions.length>=1);
  assert.ok(opening.actions.every(card=>card.label&&card.conditionText&&card.success&&card.failure));
  const saved=saveAndReload(out),adventure=saved.items.find(item=>item.type==='Äventyr');
  const scene=saved.items.find(item=>item.type==='Scen'&&item.parent===adventure.id&&item.scene?.optimalSceneId===adventure.generatedAdventure.scener[0].id);
  assert.ok(scene,`${cause} opening scene reopens`);
  assert.deepEqual(scene.scene.actions.map(card=>card.label),opening.actions.map(card=>card.label));
  assert.ok(scene.scene.actions.every(card=>card.conditionText&&card.success&&card.failure));
 }
 assert.match(generatorUi,/class="generator-timeout"><h4>Om tiden går ut<\/h4>/);
 assert.match(generatorUi,/<details class="generator-gm-support"><summary>Spelledarstöd<\/summary>/);
 assert.doesNotMatch(generatorUi,/<details class="generator-gm-support"[^>]*open/);
});

test('all rendered A/B/C action cards bind names and omit internal references',()=>{
 const selectors=[['event','encounter','choice'],['incident','dispute','demonstration'],['threshold','claimant','pledge']];
 for(const cause of ['a','b','c'])for(const [sceneIndex,slot] of ['opening','middle','finale'].entries())for(const [formIndex,form] of selectors[sceneIndex].entries()){
  const selection=['event','dispute','pledge'];selection[sceneIndex]=form;
  const code=optimal04.selectActive({story:'de-brutna-edarnas-tid',cause,seed:`edarnas-binding-${cause}-${slot}-${form}`,entrance:selection[0],middle:selection[1],finale:selection[2],tone:'human',length:'long',item:'first',portrait:'first',motif:'duty'});
  const out=generateOptimal04({format:'optimal',seed:code});
  for(const scene of out.adventure.scenario.scener)for(const card of scene.actions){
   const rendered=[card.conditionText,card.success,card.failure,...(card.routes??[]).flatMap(route=>[route.conditionText,route.success,route.failure])].join('\n');
   assert.doesNotMatch(rendered,/\{\{[^}]+\}\}|\b(?:Se )?DEL \d/i,`${cause}/${slot}/${form}: ${card.label}`);
   const presentation=actionCardPresentation(card),markup=scenarioActionCardsMarkup([card],text=>text),expandable=presentation.routes.filter(route=>route.description||route.condition).length;
   assert.doesNotMatch([presentation.condition,...presentation.routes.map(route=>route.condition)].join('\n'),/\b[A-C]\d{1,2}\b/i,`${cause}/${slot}/${form}: scene codes must not appear in displayed conditions`);
   assert.equal((markup.match(/<details class="optimal-action-route"/g)??[]).length,expandable,`${cause}/${slot}/${form}: only routes with body text expand`);
   assert.equal((markup.match(/class="optimal-action-route-label"/g)??[]).length,presentation.routes.length-expandable,`${cause}/${slot}/${form}: one-line routes have no disclosure arrow`);
   const place=out.places.find(item=>item.name===scene.place);
   const focus=place?.geography?.rooms?.find(room=>room.id===scene.slot+'.focus')?.label;
   if(focus&&focus.length>50)assert.ok(!card.conditionText.includes(focus),`${cause}/${slot}/${form}: place description leaked into ${card.label}`);
  }
  for(const scene of out.adventure.scenario.scener)for(const afterplay of scene.afterplays??[]){
   assert.doesNotMatch(afterplayPresentation(afterplay).condition,/\b[A-C]\d{1,2}\b/i,`${cause}/${slot}/${form}: scene codes must not appear in displayed afterplay conditions`);
  }
  assert.ok(out.adventure.scenario.scener[sceneIndex].actions.length>0,`${cause}/${slot}/${form} rendered actions`);
 }
});

test('B1 Evakuera byborna keeps its source condition and all access choices after save and reopen',()=>{
 const preconditions=paths.b['Evakuera byborna'].preconditions;
 assert.match(preconditions,/Vägen upp till byn är ännu öppen vid B1/);
 const out=generate('b','edarnas-b1-access','event'),opening=out.adventure.scenario.scener[0];
 const card=opening.actions.find(action=>action.label==='Evakuera byborna');
 assert.ok(card,'generator contains Evakuera byborna');
 assert.match(card.conditionText,/öppen vid B1/);
 assert.equal(card.routes.length,2,'both DEL 5 access choices are present');
 const model=actionCardPresentation(card);
 assert.match(model.condition,/vägen upp till byn är ännu öppen\./i);
 assert.doesNotMatch(model.condition,/\bB1\b/i);
 assert.ok(model.routes.some(route=>route.label==='Tillträde via gå längs kajen'));
 const markup=scenarioActionCardsMarkup([card],text=>text);
 assert.doesNotMatch(markup,/<details class="optimal-action-route"[^>]*>\s*<summary>[^<]+<\/summary>\s*<\/details>/);
 const saved=saveAndReload(out),adventure=saved.items.find(item=>item.type==='Äventyr');
 const scene=saved.items.find(item=>item.type==='Scen'&&item.parent===adventure.id&&item.scene?.optimalSceneId===adventure.generatedAdventure.scener[0].id);
 const reopened=scene.scene.actions.find(action=>action.label==='Evakuera byborna');
 assert.ok(reopened,'saved B1 scene reopens');
 assert.match(reopened.conditionText,/öppen vid B1/,'stored/source text retains the manuscript reference');
 assert.match(reopened.conditionText,/öppen vid B1/);
 assert.deepEqual(reopened.routes,card.routes);
 const reopenedModel=actionCardPresentation(reopened),reopenedMarkup=scenarioActionCardsMarkup([reopened],text=>text);
 assert.deepEqual(reopenedModel.routes,model.routes);
 assert.equal((reopenedMarkup.match(/<details class="optimal-action-route"/g)??[]).length,model.routes.filter(route=>route.description||route.condition).length);
 assert.equal((reopenedMarkup.match(/class="optimal-action-route-label"/g)??[]).length,model.routes.filter(route=>!route.description&&!route.condition).length);
});

test('scene-code cleanup applies only to displayed condition text, including B4',()=>{
 assert.equal(displayConditionText('Vägen upp till byn är ännu öppen vid B4. Avhoppare kan eskortera flyktingar.'),'Vägen upp till byn är ännu öppen. Avhoppare kan eskortera flyktingar.');
 const afterplay=afterplayPresentation({title:'Test',conditionText:'Villkor: den öppna vägen vid B4 finns kvar.',guidanceText:'Väg B4 är noterad.',consequencesText:'Väg B4 påverkar utfallet.'});
 assert.equal(afterplay.condition,'Villkor: den öppna vägen finns kvar.');
 assert.equal(afterplay.guidance,'Väg B4 är noterad.');
 const fields=Array.from({length:8},(_,index)=>({id:String(index),label:'Fält',text:'Text'}));
 const markup=scenarioFieldsMarkup({fields,trials:[{kind:'action',task:'Följ vägen',condition:'Vägen upp till byn är ännu öppen vid B4.',yes:'',no:''}]},text=>text);
 assert.match(markup,/Vägen upp till byn är ännu öppen\./);
 assert.doesNotMatch(markup,/\bB4\b/);
});

test('Skydda väktarna keeps bound conditions after save and reopen',()=>{
 const out=generate('c','edarnas-skydda-vaktarna','event'),opening=out.adventure.scenario.scener[0];
 const card=opening.actions.find(action=>action.label==='Skydda väktarna');
 assert.ok(card,'generator contains Skydda väktarna');
 const world=nameBindingWorld(out);
 assert.ok(card.conditionText.includes(bindText('{{elin}}s bedömning',world)));
 assert.ok(card.conditionText.includes(bindText('{{contact}} och kollegerna',world)));
 assert.doesNotMatch(card.conditionText,/\{\{[^}]+\}\}|\b(?:Se )?DEL \d/i);
 assert.doesNotMatch(card.conditionText,/Sjukstuga med väktare på britsar/);
 const saved=saveAndReload(out),adventure=saved.items.find(item=>item.type==='Äventyr');
 const scene=saved.items.find(item=>item.type==='Scen'&&item.parent===adventure.id&&item.scene?.optimalSceneId===adventure.generatedAdventure.scener[0].id);
 const reopened=scene.scene.actions.find(action=>action.label==='Skydda väktarna');
 assert.ok(reopened,'saved scene reopens Skydda väktarna');
 assert.equal(reopened.conditionText,card.conditionText);
 assert.doesNotMatch(reopened.conditionText,/\{\{[^}]+\}\}|\b(?:Se )?DEL \d/i);
});

test('A5 Utsädet clue remains in the generator and saved scene notes',()=>{
 const out=generate('a','edarnas-a5-clue','event'),middle=out.adventure.scenario.scener[1];
 const expected=bindText(source.a.middle[1]['Ledtrådar och belägg'],nameBindingWorld(out));
 assert.equal(middle.fields.find(field=>field.id==='clues')?.text,expected);
 const saved=saveAndReload(out),adventure=saved.items.find(item=>item.type==='Äventyr');
 const scene=saved.items.find(item=>item.type==='Scen'&&item.parent===adventure.id&&item.scene?.optimalSceneId===adventure.generatedAdventure.scener[1].id);
 assert.ok(scene.scene.notes.includes(expected));
 assert.doesNotMatch(scene.scene.notes,/^Ledtråd:/m,'kortets yttre rubrik täcker redan ledtrådssektionen');
 assert.ok(scene.scene.notes.includes('Att spela på:'));
 assert.doesNotMatch(scene.scene.notes,/Samlat kunskapsstöd|Kunskapsfråga 1/);
});
