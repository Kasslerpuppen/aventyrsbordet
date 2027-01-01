import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
import {generateAdventure,serializeAdventure,rerollOptimal,scenarioRealms} from '../dist/generator-engine.js';
import {placeTypes} from '../dist/place-engine.js';
import story,{sourceCells} from '../dist/optimal12/content/bortom-sista-horisonten-v1.js';

const storyId='optimal-bortom-sista-horisonten-v1';
const causes=['a','b','c'],realms=['south','heartlands','north','elves','orcs','dwarves'];
const selections={history:['mixed','imperial'],passage:['shared','exclusive']};
const run=(cause,realm,history,passage,seed='horizon-test')=>generateAdventure({format:'optimal',story:storyId,cause,realm,history,passage,seed});
const bridgeSource=readFileSync(new URL('../dist/campaign-bridge.js',import.meta.url),'utf8');
function saveAndReload(out){
 let id=0,saved;const campaignDraft={items:[]};
 const context={window:{dispatchEvent(){return true;}},CustomEvent:class{},campaignDraft,structuredClone,
  newId:()=>String(++id),parentFor:()=>null,saveCampaign:()=>{saved=JSON.stringify(campaignDraft);return true;},visitDesk(){},showToast(){}};
 vm.runInNewContext(bridgeSource,context);context.window.avbordGeneratorHost.addAdventure(out);
 return JSON.parse(saved);
}

test('Manusväv-prototypen har två axlar och täcker 3 × 2 × 2 × 6 celler',()=>{
 assert.deepEqual(Object.keys(story.functionValues),['history','passage']);
 assert.equal(sourceCells.length,12);
 assert.equal(causes.length*2*2*realms.length,72);
 assert.deepEqual(Object.keys(story.riken).sort(),[...realms].sort());
 assert.deepEqual(Object.keys(scenarioRealms).sort(),[...realms].sort());
});

