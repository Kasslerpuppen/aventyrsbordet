import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
import {generateAdventure} from '../dist/generator-engine.js';
import {validScenario} from '../dist/scenario-contract.js';
import {scenarioFieldsMarkup} from '../dist/scenario-view.js';

const bridge=readFileSync(new URL('../dist/campaign-bridge.js',import.meta.url),'utf8');

for(const format of ['protector','journey','protection','sidequest']){
  test('V20 generation, review and saved campaign cards: '+format,()=>{
    let id=0,saved;
    const dispatched=[];
    const campaignDraft={items:[]};
    const context={window:{dispatchEvent:event=>{dispatched.push(event);return true;}},
      CustomEvent:class{constructor(type,init={}){this.type=type;this.detail=init.detail}},
      campaignDraft,structuredClone,newId:()=>String(++id),
      parentFor:()=>null,saveCampaign:()=>{saved=JSON.stringify(campaignDraft)},
      visitDesk(){},showToast(){}};
    vm.runInNewContext(bridge,context);
    const out=generateAdventure({format,seed:'abc',realm:'north',length:'mixed'});
    const a=out.adventure,p=a.scenario;
    assert.equal(p.generator.version,'20.0.0');
    assert.equal(p.generator.format,format);
    assert.ok(validScenario(a,new Set(out.places.map(place=>place.id))));
    context.window.avbordGeneratorHost.addAdventure(out);
    const {items}=JSON.parse(saved);
    const adventure=items.find(item=>item.type==='Äventyr');
    assert.equal(dispatched.length,1);
    assert.equal(dispatched[0].type,'ab:adventure-generated');
    assert.equal(dispatched[0].detail.adventureId,adventure.id);
    const scenes=items.filter(item=>item.type==='Scen');
    assert.equal(scenes.length,p.scener.length);
    assert.equal(adventure.openingSceneId,scenes[0].id);
    if(format==='journey'){
      assert.equal(scenes[0].scene.alternativeOpening.read,p['öppning']['läs högt']);
      assert.equal(scenes[0].scene.alternativeOpening.assignment,p['öppning'].uppdrag);
    }
    for(const part of p.bakgrund.delar)assert.ok(adventure.background.text.includes(part.text));
    p.scener.forEach((source,i)=>{
      const card=scenes[i].scene,stored=adventure.generatedAdventure.scener[i];
      assert.deepEqual(stored.fields,source.fields);
      assert.equal(card.opening,source['läs högt']);
      assert.ok(card.links.includes(stored.plats.id));
      for(const key of stored.personIds){
        assert.ok(card.links.includes(key));
        assert.ok(items.find(item=>item.id===key)?.rules);
      }
      for(const field of source.fields){
        assert.ok(scenarioFieldsMarkup(source,String).includes(field.text));
        assert.ok([card.notes,card.paths,card.stakes].some(text=>text.includes(field.text)),field.id);
      }
    });
  });
}

test('An unnamed guard gets a named character, stats and a scene link',()=>{
  const {adventure,npcs}=generateAdventure({format:'protector',story:'protector-2',seed:'abc',realm:'north'});
  const guard=npcs.find(n=>n.profession==='vakt');
  assert.ok(guard?.name&&guard.rules);
  const slot=adventure.cast.find(s=>s.npcId===guard.id);
  assert.ok(adventure.scenario.scener.some(s=>s.personIds.includes(slot.key)&&JSON.stringify(s).includes(guard.name)));
});
