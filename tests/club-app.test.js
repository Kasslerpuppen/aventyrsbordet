import test from 'node:test';
import assert from 'node:assert/strict';
import {validateState,createInitialState,generateSituationAdventure} from '../dist/model.js';

test('Äventyrsklubben keeps its own storage and connects a real search outcome to the active world',async()=>{
  const legacy=createInitialState();legacy.draft=generateSituationAdventure({engine:3,contentVersion:2,pattern:'missing',structure:'investigation',focus:'lockkeeper',terrain:'Kust',theme:'Mysterium',length:'Kort äventyr',danger:'Medel',seed:'club-real-flow'});
  const originalSentinel='Unrelated Äventyrsbordet data must stay byte-for-byte intact';
  const storage=new Map([['aventyrsbordet-v1',originalSentinel],['aventyrsklubben-v1',JSON.stringify(legacy)]]),reads=[],writes=[],listeners=new Map(),elements=new Map(),fields=new Map();
  const element=id=>({id,innerHTML:'',textContent:'',dataset:{},open:false,isConnected:true,value:'',addEventListener(){},setAttribute(){},showModal(){this.open=true;},close(){this.open=false;},focus(){},querySelector(selector){if(!fields.has(selector))fields.set(selector,{value:'',textContent:''});return fields.get(selector);},querySelectorAll(){return [];}});
  const document={activeElement:null,body:{classList:{remove(){},toggle(){}}},getElementById(id){if(!elements.has(id))elements.set(id,element(id));return elements.get(id);},querySelectorAll(){return [];},addEventListener(type,listener){listeners.set(type,listener);}};
  const replacements={document,window:{addEventListener(){},scrollTo(){}},localStorage:{getItem:key=>{reads.push(key);return storage.get(key)??null;},setItem:(key,value)=>{writes.push(key);storage.set(key,value);}},setTimeout:()=>1,clearTimeout:()=>{},FormData:class{constructor(form){this.values=form.values;}[Symbol.iterator](){return Object.entries(this.values)[Symbol.iterator]();}getAll(key){return [this.values[key]].flat().filter(Boolean);}}};
  const descriptors=new Map(Object.keys(replacements).map(key=>[key,Object.getOwnPropertyDescriptor(globalThis,key)]));
  const click=async(action,p={})=>{listeners.get('click')({target:{closest:()=>({disabled:false,dataset:{action,p:JSON.stringify(p)}})}});await Promise.resolve();};
  const submit=(id,values)=>listeners.get('submit')({preventDefault(){},target:{id,values,querySelector:selector=>document.getElementById('modal').querySelector(selector)}});
  const current=()=>JSON.parse(storage.get('aventyrsklubben-v1')),html=()=>document.getElementById('main').innerHTML;
  try{
    for(const [key,value]of Object.entries(replacements))Object.defineProperty(globalThis,key,{configurable:true,writable:true,value});
    await import('../dist/app.js?club-isolation');
    assert.match(html(),/Ett startläge. Ett mål/);assert.match(document.getElementById('sidebar').innerHTML,/Äventyrsklubben/);
    assert.equal(reads.includes('aventyrsbordet-v1'),false);assert.ok(writes.every(key=>key.startsWith('aventyrsklubben-v1')));
    const campaignId=current().activeCampaignId;
    assert.match(html(),/Utkastet behåller sitt tidigare upplägg/);
    let a=current().draft.adventure;assert.equal(a.situation.contentVersion,2);assert.equal(a.situation.focusKey,'refuge');
    assert.doesNotMatch(html(),/undefined|\[site\.|\[witness\]/);
    document.getElementById('save-campaign').value=campaignId;await click('save-adventure');
    await click('play-adventure',{id:a.id});const source=a.scenes.find(scene=>scene.key==='source'),refuge=a.scenes.find(scene=>scene.key==='refuge');
    await click('start-scene',{adventureId:a.id,sceneId:source.id});
    const witnessId=a.cast.find(slot=>slot.key==='witness').npcId;
    assert.equal(current().npcs.find(n=>n.id===witnessId).memories.length,0);
    await click('start-scene',{adventureId:a.id,sceneId:refuge.id});
    await click('scene-outcome',{adventureId:a.id,sceneId:refuge.id,approachId:'locate'});
    assert.match(document.getElementById('modal').innerHTML,/Målet har återfunnits/);
    submit('modal-form',{action:'Vi fann slussmästaren i båthuset.',consequence:'Personen är återfunnen men vill först få familjen i säkerhet.',kind:'success',applyChanges:'on'});
    const after=current(),world=after.campaigns[0].session.world;
    assert.equal(world.conditions.controlHeld,false);assert.equal(world.conditions.peopleExposed,true);assert.equal(world.conditions.needSecured,false);
    assert.match(html(),/Situationen är fortfarande öppen/);assert.ok(after.npcs.find(n=>n.id===witnessId).memories.length>0);
    assert.equal(storage.get('aventyrsbordet-v1'),originalSentinel);assert.equal(writes.includes('aventyrsbordet-v1'),false);
    assert.doesNotThrow(()=>validateState(after));
  }finally{for(const [key,descriptor]of descriptors)if(descriptor)Object.defineProperty(globalThis,key,descriptor);else delete globalThis[key];}
});
