import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
import {generateAdventure, serializeAdventure, scenarioStories, scenarioRealms, rerollOptimal} from '../dist/generator-engine.js';
import {filterPreviewStories} from '../dist/optimal12/preview-story-filter.js';

const bridgeSource=readFileSync(new URL('../dist/campaign-bridge.js',import.meta.url),'utf8');
function saveAndReload(out){
 let id=0,saved;const campaignDraft={items:[]};
 const context={window:{dispatchEvent(){return true;}},CustomEvent:class{},campaignDraft,structuredClone,
  newId:()=>String(++id),parentFor:()=>null,saveCampaign:()=>{saved=JSON.stringify(campaignDraft);return true;},visitDesk(){},showToast(){}};
 vm.runInNewContext(bridgeSource,context);context.window.avbordGeneratorHost.addAdventure(out);
 return JSON.parse(saved);
}

test('previewStory visar endast aktuell synopsisversion och lämnar ordinarie berättelselista orörd',()=>{
 const stories=[{id:'optimal-de-sista-arvtagarna'},{id:'optimal-de-sista-arvtagarna-run1'},{id:'optimal-de-sista-arvtagarna-v2'}];
 assert.deepEqual(filterPreviewStories(stories,'?previewStory=optimal-de-sista-arvtagarna-v2'),[stories[2]]);
 assert.deepEqual(filterPreviewStories(stories,''),stories);
});

test('DA-FK@2.0.0-v2 täcker A/B/C × hela rikesregistret och sparar båda trådvalen',()=>{
 const story='optimal-de-sista-arvtagarna-v2';
 const realms=Object.keys(scenarioRealms);
 assert.deepEqual(realms,['south','north','heartlands','elves','orcs','dwarves']);
 const codes=new Set();
 for(const cause of ['a','b','c'])for(const realm of realms){
   for(const dynastisktAnsprak of ['arvmarke','uppbord'])for(const hemOchSkydd of ['fortrupp','mottagning']){
   const out=generateAdventure({format:'optimal',story,cause,realm,seed:`DA2-${cause}-${realm}`,dynastisktAnsprak,hemOchSkydd});
   const exported=serializeAdventure(out),{adventure,npcs,places}=JSON.parse(exported),selection=adventure.generatedScenario.optimal.selection;
   assert.equal(selection.cause,cause.toUpperCase());
   assert.equal(selection.realm,realm);
   assert.equal(selection.dynastisktAnsprak,dynastisktAnsprak);
   assert.equal(selection.hemOchSkydd,hemOchSkydd);
   assert.equal(adventure.scenario.rike.id,realm);
   assert.equal(adventure.scenario.scener.filter(s=>s.role==='opening').length,1);
   assert.equal(adventure.scenario.scener.filter(s=>s.kind==='ending').length,1);
   assert.ok(adventure.scenario.scener.every(s=>s.actions.length&&s.actions[0].routes.length&&s['läs högt']));
   assert.ok(adventure.scenario.scener.every(s=>places.some(p=>p.id===s.plats.id)));
   assert.ok(npcs.every(n=>n.name&&n.rules));
   assert.doesNotMatch(exported,/\[\[[\p{L}]+\]\]/u);
   const saved=saveAndReload(out),savedAdventure=saved.items.find(item=>item.type==='Äventyr'),ending=saved.items.find(item=>item.type==='Scen'&&item.scene?.endingScene);
   assert.ok(ending,'slutscensmarkeringen följer med till skrivbordskortet');
   assert.equal(savedAdventure.generatedScenario.optimal.code,adventure.generatedScenario.optimal.code);
   const rebuilt=generateAdventure({seed:adventure.generatedScenario.seed});
   assert.equal(rebuilt.adventure.hook,adventure.hook);
   assert.equal(rebuilt.adventure.generatedScenario.optimal.code,adventure.generatedScenario.optimal.code);
   assert.deepEqual(rebuilt.npcs.map(n=>n.name),npcs.map(n=>n.name));
   codes.add(adventure.generatedScenario.optimal.code);
  }
 }
 assert.equal(codes.size,72);
});

