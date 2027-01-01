/**
 * Röd acceptanssvit för Optimal -> V20. Kör separat:
 * node --test tests/regression/optimal-v20.test.js
 * Avsiktligt inte i npm test (tests/*.test.js) under etapp 1.
 * Inga produktionsstubbar: generator, projektion, kampanjbrygga och kortöversikt
 * är produktionskod. Endast värdgränssnittet för sparning simuleras.
 * Manusreferens och krav-ID:n: docs/optimal-v20-contract.md.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
import {generateAdventure} from '../fixtures/archived-optimal-product.js';
import {sceneOverviewFor} from '../../dist/scene-overview.js';
import {validScenario} from '../../dist/scenario-contract.js';

const causes=['a','b','c'];
const options={format:'optimal',story:'optimal-ryttare-i-natten',seed:'review',length:'long',item:'second'};
const generate=(cause,overrides={})=>generateAdventure({...options,cause,...overrides});
const cases=Object.fromEntries(causes.map(c=>[c,generate(c)]));
const field=(scene,id)=>{
 const found=scene.fields.find(f=>f.id===id);
 assert.ok(found?.text?.trim(), 'Saknar fält '+id+' i '+scene.title);
 return found.text;
};
const background=out=>out.adventure.scenario.bakgrund.delar.map(p=>p.text).join('\n');
const numbered=text=>text.split('\n').map(l=>l.trim()).filter(l=>/^\d+\.\s/.test(l)).map(l=>l.replace(/^\d+\.\s*/, ''));
const bridge=readFileSync(new URL('../../dist/campaign-bridge.js',import.meta.url),'utf8');

function savedCards(out){
 let id=0,saved=null;
 const campaignDraft={items:[]};
 const context={window:{dispatchEvent(){}},CustomEvent:class{},campaignDraft,structuredClone,
  newId:()=> 'card-'+(++id),parentFor:()=>null,
  saveCampaign:()=>{saved=JSON.stringify(campaignDraft);return true;},visitDesk(){},showToast(){}};
 vm.runInNewContext(bridge,context);
 context.window.avbordGeneratorHost.addAdventure(out);
 assert.ok(saved,'Ingen sparning genomfördes');
 const {items}=JSON.parse(saved);
 return {items,adventure:items.find(i=>i.type==='Äventyr'),scenes:items.filter(i=>i.type==='Scen')};
}

