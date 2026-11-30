import test from 'node:test';
import assert from 'node:assert/strict';
import {createInitialState,validateState} from '../dist/model.js';

// Exercise the actual app handlers, storage and renderers. Browser QA separately
// checks the real controls and layout; this adapter is deliberately DOM-minimal.
test('new generator → locked reroll → save → play → changed conditions → stopped threat → replay',async()=>{
  const initial=createInitialState(),storage=new Map([['aventyrsklubben-v1',JSON.stringify(initial)]]),listeners=new Map(),elements=new Map(),fields=new Map();
  const makeElement=id=>({id,innerHTML:'',textContent:'',dataset:{},open:false,isConnected:true,value:'',addEventListener(){},setAttribute(){},showModal(){this.open=true;},close(){this.open=false;},focus(){},querySelector(selector){if(!fields.has(selector))fields.set(selector,{value:'',textContent:''});return fields.get(selector);},querySelectorAll(){return [];}});
  const document={activeElement:null,body:{classList:{remove(){},toggle(){}}},getElementById(id){if(!elements.has(id))elements.set(id,makeElement(id));return elements.get(id);},querySelectorAll(){return [];},addEventListener(type,listener){listeners.set(type,listener);}};
  const replacements={document,window:{addEventListener(){},scrollTo(){}},localStorage:{getItem:key=>storage.get(key)??null,setItem:(key,value)=>storage.set(key,value)},setTimeout:()=>1,clearTimeout:()=>{},FormData:class{constructor(form){this.values=form.values;}[Symbol.iterator](){return Object.entries(this.values)[Symbol.iterator]();}getAll(key){return [this.values[key]].flat().filter(Boolean);}}};
  const descriptors=new Map(Object.keys(replacements).map(key=>[key,Object.getOwnPropertyDescriptor(globalThis,key)]));
  const click=async(action,p={})=>{listeners.get('click')({target:{closest:()=>({disabled:false,dataset:{action,p:JSON.stringify(p)}})}});await Promise.resolve();};
  const submit=(id,values)=>listeners.get('submit')({preventDefault(){},target:{id,values,querySelector:selector=>document.getElementById('modal').querySelector(selector)}});
  const current=()=>JSON.parse(storage.get('aventyrsklubben-v1')),html=()=>document.getElementById('main').innerHTML;
  const change=target=>listeners.get('change')({target});
  try{
    for(const [key,value]of Object.entries(replacements))Object.defineProperty(globalThis,key,{configurable:true,writable:true,value});
    await import('../dist/app.js?causal-integration');
    await click('nav',{view:'generator'});assert.match(html(),/Ett startläge. Ett mål/);
    submit('adventure-generator',{story:'dependency',first:'forge',second:'ferry',pressure:'storm',terrain:'Stad',theme:'Hjältedåd',length:'Kort äventyr',danger:'Låg',strengths:['Hantverk','Förhandling'],seed:'ui-test',partyMode:'campaign'});
    let a=current().draft.adventure;const aid=a.id;
    assert.equal(a.situation.contentVersion,9);assert.equal(a.situation.version,3);assert.deepEqual(a.situation.config.strengths,['Hantverk','Förhandling']);
    assert.match(html(),/Slutsatser och ledtrådar|Överblick för DM/);assert.match(html(),/Aktörernas beroenden|Roller och resurser|Roller, resurser|Aktörernas relationer/);assert.doesNotMatch(html(),/undefined|\[site\.|\[fl\.|\[ctx\./);
    const panel={open:true,dataset:{causalPanel:aid}};fields.set('[data-causal-panel]',panel);
    await click('causal-lock',{id:aid,draft:true,key:'first'});assert.match(html(),/class="flavour-panel causal-parts" open/);
    await click('causal-all',{id:aid,draft:true});await click('causal-reroll',{id:aid,draft:true});
    a=current().draft.adventure;assert.equal(a.situation.config.first,'forge');assert.ok(a.situation.locks.includes('first'));
    assert.match(html(),/Ångra senaste ändringen/);await click('undo-adventure-change',{id:aid,draft:true});
    a=current().draft.adventure;assert.equal(a.type,'Öppen situation');assert.equal(a.situation.revision,1);
    document.getElementById('save-campaign').value=initial.activeCampaignId;await click('save-adventure');
    assert.equal(current().draft,null);assert.equal(current().adventures.at(-1).id,aid);
    await click('play-adventure',{id:aid});assert.match(html(),/data-world-condition/);assert.match(html(),/Platsnät med öppna förbindelser/);
    const sceneId=a.scenes[0].id;assert.equal(current().campaigns[0].session,null);
    await click('start-scene',{adventureId:aid,sceneId});
    const perform=async(id,sceneId)=>{await click('start-scene',{adventureId:aid,sceneId});await click('scene-outcome',{adventureId:aid,sceneId,approachId:id});submit('modal-form',{action:'Vi genomförde den avgränsade insatsen.',kind:'success',consequence:'Resultatet kontrollerades på plats.',applyChanges:'on'});};
    await perform('releaseA',sceneId);
    assert.equal(current().campaigns[0].session.world.conditions.peopleExposed,true);
    await perform('workB',a.scenes.find(x=>x.key==='control').id);
    assert.equal(current().campaigns[0].session.world.conditions.partnerWaiting,false);
    assert.equal(current().campaigns[0].session.world.conditions.peopleExposed,true);
    await perform('workA',sceneId);
    assert.equal(current().campaigns[0].session.world.conditions.peopleExposed,false);
    assert.match(html(),/LÄGET PÅ PLATSEN/);
    change({dataset:{worldCondition:'clockRunning',adventure:aid},checked:false});
    const pressure=a.situation.threat.steps[0].trigger;await click('advance-threat',{adventureId:aid,trigger:pressure});
    assert.equal(current().campaigns[0].session.world.steps['warning'],'averted');assert.match(html(),/Stoppat/);
    await click('scene-outcome',{adventureId:aid,sceneId,conclude:true});submit('modal-form',{action:'Vi lånade redskap och bärgade skörden.',kind:'custom',consequence:'Skörden ligger under tak och redskapen ska återlämnas.'});
    assert.ok(current().campaigns[0].session.endedAt);assert.equal(current().adventures.at(-1).status,'Avslutat');
    await click('start-scene',{adventureId:aid,sceneId});
    const after=current();assert.equal(after.campaigns[0].sessions.at(-1).world.steps['warning'],'averted');assert.deepEqual(after.campaigns[0].session.world.steps,{});
    assert.doesNotThrow(()=>validateState(after));
  }finally{for(const [key,descriptor]of descriptors)if(descriptor)Object.defineProperty(globalThis,key,descriptor);else delete globalThis[key];}
});
