import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
import {generateAdventure, serializeAdventure, rerollOptimal} from './fixtures/archived-optimal-product.js';
import {professionNames, placeProfessions} from '../dist/npc-generator/index.js';

const story='optimal-1000-ar-av-skuld-v1';
const bridgeSource=readFileSync(new URL('../dist/campaign-bridge.js',import.meta.url),'utf8');

function saveAndReload(out){
  let id=0,saved;
  const campaignDraft={items:[]};
  const context={window:{dispatchEvent(){return true;}},CustomEvent:class{},campaignDraft,structuredClone,
    newId:()=>String(++id),parentFor:()=>null,saveCampaign:()=>{saved=JSON.stringify(campaignDraft);return true;},visitDesk(){},showToast(){}};
  vm.runInNewContext(bridgeSource,context);
  context.window.avbordGeneratorHost.addAdventure(out);
  return JSON.parse(saved);
}

function make(cause='A',rescue='spannmål',burden='hamnlag',seed='skuld-r1'){
  return generateAdventure({format:'optimal',story,cause,realm:'south',seed,rescue,burden});
}

function sceneSignature(scene){
  return JSON.stringify({read:scene['läs högt'],placeUse:scene.plats.use,placeDescription:scene.plats.description,
    actions:scene.actions.map(({label,conditionText,success,failure})=>({label,conditionText,success,failure}))});
}

test('1000 år av skuld: A/B/C × två axlar ger tolv fullständiga femscensversioner',()=>{
  const openings=new Set();
  for(const cause of ['A','B','C']) for(const rescue of ['spannmål','hamninfrastruktur']) for(const burden of ['hamnlag','småhandel']){
    const out=make(cause,rescue,burden,'semantic-grid');
    const {adventure,npcs,places}=out, scenario=adventure.scenario;
    assert.deepEqual(Object.fromEntries(['cause','realm','rescue','burden'].map(key=>[key,adventure.generatedScenario.optimal.selection[key]])),{cause,realm:'south',rescue,burden});
    assert.equal(scenario.scener.length,5);
    assert.equal(scenario.scener.filter(scene=>scene.role==='opening').length,1);
    assert.equal(scenario.scener.filter(scene=>scene.kind==='ending').length,1);
    assert.equal(scenario.bakgrund.delar.length,3);
    assert.equal(npcs.length,3);
    assert.deepEqual(adventure.generatedScenario.optimal.functionAxes,['rescue','burden']);
    assert.equal(adventure.generatedScenario.optimal.variant,{A:'Betalningsvägran',B:'Spärrad avräkning',C:'Beslagsorder'}[cause]);
    if(cause==='A')assert.match(adventure.secret,/vägrar årsandelen/);
    if(cause==='B')assert.match(adventure.secret,/avsatt/);
    if(cause==='C')assert.match(adventure.secret,/beslagta/);
    assert.ok(npcs.every(person=>person.name&&person.rules));
    assert.ok(npcs.every(person=>professionNames.includes(person.profession)||placeProfessions.some(profile=>profile.id===person.professionId)));
    assert.ok(scenario.scener.every(scene=>scene.personIds.length===3&&scene.actions.length>=2&&scene['läs högt']));
    assert.ok(scenario.scener.every(scene=>scene.personIds.every(id=>npcs.some(person=>person.slot===id))));
    assert.ok(scenario.scener.every(scene=>scene.actions.every(action=>action.conditionText&&action.routes.length&&action.success&&action.failure)));
    assert.ok(scenario.scener.every(scene=>!/(?:^|[.!?]\s+)[a-zåäö]/u.test(scene['läs högt'])), 'uppläsningstexten ska inte fogas ihop med ofullständiga småbokstavsfraser');
    assert.ok(scenario.scener.slice(1).every(scene=>scene['läs högt'].trim().split(/\s+/).length>=16), 'varje senare scen ska ge en konkret situation före handlingarna');
    assert.ok(scenario.scener.every(scene=>places.some(place=>place.id===scene.plats.id&&place.generator==='Optimal 1.2 + platsgenerator')));
    assert.ok(places.every(place=>['warehouse','archive','court','bakery','workshop','shop'].includes(place.placeContext.type)));
    assert.ok(places.every(place=>place.placeContext.type&&place.use));
    assert.notEqual(scenario.scener[0].plats.use,scenario.scener[0].plats.placeContext.type);
    assert.doesNotMatch(serializeAdventure(out),/\[\[[\p{L}]+\]\]/u);
    openings.add(sceneSignature(scenario.scener[0]));
  }
  assert.equal(openings.size,12,'varje kombination får en egen öppningssituation');
});