for(const cause of causes){
 const out=cases[cause], a=out.adventure, p=a.scenario;
 const prefix= cause.toUpperCase();
 test('R03 '+prefix+' huvudtitel, inte orsakens titel',()=>{
  assert.equal(a.title,'Ryttare i natten');
  assert.equal(p.grundhistoria.namn,a.title);
  assert.equal(p.bakgrund.titel,a.title);
 });
 test('R01 '+prefix+' gemensam grund: historiskt förräderi',()=>{
  // Smala innehållsindikatorer, inte krav på ordagrann manusprosa.
  // Kontrollera just bakgrunden, inte en gömd metadata-kopia.
  const text=background(out);
  assert.match(text,/tjugo år|20 år/i,'Det fasta tidsavståndet har försvunnit');
  assert.match(text,/reträttväg/i,'Förräderiets mekanik saknas');
  assert.match(text,/rädda.{0,50}dotter/is,'Faderns motiv saknas');
 });
 test('R04 '+prefix+' riddaren har en egen genererad aktör',()=>{
  assert.ok(out.npcs.some(n=>/riddar|kompanibefäl/i.test(n.generatedRole??'')),
   'Riddaren saknas bland genererade aktörer');
 });
 test('R04 '+prefix+' svärdet finns när manusets första föremål väljs',()=>{
  const first=generate(cause,{item:'first'});
  assert.ok(first.items.some(i=>/riddarens svärd/i.test(i.name)),'Broderns svärd saknar föremålsbindning');
 });
 test('R11 '+prefix+' uppdraget är skilt från SL-situationen',()=>{
  const scene=p.scener[0];
  assert.notEqual(field(scene,'quest'),field(scene,'gm-situation'));
  assert.equal(p['öppning'].uppdrag,field(scene,'quest'));
 });
 test('R12 '+prefix+' avgörandets framgång är ett resultat, inte samma handling',()=>{
  const scene=p.scener[2],paths=numbered(field(scene,'possible-paths')),success=numbered(field(scene,'success-consequences'));
  assert.ok(paths.length&&success.length,'Numrerad handlingskoppling saknas');
  assert.equal(success.length,paths.length,'Handlingar och framgångar saknar entydig motsvarighet');
  for(const [i,s] of success.entries())assert.notEqual(s,paths[i],'Handling '+(i+1)+' upprepas som resultat');
 });
 test('R10/R14 '+prefix+' inget förtida efterspel i finaluppläsningen',()=>{
  // Konkret fel på baslinjen; villkorad gryning i SL-stöd är däremot tillåten.
  assert.doesNotMatch(p.scener[2]['läs högt'],/När gryningen ljusnar är gravarna tomma på ryttare/i);
 });
 test('R07 '+prefix+' tre verkliga öppningsformer, inte bara olika uppläsningsfraser',()=>{
  const forms=['event','encounter','choice'].map(entrance=>generate(cause,{entrance}).adventure.scenario.scener[0]);
  // Olika form kräver minst en skillnad i den lokala spelsituationen,
  // platsen, namnet eller spelarens handlingsmöjligheter; inte bara ordval.
  const signatures=forms.map(s=>JSON.stringify([s.title,s.plats.name,field(s,'gm-situation'),field(s,'possible-paths')]));
  assert.equal(new Set(signatures).size,3);
 });
 test('R11 '+prefix+' sparat kort visar inte bakslaget som insats',()=>{
  const saved=savedCards(out);
  p.scener.forEach((s,i)=>{
   const card=saved.scenes[i],overview=sceneOverviewFor(card);
   const stakes=overview.sections.find(f=>f.title==='Vad står på spel?')?.text;
   assert.ok(stakes?.trim(),'Insats saknas');
   assert.notEqual(stakes,field(s,'failure-consequences'));
  });
 });
 test('R12 '+prefix+' situationen står i spelledaranteckningen och konsekvenserna i handlingskorten',()=>{
  const saved=savedCards(out);
  p.scener.forEach((s,i)=>{
   const card=saved.scenes[i],notes=sceneOverviewFor(card).sections.find(f=>f.title==='Ledtrådar och spelledarstöd')?.text??'';
   assert.ok(notes.includes(field(s,'gm-situation').split('\n\n')[0]),'Situationen saknas i SL-stöd: '+s.title);
   assert.doesNotMatch(notes,/^(?:Ledtråd:|Möjliga vägar|Följder vid|Uppdrag:|Belöning:|Fortsättning:)/m,'SL-stödet innehåller en duplicerad presentationssektion: '+s.title);
   const actions=sceneOverviewFor(card).actions??[];
   assert.equal(actions.length,s.actions.length,'Handlingarna saknas i scenöversikten: '+s.title);
   assert.ok(actions.every(action=>action.success&&action.failure),'Handlingarnas konsekvenser saknas i scenöversikten: '+s.title);
  });
 });
 test('R17/R18 '+prefix+' kontroll: reproducerbar kod, fält och länkar',()=>{
  assert.ok(validScenario(a,new Set(out.places.map(place=>place.id))));
  const replay=generateAdventure({format:'optimal',seed:a.generatedScenario.optimal.code});
  assert.equal(replay.adventure.generatedScenario.optimal.code,a.generatedScenario.optimal.code);
  assert.equal(background(replay),background(out));
  assert.deepEqual(replay.adventure.scenario.scener.map(s=>[s.title,s['läs högt'],s.fields]),
   p.scener.map(s=>[s.title,s['läs högt'],s.fields]));
  const saved=savedCards(out);
  assert.equal(saved.scenes.length,3);
  assert.equal(saved.adventure.openingSceneId,saved.scenes[0].id);
  for(const [i,card] of saved.scenes.entries()){
   const stored=saved.adventure.generatedAdventure.scener[i];
   assert.deepEqual(stored.fields,p.scener[i].fields);
   assert.equal(card.scene.opening,p.scener[i]['läs högt']);
   assert.equal(card.scene.outcome,'');
   assert.ok(card.scene.links.includes(stored.plats.id));
   for(const link of card.scene.links)assert.ok(saved.items.some(item=>item.id===link),'Bruten kortlänk '+link);
   for(const personId of stored.personIds)assert.ok(card.scene.links.includes(personId)&&saved.items.find(item=>item.id===personId)?.rules);
  }
 });
}
for(const cause of ['b','c']){
 const out=cases[cause],p=out.adventure.scenario;
 test('R09 '+cause.toUpperCase()+' rätt funktionellt föremål i mittens uppläsning',()=>{
  assert.match(out.items.find(i=>i.slot==='implement').name,cause==='b'?/nyckel/i:/klövjesadel/i);
  assert.doesNotMatch(p.scener[1]['läs högt'],/dragrepet kan pröva en transport/i);
 });
 test('R02/R06 '+cause.toUpperCase()+' orsakens plats kan nås som faktiskt platskort',()=>{
  const pattern=cause==='b'?/förrådsbod|läger/i:/bro/i;
  // En omnämnd plats i bakgrunden är inte en genererad plats.
  assert.ok(out.places.some(place=>pattern.test([place.name,place.description,place.use,place.geography?.domain].join(' '))),'Orsaksspecifik plats saknas');
 });
 test('R02 '+cause.toUpperCase()+' finalens reservbelägg inte kopierat från A',()=>{
  assert.doesNotMatch(field(p.scener[2],'possible-paths'),/Låt vittnena tala var för sig vid gravplatsen/i);
 });
}
