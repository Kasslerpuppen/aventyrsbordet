import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {createCatalog} from '../dist/optimal04/catalog.js';
import {underSnonBase} from '../dist/optimal04/content/revision2/under-snon.js';
import {optimal04} from '../dist/optimal04/api.js';
import {projectProduct} from '../dist/optimal02/projection.js';
import {generateOptimal04} from '../dist/optimal04/product-entry.js';

const bridge=readFileSync(new URL('../dist/campaign-bridge.js',import.meta.url),'utf8');

test('A5 local clue and GM situation survive scene save; adventure knowledge stays separate',()=>{
 const pack=structuredClone(underSnonBase);
 pack.id='knowledge-placement-contract';
 pack.implements=[];pack.itemReveals=[];
 pack.knowledge.presentation='adventure';
 pack.knowledge.questions=[{
  question:'Vilket utsäde måste sparas?',scope:'Utsädesmärkta säckar i magasinet.',
  evidence:'Märken och bondens såningssäck.',criteria:['Märket identifierar utsädet.','Oberoende kontroll skiljer matsäd från utsäde.'],
  support:'Den märkta delen måste sparas för sådd.',against:'Hunger talar för utdelning men visar inte att utsädet kan förbrukas.',
  limit:'Säckarnas markering visar funktion, inte vem som äger all säd.',
  consequences:'Säkrat utsäde skyddar nästa skörd; avdelad matsäd kan hanteras separat.'
 }];
 pack.scenes[1].title='Utsädet';
 pack.scenes[1].forms={};
 pack.scenes[1].clues='Utsädesmärkena och bondens såningssäck visar vad som behövs till nästa skörd.';
 pack.scenes[2].clues='';
 pack.scenes[2].forms={};
 const registry=createCatalog([pack]);
 const code=optimal04.select({story:pack.id,seed:'edarnas-a5-contract',entrance:'event',middle:'dispute',finale:'pledge'},registry);
 const result=optimal04.generate(code,registry,{},{});
 const out=projectProduct(result);
 const a=out.adventure,scene=a.scenario.scener[1],clue=scene.fields.find(field=>field.id==='clues')?.text??'';
 assert.equal(clue,pack.scenes[1].clues);
 assert.match(a.scenario.spelstod,/Kunskapsfråga 1: Vilket utsäde måste sparas/);
 assert.match(a.scenario.spelstod,/Slutsatsgräns: Säckarnas markering/);
 assert.doesNotMatch(clue,/Kunskapsfråga|Samlat kunskapsstöd/);
 assert.equal(a.scenario.scener[2].fields.some(field=>field.id==='clues'),false);

 let saved;
 const campaignDraft={items:[]};let id=0;
 const context={window:{dispatchEvent(){}},CustomEvent:class{},campaignDraft,structuredClone,
  newId:()=>String(++id),parentFor:()=>null,saveCampaign:()=>{saved=JSON.stringify(campaignDraft);return true;},visitDesk(){},showToast(){}};
 vm.runInNewContext(bridge,context);
 context.window.avbordGeneratorHost.addAdventure(out);
 const reloaded=JSON.parse(saved),adventure=reloaded.items.find(item=>item.type==='Äventyr');
 const scenes=reloaded.items.filter(item=>item.type==='Scen');
 const reopenedScene=scenes.find(item=>item.name==='Utsädet');
 assert.ok(adventure.note.includes('Kunskapsfråga 1: Vilket utsäde måste sparas'));
 assert.ok(adventure.generatedAdventure.spelstod.includes('Kunskapsfråga 1: Vilket utsäde måste sparas'));
 assert.ok(reopenedScene);
 const persistedClue=adventure.generatedAdventure.scener[1].fields.find(field=>field.id==='clues')?.text;
 assert.equal(persistedClue,clue,'the saved typed adventure retains A5 local clue after reload');
 assert.ok(reopenedScene.scene.notes.includes(clue));
 assert.doesNotMatch(reopenedScene.scene.notes,/^Ledtråd:/m,'kortets yttre rubrik täcker redan ledtrådssektionen');
 assert.match(reopenedScene.scene.notes,/Att spela på:/);
 assert.doesNotMatch(reopenedScene.scene.notes,/Samlat kunskapsstöd|Kunskapsfråga 1/);
 assert.equal(scenes[2].scene.notes.includes('Ledtråd:'),false,'a final without a clue block must not gain placeholder clue text');
});

test('Under snön keeps its local clue and GM situation in the saved scene after reload',()=>{
 const saveAndReload=out=>{
  let saved;const campaignDraft={items:[]};let id=0;
  const context={window:{dispatchEvent(){}},CustomEvent:class{},campaignDraft,structuredClone,
   newId:()=>String(++id),parentFor:()=>null,saveCampaign:()=>{saved=JSON.stringify(campaignDraft);return true;},visitDesk(){},showToast(){}};
  vm.runInNewContext(bridge,context);context.window.avbordGeneratorHost.addAdventure(out);
  return JSON.parse(saved);
 };
 const old=generateOptimal04({format:'optimal',seed:'O04~library3~under-snon~bridge-roundtrip-control~court~guide~event~dispute~pledge~human~long~second~first~duty~a'});
 const oldCampaign=saveAndReload(old),oldAdventure=oldCampaign.items.find(item=>item.type==='Äventyr'),oldTyped=oldAdventure.generatedAdventure.scener[1],oldScene=oldCampaign.items.find(item=>item.type==='Scen'&&item.parent===oldAdventure.id&&item.scene?.optimalSceneId===oldTyped.id);
 const oldClue=oldTyped.fields.find(field=>field.id==='clues')?.text,oldGm=oldTyped.fields.find(field=>field.id==='gm-situation')?.text;
 assert.ok(oldScene);assert.ok(oldClue);assert.ok(oldGm);assert.ok(oldScene.scene.notes.includes(oldClue));assert.doesNotMatch(oldScene.scene.notes,/^Ledtråd:/m,'kortets yttre rubrik täcker redan ledtrådssektionen');assert.ok(oldScene.scene.notes.includes('Att spela på: '+oldGm));
});

test('Under snön retains the same clue for the same generator code',()=>{
 const code='O04~library3~under-snon~same-code-under-snon-check~court~guide~event~dispute~pledge~human~long~second~first~duty~a';
 const out=generateOptimal04({format:'optimal',seed:code});
 assert.equal(out.adventure.generatedScenario.optimal.code,code);
 const clue=out.adventure.scenario.scener[1].fields.find(field=>field.id==='clues').text;
 assert.equal(createHash('sha256').update(clue).digest('hex'),'f8390591a427b402c53bd2ca3b87de9adff6f52e1a638e033be1d42e32099763');
});