test('1000 år av skuld: omval av orsak eller axel skriver om bakgrund, öppning och senare fakta',()=>{
  const values={cause:['A','B','C'],rescue:['spannmål','hamninfrastruktur'],burden:['hamnlag','småhandel']};
  for(const cause of values.cause)for(const rescue of values.rescue)for(const burden of values.burden){
    const base=make(cause,rescue,burden,'locked-debt'),original=base.adventure.generatedScenario.optimal;
    for(const axis of Object.keys(values))for(const value of values[axis].filter(candidate=>candidate!==original.selection[axis])){
      const rerolled=generateAdventure({seed:rerollOptimal(original.code,axis,value)});
      const next=rerolled.adventure.generatedScenario.optimal;
      assert.equal(next.selection[axis],value);
      for(const locked of ['realm','cause','rescue','burden'])if(locked!==axis)assert.equal(next.selection[locked],original.selection[locked]);
      assert.notDeepEqual(rerolled.adventure.scenario.bakgrund.delar,base.adventure.scenario.bakgrund.delar);
      assert.notEqual(sceneSignature(rerolled.adventure.scenario.scener[0]),sceneSignature(base.adventure.scenario.scener[0]));
      const changedLater=rerolled.adventure.scenario.scener.slice(1).filter((scene,index)=>sceneSignature(scene)!==sceneSignature(base.adventure.scenario.scener[index+1]));
      assert.ok(changedLater.length>=2,`minst två senare scener ändras vid omval av ${axis} i ${cause}/${rescue}/${burden}`);
    }
  }
});

test('1000 år av skuld: platskortet visar PlaceEngine-prosa och behåller den fasta detaljen som krav',()=>{
  const out=generateAdventure({format:'optimal',story,cause:'A',realm:'south',seed:'place-description',rescue:'hamninfrastruktur',burden:'hamnlag'});
  const place=out.adventure.scenario.scener[0].plats;
  const fixedRequirement=place.placeContext.requirements.find(requirement=>requirement.includes('vågbrytare'));
  const generatedProse=place.descriptionDimensions.map(dimension=>dimension.text).filter(Boolean).join(' ');
  assert.ok(fixedRequirement,'berättelsens fasta kajdetalj ska ligga kvar i strukturerade krav');
  assert.ok(generatedProse);
  assert.equal(place.description,generatedProse,'kortet ska använda prosan som platsadaptern returnerar från PlaceEngine-delarna');
  assert.notEqual(place.description,fixedRequirement);
  assert.equal(place.use,'kran- och lotskaj.');
  assert.equal(place.placeContext.placeFunction,'warehouse');
  assert.equal(place.placeContext.type,'warehouse');
});

test('1000 år av skuld: fem scener, personkort och slutscen överlever sparning och återladdning',()=>{
  const out=make('C','hamninfrastruktur','småhandel','save-debt');
  const saved=saveAndReload(out);
  const adventure=saved.items.find(item=>item.type==='Äventyr');
  const scenes=saved.items.filter(item=>item.type==='Scen');
  const people=saved.items.filter(item=>item.type==='Person');
  assert.ok(adventure);
  assert.equal(adventure.generatedAdventure.scener.length,5);
  assert.equal(scenes.length,5);
  assert.equal(scenes.filter(item=>item.scene?.endingScene).length,1);
  assert.equal(people.length,3);
  assert.ok(people.every(person=>person.rules));
  assert.equal(adventure.generatedScenario.optimal.selection.cause,'C');
  assert.equal(adventure.generatedScenario.optimal.selection.rescue,'hamninfrastruktur');
  assert.equal(adventure.generatedScenario.optimal.selection.burden,'småhandel');
});
