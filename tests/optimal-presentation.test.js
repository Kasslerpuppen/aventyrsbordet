import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
import {generateAdventure} from './fixtures/archived-optimal-product.js';
import {bindText} from '../dist/optimal04/compile.js';
import {scenarioFieldsMarkup} from '../dist/scenario-view.js';
import {sceneOverviewFor} from '../dist/scene-overview.js';

const bridge=readFileSync(new URL('../dist/campaign-bridge.js',import.meta.url),'utf8');

test('P5 binderar svensk genitiv utan dubbel-s och bevarar fria namn',()=>{
 const world={people:[{slot:'contact',name:'Jois'},{slot:'expert',name:'Mira'},{slot:'authority',name:'Alex'}],places:[],items:[]};
 assert.equal(bindText('{{contact}}s råd och {{expert}}s karta möter {{authority}}.',world),'Jois råd och Miras karta möter Alex.');
 const out=generateAdventure({format:'optimal',story:'optimal-nar-huvudstaden-fick-hjul',seed:'p5-name-consistency'}),names=new Set(out.npcs.map(npc=>npc.name));
 assert.ok(names.size===out.npcs.length,'personkort återanvänder inte unika genererade identiteter');
 for(const scene of out.adventure.scenario.scener){
  assert.doesNotMatch(JSON.stringify(scene),/\{\{[a-z]+\}\}/);
  assert.doesNotMatch(JSON.stringify(scene),/Joiss/);
 }
});

test('P5 presenterar strukturerade handlingar som utfällbara kort',()=>{
 const scene={fields:[{id:'gm-situation',label:'Situation',text:'Läget.'},{id:'possible-paths',label:'Möjliga vägar',text:'1. Gammal väg.'},{id:'success-consequences',label:'Framgång',text:'1. Gammal framgång.'},{id:'failure-consequences',label:'Bakslag',text:'1. Gammalt bakslag.'}],actions:[{label:'Pröva vägen',function:'survey',requirements:[{kind:'path',from:'start',to:'mål'}],checks:['kontrollera'],routes:[{label:'Huvudväg',description:'En väg.',checks:['vägtest']}],success:'Vägen håller.',failure:'Vägen håller inte.'}]};
 const html=scenarioFieldsMarkup(scene,String);
 assert.match(html,/optimal-action-card/);
 assert.match(html,/Vägen håller\./);
 assert.match(html,/Vägen håller inte\./);
 assert.doesNotMatch(html,/Gammal framgång/);
 assert.doesNotMatch(html,/Gammalt bakslag/);
});

test('P5 sparade scenkort behåller handlingskortens struktur',()=>{
 let id=0,saved;
 const campaignDraft={items:[]};
 const context={window:{dispatchEvent(){return true;}},CustomEvent:class{constructor(type,init={}){this.type=type;this.detail=init.detail}},campaignDraft,structuredClone,newId:()=>String(++id),parentFor:()=>null,saveCampaign:()=>{saved=JSON.stringify(campaignDraft)},visitDesk(){},showToast(){}};
 vm.runInNewContext(bridge,context);
 const out=generateAdventure({format:'optimal',story:'optimal-nar-huvudstaden-fick-hjul',seed:'p5-save'});
 context.window.avbordGeneratorHost.addAdventure(out);
 const stored=JSON.parse(saved),scenes=stored.items.filter(item=>item.type==='Scen'),source=out.adventure.scenario.scener;
 assert.deepEqual(scenes.map(scene=>scene.scene.actions.length),source.map(scene=>scene.actions.length));
 assert.ok(scenes.every(scene=>scene.scene.actions.every(action=>action.success&&action.failure)));
 assert.deepEqual(scenes.map(scene=>scene.scene.opening),source.map(scene=>scene['läs högt']));
 assert.equal(new Set(scenes.map(scene=>scene.scene.opening)).size,source.length);
 assert.ok(scenes.every(scene=>!/(?:Ledtråd:|Möjliga vägar|Följder vid|Uppdrag:|Belöning:|Fortsättning:)/m.test(scene.scene.notes)));
 const overview=sceneOverviewFor(scenes[0]);
 assert.equal(overview.actions.length,source[0].actions.length);
 assert.equal(overview.sections.some(section=>section.title==='Möjliga vägar'),false);
});