test('alla 72 celler renderar kompletta öppningar, fyra scener, handlingar, platser och NPC-statblock',()=>{
 let count=0;
 for(const cause of causes)for(const realm of realms)for(const history of selections.history)for(const passage of selections.passage){
  const out=run(cause,realm,history,passage,`H-${cause}-${realm}-${history}-${passage}`),{adventure,npcs,places}=out,scenario=adventure.scenario;
  count++;
  assert.equal(scenario.rike.id,realm);
  assert.equal(scenario.grundhistoria.id,storyId);
  assert.equal(scenario.bakgrund.delar.length,4);
  assert.doesNotMatch(scenario.bakgrund.delar[0].text,/I rikeprofilen|stadgerådna/u);
  assert.doesNotMatch(scenario.bakgrund.delar[3].text,/Om ingen griper in: Om/u);
  assert.ok(scenario.bakgrund.delar[0].text.includes(story.riken[realm].realmIntro));
  assert.equal(scenario.scener.length,5);
  assert.equal(scenario.scener.filter(scene=>scene.role==='opening').length,1);
  assert.equal(scenario.scener.filter(scene=>scene.kind==='ending').length,1);
  assert.equal(scenario.scener[0]['läs högt'],scenario.öppning['läs högt']);
  assert.doesNotMatch(scenario.öppning['läs högt'],/Vad visar|Vad innebär|Vem ska kunna|Välj om|Delat ansvar:|Kejserliga anspråk:|Gemensamt farvatten:|Stängd eller förvärvad passage:|Skilj mellan|Pröva om|Dela färdplanen/u);
  assert.doesNotMatch(scenario.öppning['läs högt'],/;/u,`${cause}/${realm}/${history}/${passage}: öppningen klistrar ihop oberoende meningar`);
  assert.notEqual(scenario.öppning['läs högt'],scenario.bakgrund.delar[0].text);
  assert.ok(scenario.scener.slice(1).every(scene=>!/(?:Rollpersonerna kan säkra|går vidare\.)/u.test(scene['läs högt'])),`${cause}/${realm}/${history}/${passage}: spelledarinstruktion eller konfliktetikett ligger i uppläsning`);
  assert.doesNotMatch(scenario.bakgrund.delar.map(part=>part.text).join(' '),/;/u,`${cause}/${realm}/${history}/${passage}: semikolon döljer hur fakta hör ihop`);
  assert.doesNotMatch(scenario.scener.slice(1).map(scene=>scene['läs högt']).join(' '),/;/u,`${cause}/${realm}/${history}/${passage}: scenuppläsningen klistrar ihop oberoende meningar`);
  assert.doesNotMatch(JSON.stringify(scenario),/\[\[[\p{L}]+\]\]|undefined/u);
  assert.doesNotMatch(JSON.stringify(scenario),/Om ingen ingriper: Om/u);
  assert.ok(scenario.scener.every(scene=>places.some(place=>place.id===scene.plats.id)));
  assert.ok(scenario.scener.every(scene=>scene.personIds.every(slot=>npcs.some(npc=>npc.slot===slot))));
  assert.deepEqual(scenario.scener[1].actions.map(a=>a.label),scenario.scener[2].actions.map(a=>a.label),`${cause}/${realm}/${history}/${passage}: historievalets scener har olika handlingsuppsättning`);
  assert.deepEqual(scenario.scener[3].actions.map(a=>a.label),scenario.scener[4].actions.map(a=>a.label),`${cause}/${realm}/${history}/${passage}: farledsvalets scener har olika handlingsuppsättning`);
  assert.notDeepEqual(scenario.scener[1].actions.map(a=>a.label),scenario.scener[3].actions.map(a=>a.label),`${cause}/${realm}/${history}/${passage}: historievalets handlingar har kopierats till farledsscenerna`);
  assert.ok(npcs.length>=4&&npcs.every(npc=>npc.rules),`${cause}/${realm}/${history}/${passage}: NPC statblock saknas`);
  assert.ok(places.every(place=>place.description&&place.placeContext));
  assert.ok(places.every(place=>placeTypes.includes(place.type)),`${cause}/${realm}/${history}/${passage}: plats utanför PlaceEngine-katalogen`);
  assert.ok(places.every(place=>Array.isArray(place.placeContext.requirements)&&place.placeContext.requirements.length),`${cause}/${realm}/${history}/${passage}: ostrukturerade platskrav`);
  const physicalStarts={court:['En mötessal','En rådssal'],camp:['En vindskyddad östrand'],archive:['Ett torrt arkivrum'],warehouse:['Ett täckt kajmagasin'],fortress:['En låg kustbefästning']};
  assert.ok(places.every(place=>place.description!==place.placeContext.requirements.join(' ')&&physicalStarts[place.type].some(prefix=>place.description.startsWith(prefix))),`${cause}/${realm}/${history}/${passage}: fysisk generatorbeskrivning saknas eller ersattes med krav`);
  for(const scene of scenario.scener){
   assert.ok(scene.actions.length>=1);
   for(const action of scene.actions){
    assert.ok(action.label&&action.conditionText&&action.routes[0]?.approach&&action.success&&action.failure);
   }
  }
  const meta=adventure.generatedScenario.optimal;
  assert.equal(meta.selection.history,history);assert.equal(meta.selection.passage,passage);
  const decoded=JSON.parse(serializeAdventure(out));
  assert.equal(decoded.adventure.generatedScenario.optimal.selection.realm,realm);
  assert.equal(decoded.adventure.generatedScenario.optimal.selection.history,history);
  assert.equal(decoded.adventure.generatedScenario.optimal.selection.passage,passage);
  const saved=saveAndReload(out),savedAdventure=saved.items.find(item=>item.type==='Äventyr');
  assert.equal(savedAdventure.generatedScenario.optimal.selection.realm,realm);
  assert.equal(savedAdventure.generatedScenario.optimal.selection.history,history);
  assert.equal(savedAdventure.generatedScenario.optimal.selection.passage,passage);
 }
 assert.equal(count,72);
});

