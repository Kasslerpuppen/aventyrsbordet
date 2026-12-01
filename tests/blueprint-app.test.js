import test from 'node:test';
import assert from 'node:assert/strict';
import {createInitialState,generateSituationAdventure,validateState} from '../dist/model.js';

test('real generator controls switch existing and added families, cast late, save and play without touching Äventyrsbordet',async()=>{
  const initial=createInitialState({engine:3,contentVersion:4}),sentinel='Behåll Äventyrsbordets data';
  const storage=new Map([['aventyrsbordet-v1',sentinel],['aventyrsklubben-v1',JSON.stringify(initial)]]),listeners=new Map(),elements=new Map(),fields=new Map();
  const el=id=>({id,innerHTML:'',textContent:'',dataset:{},open:false,isConnected:true,value:'',addEventListener(){},setAttribute(){},showModal(){this.open=true;},close(){this.open=false;},focus(){},querySelector(selector){if(!fields.has(selector))fields.set(selector,{value:'',textContent:''});return fields.get(selector);},querySelectorAll(){return [];}});
  const document={activeElement:null,body:{classList:{remove(){},toggle(){}}},getElementById(id){if(!elements.has(id))elements.set(id,el(id));return elements.get(id);},querySelectorAll(){return [];},addEventListener(type,fn){listeners.set(type,fn);}};
  const replacements={document,window:{addEventListener(){},scrollTo(){}},localStorage:{getItem:key=>storage.get(key)??null,setItem:(key,v)=>storage.set(key,v)},setTimeout:()=>1,clearTimeout:()=>{},FormData:class{constructor(form){this.values=form.values;}[Symbol.iterator](){return Object.entries(this.values)[Symbol.iterator]();}getAll(key){return [this.values[key]].flat().filter(Boolean);}}};
  const descriptors=new Map(Object.keys(replacements).map(k=>[k,Object.getOwnPropertyDescriptor(globalThis,k)]));
  const click=async(action,p={})=>{listeners.get('click')({target:{closest:()=>({disabled:false,dataset:{action,p:JSON.stringify(p)}})}});await Promise.resolve();};
  const submit=(id,values)=>listeners.get('submit')({preventDefault(){},target:{id,values,querySelector:s=>document.getElementById('modal').querySelector(s)}});
  const state=()=>JSON.parse(storage.get('aventyrsklubben-v1')),html=()=>document.getElementById('main').innerHTML;
  try{
    for(const [k,v]of Object.entries(replacements))Object.defineProperty(globalThis,k,{configurable:true,writable:true,value:v});
    await import('../dist/app.js?blueprint-ui');
    assert.match(html(),/name="family"/);assert.match(html(),/value="Slumpa" selected>Slumpa grundhistoria/);assert.doesNotMatch(html(),/name="first"/);
    for(const family of ['recovery','defense','spread','conflict','rescue','menace','expedition']){
      const form={values:{family,terrain:'Skog',theme:'Hjältedåd',length:'Kort äventyr',danger:'Medel',strengths:[]}};
      listeners.get('change')({target:{name:'family',value:family,closest:()=>form}});
      assert.match(html(),/name="family"/);assert.doesNotMatch(html(),/name="first"/);
      submit('adventure-generator',{...form.values,seed:'ui-'+family});
      assert.equal(state().draft.adventure.situation.config.family,family);assert.equal(state().draft.adventure.situation.contentVersion,family==='spread'?8:family==='rescue'?7:family==='expedition'?11:9);
      assert.doesNotMatch(html(),/undefined|\[(?:object|site|group|person|support)\./);
    }
    let a=state().draft.adventure;document.getElementById('save-campaign').value=state().activeCampaignId;await click('save-adventure');
    await click('play-adventure',{id:a.id});assert.equal(state().campaigns[0].session,null);
    const source=a.scenes.find(s=>s.key==='source');await click('start-scene',{adventureId:a.id,sceneId:source.id});
    assert.ok(state().campaigns[0].session);assert.equal(state().campaigns[0].session.world.conditions.peopleExposed,true);
    await click('open-adventure',{id:a.id});assert.match(html(),/Platskort|Platser/);
    assert.doesNotThrow(()=>validateState(state()));assert.equal(storage.get('aventyrsbordet-v1'),sentinel);
    submit('adventure-generator',{story:'dependency',first:'herd',second:'merchant',seed:'old-interface',terrain:'Skog',theme:'Hjältedåd',length:'Kort äventyr',danger:'Medel',strengths:[]});
    assert.equal(state().draft.adventure.situation.contentVersion,9);assert.doesNotThrow(()=>validateState(state()));
  }finally{for(const [k,descriptor]of descriptors)if(descriptor)Object.defineProperty(globalThis,k,descriptor);else delete globalThis[k];}
});