test('DA-FK@2.0.0-v2 ger arméns vägskifte → villkorad portkedja vid ett enda låst trådomval',()=>{
 const story='optimal-de-sista-arvtagarna-v2';
 const base=generateAdventure({format:'optimal',story,cause:'a',realm:'north',seed:'clickseed',dynastisktAnsprak:'arvmarke',hemOchSkydd:'fortrupp'});
 const changed=generateAdventure({seed:rerollOptimal(base.adventure.generatedScenario.seed,'hemOchSkydd','mottagning')});
 const before=base.adventure.generatedScenario.optimal,after=changed.adventure.generatedScenario.optimal;
 assert.deepEqual(after.selection,{...before.selection,hemOchSkydd:'mottagning'});
 assert.equal(base.adventure.secret,changed.adventure.secret);
 assert.equal(base.adventure.scenario.slutmal.mal,changed.adventure.scenario.slutmal.mal);
 assert.deepEqual(before.source.funktioner.dynastisktAnsprak,after.source.funktioner.dynastisktAnsprak);
 assert.notDeepEqual(before.source.funktioner.hemOchSkydd,after.source.funktioner.hemOchSkydd);
 assert.match(base.adventure.scenario.scener[3].actions[0].label,/Säkra övergången/);
 assert.match(changed.adventure.scenario.scener[3].actions[0].label,/Ordna fritt mottagande/);
 assert.match(base.adventure.scenario.scener[4].actions[0].label,/Föra familjerna/);
 assert.match(changed.adventure.scenario.scener[4].actions[0].label,/Säkra färjans/);
 assert.match(changed.adventure.scenario.scener[4]['läs högt'],/Armén kontrollerar lågvägen/);
 assert.match(changed.adventure.scenario.scener[4].situation,/öppnar inte lågvägen som armén håller/);
 assert.match(base.adventure.scenario.scener[3].actions[0].failure,/Stödstenen/);
 assert.match(changed.adventure.scenario.scener[3].actions[0].failure,/brukare/);
 assert.match(base.adventure.scenario.scener[3].situation,/Var femtonde minut/);
 assert.match(changed.adventure.scenario.scener[3].situation,/andra klockslaget/);
 assert.ok(base.adventure.scenario.scener.some(s=>s.kind==='ending'));
 assert.ok(changed.adventure.scenario.scener.some(s=>s.kind==='ending'));
 assert.ok(saveAndReload(base).items.some(item=>item.type==='Scen'&&item.scene?.endingScene));
 assert.ok(saveAndReload(changed).items.some(item=>item.type==='Scen'&&item.scene?.endingScene));
});

test('DA-FK@2.0.0-v2 kan välja om vardera tråd i båda riktningarna med övriga axlar låsta',()=>{
 for(const [axis,values] of [['dynastisktAnsprak',['arvmarke','uppbord']],['hemOchSkydd',['fortrupp','mottagning']]])for(const current of values){
  const next=values.find(value=>value!==current),other=axis==='dynastisktAnsprak'?'hemOchSkydd':'dynastisktAnsprak';
  const base=generateAdventure({format:'optimal',story:'optimal-de-sista-arvtagarna-v2',cause:'a',realm:'north',seed:'clickseed',[axis]:current,[other]:other==='dynastisktAnsprak'?'arvmarke':'fortrupp'});
  const before=base.adventure.generatedScenario.optimal.selection,result=generateAdventure({seed:rerollOptimal(base.adventure.generatedScenario.seed,axis,next)}),after=result.adventure.generatedScenario.optimal.selection;
  assert.equal(after.seed,before.seed);assert.equal(after[axis],next);
  for(const key of ['cause','realm','dynastisktAnsprak','hemOchSkydd'])if(key!==axis)assert.equal(after[key],before[key],`${key} ändrades vid omval av ${axis}`);
  assert.ok(result.adventure.scenario.scener.every(scene=>scene.actions.length>0&&scene.actions.every(action=>action.routes.length>0)));
 }
});