test('båda axelomvalen ändrar första bakgrundsstycket, öppningsläsningen och första scenen',()=>{
 for(const cause of causes)for(const realm of realms){
  const base=run(cause,realm,'mixed','shared',`PAIR-${cause}-${realm}`);
  const baseCode=base.adventure.generatedScenario.optimal.code;
  for(const [axis,next] of [['history','imperial'],['passage','exclusive']]){
   const changed=generateAdventure({seed:rerollOptimal(baseCode,axis,next)});
   const before=base.adventure.scenario,after=changed.adventure.scenario;
   assert.notEqual(after.bakgrund.delar[0].text,before.bakgrund.delar[0].text,`${cause}/${realm}/${axis}: första bakgrundsstycket är oförändrat`);
   assert.notEqual(after.öppning['läs högt'],before.öppning['läs högt'],`${cause}/${realm}/${axis}: öppningsläsningen är oförändrad`);
   assert.notEqual(after.scener[0]['läs högt'],before.scener[0]['läs högt'],`${cause}/${realm}/${axis}: renderad öppningsscen är oförändrad`);
   const axisScene=axis==='history'?1:3;
   assert.notEqual(after.scener[axisScene]['läs högt'],before.scener[axisScene]['läs högt'],`${cause}/${realm}/${axis}: scenläsningen för axeln är oförändrad`);
   assert.equal(after.rike.id,before.rike.id);
   assert.equal(changed.adventure.generatedScenario.optimal.selection.cause,base.adventure.generatedScenario.optimal.selection.cause);
   assert.equal(changed.adventure.generatedScenario.optimal.selection[axis],next);
   const other=axis==='history'?'passage':'history';
   assert.equal(changed.adventure.generatedScenario.optimal.selection[other],base.adventure.generatedScenario.optimal.selection[other]);
  }
 }
});

test('rika påverkar första stycket, öppningens beslutskanal och scenernas bevisprövning',()=>{
 for(const cause of causes)for(const [a,b] of [['south','north'],['heartlands','elves'],['orcs','dwarves']]){
  const left=run(cause,a,'mixed','shared',`REALM-${cause}`),right=run(cause,b,'mixed','shared',`REALM-${cause}`);
  assert.notEqual(left.adventure.scenario.bakgrund.delar[0].text,right.adventure.scenario.bakgrund.delar[0].text);
  assert.notEqual(left.adventure.scenario.öppning['läs högt'],right.adventure.scenario.öppning['läs högt']);
  assert.notEqual(left.adventure.scenario.scener[1].situation,right.adventure.scenario.scener[1].situation);
 }
});

test('scenuppläsningarna följer respektive axel och håller spelledarstöd utanför replikerna',()=>{
 const dwarf=run('b','dwarves','imperial','shared','scene-wiring').adventure.scenario;
 assert.match(dwarf.scener[1]['läs högt'],/Östliga furstehus använder monumentets symboler/u);
 assert.match(dwarf.scener[2]['läs högt'],/En ristad ed gäller de namngivna ätterna/u);
 assert.doesNotMatch(dwarf.scener[1]['läs högt'],/kompassriktningar|Rollpersonerna kan/u);
 assert.match(dwarf.scener[3]['läs högt'],/Öarnas väktare erbjuder att leda skeppen/u);
 assert.match(dwarf.scener[4]['läs högt'],/Förhandlingarna tar tid/u);
 assert.match(dwarf.scener[1].actions[0].label,/fullmakten/u);
 assert.match(dwarf.scener[3].actions[0].label,/färdväg/u);
 assert.match(dwarf.scener[1].situation,/Runmästaren kan jämföra/u);
 assert.doesNotMatch(dwarf.scener[3].situation,/Runmästaren kan visa/u);
 const heartlands=run('b','heartlands','imperial','shared','scene-wiring').adventure.scenario;
 assert.match(heartlands.scener[2]['läs högt'],/Rikslagen och kungliga stadgor/u);
});
